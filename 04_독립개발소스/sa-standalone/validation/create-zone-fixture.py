"""Python 표준 라이브러리 zoneinfo의 월별 표본 생성. 같은 IANA 계통이므로 역사 독립검증은 아님."""
from datetime import datetime,timezone
from zoneinfo import ZoneInfo
import json,sys
rows=[]
for zone in ['Asia/Seoul','Asia/Tokyo']:
 for year in range(1920,2021):
  for month in range(1,13):
   for hour in [0,12]:
    d=datetime(year,month,15,hour,0,tzinfo=ZoneInfo(zone)); t=d.astimezone(timezone.utc)
    rows.append(dict(zone=zone,year=year,month=month,day=15,hour=hour,minute=0,instant=int(t.timestamp()*1000),offset=int(d.utcoffset().total_seconds()/60),dst=int(d.dst().total_seconds()/60)))
with open(sys.argv[1],'w') as f: json.dump(rows,f)
