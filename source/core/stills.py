# python core/stills.py out.jpg cols width ID_t ID_t ...   contact sheet of still frames in /tmp/s
import sys; from PIL import Image
o,c,w=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]); L=sys.argv[4:]; h=int(w*16/9); r=-(-len(L)//c); S=Image.new('RGB',(c*(w+8),r*(h+8)))
for i,n in enumerate(L): S.paste(Image.open(f'/tmp/s/{n}.jpg').resize((w,h)),((i%c)*(w+8),(i//c)*(h+8)))
S.save(o,quality=88)
