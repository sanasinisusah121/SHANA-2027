// Each room has four separate landing positions so consecutive orders stay visible.
const titles=['Phone','Cold drink','Coffee','Sandwich']
const pads=[[-1.22,3.79],[-.84,3.14],[-1.28,3.33],[-.80,2.98],[1.26,2.82],[-.765,2.91]]
const slots=[-.41,-.16,.09,.39],deck=.941
// The plate rests on two runners, leaving the centre free for the palm.
const lift=.112
function cradle(x,y,z){
 for(let side of [-1,1]){
  box(x,y+lift*.5,z+side*.096,.136,lift,.021,walnut,.007)
  box(x,y+lift-.006,z+side*.096,.145,.012,.025,brass,.004)
 }
}
function landing(room,kind){
 const [x,z]=pads[room],r=rooms[room]
 return new V(r.X+x-Math.sign(x)*.092,deck+(kind===3?lift:0),r.Z+z+slots[kind])
}
for(let r of rooms){
 root=r.g
 let [x,z]=pads[r.i]
 if(r.i===0||r.i===4)table(x,z,.5,1.27,.924,oak)
 else {
  if(r.i===3||r.i===5)table(x,z,.46,1.28,.91,walnut)
  box(x,.92,z,.454,.031,1.26,oak,.012)
 }
 box(x,.936,z,.415,.01,1.21,0x415758,.004)
 cradle(x-Math.sign(x)*.092,deck,z+slots[3])
 for(let j=0;j<4;j++)box(x-Math.sign(x)*.188,.942,z+slots[j],.013,.003,.117,brass)
}
root=scene
const foodBase=new V(1.1,.941,-3.56),kitchenPoints=[null,-.59,0,.59].map(z=>z===null?null:foodBase.clone().add(new V(0,0,z)))
table(1.21,-3.56,.66,1.88,.928,walnut)
box(1.21,.934,-3.56,.65,.014,1.87,cream)
const station=group(1.1,0,-3.56);root=station
// Glass-front drink cooler, espresso machine and preparation board.
box(.24,1.17,-.59,.1,.48,.54,sea,.024)
for(const s of [-1,1])box(.04,1.16,-.59+s*.253,.4,.46,.025,new T.MeshStandardMaterial({color:0x6cdad6,transparent:true,opacity:.16,depthWrite:false}))
box(.04,1.408,-.59,.46,.06,.56,sea,.015)
const fridge=group(-.195,0,-.59);root=fridge
const glassMat=new T.MeshStandardMaterial({color:0x69d4e1,transparent:true,opacity:.34,depthWrite:false})
box(0,1.16,0,.024,.432,.5,glassMat)
for(let s of [-1,1])box(0,1.16,s*.25,.033,.444,.021,ink)
box(-.034,1.15,.191,.031,.223,.028,brass)
root=station
box(.215,1.168,0,.127,.46,.405,ink,.028)
box(.08,1.334,0,.41,.18,.41,ink,.028)
box(-.136,1.34,0,.017,.088,.301,walnut)
for(let j=-1;j<2;j++)ball(-.15,1.342,j*.073,.012,.021,.021,j===0?sea:brass)
cyl(0,1.214,0,.047,.066,brass)
const stream=cyl(0,1.11,0,.006,.149,0x52240f);stream.visible=false
box(0,.95,.59,.394,.018,.493,oak,.009)
cradle(0,.959,.59)
root=scene
const cargo=[phone,group(),group(),group()]
root=cargo[1]
cyl(0,.103,0,.041,.193,0x4aafc4);cyl(0,.1,0,.042,.078,cream)
cyl(0,.207,0,.027,.036,0x67bec7);cyl(0,.235,0,.025,.027,ink)
for(let j=0;j<3;j++)cyl(0,.08+j*.018,0,.043,.006,sea)
root=cargo[2]
cyl(0,.055,0,.057,.11,cream);cyl(0,.112,0,.058,.009,brass)
const coffeeTop=cyl(0,.117,0,.052,.004,0x482515)
put(new T.TorusGeometry(.037,.009,10,28),cream,0,.061,.061).rotation.y=Math.PI/2
root=cargo[3]
cyl(0,.01,0,.131,.021,cream)
put(new T.TorusGeometry(.122,.007,8,36),brass,0,.021,0).rotation.x=1.57
for(let j=0;j<5;j++)box(0,.039+j*.014,0,.146,.016,.122,[0xd99046,leaf,clay,0xf9ba36,0xe4a760][j],.007).rotation.y=.08*j
root=scene
const gripY=[.012,.109,.058,.016]
function supply(kind){return kitchenPoints[kind].clone().add(new V(0,kind===3?.018+lift:0,0))}
function sourcePhone(i){return landing(i,0).add(new V(0,.0091,0))}
// Conservative footprints in metres. The walkable spine connects each room to the hallway.
const obstacles=[]
function blocker(x,z,w,d,h,label){
 obstacles.push({x,z,a:w/2,b:d/2,h,label})
}
for(const [i,r] of rooms.entries()){
 const [x,z]=pads[i]
 blocker(r.X+x,r.Z+z,i===0||i===4?.5:.46,1.28,deck,'delivery table')
}
blocker(1.21,-3.56,.66,1.88,deck,'coffee counter')
blocker(-1.56,-3.29,1.85,.93,.94,'island')
blocker(-5.6-.52,-6.4+1.47,2.12,2.42,.96,'bed')
blocker(-5.6+2.31,-6.4+2.72,.86,2.6,2.46,'wardrobe')
blocker(5.6-1.83,-6.4+3.33,1.48,1.1,.93,'folding table')
blocker(-5.6-1.59,3.98,1.96,.84,.76,'desk')
blocker(-5.6-1.52,4.69,.46,.48,.94,'desk chair')
blocker(5.6-1.62,3.91,1.86,1.43,.8,'dining table')
for(let a of [-1,1])for(let b of [-1,1])blocker(5.6-1.62+a*.46,3.91+b*1.02,.46,.48,.94,'chair')
blocker(-.82,3.72,.92,.92,.46,'coffee table')
blocker(-2,3.64,1.2,3.5,.94,'sofa')
function separation(v,o){
 return Math.hypot(Math.max(0,Math.abs(v.x-o.x)-o.a),Math.max(0,Math.abs(v.z-o.z)-o.b))
}
function guardBody(){
 for(let o of obstacles){
  const dx=p.x-T.MathUtils.clamp(p.x,o.x-o.a,o.x+o.a)
  const dz=p.z-T.MathUtils.clamp(p.z,o.z-o.b,o.z+o.b)
  const d=Math.hypot(dx,dz)
  if(d>0&&d<.244){p.x+=dx*(.244/d-1);p.z+=dz*(.244/d-1)}
 }
}
function anglePoint(pos,room){
 const sign=Math.sign(pos.x-rooms[room].X)
 let stand=pos.x-sign*.405
 for(let o of obstacles){
  if(Math.abs(pos.z-o.z)>o.b+.025||Math.abs(pos.x-o.x)>o.a+.02)continue
  const edge=o.x-sign*o.a
  if(sign*(edge-stand)<.256)stand=edge-sign*.256
 }
 return {pos:new V(stand,0,pos.z-sign*.144),yaw:sign*Math.PI/2}
}
function showLabel(v){$('work').textContent=v}
const Y=new V(0,1,0),Q=T.Quaternion
function axes(forward,up){
 const z=forward.clone().normalize(),x=up.clone().cross(z).normalize(),y=z.clone().cross(x)
 return new Q().setFromRotationMatrix(new T.Matrix4().makeBasis(x,y,z))
}
let lean=0,spine,spineRest,rig
function makeRig(){
 spine=bot.getObjectByName('mixamorigSpine');spineRest=spine.quaternion.clone()
 const bone=n=>bot.getObjectByName('mixamorigRight'+n),point=b=>b.getWorldPosition(new V())
 const arm=bone('Arm'),elbow=bone('ForeArm'),wrist=bone('Hand')
 const dir=point(bone('HandMiddle1')).sub(point(wrist)),thumb=point(bone('HandIndex1')).sub(point(bone('HandPinky1')))
 const correction=axes(dir,thumb).invert().multiply(wrist.getWorldQuaternion(new Q()))
 const fingers=['Thumb','Index','Middle','Ring','Pinky'].flatMap(d=>[1,2,3].map(j=>bone('Hand'+d+j)))
 rig={arm,elbow,wrist,correction,fingers,point,len1:point(arm).distanceTo(point(elbow)),len2:point(elbow).distanceTo(point(wrist)),base:[arm,elbow,wrist,...fingers].map(b=>b.quaternion.clone())}
}
function aimBone(b,tip,target){
 const a=rig.point(b),from=rig.point(tip).sub(a).normalize(),to=target.clone().sub(a).normalize()
 const q=new Q().setFromUnitVectors(from,to).multiply(b.getWorldQuaternion(new Q()))
 b.quaternion.copy(b.parent.getWorldQuaternion(new Q()).invert().multiply(q))
}
function localOffset(x,y,z){return new V(x,y,z).applyAxisAngle(Y,bot.rotation.y)}
function carryPose(){return p.clone().add(localOffset(-.116,kind===3?1.234:1.095,.398))}
function reach(center,kind,curl,weight){
 const {arm,elbow,wrist,correction,fingers,len1:a,len2:b,point}=rig
 let old=[arm,elbow,wrist].map(o=>o.quaternion.clone())
 const offset=kind===0?[-.019,.05,-.114]:kind===3?[0,-.0645,-.135]:[-.051,.025,-.102]
 const wristTarget=center.clone().add(localOffset(...offset))
 let start=point(arm),axis=wristTarget.clone().sub(start),length=Math.min(a+b-.0001,Math.max(.04,axis.length()))
 axis.normalize()
 const along=(a*a-b*b+length*length)/(2*length),pole=localOffset(-.77,-.9,-.6)
 pole.addScaledVector(axis,-pole.dot(axis)).normalize()
 aimBone(arm,elbow,start.addScaledVector(axis,along).addScaledVector(pole,Math.sqrt(Math.max(0,a*a-along*along))))
 aimBone(elbow,wrist,wristTarget)
 const roll=kind===0?-Math.PI/2:kind===3?Math.PI/2:0
 const world=axes(localOffset(0,0,1),Y).multiply(new Q().setFromAxisAngle(new V(0,0,1),roll)).multiply(correction)
 wrist.quaternion.copy(wrist.parent.getWorldQuaternion(new Q()).invert().multiply(world))
 ;[arm,elbow,wrist].forEach((o,j)=>o.quaternion.slerp(old[j],1-weight))
 fingers.forEach((b,j)=>{
  const digit=Math.floor(j/3)
  let r=new V(...hands[1].rv[j])
  // Each finger meets the surface at a different joint angle.
  let c=kind===3?[0,.445,.465,.510,.673][digit]:kind===0?[0,.609,.576,.475,.463][digit]:kind===1?.54:.43
  if(kind===0&&digit===0){
   r=new V(.79946142,.02051329,-.76448265)
   c=j===0?1.105-.105*curl:0
  }else c*=curl
  b.quaternion.setFromAxisAngle(r.clone().normalize(),r.length()*c*weight)
 })
 return point(wrist).distanceTo(wristTarget)
}
let rate=1,job=null,action=null,kind=-1,carrying=false,pose=null,err=0
const locations=[5,1,1,1]
function initialize(){
 cargo.forEach((o,i)=>o.position.copy(i?supply(i):sourcePhone(5)))
 coffeeTop.visible=false
}
function lock(on){
 for(let el of [...buttons,$('item'),$('target'),$('search')])el.disabled=on
 $('search').textContent=on?'In progress...':$('item').selectedIndex===0?'Find & deliver':'Prepare & deliver'
}
$('item').onchange=()=>lock(false)
$('speed').onclick=()=>{rate=rate===1?2:rate===2?4:1;$('speed').textContent=rate+'x'}
$('search').onclick=()=>launch($('item').selectedIndex,+$('target').value)
function smooth(t){return t*t*(3-2*t)}
function stage(duration,update=()=>{},flags={}){return {duration,update,elapsed:0,...flags}}
function* rotate(yaw){
 const a=bot.rotation.y,d=Math.atan2(Math.sin(yaw-a),Math.cos(yaw-a))
 if(Math.abs(d)>.01)yield stage(.18+Math.abs(d)*.15,t=>bot.rotation.y=a+d*smooth(t))
 bot.rotation.y=yaw
}
function* travel(x,z){
 let start=p.clone(),end=new V(x,0,z),d=end.clone().sub(start)
 if(d.length()<.001)return
 yield* rotate(Math.atan2(d.x,d.z))
 yield stage(d.length()/1.39,t=>p.lerpVectors(start,end,t),{walking:true})
 p.copy(end)
}
function* visit(room,point){
 dest=room
 buttons.forEach((b,i)=>b.classList.toggle('to',i===room))
 const x=rooms[room].X,ax=Math.round(p.x/5.6)*5.6
 if(mode!=='plan')view('follow')
 yield* travel(ax,p.z)
 if(x!==ax||p.z*point.z<0){yield* travel(ax,0);yield* travel(x,0)}
 yield* travel(x,point.z)
 yield* travel(point.x,point.z)
 buttons[room].classList.remove('to')
}
function contactPoint(pos){return pos.clone().add(new V(0,kind===0?0:gripY[kind],0))}
function animateLoad(){
 if(kind<0||(!pose&&!carrying))return
 const target=pose?.center||carryPose()
 err=reach(target,kind,pose?.curl??1,pose?.weight??1)
 if(carrying){
  cargo[kind].position.copy(target)
  if(kind===0)phone.rotation.y=bot.rotation.y+Math.PI/2
  if(kind!==0)cargo[kind].position.y-=gripY[kind]
 }
}
function* stepBack(){
 // Keep facing the surface until both arms and the carried item clear its edge.
 const x=p.x,center=rooms[dest].X,d=Math.abs(x-center)
 if(d<.005)return
 statusLine.textContent='Stepping back'
 yield stage(Math.max(.48,d/.76),t=>p.x=T.MathUtils.lerp(x,center,smooth(t)),{walking:true,reverse:true})
 p.x=center
}
function* flatGrip(pos,pick){
 const at=contactPoint(pos),plate=kind===3,up=carryPose()
 // Stage the hand above a phone, or slide through the open end of a plate stand.
 const ready=at.clone().add(localOffset(0,plate?-.008:.128,plate?-.213:-.209))
 const stand=pick?p.clone().add(localOffset(0,0,.235)):p.clone(),back=stand.clone().sub(localOffset(0,0,.235))
 const away=ready.clone().sub(localOffset(0,0,.235))
 const approach=t=>{
   p.lerpVectors(back,stand,smooth(t))
   pose.center.lerpVectors(away,ready,smooth(t))
 }
 const open=at.clone().add(new V(0,plate?-.008:.022,0))
 const lifted=at.clone().add(new V(0,.109,0))
 function move(a,b,d,l0,l1){
  return stage(d,t=>{pose.center.lerpVectors(a,b,smooth(t));lean=T.MathUtils.lerp(l0,l1,smooth(t))},{look:true})
 }
 halo.visible=false
 statusLine.textContent=(pick?'Picking up ':'Placing ')+titles[kind].toLowerCase()
 viewTask()
 if(pick){
  pose={center:away.clone(),weight:0,curl:0}
  yield stage(.6,t=>pose.weight=smooth(t),{look:true})
  yield stage(.42,approach,{look:true})
  yield move(ready,open,.58,0,.19)
  yield move(open,at,.29,.19,.19)
  yield stage(.44,t=>pose.curl=smooth(t),{look:true})
  carrying=true
  yield move(at,lifted,.48,.19,.10)
  yield move(lifted,up,.54,.10,0)
 }else{
  pose={center:up.clone(),weight:1,curl:1}
  yield move(up,lifted,.55,0,.1)
  yield move(lifted,at,.52,.10,.19)
  cargo[kind].position.copy(pos);locations[kind]=dest;carrying=false
  if(kind===0)phone.rotation.y=0
  yield stage(.42,t=>pose.curl=1-smooth(t),{look:true})
  yield move(at,open,.29,.19,.19)
  yield move(open,ready,.58,.19,0)
  yield stage(.42,t=>approach(1-t),{look:true})
  yield stage(.57,t=>pose.weight=1-smooth(t),{look:true})
 }
 pose=null;lean=0
 yield* stepBack()
}
function* handle(pos,pick){
 if(kind===0||kind===3){yield* flatGrip(pos,pick);return}
 let at=contactPoint(pos),up=carryPose(),startX=p.x
 const r=pick?'Picking up ':'Placing '
 halo.visible=false;statusLine.textContent=r+titles[kind].toLowerCase()
 viewTask()
 const path=t=>{
  let c=at.clone().lerp(up,smooth(t))
  if(pick&&kind>0){
   let back=.26*smooth(Math.min(1,t/.65))
   p.x=startX-back
   up=carryPose()
   c=at.clone().lerp(up,smooth(t))
   c.x=at.x-back+(startX+.398-at.x)*smooth(t)
   if(kind===2)c.y=T.MathUtils.lerp(at.y,up.y,smooth(Math.max(0,(t-.72)/.28)))
  }
  lean=.19*(1-smooth(t))
  return c
 }
 if(pick){
  const ready=p.clone().add(localOffset(-.15,1.105,.145))
  yield stage(.45,t=>pose={center:ready,curl:0,weight:smooth(t)},{look:true})
  yield stage(.64,t=>{
   lean=.19*smooth(t)
   pose.center=ready.clone().lerp(at,smooth(t))
  },{look:true})
  yield stage(.39,t=>pose.curl=t,{look:true})
  carrying=true;halo.visible=false
  yield stage(1.04,t=>pose.center=path(t),{look:true})
  pose=null
 }else{
  pose={center:up,curl:1,weight:1}
  yield stage(.96,t=>pose.center=path(1-t),{look:true})
  cargo[kind].position.copy(pos);locations[kind]=dest;carrying=false
  yield stage(.36,t=>pose.curl=1-t,{look:true})
  const ready=p.clone().add(localOffset(-.16,1.12,.126))
  yield stage(.65,t=>{
   lean=.19*(1-smooth(t))
   pose.center=at.clone().lerp(ready,smooth(t))
   pose.center.y+=.045*Math.sin(Math.PI*t)
  },{look:true})
  yield stage(.46,t=>pose.weight=1-smooth(t),{look:true})
  pose=null
 }
 lean=0
 yield* stepBack()
}
function* perform(target){
 if(kind<0){
  statusLine.textContent='Walking to '+names[target];showLabel('Exploring the house')
  yield* visit(target,new V(rooms[target].X,0,target<3?-2.88:3.95))
  yield* rotate(0);statusLine.textContent='Arrived in '+names[target];return
 }
 let item=cargo[kind],src=locations[kind]
 showLabel(titles[kind]+'  /  '+names[target])
 say(kind)
 statusLine.textContent=kind===0?'Looking for your phone':'Preparing your order'
 if(mode!=='plan')view('follow')
 yield* rotate(0);yield stage(1.05)
 if(kind===0){
  const order=[current,4,5,3,1,0,2].filter((x,j,list)=>x>=0&&list.indexOf(x)===j)
  for(const i of order){
   statusLine.textContent='Searching • '+names[i]
   yield* visit(i,new V(rooms[i].X,0,i<3?-2.88:3.95))
   statusLine.textContent='Checking surfaces...'
   yield* rotate(Math.sign(pads[i][0])*1.35)
   yield stage(.79,t=>bot.rotation.y=Math.sign(pads[i][0])*(1.35+.46*smooth(t)),{look:true})
   if(locations[0]===i&&p.distanceTo(phone.position)<2.3){
    halo.visible=true;halo.position.copy(phone.position)
    statusLine.textContent='Phone found • '+names[i];say(4)
    yield stage(.92,undefined,{look:true});break
   }
  }
 }
 const a=anglePoint(item.position,src)
 if(kind>0)statusLine.textContent='Walking to the kitchen'
 if(kind===0||kind===3)a.pos.x-=Math.sign(a.yaw)*.235
 yield* visit(src,a.pos);yield* rotate(a.yaw);viewTask()
 if(kind===1){
  statusLine.textContent='Opening the cooler'
  yield stage(.91,t=>fridge.position.z=-.59-.54*smooth(t),{look:true})
 }
 if(kind===2){
  statusLine.textContent='Brewing coffee'
  stream.visible=true;yield stage(2.8,t=>{coffeeTop.visible=t>.45},{look:true});stream.visible=false
 }
 if(kind>0)say([0,10,9,11][kind])
 yield* handle(item.position.clone(),true)
 if(kind===1)yield stage(.8,t=>fridge.position.z=-1.13+.54*smooth(t))
 const finish=kind===0?sourcePhone(target):landing(target,kind)
 const b=anglePoint(finish,target)
 statusLine.textContent='Carrying to '+names[target]
 yield* visit(target,b.pos);yield* rotate(b.yaw)
 yield* handle(finish,false)
 statusLine.textContent='Delivered • '+names[target]
 showLabel(titles[kind]+' placed on the table')
 say(kind+5)
 yield stage(.58,undefined,{look:true})
 if(mode!=='plan'){
  view('follow')
  orbit.target.copy(p).add(new V(0,1.08,0))
  camera.position.copy(orbit.target).add(new V(-.55,.97,2.14))
  orbit.update()
 }
 yield* rotate(0)
 yield stage(.55)
}
function launch(which,target,forced){
 if(job||!bot)return
 kind=which;lock(true);halo.visible=false
 if(kind===0){
  const candidates=[0,1,2,3,4,5].filter(i=>i!==target)
  locations[0]=forced??candidates[Math.floor(Math.random()*candidates.length)]
  phone.position.copy(sourcePhone(locations[0]))
 }
 if(kind>0){locations[kind]=1;cargo[kind].position.copy(supply(kind));if(kind===2)coffeeTop.visible=false}
 job=perform(target);progress(0)
}
function progress(dt){
 if(!job)return
 if(!action){
  action=job.next().value
  if(!action){job=null;kind=-1;lock(false);return}
 }
 action.elapsed+=dt
 action.update(Math.min(1,action.elapsed/action.duration))
 if(action.elapsed>=action.duration){action=job.next().value;if(!action){job=null;kind=-1;lock(false)}}
}
