"""Builds strains-db.txt from open data. Usage: python3 build_db.py <data_dir> <output>
<data_dir> holds: ci/raw-data.csv (ci-strains-pro, CC BY 4.0), kushy/ (cannabis-dataset, MIT),
lab/*.csv (Cannlytics cannabis_results, CC BY 4.0; ca.csv is optional and may be a named pipe)."""
import csv, glob, html, json, os, re, statistics as st, sys, collections, unicodedata
csv.field_size_limit(10**9)
D, OUT = sys.argv[1], sys.argv[2]
def num(v, lo, hi):
    try: v = float(str(v).replace('%','').strip())
    except ValueError: return None
    return v if lo <= v <= hi else None
def txt(s): return re.sub(r'\s+', ' ', html.unescape(str(s or '')).replace('|','/')).strip()
def slug(s):
    s = unicodedata.normalize('NFKD', s.lower()).encode('ascii','ignore').decode().replace('&','and')
    return re.sub(r'[^a-z0-9]', '', s)
JUNK = re.compile(r"\b(feminized|feminised|feminised|fem|fems|regular|reg|autoflowering|autoflower|auto-flowering|autofem|automatic|cannabis|marijuana|weed|seeds?|strain|photoperiod|photo|packs?|per pack|limited edition|discontinued|new|free|fast version|fast flowering|usa premium)\b", re.I)
def clean(name, breeder=''):
    n = txt(name)
    n = re.sub(r'[\(\[][^)\]]*[\)\]]', ' ', n)
    n = re.split(r'\s[–—-]\s(?=.*(seed|fem|auto|reg|pack))', n, flags=re.I)[0]
    if breeder and slug(n) != slug(breeder):
        n = re.sub('^' + re.escape(breeder.replace("'", '')) + r'\s*[-–:]?\s+', '', n, flags=re.I)
        n = re.sub(r'\b(by\s+)?' + re.escape(breeder) + r"('s)?\b", ' ', n, flags=re.I)
    n = JUNK.sub(' ', n)
    n = re.sub(r'\b\d+\s*(x|pcs|pk|ct)\b', ' ', n, flags=re.I)
    n = re.sub(r'[®™©*"“”]', '', n)
    n = re.sub(r'\s+', ' ', n).strip(' -–—:,./+&')
    n = re.sub(r'\s*\bauto\b\s*', ' ', n, flags=re.I).strip()
    return n.title() if n.isupper() and len(n) > 5 or n.islower() else n
def parent(s):
    s = re.sub(r'^.*(lineage|genetics|parents)\s*:\s*', '', txt(s), flags=re.I)
    s = re.split(r'\s+(?:genetics\s+)?(?:for|that|which|with|to|is|are|genetics)\s', s + ' ')[0].strip(' -–.,:')
    return '' if len(s) < 2 or re.match(r'(breeder|unknown|n/a|none|null)\b', s, re.I) else s.title() if s.isupper() and len(s) > 5 else s
G = {}
def grp(name, auto):
    k = slug(name)
    if not 2 <= len(k) <= 45: return None
    g = G.setdefault((k, auto), dict(names=collections.Counter(), br=collections.Counter(), ln=collections.Counter(), sat=[], ty=collections.Counter(), wk=[], thc=[], cbd=[], h=[], y=[], tp=collections.Counter()))
    g['names'][name] += 1
    return g
for r in csv.DictReader(open(f'{D}/ci/raw-data.csv', encoding='utf-8', errors='replace')):
    b = txt(r['breeder']); auto = r['is_auto_flowering'] == 'True'
    g = grp(clean(r['strain_name_original'], b), auto)
    if not g: continue
    if b and b.lower() not in ('unknown','n/a','none') and not re.match(r'unknown', b, re.I): g['br'][b] += 1
    p, q = parent(r['parent_1_display']), parent(r['parent_2_display'])
    if p and q and len(p+q) < 90: g['ln'][f'{p} × {q}'] += 1
    s = num(r['sativa_percentage'], 0, 100)
    if s is not None: g['sat'].append(s)
    for a, f, lo, hi in (('thc','thc',.1,38),('cbd','cbd',.05,28),('wk','flowering_days',38,120),('h','height_indoor_cm',30,300),('y','yield_indoor_g_m2',100,900)):
        x, y = num(r[f+'_min'], lo, hi), num(r[f+'_max'], lo, hi)
        if x and y and x <= y: g[a].append((x, y))
    for t in txt(r['terpenes']).split(','):
        if re.fullmatch(r'[a-zA-Z -]{4,20}', t.strip()): g['tp'][t.strip().lower()] += 1
nci = len(G)
kf = glob.glob(f'{D}/kushy/Dataset/Strains/*.csv')[0]
K = list(csv.DictReader(open(kf, encoding='utf-8', errors='replace')))
byid = {r['id']: clean(r['name']) for r in K}
for r in K:
    g = grp(clean(r['name']), bool(re.search(r'\bauto', r['name'], re.I)))
    if not g: continue
    if r['type'] in ('Indica','Sativa','Hybrid'): g['ty'][r['type'][0]] += 1
    b = txt(r['breeder'])
    if b and b != 'NULL' and 'nknown' not in b: g['br'][b] += 1
    c = [byid.get(i.strip()) for i in (r['crosses'] or '').split(',')]
    if len(c) == 2 and all(c): g['ln'][' × '.join(c)] += 1
# --- lab results: flower only, matched by exact normalized name ---
names = {k for k, _ in G}
T = {'beta_myrcene':'myrcene','myrcene':'myrcene','d_limonene':'limonene','limonene':'limonene','beta_caryophyllene':'caryophyllene','caryophyllene':'caryophyllene','alpha_pinene':'pinene','beta_pinene':'pinene','terpinolene':'terpinolene','linalool':'linalool','alpha_humulene':'humulene','humulene':'humulene','ocimene':'ocimene','beta_ocimene':'ocimene','trans_ocimene':'ocimene','alpha_bisabolol':'bisabolol'}
FL = re.compile(r'flower|bud', re.I); NF = re.compile(r'pre-?roll|infus|concentrat|extract|trim|shake|kief|edible|vape|oil|resin|rosin|joint|cartridge|hash|wax', re.I)
L = collections.defaultdict(lambda: dict(t=[], cbd=[], cbg=[], tp=collections.defaultdict(list))); seen = set(); used = 0
for f in sorted(glob.glob(f'{D}/lab/*.csv')):
    for r in csv.DictReader(open(f, encoding='utf-8', errors='replace')):
        pt = str(r.get('product_type') or '')
        nm = r.get('strain_name') or ''
        if nm.lower() in ('','none','n/a','nan'): nm = r.get('product_name') or ''
        if not FL.search(pt) or NF.search(pt) or NF.search(nm): continue
        k = slug(clean(re.sub(r'\b(flower|buds?|bulk|trimmed|smalls|indoor|outdoor|lot|batch|\d+(\.\d+)?\s*g)\b', ' ', nm, flags=re.I)))
        if k not in names: continue
        res = {}
        if str(r.get('results','')).startswith('['):
            try:
                import ast
                for a in ast.literal_eval(re.sub(r'\bnan\b','None',r['results'])):
                    if a.get('key'): res[a['key']] = a.get('value')
            except Exception: pass
        get = lambda c: num(r.get(c) if r.get(c) not in (None,'','None') else res.get(c), 0, 45)
        a, d9 = get('thca'), get('delta_9_thc')
        t = a*.877 + (d9 or 0) if a else get('total_thc')
        if not t or not .1 <= t <= 38: continue
        sid = r.get('sample_id') or r.get('lab_id') or ''
        key = (k, round(t,2), str(r.get('date_tested'))[:10], sid if len(sid) < 40 else '')
        if key in seen: continue
        seen.add(key); used += 1; L[k]['t'].append(t)
        for n in ('cbd','cbg'):
            x, y = get(n+'a'), get(n)
            if x is not None or y is not None: L[k][n].append((x or 0)*.877 + (y or 0))
        tot = collections.Counter()
        for c, n in T.items():
            v = get(c)
            if v and v < 6: tot[n] += v
        if len(tot) >= 3:
            for n in set(T.values()): L[k]['tp'][n].append(tot.get(n, 0))
f1 = lambda v: ('%.1f' % v).rstrip('0').rstrip('.')
def rng(a, scale=1, r=0):
    if not a: return ''
    x, y = st.median(i[0] for i in a)*scale, st.median(i[1] for i in a)*scale
    x, y = round(x, r or None), round(y, r or None)
    return f'{x}' if x == y else f'{x}-{y}'
rows = []; nl = 0
for (k, auto), g in G.items():
    name = g['names'].most_common(1)[0][0]
    if g['sat']: s = st.median(g['sat']); ty = 'S' if s > 60 else 'I' if s < 40 else 'H'
    else: ty = g['ty'].most_common(1)[0][0] if g['ty'] else ''
    lab = ''; tps = ''
    if not auto and k in L and len(L[k]['t']) >= 5:
        v = sorted(L[k]['t']); n = len(v); nl += 1
        lab = ','.join([str(n), f1(st.median(v)), f1(v[int(.1*(n-1))]), f1(v[int(.9*(n-1))])] + [(f'{st.median(L[k][c]):.2f}' if len(L[k][c]) >= 5 else '') for c in ('cbd','cbg')])
        tp = {a: (st.median(b), len(b)) for a, b in L[k]['tp'].items() if len(b) >= 3}
        tps = ','.join(f'{a} {b:.2f}' for a, (b, _) in sorted(tp.items(), key=lambda z: -z[1][0])[:5] if b >= .02)
    sold = ','.join(t for t, _ in g['tp'].most_common(5))
    rows.append('|'.join([name, ty, '1' if auto else '', ', '.join(b for b, _ in g['br'].most_common(3)), (g['ln'].most_common(1) or [('',0)])[0][0], rng(g['wk'], 1/7), rng(g['thc']), rng(g['cbd'],1,1), rng(g['h']), rng(g['y']), lab, tps, sold]))
rows.sort(key=lambda x: x.lower())
open(OUT, 'w', encoding='utf-8').write('\n'.join(rows)+'\n')
print('strains', len(rows), '| from ci', nci, '| lab-matched', nl, '| lab tests used', used, '| bytes', os.path.getsize(OUT))
