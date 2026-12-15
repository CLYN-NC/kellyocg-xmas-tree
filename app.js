import * as THREE from 'three';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';

const $=id=>document.getElementById(id);
let seed=7;const rnd=()=>{seed=(seed*16807)%2147483647;return (seed-1)/2147483646;};
let toastT;function toast(t){const e=$('toast');e.textContent=t;e.classList.add('on');clearTimeout(toastT);toastT=setTimeout(()=>e.classList.remove('on'),2600);}
const PHOTO_RE=/^data:image\/jpeg;base64,[A-Za-z0-9+\/=]+$/;

/* ================= textures ================= */
function ctex(w,h,draw,rep,srgb=true){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);if(srgb)t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;if(rep){t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(rep[0],rep[1]);}return t;}
function drawWood(g,w,h,pw,vertical,pal){const n=Math.ceil((vertical?w:h)/pw);for(let i=0;i<n;i++){g.fillStyle=pal[Math.floor(rnd()*pal.length)];if(vertical)g.fillRect(i*pw,0,pw,h);else g.fillRect(0,i*pw,w,pw);
 g.strokeStyle='rgba(0,0,0,.13)';g.lineWidth=1;for(let k=0;k<16;k++){const o=rnd()*pw;g.beginPath();if(vertical){g.moveTo(i*pw+o,0);g.bezierCurveTo(i*pw+o+4,h*.3,i*pw+o-4,h*.6,i*pw+o+2,h);}else{g.moveTo(0,i*pw+o);g.bezierCurveTo(w*.3,i*pw+o+4,w*.6,i*pw+o-4,w,i*pw+o+2);}g.stroke();}
 g.fillStyle='rgba(0,0,0,.5)';if(vertical)g.fillRect(i*pw,0,2,h);else g.fillRect(0,i*pw,w,2);}}
const wallTex=ctex(512,1024,(g,w,h)=>{drawWood(g,w,h,64,true,['#52311a','#5c3a1f','#4a2b15','#63401f']);
 const wh=300;g.fillStyle='#3a210f';g.fillRect(0,h-wh,w,wh);
 for(let i=0;i<2;i++){const x=24+i*250,y=h-wh+34,pw2=212,ph=wh-84;g.fillStyle='#46290f';g.fillRect(x,y,pw2,ph);g.strokeStyle='#8a5c2c';g.lineWidth=5;g.strokeRect(x+6,y+6,pw2-12,ph-12);g.strokeStyle='rgba(0,0,0,.55)';g.lineWidth=3;g.strokeRect(x,y,pw2,ph);}
 g.fillStyle='#c99a4a';g.fillRect(0,h-wh-2,w,4);g.fillStyle='rgba(0,0,0,.4)';g.fillRect(0,h-wh+2,w,6);},[1,1]);
const floorTex=ctex(1024,1024,(g,w,h)=>{drawWood(g,w,h,64,false,['#8a5a32','#7b4c28','#93653b','#6e4423','#845330']);const gr=g.createLinearGradient(0,0,w,h);gr.addColorStop(0,'rgba(255,220,160,.10)');gr.addColorStop(1,'rgba(0,0,0,.12)');g.fillStyle=gr;g.fillRect(0,0,w,h);},[3,3]);
const rugTex=ctex(1024,1024,(g,w,h)=>{g.fillStyle='#ead9bb';g.fillRect(0,0,w,h);for(let i=0;i<4000;i++){g.fillStyle=`rgba(${150+rnd()*60|0},${110+rnd()*40|0},${80+rnd()*40|0},.07)`;g.fillRect(rnd()*w,rnd()*h,3,3);}
 g.fillStyle='#8c1c2a';g.fillRect(40,40,w-80,h-80);g.fillStyle='#ead9bb';g.fillRect(90,90,w-180,h-180);g.strokeStyle='#c99a4a';g.lineWidth=5;g.strokeRect(60,60,w-120,h-120);g.strokeRect(100,100,w-200,h-200);
 for(let i=0;i<40;i++){const a=i/40*Math.PI*2,r=380;g.fillStyle='#8c1c2a';g.beginPath();g.ellipse(w/2+Math.cos(a)*r,h/2+Math.sin(a)*r,16,28,a,0,7);g.fill();}
 g.fillStyle='#a02434';g.beginPath();g.ellipse(w/2,h/2,230,230,0,0,7);g.fill();g.fillStyle='#ead9bb';g.beginPath();g.ellipse(w/2,h/2,190,190,0,0,7);g.fill();
 for(let i=0;i<12;i++){const a=i/12*Math.PI*2;g.fillStyle='#8c1c2a';g.beginPath();g.ellipse(w/2+Math.cos(a)*120,h/2+Math.sin(a)*120,26,50,a,0,7);g.fill();}
 for(let i=0;i<900;i++){g.fillStyle=`rgba(255,255,255,${rnd()*.1})`;g.fillRect(rnd()*w,rnd()*h,2,2);}});
const branchTexture=ctex(512,320,(g,w,h)=>{const cy=h/2;g.strokeStyle='#3b2a14';g.lineWidth=5;g.beginPath();g.moveTo(8,cy);g.lineTo(w-10,cy);g.stroke();
 for(let i=0;i<900;i++){const x=14+rnd()*(w-60),side=rnd()<.5?-1:1,len=(0.3+0.7*(1-x/w))*(54+rnd()*46),ang=side*(0.5+rnd()*0.62),ex=x+Math.cos(ang)*len,ey=cy+Math.sin(ang)*len;
  const tipL=Math.min(1,Math.hypot(ex-x,ey-cy)/110);g.strokeStyle=(tipL>.78&&rnd()<.22)?`hsl(190,${12+rnd()*16}%,${66+rnd()*14}%)`:`hsl(${118+rnd()*16},${30+rnd()*22}%,${9+rnd()*14+tipL*10}%)`;g.lineWidth=1.1+rnd()*1.2;g.beginPath();g.moveTo(x,cy+side*2);g.lineTo(ex,ey);g.stroke();}});
const noiseTex=(n,rep,bright)=>ctex(256,256,(g,w,h)=>{g.fillStyle='#808080';g.fillRect(0,0,w,h);for(let i=0;i<n;i++){const v=bright?(rnd()<.5?255:200):(100+rnd()*155|0);g.fillStyle=`rgb(${v},${v},${v})`;const s=bright?1.5:1;g.fillRect(rnd()*w,rnd()*h,s,s);}},rep,false);
const stoneTex=ctex(512,512,(g,w,h)=>{g.fillStyle='#b9ad98';g.fillRect(0,0,w,h);const rh=64;for(let r=0;r*rh<h;r++){let x=-(r%2)*50;while(x<w){const bw=70+rnd()*60,l=205+rnd()*35|0;g.fillStyle=`rgb(${l},${l-10},${l-26})`;g.fillRect(x+3,r*rh+3,bw-6,rh-6);for(let i=0;i<60;i++){g.fillStyle=`rgba(90,70,50,${rnd()*.12})`;g.fillRect(x+rnd()*bw,r*rh+rnd()*rh,3,2);}x+=bw;}}},[1.4,1.4]);
const flockTex=noiseTex(9000,[4,4],false),glitterTex=noiseTex(5000,[5,5],true);
const glowTex=ctex(128,128,(g,w,h)=>{const r=g.createRadialGradient(64,64,0,64,64,64);r.addColorStop(0,'rgba(255,255,255,1)');r.addColorStop(.25,'rgba(255,255,255,.55)');r.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=r;g.fillRect(0,0,w,h);});
const fireTex=ctex(128,256,(g,w,h)=>{const r=g.createRadialGradient(64,170,6,64,150,100);r.addColorStop(0,'rgba(255,240,170,1)');r.addColorStop(.35,'rgba(255,160,40,.85)');r.addColorStop(.7,'rgba(220,60,10,.35)');r.addColorStop(1,'rgba(200,40,0,0)');g.fillStyle=r;g.beginPath();g.ellipse(64,150,46,100,0,0,7);g.fill();});
const shadowTex=ctex(128,128,(g,w,h)=>{const r=g.createRadialGradient(64,64,0,64,64,64);r.addColorStop(0,'rgba(0,0,0,.55)');r.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=r;g.fillRect(0,0,w,h);});
const curtainTex=ctex(256,512,(g,w,h)=>{for(let x=0;x<w;x+=2){const t=(Math.sin(x/w*Math.PI*10)+1)/2;g.fillStyle=`rgb(${55+t*50|0},${8+t*8|0},${16+t*12|0})`;g.fillRect(x,0,2,h);}});
const skyTex=ctex(1024,512,(g,w,h)=>{const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#050c22');gr.addColorStop(.55,'#12345a');gr.addColorStop(1,'#456f8e');g.fillStyle=gr;g.fillRect(0,0,w,h);
 for(let i=0;i<120;i++){g.fillStyle=`rgba(255,255,255,${.3+rnd()*.7})`;g.fillRect(rnd()*w,rnd()*h*.6,1+rnd()*1.5,1+rnd()*1.5);}
 const mg=g.createRadialGradient(780,110,10,780,110,120);mg.addColorStop(0,'rgba(255,250,225,1)');mg.addColorStop(.25,'rgba(255,240,190,.5)');mg.addColorStop(1,'rgba(255,240,190,0)');g.fillStyle=mg;g.fillRect(560,0,440,260);g.fillStyle='#fffbea';g.beginPath();g.arc(780,110,40,0,7);g.fill();
 g.fillStyle='#b9cde0';g.beginPath();g.moveTo(0,380);g.quadraticCurveTo(250,320,520,370);g.quadraticCurveTo(800,330,1024,380);g.lineTo(1024,512);g.lineTo(0,512);g.fill();
 for(let i=0;i<34;i++){const x=rnd()*1024,y=360+rnd()*50,s=.7+rnd()*1.1;g.save();g.translate(x,y);g.scale(s,s);g.fillStyle='#0c2a2c';for(let k=0;k<4;k++){g.beginPath();g.moveTo(0,-90+k*26);g.lineTo(-24-k*7,-60+k*26);g.lineTo(24+k*7,-60+k*26);g.fill();}g.fillStyle='#eaf3fb';g.beginPath();g.moveTo(0,-90);g.lineTo(-8,-76);g.lineTo(8,-76);g.fill();g.restore();}
 g.fillStyle='#eef5fb';g.beginPath();g.moveTo(0,440);g.quadraticCurveTo(300,410,560,445);g.quadraticCurveTo(820,420,1024,450);g.lineTo(1024,512);g.lineTo(0,512);g.fill();
 g.fillStyle='#6b3d1c';g.fillRect(150,400,64,40);g.fillStyle='#f4f8ff';g.beginPath();g.moveTo(140,402);g.lineTo(182,372);g.lineTo(224,402);g.fill();g.fillStyle='#ffd98a';g.fillRect(160,412,12,14);g.fillRect(190,412,12,14);});
const labelTex=ctex(512,128,(g,w,h)=>{g.fillStyle='rgba(30,16,6,.86)';g.beginPath();g.roundRect(6,14,w-12,h-28,50);g.fill();g.strokeStyle='#ffd166';g.lineWidth=5;g.stroke();g.fillStyle='#ffd166';g.font='800 46px Nunito,Arial,sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText('★ Reserved for Ryan',w/2,h/2+2);});
function wrapTex(kind){return ctex(256,256,(g,w,h)=>{
 if(kind==='red'){g.fillStyle='#a4162a';g.fillRect(0,0,w,h);g.strokeStyle='rgba(255,215,120,.55)';g.lineWidth=3;for(let i=-w;i<w*2;i+=26){g.beginPath();g.moveTo(i,0);g.lineTo(i+h,h);g.stroke();}for(let i=0;i<60;i++){g.fillStyle='rgba(255,215,120,.6)';g.beginPath();g.arc(rnd()*w,rnd()*h,3,0,7);g.fill();}}
 else if(kind==='plaid'){g.fillStyle='#8c1626';g.fillRect(0,0,w,h);g.fillStyle='rgba(20,90,50,.75)';for(let i=0;i<w;i+=64)g.fillRect(i,0,26,h);for(let i=0;i<h;i+=64)g.fillRect(0,i,w,26);g.fillStyle='rgba(255,215,120,.7)';for(let i=0;i<w;i+=64)g.fillRect(i+36,0,3,h);for(let i=0;i<h;i+=64)g.fillRect(0,i+36,w,3);}
 else if(kind==='kraft'){g.fillStyle='#b98a55';g.fillRect(0,0,w,h);for(let i=0;i<3000;i++){g.fillStyle=`rgba(90,60,30,${rnd()*.12})`;g.fillRect(rnd()*w,rnd()*h,2,1);}for(let i=0;i<40;i++){g.fillStyle='rgba(255,255,255,.8)';g.beginPath();g.arc(rnd()*w,rnd()*h,3,0,7);g.fill();}}
 else if(kind==='green'){g.fillStyle='#0f4a2c';g.fillRect(0,0,w,h);for(let i=0;i<50;i++){g.fillStyle='rgba(255,215,120,.75)';g.save();g.translate(rnd()*w,rnd()*h);g.rotate(rnd()*3);g.fillRect(-1.5,-7,3,14);g.fillRect(-7,-1.5,14,3);g.restore();}}
 else if(kind==='gold'){const gr=g.createLinearGradient(0,0,w,h);gr.addColorStop(0,'#f6d675');gr.addColorStop(.5,'#c9962c');gr.addColorStop(1,'#f0cf6a');g.fillStyle=gr;g.fillRect(0,0,w,h);for(let i=0;i<1500;i++){g.fillStyle=`rgba(255,255,255,${rnd()*.25})`;g.fillRect(rnd()*w,rnd()*h,2,2);}}
 else {g.fillStyle='#f3ece0';g.fillRect(0,0,w,h);g.fillStyle='rgba(160,20,40,.5)';for(let i=0;i<40;i++){g.beginPath();g.arc(rnd()*w,rnd()*h,5,0,7);g.fill();}}});}

/* ================= palette / shapes ================= */
const COLORS={
 ruby:{label:'Royal ruby',hi:'#ff8f8f',mid:'#c1121f',cap:'g'},burgundy:{label:'Burgundy velvet',hi:'#cc5a74',mid:'#7a1230',cap:'g'},
 emerald:{label:'Emerald',hi:'#78e8b0',mid:'#0f7a4a',cap:'g'},sapphire:{label:'Sapphire',hi:'#9cc2ff',mid:'#1f4fd0',cap:'s'},
 gold:{label:'Antique gold',hi:'#fff4b8',mid:'#d9a21e',cap:'g',metal:1},champagne:{label:'Champagne',hi:'#fffaf0',mid:'#e3cb9a',cap:'g',metal:1},
 rose:{label:'Rose gold',hi:'#ffe9e2',mid:'#d99888',cap:'g',metal:1},silver:{label:'Polished silver',hi:'#ffffff',mid:'#b3bbc6',cap:'s',metal:1},
 ivory:{label:'Ivory pearl',hi:'#ffffff',mid:'#efe3cb',cap:'g'},midnight:{label:'Midnight',hi:'#6577a8',mid:'#141b3a',cap:'g'}
};
const SHAPES={ball:'Classic ball',egg:'Oval',drop:'Teardrop',finial:'Finial',star:'Star',bell:'Bell',heart:'Heart',gift:'Gift box',swirl:'Ridged ball',disco:'Mirror ball'};
const FIN={gloss:'Glossy',velvet:'Velvet',glitter:'Glitter',dipped:'Velvet + gold glitter'};
const LEG={red:['ball','ruby'],gold:['ball','gold'],blue:['ball','sapphire'],silver:['ball','silver'],wreath:['ball','emerald'],star:['star','gold'],heart:['heart','ruby'],gift:['gift','emerald']};
function norm(d){if(!d)return null;if(SHAPES[d.shape]&&COLORS[d.color])return{shape:d.shape,color:d.color,finish:d.finish==='matte'?'velvet':(FIN[d.finish]?d.finish:'gloss')};if(LEG[d.type])return{shape:LEG[d.type][0],color:LEG[d.type][1],finish:'gloss'};return null;}

/* ================= tree geometry constants ================= */
const Y0=0.5,TOP=3.55,R0=.8,HR=.98;
const rAt=y=>R0*Math.pow(Math.max(0,1-(y-Y0)/(TOP-Y0)),0.9);

/* ================= renderer / scene ================= */
const canvas=$('gl'),stage=$('stage');
const renderer=new THREE.WebGLRenderer({canvas,antialias:true,alpha:true,powerPreference:'high-performance'});
renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2));
renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.1;renderer.setClearColor(0x000000,0);
const scene=new THREE.Scene();
const pm=new THREE.PMREMGenerator(renderer);scene.environment=pm.fromScene(new RoomEnvironment(),0.04).texture;
const VH=5.97,CY=2.19;
const camera=new THREE.OrthographicCamera(-1,1,1,-1,.1,80);camera.position.set(0,CY+2.6,10);camera.lookAt(0,CY,0);camera.updateMatrixWorld();
const controls={autoRotate:true};
let pxu=140;const PT=[];function pmat(o,base){const m=new THREE.PointsMaterial(Object.assign({sizeAttenuation:false},o));m.size=base*pxu;PT.push([m,base]);return m;}
function resize(){const w=stage.clientWidth,h=stage.clientHeight;renderer.setSize(w,h,false);const asp=w/h;camera.left=-VH/2*asp;camera.right=VH/2*asp;camera.top=VH/2;camera.bottom=-VH/2;camera.updateProjectionMatrix();pxu=h/VH*renderer.getPixelRatio();PT.forEach(p=>p[0].size=p[1]*pxu);}
new ResizeObserver(resize).observe(stage);resize();

/* ================= room ================= */
const HALF=5.6,H=4.6;
const M=(o)=>new THREE.MeshStandardMaterial(o);
const wallMat=M({map:wallTex,bumpMap:wallTex,bumpScale:1.2,roughness:.62,envMapIntensity:.35});
const darkWood=M({color:0x3b2110,roughness:.6,envMapIntensity:.3});
const midWood=M({color:0x5a3419,roughness:.55,envMapIntensity:.35});
const goldM=M({color:0xd9a21e,metalness:1,roughness:.25,envMapIntensity:1.4});
const stoneM=M({map:stoneTex,bumpMap:stoneTex,bumpScale:1.5,roughness:.8,envMapIntensity:.3});
function rbox(w,h,d,r,mat,x,y,z,par){const m=new THREE.Mesh(new RoundedBoxGeometry(w,h,d,4,r),mat);m.position.set(x,y,z);(par||scene).add(m);return m;}
function box(w,h,d,mat,x,y,z,par){const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat);m.position.set(x,y,z);(par||scene).add(m);return m;}
function wallPiece(a0,a1,y0,y1,fixed,rotY,axis){const w=a1-a0,h=y1-y0,g=new THREE.PlaneGeometry(w,h),uv=g.attributes.uv;for(let i=0;i<uv.count;i++){uv.setXY(i,(a0+uv.getX(i)*w+HALF)/2.2,(y0+uv.getY(i)*h)/4.4);}
 const m=new THREE.Mesh(g,wallMat);const mid=(a0+a1)/2,my=(y0+y1)/2;if(axis==='x')m.position.set(mid,my,fixed);else m.position.set(fixed,my,mid);m.rotation.y=rotY;scene.add(m);return m;}
function buildRoom(){
 const floor=new THREE.Mesh(new THREE.PlaneGeometry(HALF*2,HALF*2),M({map:floorTex,bumpMap:floorTex,bumpScale:1.5,roughness:.26,metalness:.08,envMapIntensity:.9}));floor.rotation.x=-Math.PI/2;scene.add(floor);
 const rug=new THREE.Mesh(new THREE.PlaneGeometry(6.2,6.2),M({map:rugTex,bumpMap:flockTex,bumpScale:2.5,roughness:1,envMapIntensity:.15}));rug.rotation.x=-Math.PI/2;rug.position.y=.006;scene.add(rug);
 const ceil=new THREE.Mesh(new THREE.PlaneGeometry(HALF*2,HALF*2),M({color:0x2a170a,roughness:.8,envMapIntensity:.2}));ceil.rotation.x=Math.PI/2;ceil.position.y=H;scene.add(ceil);
 for(let i=-2;i<=2;i++)box(HALF*2,.28,.34,darkWood,0,H-.14,i*2.2);
 // walls: back (window), front, left, right
 const WX0=-2.1,WX1=2.1,WY0=.8,WY1=3.5;
 wallPiece(-HALF,WX0,0,H,-HALF,0,'x');wallPiece(WX1,HALF,0,H,-HALF,0,'x');wallPiece(WX0,WX1,0,WY0,-HALF,0,'x');wallPiece(WX0,WX1,WY1,H,-HALF,0,'x');
 wallPiece(-HALF,HALF,0,H,HALF,Math.PI,'x');wallPiece(-HALF,HALF,0,H,-HALF,Math.PI/2,'z');wallPiece(-HALF,HALF,0,H,HALF,-Math.PI/2,'z');
 // crown + baseboard
 for(const [x,z,w,d] of [[0,-HALF+.1,HALF*2,.2],[0,HALF-.1,HALF*2,.2],[-HALF+.1,0,.2,HALF*2],[HALF-.1,0,.2,HALF*2]]){box(w,.22,d,midWood,x,H-.4,z);box(w,.2,d+.04,darkWood,x,.1,z);}
 // window: frame, mullions, sill, backdrop, snow
 const fz=-HALF+.05;box(WX1-WX0+.3,.14,.16,midWood,0,WY1+.07,fz);box(WX1-WX0+.3,.14,.16,midWood,0,WY0-.07,fz);box(.14,WY1-WY0+.3,.16,midWood,WX0-.07,(WY0+WY1)/2,fz);box(.14,WY1-WY0+.3,.16,midWood,WX1+.07,(WY0+WY1)/2,fz);
 for(const x of [-.7,.7])box(.07,WY1-WY0,.08,midWood,x,(WY0+WY1)/2,fz);box(WX1-WX0,.07,.08,midWood,0,2.25,fz);box(WX1-WX0+.6,.1,.42,midWood,0,WY0-.15,-HALF+.2);
 const sky=new THREE.Mesh(new THREE.PlaneGeometry(26,13),new THREE.MeshBasicMaterial({map:skyTex,toneMapped:false}));sky.position.set(0,3.2,-HALF-7);scene.add(sky);
 {const gl=new THREE.Mesh(new THREE.PlaneGeometry(WX1-WX0,WY1-WY0),new THREE.MeshStandardMaterial({color:0xaaccff,transparent:true,opacity:.09,roughness:.02,metalness:.3,envMapIntensity:2.2,depthWrite:false}));gl.position.set(0,(WY0+WY1)/2,-HALF+.02);gl.userData.noShadow=1;scene.add(gl);const sn=new THREE.Mesh(new RoundedBoxGeometry(WX1-WX0+.5,.12,.5,3,.05),M({color:0xf2f7ff,roughness:.9}));sn.position.set(0,WY0-.06,-HALF-.2);scene.add(sn);}
 // curtains
 for(const sx of [-1,1]){const c=new THREE.Mesh(new THREE.BoxGeometry(.95,3.9,.18),M({map:curtainTex,roughness:.95,envMapIntensity:.2}));c.position.set(sx*2.55,2.2,-HALF+.2);scene.add(c);
  const tb=new THREE.Mesh(new THREE.TorusGeometry(.34,.035,8,24),goldM);tb.position.set(sx*2.4,1.9,-HALF+.2);tb.rotation.y=Math.PI/2;scene.add(tb);}
 const rod=new THREE.Mesh(new THREE.CylinderGeometry(.04,.04,6.4,12),goldM);rod.rotation.z=Math.PI/2;rod.position.set(0,4.2,-HALF+.2);scene.add(rod);
 // snow outside
 const N=700,sp=new Float32Array(N*3);for(let i=0;i<N;i++){sp[i*3]=(rnd()-.5)*18;sp[i*3+1]=rnd()*7;sp[i*3+2]=-HALF-.2-rnd()*6;}
 const sg=new THREE.BufferGeometry();sg.setAttribute('position',new THREE.BufferAttribute(sp,3));
 snowPts=new THREE.Points(sg,new THREE.PointsMaterial({map:glowTex,size:.09,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,color:0xffffff}));scene.add(snowPts);
 // fireplace (right wall)
 const fp=new THREE.Group();fp.position.set(HALF-.28,0,0);fp.rotation.y=-Math.PI/2;scene.add(fp);
 box(.55,1.7,.6,stoneM,-1.2,.85,0,fp);box(.55,1.7,.6,stoneM,1.2,.85,0,fp);box(3.0,.4,.6,stoneM,0,1.5,0,fp);box(3.6,.13,.8,midWood,0,1.78,.08,fp);box(3.8,.08,1.3,stoneM,0,.04,.35,fp);box(2.6,H-1.84,.4,stoneM,0,1.84+(H-1.84)/2,-.1,fp);
 box(1.9,1.3,.08,M({color:0x050403,roughness:1}),0,.7,-.22,fp);
 for(const lz of [-.05,.1]){const lg=new THREE.Mesh(new THREE.CylinderGeometry(.09,.09,1.4,10),M({color:0x2b1608,roughness:1}));lg.rotation.z=Math.PI/2;lg.position.set(0,.14,lz);fp.add(lg);}
 for(let i=0;i<6;i++){const s=new THREE.Sprite(new THREE.SpriteMaterial({map:fireTex,blending:THREE.AdditiveBlending,transparent:true,depthWrite:false,opacity:.9}));s.position.set((i-2.5)*.22,.55,.05);s.scale.set(.5,.9,1);fp.add(s);fireSprites.push(s);}
 fireLight=new THREE.PointLight(0xff8a3a,5,8,2);fireLight.position.set(HALF-1,.7,0);scene.add(fireLight);
 const wr=new THREE.Mesh(new THREE.TorusGeometry(.55,.15,14,44),M({map:branchTexture.clone(),alphaTest:.4,color:0x2f6a3a,roughness:.9,side:THREE.DoubleSide}));wr.material.map.repeat.set(4,1);wr.material.map.wrapS=THREE.RepeatWrapping;wr.position.set(0,2.95,.12);fp.add(wr);
 const bow=new THREE.Mesh(new THREE.SphereGeometry(.12,16,12),M({color:0xa4162a,roughness:.5}));bow.position.set(0,2.4,.2);fp.add(bow);
 for(let i=0;i<14;i++){const a=i/14*Math.PI*2,b=new THREE.Mesh(new THREE.SphereGeometry(.04,8,8),M({color:0xb3141f,roughness:.4}));b.position.set(Math.cos(a)*.55,2.95+Math.sin(a)*.55,.28);fp.add(b);}
 const gp=[];for(let i=0;i<=12;i++){const t=i/12;gp.push(new THREE.Vector3(-1.7+t*3.4,1.86-Math.sin(t*Math.PI)*.18,.4));}
 fp.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(gp),60,.07,8),M({map:branchTexture.clone(),color:0x2f6a3a,roughness:1})));
for(const [x,c] of [[-.8,0xb3141f],[-.35,0x1f6a3a],[.1,0xb3141f]]){const st=new THREE.Mesh(new RoundedBoxGeometry(.2,.46,.1,3,.04),M({color:c,roughness:.95,bumpMap:flockTex,bumpScale:2}));st.position.set(x,1.5,.36);fp.add(st);const cu=new THREE.Mesh(new RoundedBoxGeometry(.23,.1,.13,3,.04),M({color:0xf4efe6,roughness:1,bumpMap:flockTex,bumpScale:3}));cu.position.set(x,1.72,.36);fp.add(cu);}
 {const bp=[];for(let i=0;i<=24;i++){const t=i/24;bp.push(-1.7+t*3.4,1.86-Math.sin(t*Math.PI)*.18+.06,.46);}const bg2=new THREE.BufferGeometry();bg2.setAttribute('position',new THREE.Float32BufferAttribute(bp,3));fp.add(new THREE.Points(bg2,new THREE.PointsMaterial({map:glowTex,size:.16,color:0xffd08a,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending})));}
 for(const x of [-1.2,1.2]){const cd=new THREE.Mesh(new THREE.CylinderGeometry(.045,.05,.34,10),M({color:0xf5ecd8,roughness:.6}));cd.position.set(x,1.98,.2);fp.add(cd);const fl=new THREE.Sprite(new THREE.SpriteMaterial({map:fireTex,blending:THREE.AdditiveBlending,transparent:true,depthWrite:false}));fl.position.set(x,2.28,.2);fl.scale.set(.14,.26,1);fp.add(fl);fireSprites.push(fl);}
 // left wall: bookshelf + sofa
 const bk=new THREE.Group();bk.position.set(-HALF+.2,0,-1.9);bk.rotation.y=Math.PI/2;scene.add(bk);
 box(3.0,3.3,.36,darkWood,0,1.65,0,bk);for(let r=0;r<5;r++){box(2.9,.05,.4,midWood,0,.3+r*.65,.02,bk);let x=-1.35;while(x<1.3){const w=.07+rnd()*.1,h=.35+rnd()*.22,cols=[0x7a1230,0x1f4a3a,0x2f3f6a,0xb98a55,0xd9a21e,0x5c2a1a,0xe8dcc4];box(w,h,.26,M({color:cols[Math.floor(rnd()*cols.length)],roughness:.8}),x+w/2,.33+r*.65+h/2,.02,bk);x+=w+.01;}}
 const sofa=new THREE.Group();sofa.position.set(-HALF+.75,0,1.7);sofa.rotation.y=Math.PI/2;scene.add(sofa);
 const fab=M({color:0xc9b48f,roughness:1,bumpMap:flockTex,bumpScale:.8,envMapIntensity:.15});const fab2=M({color:0xd9c8a6,roughness:1,bumpMap:flockTex,bumpScale:.8,envMapIntensity:.15});
 rbox(2.9,.22,1.05,.05,darkWood,0,.11,0,sofa);rbox(2.7,.34,1.0,.1,fab,0,.4,.02,sofa);rbox(2.9,.85,.3,.14,fab,0,.95,-.42,sofa);rbox(.32,.62,1.05,.14,fab,-1.4,.6,0,sofa);rbox(.32,.62,1.05,.14,fab,1.4,.6,0,sofa);
 for(const x of [-.65,.65]){rbox(1.2,.22,.86,.1,fab2,x,.68,.08,sofa);rbox(1.15,.55,.2,.1,fab2,x,.98,-.3,sofa).rotation.x=-.18;}
 for(const x of [-1.15,1.15])box(.06,.14,.06,goldM,x,.05,.45,sofa);
 const pm=[[0x7a1230,-1.05,.95,.2],[0x1f4a3a,-.75,.92,-.15],[0xb98a55,1.05,.95,-.2]];pm.forEach(p=>{const q=rbox(.5,.5,.16,.07,M({color:p[0],roughness:.95,bumpMap:flockTex,bumpScale:.8}),p[1],p[2],-.1,sofa);q.rotation.set(-.2,0,p[3]);});
 const bl=rbox(1.1,.08,.6,.04,M({color:0xe9e0cf,roughness:1,bumpMap:flockTex,bumpScale:3}),.55,.82,.28,sofa);bl.rotation.set(.1,0,.1);
 // armchair by the fireplace
 const arm=new THREE.Group();arm.position.set(3.7,0,2.8);arm.rotation.y=-2.3;scene.add(arm);const af=M({color:0x6a1c2b,roughness:.95,bumpMap:flockTex,bumpScale:.8,envMapIntensity:.2});
 rbox(1.0,.3,.95,.1,af,0,.35,0,arm);rbox(1.0,.8,.25,.12,af,0,.8,-.4,arm);rbox(.25,.6,.95,.1,af,-.5,.55,0,arm);rbox(.25,.6,.95,.1,af,.5,.55,0,arm);rbox(.8,.2,.75,.08,af,0,.55,.05,arm);for(const [x,z] of [[-.42,.38],[.42,.38],[-.42,-.38],[.42,-.38]])box(.06,.2,.06,darkWood,x,.1,z,arm);
 // framed paintings over the sofa and by the window
 function frame(w,h,x,y,z,ry,tex,uv){const g=new THREE.Group();g.position.set(x,y,z);g.rotation.y=ry;scene.add(g);box(w+.14,h+.14,.05,goldM,0,0,0,g);const t=tex.clone();t.needsUpdate=true;t.repeat.set(uv[0],uv[1]);t.offset.set(uv[2],uv[3]);const p=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshStandardMaterial({map:t,roughness:.5,envMapIntensity:.4}));p.position.z=.03;g.add(p);}
 frame(1.5,1.0,-HALF+.14,2.5,1.7,Math.PI/2,skyTex,[.45,.9,.5,.1]);frame(.7,.9,-HALF+.14,2.5,.4,Math.PI/2,skyTex,[.22,.7,.1,.3]);frame(.7,.9,-HALF+.14,2.5,3.0,Math.PI/2,skyTex,[.2,.7,.62,.25]);
 const tab=new THREE.Mesh(new THREE.CylinderGeometry(.45,.4,.7,24),darkWood);tab.position.set(-HALF+.7,.35,3.6);scene.add(tab);
 lantern(-HALF+.7,.7,3.6);
 // front wall: dark glossy mirror panel, console, lamps
 const fr=new THREE.Group();fr.position.set(0,0,HALF-.15);fr.rotation.y=Math.PI;scene.add(fr);
 box(2.6,2.4,.08,M({color:0x1a1410,metalness:1,roughness:.06,envMapIntensity:1.2}),0,2.5,0,fr);for(const [w,h,x,y] of [[2.8,.12,0,3.74],[2.8,.12,0,1.26],[.12,2.5,-1.4,2.5],[.12,2.5,1.4,2.5]])box(w,h,.14,goldM,x,y,0,fr);
 box(2.4,.1,.5,darkWood,0,.9,.1,fr);for(const x of [-1.1,1.1])box(.12,.9,.4,darkWood,x,.45,.1,fr);
 for(const x of [-.8,.8]){const b=new THREE.Mesh(new THREE.CylinderGeometry(.1,.14,.25,16),goldM);b.position.set(x,1.08,.1);fr.add(b);const sh=new THREE.Mesh(new THREE.CylinderGeometry(.22,.3,.34,20,1,true),M({color:0xffe2ad,emissive:0xffc66b,emissiveIntensity:1.1,side:THREE.DoubleSide}));sh.position.set(x,1.36,.1);fr.add(sh);const pl=new THREE.PointLight(0xffc27a,1.4,4.5,2);pl.position.set(x*-1+0,1.4,HALF-.9);scene.add(pl);}
 // chandelier
 const ch=new THREE.Group();ch.position.set(0,H-1.15,0);scene.add(ch);
 const ring=new THREE.Mesh(new THREE.TorusGeometry(.75,.04,10,48),goldM);ring.rotation.x=Math.PI/2;ch.add(ring);ch.add(new THREE.Mesh(new THREE.CylinderGeometry(.015,.015,1.15,6),goldM)).position.y=.58;
 for(let i=0;i<8;i++){const a=i/8*Math.PI*2,b=new THREE.Mesh(new THREE.CylinderGeometry(.03,.03,.18,8),M({color:0xfff2d0,emissive:0xffd9a0,emissiveIntensity:2}));b.position.set(Math.cos(a)*.75,.12,Math.sin(a)*.75);ch.add(b);const g=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex,color:0xffd08a,blending:THREE.AdditiveBlending,transparent:true,depthWrite:false}));g.position.set(Math.cos(a)*.75,.28,Math.sin(a)*.75);g.scale.set(.5,.5,1);ch.add(g);}
 const cl=new THREE.PointLight(0xffd7a0,5,9,1.6);cl.position.set(0.5,H-1.0,0.6);cl.castShadow=true;cl.shadow.mapSize.set(1024,1024);cl.shadow.bias=-0.002;cl.shadow.normalBias=.02;cl.shadow.radius=4;scene.add(cl);
 // moonlight through window
 const moon=new THREE.DirectionalLight(0x8fb0ff,.7);moon.position.set(0,4,-HALF-4);moon.target.position.set(0,1.5,0);scene.add(moon,moon.target);
 scene.add(new THREE.HemisphereLight(0xffe2b8,0x2a1608,.55));
 const key=new THREE.PointLight(0xffe0b0,9,9,1.5);key.position.set(0,2.4,0);scene.add(key);
}
function lantern(x,y,z){const g=new THREE.Group();g.position.set(x,y,z);scene.add(g);const m=M({color:0x1a1a1a,metalness:.8,roughness:.4});box(.26,.04,.26,m,0,0,0,g);box(.26,.04,.26,m,0,.42,0,g);for(const [a,b] of [[-1,-1],[1,-1],[-1,1],[1,1]])box(.025,.4,.025,m,a*.12,.21,b*.12,g);
 const c=new THREE.Mesh(new THREE.CylinderGeometry(.045,.045,.22,10),M({color:0xfff2d0,emissive:0xffd9a0,emissiveIntensity:1.5}));c.position.y=.15;g.add(c);const gl=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex,color:0xffc66b,blending:THREE.AdditiveBlending,transparent:true,depthWrite:false}));gl.position.y=.25;gl.scale.set(.9,.9,1);g.add(gl);
 const l=new THREE.PointLight(0xffb866,1.2,3.5,2);l.position.set(x,y+.3,z);scene.add(l);}
let snowPts=null,fireLight=null;const fireSprites=[];


/* ================= tree ================= */
let lightGlow=null;
const spinner=new THREE.Group();spinner.position.set(-.08,.47,0);spinner.scale.setScalar(.88);scene.add(spinner);
const treeGroup=new THREE.Group();spinner.add(treeGroup);
(function buildTree(){
 const bg=new THREE.PlaneGeometry(1,.62);bg.translate(.5,0,0);bg.rotateX(-Math.PI/2);
 const mat=new THREE.MeshStandardMaterial({map:branchTexture,alphaTest:.42,side:THREE.DoubleSide,roughness:.85,metalness:0,envMapIntensity:.35});
 const list=[];
 for(let y=Y0;y<TOP-.12;y+=0.075){const f=(y-Y0)/(TOP-Y0),r=rAt(y),n=Math.max(7,Math.round(7+r*14)),off=rnd()*6.28;
  for(let k=0;k<n;k++){const yaw=off+k/n*6.2832+(rnd()-.5)*.25,L=r*1.05+.2+rnd()*.12,droop=.1+.3*(1-f)+rnd()*.1;
   list.push([y+rnd()*.05,yaw,L,droop,(rnd()-.5)*.5,1]);list.push([y+.06+rnd()*.04,yaw+.12,L*.82,droop-.28,(rnd()-.5)*.4,.9]);if(rnd()<.6)list.push([y+.03,yaw-.1,L*.7,droop-.05,1.25,.8]);}}
 const im=new THREE.InstancedMesh(bg,mat,list.length),d=new THREE.Object3D(),col=new THREE.Color();
 list.forEach((b,i)=>{d.position.set(0,b[0],0);d.rotation.order='YXZ';d.rotation.set(b[4],b[1],-b[3]);d.scale.set(b[2],1,b[2]*b[5]);d.updateMatrix();im.setMatrixAt(i,d.matrix);const t=.4+rnd()*.3;col.setRGB(t*.8,t,t*.7);im.setColorAt(i,col);});
 treeGroup.add(im);
 const core=new THREE.Mesh(new THREE.CylinderGeometry(.04,R0*.58,TOP-Y0+.1,24,1,true),M({color:0x0c2a16,roughness:1,side:THREE.DoubleSide}));core.position.y=(TOP+Y0)/2;treeGroup.add(core);
 const trunk=new THREE.Mesh(new THREE.CylinderGeometry(.07,.11,TOP+.2,12),M({color:0x4a2c14,roughness:1}));trunk.position.y=(TOP+.2)/2;treeGroup.add(trunk);
 const stand=M({color:0x15110e,metalness:.7,roughness:.45});for(let i=0;i<4;i++){const lg=box(.9,.05,.07,stand,0,.05,0,treeGroup);lg.position.set(Math.cos(i*Math.PI/2)*.38,.05,Math.sin(i*Math.PI/2)*.38);lg.rotation.y=-i*Math.PI/2;}
 const skirt=new THREE.Mesh(new THREE.CircleGeometry(.8,48),M({color:0xf4efe6,roughness:1,envMapIntensity:.2}));skirt.rotation.x=-Math.PI/2;skirt.position.y=.012;treeGroup.add(skirt);
 // lights: wire + glowing bulbs spiralling round the tree
 const bp=[],bc=[],warm=[new THREE.Color(0xffd9a0),new THREE.Color(0xffe8c0),new THREE.Color(0xffc980)];
 for(let s=0;s<4;s++){const ph=s*1.9,turns=8+s*1.4,pts=[];let acc=0,prev=null;
  for(let i=0;i<=1400;i++){const t=i/1400,y=.7+t*(TOP-.2-.7),rr=rAt(y)*.7+.03+Math.sin(t*55+s)*.025,a=ph+t*turns*6.2832+Math.sin(t*37)*.08,p=new THREE.Vector3(Math.cos(a)*rr,y+Math.sin(t*90+s)*.02,Math.sin(a)*rr);
   if(i%14===0)pts.push(p);if(prev){acc+=p.distanceTo(prev);if(acc>.12){acc=0;bp.push(p.x,p.y,p.z);const c=warm[Math.floor(rnd()*3)];bc.push(c.r,c.g,c.b);}}prev=p;}
  treeGroup.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),500,.004,4),M({color:0x0b2a14,roughness:.8})));}
 const lg=new THREE.BufferGeometry();lg.setAttribute('position',new THREE.Float32BufferAttribute(bp,3));lg.setAttribute('color',new THREE.Float32BufferAttribute(bc,3));
 lightGlow=new THREE.Points(lg,pmat({map:glowTex,vertexColors:true,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,opacity:.95},.26));treeGroup.add(lightGlow);
 treeGroup.add(new THREE.Points(lg,pmat({map:glowTex,color:0xfff6e0,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending},.06)));
})();

/* hull for placing ornaments + star topper */
const hullPts=[];for(let y=Y0;y<=TOP;y+=.05)hullPts.push(new THREE.Vector2(Math.max(.001,rAt(y)*HR),y));
const hull=new THREE.Mesh(new THREE.LatheGeometry(hullPts,64),new THREE.MeshBasicMaterial({visible:false,side:THREE.DoubleSide}));spinner.add(hull);
const starShape=new THREE.Shape();for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5+Math.PI,r=i%2?.12:.27;(i?starShape.lineTo:starShape.moveTo).call(starShape,Math.cos(a)*r,Math.sin(a)*r);}
const topStar=new THREE.Mesh(new THREE.ExtrudeGeometry(starShape,{depth:.07,bevelEnabled:true,bevelThickness:.025,bevelSize:.02,bevelSegments:2}),M({color:0xf2b829,metalness:1,roughness:.22,emissive:0xff9d00,emissiveIntensity:.55,envMapIntensity:1.6}));
topStar.geometry.center();topStar.position.set(0,TOP+.12,0);topStar.scale.setScalar(.7);spinner.add(topStar);
const starGlow=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex,color:0xffd36a,blending:THREE.AdditiveBlending,transparent:true,depthWrite:false}));starGlow.position.copy(topStar.position);starGlow.scale.set(.55,.55,1);spinner.add(starGlow);
const starLabel=new THREE.Sprite(new THREE.SpriteMaterial({map:labelTex,transparent:true,depthWrite:false,depthTest:false}));starLabel.position.set(0,TOP+1.26,0);starLabel.scale.set(1.0,.25,1);starLabel.visible=false;spinner.add(starLabel);
const medal=new THREE.Group();medal.position.set(0,TOP+.7,.05);medal.visible=false;spinner.add(medal);
const medalMats=[0,1].map(()=>new THREE.MeshStandardMaterial({color:0xffffff,roughness:.35,envMapIntensity:.8,emissive:0xffffff,emissiveIntensity:.35}));
[0,1].forEach(i=>{const d=new THREE.Mesh(new THREE.CircleGeometry(.2,48),medalMats[i]);d.position.z=i?-.022:.022;if(i)d.rotation.y=Math.PI;medal.add(d);});
medal.add(new THREE.Mesh(new THREE.TorusGeometry(.21,.026,12,48),new THREE.MeshStandardMaterial({color:0xe0a82a,metalness:1,roughness:.25,envMapIntensity:1.6})));
{const th=new THREE.Mesh(new THREE.CylinderGeometry(.006,.006,.2,6),new THREE.MeshStandardMaterial({color:0xe0a82a,metalness:1,roughness:.3}));th.position.y=-.27;medal.add(th);}
let starData=null;
function drawLabel(txt){const c=labelTex.image,g=c.getContext('2d'),w=c.width,h=c.height;g.clearRect(0,0,w,h);g.fillStyle='rgba(30,16,6,.86)';g.beginPath();g.roundRect(6,14,w-12,h-28,50);g.fill();g.strokeStyle='#ffd166';g.lineWidth=5;g.stroke();g.fillStyle='#ffd166';g.font='800 46px Nunito,Arial,sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(txt,w/2,h/2+2);labelTex.needsUpdate=true;}
function applyStar(d){const ok=d&&(d.msg||d.photo);starData=ok?d:null;medal.visible=!!(ok&&d.photo&&PHOTO_RE.test(d.photo));
 if(medal.visible){const t=ptex(d.photo);medalMats.forEach(m=>{m.map=t;m.emissiveMap=t;m.needsUpdate=true;});}
 drawLabel(ok?'★ Ryan\'s star':'★ Reserved for Ryan');}
const starPL=new THREE.PointLight(0xffc860,1.5,3,2);starPL.position.set(0,TOP+.1,.2);spinner.add(starPL);

const giftGroup=new THREE.Group();giftGroup.position.set(-.08,.47,0);scene.add(giftGroup);
/* presents in front of the tree, standing on the snow */
(function presents(){
 const kinds=['red','plaid','kraft','green','gold','white'],rib=[0xd9a21e,0xe8e8ec,0xa4162a,0xd9a21e,0x7a1230,0xd9a21e];
 const spots=[[1.35,.2,.55,.45,.5],[1.5,.95,.45,.4,.45],[1.1,1.7,.5,.5,.55],[.85,2.45,.4,.35,.4],[1.45,3.2,.55,.42,.5],[1.2,4.0,.42,.5,.42],[1.6,4.7,.5,.4,.5],[1.05,5.5,.45,.38,.45],[1.7,2.0,.35,.3,.35],[1.75,3.8,.32,.34,.34],[1.25,.0,.3,.26,.3]];
 spots.forEach((s,i)=>{const [rad,ang,w,h,d]=s,k=i%kinds.length,t=wrapTex(kinds[k]);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(1,1);
  const g=new THREE.Group();g.position.set(Math.cos(ang)*rad*.95,0,1.35+Math.abs(Math.sin(ang))*.6);g.scale.setScalar(.58);g.rotation.y=rnd()*6;giftGroup.add(g);
  const sh=new THREE.Mesh(new THREE.PlaneGeometry(w*2.6,d*2.6),new THREE.MeshBasicMaterial({map:shadowTex,transparent:true,depthWrite:false}));sh.rotation.x=-Math.PI/2;sh.position.y=.016;g.add(sh);
  const b=new THREE.Mesh(new RoundedBoxGeometry(w,h,d,3,.018),M({map:t,roughness:kinds[k]==='gold'?.3:.5,metalness:kinds[k]==='gold'?.7:.05,envMapIntensity:.7}));b.position.y=h/2+.015;g.add(b);
  const rm=M({color:rib[k],metalness:.85,roughness:.28,envMapIntensity:1.2});const r1=new THREE.Mesh(new THREE.BoxGeometry(w+.012,h+.012,.07),rm),r2=new THREE.Mesh(new THREE.BoxGeometry(.07,h+.012,d+.012),rm);r1.position.y=r2.position.y=h/2+.015;g.add(r1,r2);
  for(const sg of [-1,1]){const lp=new THREE.Mesh(new THREE.TorusGeometry(.07,.022,8,16),rm);lp.position.set(sg*.07,h+.07,0);lp.rotation.set(0,0,sg*.9);lp.scale.set(1,1.5,1);g.add(lp);}
  const kn=new THREE.Mesh(new THREE.SphereGeometry(.035,10,8),rm);kn.position.y=h+.04;g.add(kn);});
})();

scene.add(new THREE.HemisphereLight(0xe3eeff,0x9aa2b0,.75));
const sun=new THREE.DirectionalLight(0xfff1de,1.7);sun.position.set(-3,5,6);scene.add(sun);
const fillL=new THREE.PointLight(0xffc98a,6,6,2);fillL.position.set(.5,1.6,1.8);scene.add(fillL);
{const sh=new THREE.Mesh(new THREE.PlaneGeometry(2.6,1.4),new THREE.MeshBasicMaterial({map:shadowTex,transparent:true,depthWrite:false,opacity:.7}));sh.rotation.x=-Math.PI/2;sh.position.y=.01;scene.add(sh);}
/* moving backdrop: glowing windows, lamp, ice sparkles, falling snow (screen-space, over the painting) */
const IMW=856,IMH=1000;
function atPx(px,py,z){return new THREE.Vector3(px/IMW*2-1,1-py/IMH*2,z).unproject(camera);}
const glows=[];
[[155,585],[112,585],[200,585],[152,450],[45,452],[155,725],[115,725],[200,725],[658,585],[615,580],[705,582],[765,588],[657,440],[762,440],[655,725],[612,725],[705,725],[765,725],[265,750],[545,750],[40,665],[765,665],[550,688]].forEach((p,i)=>{
 const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex,color:0xffb44a,blending:THREE.AdditiveBlending,transparent:true,depthWrite:false,opacity:.5}));sp.position.copy(atPx(p[0],p[1],.95));sp.scale.set(.55,.65,1);sp.userData.ph=Math.random()*6.28;sp.userData.sp=.8+Math.random()*1.4;scene.add(sp);glows.push(sp);});
const sparks=[];for(let i=0;i<26;i++){const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex,color:0xffffff,blending:THREE.AdditiveBlending,transparent:true,depthWrite:false,opacity:0}));sp.position.copy(atPx(40+Math.random()*780,830+Math.random()*130,.95));const k=.12+Math.random()*.16;sp.scale.set(k,k,1);sp.userData.ph=Math.random()*6.28;sp.userData.sp=.7+Math.random()*1.6;scene.add(sp);sparks.push(sp);}
const snowTex=ctex(64,64,(g,w,h)=>{const r=g.createRadialGradient(32,32,0,32,32,30);r.addColorStop(0,'rgba(255,255,255,1)');r.addColorStop(.45,'rgba(255,255,255,1)');r.addColorStop(.75,'rgba(150,180,220,.9)');r.addColorStop(1,'rgba(140,170,215,0)');g.fillStyle=r;g.fillRect(0,0,w,h);});
function snowLayer(n,size,vy,z){const p=new Float32Array(n*3);for(let i=0;i<n;i++){const a=atPx(Math.random()*IMW,Math.random()*IMH,z);p[i*3]=a.x;p[i*3+1]=a.y;p[i*3+2]=a.z;}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(p,3));const m=new THREE.Points(g,pmat({map:snowTex,transparent:true,depthWrite:false,opacity:.9},size));scene.add(m);return {m,vy,n};}
const snowL=[];
const PEOPLE=[['a1',26,.7,0,1],['a2',26,.7,.25,1],['a3',20,.6,2,1],['a4',24,.55,1,1],['a5',18,.65,3,1],['a6',28,.5,4,1],['dog1',46,1.1,5,2],['a8',32,.6,.5,1],['g1',22,.5,1.5,1],['g2',22,.5,1.7,1],['g3',22,.5,1.9,1],['dog0',34,1.2,2.2,2],['r1',30,.45,0,1],['r2',30,.45,.2,1],['dog2',46,.9,.1,2],['r5',22,.4,3,1]];
const walkers=[];
{const meta={a1:[173,795,203,877],a2:[200,798,226,875],a3:[176,895,206,976],a4:[198,868,246,972],a5:[245,895,276,977],a6:[322,895,358,977],dog1:[355,943,402,977],a8:[430,880,472,974],g1:[370,803,412,864],g2:[423,793,452,864],g3:[455,803,480,864],dog0:[327,822,347,846],r1:[695,850,730,957],r2:[723,868,759,959],dog2:[768,925,807,959],r5:[700,788,730,867]};
 const ldr=new THREE.TextureLoader();
 PEOPLE.forEach(w=>{const b=meta[w[0]],tex=ldr.load('walk/'+w[0]+'.png');tex.colorSpace=THREE.SRGBColorSpace;const mat=new THREE.SpriteMaterial({map:tex,transparent:true,depthWrite:false});const sp=new THREE.Sprite(mat);const cx=(b[0]+b[2])/2,cy=(b[1]+b[3])/2,pw=(b[2]-b[0]),ph=(b[3]-b[1]);
  sp.position.copy(atPx(cx,cy,.96));sp.scale.set(pw*VH/IMH,ph*VH/IMH,1);sp.center.set(.5,0);sp.position.y-=ph*VH/IMH/2;scene.add(sp);walkers.push({sp,base:sp.position.clone(),w:pw*VH/IMH,amp:w[1]*VH/IMH,speed:w[2],ph:w[3],kind:w[4],bobH:(w[4]===2?2.2:1.6)*VH/IMH});});}
const SNY0=CY+VH/2+.2,SNY1=CY-VH/2-.2;
scene.traverse(o=>{if(false&&o.isMesh&&!o.userData.noShadow&&o.material&&o.material.visible!==false&&!(o.material.blending===THREE.AdditiveBlending)&&!o.material.transparent){o.castShadow=true;o.receiveShadow=true;}});
/* ================= ornaments (3D) ================= */
const GOLD=new THREE.MeshStandardMaterial({color:0xd9a21e,metalness:1,roughness:.22,envMapIntensity:1.6});
const SILVER=new THREE.MeshStandardMaterial({color:0xcfd6df,metalness:1,roughness:.18,envMapIntensity:1.6});
const GLITGOLD=new THREE.MeshStandardMaterial({color:0xd9a21e,metalness:.9,roughness:.35,bumpMap:glitterTex,bumpScale:2.5,envMapIntensity:1.6});
const TOPY={ball:1,egg:1.12,drop:1.6,finial:1.55,star:1.25,bell:1.15,heart:1.0,gift:1.3,swirl:1.07,disco:1};
function bodyMat(color,finish){const C=COLORS[color],base=new THREE.Color(C.mid);
 if(finish==='gloss')return new THREE.MeshPhysicalMaterial({color:C.metal?new THREE.Color(C.hi).lerp(base,.55):base,metalness:C.metal?1:.45,roughness:C.metal?.16:.1,clearcoat:1,clearcoatRoughness:.04,envMapIntensity:1.5});
 if(finish==='glitter')return new THREE.MeshStandardMaterial({color:base,metalness:.85,roughness:.38,bumpMap:glitterTex,bumpScale:2.2,envMapIntensity:1.7});
 return new THREE.MeshPhysicalMaterial({color:base,roughness:.93,metalness:0,sheen:1,sheenColor:new THREE.Color(C.hi),sheenRoughness:.35,bumpMap:flockTex,bumpScale:.7,envMapIntensity:.35});}
function photoMat(tex){return new THREE.MeshStandardMaterial({map:tex,roughness:.3,metalness:0,emissive:0xffffff,emissiveMap:tex,emissiveIntensity:.4,envMapIntensity:.9});}
function photoCap(tex,r){return new THREE.Mesh(new THREE.SphereGeometry(r*1.006,40,28,Math.PI/2-.72,1.44,Math.PI/2-.72,1.44),photoMat(tex));}
function photoDecal(tex,r,x,y,z){const g=new THREE.Group();g.add(new THREE.Mesh(new THREE.CircleGeometry(r,48),photoMat(tex)),new THREE.Mesh(new THREE.TorusGeometry(r*1.03,r*.07,10,48),GOLD));g.position.set(x,y,z);return g;}
function hookGroup(topY,silver){const g=new THREE.Group(),m=silver?SILVER:GOLD;const cap=new THREE.Mesh(new THREE.CylinderGeometry(.2,.26,.26,20),m);cap.position.y=topY+.06;const ring=new THREE.Mesh(new THREE.TorusGeometry(.17,.035,8,20),m);ring.position.y=topY+.3;const th=new THREE.Mesh(new THREE.CylinderGeometry(.02,.02,1.6,6),m);th.position.y=topY+1.2;g.add(cap,ring,th);return g;}
function lathe(pts,mat){const g=new THREE.LatheGeometry(pts.map(p=>new THREE.Vector2(p[0],p[1])),48);return new THREE.Mesh(g,Object.assign(mat.clone(),{side:THREE.DoubleSide}));}
function buildOrnament(shape,color,finish,tex){
 const C=COLORS[color],mat=bodyMat(color,finish),g=new THREE.Group(),vel=finish==='velvet'||finish==='dipped';
 const dip=()=>new THREE.Mesh(new THREE.SphereGeometry(1.012,48,16,0,Math.PI*2,0,.85),GLITGOLD);
 const sph=(sx,sy,sz,r=1)=>{const gg=new THREE.Group();gg.add(new THREE.Mesh(new THREE.SphereGeometry(r,48,32),mat));if(tex)gg.add(photoCap(tex,r));if(finish==='dipped'){const d=dip();d.scale.setScalar(r);gg.add(d);}gg.scale.set(sx,sy,sz);return gg;};
 switch(shape){
  case 'ball':g.add(sph(1,1,1));break;
  case 'egg':g.add(sph(.8,1.12,.8));break;
  case 'swirl':{const geo=new THREE.SphereGeometry(1,72,52),p=geo.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),k=1+.06*Math.sin(6*Math.atan2(z,x)+2.6*y);p.setXYZ(i,x*k,y,z*k);}geo.computeVertexNormals();g.add(new THREE.Mesh(geo,mat));if(tex)g.add(photoCap(tex,1.07));break;}
  case 'finial':{g.add(sph(.88,.88,.88));const t=new THREE.Mesh(new THREE.ConeGeometry(.17,.7,24),mat);t.position.y=1.2;const b=new THREE.Mesh(new THREE.ConeGeometry(.3,1.1,24),mat);b.rotation.x=Math.PI;b.position.y=-1.4;g.add(t,b);break;}
  case 'drop':{const pts=[[0,-1.1]];for(let a=-80;a<=25;a+=15)pts.push([.95*Math.cos(a*Math.PI/180),-.15+.95*Math.sin(a*Math.PI/180)]);pts.push([.6,.6],[.34,.95],[.18,1.25],[.1,1.5],[0,1.6]);g.add(lathe(pts,mat));if(tex)g.add(photoDecal(tex,.5,0,-.2,.93));break;}
  case 'bell':{const pts=[[1.0,-.85],[.96,-.7],[.75,-.35],[.62,.1],[.5,.55],[.3,.9],[.12,1.05],[0,1.1]];g.add(lathe(pts,mat));const cl=new THREE.Mesh(new THREE.SphereGeometry(.22,16,12),GOLD);cl.position.y=-.95;g.add(cl);if(tex)g.add(photoDecal(tex,.36,0,-.18,.71));break;}
  case 'heart':{const h=new THREE.Shape();h.moveTo(0,-.95);h.bezierCurveTo(-1.35,-.15,-1.05,.95,-.45,.95);h.bezierCurveTo(-.15,.95,0,.75,0,.55);h.bezierCurveTo(0,.75,.15,.95,.45,.95);h.bezierCurveTo(1.05,.95,1.35,-.15,0,-.95);
   const gm=new THREE.ExtrudeGeometry(h,{depth:.35,bevelEnabled:true,bevelThickness:.14,bevelSize:.12,bevelSegments:4,curveSegments:24});gm.center();g.add(new THREE.Mesh(gm,mat));if(tex)g.add(photoDecal(tex,.5,0,.05,.325));break;}
  case 'star':{const s=new THREE.Shape();for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5+Math.PI,r=i%2?.55:1.25;(i?s.lineTo:s.moveTo).call(s,Math.cos(a)*r,Math.sin(a)*r);}
   const gm=new THREE.ExtrudeGeometry(s,{depth:.3,bevelEnabled:true,bevelThickness:.1,bevelSize:.08,bevelSegments:3});gm.center();g.add(new THREE.Mesh(gm,mat));if(tex)g.add(photoDecal(tex,.42,0,-.02,.26));break;}
  case 'gift':{g.add(new THREE.Mesh(new THREE.BoxGeometry(1.5,1.5,1.5),mat));const rm=C.cap==='s'?SILVER:GOLD;g.add(new THREE.Mesh(new THREE.BoxGeometry(.2,1.54,1.54),rm),new THREE.Mesh(new THREE.BoxGeometry(1.54,.2,1.54),rm));
   for(const sg of [-1,1]){const lp=new THREE.Mesh(new THREE.TorusGeometry(.26,.07,8,18),rm);lp.position.set(sg*.26,.95,0);lp.rotation.set(0,0,sg*.7);lp.scale.set(1,1.4,1);g.add(lp);}if(tex)g.add(photoDecal(tex,.5,0,0,.79));break;}
  case 'disco':{const geo=new THREE.IcosahedronGeometry(1,2);g.add(new THREE.Mesh(geo,new THREE.MeshStandardMaterial({color:new THREE.Color(C.hi),metalness:1,roughness:.04,flatShading:true,envMapIntensity:2})));if(tex)g.add(photoDecal(tex,.5,0,0,1.02));break;}
 }
 g.add(hookGroup(TOPY[shape],C.cap==='s'));g.userData.topY=TOPY[shape];return g;
}

/* photo textures */
const photoCache=new Map();
function ptex(url){if(!url||!PHOTO_RE.test(url))return null;let e=photoCache.get(url);if(e)return e.tex;const tex=new THREE.Texture();tex.colorSpace=THREE.SRGBColorSpace;tex.anisotropy=4;const img=new Image();const ready=new Promise(r=>{img.onload=()=>{tex.image=img;tex.needsUpdate=true;r();};img.onerror=()=>r();});img.src=url;photoCache.set(url,{tex,ready});return tex;}
const pready=url=>{const e=photoCache.get(url);return e?e.ready:Promise.resolve();};

/* ================= placed ornaments ================= */
const orns={},ornRoot=new THREE.Group();spinner.add(ornRoot);
const SCALE=.17;
function placeHolder(h,p){const px=p[0],pz=p[2];h.position.set(px*.9,p[1],pz*.9);h.rotation.y=Math.atan2(px,pz);}
function makeHolder(shape,color,finish,photo,p){const tex=ptex(photo),o=buildOrnament(shape,color,finish,tex),top=o.userData.topY;
 const holder=new THREE.Group(),swing=new THREE.Group();swing.position.y=top;o.position.y=-top;swing.add(o);holder.add(swing);holder.scale.setScalar(SCALE);holder.userData.swing=swing;holder.userData.phase=rnd()*6.28;placeHolder(holder,p);return holder;}
function legacyP(d){const y=+d.y,x=+d.x,h=Math.min(TOP-.35,Math.max(Y0+.1,TOP-.35-(y-60)/(650-60)*(TOP-.35-Y0-.1))),u=Math.max(-1,Math.min(1,(x-300)/(.3*(y-10)))),a=u*1.2,r=rAt(h)*HR;return[r*Math.sin(a),h,r*Math.cos(a)];}
function snapP(p){const y=Math.min(TOP-.35,Math.max(Y0+.1,p[1])),a=Math.atan2(p[0],p[2]),r=rAt(y)*HR;return[+(r*Math.sin(a)).toFixed(3),+y.toFixed(3),+(r*Math.cos(a)).toFixed(3)];}
function pOf(d){const p=Array.isArray(d.p)&&d.p.length===3&&d.p.every(Number.isFinite)?d.p:(isFinite(d.x)&&isFinite(d.y)?legacyP(d):null);return p?snapP(p):null;}
function validOrn(d){return norm(d)&&pOf(d);}
function updateCount(){const n=Object.keys(orns).length;const st=dbState==='live'?' · ● shared live with the team':dbState==='connecting'?' · connecting…':(window.claude?' · ⚠ not connected, nothing will be saved':' · preview only');$('count').textContent=(n?(n+(n===1?' ornament':' ornaments')+' hung so far ✨'):'Be the first to hang an ornament!')+st;}
let firstLoad=true,localMode=true;
function sync(list){const seen={};let sawStar=false;
 list.forEach(it=>{if(it.id==='star-ryan'){sawStar=true;applyStar(it.data);return;}seen[it.id]=1;const d=it.data;if(!validOrn(d))return;const n=norm(d),p=pOf(d),sig=JSON.stringify([n.shape,n.color,n.finish,p,d.name,d.msg,d.photo?d.photo.length:0]);const cur=orns[it.id];if(cur&&cur.sig===sig)return;
  if(cur)ornRoot.remove(cur.holder);const h=makeHolder(n.shape,n.color,n.finish,d.photo,p);h.userData.id=it.id;if(!cur&&!firstLoad)h.userData.born=performance.now();ornRoot.add(h);orns[it.id]={data:d,holder:h,sig};});
 Object.keys(orns).forEach(id=>{if(!seen[id]&&!(localMode&&orns[id].local)){ornRoot.remove(orns[id].holder);delete orns[id];}});if(!sawStar&&!localMode)applyStar(null);firstLoad=false;updateCount();}

/* ================= thumbnails (separate small renderer) ================= */
const R2=new THREE.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});R2.setPixelRatio(1.4);R2.setSize(110,150);R2.toneMapping=THREE.ACESFilmicToneMapping;
const sc2=new THREE.Scene();sc2.environment=new THREE.PMREMGenerator(R2).fromScene(new RoomEnvironment(),0.04).texture;
const cam2=new THREE.OrthographicCamera(-1.45,1.45,2.3,-1.7,.1,30);cam2.position.set(0,0,9);
const dl2=new THREE.DirectionalLight(0xffe6c0,2.2);dl2.position.set(2.5,3,5);sc2.add(dl2,new THREE.AmbientLight(0xffffff,.35));
function thumb(shape,color,finish,tex,w,h){const o=buildOrnament(shape,color,finish,tex);o.rotation.y=-.45;o.rotation.x=.08;const hold=new THREE.Group();hold.add(o);hold.position.y=-(o.userData.topY-1)*.35;sc2.add(hold);
 if(w){R2.setSize(w,h);}else R2.setSize(110,150);R2.render(sc2,cam2);const url=R2.domElement.toDataURL('image/png');sc2.remove(hold);hold.traverse(m=>{if(m.geometry)m.geometry.dispose();if(m.material&&!m.material.userData?.shared&&m.material!==GOLD&&m.material!==SILVER&&m.material!==GLITGOLD)m.material.dispose();});return url;}

/* ================= modals + designer ================= */
function open(m){m.classList.add('on');}
function closeAll(){document.querySelectorAll('.modal').forEach(m=>m.classList.remove('on'));}
document.querySelectorAll('[data-close]').forEach(b=>b.addEventListener('click',closeAll));
document.querySelectorAll('.modal').forEach(m=>m.addEventListener('pointerdown',e=>{if(e.target===m)closeAll();}));
document.addEventListener('keydown',e=>{if(e.key==='Escape'){closeAll();if(placing)cancelPlace(true);}});
let mine=[];try{mine=JSON.parse(localStorage.getItem('xmasMine')||'[]');}catch(e){}
const saveMine=()=>{try{localStorage.setItem('xmasMine',JSON.stringify(mine));}catch(e){}};
let db=null,viewId=null;
function openView(id){const o=orns[id];if(!o)return;const d=o.data;viewId=id;const p=$('vPhoto');p.textContent='';p.style.backgroundImage='';
 if(d.photo&&PHOTO_RE.test(d.photo))p.style.backgroundImage='url('+d.photo+')';else p.textContent='🎄';
 $('vName').textContent=d.name||'A friend';$('vMsg').textContent=d.msg||'';$('vDel').style.display=mine.indexOf(id)>-1?'':'none';$('vEdit').style.display='none';open($('viewModal'));}
function openStarView(){if(!starData){openStarForm();return;}const p=$('vPhoto');p.textContent='';p.style.backgroundImage='';if(starData.photo&&PHOTO_RE.test(starData.photo))p.style.backgroundImage='url('+starData.photo+')';else p.textContent='⭐';
 $('vName').textContent='Ryan ⭐';$('vMsg').textContent=starData.msg||'';$('vDel').style.display='none';$('vEdit').style.display='';open($('viewModal'));}
let starPhoto=null;
function openStarForm(){starPhoto=starData?starData.photo:null;$('starMsg').value=starData?starData.msg||'':'';$('starCc').textContent=$('starMsg').value.length;$('starErr').textContent='';const sp=$('starPrev');sp.style.backgroundImage=starPhoto&&PHOTO_RE.test(starPhoto)?'url('+starPhoto+')':'';sp.textContent=starPhoto?'':'⭐';closeAll();open($('starModal'));}
$('vEdit').addEventListener('click',openStarForm);
$('starPhotoBtn').addEventListener('click',()=>$('starFile').click());$('starPrev').addEventListener('click',()=>$('starFile').click());
$('starMsg').addEventListener('input',function(){$('starCc').textContent=this.value.length;});
$('starFile').addEventListener('change',function(){const f=this.files&&this.files[0];if(!f)return;const url=URL.createObjectURL(f),img=new Image();img.onload=()=>{const S=256,c=document.createElement('canvas');c.width=c.height=S;const x=c.getContext('2d'),m=Math.min(img.width,img.height);x.fillStyle='#fff';x.fillRect(0,0,S,S);x.drawImage(img,(img.width-m)/2,(img.height-m)/2,m,m,0,0,S,S);starPhoto=c.toDataURL('image/jpeg',.8);URL.revokeObjectURL(url);$('starErr').textContent='';const sp=$('starPrev');sp.style.backgroundImage='url('+starPhoto+')';sp.textContent='';};img.onerror=()=>{URL.revokeObjectURL(url);$('starErr').textContent='That photo could not be read. Please try a JPG or PNG.';};img.src=url;});
$('starSave').addEventListener('click',function(){const msg=$('starMsg').value.trim();if(!starPhoto&&!msg){$('starErr').textContent='Please add a photo or a message.';return;}
 const d={name:'Ryan',msg,photo:starPhoto||null,ts:Date.now(),star:1},btn=this;btn.disabled=true;
 const fin=()=>{if(mine.indexOf('star-ryan')<0){mine.push('star-ryan');saveMine();}applyStar(d);btn.disabled=false;closeAll();toast(db?'Your star is ready, Ryan! 🌟':'Star updated (preview only, not shared yet)');};
 if(db){db.doc('ornaments/star-ryan').set(d).then(fin,()=>{btn.disabled=false;$('starErr').textContent='Could not save. Please try again.';});}else fin();});
$('vDel').addEventListener('click',()=>{const id=viewId;if(!id)return;const done=()=>{const i=mine.indexOf(id);if(i>-1)mine.splice(i,1);saveMine();if(orns[id]){ornRoot.remove(orns[id].holder);delete orns[id];updateCount();}closeAll();toast('Ornament removed');};
 if(db){db.doc('ornaments/'+id).delete().then(done,()=>toast('Could not remove it. Try again.'));}else done();});

let selShape='ball',selColor='ruby',selFin='gloss',photoData=null,renderTok=0;
async function renderDesigner(){const tok=++renderTok,tex=ptex(photoData);if(photoData)await pready(photoData);if(tok!==renderTok)return;
 let h='';Object.keys(SHAPES).forEach(k=>{h+='<button type="button" class="pick'+(k===selShape?' sel':'')+'" data-k="'+k+'"><img alt="" src="'+thumb(k,selColor,selFin,tex)+'"><div>'+SHAPES[k]+'</div></button>';});$('shapes').innerHTML=h;
 h='';Object.keys(COLORS).forEach(k=>{const c=COLORS[k];h+='<button type="button" aria-label="'+c.label+'" data-k="'+k+'" class="'+(k===selColor?'sel':'')+'" style="background:radial-gradient(circle at 35% 30%,'+c.hi+','+c.mid+' 60%,#222)"></button>';});$('swatches').innerHTML=h;$('cname').textContent=COLORS[selColor].label;
 h='';Object.keys(FIN).forEach(k=>{h+='<button type="button" data-k="'+k+'" class="'+(k===selFin?'sel':'')+'">'+FIN[k]+'</button>';});$('finishes').innerHTML=h;
 $('prev').src=thumb(selShape,selColor,selFin,tex,96,128);}
$('shapes').addEventListener('click',e=>{const b=e.target.closest('.pick');if(b){selShape=b.dataset.k;renderDesigner();}});
$('swatches').addEventListener('click',e=>{const b=e.target.closest('button');if(b){selColor=b.dataset.k;renderDesigner();}});
$('finishes').addEventListener('click',e=>{const b=e.target.closest('button');if(b){selFin=b.dataset.k;renderDesigner();}});
$('photoBtn').addEventListener('click',()=>$('file').click());$('prev').addEventListener('click',()=>$('file').click());
$('file').addEventListener('change',function(){const f=this.files&&this.files[0];if(!f)return;const url=URL.createObjectURL(f),img=new Image();
 img.onload=()=>{const S=256,c=document.createElement('canvas');c.width=c.height=S;const x=c.getContext('2d'),m=Math.min(img.width,img.height),sx=(img.width-m)/2,sy=(img.height-m)/2;x.fillStyle='#fff';x.fillRect(0,0,S,S);x.drawImage(img,sx,sy,m,m,0,0,S,S);photoData=c.toDataURL('image/jpeg',.8);URL.revokeObjectURL(url);$('err').textContent='';renderDesigner();};
 img.onerror=()=>{URL.revokeObjectURL(url);$('err').textContent='That photo could not be read. Please try a JPG or PNG.';};img.src=url;});
$('msgIn').addEventListener('input',function(){$('cc').textContent=this.value.length;});
$('addBtn').addEventListener('click',()=>{$('err').textContent='';open($('addModal'));renderDesigner();});

/* ================= placing + picking ================= */
let placing=false,ghost=null,ghostP=[0,2,1.2],draft=null;
const ray=new THREE.Raycaster(),ndc=new THREE.Vector2();
function setRay(ev){const r=canvas.getBoundingClientRect();ndc.set(((ev.clientX-r.left)/r.width)*2-1,-((ev.clientY-r.top)/r.height)*2+1);ray.setFromCamera(ndc,camera);}
function hullHit(ev){setRay(ev);spinner.updateMatrixWorld(true);const h=ray.intersectObject(hull,false);if(h.length)return spinner.worldToLocal(h[0].point.clone());
 const inv=spinner.matrixWorld.clone().invert(),lr=ray.ray.clone().applyMatrix4(inv),o=lr.origin,d=lr.direction;
 let best=null,bd=.4;for(let t=0;t<40;t+=.04){const x=o.x+d.x*t,y=o.y+d.y*t,z=o.z+d.z*t;if(y<Y0+.05||y>TOP-.2)continue;const r=Math.hypot(x,z),R=rAt(y)*HR,dd=Math.abs(r-R);if(dd<bd){bd=dd;best=new THREE.Vector3(x/(r||1)*R,y,z/(r||1)*R);}}
 return best;}
function moveGhost(pt){ghostP=[+pt.x.toFixed(3),+pt.y.toFixed(3),+pt.z.toFixed(3)];if(ghost)placeHolder(ghost,ghostP);}
$('nextBtn').addEventListener('click',()=>{const name=$('nameIn').value.trim(),msg=$('msgIn').value.trim();
 if(!name){$('err').textContent='Please add your name.';return;}if(!msg){$('err').textContent='Please write a short message.';return;}
 draft={shape:selShape,color:selColor,finish:selFin,name,msg,photo:photoData||null};closeAll();placing=true;document.body.classList.add('placing');controls.autoRotate=false;
 locked=false;ghostP=[0,2.1,rAt(2.1)*HR];ghost=makeHolder(draft.shape,draft.color,draft.finish,draft.photo,ghostP);spinner.add(ghost);{const rg=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex,color:0xffd36a,blending:THREE.AdditiveBlending,transparent:true,depthTest:false,depthWrite:false,opacity:.9}));rg.scale.set(5,5,1);rg.position.y=-1.2;ghost.add(rg);}$('placeBar').classList.add('on');$('hint').classList.add('off');
 $('note').textContent='Drag to turn the tree, then tap where you want it to hang ✨';window.scrollTo({top:0,behavior:'smooth'});});
function cancelPlace(reopen){placing=false;locked=false;document.body.classList.remove('placing');if(ghost){spinner.remove(ghost);ghost=null;}$('placeBar').classList.remove('on');$('note').textContent='';if(reopen){open($('addModal'));renderDesigner();}}
$('backBtn').addEventListener('click',()=>cancelPlace(true));
let down=null,lastX=0,locked=false;
canvas.addEventListener('pointerdown',e=>{down={x:e.clientX,y:e.clientY,t:performance.now()};lastX=e.clientX;dragging=false;try{canvas.setPointerCapture(e.pointerId);}catch(_){}});
canvas.addEventListener('pointermove',e=>{if(down){const dx=e.clientX-lastX;lastX=e.clientX;if(Math.hypot(e.clientX-down.x,e.clientY-down.y)>(e.pointerType==='touch'?10:6))dragging=true;if(dragging){const r=dx*.012;spinner.rotation.y+=r;spinV=r;controls.autoRotate=false;$('hint').classList.add('off');}}
 else if(placing&&!locked&&e.pointerType==='mouse'){const p=hullHit(e);if(p)moveGhost(p);}});
canvas.addEventListener('pointercancel',()=>{down=null;dragging=false;});
canvas.addEventListener('pointerup',e=>{if(!down)return;if(dragging&&Math.abs(spinV)>.0005)spinDir=spinV>0?1:-1;dragging=false;const moved=Math.hypot(e.clientX-down.x,e.clientY-down.y),dt=performance.now()-down.t;down=null;if(moved>(e.pointerType==='touch'?16:6)||dt>700)return;
 if(placing){const p=hullHit(e);if(p){moveGhost(p);locked=true;toast('Here? Tap "Hang it here" below, or tap another spot');}else toast('Tap on the tree to hang it 🎄');return;}
 setRay(e);const hits=ray.intersectObjects([ornRoot,topStar,medal],true);if(!hits.length)return;if(hits[0].object===topStar||medal.children.includes(hits[0].object)||hits[0].object.parent===medal){openStarView();return;}
 let o=hits[0].object;while(o&&!(o.userData&&o.userData.id))o=o.parent;if(o)openView(o.userData.id);});
$('hangBtn').addEventListener('click',function(){if(!draft)return;
 if(!db&&(window.claude||dbState==='connecting')){toast(dbState==='connecting'?'Still connecting to the shared tree. Try again in a few seconds.':'Not connected to the team tree, so it would not be saved. Please reload the link and sign in.');return;}const d={shape:draft.shape,color:draft.color,finish:draft.finish,name:draft.name,msg:draft.msg,photo:draft.photo,p:ghostP.slice(),ts:Date.now()};
 const id='o'+Date.now().toString(36)+Math.random().toString(36).slice(2,7),btn=this;btn.disabled=true;
 const finish=()=>{mine.push(id);saveMine();if(!orns[id]){const h=makeHolder(d.shape,d.color,d.finish,d.photo,d.p);h.userData.id=id;h.userData.born=performance.now();ornRoot.add(h);orns[id]={data:d,holder:h,sig:'',local:!db};}
  cancelPlace(false);btn.disabled=false;photoData=null;draft=null;$('nameIn').value='';$('msgIn').value='';$('cc').textContent='0';$('file').value='';updateCount();toast(db?'Your ornament is on the tree! 🎄':'Hung (preview only, not shared yet)');};
 if(db){db.doc('ornaments/'+id).set(d).then(finish,()=>{btn.disabled=false;toast('Could not save. Please check your connection and try again.');});}else finish();});

/* ================= shared database ================= */
let dbState='connecting';
/* Netlify mode: same db interface, backed by /api/ornaments (Netlify Function + Blobs) */
function makeApiDb(){
 const cache={},subs=[];let timer=null;
 const emit=()=>subs.forEach(f=>f());
 async function pull(){try{const r=await fetch('/api/ornaments',{cache:'no-store'});if(!r.ok)throw 0;const j=await r.json();const seen={};j.docs.forEach(x=>{seen[x.id]=1;cache[x.id]=x.data;});Object.keys(cache).forEach(k=>{if(!seen[k])delete cache[k];});emit();return true;}catch(e){return false;}}
 return{
  doc(path){const id=path.split('/')[1];return{
   set:async d=>{const r=await fetch('/api/ornaments/'+encodeURIComponent(id),{method:'PUT',headers:{'content-type':'application/json'},body:JSON.stringify(d)});if(!r.ok)throw new Error('save failed');cache[id]=d;emit();},
   delete:async()=>{const r=await fetch('/api/ornaments/'+encodeURIComponent(id),{method:'DELETE'});if(!r.ok)throw new Error('delete failed');delete cache[id];emit();}};},
  collection(){return{onSnapshot(cb,err){const f=()=>cb({docs:Object.keys(cache).map(id=>({id,data:()=>cache[id]}))});subs.push(f);pull().then(ok=>{if(!ok&&err)err();});if(!timer)timer=setInterval(pull,5000);}};}
 };
}
(function(){let tries=0;
 function start(d,label){db=d;localMode=false;dbState='live';
  try{db.collection('ornaments').onSnapshot(snap=>{const list=[];snap.docs.forEach(s=>list.push({id:s.id,data:s.data()}));sync(list);},()=>{toast('Live updates paused. Please reload.');});}catch(e){dbState='none';}
  updateCount();}
 function go(){
  if(window.claude&&window.claude.use){
   window.claude.use('db').then(d=>{if(!d){dbState='none';updateCount();return;}start(d);}).catch(()=>{dbState='none';updateCount();});
   return;}
  if(++tries<8){setTimeout(go,500);}else{start(makeApiDb());}
 }
 go();})();
updateCount();

/* ================= animation loop ================= */
const clock=new THREE.Clock();
let spinV=.0038,dragging=false,spinDir=1;
function frame(){const t=clock.getElapsedTime(),now=performance.now();
 if(!dragging){const tgt=placing?0:.0038*spinDir;spinV+=(tgt-spinV)*(placing?.25:.025);spinner.rotation.y+=spinV;}
 glows.forEach(g=>{g.material.opacity=.38+.2*Math.sin(t*g.userData.sp+g.userData.ph)+.06*Math.sin(t*7.3+g.userData.ph*3);});
 sparks.forEach(g=>{g.material.opacity=Math.max(0,Math.sin(t*g.userData.sp+g.userData.ph))*.9;});
 snowL.forEach((L,li)=>{const a=L.m.geometry.attributes.position;for(let i=0;i<L.n;i++){let y=a.getY(i)-L.vy*.012,x=a.getX(i)+Math.sin(t*.7+i*1.7)*.0025*(li+1)-.0015*(li+1);if(y<SNY1){y=SNY0;}a.setXY(i,x,y);}a.needsUpdate=true;});
 walkers.forEach(k=>{const a=t*k.speed*2+k.ph,x=Math.sin(a),dir=Math.cos(a)>0?1:-1;k.sp.position.x=k.base.x+x*k.amp;const step=Math.abs(Math.sin(t*k.speed*(k.kind===2?14:7)+k.ph*3));k.sp.position.y=k.base.y+step*k.bobH;k.sp.material.rotation=Math.sin(t*k.speed*7+k.ph)*(k.kind===2?.05:.025);k.sp.scale.x=(k.kind===2?-dir:1)*k.w;});
 if(lightGlow)lightGlow.material.opacity=.85+.12*Math.sin(t*2.3);
 starGlow.material.opacity=.7+.25*Math.sin(t*2.6);medal.rotation.y=-spinner.rotation.y;
 ornRoot.children.forEach(h=>{const s=h.userData.swing;if(s)s.rotation.z=Math.sin(t*1.2+h.userData.phase)*.05;if(h.userData.born){const k=Math.min(1,(now-h.userData.born)/700);h.scale.setScalar(SCALE*(k<1?(1+.4*Math.sin(k*Math.PI))*k:1));if(k>=1)h.userData.born=0;}});
 if(ghost){const s=ghost.userData.swing;s.rotation.z=Math.sin(t*3)*.06;ghost.scale.setScalar(SCALE*(1+.06*Math.sin(t*5)));}
 renderer.render(scene,camera);requestAnimationFrame(frame);}
/* falling snow: 2D overlay drawn over the whole scene, time-based so it falls at the same speed on every device */
(function(){const cv=$('snow'),cx=cv.getContext('2d');let W=0,Hh=0,dpr=1;const N=240,F=[];
 const sp=[];[[1,1,1],[.9,.95,1]].forEach(c=>{const o=document.createElement('canvas');o.width=o.height=32;const g=o.getContext('2d'),r=g.createRadialGradient(16,16,0,16,16,15);r.addColorStop(0,'rgba(255,255,255,1)');r.addColorStop(.5,'rgba(255,255,255,.95)');r.addColorStop(.8,'rgba(185,205,232,.7)');r.addColorStop(1,'rgba(170,195,228,0)');g.fillStyle=r;g.fillRect(0,0,32,32);sp.push(o);});
 function size(){W=stage.clientWidth;Hh=stage.clientHeight;dpr=Math.min(window.devicePixelRatio||1,2);cv.width=W*dpr;cv.height=Hh*dpr;}
 size();new ResizeObserver(size).observe(stage);
 for(let i=0;i<N;i++){const d=Math.pow(Math.random(),1.6);F.push({x:Math.random(),y:Math.random(),d:d,ph:Math.random()*6.28,s:Math.random()<.5?0:1});}
 let last=performance.now();
 function tick(now){const dt=Math.min(.05,(now-last)/1000);last=now;cx.setTransform(dpr,0,0,dpr,0,0);cx.clearRect(0,0,W,Hh);
  for(const f of F){const sz=(3+f.d*11)*(W/700);f.y+=dt*(.07+f.d*.2);f.x+=dt*(Math.sin(now/1300+f.ph)*.012-.006*f.d);if(f.y>1.03){f.y=-.03;f.x=Math.random();}if(f.x<-.03)f.x=1.02;
   cx.globalAlpha=.55+f.d*.45;cx.drawImage(sp[f.s],f.x*W-sz/2,f.y*Hh-sz/2,sz,sz);}
  requestAnimationFrame(tick);}
 requestAnimationFrame(tick);})();
requestAnimationFrame(frame);
setTimeout(()=>$('loading').classList.add('off'),400);
$('stage').addEventListener('webglcontextlost',e=>e.preventDefault());

/* ---------- music: original smooth-jazz trio arrangement of the public-domain carol "Jingle Bells" (dry, no echo) ---------- */
var ac=null,master=null,timer=null,musicOn=false,BEAT=0.46,userChose=false,noiseBuf=null,nb=0,nt=0;
function mf(m){return 440*Math.pow(2,(m-69)/12);}
function nz(t,dur,vol,type,f,q){if(!noiseBuf){noiseBuf=ac.createBuffer(1,ac.sampleRate*1.5,ac.sampleRate);var d=noiseBuf.getChannelData(0);for(var i=0;i<d.length;i++)d[i]=Math.random()*2-1;}
 var s=ac.createBufferSource();s.buffer=noiseBuf;var fl=ac.createBiquadFilter();fl.type=type;fl.frequency.value=f;fl.Q.value=q||1;var g=ac.createGain();g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.0001,t+dur);s.connect(fl);fl.connect(g);g.connect(master);s.start(t,Math.random()*.8,dur+.05);}
function tone(t,f,dur,vol,type,att){var o=ac.createOscillator(),g=ac.createGain();o.type=type;o.frequency.value=f;g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(vol,t+(att||.01));g.gain.exponentialRampToValueAtTime(.0001,t+dur);o.connect(g);g.connect(master);o.start(t);o.stop(t+dur+.05);}
function piano(t,m,dur,vol){var f=mf(m);tone(t,f,dur,vol,'sine',.004);tone(t,f*2,dur*.6,vol*.4,'sine',.003);tone(t,f*3,dur*.3,vol*.15,'sine',.003);}
function upright(t,m,dur,vol){var f=mf(m);tone(t,f,dur,vol,'triangle',.008);tone(t,f*2,dur*.4,vol*.2,'sine',.006);nz(t,.04,vol*.25,'lowpass',900,1);}
function horn(t,m,dur,vol,vib){var f=mf(m),g=ac.createGain(),bp=ac.createBiquadFilter(),lfo=ac.createOscillator(),lg=ac.createGain();bp.type='lowpass';bp.frequency.setValueAtTime(900,t);bp.frequency.linearRampToValueAtTime(2600,t+.06);bp.Q.value=1.2;
 g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(vol,t+.035);g.gain.setValueAtTime(vol*.85,t+Math.max(.04,dur-.08));g.gain.linearRampToValueAtTime(.0001,t+dur);bp.connect(g);g.connect(master);
 lfo.frequency.value=5.2;lg.gain.value=vib?f*.008:0;lfo.connect(lg);
 [1,1.003].forEach(function(r){var o=ac.createOscillator();o.type='sawtooth';o.frequency.value=f*r;lg.connect(o.frequency);o.connect(bp);o.start(t);o.stop(t+dur+.05);});lfo.start(t);lfo.stop(t+dur+.05);}
function ride(t,v){nz(t,.22,v,'highpass',7000,.6);}
function sw(p){var f=p-Math.floor(p);return Math.abs(f-.5)<.01?Math.floor(p)+.667:p;}
/* melody of the chorus: [startBeat, midi(C major), lengthBeats] per bar */
var MEL=[
 [[0,64,1],[1,64,1],[2,64,2]],[[0,64,1],[1,64,1],[2,64,2]],[[0,64,1],[1,67,1],[2,60,1.5],[3.5,62,.5]],[[0,64,4]],
 [[0,65,1],[1,65,1],[2,65,1.5],[3.5,65,.5]],[[0,65,1],[1,64,1],[2,64,1],[3,64,.5],[3.5,64,.5]],[[0,64,1],[1,62,1],[2,62,1],[3,64,1]],[[0,62,2],[2,67,2]],
 [[0,64,1],[1,64,1],[2,64,2]],[[0,64,1],[1,64,1],[2,64,2]],[[0,64,1],[1,67,1],[2,60,1.5],[3.5,62,.5]],[[0,64,4]],
 [[0,65,1],[1,65,1],[2,65,1.5],[3.5,65,.5]],[[0,65,1],[1,64,1],[2,64,1],[3,64,.5],[3.5,64,.5]],[[0,67,1],[1,67,1],[2,65,1],[3,62,1]],[[0,60,4]]];
var CHD=['Cmaj','Am9','Dm9','G13','Fmaj','Fm6','Em7','DG','Cmaj','Am9','Dm9','G13','Fmaj','Fm6','DG','Cmaj'];
var VO={Cmaj:[64,67,71,74],Am9:[67,71,72,76],Dm9:[65,69,72,76],G13:[65,71,76],Fmaj:[69,72,76,79],Fm6:[68,72,74,77],Em7:[67,71,74,79],Dm9b:[65,69,72,76]};
var BS={Cmaj:[36,40,43,45],Am9:[33,36,40,43],Dm9:[38,41,45,48],G13:[43,47,50,47],Fmaj:[41,45,48,45],Fm6:[41,44,48,45],Em7:[40,43,47,43],DG:[38,41,43,47]};
var FILL={3:[[1.5,76],[2,74],[2.5,72],[3,71],[3.5,69]],11:[[1.5,79],[2,76],[2.5,74],[3,72],[3.5,71]],15:[[1.5,76],[2,79],[2.5,76],[3,72]]};
function vibes(t,m,dur,vol){var f=mf(m);tone(t,f,Math.min(1.4,dur+.5),vol,'sine',.004);tone(t,f*4,.25,vol*.22,'sine',.002);tone(t,f*2,dur+.3,vol*.3,'sine',.004);}
function scheduleBar(bi,t){var loop=bi%32,ch=loop%16,key=loop>=16?2:0,B=BEAT,c=CHD[ch],two=c==='DG',vo=two?null:VO[c];
 var bs=BS[c];for(var k=0;k<4;k++){upright(t+k*B,bs[k]+key,.92*B,.5);}
 [0,1,1.667,2,3,3.667].forEach(function(p,i){nz(t+p*B,.2,i%3===2?.03:.05,'bandpass',6200,.7);});
 for(var k=0;k<4;k++){nz(t+k*B,.28,.035,'bandpass',3400,.6);if(k%2)nz(t+k*B,.09,.07,'bandpass',2600,1.1);}
 nz(t,.12,.04,'lowpass',130,1);nz(t+2*B,.12,.03,'lowpass',130,1);
 var chords=two?[[0,VO.Dm9],[2,VO.G13]]:(ch===0||ch===8||ch===15?[[0,vo],[2.667,vo]]:[[0,vo],[1.667,vo],[3.667,vo]]);
 chords.forEach(function(cc){var p=cc[0];cc[1].forEach(function(m,i){piano(t+p*B+i*.014,m+key,(p===0?1.4:.6)*B,.07-i*.004);});});
 MEL[ch].forEach(function(n){var st=sw(n[0]),len=n[2]*B*.95;vibes(t+st*B,n[1]+key,len,.12);piano(t+st*B,n[1]+key-12,len*.5,.035);});
 if(FILL[ch]&&ch!==15&&loop%16===ch){FILL[ch].forEach(function(f){piano(t+sw(f[0])*B,f[1]+key,.5*B,.075);});}
 if(loop===15||loop===31){FILL[15].forEach(function(f){piano(t+sw(f[0])*B,f[1]+key,.5*B,.075);});}
}
function pump(){if(!ac||ac.state!=='running')return;if(nt<ac.currentTime)nt=ac.currentTime+0.15;while(nt<ac.currentTime+6){scheduleBar(nb,nt);nt+=4*BEAT;nb++;}}
function startMusic(){try{
 if(!ac){var AC=window.AudioContext||window.webkitAudioContext;ac=new AC();master=ac.createGain();master.gain.value=0.6;var lp=ac.createBiquadFilter();lp.type='lowpass';lp.frequency.value=9500;var comp=ac.createDynamicsCompressor();master.connect(lp);lp.connect(comp);comp.connect(ac.destination);}
 var go=function(){musicOn=true;pump();if(!timer)timer=setInterval(pump,800);setMusicUI();};
 if(ac.state==='suspended'){ac.resume().then(go);}else go();
}catch(e){toast('Music is not available in this browser');}}
function stopMusic(){musicOn=false;if(ac&&ac.state==='running')ac.suspend();setMusicUI();}
$('musicBtn').addEventListener('click',function(ev){ev.stopPropagation();userChose=true;musicOn?stopMusic():startMusic();});
function firstTouch(){if(!userChose&&!musicOn){startMusic();}document.removeEventListener('pointerdown',firstTouch);}
document.addEventListener('pointerdown',firstTouch);
