from pathlib import Path
import re,csv,collections
from PIL import Image
root=Path(__file__).resolve().parents[1]
s=(root/'index.html').read_text()
with (root/'glide.csv').open() as source:
 classes={row['id']:row['class'] for row in csv.DictReader(source)}
counts=collections.Counter()
with Path(__file__).with_name('audit.csv').open('w') as f:
 out=csv.writer(f,lineterminator='\n')
 out.writerow(['id','pattern','class','limbs','checks'])
 for key,pattern,w,h,parts in re.findall(r"(\w+): \{ pattern: '(glide|biped|quadruped)', w: (\d+), h: (\d+), parts: \[(.*?)\] \}(?=,?[ \t]*\r?\n(?!      ))",s,re.S):
  counts[pattern]+=1
  flags=[]
  def check(name,size):
   path=root/'sprites'/name
   if not path.exists(): flags.append('missing:'+name)
   elif Image.open(path).size!=size: flags.append('size:'+name)
  check(key+'.png',(int(w),int(h)))
  limbs=0
  for line in parts.splitlines():
   file=re.search(r"file: '([^']+)'",line)
   if not file: continue
   box=re.search(r'box: \[([^\]]+)\]',line)
   size=int(w),int(h)
   if box:
    limbs+=int('-leg-' in file[1])
    x,y,r,b=map(int,box[1].split(','))
    size=r-x,b-y
   check(file[1],size)
  if pattern!='glide' and limbs<dict(biped=2,quadruped=4)[pattern]: flags.append('few')
  out.writerow([key,pattern,classes.get(key,""),limbs,' '.join(flags)])
print(counts)
