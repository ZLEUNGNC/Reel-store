"""One-off (ZL 30 Dec 23:38 "Clear the 28 GB"): the factory's clone on the laptop had fetched every branch of Reel-store, finished videos too.
Drops those copies from this clone's hidden .git folder, and only after checking that GitHub still has exactly the same thing and that this clone
holds nothing of its own. No video folder is touched. GITCLEAN in gpu/queue.txt runs it; it is written to finished/_gitclean.txt."""
import os, subprocess, sys
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); f = open(os.path.join(os.path.dirname(os.path.abspath(sys.argv[1])), '_gitclean.txt'), 'w', encoding='utf-8')
def say(*a): l = ' '.join(map(str, a)); print('gitclean:', l, flush=True); f.write(l + '\n'); f.flush()
def g(*a): r = subprocess.run(['git', *a], cwd=R, capture_output=True, text=True); return r.returncode, r.stdout.strip(), r.stderr.strip()[-300:]
def stop(m): say('STOPPED, nothing deleted:', m); sys.exit(0)
top = g('rev-parse', '--show-toplevel')[1]; size = lambda: sum(os.path.getsize(os.path.join(d, x)) for d, _, F in os.walk(os.path.join(top, '.git')) for x in F) / 1e9
if os.path.basename(top) != os.environ.get('CLEAN_NAME', 'gpu-factory'): stop('this is not the factory clone but ' + top)
for k, v in (('remote.origin.fetch', '+refs/heads/reel-source:refs/remotes/origin/reel-source'), ('gc.auto', '0'), ('maintenance.auto', 'false')): g('config', '--replace-all', k, v)
say(f'{top}: .git is {size():.1f} GB')
if g('for-each-ref', '--format=%(refname)', 'refs/heads', 'refs/tags', 'refs/stash')[1] != 'refs/heads/reel-source': stop('it has other branches, tags or stashes of its own')
c, there, e = g('ls-remote', '--heads', 'origin')
if c: stop('GitHub did not answer: ' + e)
there = {l.split()[1].split('/', 2)[2]: l.split()[0] for l in there.splitlines()}
g('fetch', '-q', 'origin'); own = g('rev-list', '--count', 'origin/reel-source..reel-source')
if own[0] or own[1] != '0': stop(f'it has {own[1]} commits that are not on GitHub {own[2]}')
drop = []
for l in g('for-each-ref', '--format=%(refname) %(objectname)', 'refs/remotes/origin')[1].splitlines():
    ref, sha = l.split(); b = ref.split('/', 3)[3]
    if b in ('reel-source', 'HEAD'): continue
    if there.get(b) != sha:   # GitHub has moved on since: fine as long as it still has this commit in that branch
        stop(f'{b} here is not what GitHub has now ({sha[:8]} and {str(there.get(b))[:8]})')
    drop.append((ref, sha))
if not drop: stop('there is nothing left to clear')
for ref, sha in drop: say('GitHub has the same', ref.split('/', 3)[3], sha[:10]); c, _, e = g('update-ref', '-d', ref, sha); c and say('could not drop it:', e)
c, _, e = g('repack', '-a', '-d', '-q'); say('packed again', '' if not c else 'with a problem: ' + e)
c, o, e = g('fsck', '--connectivity-only', '--no-dangling'); say('checked:', 'fine' if not c else 'PROBLEM ' + (o + e)[-300:])
if c: c, _, e = g('fetch', '-q', '--refetch', 'origin'); say('fetched the factory files again:', 'fine' if not c else e)
say(f'.git is now {size():.1f} GB')
