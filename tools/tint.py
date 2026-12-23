#!/usr/bin/env python3
"""Turns every blue-family CSS colour into hsl(calc(H + var(--dh,0)),S,L) so the
accent picker recolours the whole app while keeping the design. Safe to re-run."""
import re, glob, colorsys

def conv(r,g,b,a=None):
    h,l,s = colorsys.rgb_to_hls(r/255,g/255,b/255)
    H = h*360
    if not (185 <= H <= 235 and s >= .12 and .02 < l < .985): return None
    L = '%s%%' % round(l*100,1)
    if s > .7 and .3 < l < .75: L = 'calc(%s + var(--dl,0%%))' % L  # purple/red need to be lighter
    body = 'calc(%d + var(--dh,0)),%s%%,%s' % (round(H), round(s*100,1), L)
    return 'hsl(%s)'%body if a is None else 'hsla(%s,%s)'%(body,a)

def hexrep(m):
    x = m.group(1)
    if len(x) in (3,4): x = ''.join(c*2 for c in x)
    r,g,b = (int(x[i:i+2],16) for i in (0,2,4))
    a = None if len(x)==6 else str(round(int(x[6:],16)/255,3))
    return conv(r,g,b,a) or m.group(0)

def rgbrep(m):
    return conv(int(m.group(1)),int(m.group(2)),int(m.group(3)),m.group(4).strip() if m.group(4) else None) or m.group(0)

def tint(s):
    s = re.sub(r'rgba\(\s*var\(--acr,\s*0,\s*191,\s*255\)\s*,\s*([^()]+?)\)', r'hsla(calc(195 + var(--dh,0)),100%,calc(50% + var(--dl,0%)),\1)', s)
    s = re.sub(r'rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*([^()]+?))?\)', rgbrep, s)
    return re.sub(r'(?<![\w&])#([0-9a-fA-F]{8}|[0-9a-fA-F]{6}|[0-9a-fA-F]{4}|[0-9a-fA-F]{3})(?![\w-])', hexrep, s)

def html(s):
    s = re.sub(r'(<style[^>]*>)(.*?)(</style>)', lambda m: m.group(1)+tint(m.group(2))+m.group(3), s, flags=re.S)
    return re.sub(r'(\sstyle=")([^"]*)(")', lambda m: m.group(1)+tint(m.group(2))+m.group(3), s)

for f in glob.glob('*.css'): 
    s=open(f,encoding='utf8').read(); open(f,'w',encoding='utf8').write(tint(s))
for f in glob.glob('*.html'):
    if f.startswith('google'): continue
    s=open(f,encoding='utf8').read(); open(f,'w',encoding='utf8').write(html(s))
# JS files whose colours are only used inside CSS
for f in ['welcome.js','assistant.js','qa.js','home.js','header.js','cloud.js','tabbar.js','tools/build-learn.js']:
    s=open(f,encoding='utf8').read()
    s = html(s) if f.endswith('build-learn.js') else tint(s)
    if f.endswith('build-learn.js'):
        s=s.replace('content="hsl(calc(207 + var(--dh,0)),64.9%,16.1%)"','content="#0e2a45"')
    open(f,'w',encoding='utf8').write(s)
