from pathlib import Path
from playwright.sync_api import sync_playwright
root = Path(__file__).resolve().parents[1]
with sync_playwright() as api:
    browser = api.chromium.launch(executable_path='/usr/bin/chromium')
    page = browser.new_page()
    errors = []
    page.on('pageerror', lambda error: errors.append(str(error)))
    page.route('http://test/**', lambda route: route.fulfill(path=root / route.request.url.split('test/')[1]))
    page.goto('http://test/glide-study/demo.html')
    page.locator('canvas').nth(9).wait_for(timeout=15000)
    assert not errors, errors
    assert page.locator('canvas').count() == 10
    frames = page.evaluate("""async () => {
        const slider=document.querySelector('input')
        const sets=Array.from(document.querySelectorAll('canvas'),()=>new Set())
        for(let i=0;i<64;i++){
            slider.value=i
            slider.dispatchEvent(new Event('input'))
            await new Promise(requestAnimationFrame)
            document.querySelectorAll('canvas').forEach((c,j)=>{
                const a=c.getContext('2d').getImageData(0,0,c.width,c.height).data
                let count=0
                for(let k=3;k<a.length;k+=4) if(a[k]){
                    const n=(k-3)/4
                    if(!n || n%c.width===0 || n%c.width===c.width-1 || n<c.width || n>=c.width*(c.height-1)) throw Error('edge '+j)
                    count++
                }
                if(count<500) throw Error('empty '+j)
                sets[j].add(c.toDataURL())
            })
        }
        return sets.map(s=>s.size)
    }""")
    print(frames)
    assert min(frames)>4 and not errors
    browser.close()
