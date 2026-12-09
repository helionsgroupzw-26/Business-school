import React,{useEffect,useRef,useState} from 'react';
import {Link} from 'react-router-dom';

const APPLICATION_URL='https://forms.gle/2VtJLHfnDFEpRz3G8';
const BRAND={navy:'#123b79',red:'#db2947',ink:'#17263d',cream:'#f9f8f5',white:'#ffffff'};
const SIZES={portrait:{w:1080,h:1350,label:'Instagram / Facebook portrait · 1080 × 1350'},square:{w:1080,h:1080,label:'LinkedIn / Facebook square · 1080 × 1080'}};
const CAPTION="I'm excited to announce that I've been accepted into the Mari Matters Financial Literacy Fellowship — First Cohort! 🎓\n\nI'm looking forward to building my financial knowledge, growing as a young leader, and learning how to make a positive difference in my community. I can't wait for the fellowship to begin!\n\nApplications close 31 December 2026. Apply here: "+APPLICATION_URL+"\n\nThank you, MARI MATTERS!\n\n#MariMatters #FinancialLiteracyFellowship #FinancialLiteracy #YouthLeadership #KnowPlanSaveGrow";
function rounded(ctx,x,y,w,h,r=20){ctx.beginPath();ctx.roundRect(x,y,w,h,r)}
function rule(ctx,x1,y1,x2,y2,color,width=3){ctx.strokeStyle=color;ctx.lineWidth=width;ctx.beginPath();ctx.moveTo(x1,y1);ctx.lineTo(x2,y2);ctx.stroke()}
function write(ctx,text,x,y,size,color,weight=700,align='left'){ctx.fillStyle=color;ctx.font=weight+' '+size+'px Arial, Helvetica, sans-serif';ctx.textAlign=align;ctx.fillText(text,x,y)}
function fitText(ctx,text,maxWidth,initial=70,min=28,weight=800){
 let n=initial;while(n>min){ctx.font=weight+' '+n+'px Arial, Helvetica, sans-serif';if(ctx.measureText(text).width<=maxWidth)break;n-=2}return n;
}
function coverPhoto(ctx,img,x,y,w,h,zoom=1,offsetY=0){
 ctx.save();rounded(ctx,x,y,w,h,16);ctx.clip();
 if(img){
  const cover=Math.max(w/img.naturalWidth,h/img.naturalHeight)*zoom;
  const iw=img.naturalWidth*cover,ih=img.naturalHeight*cover;
  const dx=x+(w-iw)/2,dy=y+(h-ih)/2+(offsetY/100)*Math.max(0,ih-h)/2;
  ctx.drawImage(img,dx,dy,iw,ih);
 }else{
  ctx.fillStyle='#e8edf4';ctx.fillRect(x,y,w,h);
  ctx.fillStyle='#c6d2e1';ctx.beginPath();ctx.arc(x+w/2,y+h*.40,Math.min(w,h)*.125,0,Math.PI*2);ctx.fill();
  rounded(ctx,x+w*.22,y+h*.56,w*.56,h*.50,100);ctx.fill();
  write(ctx,'YOUR PHOTO',x+w/2,y+h-36,28,BRAND.navy,700,'center');
 }
 ctx.restore();
}
function drawPoster(canvas,{name,size,photo,zoom,offsetY}){
 if(!canvas)return;
 const {w,h}=SIZES[size];canvas.width=w;canvas.height=h;
 const ctx=canvas.getContext('2d');if(!ctx)return;
 const portrait=size==='portrait';
 ctx.fillStyle=BRAND.cream;ctx.fillRect(0,0,w,h);
 // Brand header, matching the official red and blue Mari palette.
 ctx.fillStyle=BRAND.navy;ctx.fillRect(0,0,w,portrait?165:145);
 ctx.fillStyle=BRAND.red;ctx.fillRect(0,0,16,portrait?165:145);
 write(ctx,'MARI',72,89,64,BRAND.white,900);
 write(ctx,'Matters',275,89,55,'#fbdae1',700);
 write(ctx,'KNOW  •  PLAN  •  SAVE  •  GROW',75,126,19,'#e6edf8',700);
 write(ctx,'FIRST COHORT',w-72,86,28,BRAND.white,800,'right');
 rule(ctx,70,portrait?223:210,1010,portrait?223:210,'#dee3ed',2);
 if(portrait){
  write(ctx,"I'VE BEEN",70,307,54,BRAND.ink,900);
  write(ctx,'ACCEPTED!',70,382,79,BRAND.red,900);
  coverPhoto(ctx,photo,72,429,610,640,zoom,offsetY);
  ctx.fillStyle=BRAND.navy;rounded(ctx,710,429,298,640,16);ctx.fill();
  ctx.fillStyle=BRAND.red;rounded(ctx,738,463,78,8,4);ctx.fill();
  write(ctx,'FINANCIAL',740,557,35,BRAND.white,800);
  write(ctx,'LITERACY',740,612,35,BRAND.white,800);
  write(ctx,'FELLOWSHIP',740,667,31,BRAND.white,800);
  rule(ctx,740,711,974,711,'#7392bc',2);
  write(ctx,'MARI MATTERS',740,777,24,'#f6cad4',800);
  write(ctx,'FIRST COHORT',740,827,24,BRAND.white,700);
  write(ctx,'READY TO',740,915,29,BRAND.white,700);
  write(ctx,'LEARN & LEAD',740,954,30,BRAND.white,900);
  write(ctx,'PROUD TO JOIN THE JOURNEY',73,1134,22,BRAND.navy,800);
  const cleaned=(name||'YOUR FULL NAME').toLocaleUpperCase();
  write(ctx,cleaned,72,1203,fitText(ctx,cleaned,930,62,28,900),BRAND.ink,900);
  ctx.fillStyle=BRAND.red;ctx.fillRect(0,1244,w,106);
  write(ctx,'INSPIRED? APPLY FOR THE FELLOWSHIP',72,1293,27,BRAND.white,900);
  write(ctx,'CLOSING: 31 DEC 2026',72,1327,20,BRAND.white,700);
  write(ctx,'financial-literacy-fellowship.vercel.app',1004,1320,18,BRAND.white,700,'right');
 }else{
  write(ctx,"I'VE BEEN",72,301,52,BRAND.ink,900);
  write(ctx,'ACCEPTED!',72,378,73,BRAND.red,900);
  write(ctx,'FINANCIAL LITERACY',73,437,29,BRAND.navy,800);
  write(ctx,'FELLOWSHIP',73,479,35,BRAND.navy,900);
  write(ctx,'FIRST COHORT',73,548,25,BRAND.red,800);
  coverPhoto(ctx,photo,548,251,462,612,zoom,offsetY);
  rule(ctx,74,620,496,620,'#cbd5e3',2);
  write(ctx,'READY TO LEARN.',73,682,30,BRAND.ink,800);
  write(ctx,'READY TO LEAD.',73,728,30,BRAND.ink,800);
  write(ctx,'PROUD TO JOIN',73,808,21,BRAND.navy,700);
  const cleaned=(name||'YOUR FULL NAME').toLocaleUpperCase();
  write(ctx,cleaned,73,920,fitText(ctx,cleaned,935,55,25,900),BRAND.ink,900);
  ctx.fillStyle=BRAND.red;ctx.fillRect(0,964,w,116);
  write(ctx,'APPLICATIONS CLOSE 31 DECEMBER 2026',73,1007,27,BRAND.white,900);
  write(ctx,'financial-literacy-fellowship.vercel.app',73,1048,22,BRAND.white,700);
 }
}
export default function AcceptancePoster(){
 const canvasRef=useRef(null),fileRef=useRef(null);
 const [name,setName]=useState(''),[size,setSize]=useState('portrait'),[photo,setPhoto]=useState(null),
       [imageUrl,setImageUrl]=useState(null),[zoom,setZoom]=useState(1),[offsetY,setOffsetY]=useState(0),
       [notice,setNotice]=useState('');
 useEffect(()=>{if(!imageUrl){setPhoto(null);return}
  const img=new Image();let active=true;
  img.onload=()=>{if(active){setPhoto(img);setNotice('')}};
  img.onerror=()=>{if(active){setPhoto(null);setNotice('Could not open that photo. Please choose another JPG, PNG or WEBP image.')}};
  img.src=imageUrl;return()=>{active=false};
 },[imageUrl]);
 useEffect(()=>{drawPoster(canvasRef.current,{name:name.trim(),size,photo,zoom,offsetY})},[name,size,photo,zoom,offsetY]);
 useEffect(()=>()=>{if(imageUrl)URL.revokeObjectURL(imageUrl)},[imageUrl]);
 function changePhoto(event){
  const file=event.target.files?.[0];if(!file)return;
  if(!['image/jpeg','image/png','image/webp'].includes(file.type)){setNotice('Please select a JPG, PNG or WEBP image.');return}
  if(file.size>15*1024*1024){setNotice('Please use a photo smaller than 15 MB.');return}
  setNotice('');setZoom(1);setOffsetY(0);setImageUrl(URL.createObjectURL(file));
 }
 function download(){
  if(!photo){setNotice('Please upload a photo before downloading.');fileRef.current?.focus();return}
  if(name.trim().length<2){setNotice('Please enter your full name before downloading.');document.querySelector('#acceptance-name')?.focus();return}
  const canvas=canvasRef.current;if(!canvas)return;
  try{canvas.toBlob(blob=>{if(!blob){setNotice('Could not generate the PNG. Please try again.');return}
   const url=URL.createObjectURL(blob),a=document.createElement('a');
   a.href=url;a.download='Mari-Matters-Accepted-'+(name.trim().replace(/[^a-zA-Z0-9-]+/g,'-').slice(0,45)||'Fellow')+'-'+size+'.png';
   document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),2000);
   setNotice('Your poster has been prepared. Look for the PNG in your device downloads.');
  },'image/png')}catch{setNotice('Download failed. Please try another photo or browser.')}
 }
 async function copyCaption(){
  try{await navigator.clipboard.writeText(CAPTION);setNotice('Caption copied. Paste it into your Facebook, Instagram or LinkedIn post.')}
  catch{setNotice('Copy is unavailable here. Select the caption text below and copy it manually.')}
 }
 return <main className="wrap mari-acceptance-page">
  <div className="mari-acceptance-intro"><span className="eyebrow">MARI MATTERS · FIRST COHORT</span>
   <h1>Celebrate your fellowship acceptance</h1>
   <p>Congratulations on being accepted into the Mari Matters Financial Literacy Fellowship! Create your own professional announcement picture, download it, and share your excitement on Facebook, Instagram or LinkedIn.</p>
  </div>
  <div className="mari-acceptance-layout">
   <section className="panel mari-acceptance-controls" aria-label="Create your personalised acceptance poster">
    <h2>Make it yours</h2>
    <label htmlFor="acceptance-name">Your name as it should appear</label>
    <input id="acceptance-name" maxLength={55} value={name} onChange={e=>setName(e.target.value)} placeholder="Your full name" autoComplete="name"/>
    <label htmlFor="acceptance-photo">Your professional photograph</label>
    <input ref={fileRef} id="acceptance-photo" type="file" accept="image/png,image/jpeg,image/webp" onChange={changePhoto}/>
    <p className="mari-acceptance-hint">Choose a clear head-and-shoulders portrait. Your photo stays on your device; it is not uploaded to Mari Matters.</p>
    <label htmlFor="acceptance-format">Poster size</label>
    <select id="acceptance-format" value={size} onChange={e=>setSize(e.target.value)}>{Object.entries(SIZES).map(([key,value])=><option key={key} value={key}>{value.label}</option>)}</select>
    {photo&&<div className="mari-acceptance-adjust">
      <label htmlFor="acceptance-zoom">Photo zoom</label><input id="acceptance-zoom" type="range" min="1" max="1.8" step="0.05" value={zoom} onChange={e=>setZoom(Number(e.target.value))}/>
      <label htmlFor="acceptance-offset">Move photo up / down</label><input id="acceptance-offset" type="range" min="-100" max="100" value={offsetY} onChange={e=>setOffsetY(Number(e.target.value))}/>
    </div>}
    <button className="btn mari-acceptance-download" type="button" onClick={download}>Download my poster (PNG)</button>
    {notice&&<p className="notice" role="status">{notice}</p>}
    <p className="mari-acceptance-hint">This celebration tool is intended only for applicants who have received an acceptance email. The poster is a personal announcement, not proof of official enrolment or a qualification.</p>
   </section>
   <section className="mari-acceptance-preview" aria-label="Acceptance poster preview">
    <p className="mari-acceptance-preview-label">LIVE PREVIEW · {size==='portrait'?'PORTRAIT':'SQUARE'}</p>
    <canvas ref={canvasRef} width={1080} height={size==='portrait'?1350:1080} role="img" aria-label={"Mari Matters acceptance poster preview for "+(name||"your name")}/>
   </section>
  </div>
  <section className="panel mari-acceptance-share">
   <h2>Share the good news!</h2>
   <p>Download your poster, post it on Facebook, Instagram or LinkedIn and tag <strong>MARI MATTERS</strong>. You can use this caption:</p>
   <textarea readOnly rows={10} aria-label="Suggested acceptance announcement caption" value={CAPTION}/>
   <button type="button" className="small" onClick={copyCaption}>Copy suggested caption</button>
   <p>Know someone who would love this opportunity? <a href={APPLICATION_URL} target="_blank" rel="noopener noreferrer">Invite them to apply for the fellowship</a> before 31 December 2026.</p>
   <p className="mari-acceptance-hint">Next steps for accepted applicants will be communicated after 31 December 2026. For assistance: <a href="mailto:info@helions.co.zw">info@helions.co.zw</a> or WhatsApp +263 715 403 323.</p>
  </section>
  <p><Link to="/">← Back to Mari Matters Fellowship</Link></p>
 </main>
}
