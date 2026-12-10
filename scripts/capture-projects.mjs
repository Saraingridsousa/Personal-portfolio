import { chromium } from 'playwright';
import { mkdir, writeFile } from 'node:fs/promises';

const projects = [
  {slug:'careermatch-ai', url:'https://careermatch-ai-1osl.onrender.com/', expected:/career\s*match|oportunidade|candidatura/i},
  {slug:'finance-tracker', url:'https://saraingridsousa.github.io/Finance-tracker/', screenshot:'https://saraingridsousa.github.io/Finance-tracker/screenshots/overview.png', expected:/finance|finanças|investimentos|saldo/i},
  {slug:'essenza', url:'https://saraingridsousa.github.io/Essenza-aesthetics/', expected:/essenza|estética/i},
  {slug:'hola-idiomas', url:'https://saraingridsousa.github.io/Hola-idiomas/', screenshot:'https://saraingridsousa.github.io/Hola-idiomas/screenshots/desktop.png', expected:/hola|idiomas/i},
  {slug:'linha-clara', url:'https://saraingridsousa.github.io/sisa-demos/arquitetura/', expected:/linha clara|espaços com tempo de viver/i},
  {slug:'brisa-tecnica', url:'https://saraingridsousa.github.io/sisa-demos/climatizacao/', expected:/brisa técnica|seu ar em ordem/i},
];
const requested = process.argv.slice(2);
const selected = requested.length ? projects.filter(p => requested.includes(p.slug)) : projects;
if (requested.some(slug => !selected.some(p => p.slug === slug))) {
  console.error('Slug de projeto desconhecido. Opções: '+projects.map(p => p.slug).join(', '));
  process.exit(2);
}
await mkdir('assets/projects',{recursive:true});
const browser = await chromium.launch({headless:true});
let failures=0;
try {
  for (const p of selected) {
    const page = await browser.newPage({viewport:{width:1440,height:900},deviceScaleFactor:1,reducedMotion:'reduce'});
    try {
      if (p.screenshot) {
        try {
          const response=await page.request.get(p.screenshot,{timeout:30000});
          const bytes=await response.body();
          if(response.ok() && /^image\/png/i.test(response.headers()['content-type']||'') && bytes.subarray(0,8).equals(Buffer.from([137,80,78,71,13,10,26,10])) && bytes.length>10000){
            await writeFile('assets/projects/'+p.slug+'.png',bytes);
            console.log(p.slug+': existing genuine screenshot saved');
            continue;
          }
        } catch(e){console.warn(p.slug+': screenshot URL unavailable; opening site');}
      }
      const response=await page.goto(p.url,{waitUntil:'domcontentloaded',timeout:120000});
      if(!response?.ok())throw new Error('HTTP '+response?.status());
      await page.waitForFunction(({source,flags})=>new RegExp(source,flags).test(document.body?.innerText||''),{source:p.expected.source,flags:p.expected.flags},{timeout:60000});
      await page.evaluate(async()=>{await document.fonts.ready;});
      await page.locator('body').evaluate(async(el)=>{await Promise.race([Promise.allSettled([...el.querySelectorAll('img')].filter(i=>i.getBoundingClientRect().top<innerHeight).map(i=>i.decode())),new Promise(r=>setTimeout(r,8000))]);});
      await page.waitForTimeout(900);
      const body=(await page.locator('body').innerText()).trim();
      if(body.length<70||/^(404|502|503|application error|site not found)/i.test(body))throw new Error('Page did not render a usable interface');
      await page.screenshot({path:'assets/projects/'+p.slug+'.png',animations:'disabled',fullPage:false});
      console.log(p.slug+': actual public page captured');
    } catch(error){failures++;console.error(p.slug+': '+error.message);}
    finally{await page.close();}
  }
}finally{await browser.close();}
if(failures) {console.error(failures+' preview(s) unavailable; existing screenshots preserved.'); process.exitCode=1;}
