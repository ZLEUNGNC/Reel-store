"""reels/script_*.txt -> voices/lines.json (one entry per spoken line)."""
import glob, hashlib, json, os, re
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
FISH = {  # library voices already listed in 06-voices, by role name
 'funny': 'ebcba4f5ad5c41008c214302a512f005', 'roblox': 'eb4bcc6dbb634e9eaee239c94266935e',
 'sam': '802e3bc2b27e49c2995d23ef70e6ac89', 'priya': '46e236a33f0e49ec977b6d5f3c639a41',
 'rp': 'beb44e5fac1e4b33a15dfcdcc2a9421d', 'deep': '860323c9e1354f6ea14079788b0bca0d',
 'jack': '4c26db2c00a346f687aa8ed984c418b5', 'cock': '12b9cf3b5adf4071a123c19cba476437',
 'liz': '2da039d5b3dd4a0bb9ebfd49180facae', 'mafia': 'bec5f475806b4c0d81ac2eea0ac8dd96',
 'scot': 'ac9ca52238b042d9a2d4f17026b1c3a6', 'grandpa': '86d2e997840443a1832c999ee71468b2',
 'german': 'cbd6119e1e274ea1ae02fcdb6540e399', 'germangirl': '177c2af48d884a498fe8e3f45a21fde9',
 'mark': 'edb4d200ed2f4eb8b9b58dd042e21c6a', 'southern': '772e1ba7da654abeb1b38634093f27a3',
 'ibra': '93e73be5bcb64e9bad4f249062472c48', 'frman': '064ff800f88048c29da4ad3d335ecbb7', 'frwoman': 'a9bd89d93bd24c91aa18fe2be835d07d',
 'uschad': 'd86c974f21fc4836a478758f3993fcf5', 'usguy': '440fb3c75e0844a7819405d9212e16bf', 'ukchad': 'fc24b343f33e41a58b593a33d17a008d',   # Fish library: 'Chad' (deep, American), 'Guy' (confident, American), 'British' (confident, deep, modern British)
 'frgirl': 'c2a6e8045a634648addb761baf6b3857', 'pro': '73770ea2927d46c19e461e7e812b2f95', 'miku': '75cea27272464f8e8a529c9105d40297', 'uncle': '8c220d312c914148aa00ce1f9f780c44',
}
ALIAS = {'calm': 'rp', 'kid': 'priya', 'liznan': 'liz', 'bro': 'mark', 'cool': 'deep', 'toff': 'rp', 'father': 'rp'}           # same voice, re-pitched when mixed
CROWD = ['cock', 'funny', 'jack', 'sam', 'liz']     # shouted lines are layered
SAY = [(r'(?i)\bsimplytk\.com\b', 'Simply T K dot com'), (r'\b1v1s\b', 'one V ones'), (r'\b1v1\b', 'one V one'), (r'\bOAs\b', 'O ayes'), (r'\bSimplyTK\b', 'Simply T K'), (r'\bHireVue\b', 'Hire View'), (r'\bO ?A\b', 'O A'), (r'\bDCF\b', 'D C F'), (r'\bQRT\b', 'Q R T'), (r'\bXTX\b', 'X T X'), (r'\bD\. E\. (?=\*?Shaw)', 'D E '), (r'\bG-Research\b', 'G Research'),
       (r'\bIMC\b', 'I M C'), (r'\bDRW\b', 'D R W'), (r'\bSIG\b', 'Sig'), (r'\bUBS\b', 'U B S'), (r'\bHSBC\b', 'H S B C'),
       (r'\bCVs\b', 'see vees'), (r'\bCV\b', 'C V'), (r'\bCEO\b', 'C E O'), (r'\bIT\b(?= has)', 'I T'), (r'\bOne V one\b', 'one V one'), (r'\bKOKO\b', 'Coco'), (r'\bIOU\b', 'I O U'), (r'\bHR\b', 'H R'), (r'\bPDF\b', 'P D F'), (r'\bOCaml\b', 'Oh Camel')]
def say(t):
    t = re.sub(r'\{([^|}]*)\|[^}]*\}', r'\1', t).replace('*', '')
    for a, b in SAY: t = re.sub(a, b, t)
    return t.replace('“', '"').replace('”', '"').strip()
def show(t): return re.sub(r'\{[^|}]*\|([^}]*)\}', r'\1', t)
def parse():
    reels = []
    for f in sorted(glob.glob(os.path.join(ROOT, 'reels', 'script_*.txt'))):
        for l in open(f, encoding='utf-8'):
            l = l.rstrip('\n')
            if l.startswith('# '):
                i, slug, firm, title = [x.strip() for x in l[2:].split('|')]
                reels.append({'id': i, 'slug': slug, 'firm': firm, 'title': title, 'voices': {}, 'lines': []})
            elif l.startswith('voices '):
                reels[-1]['voices'] = dict(x.split('=') for x in l[7:].split())
            elif ': ' in l:
                w, t = l.split(': ', 1); reels[-1]['lines'].append({'who': w, 'text': t})
    return reels
OLD = {l.split('|')[0][2:].strip() for f in glob.glob(os.path.join(ROOT, 'reels', 'script_[123].txt')) for l in open(f, encoding='utf-8') if l.startswith('# ')}
if __name__ == '__main__':
    reels = parse(); out = []; seen = set()
    for r in reels:
        for k, ln in enumerate(r['lines'], 1):
            v = r['voices'][ln['who']]
            for sub in (CROWD if v == 'crowd' else [ALIAS.get(v, v)]):
                text = say(ln['text']); h = hashlib.sha1((FISH[sub] + text).encode()).hexdigest()[:12]
                ln.setdefault('files', []).append(f'{sub}_{h}')
                if h not in seen: seen.add(h); out.append({'file': f'{sub}_{h}', 'voice': FISH[sub], 'text': text})
    SUNG = {('G20', 5): 'sungd_never', ('G20', 9): 'sungd_done'}   # chants made by build/shoutcrowd.py
    for r in reels:
        for k, ln in enumerate(r['lines'], 1):
            if (r['id'], k) in SUNG: ln['files'] = [SUNG[r['id'], k]]
    json.dump(out, open(os.path.join(ROOT, 'voices', 'lines.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=0)
    json.dump(reels, open(os.path.join(ROOT, 'reels', 'scripts.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=0)
    new = {f for r in reels if r['id'] not in OLD for l in r['lines'] for f in l['files']}; old = {f for r in reels if r['id'] in OLD for l in r['lines'] for f in l['files']}
    L2 = [l for l in out if l['file'] in new - old]; print(len(L2), 'new clips')
    print(len(reels), 'reels,', sum(len(r['lines']) for r in reels), 'lines,', len(out), 'voice clips to make')
