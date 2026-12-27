// Run from physix-platform, after serving the normal bundle at 127.0.0.1:4189.
// Isolated state, real app clock, no external services or backend credentials.
import { createRequire } from 'node:module';
import { resolve } from 'node:path';
import { mkdirSync, writeFileSync } from 'node:fs';
import { test } from 'node:test';
import { execFileSync } from 'node:child_process';
const { chromium, expect } = createRequire(resolve('package.json'))('@playwright/test');
const out = new URL('./observations/', import.meta.url);
mkdirSync(out,{recursive:true});
for (const mode of ['guided','open']) {
  test('F34 '+mode+' • lock while measuring, allow translation before Confirm and preserve data',async()=>{
    const b=await chromium.launch({channel:process.env.PHYSIX_E2E_CHANNEL || 'chromium'});
    const record={mode,sha:execFileSync('git',['rev-parse','HEAD'],{encoding:'utf8'}).trim(),start:new Date(),browser:b.version(),viewport:{width:1440,height:900},states:[]};
    const p=await b.newPage({viewport:record.viewport});
    const lang=p.locator('select').filter({has:p.locator('option[value="vi"]')});
    const time=p.locator('.stopwatch-reading');
    const rows=p.locator('.trial-table tbody tr');
    const trace=async phase=>record.states.push({phase,locale:await lang.inputValue(),disabled:await lang.isDisabled(),elapsed:await time.textContent({timeout:700}).catch(()=>null),rows:await rows.allTextContents()});
    const shot=async label=>p.screenshot({path:new URL(mode+'-'+label+'.png',out).pathname});
    try {
      await p.addInitScript(m=>{
        localStorage.setItem('physix.render','none');
        localStorage.setItem('physix.locale','en');
        if(m==='open') sessionStorage.setItem('physix_unlocked_experiments','{"simple-pendulum":true}');
      },mode);
      await p.goto('http://127.0.0.1:4189/#/lab/pendulum/'+mode);
      const open=mode==='open';
      const field=p.getByRole('textbox',{name: open?'Oscillation count (N)':'Length in metres'});
      await field.fill(open?'5':'0.5'); await field.press('Tab');
      await expect(lang).toBeEnabled(); await trace('setup');
      await p.getByRole('button',{name:'Run',exact:true}).click();
      await expect(lang).toBeDisabled(); await trace('armed');
      const bob=p.getByRole('slider',{name:'Bob release angle'});
      for(let i=0;i<(open?10:20);i++) await bob.press('ArrowRight');
      await bob.press('Enter');
      await expect(p.getByRole('button',{name:/^Start timer/})).toBeVisible();
      await expect(lang).toBeDisabled(); await expect(time).toHaveText('0.00s'); await trace('released');
      await p.keyboard.press('t'); await expect(time).not.toHaveText('0.00s');
      await expect(lang).toBeDisabled(); await trace('timing'); await shot('timing');
      await p.keyboard.press('t'); await expect(lang).toBeEnabled();
      const frozen=await time.innerText();
      await trace('provisional-en');
      await lang.selectOption('vi'); await expect(p.locator('html')).toHaveAttribute('lang','vi');
      await expect(time).toHaveText(frozen); await trace('provisional-vi'); await shot('pending-vi');
      await lang.selectOption('en'); await expect(time).toHaveText(frozen);
      await p.getByRole('button',{name:open?'Record trial':'Next trial',exact:true}).click();
      await expect(p.locator('.workspace-records-heading')).toContainText('1 confirmed');
      const cells=rows.first().locator('td'); await expect(cells.first()).toBeVisible();
      const snapshot=await cells.allTextContents();
      // The compact table shows period T, not total elapsed time t.
      const saved=()=>p.evaluate(m=>JSON.parse(sessionStorage.getItem('physix_pendulum_session'))[m+'Records'],mode);
      const first=await saved(); expect(first).toHaveLength(1);
      const {elapsedS,oscillationCount}=first[0];
      expect(oscillationCount).toBe(open?5:10);
      expect(elapsedS.toFixed(2)+'s').toBe(frozen);
      expect(snapshot.at(-1)).toBe((elapsedS/oscillationCount).toFixed(3));
      record.confirmed=first[0];
      await trace('confirmed-en');
      await lang.selectOption('vi'); await expect(p.locator('html')).toHaveAttribute('lang','vi');
      await expect(cells).toHaveText(snapshot); await trace('confirmed-vi');
      await lang.selectOption('en'); await expect(cells).toHaveText(snapshot); await trace('confirmed-en-again'); expect(await saved()).toEqual(first);
      record.status='Passed';
    } catch(e) {record.status='Failed'; await shot('error'); throw e;}
    finally {writeFileSync(new URL(mode+'.json',out),JSON.stringify(record,null,2));await b.close();}
  });
}
