/* Am thanh cho man cam ung: tieng bam tao bang Web Audio (khong can file nhac) va giong doc tieng Viet.
   Trinh duyet chi cho phat tieng sau lan cham dau tien vao trang. Giong doc dung giong co san tren may:
   Microsoft Edge co giong "HoaiMy"/"NamMinh" doc tieng Viet rat tu nhien, nen chay man cam ung bang Edge. */
(function(){
  const KHOA='tl_am';
  let ctx=null,mo=true,daCham=false,giong=null,dangDoc=null;
  try{mo=localStorage.getItem(KHOA)!=='0'}catch(_){}

  function nguon(){
    if(!ctx){const A=window.AudioContext||window.webkitAudioContext;if(!A)return null;ctx=new A()}
    if(ctx.state==='suspended')ctx.resume().catch(()=>{});
    return ctx;
  }
  function cham(){
    if(daCham)return;daCham=true;nguon();
    document.dispatchEvent(new CustomEvent('am-san-sang'));
  }
  ['pointerdown','keydown','touchstart'].forEach(ev=>addEventListener(ev,cham,{capture:true,passive:true}));

  /* mot not nhac: tan so f (co the truot den f2), bat dau sau t giay, keo dai d giay */
  function not(f,t,d,{loai='sine',to=.16,f2=0}={}){
    const c=nguon();if(!c||!mo||!daCham)return;
    const o=c.createOscillator(),g=c.createGain(),b=c.currentTime+t;
    o.type=loai;o.frequency.setValueAtTime(f,b);if(f2)o.frequency.exponentialRampToValueAtTime(f2,b+d);
    g.gain.setValueAtTime(0,b);g.gain.linearRampToValueAtTime(to,b+.012);g.gain.exponentialRampToValueAtTime(.0001,b+d);
    o.connect(g).connect(c.destination);o.start(b);o.stop(b+d+.05);
  }
  /* tieng xao (vuot, man trap) */
  function on(t,d,{to=.12,tan=2400,q=.8}={}){
    const c=nguon();if(!c||!mo||!daCham)return;
    const n=Math.max(1,Math.floor(c.sampleRate*d)),buf=c.createBuffer(1,n,c.sampleRate),a=buf.getChannelData(0);
    for(let i=0;i<n;i++)a[i]=(Math.random()*2-1)*(1-i/n);
    const s=c.createBufferSource(),f=c.createBiquadFilter(),g=c.createGain(),b=c.currentTime+t;
    f.type='bandpass';f.frequency.value=tan;f.Q.value=q;g.gain.value=to;
    s.buffer=buf;s.connect(f).connect(g).connect(c.destination);s.start(b);
  }

  /* ---- giong doc ---- */
  const coDoc=()=>'speechSynthesis' in window&&'SpeechSynthesisUtterance' in window;
  function chonGiong(){
    if(!coDoc())return;
    const ds=speechSynthesis.getVoices().filter(v=>/^vi([-_]|$)/i.test(v.lang||''));
    giong=ds.find(v=>/hoaimy/i.test(v.name))||ds.find(v=>/natural|online|neural/i.test(v.name))||ds.find(v=>/google/i.test(v.name))||ds[0]||null;
    document.dispatchEvent(new CustomEvent('am-giong',{detail:{co:!!giong}}));
  }
  if(coDoc()){chonGiong();speechSynthesis.addEventListener('voiceschanged',chonGiong)}

  /* chia doan dai thanh cau ngan: Chrome hay tu dung khi mot lan doc qua dai */
  function cat(chu){
    const ra=[];String(chu).replace(/\s+/g,' ').split(/(?<=[.!?])\s+/).forEach(c=>{
      while(c.length>180){let k=c.lastIndexOf(', ',180);if(k<60)k=180;ra.push(c.slice(0,k+1));c=c.slice(k+1).trim()}
      if(c.trim())ra.push(c.trim())});
    return ra;
  }
  let bang=null; /* file giong doc thu san (ElevenLabs) dang phat */
  function dungDoc(){
    const d=dangDoc;dangDoc=null;
    if(bang){try{bang.pause()}catch(_){}bang=null}
    if(coDoc())speechSynthesis.cancel();
    if(d&&d.xong)d.xong();
  }
  /* phat file mp3 thu san; loi thi doc bang giong may (neu co) */
  function phat(url,chu,{xong}={}){
    if(!mo)return false;
    dungDoc();
    const phien={xong};dangDoc=phien;
    const a=new Audio(url);bang=a;a.preload='auto';
    const het=()=>{if(dangDoc===phien){dangDoc=null;bang=null;if(xong)xong()}};
    a.addEventListener('ended',het);
    a.addEventListener('error',()=>{if(dangDoc!==phien)return;dangDoc=null;bang=null;if(!(chu&&doc(chu,{xong}))&&xong)xong()});
    a.play().catch(()=>{if(dangDoc!==phien)return;dangDoc=null;bang=null;if(!(chu&&doc(chu,{xong}))&&xong)xong()});
    return true;
  }
  function doc(chu,{xong}={}){
    if(!coDoc()||!giong||!mo)return false;
    dungDoc();
    const phan=cat(chu),phien={xong};dangDoc=phien;
    phan.forEach((p,i)=>{
      const u=new SpeechSynthesisUtterance(p);u.voice=giong;u.lang=giong.lang||'vi-VN';u.rate=1;u.pitch=1;
      if(i===phan.length-1)u.onend=u.onerror=()=>{if(dangDoc===phien){dangDoc=null;if(xong)xong()}};
      speechSynthesis.speak(u);
    });
    return true;
  }

  const AM={
    /* tha tim: hai not len "ting ting" */
    tim(){not(880,0,.12,{to:.12});not(1320,.07,.18,{to:.1})},
    /* chuyen anh: tieng vuot nhe */
    lat(){on(0,.16,{to:.07,tan:1800,q:.6})},
    /* bam nut thuong: tieng tach rat nho */
    bam(){not(1500,0,.05,{loai:'triangle',to:.06})},
    /* man trap may anh */
    chup(){on(0,.05,{to:.25,tan:3200,q:1.2});on(.07,.06,{to:.18,tan:2200,q:1.2});not(2400,0,.03,{loai:'square',to:.03})},
    /* tra loi dung: hop am vui */
    dung(){[523,659,784,1047].forEach((f,i)=>not(f,i*.07,.28,{to:.11}))},
    /* chua dung: hai not xuong nhe */
    sai(){not(392,0,.16,{loai:'triangle',to:.09});not(311,.13,.24,{loai:'triangle',to:.09})},
    /* hoan thanh do vui: tieng vo tay ngan */
    voTay(){for(let i=0;i<14;i++)on(i*.07+Math.random()*.03,.05,{to:.16,tan:1400+Math.random()*1400,q:.9});[784,988,1175,1568].forEach((f,i)=>not(f,.1+i*.09,.35,{to:.08}))},
    /* chuong bao co anh moi */
    chuong(){[[1047,0],[1319,.12],[1568,.24]].forEach(([f,t])=>{not(f,t,1.3,{to:.12});not(f*2.01,t,.6,{to:.03})})},
    doc,dungDoc,phat,
    get coGiong(){return !!giong},
    get dangDoc(){return !!dangDoc},
    get dangMo(){return mo},
    get daCham(){return daCham},
    batTat(v){mo=v===undefined?!mo:!!v;try{localStorage.setItem(KHOA,mo?'1':'0')}catch(_){}
      if(!mo)dungDoc();document.dispatchEvent(new CustomEvent('am-bat-tat',{detail:{mo}}));return mo}
  };
  window.AM=AM;
})();
