// Nutzung: node render.js still <out-dir> t1 t2 ...   |   node render.js video <out.mp4> [fps]
const {chromium}=require('playwright');
const {spawn}=require('child_process');
const path=require('path');
const fs=require('fs');
(async()=>{
  const [mode,out,...rest]=process.argv.slice(2);
  const browser=await chromium.launch();
  const page=await browser.newPage({viewport:{width:1920,height:1080}});
  page.on('pageerror',e=>{console.error('PAGEERROR',e.message);process.exit(1)});
  await page.goto('file://'+path.join(__dirname,'index.html'));
  await page.evaluate(()=>document.fonts.ready);
  const total=await page.evaluate(()=>window.TOTAL);
  if(mode==='still'){
    fs.mkdirSync(out,{recursive:true});
    for(const t of rest.map(Number)){
      const d=await page.evaluate(t=>{render(t);return cv.toDataURL('image/png')},t);
      fs.writeFileSync(path.join(out,`t${String(t).replace('.','_')}.png`),Buffer.from(d.split(',')[1],'base64'));
    }
  }else{
    const fps=Number(rest[0]||24),n=Math.round(total*fps);
    const ff=spawn('ffmpeg',['-y','-f','image2pipe','-framerate',String(fps),'-i','-','-c:v','libx264','-pix_fmt','yuv420p','-crf','18','-preset','medium',out],{stdio:['pipe','inherit','inherit']});
    for(let i=0;i<n;i++){
      const d=await page.evaluate(t=>{render(t);return cv.toDataURL('image/jpeg',0.95)},i/fps);
      if(!ff.stdin.write(Buffer.from(d.split(',')[1],'base64')))await new Promise(r=>ff.stdin.once('drain',r));
      if(i%240===0)console.log('frame',i,'/',n);
    }
    ff.stdin.end();await new Promise(r=>ff.on('close',r));
  }
  await browser.close();
})();
