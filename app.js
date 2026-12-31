const $=i=>document.getElementById(i),show=i=>document.querySelectorAll('.s').forEach(s=>s.classList.toggle('on',s.id==i));
const fx=$('fx'),g=fx.getContext('2d'),R=(a,b)=>a+Math.random()*(b-a);
function rain(ms,confetti,done){const d=Math.min(devicePixelRatio,1.5),W=fx.width=innerWidth*d,H=fx.height=innerHeight*d;fx.style.opacity=1;
const P=[...Array(confetti?60:75)].map((_,i)=>({x:R(0,W),y:R(-H,0),z:R(.4,1.3),a:R(0,6),w:i%15==7?['بحبك','يا لولا','♥'][i%3]:0,c:confetti?['#D9A0B4','#CED0D6','#F6DCE4'][i%3]:['#8e2c4b','#b8486a','#D9A0B4'][i%3]}));
let t0,last;requestAnimationFrame(function f(t){t0??=t;const dt=Math.min(t-(last??t),50)/1000;last=t;g.clearRect(0,0,W,H);
for(const p of P){p.y+=H*.36*p.z*dt;p.x+=Math.sin(t/900+p.a)*30*d*dt;p.a+=dt*1.6;const s=13*d*p.z;g.save();g.translate(p.x,p.y);g.globalAlpha=Math.min(1,p.z);
if(p.w){g.fillStyle='#F6DCE4';g.shadowColor='#D9A0B4';g.shadowBlur=12;g.font=`${s*1.6}px Amiri`;g.fillText(p.w,0,0)}else{g.rotate(Math.sin(p.a)*1.2);g.scale(Math.cos(p.a*1.3)*.5+.6,1);const q=g.createLinearGradient(-s,-s,s,s);q.addColorStop(0,p.c);q.addColorStop(1,'#4d1730');g.fillStyle=confetti?p.c:q;g.beginPath();g.moveTo(0,s);g.bezierCurveTo(-s*1.4,s*.2,-s,-s*1.2,0,-s*.7);g.bezierCurveTo(s,-s*1.2,s*1.4,s*.2,0,s);g.fill()}g.restore()}
if(t-t0<ms)requestAnimationFrame(f);else{fx.style.opacity=0;done&&done();setTimeout(()=>g.clearRect(0,0,W,H),1100)}})}
$('go').onclick=()=>{$('go').hidden=true;$('t1').textContent='بحبك يا لولا ❤️';$('t2').textContent='Every new year begins with you.';rain(5000,false,()=>{show('s2');cake()})};

let flames=[],left=3,running=false;
function out(i){const f=flames[i];if(!f||f.off)return;f.off=true;f.t=performance.now();left--;$('count').textContent=left+(left==1?' candle lit':' candles lit');
if(!left){$('blow').hidden=true;rain(3000,true);$('msg').innerHTML='<h2>Make a wish, my beautiful Lola. ❤️</h2>';setTimeout(()=>{$('msg').innerHTML='<h2>HAPPY BIRTHDAY, LOLA!</h2><p>01.01.2027</p>';$('open').hidden=false},2800)}}
$('blow').onclick=()=>out(flames.findIndex(f=>!f.off));
$('open').onclick=()=>{running=false;show('s3')};
$('env').onclick=()=>{$('env').classList.add('open');$('env').disabled=true;setTimeout(()=>{$('env').hidden=true;$('paper').hidden=false},1900)};

function cake(){let r;try{r=new THREE.WebGLRenderer({antialias:true,alpha:true})}catch(e){flames=[{},{},{}];$('stage').textContent='🎂';return}
const T=THREE,box=$('stage'),sc=new T.Scene,cam=new T.PerspectiveCamera(32,1,.1,100),all=new T.Group;sc.add(all);box.append(r.domElement);
r.setPixelRatio(Math.min(devicePixelRatio,1.7));r.shadowMap.enabled=true;r.shadowMap.type=T.PCFSoftShadowMap;r.outputEncoding=T.sRGBEncoding;
sc.add(new T.HemisphereLight(0xf6dce4,0x221622,.45));const key=new T.DirectionalLight(0xfff0e6,.6);key.position.set(3,7,4);key.castShadow=true;key.shadow.mapSize.set(1024,1024);key.shadow.bias=-.001;sc.add(key);
const rim=new T.DirectionalLight(0xced0d6,.35);rim.position.set(-5,3,-4);sc.add(rim);
const M=(c,ro=.65,me=0)=>new T.MeshStandardMaterial({color:new T.Color(c).convertSRGBToLinear(),roughness:ro,metalness:me});
const ivory=M('#eeddc9'),blush=M('#e2aebd'),wine=M('#692C43',.45),silver=M('#CED0D6',.28,.75),red=M('#9c1f3c',.4),leaf=M('#48694a');
const add=(geo,m,x=0,y=0,z=0,p=all)=>{const o=new T.Mesh(geo,m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;p.add(o);return o};
const lathe=pts=>new T.LatheGeometry(pts.map(p=>new T.Vector2(...p)),64);
add(lathe([[0,0],[.95,0],[.9,.08],[.25,.2],[.18,.55],[.4,.68],[1.9,.72],[2,.82],[0,.82]]),silver);
const tier=(rad,y,h,m)=>{const geo=lathe([[0,0],[rad-.03,0],[rad,.05],[rad,h-.12],[rad-.04,h-.03],[rad-.14,h],[0,h]]),p=geo.attributes.position;
for(let i=0;i<p.count;i++){const x=p.getX(i),z=p.getZ(i),k=1+.006*Math.sin(Math.atan2(z,x)*13+p.getY(i)*17);p.setX(i,x*k);p.setZ(i,z*k)}geo.computeVertexNormals();add(geo,m,0,y)};
tier(1.55,.82,.92,blush);tier(1.05,1.74,.8,ivory);
const ring=(n,rad,y,fn)=>{for(let i=0;i<n;i++){const a=i/n*Math.PI*2+(n==3?.5:0);fn(Math.cos(a)*rad,y,Math.sin(a)*rad,a,i)}};
// piped swirls
const swirl=new T.ConeGeometry(.11,.17,9,4),sp=swirl.attributes.position;for(let i=0;i<sp.count;i++){const x=sp.getX(i),y=sp.getY(i),z=sp.getZ(i),a=y*9,k=1+.25*Math.sin(Math.atan2(z,x)*5);sp.setXYZ(i,(x*Math.cos(a)-z*Math.sin(a))*k,y,(x*Math.sin(a)+z*Math.cos(a))*k)}swirl.computeVertexNormals();
ring(44,1.54,.89,(x,y,z)=>add(swirl,ivory,x,y,z));ring(34,.93,2.6,(x,y,z)=>add(swirl,blush,x,y,z));ring(32,1.06,1.81,(x,y,z)=>add(swirl,blush,x,y,z));
for(const[rad,y]of[[1.56,1.14],[1.06,2.03]])add(new T.TorusGeometry(rad,.055,8,80),wine,0,y).rotation.x=Math.PI/2;
// scalloped drapes and silver pearls
ring(14,1.555,1.62,(x,y,z,a)=>{const o=add(new T.TorusGeometry(.3,.028,6,20,Math.PI),wine,x,y,z);o.rotation.set(0,Math.PI/2-a,Math.PI);add(new T.SphereGeometry(.05,10,8),silver,Math.cos(a+.224)*1.57,y,Math.sin(a+.224)*1.57)});
const berry=lathe([[0,0],[.07,.03],[.12,.13],[.1,.2],[0,.22]]);
ring(9,1.3,1.73,(x,y,z,a,i)=>{if(i%3){add(berry,red,x,y,z);add(new T.ConeGeometry(.08,.04,6),leaf,x,y+.23,z)}else{ring(6,.09,0,(u,_,w)=>add(new T.SphereGeometry(.075,10,8),blush,x+u,y+.06,z+w).scale.y=.45);add(new T.SphereGeometry(.05,8,8),silver,x,y+.1,z)}});
ring(3,.45,2.54,(x,y,z,a,i)=>{add(new T.CylinderGeometry(.055,.055,.66,16),i==1?silver:wine,x,y+.33,z);add(new T.CylinderGeometry(.008,.008,.09,5),M('#221622'),x,y+.7,z);
const f=add(lathe([[0,0],[.055,.05],[.06,.1],[.025,.2],[0,.26]]),new T.MeshBasicMaterial({color:0xffc170}),x,y+.73,z);f.castShadow=false;
const halo=add(new T.SphereGeometry(.14,12,10),new T.MeshBasicMaterial({color:0xff9a50,transparent:true,opacity:.18,depthWrite:false,blending:T.AdditiveBlending}),x,y+.85,z);halo.castShadow=false;
const l=new T.PointLight(0xffa45c,.18,3.5,2);l.position.set(x,y+.95,z);all.add(l);
const smoke=add(new T.SphereGeometry(.07,10,8),new T.MeshBasicMaterial({color:0xced0d6,transparent:true,opacity:0,depthWrite:false}),x,y+.8,z);smoke.castShadow=false;
const hit=add(new T.SphereGeometry(.24),new T.MeshBasicMaterial({visible:false}),x,y+.65,z);hit.userData.i=i;flames[i]={f,halo,l,smoke,hit,y:y+.8}});
r.domElement.onclick=e=>{const b=r.domElement.getBoundingClientRect(),ray=new T.Raycaster;ray.setFromCamera({x:(e.clientX-b.left)/b.width*2-1,y:1-(e.clientY-b.top)/b.height*2},cam);const h=ray.intersectObjects(flames.map(c=>c.hit))[0];if(h)out(h.object.userData.i)};
const size=()=>{const w=box.clientWidth,h=box.clientHeight;if(!w||!h)return;r.setSize(w,h);cam.aspect=w/h;cam.updateProjectionMatrix()};new ResizeObserver(size).observe(box);size();
running=true;r.setAnimationLoop(t=>{if(!running){r.setAnimationLoop(null);return}
const d=Math.max(9.6,7.4/cam.aspect);cam.position.set(Math.sin(t/4000)*(left?.3:1.2),1.8+d*.34,d);cam.lookAt(0,1.75,0);
for(const c of flames){if(c.off){const k=(performance.now()-c.t)/1800;c.f.visible=c.halo.visible=false;c.l.intensity=0;c.smoke.position.y=c.y+k*.7;c.smoke.scale.setScalar(1+k*2);c.smoke.material.opacity=Math.max(0,.45*(1-k))}else{const n=Math.sin(t/70+c.y+c.f.position.x*9)*.08;c.f.scale.set(1,1+n,1);c.l.intensity=.18+n*.5}}r.render(sc,cam)})}
