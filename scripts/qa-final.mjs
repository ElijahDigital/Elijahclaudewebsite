import {chromium} from '@playwright/test';
import fs from 'node:fs';
fs.mkdirSync("test-results", { recursive: true });
const b=await chromium.launch({channel:'msedge',headless:true,args:['--disable-gpu']});
const p=await b.newPage({viewport:{width:1440,height:1000},reducedMotion:'reduce'});p.setDefaultTimeout(60000);
const failures=[];const links=[];
try{for(const path of ['/','/about/','/services/','/portfolio/','/contact/']){await p.goto('http://127.0.0.1:5173'+path);await p.waitForSelector('h1');if((await p.title()).includes('Not Found'))failures.push('Title '+path);links.push(...await p.locator('a').evaluateAll(as=>as.map(a=>a.getAttribute('href'))));const imageErrors=await p.locator('img').evaluateAll(imgs=>imgs.filter(i=>i.complete&&!i.naturalWidth).map(i=>i.src));failures.push(...imageErrors)}
await p.goto('http://127.0.0.1:5173/portfolio');
for(let i=0;i<30;i++){await p.locator('.project-card').nth(i).click();await p.getByRole('dialog').waitFor();if(!await p.getByRole('dialog').getByText('Planned functionality').isVisible())failures.push('Details '+i);await p.getByRole('button',{name:'Close project details'}).click()}
await p.goto('http://127.0.0.1:5173/');for(const d of await p.locator('details').all()){await d.locator('summary').click();if(!await d.locator('p').isVisible())failures.push('FAQ toggle')}
await p.getByRole('button',{name:'Next technologies'}).click();await p.waitForTimeout(500);if(await p.locator('.tech-carousel').evaluate(e=>e.scrollLeft)<=0)failures.push('Tech carousel');
await p.setViewportSize({width:320,height:740});for(const route of ['/','/about','/services','/portfolio','/contact']){await p.goto('http://127.0.0.1:5173'+route);await p.waitForSelector('h1');if(await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth))failures.push('320px overflow '+route)}
const valid=['/','/about','/services','/portfolio','/contact'];for(const href of [...new Set(links)]){if(!href)failures.push('Empty href');else if(href.startsWith('/')){const path=href.split(/[?#]/)[0].replace(/\/$/,'')||'/';if(!valid.includes(path))failures.push('Unknown internal link '+href)}else if(href.startsWith('tel:')&&href!=='tel:+2347046653970')failures.push('Wrong telephone');else if(href.startsWith('https://wa.me/')&&!href.includes('2347046653970'))failures.push('Wrong WhatsApp')}
await p.setViewportSize({width:1440,height:1000});await p.goto('http://127.0.0.1:5173/');await p.screenshot({path:'test-results/final-desktop.png',animations:'disabled'});
await p.setViewportSize({width:390,height:844});await p.goto('http://127.0.0.1:5173/');await p.screenshot({path:'test-results/final-mobile.png',animations:'disabled'});
fs.writeFileSync('test-results/qa-final.json',JSON.stringify({failures,uniqueLinks:new Set(links).size,checks:['all 30 project modals','10 FAQ toggles','technology carousel','all internal link targets','phone and WhatsApp destinations','5 routes at 320px','trailing slash page titles','images loaded']},null,2));if(failures.length)throw Error(failures.join('; '));console.log('PASS: comprehensive checks; '+new Set(links).size+' unique links');}finally{await b.close()}

