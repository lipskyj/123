import json,re,html
OUT=__file__.rsplit('/build/',1)[0]+'/' if '/build/' in __file__ else '../';G=json.load(open(OUT+'build/games.json'));URL='https://lipskyj.github.io/123/games/'
A,B='<!--shelf-->','<!--/shelf-->'
for g in G:
    p=OUT+g['id']+'/index.html';s=open(p,encoding='utf-8').read()
    s=re.sub(re.escape(A)+'.*?'+re.escape(B)+r'\n?','',s,flags=re.S); s=re.sub(r'<meta name="claude:search"[^>]*>\n?','',s)
    q=lambda x:html.escape(x,quote=True)
    icon='' if re.search(r'<link\s+rel="icon"',s) else f'''<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' rx='14' fill='%23{g['c'][1:]}'/%3E%3Cpath d='M22 16l28 16-28 16z' fill='%23ffd257'/%3E%3C/svg%3E">'''
    head=f'''{A}<meta name="description" content="{q(g['qhe']+' '+g['she'])}"><meta name="theme-color" content="{g['c']}"><meta property="og:type" content="website"><meta property="og:title" content="{q(g['he'])}"><meta property="og:description" content="{q(g['qhe'])}"><meta property="og:image" content="{URL}art/{g['id']}-share.jpg"><meta property="og:url" content="{URL}{g['id']}/"><meta name="twitter:card" content="summary_large_image">{icon}'''
    if g['id'] in('rjukan','masada','caesarea'): head+='<style>@media(max-width:610px){#cover footer{flex-wrap:wrap;justify-content:center;gap:2px 14px;font-size:12px}#cover footer a,#cover footer span{max-width:none;font-size:10px;text-align:center}#cover footer .country{flex-basis:100%;justify-content:center}}</style>'
    head+=B+'\n'
    i=s.index('</title>')+8; s=s[:i]+'\n'+head+s[i:].lstrip('\n')
    if g.get('page'): open(p,'w',encoding='utf-8').write(s); p=OUT+g['id']+'/'+g['page']; s=open(p,encoding='utf-8').read(); s=re.sub(re.escape(A)+'.*?'+re.escape(B)+r'\n?','',s,flags=re.S)  # the page that index.html loads
    if not g.get('alone'): j=s.rindex('</body>'); s=s[:j]+f'''{A}<script src="../shared/home.js" data-on="{q(g['title'])}" data-side="{g['side']}"></script><script type="module" src="../shared/count.js" data-page="{g['id']}" data-title="{q(g['he'])}" data-on="{q(g['title'])}" data-side="{g['side']}"></script>{B}\n'''+s[j:]
    open(p,'w',encoding='utf-8').write(s)
