import {art,aspect} from './images.js';
import {city,address,phone,links,services,photos,reviews,price,bundle} from './studio.js';
export const ready=true,cover='cdn/value.fb9194af0c9cf602c59d6f39cc0808e86f4b79beac932ffab42457a0a666bba3.webp';
const fonts=['cdn/value.7ca1e45c2236247846a05e8bfa6f2a6c77f5e7ab8f581c9473a235ef4e1e8df8.ttf','cdn/value.958a322df135a87d053d04afaf122e738f8ad38b625fa36699515898d6a3cb4f.ttf','cdn/value.6c427b550c07004e2d01266200bc64d81b9025e3c7136677f79b956ca57622a6.ttf'];
const gold='#ffac13', light='#f7f7f7', grey='#d1d3d8', dark='#0d0e10', panel='#191a1c', line='#38393c';
const nav=['Услуги и цены','Галерея','Отзывы','Контакты'];
const pos=(x,y,w,h)=>`position:absolute;left:${Math.round(x)}px;top:${Math.round(y)}px;width:${Math.round(w)}px;height:${Math.round(h)}px;`;
const face=(s,b=0,c=light,l=Math.ceil(s*1.38))=>`font-family:'${fonts[b]}',sans-serif;font-size:${s}px;line-height:${l}px;color:${c};`;
const pic=(i,fit='contain')=>`background-image:url('${art[i]}');background-size:${fit};background-repeat:no-repeat;background-position:center;`;
const mid='display:flex;align-items:center;justify-content:center;';
const hover=`&:hover{color:${gold};}`;
let bits=0,photo=0,dialog='',draft='',selected='',feedback='';
let rebuild=true,pane=null,roots=[],items=[],presses=[],depth=0,anchor='',offset=0,linksTo={};
let W,H,safeTop,safeBottom,bar,mini,miniShown=false,priceBegin=0,priceEnd=0;
function remove(){
 if(pane)offset=pane.scroll?.y??0;
 for(const root of roots)removeNode(root);
 roots=[];pane=null;items=[];presses=[];depth=0;mini=null;miniShown=false;
}
export function unmount(){remove();dialog='';draft='';selected='';feedback='';rebuild=true}
function box(style,text,fn,extra){
 const o={style,...extra};if(text!==undefined&&text!==null)o.text=text;
 if(fn){o.style+='pointer-events:auto;cursor:pointer;&:active{opacity:0.72;}';o.press={}}
 const t=mountNode(o);items.push(t);if(fn)presses.push([t,fn,depth]);return t;
}
function text(s,x,y,w,h,f,b=0,c=light,add='',fn){return box(pos(x,y,w,h)+face(f,b,c)+add,s,fn)}
function img(i,x,y,w,h,fn,fit){return box(pos(x,y,w,h)+pic(i,fit),null,fn)}
function fill(x,y,w,h,c=line){box(pos(x,y,w,h)+`background:${c};`)}
function glyph(i,n=20){return {style:`width:${n}px;height:${n}px;flex-shrink:0;`+pic(i)}}
function label(text,s,b,c){return {style:face(s,b,c),text}}
function icon(i,x,y,fn,w=48,flat=false,n=20){box(pos(x,y,w,w)+mid+(flat?'':`border:1px solid #55575b;`)+`&:hover{background:#333537;}`,null,fn,{children:[glyph(i,n)]})}
function action(s,x,y,w,h,fn,solid=false,size=15,symbol=''){
 const nodes=[label(s,size,2,solid?dark:light)];if(symbol)nodes.push(glyph(symbol,Math.min(20,size+3)));
 const css=solid?pic('cta','100% 100%')+'&:hover{opacity:0.91;}':'border:1px solid #66686b;&:hover{background:#343536;border-color:#bbb;}';
 box(pos(x,y,w,h)+mid+`gap:${Math.round(Math.min(w*.08,28))}px;`+css,null,fn,{children:nodes});
}
function go(where){anchor=where;open('')}
function open(k,msg=''){if(k==='Адрес')return visit('https://yandex.ru/maps/?rtext=~'+encodeURIComponent(links[k]));if(links[k])return visit(links[k]+(msg?'?text='+encodeURIComponent(msg):''));dialog=k;draft=msg;feedback='';selected='';rebuild=true}
function image(n){photo=(n+photos.length)%photos.length;open('photo')}
function copy(v){
 const k=dialog;selected=v;rebuild=true;feedback='Выделите и скопируйте текст';
 function done(){if(dialog===k&&selected===v){feedback='Скопировано';rebuild=true}}
 try{const job=navigator.clipboard.writeText(v);if(job?.then)job.then(done,()=>{});}catch{}
}
function stars(x,y,mobile){
 const fn=()=>go(nav[2]);
 if(mobile){box(pos(x-146,y,292,46)+mid+'gap:8px;',null,fn,{children:[glyph('star',18),label('4.5',16,2),label('Яндекс Карты',14,1),label('·  43 отзыва',14,0,grey)]});return}
 box(pos(x,y,195,60)+`display:flex;align-items:center;gap:8px;`,null,fn,{children:[glyph('star',24),label('4.5',25,2),{style:'width:1px;height:34px;background:#ffffff50;margin:0 3px;'}, {children:[label('Яндекс Карты',14,1),label('43 отзыва',13,0,grey)],style:'display:flex;flex-direction:column;'}]});
}
function render(picker){
 remove();W=canvas.width;H=canvas.height;safeTop=canvas.safeArea[1];safeBottom=Math.max(0,H-safeTop-canvas.safeArea[3]);
 const M=W<800,compact=W<1090;
 const pageW=Math.min(1570,Math.round(W*(M?.893:.881))),a=Math.round((W-pageW)/2),edge=a+pageW;
 // Inside sections, keep text and controls to the left of the site picker rail.
 const z=Math.min(edge,W-55),B=z-a;
 const hh=M?66:compact?72:84;bar=hh+safeTop;
 const vH=Math.max(60,H-bar-safeBottom);
 linksTo={top:0};
 const calc=bundle(bits);
 // The two separate crops keep the whole Mercedes visible behind the lettering.
 const heroH=M?Math.max(570,Math.min(1140,W*1.757)):Math.max(478,Math.min(855,W*.482));
 const titleW=M?Math.min(B-5,heroH*.461):Math.min(B*.413,heroH*.802);
 const titleH=titleW/aspect.heading;
 const bottom=M?heroH-120:0, ctaW=M?Math.min(pageW,444):Math.min(318,Math.max(232,titleW*.555));
 const gap=M?14:Math.round(Math.min(39,titleW*.065));
 const ty=M?Math.max(55,Math.min(83,heroH*.079)):Math.round((heroH-titleH-66)/2);
 img(M?'narrow':'wide',0,0,W,heroH,null,'100% 100%');
 const hx=a;
 const locY=ty-gap-15;
 img('streak',hx+3,locY,M?26:34,M?13:16);
 text('НАБЕРЕЖНЫЕ ЧЕЛНЫ',hx+(M?40:52),locY-4,B-48,28,M?13:15,2,light,'letter-spacing:1.6px;',()=>go(nav[3]));
 img('heading',hx,ty,titleW,titleH);
 const cy=M?bottom:ty+titleH+gap+9;
 action('Рассчитать стоимость',M?(W-ctaW)/2:a,cy,ctaW,M?56:compact?54:64,()=>go(nav[0]),true,M?17:compact?14:Math.min(18,Math.floor(ctaW/16)),'arrow');
 if(M)stars(W*.5,cy+61,true);else if(!compact)stars(a+ctaW+34,cy+2,false);else stars(a+130,cy+60,true);
 fill(0,heroH,W,1,line);
 const padding=M?42:68;
 let y=heroH;
 const first=heroH+padding,hs=M?Math.min(40,B/8.3):Math.min(58,B/18);
 linksTo[nav[0]]=heroH;
 img('service',a,first,hs*aspect.service,hs);
 y=first+hs+(M?24:38);
 // Live price rows feed an itemized shop estimate.
 const gapX=Math.min(84,B*.06),sw=M?B:Math.floor(B*.61),rw=M?B:B-sw-gapX;
 if(!M&&!compact)text('Отметьте услуги для расчёта',a+sw-243,first+12,243,34,15,0,grey,'text-align:right;');
 else {text('Отметьте услуги для расчёта',a,y-5,B,32,15,0,grey);y+=36}
 priceBegin=y;
 const rowH=M?(W<370?94:Math.max(66,Math.min(76,Math.floor((vH-75-(priceBegin-heroH))/8)))):compact?72:70;
 const f=M?(W<365?13:14):compact?15:Math.min(20,B/71);
 const pf=M?14:compact?16:20;
 const priceW=M?(W<365?81:89):compact?115:161;
 for(let i=0;i<services.length;i++){
  const [title,n]=services[i],checked=!!(bits&(1<<i)),sq=M?21:24;
  const tick={style:`width:${sq}px;height:${sq}px;flex-shrink:0;`+(checked?`background-color:${gold};`+pic('check','78% 78%'):'border:1px solid #8d8f93;')};
  const area={style:`width:${sw-priceW-sq-(M?12:18)}px;flex-shrink:0;padding-right:4px;`+face(f,1,checked?gold:light),text:title.replace('2 шт.','2 шт.').replace('4 шт.','4 шт.')};
  const cost={style:`width:${priceW}px;text-align:right;flex-shrink:0;`+face(pf,2,checked?gold:light),text:price(n)};
  box(pos(a,y,sw,rowH)+`border-top:1px solid ${line};display:flex;align-items:center;background:${checked?'#ffae1308':dark};&:hover{background:#ffffff09;}`,null,()=>{bits^=1<<i;rebuild=true},{children:[tick,{style:`width:${M?12:18}px;flex-shrink:0;`},area,cost]});
  y+=rowH;
 }
 fill(a,y,sw,1);
 const sx=z-rw,sy=M?y+31:priceBegin,iw=rw,ix=sx;
 priceEnd=sy;linksTo.total=sy-20;
 fill(ix,sy,iw,2,gold);
 const hs2=Math.min(29,iw/11.3);
 text('Смета',ix,sy+14,iw-108,45,hs2,2);
 if(bits)text('Сбросить',ix+iw-100,sy+12,100,47,15,1,grey,'text-align:right;line-height:46px;'+hover,()=>{bits=0;rebuild=true});
 else img('streak',ix+iw-43,sy+23,43,21);
 let q=sy+hs2*1.38+28;

 if(!bits){
  const intro='Отметьте работы в прайсе. Здесь появятся выбранные услуги и общая стоимость.';
  const fh=iw<315?14:16;
  const ih=Math.ceil(iw<340?4:3)*Math.ceil(fh*1.38);
  text(intro,ix,q,iw,ih,fh,0,grey);q+=ih+16;
  text('Или задайте вопрос мастеру',ix,q,iw,42,iw<281?14:16,1);q+=42;
 }else{
  const names=['Задняя полусфера','Боковые стёкла, 2 шт.','Броня фар','Броня капота','Лобовое стекло','Полировка и керамика','Химчистка салона','Доводчики, 4 шт.'];
  const f1=Math.min(16,iw/19.5),col=Math.min(115,iw*.337),row=iw<270?37:34;
  names.forEach((name,i)=>{
   if(!(bits&(1<<i)))return;
   text(name,ix,q,iw-col,row,f1,0,light,`line-height:${row}px;`);
   text(price(services[i][1]),ix+iw-col,q,col,row,f1,1,light,`text-align:right;line-height:${row}px;`);
   q+=row;
  });
  q+=13;
  box(pos(ix,q,iw,1)+'border-top:1px dashed #7a7c80;');q+=13;
  const tfs=Math.min(35,iw/9);
  text('Итого',ix,q+5,iw*.29,tfs*1.5,Math.min(18,iw/16),1,grey);
  text(price(calc.total),ix+iw*.24,q,iw*.76,tfs*1.5,tfs,2,gold,'text-align:right;');q+=tfs*1.4+11;
  text('Точную стоимость уточните в студии',ix,q,iw,42,Math.min(15,iw/18.7),0,grey);q+=42;
 }
 const hw=(iw-9)/2;
 action('Telegram',ix,q,hw,51,()=>open('Telegram',calc.msg),true,Math.min(16,hw/8));
 action('WhatsApp',ix+hw+9,q,hw,51,()=>open('WhatsApp',calc.msg),false,Math.min(16,hw/8));
 y=Math.max(y,q+52)+padding;
 fill(0,y,W,1);
 linksTo[nav[1]]=y;
 y+=padding;
 const gs=M?Math.min(31,B/9):Math.min(42,B*.04);
 text('Работы в боксе',a,y,B,gs*1.45,gs,2);
 img('streak',z-50,y+gs*.32,50,24);
 y+=gs*1.38+(M?21:30);
 // A single contact sheet. Open any frame, then step through all five in the viewer.
 function frame(i,x,fy,w,h,inside=false){
  const [k,c]=photos[i];
  box(pos(x,fy,w,h)+pic(k,'cover')+'&:hover{opacity:0.86;}',null,()=>image(i));
  if(inside){
   const fs=w<147?12:14,r=w<200?48:35;
   fill(x,fy+h-r,w,r,'#09090be6');
   text(c,x+8,fy+h-r,w-16,r,fs,1,light,'display:flex;align-items:center;');
  }else text(c,x,fy+h+13,w,56,compact?14:16,1);
 }
 if(M){
  const gap=6,w=B,h=Math.min(404,w*.73),wa=Math.round((w-gap)*.467),wb=w-wa-gap,k=wa*1.4+40;
  frame(0,a,y,w,h,true);y+=h+gap;
  frame(1,a,y,wa,k,true);frame(2,a+wa+gap,y,wb,k*.45,true);frame(3,a+wa+gap,y+k*.45+gap,wb,k*.55-gap,true);
  y+=k+gap;frame(4,a,y,w,h*.73,true);y+=h*.73;
 }else{
  const lens=[.24,.15,.285,.15,.175],ph=Math.round(B*.214);
  let px=a;
  for(let i=0;i<5;i++){
   const pw=Math.round((B-56)*lens[i]);frame(i,px,y,pw,ph);px+=pw+14;
  }
  y+=ph+61;
 }
 y+=padding;linksTo[nav[2]]=y;
 // Review log: permanent, named entries, not an isolated quote on a slider.
 const badgeH=M?111:96;
 fill(0,y,W,badgeH,gold);
 const bh=M?28:Math.min(41,B/23);
 text('Отзывы',a,y+(M?10:17),B,59,bh,2,dark);
 const rx=M?a:z-376,ry=M?y+49:y+18;
 const countSize=Math.min(16,B/18.8);
 box(pos(rx,ry,M?B:376,53)+`display:flex;align-items:center;justify-content:${M?'flex-start':'flex-end'};gap:${M?10:17}px;`,null,null,{children:[label('4.5',M?32:37,2,dark),{style:'width:1px;height:26px;background:#655123;'},label('Яндекс Карты',countSize,2,dark),label('43 отзыва',countSize,1,dark)]});
 y+=badgeH;
 const namesW=B*.238,fs=M?16:Math.min(21,Math.max(17,B*.015));
 // Each row wraps according to its own text, with the author riding on the left rail.
 const col=M?B:B-namesW,lh=Math.ceil(fs*1.48);
 for(const [name,words] of reviews){
  y+=M?21:34;
  img('streak',a,y+8,27,13);
  text(name,a+39,y-1,M?B-40:namesW-43,35,M?19:Math.min(23,B*.022),2,light);
  if(M)y+=38;
  let rows=1,row=0;
  const alphabet='абвгдеёжзийклмнопрстуфхцчшщъыьэюя',widths=[56,59,54,47,61,59,59,72,51,58,58,51,59,70,60,60,58,60,56,52,54,73,54,63,55,77,77,57,69,55,56,81,56];
  for(const word of words.split(' ')){
   let w=0;for(const c of word)w+=widths[alphabet.indexOf(c)]||('.,'.includes(c)?28:69);
   if(row+w>(col-3)*100/fs){row=0;rows++}row+=w+20;
  }
  text(words,M?a:a+namesW,y,col,lh*rows,fs,0,'#e4e6e8',`line-height:${lh}px;`);
  y+=lh*rows+(M?24:32);fill(a,y,B,1);
 }
 linksTo[nav[3]]=y;
 y+=padding;
 text('Контакты',a,y,B,38,17,2,gold,'letter-spacing:1.2px;');y+=40;
 const leftWidth=M?B:B*.54,cx=M?a:a+B*.58,cw=z-cx,ct=y;
 text(phone,a,y,leftWidth,60,M?Math.min(29,B/10.2):Math.min(48,B*.043),2,light,hover,()=>open('Телефон'));
 y+=M?59:77;
 text(city,a,y,leftWidth,32,M?17:20,1);y+=32;
 text(address,a,y,leftWidth,60,M?16:18,1,light,hover,()=>open('Адрес'));y+=67;
 if(!M)y=ct;
 for(const channel of ['Telegram','WhatsApp']){
  fill(cx,y,cw,1,line);
  box(pos(cx,y,cw,73)+'display:flex;justify-content:space-between;align-items:center;&:hover{background:#ffffff0a;}',null,()=>open(channel),{children:[label(channel,M?19:23,1),glyph('ext',22)]});
  y+=73;
 }
 fill(cx,y,cw,1,line);
 y+=padding;fill(a,y,B,1);
 img('logo',a,y+28,153,29,()=>go('top'));text('Наверх',z-100,y+18,100,51,15,1,grey,'text-align:right;line-height:50px;'+hover,()=>go('top'));
 y+=92;
 pane=mountNode({style:pos(0,bar,W,vH)+`background:${dark};overflow-y:scroll;overflow-x:hidden;`,scroll:{},children:[{style:`position:relative;flex-shrink:0;width:${W}px;height:${Math.ceil(y)}px;overflow:hidden;`,children:items}]});
 roots.push(pane);items=[];
 if(anchor){offset=linksTo[anchor]??0;anchor=''}pane.scroll.y=offset;
 // Fixed studio navigation, with one action per destination.
 fill(0,0,W,bar,dark);fill(0,bar-1,W,1,line);if(safeBottom)fill(0,H-safeBottom,W,safeBottom,dark);
 const center=safeTop+hh/2,lw=M?Math.min(B*.5,174):Math.min(.163*B,225);
 img('logo',a,center-lw/11,lw,lw/5.46,()=>go('top'));
 function phoneAction(px){box(pos(px,center-24,202,48)+'display:flex;align-items:center;gap:11px;'+hover,null,()=>open('Телефон'),{children:[glyph('phone',20),label(phone,17,2)]})}
 if(compact){
  if(W>=620)phoneAction(edge-258);else icon('phone',edge-104,center-24,()=>open('Телефон'),48,true,21);
  icon('burger',edge-37,center-24,()=>open('menu'),48,true,26);

 }else{
  const nw=z-a-lw-405,ns=Math.min(16,nw/27.5),left=a+lw+38;
  const widths=[.34,.22,.21,.23];let x=left;
  for(let i=0;i<4;i++){
   const n=nav[i];text(n,x,center-24,nw*widths[i],48,ns,1,light,'line-height:48px;text-align:center;'+hover,()=>go(n));x+=nw*widths[i];
  }
  phoneAction(z-326);fill(z-120,center-13,1,26,'#404245');

 }
 roots.push(mountNode({style:pos(0,0,W,H)+'pointer-events:none;',children:items}));items=[];
 // While the summary itself is offscreen, keep the mobile running total reachable.
 if(M&&bits&&!dialog){
  fill(0,0,W,73+safeBottom,panel);fill(0,0,W,1,line);
  text(price(calc.total),a,22,pageW-129,39,Math.min(21,pageW/14.5),2,gold);
  action('К заявке',edge-126,12,126,49,()=>go('total'),true,14,'arrow');
  mini=mountNode({style:pos(0,H+4,W,73+safeBottom),children:items});roots.push(mini);items=[];
 }
 if(dialog){
  depth=1;
  const usable=H-safeTop-safeBottom;
  const close=()=>open('');
  if(dialog==='photo'){
   fill(0,0,W,H,'#09090afc');const [k,c]=photos[photo];
   const ph=Math.max(55,usable-178);
   img(k,8,safeTop+60,W-16,ph);
   text(`0${photo+1} / 05`,a,safeTop+17,B,28,15,2,gold);
   icon('close',z-45,safeTop+6,close,48,true,21);
   text(c,a,safeTop+ph+75,B,46,M?16:20,1,light,'text-align:center;');
   icon('back',W/2-53,H-safeBottom-62,()=>image(photo-1));icon('next',W/2+5,H-safeBottom-62,()=>image(photo+1));
  }else{
   const menu=dialog==='menu',phoneBox=dialog==='Телефон',isAddress=dialog==='Адрес';
   const dw=menu?W:Math.min(586,W-(M?62:24)),pad=menu?a:Math.min(32,dw*.06),cw=menu?B:dw-pad*2;
   const info=links[dialog]||'',url=info+(draft?'?text='+encodeURIComponent(draft):'');
   const dh=menu?440:draft?Math.min(650,290+Math.ceil(draft.length/(cw/8.3))*23+35*calc.count):isAddress?325:292;
   const extra=selected?66:0,sh=dh+extra,viewH=Math.min(sh,usable),dx=M&&!menu?Math.max(7,(W-dw-48)/2):(W-dw)/2,dy=safeTop+(menu?0:(usable-viewH)/2);
   const mask=mountNode({style:pos(0,0,W,H)+'background:#070708e5;',press:{}});presses.push([mask,close,1]);
   fill(0,0,dw,3,gold);
   icon('close',pad+cw-45,13,close,48,true,20);
   if(menu){
    img('logo',pad,21,160,30);
    for(let i=0;i<4;i++){const yy=76+i*68;fill(pad,yy,cw,1);
     text(nav[i],pad,yy,cw,68,21,2,i===4?gold:light,'line-height:68px;'+hover,i===4?picker:()=>go(nav[i]));
    }
   }else{
    text(dialog,pad,18,cw-48,54,27,2);
    const actionY=dh-(draft?144:92);
    if(draft){
     text(info,pad,68,cw,30,14,1,gold);
     const preview=mountNode({style:`flex-shrink:0;width:${cw-7}px;white-space:pre-wrap;`+face(15,0,light,22),text:draft});
     box(pos(pad,104,cw,actionY-162)+'overflow-y:scroll;overflow-x:hidden;',null,null,{scroll:{},children:[preview]});
    }else text(phoneBox?phone:info,pad,91,cw,86,phoneBox?23:isAddress?17:16,1,gold);
    text(feedback||(phoneBox?'Вставьте номер в телефоне':isAddress?'Вставьте адрес в картах':'Вставьте ссылку в браузере'),pad,actionY-45,cw,42,14,1,grey);
    action(phoneBox?'Скопировать номер':isAddress?'Скопировать адрес':draft?'Скопировать ссылку с заявкой':'Скопировать ссылку',pad,actionY,cw,51,()=>copy(url),true,Math.min(15,cw/18.8));
    if(draft)action('Скопировать сообщение',pad,actionY+61,cw,48,()=>copy(draft),false,14);
    if(selected){const out=box(pos(pad,dh-12,cw,52)+face(14)+'padding:12px;background:#0e0e0f;border:1px solid #535457;white-space:nowrap;overflow:hidden;',selected,null,{textInput:{}});out.textInput.start=0;out.textInput.end=selected.length;}
   }
   const sheet=mountNode({style:pos(dx,dy,dw,viewH)+`background:${panel};overflow-y:scroll;overflow-x:hidden;`,scroll:{},children:[{style:`width:${dw}px;height:${sh}px;flex-shrink:0;position:relative;`,children:items}]});
   if(selected)sheet.scroll.y=Math.max(0,sh-viewH);
   items=[mask,sheet];
  }
  roots.push(mountNode({style:pos(0,0,W,H),children:items}));items=[];
 }
 rebuild=false;
}
export function view(picker,keys){
 if(!pane||rebuild||W!==canvas.width||H!==canvas.height||safeTop!==canvas.safeArea[1]||safeBottom!==Math.max(0,H-canvas.safeArea[1]-canvas.safeArea[3])){render(picker);return}
 if(mini){
  const t=pane.scroll.y,end=t+H-bar-safeBottom;
  const show=end>priceBegin+80&&end<priceEnd+205;
  if(show!==miniShown){miniShown=show;mini.style=pos(0,show?H-safeBottom-73:H+4,W,73+safeBottom)}
 }
 if(dialog==='photo'&&(keys?.next.pressed||keys?.prev.pressed)){image(photo+(keys.next.pressed?1:-1));return}
 for(const [button,fn,d] of presses)if(d===(dialog?1:0)&&button.press?.released){fn();break}
}

// Read by the portfolio contact panel, never stored or sent.
export function displayUrl(){return (dialog==='Telegram'||dialog==='WhatsApp')?links[dialog]+(draft?'?text='+encodeURIComponent(draft):''):''}

export function escapePage(){open('')}
