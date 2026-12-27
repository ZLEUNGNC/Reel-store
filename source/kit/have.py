"""python3 kit/have.py FOLDER : lists the finished videos in FOLDER in /tmp/have.json (reel number -> file). kit/vid.py, kit/moments.py and kit/up.py read it"""
import json,os,sys
H={f.split("-")[0]:os.path.join(sys.argv[1],f) for f in sorted(os.listdir(sys.argv[1])) if f.endswith(".mp4")}
json.dump(H,open("/tmp/have.json","w")); print(len(H),"videos",*list(H)[:60])
