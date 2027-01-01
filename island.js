(()=>{
const stage=document.getElementById('scene'),cx=stage.getContext('2d'),W=stage.width,H=stage.height;
let seed=2098;const rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296),pick=a=>a[Math.floor(rand()*a.length)];
const B=[],lights=[],trees=[],sprays=[],stars=[];
function box(x,y,z,w,h,d,c,t=1){B.push([x,y,z,w,h,d,parseInt(c,16),t])}
function block(x,y,z,c,t=1){box(x,y,z,1,1,1,c,t)}
const greens=['87a648','95ae4b','82a349','93ad4e','728e3a','8eac4d'],stone=['3b4359','424459','504b5e','594f5d','48485b','393e51','565566'],slate=['393a4b','3a435a','515571','454764'],dirt=['754b40','945947','694d45','835751','695054'],path=['d3a463','c28a55','e7bd74','e1ae64'],reds=['b5402d','db5731','eb6d36','b9472e','d34e2b','e66532'];
const heightMap=new Map(), tag=(x,z)=>x+','+z,ht=(x,z)=>heightMap.get(tag(x,z))??0;
const river=z=>Math.round(4+1.1*Math.sin((z+2)*.36));
for(let x=-12;x<=12;x++)for(let z=-11;z<=10;z++){
 let r=Math.hypot((x+0.5)/12.6,(z+.2)/10.6),k=river(z),water=Math.abs(k-x)<=1;
 if(r>0.965+rand()*.085 && !(z>=7&&z<=9&&Math.abs(x-k)<=1))continue;
 let high=(z<-5||x<-8||x>7)?Math.round(1+rand()*.55+Math.max(0,-z-6)*.39+Math.max(0,Math.abs(x)-8)*.32):1;
 if(z>5&&x<1)high=0.65;
 if(x>=-8&&x<=0&&z>=-6&&z<=2)high=1.25;
 if(water)high=.38;
 let bot=-1.85-6.8*(1-r)+rand()*.8-Math.floor(rand()*3);
 let h=high;
 heightMap.set(tag(x,z),h);
 for(let y=h-1;y>=bot;y--){
 const c=y>=h-1?(water?pick(['169db6','1684a5','2baab9','208dac']):pick(dirt)):(y>h-2.1?pick(dirt):pick(stone));
 block(x,y,z,c,Math.min(1,1.03+y*.067)*(.93+rand()*.13));
 if(y<h-1.5&&rand()<.12){box(x+.37,y+.38,z+.986,.31,.21,.025,'a7876b',.68)}
 }
 if(water){
   if(rand()<.9)box(x+rand()*.4,h+.001,z+.15+rand()*.65,.22+rand()*.44,.03,.07,'75eaf4');
   if(!heightMap.has(tag(x,z+1))&&(z>=8&&z<=10)){
    sprays.push([x,h,z+1]);
   }
 }else{
 let road=(Math.abs(x+3.6)<1.55&&z>1&&z<5)||(Math.abs(z-3.5)<1.15&&x>-4&&x<10);
 let turf=road?pick(path):pick(greens);
 box(x,h-.235,z,1,.255,1,turf);
 if(rand()<.38)box(x+rand()*.57,h+.023,z+rand()*.7,.2+rand()*.18,.017,.18,road?'af794c':'b8c855');
 if(road||x>=-8&&x<0&&z<3&&z>=-6)continue;
 if(rand()<.38){
 let xx=x+.2+rand()*.65,zz=z+.15+rand()*.65;
 for(let i=0;i<3;i++)box(xx+rand()*.24-.12,h,zz+rand()*.2-.1,.07,.12+rand()*.32,.07,pick(['557d3b','45652b','bcc24f','abc749']));
 if(rand()<.45)box(xx,h+.31,zz,.175,.21,.17,pick(['ffb52e','ff7041','ffe8a5','ee562f']));}
 }
}
for(let [x,y,z] of sprays){
 if(ht(x,z)>0)continue;
 for(let j=0;j<5;j++){
 let len=6.8+rand()*3.7;
 box(x+j*.2,y-len,z-.38,.21,len+.015,.45+rand()*.15,pick(['2cc4d3','41c9db','2eaece','2387c5','66d5de']));
 box(x+j*.2,y-.09,z-.6,.19,.16,.73,j%3?'88f6f2':'c4ffff');
 box(x+j*.2,y-len-1.3,z,.17,.27+rand()*.65,.22,'4ecce4',.8);
 }
}
function pine(x,z,s,v=0){
 let y=ht(Math.floor(x),Math.floor(z));
 if(!y)return;
 const pal=v?['813d33','b94f22','df7025','f4942e','ffb441']:['133c3e','175045','1e6351','267c55','319466'];
 box(x-.23*s,y,z-.23*s,.46*s,3.9*s,.46*s,'5d403a');
 for(let i=0;i<5;i++){
 let rad=(1.62-i*.275)*s,base=y+s*(1.3+i*.91);
 for(let [a,b] of [[1,.60],[.6,1]])box(x-rad*a,base,z-rad*b,rad*a*2,s*1.15,rad*b*2,pal[i],.95);
 for(let n=0;n<8;n++){let side=n%4,u=rand()-.5,w=s*.48;box(x+(side<2?u:side===2?.85:-.85)*rad-w/2,base-s*rand()*.32,z+(side<2?(side?.84:-.84):u)*rad-w/2,w,s*(rand()*.55+.5),w,pal[Math.min(4,i+1)],.77+rand()*.33)}
 }
 box(x-.21*s,y+5.8*s,z-.21*s,.42*s,.88*s,.42*s,pal[4]);
}
for(let a of [[-9.6,-3.2,1.1],[-7.5,-5.9,1.38],[-5.2,-7,1.2],[-1,-7.6,1.5],[.9,-5,1.2],[2,-8,.87,1],[7,-6,1.18],[8.3,-3.4,1.4],[10,-.7,1],[7.8,1,.84,1],[-9,1.7,1.04,1],[-9.4,4.8,.97],[-7.5,5,.7],[-3.6,7.9,.54,1],[.4,7.2,.76],[7.91,5.37,.68],[9,4.6,.88],[6.6,7.1,.5]]) pine(...a);
const beam='623633',trim='935039';
function lamp(x,y,z){
 box(x-.17,y,z-.17,.34,.6,.34,'ffce52',1.35);
 for(let h of [0,.6])box(x-.205,y+h,z-.205,.41,.1,.41,'643529');
 lights.push([x,y+.36,z]);
}
for(let i=0;i<11;i++){
 let x=1+i*.59,h=1.05+.24*Math.sin(i*.315);
 box(x,h,3,.57,.18,2,pick(['d78945','b56d3d','ce8543','bc7839']));
 if(i%5===0) for(let z of [3.01,4.72]){
 box(x,.12,z,.26,h+1,.26,'724130');box(x-.035,h+1.06,z-.04,.333,.15,.34,'ebad64');
 if(i!==5&&z===4.72)lamp(x+.12,h+1.2,z+.15);
 }
}
for(let z of [3.04,4.79])box(1.07,1.86,z,6,.16,.16,'8c5132');
const X=-7,Y=1.25,Z=-5;
function home(x,y,z,w,h,d,col,light){box(X+x,Y+y,Z+z,w,h,d,col,light)}
home(0,0,0,7,4.5,6.5,'edbf84');
for(let i=0;i<14;i++)home(i*.5,0,-.025,.48,.59,6.565,pick(slate));
for(let i=0;i<13;i++)home(0,0,.5*i,7.05,.55,.48,pick(slate));
for(let x of [-.09,2.58,4.22,6.84])for(let z of [-.07,6.29])home(x,0,z,.31,4.68,.31,beam);
for(let z of [1.95,4.2])home(6.92,.4,z,.26,4.29,.29,beam);
for(let y of [.45,3.62,4.35])home(-.12,y,-.08,7.3,.23,6.76,trim);
for(let x of [.42,4.74]){
 home(x,1.14,6.47,1.85,1.96,.13,beam);
 for(let j=0;j<2;j++)for(let n=0;n<2;n++)home(x+.14+j*.83,1.32+.84*n,6.59,.724,.76,.08,n?'ffcc5c':'ff9e3a',1.32);
 home(x-.15,1.01,6.4,2.19,.22,.63,trim);lights.push([X+x+.96,Y+2.1,Z+6.7]);
}
for(let z of [.39,2.6,4.63]){
 home(6.97,1.24,z,.19,1.9,1.43,beam);
 for(let n=0;n<2;n++)home(7.17,1.41,z+.14+n*.61,.025,1.53,.51,'ffbb47',1.35);
 home(7,1.09,z-.1,.39,.24,1.63,trim);lights.push([X+7.2,Y+2.2,Z+z+.76]);
}
home(2.88,.35,6.49,1.32,2.8,.15,beam);home(3.03,.47,6.55,1.02,2.53,.14,'ac5a2a');home(3.18,1.98,6.7,.75,.72,.07,'ffc059',1.35);
home(3.86,1.49,6.72,.18,.19,.09,'ffd169');
for(let n=0;n<3;n++)home(2.52,-.1+n*.165,6.52+(2-n)*.39,2.03,.22,.41,'bf7844');
for(let i=0;i<7;i++){
 let x=i*.5;home(x,4.58+i*.48,0,7-2*x,.51,6.5,'c27943');
 for(let side=0;side<2;side++){
 let a=side?7.17-x:x-.98;
 for(let b=0;b<10;b++)home(a,4.3+.51*i,-.7+b*.78,.86,.68,.79,pick(reds),.98+rand()*.15);
 home(a,4.24+.51*i,7.06,.87,.42,.19,'6c3126');
 home(a,4.62+.51*i,7.1,.85,.28,.16,'f5984f');
 }
}
home(2.43,7.81,-.71,2.14,.55,7.97,'c74625');home(2.91,8.34,-.79,1.18,.34,8.08,'ff8642');
home(3.26,4.44,6.52,.4,3.5,.22,beam);home(2.51,5.15,6.55,1.97,1.7,.31,beam);
for(let j=0;j<2;j++)home(2.71+j*.82,5.35,6.86,.68,1.3,.05,'ffc953',1.4);
lights.push([X+3.5,Y+6,Z+6.95]);
home(5.08,5.31,1.3,1.01,3.49,1.03,'65464a');home(4.92,8.68,1.11,1.37,.3,1.45,'976650');home(5.05,8.98,1.24,1.15,.16,1.16,'443442');
for(let k=0;k<5;k++)home(5.32+k*.36,9.42+k*.77,1.5,.32+k*.13,.39+k*.1,.35+k*.12,'afa59d',.85-k*.083);
for(let x of [-7.6,.27]){
 box(x,1,2,.17,2,.17,beam);lamp(x+.08,3,2);
}
for(let i=0;i<6;i++){
 let x=-7.72+i*.85,z=5.9;
 box(x,.63,z,.16,1.02,.16,'78452c');
}
for(let y of [.97,1.4])box(-7.65,y,5.91,4.35,.12,.13,'b07041');
for(let [x,y,z] of [[-13.8,-1.5,1.4],[12.9,-.15,-1],[10.6,-4.25,5.4],[-7.5,-3.75,9]]){for(let i=0;i<2;i++)for(let j=0;j<2;j++){block(x+i,y,z+j,pick(stone));box(x+i,y+.85,z+j,1,.35,1,pick(greens));}block(x+.4,y-.85,z+.64,pick(slate));}
for(let i=0;i<185;i++)stars.push([rand(),rand(),rand()]);
let angle=.61,sun=true;


const {cos,sin,abs,min,max}=Math;
let viewX,viewY,viewZ,pr,scale;
const S=W/760;
const image=cx.createImageData(W,H),rgba=new Uint32Array(image.data.buffer),zbuf=new Float32Array(W*H);
function render(){
 const a=cos(angle),b=sin(angle),d=.393,e=Math.sqrt(1-d*d);
 scale=20.3*S;
 pr=(x,y,z)=>[W*.5+(a*x-b*z)*scale,H*.505+((b*x+a*z)*d-y*e)*scale,(b*x+a*z)*e+y*d];
 const xaxis=[a*scale,b*d*scale,b*e],zaxis=[-b*scale,a*d*scale,a*e],yaxis=[0,-e*scale,d];
 rgba.fill(0);zbuf.fill(-9999);
 function face(p,u,v,l,m,c){
  const ux=u[0]*l,uy=u[1]*l,vx=v[0]*m,vy=v[1]*m,den=ux*vy-uy*vx;
  if(abs(den)<.02)return;
  const x0=max(0,Math.floor(p[0]+min(0,ux)+min(0,vx))),x1=min(W,Math.ceil(p[0]+max(0,ux)+max(0,vx))),
   y0=max(0,Math.floor(p[1]+min(0,uy)+min(0,vy))),y1=min(H,Math.ceil(p[1]+max(0,uy)+max(0,vy)));
  const r=1/den,du=vy*r,dv=-uy*r;
  for(let y=y0;y<y1;y++){
   let f=((x0+.5-p[0])*vy-(y+.5-p[1])*vx)*r,g=((y+.5-p[1])*ux-(x0+.5-p[0])*uy)*r;
   for(let i=y*W+x0,last=y*W+x1;i<last;i++,f+=du,g+=dv){
    if(f<-.00001||f>1.00001||g<-.00001||g>1.00001) continue;
    const Z=p[2]+u[2]*f*l+v[2]*g*m;
    if(Z>=zbuf[i]){zbuf[i]=Z;rgba[i]=c}
   }
  }
 }
 const posA=a>0,posB=b>0;
 function tint(c,t,r,g,b){
   if(!sun&&t<1.3){r*=.43;g*=.69;b*=.97}
   return 0xff000000|(min(255,(c&255)*t*b+5)<<16)|(min(255,((c>>8)&255)*t*g+1)<<8)|min(255,((c>>16)&255)*t*r);
 }
 for(const [x,y,z,w,h,j,c,t]of B){
  face(pr(x,y+h,z),xaxis,zaxis,w,j,tint(c,t,1.23,1.1,.96));
  face(pr(x+(posB?w:0),y,z),yaxis,zaxis,h,j,tint(c,t,.59,.67,.83));
  face(pr(x,y,z+(posA?j:0)),xaxis,yaxis,w,h,tint(c,t,1,.88,.9));
 }
 // A little contact shading where a nearby solid overlaps another face.
 const off=Math.floor(S*2.25);
 for(let i=W*off;i<W*(H-off);i++){
  if(!rgba[i])continue;
  let edge=0,D=zbuf[i]+.56;
  if(zbuf[i+off]>D)edge++;if(zbuf[i-off]>D)edge++;if(zbuf[i-W*off]>D)edge++;if(zbuf[i+W*off]>D)edge++;
  if(edge){let k=1-edge*.115;image.data[4*i]*=k;image.data[4*i+1]*=k;image.data[4*i+2]*=k}
 }
 cx.clearRect(0,0,W,H);
 cx.putImageData(image,0,0);
 cx.save();cx.globalCompositeOperation='destination-over';
 for(let [x,y,s]of stars){
  let r=s>.925?3:1.3,xx=W*x,yy=H*y;
  cx.fillStyle='rgba(255,240,205,'+s*.7+')';cx.fillRect(xx,yy,r*S,r*S);
  if(s>.959){cx.fillRect(xx-3*S,yy+S,9*S,S);cx.fillRect(xx+S,yy-3*S,S,9*S)}
 }
 cx.restore();
 function glow(x,y,size,color){
  let grad=cx.createRadialGradient(x,y,0,x,y,size);grad.addColorStop(0,color);grad.addColorStop(1,'transparent');
  cx.fillStyle=grad;cx.fillRect(x-size,y-size,2*size,2*size);
 }
 cx.globalCompositeOperation='lighter';
 for(let pt of lights){let [x,y,z]=pr(...pt);if(z>=zbuf[(y|0)*W+(x|0)]-1.1)glow(x,y,S*(sun?32:52),sun?'#ff7c143e':'#ff890b7d')}
 cx.globalCompositeOperation='source-over';
}
const world=document.querySelector('.world'),theme=document.getElementById('night');
function rotate(step){angle+=step;render()}
document.getElementById('turnLeft').onclick=()=>rotate(-Math.PI/6);
document.getElementById('turnRight').onclick=()=>rotate(Math.PI/6);
theme.onclick=()=>{sun=!sun;world.classList.toggle('night',!sun);theme.setAttribute('aria-pressed',String(!sun));theme.title=sun?'Switch to night':'Switch to sunset';render()};
let prev=null,raf=0;
stage.addEventListener('pointerdown',ev=>{stage.setPointerCapture(ev.pointerId);prev=ev.clientX});
stage.addEventListener('pointermove',ev=>{if(prev==null)return;angle+=(ev.clientX-prev)*.008;prev=ev.clientX;if(!raf)raf=requestAnimationFrame(()=>{render();raf=0})});
for(const ev of ['pointerup','lostpointercapture','pointercancel'])stage.addEventListener(ev,()=>prev=null);
stage.addEventListener('keydown',e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();rotate(e.key==='ArrowLeft'?-.35:.35)}});
render();
})();
