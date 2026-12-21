const $=id=>document.getElementById(id),T=THREE,V=T.Vector3,scene=new T.Scene(),camera=new T.PerspectiveCamera(48,1,.03,100),renderer=new T.WebGLRenderer({canvas:document.querySelector('canvas'),antialias:true})
const orbit=new OrbitControls(camera,renderer.domElement)
orbit.enablePan=false;orbit.maxPolarAngle=1.52;orbit.minDistance=.48;orbit.maxDistance=33
renderer.setPixelRatio(Math.min(devicePixelRatio,1.45))
function size(){renderer.setSize(innerWidth,innerHeight);camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix()}
size();onresize=size
scene.background=new T.Color(0xcdd6d1)
scene.environment=new T.PMREMGenerator(renderer).fromScene(new RoomEnvironment(),.04).texture
scene.environmentIntensity=.55
scene.add(new T.HemisphereLight(0xfff2df,0xd3bca4,.98))
let sun=new T.DirectionalLight(0xffefd0,1.26);sun.position.set(-5,9,4);scene.add(sun)
let root=scene,seed=414
function rand(){seed=seed*16807%2147483647;return seed/2147483647}
const oak=0xab7247,walnut=0x674633,cream=0xf5eee0,ink=0x243437,leaf=0x356553,brass=0xd5a15b,clay=0xc66d49,sea=0x367979,linen=0xd4c5af,white=0xfffcf4
const mats=new Map(),cube=new T.BoxGeometry(),round=new T.SphereGeometry(1,16,12),tube=new T.CylinderGeometry(1,1,1,24)
function paint(c){if(c.isMaterial)return c;if(!mats.has(c))mats.set(c,new T.MeshStandardMaterial({color:c,roughness:c===brass?.32:.81,metalness:c===brass?.73:.02}));return mats.get(c)}
function group(x=0,y=0,z=0){let g=new T.Group();root.add(g);g.position.set(x,y,z);return g}
function put(geo,c,x,y,z,w=1,h=1,d=1){let o=new T.Mesh(geo,paint(c));o.position.set(x,y,z);o.scale.set(w,h,d);root.add(o);return o}
function box(x,y,z,w,h,d,c,r=0){return r?put(new RoundedBoxGeometry(w,h,d,2,r),c,x,y,z):put(cube,c,x,y,z,w,h,d)}
function ball(x,y,z,w,h,d,c){return put(round,c,x,y,z,w,h,d)}
function cyl(x,y,z,r,h,c){return put(tube,c,x,y,z,r,h,r)}
function tex(draw,lit=false){const b=document.createElement('canvas');b.width=b.height=512;draw(b.getContext('2d'));let map=new T.CanvasTexture(b);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4;return lit?new T.MeshBasicMaterial({map}):new T.MeshStandardMaterial({map})}
const parquet=tex(a=>{for(let j=0;j<24;j++)for(let i=-1;i<4;i++){
 let x=i*160+(j%3)*53,y=j*512/24;a.fillStyle='hsl(30,38%,'+(61+rand()*10)+'%)';a.fillRect(x,y,161,23);a.strokeStyle='#73452c66';a.lineWidth=.8;a.strokeRect(x,y,160,512/24)
 for(let l=0;l<40;l++){a.fillStyle=rand()>.5?'#633d2718':'#fff8e019';a.fillRect(x+rand()*95,y+rand()*21,rand()*59,.9)}
}})
const tile=tex(a=>{a.fillStyle='#e2e1d9';a.fillRect(0,0,512,512);for(let x=0;x<512;x+=64)for(let y=0;y<512;y+=64){a.strokeStyle='#b2b5ae';a.strokeRect(x,y,64,64)}})
const garden=tex(a=>{let g=a.createLinearGradient(0,0,0,512);g.addColorStop(0,'#94ccd9');g.addColorStop(.64,'#fff1ca');g.addColorStop(1,'#6f9063');a.fillStyle=g;a.fillRect(0,0,512,512)
 for(let i=0;i<110;i++){a.fillStyle=['#abc0a3','#91ab8a','#729475','#50785f'][Math.floor(i/28)];a.beginPath();a.arc(rand()*512,260+rand()*95+i*1.9,35+rand()*65,0,7);a.fill()}
},true)
const rugMat=tex(a=>{a.fillStyle='#ead9b9';a.fillRect(0,0,512,512);for(let n of [12,18,39,48]){a.lineWidth=n===18?7:2;a.strokeStyle='#896b57';a.strokeRect(n,n,512-2*n,512-2*n)}
 for(let i=0;i<7;i++)for(let j=0;j<7;j++){a.save();a.translate(76+60*i,76+60*j);a.rotate(.785);a.fillStyle=(i+j)%2?'#c18765':'#6a8980';a.fillRect(-14,-14,28,28);a.fillStyle='#e9d3ae';a.fillRect(-7,-7,14,14);a.restore()}})
const shadow=tex(a=>{let g=a.createRadialGradient(256,256,0,256,256,255);g.addColorStop(0,'#160e09bd');g.addColorStop(.52,'#160e0960');g.addColorStop(1,'#160e0900');a.fillStyle=g;a.fillRect(0,0,512,512)},true);shadow.transparent=true;shadow.depthWrite=false
function shade(x,z,w,d,y=.012){let o=put(new T.PlaneGeometry(),shadow,x,y,z,w,d,1);o.rotation.x=-Math.PI/2;return o}
function art(x,y,w,h,z=.095){
 if(x>1.6){
  const dial=tex(a=>{
    a.fillStyle='#f9edda';a.fillRect(0,0,512,512);a.translate(256,256)
    a.fillStyle='#264343'
    for(let i=0;i<60;i++){a.fillRect(-3,-230,i%5===0?8:3,i%5===0?30:11);a.rotate(Math.PI/30)}
    a.rotate(-1.09);a.fillRect(-8,-128,16,142);a.rotate(2.14);a.fillRect(-5,-183,10,191)
    a.fillStyle='#c4764a';a.beginPath();a.arc(0,0,16,0,7);a.fill()
  })
  cyl(x,y,z,.45,.072,brass).rotation.x=Math.PI/2
  put(new T.CircleGeometry(.413,64),dial,x,y,z+.04)
  return
 }
 if(x===0){
 const print=tex(a=>{
 a.fillStyle='#f3e7d2';a.fillRect(0,0,512,512)
 a.fillStyle='#ce8559';a.beginPath();a.arc(151,153,105,0,7);a.fill()
 a.strokeStyle='#264c42';a.lineWidth=6;a.beginPath();a.moveTo(220,512);a.lineTo(315,78);a.stroke()
 for(let n=0;n<7;n++){a.fillStyle=n%2?'#356452':'#779478';a.beginPath();a.ellipse(280-10*n+(n%2?84:-54),120+n*52,86,27,n%2?-.8:.94,0,7);a.fill()}
 })
 box(x,y,z,w+.08,h+.08,.056,walnut);box(x,y,z+.032,w,h,.012,print);return
 }
 const picture=tex(a=>{a.fillStyle='#f6e4c5';a.fillRect(0,0,512,512);a.fillStyle='#d37647';a.beginPath();a.arc(x>0?162:306,162,94,0,7);a.fill();for(let i=0;i<4;i++){a.fillStyle=['#e7b379','#ba7652','#547571','#203f44'][i];a.beginPath();a.moveTo(0,512);for(let j=0;j<=512;j+=4)a.lineTo(j,273+i*58+50*Math.sin(j/104+i*1.7+x));a.lineTo(512,512);a.fill()}})
 box(x,y,z,w+.08,h+.08,.056,walnut);box(x,y,z+.032,w,h,.012,picture)
}
function plant(x,y,z,h){
 const r=h*.17;shade(x,z,r*3.9,r*3.9,y+.005);cyl(x,y+r,z,r,r*2,cream);cyl(x,y+2*r,z,r*.9,.01,walnut)
 for(let i=0;i<11;i++){let a=2.4*i,l=h*(.17+.09*rand()),b=ball(x+Math.sin(a)*r*.84,y+h*(.48+.28*rand()),z+Math.cos(a)*r*.84,h*.058,l,h*.084,[leaf,0x527f54,0x819c59][i%3]);b.rotation.order='YXZ';b.rotation.set(.35+rand()*.94,a,0,'YXZ')}
}
function books(x,y,z,n){for(let i=0;i<n;i++){let h=.19+rand()*.13;box(x+.065*i,y+h/2,z,.057,h,.162,[clay,ink,cream,sea,brass][i%5]);box(x+.065*i,y+.055,z+.084,.05,.012,.004,cream)}}
function table(x,z,w,d,h=.76,c=oak){shade(x,z,w*1.65,d*1.9,.031);box(x,h-.045,z,w,.09,d,c,.03);for(let s of [-1,1])for(let t of [-1,1])box(x+s*(w/2-.09),h/2-.04,z+t*(d/2-.09),.068,h-.08,.068,walnut)}
function chair(x,z,sign){table(x,z,.46,.48,.46,walnut);box(x,.48,z,.46,.08,.48,sea,.038);box(x,.69,z+sign*.22,.46,.49,.07,sea,.035)}
function cabinet(x,z,w,d,h,c,n){shade(x,z,w*1.7,d*2.1);box(x,h/2,z,w,h,d,c,.022);box(x,h+.024,z,w+.04,.05,d+.04,cream,.018)
 for(let j=0;j<n;j++){let X=x-w/2+w/n*(j+.5);box(X,h/2,z+d/2,w/n-.016,h-.06,.035,c,.012);box(X,h*.79,z+d/2+.039,.18,.026,.04,brass,.01)}}
function lamp(x,y,z,h){cyl(x,y+.02,z,.16,.04,brass);cyl(x,y+h*.45,z,.021,h*.88,brass);put(new T.CylinderGeometry(.16,.245,.32,28),new T.MeshBasicMaterial({color:0xffe6ac}),x,y+h-.12,z)}
function windowWall(x,w){
 box(x,1.67,.1,w,1.78,.05,garden)
 for(let s of [-1,0,1])box(x+s*w/2,1.67,.14,.055,1.87,.09,cream)
 for(let s of [-1,1])box(x,1.67+s*.9,.15,w+.2,.07,.19,cream)
 for(let s of [-1,1])for(let j=0;j<5;j++)cyl(x+s*(w/2-.14+j*.077),1.66,.24,.062,2.03,j%2?linen:cream)
}
function shelf(x,z){box(x,1.07,z,1.15,2.14,.34,walnut);for(let i=0;i<5;i++){let y=.085+i*.41;box(x,y,z+.17,1.16,.05,.34,oak);books(x-.49,y+.025,z+.235,4+i%3);if(i%2)plant(x+.29,y+.025,z+.24,.32);else box(x+.28,y+.13,z+.245,.39,.21,.22,linen,.02)}}
function rug(x,z,w,d){box(x,.013,z,w,.022,d,rugMat,.009)}
const names=['Bedroom','Kitchen','Laundry','Office','Living room','Dining'],rooms=[]
for(let i=0;i<6;i++){
 const X=(i%3-1)*5.6,Z=i<3?-6.4:1
 const g=root=group(X,0,Z),r={g,X,Z,i,name:names[i]};rooms.push(r)
 box(0,-.105,2.7,5.6,.21,5.4,[1,2].includes(i)?tile:parquet)
 for(let s of [-1,1]){
  const lateral=group(s*2.77,0,0);r[s===1?'right':'left']=lateral;root=lateral
  box(0,1.47,2.7,.076,2.94,5.4,0xe5e0d4);box(-s*.05,.082,2.7,.06,.164,5.4,cream)
  box(-s*.05,2.83,2.7,.065,.085,5.4,oak)
  if(s===-1&&i!==4){
   let original=root;root=group(.064,0,i===3?4.44:2.72);root.rotation.y=Math.PI/2
   art(0,1.76,1.07,1.13,.01);root=original
  }
  root=g
 }
 r.back=root=group()
 let accent=[0x869b90,0xabb9b1,0xb0bfc3,0x405c5a,0x36615b,0xb77657][i]
 if(i<3){box(0,1.47,0,5.6,2.94,.12,accent);windowWall(i===0?1.73:0,i===0?1.38:2.32)}
 const entrance=group(0,0,i<3?5.38:0);r.entry=entrance;root=entrance
 for(let s of [-1,1]){box(s*1.8,1.47,0,2,2.94,.12,accent);box(s*.81,1.18,0,.075,2.36,.16,oak)}
 box(0,2.65,0,1.68,.58,.14,accent);box(0,2.36,0,1.73,.08,.16,oak)
 r.door=root=group();box(0,1.16,.104,1.58,2.32,.072,walnut,.02)
 for(let j=-8;j<=8;j++)box(j*.09,1.16,.15,.068,2.26,.018,oak)
 box(-.64,1.03,.19,.035,.38,.058,brass)
 root=r.back
 if(i>=3){art(-1.78,1.78,1.13,1.34,.2);art(1.84,1.8,.94,1.21,.2)}
 root=g
 if(i===4){
 rug(-.18,2.7,3.44,3.46)
 shade(-1.96,2.64,2.5,4.5,.031);box(-2,.34,2.64,1.15,.48,3.42,0xc2aa8c,.13)
 box(-2.46,.76,2.64,.31,.94,3.4,linen,.115)
 for(let s of [-1,1])box(-1.94,.69,2.64+1.59*s,1.18,.47,.29,linen,.12)
 for(let j=-1;j<=1;j++){box(-1.88,.61,2.64+j*.97,.99,.22,.96,cream,.087);box(-2.13,.94,2.64+j*1.02,.29,.68,.94,cream,.115).rotation.z=.23}
 for(let s of [-1,1])box(-1.94,.98,2.64+s*1.06,.26,.55,.56,s<0?clay:sea,.1).rotation.z=.52
 cyl(-.82,.41,2.72,.46,.085,oak);cyl(-.82,.2,2.72,.27,.4,walnut);shade(-.82,2.72,1.3,1.3,.033)
 plant(-.99,.46,2.58,.32);r.spot=[-.68,.464,2.84]
 plant(-2.05,0,.69,1.51);lamp(-2.06,0,4.79,1.76)
 box(2.34,.32,2.75,.52,.63,3.5,oak,.05)
 for(let j=-1;j<=1;j++)box(2.06,.32,2.75+j*1.12,.05,.47,1.09,walnut,.016)
 box(2.51,1.53,2.75,.11,1.42,2.46,ink,.045);box(2.445,1.53,2.75,.025,1.32,2.35,garden)
 for(let j=0;j<24;j++)box(2.683,1.61,1.054+j*.148,.065,2.68,.08,walnut)
 box(2.28,.695,2.72,.22,.105,1.32,ink,.026)
 for(let j=0;j<3;j++)box(2.29,.684+j*.071,4.09,.35,.068,.54,[clay,ink,cream][j])
 plant(2.29,.64,1.26,.65);plant(1.97,0,4.95,1.28)
 }
 if(i===0){
 shade(-.52,1.47,3.85,4.32,.032);rug(-.4,2.24,3.74,3.25);box(-.52,.33,1.47,2.07,.52,2.42,walnut,.1);box(-.52,.65,1.47,2.05,.31,2.37,cream,.14)
 box(-.52,.89,.215,2.24,1.53,.22,linen,.1);box(-.52,.84,1.91,2.08,.21,1.52,sea,.09)
 box(-.52,.954,2.32,2.12,.08,.52,0xb88055,.03)
 for(let s of [-1,1]){box(-.52+s*.49,.94,.65,.88,.23,.57,white,.11);table(-.52+s*1.54,.6,.72,.65,.59);lamp(-.52+s*1.54,.59,.55,.56)}
 art(-.54,2.16,1.48,.78);box(2.31,1.23,2.72,.78,2.46,2.6,oak,.045)
 for(let j=0;j<4;j++){box(1.9,1.24,1.76+j*.64,.04,2.34,.62,linen);box(1.86,1.25,1.96+j*.64,.04,.44,.035,brass)}
 plant(-2.08,0,4.3,1.45);r.spot=[.91,.609,.81]
 }
 if(i===1){
 cabinet(.53,.51,4.25,.83,.9,0x426863,6)
 box(-2.1,1.12,.59,1.04,2.24,.98,0xb3bcba,.065)
 for(let s of [-1,1]){box(-2.1+s*.249,1.41,1.094,.485,1.52,.045,0xc9d3d2,.02);box(-2.1+s*.064,1.38,1.137,.033,.56,.049,ink)}
 box(-2.1,.35,1.09,.98,.55,.05,0xc9d3d2,.02)
 box(0,.956,.55,.81,.027,.47,ink,.012);box(0,.974,.55,.68,.022,.35,0x839696)
 cyl(0,1.16,.26,.028,.44,brass);box(0,1.37,.406,.06,.06,.35,brass)
 box(1.66,.97,.55,1,.04,.64,ink)
 for(let j of [-1,1])for(let s of [-1,1])cyl(1.66+s*.23,.992,.55+j*.153,.125,.015,0x697274)
 cyl(1.47,1.1,.68,.18,.18,clay);cyl(1.47,1.204,.68,.18,.029,ink)
 box(1.83,1.97,.37,1.35,.18,.74,ink);box(1.83,2.36,.19,.55,.72,.36,ink)
 box(1.62,.488,.974,1,.636,.076,ink,.034)
 box(1.62,.43,1.019,.89,.42,.02,0x424a4a)
 box(1.62,.721,1.055,.85,.045,.06,brass)
 for(let j=0;j<4;j++)cyl(1.36+j*.16,.834,1.025,.035,.046,brass).rotation.x=1.57
 box(-1.31,.988,.54,.33,.069,.55,oak,.023)
 for(let j=0;j<3;j++)cyl(-1.31,1.072,.37+j*.152,.062,.112,cream)
 plant(-.97,.95,.48,.52);cabinet(-1.56,3.11,1.85,.93,.89,oak,3)
 cyl(-1.73,.97,3.1,.31,.1,cream)
 for(let j=0;j<6;j++)ball(-1.73+.17*Math.cos(j),1.08,3.1+.17*Math.sin(j),.095,.096,.095,j%2?clay:0xe1ac41)
 r.spot=[-1.01,.953,3.21];shelf(1.96,3.96)
 }
 if(i===2){
 for(let s of [-1,1]){
 let x=.69*s
 box(x,.61,.65,1.28,1.22,1.04,white,.065)
 for(let [rad,z,c] of [[.44,1.17,ink],[.39,1.2,0x819495],[.335,1.23,0x253944]])cyl(x,.53,z,rad,.05,c).rotation.x=1.57
 box(x+.21,1.06,1.184,.54,.144,.04,ink,.016);cyl(x-.36,1.068,1.216,.075,.058,brass).rotation.x=1.57
 }
 box(0,1.26,.65,2.7,.075,1.16,oak)
 for(let j=0;j<4;j++){box(-.56,1.37+.12*j,.67,.72,.12,.49,j%2?sea:linen,.047);cyl(.32+j*.2,1.46,.6,.085,.32,j%2?cream:sea);cyl(.32+j*.2,1.65,.6,.048,.06,brass)}
 table(-1.83,3.33,1.48,1.1,.93);r.spot=[-1.3,.944,3.34]
 for(let j=0;j<6;j++)box(-1.9,1+j*.106,3.3,.68,.105,.55,[clay,cream,sea][j%3],.042)
 box(1.94,.38,3.1,1,.75,.77,oak,.05)
 for(let i=0;i<8;i++)box(1.94,.09+i*.089,3.1,1.03,.036,.795,linen,.013)
 for(let i=0;i<5;i++)ball(1.63+i*.155,.79,3.06,.19,.14,.23,i%2?sea:cream)
 plant(-2.04,0,1.22,1.29)
 box(2.16,2.04,2.99,.057,.054,1.94,brass)
 for(let j=0;j<5;j++){
 let z=2.35+.31*j,c=[clay,sea,linen,ink,cream][j]
 cyl(2.16,1.939,z,.015,.21,brass)
 box(2.16,1.56,z,.58,.68,.105,c,.05)
 for(let ss of [-1,1])box(2.16+ss*.33,1.671,z,.189,.362,.108,c,.04).rotation.z=.38*ss
 }
 for(let t of [2.04,3.94])cyl(2.16,1.51,t,.026,1.08,walnut)
 }
 if(i===3){
 shelf(-1.86,.33);shelf(1.83,.33);rug(-1.07,3.03,2.31,2.28)
 table(-1.59,2.98,1.96,.84);chair(-1.52,3.69,1)
 box(-1.59,1.22,2.71,1.13,.68,.073,ink,.035);box(-1.59,1.22,2.751,1.06,.6,.013,garden)
 box(-1.59,.86,2.71,.116,.2,.07,ink);box(-1.59,.78,3.17,.64,.026,.23,ink)
 for(let i=0;i<4;i++)box(-1.59,.8,3.09+i*.049,.58,.008,.018,0x758381)
 lamp(-2.27,.76,2.95,.69);r.spot=[-.93,.779,3.2]
 plant(1.96,0,4.52,1.79);box(1.92,.39,2.54,1.24,.71,1.18,clay,.21);box(2.32,.97,2.54,.4,.94,1.19,clay,.2);box(1.69,.86,2.54,.66,.32,.74,cream,.14)
 }
 if(i===5){
 rug(-1.22,2.95,2.66,3.23);table(-1.62,2.91,1.86,1.43,.8)
 for(let s of [-1,1])for(let j of [-1,1]){
 let x=-1.62+j*.46,z=2.91+s*.443;chair(x,2.91+s*1.02,s)
 cyl(x,.818,z,.213,.032,cream);cyl(x,.841,z,.147,.019,0xb9d1bf)
 box(x+.246,.828,z,.019,.016,.344,brass);cyl(x-.22,.914,z-.18*s,.06,.21,sea)
 }
 plant(-1.62,.8,2.91,.53);cabinet(1.72,.62,1.72,.74,.9,walnut,3);plant(1.32,.96,.64,.54)
 lamp(1.96,0,4.41,1.81);r.spot=[-.72,.815,2.92]
 for(let j=0;j<3;j++){let x=-1.94+j*.63;cyl(x,2.57,2.91,.009,.79,ink);ball(x,2.15,2.91,.2,.181,.2,new T.MeshBasicMaterial({color:0xffdd93}))}
 }
 if(i>=3){r.front=root=group(0,0,5.4);root.rotation.y=Math.PI;box(0,1.46,0,5.6,2.92,.1,cream);windowWall(0,3.66)}
 root=scene
}
for(let s of [-1,1]){
 box(8.37*s,1.45,0,.1,2.9,2,cream)
}
box(0,-.115,0,16.8,.217,2,parquet);for(let j=-3;j<=3;j++)box(2.24*j,.004,0,2.24,.012,1.28,j%2?0x537976:0x577d79)
for(let s of [-1,1])box(0,.014,s*.53,15.64,.009,.037,linen)
box(0,-.31,0,17.15,.2,13.15,walnut,.07)
box(0,-.48,0,48,.12,44,0x91a579)
const trees=root=group();for(let j=0;j<50;j++){
 let a=j*2.4,x=11.4*Math.cos(a),z=10*Math.sin(a),h=1.5+rand()*2
 cyl(x,h*.38,z,.14,h,walnut);ball(x,h,z,1.17,h*.53,1.1,[leaf,0x68854e,0x94aa68][j%3])
}
root=scene;const phone=group();root=phone;box(0,0,0,.072,.018,.16,ink,.004);box(0,.009,0,.064,.001,.152,new T.MeshBasicMaterial({color:0x6deeea}),.003)
root=scene
const halo=put(new T.TorusGeometry(.134,.012,8,32),new T.MeshBasicMaterial({color:0xffc14a}),0,0,0);halo.rotation.x=Math.PI/2;halo.visible=false
const foot=shade(0,0,.99,.76,.04)
