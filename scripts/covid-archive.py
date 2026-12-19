"""Run with the path to covid-main/data/countries-aggregated.csv."""
import json,sys
from pathlib import Path
import pandas as pd
d=pd.read_csv(sys.argv[1],parse_dates=['Date']).sort_values('Date')
assert not d.duplicated(['Country','Date']).any()
assert not d[['Date','Country','Confirmed','Deaths']].isna().any().any()
assert len(d)==d.Country.nunique()*d.Date.nunique()
last=d.groupby(d.Date.dt.to_period('M')).Date.max()
dates=[d.Date.min(),*last]
series={}
for name,g in d.groupby('Country'):
    rows=g.set_index('Date').loc[dates,['Confirmed','Deaths']]
    series[name]=rows.values.tolist()
out={'dates':[v.strftime('%Y-%m-%d') for v in dates],'series':series}
Path(__file__).resolve().parents[1].joinpath('public/covid/archive.json').write_text(json.dumps(out,separators=(',',':')),encoding='utf8')
