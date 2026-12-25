const F=[{"f": "fotos/01.jpg", "p": "50% 40%", "t": "Modo reina", "x": "Te sentaste en ese trono como si fuera tuyo. Y la verdad, lo era."}, {"f": "fotos/02.jpg", "p": "50% 40%", "t": "Vestida de gala", "x": "Elegante y tranquila. Que este año nuevo te trate así de bien."}, {"f": "fotos/03.jpg", "p": "50% 50%", "t": "Carta de amistad", "x": "Maribel, no hace falta vernos todos los días para saber que cuento contigo. Gracias por eso."}, {"f": "fotos/04.jpg", "p": "50% 40%", "t": "El michi abrigado", "x": "Con gorrito y todo. Este pequeño merecía su propio regalo."}, {"f": "fotos/05.jpg", "p": "50% 40%", "t": "Obra de arte", "x": "Perlas, color y mucha paciencia. Un recuerdo imposible de explicar."}, {"f": "fotos/06.jpg", "p": "50% 50%", "t": "Otra cartita", "x": "Ojalá el próximo año te traiga calma, logros y gente que te quiera bien. Yo me anoto en esa lista."}, {"f": "fotos/07.jpg", "p": "50% 40%", "t": "Selfie", "x": "Segura y a tu estilo. Así te quiero ver siempre."}, {"f": "fotos/08.jpg", "p": "50% 40%", "t": "Suéter lila", "x": "Las 10:59 de la noche y tú posando como si nada."}];
const CARTA="Maribel: tengo pocas fotos contigo, así que completé el árbol con palabras. Gracias por escuchar, por las risas y por estar. Que esta Navidad te encuentre acompañada y que el próximo año sumemos más recuerdos. Un abrazo grande, Pleyer";
const T=THREE,V=(x,y,z)=>new T.Vector3(x,y,z),R=Math.random;
const S=new T.Scene(),cam=new T.PerspectiveCamera(45,1,.1,100),r=new T.WebGLRenderer({antialias:true,alpha:true});
r.setPixelRatio(Math.min(devicePixelRatio,2));document.body.append(r.domElement);
function size(){r.setSize(innerWidth,innerHeight);cam.aspect=innerWidth/innerHeight;const t=Math.tan(cam.fov*Math.PI/360);cam.position.set(0,1,Math.max(12,3.9+4/(.9*t*cam.aspect)));cam.lookAt(0,.3,0);cam.updateProjectionMatrix()}
addEventListener("resize",size);window.visualViewport?.addEventListener("resize",size);size();
S.add(new T.HemisphereLight(0xeccfff,0x203018,.85));const sun=new T.DirectionalLight(0xfff0d0,.7);sun.position.set(4,6,8);S.add(sun);
const G=new T.Group();S.add(G);
const mesh=(g,c,p=G,e=0)=>{const m=new T.Mesh(g,new T.MeshStandardMaterial({color:c,emissive:e,roughness:.6,flatShading:true}));p.add(m);return m};
mesh(new T.CylinderGeometry(.35,.45,1,12),0x6b4226).position.y=-3.1;
[[2.7,2.4,-1.5,0x17583c],[2.2,2.2,-.2,0x1d6b48],[1.7,2,1,0x237c52],[1.1,1.7,2.15,0x2b8e5d]].forEach(([w,h,y,c])=>{const g=new T.ConeGeometry(w,h,28,4),a=g.attributes.position;for(let i=0;i<a.count;i++)if(a.getY(i)<-h/2+.01){const x=a.getX(i),z=a.getZ(i),k=1+.1*Math.sin(Math.atan2(z,x)*9);a.setXYZ(i,x*k,a.getY(i),z*k)}g.computeVertexNormals();mesh(g,c).position.y=y});
const L=[];for(let i=0;i<110;i++){const u=i/110,a=u*38,w=2.75*(1-u)+.2,col=[0x9f4aff,0xffffff,0x967fff][i%3];const m=new T.Mesh(new T.SphereGeometry(.05,8,8),new T.MeshBasicMaterial({color:col}));m.position.set(Math.cos(a)*w,-2.5+u*5.3,Math.sin(a)*w);G.add(m);L.push(m)}
const sh=new T.Shape();for(let i=0;i<10;i++){const a=i*Math.PI/5,q=i%2?.22:.52;sh[i?"lineTo":"moveTo"](Math.sin(a)*q,Math.cos(a)*q)}
const star=mesh(new T.ExtrudeGeometry(sh,{depth:.14,bevelSize:.05,bevelThickness:.05}),0x666f8c);star.position.set(0,3.35,-.07);
const COL=[0x941bbf,0xab2fff,0x390f9e,0xb64ad0,0x6915c0,0x753adc,0x76268f,0x1900c4];
const O=F.map((m,i)=>{const a=i*Math.PI/4,o=new T.Group();o.position.set(Math.sin(a)*3.25,-3.25,Math.cos(a)*3.25);o.rotation.y=a;o.userData=i;G.add(o);
const w=0xfbf3e4;mesh(new T.BoxGeometry(.8,.65,.8),COL[i],o);mesh(new T.BoxGeometry(.83,.67,.15),w,o);mesh(new T.BoxGeometry(.15,.67,.83),w,o);
const lid=o.lid=new T.Group();lid.position.y=.4;o.add(lid);mesh(new T.BoxGeometry(.9,.18,.9),COL[i],lid);mesh(new T.BoxGeometry(.93,.2,.16),w,lid);mesh(new T.BoxGeometry(.16,.2,.93),w,lid);
[-1,1].forEach(k=>{const b=mesh(new T.TorusGeometry(.14,.05,8,20),w,lid);b.position.set(k*.13,.21,0);b.rotation.y=k*.5});
const img=new Image(),ph=o.ph=new T.Group();ph.visible=false;o.add(ph);
img.onload=()=>{const tx=new T.Texture(img);tx.minFilter=T.LinearFilter;tx.needsUpdate=true;const k=1.3/Math.max(img.width,img.height),pw=img.width*k,hh=img.height*k;
ph.add(new T.Mesh(new T.PlaneGeometry(pw+.12,hh+.12),new T.MeshBasicMaterial({color:w})));const f=new T.Mesh(new T.PlaneGeometry(pw,hh),new T.MeshBasicMaterial({map:tx}));f.position.z=.01;ph.add(f)};img.src=m.f;
return o});
const AZ=[0xab2fff,0xba8fff,0x941bbf,0xeedfff,0x2800e8],at=(y,a,e=.12)=>{const q=Math.max(...[[2.7,2.4,-1.5],[2.2,2.2,-.2],[1.7,2,1],[1.1,1.7,2.15]].map(([w,h,c])=>Math.abs(y-c)<=h/2?w*(c+h/2-y)/h:0))+e;return V(Math.sin(a)*q,y,Math.cos(a)*q)};
for(let i=0;i<48;i++){const m=mesh(new T.SphereGeometry(.1+(i%3)*.035,14,14),AZ[i%5],G,0x220633);m.material.flatShading=false;m.material.metalness=.35;m.material.roughness=.25;m.position.copy(at(-2.45+i*.108,i*2.4))}
[0,Math.PI].forEach((f,j)=>{const pts=[];for(let i=0;i<=120;i++){const u=i/120;pts.push(at(-2.4+u*4.9,u*19+f,.2))}mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts),300,.045,6),j?0xeedfff:0xa93dff,G,0x3d0a55)});
for(let i=0;i<16;i++){const m=mesh(new T.OctahedronGeometry(.16),i%2?0xba8fff:0xffffff,G,0x4d1a70);m.position.copy(at(-2.1+i*.28,i*3.7+1,.3));m.scale.y=1.5}
for(let i=0;i<10;i++){const b=new T.Group();b.position.copy(at(-1.9+i*.42,i*4.1+2,.25));b.lookAt(b.position.x*2,b.position.y,b.position.z*2);G.add(b);[-1,1].forEach(k=>{const c=mesh(new T.ConeGeometry(.11,.25,12),0xab2fff,b,0x3d0a55);c.position.x=k*.13;c.rotation.z=k*Math.PI/2});mesh(new T.SphereGeometry(.06,10,10),0xeedfff,b)}
const cat=new T.Group(),CR=0xf1e3c8,DK=0x3b2a22;cat.position.set(Math.sin(Math.PI/8)*3.3,-3.55,Math.cos(Math.PI/8)*3.3);cat.rotation.y=Math.PI/8;G.add(cat);
const part=(g,c,x,y,z,sx=1,sy=1,sz=1,p=cat,e=0)=>{const m=mesh(g,c,p,e);m.material.flatShading=false;m.position.set(x,y,z);m.scale.set(sx,sy,sz);return m},ball=r=>new T.SphereGeometry(r,24,18);
part(ball(.4),CR,0,.45,-.05,1,1.15,1);
[-1,1].forEach(k=>part(ball(.19),DK,k*.3,.18,-.05,.8,1,1.3));part(new T.CylinderGeometry(.08,.08,.5,12),DK,-.14,.28,.3);part(ball(.11),DK,-.14,.05,.36,1,.7,1.2);
const head=new T.Group();head.position.set(0,1.08,.12);cat.add(head);
part(ball(.36),CR,0,0,0,1.1,.95,1,head);part(ball(.24),DK,0,-.04,.19,1.05,.95,.8,head);
[-1,1].forEach(k=>{const ear=part(new T.ConeGeometry(.16,.34,4),DK,k*.24,.34,0,1,1,.6,head);ear.rotation.z=-k*.35;part(ball(.075),0x8d3fff,k*.11,.03,.37,1,1,.6,head,0x4c0b80);part(ball(.035),0x050505,k*.11,.03,.418,.5,1.3,.4,head)});
part(ball(.035),0xd98a94,0,-.08,.4,1.2,.8,.8,head);
[-1,1].forEach(k=>[-.02,.03].forEach(d=>{const w=part(new T.CylinderGeometry(.005,.005,.3,4),0xffffff,k*.24,-.11+d,.34,1,1,1,head);w.rotation.z=Math.PI/2+k*d*5}));
const tail=part(new T.TubeGeometry(new T.CatmullRomCurve3([V(0,.2,-.35),V(.45,.08,-.4),V(.65,.25,-.05),V(.6,.6,.05)]),30,.075,10),DK,0,0,0);
[-1,1].forEach(k=>{const b=part(new T.ConeGeometry(.09,.2,12),0xab2fff,k*.1,.78,.4);b.rotation.z=k*Math.PI/2});part(ball(.05),0xab2fff,0,.78,.42);
const fur=document.createElement("canvas");fur.width=fur.height=256;const fx=fur.getContext("2d");fx.fillStyle="#fff";fx.fillRect(0,0,256,256);
for(let i=0;i<2600;i++){const px=R()*256,py=R()*256,q=150+R()*105|0;fx.strokeStyle=`rgb(${q},${q},${q})`;fx.beginPath();fx.moveTo(px,py);fx.lineTo(px+R()*4-2,py+5+R()*7);fx.stroke()}
const ft=new T.CanvasTexture(fur);ft.wrapS=ft.wrapT=T.RepeatWrapping;ft.repeat.set(2,2);
const paw=new T.Group();paw.position.set(.15,.62,.24);cat.add(paw);part(new T.CylinderGeometry(.085,.08,.46,12),DK,0,-.23,0,1,1,1,paw);part(ball(.11),DK,0,-.48,.03,1,.8,1.15,paw);
cat.traverse(m=>{if(m.isMesh&&[CR,DK].includes(m.material.color.getHex())){m.material.map=ft;m.material.roughness=1}});
const yarn=new T.Group();cat.parent.add(yarn);const Y=new T.Group();yarn.add(Y);yarn.position.copy(cat.position);yarn.rotation.y=cat.rotation.y;
part(ball(.2),0x961de0,0,0,0,1,1,1,Y);for(let i=0;i<22;i++){const q=part(new T.TorusGeometry(.2,.018,6,32),i%2?0xa93dff:0xba8fff,0,0,0,1,1,1,Y);q.rotation.set(R()*3.14,R()*3.14,R()*3.14)}
const thread=new T.Line(new T.BufferGeometry().setFromPoints([V(0,0,0),V(0,0,0),V(0,0,0),V(0,0,0)]),new T.LineBasicMaterial({color:0xba8fff}));yarn.add(thread);
const toy=new T.Group();toy.position.copy(cat.position);toy.rotation.y=cat.rotation.y;G.add(toy);
const wire=(p,pts)=>p.add(new T.Line(new T.BufferGeometry().setFromPoints(pts),new T.LineBasicMaterial({color:0xc19fd8})));
wire(toy,[V(-.1,1.9,-.8),V(.3,1.6,-.35),V(.62,1.65,.1)]);const sw=new T.Group();sw.position.set(.62,1.65,.1);toy.add(sw);wire(sw,[V(0,0,0),V(0,-.85,0)]);
[[-.3,0x9f4aff],[-.58,0xffffff],[-.88,0x967fff]].forEach(([y,c])=>{const b=new T.Mesh(ball(.09),new T.MeshBasicMaterial({color:c}));b.position.y=y;b.scale.y=1.4;sw.add(b);L.push(b)});
const sn=new T.BufferGeometry(),sp=new Float32Array(900).map(()=>(R()-.5)*16);sn.setAttribute("position",new T.BufferAttribute(sp,3));S.add(new T.Points(sn,new T.PointsMaterial({color:0xffffff,size:.06,transparent:true,opacity:.8})));
const heart=new T.Shape();heart.moveTo(0,-.2);heart.bezierCurveTo(-.45,.1,-.2,.4,0,.15);heart.bezierCurveTo(.2,.4,.45,.1,0,-.2);
let busy=false;const H=[],seen=new Set();let start=0,rot=0,vel=.003,down=null,goal=null,px=0;
const G5={M:"101111111101101",R:"110101110101101",I:"111010010010111",B:"110101110101110",N:"101111111111101",A:"010101111101101",D:"110101101101110",E:"111100110100111",L:"100100100100111"};
[..."MARIBEL"].forEach((ch,i)=>{const l=document.createElement("span");[...G5[ch]].forEach((v,j)=>{const b=document.createElement("b");if(v==="1"){b.style.background=["#ab2fff","#ba8fff","#9c1bd8"][i%3];b.style.animationDelay=(.8+i*.18+(4-(j/3|0))*.07)+"s"}l.append(b)});nm.append(l)});
const count=()=>c.textContent=seen.size<F.length?`Gira el árbol y abre los regalos: ${seen.size} de ${F.length}`:"Ahora toca la estrella";count();
go.onclick=()=>{cover.classList.add("off");start=performance.now()};
function show(src,a,b){im.hidden=!src;if(src)im.src=src;t.textContent=a;x.textContent="";b.split(" ").forEach((w,i)=>{const s=document.createElement("span");s.textContent=w+" ";s.style.animationDelay=.3+i*.09+"s";x.append(s)});d.showModal()}
const ray=new T.Raycaster(),el=r.domElement;
el.onpointerdown=e=>{down=[e.clientX,e.clientY];px=e.clientX;goal=null;vel=0;el.setPointerCapture(e.pointerId)};
el.onpointermove=e=>{if(!down)return;vel=(e.clientX-px)*.008;rot+=vel;px=e.clientX};
el.onpointerup=e=>{if(!down)return;const tap=Math.hypot(e.clientX-down[0],e.clientY-down[1])<8;down=null;if(!tap)return;
ray.setFromCamera({x:e.clientX/innerWidth*2-1,y:1-e.clientY/innerHeight*2},cam);
const hit=ray.intersectObjects(G.children,true)[0];if(!hit)return;let o=hit.object;
if(o===star){if(seen.size===F.length){for(let i=0;i<90;i++){const h=new T.Mesh(new T.ShapeGeometry(sh),new T.MeshBasicMaterial({color:i%2?0xff5d73:0xffd45c,side:2}));h.position.set(0,3.3,0);h.v=V(R()-.5,R()*.5,R()-.5).multiplyScalar(.2);S.add(h);H.push(h)}setTimeout(()=>show("","Para ti, Maribel",CARTA),1600)}return}
while(o.parent&&o.parent!==G)o=o.parent;if(o===cat){cat.t0=performance.now();return}if(!O.includes(o)||busy)return;const i=o.userData,a=-i*Math.PI/4;
goal=rot+Math.atan2(Math.sin(a-rot),Math.cos(a-rot));vel=0;busy=true;setTimeout(()=>{o.t0=performance.now();o.ph.visible=true},550);
setTimeout(()=>{seen.add(i);count();show(F[i].f,F[i].t,F[i].x);busy=false},2200)};
const back=k=>k<=0?0:k>=1?1:1+2.7*(k-1)**3+1.7*(k-1)**2;
function loop(n){requestAnimationFrame(loop);const s=start?(n-start)/1000:0;
if(goal!==null)rot+=(goal-rot)*.08;else if(!down&&!d.open){rot+=vel;vel+=(.003-vel)*.03}
G.rotation.y=rot;G.scale.setScalar(Math.max(.001,back(s/1.8)));
G.updateMatrixWorld();O.forEach((o,i)=>{o.scale.setScalar(Math.max(.001,back((s-1.4-i*.18)/.8)));
if(!o.t0){o.position.y=-3.25+(seen.has(i)?0:Math.max(0,Math.sin(n/350+i*1.7))*.12);return}
const k=Math.min(1,(n-o.t0)/1400),e=back(k);o.lid.position.set(-.6*k,.4+Math.sin(k*2.4)*1.6,-.5*k);o.lid.rotation.set(-k*2.2,0,k*1.3);
o.ph.position.set(0,.2+e*2.1,e*.9);o.ph.scale.setScalar(Math.max(.01,e));o.ph.rotation.y=(1-k)*6.28;o.ph.visible=!seen.has(i)});
L.forEach((m,i)=>m.scale.setScalar(1+.6*Math.sin(n/300+i)));
if(seen.size===F.length){star.material.color.set(0xffd45c);star.material.emissive.set(0xaa7700);star.rotation.y=Math.sin(n/500)*.5;star.scale.setScalar(1.15+.15*Math.sin(n/200))}
for(let i=1;i<900;i+=3){sp[i]-=.012;if(sp[i]<-8)sp[i]=8}sn.attributes.position.needsUpdate=true;
H.forEach(h=>{h.v.y-=.0025;h.v.multiplyScalar(.985);h.position.add(h.v);h.rotation.y+=.08;if(h.position.y<-9)h.visible=false});
const j=cat.t0?(n-cat.t0)/700:1;cat.position.y=-3.55+(j<1?Math.sin(j*Math.PI)*.8:0);head.rotation.z=Math.sin(n/900)*.15;tail.rotation.y=Math.sin(n/500)*.12;
const u=(n/1000)%8,sm=(a,b)=>{const k=Math.max(0,Math.min(1,Math.min(u-a,b-u)/.6));return k*k*(3-2*k)};
const yw=sm(0,4),lw=sm(4,8),tap=Math.sin(n/160);
paw.rotation.x=yw*(-.75-.35*tap)+lw*(-2.1-.25*tap);paw.rotation.z=lw*(.55+.25*tap);
const bx=.15+Math.sin(n/420)*.42*yw,bz=.78+Math.cos(n/420)*.1*yw;Y.position.set(bx,.2,bz);Y.rotation.z=-bx*5;
const tp=thread.geometry.attributes.position;[[bx,.05,bz],[bx-.35,.02,bz+.2],[-.45,.02,.6],[-.14,.06,.45]].forEach((p,i)=>tp.setXYZ(i,...p));tp.needsUpdate=true;
sw.rotation.z=Math.sin(n/600)*.08+lw*Math.sin(n/160-.8)*.45;head.rotation.x=yw*.22-lw*.2;head.rotation.y=lw*.45+yw*Math.sin(n/420)*.3;
r.render(S,cam)}
requestAnimationFrame(loop);
