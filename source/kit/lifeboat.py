"""LIFEBOAT in gpu/queue.txt: zips Videos/Reels lifeboat (24 MB of old reel files that are not on GitHub) into finished/_lifeboat.zip, for the archive (31 Dec).
Only reads that folder. Leaves out the Coconut uploader, .env and key files, and any text file with something that looks like a key in it; those are named in the log, never shown.
  python3 kit/lifeboat.py DIR [FOLDER]      DIR is finished/gpu"""
import os, re, sys, zipfile
SRC = sys.argv[2] if len(sys.argv) > 2 else os.path.join(os.path.expanduser('~'), 'Videos', 'Reels lifeboat'); TO = os.path.join(os.path.dirname(os.path.abspath(sys.argv[1])), '_lifeboat.zip')
NAME = re.compile(r'coconut_autoupload|setup_coconut|\.env|(^|[^a-z])(api_?-?keys?|secrets?|tokens?|passwords?|credentials?|id_rsa|id_ed25519)([^a-z]|$)|\.(pem|key|pfx|p12|kdbx)$', re.I)
KEY = re.compile(rb'''(sk-[A-Za-z0-9_-]{20,}|gh[pousr]_[A-Za-z0-9]{30,}|github_pat_\w{30,}|AKIA[0-9A-Z]{16}|AIza[\w-]{30,}|-----BEGIN [A-Z ]*PRIVATE KEY|bearer\s+[\w.-]{20,}|(api|secret|access)[_-]?(key|token)["']?\s*[:=]\s*["']?[\w-]{16,})''', re.I)
if not os.path.isdir(SRC): sys.exit(print('lifeboat: the folder was not found'))
n = size = 0; out = []; odd = []
with zipfile.ZipFile(TO + '.part', 'w', zipfile.ZIP_DEFLATED) as z:
    for at, dirs, files in os.walk(SRC):
        dirs[:] = [d for d in dirs if not os.path.islink(os.path.join(at, d))]
        for f in sorted(files):
            p = os.path.join(at, f); rel = os.path.relpath(p, SRC)
            if NAME.search(f) or os.path.islink(p): out.append(rel); continue
            try: b = open(p, 'rb').read()
            except OSError as e: odd.append(rel); continue
            if KEY.search(b): out.append(rel); continue
            z.writestr(zipfile.ZipInfo(rel.replace(os.sep, '/'), (2026, 12, 31, 0, 0, 0)), b, zipfile.ZIP_DEFLATED); n += 1; size += len(b)
os.replace(TO + '.part', TO); print(f'lifeboat: {n} files, {size / 1e6:.0f} MB, zipped to {TO}')
if out: print(f'lifeboat: left out {len(out)}: ' + ', '.join(out[:20]))
if odd: print(f'lifeboat: could not be read, {len(odd)}: ' + ', '.join(odd[:20]))
