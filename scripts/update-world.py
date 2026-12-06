"""Rebuild the offline atlas. Run with GDAL's Python (e.g. /usr/bin/python3).
Sources may be supplied as local snapshots to repeat a release offline.
Keep the checked-in flag SVGs when updating the geography data.
"""
import argparse
import csv
import io
import json
import subprocess
import urllib.request
from pathlib import Path
from osgeo import ogr

ROOT = Path(__file__).resolve().parents[1]
WORLD = ROOT / 'public/world'
OTHER = set('AI AQ AS AW AX BL BM BQ BV CC CK CW CX EH FK FO GF GG GI GL GP GS GU HK HM IM IO JE KY MF MO MP MQ MS NC NF NU PF PM PN PR RE SH SJ SX TC TF TK TW UM VG VI WF YT'.split())
EXTRA = set('FO GI GL IM JE GG PR AX'.split())
REGIONS = {
 'Northern America':'América Setentrional','Central America':'América Central','Caribbean':'Caribe','South America':'América do Sul','Eastern Africa':'África Oriental','Middle Africa':'África Central','Northern Africa':'Norte da África','Southern Africa':'África Austral','Western Africa':'África Ocidental','Eastern Asia':'Ásia Oriental','South-eastern Asia':'Sudeste Asiático','Western Asia':'Ásia Ocidental','Southern Asia':'Sul da Ásia','Central Asia':'Ásia Central','Eastern Europe':'Europa Oriental','Northern Europe':'Europa Setentrional','Southern Europe':'Europa Meridional','Western Europe':'Europa Ocidental','Australia and New Zealand':'Austrália e Nova Zelândia','Melanesia':'Melanésia','Micronesia':'Micronésia','Polynesia':'Polinésia'
}
CAPITALS = dict(line.split(':',1) for line in """AD:Andorra-a-Velha
AE:Abu Dhabi
AF:Cabul
AM:Erevã
AT:Viena
AU:Camberra
AZ:Baku
BD:Daca
BE:Bruxelas
BF:Uagadugu
BG:Sófia
BH:Manama
BR:Brasília
BT:Timbu
CH:Berna
CI:Yamoussoukro
CM:Iaundê
CN:Pequim
CO:Bogotá
CR:San José
CY:Nicósia
CZ:Praga
DE:Berlim
DJ:Djibuti
DK:Copenhague
DZ:Argel
EE:Tallinn
ES:Madri
ET:Adis Abeba
FI:Helsinque
FO:Tórshavn
GB:Londres
GD:Saint George’s
GE:Tbilisi
GH:Acra
GR:Atenas
GT:Cidade da Guatemala
HT:Porto Príncipe
HU:Budapeste
ID:Jacarta
IL:Jerusalém
IN:Nova Délhi
IQ:Bagdá
IR:Teerã
IS:Reiquiavique
IT:Roma
JO:Amã
JP:Tóquio
KE:Nairóbi
KG:Bisqueque
KI:Tarawa do Sul
KR:Seul
KW:Cidade do Kuwait
KZ:Astana
LB:Beirute
LK:Sri Jayawardenepura Kotte
LT:Vilnius
LU:Luxemburgo
LY:Trípoli
MA:Rabat
MC:Mônaco
MD:Chișinău
MM:Naypyidaw
MN:Ulan Bator
MT:Valeta
MV:Malé
MX:Cidade do México
NE:Niamei
NI:Manágua
NL:Amsterdã
NP:Catmandu
NR:Yaren
OM:Mascate
PA:Cidade do Panamá
PL:Varsóvia
PS:Jerusalém Oriental
PT:Lisboa
PW:Ngerulmud
PY:Assunção
RO:Bucareste
RS:Belgrado
RU:Moscou
SA:Riade
SC:Vitória
SD:Cartum
SE:Estocolmo
SG:Singapura
SI:Liubliana
SN:Dacar
SO:Mogadíscio
ST:São Tomé
SY:Damasco
TD:N'Djamena
TG:Lomé
TH:Bangcoc
TL:Díli
TN:Túnis
TR:Ancara
UA:Kyiv
US:Washington, D.C.
UY:Montevidéu
UZ:Tashkent
VA:Cidade do Vaticano
VN:Hanói
YE:Saná
ZA:Pretória""".splitlines())
NOTES = {
 'BR':'O Brasil faz fronteira com a França pela Guiana Francesa.',
 'GB':'A Union Jack reúne as cruzes de São Jorge, Santo André e São Patrício.',
 'ZA':'Pretória é a capital executiva. A Cidade do Cabo abriga o Parlamento e Bloemfontein é a sede da Suprema Corte de Apelação.',
 'NR':'Nauru não tem capital oficial. O distrito de Yaren concentra órgãos do governo.',
 'NL':'Amsterdã é a capital; o governo e o Parlamento se reúnem em Haia.',
 'BO':'Sucre é a capital constitucional. La Paz é a sede do governo.',
 'SZ':'Mbabane é a sede administrativa e Lobamba abriga o Parlamento.',
 'PS':'Jerusalém Oriental é a capital reivindicada pela Palestina. Ramala funciona como centro administrativo.',
 'IL':'Israel considera Jerusalém sua capital; o estatuto internacional da cidade é disputado.',
 'VA':'A Santa Sé é Estado observador na ONU. O território representado no mapa é a Cidade do Vaticano.',
 'CH':'Berna é a cidade federal e sede do governo da Suíça.',
 'LK':'Sri Jayawardenepura Kotte abriga o Parlamento. Colombo também concentra funções governamentais.',
 'BJ':'Porto-Novo é a capital oficial; Cotonou concentra parte importante da administração.',
 'TZ':'Dodoma é a capital da Tanzânia. Dar es Salaam fica no litoral do oceano Índico.',
 'MY':'Kuala Lumpur é a capital; Putrajaya concentra órgãos da administração federal.',
 'AU':'Camberra é a capital australiana e fica no interior do país.',
 'EG':'O canal de Suez liga o mar Mediterrâneo ao mar Vermelho.',
 'PA':'O canal do Panamá conecta o Atlântico ao Pacífico.',
 'LS':'Todo o território do Lesoto é cercado pela África do Sul.',
 'SM':'São Marino é cercado pelo território da Itália.',
 'MN':'A Mongólia faz fronteira terrestre somente com a Rússia e a China.',
 'UY':'O rio Uruguai forma parte da fronteira com a Argentina.',
 'AR':'Os Andes acompanham parte da fronteira ocidental da Argentina.',
 'CL':'O deserto do Atacama fica no norte do Chile.',
 'PE':'A cidade histórica de Machu Picchu fica nos Andes peruanos.',
 'NP':'A fronteira entre Nepal e China passa pelo monte Everest.',
 'ID':'A Indonésia ocupa milhares de ilhas e divide a ilha de Bornéu com Malásia e Brunei.',
 'FR':'Além da parte europeia, a França inclui territórios ultramarinos.',
 'EC':'As ilhas Galápagos pertencem ao Equador e ficam no oceano Pacífico.',
 'JP':'Honshu é a maior ilha do arquipélago japonês.',
 'CA':'O Canadá tem costas nos oceanos Atlântico, Pacífico e Ártico.',
 'BT':'O Butão está localizado no Himalaia entre a China e a Índia.',
 'AF':'A representação usada aqui corresponde à bandeira tricolor da República. As autoridades de facto usam outra bandeira.',
 'GQ':'A capital foi transferida de Malabo para Ciudad de la Paz em 2026.'
}
URLS = {'geonames':'https://download.geonames.org/export/dump/countryInfo.txt','regions':'https://raw.githubusercontent.com/lukes/ISO-3166-Countries-with-Regional-Codes/master/all/all.csv','population':'https://api.worldbank.org/v2/country/all/indicator/SP.POP.TOTL?date=2024&format=json&per_page=400','languages':'https://raw.githubusercontent.com/unicode-org/cldr-json/main/cldr-json/cldr-core/supplemental/territoryInfo.json'}
def jsonout(file,obj):
 file.write_text(json.dumps(obj,ensure_ascii=False,separators=(',',':'))+'\n')
def local_names(kind,codes):
 script="const x=new Intl.DisplayNames(['pt-BR'],{type:process.argv[1]});let a=JSON.parse(require('fs').readFileSync(0));console.log(JSON.stringify(Object.fromEntries(a.map(s=>{try{return [s,x.of(s.replaceAll('_','-'))]}catch{return [s,s]}}))))"
 return json.loads(subprocess.check_output(['node','-e',script,kind],input=json.dumps(sorted(codes)).encode()))
def geo_shapes(file):
 dataset=ogr.Open(str(file))
 coordinates={};features=[]
 for f in dataset.GetLayerByName('countries'):
  iso=f['iso_a2']
  if iso not in active or iso=='VA':continue
  geom=f.GetGeometryRef();pieces=sorted(list(geom),key=lambda p:p.Area(),reverse=True);parts=[]
  for piece in pieces:
   if not piece or (parts and piece.Area()<0.22):continue
   # Relative tolerance preserves geographically small states and island details.
   simple=piece.SimplifyPreserveTopology(min(.13,max(.00003,piece.Area()**.5*.012)))
   if simple is None or simple.IsEmpty():simple=piece
   rings=json.loads(simple.ExportToJson())['coordinates']
   parts.append([[[round(x,4),round(y,4)] for x,y in ring] for ring in rings])
  if not parts:continue
  p=pieces[0].PointOnSurface();coordinates[iso]=[round(p.GetX(),4),round(p.GetY(),4)]
  features.append({'type':'Feature','properties':{'iso':iso},'geometry':{'type':'MultiPolygon','coordinates':parts}})
 # GADM/geoBoundaries simplified outline via Minnesota Biodiversity Atlas (see sources).
 coordinates['VA']=[12.4527,41.9035]
 features.append({'type':'Feature','properties':{'iso':'VA'},'geometry':{'type':'Polygon','coordinates':[[[12.45550,41.90746],[12.45041,41.90645],[12.44574,41.90186],[12.45160,41.90037],[12.45800,41.90122],[12.45771,41.90583],[12.45550,41.90746]]]}})
 return coordinates,{'type':'FeatureCollection','features':features}
if __name__=='__main__':
 ap=argparse.ArgumentParser(description=__doc__)
 for k in URLS:ap.add_argument('--'+k,type=Path)
 ap.add_argument('--map',type=Path,default=Path('/usr/share/qgis/resources/data/world_map.gpkg'));args=ap.parse_args()
 def source(k):
  f=getattr(args,k)
  if f:return f.read_text()
  with urllib.request.urlopen(URLS[k],timeout=120) as response:return response.read().decode('utf-8-sig')
 regions={row['alpha-2']:row for row in csv.DictReader(io.StringIO(source('regions')))}
 active=(set(regions)-OTHER)|EXTRA
 countries={row[0]:row+['']*3 for row in csv.reader(io.StringIO(source('geonames')),delimiter='\t') if row and row[0] in active}
 pops=json.loads(source('population'))
 if isinstance(pops,list):pops={e['country']['id']:e['value'] for e in pops[1] if e['value'] is not None}
 # World Bank uses alternate identifiers for these countries.
 for wb,iso in [('GZ','PS'),('JG',''),('KV','XK')]:
  if iso and wb in pops:pops[iso]=pops[wb]
 pops['VA']=882
 official=json.loads(source('languages'))
 if 'supplemental' in official:official={code:{key:lang['_officialStatus'] for key,lang in val.get('languagePopulation',{}).items() if '_officialStatus' in lang} for code,val in official['supplemental']['territoryInfo'].items()}
 names=local_names('region',active);names.update({'VA':'Santa Sé (Vaticano)','PS':'Palestina'})
 currencies=local_names('currency',{r[10] for r in countries.values() if r[10]}|{'EUR'})
 languages=local_names('language',{lang for code,languages in official.items() for lang in languages}|{abbr.split('-')[0] for row in countries.values() for abbr in row[15].split(',') if abbr})
 coords,shapes=geo_shapes(args.map);records=[]
 for iso in sorted(active):
  row=countries[iso];mapping=regions[iso];region=REGIONS[mapping['intermediate-region'] or mapping['sub-region']]
  continent={'Americas':'América','Europe':'Europa','Asia':'Ásia','Africa':'África','Oceania':'Oceania'}[mapping['region']]
  currency='EUR' if iso=='BG' else row[10];stat=official.get(iso,{});langs=list(dict.fromkeys(languages.get(l.split('-')[0],l) for l in row[15].split(',') if l))
  if iso=='BR':langs=['português']
  capitals=CAPITALS.get(iso,row[5].strip());borders=[k for k in row[17].split(',') if k]
  if iso=='BR':borders=['FR' if k=='GF' else k for k in borders]
  if iso=='FR':borders=list(dict.fromkeys(borders+['BR','SR']))
  lan=lambda status:list(dict.fromkeys(languages.get(l,l) for l,s in stat.items() if s==status))
  if iso=='AF':stat={'prs':'official','ps':'official'}
  if iso=='GB':fact=NOTES[iso]
  elif iso in NOTES:fact=NOTES[iso]
  elif borders:fact='Uma fronteira terrestre liga '+names[iso]+' a '+names.get(borders[0],borders[0])+'.'
  else:fact=names[iso]+' integra a região '+region+' e não tem fronteiras terrestres com outros países.'
  records.append(dict(iso=iso,iso3=row[1],name=names[iso],capital=capitals,continent=continent,region=region,currency=currencies.get(currency,currency),currencyCode=currency,languages=langs,officialLanguages=lan('official'),deFactoLanguages=lan('de_facto_official'),population=pops.get(iso),populationYear=2024 if pops.get(iso) is not None else None,area=float(row[6]),coordinates=coords[iso],borders=borders,status='territory' if iso in EXTRA else 'observer' if iso in {'PS','VA'} else 'member',flag='world/flags/'+iso+'.svg',fact=fact))
 assert len([r for r in records if r['status']=='member'])==193
 assert len([r for r in records if r['status']=='observer'])==2
 assert all((r['population'] and r['capital'] and r['area']>0 and len(r['coordinates'])==2 and (ROOT/'public'/r['flag']).is_file()) for r in records if r['status']!='territory')
 jsonout(WORLD/'countries.json',records);jsonout(WORLD/'geography.geojson',shapes)
 print('Wrote',len(records),'records and',len(shapes['features']),'geometries.')
