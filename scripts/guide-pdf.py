"""Makes the free import guide PDFs in public/downloads from the guide pages themselves.
Start the site first, then run from the repo: python3 scripts/guide-pdf.py http://localhost:3000"""
import base64, pathlib, sys
from playwright.sync_api import sync_playwright
base = sys.argv[1].rstrip('/')
root = pathlib.Path(__file__).resolve().parent.parent
images = root / 'public/images'
b64 = lambda path: base64.b64encode(path.read_bytes()).decode()
logo = base64.b64encode((images / 'beyliana-import-sourcing-logo.svg').read_text().replace('viewBox="0 0 200 60"', 'viewBox="0 0 200 42"').encode()).decode()
wechat = images / 'wechat-qr-clean.svg'
kind = 'svg+xml' if wechat.suffix == '.svg' else wechat.suffix[1:]
T = {
    'english': ('/blog/how-to-import-from-china-to-ethiopia', 'Need a product from China?', 'Send us a photo. We find the factory, check the goods and bring them to Ethiopia.', 'WhatsApp', 'WeChat'),
    'amharic': ('/am/import-from-china', 'ከቻይና ዕቃ ይፈልጋሉ?', 'ፎቶ ይላኩልን። ፋብሪካውን እንፈልጋለን፣ ዕቃውን እንፈትሻለን፣ ኢትዮጵያ እናደርስልዎታለን።', 'ዋትስአፕ', 'ዊቻት'),
    'chinese': ('/zh/import-from-china', '需要从中国采购？', '把照片发给我们。我们寻找工厂、检查货物并运到埃塞俄比亚。', 'WhatsApp', '微信'),
}
css = """@page{size:A4;margin:16mm 17mm 17mm}
header,footer,[class*=fixed],.print\\:hidden,article .mt-16{display:none!important}
body{background:#fff!important}main,article{padding:0!important}article>div{max-width:none!important;padding:0!important}
h1{font-size:25pt!important;line-height:1.2!important;text-align:left!important;max-width:none!important;margin:0!important}h1+p{text-align:left!important;font-size:12.5pt!important;max-width:none!important;margin:3mm 0 5mm!important}
article p,article li,article td{font-size:11.5pt!important}article h2{font-size:15pt!important;margin-bottom:2mm!important;break-after:avoid}article section{margin-bottom:6mm!important}article section img{display:none}article section p{margin-bottom:2mm!important}
tr,li,.pdf-ask{break-inside:avoid}article section>div{break-inside:avoid;margin-top:3mm!important}
.pdf-top img{height:10mm;margin-bottom:7mm}
.pdf-ask{display:flex;gap:7mm;align-items:center;margin-top:9mm;padding:6mm 7mm;border-radius:5mm;background:#f5f5f7}.pdf-ask>div:first-child{flex:1}.pdf-ask b{font-size:15pt}.pdf-ask p{font-size:11pt!important;margin-top:1.5mm}.pdf-qr{text-align:center;font-size:9.5pt;font-weight:600}.pdf-qr img{background:#fff;border-radius:2mm;margin-bottom:1.5mm}"""
with sync_playwright() as p:
    browser = p.chromium.launch()
    for name, (path, title, text, whatsapp, we) in T.items():
        page = browser.new_page(viewport={'width': 760, 'height': 1000}, reduced_motion='reduce')
        page.goto(base + path, wait_until='networkidle')
        page.add_style_tag(content=css)
        page.evaluate("document.title = document.querySelector('h1').innerText.replace(/\\s+/g, ' ') + ' | Beyliana'")
        page.evaluate("""([top, ask]) => { document.querySelectorAll('div:has(> h1), section:has(> h1)').forEach((e) => { e.style.cssText = 'padding:0;margin:0;max-width:none;text-align:left'; }); document.querySelector('main').insertAdjacentHTML('afterbegin', top); document.querySelector('article').insertAdjacentHTML('beforeend', ask); document.querySelectorAll('a[href^="/"]').forEach((a) => { a.href = 'https://beyliana.com' + a.getAttribute('href'); }); }""", [
            f'<div class="pdf-top"><img src="data:image/svg+xml;base64,{logo}"></div>',
            f'<div class="pdf-ask"><div><b>{title}</b><p>{text}</p><p><a href="https://beyliana.com">beyliana.com</a></p></div><div class="pdf-qr"><img src="data:image/svg+xml;base64,{b64(images / "whatsapp-qr.svg")}" style="width:29mm;height:29mm;padding:1.5mm">{whatsapp}</div><div class="pdf-qr"><img src="data:image/{kind};base64,{b64(wechat)}" style="width:43mm;height:auto;padding:1mm">{we}</div></div>'])
        page.pdf(path=str(root / f'public/downloads/beyliana-import-guide-{name}.pdf'), prefer_css_page_size=True, print_background=True, tagged=True, display_header_footer=True, header_template='<span></span>', footer_template='<div style="width:100%;font-size:8px;color:#5f5f64;padding:0 17mm;display:flex;justify-content:space-between"><span>beyliana.com, December 2026</span><span><span class="pageNumber"></span> / <span class="totalPages"></span></span></div>')
    browser.close()
