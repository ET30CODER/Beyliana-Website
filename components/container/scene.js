/* The 3D container on the home page. Everything is built from simple shapes here, there are no model files.
   It is loaded after the page is ready (see components/Container.tsx). */
import * as T from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

/* links: the six product links, in the order of `goods` below. */
/* onSlow is called when the device cannot draw this smoothly. */
export async function start(stage, links, note, onOpen, onSlow) {
const small=stage.clientWidth<500;
const R=new T.WebGLRenderer({antialias:true,alpha:true,failIfMajorPerformanceCaveat:true});
R.setPixelRatio(Math.min(devicePixelRatio,small?1.75:2));R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;
R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=1.05;
R.domElement.setAttribute('aria-hidden','true');stage.prepend(R.domElement);
const S=new T.Scene();S.environment=new T.PMREMGenerator(R).fromScene(new RoomEnvironment(),.04).texture;S.environmentIntensity=.55;
const cam=new T.PerspectiveCamera(27,1,.1,100);

/* Light: a warm key from the front left, a cool rim from behind. */
const key=new T.DirectionalLight('#fff3e2',2.7);key.position.set(5,11,9);key.castShadow=true;key.shadow.mapSize.setScalar(small?1024:2048);key.shadow.radius=5;key.shadow.bias=-.0004;key.shadow.normalBias=.03;
Object.assign(key.shadow.camera,{left:-10,right:10,top:10,bottom:-10,near:1,far:32});S.add(key);
const rim=new T.DirectionalLight('#6f9dff',2.2);rim.position.set(-8,6,-8);S.add(rim);
const world=new T.Group();S.add(world);
const ground=new T.Mesh(new T.PlaneGeometry(60,60),new T.ShadowMaterial({opacity:.5}));ground.rotation.x=-Math.PI/2;ground.receiveShadow=true;world.add(ground);

/* Small helpers */
const mat=(color,rough=.55,metal=0,more={})=>new T.MeshStandardMaterial({color,roughness:rough,metalness:metal,...more});
const M={frame:mat('#8b9099',.45,.5),steel:mat('#c9ced6',.28,.85),orange:mat('#d2430f',.5,.1),dark:mat('#161c28',.8),rubber:mat('#15181d',.85),glass:mat('#0d1626',.08,.6),white:mat('#f4f5f7',.3,.05),blue:mat('#34488d',.32,.35),wood:mat('#c69a63',.8),card:mat('#c79a68',.85),tape:mat('#e6cfa8',.6),cream:mat('#e8e2d6',.9),teal:mat('#3f6b78',.9),light:mat('#ffffff',.3,0,{emissive:'#fff6dd',emissiveIntensity:0}),red:mat('#8a1010',.3,0,{emissive:'#ff2a12',emissiveIntensity:.7})};
const mesh=(g,m,x=0,y=0,z=0,p)=>{const o=new T.Mesh(g,m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;if(p)p.add(o);return o};
const box=(w,h,d,m,x,y,z,p,r=.03)=>mesh(r?new RoundedBoxGeometry(w,h,d,3,Math.min(r,w/2.01,h/2.01,d/2.01)):new T.BoxGeometry(w,h,d),m,x,y,z,p);
const cyl=(r,h,m,x,y,z,p,axis='y',seg=28)=>{const o=mesh(new T.CylinderGeometry(r,r,h,seg),m,x,y,z,p);if(axis==='x')o.rotation.z=Math.PI/2;if(axis==='z')o.rotation.x=Math.PI/2;return o};

/* ---- The container: real corrugated steel ---- */
const L=6.4,H=2.7,W=2.5;
const paint=(w,h,draw)=>{const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');draw(x,w,h);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t};
/* The logo file has a small text line under the name. Cut it off for the container. */
const svg=(await (await fetch('/images/beyliana-import-sourcing-logo.svg')).text()).replace('viewBox="0 0 200 60"','viewBox="0 0 200 42" width="1600" height="336"');
const logoUrl=URL.createObjectURL(new Blob([svg],{type:'image/svg+xml'}));const img=new Image();img.src=logoUrl;await img.decode();URL.revokeObjectURL(logoUrl);
const sideMap=paint(2048,864,(x,w,h)=>{x.fillStyle='#d9dce1';x.fillRect(0,0,w,h);const lw=w*.62,lh=lw*42/200;x.drawImage(img,(w-lw)/2,(h-lh)/2,lw,lh)});
/* A wall folded like real container steel. The logo is painted on the folds. */
function wall(len,high,step,depth,m){
  const pts=[];for(let x=0;x<len-1e-6;x+=step){pts.push([x,0],[x+step*.32,0],[x+step*.5,-depth],[x+step*.82,-depth])}pts.push([len,0]);
  const pos=[],uv=[],idx=[];
  pts.forEach(([x,z],i)=>{const u=Math.min(x,len)/len;pos.push(u*len-len/2,-high/2,z, u*len-len/2,high/2,z);uv.push(u,0,u,1);if(i)idx.push(2*i-2,2*i,2*i-1, 2*i,2*i+1,2*i-1)});
  let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(idx);g=g.toNonIndexed();g.computeVertexNormals();
  return mesh(g,m);
}
const crate=new T.Group();world.add(crate);
const shell=mat('#ffffff',.5,.15,{map:sideMap,side:T.DoubleSide});
const plain=mat('#d3d6db',.5,.15,{side:T.DoubleSide});
const front=wall(L-.2,H-.3,.29,.022,shell);front.position.set(0,H/2,W/2-.03);crate.add(front);
const back=wall(L-.2,H-.3,.29,.022,shell);back.position.set(0,H/2,-W/2+.03);back.rotation.y=Math.PI;crate.add(back);
const nose=wall(W-.2,H-.3,.29,.07,plain);nose.position.set(-L/2+.03,H/2,0);nose.rotation.y=-Math.PI/2;crate.add(nose);
const roof=wall(L-.2,W-.2,.29,.05,plain);roof.position.set(0,H-.03,0);roof.rotation.x=-Math.PI/2;crate.add(roof);
box(L-.1,.12,W-.1,M.dark,0,.1,0,crate,0);
const inner=mat('#1c2434',.95,0,{side:T.BackSide});const room=mesh(new T.BoxGeometry(L-.26,H-.32,W-.26),[M.dark,inner,inner,inner,inner,inner],0,H/2+.02,0,crate);room.material[0]=new T.MeshBasicMaterial({visible:false});room.castShadow=false;
for(const z of[-1,1]){box(L,.17,.15,M.orange,0,.09,z*(W/2-.07),crate,.02);box(L,.14,.14,M.frame,0,H-.07,z*(W/2-.07),crate,.02);for(const x of[-1,1]){box(.17,H,.17,M.frame,x*(L/2-.085),H/2,z*(W/2-.085),crate,.02);for(const y of[.09,H-.09])box(.25,.2,.23,M.frame,x*(L/2-.1),y,z*(W/2-.09),crate,.04)}}
for(const x of[-1,1]){box(.15,.17,W,x>0?M.orange:M.orange,x*(L/2-.075),.09,0,crate,.02);box(.15,.14,W,M.frame,x*(L/2-.075),H-.07,0,crate,.02)}
const lamp=new T.PointLight('#ffd9a0',0,7,1.6);lamp.position.set(.6,2.1,0);crate.add(lamp);

/* Doors with lock rods */
const code=paint(512,256,(x)=>{x.fillStyle='#20283a';x.font='600 74px Inter,Arial,sans-serif';x.fillText('YIWU',18,92);x.fillText('ADDIS ABABA',18,188)});
const doors=[-1,1].map(s=>{
  const g=new T.Group(),w=W/2-.13;g.position.set(L/2-.02,H/2,s*(W/2-.12));crate.add(g);
  const p=wall(H-.36,w,.36,.045,plain);p.rotation.set(0,Math.PI/2,Math.PI/2,'YXZ');p.position.set(.03,0,-s*w/2);g.add(p);
  box(.07,H-.32,.07,M.frame,.01,0,-s*.03,g,.01);box(.07,H-.32,.07,M.frame,.01,0,-s*(w-.03),g,.01);for(const y of[-1,1])box(.07,.08,w,M.frame,.01,y*(H/2-.19),-s*w/2,g,.01);
  for(const f of[.3,.72]){cyl(.025,H-.28,M.steel,.09,0,-s*w*f,g);for(const y of[-.95,-.35,.4,.95])box(.05,.07,.12,M.frame,.075,y,-s*w*f,g,.01)}
  box(.04,.05,w*.42,M.orange,.12,-.18,-s*w*.5,g,.015);
  if(s<0){const d=mesh(new T.PlaneGeometry(.72,.36),new T.MeshStandardMaterial({map:code,transparent:true,roughness:.6}),.045,.78,-s*w*.51,g);d.rotation.y=Math.PI/2;d.castShadow=false}
  return {g,s};
});

/* ---- Goods, all drawn in the container's own style ---- */
const make={
  car(){const g=new T.Group();
    const body=new T.Shape();body.moveTo(-1.62,.3);body.lineTo(-1.66,.62);body.quadraticCurveTo(-1.6,.82,-1.2,.86);body.lineTo(1.0,.84);body.quadraticCurveTo(1.6,.78,1.68,.56);body.lineTo(1.66,.3);
    for(const x of[1.05,-1.02]){body.lineTo(x+.38,.3);body.absarc(x,.3,.38,0,Math.PI,false)}body.lineTo(-1.62,.3);
    const ex=(s,d,m,b)=>{const o=mesh(new T.ExtrudeGeometry(s,{depth:d,bevelEnabled:true,bevelSize:b,bevelThickness:b,bevelSegments:5,curveSegments:20}),m,0,0,-d/2,g);return o};
    ex(body,1.26,M.white,.07);
    const top=new T.Shape();top.moveTo(-1.3,.86);top.quadraticCurveTo(-1.0,1.3,-.6,1.34);top.lineTo(.12,1.33);top.quadraticCurveTo(.5,1.28,.95,.86);ex(top,1.06,M.glass,.07);
    const rf=new T.Shape();rf.moveTo(-.95,1.31);rf.quadraticCurveTo(-.7,1.4,-.5,1.41);rf.lineTo(.08,1.4);rf.quadraticCurveTo(.25,1.38,.32,1.32);rf.lineTo(-.95,1.31);ex(rf,1.02,M.white,.03);
    for(const z of[-1,1]){box(.05,.66,.045,M.white,-.3,1.08,z*.61,g,.01);const hd=box(.06,.13,.44,M.rubber,1.735,.62,z*.42,g,.03),hl=box(.05,.05,.36,M.light,1.765,.63,z*.42,g,.02);hd.rotation.y=hl.rotation.y=z*.1;box(.06,.07,.55,M.red,-1.72,.7,z*.36,g,.02);;box(.13,.09,.1,M.white,.62,.94,z*.74,g,.03);box(.2,.03,.02,M.steel,-.05,.72,z*.7,g,.01);box(.2,.03,.02,M.steel,-.85,.72,z*.7,g,.01)}
    box(.05,.13,.86,M.rubber,1.735,.42,0,g,.03);box(.03,.09,.3,M.steel,1.77,.43,0,g,.01);
    g.wheels=[];for(const x of[1.05,-1.02])for(const z of[-1,1]){const w=new T.Group();w.position.set(x,.32,z*.63);cyl(.32,.2,M.rubber,0,0,0,w,'z',36);cyl(.21,.21,M.steel,0,0,0,w,'z',30);for(let i=0;i<5;i++){const a=i*Math.PI*.4;const sp=box(.05,.17,.225,M.dark,Math.sin(a)*.11,Math.cos(a)*.11,0,w,.01);sp.rotation.z=-a}g.add(w);g.wheels.push(w)}
    return g},
  digger(){const g=new T.Group();
    for(const z of[-1,1]){box(1.5,.34,.28,M.rubber,0,.19,z*.42,g,.16);for(const x of[-.52,-.17,.17,.52])cyl(.1,.3,M.frame,x,.19,z*.42,g,'z',18)}
    box(.9,.12,.6,M.dark,0,.4,0,g,.02);const top=new T.Group();top.position.y=.46;g.add(top);
    box(1.1,.34,.92,M.orange,-.12,.19,0,top,.07);box(.36,.3,.88,M.orange,-.52,.45,0,top,.07);
    box(.5,.72,.44,M.glass,.14,.7,.2,top,.05);box(.54,.06,.48,M.orange,.14,1.08,.2,top,.02);for(const [x,z] of[[-.1,-.01],[-.1,.41],[.38,-.01],[.38,.41]])box(.045,.74,.045,M.orange,x,.7,z,top,.01);
    const boom=new T.Group();boom.position.set(.38,.3,-.18);top.add(boom);box(1.15,.16,.13,M.orange,.55,0,0,boom,.04);cyl(.035,.62,M.steel,.4,-.13,0,boom,'x',14);
    const arm=new T.Group();arm.position.set(1.1,0,0);boom.add(arm);box(.86,.12,.11,M.orange,.36,0,0,arm,.03);
    const bk=new T.Group();bk.position.set(.78,0,0);arm.add(bk);const bs=new T.Shape();bs.moveTo(0,.08);bs.lineTo(.34,.05);bs.quadraticCurveTo(.4,-.28,.1,-.34);bs.lineTo(-.06,-.24);bs.lineTo(0,.08);mesh(new T.ExtrudeGeometry(bs,{depth:.4,bevelEnabled:true,bevelSize:.02,bevelThickness:.02,bevelSegments:2}),M.dark,0,0,-.2,bk);
    boom.rotation.z=.85;arm.rotation.z=-1.75;bk.rotation.z=-.5;g.parts={boom,arm,bk,top};return g},
  sofa(){const g=new T.Group();box(2.0,.26,.86,M.teal,0,.3,0,g,.08);box(2.0,.62,.24,M.teal,0,.62,-.34,g,.1);for(const s of[-1,1]){box(.24,.5,.88,M.teal,s*.94,.46,0,g,.1);box(.8,.17,.66,M.cream,s*.41,.5,.08,g,.07);const c=box(.42,.4,.13,s<0?M.orange:M.cream,s*.55,.76,-.1,g,.06);c.rotation.x=-.25}for(const x of[-.85,.85])for(const z of[-.32,.32])cyl(.03,.17,M.wood,x,.09,z,g);return g},
  tiles(){const g=new T.Group();pallet(g,1.15,1);const tile=[mat('#dfe4ea',.18,.1),mat('#b9c3d0',.18,.1),mat('#f0ede6',.18,.1)];for(let i=0;i<9;i++)box(.5,.055,.46,tile[i%3],-.28,.2+i*.064,-.24,g,.01);for(let i=0;i<6;i++)box(.5,.055,.46,tile[(i+1)%3],-.28,.2+i*.064,.26,g,.01);
    /* a toilet */const t=new T.Group();t.position.set(.3,.16,.02);g.add(t);
    const prof=[[.001,0],[.17,0],[.15,.1],[.13,.22],[.2,.34],[.25,.42],[.25,.46],[.2,.46],[.15,.36],[.001,.3]].map(p=>new T.Vector2(...p));const bowl=mesh(new T.LatheGeometry(prof,36),M.white,0,0,.12,t);bowl.scale.z=1.25;M.white.side=T.DoubleSide;const seat=mesh(new T.TorusGeometry(.2,.035,12,36),M.white,0,.47,.12,t);seat.rotation.x=Math.PI/2;seat.scale.y=1.25;box(.46,.5,.2,M.white,0,.62,-.26,t,.05);box(.5,.05,.24,M.white,0,.89,-.26,t,.02);cyl(.03,.03,M.steel,0,.92,-.26,t);return g},
  pipes(){const g=new T.Group();const r=.105;for(let row=0;row<5;row++){const c=5-(row>2?row-2:0);for(let i=0;i<c;i++){const z=(i-(c-1)/2)*r*2.03+(0),y=.16+r+row*r*1.77;const p=mesh(new T.CylinderGeometry(r,r,2.3,24,1,true),pipe,0,y,z+(row%2&&row<3?r:0),g);p.rotation.z=Math.PI/2;const q=mesh(new T.CylinderGeometry(r*.84,r*.84,2.3,20,1,true),pipeIn,0,y,p.position.z,g);q.rotation.z=Math.PI/2;q.castShadow=false}}
    for(const x of[-.7,.7]){box(.16,.14,1.2,M.wood,x,.08,.03,g,.01);const s=box(.07,1.06,1.22,strap,x,.68,.05,g,.12);s.castShadow=false}return g},
  boxes(){const g=new T.Group();pallet(g,1.1,1);const c=(w,h,d,x,y,z)=>{box(w,h,d,M.card,x,y+h/2,z,g,.015);box(.07,h+.006,d+.006,M.tape,x,y+h/2,z,g,.004)};c(.52,.42,.46,-.27,.16,-.24);c(.52,.42,.46,.27,.16,-.24);c(.52,.36,.46,-.27,.16,.25);c(.52,.42,.46,.27,.16,.25);c(.5,.38,.44,-.24,.58,-.22);c(.42,.32,.4,.26,.58,-.2);c(.36,.28,.34,.24,.58,.26);return g},
};
const pipe=mat('#c3c9d2',.25,.9),pipeIn=mat('#2a313d',.7,.4,{side:T.BackSide}),strap=mat('#f07a30',.5,0,{transparent:true,opacity:0});strap.visible=false;
function pallet(g,w,d){for(const z of[-1,0,1])box(w,.07,.1,M.wood,0,.045,z*(d/2-.05),g,.01);for(let i=0;i<5;i++)box(w/6,.035,d,M.wood,(i-2)*w/4.75,.1,0,g,.008);box(w,.03,d,M.wood,0,.13,0,g,.008)}

/* Where each thing ends up: x, z, heading, how it leaves, when. */
const goods=[
  {k:'car',to:[2.95,4.75],face:-.5,drive:1,at:0,h:1.75,under:1.75},
  {k:'digger',to:[5.7,-.35],face:-.75,drive:1,at:.75,h:1.95},
  {k:'sofa',to:[.4,3.75],face:.15,at:1.55,h:1.2},
  {k:'tiles',to:[-1.75,4.35],face:.25,at:1.85,under:.8},
  {k:'pipes',to:[-4.05,2.7],face:.2,at:2.15,h:1.3},
  {k:'boxes',to:[5.35,3.1],face:.3,at:2.45,under:.85},
].map((o,i)=>{const g=make[o.k]();g.visible=false;world.add(g);g.traverse(m=>{m.userData.good=i});
  const p=[new T.Vector3(-1.2,.17,0),new T.Vector3(1.6,.17,0),new T.Vector3(3.6,.09,0),new T.Vector3((o.to[0]+4.7)/2+.5,0,o.to[1]*.42),new T.Vector3(o.to[0],0,o.to[1])];
  return {...o,g,up:0,tag:links[i],curve:new T.CatmullRomCurve3(p,false,'centripetal')}});
/* Boxes that stay at the back, so the container never looks empty. */
for(let i=0;i<4;i++)for(let j=0;j<3;j++){const b=box(.7,.66,.5,(i*3+j)%5===2?M.orange:M.card,-2.55+(i%2)*.03,.52+j*.68,-.84+i*.56,crate,.02);b.castShadow=false}

/* ---- The inspector: helmet, vest, clipboard and pen. He faces +z and stands on the ground at y 0. ---- */
const skin=mat('#7a4a2e',.7),vest=mat('#ff6a1f',.65,0,{emissive:'#ff5a10',emissiveIntensity:.12}),shirt=mat('#2c3f86',.8),navy=mat('#1c2742',.85),strip=mat('#f4f7ea',.3,.1,{emissive:'#ffffff',emissiveIntensity:.25}),paper=mat('#ffffff',.8);
const man=new T.Group();man.scale.setScalar(1.18);man.visible=false;world.add(man);
const joint=(p,x,y,z)=>{const g=new T.Group();g.position.set(x,y,z);p.add(g);return g};
const limb=(r1,h,m,p)=>{const o=mesh(new T.CapsuleGeometry(r1,h,6,14),m,0,-h/2,0,p);return o};
const hips=joint(man,0,.88,0);box(.36,.2,.24,navy,0,-.02,0,hips,.08);
const legs=[-1,1].map(q=>{const a=joint(hips,q*.1,-.04,0);limb(.088,.34,navy,a);const b=joint(a,0,-.4,0);limb(.075,.32,navy,b);box(.14,.11,.27,M.rubber,0,-.39,.05,b,.04);return {a,b}});
const chest=joint(hips,0,.08,0);box(.4,.54,.25,shirt,0,.27,0,chest,.1);box(.43,.5,.28,vest,0,.27,0,chest,.1);box(.445,.05,.295,strip,0,.14,0,chest,.02);for(const q of[-1,1])box(.05,.4,.293,strip,q*.12,.32,0,chest,.02);
cyl(.055,.1,skin,0,.56,0,chest);const head=joint(chest,0,.62,0);const skull=mesh(new T.SphereGeometry(.135,28,20),skin,0,.1,.005,head);skull.scale.set(.93,1.1,.98);
for(const q of[-1,1]){mesh(new T.SphereGeometry(.016,10,8),M.dark,q*.05,.105,.128,head);mesh(new T.SphereGeometry(.028,10,8),skin,q*.127,.09,0,head)}mesh(new T.SphereGeometry(.019,10,8),skin,0,.07,.138,head);
mesh(new T.SphereGeometry(.163,28,14,0,Math.PI*2,0,Math.PI/2),M.white,0,.152,0,head);cyl(.172,.02,M.white,0,.157,0,head);box(.22,.018,.08,M.white,0,.158,.165,head,.008).rotation.x=-.05;head.scale.setScalar(1.14);
const arms=[-1,1].map(q=>{const a=joint(chest,q*.255,.47,0);limb(.062,.2,shirt,a);const b=joint(a,0,-.28,0);limb(.052,.17,shirt,b);mesh(new T.SphereGeometry(.058,14,10),skin,0,-.26,0,b);return {a,b}});
/* clipboard in one hand, pen in the other */
const board=joint(arms[1].b,-.1,-.3,.03);board.rotation.set(1.1,0,0);box(.27,.36,.018,M.wood,0,0,0,board,.01);box(.23,.31,.006,paper,0,-.01,-.012,board,0);box(.11,.035,.03,M.steel,0,.165,-.01,board,.008);for(let i=0;i<4;i++)box(.15,.008,.003,M.frame,.01,.09-i*.055,-.017,board,0);
const pen=cyl(.011,.17,M.orange,0,-.3,.03,arms[0].b);pen.rotation.x=.9;
const line=new T.Group();world.add(line);cyl(.016,12,M.steel,0,6,0,line,'y',8);mesh(new T.TorusGeometry(.09,.022,10,24,Math.PI*1.5),M.orange,0,-.07,0,line);

/* Crane: a spreader frame on four ropes */
const crane=new T.Group();world.add(crane);
for(const z of[-1,1])box(L-.5,.13,.13,M.orange,0,0,z*(W/2-.2),crane,.02);for(const x of[-1,1])box(.13,.13,W-.3,M.orange,x*(L/2-.3),0,0,crane,.02);box(1.1,.24,.7,M.orange,0,.1,0,crane,.05);
for(const x of[-1,1])for(const z of[-1,1]){cyl(.018,14,M.steel,x*.35,7.2,z*.22,crane,'y',8);cyl(.05,.3,M.frame,x*(L/2-.3),-.14,z*(W/2-.2),crane,'y',12)}

/* ---- One clock drives everything, so it also runs backwards ---- */
const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),part=(t,a,d)=>clamp((t-a)/d);
const out=x=>1-(1-x)**3,io=x=>x<.5?4*x**3:1-(-2*x+2)**3/2,back1=x=>1+2.2*(x-1)**3+1.2*(x-1)**2;
const LAND=1.9,OPEN=2.5,GO=3.5,OUT=GO+2.45+1.4,MAN=OUT-.35,LOOK=MAN+2.2,EACH=1.55,END=LOOK+6*EACH+.9;
/* The inspector goes from left to right: steel, tiles, sofa, car, boxes, digger. */
const ROUTE=[4,3,2,0,5,1],START=-2.2,seat=i=>clamp(goods[i].to[0]*.55,-2.4,2.45);
const tan=new T.Vector3();
function pose(t){
  /* lowering, with a small swing that dies out */
  const d=part(t,0,LAND),drop=(1-out(d))*7.5,swing=Math.sin(t*3.1)*.045*(1-d);
  const settle=t>LAND?Math.exp(-(t-LAND)*9)*Math.sin((t-LAND)*26)*.05:0;
  crate.position.y=Math.max(0,drop+Math.max(0,settle));crate.rotation.z=swing;
  const lift=part(t,LAND+.15,1.2)**2*9;crane.position.y=H+.24+drop+lift;crane.rotation.z=swing;crane.visible=lift<8.9;
  /* doors: the right one first, like on a real container */
  doors.forEach(({g,s})=>{g.rotation.y=-s*back1(part(t,OPEN+(s>0?0:.16),1.1))*(s>0?2.42:2.2)});
  lamp.intensity=part(t,OPEN,.9)*16;M.light.emissiveIntensity=part(t,GO-.5,.3)*4;
  for(const o of goods){
    const T1=o.drive?2.3:1.25,p=part(t,GO+o.at,T1),g=o.g;g.visible=t>GO+o.at-.02;if(!g.visible)continue;
    if(o.drive){const e=io(p)*.25+out(p)*.75;o.curve.getPointAt(e,g.position);o.curve.getTangentAt(Math.min(e,.999),tan);const go=Math.atan2(-tan.z,tan.x);const k=part(e,.72,.28);g.rotation.y=go+(o.face-go)*k*k;g.scale.setScalar(1);
      if(g.wheels)g.wheels.forEach(w=>w.rotation.z=-e*o.curve.getLength()/.32);
      if(o.k==='car')g.rotation.z=-.03*Math.sin(part(p,.75,.25)*Math.PI);
    }else{const e=out(p),x0=L/2-1.2;const f=clamp(e);g.position.set(x0+(o.to[0]-x0)*f+Math.sin(f*Math.PI)*1.5*(o.to[0]<3?1:.2),Math.sin(Math.PI*Math.min(1,p*1.06))*1.55*(1-p*.25)+.17*(1-f),o.to[1]*f);
      if(p>=.94)g.position.y=0;const q=part(t,GO+o.at+T1*.94,.35),sq=q>0&&q<1?Math.sin(q*Math.PI)*.09*(1-q):0;g.scale.set((.35+.65*out(part(p,0,.6)))*(1+sq),(.35+.65*out(part(p,0,.6)))*(1-sq*1.6),(.35+.65*out(part(p,0,.6)))*(1+sq));g.rotation.y=o.face+(1-e)*2.4}
  }
}
/* The inspector. `step` is the product he is working on now (0 to 5), or -1. */
let facing=.3,step=-1;const hold=new T.Vector3();
function inspect(t,s,choice){
  man.visible=line.visible=t>MAN;step=-1;if(!man.visible)return;
  const roofY=H+.01,ride=part(t,MAN,1.35),hop=part(t,MAN+1.35,.3),leave=part(t,MAN+1.6,.9)**2*8;
  const y=roofY+(1-out(ride))*6.5+.55*(1-hop*hop);
  const squat=hop>=1?Math.sin(part(t,MAN+1.65,.42)*Math.PI)*.75:0,held=1-part(t,MAN+1.3,.2);
  let x=START,walk=0,look=ROUTE[0],point=0,write=0;
  if(t>LOOK){const n=Math.min(5,Math.floor((t-LOOK)/EACH)),p=t>=LOOK+6*EACH?1:(t-LOOK)/EACH-n,from=n?seat(ROUTE[n-1]):START,to=seat(ROUTE[n]),go=io(part(p,0,.36));
    x=from+(to-from)*go;walk=p<.36?Math.min(1,Math.abs(to-from)*1.3)*Math.sin(part(p,0,.36)*Math.PI):0;look=ROUTE[n];
    if(t<LOOK+6*EACH){step=n;point=io(part(p,.3,.14))*(1-io(part(p,.62,.12)));write=io(part(p,.64,.1))*(1-io(part(p,.95,.05)))}
    else{const k=s*.4%6;look=ROUTE[Math.floor(k)];const q=k%1;point=io(part(q,.1,.15))*(1-io(part(q,.4,.12)));write=io(part(q,.5,.1))*(1-io(part(q,.88,.1)))}}
  if(choice!==null&&t>LOOK){look=choice;point=1;write=0}
  const want=goods[look].to,aim=walk>.15?Math.PI/2:Math.atan2(want[0]-x,want[1]-.72);
  facing+=(clamp(aim,-1.5,1.75)-facing)*.16;
  man.position.set(x,y,.72);man.rotation.set(0,facing,held*Math.sin(s*3)*.05);
  const stride=Math.sin(s*11)*.62*walk,tremble=Math.sin(s*24)*.05*write;
  hips.position.y=.88-squat*.2+Math.abs(Math.cos(s*11))*.03*walk;
  legs.forEach(({a,b},i)=>{const k=i?1:-1;a.rotation.x=stride*k-squat*.95-held*.35*(i?1:.3);b.rotation.x=Math.max(0,-stride*k)*1.1+squat*1.75+held*.7*(i?1:.4)});
  chest.rotation.x=.05+squat*.45+point*.1;
  const [penArm,boardArm]=arms;
  penArm.a.rotation.set(-.35-point*1.0-write*.35-held*2.5+walk*stride*.4,0,-.1*(1-held)+write*.38);penArm.b.rotation.set(-.75+point*.62-write*.75+held*.55+tremble,0,write*.35+tremble);
  boardArm.a.rotation.set(-.38-write*.12-squat*.3,0,.06);boardArm.b.rotation.set(-1.3-write*.1,0,-.12);
  head.rotation.x=-.06+point*.1+write*.3;head.rotation.y=Math.sin(s*.8)*.08*(1-write);
  /* the hook stays in his hand until he lets go */if(held>.95||!hold.x){man.updateMatrixWorld(true);penArm.b.localToWorld(hold.set(0,-.3,.02))}line.position.set(hold.x,hold.y+.14+leave,hold.z);line.visible=leave<7.8;
}
/* The digger waves its arm a little while it waits. */
function idle(s,t){const d=goods[1].g;if(!d.visible)return;const {boom,arm,bk,top}=d.parts,k=part(t,OUT-.6,.8);boom.rotation.z=.85+Math.sin(s*.9)*.1*k;arm.rotation.z=-1.75+Math.sin(s*.9+1)*.18*k;bk.rotation.z=-.5+Math.sin(s*.9+2)*.35*k;top.rotation.y=Math.sin(s*.45)*.28*k}

/* ---- Camera and hand ---- */
let yaw=0,target=0,pitch=0,tp=0,speed=0,drag=null,near=0;
function size(){const w=stage.clientWidth,h=stage.clientHeight;R.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix()}
const sizes=new ResizeObserver(size);sizes.observe(stage);size();
function look(t){
  const wide=io(part(t,OPEN+.3,2.6)),fit=Math.max(1,1.12/cam.aspect);
  const az=.86+yaw,el=.34+pitch+wide*.09,r=(17.5+wide*6.1)*fit;
  const cx=wide*1.35,cz=wide*1.35,cy=1.55-wide*.55;
  cam.position.set(cx+Math.sin(az-.28)*Math.cos(el)*r,cy+Math.sin(el)*r,cz+Math.cos(az-.28)*Math.cos(el)*r);cam.lookAt(cx,cy,cz);
}
/* What is under the pointer: a product (0 to 5), the container (-1) or nothing (null). */
const cv=R.domElement,ray=new T.Raycaster(),at=new T.Vector2(),stop=new AbortController(),on=(el,n,f)=>el.addEventListener(n,f,{signal:stop.signal});
const find=e=>{const b=cv.getBoundingClientRect();at.set((e.clientX-b.left)/b.width*2-1,1-(e.clientY-b.top)/b.height*2);ray.setFromCamera(at,cam);
  const hit=ray.intersectObjects([crate,...goods.filter(o=>o.g.visible).map(o=>o.g)],true)[0];return hit?hit.object.userData.good??-1:null};
let picked=null,awake=performance.now();
const pick=n=>{picked=n!==null&&n>=0?n:null;cv.style.cursor=n===null?'grab':'pointer'};
const stir=()=>{awake=performance.now()};
on(cv,'pointerdown',e=>{stir();drag={x:e.clientX,y:e.clientY,moved:0};speed=0;cv.setPointerCapture(e.pointerId)});
on(cv,'pointermove',e=>{stir();if(!drag){if(e.pointerType==='mouse'){const b=cv.getBoundingClientRect();near=((e.clientX-b.left)/b.width-.5)*.12;pick(find(e))}return}
  const dx=e.clientX-drag.x,dy=e.clientY-drag.y;drag={x:e.clientX,y:e.clientY,moved:drag.moved+Math.abs(dx)+Math.abs(dy)};if(drag.moved<5)return;target-=dx*.007;speed=-dx*.007;tp=clamp(tp+dy*.003,-.2,.55)});
on(cv,'pointerup',e=>{const tap=drag&&drag.moved<5;drag=null;if(!tap)return;const n=find(e);if(n===-1)toggle();else if(n!==null){/* a finger shows the name first, then opens the page */if(e.pointerType==='mouse'||picked===n)links[n].click();else pick(n)}else pick(null)});
on(cv,'pointercancel',()=>{drag=null});on(cv,'pointerleave',e=>{if(e.pointerType==='mouse'&&!drag){pick(null);near=0}});
links.forEach((a,i)=>{on(a,'pointerenter',()=>{stir();picked=i});on(a,'pointerleave',()=>{picked=null});on(a,'focus',()=>{stir();picked=i});on(a,'blur',()=>{picked=null})});

/* ---- Play ---- */
let t=0,dir=1,last=0,seen=true,frameId=0,frames=0,since=0;
const toggle=()=>{stir();dir=-dir;if(dir<0){t=Math.min(t,END);picked=null}onOpen(dir>0)};
const replay=()=>{stir();t=0;dir=1;target=yaw=tp=0;picked=null;onOpen(true)};
const eye=new IntersectionObserver(e=>{seen=e[0].isIntersecting});eye.observe(stage);
const v=new T.Vector3(),toward=new T.Vector3();
/* Names: at rest each one sits in the clear space above or below its own product. When one product is chosen, or the scene is turned, only that name shows. */
function tags(now){const w=stage.clientWidth,h=stage.clientHeight,phone=w<500,turned=Math.abs(yaw)>.2||Math.abs(pitch)>.15;
  const turn=Math.floor(now/1900)%goods.length;toward.set(cam.position.x,0,cam.position.z).normalize();
  goods.forEach((o,i)=>{const there=t>GO+o.at+(o.drive?2.1:1.15)&&dir>0;const show=there&&(picked!==null?picked===i:turned?false:!phone||(t>=END?i===turn:step>=0&&ROUTE[step]===i));o.tag.classList.toggle('is-ok',t>LOOK+ROUTE.indexOf(i)*EACH+EACH*.78);
    o.tag.classList.toggle('is-on',show);o.tag.classList.toggle('is-hot',show&&picked===i);if(!show)return;
    v.copy(o.g.position);if(o.under)v.addScaledVector(toward,o.under);else v.y+=o.h;v.project(cam);
    const tw=o.tag.offsetWidth/2,x=clamp((v.x*.5+.5)*w,tw+6,Math.max(tw+6,w-tw-6)),y=clamp((-v.y*.5+.5)*h+(o.under?10:-34),4,h-34);o.tag.style.transform=`translate(${x-tw}px,${y}px)`});
  /* his last word */const done=t>LOOK+6*EACH+.3&&dir>0&&!turned;note.classList.toggle('is-on',done);if(done){v.copy(man.position);v.y+=2.45;v.project(cam);const nw=note.offsetWidth/2,x=clamp((v.x*.5+.5)*w,nw+6,w-nw-6);note.style.transform=`translate(${x-nw}px,${clamp((-v.y*.5+.5)*h-38,4,h)}px)`}}
function frame(now){frameId=requestAnimationFrame(frame);const dt=Math.min(.05,(now-last)/1000);last=now;if(!seen){frames=0;return}
  /* the first frames are always slow, so measure from the 10th to the 40th */
  if(frames<41){frames++;if(frames===10)since=now;if(frames===40&&now-since>3000&&document.visibilityState==='visible'){onSlow();return}}
  const before=t;t=dir>0?Math.min(END+1,t+dt):Math.max(LAND+.6,t-dt*(t>OUT?7:1.9));
  if(before!==t)stir();if(now-awake>20000)return; /* rest when nobody is looking at it, to save the battery */
  if(!drag){target+=speed;speed*=.93}yaw+=(target+(drag?0:near)-yaw)*.14;pitch+=(tp-pitch)*.14;
  pose(t);idle(now/1000,t);inspect(t,now/1000,dir>0?picked:null);
  goods.forEach((o,i)=>{o.up+=((picked===i&&dir>0?1:0)-o.up)*.18;if(o.up>.004)o.g.scale.multiplyScalar(1+o.up*.1); /* it grows in place, so it never slips away from the pointer */});
  look(t);R.render(S,cam);tags(now)}
frameId=requestAnimationFrame(frame);
return {toggle,replay,end(){cancelAnimationFrame(frameId);stop.abort();eye.disconnect();sizes.disconnect();S.traverse(o=>{o.geometry?.dispose()});R.dispose();R.forceContextLoss();cv.remove()}};
}
