// Standalone Playwright regressions for current SCRUM-101 links. Run from physix-platform.
import {createRequire} from 'node:module';
import {resolve} from 'node:path';
import {test} from 'node:test';
import {mkdirSync,writeFileSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
const {chromium,expect}=createRequire(resolve('package.json'))('@playwright/test');
const out=new URL('./observations/',import.meta.url);
mkdirSync(out,{recursive:true});
function check(id,name,lab,run){
  test(id+' '+name,async()=>{
    const b=await chromium.launch({channel:process.env.PHYSIX_E2E_CHANNEL||'chromium'});
    const viewport={width:1440,height:900},p=await b.newPage({viewport});
    const result={id,name,viewport,sha:execFileSync('git',['rev-parse','HEAD'],{encoding:'utf8'}).trim(),start:new Date(),browser:b.version()};
    const button=name=>p.getByRole('button',{name,exact:true});
    const shot=()=>p.screenshot({path:new URL(id+'.png',out).pathname});
    p.setDefaultTimeout(20000);
    try{
      await p.addInitScript(lab=>{localStorage.setItem('physix.render','none');localStorage.setItem('physix.locale',lab==='pendulum'?'en':'vi')},lab);
      if (lab==='ohms-law') await p.addInitScript(()=>{
        // Same non-rendering fallback used by the baseline Guided Ohm control-panel spec.
        const native=HTMLCanvasElement.prototype.getContext;
        HTMLCanvasElement.prototype.getContext=function(kind,...args){return kind==='webgl2'?null:native.call(this,kind,...args)};
      });
      await p.goto('http://127.0.0.1:4189/#/lab/'+lab+'/guided');
      await run(p,button,result);result.status='Passed';
    }catch(e){result.status='Failed';throw e}
    finally{await shot().catch(e=>result.captureError=String(e));writeFileSync(new URL(id+'.json',out),JSON.stringify(result,null,2));await b.close();}
  });
}
check('P25','Recover after a sub-minimum release without rearming','pendulum',async(p,button,r)=>{
  const length=p.locator('#length-input');await length.fill('0.50');await length.press('Tab');await button('Run').click();
  const bob=p.getByRole('slider',{name:'Bob release angle'});
  await bob.press('ArrowRight');await bob.press('Enter');await expect(bob).toBeEnabled();
  await expect(button(/^Start timer/)).toHaveCount(0);
  await expect(p.locator('.workspace-records-heading')).toContainText('0 confirmed');
  r.afterRejection=await bob.getAttribute('aria-valuenow');
  const delta=Math.round((10-Number(r.afterRejection))*2);
  for(let i=0;i<delta;i++)await bob.press('ArrowRight');
  await bob.press('Enter');await expect(button(/^Start timer/)).toBeVisible();
  await expect(p.locator('.stopwatch-reading')).toHaveText('0.00s');
  r.recovered='Start enabled with zero elapsed time';
});
async function setup(p,button){
  const next=p.getByRole('button',{name:/Tiếp theo/});
  await button('Nối dây mẫu').click();await next.click();await button('Đóng khóa K').click();await next.click();
  await button('2V').click();await button('Ghi số liệu').click();await button('Xác nhận').click();
  await expect(button('X (1/5)')).toBeVisible();
}
check('O22','Reject duplicate voltage and recover on the next target without losing the first row','ohms-law',async(p,button,r)=>{
  await setup(p,button);
  await button('2V').click();
  const next=p.locator('.ohms-next-target strong');
  await expect(next).toHaveText('4 V');await expect(button('Ghi số liệu')).toBeDisabled();
  await expect(button('X (1/5)')).toBeVisible();r.duplicate='blocked at X 1/5';
  await button('4V').click();await expect(button('Ghi số liệu')).toBeEnabled();
  await button('Ghi số liệu').click();await button('Xác nhận').click();
  await expect(button('X (2/5)')).toBeVisible();await expect(next).toHaveText('6 V');
  r.recovered='X 2/5, next target 6 V';
});
check('O23','Open and reclose K, verify current and protect the recorded row','ohms-law',async(p,button,r)=>{
  await setup(p,button);await button('4V').click();
  const meter=p.locator('.ohms-readings .value-amp');
  const current=await meter.innerText();expect(parseFloat(current)).toBeGreaterThan(0);
  await button('Ngắt khóa K').click();await expect(meter).toHaveText('0.0mA');await expect(button('Ghi số liệu')).toBeDisabled();
  await button('Đóng khóa K').click();await expect(meter).toHaveText(current);
  await expect(button('X (1/5)')).toBeVisible();await expect(button('Ghi số liệu')).toBeEnabled();
  r.current=[current,'0.0mA',await meter.innerText()];
});
check('O24','Confirm restart and reload to verify that the old Guided point stays cleared','ohms-law',async(p,button,r)=>{
  await setup(p,button);await button('Làm lại từ đầu').click();
  await p.getByRole('dialog').getByRole('button',{name:'Làm lại',exact:true}).click();
  await expect(p.getByRole('heading',{name:/Bước 1/})).toBeVisible();await p.reload();
  await expect(p.getByRole('heading',{name:/Bước 1/})).toBeVisible();await expect(button('X (0/5)')).toBeVisible();
  await expect(p.locator('.ohms-diagram .pending')).toHaveCount(6);
  r.restored='Step 1, X 0/5, six pending leads';
});

check('P24','An unchanged angle in trials 5 and 6 must not qualify for Guided completion','pendulum',async(p,button,r)=>{
  // Use the same synthetic clock and manual T keys as pendulum-guided.spec.ts.
  // Change one input only. Trial 6 deliberately repeats 10 degrees instead of 5.
  await expect(button('Run')).toBeVisible();
  await p.clock.install();
  await p.evaluate(()=>{
    window.requestAnimationFrame=cb=>window.setTimeout(()=>cb(performance.now()),250);
    window.cancelAnimationFrame=h=>window.clearTimeout(h);
  });
  const plan=[[0.5,100,14.2],[1,100,20.1],[0.8,50,18],[0.8,200,18],[0.8,100,18],[0.8,100,18]];
  for(const [i,[l,m,t]] of plan.entries()){
    for(const [f,v] of [['#length-input',l],['#mass-input',m]]){
      await p.locator(f).fill(String(v));await p.locator(f).press('Tab');
    }
    await button('Run').click();
    const bob=p.getByRole('slider',{name:'Bob release angle'});
    for(let k=0;k<20;k++) await bob.press('ArrowRight');
    await bob.press('Enter');await p.clock.runFor(300);
    if(i===5 && await bob.isVisible() && !await button(/^Start timer/).isVisible()){
      r.outcome='Release blocked';return;
    }
    await expect(p.locator('.stopwatch-reading')).toHaveText('0.00s');
    await p.keyboard.press('t');await p.clock.runFor(1000*t);await p.keyboard.press('t');
    await button(i===5?'Confirm measurements':'Next trial').click();
  }
  await expect(p.locator('.conclusion-table tbody>tr')).toHaveCount(4);
  for(const [name,val] of Object.entries({'length.sqrt':'true','length.double':'false','mass.independent':'true','mass.heavier':'false','angle.small':'true','angle.unlimited':'false',formula:'pendulum'}))
    await p.locator('input[name="'+name+'"][value="'+val+'"]').check();
  await button('Submit conclusions').click();await p.clock.runFor(800);
  const read=key=>p.evaluate(k=>JSON.parse(sessionStorage.getItem(k)),key);
  r.session=await read('physix_pendulum_session');
  r.unlock=await read('physix_unlocked_experiments');
  r.resultHeading=await p.getByRole('heading').allTextContents();
  expect(r.session.guidedRecords).toHaveLength(6);
  expect(r.session.guidedRecords[5].releaseAngleRad*180/Math.PI).toBeCloseTo(10,4);
  expect(r.unlock?.['simple-pendulum']===true,'Trial 6 repeated 10 degrees. Expected Open Lab to stay locked.').toBe(false);
});
