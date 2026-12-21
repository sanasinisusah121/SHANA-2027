const statusLine=$('status'),voice=new Audio()
let captionsUntil=0,muted=false,activeClip=0
function say(k){
 activeClip=k
 const [text,path,cues]=lines[k]
 $('dialog').textContent=text;$('dialog').hidden=false
 captionsUntil=performance.now()+Math.max(2200,1000*cues.at(-1)[0]+360)
 voice.src=path;voice.muted=muted
 voice.play().catch(()=>{})
}
$('sound').onclick=()=>{muted=!muted;voice.muted=muted;$('sound').textContent=muted?'Sound off':'Sound on'}
function shape(ph){
 if(ph==='pau')return [0,0,0,0]
 if(['p','b','m'].includes(ph))return [0,0,0,1]
 if(['uw','w','sh','r'].includes(ph))return [.39,.96,0,0]
 if(['ow','ao','uh'].includes(ph))return [.69,.76,0,0]
 if(['iy','ih','eh','y'].includes(ph))return [.36,0,.8,0]
 if(['aa','ae','ay','ax','ah','aw'].includes(ph))return [.87,0,.08,0]
 return [.2,0,.14,0]
}
let headBase,arms=[],bot,mixer,walk,head,morphs=[],mode='follow',dest=4,current=4,time=0
const p=new V(0,0,3.95),buttons=[]
function expression(){
 if(performance.now()>captionsUntil)$('dialog').hidden=true
 const cues=lines[activeClip][2],at=voice.currentTime,n=cues.findIndex(c=>c[0]>=at)
 let values=[0,0,0,0]
 if(!voice.paused&&n>0){
  let [a,A]=cues[n-1],[b,B]=cues[n],v=shape(A),w=shape(B)
  values=v.map((q,j)=>T.MathUtils.lerp(q,w[j],(at-a)/(b-a)))
 }
 let blink=Math.max(0,1-Math.abs(time%3.67-2.08)*10)
 for(let o of morphs)o.morphTargetInfluences.splice(0,9,blink,blink,.29,.13+values[0]*.25,0,...values)
}
function view(which){
 mode=which;for(let id of ['room','plan','follow'])$(id).classList.toggle('on',id===mode)
 let aspect=Math.max(1,1/camera.aspect),v
 if(mode==='plan'){orbit.target.set(0,0,.6);v=new V(.1,Math.max(19.8,23/camera.aspect),2)}
 else if(mode==='room'){orbit.target.set(p.x,.56,rooms[dest].Z+2.7);v=new V(.94,5.35,5.05).multiplyScalar(Math.min(1.65,aspect))}
 else if(mode==='voice'){orbit.target.set(p.x,1.47,p.z+.03);v=new V(0,.035,.61)}
 else {orbit.target.set(p.x,.94,p.z);v=new V(.32,1.1,3.24).multiplyScalar(Math.min(1.45,aspect))}
 camera.position.copy(orbit.target).add(v);orbit.update()
}
for(let id of ['room','follow','plan'])$(id).onclick=()=>view(id)
function viewTask(direction){
 if(mode==='plan')return
 mode='task'
 orbit.target.copy(p).add(localOffset(0,1.04,.18))
 camera.position.copy(orbit.target).add(localOffset(-1.46,.78,dest===1&&p.x>0?-.59:.29))
 orbit.update()
}
names.forEach((name,i)=>{
 if(i===3)$('map').insertAdjacentHTML('beforeend','<span>CORRIDOR</span>')
 let b=document.createElement('button');b.textContent=name;b.onclick=()=>{if(!job)launch(-1,i)};$('map').append(b);buttons.push(b);$('target').add(new Option(name,i))
})
$('target').value=3
function step(dt){
 time+=dt
 const before=p.clone()
 progress(dt);guardBody()
 const moving=!!action?.walking
 bot.position.copy(p)
 head.quaternion.copy(headBase)
 for(let arm of arms)arm.bone.quaternion.copy(arm.base)
 ;[rig.arm,rig.elbow,rig.wrist,...rig.fingers].forEach((b,j)=>b.quaternion.copy(rig.base[j]))
 spine.quaternion.copy(spineRest)
 // Shorten strides close to furniture and keep the free hand by the hip.
 const gap=obstacles.reduce((d,o)=>Math.min(d,separation(p,o)),Infinity)
 const stride=moving?T.MathUtils.smoothstep(gap,.19,.59):0
 walk.setEffectiveWeight(stride);walk.timeScale=action?.reverse?-.61:1;mixer.update(dt)
 if(!moving&&lean>0){
  const axis=localOffset(1,0,0).applyQuaternion(spine.parent.getWorldQuaternion(new Q()).invert())
  spine.quaternion.premultiply(new Q().setFromAxisAngle(axis,lean))
 }
 for(let arm of arms)arm.bone.quaternion.slerp(arm.idle,1-T.MathUtils.smoothstep(stride,.5,1))
 if(!moving){head.rotation.y+=Math.sin(time*1.21)*.035;head.rotation.x+=action?.look?.29:.015*Math.cos(time*2)}
 animateLoad()
 expression()
 foot.position.set(p.x,.04,p.z)
 if(mode!=='plan'&&mode!=='room'){const shift=p.clone().sub(before);camera.position.add(shift);orbit.target.add(shift)}
 orbit.update()
 current=Math.abs(p.z)<1?-1:(Math.round(p.x/5.6)+1+(p.z>0?3:0))
 $('place').textContent=current<0?'CORRIDOR':names[current].toUpperCase()
 trees.visible=mode==='plan';for(let [j,o] of cargo.entries()){
  o.visible=mode==='plan'||carrying&&j===kind||locations[j]===current
 }
 station.visible=mode==='plan'||current===1;for(const r of rooms){
  const far=mode==='plan',x=r.X,z=r.Z,front=camera.position.z>z+5.39,behind=camera.position.z<z
  r.g.visible=far||current===r.i||(Math.abs(p.z)<1.45&&(camera.position.z>p.z?r.i<3:r.i>=3))
  r.left.visible=far||camera.position.x>x-2.76;r.right.visible=far||camera.position.x<x+2.76
  r.back.visible=far||!behind
  if(r.front)r.front.visible=far||!front
  r.entry.visible=far||(r.i<3?!front||p.z>-1:!behind&&p.z>.93)
  const near=Math.hypot(p.x-x,p.z-(r.i<3?-1:1))<1.82
  r.door.position.x=T.MathUtils.damp(r.door.position.x,near?1.66:0,9,dt)
  buttons[r.i].classList.toggle('here',current===r.i)
 }
 if(halo.visible)halo.position.y=phone.position.y+.05+.012*Math.sin(time*3)
}
function start(gltf){
 bot=gltf.scene;scene.add(bot);mixer=new T.AnimationMixer(bot)
 walk=mixer.clipAction(gltf.animations.find(a=>a.name==='Walking'));walk.play()
 head=bot.getObjectByName('mixamorigHead');headBase=head.quaternion.clone()
 bot.updateMatrixWorld(true)
 for(let j=0;j<2;j++){
 const bone=bot.getObjectByName('mixamorig'+(j?'Right':'Left')+'Arm'),base=bone.quaternion.clone()
 const q=bone.parent.getWorldQuaternion(new T.Quaternion()),axis=new V(0,0,1).applyQuaternion(q.invert())
 arms.push({bone,base,idle:new T.Quaternion().setFromAxisAngle(axis,j?.44:-.44).multiply(base)})
 }
 bot.traverse(o=>{if(o.morphTargetInfluences)morphs.push(o)})
 makeRig();initialize();view('follow')
 loadStage(91,'Preparing first view')
 step(0)
 renderer.render(scene,camera)
 requestAnimationFrame(()=>requestAnimationFrame(()=>{
   loadStage(100,'Ready to explore')
   const enter=$('begin')
   enter.disabled=false
   enter.onclick=()=>{
    enter.disabled=true
    window.removeEventListener('error',loadError)
    $('app').inert=false
    $('loading').remove()
    playHouse()
   }
 }))
}
function playHouse(){
 const clock=new T.Clock()
 renderer.setAnimationLoop(()=>{let dt=Math.min(clock.getDelta(),.18)*rate;while(dt>0){step(Math.min(.04,dt));dt-=.04}renderer.render(scene,camera)})
}
function fail(e){console.error(e);loadError()}
try{new GLTFLoader().parse(Uint8Array.from(atob(character),s=>s.charCodeAt(0)).buffer,'',start,fail)}catch(e){fail(e)}
