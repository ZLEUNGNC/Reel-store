"""python3 kit/up.py QQ1 QQ2 ..: copies the finished videos into the quant-reels branch and pushes them about 350 MB at a time"""
import sys,json,os,shutil,subprocess,time
H=json.load(open("/tmp/have.json")); os.chdir(os.environ.get("QR","/home/claude/qr")); g=lambda *a:subprocess.run(['git',*a],capture_output=True,text=True)
batch=[];size=0;todo=sys.argv[1:]
def push():
    global batch,size
    if not batch: return
    g('add','--sparse','quant'); c=g('commit','-q','-m','Quant reels: '+' '.join(batch))
    for k in range(5):
        r=g('push','-q','origin','quant-reels')
        if r.returncode==0: print(time.strftime('%H:%M:%S'),'pushed',len(batch),size//10**6,'MB',*batch,flush=True); break
        print('push failed',r.stderr[-300:],flush=True); time.sleep(8*(k+1))
    else: sys.exit('gave up')
    batch=[];size=0
for i in todo:
    p=H[i]; s=os.path.getsize(p); assert s<99.5e6,(i,s)
    if size+s>350e6: push()
    os.makedirs("quant",exist_ok=True); d="quant/"+os.path.basename(p)
    if not os.path.exists(d) or os.path.getsize(d)!=s: shutil.copy(p,d)
    batch.append(i); size+=s
push(); print('ALL DONE',len(todo))
