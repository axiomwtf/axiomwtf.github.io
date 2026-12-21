"""Run with Python Playwright against the production preview from the repo root."""
from playwright.sync_api import sync_playwright
from pathlib import Path
import os, shutil
root = os.environ.get('TEST_URL', 'http://localhost:3000').rstrip('/')
tools = ['vfsx', 'poly', 'honeybun', 'zappr']
errors = []

# Sample the signal sent to the audio output without requiring speakers.
audio = """(()=>{
 const connect=AudioNode.prototype.connect;
 AudioNode.prototype.connect=function(node,...rest){
 if(node instanceof AudioDestinationNode){
 const probe=this.context.createAnalyser();connect.call(this,probe);window.probe=probe;
 window.level=()=>{const data=new Float32Array(probe.fftSize);probe.getFloatTimeDomainData(data);return Math.max(...data.map(Math.abs))}
 }
 return connect.call(this,node,...rest)
 }
})()"""

with sync_playwright() as p:
    b = p.chromium.launch(executable_path=shutil.which('chromium'), args=['--autoplay-policy=document-user-activation-required'])
    for w, h in [(1366, 816), (390, 844)]:
        t = b.new_page(viewport={'width': w, 'height': h}, device_scale_factor=0.72 if w > 800 else 1)
        t.set_default_timeout(8000)
        t.add_init_script(audio)
        t.on('pageerror', lambda e: errors.append(str(e)))
        t.on('response', lambda r: errors.append(str(r.status) + ' ' + r.url) if r.status >= 400 else None)
        t.goto(root)
        t.wait_for_timeout(300)
        t.click('#sound')
        t.wait_for_timeout(500)
        assert t.evaluate('level()>0.001')
        t.click('#sound')
        t.wait_for_timeout(420)
        assert t.evaluate('level()<0.0001')
        t.click('#sound')
        t.click('#mode')
        assert t.get_attribute('#mode', 'aria-pressed') == 'true'
        t.click('.jump')
        t.wait_for_timeout(800)
        for i, tool in enumerate(tools):
            t.locator('.tool').nth(i).click()
            t.wait_for_timeout(120)
            assert t.url == root + '/' + tool, t.url
            assert t.evaluate('document.documentElement.scrollWidth===innerWidth')
            t.click('.tabs a:nth-child(2)')
            t.wait_for_timeout(150)
            assert t.url == root + '/' + tool + '/spec', t.url
            assert t.evaluate('document.documentElement.scrollWidth===innerWidth')
            assert t.locator('.spec h2').count() == [14, 21, 14, 22][i]
            assert t.evaluate("Array.from(document.querySelectorAll('.reading nav a')).every(a=>!!document.getElementById(a.hash.slice(1)))")
            with t.expect_download() as dl:
                t.click('.end-link a')
            assert Path(dl.value.path()).read_bytes() == Path('public', dl.value.suggested_filename).read_bytes()
            t.click('.topbar a[href="/#tools"]')
            t.wait_for_timeout(80)
            assert t.locator('#tools').bounding_box()['y'] < 4
        t.close()
    assert not errors, errors
    print('Site smoke tests passed.')
