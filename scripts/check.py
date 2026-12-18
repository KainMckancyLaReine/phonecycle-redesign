"""Static regression check for generated NL/EN pages. Run with Python 3."""
import sys, json, xml.etree.ElementTree as ET
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlparse
from collections import Counter
root=Path(sys.argv[1] if len(sys.argv)>1 else '.').resolve()
production='--production' in sys.argv
class Page(HTMLParser):
 def __init__(self):super().__init__();self.tags=[];self.ids=[];self.images=[];self.links=[];self.meta={};self.title='';self.reading=False;self.lang='';self.schema='';self.read_schema=False
 def handle_starttag(self,t,a):
  a=dict(a);self.tags.append(t)
  if 'id' in a:self.ids.append(a['id'])
  if t=='html':self.lang=a['lang']
  if t=='img':self.images.append(a)
  if t in ['a','link','script']:self.links.append(a)
  if t=='meta':self.meta[a.get('name',a.get('property',''))]=a.get('content')
  if t=='title':self.reading=True
  if t=='script' and a.get('type')=='application/ld+json':self.read_schema=True
 def handle_endtag(self,t):
  if t=='title':self.reading=False
  if t=='script':self.read_schema=False
 def handle_data(self,d):
  if self.reading:self.title+=d
  if self.read_schema:self.schema+=d
files=sorted(root.rglob('index.html'));assert len(files)==14,len(files)
titles=set();descriptions=set();canonicals=set()
pages={}
for f in files:
 html=f.read_text();p=Page();p.feed(html);pages[f]=p
 assert 'data-carbon-phase' not in html,(f,'removed CO2 phase label')
 if 'for-businesses' in f.relative_to(root).parts:
  assert html.count('data-teardown data-preview-paused=')==1 and 'data-native-phone' not in html and '<iframe' not in html and 'Peter_D' not in html and 'sketchfab.com' not in html,(f,'local business teardown')
 elif f.relative_to(root).as_posix() in ('index.html','en/index.html'):
  assert html.count('data-native-phone')==1 and 'data-teardown data-preview-paused=' not in html,(f,'home phone')
 assert not any(x in p.title.lower() for x in ('demo','ontwerpconcept','demonstration')),(f,'page title');
 if 'credits' in f.relative_to(root).parts: assert 'data-license-gate' in html and 'data-payload=' in html and 'type="password"' in html and 'Peter_D' not in html
 if 'attribution' in f.relative_to(root).parts: assert 'Peter_D' in html and 'creativecommons.org/licenses/by/4.0/' in html
 assert p.tags.count('h1')==1,(f,'h1');assert p.tags.count('main')==1,(f,'main')
 assert len(set(p.ids))==len(p.ids),(f,[k for k,n in Counter(p.ids).items() if n>1])
 assert p.meta['robots'].startswith('index,follow' if production else 'noindex,follow')
 assert p.title and p.title not in titles and p.meta['description'] not in descriptions
 titles.add(p.title);descriptions.add(p.meta['description'])
 canonical=[x['href'] for x in p.links if x.get('rel')=='canonical'];assert len(canonical)==1 and canonical[0] not in canonicals;canonicals.add(canonical[0])
 assert p.meta['og:url']==canonical[0]
 structured=json.loads(p.schema);assert structured['@graph'][1]['url']==canonical[0]
 assert {x.get('hreflang') for x in p.links if x.get('rel')=='alternate'}=={'nl','en','x-default'}
 assert p.lang==('en' if 'en' in f.relative_to(root).parts else 'nl')
 for a in p.images:
  src=a['src'];assert 'alt' in a,(f,a)
  if not src.startswith('http'):assert (f.parent/src).is_file(),(f,src)
 print(f.relative_to(root),'OK')
for f,p in pages.items():
 for a in p.links:
  href=a.get('href',a.get('src',''))
  if href.startswith(('http','mailto:','tel:')) or not href:continue
  name=href.split('#')[0].split('?')[0];target=(f.parent/name).resolve() if name else f
  if target.is_dir():target=target/'index.html'
  assert target.exists(),(f,href)
  if '#' in href and target in pages:assert href.split('#')[-1] in pages[target].ids,(f,href)
if production:
 document=ET.parse(root/'sitemap.xml')
 assert len(document.getroot())==14
 assert 'Sitemap:' in (root/'robots.txt').read_text()
print('PASS: 14 pages, heading structure, assets, internal links, metadata and language alternates')
