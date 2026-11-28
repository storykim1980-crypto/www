"""Chromium 출력된 가상 PDF의 기본 물리 페이지 검사. 전체 시각 품질 보장은 아님."""
import json,glob,os
import pymupdf
root=os.environ.get('OUTPUT_DIR','/home/user/deliverables')
files=sorted(glob.glob(os.path.join(root,'운세방앗간_대운기준개선_가상예시_*.pdf')))
if len(files)!=3:raise SystemExit('PDF 세 파일 필요')
result=[]
for f in files:
 d=pymupdf.open(f);outside=[];short=[]
 for i,p in enumerate(d):
  txt=p.get_text().strip()
  if i>0 and len(txt)<100:short.append({'page':i+1,'chars':len(txt)})
  for b in p.get_text('blocks'):
   if b[0]<-1 or b[1]<-1 or b[2]>p.rect.width+1 or b[3]>p.rect.height+1:outside.append(i+1)
 result.append({'file':os.path.basename(f),'pages':len(d),'textCharacters':sum(len(p.get_text()) for p in d),'shortPagesOtherThanCover':short,'outsideTextBlocks':outside})
with open('validation/chromium-pdf-inspection.json','w') as f:json.dump(result,f,ensure_ascii=False,indent=2)
print(json.dumps(result,ensure_ascii=False,indent=2))
if any(x['shortPagesOtherThanCover'] or x['outsideTextBlocks'] for x in result):raise SystemExit(1)
