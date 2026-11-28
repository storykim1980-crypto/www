"""zoneinfo 대조용: UTC 한 시간 간격으로 관측한 모든 1920~2020 한국/일본 오프셋 전환 양측 벽시계 표본."""
from datetime import datetime,timezone,timedelta
from zoneinfo import ZoneInfo
import json,sys
rows=[]; summary={}
for zone in ['Asia/Seoul','Asia/Tokyo']:
 z=ZoneInfo(zone);u=datetime(1920,1,1,tzinfo=timezone.utc);end=datetime(2021,1,1,tzinfo=timezone.utc);prev=u.astimezone(z).utcoffset();transitions=[]
 while u<end:
  u+=timedelta(hours=1);offset=u.astimezone(z).utcoffset()
  if offset!=prev:
   transitions.append(u);prev=offset
 summary[zone]=len(transitions)
 for t in transitions:
  # 벽시계 전환 전/후 양쪽을 중심으로 ±3시간을 30분 간격으로 표본.
  walls=set()
  for centre in [(t-timedelta(minutes=1)).astimezone(z).replace(tzinfo=None),t.astimezone(z).replace(tzinfo=None)]:
   centre=centre.replace(minute=0,second=0,microsecond=0)
   for delta in range(-180,181,30):walls.add(centre+timedelta(minutes=delta))
  for w in sorted(walls):
   inst=set()
   for fold in [0,1]:
    u2=w.replace(tzinfo=z,fold=fold).astimezone(timezone.utc)
    if u2.astimezone(z).replace(tzinfo=None)==w:inst.add(int(u2.timestamp()*1000))
   rows.append(dict(zone=zone,year=w.year,month=w.month,day=w.day,hour=w.hour,minute=w.minute,instants=sorted(inst)))
with open(sys.argv[1],'w') as f:json.dump(dict(summary=summary,rows=rows),f)
print(summary,'cases',len(rows))
