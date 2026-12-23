const {chromium}=require(process.env.PLAYWRIGHT_MODULE || 'playwright');
const path=require('path'),fs=require('fs');
(async()=>{const root=__dirname;const b=await chromium.launch({headless:true,...(process.env.CHROMIUM_PATH ? {executablePath:process.env.CHROMIUM_PATH} : {})});const page=await b.newPage({viewport:{width:1920,height:1080},deviceScaleFactor:1});
await page.goto('file://'+path.join(root,'index.html'));await page.evaluate(()=>document.fonts.ready);await page.waitForFunction(()=>Array.from(document.images).every(i=>i.complete&&i.naturalWidth>0));
const check=await page.evaluate(()=>{let issues=[];for(const s of document.querySelectorAll('.slide')){let r=s.getBoundingClientRect();for(const e of s.querySelectorAll('h2,h3,p,td,th,strong,label,.body,.take,.source')){let x=e.getBoundingClientRect();if(x.right>r.right+1||x.bottom>r.bottom+1||x.left<r.left-1)issues.push([s.id,e.tagName,e.innerText.slice(0,50),'overflow']);}let src=s.querySelector('.source').getBoundingClientRect(),bd=s.querySelector('.body');for(const e of bd.children){if(e.getBoundingClientRect().bottom>src.top-10)issues.push([s.id,'body','collides with source']);}}return{font:document.fonts.check('30px BVP'),issues};});
fs.writeFileSync(path.join(root,'layout-check.json'),JSON.stringify(check,null,2));console.log(check);
await page.pdf({path:path.join(root,'PhysiX_PA5_Presentation.pdf'),width:'1920px',height:'1080px',printBackground:true,preferCSSPageSize:true,displayHeaderFooter:false});
fs.mkdirSync(path.join(root,'preview'),{recursive:true});for(let i=0;i<20;i++)await page.locator('.slide').nth(i).screenshot({path:path.join(root,'preview',String(i+1).padStart(2,'0')+'.png')});
await b.close();})();
