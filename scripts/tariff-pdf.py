"""Makes the three customs tariff PDFs in public/downloads.
Run from the repo: python3 scripts/tariff-pdf.py <folder with node_modules/@fontsource> <site address>"""
import base64, sys, pathlib
from playwright.sync_api import sync_playwright
fonts, address = pathlib.Path(sys.argv[1]), sys.argv[2].rstrip('/')
root = pathlib.Path(__file__).resolve().parent.parent
b64 = lambda p: base64.b64encode(pathlib.Path(p).read_bytes()).decode()
face = lambda fam, file, w: f"@font-face{{font-family:'{fam}';font-weight:{w};src:url(data:font/woff2;base64,{b64(fonts/'node_modules/@fontsource'/file)}) format('woff2')}}"
css_fonts = ''.join([face('Eth', f'noto-sans-ethiopic/files/noto-sans-ethiopic-ethiopic-{w}-normal.woff2', w) for w in (400, 600, 700)] + [face('Lat', f'inter/files/inter-latin-{w}-normal.woff2', w) for w in (400, 600, 700)])
logo = base64.b64encode((root/'public/images/beyliana-import-sourcing-logo.svg').read_text().replace('viewBox="0 0 200 60"', 'viewBox="0 0 200 42"').encode()).decode(); wechat = b64(root/'public/images/wechat-qr-clean.svg'); whats = b64(root/'public/images/whatsapp-qr.svg')
wechat_link = 'https://u.wechat.com/EEEjcOxYI0-9EhGgnnW9-_Q?s=3'
free = dict(en='Free', am='ነፃ', zh='免税')
# name in en, am, zh and the duty
main = [
 ('Excavators, loaders, bulldozers, cranes, forklifts', 'ኤክስካቫተር፣ ሎደር፣ ቡልዶዘር፣ ክሬን፣ ፎርክሊፍት', '挖掘机、装载机、推土机、起重机、叉车', 5),
 ('Packing, bakery and food machines', 'የማሸጊያ፣ የዳቦና የምግብ ማቀነባበሪያ ማሽን', '包装机、烘焙机、食品加工机', 5),
 ('Plastic, metal, wood, sewing and textile machines', 'የፕላስቲክ፣ የብረት፣ የእንጨት፣ የስፌትና የጨርቃ ጨርቅ ማሽን', '塑料机械、金属及木工机床、缝纫及纺织机械', 5),
 ('Solar panels, solar inverters, solar batteries', 'ሶላር ፓነል፣ የሶላር ኢንቨርተርና ባትሪ', '太阳能板、太阳能逆变器、太阳能电池', 5),
 ('Electric car chargers', 'የኤሌክትሪክ መኪና ቻርጀር', '电动汽车充电器', 5),
 ('Computer monitors, keyboards, hard disks', 'የኮምፒውተር ሞኒተር፣ ኪቦርድ፣ ሃርድ ዲስክ', '电脑显示器、键盘、硬盘', 5),
 ('Hot-rolled steel in coils', 'በሙቀት የተዳመጠ ጥቅል ብረት', '热轧钢卷', 5),
 ('Hot-rolled steel sheets', 'በሙቀት የተዳመጠ የብረት ላሜራ', '热轧钢板（非卷材）', 15),
 ('Steel wire; U, I, H, L and T sections', 'የብረት ሽቦ፤ ዩ፣ አይ፣ ኤች፣ ኤልና ቲ ቅርጽ ብረት', '钢丝；U、I、H、L、T 型钢', 25),
 ('Narrow steel coated with zinc, tin or paint', 'በዚንክ፣ በቆርቆሮ ወይም በቀለም የተለበጠ ጠባብ ብረት', '镀锌、镀锡或涂漆窄钢带', 35),
 ('Plastic film in rolls, not printed', 'ያልታተመ ጥቅል የፕላስቲክ ፊልም', '未印刷塑料薄膜（卷装）', 5),
 ('Banner and sticker rolls, not printed', 'ያልታተመ የባነርና የስቲከር ጥቅል', '未印刷广告布及不干胶（卷装）', 25),
 ('Plastic bottles (not for medicine)', 'የፕላስቲክ ጠርሙስ (ከመድኃኒት ውጭ)', '塑料瓶（非药用）', 35),
]
kits = [
 ('Electric car', 'ኤሌክትሪክ መኪና', '纯电动汽车', 0, 5, 15, '25%'),
 ('Electric car with a charging engine', 'ባትሪውን የሚሞላ ሞተር ያለው', '增程式电动汽车', 5, 15, 25, '35%'),
 ('Hybrid and plug-in hybrid car', 'ሃይብሪድና ፕለግ-ኢን ሃይብሪድ', '混合动力及插电混动汽车', 15, 25, 35, '35%'),
 ('Washing machine', 'የልብስ ማጠቢያ ማሽን', '洗衣机', 5, 15, 25, '–'),
]
T = {
 'en': dict(file='english', path='/blog/ethiopia-new-customs-tariff-2027', title='New customs tariff in Ethiopia', sub='What importers pay from January 2027', when='Signed by the Ministry of Finance on 22 December 2026. It starts ten working days later, in early January 2027. The day customs accepts your declaration decides the rate.',
  h1='New customs duty', c1=('Product', 'Duty'), h2='Cars and washing machines', c2=('Product', 'CKD kit', 'SKD kit', 'New, finished', 'Used'), kitnote='CKD: fully in parts. SKD: partly built. Both are for assembly in Ethiopia. Petrol and diesel cars are still not allowed. Ask customs before you order a hybrid.',
  h3='Duty and all taxes together', c3='Duty', c4='Total', totalnote='The total includes VAT, withholding tax, and the social welfare levy or surtax. It is an estimate for goods without excise tax. Cars can be different; a new electric car is about 39%.',
  h4='Not changed by this letter', same='Phones and laptops: 15%. Car spare parts and PVC pipes: 25%. Tiles, furniture, T-shirts and rebar: 35%.',
  h5='What to do now', do=['Find the HS code of your product.', 'Ask your customs broker which rate applies on your arrival date.', 'If your goods are on the way, calculate your selling price again.'],
  full='Search your own product, all 614 HS codes', ask='Need a product from China?', asktext='Send us a photo. We find the factory, check the goods and bring them to Ethiopia.', scan='Scan with WeChat', scanw='WhatsApp', foot='Summary by Beyliana from the Ministry of Finance letter J/26/19. Not a government document. 27 December 2026.'),
 'am': dict(file='amharic', path='/am/customs-tariff-2027', title='አዲሱ የኢትዮጵያ የጉምሩክ ታሪፍ', sub='አስመጪዎች አሁን ስንት ይከፍላሉ?', when='የገንዘብ ሚኒስቴር ታኅሣሥ 13 ቀን 2019 ዓ.ም. ፈርሞታል። ከአሥር የሥራ ቀናት በኋላ ተግባራዊ ይሆናል። ቀረጡን የሚወስነው ጉምሩክ ዲክላራሲዮንዎን የሚቀበልበት ቀን ነው።',
  h1='አዲሱ የጉምሩክ ቀረጥ', c1=('ዕቃ', 'ቀረጥ'), h2='መኪናና የልብስ ማጠቢያ ማሽን', c2=('ዕቃ', 'CKD', 'SKD', 'አዲስ፣ የተገጣጠመ', 'ያገለገለ'), kitnote='CKD፦ ሙሉ በሙሉ የተበተነ። SKD፦ በከፊል የተገጣጠመ። ሁለቱም በኢትዮጵያ ለመገጣጠም ናቸው። የቤንዚንና የናፍጣ መኪና አሁንም አይፈቀድም። ሃይብሪድ ከማዘዝዎ በፊት ጉምሩክን ይጠይቁ።',
  h3='ቀረጥና ሁሉም ግብር ሲደመር', c3='ቀረጥ', c4='ጠቅላላ', totalnote='ጠቅላላው ቫት፣ ቅድመ ግብር፣ እንዲሁም የማኅበራዊ ልማት ቀረጥ ወይም ሱር ታክስን ያካትታል። ኤክሳይዝ ታክስ ለሌላቸው ዕቃዎች የተሠራ ግምት ነው። ለመኪና ሊለያይ ይችላል፤ አዲስ ኤሌክትሪክ መኪና 39% ያህል ነው።',
  h4='በዚህ ደብዳቤ ያልተቀየሩ', same='ስልክና ላፕቶፕ፦ 15%። የመኪና መለዋወጫና የፒቪሲ ቧንቧ፦ 25%። ሴራሚክ፣ ፈርኒቸር፣ ቲሸርትና የአርማታ ብረት፦ 35%።',
  h5='አሁን ምን ላድርግ?', do=['የዕቃዎን HS ኮድ ያግኙ።', 'ዕቃው በሚደርስበት ቀን የትኛው ቀረጥ እንደሚሠራ ከጉምሩክ አስተላላፊዎ ይጠይቁ።', 'ዕቃዎ በመንገድ ላይ ከሆነ የመሸጫ ዋጋዎን እንደገና ያስሉ።'],
  full='የራስዎን ዕቃ ይፈልጉ፤ 614 HS ኮዶች በሙሉ', ask='ከቻይና ዕቃ ይፈልጋሉ?', asktext='ፎቶ ይላኩልን። ፋብሪካውን እንፈልጋለን፣ ዕቃውን እንመረምራለን፣ ወደ ኢትዮጵያ እናደርሳለን።', scan='በዊቻት ስካን ያድርጉ', scanw='ዋትስአፕ', foot='ከገንዘብ ሚኒስቴር ደብዳቤ J/26/19 በ Beyliana የተዘጋጀ አጭር ማጠቃለያ። የመንግሥት ሰነድ አይደለም። ታኅሣሥ 18 ቀን 2019 ዓ.ም.'),
 'zh': dict(file='chinese', path='/blog/ethiopia-new-customs-tariff-2027', title='埃塞俄比亚新关税', sub='2027年1月起进口关税一览', when='埃塞俄比亚财政部于2026年12月22日签署，签署后十个工作日起生效，即2027年1月初。适用税率以海关接受报关单的日期为准。',
  h1='新关税税率', c1=('产品', '关税'), h2='汽车和洗衣机', c2=('产品', 'CKD 全散件', 'SKD 半散件', '新整机/整车', '二手'), kitnote='CKD 和 SKD 税率适用于在埃塞俄比亚本地组装的产品。汽油车和柴油车仍禁止进口。订购混合动力汽车前，请先向海关确认。',
  h3='关税与综合税负', c3='关税', c4='综合税负', totalnote='综合税负包括增值税、预扣税，以及社会福利税或附加税，为不含消费税商品的估算值。汽车可能不同，新的纯电动汽车约为39%。',
  h4='本次未调整的常见产品', same='手机和笔记本电脑：15%。汽车配件和 PVC 管：25%。瓷砖、家具、T恤和螺纹钢：35%。',
  h5='现在该做什么', do=['确认产品的 HS 编码。', '请埃塞俄比亚清关代理确认到货时适用的税率。', '如果货物已在途中，请重新核算成本。'],
  full='查询全部614个 HS 编码（英文）', ask='想把产品卖到埃塞俄比亚？', asktext='Beyliana 在义乌和亚的斯亚贝巴设有办公室，为埃塞俄比亚买家采购、验货和安排运输。欢迎工厂联系我们。', scan='微信扫一扫', scanw='WhatsApp', foot='本资料由 Beyliana 根据埃塞俄比亚财政部 J/26/19 号文件整理，并非政府文件。2026年12月27日。'),
}
pct = lambda v, l: free[l] if v == 0 else f'{v}%'
def html(l):
    t = T[l]; i = 'en am zh'.split().index(l); url = address + t['path']
    fam = "'Lat','Eth','Noto Sans CJK SC',sans-serif"
    rows = ''.join(f'<tr><td>{r[i]}</td><td class=n>{pct(r[3], l)}</td></tr>' for r in main)
    kr = ''.join(f'<tr><td>{r[i]}</td>' + ''.join(f'<td class=n>{pct(v, l)}</td>' for v in r[3:6]) + f'<td class=n>{r[6]}</td></tr>' for r in kits)
    tot = ''.join(f'<div><b>{a}</b><span>≈ {b}</span></div>' for a, b in ((free[l], '21%'), ('5%', '27%'), ('15%', '39%'), ('25%', '61%'), ('35%', '74%')))
    return f"""<!doctype html><html lang={l}><meta charset=utf-8><title>{t['title']} | Beyliana</title><style>{css_fonts}
@page{{size:A4;margin:0}}*{{box-sizing:border-box;margin:0}}body{{font-family:{fam};color:#1d1d1f;font-size:{'11.5pt' if l!='am' else '11.2pt'};line-height:{1.45 if l!='am' else 1.6};-webkit-print-color-adjust:exact}}
.pg{{width:210mm;height:297mm;padding:15mm 17mm 12mm;position:relative;overflow:hidden;break-after:page}}.pg:last-child{{break-after:auto}}
.top{{display:flex;justify-content:space-between;align-items:center}}.top img{{height:10mm}}.top span{{color:#5f5f64;font-size:9.5pt}}
h1{{font-size:27pt;line-height:1.2;font-weight:700;margin-top:5mm}}.sub{{font-size:15pt;color:#424245;margin-top:1.5mm}}
.when{{background:#0a1020;color:#fff;border-radius:4mm;padding:4.5mm 6mm;margin-top:6mm}}
h2{{font-size:15pt;font-weight:700;margin:7mm 0 2mm}}table{{width:100%;border-collapse:collapse}}td,th{{padding:{'1.75mm' if l!='am' else '1.4mm'} 0;border-bottom:.25mm solid #d9d9de;text-align:left;vertical-align:middle}}th{{font-size:9.5pt;color:#5f5f64;font-weight:600}}
.n{{text-align:right;font-weight:700;white-space:nowrap;padding-left:4mm;font-size:13pt}}th.n{{font-size:9.5pt}}.small{{font-size:9.6pt;color:#424245;margin-top:2.5mm}}
.tot{{display:flex;gap:3mm}}.tot div{{flex:1;background:#f5f5f7;border-radius:3mm;padding:3mm 2mm;text-align:center}}.tot b{{display:block;font-size:13pt}}.tot span{{color:#C93C0A;font-weight:700}}
ol{{padding-left:6mm}}a{{color:#0B4AB3;text-decoration:none;font-weight:600}}
.ask{{position:absolute;left:17mm;right:17mm;bottom:20mm;background:#f5f5f7;border-radius:5mm;padding:6mm 7mm;display:flex;gap:7mm;align-items:center}}.ask h2{{margin:0 0 1.5mm}}.ask .txt{{flex:1}}.qr{{text-align:center;font-size:9.5pt;font-weight:600;color:#1d1d1f}}.qr img{{display:block;background:#fff;border-radius:2mm;margin-bottom:1.5mm}}
.foot{{position:absolute;left:17mm;right:17mm;bottom:10mm;font-size:8.3pt;color:#5f5f64}}</style>
<section class=pg><div class=top><img src="data:image/svg+xml;base64,{logo}"><span>1 / 2</span></div><h1>{t['title']}</h1><p class=sub>{t['sub']}</p><p class=when>{t['when']}</p>
<h2>{t['h1']}</h2><table><tr><th>{t['c1'][0]}<th class=n>{t['c1'][1]}</tr>{rows}</table><h2>{t['h4']}</h2><p>{t['same']}</p><p class=foot>{t['foot']}</p></section>
<section class=pg><div class=top><img src="data:image/svg+xml;base64,{logo}"><span>2 / 2</span></div>
<h2>{t['h2']}</h2><table><tr><th>{t['c2'][0]}{''.join(f'<th class=n>{c}' for c in t['c2'][1:])}</tr>{kr}</table><p class=small>{t['kitnote']}</p>
<h2>{t['h3']}</h2><div class=tot>{tot}</div><p class=small>{t['totalnote']}</p>
<h2>{t['h5']}</h2><ol>{''.join(f'<li>{d}</li>' for d in t['do'])}</ol><p style="margin-top:3mm"><a href="{url}">{t['full']} ›</a></p>
<div class=ask><div class=txt><h2>{t['ask']}</h2><p>{t['asktext']}</p><p style="margin-top:2mm"><a href="https://wa.me/8615258994802">+86 152 5899 4802</a><br><a href="{url}">{address.replace('https://','')}</a></p></div>
<a class=qr href="https://wa.me/8615258994802"><img src="data:image/svg+xml;base64,{whats}" style="width:29mm;height:29mm;padding:1.5mm">{t['scanw']}</a><a class=qr href="{wechat_link}"><img src="data:image/svg+xml;base64,{wechat}" style="width:43mm;height:43mm;padding:1mm">{t['scan']}</a></div><p class=foot>{t['foot']}</p></section>"""
out = root/'public/downloads'; out.mkdir(exist_ok=True)
with sync_playwright() as p:
    b = p.chromium.launch()
    for l in T:
        g = b.new_page(); g.set_content(html(l), wait_until='networkidle'); g.evaluate('document.fonts.ready')
        g.pdf(path=str(out/f"beyliana-customs-tariff-2027-{T[l]['file']}.pdf"), prefer_css_page_size=True, print_background=True, tagged=True)
    b.close()
