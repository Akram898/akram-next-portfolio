// Cairo, a moving miniature. Unit scale is about one metre. Forward is -Z.
const T=THREE, PI=Math.PI, tau=2*PI, {sin,cos,pow}=Math, V=(...a)=>new T.Vector3(...a),
cl=x=>Math.max(0,Math.min(1,x)), smooth=x=>cl(x)**2*(3-2*cl(x)),step=(a,b,x)=>smooth((x-a)/(b-a)), mix=(a,b,x)=>a+x*(b-a)
const loadImage=src=>new Promise((res,rej)=>{let i=new Image;i.onload=()=>res(i);i.onerror=()=>rej(src);i.src=src})
const cv=(w,h)=>Object.assign(document.createElement('canvas'),{width:w,height:h})
async function buildCity(width=1080){
let seed=209, rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296),pick=a=>a[Math.floor(rand()*a.length)]
let scene=new T.Scene(),cam=new T.PerspectiveCamera(55,9/16,.035,290),gl=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true})
gl.setSize(width,width*16/9);gl.shadowMap.enabled=true;gl.shadowMap.type=T.PCFSoftShadowMap
scene.fog=new T.FogExp2(0xffb278,.015)
let sky=new T.HemisphereLight(0xfff1df,0xf2996b,1.78),sun=new T.DirectionalLight(0xffdab0,2.3)
sun.castShadow=true;Object.assign(sun.shadow.camera,{left:-21,right:21,bottom:-24,top:24,near:1,far:105})
sun.shadow.mapSize.set(2048,2048);sun.shadow.normalBias=.021;sun.shadow.bias=-.00019
scene.add(sky,sun,sun.target)
let sm=new T.ShaderMaterial({side:T.BackSide,depthWrite:false,uniforms:{night:{value:0},dir:{value:V()}},
vertexShader:'varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
fragmentShader:`varying vec3 v;uniform float night;uniform vec3 dir;
void main(){vec3 a=normalize(v);float h=max(0.,a.y);float u=length(a-dir);float twilight=sin(night*3.14159);
vec3 col=mix(vec3(1.,.68,.36),vec3(.09,.54,.83),smoothstep(0.,.57,h));
col=mix(col,mix(vec3(1.,.31,.13),vec3(.27,.055,.52),smoothstep(0.,.44,h)),twilight);
col=mix(col,mix(vec3(.23,.095,.41),vec3(.008,.014,.095),smoothstep(0.,.44,h)),night*night);
col+=vec3(1.,.63,.28)*(.40*exp(-u*4.5)+.56*exp(-u*11.)+1.42*(1.-smoothstep(.064,.066,u)))*(1.-night*night);
vec2 st=vec2(atan(a.x,a.z),asin(a.y))*160.;float n=fract(sin(dot(floor(st),vec2(77.3,13.9)))*1753.);
col+=night*smoothstep(.04,.22,h)*step(.987,n)*(1.-smoothstep(.04,.22,length(fract(st)-.5)))*.8;
gl_FragColor=vec4(col,1.);
#include <colorspace_fragment>
}`})
let dome=new T.Mesh(new T.SphereGeometry(220,48,32),sm);scene.add(dome)
let mats={},geos={},staticRoot=new T.Group();scene.add(staticRoot)
function mat(c){return typeof c=='object'?c:(mats[c]??=new T.MeshStandardMaterial({color:c,roughness:.66}))}
function basic(c){return new T.MeshBasicMaterial({color:c})}
function obj(p,g,c,x,y,z){let m=new T.Mesh(g,mat(c));p.add(m);m.position.set(x,y,z);m.receiveShadow=!m.material.isMeshBasicMaterial;m.castShadow=m.receiveShadow;return m}
function group(p,x=0,y=0,z=0){let g=new T.Group;p.add(g);g.position.set(x,y,z);return g}
function box(p,c,x,y,z,w,h,d){let o=obj(p,geos.b??=new T.BoxGeometry(),c,x,y,z);o.scale.set(w,h,d);return o}
function cyl(p,c,x,y,z,r,h,r2=r,n=16){let k=[r2/r,n].join(':'),o=obj(p,geos[k]??=new T.CylinderGeometry(r2/r,1,1,n),c,x,y,z);o.scale.set(r,h,r);return o}
function ball(p,c,x,y,z,w,h=w,d=w){let o=obj(p,geos.s??=new T.SphereGeometry(1,24,16),c,x,y,z);o.scale.set(w,h,d);return o}
function rod(p,c,a,b,r){let A=V(...a),B=V(...b),o=cyl(p,c,...A.clone().lerp(B,.5).toArray(),r,A.distanceTo(B),r,8);o.quaternion.setFromUnitVectors(V(0,1,0),B.sub(A).normalize());return o}
function round(p,c,x,y,z,w,h,d,r){let s=new T.Shape(),a=w/2-r,b=h/2-r;s.moveTo(-a,-b);s.lineTo(a,-b);s.lineTo(a,b);s.lineTo(-a,b);s.closePath()
let g=new T.ExtrudeGeometry(s,{depth:d-2*r,bevelSize:r,bevelThickness:r,bevelSegments:5});g.center();return obj(p,g,c,x,y,z)}
function texture(c){let t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t}
function print(p,img,x,y,z,w,h){return obj(p,new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:texture(img),transparent:true}),x,y,z)}
function label(str,bg,fg,w=512,h=144,sz=100){let c=cv(w,h),q=c.getContext('2d');q.fillStyle=bg;q.fillRect(0,0,w,h);q.fillStyle=fg;q.font='900 '+sz+'px Outfit';q.textBaseline='middle';q.textAlign='center';q.fillText(str,w/2,h*.51,w*.94);return c}
let glowMap=cv(128,128),q=glowMap.getContext('2d'),gr=q.createRadialGradient(64,64,0,64,64,64)
for(let [s,a] of [[0,1],[.12,.48],[.4,.17],[1,0]])gr.addColorStop(s,'rgba(255,255,255,'+a+')');q.fillStyle=gr;q.fillRect(0,0,128,128)
let soft=texture(glowMap),flares=[]
function halo(p,x,y,z,col,size,a=1){let o=new T.Sprite(new T.SpriteMaterial({map:soft,color:col,transparent:true,depthWrite:false,blending:T.AdditiveBlending}));p.add(o);o.position.set(x,y,z);o.scale.set(size,size,1);flares.push([o,a]);return o}
let W=staticRoot,cream=0xffdfa1,steel=0x18304a,ink=0x101427,rose=0xf15c48,blue=0x087789,brass=0xeb9a32,gold=0xffad05,lamp=basic(0xffefa3),windows=[basic(0xffce76),basic(0xfff0b5),basic(0x60efff)],water=mat(0x138caa),road=mat(0x525069)
box(W,road,0,-.16,0,7,.32,175)
for(let k=-85;k<=85;k+=3.5){box(W,cream,0,.004,k,.084,.01,1.7)}
for(let s of [-1,1]){
box(W,cream,s*3.23,.004,0,.075,.01,175);box(W,0xd6a384,s*4.65,.06,0,2.45,.16,175)
for(let k=-87;k<=87;k++){box(W,k%2?cream:ink,s*3.46,.082,k,.19,.16,.995)}
}
box(W,water,-30,-.96,0,51,.3,200);box(W,0xe5aa70,-72,-1,0,49,1,200)
for(let i=0;i<1000;i++){box(W,pick([0x56c5c4,0x237c9e,0x1483a0,0x7ac7c9]),-6-rand()*42,-.8,-90+rand()*180,.3+rand()*2,.014,.05+rand()*.18)}
for(let j=0;j<5;j++){let h=[17,11,8,14,6][j],z=[40,14,-7,-36,-59][j];cyl(W,0xf6ac58,-60, h/2-.6,z,h, h,.008,4).rotation.y=.75}
for(let i=-86;i<=86;i+=3){cyl(W,steel,-5.4,.56,i,.055,.92);ball(W,brass,-5.4,1.05,i,.095)}
for(let y of [.5,1])box(W,steel,-5.4,y,0,.06,.06,175)
function palm(x,z,H){
 let p=group(W,x,.15,z);cyl(p,0x984933,0,H/2,0,.17,H,.095,9)
 for(let j=0;j<9;j++){
 let b=group(p,0,H,0);b.rotation.y=j*2.4;b.rotation.x=rand()*.9-.48
 let c=pick([0x117568,0x1e8663,0x329151,0x46693c])
 for(let k=0;k<5;k++){let d=k*.42;let l=ball(b,c,0,d*.54-d*d*.48,d+.18,.055+.19*sin((k+.2)*PI/5),.053,.35);l.rotation.x=Math.atan(d-.34)}
 }for(let i=-1;i<=1;i++)ball(p,0x9b5e22,i*.16,H-.1,.14,.14)
}
let pools=[]
for(let i=-77;i<78;i+=8){
 if(i%16!==3&&Math.abs(i+59)>9)palm(-4.87,i===-21?-24.4:i+1,4.5+rand()*2)
 for(let s of [-1,1]){
 let x=s*3.94,z=i+(s==1?4:i===-21?3:0);if(s===-1&&z<=-43&&z>=-58)continue
 cyl(W,steel,x,2.02,z,.074,4,.05);cyl(W,brass,x,.42,z,.146,.62,.096)
 rod(W,steel,[x,3.89,z],[x-s*.9,4.26,z],.054)
 cyl(W,steel,x-s*.9,4.16,z,.32,.22,.105);ball(W,lamp,x-s*.9,4.05,z,.22,.09,.22)
 halo(scene,x-s*.9,3.99,z,0xffa345,2.65,1.55)
 let pool=obj(scene,new T.PlaneGeometry(5.7,7.8),new T.MeshBasicMaterial({map:soft,color:0xff8844,transparent:true,depthWrite:false,blending:T.AdditiveBlending}),x-s*1.34,.025,z);pool.rotation.x=-PI/2;pools.push(pool)
 }}
let houses=[0xeeb080,0xd17559,0xd78c66,0xffcf8d,0x44a1a0,0xd99571]
for(let z=-83;z<=75;z+=5.4){
 let n=2+Math.floor(rand()*5),h=n*2.4+3,wall=pick(houses),awning=pick([rose,blue,brass])
 box(W,wall,9.08,h/2,z,6,h,5.34);box(W,cream,9.08,h,z,6.35,.25,5.56);box(W,wall,8,h+.58,z,2.4,1,2.8)
 cyl(W,steel,8.4,h+1.6,z,.57,1.25);rod(W,steel,[6.3,h,z+1],[6.3,h+2.8,z+1],.026)
 for(let y=1;y<=n;y++){
 let a=y*2.4+1.85
 for(let b of [-1.65,0,1.65]){
 box(W,cream,6.05,a,z+b,.16,1.7,1.14);box(W,rand()<.54?pick(windows):steel,5.95,a,z+b,.1,1.48,.98)
 for(let d of [-1,1])box(W,blue,5.88,a,z+b+d*.57,.14,1.47,.21)
 box(W,steel,5.88,a,z+b,.07,.07,1)
 }
 box(W,cream,5.72,a-.84,z,.9,.15,4.8);box(W,steel,5.33,a-.34,z,.058,.066,4.75)
 for(let k=-7;k<=7;k++)box(W,steel,5.33,a-.59,z+k*.33,.038,.5,.037)
 }
 box(W,steel,6,1.25,z,.3,2.4,4.7)
 for(let i=0;i<11;i++){box(W,i%2?cream:awning,5.47,2.44,z+(i-5)*.443,1.3,.14,.445).rotation.z=.33;box(W,i%2?cream:awning,4.88,2.11,z+(i-5)*.443,.06,.27,.445)}
 for(let k=-1;k<=1;k++){box(W,0x9e4629,5.48,.5,z+k*1.15,.83,.67,1.06)
 let fruit=pick([0xf6581f,0xf8ae15,0x9ac52f]);for(let r=0;r<5;r++)ball(W,fruit,5.27,.84,z+k*1.15+.2*(r-2),.136)}
}
for(let i=0;i<80;i++){let h=1.2+rand()**2*5;box(W,pick(houses),-47,h/2-.52,rand()*180-90,4,h,2+rand()*4)}
function mosque(x,z,s){
 let p=group(W,x,0,z);p.scale.setScalar(s)
 box(p,cream,0,2.6,0,7,5.2,8);ball(p,blue,0,5.2,0,3,3.2,3)
 for(let d of [-1,1]){let b=group(p,0,0,d*4.6);cyl(b,cream,0,6,0,.74,12,.49);for(let a of [7,10,11.8])cyl(b,brass,0,a,0,.95,.43);cyl(b,blue,0,13.48,0,.7,3,0);ball(b,brass,0,15,0,.19)}
}
mosque(-44,4,.88);mosque(-41,-27,.91);mosque(-44,65,1.15);mosque(-13,-79,1.3)
let boats=[]
for(let i=0;i<16;i++){
 let b=group(scene,-9-rand()*25,-.75,i*10-79);boats.push([b,b.position.z])
 ball(b,pick([rose,blue,cream]),0,0,0,.68,.44,2.84);cyl(b,0x8d5030,0,2.64,0,.054,5.7)
 let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute([0,.7,-2.06,0,5.9,1.7,.34,2,0,0,.7,2,0,.7,-2.06,.34,2,0,0,5.9,1.7,0,.7,2,.34,2,0],3))
 obj(b,g,new T.MeshBasicMaterial({color:0xffe1a6,side:T.DoubleSide}),0,0,0);rod(b,brass,[0,.48,-2.28],[0,6,1.74],.042)
}
for(let i=0;i<3;i++){
 let z=16-i*6
 for(let j=0;j<20;j++){let a=j/20,b=(j+1)/20,u=[-4+a*9,6.1-sin(PI*a)*1.4,z],v=[-4+b*9,6.1-sin(PI*b)*1.4,z];rod(W,ink,u,v,.017).userData.wire=true
 let c=pick([0xfd5551,0x00eee3,0xffb638])
 cyl(W,basic(c),u[0],u[1]-.19,z,.008,.38,.16,3);halo(scene,u[0],u[1]-.11,z,c,.86,.51)}
}
let batches={},right=[],rightParts=new T.Group();scene.add(rightParts)
staticRoot.updateMatrixWorld()
staticRoot.traverse(o=>{if(!o.isMesh)return;let outside=o.userData.wire||o.matrixWorld.elements[12]>2.9&&o.matrixWorld.elements[13]>0.3||o.material.isMeshBasicMaterial&&o.geometry.type==="CylinderGeometry"&&o.position.y>4.1;let id=Number(outside)+'_'+o.geometry.id+'_'+o.material.id;(batches[id]??=[]).push(o)})
for(let a of Object.values(batches)){
 let m=new T.InstancedMesh(a[0].geometry,a[0].material,a.length);a.forEach((o,i)=>m.setMatrixAt(i,o.matrixWorld));m.castShadow=m.receiveShadow=a[0].castShadow;;(a[0].userData.wire||a[0].matrixWorld.elements[12]>2.9&&a[0].matrixWorld.elements[13]>.3||a[0].material.isMeshBasicMaterial&&a[0].geometry.type==="CylinderGeometry"&&a[0].position.y>4.1?rightParts:scene).add(m)
}
scene.remove(staticRoot)

// Tuk-Tuk Rush, rebuilt with an open cab, working instruments and trim.
let tuk=group(scene,-1.4),body=group(tuk),wheels=[],yellow=new T.MeshStandardMaterial({color:0xffb300,roughness:.29}),tire=0x11101a
let ao=obj(tuk,new T.PlaneGeometry(4.8,5.7),new T.MeshBasicMaterial({map:soft,color:0x170821,transparent:true,opacity:.93,depthWrite:false}),0,.042,0);ao.rotation.x=-PI/2
for(let s of [-1,0,1]){
 let b=group(tuk,s*.78,.332,s?.74:-1.035);wheels.push(b)
 for(let [r,w,col] of [[.332,.228,tire],[.213,.24,cream],[.167,.253,steel],[.081,.28,brass]]){
 cyl(b,col,0,0,0,r,w,r,32).rotation.z=PI/2}
 for(let k=0;k<6;k++)cyl(b,cream,0,.123*sin(k*PI/3),.123*cos(k*PI/3),.021,.264).rotation.z=PI/2
}
round(body,ink,0,.493,0,1.58,.26,2.26,.1)
round(body,yellow,0,.923,.655,1.65,.895,1.03,.115)
round(body,steel,0,1.8,1.052,1.602,.98,.208,.088)
round(body,0x5daeb9,0,1.82,1.157,1.1,.47,.08,.03)
round(body,ink,0,2.302,.03,1.804,.205,2.542,.09)
round(body,yellow,0,2.405,.03,1.866,.17,2.585,.078)
round(body,yellow,0,1.014,-.9,1.56,.857,.63,.195)
round(body,ink,0,1.316,-.913,1.57,.147,.705,.062)
round(body,steel,0,1.001,-.68,1.39,.73,.38,.077)
round(body,ink,0,.744,.08,.72,.203,.72,.095)
round(body,0x943629,0,.974,.388,.66,.54,.139,.066)
round(body,ink,0,1.037,.674,1.47,.148,.41,.068)
round(body,brass,0,.871,-1.035,.42,.257,.76,.113)
for(let d of [-1,1]){
 round(body,ink,d*.786,.691,.746,.34,.164,.843,.07)
 for(let z of [-.17,.3])rod(body,brass,[d*.79,.5,z],[d*.79,2.24,z],.033)
 rod(body,steel,[d*.723,1.34,-1.174],[d*.723,2.255,-.98],.053)
 rod(body,steel,[d*.711,1.34,-1.1],[d*1,1.72,-1.1],.026)
 ball(body,ink,d*1,1.72,-1.1,.117,.171,.053);ball(body,0x6fb8cf,d*1,1.72,-1.07,.091,.136,.048)
 round(body,0xec342b,d*.587,.945,1.17,.228,.187,.086,.04)
 ball(body,0xf85b16,d*.534,1.07,-1.222,.093,.057,.037)
 for(let y of [.754,.811])box(body,blue,d*.827,y,.696,.023,.035,.725)
 rod(body,steel,[d*.225,.32,-1.05],[d*.225,.948,-.996],.036)
}
for(let i=0;i<4;i++)box(body,ink,0,.922+i*.076,1.18,.65,.031,.015)
print(body,label('CAIRO  63','#fff3c1','#0e1832'),0,.729,1.178,.61,.16)
for(let s of [-1,1]){
 for(let i=0;i<4;i++)box(body,ink,s*.827,1.04+i*.064,.915,.015,.021,.27)
 box(body,cream,s*.831,.94,.747,.015,.032,.66)
 box(body,ink,s*.831,.89,.747,.015,.049,.66)
 box(body,brass,s*.831,.85,.747,.015,.029,.66)
 box(body,ink,s*.787,1.04,-.876,.02,.048,.34)
}
let sign=print(body,label('CAIRO','#17253c','#ffca38',400,100,95),0,2.31,-1.253,1.14,.277);sign.rotation.y=PI
for(let [r,z,c] of [[.243,-1.23,ink],[.198,-1.267,brass],[.166,-1.31,basic(0xfffacd)]])cyl(body,c,0,1.091,z,r,.08,r,32).rotation.x=PI/2
halo(body,0,1.1,-1.38,0xffb53d,2.16,1.4)
for(let j=-6;j<7;j++){let x=j*.111;cyl(body,pick([blue,rose,brass]),x,2.167,-1.06,.049,.144,.014,8);ball(body,cream,x,2.09,-1.06,.022)}
let mirror=round(body,ink,0,2.146,-.956,.32,.15,.074,.032)
round(body,0x377393,0,2.146,-.906,.302,.12,.046,.02)
rod(body,steel,[0,2.25,-.956],[0,2.06,-.956],.017)
let dash=group(body,0,1.38,-.61)
for(let d of [-1,1]){rod(dash,ink,[0,-.12,.08],[d*.47,.022,.19],.034);rod(dash,0x511d31,[d*.28,.022,.19],[d*.57,.022,.19],.049)}
function dial(x,r){
 let c=cv(256,256),q=c.getContext('2d');q.translate(128,128);q.fillStyle='#0b1431';q.beginPath();q.arc(0,0,127,0,tau);q.fill()
 for(let j=0;j<=30;j++){q.save();q.rotate(-2.2+4.4*j/30);q.fillStyle=j>24?'#ff5944':'#08ffea';q.fillRect(-2,-113,j%5?4:8,j%5?10:21);q.restore()}
 q.fillStyle='#fcf3ce';q.font='800 68px Outfit';q.textAlign='center';q.fillText(x?(x>0?'E':'C'):'32',0,14);q.font='700 25px Outfit';q.fillText(x?(x>0?'FUEL':'TEMP'):'km/h',0,53)
 cyl(dash,brass,x,.017,.069,r*1.13,.083,r*1.13,40).rotation.x=PI/2;print(dash,c,x,.017,.113,r*2,r*2)
}
dial(0,.123);dial(.219,.067);dial(-.219,.067)
let board=group(scene,-1.4,5.6,-58),poster=await loadImage('st_8_shh.png')
box(board,steel,0,0,-.226,8.94,5.78,.416)
for(let s of [-1,1]){
 box(board,basic(0xffb512),0,s*2.8,.02,8.85,.065,.058)
 box(board,basic(0xffb512),s*4.36,0,.02,.068,5.65,.058)
 box(board,steel,s*3.88,-3.84,-.278,.25,4,.28)
}
let ad=cv(1024,1024),a=ad.getContext('2d'),bg=a.createLinearGradient(0,0,1024,1024);bg.addColorStop(0,'#1c2353');bg.addColorStop(1,'#5623c7');a.fillStyle=bg;a.fillRect(0,0,1024,1024)
a.fillStyle='#2efae3';a.beginPath();a.arc(517,528,421,0,tau);a.fill()
a.drawImage(poster,98,4,852,1130);a.fillStyle='#111331';a.fillRect(0,880,1024,144);a.fillStyle='#fff';a.font='900 94px Outfit';a.textAlign='center';a.fillText('@theakram.ai',512,982)
print(board,ad,-1.59,0,.035,5.35,5.35)
let screen=print(board,label('63','#021233','#ffd03c'),2.73,0,.05,3,16/3)
let fixed=new T.PointLight(0xffce7a,6,5);body.add(fixed);fixed.position.set(0,2,-2.31)
let rim=new T.DirectionalLight(0xb9edff,.85);rim.position.set(3,5,-5);scene.add(rim)
let headlights=new T.SpotLight(0xffe892,70,17,.48,.8,1.44);body.add(headlights,headlights.target);headlights.position.set(0,1.12,-1.4);headlights.target.position.set(0,-.18,-7)
function draw(t,mode,night,z,progress=0,screenImage){
 tuk.position.z=z;body.position.y=.012*sin(t*15)+.007*cos(t*26);body.rotation.z=.012*sin(t*3.2)
 for(let w of wheels)w.rotation.x=z/.332
 boats.forEach(([o,k],i)=>{o.position.z=k+sin(t*.126+i)*4;o.rotation.z=.064*sin(t*1.7+i)})
 let x=tuk.position.x
 rightParts.visible=!['hero','high','side'].includes(mode)
 for(let [o] of flares)o.visible=rightParts.visible||o.position.x<2.9&&o.position.y<4.1
 let pos=(a,b,c,dx,dy,dz,f=55)=>{cam.position.set(a,b,c);cam.lookAt(dx,dy,dz);cam.fov=f;cam.updateProjectionMatrix()}
 if(mode==='hero'){
 let u=progress,ang=.73+u*.85,dist=7.2+2*u
 pos(x+sin(ang)*dist,1.73+1.12*u,z-cos(ang)*dist,x,1.64+u*.29,z,52)}
 if(mode==='high'){let u=progress;pos(x+10+u*4,20-12*u,z+9,x-2,0,z-2,53)}
 if(mode==='side'){let u=progress;pos(x+7.58,1.84+u*.44,z+1.47*u,x,1.76,z,58)}
 if(mode==='back'){let u=progress;pos(x+1.5-1.2*u,3.82-u,z+6.7,x+.48,1.28,z-1.52,58)}
 if(mode==='cab'){
 let u=step(36.51,38.85,t),v=step(38.98,42,t)
 let distance=mix(16.6,16/6/Math.tan(26*PI/180),v)
 let from=V(x,1.793+.007*sin(16*t),z+.253),to=V(x+2.73*v,mix(4.72,5.6,v),-57.95+distance)
 from.lerp(to,u);cam.position.copy(from)
 cam.lookAt(x+2.73*v,mix(1.32,5.6,u),-58);cam.fov=mix(74,52,u);cam.updateProjectionMatrix()
 }
 if(mode==='driver'){pos(x,1.75+.006*sin(t*12),z+.13,x,1.75,z-16,78)}
 let show=mode==='cab'||mode==='driver'
 board.visible=show;board.position.z=-58
 if(show&&screenImage){let map=screen.material.map;map.image=screenImage;map.needsUpdate=true}
 if(mode==='cab'&&t>=36.5)body.visible=false;else body.visible=true
 let k=night,n=step(.57,.95,k),s=step(.34,1,k)
 sky.color.set(0xfff2ea).lerp(new T.Color(0xb7bfff),s);sky.groundColor.set(0xffb381).lerp(new T.Color(0xff6a83),s);sky.intensity=1.66-.86*s
 sun.color.set(0xffdfaf).lerp(new T.Color(0xff632d),step(.16,.77,k));sun.intensity=2.56*(1-s)
 sun.position.set(-23,19-13*k,z-13);sun.target.position.set(0,0,z)
 rim.intensity=.85+1.09*s;fixed.intensity=.46+n*1.3;headlights.intensity=n*60
 scene.fog.color.set(0xffc886).lerp(new T.Color(0xfc605a),sin(k*PI)).lerp(new T.Color(0x25194e),s)
 scene.fog.density=.013+.006*s
 dome.position.copy(cam.position);sm.uniforms.night.value=k
 let direction=mode==='side'?V(-1,.32-k*.48,-.062):V(-1,.245,.58)
 sm.uniforms.dir.value.copy(direction.normalize())
 windows.forEach((m,i)=>m.color.set(0x354065).lerp(new T.Color([0xffb13e,0xffdb77,0x23e6fc][i]),n))
 lamp.color.set(0xffdda1).lerp(new T.Color(0xffffb7),n)
 for(let [o,f] of flares)o.material.opacity=f*(.067+.933*n)
 for(let p of pools)p.material.opacity=n*.76
 gl.render(scene,cam)
 return gl.domElement
}
return {draw,gl,cam}
}
