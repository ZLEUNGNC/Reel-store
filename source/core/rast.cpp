// Low-poly software renderer: 4x rotated-grid AA, soft shadow map, AO, depth of field, bloom, grading.
// Portable GCC/Clang vector code (native AVX or WebAssembly SIMD). No GPU, no browser.
#include <math.h>
#include <stdint.h>
#include <stdlib.h>
#include <string.h>
#ifdef __AVX512F__
#include <immintrin.h>
#endif
#ifdef PROF
#include <time.h>
#include <stdio.h>
static double now(){timespec t;clock_gettime(CLOCK_MONOTONIC,&t);return t.tv_sec*1e3+t.tv_nsec*1e-6;}
static double tm_[8];static int tn_;
#define TICK(i) {double n_=now();tm_[i]+=n_-t0_;t0_=n_;}
#else
#define TICK(i)
#endif
#define API extern "C" __attribute__((visibility("default")))
typedef float vf __attribute__((vector_size(64), aligned(4), may_alias));
typedef int32_t vi __attribute__((vector_size(64), aligned(4), may_alias));
typedef uint32_t vu __attribute__((vector_size(64), aligned(4), may_alias));
enum { VL = 16, BAND = 16, MAXG = 20000, MAXT = 4000 };
#define LF(p) (*(const vf *)(p))
#define LU(p) (*(const vu *)(p))
#define SF(p, v) (*(vf *)(p) = (v))
#define SU(p, v) (*(vu *)(p) = (v))
static const vf LANE = {0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15};
static inline vf S(float x) { return vf{} + x; }
static inline vf toF(vi v) { return __builtin_convertvector(v, vf); }
static inline vf toF(vu v) { return __builtin_convertvector((vi)v, vf); }
static inline vi toI(vf v) { return __builtin_convertvector(v, vi); }
static inline vf sel(vi m, vf a, vf b) { return (vf)(((vi)a & m) | ((vi)b & ~m)); }
static inline vu sel(vi m, vu a, vu b) { return (a & (vu)m) | (b & ~(vu)m); }
static inline vf vmin(vf a, vf b) { return sel(a < b, a, b); }
static inline vf vmax(vf a, vf b) { return sel(a > b, a, b); }
static inline vf clamp01(vf a) { return vmin(vmax(a, S(0)), S(1)); }
#ifdef __AVX512F__
static inline bool any(vi m) { return _mm512_test_epi32_mask((__m512i)m, (__m512i)m) != 0; }
static inline vf vsqrt(vf a) { return (vf)_mm512_sqrt_ps((__m512)a); }
static inline vf gatherF(const float *p, vi i) { return (vf)_mm512_i32gather_ps((__m512i)i, p, 4); }
static inline vu gatherU(const uint32_t *p, vi i) { return (vu)_mm512_i32gather_epi32((__m512i)i, p, 4); }
#else
static inline bool any(vi m) { int32_t r = 0; for (int i = 0; i < VL; i++) r |= m[i]; return r != 0; }
static inline vf vsqrt(vf a) { vf r; for (int i = 0; i < VL; i++) r[i] = sqrtf(a[i]); return r; }
static inline vf gatherF(const float *p, vi i) { vf r; for (int k = 0; k < VL; k++) r[k] = p[i[k]]; return r; }
static inline vu gatherU(const uint32_t *p, vi i) { vu r; for (int k = 0; k < VL; k++) r[k] = p[i[k]]; return r; }
#endif
static inline vf vfloor(vf a) { vf t = toF(toI(a)); return t - sel(t > a, S(1), S(0)); }

struct Geom { int nt; float *p, *n, *uv; uint8_t *c; float bs[4]; };
struct Tex { int w, h, lv; uint32_t *m[13]; int mw[13], mh[13]; };
static Geom G[MAXG]; static int nG;
static Tex T[MAXT]; static int nT;
static int W, H, ST, SM;                     // image, stride, shadow map size
static float *D4, *Rb, *Gb, *Bb, *Zb, *SH;   // band depth planes, linear colour planes, linear depth, shadow map
static uint32_t *A4, *B4;
static float *q[8]; static int QW, QH;       // quarter-res work buffers
static float *ao, *ao2; static int HW, HH;

API int rast_init(int w, int h, int sm) {
  W = w; H = h; ST = (w + 31) & ~15; SM = sm;
  D4 = (float *)malloc(4 * ST * BAND * 4 + 64); A4 = (uint32_t *)malloc(4 * ST * BAND * 4 + 64); B4 = (uint32_t *)malloc(4 * ST * BAND * 4 + 64);
  Rb = (float *)malloc(ST * h * 4 + 64); Gb = (float *)malloc(ST * h * 4 + 64); Bb = (float *)malloc(ST * h * 4 + 64); Zb = (float *)malloc(ST * h * 4 + 64);
  SH = (float *)malloc((sm + 32) * sm * 4 + 64);
  QW = w / 4; QH = h / 4; for (int i = 0; i < 8; i++) q[i] = (float *)calloc((QW + 64) * (QH + 4), 4);
  HW = w / 2; HH = h / 2; ao = (float *)calloc((HW + 64) * (HH + 4), 4); ao2 = (float *)calloc((HW + 64) * (HH + 4), 4);
  return 0;
}
API uint8_t *rast_alloc(int n) { return (uint8_t *)malloc(n + 64); }
API void rast_free(uint8_t *p) { free(p); }
API int rast_geom(const float *p, const float *n, const float *uv, const uint8_t *c, int nt) {
  if (nG >= MAXG) return -1;
  Geom &g = G[nG]; g.nt = nt;
  g.p = (float *)malloc(nt * 36 + 4); memcpy(g.p, p, nt * 36);
  g.n = 0; g.uv = 0; g.c = 0;
  if (n) { g.n = (float *)malloc(nt * 36 + 4); memcpy(g.n, n, nt * 36); }
  if (uv) { g.uv = (float *)malloc(nt * 24 + 4); memcpy(g.uv, uv, nt * 24); }
  if (c) { g.c = (uint8_t *)malloc(nt * 3 + 1); memcpy(g.c, c, nt * 3); }
  float lo[3] = {1e9f, 1e9f, 1e9f}, hi[3] = {-1e9f, -1e9f, -1e9f};
  for (int i = 0; i < nt * 9; i++) { int k = i % 3; if (p[i] < lo[k]) lo[k] = p[i]; if (p[i] > hi[k]) hi[k] = p[i]; }
  float r = 0; for (int k = 0; k < 3; k++) { g.bs[k] = nt ? (lo[k] + hi[k]) / 2 : 0; }
  for (int i = 0; i < nt * 3; i++) { float a = p[i * 3] - g.bs[0], b = p[i * 3 + 1] - g.bs[1], d = p[i * 3 + 2] - g.bs[2]; a = a * a + b * b + d * d; if (a > r) r = a; }
  g.bs[3] = sqrtf(r); return nG++;
}
API void rast_reset(int keepG, int keepT) {
  for (int i = keepG; i < nG; i++) { free(G[i].p); free(G[i].n); free(G[i].uv); free(G[i].c); } if (nG > keepG) nG = keepG;
  for (int i = keepT; i < nT; i++) for (int l = 0; l < T[i].lv; l++) free(T[i].m[l]); if (nT > keepT) nT = keepT;
}
static void mips(Tex &t) {
  for (int l = 1; l < t.lv; l++) {
    int w = t.mw[l], h = t.mh[l], pw = t.mw[l - 1], ph = t.mh[l - 1]; const uint8_t *s = (uint8_t *)t.m[l - 1]; uint8_t *d = (uint8_t *)t.m[l];
    for (int y = 0; y < h; y++) for (int x = 0; x < w; x++) {
      int x0 = x * 2 < pw ? x * 2 : pw - 1, x1 = x * 2 + 1 < pw ? x * 2 + 1 : pw - 1, y0 = y * 2 < ph ? y * 2 : ph - 1, y1 = y * 2 + 1 < ph ? y * 2 + 1 : ph - 1;
      for (int k = 0; k < 4; k++) d[(y * w + x) * 4 + k] = (s[(y0 * pw + x0) * 4 + k] + s[(y0 * pw + x1) * 4 + k] + s[(y1 * pw + x0) * 4 + k] + s[(y1 * pw + x1) * 4 + k] + 2) >> 2;
    }
  }
}
API int rast_tex(const uint8_t *px, int w, int h, int id) {   // id<0 = new; premultiplied rgba
  if (id < 0) {
    if (nT >= MAXT) return -1; id = nT++; Tex &t = T[id]; t.w = w; t.h = h; t.lv = 0; int a = w, b = h;
    while (t.lv < 12) { t.mw[t.lv] = a; t.mh[t.lv] = b; t.m[t.lv] = (uint32_t *)malloc(a * b * 4 + 64); t.lv++; if (a == 1 && b == 1) break; a = a > 1 ? a / 2 : 1; b = b > 1 ? b / 2 : 1; }
  }
  memcpy(T[id].m[0], px, T[id].w * T[id].h * 4); mips(T[id]); return id;
}

struct Tri {   // screen-space setup
  float ax[3], bx[3], cx[3];     // edges
  float z0, zx, zy;              // 1/z plane
  int y0, y1; uint32_t A, B; int ext; int draw;
};
struct Ext { float g[3][3], u[3], v[3]; int tex, lv; uint32_t base; float cr, cg, cb, al; int mode; };
static Tri *tr; static int nTr, capTr; static Ext *ex; static int nEx, capEx; static int *bl; static int capBl;
static int *blB;
static const float OX[4] = {.375f, .875f, .125f, .625f}, OY[4] = {.125f, .375f, .625f, .875f};
enum { F_CAST = 1, F_RECV = 2, F_UNLIT = 4, F_DS = 8, F_BLEND = 16, F_ADD = 32, F_CUT = 64, F_NOFOG = 128 };
struct V { float x, y, z, a, b, c, u, v; };

static inline uint32_t pk(float r, float g, float b, float a) {
  #define C8(x) (uint32_t)((x) <= 0 ? 0 : (x) >= 1 ? 255 : (x) * 255 + .5f)
  return C8(r) | C8(g) << 8 | C8(b) << 16 | C8(a) << 24;
}
static float FL;   // focal in px
static void addTri(const V *v, uint32_t A, uint32_t Bf, bool gour, int tex, int mode, float cr, float cg, float cb, float al, bool ds, int fl) {
  double X[3], Y[3], I[3];
  for (int k = 0; k < 3; k++) { I[k] = 1.0 / v[k].z; X[k] = W * .5 + v[k].x * I[k] * FL; Y[k] = H * .5 - v[k].y * I[k] * FL; }
  double ar = (X[1] - X[0]) * (Y[2] - Y[0]) - (X[2] - X[0]) * (Y[1] - Y[0]);
  int o1 = 1, o2 = 2;
  if (ar == 0) return;
  if (ar > 0) { o1 = 2; o2 = 1; ar = -ar; }      // facing already resolved by caller
  double ymin = fmin(Y[0], fmin(Y[1], Y[2])), ymax = fmax(Y[0], fmax(Y[1], Y[2])), xmin = fmin(X[0], fmin(X[1], X[2])), xmax = fmax(X[0], fmax(X[1], X[2]));
  if (ymax <= 0 || ymin >= H || xmax <= 0 || xmin >= W) return;
  if (nTr == capTr) { capTr = capTr ? capTr * 2 : 65536; tr = (Tri *)realloc(tr, capTr * sizeof(Tri)); }
  Tri &t = tr[nTr];
  int id[3] = {0, o1, o2};
  for (int e = 0; e < 3; e++) { int a = id[e], b = id[(e + 1) % 3]; double A_ = Y[b] - Y[a], B_ = X[a] - X[b], C_ = -(A_ * X[a] + B_ * Y[a]); t.ax[e] = (float)A_; t.bx[e] = (float)B_; t.cx[e] = (float)C_; }
  double ia = 1.0 / ((X[o1] - X[0]) * (Y[o2] - Y[0]) - (X[o2] - X[0]) * (Y[o1] - Y[0]));
  #define PLANE(f0, f1, f2, P0, PX, PY) { double d1 = (f1) - (f0), d2 = (f2) - (f0); double px = (d1 * (Y[o2] - Y[0]) - d2 * (Y[o1] - Y[0])) * ia, py = (d2 * (X[o1] - X[0]) - d1 * (X[o2] - X[0])) * ia; PX = (float)px; PY = (float)py; P0 = (float)((f0) - px * X[0] - py * Y[0]); }
  PLANE(I[0], I[o1], I[o2], t.z0, t.zx, t.zy);
  t.y0 = ymin < 0 ? 0 : (int)floor(ymin); t.y1 = ymax >= H ? H - 1 : (int)floor(ymax);
  t.A = A; t.B = Bf; t.ext = -1; t.draw = fl;
  if (gour || tex >= 0 || mode) {
    if (nEx == capEx) { capEx = capEx ? capEx * 2 : 16384; ex = (Ext *)realloc(ex, capEx * sizeof(Ext)); }
    Ext &e = ex[nEx]; t.ext = nEx++; e.mode = mode; e.tex = tex; e.cr = cr; e.cg = cg; e.cb = cb; e.al = al; e.base = A;
    PLANE(v[0].a, v[o1].a, v[o2].a, e.g[0][0], e.g[0][1], e.g[0][2]); PLANE(v[0].b, v[o1].b, v[o2].b, e.g[1][0], e.g[1][1], e.g[1][2]); PLANE(v[0].c, v[o1].c, v[o2].c, e.g[2][0], e.g[2][1], e.g[2][2]);
    if (tex >= 0) {
      PLANE(v[0].u * I[0], v[o1].u * I[o1], v[o2].u * I[o2], e.u[0], e.u[1], e.u[2]); PLANE(v[0].v * I[0], v[o1].v * I[o1], v[o2].v * I[o2], e.v[0], e.v[1], e.v[2]);
      double ua = fabs((v[o1].u - v[0].u) * (v[o2].v - v[0].v) - (v[o2].u - v[0].u) * (v[o1].v - v[0].v)) * T[tex].w * T[tex].h, r = ua / fabs(ar);
      int l = 0; while (r > 1.6 && l < T[tex].lv - 1) { r *= .25; l++; } e.lv = l;
    }
  }
  nTr++;
}

static inline void rowspan(const Tri &t, float y, float ox, int &i0, int &i1) {
  float xl = 0, xr = (float)W;
  for (int e = 0; e < 3; e++) {
    float a = t.ax[e], k = t.bx[e] * y + t.cx[e];
    if (a > 0) { float x = -k / a - ox; if (x > xl) xl = x; } else if (a < 0) { float x = -k / a - ox; if (x < xr) xr = x; } else if (k < 0) { i0 = 1; i1 = 0; return; }
  }
  if (xl > W) xl = W; if (xr < -4) xr = -4; i0 = (int)ceilf(xl); i1 = (int)ceilf(xr); if (i0 < 0) i0 = 0; if (i1 > W) i1 = W;
}
static inline void sample(const Tex &t, int l, vf u, vf v, vf &r, vf &g, vf &b, vf &a) {
  int w = t.mw[l], h = t.mh[l];
  u = u - vfloor(u); v = v - vfloor(v);
  vf x = u * (float)w - .5f, y = v * (float)h - .5f; vf fx = vfloor(x), fy = vfloor(y); vf ax = x - fx, ay = y - fy;
  vi x0 = toI(fx), y0 = toI(fy);
  x0 = (x0 & ~(x0 < 0)); y0 = (y0 & ~(y0 < 0)); vi wm = vi{} + (w - 1), hm = vi{} + (h - 1); x0 = (vi)sel(x0 > wm, (vu)wm, (vu)x0); y0 = (vi)sel(y0 > hm, (vu)hm, (vu)y0);
  vi x1 = x0 + 1, y1 = y0 + 1; x1 = (vi)sel(x1 > wm, (vu)wm, (vu)x1); y1 = (vi)sel(y1 > hm, (vu)hm, (vu)y1);
  vu p00 = gatherU(t.m[l], y0 * w + x0), p10 = gatherU(t.m[l], y0 * w + x1), p01 = gatherU(t.m[l], y1 * w + x0), p11 = gatherU(t.m[l], y1 * w + x1);
  vf w00 = (1 - ax) * (1 - ay), w10 = ax * (1 - ay), w01 = (1 - ax) * ay, w11 = ax * ay; const float k = 1.f / 255;
  #define CH(s) ((toF((p00 >> s) & 255) * w00 + toF((p10 >> s) & 255) * w10 + toF((p01 >> s) & 255) * w01 + toF((p11 >> s) & 255) * w11) * k)
  r = CH(0); g = CH(8); b = CH(16); a = CH(24);
}
static inline vu packv(vf r, vf g, vf b, vf a) {
  return (vu)toI(clamp01(r) * 255.f + .5f) | (vu)toI(clamp01(g) * 255.f + .5f) << 8 | (vu)toI(clamp01(b) * 255.f + .5f) << 16 | (vu)toI(clamp01(a) * 255.f + .5f) << 24;
}
static float Fr[96];
static float *P_eye = Fr, *P_r = Fr + 3, *P_u = Fr + 6, *P_f = Fr + 9;

static void rasterBand(const Tri &t, int b0, int b1) {
  int y0 = t.y0 > b0 ? t.y0 : b0, y1 = t.y1 < b1 - 1 ? t.y1 : b1 - 1;
  const Ext *e = t.ext >= 0 ? &ex[t.ext] : 0;
  for (int s = 0; s < 4; s++) for (int y = y0; y <= y1; y++) {
    float ys = y + OY[s]; int i0, i1; rowspan(t, ys, OX[s], i0, i1); if (i0 >= i1) continue;
    int off = (s * BAND + (y - b0)) * ST; float *D = D4 + off; uint32_t *A = A4 + off, *B = B4 + off;
    float zr = t.z0 + t.zy * ys + t.zx * OX[s];
#ifdef __AVX512F__
    if (!e) {
      __m512 dzv = _mm512_set1_ps(t.zx * 16), z = (__m512)(zr + t.zx * (LANE + (float)i0)); __m512i a = _mm512_set1_epi32(t.A), b = _mm512_set1_epi32(t.B);
      for (int i = i0; i < i1; i += 16) { __mmask16 m = i1 - i >= 16 ? 0xffff : (1u << (i1 - i)) - 1; m = _mm512_mask_cmp_ps_mask(m, z, _mm512_loadu_ps(D + i), _CMP_GT_OQ); if (m) { _mm512_mask_storeu_ps(D + i, m, z); _mm512_mask_storeu_epi32(A + i, m, a); _mm512_mask_storeu_epi32(B + i, m, b); } z = _mm512_add_ps(z, dzv); }
      continue;
    }
#endif
    for (int i = i0; i < i1; i += VL) {
      vf xi = LANE + (float)i; vf z = zr + t.zx * xi; vf d = LF(D + i); vi m = (z > d) & ((vi)(xi < (float)i1)); if (!any(m)) continue;
      vu a = vu{} + t.A, b = vu{} + t.B;
      if (e) {
        vf xs = xi + OX[s];
        vf g0 = e->g[0][0] + e->g[0][2] * ys + e->g[0][1] * xs, g1 = e->g[1][0] + e->g[1][2] * ys + e->g[1][1] * xs, g2 = e->g[2][0] + e->g[2][2] * ys + e->g[2][1] * xs;
        b = (packv(g0, g1, g2, S(0))) | (vu{} + (t.B & 0xff000000u));
        if (e->tex >= 0) {
          vf iw = 1.f / z; vf u = (e->u[0] + e->u[2] * ys + e->u[1] * xs) * iw, v = (e->v[0] + e->v[2] * ys + e->v[1] * xs) * iw; vf r, g, bl, al; sample(T[e->tex], e->lv, u, v, r, g, bl, al);
          if (t.draw & F_CUT) { m &= (al > .5f); if (!any(m)) continue; vf ia = 1.f / vmax(al, S(.01f)); a = packv(r * ia * e->cr, g * ia * e->cg, bl * ia * e->cb, S((t.A >> 24) / 255.f)); }
          else { vf k = 1 - al; a = packv(r + k * e->cr, g + k * e->cg, bl + k * e->cb, S((t.A >> 24) / 255.f)); }
        }
      }
      SF(D + i, sel(m, z, d)); SU(A + i, sel(m, a, LU(A + i))); SU(B + i, sel(m, b, LU(B + i)));
    }
  }
}
static void blendBand(const Tri &t, int b0, int b1) {
  int y0 = t.y0 > b0 ? t.y0 : b0, y1 = t.y1 < b1 - 1 ? t.y1 : b1 - 1; const Ext *e = &ex[t.ext]; bool add = t.draw & F_ADD;
  for (int s = 0; s < 4; s++) for (int y = y0; y <= y1; y++) {
    float ys = y + OY[s]; int i0, i1; rowspan(t, ys, OX[s], i0, i1); if (i0 >= i1) continue;
    float *D = D4 + (s * BAND + (y - b0)) * ST, *R = Rb + y * ST, *Gg = Gb + y * ST, *Bv = Bb + y * ST; float zr = t.z0 + t.zy * ys + t.zx * OX[s];
    for (int i = i0; i < i1; i += VL) {
      vf xi = LANE + (float)i; vf z = zr + t.zx * xi; vi m = (z > LF(D + i)) & ((vi)(xi < (float)i1)); if (!any(m)) continue;
      vf r = S(e->cr), g = S(e->cg), b = S(e->cb), al = S(e->al);
      if (e->tex >= 0) { vf xs = xi + OX[s], iw = 1.f / z; vf u = (e->u[0] + e->u[2] * ys + e->u[1] * xs) * iw, v = (e->v[0] + e->v[2] * ys + e->v[1] * xs) * iw; vf tr_, tg, tb, ta; sample(T[e->tex], e->lv, u, v, tr_, tg, tb, ta); vf ia = 1.f / vmax(ta, S(.004f)); tr_ *= ia; tg *= ia; tb *= ia; r *= tr_ * tr_; g *= tg * tg; b *= tb * tb; al *= ta; }
      vf k = sel(m, al * .25f, S(0));
      if (add) { SF(R + i, LF(R + i) + r * k); SF(Gg + i, LF(Gg + i) + g * k); SF(Bv + i, LF(Bv + i) + b * k); }
      else { SF(R + i, LF(R + i) + (r - LF(R + i)) * k); SF(Gg + i, LF(Gg + i) + (g - LF(Gg + i)) * k); SF(Bv + i, LF(Bv + i) + (b - LF(Bv + i)) * k); }
    }
  }
}

// frame parameter layout (see gfx.mjs)
enum { P_TAN = 12, P_LD = 13, P_LC = 16, P_SKY = 19, P_GND = 22, P_BD = 25, P_BC = 28, P_FOG = 31, P_FN = 34, P_FF = 35, P_FM = 36, P_BGT = 37, P_BGB = 40, P_SC = 43, P_SR = 46, P_SS = 47, P_AO = 48, P_DF = 49, P_DR = 50, P_DM = 51, P_BL = 52, P_VG = 53, P_EX = 54, P_SAT = 55, P_CON = 56, P_TINT = 57, P_AOR = 60, P_HZ = 61, P_SBIAS = 62 };
static float Lr[3], Lu[3], Ld[3];
static inline float dot3(const float *a, const float *b) { return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; }

static void shadeRow(int y, int b0) {
  const float f = 1.f / FL; float Y = (H * .5f - (y + .5f)) * f;
  float *R = Rb + y * ST, *Gg = Gb + y * ST, *Bv = Bb + y * ST, *Z = Zb + y * ST;
  // light-space affine terms: l = z*(a + X*b + Y*c) + d
  float rel[3] = {P_eye[0] - Fr[P_SC], P_eye[1] - Fr[P_SC + 1], P_eye[2] - Fr[P_SC + 2]}; float ir = SM * .5f / Fr[P_SR];
  float lx0 = dot3(rel, Lr) * ir + SM * .5f, ly0 = dot3(rel, Lu) * ir + SM * .5f, lz0 = dot3(rel, Ld);
  float lxr = (dot3(P_f, Lr) + Y * dot3(P_u, Lr)) * ir, lyr = (dot3(P_f, Lu) + Y * dot3(P_u, Lu)) * ir, lzr = dot3(P_f, Ld) + Y * dot3(P_u, Ld);
  float lxx = dot3(P_r, Lr) * ir, lyx = dot3(P_r, Lu) * ir, lzx = dot3(P_r, Ld); float dyw = P_f[1] + Y * P_u[1];
  float tb = (y + .5f) / H; float bg[3]; for (int k = 0; k < 3; k++) { float a = Fr[P_BGT + k], b = Fr[P_BGB + k]; bg[k] = a + (b - a) * tb; bg[k] *= bg[k]; }
  const float sbt = 2 * Fr[P_SR] / SM; const float *LC = Fr + P_LC, *SK = Fr + P_SKY, *GN = Fr + P_GND, *BC = Fr + P_BC, *FG = Fr + P_FOG; float ss = Fr[P_SS], fn = Fr[P_FN], fk = 1.f / (Fr[P_FF] - Fr[P_FN]), fm = Fr[P_FM], hz = Fr[P_HZ]; (void)hz; (void)dyw;
  for (int i = 0; i < W; i += VL) {
    int o0 = (y - b0) * ST + i; vf cr = S(0), cg = S(0), cb = S(0), zz = S(0); vf pr = S(0), pg = S(0), pb = S(0); vf d0 = S(0); vu a0 = vu{}, bb0 = vu{};
    vf X = (LANE + (float)i + .5f - W * .5f) * f;
    for (int s = 0; s < 4; s++) {
      int o = o0 + s * BAND * ST; vf d = LF(D4 + o); vu a = LU(A4 + o), b = LU(B4 + o); vi cov = d > 0;
      if (s) { vi diff = (vi)(a != a0) | (vi)(b != bb0) | ((d - d0 > d0 * .01f) | (d0 - d > d0 * .01f)); if (!any(diff)) { cr += pr; cg += pg; cb += pb; continue; } }
      vf r, g, bl; vf z = 1.f / vmax(d, S(1e-6f));
      if (any(cov)) {
        const float k = 1.f / 255; vf ar = toF(a & 255) * k, ag = toF((a >> 8) & 255) * k, ab = toF((a >> 16) & 255) * k, em = toF(a >> 24) * k; ar *= ar; ag *= ag; ab *= ab;
        vf nl = toF(b & 255) * k, hm = toF((b >> 8) & 255) * k, bk = toF((b >> 16) & 255) * k; vi rc = (vi)((b >> 24) & 1) != 0;
        vf sh = S(1); vi need = cov & rc & (nl > .004f);
        if (ss > 0 && any(need)) {
          vf lx = lx0 + z * (lxr + X * lxx) - 0.f, ly = ly0 + z * (lyr + X * lyx) - 0.f, lz = lz0 + z * (lzr + X * lzx) - sbt * (.7f + 1.5f * vmin(vsqrt(vmax(1 - nl * nl, S(0))) / vmax(nl, S(.05f)), S(5)));
          vi in = (lx > 2.f) & (lx < (float)(SM - 4)) & (ly > 2.f) & (ly < (float)(SM - 4)); need &= in;
          if (any(need)) {
            vf fx = vfloor(lx), fy = vfloor(ly); vf ax = lx - fx, ay = ly - fy; vi ix = (toI(fx)) & need, iy = (toI(fy)) & need; ix = (vi)sel(need, (vu)ix, vu{} + 2u); iy = (vi)sel(need, (vu)iy, vu{} + 2u);
            vf wx[3] = {(1 - ax), S(1), ax}, wy[3] = {(1 - ay), S(1), ay}; vf acc = S(0); int sst = SM + 32;
            for (int jy = 0; jy < 3; jy++) { vi base = (iy + (jy - 1)) * sst + ix - 1; vf row = S(0); for (int jx = 0; jx < 3; jx++) { vf dd = gatherF(SH, base + jx); row += sel(lz < dd, wx[jx], S(0)); } acc += row * wy[jy]; }
            acc *= .25f; sh = sel(need, 1 - ss + ss * acc, sh);
          }
        }
        vf kl = nl * sh, hg = 1 - hm;
        r = ar * (SK[0] * hm + GN[0] * hg + LC[0] * kl + BC[0] * bk + em * 1.0f); g = ag * (SK[1] * hm + GN[1] * hg + LC[1] * kl + BC[1] * bk + em * 1.0f); bl = ab * (SK[2] * hm + GN[2] * hg + LC[2] * kl + BC[2] * bk + em * 1.0f);
        vf un = (vf)(((vi)S(1)) & ((vi)((b >> 25) & 1) != 0)); r += (ar - r) * un; g += (ag - g) * un; bl += (ab - bl) * un;
        vf fo = clamp01((z - fn) * fk) * fm; fo = sel((vi)((b >> 26) & 1) != 0, S(0), fo); r += (FG[0] - r) * fo; g += (FG[1] - g) * fo; bl += (FG[2] - bl) * fo;
        r = sel(cov, r, S(bg[0])); g = sel(cov, g, S(bg[1])); bl = sel(cov, bl, S(bg[2]));
      } else { r = S(bg[0]); g = S(bg[1]); bl = S(bg[2]); }
      cr += r; cg += g; cb += bl; if (!s) { pr = r; pg = g; pb = bl; d0 = d; a0 = a; bb0 = b; zz = sel(cov, z, S(1e4f)); }
    }
    SF(R + i, cr * .25f); SF(Gg + i, cg * .25f); SF(Bv + i, cb * .25f); SF(Z + i, zz);
  }
}
static void blurQ(float *a, float *tmp, int w, int h, int r, int passes) {   // box blur, running sum
  int st = QW + 64; float k = 1.f / (2 * r + 1);
  for (int p = 0; p < passes; p++) {
    for (int y = 0; y < h; y++) { float *s = a + y * st, *d = tmp + y * st, acc = 0; for (int i = -r; i <= r; i++) acc += s[i < 0 ? 0 : i >= w ? w - 1 : i]; for (int x = 0; x < w; x++) { d[x] = acc * k; int i1 = x + r + 1, i0 = x - r; acc += s[i1 >= w ? w - 1 : i1] - s[i0 < 0 ? 0 : i0]; } }
    static float col[4096]; for (int x = 0; x < w; x++) col[x] = 0;
    for (int i = -r; i <= r; i++) { float *s = tmp + (i < 0 ? 0 : i >= h ? h - 1 : i) * st; for (int x = 0; x < w; x++) col[x] += s[x]; }
    for (int y = 0; y < h; y++) { float *d = a + y * st; int i1 = y + r + 1, i0 = y - r; float *s1 = tmp + (i1 >= h ? h - 1 : i1) * st, *s0 = tmp + (i0 < 0 ? 0 : i0) * st; for (int x = 0; x < w; x++) { d[x] = col[x] * k; col[x] += s1[x] - s0[x]; } }
  }
}
static inline vf bilin(const float *a, int st, int w, int h, vf x, float y) {
  int y0 = (int)floorf(y); float fy = y - y0; int y1 = y0 + 1; if (y0 < 0) y0 = 0; if (y1 < 0) y1 = 0; if (y0 > h - 1) y0 = h - 1; if (y1 > h - 1) y1 = h - 1;
  x = vmin(vmax(x, S(0)), S((float)w - 1.001f)); vf fx = vfloor(x); vf ax = x - fx; vi ix = toI(fx);
  vf a0 = gatherF(a + y0 * st, ix), a1 = gatherF(a + y0 * st, ix + 1), b0 = gatherF(a + y1 * st, ix), b1 = gatherF(a + y1 * st, ix + 1);
  vf p = a0 + (a1 - a0) * ax, q_ = b0 + (b1 - b0) * ax; return p + (q_ - p) * fy;
}
API void rast_frame(const float *fr, const float *dr, int nd, uint8_t *out) {
#ifdef PROF
  double t0_=now();
#endif
  memcpy(Fr, fr, 64 * 4); FL = H * .5f / Fr[P_TAN]; nTr = nEx = 0;
  // light basis
  float *l = Fr + P_LD; Ld[0] = -l[0]; Ld[1] = -l[1]; Ld[2] = -l[2]; float up[3] = {0, 1, 0}; if (fabsf(Ld[1]) > .95f) { up[1] = 0; up[2] = 1; }
  Lr[0] = up[1] * Ld[2] - up[2] * Ld[1]; Lr[1] = up[2] * Ld[0] - up[0] * Ld[2]; Lr[2] = up[0] * Ld[1] - up[1] * Ld[0]; float n = 1.f / sqrtf(dot3(Lr, Lr)); for (int k = 0; k < 3; k++) Lr[k] *= n;
  Lu[0] = Ld[1] * Lr[2] - Ld[2] * Lr[1]; Lu[1] = Ld[2] * Lr[0] - Ld[0] * Lr[2]; Lu[2] = Ld[0] * Lr[1] - Ld[1] * Lr[0];
  int sst = SM + 32; bool sh = Fr[P_SS] > 0; if (sh) for (int i = 0; i < sst * SM; i += VL) SF(SH + i, S(1e9f)); float ir = SM * .5f / Fr[P_SR];
  float aspw = (float)W / H, sx = 1.f / sqrtf(1 + Fr[P_TAN] * Fr[P_TAN] * aspw * aspw), sy = 1.f / sqrtf(1 + Fr[P_TAN] * Fr[P_TAN]);
  int opaqueEnd = 0;
  for (int pass = 0; pass < 2; pass++) {
    for (int di = 0; di < nd; di++) {
      const float *d = dr + di * 26; int fl = (int)d[1]; bool blend = fl & (F_BLEND | F_ADD); if (blend != (pass == 1)) continue;
      const Geom &g = G[(int)d[0]]; const float *M = d + 8; int tex = (int)d[2]; float al = d[3];
      float c[3] = {d[4], d[5], d[6]}, em = d[7];
      float bc[3]; for (int k = 0; k < 3; k++) bc[k] = M[k] * g.bs[0] + M[k + 3] * g.bs[1] + M[k + 6] * g.bs[2] + M[k + 9];
      float sc = 0; for (int k = 0; k < 3; k++) { float a = M[k * 3] * M[k * 3] + M[k * 3 + 1] * M[k * 3 + 1] + M[k * 3 + 2] * M[k * 3 + 2]; if (a > sc) sc = a; } float br = g.bs[3] * sqrtf(sc);
      float rel[3] = {bc[0] - P_eye[0], bc[1] - P_eye[1], bc[2] - P_eye[2]}; float vx = dot3(rel, P_r), vy = dot3(rel, P_u), vz = dot3(rel, P_f);
      bool vis = vz > -br + .02f && fabsf(vx) * sx - vz * sx * Fr[P_TAN] * aspw < br && fabsf(vy) * sy - vz * sy * Fr[P_TAN] < br;
      float lrel[3] = {bc[0] - Fr[P_SC], bc[1] - Fr[P_SC + 1], bc[2] - Fr[P_SC + 2]}; bool svis = sh && (fl & F_CAST) && !blend && fabsf(dot3(lrel, Lr)) < Fr[P_SR] + br && fabsf(dot3(lrel, Lu)) < Fr[P_SR] + br;
      if (!vis && !svis) continue;
      float N[9]; { const float *m = M; N[0] = m[4] * m[8] - m[5] * m[7]; N[1] = m[5] * m[6] - m[3] * m[8]; N[2] = m[3] * m[7] - m[4] * m[6]; N[3] = m[2] * m[7] - m[1] * m[8]; N[4] = m[0] * m[8] - m[2] * m[6]; N[5] = m[1] * m[6] - m[0] * m[7]; N[6] = m[1] * m[5] - m[2] * m[4]; N[7] = m[2] * m[3] - m[0] * m[5]; N[8] = m[0] * m[4] - m[1] * m[3]; }
      float det = M[0] * N[0] + M[1] * N[1] + M[2] * N[2]; float fs = det < 0 ? -1.f : 1.f;
      bool gour = g.n && !(fl & F_UNLIT); uint32_t fb = ((fl & F_RECV) ? 1u : 0u) | ((fl & F_UNLIT) ? 2u : 0u) | ((fl & F_NOFOG) ? 4u : 0u); fb <<= 24;
      for (int ti = 0; ti < g.nt; ti++) {
        const float *p = g.p + ti * 9; float w[3][3];
        for (int k = 0; k < 3; k++) { const float *q_ = p + k * 3; for (int j = 0; j < 3; j++) w[k][j] = M[j] * q_[0] + M[j + 3] * q_[1] + M[j + 6] * q_[2] + M[j + 9]; }
        if (svis) {   // shadow map
          float X[3], Y[3], Z_[3]; for (int k = 0; k < 3; k++) { float r[3] = {w[k][0] - Fr[P_SC], w[k][1] - Fr[P_SC + 1], w[k][2] - Fr[P_SC + 2]}; X[k] = dot3(r, Lr) * ir + SM * .5f; Y[k] = dot3(r, Lu) * ir + SM * .5f; Z_[k] = dot3(r, Ld); }
          float ar = (X[1] - X[0]) * (Y[2] - Y[0]) - (X[2] - X[0]) * (Y[1] - Y[0]);
          if (fabsf(ar) > 1e-6f) {
            float ia = 1.f / ar, d1 = Z_[1] - Z_[0], d2 = Z_[2] - Z_[0]; float zx = (d1 * (Y[2] - Y[0]) - d2 * (Y[1] - Y[0])) * ia, zy = (d2 * (X[1] - X[0]) - d1 * (X[2] - X[0])) * ia; float z0 = Z_[0] - zx * X[0] - zy * Y[0];
            float yl = fminf(Y[0], fminf(Y[1], Y[2])), yh = fmaxf(Y[0], fmaxf(Y[1], Y[2])); int ya = (int)ceilf(yl - .5f), yb = (int)ceilf(yh - .5f); if (ya < 0) ya = 0; if (yb > SM) yb = SM;
            for (int y = ya; y < yb; y++) {
              float yc = y + .5f, xa = 1e9f, xb = -1e9f; for (int e = 0; e < 3; e++) { int a = e, b = (e + 1) % 3; float y1 = Y[a], y2 = Y[b]; if ((y1 <= yc) != (y2 <= yc)) { float x = X[a] + (yc - y1) * (X[b] - X[a]) / (y2 - y1); if (x < xa) xa = x; if (x > xb) xb = x; } }
              int i0 = (int)ceilf(xa - .5f), i1 = (int)ceilf(xb - .5f); if (i0 < 0) i0 = 0; if (i1 > SM) i1 = SM; float *R = SH + y * sst; float zr = z0 + zy * yc + zx * .5f;
              for (int i = i0; i < i1; i += VL) { vf xi = LANE + (float)i; vf z = zr + zx * xi; vf o = LF(R + i); vi m = (z < o) & (vi)(xi < (float)i1); SF(R + i, sel(m, z, o)); }
            }
          }
        }
        if (!vis) continue;
        float e1[3] = {w[1][0] - w[0][0], w[1][1] - w[0][1], w[1][2] - w[0][2]}, e2[3] = {w[2][0] - w[0][0], w[2][1] - w[0][1], w[2][2] - w[0][2]};
        float nn[3] = {(e1[1] * e2[2] - e1[2] * e2[1]) * fs, (e1[2] * e2[0] - e1[0] * e2[2]) * fs, (e1[0] * e2[1] - e1[1] * e2[0]) * fs}; float tv[3] = {P_eye[0] - w[0][0], P_eye[1] - w[0][1], P_eye[2] - w[0][2]};
        float side = dot3(nn, tv); float flip = 1; if (side <= 0) { if (!(fl & F_DS)) continue; flip = -1; }
        V v[4]; float nl = dot3(nn, nn); if (nl < 1e-20f) continue; nl = flip / sqrtf(nl); for (int k = 0; k < 3; k++) nn[k] *= nl;
        const float *L = Fr + P_LD, *BD = Fr + P_BD;
        for (int k = 0; k < 3; k++) {
          float r[3] = {w[k][0] - P_eye[0], w[k][1] - P_eye[1], w[k][2] - P_eye[2]}; v[k].x = dot3(r, P_r); v[k].y = dot3(r, P_u); v[k].z = dot3(r, P_f);
          float m[3]; if (gour) { const float *q_ = g.n + ti * 9 + k * 3; for (int j = 0; j < 3; j++) m[j] = N[j] * q_[0] + N[j + 3] * q_[1] + N[j + 6] * q_[2]; float il = fs * flip / sqrtf(dot3(m, m) + 1e-20f); for (int j = 0; j < 3; j++) m[j] *= il; } else { m[0] = nn[0]; m[1] = nn[1]; m[2] = nn[2]; }
          v[k].a = fmaxf(0, dot3(m, L)); v[k].b = m[1] * .5f + .5f; v[k].c = fmaxf(0, dot3(m, BD));
          if (g.uv && tex >= 0) { v[k].u = g.uv[ti * 6 + k * 2] * d[20] + d[22]; v[k].v = g.uv[ti * 6 + k * 2 + 1] * d[21] + d[23]; } else v[k].u = v[k].v = 0;
        }
        float r = c[0], gg = c[1], b = c[2]; if (g.c) { const uint8_t *q_ = g.c + ti * 3; r *= q_[0] / 255.f; gg *= q_[1] / 255.f; b *= q_[2] / 255.f; }
        uint32_t A = pk(r, gg, b, em), B = pk(v[0].a, v[0].b, v[0].c, 0) | fb; float cr = r, cg = gg, cb = b;
        if (pass == 1) { float lt = 1; if (!(fl & F_UNLIT)) { lt = .55f + .45f * v[0].a; } cr = r * r * lt; cg = gg * gg * lt; cb = b * b * lt; }
        // near clip
        const float NZ = .06f; int in = (v[0].z > NZ) + (v[1].z > NZ) + (v[2].z > NZ); if (!in) continue;
        int tx = (g.uv && tex >= 0) ? tex : -1; int mode = pass;
        if (in == 3) addTri(v, A, B, gour, tx, mode, cr, cg, cb, al, false, fl);
        else {
          V o[4]; int no = 0; for (int k = 0; k < 3; k++) { const V &a = v[k], &e = v[(k + 1) % 3]; bool ia = a.z > NZ, ie = e.z > NZ; if (ia) o[no++] = a; if (ia != ie) { float t = (NZ - a.z) / (e.z - a.z); V n_; const float *fa = &a.x, *fe = &e.x; float *fn_ = &n_.x; for (int j = 0; j < 8; j++) fn_[j] = fa[j] + (fe[j] - fa[j]) * t; o[no++] = n_; } }
          addTri(o, A, B, gour, tx, mode, cr, cg, cb, al, false, fl); if (no == 4) { V o2[3] = {o[0], o[2], o[3]}; addTri(o2, A, B, gour, tx, mode, cr, cg, cb, al, false, fl); }
        }
      }
    }
    if (!pass) opaqueEnd = nTr;
  }
  TICK(0)
  // bin into bands
  int nb = (H + BAND - 1) / BAND; static int cnt[2][256]; memset(cnt, 0, sizeof cnt);
  for (int i = 0; i < nTr; i++) { int p = i >= opaqueEnd; for (int b = tr[i].y0 / BAND; b <= tr[i].y1 / BAND; b++) cnt[p][b + 1]++; }
  for (int p = 0; p < 2; p++) for (int b = 0; b < nb; b++) cnt[p][b + 1] += cnt[p][b];
  int need = cnt[0][nb] + cnt[1][nb]; if (need > capBl) { capBl = need * 2; free(bl); bl = (int *)malloc(capBl * 4); }
  static int pos[2][256]; for (int b = 0; b <= nb; b++) { pos[0][b] = cnt[0][b]; pos[1][b] = cnt[0][nb] + cnt[1][b]; }
  static int st0[2][257]; memcpy(st0[0], pos[0], sizeof pos[0]); memcpy(st0[1], pos[1], sizeof pos[1]);
  for (int i = 0; i < nTr; i++) { int p = i >= opaqueEnd; for (int b = tr[i].y0 / BAND; b <= tr[i].y1 / BAND; b++) bl[pos[p][b]++] = i; }
  for (int b = 0; b < nb; b++) {
    memset(D4, 0, 4 * ST * BAND * 4); memset(A4, 0, 4 * ST * BAND * 4); memset(B4, 0, 4 * ST * BAND * 4); int b0 = b * BAND, b1 = b0 + BAND < H ? b0 + BAND : H;
    for (int i = st0[0][b]; i < st0[0][b + 1]; i++) rasterBand(tr[bl[i]], b0, b1);
    TICK(1)
    for (int y = b0; y < b1; y++) shadeRow(y, b0);
    TICK(2)
    for (int i = st0[1][b]; i < st0[1][b + 1]; i++) blendBand(tr[bl[i]], b0, b1);
  }
  TICK(3)
  // ---- post
  int qs = QW + 64, hs = HW + 64; float foc = Fr[P_DF], ran = Fr[P_DR], dmx = Fr[P_DM], blm = Fr[P_BL], aos = Fr[P_AO];
  bool dof = dmx > 0;
  if (dof || blm > 0) {
    for (int y = 0; y < QH; y++) for (int x = 0; x < QW; x++) {
      float r = 0, g = 0, b = 0, w = 1e-5f, br = 0, bg = 0, bb = 0;
      for (int j = 1; j < 4; j += 2) for (int i = 0; i < 4; i += 2) { int o = (y * 4 + j) * ST + x * 4 + i + (j == 3); float R = Rb[o], G_ = Gb[o], B = Bb[o]; float c = (Zb[o] - foc) / ran; c = c < 0.02f ? 0.02f : c > 1 ? 1 : c; r += R * c; g += G_ * c; b += B * c; w += c; float m = R > G_ ? R : G_; m = m > B ? m : B; m = m > .85f ? (m - .85f) / m : 0; m = m > .8f ? .8f : m; br += R * m; bg += G_ * m; bb += B * m; }
      int o = y * qs + x; q[0][o] = r; q[1][o] = g; q[2][o] = b; q[3][o] = w; q[4][o] = br * .25f; q[5][o] = bg * .25f; q[6][o] = bb * .25f;
    }
    if (dof) { int r = (int)(dmx + .5f); if (r < 1) r = 1; for (int k = 0; k < 4; k++) blurQ(q[k], q[7], QW, QH, r, 2); for (int i = 0; i < qs * QH; i++) { float w = 1.f / (q[3][i] + 1e-6f); q[0][i] *= w; q[1][i] *= w; q[2][i] *= w; } }
    if (blm > 0) for (int k = 4; k < 7; k++) blurQ(q[k], q[7], QW, QH, 9, 2);
  }
  TICK(4)
  if (aos > 0) {
    float rad = Fr[P_AOR] * FL * .5f; static const float dx[8] = {1, .7f, 0, -.7f, -1, -.7f, 0, .7f}, dy[8] = {0, .7f, 1, .7f, 0, -.7f, -1, -.7f};
    for (int y = 0; y < HH; y++) for (int x = 0; x < HW; x += VL) {
      vf z; { const float *p = Zb + (y * 2) * ST + x * 2; vf a = LF(p), b = LF(p + VL); 
#if defined(__clang__)
        z = __builtin_shufflevector(a, b, 0, 2, 4, 6, 8, 10, 12, 14, 16, 18, 20, 22, 24, 26, 28, 30);
#else
        z = __builtin_shuffle(a, b, (vi){0, 2, 4, 6, 8, 10, 12, 14, 16, 18, 20, 22, 24, 26, 28, 30});
#endif
      }
      vf pr = vmin(rad / z, S(60)); vf acc = S(0); float jit = ((x ^ (y * 3)) & 1) ? .6f : 1.f; float jt2 = (y & 1) ? .55f : 1.f;
      for (int k = 0; k < 8; k++) {
        float f = jit * jt2 * ((k & 1) ? .6f : 1.f); vf sx_ = vmin(vmax(LANE + (float)x + dx[k] * f * pr, S(0)), S((float)HW - 1)), sy_ = vmin(vmax((float)y + dy[k] * f * pr, S(0)), S((float)HH - 1));
        vi ix = toI(sx_) * 2, iy = toI(sy_) * 2; vf zs = gatherF(Zb, iy * ST + ix); vf dz = z - zs - z * .006f; vf rng = S(Fr[P_AOR] * 1.6f);
        acc += sel((vi)(dz > 0), clamp01(dz * (1.f / (Fr[P_AOR] * .5f))) * clamp01(2 - dz / rng), S(0));
      }
      SF(ao2 + y * hs + x, sel(z > 500.f, S(0), clamp01(acc * .125f)));
    }
    // 5-tap blur each way
    for (int y = 0; y < HH; y++) { float *s = ao2 + y * hs, *d = ao + y * hs; for (int x = 0; x < HW; x++) { int a = x > 1 ? x - 2 : 0, b = x > 0 ? x - 1 : 0, c = x < HW - 1 ? x + 1 : x, e = x < HW - 2 ? x + 2 : HW - 1; d[x] = (s[a] + s[b] + s[x] + s[c] + s[e]) * .2f; } }
    for (int y = 0; y < HH; y++) { float *d = ao2 + y * hs; float *s[5]; for (int k = 0; k < 5; k++) { int j = y + k - 2; s[k] = ao + (j < 0 ? 0 : j >= HH ? HH - 1 : j) * hs; } for (int x = 0; x < HW; x++) d[x] = (s[0][x] + s[1][x] + s[2][x] + s[3][x] + s[4][x]) * .2f; }
  }
  TICK(5)
  float vg = Fr[P_VG], exv = Fr[P_EX], sat = Fr[P_SAT], con = Fr[P_CON]; const float *ti_ = Fr + P_TINT;
  static float rq[7][1200], ra[2200];
  auto vl = [](const float *a, int st, int w, int h, float y, float *d) { int y0 = (int)floorf(y); float fy = y - y0; int y1 = y0 + 1; if (y0 < 0) y0 = 0; if (y1 < 0) y1 = 0; if (y0 > h - 1) y0 = h - 1; if (y1 > h - 1) y1 = h - 1; const float *p = a + y0 * st, *r = a + y1 * st; for (int x = 0; x < w; x += VL) SF(d + x, LF(p + x) + (LF(r + x) - LF(p + x)) * fy); for (int k = 0; k < 20; k++) d[w + k] = d[w - 1]; };
  for (int y = 0; y < H; y++) {
    float ny = (y + .5f) / H * 2 - 1; const float *R = Rb + y * ST, *Gg = Gb + y * ST, *Bv = Bb + y * ST, *Z = Zb + y * ST; uint32_t *o = (uint32_t *)out + y * W; float qy = (y + .5f) * .25f - .5f, hy = (y + .5f) * .5f - .5f;
    if (dof) for (int k = 0; k < 3; k++) vl(q[k], qs, QW, QH, qy, rq[k]); if (blm > 0) for (int k = 4; k < 7; k++) vl(q[k], qs, QW, QH, qy, rq[k]); if (aos > 0) vl(ao2, hs, HW, HH, hy, ra);
    for (int x = 0; x < W; x += VL) {
      vf r = LF(R + x), g = LF(Gg + x), b = LF(Bv + x), z = LF(Z + x); vf xi = LANE + (float)x;
      if (dof || blm > 0) {
        vf qx = vmax((xi + .5f) * .25f - .5f, S(0)); vf fx = vfloor(qx); vf ax = qx - fx; vi ix = toI(fx), i1 = ix + 1;
        #define HL(a) (gatherF(a, ix) * (1 - ax) + gatherF(a, i1) * ax)
        if (dof) { vf c = clamp01((z - foc) / ran); if (any(c > .02f)) { r += (HL(rq[0]) - r) * c; g += (HL(rq[1]) - g) * c; b += (HL(rq[2]) - b) * c; } }
        if (aos > 0) { vf hx = vmax((xi + .5f) * .5f - .5f, S(0)); vf f2 = vfloor(hx); vf a2 = hx - f2; vi j0 = toI(f2); vf a = 1 - (gatherF(ra, j0) * (1 - a2) + gatherF(ra, j0 + 1) * a2) * aos; r *= a; g *= a; b *= a; }
        if (blm > 0) { r += HL(rq[4]) * blm; g += HL(rq[5]) * blm; b += HL(rq[6]) * blm; }
      }
      vf nx = (xi + .5f) * (2.f / W) - 1; vf vgm = 1 - vg * clamp01((nx * nx * .55f + ny * ny * .75f) - .25f); vf e = vgm * exv; r *= e * ti_[0]; g *= e * ti_[1]; b *= e * ti_[2];
      #define TM(v) ((v) * (1 + (v) * .06f) / (1 + (v) * .42f) * 1.24f)
      r = TM(r); g = TM(g); b = TM(b); r = vsqrt(vmax(r, S(0))); g = vsqrt(vmax(g, S(0))); b = vsqrt(vmax(b, S(0)));
      vf lu = r * .3f + g * .59f + b * .11f; r = lu + (r - lu) * sat; g = lu + (g - lu) * sat; b = lu + (b - lu) * sat;
      r = (r - .5f) * con + .5f; g = (g - .5f) * con + .5f; b = (b - .5f) * con + .5f;
      vu px = packv(r, g, b, S(1)); if (x + VL <= W) SU(o + x, px); else for (int k = 0; x + k < W; k++) o[x + k] = px[k];
    }
  }
  TICK(6)
#ifdef PROF
  if(++tn_==20){printf("geom+shadow %.1f raster %.1f shade %.1f blend %.1f dof/bloom %.1f ao %.1f final %.1f\n",tm_[0]/20,tm_[1]/20,tm_[2]/20,tm_[3]/20,tm_[4]/20,tm_[5]/20,tm_[6]/20);fflush(stdout);tn_=0;memset(tm_,0,sizeof tm_);}
#endif
}
API int rast_ntri() { return nTr; }
