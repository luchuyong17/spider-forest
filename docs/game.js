var H={car:{hp:100,radius:1.7,speed:10.5,reverse:6,crouchSpeed:4.5,boostSpeed:15,accel:2.6,brake:5,turn:2.3,steer:7,slope:.75,dashSpeed:31,dashTime:.28,dashCooldown:.34,dashCharges:3,dashRefill:3},gun:{arc:Math.PI/3,damage:4,rate:7,speed:60,range:38,energy:3.5,overloadTime:5,overloadMult:2.2},noise:{gun:24,dash:17,drive:1.15,quiet:5},energy:{max:100,trickle:3,trickleCap:40,batteryTrickle:7,batteryCap:65,delay:1.2,lightning:90,cell:25,hide:17,hideBattery:26,hideDelay:.6},net:{range:7,halfAngle:1,drive:.5,busy:.9,timing:.45,heatOpen:9,heatFire:21,cool:26,overheatTime:3,orbitRadius:5,spin:3.7,gold:.55,assist:.35,homing:2.4,damage:45,perTurn:25,maxTurns:2,perfectMult:1.5,throwSpeed:30},counter:{energy:{fire:30,water:30,stone:35,wind:40,bolt:50},time:12,damage:80,stun:1.6,stir:6},stone:{heat:32,early:.6},hammer:{active:.3,shards:7,shardDamage:14},wind:{reach:7,pin:5,hold:1.2,drive:.3,armorHold:.6,boostTime:5},stealth:{sight:27,halfAngle:1,near:5,crouch:.5,fern:.15,loseAfter:4,searchTime:11,ambushRange:18,ambushDamage:25,backstab:70,back:1.8,ambushStun:1.8,alarm:16,scan:30},disguise:{time:1.2,sight:.4,spot:6},paint:[.8,1,.9],vision:{around:19,lamp:34,halfAngle:.5,crouch:13},stir:{shot:1,dash:3,spotted:9,kill:7,quietKill:2,loot:6,delay:3,calm:1.35,calmHidden:3.4},ram:{reach:2.5,damage:40,stun:.8,push:17,self:8,stir:30,keep:.12,bossSelf:14,bossReach:3.4},carry:{max:10,rattle:.2,noise:.06,dash:.12,gap:.75,dense:.4,spot:.3,sight:.02},home:{dock:.5},shield:{hp:130,stun:2.4,through:.75,stir:10,rest:.8,drop:2},veil:{spot:1.6},decoy:{time:7,wait:14,touch:4},steam:{radius:10,time:9,near:3.5},cannon:{full:3,damage:130,radius:1.3,speed:42},twin:{reach:6,heat:25},silent:{stir:.1,noise:.3},jump:{extra:.4,high:4.2},boss:{hp:460,gate:17,omen:4,stun:4,half:.7,guard:60},hunter:{omen:9,enter:46,walk:5.5,run:7.2,sight:30,halfAngle:.95,near:8,spot:4.5,ears:2,patience:24,hunch:.3,keep:9,rest:3,fuse:1.25,blast:4.2,blastDamage:20,wreck:12,shoveRange:5,shoveDamage:18,gunPower:4.5,reflectPower:70,perfectPower:100,stun:3,immune:6,grace:25},mage:{hp:100,walk:1.5,run:3.6,keepMin:11,keepMax:19,interrupt:40,stun:1.5,mercy:35},chase:{run:7.8,cast:27,cut:1.1,flank:9,guess:1,miss:.5,sight:56,fooled:1.2,search:3.6,roam:14,leash:62,back:3.4},spells:{fire:{windup:1.2,rest:2.2,speed:13,radius:.6,damage:18},water:{windup:1.1,rest:2,speed:12,radius:.7,damage:9},stone:{windup:1.5,rest:2.8,speed:11,radius:1.25,damage:28},wind:{windup:1.7,rest:5,speed:5.5,radius:2.4,damage:13},bolt:{windup:1.6,rest:2.6,speed:0,radius:1.5,damage:22}}},nn={fire:{sign:"\u706B",name:"\u706B\u7403",color:16726556,tip:"\u6309\u4F4F\u53F3\u9375\u63A5\u4F4F\uFF0C\u7E5E\u5230\u91D1\u8272\u90A3\u6BB5\u6642\u653E\u958B"},water:{sign:"\u6C34",name:"\u6C34\u7403",color:3116543,tip:"\u6309\u4F4F\u53F3\u9375\u5438\u8D70"},stone:{sign:"\u77F3",name:"\u6EFE\u77F3",color:14721068,tip:"\u7B49\u5708\u5708\u7E2E\u5230\u77F3\u982D\u4E0A\uFF0C\u8B8A\u91D1\u8272\u518D\u6309\u53F3\u9375"},wind:{sign:"\u98A8",name:"\u9F8D\u6372\u98A8",color:3528314,tip:"\u9760\u8FD1\u6642\u6309\u4F4F\u53F3\u9375\u6293\u4F4F\uFF0C\u6490\u5230\u6253\u6563"},bolt:{sign:"\u96F7",name:"\u9583\u96FB",color:11824127,tip:"\u9762\u5411\u5B83\u6309\u4F4F\u53F3\u9375\u63A5\u4E0B"}};var Rp=["fire","water","stone","wind","bolt"],vn=[...Rp,"rune"],ir={fire:"\u706B\u6676",water:"\u51DD\u6C34\u73E0",stone:"\u5CA9\u6838",wind:"\u98A8\u7FBD",bolt:"\u96F7\u7DDA\u5708",rune:"\u53E4\u7B26\u77F3"},Gi=s=>s==="rune"?15983536:nn[s].color,Gu=s=>s==="rune"?"\u7B26":nn[s].sign,sr=[{name:"\u96B1\u853D",note:"\u8EB2\u5F97\u66F4\u4E45\u3001\u66F4\u4E3B\u52D5",nodes:[{id:"radar",name:"\u5075\u6E2C\u96F7\u9054",brief:"\u5C0F\u5730\u5716\u6A19\u51FA\u6240\u6709\u9B54\u6CD5\u5E2B",text:"\u5C0F\u5730\u5716\u6A19\u51FA\u5168\u90E8\u7684\u9B54\u6CD5\u5E2B\uFF0C\u8EB2\u5728\u6697\u8655\u7684\u4E5F\u770B\u5F97\u5230\uFF0C\u5148\u770B\u6E05\u695A\u518D\u6C7A\u5B9A\u7E5E\u6216\u6253",cost:{bolt:1}},{id:"veil",name:"\u884C\u9032\u8FF7\u5F69",brief:"\u58D3\u4F4E\u6162\u6162\u958B\uFF0C\u8FF7\u5F69\u4E0D\u6703\u95DC",text:"\u58D3\u4F4E\u6162\u6162\u958B\uFF0C\u8FF7\u5F69\u4E5F\u4E0D\u6703\u95DC\uFF0C\u53EF\u4EE5\u96B1\u5F62\u7E5E\u5230\u80CC\u5F8C",cost:{water:2}},{id:"decoy",name:"\u6B98\u5F71\u8A98\u990C",brief:"\u88AB\u8FFD\u6642\u885D\u523A\u6703\u7559\u4E0B\u5047\u8ECA",text:"\u88AB\u8FFD\u7684\u6642\u5019\u885D\u523A\uFF0C\u539F\u5730\u6703\u7559\u4E0B\u4E00\u53F0\u6B98\u5F71\u5047\u8ECA\uFF0C\u5927\u5DEB\u5E2B\u548C\u9B54\u6CD5\u5E2B\u90FD\u5148\u53BB\u6253\u5B83",cost:{water:1,fire:1,rune:1}}]},{name:"\u63A5\u62DB",note:"\u628A\u9B54\u6CD5\u8B8A\u6210\u4F60\u7684\u6B66\u5668",nodes:[{id:"hammer",name:"\u788E\u77F3\u939A",brief:"\u6253\u788E\u6EFE\u77F3\u6703\u53CD\u64CA",text:"\u7528\u53F3\u9375\u6253\u788E\u6EFE\u77F3\u6642\uFF0C\u788E\u7247\u6703\u5C04\u5411\u6E96\u661F\uFF0C\u7DB2\u5B50\u4E5F\u4E0D\u6703\u8B8A\u71B1",cost:{stone:1}},{id:"boiler",name:"\u84B8\u6C23\u934B\u7210",brief:"\u63A5\u5230\u6C34\u7403\uFF0C\u653E\u958B\u53F3\u9375\u5674\u9727",text:"\u63A5\u4F4F\u6C34\u7403\u716E\u6210\u84B8\u6C23\uFF0C\u653E\u958B\u53F3\u9375\u5674\u51FA\u4E00\u5927\u7247\u767D\u9727\uFF0C\u5DEB\u5E2B\u770B\u4E0D\u5230\u4F60\uFF0C\u9023\u5927\u5DEB\u5E2B\u4E5F\u6703\u8DDF\u4E1F",cost:{water:1,fire:1}},{id:"twin",name:"\u96D9\u91CD\u7DB2",brief:"\u4E00\u6B21\u63A5\u5169\u62DB",text:"\u4E00\u6B21\u63A5\u5169\u62DB\uFF0C\u9023\u5927\u5DEB\u5E2B\u7684\u7D05\u5708\u4E5F\u63A5\u5F97\u4F4F",cost:{stone:1,wind:1,rune:1}}]},{name:"\u706B\u529B",note:"\u66F4\u5FEB\u6253\u5012\uFF0C\u4F46\u6BD4\u8F03\u5435",nodes:[{id:"battery",name:"\u84C4\u96FB\u7D44",brief:"\u80FD\u91CF\u81EA\u5DF1\u6062\u5FA9\u66F4\u591A",text:"\u80FD\u91CF\u81EA\u5DF1\u6062\u5FA9\u5F97\u66F4\u5FEB\uFF0C\u4E5F\u80FD\u6062\u5FA9\u5230\u66F4\u9AD8",cost:{fire:1}},{id:"coil",name:"\u96C6\u96FB\u5854",brief:"\u63A5\u9583\u96FB\u80FD\u91CF\u88DC\u6EFF",text:"\u7528\u53F3\u9375\u63A5\u4E0B\u9583\u96FB\u6642\u4E0D\u53D7\u50B7\uFF0C\u80FD\u91CF\u5E7E\u4E4E\u88DC\u6EFF\uFF0C\u6A5F\u69CD\u77ED\u66AB\u8D85\u8F09",cost:{bolt:2}},{id:"cannon",name:"\u84C4\u80FD\u7832",brief:"\u63A5\u6EFF\u4E09\u62DB\uFF0C\u5DE6\u9375\u5C04\u91CD\u7832",text:"\u6BCF\u63A5\u4E00\u62DB\u5B58\u4E00\u683C\uFF0C\u5B58\u6EFF\u4E09\u683C\uFF0C\u4E0B\u4E00\u6B21\u6309\u5DE6\u9375\u5C31\u662F\u4E00\u767C\u91CD\u7832\u3002\u6253\u5F97\u7834\u8B77\u76FE\uFF0C\u4E00\u767C\u5C31\u8B93\u5927\u5DEB\u5E2B\u505C\u4F4F",cost:{fire:1,bolt:1,rune:1}}]},{name:"\u6A5F\u52D5",note:"\u9003\u5F97\u6389\uFF0C\u4E5F\u7E5E\u5F97\u904E\u53BB",nodes:[{id:"armor",name:"\u5F37\u5316\u88DD\u7532",brief:"\u9F8D\u6372\u98A8\u4E00\u534A\u6642\u9593\u6253\u6563",text:"\u53F3\u9375\u6293\u4F4F\u9F8D\u6372\u98A8\u5F8C\uFF0C\u4E00\u534A\u6642\u9593\u5C31\u80FD\u6253\u6563\uFF0C\u9084\u6709\u4E00\u9663\u9806\u98A8\u52A0\u901F",cost:{wind:1}},{id:"silent",name:"\u975C\u97F3\u63A8\u9032",brief:"\u885D\u523A\u5E7E\u4E4E\u6C92\u6709\u52D5\u975C",text:"\u885D\u523A\u5E7E\u4E4E\u4E0D\u589E\u52A0\u52D5\u975C\uFF0C\u9760\u8FD1\u6642\u4E5F\u6562\u7528",cost:{wind:1,water:1}},{id:"jump",name:"\u8DF3\u8E8D\u817F",brief:"\u885D\u523A\u80FD\u8DF3\u904E\u5927\u77F3\u548C\u6A39",text:"\u885D\u523A\u6642\u80FD\u8DF3\u904E\u5927\u77F3\u3001\u8001\u6A39\u548C\u65B7\u7246\uFF0C\u76F4\u7DDA\u7529\u958B\u8FFD\u5175",cost:{wind:1,stone:1,rune:1}}]}],Is={id:"core",name:"\u7834\u5492\u6838\u5FC3",brief:"\u5927\u5DEB\u5E2B\u66AB\u505C\u6642\u6253\u5F97\u50B7\u4ED6",text:"\u5927\u5DEB\u5E2B\u88AB\u6253\u5230\u66AB\u505C\u7684\u6642\u5019\uFF0C\u4F60\u7684\u653B\u64CA\u50B7\u5F97\u4E86\u4ED6\u3002\u505A\u597D\u5F8C\u958B\u5230\u77F3\u9580\u524D\uFF0C\u4ED6\u6703\u89AA\u81EA\u5B88\u9580",cost:{fire:1,water:1,stone:1,wind:1,bolt:1,rune:1}},rr=2,wo=[...sr.flatMap(s=>s.nodes),Is],Ps=s=>wo.find(e=>e.id===s),ar=s=>{let e=sr.find(n=>n.nodes.some(i=>i.id===s))?.nodes??[],t=e.findIndex(n=>n.id===s);return t>0?e[t-1]:null},na=()=>({fire:0,water:0,stone:0,wind:0,bolt:0,rune:0});function rn(s){return()=>{s=s+1831565813|0;let e=Math.imul(s^s>>>15,1|s);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var To=(s,e)=>{let t=Math.imul(s,374761393)+Math.imul(e,668265263);return t=Math.imul(t^t>>>13,1274126177),((t^t>>>16)>>>0)/4294967296};function vt(s,e){let t=Math.floor(s),n=Math.floor(e),i=s-t,r=e-n,a=i*i*(3-2*i),o=r*r*(3-2*r),l=To(t,n),c=To(t+1,n),h=To(t,n+1),d=To(t+1,n+1);return l+(c-l)*a+(h-l)*o+(l-c-h+d)*a*o}var Qc={x:0,z:0},Be=(s,e)=>{s+=Qc.x,e+=Qc.z;let t=vt(s*.03+9,e*.03)*5;return 1.9*Math.sin(s*.115+e*.06+t)+1.25*Math.sin(e*.19-s*.09+t*.7)+.42*Math.sin(s*.36+e*.27+t)+.13*Math.sin(e*.85+s*.35)+vt(s*.4,e*.4)*.35},Oe=114,qe={x:0,z:96,r:7.5},Vi={x:0,z:98},or=(s,e)=>{let t=Math.hypot(s-qe.x,e-qe.z);return t<78?0:t<133?1:2},Hu=1.7,Ip=(s,e,t,n)=>{let i=n[0]-t[0],r=n[1]-t[1],a=Math.max(0,Math.min(1,((s-t[0])*i+(e-t[1])*r)/(i*i+r*r||1)));return Math.hypot(s-t[0]-i*a,e-t[1]-r*a)},Wu=(s,e,t)=>{let n=1e9;for(let i of s)for(let r=1;r<i.length;r++)n=Math.min(n,Ip(e,t,i[r-1],i[r]));return n},Eo=s=>s.kind!=="low"&&s.kind!=="log";function Pp(s){let e=Oe*2+1,t=new Uint8Array(e*e),n=new Uint8Array(e*e),i=(a,o)=>(o+Oe)*e+a+Oe;for(let a of s)if(Eo(a)){let o=a.r+Hu;for(let l=Math.ceil(a.z-o);l<=a.z+o;l++)for(let c=Math.ceil(a.x-o);c<=a.x+o;c++)Math.abs(c)<=Oe&&Math.abs(l)<=Oe&&Math.hypot(c-a.x,l-a.z)<o&&(t[i(c,l)]=1)}let r=[[Vi.x,Vi.z]];for(n[i(Vi.x,Vi.z)]=1;r.length;){let[a,o]=r.pop();for(let[l,c]of[[1,0],[-1,0],[0,1],[0,-1]]){let h=a+l,d=o+c;Math.hypot(h,d)>Oe-2||n[i(h,d)]||t[i(h,d)]||(n[i(h,d)]=1,r.push([h,d]))}}return(a,o)=>{for(let l=-2;l<=2;l++)for(let c=-2;c<=2;c++){let h=Math.round(a)+c,d=Math.round(o)+l;if(Math.abs(h)<=Oe&&Math.abs(d)<=Oe&&n[i(h,d)])return!0}return!1}}function Vu(s){let e=I=>I[Math.floor(s()*I.length)],t=I=>{for(let D=I.length-1;D>0;D--){let N=Math.floor(s()*(D+1));[I[D],I[N]]=[I[N],I[D]]}return I},n=[],i=[],r=[],a=[],o=[],l=(s()-.5)*1.7,c={x:Math.sin(l)*(Oe-2),z:-Math.cos(l)*(Oe-2)};for(let[I,D,N,Y,te]of[[0,3,34,72,9],[1,4,84,128,11],[2,3,138,184,13]])for(let ne=0,Se=0;ne<D&&Se<900;Se++){let J=(s()-.5)*Math.PI,me=N+s()*(Y-N),k=qe.x+Math.sin(J)*me,Z=qe.z-Math.cos(J)*me;Math.hypot(k,Z)<Oe-21&&a.every(K=>Math.hypot(K.x-k,K.z-Z)>37)&&Math.hypot(k-c.x,Z-c.z)>26&&(a.push({x:k,z:Z,r:te,band:I}),ne++)}let h=[{x:qe.x,z:qe.z-12},...a],d=(I,D)=>{let N=D.x-I.x,Y=D.z-I.z,te=Math.hypot(N,Y),ne=Math.max(3,Math.round(te/9)),Se=(s()-.5)*.36*te,J=(s()-.5)*7,me=[];for(let k=0;k<=ne;k++){let Z=k/ne,K=Math.sin(Z*Math.PI)*Se+Math.sin(Z*Math.PI*2)*J,ce=I.x+N*Z-Y/te*K,ue=I.z+Y*Z+N/te*K,fe=Math.hypot(ce,ue),xe=Math.max(Oe-11,k===ne?999:0);fe>xe&&(ce*=xe/fe,ue*=xe/fe),me.push([ce,ue])}return o.push(me),me};o.push([[qe.x,qe.z],[qe.x,qe.z-12]]);let u=(I,D)=>Math.hypot(h[I].x-h[D].x,h[I].z-h[D].z),f=new Set,g=(I,D)=>(f.add(`${Math.min(I,D)},${Math.max(I,D)}`),d(h[I],h[D])),v=[];for(let I=1;I<h.length;I++){let D=0;for(let N=1;N<I;N++)u(I,N)<u(I,D)&&(D=N);v.push({p:g(D,I),band:a[I-1].band})}let p=[];for(let I=0;I<h.length;I++)for(let D=I+1;D<h.length;D++)!f.has(`${I},${D}`)&&u(I,D)<75&&p.push([I,D]);p.sort((I,D)=>u(...I)-u(...D));for(let[I,D]of p.slice(0,4))g(I,D);let m=a.reduce((I,D)=>Math.hypot(D.x-c.x,D.z-c.z)<Math.hypot(I.x-c.x,I.z-c.z)?D:I);d(m,c).push([c.x*1.13,c.z*1.13]);let b=(I,D)=>Wu(o,I,D),M=["fire","stone","water","wind","bolt"],_=[t(["fire","stone","water",e(M.slice(0,3))]),t([...M,"wind","bolt"]),t([...M,e(M),e(M)])],A=[t([[1],[1],[1,1]]),t([[2],[1,1],[2,1],[1,1]]),t([[2,1],[2,1,1],[2,2]])];a.forEach((I,D)=>{let N=a.findIndex(Se=>Se.band===I.band),Y=A[I.band][D-N]??[1],te=s()*6.28,ne=I.band>0&&Y.length>1&&Y[1]===1&&s()<.4;Y.forEach((Se,J)=>{let me=te+J/Y.length*6.28,k=I.r*(.3+s()*.25);r.push({el:_[I.band].pop(),x:I.x+Math.cos(me)*k,z:I.z+Math.sin(me)*k,face:s()*6.28,group:D+1,level:Se,...ne&&J===1?{ambush:13}:{}})})});let S=(I,D,N,Y,te,ne=s()*6.28)=>{n.push({kind:I,x:D,z:N,r:Y,h:te,rot:ne,id:n.length})},x=Math.round(Oe*1.66);for(let I=0;I<x;I++){let D=I/x*Math.PI*2,N=Oe+1+s()*2.5,Y=Math.cos(D)*N,te=Math.sin(D)*N;Math.hypot(Y-c.x*1.05,te-c.z*1.05)>7&&S("cliff",Y,te,3+s()*.9,7+s()*7)}let y=(I,D,N)=>a.every(Y=>Math.hypot(I-Y.x,D-Y.z)>Y.r+N)&&Math.hypot(I-qe.x,D-qe.z)>qe.r+7+N,C=v.filter(I=>I.band===1).sort((I,D)=>D.p.length-I.p.length)[0]?.p??[];for(let I=1;I<C.length;I++)for(let D of[0,1/3,2/3])for(let N of[-1,1]){let[Y,te]=C[I-1],[ne,Se]=C[I],J=Math.hypot(ne-Y,Se-te),me=N*(8+s()),k=2.5+s()*.5,Z=Y+(ne-Y)*D-(Se-te)/J*me,K=te+(Se-te)*D+(ne-Y)/J*me;b(Z,K)>k+4.4&&y(Z,K,k)&&Math.hypot(Z,K)<Oe-6&&S("cliff",Z,K,k,6+s()*4)}let P=(I,D,N)=>S("rock",I,D,N*1.35,N*1.35*1.75),B=(I,D,N=1.1)=>S("low",I,D,N,1.15),G=(I,D,N)=>{for(let Y=-2;Y<=2;Y++)S("log",I+Math.cos(N)*Y*1.2,D-Math.sin(N)*Y*1.2,.75,1.1,N)},O=(I,D,N,Y)=>{for(let te=0;te<Y;te++){let ne=te-(Y-1)/2;S("wall",I+Math.cos(N)*ne*1.3,D-Math.sin(N)*ne*1.3,.85,2.6+s()*1.8,N)}},W=(I,D,N,Y=3.4,te=5)=>Math.hypot(I,D)<Oe-6-N&&b(I,D)>N+Y&&r.every(ne=>Math.hypot(I-ne.x,D-ne.z)>N+3)&&n.every(ne=>Math.hypot(I-ne.x,D-ne.z)>ne.r+N+te);for(let I of a){let D=(N,Y,te)=>{for(let ne=0,Se=0;ne<N&&Se<80;Se++){let J=s()*6.28,me=I.r*(.55+s()*.55),k=I.x+Math.cos(J)*me,Z=I.z+Math.sin(J)*me;W(k,Z,Y)&&(te(k,Z,J),ne++)}};D(2,2.8,(N,Y)=>P(N,Y,1.7+s()*.4)),I.band>0&&D(1,3.2,(N,Y,te)=>O(N,Y,-te+Math.PI/2,4+Math.floor(s()*2))),D(1,2.6,(N,Y,te)=>G(N,Y,-te+1.2+s()*.7)),D(2,1.5,(N,Y)=>B(N,Y,1.2+s()*.4));for(let N=0,Y=0;N<2&&Y<60;Y++){let te=s()*6.28,ne=I.r*(.8+s()*.5),Se=I.x+Math.cos(te)*ne,J=I.z+Math.sin(te)*ne;Math.hypot(Se,J)<Oe-6&&i.every(me=>Math.hypot(me.x-Se,me.z-J)>8)&&n.every(me=>!Eo(me)||Math.hypot(me.x-Se,me.z-J)>me.r+2)&&(i.push({x:Se,z:J,r:3.2}),N++)}}let w=[];for(let I=0,D=0;I<6&&D<400;D++){let N=e(e(o)),Y=N[0]+(s()-.5)*5,te=N[1]+(s()-.5)*5;Math.hypot(Y,te)<Oe-8&&Math.hypot(Y-qe.x,te-qe.z)>90&&w.every(ne=>Math.hypot(ne.x-Y,ne.z-te)>28)&&r.every(ne=>Math.hypot(ne.x-Y,ne.z-te)>9)&&n.every(ne=>Math.hypot(ne.x-Y,ne.z-te)>ne.r+2.5)&&(w.push({kind:I%2?"cell":"repair",x:Y,z:te}),I++)}let z=(I,D,N)=>{for(let Y=0,te=0;Y<I&&te<I*40;te++){let ne=(s()*2-1)*Oe,Se=(s()*2-1)*Oe;Math.hypot(ne,Se)<Oe-2&&y(ne,Se,N*.4-1)&&n.every(J=>Math.hypot(ne-J.x,Se-J.z)>J.r+N+7.5)&&w.every(J=>Math.hypot(ne-J.x,Se-J.z)>N+3)&&i.every(J=>Math.hypot(ne-J.x,Se-J.z)>J.r)&&b(ne,Se)>N+4.6&&(D(ne,Se),Y++)}};z(10,(I,D)=>i.push({x:I,z:D,r:3.2}),3),z(56,(I,D)=>S("moss",I,D,1.75,12),2),z(40,(I,D)=>P(I,D,1.7+s()*.9),2.8),z(18,(I,D)=>B(I,D,1.2+s()*.5),1.2),z(90,(I,D)=>S("pine",I,D,.95+s()*.4,17+s()*8),1.2);for(let[I,D,N]of[[-8.6,-1,1.9],[-8.6,2.4,1.9],[9.2,-2.4,1.9]])S("base",qe.x+I,qe.z+D,N,3,0);return{obstacles:n,ferns:i,pickups:w.map(I=>({...I,taken:!1})),spawns:r,camps:a,clearings:[{...qe,r:7},...a],paths:o,gate:c}}function Lp(s){let e=[],t=Pp(s.obstacles);s.camps.length<10&&e.push("\u906D\u9047\u9EDE\u653E\u4E0D\u4E0B"),s.pickups.length<6&&e.push("\u88DC\u7D66\u653E\u4E0D\u4E0B");for(let n of[...s.spawns,...s.camps,...s.pickups])t(n.x,n.z)||e.push("\u6709\u5730\u65B9\u958B\u4E0D\u5230");t(s.gate.x,s.gate.z)||e.push("\u77F3\u9580\u958B\u4E0D\u5230");for(let n of s.camps)s.obstacles.filter(i=>Eo(i)&&i.r>.8&&Math.hypot(i.x-n.x,i.z-n.z)<n.r+6).length<2&&e.push("\u906D\u9047\u9EDE\u6C92\u6709\u63A9\u9AD4");for(let n of["fire","stone","water","wind","bolt"])s.spawns.some(i=>i.el===n)||e.push("\u5C11\u4E00\u7A2E\u6750\u6599");return s.spawns.some(n=>or(n.x,n.z)===0&&n.level>1)&&e.push("\u9818\u5730\u9644\u8FD1\u592A\u5F37"),e}function zp(s,e,t){let n=Oe*2+1,i=(c,h)=>(h+Oe)*n+c+Oe,r=new Uint8Array(n*n),a=new Int32Array(n*n).fill(1e9),o=[[1,0,1,0],[-1,0,1,0],[0,1,1,0],[0,-1,1,0],[1,1,0,1],[1,-1,0,1],[-1,1,0,1],[-1,-1,0,1]];for(let c=-Oe;c<=Oe;c++)for(let h=-Oe;h<=Oe;h++)Math.hypot(h,c)<Oe-1&&(r[i(h,c)]=t(h,c)<3?5:11);for(let c of e)if(Eo(c)){let h=c.r+Hu;for(let d=Math.ceil(c.z-h);d<=c.z+h;d++)for(let u=Math.ceil(c.x-h);u<=c.x+h;u++)Math.abs(u)<=Oe&&Math.abs(d)<=Oe&&Math.hypot(u-c.x,d-c.z)<h&&(r[i(u,d)]=0)}let l=[];for(let c=-3;c<=3;c++)for(let h=-3;h<=3;h++){let d=Math.round(s.x)+h,u=Math.round(s.z)+c;Math.abs(d)<=Oe&&Math.abs(u)<=Oe&&r[i(d,u)]&&(a[i(d,u)]=0,(l[0]??=[]).push(i(d,u)))}for(let c=0;c<l.length;c++)for(let h of l[c]??[]){if(a[h]!==c)continue;let d=h%n-Oe,u=Math.floor(h/n)-Oe;for(let[f,g,,v]of o){let p=d+f,m=u+g;if(Math.abs(p)>Oe||Math.abs(m)>Oe)continue;let b=i(p,m),M=r[b];if(!M)continue;let _=c+(v?Math.round(M*1.41):M);_<a[b]&&(a[b]=_,(l[_]??=[]).push(b))}}return(c,h)=>{let d=Math.round(c),u=Math.round(h),f=1e9;for(let p=0;p<6&&f===1e9;p++)for(let m=-p;m<=p;m++)for(let b=-p;b<=p;b++){let M=Math.round(c)+b,_=Math.round(h)+m;Math.abs(M)<=Oe&&Math.abs(_)<=Oe&&a[i(M,_)]<f&&(f=a[i(M,_)],d=M,u=_)}let g=[],v=0;for(;f>0&&f<1e9&&g.length<900;){g.push({x:d,z:u});let p=d,m=u;for(let[b,M]of o){let _=d+b,A=u+M;Math.abs(_)<=Oe&&Math.abs(A)<=Oe&&a[i(_,A)]<f&&(f=a[i(_,A)],p=_,m=A)}if(p===d&&m===u)break;v+=Math.hypot(p-d,m-u),d=p,u=m}return{steps:g,length:v}}}var Ao=new Map;function Xu(s=7){Qc={x:s*137.31%900,z:s*71.77%900};let e=Ao.get(s);if(!e){let r=rn(s),a=1,o=Vu(r);for(;Lp(o).length&&a<40;)o=Vu(r),a++;e={map:o,tries:a},Ao.size>40&&Ao.clear(),Ao.set(s,e)}let t=e.map,n=null,i=(r,a)=>Wu(t.paths,r,a);return{...t,seed:s,tries:e.tries,toGate:(r,a)=>(n??=zp(t.gate,t.obstacles,i))(r,a),obstacles:t.obstacles.map(r=>({...r})),pickups:t.pickups.map(r=>({...r})),roadDist:i}}var eh=1e4;var th=s=>s.kind==="cliff"||s.kind==="base",ia=class{constructor(e,t){this.sim=e;this.rnd=t}sim;rnd;static ID=-1;state="away";stir=0;dread=0;x=0;z=0;yaw=0;t=0;sense=0;stagger=0;hp=H.boss.hp;duel=!1;hot=!1;marks=[];charge=0;goal={x:0,z:0};lead={x:0,z:0};pause=0;lost=0;rest=0;turnNo=0;immune=0;shove=0;alarm=0;quiet=9;grace=0;volley=0;volleyT=0;get here(){return this.state==="search"||this.state==="hunt"||this.state==="stun"}get calming(){let e=H.stir;return this.state!=="away"||this.quiet<=e.delay||this.stir<=0?0:this.sim.car.disguise>=1?e.calmHidden:e.calm}add(e){this.state==="away"&&(this.stir=Math.min(100,this.stir+e*(this.grace>0?.4:1)),this.quiet=0)}hush(){this.state==="away"&&(this.stir=0)}hear(e,t,n){this.state==="omen"&&n>30&&(this.lead={x:e,z:t}),!(this.state!=="search"||Math.hypot(e-this.x,t-this.z)>n)&&(this.lead={x:e,z:t},this.goal={x:e,z:t},this.pause=0,this.alarm<=0&&(this.alarm=3,this.t=Math.max(0,this.t-1.5)))}summon(e=this.sim.car.x,t=this.sim.car.z,n=!1){if(this.state!=="away")return;this.duel=n;let i=this.sim.car;this.state="omen",this.t=0,this.stir=100,this.lead={x:e,z:t},this.place(),this.sim.events.push({t:"omen",x:this.x,z:this.z})}place(){let e=this.sim.car,t=-1;for(let n=0;n<12;n++){let i=this.rnd()*Math.PI*2,r=e.x+Math.cos(i)*H.hunter.enter,a=e.z+Math.sin(i)*H.hunter.enter,o=Oe-4-Math.hypot(r,a),l=Math.min(o,0)+this.rnd()*.5;(n===0||l>t)&&(t=l,this.x=r,this.z=a)}}dismiss(){this.state!=="dead"&&(this.state="away",this.hot=!1,this.hp=H.boss.hp,this.duel=!1,this.stir=0,this.marks=[],this.grace=H.hunter.grace,this.sense=this.stagger=this.charge=this.volley=0)}sight(){let e=this.sim.car,t=H.hunter;return e.disguise>=1?(t.spot+this.sim.clatter*H.carry.spot)*this.sim.veiled:t.sight*(e.crouch?e.inFern?.3:.55:1)}sees(){let e=this.sim.car,t=H.hunter,n=Math.hypot(e.x-this.x,e.z-this.z);return!this.here||this.sim.safe||this.sim.fooled(this.x,this.z)||n>this.sight()?!1:(n<t.near*(e.crouch?.6:1)||Math.abs(Et(Lt(e.x-this.x,e.z-this.z)-this.yaw))<t.halfAngle)&&this.sim.blockAt(this.x,this.z,e.x,e.z,e.crouch)===1}get weak(){return this.state==="stun"&&this.sim.modules.has("core")}hit(e,t=0,n=!1){if(this.weak){this.hp-=t,this.sim.events.push({t:"bossHit",x:this.x,z:this.z,damage:t}),this.hp<=0&&(this.hp=0,this.state="dead",this.t=0,this.marks=[],this.charge=this.volley=this.stir=0,this.sim.events.push({t:"bossDown",x:this.x,z:this.z}));return}!this.here||this.state==="stun"||this.immune>0&&!n||((this.stagger+=e)>=100?(this.stagger=0,this.immune=H.hunter.immune,this.state="stun",this.t=this.sim.modules.has("core")?H.boss.stun:H.hunter.stun,this.charge=this.volley=0,this.sim.events.push({t:"hunterStun",x:this.x,z:this.z})):this.state==="search"&&this.spot())}bumped(){this.shove=2.5,this.state==="search"&&this.spot()}spot(){this.hot=!0,this.state="hunt",this.sense=1,this.lost=0,this.rest=1.1,this.sim.events.push({t:"hunterSpot",x:this.x,z:this.z})}step(e){let t=H.hunter,n=this.sim.car,i=this.sim.events;this.quiet+=e,this.alarm-=e,this.grace=Math.max(0,this.grace-e),this.immune=Math.max(0,this.immune-e),this.shove=Math.max(0,this.shove-e);let r=this.state==="omen"?Math.min(1,this.t/(this.duel?H.boss.omen:t.omen)):this.here?1:0;if(this.dread+=Math.max(-e*.35,Math.min(e*.6,r-this.dread)),this.stepMarks(e),this.state==="away"){this.stir=Math.max(0,this.stir-this.calming*e),this.stir>=100&&this.summon();return}if(this.state==="dead"){this.t+=e;return}if(this.state==="omen"){(this.t+=e)>=(this.duel?H.boss.omen:t.omen)&&(Math.hypot(this.x-n.x,this.z-n.z)<32&&this.place(),this.state="search",this.t=0,this.sense=0,this.goal={...this.lead},this.yaw=Lt(this.goal.x-this.x,this.goal.z-this.z),i.push({t:"hunterCome",x:this.x,z:this.z}));return}if(this.state==="leave"){(this.t+=e)>2.5&&(this.dismiss(),i.push({t:"escape",x:n.x,z:n.z}),this.sim.stats.escape++);return}if(this.state==="stun"){(this.t-=e)<=0&&(this.state="hunt",this.lost=0,this.rest=.8);return}let a=this.sees(),o=n.x-this.x,l=n.z-this.z,c=Math.hypot(o,l);if(this.stagger=Math.max(0,this.stagger-3*e),this.state==="search"){if(this.t+=e,a){this.sense+=e*(.7+2.2*(1-c/t.sight)),this.yaw=this.turn(Lt(o,l),e*1.5),this.sense>=1&&this.spot();return}this.sense=Math.max(0,this.sense-e*.4),this.pause>0?(this.pause-=e,this.yaw+=Math.sin(this.t*1.7)*1.7*e,this.pause<=0&&this.next()):this.walk(this.goal.x,this.goal.z,t.walk,e)&&(this.pause=1.8,this.wreck()),this.t>(this.duel?H.boss.guard:t.patience)&&(this.state="leave",this.t=0,i.push({t:"hunterLeave",x:this.x,z:this.z}));return}let h=this.sim.decoy;if(h){this.charge=this.volley=0,this.yaw=this.turn(Lt(h.x-this.x,h.z-this.z),e*3),(Math.hypot(h.x-this.x,h.z-this.z)<H.decoy.touch||this.walk(h.x,h.z,t.run,e))&&(this.sim.popDecoy(),this.marks.push({x:this.x,z:this.z,t:t.fuse}),this.state="search",this.t=0,this.sense=0,this.pause=1.8,this.lead={x:this.x,z:this.z},i.push({t:"hunterLost",x:this.x,z:this.z}));return}if(a)this.lost=0,this.lead={x:n.x+n.vx*.8,z:n.z+n.vz*.8},this.yaw=this.turn(Lt(o,l),e*3),c>t.keep&&this.walk(n.x,n.z,t.run,e);else if(this.lost+=e,this.walk(this.lead.x,this.lead.z,t.run,e)&&this.lost>1.2||this.lost>4){this.state="search",this.t=0,this.sense=.3,this.pause=1.8,this.charge=this.volley=0,i.push({t:"hunterLost",x:this.x,z:this.z}),this.wreck();return}if(c<t.shoveRange&&this.shove<=0&&n.dash<=0){this.shove=2.5;let d=Lt(o,l);n.kx=je(d)*22,n.kz=Qe(d)*22,n.v*=.3,this.sim.hurt(t.shoveDamage),i.push({t:"blast",x:this.x,z:this.z,r:t.shoveRange},{t:"hurt",x:n.x,z:n.z})}if(this.volley>0&&(this.volleyT-=e)<=0){this.volley--,this.volleyT=.42;let d=H.spells.fire,u=c/d.speed*.5,f=Lt(o+n.vx*u,l+n.vz*u);this.sim.shoot("fire",this.x+je(f)*2.5,this.z+Qe(f)*2.5,f,d.speed*1.15,d.radius,4.5,d.damage)}if(this.volley<=0&&(this.charge=Math.max(0,this.charge-e)),(this.rest-=e)<=0&&a)if(this.rest=t.rest*(this.hp<H.boss.hp/2?H.boss.half:1),this.charge=1.1,this.turnNo++%2)this.volley=3,this.volleyT=.5;else for(let d=0;d<3;d++){let u=.35+d*.55;this.marks.push({x:n.x+n.vx*u+(this.rnd()-.5)*3,z:n.z+n.vz*u+(this.rnd()-.5)*3,t:t.fuse+d*.28})}}stepMarks(e){let t=H.hunter,n=this.sim.car;for(let i of this.marks)if((i.t-=e)<=0){this.sim.events.push({t:"blast",x:i.x,z:i.z,r:t.blast});for(let r of[...this.sim.world.obstacles])!th(r)&&Math.hypot(r.x-i.x,r.z-i.z)<t.blast+r.r*.5&&this.sim.topple(r);if(this.sim.catchMark(i))continue;Math.hypot(n.x-i.x,n.z-i.z)<t.blast+.6&&n.dash<=0&&(this.sim.hurt(t.blastDamage),this.sim.events.push({t:"hurt",x:n.x,z:n.z}))}this.marks=this.marks.filter(i=>i.t>0)}next(){let e=this.sim.car,t=this.rnd()<H.hunter.hunch,n=this.rnd()*Math.PI*2,i=5+this.rnd()*13,r=t?e:this.lead;this.goal={x:r.x+Math.cos(n)*i,z:r.z+Math.sin(n)*i};let a=Math.hypot(this.goal.x,this.goal.z),o=Oe-4;a>o&&(this.goal.x*=o/a,this.goal.z*=o/a)}wreck(){let e=H.hunter.wreck,t=null;for(let n of this.sim.world.obstacles){if(th(n)||n.kind==="log"||n.kind==="low")continue;let i=Math.hypot(n.x-this.x,n.z-this.z);i<e&&(e=i,t=n)}t&&(this.marks.push({x:t.x,z:t.z,t:H.hunter.fuse}),this.charge=1)}turn(e,t){return Et(this.yaw+Math.max(-t,Math.min(t,Et(e-this.yaw))))}walk(e,t,n,i){let r=Lt(e-this.x,t-this.z);if(Math.hypot(e-this.x,t-this.z)<2.5)return!0;this.x+=je(r)*n*i,this.z+=Qe(r)*n*i,this.state==="search"&&(this.yaw=this.turn(r,i*2.2));let a=this.x-qe.x,o=this.z-qe.z,l=Math.hypot(a,o)||1,c=qe.r+5;l<c&&!this.hot&&(this.x=qe.x+a/l*c,this.z=qe.z+o/l*c);for(let h of[...this.sim.world.obstacles])!th(h)&&Math.hypot(h.x-this.x,h.z-this.z)<h.r+1.4&&this.sim.topple(h);return!1}};var nh=(s=0)=>({x:0,y:0,aim:s,fire:!1,net:!1,crouch:!1,dash:!1}),cs=Math.PI*2,Et=s=>(s=(s+Math.PI)%cs,(s<0?s+cs:s)-Math.PI),je=s=>-Math.sin(s),Qe=s=>-Math.cos(s),Lt=(s,e)=>Math.atan2(-s,-e),Co=s=>(s=Math.max(0,Math.min(1,s)),s*s*(3-2*s)),Hi=(s,e,t)=>Math.max(e,Math.min(t,s)),sa=class s{world;car={x:Vi.x,z:Vi.z,vx:0,vz:0,yaw:0,aim:0,hp:H.car.hp,energy:70,heat:0,dash:0,dashCd:0,dashDir:1,v:0,steer:0,kx:0,kz:0,gunCd:0,sinceShot:9,overheated:0,swing:0,boost:0,soaked:0,overload:0,charged:0,crouch:!1,brace:!1,net:!1,inFern:!1,spinning:0,netAge:9,busy:0,busy2:0,cells:0,steam:!1,lift:0,leap:0,hidden:!0,disguise:0,thrust:H.car.dashCharges};orb=null;gust=null;decoy=null;decoyWait=0;fogs=[];trigger=!1;modules=new Set;carry=na();store=na();docked=!0;parked=0;clank=0;lead=null;mages=[];shots=[];events=[];phase="play";paint=1;rumble=0;watched=!1;dim=0;time=0;gateOpen=!1;deaths=0;stats={reflect:0,perfect:0,smash:0,wind:0,charge:0,interrupt:0,sneak:0,kill:0,escape:0,ram:0,counter:0,power:0,trips:0,broke:0};hunter;cover;nextId=1;rnd;constructor(e=Math.random,t=0){this.world=Xu(t),this.rnd=e,this.cover=[...this.world.obstacles],this.hunter=new ia(this,e),this.mages=this.world.spawns.map(n=>this.freshMage(n.el,n.group,n.ambush??0,{x:n.x,z:n.z,face:n.face},n.level))}freshMage(e,t,n,i,r){return{id:this.nextId++,el:e,group:t,ambush:n,home:i,level:r,shield:r>1,x:i.x,z:i.z,yaw:i.face,hp:r>1?H.shield.hp:H.mage.hp,state:n?"hidden":"patrol",sense:0,t:0,wander:{x:i.x,z:i.z},cast:0,rest:1,poke:0,caught:!1,push:{x:0,z:0},castYaw:0,seen:{x:0,z:0},unseen:0,trail:{x:0,z:0},look:0,dodge:0,side:this.rnd()<.5?-1:1,moving:!1}}get branches(){return sr.filter(e=>e.nodes.every(t=>this.modules.has(t.id))).length}get veiled(){return Math.abs(this.car.v)>.6?H.veil.spot:1}fooled(e,t){let n=this.car,i=Math.hypot(n.x-e,n.z-t),r=H.steam;return i<r.near?!1:this.decoy?!0:this.fogs.some(a=>Math.hypot(a.x-n.x,a.z-n.z)<r.radius)}get load(){return vn.reduce((e,t)=>e+this.carry[t],0)}get clatter(){return Math.min(this.load,H.carry.max)}get inHome(){return Math.hypot(this.car.x-qe.x,this.car.z-qe.z)<qe.r}get safe(){return this.inHome&&!this.hunter.hot}get left(){return this.mages.filter(e=>e.state!=="dead").length}covers(e,t){return e.kind!=="low"&&e.kind!=="log"||t}blockAt(e,t,n,i,r){let a=n-e,o=i-t,l=a*a+o*o||1,c=1;for(let h of this.world.obstacles){if(!this.covers(h,r))continue;let d=((h.x-e)*a+(h.z-t)*o)/l;if(d<=0||d>=c)continue;let u=h.r*.9;(e+a*d-h.x)**2+(t+o*d-h.z)**2<u*u&&(c=d)}return c}hill(e){let t=this.car,n=Be(e.x,e.z)+2.8,i=Be(t.x,t.z)+(t.crouch?1.3:3.2),r=Math.ceil(Math.hypot(e.x-t.x,e.z-t.z)/2);for(let a=1;a<r;a++){let o=a/r;if(Be(e.x+(t.x-e.x)*o,e.z+(t.z-e.z)*o)>n+(i-n)*o)return!0}return!1}sees(e){return!this.safe&&!this.fooled(e.x,e.z)&&this.blockAt(e.x,e.z,this.car.x,this.car.z,this.car.crouch)===1&&!this.hill(e)}get haze(){return 1-.22*this.hunter.dread}topple(e){let t=this.world.obstacles.indexOf(e);t<0||(this.world.obstacles.splice(t,1),this.events.push({t:"topple",x:e.x,z:e.z,id:e.id}))}foes(){let e=this.mages.filter(t=>t.state!=="dead"&&t.state!=="hidden");return this.hunter.here&&e.push({id:ia.ID,x:this.hunter.x,z:this.hunter.z}),e}sightOf(e){let t=this.car,n=H.stealth,i=H.paint[this.paint]??1;return n.sight*(e.state==="search"?1.15:1)*i*(t.crouch?t.inFern?n.fern:n.crouch:1)*(1+(Math.min(1,H.disguise.sight+this.clatter*H.carry.sight)-1)*t.disguise)}senses(e){return this.car.crouch&&e.state!=="dead"&&e.state!=="hidden"&&Math.hypot(e.x-this.car.x,e.z-this.car.z)<H.stealth.scan}noise(e){let t=this.car;this.hunter.hear(t.x,t.z,e*H.hunter.ears);for(let n of this.mages)(n.state==="patrol"||n.state==="search")&&Math.hypot(n.x-t.x,n.z-t.z)<e&&(n.state==="patrol"&&this.events.push({t:"hear",x:n.x,z:n.z,el:n.el}),n.state="search",n.t=H.stealth.searchTime,n.look=0,n.seen={x:t.x,z:t.z})}spots(e,t){let n=this.car,i=H.vision,r=e-n.x,a=t-n.z,o=Math.abs(Et(Lt(r,a)-n.aim)),l=Co(this.dim),c=i.lamp+(i.around-i.lamp)*Co((o/i.halfAngle-.75)/.6),h=(c+(i.crouch-c)*l)*this.haze;return Math.hypot(r,a)<h*.88&&this.blockAt(n.x,n.z,e,t,!1)===1}static hop(e){return e.kind==="rock"||e.kind==="moss"||e.kind==="wall"||e.kind==="low"||e.kind==="log"}over(e){let t=this.car;return this.world.obstacles.some(n=>s.hop(n)&&n.kind!=="low"&&n.kind!=="log"&&Math.hypot(n.x-t.x,n.z-t.z)<n.r+H.car.radius+e)}ghost(){let e=this.car;!this.modules.has("decoy")||this.decoyWait>0||!(this.watched||this.hunter.state==="hunt")||(this.decoy={x:e.x,z:e.z,yaw:e.yaw,t:H.decoy.time},this.decoyWait=H.decoy.wait,this.events.push({t:"decoy",x:e.x,z:e.z}))}popDecoy(){this.decoy&&this.events.push({t:"decoyPop",x:this.decoy.x,z:this.decoy.z}),this.decoy=null}catchMark(e){let t=this.car;return!this.modules.has("twin")||!this.free()||Math.hypot(e.x-t.x,e.z-t.z)>H.twin.reach?!1:(this.occupy(),t.heat=Math.min(95,t.heat+H.twin.heat),this.events.push({t:"catchMark",x:e.x,z:e.z}),this.countered("fire"),!0)}collide(e,t,n,i=!1){for(let o of this.world.obstacles){if(n&&(o.kind==="low"||o.kind==="log")||i&&s.hop(o))continue;let l=e.x-o.x,c=e.z-o.z,h=t+o.r,d=l*l+c*c;if(d<h*h&&d>1e-6){let u=Math.sqrt(d);e.x=o.x+l/u*h,e.z=o.z+c/u*h}}let r=Math.hypot(e.x,e.z),a=Oe-2;r>a&&!(this.gateOpen&&Math.hypot(e.x-this.world.gate.x,e.z-this.world.gate.z)<9)&&(e.x*=a/r,e.z*=a/r)}step(e,t){if(this.phase!=="play")return;this.time+=e;let n=this.mages.filter(o=>o.state==="alert"||o.state==="search"),i=this.hunter.sees();this.car.hidden=!i&&!n.some(o=>this.sees(o)),this.watched=i&&this.hunter.state==="hunt"||n.some(o=>o.state==="alert"&&this.sees(o)&&!this.blends(o)),this.stepCar(e,t),this.stepRam(),this.stepTools(e,t),this.stepPickups(),this.stepHome(e);for(let o of this.mages)this.stepMage(o,e);this.hunter.step(e),this.stepShots(e);let r=this.hunter,a=this.world.gate;if(this.modules.has("core")&&r.state==="away"&&Math.hypot(this.car.x-a.x,this.car.z-a.z)<H.boss.gate&&(r.summon(this.car.x,this.car.z,!0),this.events.push({t:"duel",x:a.x,z:a.z})),!this.gateOpen&&r.state==="dead"){this.gateOpen=!0,this.shots=[];for(let o of this.mages)o.state!=="dead"&&(o.state="dead",o.t=0);this.events.push({t:"gateOpen",x:a.x,z:a.z})}this.gateOpen&&Math.hypot(this.car.x-this.world.gate.x,this.car.z-this.world.gate.z)<5&&(this.phase="won",this.events.push({t:"win",x:this.world.gate.x,z:this.world.gate.z}))}stepRam(){let e=this.car,t=H.ram,n=this.hunter;if(e.dash>0&&n.here&&Math.hypot(n.x-e.x,n.z-e.z)<t.bossReach){let r=Lt(e.x-n.x,e.z-n.z);if(e.dash=0,e.v=0,e.kx=je(r)*14,e.kz=Qe(r)*14,n.weak){let a=e.charged>0;e.charged=0,this.stats.ram++,this.events.push({t:"ram",x:n.x,z:n.z,boss:!1,power:a}),n.hit(0,a?H.counter.damage:t.damage);return}n.bumped(),this.events.push({t:"ram",x:n.x,z:n.z,boss:!0,power:!1},{t:"hurt",x:e.x,z:e.z}),this.hurt(t.bossSelf);return}for(let r of this.mages){if(r.state==="dead"||r.state==="hidden")continue;let a=Math.hypot(r.x-e.x,r.z-e.z);if(a>=t.reach)continue;let o=a>.05?Lt(r.x-e.x,r.z-e.z):e.yaw;if(e.dash>0){if(r.shield&&e.charged<=0){e.dash=0,e.v=0,e.kx=-je(o)*15,e.kz=-Qe(o)*15,this.stats.ram++,this.hunter.add(H.shield.stir),this.events.push({t:"block",x:r.x,z:r.z,el:r.el,id:r.id},{t:"hurt",x:e.x,z:e.z}),this.alarm(r),this.hurt(t.self);return}let l=e.charged>0,c=H.counter;e.charged=0,l&&this.stats.power++,e.dash=0,e.v*=t.keep,r.caught=!1,r.push={x:je(o)*t.push,z:Qe(o)*t.push},this.stats.ram++,this.hunter.add(l?c.stir:t.stir),this.events.push({t:"ram",x:r.x,z:r.z,boss:!1,power:l}),l||this.events.push({t:"hurt",x:e.x,z:e.z});let h=r.shield;if(h?(r.shield=!1,this.stats.broke++,this.events.push({t:"break",x:r.x,z:r.z,el:r.el}),r.state!=="alert"&&this.alarm(r)):this.damage(r,l?c.damage:t.damage,!1,0),r.hp>0&&(r.state="stun",r.t=h?H.shield.stun:l?c.stun:t.stun,r.cast=0,r.poke=0),l||this.hurt(t.self),this.phase!=="play")return;continue}r.x=e.x+je(o)*t.reach,r.z=e.z+Qe(o)*t.reach,this.collide(r,.6,!1),Math.abs(e.v)>1&&(r.state==="patrol"||r.state==="search")&&(this.events.push({t:"bump",x:r.x,z:r.z}),this.alarm(r))}}countered(e,t=H.counter.energy[e]){let n=this.car;n.energy=Math.min(H.energy.max,n.energy+t),n.charged=H.counter.time,this.stats.counter++,this.events.push({t:"counter",x:n.x,z:n.z,el:e,energy:t}),this.modules.has("cannon")&&n.cells<H.cannon.full&&(n.cells++,this.events.push({t:"store",x:n.x,z:n.z,n:n.cells}))}stepCar(e,t){let n=this.car,i=H.car;for(let b of["dash","dashCd","gunCd","overheated","swing","busy","busy2","boost","soaked","overload","charged","spinning"])n[b]=Math.max(0,n[b]-e);n.sinceShot+=e,n.aim=t.aim,n.crouch=t.crouch&&n.dash<=0,this.dim=Hi(this.dim+(n.crouch?3:-3)*e,0,1),n.brace=!!this.gust,n.thrust=Math.min(i.dashCharges,n.thrust+e/i.dashRefill),n.inFern=this.world.ferns.some(b=>Math.hypot(n.x-b.x,n.z-b.z)<b.r);let r=n.crouch?i.crouchSpeed:n.boost>0?i.boostSpeed:i.speed,a=t.y>=0?t.y*r:t.y*Math.min(r,i.reverse);n.brace?a*=H.wind.drive:n.net&&(a*=H.net.drive),n.soaked>0&&(a*=.6),n.spinning>0&&(a*=.25);let o=je(n.yaw),l=Qe(n.yaw),c=(Be(n.x+o*2.5,n.z+l*2.5)-Be(n.x-o*2.5,n.z-l*2.5))/5;if(a*=1-Hi(c*Math.sign(a)*i.slope,-.25,.45),t.dash&&n.dashCd<=0&&n.thrust<1)this.events.push({t:"noDash",x:n.x,z:n.z});else if(t.dash&&n.dashCd<=0){n.thrust-=1;let b=this.modules.has("silent");this.noise(H.noise.dash*(b?H.silent.noise:1)),this.hunter.add(H.stir.dash*(1+this.clatter*H.carry.dash)*(b?H.silent.stir:1)),this.ghost(),n.leap=0,n.dash=i.dashTime,n.dashCd=i.dashCooldown,n.dashDir=t.y<0?-1:1,this.events.push({t:"dash",x:n.x,z:n.z})}t.dash&&n.dash>0&&(this.lead=t.lead??null),this.lead!==null&&(n.dash<=0?this.lead=null:n.yaw=this.turn(n.yaw,this.lead,7*e));let h=this.modules.has("jump"),d=h&&n.v!==0&&this.over(1.2);if(h&&n.dash<=0&&n.leap>=0&&n.leap<H.jump.extra&&Math.abs(n.v)>i.dashSpeed*.8&&this.over(0)&&(n.dash=e,n.leap+=e),d&&n.dash>0&&n.lift<.1&&this.events.push({t:"jump",x:n.x,z:n.z}),n.lift+=((d&&n.dash>0?H.jump.high:0)-n.lift)*(1-Math.exp(-(n.dash>0?16:9)*e)),n.dash>0)n.v=n.dashDir*i.dashSpeed;else{let b=a*n.v<0||Math.abs(a)<Math.abs(n.v);n.v+=(a-n.v)*(1-Math.exp(-(b?i.brake:i.accel)*e))}n.steer+=(Hi(t.x,-1,1)-n.steer)*(1-Math.exp(-i.steer*e)),n.yaw=Et(n.yaw-n.steer*i.turn*Hi(n.v/4,-1,1)*(n.dash>0?1.7:1)*e);let u=Math.exp(-4*e);n.kx*=u,n.kz*=u,n.vx=je(n.yaw)*n.v+n.kx,n.vz=Qe(n.yaw)*n.v+n.kz;let f=n.x+n.vx*e,g=n.z+n.vz*e;n.x=f,n.z=g,this.collide(n,i.radius,!0,h&&n.dash>0);let v=Math.hypot(n.x-f,n.z-g);if(v>.001){let b=(n.x-f)/v,M=(n.z-g)/v,_=Math.sign(n.v)||1,A=Lt(je(n.yaw)*_,Qe(n.yaw)*_),S=-(b*je(A)+M*Qe(A));if(S>0){let x=Et(A-Lt(-b,-M))>=0?1:-1;n.yaw=Et(n.yaw+x*S*2.6*Math.min(1,Math.abs(t.y)+.2)*e),n.v*=1-Math.max(0,S-.55)*5*e}}n.spinning>0&&(n.yaw=Et(n.yaw+7*e)),(this.rumble+=e)>.5&&(this.rumble=0,Math.abs(n.v)>H.noise.quiet&&this.noise(Math.abs(n.v)*H.noise.drive*(1+this.clatter*H.carry.noise))),this.stepClatter(e);let p=n.crouch&&(Math.abs(n.v)<.6||this.modules.has("veil")&&Math.abs(n.v)<=i.crouchSpeed*1.3)&&!t.net&&n.sinceShot>.8&&!this.watched,m=n.disguise;n.disguise=Hi(n.disguise+(p?e/H.disguise.time:-4*e),0,1),m<1&&n.disguise>=1&&this.events.push({t:"cloak",x:n.x,z:n.z})}stepTools(e,t){let n=this.car,i=H.net,r=H.energy,a=this.modules.has("battery"),o=a?r.batteryCap:r.trickleCap,l=n.hidden&&(n.crouch||Math.abs(n.v)<1);n.energy>=o||(l&&n.sinceShot>r.hideDelay?n.energy=Math.min(o,n.energy+(a?r.hideBattery:r.hide)*e):n.sinceShot>r.delay&&(n.energy=Math.min(o,n.energy+(a?r.batteryTrickle:r.trickle)*e)));let c=n.net;n.net=t.net&&n.overheated<=0,n.netAge=n.net?c?n.netAge+e:0:9,n.net?n.heat+=(this.orb?i.heatFire:i.heatOpen)*e:n.heat=Math.max(0,n.heat-i.cool*e),this.orb&&(this.orb.angle+=i.spin*e,this.orb.turned+=i.spin*e,c&&!n.net&&this.throwOrb()),n.steam&&!n.net&&(n.steam=!1,this.fogs.push({x:n.x,z:n.z,t:H.steam.time}),this.events.push({t:"steam",x:n.x,z:n.z}));for(let d of this.fogs)d.t-=e;this.fogs=this.fogs.filter(d=>d.t>0),this.decoyWait-=e,this.decoy&&(this.decoy.t-=e)<=0&&this.popDecoy(),n.heat>=100&&(n.overheated=i.overheatTime,n.heat=99,n.net=!1,this.events.push({t:"overheat",x:n.x,z:n.z}),this.orb&&(this.orb=null,this.hurt(15)));let h=t.fire&&!this.trigger;if(this.trigger=t.fire,h&&n.cells>=H.cannon.full&&!this.orb&&!n.brace&&!n.net){let d=H.cannon,u=this.gunAim(t.aim,.2);n.cells=0,n.sinceShot=0,n.gunCd=.5,this.shoot("reflect",n.x+je(u)*3,n.z+Qe(u)*3,u,d.speed,d.radius,1.4,d.damage,!0),this.shots[this.shots.length-1].heavy=!0,n.kx-=je(u)*7,n.kz-=Qe(u)*7,this.events.push({t:"cannon",x:n.x,z:n.z}),this.noise(H.noise.gun),this.hunter.add(H.stir.dash)}if(t.fire&&!this.orb&&!n.brace&&!n.net&&n.gunCd<=0)if(n.energy>=H.gun.energy){let d=n.overload>0;n.gunCd=1/H.gun.rate,n.energy-=d?0:H.gun.energy,n.sinceShot=0;let u=this.gunAim(t.aim,.07)+(this.rnd()-.5)*.02;this.shoot("bullet",n.x+je(u)*2,n.z+Qe(u)*2,u,H.gun.speed,.15,H.gun.range/H.gun.speed,H.gun.damage*(d?H.gun.overloadMult:1),d),this.events.push({t:"shoot",x:n.x,z:n.z}),this.noise(H.noise.gun),this.hunter.add(H.stir.shot)}else n.gunCd=.4,this.events.push({t:"empty",x:n.x,z:n.z})}get slots(){let e=this.car;return(this.modules.has("twin")?2:1)-+!!this.orb-+!!this.orb?.twin-+!!this.gust-+(e.busy>0)-+(e.busy2>0)}free(){return this.car.net&&this.slots>0}occupy(e=H.net.busy){let t=this.car;t.busy>0?t.busy2=e:t.busy=e}inCone(e,t,n,i){let r=e-this.car.x,a=t-this.car.z;return Math.hypot(r,a)<n&&Math.abs(Et(Lt(r,a)-this.car.aim))<i}blends(e){return this.car.disguise>=1&&Math.hypot(e.x-this.car.x,e.z-this.car.z)>H.disguise.spot+this.clatter*H.carry.spot}inArc(e){return Math.abs(Et(e-this.car.yaw))<=H.gun.arc}gunAim(e,t=0){let n=this.car.yaw,i=r=>Et(n+Hi(Et(r-n),-H.gun.arc,H.gun.arc));return i(this.assist(i(e),t))}assist(e,t){let n=t,i=e;for(let r of this.foes()){if(!this.spots(r.x,r.z))continue;let a=Lt(r.x-this.car.x,r.z-this.car.z),o=Math.abs(Et(a-e));o<n&&Math.hypot(r.x-this.car.x,r.z-this.car.z)<46&&(n=o,i=a)}return i}orbAim(){if(!this.orb)return null;let e=this.car,t=H.net,n=e.aim-Math.PI/2;return{x:e.x+je(this.orb.angle)*t.orbitRadius,z:e.z+Qe(this.orb.angle)*t.orbitRadius,heading:e.aim,gold:n,grade:Math.abs(Et(this.orb.angle-n))<t.gold&&this.orb.turned>.4?"perfect":"good"}}throwOrb(){let e=H.net,t=this.orbAim(),n=Math.min(e.maxTurns,Math.floor(this.orb.turned/cs)),i=this.car,r=t.grade==="perfect",a=!!this.orb.twin;this.orb=null;let o=null,l=e.assist;for(let d of this.foes()){if(Math.hypot(d.x-i.x,d.z-i.z)>40||!this.spots(d.x,d.z))continue;let u=Math.abs(Et(Lt(d.x-i.x,d.z-i.z)-i.aim));u<l&&(l=u,o=d)}let c=o?o.x:i.x+je(i.aim)*24,h=o?o.z:i.z+Qe(i.aim)*24;this.stats.reflect++,r&&this.stats.perfect++,this.countered("fire"),this.shoot("reflect",t.x,t.z,Lt(c-t.x,h-t.z),e.throwSpeed,.8,2,(e.damage+n*e.perTurn)*(r?e.perfectMult:1),r),o&&(this.shots[this.shots.length-1].target=o.id),a&&(this.shoot("reflect",2*i.x-t.x,2*i.z-t.z,Lt(c-2*i.x+t.x,h-2*i.z+t.z),e.throwSpeed,.8,2,e.damage+n*e.perTurn),o&&(this.shots[this.shots.length-1].target=o.id)),this.events.push({t:"throw",x:t.x,z:t.z,grade:t.grade,turns:n})}shoot(e,t,n,i,r,a,o,l,c=!1){this.shots.push({id:this.nextId++,kind:e,x:t,z:n,y:1.5,vx:je(i)*r,vz:Qe(i)*r,r:a,life:o,age:0,damage:l,perfect:c,grip:0})}hurt(e){let t=this.car;this.phase==="play"&&(t.hp-=e,t.hp<=0&&(t.hp=0,this.phase="dead",this.deaths++,this.orb=null,this.events.push({t:"die",x:t.x,z:t.z}),this.spill()))}spill(){let e=this.load,t=this.car;if(!e)return;let n=this.opening(t.x,t.z);vn.filter(i=>this.carry[i]).forEach((i,r)=>this.world.pickups.push({kind:i,x:n.x+Math.cos(r*1.26)*1.4,z:n.z+Math.sin(r*1.26)*1.4,taken:!1,n:this.carry[i],lost:!0})),this.carry=na(),this.events.push({t:"spill",...n,n:e})}damage(e,t,n,i=t,r=!1){if(e.state==="dead"||e.state==="hidden")return;let a=e.shield&&r;if(a&&(e.shield=!1,this.stats.broke++,this.events.push({t:"break",x:e.x,z:e.z,el:e.el})),e.state==="patrol"||e.state==="search"){let o=this.car,l=H.stealth,c=Math.hypot(e.x-o.x,e.z-o.z)<l.ambushRange,h=n&&c,d=Math.abs(Et(Lt(o.x-e.x,o.z-e.z)-e.yaw))>l.back;this.alarm(e,h),h&&(e.caught=!0,t+=d?l.backstab:l.ambushDamage,this.stats.sneak++,this.events.push({t:"sneak",x:e.x,z:e.z,el:e.el,back:d}),e.state="stun",e.t=l.ambushStun)}if(a&&(t*=H.shield.through,e.state="stun",e.t=H.shield.stun,e.cast=0,e.poke=0),e.hp-=t,t>1&&this.events.push({t:"hit",x:e.x,z:e.z,damage:t,el:e.el}),e.hp<=0){if(e.state="dead",e.t=0,e.cast=0,this.stats.kill++,this.hunter.add(e.caught?H.stir.quietKill:H.stir.kill),this.events.push({t:"kill",x:e.x,z:e.z,el:e.el}),this.car.hp<H.mage.mercy&&this.world.pickups.push({kind:"repair",x:e.x,z:e.z,taken:!1,lost:!0}),this.world.pickups.push({kind:e.el,...this.opening(e.x,e.z),taken:!1,n:e.level>1?H.shield.drop:1}),e.level>1&&or(e.home.x,e.home.z)===2){let o=this.opening(e.x+2.4,e.z);this.world.pickups.push({kind:"rune",...o,taken:!1,n:1})}return}e.cast>0&&(e.poke+=i)>=H.mage.interrupt&&(e.cast=0,e.poke=0,e.state="stun",e.t=H.mage.stun,e.rest=1,this.stats.interrupt++,this.events.push({t:"interrupt",x:e.x,z:e.z,el:e.el}))}crackable(e){return e.shield&&this.car.charged>0&&Math.hypot(e.x-this.car.x,e.z-this.car.z)<34}opening(e,t){for(let n=0;n<14;n++)for(let i=0;i<12;i++){let r=e+Math.cos(i/12*cs)*n,a=t+Math.sin(i/12*cs)*n;if(Math.hypot(r,a)<Oe-4&&this.world.obstacles.every(o=>o.kind==="low"||o.kind==="log"||Math.hypot(o.x-r,o.z-a)>o.r+H.car.radius))return{x:r,z:a}}return{x:e,z:t}}alarm(e,t=!1){e.state!=="alert"&&!t&&this.hunter.add(H.stir.spotted),e.state!=="alert"&&this.events.push({t:"spot",x:e.x,z:e.z,el:e.el});for(let n of this.mages)(n===e||!t)&&n.group===e.group&&Math.hypot(n.x-e.x,n.z-e.z)<H.stealth.alarm&&(n===e||n.state==="patrol"||n.state==="search")&&(n.state="alert",n.sense=1,n.unseen=0,n.seen={x:this.car.x,z:this.car.z},n.rest=Math.max(n.rest,.5+this.rnd()))}stepMage(e,t){let n=this.car,i=H.stealth,r=n.x-e.x,a=n.z-e.z,o=Math.hypot(r,a),l=Lt(r,a);if(e.moving=!1,e.state==="dead"){e.t+=t;return}if(e.push.x||e.push.z){e.x+=e.push.x*t,e.z+=e.push.z*t;let C=Math.exp(-5*t);e.push.x*=C,e.push.z*=C,Math.hypot(e.push.x,e.push.z)<.4&&(e.push={x:0,z:0}),this.collide(e,.6,!1)}if(e.state==="hidden"){o<e.ambush&&(e.state="alert",e.rest=1.6+this.rnd()*1.5,e.sense=1,e.yaw=l,e.seen={x:n.x,z:n.z},this.events.push({t:"appear",x:e.x,z:e.z,el:e.el}));return}if(e.state==="stun"){(e.t-=t)<=0&&(e.state="alert",e.caught=!1,e.unseen=0,e.seen={x:n.x,z:n.z});return}let c=this.sees(e)&&(e.state!=="alert"||o<H.chase.sight*(n.crouch?.5:1))&&!this.blends(e);if(e.state==="patrol"||e.state==="search"){let C=this.sightOf(e),P=c&&o<C&&Math.abs(Et(l-e.yaw))<i.halfAngle,B=c&&o<i.near*(n.crouch?.6:1)*(1-.4*n.disguise);if(P||B){if(e.sense+=t*(.45+1.8*(1-o/i.sight)),e.sense>=1)return e.state="patrol",this.alarm(e);e.yaw=this.turn(e.yaw,l,t*.6)}else e.sense=Math.max(0,e.sense-t*.35);if(e.t-=t,e.state==="search"){let G=H.chase;if(Math.hypot(e.x-e.home.x,e.z-e.home.z)>G.leash&&(e.t=0),Math.hypot(e.seen.x-e.x,e.seen.z-e.z)>2&&e.look<=0)this.walk(e,e.seen.x,e.seen.z,G.search,t);else if(e.look<=0)e.look=1.4;else if(e.yaw+=Math.sin(this.time*2.6+e.id)*t*2.4,(e.look-=t)<=0){let O=this.rnd()*cs,W=4+this.rnd()*G.roam;e.seen={x:e.seen.x+Math.cos(O)*W,z:e.seen.z+Math.sin(O)*W};let w=Math.hypot(e.seen.x,e.seen.z);w>Oe-6&&(e.seen.x*=(Oe-6)/w,e.seen.z*=(Oe-6)/w)}e.t<=0&&(e.state="patrol",e.wander={...e.home},e.t=4)}else if(Math.hypot(e.wander.x-e.x,e.wander.z-e.z)>.6&&e.t>0)this.walk(e,e.wander.x,e.wander.z,Math.hypot(e.x-e.home.x,e.z-e.home.z)>9?H.chase.back:H.mage.walk,t);else if(e.t<-2.5){let G=this.rnd()*cs;e.wander={x:e.home.x+Math.cos(G)*5,z:e.home.z+Math.sin(G)*5},e.t=5}return}if(c)e.unseen=0,e.seen={x:n.x,z:n.z},e.trail={x:n.vx,z:n.vz};else if(e.unseen===0){let C=this.rnd()*cs,P=(.4+this.rnd()*.6)*H.chase.miss*o;e.seen.x+=Math.cos(C)*P,e.seen.z+=Math.sin(C)*P}else e.unseen<H.chase.guess&&(e.seen.x+=e.trail.x*t,e.seen.z+=e.trail.z*t);if(!c){if((e.unseen+=t)>(this.fooled(e.x,e.z)?H.chase.fooled:i.loseAfter)&&e.cast<=0){e.state="search",e.t=i.searchTime,e.look=0,e.sense=.4,this.events.push({t:"lost",x:e.x,z:e.z,el:e.el});return}}if(this.hunter.here||this.hunter.state==="omen"){e.cast=0,e.rest=Math.max(e.rest,2),e.yaw=this.turn(e.yaw,l,t*2),c&&this.hunter.hear(n.x,n.z,999);return}let h=H.spells[e.el];if(e.cast>0){if(e.cast+=t,e.el!=="bolt"||e.cast<h.windup-.35){let C=e.el==="bolt"?0:o/Math.max(h.speed,1)*.55;c&&(e.castYaw=Lt(r+n.vx*C,a+n.vz*C))}e.yaw=this.turn(e.yaw,e.castYaw,t*3),e.cast>=h.windup&&(e.cast=0,e.poke=0,e.rest=h.rest*(e.level>1?H.shield.rest:1)*(.85+this.rnd()*.4),this.release(e));return}e.yaw=this.turn(e.yaw,l,t*2),e.rest-=t;let d=c?o<H.mage.keepMin?-1:o>H.mage.keepMax?1:0:1,u=Math.cos(l)*e.side,f=-Math.sin(l)*e.side,g=c?e.x+je(l)*d*4+u*3:e.seen.x,v=c?e.z+Qe(l)*d*4+f*3:e.seen.z,p=H.chase,m=!c||o>H.mage.keepMax,b=this.mages.filter(C=>C.group===e.group&&C.state==="alert"),M=b.length>1?(b.indexOf(e)-(b.length-1)/2)*p.flank:0,_=m&&c?n.x+n.vx*p.cut+Math.cos(l)*M:g,A=m&&c?n.z+n.vz*p.cut-Math.sin(l)*M:v,S=e.x,x=e.z;e.dodge>0&&(e.dodge-=t);let y=m&&e.dodge>0;this.walk(e,y?e.x+u*4+je(l)*1.5:_,y?e.z+f*4+Qe(l)*1.5:A,m?c||e.unseen<1.2?p.run:p.search:d?H.mage.run:H.mage.run*.5,t,!1),Math.hypot(e.x-S,e.z-x)<(m?p.search*.35:H.mage.run*.2)*t&&(e.side*=-1,m&&(e.dodge=.7)),e.rest<=0&&c&&o<H.chase.cast&&(e.cast=.001,e.poke=0,e.castYaw=l,this.rnd()<.4&&(e.side*=-1),this.events.push({t:"cast",x:e.x,z:e.z,el:e.el}))}turn(e,t,n){return Et(e+Hi(Et(t-e),-n,n))}walk(e,t,n,i,r,a=!0){let o=Lt(t-e.x,n-e.z);if(this.fogs.some(u=>{let f=Math.hypot(e.x-u.x,e.z-u.z);return f<H.steam.radius&&Math.hypot(e.x+je(o)-u.x,e.z+Qe(o)-u.z)<f})){e.yaw=this.turn(e.yaw,o,r*3);return}e.x+=je(o)*i*r,e.z+=Qe(o)*i*r,e.moving=!0,this.collide(e,.6,!1);let l=e.x-qe.x,c=e.z-qe.z,h=Math.hypot(l,c)||1,d=qe.r+4;h<d&&(e.x=qe.x+l/h*d,e.z=qe.z+c/h*d);for(let u of this.mages)if(u!==e&&u.state!=="dead"&&u.state!=="hidden"){let f=Math.hypot(e.x-u.x,e.z-u.z);f<3&&f>.01&&(e.x+=(e.x-u.x)/f*r*2,e.z+=(e.z-u.z)/f*r*2)}a&&(e.yaw=this.turn(e.yaw,o,r*3))}release(e){let t=H.spells[e.el],n=e.castYaw,i=e.x+je(n)*1.4,r=e.z+Qe(n)*1.4;if(e.el!=="bolt")return this.shoot(e.el,i,r,n,t.speed,t.radius,e.el==="wind"?8:4.5,t.damage);let a=this.car,o=40,l=i+je(n)*o,c=r+Qe(n)*o,h=this.blockAt(i,r,l,c,a.crouch)*o,d=(a.x-i)*je(n)+(a.z-r)*Qe(n),u=Math.abs((a.x-i)*Qe(n)-(a.z-r)*je(n));if(d>0&&d<h&&u<t.radius)if(h=d,this.free()&&this.inCone(e.x,e.z,99,H.net.halfAngle)){this.occupy();let f=this.modules.has("coil");f?(a.overload=H.gun.overloadTime,this.stats.charge++):(a.heat=Math.min(95,a.heat+40),this.hurt(t.damage*.3)),this.events.push({t:"charge",x:a.x,z:a.z,stored:f}),this.phase==="play"&&this.countered("bolt",f?H.energy.lightning:void 0)}else a.dash<=0&&(this.hurt(t.damage),this.events.push({t:"hurt",x:a.x,z:a.z}));this.events.push({t:"bolt",x:i,z:r,x2:i+je(n)*h,z2:r+Qe(n)*h})}stepShots(e){let t=this.car;for(let n of this.shots){if(n.age+=e,n.life-=e,n.life<=0)continue;let i=n.x,r=n.z,a=t.x-n.x,o=t.z-n.z,l=Math.hypot(a,o);if(n.kind==="wind"){let d=Lt(a,o),u=H.spells.wind.speed;n.vx+=(je(d)*u-n.vx)*e*1.4,n.vz+=(Qe(d)*u-n.vz)*e*1.4}let c=n.target?this.foes().find(d=>d.id===n.target):null;if(c){let d=Math.hypot(n.vx,n.vz),u=this.turn(Lt(n.vx,n.vz),Lt(c.x-n.x,c.z-n.z),H.net.homing*e);n.vx=je(u)*d,n.vz=Qe(u)*d}n.kind==="stone"&&(n.vx*=1+.25*e,n.vz*=1+.25*e),n.x+=n.vx*e,n.z+=n.vz*e;let h=n.kind==="bullet"||n.kind==="reflect"||n.kind==="shard";if(n.kind!=="wind"&&(this.blockAt(i,r,n.x,n.z,!h&&(t.crouch||n.kind==="stone"))<1||this.world.obstacles.some(u=>u.kind!=="low"&&u.kind!=="log"&&Math.hypot(u.x-n.x,u.z-n.z)<u.r+(n.kind==="stone"?.6:0)))){n.life=0,this.events.push({t:"fizzle",x:n.x,z:n.z,kind:n.kind});continue}if(h){let d=this.hunter;if(d.here){let u=n.x-i,f=n.z-r,g=Hi(((d.x-i)*u+(d.z-r)*f)/(u*u+f*f||1),0,1);if(Math.hypot(i+u*g-d.x,r+f*g-d.z)<n.r+1.7){n.life=0,d.hit(n.kind==="reflect"?n.perfect?H.hunter.perfectPower:H.hunter.reflectPower:H.hunter.gunPower,n.damage,!!n.heavy),this.events.push({t:"fizzle",x:n.x,z:n.z,kind:n.kind});continue}}for(let u of this.mages){if(u.state==="dead"||u.state==="hidden")continue;let f=n.x-i,g=n.z-r,v=Hi(((u.x-i)*f+(u.z-r)*g)/(f*f+g*g||1),0,1);if(Math.hypot(i+f*v-u.x,r+g*v-u.z)<n.r+.65){n.life=0,this.damage(u,n.damage,!0,n.kind==="bullet"?n.damage:99,n.kind==="reflect"),n.kind==="reflect"&&this.events.push({t:"fizzle",x:u.x,z:u.z,kind:"reflect"});break}}continue}if(n.kind==="wind"){this.stepWind(n,l,e);continue}if(n.kind==="stone"){if(this.free()&&l<H.net.range){if(n.life=0,this.occupy(),t.netAge>H.net.timing){t.heat=Math.min(95,t.heat+H.stone.heat*1.4),this.hurt(n.damage*H.stone.early),this.events.push({t:"early",x:n.x,z:n.z},{t:"hurt",x:t.x,z:t.z},{t:"fizzle",x:n.x,z:n.z,kind:"stone"});continue}if(t.swing=H.hammer.active,this.stats.smash++,this.events.push({t:"smash",x:n.x,z:n.z}),this.countered("stone"),this.modules.has("hammer")){let d=this.assist(t.aim,.3);for(let u=0;u<H.hammer.shards;u++)this.shoot("shard",n.x,n.z,d+(u-(H.hammer.shards-1)/2)*.05,26,.3,.9,H.hammer.shardDamage)}else t.heat=Math.min(95,t.heat+H.stone.heat);continue}}else if(this.free()&&this.inCone(n.x,n.z,H.net.range,H.net.halfAngle)){n.life=0,n.kind==="fire"&&this.orb?(this.orb.twin=!0,this.events.push({t:"catchFire",x:n.x,z:n.z})):n.kind==="fire"?(this.orb={angle:Lt(n.x-t.x,n.z-t.z),turned:0},this.events.push({t:"catchFire",x:n.x,z:n.z})):(this.occupy(),this.modules.has("boiler")&&(t.steam=!0),t.heat=Math.max(0,t.heat-20),this.events.push({t:"soakUp",x:n.x,z:n.z}),this.countered("water"));continue}if(l<H.car.radius+n.r*.5&&t.dash<=0&&(n.life=0,this.hurt(n.damage),this.events.push({t:"hurt",x:t.x,z:t.z},{t:"fizzle",x:n.x,z:n.z,kind:n.kind}),n.kind==="water"&&(t.soaked=3,this.events.push({t:"soak",x:t.x,z:t.z})),n.kind==="stone"&&!t.brace)){let d=Math.hypot(n.vx,n.vz);t.kx=n.vx/d*14,t.kz=n.vz/d*14,t.v*=.4}}this.shots=this.shots.filter(n=>n.life>0)}stepWind(e,t,n){let i=this.car,r=H.wind,a=this.gust;if(a&&a.id===e.id){if(!i.net){this.gust=null,e.grip=0,this.events.push({t:"windSlip",x:e.x,z:e.z});return}a.held+=n,e.life=Math.max(e.life,1),e.vx=e.vz=0;let o=1-Math.exp(-8*n);e.x+=(i.x+je(i.aim)*r.pin-e.x)*o,e.z+=(i.z+Qe(i.aim)*r.pin-e.z)*o,a.held>=this.windHold&&(this.gust=null,e.life=0,this.occupy(H.net.busy*.5),this.stats.wind++,this.modules.has("armor")&&(i.boost=r.boostTime),this.events.push({t:"windOver",x:e.x,z:e.z}),this.countered("wind"));return}if(!a&&this.free()&&t<r.reach){this.gust={id:e.id,held:0},this.events.push({t:"windGrab",x:e.x,z:e.z});return}t>e.r+1||i.dash>0||(e.grip===0&&this.events.push({t:"hurt",x:i.x,z:i.z}),e.grip+=n,e.vx*=1-5*n,e.vz*=1-5*n,this.hurt(e.damage*n),i.spinning=.15,i.x+=(e.x-i.x)*n*2,i.z+=(e.z-i.z)*n*2,e.grip>1.8&&(e.life=0))}get windHold(){return this.modules.has("armor")?H.wind.armorHold:H.wind.hold}stoneCue(e){let t=Math.hypot(e.vx,e.vz)||1;return(Math.hypot(this.car.x-e.x,this.car.z-e.z)-H.net.range)/t-H.net.timing+.08}stepClatter(e){let t=this.car,n=this.clatter;!n||Math.abs(t.v)<=H.noise.quiet||(this.hunter.add(n*H.carry.rattle*e),(this.clank-=e)<=0&&(this.clank=H.carry.gap/(1+n*H.carry.dense)*(.7+this.rnd()*.6),this.events.push({t:"rattle",x:t.x,z:t.z,n})))}stepHome(e){let t=this.car;if(Math.hypot(t.x-qe.x,t.z-qe.z)>qe.r+2&&(this.docked=!1),this.inHome&&(!this.safe||this.load>0)&&(this.docked=!1),this.parked=this.safe&&Math.abs(t.v)<1?this.parked+e:0,this.docked||this.parked<H.home.dock)return;this.docked=!0;let n=this.carry,i=this.load>0;this.carry=na();for(let r of vn)this.store[r]+=n[r];if(Object.assign(t,{hp:H.car.hp,energy:H.energy.max,heat:0,overheated:0,thrust:H.car.dashCharges}),this.hunter.hush(),i){this.stats.trips++,this.mages=this.mages.map(r=>r.state==="dead"&&or(r.home.x,r.home.z)>0?this.freshMage(r.el,r.group,r.ambush,r.home,r.level):r);for(let r of this.world.pickups)!r.lost&&(r.kind==="repair"||r.kind==="cell")&&(r.taken=!1)}this.events.push({t:"home",x:t.x,z:t.z,got:n,fresh:i})}status(e){let t=Ps(e),n=ar(e);return this.modules.has(e)?"done":e===Is.id&&this.branches<rr||n&&!this.modules.has(n.id)?"locked":vn.every(i=>this.store[i]>=(t.cost[i]??0))?"ok":"short"}build(e){if(!this.safe||this.status(e)!=="ok")return!1;let t=Ps(e).cost;for(let n of vn)this.store[n]-=t[n]??0;return this.modules.add(e),this.events.push({t:"install",x:this.car.x,z:this.car.z,kind:e}),!0}stepPickups(){let e=this.car;for(let t of this.world.pickups)if(!(t.taken||Math.hypot(t.x-e.x,t.z-e.z)>3.4)){if(t.kind==="repair"){if(e.hp>=H.car.hp)continue;e.hp=Math.min(H.car.hp,e.hp+35)}else if(t.kind==="cell"){if(e.energy>=H.energy.max)continue;e.energy=Math.min(H.energy.max,e.energy+H.energy.cell)}else this.carry[t.kind]+=t.n??1;t.kind!=="repair"&&t.kind!=="cell"&&this.hunter.add(H.stir.loot),t.taken=!0,this.events.push({t:"pickup",x:t.x,z:t.z,kind:t.kind,n:t.n??1})}}respawn(){let e=this.car;Object.assign(e,{x:Vi.x,z:Vi.z,yaw:0,disguise:0,vx:0,vz:0,v:0,steer:0,kx:0,kz:0,hp:H.car.hp,energy:Math.max(60,e.energy),heat:0,overheated:0,soaked:0,boost:0,charged:0,spinning:0,net:!1,thrust:H.car.dashCharges}),this.hunter.dismiss(),this.shots=[],this.fogs=[],this.decoy=null,this.orb=this.gust=null,Object.assign(e,{cells:0,steam:!1,lift:0,busy:0,busy2:0}),this.phase="play",this.docked=!0,this.mages=this.mages.map(t=>t.state==="dead"?t:this.freshMage(t.el,t.group,t.ambush,t.home,t.level)),this.events.push({t:"respawn",x:e.x,z:e.z})}threat(){let e=this.car,t=1e9,n=null,i=!1;for(let a of this.shots){if(a.kind==="bullet"||a.kind==="reflect"||a.kind==="shard")continue;let o=e.x-a.x,l=e.z-a.z,c=Math.hypot(o,l);c<26&&o*a.vx+l*a.vz>0&&c<t&&(t=c,n=a.kind,i=a.kind==="stone"?this.stoneCue(a)<=0:c<(a.kind==="wind"?H.wind.reach+1:H.net.range+.5))}if(n)return{el:n,near:i};let r=this.mages.find(a=>a.el==="bolt"&&a.cast>.3&&this.sees(a));return r?{el:"bolt",near:r.cast>H.spells.bolt.windup-.5}:null}};var Ed=0,Oh=1,Cd=2;var qs=1,Rd=2,kr=3,bs=0,hn=1,Ot=2,es=0,Gr=1,Zt=2,Bh=3,kh=4,Id=5;var Ys=100,Pd=101,Ld=102,zd=103,Dd=104,Nd=200,Ud=201,Fd=202,Od=203,Gh=204,Vh=205,Bd=206,kd=207,Gd=208,Vd=209,Hd=210,Wd=211,Xd=212,qd=213,Yd=214,al=0,ol=1,ll=2,Er=3,cl=4,hl=5,ul=6,dl=7,kl=0,$d=1,Zd=2,Ii=0,Va=1,Ha=2,Wa=3,$s=4,Xa=5,qa=6,Ya=7;var Hh=300,ts=301,ys=302,$a=303,Za=304,wi=1e3,Qn=1001,fl=1002,Yt=1003,Gl=1004;var Ja=1005;var _n=1006,Jd=1007;var ns=1008;var In=1009,Wh=1010,Xh=1011,Vr=1012,Vl=1013,pi=1014,Sn=1015,ln=1016,Hl=1017,Wl=1018,Zs=1020,qh=35902,Yh=35899,$h=1021,Zh=1022,mi=1023,Ti=1026,Pi=1027,Hr=1028,Xl=1029,_s=1030,ql=1031;var Yl=1033,Ka=33776,ja=33777,Qa=33778,eo=33779,$l=35840,Zl=35841,Jl=35842,Kl=35843,jl=36196,Ql=37492,ec=37496,tc=37488,nc=37489,to=37490,ic=37491,sc=37808,rc=37809,ac=37810,oc=37811,lc=37812,cc=37813,hc=37814,uc=37815,dc=37816,fc=37817,pc=37818,mc=37819,gc=37820,xc=37821,vc=36492,bc=36494,yc=36495,_c=36283,Mc=36284,no=36285,Sc=36286;var va=2300,pl=2301,sl=2302,Rh=2303,Ih=2400,Ph=2401,Lh=2402;var Kd=3200;var io=0,jd=1,gi="",bn="srgb",ba="srgb-linear",ya="linear",Ct="srgb";var rl=7680;var Qd=519,ef=512,tf=513,nf=514,Jh=515,sf=516,rf=517,Kh=518,jh=519,Qh=35044;var eu="300 es",ei=2e3,Cr=2001;function Dp(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}var Np={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Np.Float16Array=Float16Array);function Up(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function _a(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function af(){let s=_a("canvas");return s.style.display="block",s}var qu={},Rr=null;function Ma(...s){let e="THREE."+s.shift();Rr?Rr("log",e,...s):console.log(e,...s)}function of(s){let e=s[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=s[1];t&&t.isStackTrace?s[0]+=" "+t.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function nt(...s){s=of(s);let e="THREE."+s.shift();if(Rr)Rr("warn",e,...s);else{let t=s[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...s)}}function tt(...s){s=of(s);let e="THREE."+s.shift();if(Rr)Rr("error",e,...s);else{let t=s[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...s)}}function Si(...s){let e=s.join(" ");e in qu||(qu[e]=!0,nt(...s))}function lf(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var cf={[al]:al,[ll]:ul,[cl]:cl,[Er]:hl,[ol]:ol,[ul]:ll,[dl]:dl,[hl]:Er},Ai=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,e);e.target=null}}},Cn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Yu=1234567,pa=Math.PI/180,Fs=180/Math.PI;function Ms(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Cn[s&255]+Cn[s>>8&255]+Cn[s>>16&255]+Cn[s>>24&255]+"-"+Cn[e&255]+Cn[e>>8&255]+"-"+Cn[e>>16&15|64]+Cn[e>>24&255]+"-"+Cn[t&63|128]+Cn[t>>8&255]+"-"+Cn[t>>16&255]+Cn[t>>24&255]+Cn[n&255]+Cn[n>>8&255]+Cn[n>>16&255]+Cn[n>>24&255]).toLowerCase()}function pt(s,e,t){return Math.max(e,Math.min(t,s))}function tu(s,e){return(s%e+e)%e}function Fp(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function Op(s,e,t){return s!==e?(t-s)/(e-s):0}function ma(s,e,t){return(1-t)*s+t*e}function Bp(s,e,t,n){return ma(s,e,1-Math.exp(-t*n))}function kp(s,e=1){return e-Math.abs(tu(s,e*2)-e)}function Gp(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function Vp(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function Hp(s,e){return s+Math.floor(Math.random()*(e-s+1))}function Wp(s,e){return s+Math.random()*(e-s)}function Xp(s){return s*(.5-Math.random())}function qp(s){s!==void 0&&(Yu=s);let e=Yu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Yp(s){return s*pa}function $p(s){return s*Fs}function Zp(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function Jp(s){return Math.pow(2,Math.ceil(Math.log2(s)))}function so(s){return Math.pow(2,Math.floor(Math.log2(s)))}function Kp(s,e,t,n,i){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),h=a((e+n)/2),d=r((e-n)/2),u=a((e-n)/2),f=r((n-e)/2),g=a((n-e)/2);switch(i){case"XYX":s.set(o*h,l*d,l*u,o*c);break;case"YZY":s.set(l*u,o*h,l*d,o*c);break;case"ZXZ":s.set(l*d,l*u,o*h,o*c);break;case"XZX":s.set(o*h,l*g,l*f,o*c);break;case"YXY":s.set(l*f,o*h,l*g,o*c);break;case"ZYZ":s.set(l*g,l*f,o*h,o*c);break;default:nt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function wc(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function nu(s,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return s;let t=wc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/t,-1)}function iu(s,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return s;let t=wc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*t)}var Li={DEG2RAD:pa,RAD2DEG:Fs,generateUUID:Ms,clamp:pt,euclideanModulo:tu,mapLinear:Fp,inverseLerp:Op,lerp:ma,damp:Bp,pingpong:kp,smoothstep:Gp,smootherstep:Vp,randInt:Hp,randFloat:Wp,randFloatSpread:Xp,seededRandom:qp,degToRad:Yp,radToDeg:$p,isPowerOfTwo:Zp,ceilPowerOfTwo:Jp,floorPowerOfTwo:so,setQuaternionFromProperEuler:Kp,normalize:iu,denormalize:nu},ye=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(pt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*i+e.x,this.y=r*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},kn=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],d=n[i+3],u=r[a+0],f=r[a+1],g=r[a+2],v=r[a+3];if(d!==v||l!==u||c!==f||h!==g){let p=l*u+c*f+h*g+d*v;p<0&&(u=-u,f=-f,g=-g,v=-v,p=-p);let m=1-o;if(p<.9995){let b=Math.acos(p),M=Math.sin(b);m=Math.sin(m*b)/M,o=Math.sin(o*b)/M,l=l*m+u*o,c=c*m+f*o,h=h*m+g*o,d=d*m+v*o}else{l=l*m+u*o,c=c*m+f*o,h=h*m+g*o,d=d*m+v*o;let b=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=b,c*=b,h*=b,d*=b}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,i,r,a){let o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],d=r[a],u=r[a+1],f=r[a+2],g=r[a+3];return e[t]=o*g+h*d+l*f-c*u,e[t+1]=l*g+h*u+c*d-o*f,e[t+2]=c*g+h*f+o*u-l*d,e[t+3]=h*g-o*d-l*u-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),d=o(r/2),u=l(n/2),f=l(i/2),g=l(r/2);switch(a){case"XYZ":this._x=u*h*d+c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d-u*f*g;break;case"YXZ":this._x=u*h*d+c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d+u*f*g;break;case"ZXY":this._x=u*h*d-c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d-u*f*g;break;case"ZYX":this._x=u*h*d-c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d+u*f*g;break;case"YZX":this._x=u*h*d+c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d-u*f*g;break;case"XZY":this._x=u*h*d-c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d+u*f*g;break;default:nt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],d=t[10],u=n+o+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-i)*f}else if(n>o&&n>d){let f=2*Math.sqrt(1+n-o-d);this._w=(h-l)/f,this._x=.25*f,this._y=(i+a)/f,this._z=(r+c)/f}else if(o>d){let f=2*Math.sqrt(1+o-n-d);this._w=(r-c)/f,this._x=(i+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-n-o);this._w=(a-i)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(pt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+i*c-r*l,this._y=i*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,i=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,i=-i,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion($u.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion($u.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*i-o*n),h=2*(o*t-r*i),d=2*(r*n-a*t);return this.x=t+l*c+a*d-o*h,this.y=n+l*h+o*c-r*d,this.z=i+l*d+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this.z=pt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this.z=pt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ih.copy(this).projectOnVector(e),this.sub(ih)}reflect(e){return this.sub(ih.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(pt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ih=new U,$u=new kn,at=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,i,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,l,c)}set(e,t,n,i,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=i,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],f=n[5],g=n[8],v=i[0],p=i[3],m=i[6],b=i[1],M=i[4],_=i[7],A=i[2],S=i[5],x=i[8];return r[0]=a*v+o*b+l*A,r[3]=a*p+o*M+l*S,r[6]=a*m+o*_+l*x,r[1]=c*v+h*b+d*A,r[4]=c*p+h*M+d*S,r[7]=c*m+h*_+d*x,r[2]=u*v+f*b+g*A,r[5]=u*p+f*M+g*S,r[8]=u*m+f*_+g*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+i*r*c-i*a*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=h*a-o*c,u=o*l-h*r,f=c*r-a*l,g=t*d+n*u+i*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return e[0]=d*v,e[1]=(i*c-h*n)*v,e[2]=(o*n-i*a)*v,e[3]=u*v,e[4]=(h*t-i*l)*v,e[5]=(i*r-o*t)*v,e[6]=f*v,e[7]=(n*l-c*t)*v,e[8]=(a*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-i*c,i*l,-i*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Si("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(sh.makeScale(e,t)),this}rotate(e){return Si("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(sh.makeRotation(-e)),this}translate(e,t){return Si("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(sh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},sh=new at,Zu=new at().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ju=new at().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function jp(){let s={enabled:!0,workingColorSpace:ba,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ct&&(i.r=Zi(i.r),i.g=Zi(i.g),i.b=Zi(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ct&&(i.r=Ar(i.r),i.g=Ar(i.g),i.b=Ar(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===gi?ya:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[ba]:{primaries:e,whitePoint:n,transfer:ya,toXYZ:Zu,fromXYZ:Ju,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:bn},outputColorSpaceConfig:{drawingBufferColorSpace:bn}},[bn]:{primaries:e,whitePoint:n,transfer:Ct,toXYZ:Zu,fromXYZ:Ju,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:bn}}}),s}var xt=jp();function Zi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Ar(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var lr,ml=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{lr===void 0&&(lr=_a("canvas")),lr.width=e.width,lr.height=e.height;let i=lr.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=lr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=_a("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=Zi(r[a]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Zi(t[n]/255)*255):t[n]=Zi(t[n]);return{data:t,width:e.width,height:e.height}}else return nt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Qp=0,Ir=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Qp++}),this.uuid=Ms(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(rh(i[a].image)):r.push(rh(i[a]))}else r=rh(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function rh(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?ml.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(nt("Texture: Unable to serialize Texture."),{})}var em=0,ah=new U,Mn=class s extends Ai{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=Qn,i=Qn,r=_n,a=ns,o=mi,l=In,c=s.DEFAULT_ANISOTROPY,h=gi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:em++}),this.uuid=Ms(),this.name="",this.source=new Ir(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ye(0,0),this.repeat=new ye(1,1),this.center=new ye(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new at,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ah).x}get height(){return this.source.getSize(ah).y}get depth(){return this.source.getSize(ah).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){nt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){nt(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Hh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case wi:e.x=e.x-Math.floor(e.x);break;case Qn:e.x=e.x<0?0:1;break;case fl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case wi:e.y=e.y-Math.floor(e.y);break;case Qn:e.y=e.y<0?0:1;break;case fl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Mn.DEFAULT_IMAGE=null;Mn.DEFAULT_MAPPING=Hh;Mn.DEFAULT_ANISOTROPY=1;var Dt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=pt(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,l=e.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],g=l[9],v=l[2],p=l[6],m=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-v)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+v)<.1&&Math.abs(g+p)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(c+1)/2,_=(f+1)/2,A=(m+1)/2,S=(h+u)/4,x=(d+v)/4,y=(g+p)/4;return M>_&&M>A?M<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(M),i=S/n,r=x/n):_>A?_<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(_),n=S/i,r=y/i):A<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(A),n=x/r,i=y/r),this.set(n,i,r,t),this}let b=Math.sqrt((p-g)*(p-g)+(d-v)*(d-v)+(u-h)*(u-h));return Math.abs(b)<.001&&(b=1),this.x=(p-g)/b,this.y=(d-v)/b,this.z=(u-h)/b,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this.z=pt(this.z,e.z,t.z),this.w=pt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this.z=pt(this.z,e,t),this.w=pt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},gl=class extends Ai{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:_n,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Dt(0,0,e,t),this.scissorTest=!1,this.viewport=new Dt(0,0,e,t),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new Mn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:_n,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let i=this._depthTexture;this.textures.length===0&&i!==null&&i.renderTarget===this&&(i.image.width=e,i.image.height=t,i.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new Ir(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Kt=class extends gl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Sa=class extends Mn{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Yt,this.minFilter=Yt,this.wrapR=Qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var xl=class extends Mn{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Yt,this.minFilter=Yt,this.wrapR=Qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var lt=class s{static{this.prototype.isMatrix4=!0}constructor(e,t,n,i,r,a,o,l,c,h,d,u,f,g,v,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,l,c,h,d,u,f,g,v,p)}set(e,t,n,i,r,a,o,l,c,h,d,u,f,g,v,p){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=i,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=d,m[14]=u,m[3]=f,m[7]=g,m[11]=v,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,i=1/cr.setFromMatrixColumn(e,0).length(),r=1/cr.setFromMatrixColumn(e,1).length(),a=1/cr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let u=a*h,f=a*d,g=o*h,v=o*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=f+g*c,t[5]=u-v*c,t[9]=-o*l,t[2]=v-u*c,t[6]=g+f*c,t[10]=a*l}else if(e.order==="YXZ"){let u=l*h,f=l*d,g=c*h,v=c*d;t[0]=u+v*o,t[4]=g*o-f,t[8]=a*c,t[1]=a*d,t[5]=a*h,t[9]=-o,t[2]=f*o-g,t[6]=v+u*o,t[10]=a*l}else if(e.order==="ZXY"){let u=l*h,f=l*d,g=c*h,v=c*d;t[0]=u-v*o,t[4]=-a*d,t[8]=g+f*o,t[1]=f+g*o,t[5]=a*h,t[9]=v-u*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let u=a*h,f=a*d,g=o*h,v=o*d;t[0]=l*h,t[4]=g*c-f,t[8]=u*c+v,t[1]=l*d,t[5]=v*c+u,t[9]=f*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let u=a*l,f=a*c,g=o*l,v=o*c;t[0]=l*h,t[4]=v-u*d,t[8]=g*d+f,t[1]=d,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*d+g,t[10]=u-v*d}else if(e.order==="XZY"){let u=a*l,f=a*c,g=o*l,v=o*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=u*d+v,t[5]=a*h,t[9]=f*d-g,t[2]=g*d-f,t[6]=o*h,t[10]=v*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(tm,e,nm)}lookAt(e,t,n){let i=this.elements;return Yn.subVectors(e,t),Yn.lengthSq()===0&&(Yn.z=1),Yn.normalize(),hs.crossVectors(n,Yn),hs.lengthSq()===0&&(Math.abs(n.z)===1?Yn.x+=1e-4:Yn.z+=1e-4,Yn.normalize(),hs.crossVectors(n,Yn)),hs.normalize(),Ro.crossVectors(Yn,hs),i[0]=hs.x,i[4]=Ro.x,i[8]=Yn.x,i[1]=hs.y,i[5]=Ro.y,i[9]=Yn.y,i[2]=hs.z,i[6]=Ro.z,i[10]=Yn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],f=n[13],g=n[2],v=n[6],p=n[10],m=n[14],b=n[3],M=n[7],_=n[11],A=n[15],S=i[0],x=i[4],y=i[8],C=i[12],P=i[1],B=i[5],G=i[9],O=i[13],W=i[2],w=i[6],z=i[10],I=i[14],D=i[3],N=i[7],Y=i[11],te=i[15];return r[0]=a*S+o*P+l*W+c*D,r[4]=a*x+o*B+l*w+c*N,r[8]=a*y+o*G+l*z+c*Y,r[12]=a*C+o*O+l*I+c*te,r[1]=h*S+d*P+u*W+f*D,r[5]=h*x+d*B+u*w+f*N,r[9]=h*y+d*G+u*z+f*Y,r[13]=h*C+d*O+u*I+f*te,r[2]=g*S+v*P+p*W+m*D,r[6]=g*x+v*B+p*w+m*N,r[10]=g*y+v*G+p*z+m*Y,r[14]=g*C+v*O+p*I+m*te,r[3]=b*S+M*P+_*W+A*D,r[7]=b*x+M*B+_*w+A*N,r[11]=b*y+M*G+_*z+A*Y,r[15]=b*C+M*O+_*I+A*te,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],d=e[6],u=e[10],f=e[14],g=e[3],v=e[7],p=e[11],m=e[15],b=l*f-c*u,M=o*f-c*d,_=o*u-l*d,A=a*f-c*h,S=a*u-l*h,x=a*d-o*h;return t*(v*b-p*M+m*_)-n*(g*b-p*A+m*S)+i*(g*M-v*A+m*x)-r*(g*_-v*S+p*x)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-n*(r*h-o*l)+i*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=e[9],u=e[10],f=e[11],g=e[12],v=e[13],p=e[14],m=e[15],b=t*o-n*a,M=t*l-i*a,_=t*c-r*a,A=n*l-i*o,S=n*c-r*o,x=i*c-r*l,y=h*v-d*g,C=h*p-u*g,P=h*m-f*g,B=d*p-u*v,G=d*m-f*v,O=u*m-f*p,W=b*O-M*G+_*B+A*P-S*C+x*y;if(W===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/W;return e[0]=(o*O-l*G+c*B)*w,e[1]=(i*G-n*O-r*B)*w,e[2]=(v*x-p*S+m*A)*w,e[3]=(u*S-d*x-f*A)*w,e[4]=(l*P-a*O-c*C)*w,e[5]=(t*O-i*P+r*C)*w,e[6]=(p*_-g*x-m*M)*w,e[7]=(h*x-u*_+f*M)*w,e[8]=(a*G-o*P+c*y)*w,e[9]=(n*P-t*G-r*y)*w,e[10]=(g*S-v*_+m*b)*w,e[11]=(d*_-h*S-f*b)*w,e[12]=(o*C-a*B-l*y)*w,e[13]=(t*B-n*C+i*y)*w,e[14]=(v*M-g*A-p*b)*w,e[15]=(h*A-d*M+u*b)*w,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,a){return this.set(1,n,r,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,d=o+o,u=r*c,f=r*h,g=r*d,v=a*h,p=a*d,m=o*d,b=l*c,M=l*h,_=l*d,A=n.x,S=n.y,x=n.z;return i[0]=(1-(v+m))*A,i[1]=(f+_)*A,i[2]=(g-M)*A,i[3]=0,i[4]=(f-_)*S,i[5]=(1-(u+m))*S,i[6]=(p+b)*S,i[7]=0,i[8]=(g+M)*x,i[9]=(p-b)*x,i[10]=(1-(u+v))*x,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=cr.set(i[0],i[1],i[2]).length(),o=cr.set(i[4],i[5],i[6]).length(),l=cr.set(i[8],i[9],i[10]).length();r<0&&(a=-a),li.copy(this);let c=1/a,h=1/o,d=1/l;return li.elements[0]*=c,li.elements[1]*=c,li.elements[2]*=c,li.elements[4]*=h,li.elements[5]*=h,li.elements[6]*=h,li.elements[8]*=d,li.elements[9]*=d,li.elements[10]*=d,t.setFromRotationMatrix(li),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,i,r,a,o=ei,l=!1){let c=this.elements,h=2*r/(t-e),d=2*r/(n-i),u=(t+e)/(t-e),f=(n+i)/(n-i),g,v;if(l)g=r/(a-r),v=a*r/(a-r);else if(o===ei)g=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===Cr)g=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,r,a,o=ei,l=!1){let c=this.elements,h=2/(t-e),d=2/(n-i),u=-(t+e)/(t-e),f=-(n+i)/(n-i),g,v;if(l)g=1/(a-r),v=a/(a-r);else if(o===ei)g=-2/(a-r),v=-(a+r)/(a-r);else if(o===Cr)g=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},cr=new U,li=new lt,tm=new U(0,0,0),nm=new U(1,1,1),hs=new U,Ro=new U,Yn=new U,Ku=new lt,ju=new kn,Gn=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],d=i[2],u=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(pt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-pt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(pt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-pt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(pt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-pt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:nt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Ku.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ku,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ju.setFromEuler(this),this.setFromQuaternion(ju,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Gn.DEFAULT_ORDER="XYZ";var wa=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},im=0,Qu=new U,hr=new kn,Wi=new lt,Io=new U,ra=new U,sm=new U,rm=new kn,ed=new U(1,0,0),td=new U(0,1,0),nd=new U(0,0,1),id={type:"added"},am={type:"removed"},ur={type:"childadded",child:null},oh={type:"childremoved",child:null},lh=!0,ch=!0,$t=class s extends Ai{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:im++}),this.uuid=Ms(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new U,t=new Gn,n=new kn,i=new U(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new lt},normalMatrix:{value:new at}}),this.matrix=new lt,this.matrixWorld=new lt,this.matrixAutoUpdate=lh,this.matrixWorldAutoUpdate=ch,this.matrixWorldNeedsUpdate=!1,this.layers=new wa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return hr.setFromAxisAngle(e,t),this.quaternion.multiply(hr),this}rotateOnWorldAxis(e,t){return hr.setFromAxisAngle(e,t),this.quaternion.premultiply(hr),this}rotateX(e){return this.rotateOnAxis(ed,e)}rotateY(e){return this.rotateOnAxis(td,e)}rotateZ(e){return this.rotateOnAxis(nd,e)}translateOnAxis(e,t){return Qu.copy(e).applyQuaternion(this.quaternion),this.position.add(Qu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ed,e)}translateY(e){return this.translateOnAxis(td,e)}translateZ(e){return this.translateOnAxis(nd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Wi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Io.copy(e):Io.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),ra.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Wi.lookAt(ra,Io,this.up):Wi.lookAt(Io,ra,this.up),this.quaternion.setFromRotationMatrix(Wi),i&&(Wi.extractRotation(i.matrixWorld),hr.setFromRotationMatrix(Wi),this.quaternion.premultiply(hr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(tt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(id),ur.child=e,this.dispatchEvent(ur),ur.child=null):tt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(am),oh.child=e,this.dispatchEvent(oh),oh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Wi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Wi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Wi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(id),ur.child=e,this.dispatchEvent(ur),ur.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ra,e,sm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ra,rm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,i=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*i,r[13]+=n-r[1]*t-r[5]*n-r[9]*i,r[14]+=i-r[2]*t-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(i.count=this.count),this.isInstancedMesh&&(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(i.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));i.material=o}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),d=a(e.shapes),u=a(e.skeletons),f=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=i,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Si('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),lh}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Si('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),lh=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Si('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ch}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Si('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ch=e}};$t.DEFAULT_UP=new U(0,1,0);var Xe=class extends $t{constructor(){super(),this.isGroup=!0,this.type="Group"}},om={type:"move"},Pr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Xe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Xe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Xe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let v of e.hand.values()){let p=t.getJointPose(v,n),m=this._getHandJoint(c,v);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,g=.005;c.inputState.pinching&&u>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(om)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Xe;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},hf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ci={h:0,s:0,l:0},Ls={h:0,s:0,l:0};function hh(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var Ae=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=bn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,xt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=xt.workingColorSpace){return this.r=e,this.g=t,this.b=n,xt.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=xt.workingColorSpace){if(e=tu(e,1),t=pt(t,0,1),n=pt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=hh(a,r,e+1/3),this.g=hh(a,r,e),this.b=hh(a,r,e-1/3)}return xt.colorSpaceToWorking(this,i),this}setStyle(e,t=bn){function n(r){r!==void 0&&parseFloat(r)<1&&nt("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:nt("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);nt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=bn){let n=hf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):nt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Zi(e.r),this.g=Zi(e.g),this.b=Zi(e.b),this}copyLinearToSRGB(e){return this.r=Ar(e.r),this.g=Ar(e.g),this.b=Ar(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=bn){return xt.workingToColorSpace(Rn.copy(this),e),Math.round(pt(Rn.r*255,0,255))*65536+Math.round(pt(Rn.g*255,0,255))*256+Math.round(pt(Rn.b*255,0,255))}getHexString(e=bn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=xt.workingColorSpace){xt.workingToColorSpace(Rn.copy(this),t);let n=Rn.r,i=Rn.g,r=Rn.b,a=Math.max(n,i,r),o=Math.min(n,i,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case n:l=(i-r)/d+(i<r?6:0);break;case i:l=(r-n)/d+2;break;case r:l=(n-i)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=xt.workingColorSpace){return xt.workingToColorSpace(Rn.copy(this),t),e.r=Rn.r,e.g=Rn.g,e.b=Rn.b,e}getStyle(e=bn){xt.workingToColorSpace(Rn.copy(this),e);let t=Rn.r,n=Rn.g,i=Rn.b;return e!==bn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(ci),this.setHSL(ci.h+e,ci.s+t,ci.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ci),e.getHSL(Ls),ci.s===0&&(ci.h=Ls.h),Ls.s===0&&(Ls.h=ci.h);let n=ma(ci.h,Ls.h,t),i=ma(ci.s,Ls.s,t),r=ma(ci.l,Ls.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Rn=new Ae;Ae.NAMES=hf;var Ta=class s{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ae(e),this.density=t}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Os=class extends $t{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Gn,this.environmentIntensity=1,this.environmentRotation=new Gn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},hi=new U,Xi=new U,uh=new U,qi=new U,dr=new U,fr=new U,sd=new U,dh=new U,fh=new U,ph=new U,mh=new Dt,gh=new Dt,xh=new Dt,Lr=class s{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),hi.subVectors(e,t),i.cross(hi);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){hi.subVectors(i,t),Xi.subVectors(n,t),uh.subVectors(e,t);let a=hi.dot(hi),o=hi.dot(Xi),l=hi.dot(uh),c=Xi.dot(Xi),h=Xi.dot(uh),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(c*l-o*h)*u,g=(a*h-o*l)*u;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,qi)===null?!1:qi.x>=0&&qi.y>=0&&qi.x+qi.y<=1}static getInterpolation(e,t,n,i,r,a,o,l){return this.getBarycoord(e,t,n,i,qi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,qi.x),l.addScaledVector(a,qi.y),l.addScaledVector(o,qi.z),l)}static getInterpolatedAttribute(e,t,n,i,r,a){return mh.setScalar(0),gh.setScalar(0),xh.setScalar(0),mh.fromBufferAttribute(e,t),gh.fromBufferAttribute(e,n),xh.fromBufferAttribute(e,i),a.setScalar(0),a.addScaledVector(mh,r.x),a.addScaledVector(gh,r.y),a.addScaledVector(xh,r.z),a}static isFrontFacing(e,t,n,i){return hi.subVectors(n,t),Xi.subVectors(e,t),hi.cross(Xi).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return hi.subVectors(this.c,this.b),Xi.subVectors(this.a,this.b),hi.cross(Xi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,a,o;dr.subVectors(i,n),fr.subVectors(r,n),dh.subVectors(e,n);let l=dr.dot(dh),c=fr.dot(dh);if(l<=0&&c<=0)return t.copy(n);fh.subVectors(e,i);let h=dr.dot(fh),d=fr.dot(fh);if(h>=0&&d<=h)return t.copy(i);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(n).addScaledVector(dr,a);ph.subVectors(e,r);let f=dr.dot(ph),g=fr.dot(ph);if(g>=0&&f<=g)return t.copy(r);let v=f*c-l*g;if(v<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(fr,o);let p=h*g-f*d;if(p<=0&&d-h>=0&&f-g>=0)return sd.subVectors(r,i),o=(d-h)/(d-h+(f-g)),t.copy(i).addScaledVector(sd,o);let m=1/(p+v+u);return a=v*m,o=u*m,t.copy(n).addScaledVector(dr,a).addScaledVector(fr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ei=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ui.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ui.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ui.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,ui):ui.fromBufferAttribute(r,a),ui.applyMatrix4(e.matrixWorld),this.expandByPoint(ui);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Po.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Po.copy(n.boundingBox)),Po.applyMatrix4(e.matrixWorld),this.union(Po)}let i=e.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,ui),ui.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(aa),Lo.subVectors(this.max,aa),pr.subVectors(e.a,aa),mr.subVectors(e.b,aa),gr.subVectors(e.c,aa),!vh(lm,pr,mr,gr,Lo)))return!1;us.subVectors(mr,pr),ds.subVectors(gr,mr),zs.subVectors(pr,gr);let t=[0,-us.z,us.y,0,-ds.z,ds.y,0,-zs.z,zs.y,us.z,0,-us.x,ds.z,0,-ds.x,zs.z,0,-zs.x,-us.y,us.x,0,-ds.y,ds.x,0,-zs.y,zs.x,0];return vh(t,pr,mr,gr,Lo)?(zo.crossVectors(us,ds),t=[zo.x,zo.y,zo.z],vh(t,pr,mr,gr,Lo)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ui).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ui).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Yi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Yi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Yi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Yi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Yi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Yi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Yi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Yi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Yi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Yi=[new U,new U,new U,new U,new U,new U,new U,new U],ui=new U,Po=new Ei,pr=new U,mr=new U,gr=new U,us=new U,ds=new U,zs=new U,aa=new U,Lo=new U,zo=new U,Ds=new U,lm=[1,0,0,0,1,0,0,0,1];function vh(s,e,t,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){Ds.fromArray(s,r);let o=i.x*Math.abs(Ds.x)+i.y*Math.abs(Ds.y)+i.z*Math.abs(Ds.z),l=e.dot(Ds),c=t.dot(Ds),h=n.dot(Ds);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var on=new U,Do=new ye,cm=0,Ut=class extends Ai{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:cm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Qh,this.updateRanges=[],this.gpuType=Sn,this.version=0,this._normalizationScale=e!==void 0?wc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Do.fromBufferAttribute(this,t),Do.applyMatrix3(e),this.setXY(t,Do.x,Do.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.applyMatrix3(e),this.setXYZ(t,on.x,on.y,on.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.applyMatrix4(e),this.setXYZ(t,on.x,on.y,on.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.applyNormalMatrix(e),this.setXYZ(t,on.x,on.y,on.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.transformDirection(e),this.setXYZ(t,on.x,on.y,on.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):nu(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):iu(e,this.array)}};var Bs=class extends Ut{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var ks=class extends Ut{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var st=class extends Ut{constructor(e,t,n){super(new Float32Array(e),t,n)}},hm=new Ei,oa=new U,bh=new U,ps=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):hm.setFromPoints(e).getCenter(n);let i=0;for(let r=0,a=e.length;r<a;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;oa.subVectors(e,this.center);let t=oa.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(oa,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(bh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(oa.copy(e.center).add(bh)),this.expandByPoint(oa.copy(e.center).sub(bh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},um=0,jn=new lt,yh=new $t,xr=new U,$n=new Ei,la=new Ei,_i=new U,No=new U,Uo=new U,Ft=class s extends Ai{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:um++}),this.uuid=Ms(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Dp(e)?ks:Bs)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new at().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return jn.makeRotationFromQuaternion(e),this.applyMatrix4(jn),this}rotateX(e){return jn.makeRotationX(e),this.applyMatrix4(jn),this}rotateY(e){return jn.makeRotationY(e),this.applyMatrix4(jn),this}rotateZ(e){return jn.makeRotationZ(e),this.applyMatrix4(jn),this}translate(e,t,n){return jn.makeTranslation(e,t,n),this.applyMatrix4(jn),this}scale(e,t,n){return jn.makeScale(e,t,n),this.applyMatrix4(jn),this}lookAt(e){return yh.lookAt(e),yh.updateMatrix(),this.applyMatrix4(yh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(xr).negate(),this.translate(xr.x,xr.y,xr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let a=e[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new st(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&nt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ei);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){tt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];$n.setFromBufferAttribute(r),this.morphTargetsRelative?(No.addVectors(this.boundingBox.min,$n.min),Uo.addVectors(this.boundingBox.max,$n.max),this.boundingBox.expandByPoint(No),this.boundingBox.expandByPoint(Uo)):(this.boundingBox.expandByPoint($n.min),this.boundingBox.expandByPoint($n.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&tt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ps);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){tt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){let n=this.boundingSphere.center;if($n.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];la.setFromBufferAttribute(o),this.morphTargetsRelative?(No.addVectors($n.min,la.min),Uo.addVectors($n.max,la.max),$n.expandByPoint(No),$n.expandByPoint(Uo)):($n.expandByPoint(la.min),$n.expandByPoint(la.max))}$n.getCenter(n);let i=0;for(let r=0,a=e.count;r<a;r++)_i.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(_i));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)_i.fromBufferAttribute(o,c),l&&(xr.fromBufferAttribute(e,c),_i.add(xr)),i=Math.max(i,n.distanceToSquared(_i))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&tt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){tt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Ut(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let C=0;C<n.count;C++)o[C]=new U,l[C]=new U;let h=new U,d=new U,u=new U,f=new ye,g=new ye,v=new ye,p=new U,m=new U;function b(C,P,B){c[C]=c[P]=c[B]=1,h.fromBufferAttribute(n,C),d.fromBufferAttribute(n,P),u.fromBufferAttribute(n,B),f.fromBufferAttribute(r,C),g.fromBufferAttribute(r,P),v.fromBufferAttribute(r,B),d.sub(h),u.sub(h),g.sub(f),v.sub(f);let G=1/(g.x*v.y-v.x*g.y);isFinite(G)&&(p.copy(d).multiplyScalar(v.y).addScaledVector(u,-g.y).multiplyScalar(G),m.copy(u).multiplyScalar(g.x).addScaledVector(d,-v.x).multiplyScalar(G),o[C].add(p),o[P].add(p),o[B].add(p),l[C].add(m),l[P].add(m),l[B].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let C=0,P=M.length;C<P;++C){let B=M[C],G=B.start,O=B.count;for(let W=G,w=Math.min(e.count,G+O);W<w;W+=3)b(e.getX(W+0),e.getX(W+1),e.getX(W+2))}let _=new U,A=new U,S=new U,x=new U;function y(C){S.fromBufferAttribute(i,C),x.copy(S);let P=o[C];_.copy(P),_.sub(S.multiplyScalar(S.dot(P))).normalize(),_.lengthSq()===0&&(Math.abs(x.x)<.9?_.set(1,0,0):_.set(0,1,0),_.crossVectors(x,_).normalize()),A.crossVectors(x,P);let G=A.dot(l[C])<0?-1:1;a.setXYZW(C,_.x,_.y,_.z,G)}for(let C=0,P=n.count;C<P;++C)c[C]&&y(C);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Ut(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let i=new U,r=new U,a=new U,o=new U,l=new U,c=new U,h=new U,d=new U;if(e)for(let u=0,f=e.count;u<f;u+=3){let g=e.getX(u+0),v=e.getX(u+1),p=e.getX(u+2);i.fromBufferAttribute(t,g),r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,p),h.subVectors(a,r),d.subVectors(i,r),h.cross(d),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,p),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let u=0,f=t.count;u<f;u+=3)i.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,r),d.subVectors(i,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)_i.fromBufferAttribute(e,t),_i.normalize(),e.setXYZ(t,_i.x,_i.y,_i.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),f=0,g=0;for(let v=0,p=l.length;v<p;v++){o.isInterleavedBufferAttribute?f=l[v]*o.data.stride+o.offset:f=l[v]*h;for(let m=0;m<h;m++)u[g++]=c[f++]}return new Ut(u,h,d)}if(this.index===null)return nt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let o in i){let l=i[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=e(u,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(e.data))}h.length>0&&(i[l]=h,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Aa=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Qh,this.updateRanges=[],this.version=0,this.uuid=Ms()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=rd(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=rd(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function rd(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=Ms()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}var Dn=new U,zr=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i,this._normalizationScale=e!==void 0?wc(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Dn.fromBufferAttribute(this,t),Dn.applyMatrix4(e),this.setXYZ(t,Dn.x,Dn.y,Dn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Dn.fromBufferAttribute(this,t),Dn.applyNormalMatrix(e),this.setXYZ(t,Dn.x,Dn.y,Dn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Dn.fromBufferAttribute(this,t),Dn.transformDirection(e),this.setXYZ(t,Dn.x,Dn.y,Dn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Ma("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new Ut(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Ma("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):nu(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):iu(e,this.data.array)}},_h=new U,dm=new U,fm=new at,di=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=_h.subVectors(n,t).cross(dm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let i=e.delta(_h),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(i,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||fm.getNormalMatrix(e),i=this.coplanarPoint(_h).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},pm=0,Ci=class extends Ai{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:pm++}),this.uuid=Ms(),this.name="",this.type="Material",this.blending=Gr,this.side=bs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Gh,this.blendDst=Vh,this.blendEquation=Ys,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ae(0,0,0),this.blendAlpha=0,this.depthFunc=Er,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Qd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=rl,this.stencilZFail=rl,this.stencilZPass=rl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){nt(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){nt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=i(e.textures),a=i(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ae().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new di().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ye().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ye().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Ji=class extends Ci{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ae(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},vr,ca=new U,br=new U,yr=new U,_r=new ye,ha=new ye,uf=new lt,Fo=new U,ua=new U,Oo=new U,ad=new ye,Mh=new ye,od=new ye,Ki=class extends $t{constructor(e=new Ji){if(super(),this.isSprite=!0,this.type="Sprite",vr===void 0){vr=new Ft;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Aa(t,5);vr.setIndex([0,1,2,0,2,3]),vr.setAttribute("position",new zr(n,3,0,!1)),vr.setAttribute("uv",new zr(n,2,3,!1))}this.geometry=vr,this.material=e,this.center=new ye(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&tt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),br.setFromMatrixScale(this.matrixWorld),uf.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),yr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&br.multiplyScalar(-yr.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let a=this.center;Bo(Fo.set(-.5,-.5,0),yr,a,br,i,r),Bo(ua.set(.5,-.5,0),yr,a,br,i,r),Bo(Oo.set(.5,.5,0),yr,a,br,i,r),ad.set(0,0),Mh.set(1,0),od.set(1,1);let o=e.ray.intersectTriangle(Fo,ua,Oo,!1,ca);if(o===null&&(Bo(ua.set(-.5,.5,0),yr,a,br,i,r),Mh.set(0,1),o=e.ray.intersectTriangle(Fo,Oo,ua,!1,ca),o===null))return;let l=e.ray.origin.distanceTo(ca);l<e.near||l>e.far||t.push({distance:l,point:ca.clone(),uv:Lr.getInterpolation(ca,Fo,ua,Oo,ad,Mh,od,new ye),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function Bo(s,e,t,n,i,r){_r.subVectors(s,t).addScalar(.5).multiply(n),i!==void 0?(ha.x=r*_r.x-i*_r.y,ha.y=i*_r.x+r*_r.y):ha.copy(_r),s.copy(e),s.x+=ha.x,s.y+=ha.y,s.applyMatrix4(uf)}var $i=new U,Sh=new U,ko=new U,Go=new U,vl=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,$i)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=$i.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):($i.copy(this.origin).addScaledVector(this.direction,t),$i.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Sh.copy(e).add(t).multiplyScalar(.5),ko.copy(t).sub(e).normalize(),Go.copy(this.origin).sub(Sh);let r=e.distanceTo(t)*.5,a=-this.direction.dot(ko),o=Go.dot(this.direction),l=-Go.dot(ko),c=Go.lengthSq(),h=Math.abs(1-a*a),d,u,f,g;if(h>0)if(d=a*l-o,u=a*o-l,g=r*h,d>=0)if(u>=-g)if(u<=g){let v=1/h;d*=v,u*=v,f=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u<=-g?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=g?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(Sh).addScaledVector(ko,u),f}intersectSphere(e,t){if(e.radius<0)return null;$i.subVectors(e.center,this.origin);let n=$i.dot(this.direction),i=$i.dot($i)-n*n,r=e.radius*e.radius;if(i>r)return null;let a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,i=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,i=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),d>=0?(o=(e.min.z-u.z)*d,l=(e.max.z-u.z)*d):(o=(e.max.z-u.z)*d,l=(e.min.z-u.z)*d),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,$i)!==null}intersectTriangle(e,t,n,i,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=e.x-a.x,u=e.y-a.y,f=e.z-a.z,g=t.x-a.x,v=t.y-a.y,p=t.z-a.z,m=n.x-a.x,b=n.y-a.y,M=n.z-a.z,_=Math.abs(l),A=Math.abs(c),S=Math.abs(h),x,y,C,P,B,G,O,W,w,z,I,D;if(_>=A&&_>=S?(C=l,G=d,w=g,D=m,l>=0?(x=c,y=h,P=u,B=f,O=v,W=p,z=b,I=M):(x=h,y=c,P=f,B=u,O=p,W=v,z=M,I=b)):A>=S?(C=c,G=u,w=v,D=b,c>=0?(x=h,y=l,P=f,B=d,O=p,W=g,z=M,I=m):(x=l,y=h,P=d,B=f,O=g,W=p,z=m,I=M)):(C=h,G=f,w=p,D=M,h>=0?(x=l,y=c,P=d,B=u,O=g,W=v,z=m,I=b):(x=c,y=l,P=u,B=d,O=v,W=g,z=b,I=m)),C===0)return null;let N=x/C,Y=y/C,te=1/C,ne=P-N*G,Se=B-Y*G,J=O-N*w,me=W-Y*w,k=z-N*D,Z=I-Y*D,K=k*me-Z*J,ce=ne*Z-Se*k,ue=J*Se-me*ne;if(i){if(K<0||ce<0||ue<0)return null}else if((K<0||ce<0||ue<0)&&(K>0||ce>0||ue>0))return null;let fe=K+ce+ue;if(fe===0)return null;let xe=te*(K*G+ce*w+ue*D);return(fe>0?xe<0:xe>0)?null:this.at(xe/fe,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},et=class extends Ci{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ae(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gn,this.combine=kl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ld=new lt,Ns=new vl,Vo=new ps,cd=new U,Ho=new U,Wo=new U,Xo=new U,hd=new U,ud=new U,dd=new U,qo=new ye,Yo=new ye,$o=new ye,wh=new Dt,Zo=new Dt,fd=new U,Jo=new U,Ne=class extends $t{constructor(e=new Ft,t=new et){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let i=this.geometry,r=i.attributes[e],a=i.morphAttributes[e],o=i.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){Zo.setScalar(0);for(let c=0,h=a.length;c<h;c++){let d=l[c];d!==0&&(wh.fromBufferAttribute(a[c],t),o?Zo.addScaledVector(wh,d):Zo.addScaledVector(wh.sub(n),d))}n.add(Zo)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Vo.copy(n.boundingSphere),Vo.applyMatrix4(r),Ns.copy(e.ray).recast(e.near),!(Vo.containsPoint(Ns.origin)===!1&&(Ns.intersectSphere(Vo,cd)===null||Ns.origin.distanceToSquared(cd)>(e.far-e.near)**2))&&(ld.copy(r).invert(),Ns.copy(e.ray).applyMatrix4(ld),!(n.boundingBox!==null&&Ns.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ns)))}_computeIntersections(e,t,n){let i,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=u.length;g<v;g++){let p=u[g],m=a[p.materialIndex],b=Math.max(p.start,f.start),M=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));for(let _=b,A=M;_<A;_+=3){let S=o.getX(_),x=o.getX(_+1),y=o.getX(_+2);i=Ko(this,m,e,n,c,h,d,S,x,y),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=p.materialIndex,t.push(i))}}else{let g=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let p=g,m=v;p<m;p+=3){let b=o.getX(p),M=o.getX(p+1),_=o.getX(p+2);i=Ko(this,a,e,n,c,h,d,b,M,_),i&&(i.faceIndex=Math.floor(p/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,v=u.length;g<v;g++){let p=u[g],m=a[p.materialIndex],b=Math.max(p.start,f.start),M=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let _=b,A=M;_<A;_+=3){let S=_,x=_+1,y=_+2;i=Ko(this,m,e,n,c,h,d,S,x,y),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=p.materialIndex,t.push(i))}}else{let g=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let p=g,m=v;p<m;p+=3){let b=p,M=p+1,_=p+2;i=Ko(this,a,e,n,c,h,d,b,M,_),i&&(i.faceIndex=Math.floor(p/3),t.push(i))}}}};function mm(s,e,t,n,i,r,a,o){let l;if(e.side===hn?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,e.side===bs,o),l===null)return null;Jo.copy(o),Jo.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(Jo);return c<t.near||c>t.far?null:{distance:c,point:Jo.clone(),object:s}}function Ko(s,e,t,n,i,r,a,o,l,c){s.getVertexAttribute("position",o,Ho),s.getVertexAttribute("position",l,Wo),s.getVertexAttribute("position",c,Xo);let h=mm(s,e,t,n,Ho,Wo,Xo,fd);if(h){let d=new U;Lr.getBarycoord(fd,Ho,Wo,Xo,d),i&&(s.getVertexAttribute("uv",o,qo),s.getVertexAttribute("uv",l,Yo),s.getVertexAttribute("uv",c,$o),h.uv=new ye().addScaledVector(qo,d.x).addScaledVector(Yo,d.y).addScaledVector($o,d.z)),r&&(s.getVertexAttribute("uv1",o,qo),s.getVertexAttribute("uv1",l,Yo),s.getVertexAttribute("uv1",c,$o),h.uv1=new ye().addScaledVector(qo,d.x).addScaledVector(Yo,d.y).addScaledVector($o,d.z)),a&&(s.getVertexAttribute("normal",o,hd),s.getVertexAttribute("normal",l,ud),s.getVertexAttribute("normal",c,dd),h.normal=new U().addScaledVector(hd,d.x).addScaledVector(ud,d.y).addScaledVector(dd,d.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new U,materialIndex:0};Lr.getNormal(Ho,Wo,Xo,u.normal),h.face=u,h.barycoord=d}return h}var Gs=class extends Mn{constructor(e=null,t=1,n=1,i,r,a,o,l,c=Yt,h=Yt,d,u){super(null,a,o,l,c,h,i,r,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Dr=class extends Ut{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Mr=new lt,pd=new lt,jo=[],md=new Ei,gm=new lt,da=new Ne,fa=new ps,Vn=class extends Ne{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Dr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,gm)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ei),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Mr),md.copy(e.boundingBox).applyMatrix4(Mr),this.boundingBox.union(md)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ps),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Mr),fa.copy(e.boundingSphere).applyMatrix4(Mr),this.boundingSphere.union(fa)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(da.geometry=this.geometry,da.material=this.material,da.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),fa.copy(this.boundingSphere),fa.applyMatrix4(n),e.ray.intersectsSphere(fa)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Mr),pd.multiplyMatrices(n,Mr),da.matrixWorld=pd,da.raycast(e,jo);for(let a=0,o=jo.length;a<o;a++){let l=jo[a];l.instanceId=r,l.object=this,t.push(l)}jo.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Dr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Gs(new Float32Array(i*this.count),i,this.count,Hr,Sn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=i*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Us=new ps,xm=new ye(.5,.5),Qo=new U,ms=class{constructor(e=new di,t=new di,n=new di,i=new di,r=new di,a=new di){this.planes=[e,t,n,i,r,a]}set(e,t,n,i,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ei,n=!1){let i=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],f=r[7],g=r[8],v=r[9],p=r[10],m=r[11],b=r[12],M=r[13],_=r[14],A=r[15];if(i[0].setComponents(c-a,f-h,m-g,A-b).normalize(),i[1].setComponents(c+a,f+h,m+g,A+b).normalize(),i[2].setComponents(c+o,f+d,m+v,A+M).normalize(),i[3].setComponents(c-o,f-d,m-v,A-M).normalize(),n)i[4].setComponents(l,u,p,_).normalize(),i[5].setComponents(c-l,f-u,m-p,A-_).normalize();else if(i[4].setComponents(c-l,f-u,m-p,A-_).normalize(),t===ei)i[5].setComponents(c+l,f+u,m+p,A+_).normalize();else if(t===Cr)i[5].setComponents(l,u,p,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Us.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Us.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Us)}intersectsSprite(e){Us.center.set(0,0,0);let t=xm.distanceTo(e.center);return Us.radius=.7071067811865476+t,Us.applyMatrix4(e.matrixWorld),this.intersectsSphere(Us)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Qo.x=i.normal.x>0?e.max.x:e.min.x,Qo.y=i.normal.y>0?e.max.y:e.min.y,Qo.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Qo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},gd=new lt,bl=class s{constructor(){this.coordinateSystem=ei,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){let r=t[i];gd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new ms),n[i].setFromProjectionMatrix(gd,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++)t[i]===void 0&&(t[i]=new ms),t[i].copy(n[i]);return this._count=e._count,this}clone(){return new s().copy(this)}};var Ea=class extends Mn{constructor(e=[],t=ts,n,i,r,a,o,l,c,h){super(e,t,n,i,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Vs=class extends Mn{constructor(e,t,n,i,r,a,o,l,c){super(e,t,n,i,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var fi=class extends Mn{constructor(e,t,n=pi,i,r,a,o=Yt,l=Yt,c,h=Ti,d=1){if(h!==Ti&&h!==Pi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:d};super(u,i,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ir(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ca=class extends fi{constructor(e,t=pi,n=ts,i,r,a=Yt,o=Yt,l,c=Ti){let h={width:e,height:e,depth:1},d=[h,h,h,h,h,h];super(e,e,t,n,i,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Ra=class extends Mn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},bt=class s extends Ft{constructor(e=1,t=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],u=0,f=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,i,a,2),g("x","z","y",1,-1,e,n,-t,i,a,3),g("x","y","z",1,-1,e,t,n,i,r,4),g("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new st(c,3)),this.setAttribute("normal",new st(h,3)),this.setAttribute("uv",new st(d,2));function g(v,p,m,b,M,_,A,S,x,y,C){let P=_/x,B=A/y,G=_/2,O=A/2,W=S/2,w=x+1,z=y+1,I=0,D=0,N=new U;for(let Y=0;Y<z;Y++){let te=Y*B-O;for(let ne=0;ne<w;ne++){let Se=ne*P-G;N[v]=Se*b,N[p]=te*M,N[m]=W,c.push(N.x,N.y,N.z),N[v]=0,N[p]=0,N[m]=S>0?1:-1,h.push(N.x,N.y,N.z),d.push(ne/x),d.push(1-Y/y),I+=1}}for(let Y=0;Y<y;Y++)for(let te=0;te<x;te++){let ne=u+te+w*Y,Se=u+te+w*(Y+1),J=u+(te+1)+w*(Y+1),me=u+(te+1)+w*Y;l.push(ne,Se,me),l.push(Se,J,me),D+=6}o.addGroup(f,D,C),f+=D,u+=I}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},Ia=class s extends Ft{constructor(e=1,t=1,n=4,i=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:i,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=t/2,d=Math.PI/2*e,u=t,f=2*d+u,g=n*2+r,v=i+1,p=new U,m=new U;for(let b=0;b<=g;b++){let M=0,_=0,A=0,S=0;if(b<=n){let C=b/n,P=C*Math.PI/2;_=-h-e*Math.cos(P),A=e*Math.sin(P),S=-e*Math.cos(P),M=C*d}else if(b<=n+r){let C=(b-n)/r;_=-h+C*t,A=e,S=0,M=d+C*u}else{let C=(b-n-r)/n,P=C*Math.PI/2;_=h+e*Math.sin(P),A=e*Math.cos(P),S=e*Math.sin(P),M=d+u+C*d}let x=Math.max(0,Math.min(1,M/f)),y=0;b===0?y=-.5/i:b===g&&(y=.5/i);for(let C=0;C<=i;C++){let P=C/i,B=P*Math.PI*2,G=Math.sin(B),O=Math.cos(B);m.x=-A*O,m.y=_,m.z=A*G,o.push(m.x,m.y,m.z),p.set(-A*O,S,A*G),p.normalize(),l.push(p.x,p.y,p.z),c.push(P+y,x)}if(b>0){let C=(b-1)*v;for(let P=0;P<i;P++){let B=C+P,G=C+P+1,O=b*v+P,W=b*v+P+1;a.push(B,G,O),a.push(G,W,O)}}}this.setIndex(a),this.setAttribute("position",new st(o,3)),this.setAttribute("normal",new st(l,3)),this.setAttribute("uv",new st(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},Nr=class s extends Ft{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new U,h=new ye;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=t;d++,u+=3){let f=n+d/t*i;c.x=e*Math.cos(f),c.y=e*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/e+1)/2,h.y=(a[u+1]/e+1)/2,l.push(h.x,h.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new st(a,3)),this.setAttribute("normal",new st(o,3)),this.setAttribute("uv",new st(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.segments,e.thetaStart,e.thetaLength)}},pn=class s extends Ft{constructor(e=1,t=1,n=1,i=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let h=[],d=[],u=[],f=[],g=0,v=[],p=n/2,m=0;b(),a===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new st(d,3)),this.setAttribute("normal",new st(u,3)),this.setAttribute("uv",new st(f,2));function b(){let _=new U,A=new U,S=0,x=(t-e)/n;for(let y=0;y<=r;y++){let C=[],P=y/r,B=P*(t-e)+e;for(let G=0;G<=i;G++){let O=G/i,W=O*l+o,w=Math.sin(W),z=Math.cos(W);A.x=B*w,A.y=-P*n+p,A.z=B*z,d.push(A.x,A.y,A.z),_.set(w,x,z).normalize(),u.push(_.x,_.y,_.z),f.push(O,1-P),C.push(g++)}v.push(C)}for(let y=0;y<i;y++)for(let C=0;C<r;C++){let P=v[C][y],B=v[C+1][y],G=v[C+1][y+1],O=v[C][y+1];(e>0||C!==0)&&(h.push(P,B,O),S+=3),(t>0||C!==r-1)&&(h.push(B,G,O),S+=3)}c.addGroup(m,S,0),m+=S}function M(_){let A=g,S=new ye,x=new U,y=0,C=_===!0?e:t,P=_===!0?1:-1;for(let G=1;G<=i;G++)d.push(0,p*P,0),u.push(0,P,0),f.push(.5,.5),g++;let B=g;for(let G=0;G<=i;G++){let W=G/i*l+o,w=Math.cos(W),z=Math.sin(W);x.x=C*z,x.y=p*P,x.z=C*w,d.push(x.x,x.y,x.z),u.push(0,P,0),S.x=w*.5+.5,S.y=z*.5*P+.5,f.push(S.x,S.y),g++}for(let G=0;G<i;G++){let O=A+G,W=B+G;_===!0?h.push(W,W+1,O):h.push(W+1,W,O),y+=3}c.addGroup(m,y,_===!0?1:2),m+=y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Pa=class s extends pn{constructor(e=1,t=1,n=32,i=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,i,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new s(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},La=class s extends Ft{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let r=[],a=[];o(i),c(n),h(),this.setAttribute("position",new st(r,3)),this.setAttribute("normal",new st(r.slice(),3)),this.setAttribute("uv",new st(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(b){let M=new U,_=new U,A=new U;for(let S=0;S<t.length;S+=3)f(t[S+0],M),f(t[S+1],_),f(t[S+2],A),l(M,_,A,b)}function l(b,M,_,A){let S=A+1,x=[];for(let y=0;y<=S;y++){x[y]=[];let C=b.clone().lerp(_,y/S),P=M.clone().lerp(_,y/S),B=S-y;for(let G=0;G<=B;G++)G===0&&y===S?x[y][G]=C:x[y][G]=C.clone().lerp(P,G/B)}for(let y=0;y<S;y++)for(let C=0;C<2*(S-y)-1;C++){let P=Math.floor(C/2);C%2===0?(u(x[y][P+1]),u(x[y+1][P]),u(x[y][P])):(u(x[y][P+1]),u(x[y+1][P+1]),u(x[y+1][P]))}}function c(b){let M=new U;for(let _=0;_<r.length;_+=3)M.x=r[_+0],M.y=r[_+1],M.z=r[_+2],M.normalize().multiplyScalar(b),r[_+0]=M.x,r[_+1]=M.y,r[_+2]=M.z}function h(){let b=new U;for(let M=0;M<r.length;M+=3){b.x=r[M+0],b.y=r[M+1],b.z=r[M+2];let _=p(b)/2/Math.PI+.5,A=m(b)/Math.PI+.5;a.push(_,1-A)}g(),d()}function d(){for(let b=0;b<a.length;b+=6){let M=a[b+0],_=a[b+2],A=a[b+4],S=Math.max(M,_,A),x=Math.min(M,_,A);S>.9&&x<.1&&(M<.2&&(a[b+0]+=1),_<.2&&(a[b+2]+=1),A<.2&&(a[b+4]+=1))}}function u(b){r.push(b.x,b.y,b.z)}function f(b,M){let _=b*3;M.x=e[_+0],M.y=e[_+1],M.z=e[_+2]}function g(){let b=new U,M=new U,_=new U,A=new U,S=new ye,x=new ye,y=new ye;for(let C=0,P=0;C<r.length;C+=9,P+=6){b.set(r[C+0],r[C+1],r[C+2]),M.set(r[C+3],r[C+4],r[C+5]),_.set(r[C+6],r[C+7],r[C+8]),S.set(a[P+0],a[P+1]),x.set(a[P+2],a[P+3]),y.set(a[P+4],a[P+5]),A.copy(b).add(M).add(_).divideScalar(3);let B=p(A);v(S,P+0,b,B),v(x,P+2,M,B),v(y,P+4,_,B)}}function v(b,M,_,A){A<0&&b.x===1&&(a[M]=b.x-1),_.x===0&&_.z===0&&(a[M]=A/2/Math.PI+.5)}function p(b){return Math.atan2(b.z,-b.x)}function m(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.vertices,e.indices,e.radius,e.detail)}};var ti=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){nt("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),c=n[i]-a,c<0)o=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===a)return i/(r-1);let h=n[i],u=n[i+1]-h,f=(a-h)/u;return(i+f)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let a=this.getPoint(i),o=this.getPoint(r),l=t||(a.isVector2?new ye:new U);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new U,i=[],r=[],a=[],o=new U,l=new lt;for(let f=0;f<=e;f++){let g=f/e;i[f]=this.getTangentAt(g,new U)}r[0]=new U,a[0]=new U;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),d=Math.abs(i[0].y),u=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(i[f-1],i[f]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(pt(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,g))}a[f].crossVectors(i[f],r[f])}if(t===!0){let f=Math.acos(pt(r[0].dot(r[e]),-1,1));f/=e,i[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(i[g],f*g)),a[g].crossVectors(i[g],r[g])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},za=class extends ti{constructor(e=0,t=0,n=1,i=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new ye){let n=t,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(a?r=0:r=i),this.aClockwise===!0&&!a&&(r===i?r=-i:r=r-i);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},yl=class extends za{constructor(e,t,n,i,r,a){super(e,t,n,n,i,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function su(){let s=0,e=0,t=0,n=0;function i(r,a,o,l){s=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){i(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,d){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+d)+(l-o)/d;u*=h,f*=h,i(a,o,u,f)},calc:function(r){let a=r*r,o=a*r;return s+e*r+t*a+n*o}}}var xd=new U,vd=new U,Th=new su,Ah=new su,Eh=new su,Ri=class extends ti{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new U){let n=t,i=this.points,r=i.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=i[(o-1)%r]:(vd.subVectors(i[0],i[1]).add(i[0]),c=vd);let d=i[o%r],u=i[(o+1)%r];if(this.closed||o+2<r?h=i[(o+2)%r]:(xd.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=xd),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(d),f),v=Math.pow(d.distanceToSquared(u),f),p=Math.pow(u.distanceToSquared(h),f);v<1e-4&&(v=1),g<1e-4&&(g=v),p<1e-4&&(p=v),Th.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,g,v,p),Ah.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,g,v,p),Eh.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,g,v,p)}else this.curveType==="catmullrom"&&(Th.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),Ah.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),Eh.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return n.set(Th.calc(l),Ah.calc(l),Eh.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new U().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function bd(s,e,t,n,i){let r=(n-e)*.5,a=(i-t)*.5,o=s*s,l=s*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*s+t}function vm(s,e){let t=1-s;return t*t*e}function bm(s,e){return 2*(1-s)*s*e}function ym(s,e){return s*s*e}function ga(s,e,t,n){return vm(s,e)+bm(s,t)+ym(s,n)}function _m(s,e){let t=1-s;return t*t*t*e}function Mm(s,e){let t=1-s;return 3*t*t*s*e}function Sm(s,e){return 3*(1-s)*s*s*e}function wm(s,e){return s*s*s*e}function xa(s,e,t,n,i){return _m(s,e)+Mm(s,t)+Sm(s,n)+wm(s,i)}var _l=class extends ti{constructor(e=new ye,t=new ye,n=new ye,i=new ye){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new ye){let n=t,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(xa(e,i.x,r.x,a.x,o.x),xa(e,i.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ml=class extends ti{constructor(e=new U,t=new U,n=new U,i=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new U){let n=t,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(xa(e,i.x,r.x,a.x,o.x),xa(e,i.y,r.y,a.y,o.y),xa(e,i.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Sl=class extends ti{constructor(e=new ye,t=new ye){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ye){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ye){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},wl=class extends ti{constructor(e=new U,t=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new U){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Tl=class extends ti{constructor(e=new ye,t=new ye,n=new ye){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ye){let n=t,i=this.v0,r=this.v1,a=this.v2;return n.set(ga(e,i.x,r.x,a.x),ga(e,i.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Da=class extends ti{constructor(e=new U,t=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new U){let n=t,i=this.v0,r=this.v1,a=this.v2;return n.set(ga(e,i.x,r.x,a.x),ga(e,i.y,r.y,a.y),ga(e,i.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Al=class extends ti{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ye){let n=t,i=this.points,r=(i.length-1)*e,a=Math.floor(r),o=r-a,l=i[a===0?a:a-1],c=i[a],h=i[a>i.length-2?i.length-1:a+1],d=i[a>i.length-3?i.length-1:a+2];return n.set(bd(o,l.x,c.x,h.x,d.x),bd(o,l.y,c.y,h.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new ye().fromArray(i))}return this}},Tm=Object.freeze({__proto__:null,ArcCurve:yl,CatmullRomCurve3:Ri,CubicBezierCurve:_l,CubicBezierCurve3:Ml,EllipseCurve:za,LineCurve:Sl,LineCurve3:wl,QuadraticBezierCurve:Tl,QuadraticBezierCurve3:Da,SplineCurve:Al});var ni=class s extends La{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}};var Na=class s extends La{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},sn=class s extends Ft{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,d=e/o,u=t/l,f=[],g=[],v=[],p=[];for(let m=0;m<h;m++){let b=m*u-a;for(let M=0;M<c;M++){let _=M*d-r;g.push(_,-b,0),v.push(0,0,1),p.push(M/o),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let b=0;b<o;b++){let M=b+c*m,_=b+c*(m+1),A=b+1+c*(m+1),S=b+1+c*m;f.push(M,_,S),f.push(_,A,S)}this.setIndex(f),this.setAttribute("position",new st(g,3)),this.setAttribute("normal",new st(v,3)),this.setAttribute("uv",new st(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}},Ur=class s extends Ft{constructor(e=.5,t=1,n=32,i=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);let o=[],l=[],c=[],h=[],d=e,u=(t-e)/i,f=new U,g=new ye;for(let v=0;v<=i;v++){for(let p=0;p<=n;p++){let m=r+p/n*a;f.x=d*Math.cos(m),f.y=d*Math.sin(m),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/t+1)/2,g.y=(f.y/t+1)/2,h.push(g.x,g.y)}d+=u}for(let v=0;v<i;v++){let p=v*(n+1);for(let m=0;m<n;m++){let b=m+p,M=b,_=b+n+1,A=b+n+2,S=b+1;o.push(M,_,S),o.push(_,A,S)}}this.setIndex(o),this.setAttribute("position",new st(l,3)),this.setAttribute("normal",new st(c,3)),this.setAttribute("uv",new st(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Hn=class s extends Ft{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],d=new U,u=new U,f=[],g=[],v=[],p=[];for(let m=0;m<=n;m++){let b=[],M=m/n,_=a+M*o,A=e*Math.cos(_),S=Math.sqrt(e*e-A*A),x=0;m===0&&a===0?x=.5/t:m===n&&l===Math.PI&&(x=-.5/t);for(let y=0;y<=t;y++){let C=y/t,P=i+C*r;d.x=-S*Math.cos(P),d.y=A,d.z=S*Math.sin(P),g.push(d.x,d.y,d.z),u.copy(d).normalize(),v.push(u.x,u.y,u.z),p.push(C+x,1-M),b.push(c++)}h.push(b)}for(let m=0;m<n;m++)for(let b=0;b<t;b++){let M=h[m][b+1],_=h[m][b],A=h[m+1][b],S=h[m+1][b+1];(m!==0||a>0)&&f.push(M,_,S),(m!==n-1||l<Math.PI)&&f.push(_,A,S)}this.setIndex(f),this.setAttribute("position",new st(g,3)),this.setAttribute("normal",new st(v,3)),this.setAttribute("uv",new st(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Hs=class s extends Ft{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),i=Math.floor(i);let l=[],c=[],h=[],d=[],u=new U,f=new U,g=new U;for(let v=0;v<=n;v++){let p=a+v/n*o;for(let m=0;m<=i;m++){let b=m/i*r;f.x=(e+t*Math.cos(p))*Math.cos(b),f.y=(e+t*Math.cos(p))*Math.sin(b),f.z=t*Math.sin(p),c.push(f.x,f.y,f.z),u.x=e*Math.cos(b),u.y=e*Math.sin(b),g.subVectors(f,u).normalize(),h.push(g.x,g.y,g.z),d.push(m/i),d.push(v/n)}}for(let v=1;v<=n;v++)for(let p=1;p<=i;p++){let m=(i+1)*v+p-1,b=(i+1)*(v-1)+p-1,M=(i+1)*(v-1)+p,_=(i+1)*v+p;l.push(m,b,_),l.push(b,M,_)}this.setIndex(l),this.setAttribute("position",new st(c,3)),this.setAttribute("normal",new st(h,3)),this.setAttribute("uv",new st(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var ji=class s extends Ft{constructor(e=new Da(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),t=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new U,l=new U,c=new ye,h=new U,d=[],u=[],f=[],g=[];v(),this.setIndex(g),this.setAttribute("position",new st(d,3)),this.setAttribute("normal",new st(u,3)),this.setAttribute("uv",new st(f,2));function v(){for(let M=0;M<t;M++)p(M);p(r===!1?t:0),b(),m()}function p(M){h=e.getPointAt(M/t,h);let _=a.normals[M],A=a.binormals[M];for(let S=0;S<=i;S++){let x=S/i*Math.PI*2,y=Math.sin(x),C=-Math.cos(x);l.x=C*_.x+y*A.x,l.y=C*_.y+y*A.y,l.z=C*_.z+y*A.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,d.push(o.x,o.y,o.z)}}function m(){for(let M=1;M<=t;M++)for(let _=1;_<=i;_++){let A=(i+1)*(M-1)+(_-1),S=(i+1)*M+(_-1),x=(i+1)*M+_,y=(i+1)*(M-1)+_;g.push(A,S,y),g.push(S,x,y)}}function b(){for(let M=0;M<=t;M++)for(let _=0;_<=i;_++)c.x=M/t,c.y=_/i,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new s(new Tm[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function Js(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];if(yd(i))i.isRenderTargetTexture?(nt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone();else if(Array.isArray(i))if(yd(i[0])){let r=[];for(let a=0,o=i.length;a<o;a++)r[a]=i[a].clone();e[t][n]=r}else e[t][n]=i.slice();else e[t][n]=i}}return e}function Pn(s){let e={};for(let t=0;t<s.length;t++){let n=Js(s[t]);for(let i in n)e[i]=n[i]}return e}function yd(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function Am(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function ru(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:xt.workingColorSpace}var is={clone:Js,merge:Pn},Em=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Cm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,jt=class extends Ci{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Em,this.fragmentShader=Cm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Js(e.uniforms),this.uniformsGroups=Am(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?t.uniforms[i]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[i]={type:"m4",value:a.toArray()}:t.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new Ae().setHex(i.value);break;case"v2":this.uniforms[n].value=new ye().fromArray(i.value);break;case"v3":this.uniforms[n].value=new U().fromArray(i.value);break;case"v4":this.uniforms[n].value=new Dt().fromArray(i.value);break;case"m3":this.uniforms[n].value=new at().fromArray(i.value);break;case"m4":this.uniforms[n].value=new lt().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Fr=class extends jt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Wn=class extends Ci{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ae(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ae(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=io,this.normalScale=new ye(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Zn=class extends Ci{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ae(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ae(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=io,this.normalScale=new ye(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gn,this.combine=kl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},El=class extends Ci{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Kd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Cl=class extends Ci{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Sr(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function el(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var gs=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=t[++n],e<i)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let a=0;a!==i;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Rl=class extends gs{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ih,endingEnd:Ih}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,a=e+1,o=i[r],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ph:r=e,o=2*t-n;break;case Lh:r=i.length-2,o=t+i[r]-i[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Ph:a=e,l=2*n-t;break;case Lh:a=1,l=n+i[1]-i[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,g=(n-t)/(i-t),v=g*g,p=v*g,m=-u*p+2*u*v-u*g,b=(1+u)*p+(-1.5-2*u)*v+(-.5+u)*g+1,M=(-1-f)*p+(1.5+f)*v+.5*g,_=f*p-f*v;for(let A=0;A!==o;++A)r[A]=m*a[h+A]+b*a[c+A]+M*a[l+A]+_*a[d+A];return r}},Il=class extends gs{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(i-t),d=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*d+a[l+u]*h;return r}},Pl=class extends gs{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},Ll=class extends gs{interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let g=(n-t)/(i-t),v=1-g;for(let p=0;p!==o;++p)r[p]=a[c+p]*v+a[l+p]*g;return r}let u=o*2,f=e-1;for(let g=0;g!==o;++g){let v=a[c+g],p=a[l+g],m=f*u+g*2,b=d[m],M=d[m+1],_=e*u+g*2,A=h[_],S=h[_+1],x=Im(n,t,b,A,i);r[g]=df(x,v,M,S,p)}return r}};function df(s,e,t,n,i){let r=1-s;return r*r*r*e+3*r*r*s*t+3*r*s*s*n+s*s*s*i}function Rm(s,e,t,n,i){let r=1-s;return 3*r*r*(t-e)+6*r*s*(n-t)+3*s*s*(i-n)}function Im(s,e,t,n,i){let r=(s-e)/(i-e);for(let a=0;a<8;a++){let o=df(r,e,t,n,i)-s;if(Math.abs(o)<1e-10)break;let l=Rm(r,e,t,n,i);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Jn=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Sr(t,this.TimeBufferType),this.values=Sr(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Sr(e.times,Array),values:Sr(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i),el(e.settings)&&(n.settings={inTangents:Sr(e.settings.inTangents,Array),outTangents:Sr(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Pl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Il(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Rl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Ll(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case va:t=this.InterpolantFactoryMethodDiscrete;break;case pl:t=this.InterpolantFactoryMethodLinear;break;case sl:t=this.InterpolantFactoryMethodSmooth;break;case Rh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return nt("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return va;case this.InterpolantFactoryMethodLinear:return pl;case this.InterpolantFactoryMethodSmooth:return sl;case this.InterpolantFactoryMethodBezier:return Rh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e;el(this.settings)&&(_d(this.settings.inTangents,e),_d(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;el(this.settings)&&(Md(this.settings.inTangents,e),Md(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(tt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(tt("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){tt("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){tt("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(i!==void 0&&Up(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){tt("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===sl,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(i)l=!0;else{let d=o*n,u=d-n,f=d+n;for(let g=0;g!==n;++g){let v=t[d+g];if(v!==t[u+g]||v!==t[f+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let d=o*n,u=a*n;for(let f=0;f!==n;++f)t[u+f]=t[d+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,el(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function _d(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]+=e}function Md(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]*=e}Jn.prototype.ValueTypeName="";Jn.prototype.TimeBufferType=Float32Array;Jn.prototype.ValueBufferType=Float32Array;Jn.prototype.DefaultInterpolation=pl;var xs=class extends Jn{constructor(e,t,n){super(e,t,n)}};xs.prototype.ValueTypeName="bool";xs.prototype.ValueBufferType=Array;xs.prototype.DefaultInterpolation=va;xs.prototype.InterpolantFactoryMethodLinear=void 0;xs.prototype.InterpolantFactoryMethodSmooth=void 0;var zl=class extends Jn{constructor(e,t,n,i){super(e,t,n,i)}};zl.prototype.ValueTypeName="color";var Dl=class extends Jn{constructor(e,t,n,i){super(e,t,n,i)}};Dl.prototype.ValueTypeName="number";var Nl=class extends gs{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(i-t),c=e*o;for(let h=c+o;c!==h;c+=4)kn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Ua=class extends Jn{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new Nl(this.times,this.values,this.getValueSize(),e)}};Ua.prototype.ValueTypeName="quaternion";Ua.prototype.InterpolantFactoryMethodSmooth=void 0;var vs=class extends Jn{constructor(e,t,n){super(e,t,n)}};vs.prototype.ValueTypeName="string";vs.prototype.ValueBufferType=Array;vs.prototype.DefaultInterpolation=va;vs.prototype.InterpolantFactoryMethodLinear=void 0;vs.prototype.InterpolantFactoryMethodSmooth=void 0;var Ul=class extends Jn{constructor(e,t,n,i){super(e,t,n,i)}};Ul.prototype.ValueTypeName="vector";var Fl=class{constructor(e,t,n){let i=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&i.onStart!==void 0&&i.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],g=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},ff=new Fl,Ol=class{constructor(e){this.manager=e!==void 0?e:ff,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Ol.DEFAULT_MATERIAL_NAME="__DEFAULT";var Qi=class extends $t{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ae(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Fa=class extends Qi{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy($t.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ae(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Ch=new lt,Sd=new U,wd=new U,Or=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ye(512,512),this.mapType=In,this.map=null,this.mapPass=null,this.matrix=new lt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ms,this._frameExtents=new ye(1,1),this._viewportCount=1,this._viewports=[new Dt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Sd.setFromMatrixPosition(e.matrixWorld),t.position.copy(Sd),wd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(wd),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,i){Ch.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Ch,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=i?i.z/r.x:1,o=i?i.w/r.y:1,l=i?i.x/r.x:0,c=i?i.y/r.y:0;e.coordinateSystem===Cr||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Ch)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},tl=new U,nl=new kn,Mi=new U,Oa=class extends $t{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new lt,this.projectionMatrix=new lt,this.projectionMatrixInverse=new lt,this.coordinateSystem=ei,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(tl,nl,Mi),Mi.x===1&&Mi.y===1&&Mi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(tl,nl,Mi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let i=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(tl,nl,Mi),Mi.x===1&&Mi.y===1&&Mi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(tl,nl,Mi.set(1,1,1)).invert(),i}clone(){return new this.constructor().copy(this)}},fs=new U,Td=new ye,Ad=new ye,yn=class extends Oa{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Fs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(pa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Fs*2*Math.atan(Math.tan(pa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){fs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(fs.x,fs.y).multiplyScalar(-e/fs.z),fs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(fs.x,fs.y).multiplyScalar(-e/fs.z)}getViewSize(e,t){return this.getViewBounds(e,Td,Ad),t.subVectors(Ad,Td)}setViewOffset(e,t,n,i,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(pa*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/l,t-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},zh=class extends Or{constructor(){super(new yn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Fs*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Ba=class extends Qi{constructor(e,t,n=0,i=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy($t.DEFAULT_UP),this.updateMatrix(),this.target=new $t,this.distance=n,this.angle=i,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new zh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Dh=class extends Or{constructor(){super(new yn(90,1,.5,500)),this.isPointLightShadow=!0}},Ws=class extends Qi{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Dh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Xs=class extends Oa{constructor(e=-1,t=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,a=n+e,o=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Nh=class extends Or{constructor(){super(new Xs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ka=class extends Qi{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy($t.DEFAULT_UP),this.updateMatrix(),this.target=new $t,this.shadow=new Nh}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var wr=-90,Tr=1,Br=class extends $t{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new yn(wr,Tr,e,t);i.layers=this.layers,this.add(i);let r=new yn(wr,Tr,e,t);r.layers=this.layers,this.add(r);let a=new yn(wr,Tr,e,t);a.layers=this.layers,this.add(a);let o=new yn(wr,Tr,e,t);o.layers=this.layers,this.add(o);let l=new yn(wr,Tr,e,t);l.layers=this.layers,this.add(l);let c=new yn(wr,Tr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===ei)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Cr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=v,e.setRenderTarget(n,5,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(d,u,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Bl=class extends yn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Ga=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=Pm.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function Pm(){this._document.hidden===!1&&this.reset()}var au="\\[\\]\\.:\\/",Lm=new RegExp("["+au+"]","g"),ou="[^"+au+"]",zm="[^"+au.replace("\\.","")+"]",Dm=/((?:WC+[\/:])*)/.source.replace("WC",ou),Nm=/(WCOD+)?/.source.replace("WCOD",zm),Um=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ou),Fm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ou),Om=new RegExp("^"+Dm+Nm+Um+Fm+"$"),Bm=["material","materials","bones","map"],il=["__proto__","constructor","prototype"],Uh=class{constructor(e,t,n){let i=n||qt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},qt=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Lm,"")}static parseTrackName(e){let t=Om.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);Bm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){nt("PropertyBinding: No target node found for track: "+this.path+".");return}if(il.includes(n)||il.includes(t.objectIndex)||il.includes(i)||il.includes(r)){tt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){tt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){tt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){tt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){tt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){tt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){tt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){tt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[i];if(a===void 0){let c=t.nodeName;tt("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){tt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){tt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){tt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};qt.Composite=Uh;qt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};qt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};qt.prototype.GetterByBindingType=[qt.prototype._getValue_direct,qt.prototype._getValue_array,qt.prototype._getValue_arrayElement,qt.prototype._getValue_toArray];qt.prototype.SetterByBindingTypeAndVersioning=[[qt.prototype._setValue_direct,qt.prototype._setValue_direct_setNeedsUpdate,qt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[qt.prototype._setValue_array,qt.prototype._setValue_array_setNeedsUpdate,qt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[qt.prototype._setValue_arrayElement,qt.prototype._setValue_arrayElement_setNeedsUpdate,qt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[qt.prototype._setValue_fromArray,qt.prototype._setValue_fromArray_setNeedsUpdate,qt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var py=new Float32Array(1);var Fh=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,i){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=i,this}};function lu(s,e,t,n){let i=km(n);switch(t){case $h:return s*e;case Hr:return s*e/i.components*i.byteLength;case Xl:return s*e/i.components*i.byteLength;case _s:return s*e*2/i.components*i.byteLength;case ql:return s*e*2/i.components*i.byteLength;case Zh:return s*e*3/i.components*i.byteLength;case mi:return s*e*4/i.components*i.byteLength;case Yl:return s*e*4/i.components*i.byteLength;case Ka:case ja:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Qa:case eo:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Zl:case Kl:return Math.max(s,16)*Math.max(e,8)/4;case $l:case Jl:return Math.max(s,8)*Math.max(e,8)/2;case jl:case Ql:case tc:case nc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case ec:case to:case ic:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case sc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case rc:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case ac:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case oc:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case lc:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case cc:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case hc:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case uc:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case dc:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case fc:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case pc:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case mc:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case gc:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case xc:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case vc:case bc:case yc:return Math.ceil(s/4)*Math.ceil(e/4)*16;case _c:case Mc:return Math.ceil(s/4)*Math.ceil(e/4)*8;case no:case Sc:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function km(s){switch(s){case In:case Wh:return{byteLength:1,components:1};case Vr:case Xh:case ln:return{byteLength:2,components:1};case Hl:case Wl:return{byteLength:2,components:4};case pi:case Vl:case Sn:return{byteLength:4,components:1};case qh:case Yh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?nt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Nf(){let s=null,e=!1,t=null,n=null;function i(r,a){n=s.requestAnimationFrame(i),t(r,a)}return{start:function(){e!==!0&&t!==null&&s!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function Xm(s){let e=new WeakMap;function t(l,c){let h=l.array,d=l.usage,u=h.byteLength,f=s.createBuffer();s.bindBuffer(c,f),s.bufferData(c,h,d),l.onUploadCallback();let g;if(h instanceof Float32Array)g=s.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)g=s.HALF_FLOAT;else if(h instanceof Uint16Array)g=s.UNSIGNED_SHORT;else if(h instanceof Int16Array)g=s.SHORT;else if(h instanceof Uint32Array)g=s.UNSIGNED_INT;else if(h instanceof Int32Array)g=s.INT;else if(h instanceof Int8Array)g=s.BYTE;else if(h instanceof Uint8Array)g=s.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)g=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:g,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){let d=c.array,u=c.updateRanges;if(s.bindBuffer(h,l),u.length===0)s.bufferSubData(h,0,d);else{u.sort(i);let f=0;for(let g=1;g<u.length;g++){let v=u[f],p=u[g];p.start<=v.start+v.count+1?v.count=Math.max(v.count,p.start+p.count-v.start):(++f,u[f]=p)}u.length=f+1;for(let g=0,v=u.length;g<v;g++){let p=u[g];s.bufferSubData(h,p.start*d.BYTES_PER_ELEMENT,d,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(s.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=e.get(l);(!d||d.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var qm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ym=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,$m=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Zm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Jm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Km=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,jm=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,Qm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,e0=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,t0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,n0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,i0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,s0=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,r0=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,a0=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,o0=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,l0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,c0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,h0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,u0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,d0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,f0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,p0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,m0=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,g0=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,x0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,v0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,b0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,y0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,_0="gl_FragColor = linearToOutputTexel( gl_FragColor );",M0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,S0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,w0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,T0=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,A0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,E0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,C0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,R0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,I0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,P0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,L0=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,z0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,D0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,N0=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,U0=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,F0=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,O0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,B0=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,k0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,G0=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,V0=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,H0=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,W0=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,X0=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,q0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Y0=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,$0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Z0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,J0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,K0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,j0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Q0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,eg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,tg=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ng=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ig=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,sg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,rg=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ag=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,og=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,lg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,hg=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,ug=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,dg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,pg=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,mg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,gg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,xg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,vg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,bg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,yg=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,_g=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Mg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Sg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,wg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Tg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ag=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Eg=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Cg=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Rg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Ig=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Pg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Lg=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,zg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Dg=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Ng=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ug=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Fg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Og=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Bg=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,kg=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Gg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Vg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Hg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Wg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Xg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,qg=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Yg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$g=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Jg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Kg=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,jg=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Qg=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,ex=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,tx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,nx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ix=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sx=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,rx=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,ax=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ox=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,lx=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,cx=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,hx=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ux=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,dx=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,fx=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,px=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,mx=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,gx=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,xx=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,vx=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,bx=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,yx=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,_x=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Mx=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Sx=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,wx=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,ft={alphahash_fragment:qm,alphahash_pars_fragment:Ym,alphamap_fragment:$m,alphamap_pars_fragment:Zm,alphatest_fragment:Jm,alphatest_pars_fragment:Km,aomap_fragment:jm,aomap_pars_fragment:Qm,batching_pars_vertex:e0,batching_vertex:t0,begin_vertex:n0,beginnormal_vertex:i0,bsdfs:s0,iridescence_fragment:r0,bumpmap_pars_fragment:a0,clipping_planes_fragment:o0,clipping_planes_pars_fragment:l0,clipping_planes_pars_vertex:c0,clipping_planes_vertex:h0,color_fragment:u0,color_pars_fragment:d0,color_pars_vertex:f0,color_vertex:p0,common:m0,defaultnormal_vertex:g0,displacementmap_pars_vertex:x0,displacementmap_vertex:v0,emissivemap_fragment:b0,emissivemap_pars_fragment:y0,colorspace_fragment:_0,colorspace_pars_fragment:M0,envmap_fragment:S0,envmap_common_pars_fragment:w0,envmap_pars_fragment:T0,envmap_pars_vertex:A0,envmap_physical_pars_fragment:F0,envmap_vertex:E0,fog_vertex:C0,fog_pars_vertex:R0,fog_fragment:I0,fog_pars_fragment:P0,gradientmap_pars_fragment:L0,lightmap_pars_fragment:z0,lights_lambert_fragment:D0,lights_lambert_pars_fragment:N0,lights_pars_begin:U0,lights_toon_fragment:O0,lights_toon_pars_fragment:B0,lights_phong_fragment:k0,lights_phong_pars_fragment:G0,lights_physical_fragment:V0,lights_physical_pars_fragment:H0,lights_fragment_begin:W0,lights_fragment_maps:X0,lights_fragment_end:q0,lightprobes_pars_fragment:Y0,logdepthbuf_fragment:$0,logdepthbuf_pars_fragment:Z0,logdepthbuf_pars_vertex:J0,logdepthbuf_vertex:K0,map_fragment:j0,map_pars_fragment:Q0,map_particle_fragment:eg,map_particle_pars_fragment:tg,metalnessmap_fragment:ng,metalnessmap_pars_fragment:ig,morphinstance_vertex:sg,morphcolor_vertex:rg,morphnormal_vertex:ag,morphtarget_pars_vertex:og,morphtarget_vertex:lg,normal_fragment_begin:cg,normal_fragment_maps:hg,normal_pars_fragment:ug,normal_pars_vertex:dg,normal_vertex:fg,normalmap_pars_fragment:pg,clearcoat_normal_fragment_begin:mg,clearcoat_normal_fragment_maps:gg,clearcoat_pars_fragment:xg,iridescence_pars_fragment:vg,opaque_fragment:bg,packing:yg,premultiplied_alpha_fragment:_g,project_vertex:Mg,dithering_fragment:Sg,dithering_pars_fragment:wg,roughnessmap_fragment:Tg,roughnessmap_pars_fragment:Ag,shadowmap_pars_fragment:Eg,shadowmap_pars_vertex:Cg,shadowmap_vertex:Rg,shadowmask_pars_fragment:Ig,skinbase_vertex:Pg,skinning_pars_vertex:Lg,skinning_vertex:zg,skinnormal_vertex:Dg,specularmap_fragment:Ng,specularmap_pars_fragment:Ug,tonemapping_fragment:Fg,tonemapping_pars_fragment:Og,transmission_fragment:Bg,transmission_pars_fragment:kg,uv_pars_fragment:Gg,uv_pars_vertex:Vg,uv_vertex:Hg,worldpos_vertex:Wg,background_vert:Xg,background_frag:qg,backgroundCube_vert:Yg,backgroundCube_frag:$g,cube_vert:Zg,cube_frag:Jg,depth_vert:Kg,depth_frag:jg,distance_vert:Qg,distance_frag:ex,equirect_vert:tx,equirect_frag:nx,linedashed_vert:ix,linedashed_frag:sx,meshbasic_vert:rx,meshbasic_frag:ax,meshlambert_vert:ox,meshlambert_frag:lx,meshmatcap_vert:cx,meshmatcap_frag:hx,meshnormal_vert:ux,meshnormal_frag:dx,meshphong_vert:fx,meshphong_frag:px,meshphysical_vert:mx,meshphysical_frag:gx,meshtoon_vert:xx,meshtoon_frag:vx,points_vert:bx,points_frag:yx,shadow_vert:_x,shadow_frag:Mx,sprite_vert:Sx,sprite_frag:wx},oo=class extends Kt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Ea(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},i=new bt(5,5,5),r=new jt({name:"CubemapFromEquirect",uniforms:Js(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:hn,blending:es});r.uniforms.tEquirect.value=t;let a=new Ne(i,r),o=t.minFilter;return t.minFilter===ns&&(t.minFilter=_n),new Br(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(r)}},Ec=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Br(1,10,null),this._boxMesh=new Ne(new bt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===ts||e.mapping===ys?(this._cubemapMaterial===null&&(this._cubemapMaterial=mf(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=pf(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=mf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=pf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Cc(s,e,t){return new oo(s,{minFilter:ns,generateMipmaps:e,type:ln,colorSpace:ba,depthBuffer:t})}function qr(s,e,t){return new jt({name:s,uniforms:e,vertexShader:ft.cube_vert,fragmentShader:t,side:hn,blending:es,depthTest:!1,depthWrite:!1})}function pf(s){return qr(s+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function mf(s){return qr(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Tx=256,gf=256,Ax=512,uu=class{constructor(e){this._cubeMapGenerator=new Ec(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let i=t*9-1,r=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,a=Math.min(Math.max(so(6/r),16),Tx),o=Math.min(2*a,gf),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Cc(a,!1,!1),n.texture.minFilter=_n);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Ex());let u=this._blurMaterial.uniforms;return u.envMap.value=d.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(d.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,i=e.mapping===ts||e.mapping===ys?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(so(i),gf),Ax);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Cc(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Ex(){return qr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var Le={common:{diffuse:{value:new Ae(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new at}},envmap:{envMap:{value:null},envMapRotation:{value:new at},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new at}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new at}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new at},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new at},normalScale:{value:new ye(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new at},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new at}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new at}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new at}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ae(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ae(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0},uvTransform:{value:new at}},sprite:{diffuse:{value:new Ae(16777215)},opacity:{value:1},center:{value:new ye(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}}},Di={basic:{uniforms:Pn([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.fog]),vertexShader:ft.meshbasic_vert,fragmentShader:ft.meshbasic_frag},lambert:{uniforms:Pn([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new Ae(0)},envMapIntensity:{value:1}}]),vertexShader:ft.meshlambert_vert,fragmentShader:ft.meshlambert_frag},phong:{uniforms:Pn([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new Ae(0)},specular:{value:new Ae(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ft.meshphong_vert,fragmentShader:ft.meshphong_frag},standard:{uniforms:Pn([Le.common,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.roughnessmap,Le.metalnessmap,Le.fog,Le.lights,{emissive:{value:new Ae(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ft.meshphysical_vert,fragmentShader:ft.meshphysical_frag},toon:{uniforms:Pn([Le.common,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.gradientmap,Le.fog,Le.lights,{emissive:{value:new Ae(0)}}]),vertexShader:ft.meshtoon_vert,fragmentShader:ft.meshtoon_frag},matcap:{uniforms:Pn([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,{matcap:{value:null}}]),vertexShader:ft.meshmatcap_vert,fragmentShader:ft.meshmatcap_frag},points:{uniforms:Pn([Le.points,Le.fog]),vertexShader:ft.points_vert,fragmentShader:ft.points_frag},dashed:{uniforms:Pn([Le.common,Le.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ft.linedashed_vert,fragmentShader:ft.linedashed_frag},depth:{uniforms:Pn([Le.common,Le.displacementmap]),vertexShader:ft.depth_vert,fragmentShader:ft.depth_frag},normal:{uniforms:Pn([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,{opacity:{value:1}}]),vertexShader:ft.meshnormal_vert,fragmentShader:ft.meshnormal_frag},sprite:{uniforms:Pn([Le.sprite,Le.fog]),vertexShader:ft.sprite_vert,fragmentShader:ft.sprite_frag},background:{uniforms:{uvTransform:{value:new at},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ft.background_vert,fragmentShader:ft.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new at}},vertexShader:ft.backgroundCube_vert,fragmentShader:ft.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ft.cube_vert,fragmentShader:ft.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ft.equirect_vert,fragmentShader:ft.equirect_frag},distance:{uniforms:Pn([Le.common,Le.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ft.distance_vert,fragmentShader:ft.distance_frag},shadow:{uniforms:Pn([Le.lights,Le.fog,{color:{value:new Ae(0)},opacity:{value:1}}]),vertexShader:ft.shadow_vert,fragmentShader:ft.shadow_frag}};Di.physical={uniforms:Pn([Di.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new at},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new at},clearcoatNormalScale:{value:new ye(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new at},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new at},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new at},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new at},sheen:{value:0},sheenColor:{value:new Ae(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new at},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new at},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new at},transmissionSamplerSize:{value:new ye},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new at},attenuationDistance:{value:0},attenuationColor:{value:new Ae(0)},specularColor:{value:new Ae(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new at},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new at},anisotropyVector:{value:new ye},anisotropyMap:{value:null},anisotropyMapTransform:{value:new at}}]),vertexShader:ft.meshphysical_vert,fragmentShader:ft.meshphysical_frag};var Tc={r:0,b:0,g:0},Cx=new lt,Uf=new at;Uf.set(-1,0,0,0,1,0,0,0,1);function Rx(s,e,t,n,i,r){let a=new Ae(0),o=i===!0?0:1,l,c,h=null,d=0,u=null,f=new WeakMap,g=null;function v(A){let S=A.isScene===!0?A.background:null;if(S&&S.isTexture){let x=S.mapping;(x===ts||x===ys||x===$a||x===Za)&&A.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=p(A):S=e.get(S)}return S}function p(A){let S=A.background,x=f.get(A);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},f.set(A,x));let y=A.backgroundBlurriness;if(x.texture!==S||x.version!==S.pmremVersion||x.blurriness!==y){let C=S.image;if(!(C&&(S.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;g===null&&(g=new uu(s)),x.renderTarget=g.fromTexture(S,y,x.renderTarget),x.texture!==S&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),S.addEventListener("dispose",x.onTextureDispose),x.texture=S),x.version=S.pmremVersion,x.blurriness=y}return x.renderTarget.texture}function m(A){let S=!1,x=v(A);x===null?M(a,o):x&&x.isColor&&(M(x,1),S=!0);let y=s.xr.getEnvironmentBlendMode();y==="additive"?t.buffers.color.setClear(0,0,0,1,r):y==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(s.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function b(A,S){let x=v(S);x&&x.isCubeTexture?(c===void 0&&(c=new Ne(new bt(1,1,1),new jt({name:"BackgroundCubeMaterial",uniforms:Js(Di.backgroundCube.uniforms),vertexShader:Di.backgroundCube.vertexShader,fragmentShader:Di.backgroundCube.fragmentShader,side:hn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(y,C,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Cx.makeRotationFromEuler(S.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Uf),c.material.toneMapped=xt.getTransfer(x.colorSpace)!==Ct,(h!==x||d!==x.version||u!==s.toneMapping)&&(c.material.needsUpdate=!0,h=x,d=x.version,u=s.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Ne(new sn(2,2),new jt({name:"BackgroundMaterial",uniforms:Js(Di.background.uniforms),vertexShader:Di.background.vertexShader,fragmentShader:Di.background.fragmentShader,side:bs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=xt.getTransfer(x.colorSpace)!==Ct,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||d!==x.version||u!==s.toneMapping)&&(l.material.needsUpdate=!0,h=x,d=x.version,u=s.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null))}function M(A,S){A.getRGB(Tc,ru(s)),t.buffers.color.setClear(Tc.r,Tc.g,Tc.b,S,r)}function _(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return a},setClearColor:function(A,S=1){a.set(A),o=S,M(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(A){o=A,M(a,o)},render:m,addToRenderList:b,dispose:_}}function Ix(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=u(null),r=i,a=!1;function o(B,G,O,W,w){let z=!1,I=d(B,W,O,G);r!==I&&(r=I,c(r.object)),z=f(B,W,O,w),z&&g(B,W,O,w),w!==null&&e.update(w,s.ELEMENT_ARRAY_BUFFER),(z||a)&&(a=!1,_(B,G,O,W),w!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(w).buffer))}function l(){return s.createVertexArray()}function c(B){return s.bindVertexArray(B)}function h(B){return s.deleteVertexArray(B)}function d(B,G,O,W){let w=W.wireframe===!0,z=n[G.id];z===void 0&&(z={},n[G.id]=z);let I=B.isInstancedMesh===!0?B.id:0,D=z[I];D===void 0&&(D={},z[I]=D);let N=D[O.id];N===void 0&&(N={},D[O.id]=N);let Y=N[w];return Y===void 0&&(Y=u(l()),N[w]=Y),Y}function u(B){let G=[],O=[],W=[];for(let w=0;w<t;w++)G[w]=0,O[w]=0,W[w]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:G,enabledAttributes:O,attributeDivisors:W,object:B,attributes:{},index:null}}function f(B,G,O,W){let w=r.attributes,z=G.attributes,I=0,D=O.getAttributes();for(let N in D)if(D[N].location>=0){let te=w[N],ne=z[N];if(ne===void 0&&(N==="instanceMatrix"&&B.instanceMatrix&&(ne=B.instanceMatrix),N==="instanceColor"&&B.instanceColor&&(ne=B.instanceColor)),te===void 0||te.attribute!==ne||ne&&te.data!==ne.data)return!0;I++}return r.attributesNum!==I||r.index!==W}function g(B,G,O,W){let w={},z=G.attributes,I=0,D=O.getAttributes();for(let N in D)if(D[N].location>=0){let te=z[N];te===void 0&&(N==="instanceMatrix"&&B.instanceMatrix&&(te=B.instanceMatrix),N==="instanceColor"&&B.instanceColor&&(te=B.instanceColor));let ne={};ne.attribute=te,te&&te.data&&(ne.data=te.data),w[N]=ne,I++}r.attributes=w,r.attributesNum=I,r.index=W}function v(){let B=r.newAttributes;for(let G=0,O=B.length;G<O;G++)B[G]=0}function p(B){m(B,0)}function m(B,G){let O=r.newAttributes,W=r.enabledAttributes,w=r.attributeDivisors;O[B]=1,W[B]===0&&(s.enableVertexAttribArray(B),W[B]=1),w[B]!==G&&(s.vertexAttribDivisor(B,G),w[B]=G)}function b(){let B=r.newAttributes,G=r.enabledAttributes;for(let O=0,W=G.length;O<W;O++)G[O]!==B[O]&&(s.disableVertexAttribArray(O),G[O]=0)}function M(B,G,O,W,w,z,I){I===!0?s.vertexAttribIPointer(B,G,O,w,z):s.vertexAttribPointer(B,G,O,W,w,z)}function _(B,G,O,W){v();let w=W.attributes,z=O.getAttributes(),I=G.defaultAttributeValues;for(let D in z){let N=z[D];if(N.location>=0){let Y=w[D];if(Y===void 0&&(D==="instanceMatrix"&&B.instanceMatrix&&(Y=B.instanceMatrix),D==="instanceColor"&&B.instanceColor&&(Y=B.instanceColor)),Y!==void 0){let te=Y.normalized,ne=Y.itemSize,Se=e.get(Y);if(Se===void 0)continue;let J=Se.buffer,me=Se.type,k=Se.bytesPerElement,Z=me===s.INT||me===s.UNSIGNED_INT||Y.gpuType===Vl;if(Y.isInterleavedBufferAttribute){let K=Y.data,ce=K.isInterleavedBuffer===!0?K.stride:K.itemSize,ue=Y.offset;if(K.isInstancedInterleavedBuffer||K.isInstancedBufferAttribute){for(let fe=0;fe<N.locationSize;fe++)m(N.location+fe,K.meshPerAttribute);B.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let fe=0;fe<N.locationSize;fe++)p(N.location+fe);s.bindBuffer(s.ARRAY_BUFFER,J);for(let fe=0;fe<N.locationSize;fe++)M(N.location+fe,ne/N.locationSize,me,te,ce*k,(ue+ne/N.locationSize*fe)*k,Z)}else{if(Y.isInstancedBufferAttribute){for(let K=0;K<N.locationSize;K++)m(N.location+K,Y.meshPerAttribute);B.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let K=0;K<N.locationSize;K++)p(N.location+K);s.bindBuffer(s.ARRAY_BUFFER,J);for(let K=0;K<N.locationSize;K++)M(N.location+K,ne/N.locationSize,me,te,ne*k,ne/N.locationSize*K*k,Z)}}else if(I!==void 0){let te=I[D];if(te!==void 0)switch(te.length){case 2:s.vertexAttrib2fv(N.location,te);break;case 3:s.vertexAttrib3fv(N.location,te);break;case 4:s.vertexAttrib4fv(N.location,te);break;default:s.vertexAttrib1fv(N.location,te)}}}}b()}function A(){C();for(let B in n){let G=n[B];for(let O in G){let W=G[O];for(let w in W){let z=W[w];for(let I in z)h(z[I].object),delete z[I];delete W[w]}}delete n[B]}}function S(B){if(n[B.id]===void 0)return;let G=n[B.id];for(let O in G){let W=G[O];for(let w in W){let z=W[w];for(let I in z)h(z[I].object),delete z[I];delete W[w]}}delete n[B.id]}function x(B){for(let G in n){let O=n[G];for(let W in O){let w=O[W];if(w[B.id]===void 0)continue;let z=w[B.id];for(let I in z)h(z[I].object),delete z[I];delete w[B.id]}}}function y(B){for(let G in n){let O=n[G],W=B.isInstancedMesh===!0?B.id:0,w=O[W];if(w!==void 0){for(let z in w){let I=w[z];for(let D in I)h(I[D].object),delete I[D];delete w[z]}delete O[W],Object.keys(O).length===0&&delete n[G]}}}function C(){P(),a=!0,r!==i&&(r=i,c(r.object))}function P(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:C,resetDefaultState:P,dispose:A,releaseStatesOfGeometry:S,releaseStatesOfObject:y,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:p,disableUnusedAttributes:b}}function Px(s,e,t){let n;function i(l){n=l}function r(l,c){s.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,h){h!==0&&(s.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];t.update(u,n,1)}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Lx(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(x){return!(x!==mi&&n.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let y=x===ln&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==In&&x!==Sn&&!y&&n.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(nt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&nt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&nt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_TEXTURE_SIZE),p=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),b=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),M=s.getParameter(s.MAX_VARYING_VECTORS),_=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),A=s.getParameter(s.MAX_SAMPLES),S=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:b,maxVaryings:M,maxFragmentUniforms:_,maxSamples:A,samples:S}}function zx(s){let e=this,t=null,n=0,i=!1,r=!1,a=new di,o=new at,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||n!==0||i;return i=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){t=h(d,u,0)},this.setState=function(d,u,f){let g=d.clippingPlanes,v=d.clipIntersection,p=d.clipShadows,m=s.get(d);if(!i||g===null||g.length===0||r&&!p)r?h(null):c();else{let b=r?0:n,M=b*4,_=m.clippingState||null;l.value=_,_=h(g,u,M,f);for(let A=0;A!==M;++A)_[A]=t[A];m.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(d,u,f,g){let v=d!==null?d.length:0,p=null;if(v!==0){if(p=l.value,g!==!0||p===null){let m=f+v*4,b=u.matrixWorldInverse;o.getNormalMatrix(b),(p===null||p.length<m)&&(p=new Float32Array(m));for(let M=0,_=f;M!==v;++M,_+=4)a.copy(d[M]).applyMatrix4(b,o),a.normal.toArray(p,_),p[_+3]=a.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,p}}var xf=256,Dx=3,Nx=20,Ff=256,Of=16,Ux=3,Fx=new U,Ox=new Ae,Xr=class s{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Ec(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,i=100,r={}){let{size:a=256,position:o=Fx}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,g=l.autoClearStencil,v=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(e.background=l.getClearColor(Ox));let p=new Br(n,i,h);return p.position.copy(o),p.update(l,e),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=g,e.background=v,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(xf,so(e))}_fromTexture(e,t){e.mapping===ts||e.mapping===ys?this._setSize(e.image.length===0?xf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Cc(e,!1,!1),n=Math.log2(e)-Dx;for(let i=0;i<=n;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Cc(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Bx(),this._integrationMaterial=kx());let t=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Of);for(let a=0;a<=n;a++){let o=s.lodToRoughness(a,n);if(a>n-Ux)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(Ff*Math.pow(o,4)))+.5:0;i.roughness.value=o,i.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Gx());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),i.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function Bx(){return qr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Ff}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function kx(){return qr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Of}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Gx(){return qr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Nx}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Vx(s){let e=new WeakMap,t=new WeakMap,n=null;function i(u,f=!1){return u==null?null:f?a(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===$a||f===Za)if(e.has(u)){let g=e.get(u).texture;return o(g,u.mapping)}else{let g=u.image;if(g&&g.height>0){let v=new oo(g.height);return v.fromEquirectangularTexture(s,u),e.set(u,v),u.addEventListener("dispose",c),o(v.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,g=f===$a||f===Za,v=f===ts||f===ys;if(g||v){let p=t.get(u),m=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return n===null&&(n=new Xr(s)),p=g?n.fromEquirectangular(u,p):n.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,t.set(u,p),p.texture;if(p!==void 0)return p.texture;{let b=u.image;return g&&b&&b.height>0||v&&b&&l(b)?(n===null&&(n=new Xr(s)),p=g?n.fromEquirectangular(u):n.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,t.set(u,p),u.addEventListener("dispose",h),p.texture):null}}}return u}function o(u,f){return f===$a?u.mapping=ts:f===Za&&(u.mapping=ys),u}function l(u){let f=0,g=6;for(let v=0;v<g;v++)u[v]!==void 0&&f++;return f===g}function c(u){let f=u.target;f.removeEventListener("dispose",c);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:d}}function Hx(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i=s.getExtension(n);return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&Si("WebGLRenderer: "+n+" extension not supported."),i}}}function Wx(s,e,t,n){let i={},r=new WeakMap,a=new FinalizationRegistry(g=>delete i[g]);function o(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(let p in g.attributes)e.remove(g.attributes[p]);g.removeEventListener("dispose",o),delete i[g.id],a.unregister(g);let v=r.get(g);v&&(e.remove(v),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,v){return i[v.id]!==void 0||(v.addEventListener("dispose",o),i[v.id]=new WeakRef(v),a.register(v,v.id,v),t.memory.geometries++),v}function h(g){let v=g.attributes;for(let p in v)e.update(v[p],s.ARRAY_BUFFER)}function d(g){let v=g.index,p=g.attributes.position,m=0;if(p===void 0)return;let b=v!==null?v.count:p.count-1,M=p.count>=65535?ks:Bs,_=new M(Math.ceil(b/3)*6,1),A=_.array;if(v!==null){let x=v.array;m=v.version;for(let y=0,C=0;y<b;y+=3){let P=x[y+0],B=x[y+1],G=x[y+2];A[C++]=P,A[C++]=B,A[C++]=B,A[C++]=G,A[C++]=G,A[C++]=P}}else{m=p.version;for(let x=0,y=0;x<b;x+=3){let C=x+0,P=x+1,B=x+2;A[y++]=C,A[y++]=P,A[y++]=P,A[y++]=B,A[y++]=B,A[y++]=C}}_.version=m;let S=r.get(g);S&&e.remove(S),r.set(g,_)}function u(g){let v=r.get(g);if(v){let p=g.index;p!==null&&v.version<p.version&&d(g)}else d(g);return r.get(g)}function f(){for(let g in i){let v=i[g].deref();v!==void 0&&l(v)}}return{get:c,update:h,getWireframeAttribute:u,dispose:f}}function Xx(s,e,t){let n;function i(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,u){s.drawElements(n,u,r,d*a),t.update(u,n,1)}function c(d,u,f){f!==0&&(s.drawElementsInstanced(n,u,r,d*a,f),t.update(u,n,f))}function h(d,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,f);let v=0;for(let p=0;p<f;p++)v+=u[p];t.update(v,n,1)}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function qx(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case s.TRIANGLES:t.triangles+=o*(r/3);break;case s.LINES:t.lines+=o*(r/2);break;case s.LINE_STRIP:t.lines+=o*(r-1);break;case s.LINE_LOOP:t.lines+=o*r;break;case s.POINTS:t.points+=o*r;break;default:tt("WebGLInfo: Unknown draw mode:",a);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function Yx(s,e,t){let n=new WeakMap,i=new Dt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==d){let C=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",C)};u!==void 0&&u.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],b=o.morphAttributes.color||[],M=0;f===!0&&(M=1),g===!0&&(M=2),v===!0&&(M=3);let _=o.attributes.position.count*M,A=1;_>e.maxTextureSize&&(A=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let S=new Float32Array(_*A*4*d),x=new Sa(S,_,A,d);x.type=Sn,x.needsUpdate=!0;let y=M*4;for(let P=0;P<d;P++){let B=p[P],G=m[P],O=b[P],W=_*A*4*P;for(let w=0;w<B.count;w++){let z=w*y;f===!0&&(i.fromBufferAttribute(B,w),S[W+z+0]=i.x,S[W+z+1]=i.y,S[W+z+2]=i.z,S[W+z+3]=0),g===!0&&(i.fromBufferAttribute(G,w),S[W+z+4]=i.x,S[W+z+5]=i.y,S[W+z+6]=i.z,S[W+z+7]=0),v===!0&&(i.fromBufferAttribute(O,w),S[W+z+8]=i.x,S[W+z+9]=i.y,S[W+z+10]=i.z,S[W+z+11]=O.itemSize===4?i.w:1)}}u={count:d,texture:x,size:new ye(_,A)},n.set(o,u),o.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,t);else{let f=0;for(let v=0;v<c.length;v++)f+=c[v];let g=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",g),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",u.size)}return{update:r}}function $x(s,e,t,n,i){let r=new WeakMap;function a(c){let h=i.render.frame,d=c.geometry,u=e.get(c,d);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var Zx={[Va]:"LINEAR_TONE_MAPPING",[Ha]:"REINHARD_TONE_MAPPING",[Wa]:"CINEON_TONE_MAPPING",[$s]:"ACES_FILMIC_TONE_MAPPING",[qa]:"AGX_TONE_MAPPING",[Ya]:"NEUTRAL_TONE_MAPPING",[Xa]:"CUSTOM_TONE_MAPPING"};function Jx(s,e,t,n,i,r){let a=new Kt(e,t,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Ft;h.setAttribute("position",new st([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new st([0,2,0,0,2,0],2));let d=new Fr({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),u=new Ne(h,d),f=new Xs(-1,1,1,-1,0,1),g=null,v=null,p=!1,m,b=null,M=[],_=!1,A=performance.now();this.setSize=function(S,x){a.setSize(S,x),o!==null&&o.setSize(S,x),l!==null&&l.setSize(S,x);for(let y=0;y<M.length;y++){let C=M[y];C.setSize&&C.setSize(S,x)}},this.setEffects=function(S){M=S,_=M.length>0&&M[0].isRenderPass===!0;let x=a.width,y=a.height;M.length>0&&o===null&&(o=new Kt(x,y,{type:ln,depthBuffer:!1,stencilBuffer:!1}),l=new Kt(x,y,{type:ln,depthBuffer:!1,stencilBuffer:!1}));let C=i===!0&&M.some(P=>P.needsDepthTexture===!0);C!==(a.depthTexture!==null)&&(C===!0&&c===null&&(c=new fi(x,y),r===!0&&(c.format=Pi,c.type=Zs)),a.dispose(),a.depthTexture=C?c:null,a.resolveDepthBuffer=C,a.storeMultisampledDepthBuffer=C);for(let P=0;P<M.length;P++){let B=M[P];B.setSize&&B.setSize(x,y),C&&B.needsDepthTexture===!0&&B.setDepthTexture&&B.setDepthTexture(c)}},this.begin=function(S,x){if(p||S.toneMapping===Ii&&M.length===0)return!1;if(b=x,x!==null){let y=x.width,C=x.height;(a.width!==y||a.height!==C)&&this.setSize(y,C)}return _===!1&&S.setRenderTarget(a),m=S.toneMapping,S.toneMapping=Ii,!0},this.hasRenderPass=function(){return _},this.end=function(S){S.toneMapping=m,p=!0;let x=performance.now(),y=(x-A)/1e3;A=x;let C=a,P=o;for(let B=0;B<M.length;B++){let G=M[B];G.enabled!==!1&&(G.render(S,P,C,y),G.needsSwap!==!1&&(C=P,P=P===o?l:o))}if(g!==S.outputColorSpace||v!==S.toneMapping){g=S.outputColorSpace,v=S.toneMapping,d.defines={},xt.getTransfer(g)===Ct&&(d.defines.SRGB_TRANSFER="");let B=Zx[v];B&&(d.defines[B]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=C.texture,S.setRenderTarget(b),S.render(u,f),b=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}var Bf=new Mn,kf=new fi(1,1),Gf=new Ca(1),Vf=new Sa,Hf=new xl,Wf=new Ea,vf=[],bf=[],yf=new Float32Array(16),_f=new Float32Array(9),Mf=new Float32Array(4);function Yr(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=vf[i];if(r===void 0&&(r=new Float32Array(i),vf[i]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,s[a].toArray(r,o)}return r}function un(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function dn(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function Ic(s,e){let t=bf[e];t===void 0&&(t=new Int32Array(e),bf[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function Kx(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function jx(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(un(t,e))return;s.uniform2fv(this.addr,e),dn(t,e)}}function Qx(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(un(t,e))return;s.uniform3fv(this.addr,e),dn(t,e)}}function ev(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(un(t,e))return;s.uniform4fv(this.addr,e),dn(t,e)}}function tv(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(un(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),dn(t,e)}else{if(un(t,n))return;Mf.set(n),s.uniformMatrix2fv(this.addr,!1,Mf),dn(t,n)}}function nv(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(un(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),dn(t,e)}else{if(un(t,n))return;_f.set(n),s.uniformMatrix3fv(this.addr,!1,_f),dn(t,n)}}function iv(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(un(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),dn(t,e)}else{if(un(t,n))return;yf.set(n),s.uniformMatrix4fv(this.addr,!1,yf),dn(t,n)}}function sv(s,e){let t=this.cache;e=Number(e),t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function rv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(un(t,e))return;s.uniform2iv(this.addr,e),dn(t,e)}}function av(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(un(t,e))return;s.uniform3iv(this.addr,e),dn(t,e)}}function ov(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(un(t,e))return;s.uniform4iv(this.addr,e),dn(t,e)}}function lv(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function cv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(un(t,e))return;s.uniform2uiv(this.addr,e),dn(t,e)}}function hv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(un(t,e))return;s.uniform3uiv(this.addr,e),dn(t,e)}}function uv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(un(t,e))return;s.uniform4uiv(this.addr,e),dn(t,e)}}function Pc(s){return s.version===0&&(s.compareFunction=jh,s.needsUpdate=!0),s}function dv(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=Pc(kf):r=Bf,t.setTexture2D(e||r,i)}function fv(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Hf,i)}function pv(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=Pc(Gf):r=Wf,t.setTextureCube(e||r,i)}function mv(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Vf,i)}function gv(s){switch(s){case 5126:return Kx;case 35664:return jx;case 35665:return Qx;case 35666:return ev;case 35674:return tv;case 35675:return nv;case 35676:return iv;case 5124:case 35670:return sv;case 35667:case 35671:return rv;case 35668:case 35672:return av;case 35669:case 35673:return ov;case 5125:return lv;case 36294:return cv;case 36295:return hv;case 36296:return uv;case 35678:case 36198:case 36298:case 36306:case 35682:return dv;case 35679:case 36299:case 36307:return fv;case 35680:case 36300:case 36308:case 36293:return pv;case 36289:case 36303:case 36311:case 36292:return mv}}function xv(s,e){s.uniform1fv(this.addr,e)}function vv(s,e){let t=Yr(e,this.size,2);s.uniform2fv(this.addr,t)}function bv(s,e){let t=Yr(e,this.size,3);s.uniform3fv(this.addr,t)}function yv(s,e){let t=Yr(e,this.size,4);s.uniform4fv(this.addr,t)}function _v(s,e){let t=Yr(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function Mv(s,e){let t=Yr(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function Sv(s,e){let t=Yr(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function wv(s,e){s.uniform1iv(this.addr,e)}function Tv(s,e){s.uniform2iv(this.addr,e)}function Av(s,e){s.uniform3iv(this.addr,e)}function Ev(s,e){s.uniform4iv(this.addr,e)}function Cv(s,e){s.uniform1uiv(this.addr,e)}function Rv(s,e){s.uniform2uiv(this.addr,e)}function Iv(s,e){s.uniform3uiv(this.addr,e)}function Pv(s,e){s.uniform4uiv(this.addr,e)}function Lv(s,e,t){let n=this.cache,i=e.length,r=Ic(t,i);un(n,r)||(s.uniform1iv(this.addr,r),dn(n,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=Pc(kf):a=Bf;for(let o=0;o!==i;++o)t.setTexture2D(e[o]||a,r[o])}function zv(s,e,t){let n=this.cache,i=e.length,r=Ic(t,i);un(n,r)||(s.uniform1iv(this.addr,r),dn(n,r));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||Hf,r[a])}function Dv(s,e,t){let n=this.cache,i=e.length,r=Ic(t,i);un(n,r)||(s.uniform1iv(this.addr,r),dn(n,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=Pc(Gf):a=Wf;for(let o=0;o!==i;++o)t.setTextureCube(e[o]||a,r[o])}function Nv(s,e,t){let n=this.cache,i=e.length,r=Ic(t,i);un(n,r)||(s.uniform1iv(this.addr,r),dn(n,r));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||Vf,r[a])}function Uv(s){switch(s){case 5126:return xv;case 35664:return vv;case 35665:return bv;case 35666:return yv;case 35674:return _v;case 35675:return Mv;case 35676:return Sv;case 5124:case 35670:return wv;case 35667:case 35671:return Tv;case 35668:case 35672:return Av;case 35669:case 35673:return Ev;case 5125:return Cv;case 36294:return Rv;case 36295:return Iv;case 36296:return Pv;case 35678:case 36198:case 36298:case 36306:case 35682:return Lv;case 35679:case 36299:case 36307:return zv;case 35680:case 36300:case 36308:case 36293:return Dv;case 36289:case 36303:case 36311:case 36292:return Nv}}var du=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=gv(t.type)}},fu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Uv(t.type)}},pu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let o=i[r];o.setValue(e,t[o.id],n)}}},cu=/(\w+)(\])?(\[|\.)?/g;function Sf(s,e){s.seq.push(e),s.map[e.id]=e}function Fv(s,e,t){let n=s.name,i=n.length;for(cu.lastIndex=0;;){let r=cu.exec(n),a=cu.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){Sf(t,c===void 0?new du(o,s,e):new fu(o,s,e));break}else{let d=t.map[o];d===void 0&&(d=new pu(o),Sf(t,d)),t=d}}}var Wr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);Fv(o,l,this)}let i=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?i.push(a):r.push(a);i.length>0&&(this.seq=i.concat(r))}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let a=e[i];a.id in t&&n.push(a)}return n}};function wf(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var Ov=37297,Bv=0;function kv(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=i;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Tf=new at;function Gv(s){xt._getMatrix(Tf,xt.workingColorSpace,s);let e=`mat3( ${Tf.elements.map(t=>t.toFixed(4))} )`;switch(xt.getTransfer(s)){case ya:return[e,"LinearTransferOETF"];case Ct:return[e,"sRGBTransferOETF"];default:return nt("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Af(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+kv(s.getShaderSource(e),o)}else return r}function Vv(s,e){let t=Gv(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Hv={[Va]:"Linear",[Ha]:"Reinhard",[Wa]:"Cineon",[$s]:"ACESFilmic",[qa]:"AgX",[Ya]:"Neutral",[Xa]:"Custom"};function Wv(s,e){let t=Hv[e];return t===void 0?(nt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ac=new U;function Xv(){xt.getLuminanceCoefficients(Ac);let s=Ac.x.toFixed(4),e=Ac.y.toFixed(4),t=Ac.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function qv(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ao).join(`
`)}function Yv(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function $v(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:s.getAttribLocation(e,a),locationSize:o}}return t}function ao(s){return s!==""}function Ef(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Cf(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Zv=/^[ \t]*#include +<([\w\d./]+)>/gm;function mu(s){return s.replace(Zv,Jv)}function Jv(s,e){let t=ft[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return mu(t)}var Kv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Rf(s){return s.replace(Kv,jv)}function jv(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function If(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var Qv={[qs]:"SHADOWMAP_TYPE_PCF",[kr]:"SHADOWMAP_TYPE_VSM"};function eb(s){return Qv[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var tb={[ys]:"ENVMAP_MODE_REFRACTION"};function nb(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":tb[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var ib={[kl]:"ENVMAP_BLENDING_MULTIPLY",[$d]:"ENVMAP_BLENDING_MIX",[Zd]:"ENVMAP_BLENDING_ADD"};function sb(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":ib[s.combine]||"ENVMAP_BLENDING_NONE"}function rb(s,e,t,n){let i=s.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=eb(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=nb(t),d=sb(t),u=qv(t),f=Yv(r),g=i.createProgram(),v,p,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(ao).join(`
`),v.length>0&&(v+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(ao).join(`
`),p.length>0&&(p+=`
`)):(v=[If(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ao).join(`
`),p=[If(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ii?"#define TONE_MAPPING":"",t.toneMapping!==Ii?ft.tonemapping_pars_fragment:"",t.toneMapping!==Ii?Wv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ft.colorspace_pars_fragment,Vv("linearToOutputTexel",t.outputColorSpace),Xv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ao).join(`
`)),a=mu(a),a=Ef(a,t),a=Cf(a,t),o=mu(o),o=Ef(o,t),o=Cf(o,t),a=Rf(a),o=Rf(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,v=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,p=["#define varying in",t.glslVersion===eu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===eu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let b=m+v+a,M=m+p+o,_=wf(i,i.VERTEX_SHADER,b),A=wf(i,i.FRAGMENT_SHADER,M);i.attachShader(g,_),i.attachShader(g,A),t.index0AttributeName!==void 0?i.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&i.bindAttribLocation(g,0,"position"),i.linkProgram(g);function S(P){if(s.debug.checkShaderErrors){let B=i.getProgramInfoLog(g)||"",G=i.getShaderInfoLog(_)||"",O=i.getShaderInfoLog(A)||"",W=B.trim(),w=G.trim(),z=O.trim(),I=!0,D=!0;if(i.getProgramParameter(g,i.LINK_STATUS)===!1)if(I=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,g,_,A);else{let N=Af(i,_,"vertex"),Y=Af(i,A,"fragment");tt("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(g,i.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+W+`
`+N+`
`+Y)}else W!==""?nt("WebGLProgram: Program Info Log:",W):(w===""||z==="")&&(D=!1);D&&(P.diagnostics={runnable:I,programLog:W,vertexShader:{log:w,prefix:v},fragmentShader:{log:z,prefix:p}})}i.deleteShader(_),i.deleteShader(A),x=new Wr(i,g),y=$v(i,g)}let x;this.getUniforms=function(){return x===void 0&&S(this),x};let y;this.getAttributes=function(){return y===void 0&&S(this),y};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=i.getProgramParameter(g,Ov)),C},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Bv++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=_,this.fragmentShader=A,this}var ab=0,gu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let i=this._getShaderCacheForMaterial(e);return i.has(t)===!1&&(i.add(t),t.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new xu(e),t.set(e,n)),n}},xu=class{constructor(e){this.id=ab++,this.code=e,this.usedTimes=0}};function ob(s){return s===_s||s===to||s===no}function lb(s,e,t,n,i,r){let a=new wa,o=new gu,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return l.add(x),x===0?"uv":`uv${x}`}function g(x,y,C,P,B,G){let O=P.fog,W=B.geometry,w=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?P.environment:null,z=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,I=e.get(x.envMap||w,z),D=u[x.type],N=n.precision;x.precision!==null&&(N=n.getMaxPrecision(x.precision),N!==x.precision&&nt("WebGLProgram.getParameters:",x.precision,"not supported, using",N,"instead."));let Y=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,te=Y!==void 0?Y.length:0,ne=0;W.morphAttributes.position!==void 0&&(ne=1),W.morphAttributes.normal!==void 0&&(ne=2),W.morphAttributes.color!==void 0&&(ne=3);let Se,J,me,k;if(D){let $=Di[D];Se=$.vertexShader,J=$.fragmentShader}else{Se=x.vertexShader,J=x.fragmentShader;let $=o.getVertexShaderStage(x),he=o.getFragmentShaderStage(x);o.update(x,$,he),me=$.id,k=he.id}let Z=s.getRenderTarget(),K=s.state.buffers.depth.getReversed(),ce=B.isInstancedMesh===!0,ue=B.isBatchedMesh===!0,fe=!!x.map,xe=!!x.matcap,Ie=!!I,He=Ie&&I.isPMREMTexture===!0,It=!!x.aoMap,Mt=!!x.lightMap,At=!!x.bumpMap&&x.wireframe===!1,yt=!!x.normalMap,an=!!x.displacementMap,Jt=!!x.emissiveMap,rt=!!x.metalnessMap,ut=!!x.roughnessMap,ht=x.anisotropy>0,X=x.clearcoat>0,We=x.diffuseRoughness>0,zt=x.dispersion>0,Nt=x.retroreflectivity>0,ve=x.iridescence>0,Bt=x.sheen>0,Ze=x.transmission>0,Je=ht&&!!x.anisotropyMap,L=X&&!!x.clearcoatMap,E=X&&!!x.clearcoatNormalMap,j=X&&!!x.clearcoatRoughnessMap,pe=We&&!!x.diffuseRoughnessMap,de=ve&&!!x.iridescenceMap,Me=ve&&!!x.iridescenceThicknessMap,we=Bt&&!!x.sheenColorMap,le=Bt&&!!x.sheenRoughnessMap,oe=!!x.specularMap,Te=!!x.specularColorMap,Fe=!!x.specularIntensityMap,V=Ze&&!!x.transmissionMap,re=Ze&&!!x.thicknessMap,ge=!!x.gradientMap,be=!!x.alphaMap,Ee=x.alphaTest>0,Pe=!!x.alphaHash,$e=!!x.extensions,T=Ii;x.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(T=s.toneMapping);let F=He?I.isCompressedCubeTexture?I.image[0].mipmaps:I.mipmaps:null,se={shaderID:D,shaderType:x.type,shaderName:x.name,vertexShader:Se,fragmentShader:J,defines:x.defines,customVertexShaderID:me,customFragmentShaderID:k,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:N,batching:ue,batchingColor:ue&&B._colorsTexture!==null,instancing:ce,instancingColor:ce&&B.instanceColor!==null,instancingMorph:ce&&B.morphTexture!==null,outputColorSpace:Z===null?s.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:xt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:fe,matcap:xe,envMap:Ie,envMapMode:Ie&&I.mapping,envMapPMREM:He,envMapMaxLod:He?F.length-1:null,envMapSize:He?F[0].width:null,aoMap:It,lightMap:Mt,bumpMap:At,normalMap:yt,displacementMap:an,emissiveMap:Jt,normalMapObjectSpace:yt&&x.normalMapType===jd,normalMapTangentSpace:yt&&x.normalMapType===io,packedNormalMap:yt&&x.normalMapType===io&&ob(x.normalMap.format),metalnessMap:rt,roughnessMap:ut,anisotropy:ht,anisotropyMap:Je,clearcoat:X,clearcoatMap:L,clearcoatNormalMap:E,clearcoatRoughnessMap:j,diffuseRoughness:We,diffuseRoughnessMap:pe,dispersion:zt,retroreflection:Nt,iridescence:ve,iridescenceMap:de,iridescenceThicknessMap:Me,sheen:Bt,sheenColorMap:we,sheenRoughnessMap:le,specularMap:oe,specularColorMap:Te,specularIntensityMap:Fe,transmission:Ze,transmissionMap:V,thicknessMap:re,gradientMap:ge,opaque:x.transparent===!1&&x.blending===Gr&&x.alphaToCoverage===!1,alphaMap:be,alphaTest:Ee,alphaHash:Pe,combine:x.combine,mapUv:fe&&f(x.map.channel),aoMapUv:It&&f(x.aoMap.channel),lightMapUv:Mt&&f(x.lightMap.channel),bumpMapUv:At&&f(x.bumpMap.channel),normalMapUv:yt&&f(x.normalMap.channel),displacementMapUv:an&&f(x.displacementMap.channel),emissiveMapUv:Jt&&f(x.emissiveMap.channel),metalnessMapUv:rt&&f(x.metalnessMap.channel),roughnessMapUv:ut&&f(x.roughnessMap.channel),anisotropyMapUv:Je&&f(x.anisotropyMap.channel),clearcoatMapUv:L&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:E&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:j&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:pe&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:de&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:Me&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:we&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:le&&f(x.sheenRoughnessMap.channel),specularMapUv:oe&&f(x.specularMap.channel),specularColorMapUv:Te&&f(x.specularColorMap.channel),specularIntensityMapUv:Fe&&f(x.specularIntensityMap.channel),transmissionMapUv:V&&f(x.transmissionMap.channel),thicknessMapUv:re&&f(x.thicknessMap.channel),alphaMapUv:be&&f(x.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(yt||ht),vertexNormals:!!W.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!W.attributes.uv&&(fe||be),fog:!!O,useFog:x.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||W.attributes.normal===void 0&&yt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:K,skinning:B.isSkinnedMesh===!0,hasPositionAttribute:W.attributes.position!==void 0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:te,morphTextureStride:ne,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbeGrids:G.filter($=>$.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:s.shadowMap.enabled&&C.length>0,shadowMapType:s.shadowMap.type,toneMapping:T,decodeVideoTexture:fe&&x.map.isVideoTexture===!0&&xt.getTransfer(x.map.colorSpace)===Ct,decodeVideoTextureEmissive:Jt&&x.emissiveMap.isVideoTexture===!0&&xt.getTransfer(x.emissiveMap.colorSpace)===Ct,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Ot,flipSided:x.side===hn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:$e&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($e&&x.extensions.multiDraw===!0||ue)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return se.vertexUv1s=l.has(1),se.vertexUv2s=l.has(2),se.vertexUv3s=l.has(3),l.clear(),se}function v(x){let y=[];if(x.shaderID?y.push(x.shaderID):(y.push(x.customVertexShaderID),y.push(x.customFragmentShaderID)),x.defines!==void 0)for(let C in x.defines)y.push(C),y.push(x.defines[C]);return x.isRawShaderMaterial===!1&&(p(y,x),m(y,x)),y.push(x.customProgramCacheKey),y.join()}function p(x,y){x.push(y.precision),x.push(y.outputColorSpace),x.push(y.envMapMode),x.push(y.envMapPMREM),x.push(y.envMapMaxLod),x.push(y.envMapSize),x.push(y.mapUv),x.push(y.alphaMapUv),x.push(y.lightMapUv),x.push(y.aoMapUv),x.push(y.bumpMapUv),x.push(y.normalMapUv),x.push(y.displacementMapUv),x.push(y.emissiveMapUv),x.push(y.metalnessMapUv),x.push(y.roughnessMapUv),x.push(y.anisotropyMapUv),x.push(y.clearcoatMapUv),x.push(y.clearcoatNormalMapUv),x.push(y.clearcoatRoughnessMapUv),x.push(y.diffuseRoughnessMapUv),x.push(y.iridescenceMapUv),x.push(y.iridescenceThicknessMapUv),x.push(y.sheenColorMapUv),x.push(y.sheenRoughnessMapUv),x.push(y.specularMapUv),x.push(y.specularColorMapUv),x.push(y.specularIntensityMapUv),x.push(y.transmissionMapUv),x.push(y.thicknessMapUv),x.push(y.combine),x.push(y.fogExp2),x.push(y.sizeAttenuation),x.push(y.morphTargetsCount),x.push(y.numSunLights),x.push(y.numDirLights),x.push(y.numPointLights),x.push(y.numSpotLights),x.push(y.numSpotLightMaps),x.push(y.numHemiLights),x.push(y.numRectAreaLights),x.push(y.numSunLightShadows),x.push(y.numDirLightShadows),x.push(y.numPointLightShadows),x.push(y.numSpotLightShadows),x.push(y.numSpotLightShadowsWithMaps),x.push(y.numLightProbeGrids),x.push(y.shadowMapType),x.push(y.toneMapping),x.push(y.numClippingPlanes),x.push(y.numClipIntersection),x.push(y.depthPacking)}function m(x,y){a.disableAll(),y.instancing&&a.enable(0),y.instancingColor&&a.enable(1),y.instancingMorph&&a.enable(2),y.matcap&&a.enable(3),y.envMap&&a.enable(4),y.normalMapObjectSpace&&a.enable(5),y.normalMapTangentSpace&&a.enable(6),y.clearcoat&&a.enable(7),y.iridescence&&a.enable(8),y.alphaTest&&a.enable(9),y.vertexColors&&a.enable(10),y.vertexAlphas&&a.enable(11),y.vertexUv1s&&a.enable(12),y.vertexUv2s&&a.enable(13),y.vertexUv3s&&a.enable(14),y.vertexTangents&&a.enable(15),y.anisotropy&&a.enable(16),y.alphaHash&&a.enable(17),y.batching&&a.enable(18),y.dispersion&&a.enable(19),y.retroreflection&&a.enable(24),y.diffuseRoughness&&a.enable(25),y.batchingColor&&a.enable(20),y.gradientMap&&a.enable(21),y.packedNormalMap&&a.enable(22),y.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),y.numLightProbeGrids>0&&a.enable(22),y.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function b(x){let y=u[x.type],C;if(y){let P=Di[y];C=is.clone(P.uniforms)}else C=x.uniforms;return C}function M(x,y){let C=h.get(y);return C!==void 0?++C.usedTimes:(C=new rb(s,y,x,i),c.push(C),h.set(y,C)),C}function _(x){if(--x.usedTimes===0){let y=c.indexOf(x);c[y]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function A(x){o.remove(x)}function S(){o.dispose()}return{getParameters:g,getProgramCacheKey:v,getUniforms:b,acquireProgram:M,releaseProgram:_,releaseShaderCache:A,programs:c,dispose:S}}function cb(){let s=new WeakMap;function e(a){return s.has(a)}function t(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function hb(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.materialVariant!==e.materialVariant?s.materialVariant-e.materialVariant:s.z!==e.z?s.z-e.z:s.id-e.id}function Pf(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Lf(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,g,v,p,m){let b=s[e];return b===void 0?(b={id:u.id,object:u,geometry:f,material:g,materialVariant:a(u),groupOrder:v,renderOrder:u.renderOrder,z:p,group:m},s[e]=b):(b.id=u.id,b.object=u,b.geometry=f,b.material=g,b.materialVariant=a(u),b.groupOrder=v,b.renderOrder=u.renderOrder,b.z=p,b.group=m),e++,b}function l(u,f,g,v,p,m,b){b.reversedDepth===!0&&(p=-p);let M=o(u,f,g,v,p,m);g.transmission>0?n.push(M):g.transparent===!0?i.push(M):t.push(M)}function c(u,f,g,v,p,m){let b=o(u,f,g,v,p,m);g.transmission>0?n.unshift(b):g.transparent===!0?i.unshift(b):t.unshift(b)}function h(u,f){t.length>1&&t.sort(u||hb),n.length>1&&n.sort(f||Pf),i.length>1&&i.sort(f||Pf)}function d(){for(let u=e,f=s.length;u<f;u++){let g=s[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:l,unshift:c,finish:d,sort:h}}function ub(){let s=new WeakMap;function e(n,i){let r=s.get(n),a;return r===void 0?(a=new Lf,s.set(n,[a])):i>=r.length?(a=new Lf,r.push(a)):a=r[i],a}function t(){s=new WeakMap}return{get:e,dispose:t}}function db(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new U,color:new Ae};break;case"SpotLight":t={position:new U,direction:new U,color:new Ae,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new Ae,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new Ae,groundColor:new Ae};break;case"RectAreaLight":t={color:new Ae,position:new U,halfWidth:new U,halfHeight:new U};break}return s[e.id]=t,t}}}function fb(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var pb=0;function mb(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function gb(s){let e=new db,t=fb(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new U,r=new lt,a=new lt;function o(c){let h=0,d=0,u=0,f=0,g=0,v=0,p=0,m=0,b=0,M=0,_=0,A=0,S=0,x=0,y=0,C=0;c.sort(mb);for(let B=0,G=c.length;B<G;B++){let O=c[B],W=O.color,w=O.intensity,z=O.distance,I=null;if(O.shadow&&O.shadow.map&&(O.shadow.map.texture.format===_s?I=O.shadow.map.texture:I=O.shadow.map.depthTexture||O.shadow.map.texture),O.isAmbientLight)h+=W.r*w,d+=W.g*w,u+=W.b*w;else if(O.isSunLight){let D=e.get(O);if(D.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let N=O.shadow,Y=t.get(O);Y.shadowIntensity=N.intensity,Y.shadowBias=N.bias,Y.shadowNormalBias=N.normalBias,Y.shadowRadius=N.radius,Y.shadowMapSize.copy(N.mapSize).multiply(N.getFrameExtents()),n.sunShadow[g]=Y,n.sunShadowMap[g]=I;let te=N.getViewportCount();for(let ne=0;ne<te;ne++)n.sunShadowMatrix[v+ne]=N.getMatrix(ne),n.sunShadowCascade[v+ne]=N._cascadeData[ne];v+=te,g++}n.sun[f]=D,f++}else if(O.isDirectionalLight){let D=e.get(O);if(D.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let N=O.shadow,Y=t.get(O);Y.shadowIntensity=N.intensity,Y.shadowBias=N.bias,Y.shadowNormalBias=N.normalBias,Y.shadowRadius=N.radius,Y.shadowMapSize=N.mapSize,n.directionalShadow[p]=Y,n.directionalShadowMap[p]=I,n.directionalShadowMatrix[p]=O.shadow.matrix,A++}n.directional[p]=D,p++}else if(O.isSpotLight){let D=e.get(O);D.position.setFromMatrixPosition(O.matrixWorld),D.color.copy(W).multiplyScalar(w),D.distance=z,D.coneCos=Math.cos(O.angle),D.penumbraCos=Math.cos(O.angle*(1-O.penumbra)),D.decay=O.decay,n.spot[b]=D;let N=O.shadow;if(O.map&&(n.spotLightMap[y]=O.map,y++,N.updateMatrices(O),O.castShadow&&C++),n.spotLightMatrix[b]=N.matrix,O.castShadow){let Y=t.get(O);Y.shadowIntensity=N.intensity,Y.shadowBias=N.bias,Y.shadowNormalBias=N.normalBias,Y.shadowRadius=N.radius,Y.shadowMapSize=N.mapSize,n.spotShadow[b]=Y,n.spotShadowMap[b]=I,x++}b++}else if(O.isRectAreaLight){let D=e.get(O);D.color.copy(W).multiplyScalar(w),D.halfWidth.set(O.width*.5,0,0),D.halfHeight.set(0,O.height*.5,0),n.rectArea[M]=D,M++}else if(O.isPointLight){let D=e.get(O);if(D.color.copy(O.color).multiplyScalar(O.intensity),D.distance=O.distance,D.decay=O.decay,O.castShadow){let N=O.shadow,Y=t.get(O);Y.shadowIntensity=N.intensity,Y.shadowBias=N.bias,Y.shadowNormalBias=N.normalBias,Y.shadowRadius=N.radius,Y.shadowMapSize=N.mapSize,Y.shadowCameraNear=N.camera.near,Y.shadowCameraFar=N.camera.far,n.pointShadow[m]=Y,n.pointShadowMap[m]=I,n.pointShadowMatrix[m]=O.shadow.matrix,S++}n.point[m]=D,m++}else if(O.isHemisphereLight){let D=e.get(O);D.skyColor.copy(O.color).multiplyScalar(w),D.groundColor.copy(O.groundColor).multiplyScalar(w),n.hemi[_]=D,_++}}M>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Le.LTC_FLOAT_1,n.rectAreaLTC2=Le.LTC_FLOAT_2):(n.rectAreaLTC1=Le.LTC_HALF_1,n.rectAreaLTC2=Le.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let P=n.hash;(P.sunLength!==f||P.directionalLength!==p||P.pointLength!==m||P.spotLength!==b||P.rectAreaLength!==M||P.hemiLength!==_||P.numSunShadows!==g||P.numDirectionalShadows!==A||P.numPointShadows!==S||P.numSpotShadows!==x||P.numSpotMaps!==y)&&(n.sun.length=f,n.directional.length=p,n.spot.length=b,n.rectArea.length=M,n.point.length=m,n.hemi.length=_,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+y-C,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=C,P.sunLength=f,P.directionalLength=p,P.pointLength=m,P.spotLength=b,P.rectAreaLength=M,P.hemiLength=_,P.numSunShadows=g,P.numDirectionalShadows=A,P.numPointShadows=S,P.numSpotShadows=x,P.numSpotMaps=y,n.version=pb++)}function l(c,h){let d=0,u=0,f=0,g=0,v=0,p=0,m=h.matrixWorldInverse;for(let b=0,M=c.length;b<M;b++){let _=c[b];if(_.isSunLight){let A=n.sun[d];A.direction.setFromMatrixPosition(_.matrixWorld),A.direction.transformDirection(m),d++}else if(_.isDirectionalLight){let A=n.directional[u];A.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),A.direction.sub(i),A.direction.transformDirection(m),u++}else if(_.isSpotLight){let A=n.spot[g];A.position.setFromMatrixPosition(_.matrixWorld),A.position.applyMatrix4(m),A.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),A.direction.sub(i),A.direction.transformDirection(m),g++}else if(_.isRectAreaLight){let A=n.rectArea[v];A.position.setFromMatrixPosition(_.matrixWorld),A.position.applyMatrix4(m),a.identity(),r.copy(_.matrixWorld),r.premultiply(m),a.extractRotation(r),A.halfWidth.set(_.width*.5,0,0),A.halfHeight.set(0,_.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),v++}else if(_.isPointLight){let A=n.point[f];A.position.setFromMatrixPosition(_.matrixWorld),A.position.applyMatrix4(m),f++}else if(_.isHemisphereLight){let A=n.hemi[p];A.direction.setFromMatrixPosition(_.matrixWorld),A.direction.transformDirection(m),p++}}}return{setup:o,setupView:l,state:n}}function zf(s){let e=new gb(s),t=[],n=[],i=[];function r(d){h.camera=d,t.length=0,n.length=0,i.length=0}function a(d){d.isLightProbeGrid?i.push(d):t.push(d)}function o(d){n.push(d)}function l(){e.setup(t),i.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){e.setupView(t,d)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function xb(s){let e=new WeakMap;function t(i,r=0){let a=e.get(i),o;return a===void 0?(o=new zf(s),e.set(i,[o])):r>=a.length?(o=new zf(s),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var vb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,bb=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,yb=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],_b=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],Df=new lt,ro=new U,hu=new U;function Mb(s,e,t){let n=new ms,i=new ye,r=new ye,a=new Dt,o=new El,l=new Cl,c={},h=t.maxTextureSize,d={[bs]:hn,[hn]:bs,[Ot]:Ot},u=new jt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ye},radius:{value:4}},vertexShader:vb,fragmentShader:bb}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let g=new Ft;g.setAttribute("position",new Ut(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Ne(g,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=qs;let m=this.type;this.render=function(S,x,y){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||S.length===0)return;this.type===Rd&&(nt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=qs);let C=s.getRenderTarget(),P=s.getActiveCubeFace(),B=s.getActiveMipmapLevel(),G=s.state;G.setBlending(es),G.buffers.depth.getReversed()===!0?G.buffers.color.setClear(0,0,0,0):G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);let O=m!==this.type;O&&x.traverse(function(W){W.material&&(Array.isArray(W.material)?W.material.forEach(w=>w.needsUpdate=!0):W.material.needsUpdate=!0)});for(let W=0,w=S.length;W<w;W++){let z=S[W],I=z.shadow;if(I===void 0){nt("WebGLShadowMap:",z,"has no shadow.");continue}if(I.autoUpdate===!1&&I.needsUpdate===!1)continue;i.copy(I.mapSize);let D=I.getFrameExtents();i.multiply(D),r.copy(I.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/D.x),i.x=r.x*D.x,I.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/D.y),i.y=r.y*D.y,I.mapSize.y=r.y));let N=s.state.buffers.depth.getReversed();if(I.camera._reversedDepth=N,I.map===null||O===!0){if(I.map!==null&&(I.map.depthTexture!==null&&(I.map.depthTexture.dispose(),I.map.depthTexture=null),I.map.dispose()),this.type===kr){if(z.isPointLight){nt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}I.map=new Kt(i.x,i.y,{format:_s,type:ln,minFilter:_n,magFilter:_n,generateMipmaps:!1}),I.map.texture.name=z.name+".shadowMap",I.map.depthTexture=new fi(i.x,i.y,Sn),I.map.depthTexture.name=z.name+".shadowMapDepth",I.map.depthTexture.format=Ti,I.map.depthTexture.compareFunction=null,I.map.depthTexture.minFilter=Yt,I.map.depthTexture.magFilter=Yt}else z.isPointLight?(I.map=new oo(i.x),I.map.depthTexture=new Ca(i.x,pi)):(I.map=new Kt(i.x,i.y),I.map.depthTexture=new fi(i.x,i.y,pi)),I.map.depthTexture.name=z.name+".shadowMap",I.map.depthTexture.format=Ti,this.type===qs?(I.map.depthTexture.compareFunction=N?Kh:Jh,I.map.depthTexture.minFilter=_n,I.map.depthTexture.magFilter=_n):(I.map.depthTexture.compareFunction=null,I.map.depthTexture.minFilter=Yt,I.map.depthTexture.magFilter=Yt);I.camera.updateProjectionMatrix()}I.map.isWebGLCubeRenderTarget!==!0&&(I.map.width!==i.x||I.map.height!==i.y)&&I.map.setSize(i.x,i.y);let Y=I.map.isWebGLCubeRenderTarget?6:I.getViewportCount();z.isPointLight!==!0&&I.updateMatrices(z,y);let te=(I.camera.layers.mask&4294967294)!==0?I.camera.layers:y.layers;for(let ne=0;ne<Y;ne++){let Se=I.getCamera(ne);if(z.isPointLight){let J=I.camera,me=I.matrix,k=z.distance||J.far;k!==J.far&&(J.far=k,J.updateProjectionMatrix()),ro.setFromMatrixPosition(z.matrixWorld),J.position.copy(ro),hu.copy(J.position),hu.add(yb[ne]),J.up.copy(_b[ne]),J.lookAt(hu),J.updateMatrixWorld(),me.makeTranslation(-ro.x,-ro.y,-ro.z),Df.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),I._frustum.setFromProjectionMatrix(Df,J.coordinateSystem,J.reversedDepth)}if(I.map.isWebGLCubeRenderTarget)s.setRenderTarget(I.map,ne),s.clear();else{ne===0&&(s.setRenderTarget(I.map),s.clear());let J=I.getViewport(ne);a.set(r.x*J.x,r.y*J.y,r.x*J.z,r.y*J.w),G.viewport(a)}n=I.getFrustum(ne),_(x,y,Se,z,te,this.type)}I.isPointLightShadow!==!0&&this.type===kr&&b(I,y),I.needsUpdate=!1}m=this.type,p.needsUpdate=!1,s.setRenderTarget(C,P,B)};function b(S,x){let y=e.update(v);u.defines.VSM_SAMPLES!==S.blurSamples&&(u.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null?S.mapPass=new Kt(i.x,i.y,{format:_s,type:ln}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),u.uniforms.shadow_pass.value=S.map.depthTexture,u.uniforms.resolution.value.set(S.map.width,S.map.height),u.uniforms.radius.value=S.radius,s.setRenderTarget(S.mapPass),s.clear(),s.renderBufferDirect(x,null,y,u,v,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,s.setRenderTarget(S.map),s.clear(),s.renderBufferDirect(x,null,y,f,v,null)}function M(S,x,y,C){let P=null,B=y.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(B!==void 0)P=B;else if(P=y.isPointLight===!0?l:o,s.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let G=P.uuid,O=x.uuid,W=c[G];W===void 0&&(W={},c[G]=W);let w=W[O];w===void 0&&(w=P.clone(),W[O]=w,x.addEventListener("dispose",A)),P=w}if(P.visible=x.visible,P.wireframe=x.wireframe,C===kr?P.side=x.shadowSide!==null?x.shadowSide:x.side:P.side=x.shadowSide!==null?x.shadowSide:d[x.side],P.alphaMap=x.alphaMap,P.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,P.map=x.map,P.clipShadows=x.clipShadows,P.clippingPlanes=x.clippingPlanes,P.clipIntersection=x.clipIntersection,P.displacementMap=x.displacementMap,P.displacementScale=x.displacementScale,P.displacementBias=x.displacementBias,P.wireframeLinewidth=x.wireframeLinewidth,P.linewidth=x.linewidth,y.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let G=s.properties.get(P);G.light=y}return P}function _(S,x,y,C,P,B){if(S.visible===!1)return;if(S.layers.test(P)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&B===kr)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,S.matrixWorld);let W=e.update(S),w=S.material;if(Array.isArray(w)){let z=W.groups;for(let I=0,D=z.length;I<D;I++){let N=z[I],Y=w[N.materialIndex];if(Y&&Y.visible){let te=M(S,Y,C,B);S.onBeforeShadow(s,S,x,y,W,te,N),s.renderBufferDirect(y,null,W,te,S,N),S.onAfterShadow(s,S,x,y,W,te,N)}}}else if(w.visible){let z=M(S,w,C,B);S.onBeforeShadow(s,S,x,y,W,z,null),s.renderBufferDirect(y,null,W,z,S,null),S.onAfterShadow(s,S,x,y,W,z,null)}}let O=S.children;for(let W=0,w=O.length;W<w;W++)_(O[W],x,y,C,P,B)}function A(S){S.target.removeEventListener("dispose",A);for(let y in c){let C=c[y],P=S.target.uuid;P in C&&(C[P].dispose(),delete C[P])}}}function Sb(s,e){function t(){let V=!1,re=new Dt,ge=null,be=new Dt(0,0,0,0);return{setMask:function(Ee){ge!==Ee&&!V&&(s.colorMask(Ee,Ee,Ee,Ee),ge=Ee)},setLocked:function(Ee){V=Ee},setClear:function(Ee,Pe,$e,T,F){F===!0&&(Ee*=T,Pe*=T,$e*=T),re.set(Ee,Pe,$e,T),be.equals(re)===!1&&(s.clearColor(Ee,Pe,$e,T),be.copy(re))},reset:function(){V=!1,ge=null,be.set(-1,0,0,0)}}}function n(){let V=!1,re=!1,ge=null,be=null,Ee=null;return{setReversed:function(Pe){if(re!==Pe){let $e=e.get("EXT_clip_control");Pe?$e.clipControlEXT($e.LOWER_LEFT_EXT,$e.ZERO_TO_ONE_EXT):$e.clipControlEXT($e.LOWER_LEFT_EXT,$e.NEGATIVE_ONE_TO_ONE_EXT),re=Pe;let T=Ee;Ee=null,this.setClear(T)}},getReversed:function(){return re},setTest:function(Pe){Pe?K(s.DEPTH_TEST):ce(s.DEPTH_TEST)},setMask:function(Pe){ge!==Pe&&!V&&(s.depthMask(Pe),ge=Pe)},setFunc:function(Pe){if(re&&(Pe=cf[Pe]),be!==Pe){switch(Pe){case al:s.depthFunc(s.NEVER);break;case ol:s.depthFunc(s.ALWAYS);break;case ll:s.depthFunc(s.LESS);break;case Er:s.depthFunc(s.LEQUAL);break;case cl:s.depthFunc(s.EQUAL);break;case hl:s.depthFunc(s.GEQUAL);break;case ul:s.depthFunc(s.GREATER);break;case dl:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}be=Pe}},setLocked:function(Pe){V=Pe},setClear:function(Pe){Ee!==Pe&&(Ee=Pe,re&&(Pe=1-Pe),s.clearDepth(Pe))},reset:function(){V=!1,ge=null,be=null,Ee=null,re=!1}}}function i(){let V=!1,re=null,ge=null,be=null,Ee=null,Pe=null,$e=null,T=null,F=null;return{setTest:function(se){V||(se?K(s.STENCIL_TEST):ce(s.STENCIL_TEST))},setMask:function(se){re!==se&&!V&&(s.stencilMask(se),re=se)},setFunc:function(se,$,he){(ge!==se||be!==$||Ee!==he)&&(s.stencilFunc(se,$,he),ge=se,be=$,Ee=he)},setOp:function(se,$,he){(Pe!==se||$e!==$||T!==he)&&(s.stencilOp(se,$,he),Pe=se,$e=$,T=he)},setLocked:function(se){V=se},setClear:function(se){F!==se&&(s.clearStencil(se),F=se)},reset:function(){V=!1,re=null,ge=null,be=null,Ee=null,Pe=null,$e=null,T=null,F=null}}}let r=new t,a=new n,o=new i,l={},c=new WeakMap,h={},d={},u={},f=new WeakMap,g=[],v=null,p=!1,m=null,b=null,M=null,_=null,A=null,S=null,x=null,y=new Ae(0,0,0),C=0,P=!1,B=null,G=null,O=null,W=null,w=null,z=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),I=!1,D=0,N=s.getParameter(s.VERSION);N.indexOf("WebGL")!==-1?(D=parseFloat(/^WebGL (\d)/.exec(N)[1]),I=D>=1):N.indexOf("OpenGL ES")!==-1&&(D=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),I=D>=2);let Y=null,te={},ne=s.getParameter(s.SCISSOR_BOX),Se=s.getParameter(s.VIEWPORT),J=new Dt().fromArray(ne),me=new Dt().fromArray(Se);function k(V,re,ge,be){let Ee=new Uint8Array(4),Pe=s.createTexture();s.bindTexture(V,Pe),s.texParameteri(V,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(V,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let $e=0;$e<ge;$e++)V===s.TEXTURE_3D||V===s.TEXTURE_2D_ARRAY?s.texImage3D(re,0,s.RGBA,1,1,be,0,s.RGBA,s.UNSIGNED_BYTE,Ee):s.texImage2D(re+$e,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Ee);return Pe}let Z={};Z[s.TEXTURE_2D]=k(s.TEXTURE_2D,s.TEXTURE_2D,1),Z[s.TEXTURE_CUBE_MAP]=k(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Z[s.TEXTURE_2D_ARRAY]=k(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Z[s.TEXTURE_3D]=k(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),K(s.DEPTH_TEST),a.setFunc(Er),yt(!1),an(Oh),K(s.CULL_FACE),Mt(es);function K(V){h[V]!==!0&&(s.enable(V),h[V]=!0)}function ce(V){h[V]!==!1&&(s.disable(V),h[V]=!1)}function ue(V,re){return V===s.FRAMEBUFFER?u[s.DRAW_FRAMEBUFFER]===re&&u[s.READ_FRAMEBUFFER]===re?!1:(s.bindFramebuffer(s.FRAMEBUFFER,re),u[s.DRAW_FRAMEBUFFER]=re,u[s.READ_FRAMEBUFFER]=re,!0):u[V]===re?!1:(s.bindFramebuffer(V,re),u[V]=re,!0)}function fe(V){return V===s.FRAMEBUFFER&&(V=s.DRAW_FRAMEBUFFER),u[V]||null}function xe(V,re){let ge=g,be=!1;if(V){ge=f.get(re),ge===void 0&&(ge=[],f.set(re,ge));let Ee=V.textures;if(ge.length!==Ee.length||ge[0]!==s.COLOR_ATTACHMENT0){for(let Pe=0,$e=Ee.length;Pe<$e;Pe++)ge[Pe]=s.COLOR_ATTACHMENT0+Pe;ge.length=Ee.length,be=!0}}else ge[0]!==s.BACK&&(ge[0]=s.BACK,be=!0);be&&s.drawBuffers(ge)}function Ie(V){return v!==V?(s.useProgram(V),v=V,!0):!1}let He={[Ys]:s.FUNC_ADD,[Pd]:s.FUNC_SUBTRACT,[Ld]:s.FUNC_REVERSE_SUBTRACT};He[zd]=s.MIN,He[Dd]=s.MAX;let It={[Nd]:s.ZERO,[Ud]:s.ONE,[Fd]:s.SRC_COLOR,[Gh]:s.SRC_ALPHA,[Hd]:s.SRC_ALPHA_SATURATE,[Gd]:s.DST_COLOR,[Bd]:s.DST_ALPHA,[Od]:s.ONE_MINUS_SRC_COLOR,[Vh]:s.ONE_MINUS_SRC_ALPHA,[Vd]:s.ONE_MINUS_DST_COLOR,[kd]:s.ONE_MINUS_DST_ALPHA,[Wd]:s.CONSTANT_COLOR,[Xd]:s.ONE_MINUS_CONSTANT_COLOR,[qd]:s.CONSTANT_ALPHA,[Yd]:s.ONE_MINUS_CONSTANT_ALPHA};function Mt(V,re,ge,be,Ee,Pe,$e,T,F,se){if(V===es){p===!0&&(ce(s.BLEND),p=!1);return}if(p===!1&&(K(s.BLEND),p=!0),V!==Id){if(V!==m||se!==P){if((b!==Ys||A!==Ys)&&(s.blendEquation(s.FUNC_ADD),b=Ys,A=Ys),se)switch(V){case Gr:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Zt:s.blendFunc(s.ONE,s.ONE);break;case Bh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case kh:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:tt("WebGLState: Invalid blending: ",V);break}else switch(V){case Gr:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Zt:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Bh:tt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case kh:tt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:tt("WebGLState: Invalid blending: ",V);break}M=null,_=null,S=null,x=null,y.set(0,0,0),C=0,m=V,P=se}return}Ee=Ee||re,Pe=Pe||ge,$e=$e||be,(re!==b||Ee!==A)&&(s.blendEquationSeparate(He[re],He[Ee]),b=re,A=Ee),(ge!==M||be!==_||Pe!==S||$e!==x)&&(s.blendFuncSeparate(It[ge],It[be],It[Pe],It[$e]),M=ge,_=be,S=Pe,x=$e),(T.equals(y)===!1||F!==C)&&(s.blendColor(T.r,T.g,T.b,F),y.copy(T),C=F),m=V,P=!1}function At(V,re){V.side===Ot?ce(s.CULL_FACE):K(s.CULL_FACE);let ge=V.side===hn;re&&(ge=!ge),yt(ge),V.blending===Gr&&V.transparent===!1?Mt(es):Mt(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),a.setFunc(V.depthFunc),a.setTest(V.depthTest),a.setMask(V.depthWrite),r.setMask(V.colorWrite);let be=V.stencilWrite;o.setTest(be),be&&(o.setMask(V.stencilWriteMask),o.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),o.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),rt(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?K(s.SAMPLE_ALPHA_TO_COVERAGE):ce(s.SAMPLE_ALPHA_TO_COVERAGE)}function yt(V){B!==V&&(V?s.frontFace(s.CW):s.frontFace(s.CCW),B=V)}function an(V){V!==Ed?(K(s.CULL_FACE),V!==G&&(V===Oh?s.cullFace(s.BACK):V===Cd?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):ce(s.CULL_FACE),G=V}function Jt(V){V!==O&&(I&&s.lineWidth(V),O=V)}function rt(V,re,ge){V?(K(s.POLYGON_OFFSET_FILL),(W!==re||w!==ge)&&(W=re,w=ge,a.getReversed()&&(re=-re,ge=-ge),s.polygonOffset(re,ge))):ce(s.POLYGON_OFFSET_FILL)}function ut(V){V?K(s.SCISSOR_TEST):ce(s.SCISSOR_TEST)}function ht(V){V===void 0&&(V=s.TEXTURE0+z-1),Y!==V&&(s.activeTexture(V),Y=V)}function X(V,re,ge){ge===void 0&&(Y===null?ge=s.TEXTURE0+z-1:ge=Y);let be=te[ge];be===void 0&&(be={type:void 0,texture:void 0},te[ge]=be),(be.type!==V||be.texture!==re)&&(Y!==ge&&(s.activeTexture(ge),Y=ge),s.bindTexture(V,re||Z[V]),be.type=V,be.texture=re)}function We(){let V=te[Y];V!==void 0&&V.type!==void 0&&(s.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function zt(){try{s.compressedTexImage2D(...arguments)}catch(V){tt("WebGLState:",V)}}function Nt(){try{s.compressedTexImage3D(...arguments)}catch(V){tt("WebGLState:",V)}}function ve(){try{s.texSubImage2D(...arguments)}catch(V){tt("WebGLState:",V)}}function Bt(){try{s.texSubImage3D(...arguments)}catch(V){tt("WebGLState:",V)}}function Ze(){try{s.compressedTexSubImage2D(...arguments)}catch(V){tt("WebGLState:",V)}}function Je(){try{s.compressedTexSubImage3D(...arguments)}catch(V){tt("WebGLState:",V)}}function L(){try{s.texStorage2D(...arguments)}catch(V){tt("WebGLState:",V)}}function E(){try{s.texStorage3D(...arguments)}catch(V){tt("WebGLState:",V)}}function j(){try{s.texImage2D(...arguments)}catch(V){tt("WebGLState:",V)}}function pe(){try{s.texImage3D(...arguments)}catch(V){tt("WebGLState:",V)}}function de(V){return d[V]!==void 0?d[V]:s.getParameter(V)}function Me(V,re){d[V]!==re&&(s.pixelStorei(V,re),d[V]=re)}function we(V){J.equals(V)===!1&&(s.scissor(V.x,V.y,V.z,V.w),J.copy(V))}function le(V){me.equals(V)===!1&&(s.viewport(V.x,V.y,V.z,V.w),me.copy(V))}function oe(V,re){let ge=c.get(re);ge===void 0&&(ge=new WeakMap,c.set(re,ge));let be=ge.get(V);be===void 0&&(be=s.getUniformBlockIndex(re,V.name),s.uniformBlockBinding(re,be,be),ge.set(V,be))}function Te(V,re,ge){let Ee=c.get(re).get(V);l[Ee]!==ge&&(s.bindBufferBase(s.UNIFORM_BUFFER,Ee,ge),l[Ee]=ge)}function Fe(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},d={},Y=null,te={},u={},l={},f=new WeakMap,g=[],v=null,p=!1,m=null,b=null,M=null,_=null,A=null,S=null,x=null,y=new Ae(0,0,0),C=0,P=!1,B=null,G=null,O=null,W=null,w=null,J.set(0,0,s.canvas.width,s.canvas.height),me.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:K,disable:ce,bindFramebuffer:ue,getBoundFramebuffer:fe,drawBuffers:xe,useProgram:Ie,setBlending:Mt,setMaterial:At,setFlipSided:yt,setCullFace:an,setLineWidth:Jt,setPolygonOffset:rt,setScissorTest:ut,activeTexture:ht,bindTexture:X,unbindTexture:We,compressedTexImage2D:zt,compressedTexImage3D:Nt,texImage2D:j,texImage3D:pe,pixelStorei:Me,getParameter:de,updateUBOMapping:oe,uniformBlockBinding:Te,texStorage2D:L,texStorage3D:E,texSubImage2D:ve,texSubImage3D:Bt,compressedTexSubImage2D:Ze,compressedTexSubImage3D:Je,scissor:we,viewport:le,reset:Fe}}function wb(s,e,t,n,i,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ye,h=new WeakMap,d=new Set,u,f=new WeakMap,g=new Set,v=new FinalizationRegistry(L=>g.delete(L)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(L,E){return p?new OffscreenCanvas(L,E):_a("canvas")}function b(L,E,j){let pe=1,de=Je(L);if((de.width>j||de.height>j)&&(pe=j/Math.max(de.width,de.height)),pe<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let Me=Math.floor(pe*de.width),we=Math.floor(pe*de.height);u===void 0&&(u=m(Me,we));let le=E?m(Me,we):u;return le.width=Me,le.height=we,le.getContext("2d").drawImage(L,0,0,Me,we),nt("WebGLRenderer: Texture has been resized from ("+de.width+"x"+de.height+") to ("+Me+"x"+we+")."),le}else return"data"in L&&nt("WebGLRenderer: Image in DataTexture is too big ("+de.width+"x"+de.height+")."),L;return L}function M(L){return L.type===Sn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:L.generateMipmaps}function _(L){s.generateMipmap(L)}function A(L){return L.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?s.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function S(L,E,j,pe,de,Me=!1){if(L!==null){if(s[L]!==void 0)return s[L];nt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let we;pe&&(we=e.get("EXT_texture_norm16"),we||nt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let le=E;if(E===s.RED&&(j===s.FLOAT&&(le=s.R32F),j===s.HALF_FLOAT&&(le=s.R16F),j===s.UNSIGNED_BYTE&&(le=s.R8),j===s.UNSIGNED_SHORT&&we&&(le=we.R16_EXT),j===s.SHORT&&we&&(le=we.R16_SNORM_EXT)),E===s.RED_INTEGER&&(j===s.UNSIGNED_BYTE&&(le=s.R8UI),j===s.UNSIGNED_SHORT&&(le=s.R16UI),j===s.UNSIGNED_INT&&(le=s.R32UI),j===s.BYTE&&(le=s.R8I),j===s.SHORT&&(le=s.R16I),j===s.INT&&(le=s.R32I)),E===s.RG&&(j===s.FLOAT&&(le=s.RG32F),j===s.HALF_FLOAT&&(le=s.RG16F),j===s.UNSIGNED_BYTE&&(le=s.RG8),j===s.UNSIGNED_SHORT&&we&&(le=we.RG16_EXT),j===s.SHORT&&we&&(le=we.RG16_SNORM_EXT)),E===s.RG_INTEGER&&(j===s.UNSIGNED_BYTE&&(le=s.RG8UI),j===s.UNSIGNED_SHORT&&(le=s.RG16UI),j===s.UNSIGNED_INT&&(le=s.RG32UI),j===s.BYTE&&(le=s.RG8I),j===s.SHORT&&(le=s.RG16I),j===s.INT&&(le=s.RG32I)),E===s.RGB_INTEGER&&(j===s.UNSIGNED_BYTE&&(le=s.RGB8UI),j===s.UNSIGNED_SHORT&&(le=s.RGB16UI),j===s.UNSIGNED_INT&&(le=s.RGB32UI),j===s.BYTE&&(le=s.RGB8I),j===s.SHORT&&(le=s.RGB16I),j===s.INT&&(le=s.RGB32I)),E===s.RGBA_INTEGER&&(j===s.UNSIGNED_BYTE&&(le=s.RGBA8UI),j===s.UNSIGNED_SHORT&&(le=s.RGBA16UI),j===s.UNSIGNED_INT&&(le=s.RGBA32UI),j===s.BYTE&&(le=s.RGBA8I),j===s.SHORT&&(le=s.RGBA16I),j===s.INT&&(le=s.RGBA32I)),E===s.RGB&&(j===s.UNSIGNED_SHORT&&we&&(le=we.RGB16_EXT),j===s.SHORT&&we&&(le=we.RGB16_SNORM_EXT),j===s.UNSIGNED_INT_5_9_9_9_REV&&(le=s.RGB9_E5),j===s.UNSIGNED_INT_10F_11F_11F_REV&&(le=s.R11F_G11F_B10F)),E===s.RGBA){let oe=Me?ya:xt.getTransfer(de);j===s.FLOAT&&(le=s.RGBA32F),j===s.HALF_FLOAT&&(le=s.RGBA16F),j===s.UNSIGNED_BYTE&&(le=oe===Ct?s.SRGB8_ALPHA8:s.RGBA8),j===s.UNSIGNED_SHORT&&we&&(le=we.RGBA16_EXT),j===s.SHORT&&we&&(le=we.RGBA16_SNORM_EXT),j===s.UNSIGNED_SHORT_4_4_4_4&&(le=s.RGBA4),j===s.UNSIGNED_SHORT_5_5_5_1&&(le=s.RGB5_A1)}return(le===s.R16F||le===s.R32F||le===s.RG16F||le===s.RG32F||le===s.RGBA16F||le===s.RGBA32F)&&e.get("EXT_color_buffer_float"),le}function x(L,E){let j;return L?E===null||E===pi||E===Zs?j=s.DEPTH24_STENCIL8:E===Sn?j=s.DEPTH32F_STENCIL8:E===Vr&&(j=s.DEPTH24_STENCIL8,nt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===pi||E===Zs?j=s.DEPTH_COMPONENT24:E===Sn?j=s.DEPTH_COMPONENT32F:E===Vr&&(j=s.DEPTH_COMPONENT16),j}function y(L,E){return M(L)===!0||L.isFramebufferTexture&&L.minFilter!==Yt&&L.minFilter!==_n?Math.log2(Math.max(E.width,E.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?E.mipmaps.length:1}function C(L){let E=new WeakRef(L);n.get(L).__ref=E,g.add(E),v.register(L,E,E)}function P(L){let E=n.get(L).__ref;E!==void 0&&(g.delete(E),v.unregister(E))}function B(L){O(L.target)}function G(L){W(L.target)}function O(L){L.removeEventListener("dispose",B),P(L),z(L),L.isVideoTexture&&h.delete(L),L.isHTMLTexture&&d.delete(L)}function W(L){L.removeEventListener("dispose",G),P(L),D(L)}function w(){for(let L of g){let E=L.deref();E!==void 0&&(E.isRenderTarget===!0?W(E):O(E))}g.clear(),d.clear()}function z(L){let E=n.get(L);if(E.__webglInit===void 0)return;let j=L.source,pe=f.get(j);if(pe){let de=pe[E.__cacheKey];de.usedTimes--,de.usedTimes===0&&I(L),Object.keys(pe).length===0&&f.delete(j)}n.remove(L)}function I(L){let E=n.get(L);s.deleteTexture(E.__webglTexture);let j=L.source,pe=f.get(j);delete pe[E.__cacheKey],a.memory.textures--}function D(L){let E=n.get(L);E.__depthDisposeCallback&&E.__depthDisposeCallback();let j=L.depthTexture;if(j&&j.renderTarget===L&&O(j),L.isWebGLCubeRenderTarget)for(let de=0;de<6;de++){if(Array.isArray(E.__webglFramebuffer[de]))for(let Me=0;Me<E.__webglFramebuffer[de].length;Me++)s.deleteFramebuffer(E.__webglFramebuffer[de][Me]);else s.deleteFramebuffer(E.__webglFramebuffer[de]);E.__webglDepthbuffer&&s.deleteRenderbuffer(E.__webglDepthbuffer[de])}else{if(Array.isArray(E.__webglFramebuffer))for(let de=0;de<E.__webglFramebuffer.length;de++)s.deleteFramebuffer(E.__webglFramebuffer[de]);else s.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&s.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&s.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let de=0;de<E.__webglColorRenderbuffer.length;de++)E.__webglColorRenderbuffer[de]&&s.deleteRenderbuffer(E.__webglColorRenderbuffer[de]);E.__webglDepthRenderbuffer&&s.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let pe=L.textures;for(let de=0,Me=pe.length;de<Me;de++){let we=n.get(pe[de]);we.__webglTexture&&(s.deleteTexture(we.__webglTexture),a.memory.textures--),n.remove(pe[de])}n.remove(L)}let N=0;function Y(){N=0}function te(){return N}function ne(L){N=L}function Se(){let L=N;return L>=i.maxTextures&&nt("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+i.maxTextures),N+=1,L}function J(L){let E=[];return E.push(L.wrapS),E.push(L.wrapT),E.push(L.wrapR||0),E.push(L.magFilter),E.push(L.minFilter),E.push(L.anisotropy),E.push(L.internalFormat),E.push(L.format),E.push(L.type),E.push(L.generateMipmaps),E.push(L.mipmapsAutoUpdate),E.push(L.premultiplyAlpha),E.push(L.flipY),E.push(L.unpackAlignment),E.push(L.colorSpace),E.join()}function me(L,E){let j=n.get(L);if(L.isVideoTexture&&Bt(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&j.__version!==L.version){let pe=L.image;if(pe===null)nt("WebGLRenderer: Texture marked for update but no image data found.");else if(pe.complete===!1)nt("WebGLRenderer: Texture marked for update but image is incomplete");else{Mt(j,L,E);return}}else L.isExternalTexture&&(j.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,j.__webglTexture,s.TEXTURE0+E)}function k(L,E){let j=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&j.__version!==L.version){Mt(j,L,E);return}else L.isExternalTexture&&(j.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(s.TEXTURE_2D_ARRAY,j.__webglTexture,s.TEXTURE0+E)}function Z(L,E){let j=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&j.__version!==L.version){Mt(j,L,E);return}t.bindTexture(s.TEXTURE_3D,j.__webglTexture,s.TEXTURE0+E)}function K(L,E){let j=n.get(L);if(L.version>0&&j.__version!==L.version){At(j,L,E);return}t.bindTexture(s.TEXTURE_CUBE_MAP,j.__webglTexture,s.TEXTURE0+E)}let ce={[wi]:s.REPEAT,[Qn]:s.CLAMP_TO_EDGE,[fl]:s.MIRRORED_REPEAT},ue={[Yt]:s.NEAREST,[Gl]:s.NEAREST_MIPMAP_NEAREST,[Ja]:s.NEAREST_MIPMAP_LINEAR,[_n]:s.LINEAR,[Jd]:s.LINEAR_MIPMAP_NEAREST,[ns]:s.LINEAR_MIPMAP_LINEAR},fe={[ef]:s.NEVER,[jh]:s.ALWAYS,[tf]:s.LESS,[Jh]:s.LEQUAL,[nf]:s.EQUAL,[Kh]:s.GEQUAL,[sf]:s.GREATER,[rf]:s.NOTEQUAL};function xe(L,E){let j=E.magFilter,pe=E.minFilter;if(E.type===Sn&&E.format!==Ti&&E.format!==Pi&&e.has("OES_texture_float_linear")===!1&&((j!==Yt||pe!==Yt&&pe!==Gl)&&Si("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),j=Yt,pe=pe!==Yt&&pe!==_n&&E.mipmaps.length>0?Gl:Yt),s.texParameteri(L,s.TEXTURE_WRAP_S,ce[E.wrapS]),s.texParameteri(L,s.TEXTURE_WRAP_T,ce[E.wrapT]),(L===s.TEXTURE_3D||L===s.TEXTURE_2D_ARRAY)&&s.texParameteri(L,s.TEXTURE_WRAP_R,ce[E.wrapR]),s.texParameteri(L,s.TEXTURE_MAG_FILTER,ue[j]),s.texParameteri(L,s.TEXTURE_MIN_FILTER,ue[pe]),E.compareFunction&&(s.texParameteri(L,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(L,s.TEXTURE_COMPARE_FUNC,fe[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Yt||E.minFilter!==Ja&&E.minFilter!==ns||E.type===Sn&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let de=e.get("EXT_texture_filter_anisotropic");s.texParameterf(L,de.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,i.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function Ie(L,E){let j=!1;L.__webglInit===void 0&&(L.__webglInit=!0,E.addEventListener("dispose",B),C(E));let pe=E.source,de=f.get(pe);de===void 0&&(de={},f.set(pe,de));let Me=J(E);if(Me!==L.__cacheKey){de[Me]===void 0&&(de[Me]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,j=!0),de[Me].usedTimes++;let we=de[L.__cacheKey];we!==void 0&&(de[L.__cacheKey].usedTimes--,we.usedTimes===0&&I(E)),L.__cacheKey=Me,L.__webglTexture=de[Me].texture}return j}function He(L,E,j){return Math.floor(Math.floor(L/j)/E)}function It(L,E,j,pe){let Me=L.updateRanges;if(Me.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,E.width,E.height,j,pe,E.data);else{Me.sort((Fe,V)=>Fe.start-V.start);let we=0;for(let Fe=1;Fe<Me.length;Fe++){let V=Me[we],re=Me[Fe],ge=V.start+V.count,be=He(re.start,E.width,4),Ee=He(V.start,E.width,4);re.start<=ge+1&&be===Ee&&He(re.start+re.count-1,E.width,4)===be?V.count=Math.max(V.count,re.start+re.count-V.start):(++we,Me[we]=re)}Me.length=we+1;let le=t.getParameter(s.UNPACK_ROW_LENGTH),oe=t.getParameter(s.UNPACK_SKIP_PIXELS),Te=t.getParameter(s.UNPACK_SKIP_ROWS);t.pixelStorei(s.UNPACK_ROW_LENGTH,E.width);for(let Fe=0,V=Me.length;Fe<V;Fe++){let re=Me[Fe],ge=Math.floor(re.start/4),be=Math.ceil(re.count/4),Ee=ge%E.width,Pe=Math.floor(ge/E.width),$e=be,T=1;t.pixelStorei(s.UNPACK_SKIP_PIXELS,Ee),t.pixelStorei(s.UNPACK_SKIP_ROWS,Pe),t.texSubImage2D(s.TEXTURE_2D,0,Ee,Pe,$e,T,j,pe,E.data)}L.clearUpdateRanges(),t.pixelStorei(s.UNPACK_ROW_LENGTH,le),t.pixelStorei(s.UNPACK_SKIP_PIXELS,oe),t.pixelStorei(s.UNPACK_SKIP_ROWS,Te)}}function Mt(L,E,j){let pe=s.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(pe=s.TEXTURE_2D_ARRAY),E.isData3DTexture&&(pe=s.TEXTURE_3D);let de=Ie(L,E),Me=E.source;t.bindTexture(pe,L.__webglTexture,s.TEXTURE0+j);let we=n.get(Me);if(Me.version!==we.__version||de===!0){if(t.activeTexture(s.TEXTURE0+j),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let T=xt.getPrimaries(xt.workingColorSpace),F=E.colorSpace===gi?null:xt.getPrimaries(E.colorSpace),se=E.colorSpace===gi||T===F?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,se)}t.pixelStorei(s.UNPACK_ALIGNMENT,E.unpackAlignment);let oe=b(E.image,!1,i.maxTextureSize);oe=Ze(E,oe);let Te=r.convert(E.format,E.colorSpace),Fe=r.convert(E.type),V=S(E.internalFormat,Te,Fe,E.normalized,E.colorSpace,E.isVideoTexture);xe(pe,E);let re,ge=E.mipmaps,be=E.isVideoTexture!==!0,Ee=we.__version===void 0||de===!0,Pe=Me.dataReady,$e=y(E,oe);if(E.isDepthTexture)V=x(E.format===Pi,E.type),Ee&&(be?t.texStorage2D(s.TEXTURE_2D,1,V,oe.width,oe.height):t.texImage2D(s.TEXTURE_2D,0,V,oe.width,oe.height,0,Te,Fe,null));else if(E.isDataTexture)if(ge.length>0){be&&Ee&&t.texStorage2D(s.TEXTURE_2D,$e,V,ge[0].width,ge[0].height);for(let T=0,F=ge.length;T<F;T++)re=ge[T],be?Pe&&t.texSubImage2D(s.TEXTURE_2D,T,0,0,re.width,re.height,Te,Fe,re.data):t.texImage2D(s.TEXTURE_2D,T,V,re.width,re.height,0,Te,Fe,re.data);E.generateMipmaps=!1}else be?(Ee&&t.texStorage2D(s.TEXTURE_2D,$e,V,oe.width,oe.height),Pe&&It(E,oe,Te,Fe)):t.texImage2D(s.TEXTURE_2D,0,V,oe.width,oe.height,0,Te,Fe,oe.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){be&&Ee&&t.texStorage3D(s.TEXTURE_2D_ARRAY,$e,V,ge[0].width,ge[0].height,oe.depth);for(let T=0,F=ge.length;T<F;T++)if(re=ge[T],E.format!==mi)if(Te!==null)if(be){if(Pe)if(E.layerUpdates.size>0){let se=lu(re.width,re.height,E.format,E.type);for(let $ of E.layerUpdates){let he=re.data.subarray($*se/re.data.BYTES_PER_ELEMENT,($+1)*se/re.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,T,0,0,$,re.width,re.height,1,Te,he)}}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,T,0,0,0,re.width,re.height,oe.depth,Te,re.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,T,V,re.width,re.height,oe.depth,0,re.data,0,0);else nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else be?Pe&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,T,0,0,0,re.width,re.height,oe.depth,Te,Fe,re.data):t.texImage3D(s.TEXTURE_2D_ARRAY,T,V,re.width,re.height,oe.depth,0,Te,Fe,re.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{be&&Ee&&t.texStorage2D(s.TEXTURE_2D,$e,V,ge[0].width,ge[0].height);for(let T=0,F=ge.length;T<F;T++)re=ge[T],E.format!==mi?Te!==null?be?Pe&&t.compressedTexSubImage2D(s.TEXTURE_2D,T,0,0,re.width,re.height,Te,re.data):t.compressedTexImage2D(s.TEXTURE_2D,T,V,re.width,re.height,0,re.data):nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):be?Pe&&t.texSubImage2D(s.TEXTURE_2D,T,0,0,re.width,re.height,Te,Fe,re.data):t.texImage2D(s.TEXTURE_2D,T,V,re.width,re.height,0,Te,Fe,re.data)}else if(E.isDataArrayTexture)if(be){if(Ee&&t.texStorage3D(s.TEXTURE_2D_ARRAY,$e,V,oe.width,oe.height,oe.depth),Pe)if(E.layerUpdates.size>0){let T=lu(oe.width,oe.height,E.format,E.type);for(let F of E.layerUpdates){let se=oe.data.subarray(F*T/oe.data.BYTES_PER_ELEMENT,(F+1)*T/oe.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,F,oe.width,oe.height,1,Te,Fe,se)}E.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,oe.width,oe.height,oe.depth,Te,Fe,oe.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,V,oe.width,oe.height,oe.depth,0,Te,Fe,oe.data);else if(E.isData3DTexture)be?(Ee&&t.texStorage3D(s.TEXTURE_3D,$e,V,oe.width,oe.height,oe.depth),Pe&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,oe.width,oe.height,oe.depth,Te,Fe,oe.data)):t.texImage3D(s.TEXTURE_3D,0,V,oe.width,oe.height,oe.depth,0,Te,Fe,oe.data);else if(E.isFramebufferTexture){if(Ee)if(be)t.texStorage2D(s.TEXTURE_2D,$e,V,oe.width,oe.height);else{let T=oe.width,F=oe.height;for(let se=0;se<$e;se++)t.texImage2D(s.TEXTURE_2D,se,V,T,F,0,Te,Fe,null),T>>=1,F>>=1}}else if(E.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){let T=s.canvas;if(T.getAttribute("content")!=="drawable"&&T.setAttribute("content","drawable"),oe.hasAttribute("drawable")||oe.setAttribute("drawable",""),oe.parentNode!==T){T.appendChild(oe),d.add(E),T.onpaint=he=>{let Ue=he.changedElements;for(let dt of d)Ue.includes(dt.image)&&(dt.needsUpdate=!0)},T.requestPaint();return}let F;try{F=T.getElementImageDefaultSize(oe)}catch(he){if(he.name!=="InvalidStateError")throw he;T.requestPaint();return}let se=Math.ceil(F.width),$=Math.ceil(F.height);if(se===0||$===0)return;(Ee||L.__width!==se||L.__height!==$)&&(t.texImage2D(s.TEXTURE_2D,0,s.RGBA8,se,$,0,s.RGBA,s.UNSIGNED_BYTE,null),L.__width=se,L.__height=$),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,oe,{width:se,height:$}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(ge.length>0){if(be&&Ee){let T=Je(ge[0]);t.texStorage2D(s.TEXTURE_2D,$e,V,T.width,T.height)}for(let T=0,F=ge.length;T<F;T++)re=ge[T],be?Pe&&t.texSubImage2D(s.TEXTURE_2D,T,0,0,Te,Fe,re):t.texImage2D(s.TEXTURE_2D,T,V,Te,Fe,re);E.generateMipmaps=!1}else if(be){if(Ee){let T=Je(oe);t.texStorage2D(s.TEXTURE_2D,$e,V,T.width,T.height)}Pe&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Te,Fe,oe)}else t.texImage2D(s.TEXTURE_2D,0,V,Te,Fe,oe);M(E)&&E.mipmapsAutoUpdate===!0&&_(pe),we.__version=Me.version,E.onUpdate&&E.onUpdate(E)}L.__version=E.version}function At(L,E,j){if(E.image.length!==6)return;let pe=Ie(L,E),de=E.source;t.bindTexture(s.TEXTURE_CUBE_MAP,L.__webglTexture,s.TEXTURE0+j);let Me=n.get(de);if(de.version!==Me.__version||pe===!0){t.activeTexture(s.TEXTURE0+j);let we=xt.getPrimaries(xt.workingColorSpace),le=E.colorSpace===gi?null:xt.getPrimaries(E.colorSpace),oe=E.colorSpace===gi||we===le?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(s.UNPACK_ALIGNMENT,E.unpackAlignment),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,oe);let Te=E.isCompressedTexture||E.image[0].isCompressedTexture,Fe=E.image[0]&&E.image[0].isDataTexture,V=[];for(let $=0;$<6;$++)!Te&&!Fe?V[$]=b(E.image[$],!0,i.maxCubemapSize):V[$]=Fe?E.image[$].image:E.image[$],V[$]=Ze(E,V[$]);let re=V[0],ge=r.convert(E.format,E.colorSpace),be=r.convert(E.type),Ee=S(E.internalFormat,ge,be,E.normalized,E.colorSpace),Pe=E.isVideoTexture!==!0,$e=Me.__version===void 0||pe===!0,T=de.dataReady,F=y(E,re);xe(s.TEXTURE_CUBE_MAP,E);let se;if(E.isDepthTexture){if(Ee=x(E.format===Pi,E.type),$e)if(Pe)t.texStorage2D(s.TEXTURE_CUBE_MAP,1,Ee,re.width,re.height);else for(let $=0;$<6;$++)t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,Ee,re.width,re.height,0,ge,be,null)}else if(Te){Pe&&$e&&t.texStorage2D(s.TEXTURE_CUBE_MAP,F,Ee,re.width,re.height);for(let $=0;$<6;$++){se=V[$].mipmaps;for(let he=0;he<se.length;he++){let Ue=se[he];E.format!==mi?ge!==null?Pe?T&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,he,0,0,Ue.width,Ue.height,ge,Ue.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,he,Ee,Ue.width,Ue.height,0,Ue.data):nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Pe?T&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,he,0,0,Ue.width,Ue.height,ge,be,Ue.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,he,Ee,Ue.width,Ue.height,0,ge,be,Ue.data)}}}else{if(se=E.mipmaps,Pe&&$e){se.length>0&&F++;let $=Je(V[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,F,Ee,$.width,$.height)}for(let $=0;$<6;$++)if(Fe){Pe?T&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,V[$].width,V[$].height,ge,be,V[$].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,Ee,V[$].width,V[$].height,0,ge,be,V[$].data);for(let he=0;he<se.length;he++){let dt=se[he].image[$].image;Pe?T&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,he+1,0,0,dt.width,dt.height,ge,be,dt.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,he+1,Ee,dt.width,dt.height,0,ge,be,dt.data)}}else{Pe?T&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,ge,be,V[$]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,Ee,ge,be,V[$]);for(let he=0;he<se.length;he++){let Ue=se[he];Pe?T&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,he+1,0,0,ge,be,Ue.image[$]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,he+1,Ee,ge,be,Ue.image[$])}}}M(E)&&E.mipmapsAutoUpdate===!0&&_(s.TEXTURE_CUBE_MAP),Me.__version=de.version,E.onUpdate&&E.onUpdate(E)}L.__version=E.version}function yt(L,E,j,pe,de,Me){let we=r.convert(j.format,j.colorSpace),le=r.convert(j.type),oe=S(j.internalFormat,we,le,j.normalized,j.colorSpace),Te=n.get(E),Fe=n.get(j);if(Fe.__renderTarget=E,!Te.__hasExternalTextures){let V=Math.max(1,E.width>>Me),re=Math.max(1,E.height>>Me);de===s.TEXTURE_3D||de===s.TEXTURE_2D_ARRAY?t.texImage3D(de,Me,oe,V,re,E.depth,0,we,le,null):t.texImage2D(de,Me,oe,V,re,0,we,le,null)}t.bindFramebuffer(s.FRAMEBUFFER,L),ve(E)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,pe,de,Fe.__webglTexture,0,Nt(E)):(de===s.TEXTURE_2D||de>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&de<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,pe,de,Fe.__webglTexture,Me),t.bindFramebuffer(s.FRAMEBUFFER,null)}function an(L,E,j){if(s.bindRenderbuffer(s.RENDERBUFFER,L),E.depthBuffer){let pe=E.depthTexture,de=pe&&pe.isDepthTexture?pe.type:null,Me=x(E.stencilBuffer,de),we=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;ve(E)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Nt(E),Me,E.width,E.height):j?s.renderbufferStorageMultisample(s.RENDERBUFFER,Nt(E),Me,E.width,E.height):s.renderbufferStorage(s.RENDERBUFFER,Me,E.width,E.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,we,s.RENDERBUFFER,L)}else{let pe=E.textures;for(let de=0;de<pe.length;de++){let Me=pe[de],we=r.convert(Me.format,Me.colorSpace),le=r.convert(Me.type),oe=S(Me.internalFormat,we,le,Me.normalized,Me.colorSpace);ve(E)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Nt(E),oe,E.width,E.height):j?s.renderbufferStorageMultisample(s.RENDERBUFFER,Nt(E),oe,E.width,E.height):s.renderbufferStorage(s.RENDERBUFFER,oe,E.width,E.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Jt(L,E,j){let pe=E.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(s.FRAMEBUFFER,L),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let de=n.get(E.depthTexture);de.__renderTarget=E;let Me=pe?E.depthTexture.image[0]:E.depthTexture.image;(!de.__webglTexture||Me.width!==E.width||Me.height!==E.height)&&(Me.width=E.width,Me.height=E.height,E.depthTexture.needsUpdate=!0),pe?K(E.depthTexture,0):me(E.depthTexture,0);let we=de.__webglTexture,le=Nt(E),oe=pe?s.TEXTURE_CUBE_MAP_POSITIVE_X+j:s.TEXTURE_2D,Te=E.depthTexture.format===Pi?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(E.depthTexture.format===Ti)ve(E)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Te,oe,we,0,le):s.framebufferTexture2D(s.FRAMEBUFFER,Te,oe,we,0);else if(E.depthTexture.format===Pi)ve(E)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Te,oe,we,0,le):s.framebufferTexture2D(s.FRAMEBUFFER,Te,oe,we,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function rt(L){let E=n.get(L),j=L.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==L.depthTexture){let pe=L.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),pe){let de=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,pe.removeEventListener("dispose",de)};pe.addEventListener("dispose",de),E.__depthDisposeCallback=de}E.__boundDepthTexture=pe}if(L.depthTexture&&!E.__autoAllocateDepthBuffer)if(j)for(let pe=0;pe<6;pe++)Jt(E.__webglFramebuffer[pe],L,pe);else L.texture.mipmaps.length>0?Jt(E.__webglFramebuffer[0],L,0):Jt(E.__webglFramebuffer,L,0);else if(j){E.__webglDepthbuffer=[];for(let pe=0;pe<6;pe++)if(t.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer[pe]),E.__webglDepthbuffer[pe]===void 0)E.__webglDepthbuffer[pe]=s.createRenderbuffer(),an(E.__webglDepthbuffer[pe],L,!1);else{let de=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Me=E.__webglDepthbuffer[pe];s.bindRenderbuffer(s.RENDERBUFFER,Me),s.framebufferRenderbuffer(s.FRAMEBUFFER,de,s.RENDERBUFFER,Me)}}else if(L.texture.mipmaps.length>0?t.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=s.createRenderbuffer(),an(E.__webglDepthbuffer,L,!1);else{let de=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Me=E.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,Me),s.framebufferRenderbuffer(s.FRAMEBUFFER,de,s.RENDERBUFFER,Me)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function ut(L,E,j){let pe=n.get(L);E!==void 0&&yt(pe.__webglFramebuffer,L,L.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),j!==void 0&&rt(L)}function ht(L){let E=L.texture,j=n.get(L),pe=n.get(E);L.addEventListener("dispose",G),C(L);let de=L.textures,Me=L.isWebGLCubeRenderTarget===!0,we=de.length>1;if(we||(pe.__webglTexture===void 0&&(pe.__webglTexture=s.createTexture()),pe.__version=E.version,a.memory.textures++),Me){j.__webglFramebuffer=[];for(let le=0;le<6;le++)if(E.mipmaps.length>0){j.__webglFramebuffer[le]=[];for(let oe=0;oe<E.mipmaps.length;oe++)j.__webglFramebuffer[le][oe]=s.createFramebuffer()}else j.__webglFramebuffer[le]=s.createFramebuffer()}else{if(E.mipmaps.length>0){j.__webglFramebuffer=[];for(let le=0;le<E.mipmaps.length;le++)j.__webglFramebuffer[le]=s.createFramebuffer()}else j.__webglFramebuffer=s.createFramebuffer();if(we)for(let le=0,oe=de.length;le<oe;le++){let Te=n.get(de[le]);Te.__webglTexture===void 0&&(Te.__webglTexture=s.createTexture(),a.memory.textures++)}if(L.samples>0&&ve(L)===!1){j.__webglMultisampledFramebuffer=s.createFramebuffer(),j.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,j.__webglMultisampledFramebuffer);for(let le=0;le<de.length;le++){let oe=de[le];j.__webglColorRenderbuffer[le]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,j.__webglColorRenderbuffer[le]);let Te=r.convert(oe.format,oe.colorSpace),Fe=r.convert(oe.type),V=S(oe.internalFormat,Te,Fe,oe.normalized,oe.colorSpace,L.isXRRenderTarget===!0),re=Nt(L);s.renderbufferStorageMultisample(s.RENDERBUFFER,re,V,L.width,L.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+le,s.RENDERBUFFER,j.__webglColorRenderbuffer[le])}s.bindRenderbuffer(s.RENDERBUFFER,null),L.depthBuffer&&(j.__webglDepthRenderbuffer=s.createRenderbuffer(),an(j.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(Me){t.bindTexture(s.TEXTURE_CUBE_MAP,pe.__webglTexture),xe(s.TEXTURE_CUBE_MAP,E);for(let le=0;le<6;le++)if(E.mipmaps.length>0)for(let oe=0;oe<E.mipmaps.length;oe++)yt(j.__webglFramebuffer[le][oe],L,E,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+le,oe);else yt(j.__webglFramebuffer[le],L,E,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+le,0);M(E)?_(s.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}else if(we){for(let le=0,oe=de.length;le<oe;le++){let Te=de[le],Fe=n.get(Te),V=s.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(V=L.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(V,Fe.__webglTexture),xe(V,Te),yt(j.__webglFramebuffer,L,Te,s.COLOR_ATTACHMENT0+le,V,0),M(Te)&&_(V)}t.unbindTexture()}else{let le=s.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(le=L.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(le,pe.__webglTexture),xe(le,E),E.mipmaps.length>0)for(let oe=0;oe<E.mipmaps.length;oe++)yt(j.__webglFramebuffer[oe],L,E,s.COLOR_ATTACHMENT0,le,oe);else yt(j.__webglFramebuffer,L,E,s.COLOR_ATTACHMENT0,le,0);M(E)?_(le):E.mipmaps.length>0&&s.texParameteri(le,s.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}L.depthBuffer&&rt(L)}function X(L){let E=L.textures;for(let j=0,pe=E.length;j<pe;j++){let de=E[j];if(M(de)&&de.mipmapsAutoUpdate===!0){let Me=A(L),we=n.get(de).__webglTexture;t.bindTexture(Me,we),_(Me),t.unbindTexture()}}}let We=[];function zt(L){if(L.samples>0){if(ve(L)===!1){let E=L.textures,j=L.width,pe=L.height,de=s.COLOR_BUFFER_BIT,Me=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,we=n.get(L),le=E.length>1;if(le)for(let Te=0;Te<E.length;Te++)t.bindFramebuffer(s.FRAMEBUFFER,we.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Te,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,we.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Te,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,we.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,we.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,we.__webglFramebuffer);for(let Te=0;Te<E.length;Te++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(de|=s.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(de|=s.STENCIL_BUFFER_BIT)),le){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,we.__webglColorRenderbuffer[Te]);let Fe=n.get(E[Te]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Fe,0)}s.blitFramebuffer(0,0,j,pe,0,0,j,pe,de,s.NEAREST),l===!0&&(We.length=0,We.push(s.COLOR_ATTACHMENT0+Te),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&We.push(Me),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,We))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),le)for(let Te=0;Te<E.length;Te++){t.bindFramebuffer(s.FRAMEBUFFER,we.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Te,s.RENDERBUFFER,we.__webglColorRenderbuffer[Te]);let Fe=n.get(E[Te]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,we.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Te,s.TEXTURE_2D,Fe,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,we.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&l){let E=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[E])}}}function Nt(L){return Math.min(i.maxSamples,L.samples)}function ve(L){let E=n.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Bt(L){let E=a.render.frame;h.get(L)!==E&&(h.set(L,E),L.update())}function Ze(L,E){let j=L.colorSpace,pe=L.format,de=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||j!==ba&&j!==gi&&(xt.getTransfer(j)===Ct?(pe!==mi||de!==In)&&nt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):tt("WebGLTextures: Unsupported texture color space:",j)),E}function Je(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=Se,this.resetTextureUnits=Y,this.getTextureUnits=te,this.setTextureUnits=ne,this.setTexture2D=me,this.setTexture2DArray=k,this.setTexture3D=Z,this.setTextureCube=K,this.rebindTextures=ut,this.setupRenderTarget=ht,this.updateRenderTargetMipmap=X,this.updateMultisampleRenderTarget=zt,this.setupDepthRenderbuffer=rt,this.setupFrameBufferTexture=yt,this.useMultisampledRTT=ve,this.dispose=w}function Tb(s,e){function t(n,i=gi){let r,a=xt.getTransfer(i);if(n===In)return s.UNSIGNED_BYTE;if(n===Hl)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Wl)return s.UNSIGNED_SHORT_5_5_5_1;if(n===qh)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Yh)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===Wh)return s.BYTE;if(n===Xh)return s.SHORT;if(n===Vr)return s.UNSIGNED_SHORT;if(n===Vl)return s.INT;if(n===pi)return s.UNSIGNED_INT;if(n===Sn)return s.FLOAT;if(n===ln)return s.HALF_FLOAT;if(n===$h)return s.ALPHA;if(n===Zh)return s.RGB;if(n===mi)return s.RGBA;if(n===Ti)return s.DEPTH_COMPONENT;if(n===Pi)return s.DEPTH_STENCIL;if(n===Hr)return s.RED;if(n===Xl)return s.RED_INTEGER;if(n===_s)return s.RG;if(n===ql)return s.RG_INTEGER;if(n===Yl)return s.RGBA_INTEGER;if(n===Ka||n===ja||n===Qa||n===eo)if(a===Ct)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ka)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ja)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Qa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===eo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ka)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ja)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Qa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===eo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===$l||n===Zl||n===Jl||n===Kl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===$l)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Zl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Jl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Kl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===jl||n===Ql||n===ec||n===tc||n===nc||n===to||n===ic)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===jl||n===Ql)return a===Ct?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ec)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===tc)return r.COMPRESSED_R11_EAC;if(n===nc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===to)return r.COMPRESSED_RG11_EAC;if(n===ic)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===sc||n===rc||n===ac||n===oc||n===lc||n===cc||n===hc||n===uc||n===dc||n===fc||n===pc||n===mc||n===gc||n===xc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===sc)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===rc)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ac)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===oc)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===lc)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===cc)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===hc)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===uc)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===dc)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===fc)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===pc)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===mc)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===gc)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===xc)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===vc||n===bc||n===yc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===vc)return a===Ct?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===bc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===yc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===_c||n===Mc||n===no||n===Sc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===_c)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Mc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===no)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Sc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Zs?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}var Ab=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Eb=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,vu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ra(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new jt({vertexShader:Ab,fragmentShader:Eb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ne(new sn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},bu=class extends Ai{constructor(e,t){super();let n=this,i=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,g=null,v=typeof XRWebGLBinding<"u",p=new vu,m={},b=t.getContextAttributes(),M=null,_=null,A=[],S=[],x=new ye,y=null,C=null,P=new yn;P.viewport=new Dt;let B=new yn;B.viewport=new Dt;let G=[P,B],O=new Bl,W=null,w=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let me=A[J];return me===void 0&&(me=new Pr,A[J]=me),me.getTargetRaySpace()},this.getControllerGrip=function(J){let me=A[J];return me===void 0&&(me=new Pr,A[J]=me),me.getGripSpace()},this.getHand=function(J){let me=A[J];return me===void 0&&(me=new Pr,A[J]=me),me.getHandSpace()};function z(J){let me=S.indexOf(J.inputSource);if(me===-1)return;let k=A[me];k!==void 0&&(k.update(J.inputSource,J.frame,c||a),k.dispatchEvent({type:J.type,data:J.inputSource}))}function I(){i.removeEventListener("select",z),i.removeEventListener("selectstart",z),i.removeEventListener("selectend",z),i.removeEventListener("squeeze",z),i.removeEventListener("squeezestart",z),i.removeEventListener("squeezeend",z),i.removeEventListener("end",I),i.removeEventListener("inputsourceschange",D);for(let J=0;J<A.length;J++){let me=S[J];me!==null&&(S[J]=null,A[J].disconnect(me))}W=null,w=null,p.reset();for(let J in m)delete m[J];if(e.setRenderTarget(M),f=null,u=null,d=null,i=null,_=null,Se.stop(),n.isPresenting=!1,e.setPixelRatio(y),e.setSize(x.width,x.height,!1),C!==null){let J=C.camera;J.fov=C.fov,J.zoom=C.zoom,J.updateProjectionMatrix(),C=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,n.isPresenting===!0&&nt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){o=J,n.isPresenting===!0&&nt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&v&&(d=new XRWebGLBinding(i,t)),d},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(J){if(i=J,i!==null){if(M=e.getRenderTarget(),i.addEventListener("select",z),i.addEventListener("selectstart",z),i.addEventListener("selectend",z),i.addEventListener("squeeze",z),i.addEventListener("squeezestart",z),i.addEventListener("squeezeend",z),i.addEventListener("end",I),i.addEventListener("inputsourceschange",D),b.xrCompatible!==!0&&await t.makeXRCompatible(),y=e.getPixelRatio(),e.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let k=null,Z=null,K=null;b.depth&&(K=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,k=b.stencil?Pi:Ti,Z=b.stencil?Zs:pi);let ce={colorFormat:t.RGBA8,depthFormat:K,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(ce),i.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),_=new Kt(u.textureWidth,u.textureHeight,{format:mi,type:In,depthTexture:new fi(u.textureWidth,u.textureHeight,Z,void 0,void 0,void 0,void 0,void 0,void 0,k),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let k={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,t,k),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new Kt(f.framebufferWidth,f.framebufferHeight,{format:mi,type:In,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),Se.setContext(i),Se.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function D(J){for(let me=0;me<J.removed.length;me++){let k=J.removed[me],Z=S.indexOf(k);Z>=0&&(S[Z]=null,A[Z].disconnect(k))}for(let me=0;me<J.added.length;me++){let k=J.added[me],Z=S.indexOf(k);if(Z===-1){for(let ce=0;ce<A.length;ce++)if(ce>=S.length){S.push(k),Z=ce;break}else if(S[ce]===null){S[ce]=k,Z=ce;break}if(Z===-1)break}let K=A[Z];K&&K.connect(k)}}function N(J,me){me===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(me.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(i===null)return;let me=J.near,k=J.far;p.texture!==null&&(p.depthNear>0&&(me=p.depthNear),p.depthFar>0&&(k=p.depthFar)),O.near=B.near=P.near=me,O.far=B.far=P.far=k,(W!==O.near||w!==O.far)&&(i.updateRenderState({depthNear:O.near,depthFar:O.far}),W=O.near,w=O.far),O.layers.mask=J.layers.mask|6,P.layers.mask=O.layers.mask&-5,B.layers.mask=O.layers.mask&-3;let Z=J.parent,K=O.cameras;N(O,Z);for(let ce=0;ce<K.length;ce++)N(K[ce],Z);O.projectionMatrix.copy(P.projectionMatrix),O.projectionMatrixInverse.copy(P.projectionMatrixInverse),C===null&&J.isPerspectiveCamera&&(C={camera:J,fov:J.fov,zoom:J.zoom}),Y(J,O,Z)};function Y(J,me,k){k===null?J.matrix.copy(me.matrixWorld):(J.matrix.copy(k.matrixWorld),J.matrix.invert(),J.matrix.multiply(me.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(me.projectionMatrix),J.projectionMatrixInverse.copy(me.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Fs*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(J){l=J,u!==null&&(u.fixedFoveation=J),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=J)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(O)},this.getCameraTexture=function(J){return m[J]};let te=null;function ne(J,me){if(h=me.getViewerPose(c||a),g=me,h!==null){let k=h.views;f!==null&&(e.setRenderTargetFramebuffer(_,f.framebuffer),e.setRenderTarget(_));let Z=!1;k.length!==O.cameras.length&&(O.cameras.length=0,Z=!0);for(let fe=0;fe<k.length;fe++){let xe=k[fe],Ie=null;if(f!==null)Ie=f.getViewport(xe);else{let It=d.getViewSubImage(u,xe);Ie=It.viewport,fe===0&&(e.setRenderTargetTextures(_,It.colorTexture,It.depthStencilTexture),e.setRenderTarget(_))}let He=G[fe];He===void 0&&(He=new yn,He.layers.enable(fe),He.viewport=new Dt,G[fe]=He),He.matrix.fromArray(xe.transform.matrix),He.matrix.decompose(He.position,He.quaternion,He.scale),He.projectionMatrix.fromArray(xe.projectionMatrix),He.projectionMatrixInverse.copy(He.projectionMatrix).invert(),He.viewport.set(Ie.x,Ie.y,Ie.width,Ie.height),fe===0&&(O.matrix.copy(He.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),Z===!0&&O.cameras.push(He)}let K=i.enabledFeatures;if(K&&K.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&v){d=n.getBinding();let fe=d.getDepthInformation(k[0]);fe&&fe.isValid&&fe.texture&&p.init(fe,i.renderState)}if(K&&K.includes("camera-access")&&v){e.state.unbindTexture(),d=n.getBinding();for(let fe=0;fe<k.length;fe++){let xe=k[fe].camera;if(xe){let Ie=m[xe];Ie||(Ie=new Ra,m[xe]=Ie);let He=d.getCameraImage(xe);Ie.sourceTexture=He}}}}for(let k=0;k<A.length;k++){let Z=S[k],K=A[k];Z!==null&&K!==void 0&&K.update(Z,me,c||a)}te&&te(J,me),me.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:me}),g=null}let Se=new Nf;Se.setAnimationLoop(ne),this.setAnimationLoop=function(J){te=J},this.dispose=function(){}}},Cb=new lt,Xf=new at;Xf.set(-1,0,0,0,1,0,0,0,1);function Rb(s,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,ru(s)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function i(p,m,b,M,_){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),d(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),u(p,m),m.isMeshPhysicalMaterial&&f(p,m,_)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),v(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?l(p,m,b,M):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===hn&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===hn&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let b=e.get(m),M=b.envMap,_=b.envMapRotation;M&&(p.envMap.value=M,p.envMapRotation.value.setFromMatrix4(Cb.makeRotationFromEuler(_)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Xf),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,b,M){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*b,p.scale.value=M*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function d(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function u(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,b){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===hn&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=b.texture,p.transmissionSamplerSize.value.set(b.width,b.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function v(p,m){let b=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(b.matrixWorld),p.nearDistance.value=b.shadow.camera.near,p.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Ib(s,e,t,n){let i={},r={};function a(b,M){let _=M.program;n.uniformBlockBinding(b,_,i[b.id])}function o(b,M){let _=i[b.id];_===void 0&&(g(b),_=l(b),i[b.id]=_,b.addEventListener("dispose",p));let A=M.program;n.updateUBOMapping(b,A);let S=e.render.frame;r[b.id]!==S&&(c(b),r[b.id]=S)}function l(b){let M=s.createBuffer(),_=b.__size,A=b.usage;return s.bindBuffer(s.UNIFORM_BUFFER,M),s.bufferData(s.UNIFORM_BUFFER,_,A),s.bindBuffer(s.UNIFORM_BUFFER,null),M}function c(b){let M=i[b.id],_=b.uniforms,A=b.__cache;s.bindBuffer(s.UNIFORM_BUFFER,M);for(let S=0,x=_.length;S<x;S++){let y=_[S];if(Array.isArray(y))for(let C=0,P=y.length;C<P;C++)h(y[C],S,C,A);else h(y,S,0,A)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(b,M,_,A){if(u(b,M,_,A)===!0){let S=b.__offset,x=b.value;if(Array.isArray(x)){let y=0;for(let C=0;C<x.length;C++){let P=x[C],B=v(P,!0);d(P,b.__data,y),y+=B.storage/Float32Array.BYTES_PER_ELEMENT}}else d(x,b.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,S,b.__data)}}function d(b,M,_){typeof b=="number"||typeof b=="boolean"?M[_]=b:b.isMatrix3?(M[_]=b.elements[0],M[_+1]=b.elements[1],M[_+2]=b.elements[2],M[_+3]=0,M[_+4]=b.elements[3],M[_+5]=b.elements[4],M[_+6]=b.elements[5],M[_+7]=0,M[_+8]=b.elements[6],M[_+9]=b.elements[7],M[_+10]=b.elements[8],M[_+11]=0):ArrayBuffer.isView(b)?M.set(b.subarray(0,M.length-_),_):b.toArray(M,_)}function u(b,M,_,A){let S=b.value,x=M+"_"+_;if(Array.isArray(S)){A[x]===void 0&&(A[x]=[]);let y=A[x],C=!1;for(let P=0;P<S.length;P++)f(S[P],y,P)===!0&&(C=!0);return C}return f(S,A,x)}function f(b,M,_){if(M[_]===void 0)return typeof b=="number"||typeof b=="boolean"?M[_]=b:ArrayBuffer.isView(b)?M[_]=b.slice():M[_]=b.clone(),!0;{let A=M[_];if(typeof b=="number"||typeof b=="boolean"){if(A!==b)return M[_]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(A.equals(b)===!1)return A.copy(b),!0}}return!1}function g(b){let M=b.uniforms,_=0,A=16;for(let x=0,y=M.length;x<y;x++){let C=Array.isArray(M[x])?M[x]:[M[x]];for(let P=0,B=C.length;P<B;P++){let G=C[P],O=Array.isArray(G.value)?G.value:[G.value],W=Array.isArray(M[x])||Array.isArray(G.value),w=_;for(let I=0,D=O.length;I<D;I++){let N=O[I],Y=v(N,W),te=_%A,ne=te%Y.boundary,Se=te+ne;_+=ne,Se!==0&&A-Se<Y.storage&&(_+=A-Se),I===0&&(w=_),_+=Y.storage}let z=G.type==="int"?Int32Array:G.type==="uint"?Uint32Array:Float32Array;G.__data=new z((_-w)/Float32Array.BYTES_PER_ELEMENT),G.__offset=w}}let S=_%A;return S>0&&(_+=A-S),b.__size=_,b.__cache={},this}function v(b,M){let _={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(_.boundary=4,_.storage=4):b.isVector2?(_.boundary=8,_.storage=8):b.isVector3||b.isColor?(_.boundary=16,_.storage=12):b.isVector4?(_.boundary=16,_.storage=16):b.isMatrix3?(_.boundary=16,_.storage=48):b.isMatrix4?(_.boundary=16,_.storage=64):b.isTexture?nt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(_.boundary=16,_.storage=b.byteLength):nt("WebGLRenderer: Unsupported uniform value type.",b),M===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function p(b){let M=b.target;M.removeEventListener("dispose",p),s.deleteBuffer(i[M.id]),delete i[M.id],delete r[M.id]}function m(){for(let b in i)s.deleteBuffer(i[b]);i={},r={}}return{bind:a,update:o,dispose:m}}var Pb=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),zi=null;function Lb(){return zi===null&&(zi=new Gs(Pb,16,16,_s,ln),zi.name="DFG_LUT",zi.minFilter=_n,zi.magFilter=_n,zi.wrapS=Qn,zi.wrapT=Qn,zi.generateMipmaps=!1,zi.needsUpdate=!0),zi}var Rc=class{constructor(e={}){let{canvas:t=af(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=In}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let v=f,p=new Set([Yl,ql,Xl]),m=new Set([In,pi,Vr,Zs,Hl,Wl]),b=new Uint32Array(4),M=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,S=null,x=[],y=[],C=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ii,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,B=!1,G=null,O=null,W=null,w=null;this._outputColorSpace=bn;let z=0,I=0,D=null,N=-1,Y=null,te=new Dt,ne=new Dt,Se=null,J=new Ae(0),me=0,k=t.width,Z=t.height,K=1,ce=null,ue=null,fe=new Dt(0,0,k,Z),xe=new Dt(0,0,k,Z),Ie=!1,He=new ms,It=new bl,Mt=!1,At=!1,yt=new lt,an=new U,Jt=new Dt,rt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ut=!1;function ht(){return D===null?K:1}let X=n;function We(R,q){return t.getContext(R,q)}let zt,Nt,ve,Bt,Ze,Je,L,E,j,pe,de,Me,we,le,oe,Te,Fe,V,re,ge,be,Ee,Pe;try{let R={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",F,!1),t.addEventListener("webglcontextrestored",se,!1),t.addEventListener("webglcontextcreationerror",$,!1),X===null){let q="webgl2";if(X=We(q,R),X===null)throw We(q)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}$e()}catch(R){throw t.removeEventListener("webglcontextlost",F,!1),t.removeEventListener("webglcontextrestored",se,!1),t.removeEventListener("webglcontextcreationerror",$,!1),tt("WebGLRenderer: "+R.message),R}function $e(){zt=new Hx(X),zt.init(),be=new Tb(X,zt),Nt=new Lx(X,zt,e,be),ve=new Sb(X,zt),Nt.reversedDepthBuffer&&u&&ve.buffers.depth.setReversed(!0),O=X.createFramebuffer(),W=X.createFramebuffer(),w=X.createFramebuffer(),Bt=new qx(X),Ze=new cb,Je=new wb(X,zt,ve,Ze,Nt,be,Bt),L=new Vx(P),E=new Xm(X),Ee=new Ix(X,E),j=new Wx(X,E,Bt,Ee),pe=new $x(X,j,E,Ee,Bt),V=new Yx(X,Nt,Je),oe=new zx(Ze),de=new lb(P,L,zt,Nt,Ee,oe),Me=new Rb(P,Ze),we=new ub,le=new xb(zt),Fe=new Rx(P,L,ve,pe,g,l),Te=new Mb(P,pe,Nt),Pe=new Ib(X,Bt,Nt,ve),re=new Px(X,zt,Bt),ge=new Xx(X,zt,Bt),Bt.programs=de.programs,P.capabilities=Nt,P.extensions=zt,P.properties=Ze,P.renderLists=we,P.shadowMap=Te,P.state=ve,P.info=Bt}v!==In&&(C=new Jx(v,t.width,t.height,o,i,r));let T=new bu(P,X);this.xr=T,this.getContext=function(){return X},this.getContextAttributes=function(){return X.getContextAttributes()},this.forceContextLoss=function(){let R=zt.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=zt.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return K},this.setPixelRatio=function(R){R===void 0||R===K||(K=R,this.setSize(k,Z,!1))},this.getSize=function(R){return R.set(k,Z)},this.setSize=function(R,q,ie=!0){if(T.isPresenting){nt("WebGLRenderer: Can't change size while VR device is presenting.");return}k=R,Z=q,t.width=Math.floor(R*K),t.height=Math.floor(q*K),ie===!0&&(t.style.width=R+"px",t.style.height=q+"px"),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,R,q)},this.getDrawingBufferSize=function(R){return R.set(k*K,Z*K).floor()},this.setDrawingBufferSize=function(R,q,ie){k=R,Z=q,K=ie,t.width=Math.floor(R*ie),t.height=Math.floor(q*ie),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,R,q)},this.setEffects=function(R){if(v===In){tt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let q=0;q<R.length;q++)if(R[q].isOutputPass===!0){nt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(te)},this.getViewport=function(R){return R.copy(fe)},this.setViewport=function(R,q,ie,Q){R.isVector4?fe.set(R.x,R.y,R.z,R.w):fe.set(R,q,ie,Q),ve.viewport(te.copy(fe).multiplyScalar(ht()).round())},this.getScissor=function(R){return R.copy(xe)},this.setScissor=function(R,q,ie,Q){R.isVector4?xe.set(R.x,R.y,R.z,R.w):xe.set(R,q,ie,Q),ve.scissor(ne.copy(xe).multiplyScalar(ht()).round())},this.getScissorTest=function(){return Ie},this.setScissorTest=function(R){ve.setScissorTest(Ie=R)},this.setOpaqueSort=function(R){ce=R},this.setTransparentSort=function(R){ue=R},this.getClearColor=function(R){return R.copy(Fe.getClearColor())},this.setClearColor=function(){Fe.setClearColor(...arguments)},this.getClearAlpha=function(){return Fe.getClearAlpha()},this.setClearAlpha=function(){Fe.setClearAlpha(...arguments)},this.clear=function(R=!0,q=!0,ie=!0){let Q=0;if(R){let ee=!1;if(D!==null){let Ce=D.texture.format;ee=p.has(Ce)}if(ee){let Ce=D.texture.type,ke=m.has(Ce),Re=Fe.getClearColor(),De=Fe.getClearAlpha(),Ye=Re.r,it=Re.g,_t=Re.b;ke?(b[0]=Ye,b[1]=it,b[2]=_t,b[3]=De,X.clearBufferuiv(X.COLOR,0,b)):(M[0]=Ye,M[1]=it,M[2]=_t,M[3]=De,X.clearBufferiv(X.COLOR,0,M))}else Q|=X.COLOR_BUFFER_BIT}q&&(Q|=X.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ie&&(Q|=X.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Q!==0&&X.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),G=R},this.dispose=function(){t.removeEventListener("webglcontextlost",F,!1),t.removeEventListener("webglcontextrestored",se,!1),t.removeEventListener("webglcontextcreationerror",$,!1),C!==null&&C.dispose(),Fe.dispose(),we.dispose(),le.dispose(),Je.dispose(),Ze.dispose(),L.dispose(),pe.dispose(),j.dispose(),Ee.dispose(),Pe.dispose(),de.dispose(),T.dispose(),T.removeEventListener("sessionstart",ai),T.removeEventListener("sessionend",Bi),Ln.stop()};function F(R){R.preventDefault(),Ma("WebGLRenderer: Context Lost."),B=!0}function se(){Ma("WebGLRenderer: Context Restored."),B=!1;let R=Bt.autoReset,q=Te.enabled,ie=Te.autoUpdate,Q=Te.needsUpdate,ee=Te.type;$e(),Bt.autoReset=R,Te.enabled=q,Te.autoUpdate=ie,Te.needsUpdate=Q,Te.type=ee}function $(R){tt("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function he(R){let q=R.target;q.removeEventListener("dispose",he),Ue(q)}function Ue(R){dt(R),Ze.remove(R)}function dt(R){let q=Ze.get(R).programs;q!==void 0&&(q.forEach(function(ie){de.releaseProgram(ie)}),(R.isShaderMaterial||R.isNodeMaterial)&&de.releaseShaderCache(R))}this.renderBufferDirect=function(R,q,ie,Q,ee,Ce){q===null&&(q=rt);let ke=ee.isMesh&&ee.matrixWorld.determinantAffine()<0,Re=ea(R,q,ie,Q,ee);ve.setMaterial(Q,ke);let De=ie.index,Ye=1;if(Q.wireframe===!0){if(De=j.getWireframeAttribute(ie),De===void 0)return;Ye=2}let it=ie.drawRange,_t=ie.attributes.position,Ve=it.start*Ye,gt=(it.start+it.count)*Ye;Ce!==null&&(Ve=Math.max(Ve,Ce.start*Ye),gt=Math.min(gt,(Ce.start+Ce.count)*Ye)),De!==null?(Ve=Math.max(Ve,0),gt=Math.min(gt,De.count)):_t!=null&&(Ve=Math.max(Ve,0),gt=Math.min(gt,_t.count));let tn=gt-Ve;if(tn<0||tn===1/0)return;Ee.setup(ee,Q,Re,ie,De);let Ht,kt=re;if(De!==null&&(Ht=E.get(De),kt=ge,kt.setIndex(Ht)),ee.isMesh)Q.wireframe===!0?(ve.setLineWidth(Q.wireframeLinewidth*ht()),kt.setMode(X.LINES)):kt.setMode(X.TRIANGLES);else if(ee.isLine){let An=Q.linewidth;An===void 0&&(An=1),ve.setLineWidth(An*ht()),ee.isLineSegments?kt.setMode(X.LINES):ee.isLineLoop?kt.setMode(X.LINE_LOOP):kt.setMode(X.LINE_STRIP)}else ee.isPoints?kt.setMode(X.POINTS):ee.isSprite&&kt.setMode(X.TRIANGLES);if(ee.isBatchedMesh)if(zt.get("WEBGL_multi_draw"))kt.renderMultiDraw(ee._multiDrawStarts,ee._multiDrawCounts,ee._multiDrawCount);else{let An=ee._multiDrawStarts,Ge=ee._multiDrawCounts,zn=ee._multiDrawCount,Pt=De?E.get(De).bytesPerElement:1,Cs=Ze.get(Q).currentProgram.getUniforms();for(let En=0;En<zn;En++)Cs.setValue(X,"_gl_DrawID",En),kt.render(An[En]/Pt,Ge[En])}else if(ee.isInstancedMesh)kt.renderInstances(Ve,tn,ee.count);else if(ie.isInstancedBufferGeometry){let An=ie._maxInstanceCount!==void 0?ie._maxInstanceCount:1/0,Ge=Math.min(ie.instanceCount,An);kt.renderInstances(Ve,tn,Ge)}else kt.render(Ve,tn)};function en(R,q,ie,Q){G!==null&&R.isNodeMaterial&&G.setObject(Q,R),Mt===!0&&oe.setState(R,ie,!1),R.transparent===!0&&R.side===Ot&&R.forceSinglePass===!1?(R.side=hn,R.needsUpdate=!0,xn(R,q,Q),R.side=bs,R.needsUpdate=!0,xn(R,q,Q),R.side=Ot):xn(R,q,Q)}this.compile=function(R,q,ie=null){ie===null&&(ie=R),G!==null&&G.renderStart(R,q,ie),S=le.get(ie),S.init(q),y.push(S),ie.traverseVisible(function(ee){ee.isLight&&ee.layers.test(q.layers)&&(S.pushLight(ee),ee.castShadow&&S.pushShadow(ee))}),R!==ie&&R.traverseVisible(function(ee){ee.isLight&&ee.layers.test(q.layers)&&(S.pushLight(ee),ee.castShadow&&S.pushShadow(ee))}),S.setupLights(),G!==null&&G.updateLights(S.state.lightsArray),At=this.localClippingEnabled,Mt=oe.init(this.clippingPlanes,At),Mt===!0&&oe.setGlobalState(this.clippingPlanes,q),G!==null&&Te.render(S.state.shadowsArray,ie,q);let Q=new Set;return R.traverse(function(ee){if(!(ee.isMesh||ee.isPoints||ee.isLine||ee.isSprite))return;let Ce=ee.material;if(Ce)if(Array.isArray(Ce))for(let ke=0;ke<Ce.length;ke++){let Re=Ce[ke];en(Re,ie,q,ee),Q.add(Re)}else en(Ce,ie,q,ee),Q.add(Ce)}),S=y.pop(),G!==null&&G.renderEnd(),Q},this.compileAsync=function(R,q,ie=null){let Q=this.compile(R,q,ie);return new Promise(ee=>{function Ce(){if(Q.forEach(function(ke){let De=Ze.get(ke).currentProgram;(De===void 0||De.isReady())&&Q.delete(ke)}),Q.size===0){ee(R);return}setTimeout(Ce,10)}zt.get("KHR_parallel_shader_compile")!==null?Ce():setTimeout(Ce,10)})};let ot=null;function gn(R){ot&&ot(R)}function ai(){Ln.stop()}function Bi(){Ln.start()}let Ln=new Nf;Ln.setAnimationLoop(gn),typeof self<"u"&&Ln.setContext(self),this.setAnimationLoop=function(R){ot=R,T.setAnimationLoop(R),R===null?Ln.stop():Ln.start()},T.addEventListener("sessionstart",ai),T.addEventListener("sessionend",Bi),this.render=function(R,q){if(q!==void 0&&q.isCamera!==!0){tt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(B===!0)return;G!==null&&G.renderStart(R,q);let ie=T.enabled===!0&&T.isPresenting===!0,Q=C!==null&&(D===null||ie)&&C.begin(P,D);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),T.enabled===!0&&T.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(T.cameraAutoUpdate===!0&&T.updateCamera(q),q=T.getCamera()),R.isScene===!0&&R.onBeforeRender(P,R,q,D),S=le.get(R,y.length),S.init(q),S.state.textureUnits=Je.getTextureUnits(),y.push(S),yt.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),q.isArrayCamera?It.setFromArrayCamera(q):He.setFromProjectionMatrix(yt,ei,q.reversedDepth),At=this.localClippingEnabled,Mt=oe.init(this.clippingPlanes,At),A=we.get(R,x.length),A.init(),x.push(A),this.info.render.frame++,T.enabled===!0&&T.isPresenting===!0){let ke=P.xr.getDepthSensingMesh();ke!==null&&nr(ke,q,-1/0,P.sortObjects)}nr(R,q,0,P.sortObjects),A.finish(),G!==null&&G.updateLights(S.state.lightsArray),P.sortObjects===!0&&A.sort(ce,ue),ut=T.enabled===!1||T.isPresenting===!1||T.hasDepthSensing()===!1,ut&&Fe.addToRenderList(A,R),this.info.autoReset===!0&&this.info.reset(),Mt===!0&&oe.beginShadows();let ee=S.state.shadowsArray;if(Te.render(ee,R,q),Mt===!0&&oe.endShadows(),(Q&&C.hasRenderPass())===!1){let ke=A.opaque,Re=A.transmissive;if(S.setupLights(),q.isArrayCamera){let De=q.cameras;if(Re.length>0)for(let Ye=0,it=De.length;Ye<it;Ye++){let _t=De[Ye];ae(ke,Re,R,_t)}ut&&Fe.render(R);for(let Ye=0,it=De.length;Ye<it;Ye++){let _t=De[Ye];jc(A,R,_t,_t.viewport)}}else Re.length>0&&ae(ke,Re,R,q),ut&&Fe.render(R),jc(A,R,q)}D!==null&&I===0&&(Je.updateMultisampleRenderTarget(D),Je.updateRenderTargetMipmap(D)),Q&&C.end(P),R.isScene===!0&&R.onAfterRender(P,R,q),Ee.resetDefaultState(),N=-1,Y=null,y.pop(),y.length>0?(S=y[y.length-1],Je.setTextureUnits(S.state.textureUnits),Mt===!0&&oe.setGlobalState(P.clippingPlanes,S.state.camera)):S=null,x.pop(),x.length>0?A=x[x.length-1]:A=null,G!==null&&G.renderEnd()};function nr(R,q,ie,Q){if(R.visible===!1)return;if(R.layers.test(q.layers)){if(R.isGroup)ie=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(q);else if(R.isLight)S.pushLight(R),R.castShadow&&S.pushShadow(R);else if(R.isSprite){let ke=q.isArrayCamera?It:He;if(!R.frustumCulled||R.intersectsFrustum(ke)){Q&&Jt.setFromMatrixPosition(R.matrixWorld).applyMatrix4(yt);let Re=pe.update(R),De=R.material;De.visible&&A.push(R,Re,De,ie,Jt.z,null,q)}}else if(R.isMesh||R.isLine||R.isPoints){let ke=q.isArrayCamera?It:He;if(!R.frustumCulled||R.intersectsFrustum(ke)){let Re=pe.update(R),De=R.material;if(Q&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Jt.copy(R.boundingSphere.center)):(Re.boundingSphere===null&&Re.computeBoundingSphere(),Jt.copy(Re.boundingSphere.center)),Jt.applyMatrix4(R.matrixWorld).applyMatrix4(yt)),Array.isArray(De)){let Ye=Re.groups;for(let it=0,_t=Ye.length;it<_t;it++){let Ve=Ye[it],gt=De[Ve.materialIndex];gt&&gt.visible&&A.push(R,Re,gt,ie,Jt.z,Ve,q)}}else De.visible&&A.push(R,Re,De,ie,Jt.z,null,q)}}}let Ce=R.children;for(let ke=0,Re=Ce.length;ke<Re;ke++)nr(Ce[ke],q,ie,Q)}function jc(R,q,ie,Q){let{opaque:ee,transmissive:Ce,transparent:ke}=R;S.setupLightsView(ie),Mt===!0&&oe.setGlobalState(P.clippingPlanes,ie),Q&&ve.viewport(te.copy(Q)),ee.length>0&&Ke(ee,q,ie),Ce.length>0&&Ke(Ce,q,ie),ke.length>0&&Ke(ke,q,ie),ve.buffers.depth.setTest(!0),ve.buffers.depth.setMask(!0),ve.buffers.color.setMask(!0),ve.setPolygonOffset(!1)}function ae(R,q,ie,Q){if((ie.isScene===!0?ie.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[Q.id]===void 0){let Ve=zt.has("EXT_color_buffer_half_float")||zt.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[Q.id]=new Kt(1,1,{generateMipmaps:!0,type:Ve?ln:In,minFilter:ns,samples:Math.max(4,Nt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:xt.workingColorSpace})}let Ce=S.state.transmissionRenderTarget[Q.id],ke=Q.viewport||te;Ce.setSize(ke.z*P.transmissionResolutionScale,ke.w*P.transmissionResolutionScale);let Re=P.getRenderTarget(),De=P.getActiveCubeFace(),Ye=P.getActiveMipmapLevel();P.setRenderTarget(Ce),P.getClearColor(J),me=P.getClearAlpha(),me<1&&P.setClearColor(16777215,.5),P.clear(),ut&&Fe.render(ie);let it=P.toneMapping;P.toneMapping=Ii;let _t=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),S.setupLightsView(Q),Mt===!0&&oe.setGlobalState(P.clippingPlanes,Q),Ke(R,ie,Q),Je.updateMultisampleRenderTarget(Ce),Je.updateRenderTargetMipmap(Ce),zt.has("WEBGL_multisampled_render_to_texture")===!1){let Ve=!1;for(let gt=0,tn=q.length;gt<tn;gt++){let Ht=q[gt],{object:kt,geometry:An,material:Ge,group:zn}=Ht;if(Ge.side===Ot&&kt.layers.test(Q.layers)){let Pt=Ge.side;Ge.side=hn,Ge.needsUpdate=!0,Wt(kt,ie,Q,An,Ge,zn),Ge.side=Pt,Ge.needsUpdate=!0,Ve=!0}}Ve===!0&&(Je.updateMultisampleRenderTarget(Ce),Je.updateRenderTargetMipmap(Ce))}P.setRenderTarget(Re,De,Ye),P.setClearColor(J,me),_t!==void 0&&(Q.viewport=_t),P.toneMapping=it}function Ke(R,q,ie){let Q=q.isScene===!0?q.overrideMaterial:null;for(let ee=0,Ce=R.length;ee<Ce;ee++){let ke=R[ee],{object:Re,geometry:De,group:Ye}=ke,it=ke.material;it.allowOverride===!0&&Q!==null&&(it=Q),Re.layers.test(ie.layers)&&Wt(Re,q,ie,De,it,Ye)}}function Wt(R,q,ie,Q,ee,Ce){G!==null&&ee.isNodeMaterial&&G.setObject(R,ee),R.onBeforeRender(P,q,ie,Q,ee,Ce),R.modelViewMatrix.multiplyMatrices(ie.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),ee.onBeforeRender(P,q,ie,Q,R,Ce),ee.transparent===!0&&ee.side===Ot&&ee.forceSinglePass===!1?(ee.side=hn,ee.needsUpdate=!0,P.renderBufferDirect(ie,q,Q,ee,R,Ce),ee.side=bs,ee.needsUpdate=!0,P.renderBufferDirect(ie,q,Q,ee,R,Ce),ee.side=Ot):P.renderBufferDirect(ie,q,Q,ee,R,Ce),R.onAfterRender(P,q,ie,Q,ee,Ce)}function St(R){let q=0;for(let ie of R)ie.texture!==null&&q++;return q}function xn(R,q,ie){q.isScene!==!0&&(q=rt);let Q=Ze.get(R),ee=S.state.lights,Ce=S.state.shadowsArray,ke=ee.state.version,Re=de.getParameters(R,ee.state,Ce,q,ie,S.state.lightProbeGridArray),De=de.getProgramCacheKey(Re),Ye=Q.programs;Q.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?q.environment:null,Q.fog=q.fog;let it=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;Q.envMap=L.get(R.envMap||Q.environment,it),Q.envMapRotation=Q.environment!==null&&R.envMap===null?q.environmentRotation:R.envMapRotation,Ye===void 0&&(R.addEventListener("dispose",he),Ye=new Map,Q.programs=Ye,Q.programVariants=new Map);let _t=Ye.get(De);if(_t!==void 0){if(Q.currentProgram===_t&&Q.lightsStateVersion===ke)return ki(R,Re),_t}else Re.uniforms=de.getUniforms(R),G!==null&&R.isNodeMaterial&&G.build(R,ie,Re),R.onBeforeCompile(Re,P),_t=de.acquireProgram(Re,De),Ye.set(De,_t),Q.uniforms=Re.uniforms;let Ve=Q.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Ve.clippingPlanes=oe.uniform),ki(R,Re),Q.needsLights=Cp(R),Q.lightsStateVersion=ke,Q.needsLights&&(Ve.ambientLightColor.value=ee.state.ambient,Ve.sunLights.value=ee.state.sun,Ve.sunLightShadows.value=ee.state.sunShadow,Ve.directionalLights.value=ee.state.directional,Ve.directionalLightShadows.value=ee.state.directionalShadow,Ve.spotLights.value=ee.state.spot,Ve.spotLightShadows.value=ee.state.spotShadow,Ve.rectAreaLights.value=ee.state.rectArea,Ve.ltc_1.value=ee.state.rectAreaLTC1,Ve.ltc_2.value=ee.state.rectAreaLTC2,Ve.pointLights.value=ee.state.point,Ve.pointLightShadows.value=ee.state.pointShadow,Ve.hemisphereLights.value=ee.state.hemi,Ve.sunShadowMatrix.value=ee.state.sunShadowMatrix,Ve.sunShadowCascade.value=ee.state.sunShadowCascade,Ve.directionalShadowMatrix.value=ee.state.directionalShadowMatrix,Ve.spotLightMatrix.value=ee.state.spotLightMatrix,Ve.spotLightMap.value=ee.state.spotLightMap,Ve.pointShadowMatrix.value=ee.state.pointShadowMatrix),Q.numLightProbeGrids=St(S.state.lightProbeGridArray),Q.currentProgram=_t,Q.uniformsList=null,_t}function qn(R,q,ie,Q,ee){let Ce=Ze.get(R),ke=Ce.currentProgram.id+","+Q+","+ee,Re=Ce.programVariants.get(ke);return Re===void 0?(Re=xn(R,q,ie),Ce.programVariants.set(ke,Re)):(Ce.currentProgram=Re,Ce.uniformsList=null,Ce.outputColorSpace=Q,Ce.toneMapping=ee),Re}function Kn(R){if(R.uniformsList===null){let q=R.currentProgram.getUniforms();R.uniformsList=Wr.seqWithValue(q.seq,R.uniforms)}return R.uniformsList}function ki(R,q){let ie=Ze.get(R);ie.outputColorSpace=q.outputColorSpace,ie.batching=q.batching,ie.batchingColor=q.batchingColor,ie.instancing=q.instancing,ie.instancingColor=q.instancingColor,ie.instancingMorph=q.instancingMorph,ie.skinning=q.skinning,ie.morphTargets=q.morphTargets,ie.morphNormals=q.morphNormals,ie.morphColors=q.morphColors,ie.morphTargetsCount=q.morphTargetsCount,ie.numClippingPlanes=q.numClippingPlanes,ie.numIntersection=q.numClipIntersection,ie.vertexAlphas=q.vertexAlphas,ie.vertexTangents=q.vertexTangents,ie.toneMapping=q.toneMapping}function ea(R,q,ie,Q,ee){q.isScene!==!0&&(q=rt),Je.resetTextureUnits();let Ce=q.fog,ke=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial?q.environment:null,Re=D===null?P.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:xt.workingColorSpace,De=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial&&!Q.envMap||Q.isMeshPhongMaterial&&!Q.envMap,Ye=L.get(Q.envMap||ke,De),it=Q.vertexColors===!0&&!!ie.attributes.color&&ie.attributes.color.itemSize===4,_t=!!ie.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),Ve=!!ie.morphAttributes.position,gt=!!ie.morphAttributes.normal,tn=!!ie.morphAttributes.color,Ht=Ii;Q.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(Ht=P.toneMapping);let kt=ie.morphAttributes.position||ie.morphAttributes.normal||ie.morphAttributes.color,An=kt!==void 0?kt.length:0,Ge=Ze.get(Q),zn=S.state.lights;if(Mt===!0&&(At===!0||R!==Y)){let Xt=R===Y&&Q.id===N;oe.setState(Q,R,Xt)}let Pt=!1,Cs=!1;Q.version===Ge.__version?Ge.needsLights&&Ge.lightsStateVersion!==zn.state.version||ee.isBatchedMesh&&Ge.batching===!1||!ee.isBatchedMesh&&Ge.batching===!0||ee.isBatchedMesh&&Ge.batchingColor===!0&&ee._colorsTexture===null||ee.isBatchedMesh&&Ge.batchingColor===!1&&ee._colorsTexture!==null||ee.isInstancedMesh&&Ge.instancing===!1||!ee.isInstancedMesh&&Ge.instancing===!0||ee.isSkinnedMesh&&Ge.skinning===!1||!ee.isSkinnedMesh&&Ge.skinning===!0||ee.isInstancedMesh&&Ge.instancingColor===!0&&ee.instanceColor===null||ee.isInstancedMesh&&Ge.instancingColor===!1&&ee.instanceColor!==null||ee.isInstancedMesh&&Ge.instancingMorph===!0&&ee.morphTexture===null||ee.isInstancedMesh&&Ge.instancingMorph===!1&&ee.morphTexture!==null||Ge.envMap!==Ye||Q.fog===!0&&Ge.fog!==Ce||Ge.numClippingPlanes!==void 0&&(Ge.numClippingPlanes!==oe.numPlanes||Ge.numIntersection!==oe.numIntersection)||Ge.vertexAlphas!==it||Ge.vertexTangents!==_t||Ge.morphTargets!==Ve||Ge.morphNormals!==gt||Ge.morphColors!==tn||Ge.morphTargetsCount!==An||Ge.numLightProbeGrids!==St(S.state.lightProbeGridArray)?Pt=!0:(Ge.outputColorSpace!==Re||Ge.toneMapping!==Ht)&&(Cs=!0):(Pt=!0,Ge.__version=Q.version);let En=Ge.currentProgram;(Pt===!0||Cs===!0)&&(En=Cs===!0?qn(Q,q,ee,Re,Ht):xn(Q,q,ee),G&&Q.isNodeMaterial&&G.onUpdateProgram(Q,En,Ge));let So=!1,ls=!1,Rs=!1,wt=En.getUniforms(),fn=Ge.uniforms;if(ve.useProgram(En.program)&&(So=!0,ls=!0,Rs=!0),Q.id!==N&&(N=Q.id,ls=!0),So||Y!==R){ve.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),wt.setValue(X,"projectionMatrix",R.projectionMatrix),wt.setValue(X,"viewMatrix",R.matrixWorldInverse);let cn=wt.map.cameraPosition;cn!==void 0&&cn.setValue(X,an.setFromMatrixPosition(R.matrixWorld)),Nt.logarithmicDepthBuffer&&wt.setValue(X,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&wt.setValue(X,"isOrthographic",R.isOrthographicCamera===!0),Y!==R&&(Y=R,ls=!0,Rs=!0)}if(Ge.needsLights&&(zn.state.sunShadowMap.length>0&&wt.setValue(X,"sunShadowMap",zn.state.sunShadowMap,Je),zn.state.directionalShadowMap.length>0&&wt.setValue(X,"directionalShadowMap",zn.state.directionalShadowMap,Je),zn.state.spotShadowMap.length>0&&wt.setValue(X,"spotShadowMap",zn.state.spotShadowMap,Je),zn.state.pointShadowMap.length>0&&wt.setValue(X,"pointShadowMap",zn.state.pointShadowMap,Je)),ee.isSkinnedMesh){wt.setOptional(X,ee,"bindMatrix"),wt.setOptional(X,ee,"bindMatrixInverse");let Xt=ee.skeleton;Xt&&(Xt.boneTexture===null&&Xt.computeBoneTexture(),wt.setValue(X,"boneTexture",Xt.boneTexture,Je))}ee.isBatchedMesh&&(wt.setOptional(X,ee,"batchingTexture"),wt.setValue(X,"batchingTexture",ee._matricesTexture,Je),wt.setOptional(X,ee,"batchingIdTexture"),wt.setValue(X,"batchingIdTexture",ee._indirectTexture,Je),wt.setOptional(X,ee,"batchingColorTexture"),ee._colorsTexture!==null&&wt.setValue(X,"batchingColorTexture",ee._colorsTexture,Je));let oi=ie.morphAttributes;if((oi.position!==void 0||oi.normal!==void 0||oi.color!==void 0)&&V.update(ee,ie,En),(ls||Ge.receiveShadow!==ee.receiveShadow)&&(Ge.receiveShadow=ee.receiveShadow,wt.setValue(X,"receiveShadow",ee.receiveShadow)),(Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial)&&Q.envMap===null&&q.environment!==null&&(fn.envMapIntensity.value=q.environmentIntensity),fn.dfgLUT!==void 0&&(fn.dfgLUT.value=Lb()),ls){if(wt.setValue(X,"toneMappingExposure",P.toneMappingExposure),Ge.needsLights&&ta(fn,Rs),Ce&&Q.fog===!0&&Me.refreshFogUniforms(fn,Ce),Me.refreshMaterialUniforms(fn,Q,K,Z,S.state.transmissionRenderTarget[R.id]),Ge.needsLights&&Ge.numLightProbeGrids>0){let Xt=_,cn=0;for(let yi of S.state.lightProbeGridArray)yi.texture!==null&&(Xt.textures[cn]=yi.texture,Xt.min[cn]=yi.boundingBox.min,Xt.max[cn]=yi.boundingBox.max,Xt.resolution[cn]=yi.resolution,Xt.intensity[cn]=yi.intensity,cn++);for(let yi in Xt)Xt[yi].length=cn;fn.probesSH.value=Xt.textures,fn.probesMin.value=Xt.min,fn.probesMax.value=Xt.max,fn.probesResolution.value=Xt.resolution,fn.probesIntensity.value=Xt.intensity}Wr.upload(X,Kn(Ge),fn,Je)}if(Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(Wr.upload(X,Kn(Ge),fn,Je),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&wt.setValue(X,"center",ee.center),wt.setValue(X,"modelViewMatrix",ee.modelViewMatrix),wt.setValue(X,"normalMatrix",ee.normalMatrix),wt.setValue(X,"modelMatrix",ee.matrixWorld),Q.uniformsGroups!==void 0){let Xt=Q.uniformsGroups;for(let cn=0,yi=Xt.length;cn<yi;cn++){let ku=Xt[cn];Pe.update(ku,En),Pe.bind(ku,En)}}return En}function ta(R,q){R.ambientLightColor.needsUpdate=q,R.sunLights.needsUpdate=q,R.sunLightShadows.needsUpdate=q,R.directionalLights.needsUpdate=q,R.directionalLightShadows.needsUpdate=q,R.pointLights.needsUpdate=q,R.pointLightShadows.needsUpdate=q,R.spotLights.needsUpdate=q,R.spotLightShadows.needsUpdate=q,R.rectAreaLights.needsUpdate=q,R.hemisphereLights.needsUpdate=q}function Cp(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(R,q,ie){let Q=Ze.get(R);Q.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,Q.__autoAllocateDepthBuffer===!1&&(Q.__useRenderToTexture=!1),Ze.get(R.texture).__webglTexture=q,Ze.get(R.depthTexture).__webglTexture=Q.__autoAllocateDepthBuffer?void 0:ie,Q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,q){let ie=Ze.get(R);ie.__webglFramebuffer=q,ie.__useDefaultFramebuffer=q===void 0},this.setRenderTarget=function(R,q=0,ie=0){D=R,z=q,I=ie;let Q=null,ee=!1,Ce=!1;if(R){let Re=Ze.get(R);if(Re.__useDefaultFramebuffer!==void 0){ve.bindFramebuffer(X.FRAMEBUFFER,Re.__webglFramebuffer),te.copy(R.viewport),ne.copy(R.scissor),Se=R.scissorTest,ve.viewport(te),ve.scissor(ne),ve.setScissorTest(Se),N=-1;return}else if(Re.__webglFramebuffer===void 0)Je.setupRenderTarget(R);else if(Re.__hasExternalTextures)Je.rebindTextures(R,Ze.get(R.texture).__webglTexture,Ze.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let it=R.depthTexture;if(Re.__boundDepthTexture!==it){if(it!==null&&Ze.has(it)&&(R.width!==it.image.width||R.height!==it.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Je.setupDepthRenderbuffer(R)}}let De=R.texture;(De.isData3DTexture||De.isDataArrayTexture||De.isCompressedArrayTexture)&&(Ce=!0);let Ye=Ze.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Ye[q])?Q=Ye[q][ie]:Q=Ye[q],ee=!0):R.samples>0&&Je.useMultisampledRTT(R)===!1?Q=Ze.get(R).__webglMultisampledFramebuffer:Array.isArray(Ye)?Q=Ye[ie]:Q=Ye,te.copy(R.viewport),ne.copy(R.scissor),Se=R.scissorTest}else te.copy(fe).multiplyScalar(K).round(),ne.copy(xe).multiplyScalar(K).round(),Se=Ie;if(ie!==0&&(Q=O),ve.bindFramebuffer(X.FRAMEBUFFER,Q)&&ve.drawBuffers(R,Q),ve.viewport(te),ve.scissor(ne),ve.setScissorTest(Se),ee){let Re=Ze.get(R.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_CUBE_MAP_POSITIVE_X+q,Re.__webglTexture,ie)}else if(Ce){let Re=q;for(let De=0;De<R.textures.length;De++){let Ye=Ze.get(R.textures[De]);X.framebufferTextureLayer(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0+De,Ye.__webglTexture,ie,Re)}}else if(R!==null&&ie!==0){let Re=Ze.get(R.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,Re.__webglTexture,ie)}N=-1};function Bu(R){let q=Ze.get(R);return(q.__readFormat!==R.format||q.__readType!==R.type)&&(q.__readFormat=R.format,q.__readType=R.type,q.__formatReadable=Nt.textureFormatReadable(R.format),q.__typeReadable=Nt.textureTypeReadable(R.type)),q}this.readRenderTargetPixels=function(R,q,ie,Q,ee,Ce,ke,Re=0){if(!(R&&R.isWebGLRenderTarget)){tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let De=Ze.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&ke!==void 0&&(De=De[ke]),Array.isArray(De)&&(De=De[0]),De){let Ye=ve.getBoundFramebuffer(X.READ_FRAMEBUFFER);ve.bindFramebuffer(X.READ_FRAMEBUFFER,De);try{let it=R.textures[Re],_t=it.format,Ve=it.type;R.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+Re);let gt=Bu(it);if(gt.__formatReadable===!1){tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(gt.__typeReadable===!1){tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=R.width-Q&&ie>=0&&ie<=R.height-ee&&X.readPixels(q,ie,Q,ee,be.convert(_t),be.convert(Ve),Ce)}finally{ve.bindFramebuffer(X.READ_FRAMEBUFFER,Ye)}}},this.readRenderTargetPixelsAsync=async function(R,q,ie,Q,ee,Ce,ke,Re=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let De=Ze.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&ke!==void 0&&(De=De[ke]),Array.isArray(De)&&(De=De[0]),De)if(q>=0&&q<=R.width-Q&&ie>=0&&ie<=R.height-ee){let Ye=ve.getBoundFramebuffer(X.READ_FRAMEBUFFER);ve.bindFramebuffer(X.READ_FRAMEBUFFER,De);let it=R.textures[Re],_t=it.format,Ve=it.type;R.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+Re);let gt=Bu(it);if(gt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(gt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let tn=X.createBuffer();X.bindBuffer(X.PIXEL_PACK_BUFFER,tn),X.bufferData(X.PIXEL_PACK_BUFFER,Ce.byteLength,X.STREAM_READ),X.readPixels(q,ie,Q,ee,be.convert(_t),be.convert(Ve),0),X.bindBuffer(X.PIXEL_PACK_BUFFER,null),ve.bindFramebuffer(X.READ_FRAMEBUFFER,Ye);let Ht=X.fenceSync(X.SYNC_GPU_COMMANDS_COMPLETE,0);return X.flush(),await lf(X,Ht,4),X.bindBuffer(X.PIXEL_PACK_BUFFER,tn),X.getBufferSubData(X.PIXEL_PACK_BUFFER,0,Ce),X.bindBuffer(X.PIXEL_PACK_BUFFER,null),X.deleteBuffer(tn),X.deleteSync(Ht),Ce}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,q=null,ie=0){let Q=Math.pow(2,-ie),ee=Math.floor(R.image.width*Q),Ce=Math.floor(R.image.height*Q),ke=q!==null?q.x:0,Re=q!==null?q.y:0;Je.setTexture2D(R,0),ve.activeTexture(X.TEXTURE0),X.copyTexSubImage2D(X.TEXTURE_2D,ie,0,0,ke,Re,ee,Ce),ve.unbindTexture()},this.copyTextureToTexture=function(R,q,ie=null,Q=null,ee=0,Ce=0){let ke,Re,De,Ye,it,_t,Ve,gt,tn,Ht=R.isCompressedTexture?R.mipmaps[Ce]:R.image;if(ie!==null)ke=ie.max.x-ie.min.x,Re=ie.max.y-ie.min.y,De=ie.isBox3?ie.max.z-ie.min.z:1,Ye=ie.min.x,it=ie.min.y,_t=ie.isBox3?ie.min.z:0;else{let wt=Math.pow(2,-ee);ke=Math.floor(R.width*wt),Re=Math.floor(R.height*wt),R.isDataArrayTexture?De=Ht.depth:R.isData3DTexture?De=Math.floor(Ht.depth*wt):De=1,Ye=0,it=0,_t=0}Q!==null?(Ve=Q.x,gt=Q.y,tn=Q.z):(Ve=0,gt=0,tn=0);let kt=be.convert(q.format),An=be.convert(q.type),Ge;q.isData3DTexture?(Je.setTexture3D(q,0),Ge=X.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(Je.setTexture2DArray(q,0),Ge=X.TEXTURE_2D_ARRAY):(Je.setTexture2D(q,0),Ge=X.TEXTURE_2D),ve.activeTexture(X.TEXTURE0),ve.pixelStorei(X.UNPACK_FLIP_Y_WEBGL,q.flipY),ve.pixelStorei(X.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),ve.pixelStorei(X.UNPACK_ALIGNMENT,q.unpackAlignment);let zn=ve.getParameter(X.UNPACK_ROW_LENGTH),Pt=ve.getParameter(X.UNPACK_IMAGE_HEIGHT),Cs=ve.getParameter(X.UNPACK_SKIP_PIXELS),En=ve.getParameter(X.UNPACK_SKIP_ROWS),So=ve.getParameter(X.UNPACK_SKIP_IMAGES);ve.pixelStorei(X.UNPACK_ROW_LENGTH,Ht.width),ve.pixelStorei(X.UNPACK_IMAGE_HEIGHT,Ht.height),ve.pixelStorei(X.UNPACK_SKIP_PIXELS,Ye),ve.pixelStorei(X.UNPACK_SKIP_ROWS,it),ve.pixelStorei(X.UNPACK_SKIP_IMAGES,_t);let ls=R.isDataArrayTexture||R.isData3DTexture,Rs=q.isDataArrayTexture||q.isData3DTexture;if(R.isDepthTexture){let wt=Ze.get(R),fn=Ze.get(q),oi=Ze.get(wt.__renderTarget),Xt=Ze.get(fn.__renderTarget);ve.bindFramebuffer(X.READ_FRAMEBUFFER,oi.__webglFramebuffer),ve.bindFramebuffer(X.DRAW_FRAMEBUFFER,Xt.__webglFramebuffer);for(let cn=0;cn<De;cn++)ls&&(X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,Ze.get(R).__webglTexture,ee,_t+cn),X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,Ze.get(q).__webglTexture,Ce,tn+cn)),X.blitFramebuffer(Ye,it,Ye+ke,it+Re,Ve,gt,Ve+ke,gt+Re,X.DEPTH_BUFFER_BIT,X.NEAREST);ve.bindFramebuffer(X.READ_FRAMEBUFFER,null),ve.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else if(ee!==0||R.isRenderTargetTexture||Ze.has(R)){let wt=Ze.get(R),fn=Ze.get(q);ve.bindFramebuffer(X.READ_FRAMEBUFFER,W),ve.bindFramebuffer(X.DRAW_FRAMEBUFFER,w);for(let oi=0;oi<De;oi++)ls?X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,wt.__webglTexture,ee,_t+oi):X.framebufferTexture2D(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,wt.__webglTexture,ee),Rs?X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,fn.__webglTexture,Ce,tn+oi):X.framebufferTexture2D(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,fn.__webglTexture,Ce),ee!==0?X.blitFramebuffer(Ye,it,Ye+ke,it+Re,Ve,gt,Ve+ke,gt+Re,X.COLOR_BUFFER_BIT,X.NEAREST):Rs?X.copyTexSubImage3D(Ge,Ce,Ve,gt,tn+oi,Ye,it,ke,Re):X.copyTexSubImage2D(Ge,Ce,Ve,gt,Ye,it,ke,Re);ve.bindFramebuffer(X.READ_FRAMEBUFFER,null),ve.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else Rs?R.isDataTexture||R.isData3DTexture?X.texSubImage3D(Ge,Ce,Ve,gt,tn,ke,Re,De,kt,An,Ht.data):q.isCompressedArrayTexture?X.compressedTexSubImage3D(Ge,Ce,Ve,gt,tn,Ht.width,Ht.height,De,kt,Ht.data):X.texSubImage3D(Ge,Ce,Ve,gt,tn,ke,Re,De,kt,An,Ht):R.isDataTexture?X.texSubImage2D(X.TEXTURE_2D,Ce,Ve,gt,ke,Re,kt,An,Ht.data):R.isCompressedTexture?X.compressedTexSubImage2D(X.TEXTURE_2D,Ce,Ve,gt,Ht.width,Ht.height,kt,Ht.data):X.texSubImage2D(X.TEXTURE_2D,Ce,Ve,gt,ke,Re,kt,An,Ht);ve.pixelStorei(X.UNPACK_ROW_LENGTH,zn),ve.pixelStorei(X.UNPACK_IMAGE_HEIGHT,Pt),ve.pixelStorei(X.UNPACK_SKIP_PIXELS,Cs),ve.pixelStorei(X.UNPACK_SKIP_ROWS,En),ve.pixelStorei(X.UNPACK_SKIP_IMAGES,So),Ce===0&&q.generateMipmaps===!0&&q.mipmapsAutoUpdate===!0&&X.generateMipmap(Ge),ve.unbindTexture()},this.initRenderTarget=function(R){Ze.get(R).__webglFramebuffer===void 0&&Je.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?Je.setTextureCube(R,0):R.isData3DTexture?Je.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?Je.setTexture2DArray(R,0):Je.setTexture2D(R,0),ve.unbindTexture()},this.resetState=function(){z=0,I=0,D=null,ve.reset(),Ee.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ei}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=xt._getDrawingBufferColorSpace(e),t.unpackColorSpace=xt._getUnpackColorSpace()}};var lo=new U;function ii(s,e,t,n,i,r){let a=2*Math.PI*i/4,o=Math.max(r-2*i,0),l=Math.PI/4;lo.copy(e),lo[n]=0,lo.normalize();let c=.5*a/(a+o),h=1-lo.angleTo(s)/l;return Math.sign(lo[t])===1?h*c:o/(a+o)+c+c*(1-h)}var Lc=class s extends bt{constructor(e=1,t=1,n=1,i=2,r=.1){let a=i*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:i,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new U,c=new U,h=new U(e,t,n).divideScalar(2).subScalar(r),d=this.attributes.position.array,u=this.attributes.normal.array,f=this.attributes.uv.array,g=d.length/6,v=new U,p=.5/a;for(let m=0,b=0;m<d.length;m+=3,b+=2)switch(l.fromArray(d,m),c.copy(l),c.x-=Math.sign(c.x)*p,c.y-=Math.sign(c.y)*p,c.z-=Math.sign(c.z)*p,c.normalize(),d[m+0]=h.x*Math.sign(l.x)+c.x*r,d[m+1]=h.y*Math.sign(l.y)+c.y*r,d[m+2]=h.z*Math.sign(l.z)+c.z*r,u[m+0]=c.x,u[m+1]=c.y,u[m+2]=c.z,Math.floor(m/g)){case 0:v.set(1,0,0),f[b+0]=ii(v,c,"z","y",r,n),f[b+1]=1-ii(v,c,"y","z",r,t);break;case 1:v.set(-1,0,0),f[b+0]=1-ii(v,c,"z","y",r,n),f[b+1]=1-ii(v,c,"y","z",r,t);break;case 2:v.set(0,1,0),f[b+0]=1-ii(v,c,"x","z",r,e),f[b+1]=ii(v,c,"z","x",r,n);break;case 3:v.set(0,-1,0),f[b+0]=1-ii(v,c,"x","z",r,e),f[b+1]=1-ii(v,c,"z","x",r,n);break;case 4:v.set(0,0,1),f[b+0]=1-ii(v,c,"x","y",r,e),f[b+1]=1-ii(v,c,"y","x",r,t);break;case 5:v.set(0,0,-1),f[b+0]=ii(v,c,"x","y",r,e),f[b+1]=1-ii(v,c,"y","x",r,t);break}}static fromJSON(e){return new s(e.width,e.height,e.depth,e.segments,e.radius)}};function Ni(s,e=!1){let t=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},a={},o=s[0].morphTargetsRelative,l=new Ft;l.morphTargetsRelative=o;let c=0;for(let h=0;h<s.length;++h){let d=s[h],u=0,f=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let g in d.attributes){if(!n.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;r[g]===void 0&&(r[g]=[]),r[g].push(d.attributes[g]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let g in d.morphAttributes){if(!i.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[g].length!==s[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;a[g]===void 0&&(a[g]=[]),a[g].push(d.morphAttributes[g]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let g;if(t)g=d.index.count;else if(d.attributes.position!==void 0)g=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,g,h),c+=g}}if(t){let h=0,d=[];for(let u=0;u<s.length;++u){let f=s[u].index;for(let g=0;g<f.count;++g)d.push(f.getX(g)+h);h+=s[u].attributes.position.count}l.setIndex(d)}for(let h in r){let d=qf(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(let h in a){let d=a[h][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<d;++u){let f=[];for(let v=0;v<a[h].length;++v)f.push(a[h][v][u]);let g=qf(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}}return l}function qf(s){let e,t,n,i=-1,r=0;for(let c=0;c<s.length;++c){let h=s[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let d=h.isInterleavedBufferAttribute?Sn:h.gpuType;if(i===-1&&(i=d),i!==d)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let a=new e(r),o=new Ut(a,t,n),l=0;for(let c=0;c<s.length;++c){let h=s[c];if(h.isInterleavedBufferAttribute){let d=l/t;for(let u=0,f=h.count;u<f;u++)for(let g=0;g<t;g++){let v=h.getComponent(u,g);o.setComponent(u+d,g,v)}}else a.set(h.array,l);l+=h.count*t}return i!==void 0&&(o.gpuType=i),o}var Zf=new Float64Array(1),Yf=new Int32Array(Zf.buffer);function Jf(s,e=1e-4){e=Math.max(e,Number.EPSILON);let t=s.getIndex(),n=Object.values(s.attributes),i=0;for(let S of n)i+=S.itemSize;let r=n.length>0?n[0].count:0,a=t?t.count:r,o=e*.5,l=Math.pow(10,Math.log10(1/e)),c=o*l,h=new Float64Array(r*i),d=0;for(let S of n){let x=S.itemSize;for(let y=0;y<r;y++)for(let C=0;C<x;C++){let P=Math.trunc(S.getComponent(y,C)*l+c)+0;h[y*i+d+C]=P===P?P:.5}d+=x}let u=1;for(;u<r*2;)u<<=1;let f=u-1,g=new Uint32Array(u).fill(4294967295),v=new Uint32Array(r).fill(4294967295),p=new Uint32Array(r),m=new Uint32Array(a),b=0;for(let S=0;S<a;S++){let x=t?t.getX(S):S,y=v[x];if(y===4294967295){let C=x*i,P=-2128831035;for(let G=0;G<i;G++)Zf[0]=h[C+G],P^=Yf[0]^Yf[1],P=Math.imul(P,2654435761),P^=P>>>16;P=Math.imul(P,2246822507),P^=P>>>13,P=Math.imul(P,3266489909),P^=P>>>16;let B=P&f;for(;;){let G=g[B];if(G===4294967295){p[b]=x,y=b++,g[B]=x;break}let O=G*i,W=!0;for(let w=0;w<i;w++)if(h[O+w]!==h[C+w]){W=!1;break}if(W){y=v[G];break}B=B+1&f}v[x]=y}m[S]=y}let M=p.subarray(0,b),_=new Map,A=s.clone();for(let S in s.attributes)A.setAttribute(S,$f(s.attributes[S],M,_));for(let S in s.morphAttributes)A.morphAttributes[S]=s.morphAttributes[S].map(x=>$f(x,M,_));return A.setIndex(b>65535?new ks(m.buffer,1):new Bs(m,1)),A}function $f(s,e,t=new Map){let n=s.isInterleavedBufferAttribute,i=n?s.data:s,r=n?i.stride:s.itemSize,a=n?t.get(i):void 0;if(a===void 0){let l=new i.array.constructor(e.length*r);for(let c=0;c<e.length;c++)for(let h=0;h<r;h++)l[c*r+h]=i.array[e[c]*r+h];a=n?new i.constructor(l,r,i.meshPerAttribute):new s.constructor(l,s.itemSize,s.normalized,s.meshPerAttribute),a.setUsage(i.usage),n&&t.set(i,a)}let o=n?new s.constructor(a,s.itemSize,s.offset,s.normalized):a;return o.name=s.name,n||(o.gpuType=s.gpuType),o}var mt={real:!1,lite:!1},Ss=new WeakMap;function wn(s,e={}){let t=mt.lite&&!((Ss.get(s)?.metalness??0)>.2||Ss.get(s)?.varied);if(!mt.real||t){let{roughness:r,metalness:a,...o}=e;return new Zn({map:s,...o})}let n=Ss.get(s),i=n?.bump&&n.varied?{roughness:1,metalness:1,roughnessMap:n.bump,metalnessMap:n.bump}:{roughness:n?.roughness??.85,metalness:n?.metalness??0};return new Wn({map:s,...i,...n?.bump&&!mt.lite?{bumpMap:n.bump,bumpScale:n.bumpScale??1}:{},...e})}function zc(s,e,t=0){let n=s.attributes.position,i=new Float32Array(n.count*2),r=new U,a=new U,o=new U;for(let l=0;l<n.count;l+=3){r.fromBufferAttribute(n,l),a.fromBufferAttribute(n,l+1).sub(r),o.fromBufferAttribute(n,l+2).sub(r),a.cross(o);let c=Math.abs(a.x),h=Math.abs(a.y),d=Math.abs(a.z);for(let u=l;u<l+3;u++){let f=n.getX(u),g=n.getY(u),v=n.getZ(u);i[u*2]=(c>h&&c>d?v:f)*e+t,i[u*2+1]=(h>c&&h>d?v:g)*e+t*.7}}return s.setAttribute("uv",new Ut(i,2)),s}function Kf(s,e,t,n,i){let r=Math.min(s,e,t),a=new Lc(s,e,t,r>.3&&Math.max(s,e,t)>.9?2:1,Math.min(.07,r*.3));return a.clearGroups(),zc(a.index?a.toNonIndexed():a,n,i)}var co=(s,e,t,n)=>(vt(s*n+31,e*n+t*n*.7+17)+vt(t*n+57,e*n-s*n*.6+91))/2-.5;function ho(s,e,t,n,i=9){let r=Jf(new ni(1,i).deleteAttribute("uv").deleteAttribute("normal")),a=r.attributes.position,o=new U,l=rn(s),c=l()*50;for(let h=0;h<a.count;h++){o.fromBufferAttribute(a,h);let d=1-e,u=Math.max(Math.abs(o.x),Math.abs(o.y),Math.abs(o.z));o.multiplyScalar(d+e/u*.85);let f=t*(vt(Math.floor(o.y*7+co(o.x,o.y,o.z,1.5)*3)*3.7+c,5)-.5),g=1+co(o.x+c,o.y,o.z,1.3)*.6+co(o.x,o.y+c,o.z,3.5)*.24+co(o.x,o.y,o.z+c,9)*.09;o.x*=g+f,o.z*=g+f,o.y*=1+co(o.x+c,3,o.z,1.6)*.4,a.setXYZ(h,o.x,o.y,o.z)}return r.computeVertexNormals(),zc(r.toNonIndexed(),n,l())}function yu(s,e,t,n){let i=s.attributes.position,r=s.attributes.normal,a=new U;for(let o=0;o<i.count;o++)a.set(i.getX(o)-e,i.getY(o)-t,i.getZ(o)-n).normalize(),a.y+=.5,a.normalize(),r.setXYZ(o,a.x,a.y,a.z);return s}var $r={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var Nn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},zb=new Xs(-1,1,1,-1,0,1),_u=class extends Ft{constructor(){super(),this.setAttribute("position",new st([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new st([0,2,0,0,2,0],2))}},Db=new _u,Ui=class{constructor(e){this._mesh=new Ne(Db,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,zb)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Zr=class extends Nn{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof jt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=is.clone(e.uniforms),this.material=new jt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Ui(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var uo=class extends Nn{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let i=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),r.buffers.stencil.setFunc(i.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(i.EQUAL,1,4294967295),r.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),r.buffers.stencil.setLocked(!0)}},Dc=class extends Nn{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var Nc=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new ye);this._width=n.width,this._height=n.height,t=new Kt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:ln}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Zr($r),this.copyPass.material.blending=es,this.timer=new Ga}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let i=0,r=this.passes.length;i<r;i++){let a=this.passes[i];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}uo!==void 0&&(a instanceof uo?n=!0:a instanceof Dc&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new ye);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,i)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Uc=class extends Nn{constructor(e,t,n=null,i=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Ae}render(e,t,n){let i=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=i}};var jf={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ae(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = clamp( texture2D( tDiffuse, vUv ), 0.0, 65504.0 ); // clamp to the half float range to prevent NaN, negative and infinite values from propagating

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var Jr=class s extends Nn{constructor(e,t=1,n,i){super(),this.strength=t,this.radius=n,this.threshold=i,this.resolution=e!==void 0?new ye(e.x,e.y):new ye(256,256),this.clearColor=new Ae(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Kt(r,a,{type:ln,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let d=new Kt(r,a,{type:ln,depthBuffer:!1});d.texture.name="UnrealBloomPass.h"+h,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let u=new Kt(r,a,{type:ln,depthBuffer:!1});u.texture.name="UnrealBloomPass.v"+h,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),r=Math.round(r/2),a=Math.round(a/2)}let o=jf;this.highPassUniforms=is.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new jt({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new ye(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new U(1,1,1),new U(1,1,1),new U(1,1,1),new U(1,1,1),new U(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=is.clone($r.uniforms),this.blendMaterial=new jt({uniforms:this.copyUniforms,vertexShader:$r.vertexShader,fragmentShader:$r.fragmentShader,premultipliedAlpha:!0,blending:Zt,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Ae,this._oldClearAlpha=1,this._basic=new et,this._fsQuad=new Ui(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),i=Math.round(t/2);this.renderTargetBright.setSize(n,i);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,i),this.renderTargetsVertical[r].setSize(n,i),this.separableBlurMaterials[r].uniforms.invSize.value=new ye(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(e,t,n,i,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=s.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=s.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let a=0;a<e;a++)t.push(.39894*Math.exp(-.5*a*a/(n*n))/n);let i=[],r=[];for(let a=1;a<e;a+=2){let o=t[a],l=a+1<e?t[a+1]:0,c=o+l;i.push((a*o+(a+1)*l)/c),r.push(c)}return new jt({defines:{KERNEL_PAIRS:i.length},uniforms:{colorTexture:{value:null},invSize:{value:new ye(.5,.5)},direction:{value:new ye(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:i},gaussianWeights:{value:r}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new jt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};Jr.BlurDirectionX=new ye(1,0);Jr.BlurDirectionY=new ye(0,1);var fo={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var Fc=class extends Nn{constructor(){super(),this.isOutputPass=!0,this.uniforms=is.clone(fo.uniforms),this.material=new Fr({name:fo.name,uniforms:this.uniforms,vertexShader:fo.vertexShader,fragmentShader:fo.fragmentShader}),this._fsQuad=new Ui(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},xt.getTransfer(this._outputColorSpace)===Ct&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Va?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Ha?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Wa?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===$s?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===qa?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Ya?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Xa&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var as=(s,e,t)=>{let n=Math.imul(s+t*131,374761393)+Math.imul(e,668265263);return n=Math.imul(n^n>>>13,1274126177),((n^n>>>16)>>>0)/4294967296},Qf=(s,e,t,n,i)=>{let r=s*t,a=e*n,o=Math.floor(r),l=Math.floor(a),c=r-o,h=a-l,d=c*c*(3-2*c),u=h*h*(3-2*h),f=(o%t+t)%t,g=(l%n+n)%n,v=(f+1)%t,p=(g+1)%n,m=as(f,g,i),b=as(v,g,i),M=as(f,p,i),_=as(v,p,i);return m+(b-m)*d+(M-m)*u+(m-b-M+_)*d*u},Gt=(s,e,t,n,i,r=4)=>{let a=0,o=.5,l=0;for(let c=0;c<r;c++)a+=Qf(s,e,t<<c,n<<c,i+c)*o,l+=o,o*=.5;return a/l},Un=(s,e,t)=>{let n=Math.max(0,Math.min(1,(t-s)/(e-s)));return n*n*(3-2*n)},Fn=s=>[s>>16&255,s>>8&255,s&255],si=(s,e,t)=>[s[0]+(e[0]-s[0])*t,s[1]+(e[1]-s[1])*t,s[2]+(e[2]-s[2])*t],ri=(s,e)=>[s[0]*e,s[1]*e,s[2]*e],rs=(s,e)=>{let t=Math.max(0,Math.min(.9999,e))*(s.length-1),n=Math.floor(t);return si(s[n],s[n+1],t-n)};function Oc(s,e=!0){let t=new Vs(s);return t.wrapS=t.wrapT=wi,t.anisotropy=mt.lite?2:8,e&&(t.colorSpace=bn),t}var Bc=s=>{let e=document.createElement("canvas");return e.width=e.height=s,e};function xi(s,e,t){mt.lite&&s>128&&(s/=2);let n=Bc(s),i=Bc(s),r=n.getContext("2d"),a=i.getContext("2d"),o=r.createImageData(s,s),l=a.createImageData(s,s),c=!1;for(let d=0;d<s;d++)for(let u=0;u<s;u++){let f=e(u/s,d/s),g=(d*s+u)*4;o.data.set([f.c[0],f.c[1],f.c[2],f.a??255],g),f.r!==void 0&&(c=!0),l.data.set([(f.h??0)*255,(f.r??t.roughness)*255,(f.m??t.metalness??0)*255,255],g)}r.putImageData(o,0,0),a.putImageData(l,0,0);let h=Oc(n);return Ss.set(h,{roughness:t.roughness,metalness:t.metalness??0,bump:t.bump?Oc(i,!1):void 0,bumpScale:t.bump,varied:c}),h}function po(s,e,t,n=1){let i=Bc(s),r=i.getContext("2d");t(r,rn(n));let a=r.getImageData(0,0,s,s),o=Fn(e);for(let c=0;c<a.data.length;c+=4){let h=a.data[c+3]/255;if(h<.98)for(let d=0;d<3;d++)a.data[c+d]=a.data[c+d]*h+o[d]*(1-h)}r.putImageData(a,0,0);let l=Oc(i);return Ss.set(l,{roughness:.75,metalness:0}),l}var mo=(s,e=1)=>`rgb(${s.map(t=>Math.min(255,t*e)|0).join()})`;function ep(){let s=(f,g,v,p=.35,m=.52)=>xi(512,(b,M)=>{let _=b*2%1,A=M*3%1,S=Math.min(_,1-_)/2,x=Math.min(A,1-A)/3,y=1-Un(.0015,.004,Math.min(S,x)),C=Math.abs(b*12%1-.5)/12,P=Math.abs(x-.014),B=1-Un(.003,.0055,Math.hypot(C,P)),G=Gt(b,M,48,48,v+5,2),O=Gt(b,M,40,4,v+9,3),W=Gt(b,M,5,5,v+20,5),w=Un(.66-g*.3,.8-g*.3,W*.72+O*.28+(y||B?.07:0)),z=Un(.71,.74,Gt(b,M,22,22,v+33,3)),I=ri(f(b,M),.84+G*.18+O*.12);return I=si(I,[112,104,94],z*.7),I=si(I,rs([[52,28,17],[104,54,27],[138,78,40]],G*.6+O*.4),w),I=ri(I,(1-y*.6+B*.15)*(.62+.38*Un(.3,.62,Gt(b,M,7,7,v+50,4)))),{c:I,h:.6-y*.6+B*.4-w*.16*G-z*.08,r:Math.min(1,Math.max(w*.95,m-.12+G*.22+O*.12-z*.12)),m:Math.max(p,z*.85)*(1-w)}},{roughness:m,metalness:p,bump:1.6}),e=(f,g,v)=>{let p=Fn(f),m=Fn(g);return(b,M)=>si(p,m,Un(.42,.58,Gt(b,M,3,3,v,3)))},t=f=>{let g=[12032620,8217152,13678732,5916464].map(Fn);return(v,p)=>{let m=Gt(v,p,3,3,f,3),b=Gt(v,p,4,4,f+40,3),M=Gt(v,p,5,5,f+80,3);return b>.57?g[1]:M>.6?g[3]:m>.55?g[2]:g[0]}},n=f=>{let g=[10631714,5917242,7304303,12610090,3955304,9208434,6957600,11569722].map(Fn);return(v,p)=>{let m=9,b=0;for(let M=-1;M<=1;M++)for(let _=-1;_<=1;_++){let A=Math.floor(v*6)+_,S=Math.floor(p*8)+M,x=(A+6)%6,y=(S+8)%8,C=Math.max(Math.abs(v*6-A-.2-as(x,y,f)*.6),Math.abs(p*8-S-.2-as(x,y,f+1)*.6));C<m&&(m=C,b=as(x,y,f+2)*8|0)}return ri(g[b],m>.52?.5:1)}},i=(f,g,v)=>{let p=f.map(Fn),m=[2899222,5006372,7637560].map(Fn);return xi(512,(b,M)=>{let _=Gt(b,M,4,4,v+3,3)*.16,A=Math.abs(Gt(b+_,M,14,3,v,4)-.5)*3.4,S=Gt(b,M,40,20,v+7,3),x=Math.min(1,A*.8+S*.25),y=Un(1-g-.08,1-g+.08,Gt(b,M,4,4,v+13,5)+(1-x)*.08);return{c:si(ri(rs(p,x),.8+S*.35),ri(rs(m,S),.75+x*.4),y),h:x*(1-y*.4)+y*S*.5}},{roughness:.95,bump:4})},r=xi(512,(f,g)=>{let v=Gt(f,g,4,4,41,6),p=1-Un(0,.035,Math.abs(Gt(f+v*.1,g,5,5,47,4)-.5)),m=Gt(f,g,60,60,49,2),b=Un(.6,.66,Gt(f,g,9,9,53,4)),M=ri(rs([3421231,5921362,8420720].map(Fn),v*1.4-.2),.78+m*.4);return M=si(M,[136,140,104],b*.3),{c:ri(M,1-p*.16),h:v*.8+m*.2-p*.12}},{roughness:.92,bump:4}),a=(f,g,v)=>po(256,f,(p,m)=>{let b=Fn(f),M=Fn(g);p.lineCap="round",p.strokeStyle="#3a2a1c",p.lineWidth=4,p.beginPath(),p.moveTo(128,0),p.lineTo(128,235),p.stroke();for(let _=4;_<236;_+=7)for(let A of[-1,1]){let S=(1-Math.abs(_/236-.35)*1.05)*112*(.8+m()*.3);for(let x=0;x<S;x+=3.2){let y=128+A*x,C=_+x*.55;p.strokeStyle=mo(si(b,M,m()*.7+x/S*.3)),p.lineWidth=1.5;for(let P of[-1,1])p.beginPath(),p.moveTo(y,C),p.lineTo(y+A*(4+m()*5),C+P*5+5+m()*4),p.stroke()}}},v),o=po(256,3820060,(f,g)=>{for(let v=0;v<330;v++){let p=g()*6.28,m=Math.sqrt(g())*112,b=128+Math.cos(p)*m,M=128+Math.sin(p)*m;f.save(),f.translate(b,M),f.rotate(g()*6.28),f.fillStyle=mo(rs([2504719,4875296,8361528].map(Fn),g())),f.beginPath(),f.ellipse(0,0,9+g()*5,4+g()*2,0,0,7),f.fill(),f.strokeStyle="#a0b46055",f.beginPath(),f.moveTo(-9,0),f.lineTo(9,0),f.stroke(),f.restore()}},5),l=po(256,3491868,(f,g)=>{for(let v=0;v<62;v++){let p=30+g()*196,m=90+g()*150,b=(g()-.5)*90,M=3+g()*4,_=f.createLinearGradient(0,256,0,256-m);_.addColorStop(0,"#1e2a10"),_.addColorStop(1,mo(rs([5929516,9083974,11577440].map(Fn),g()))),f.fillStyle=_,f.beginPath(),f.moveTo(p-M,256),f.quadraticCurveTo(p,256-m*.6,p+b,256-m),f.quadraticCurveTo(p+M,256-m*.55,p+M,256),f.fill()}},7),c=po(256,2901016,(f,g)=>{f.strokeStyle="#5c5a2a",f.lineWidth=3,f.beginPath(),f.moveTo(128,256),f.lineTo(128,8),f.stroke();for(let v=238;v>8;v-=8){let p=1-v/256,m=116*Math.sin(Math.min(1,p*1.15+.12)*Math.PI)**.8;if(m>0)for(let b of[-1,1]){f.fillStyle=mo(rs([1847312,3955746,7112248].map(Fn),p*.6+g()*.4),.6+p*.7);for(let M=0;M<m;M+=6){let _=5.5*(1-M/m)+1.5;f.beginPath(),f.ellipse(128+b*M,v-M*.32,4.4,_,b*.5,0,7),f.fill()}}}},9),h=f=>{let g=Bc(128),v=g.getContext("2d"),p=v.createImageData(128,128);for(let m=0;m<128;m++)for(let b=0;b<128;b++)p.data.set([255,255,255,f(b/127,m/127)*255],(m*128+b)*4);return v.putImageData(p,0,0),Oc(g)},d=f=>h((g,v)=>Math.max(0,1-Math.hypot(g-.5,v-.5)*2)**f),u=xi(512,(f,g)=>{let v=Math.floor(g*8),p=Math.min(g*8%1,1-g*8%1),m=Gt(f+as(v,1,3),g,5,90,61,3),b=1-Un(.02,.06,p);return{c:ri(rs([4862496,8018490,10254928].map(Fn),m*.8+as(v,2,3)*.3),1-b*.7),h:.7+m*.3-b*.7}},{roughness:.85,bump:2});return{liveries:[{name:"\u6C99\u6F20\u8FF7\u5F69",a:s(t(2),.1,2),b:s(t(9),.12,5),leg:s(t(14),.2,7)},{name:"\u7D05\u6A58\u93FD\u7532",a:s(e(9056028,10503206,3),.42,3),b:s(e(5461562,4672050,6),.4,6),leg:s(e(9451807,8138267,8),.5,8)},{name:"\u5783\u573E\u62FC\u88DD",a:s(n(3),.32,13),b:s(n(11),.36,15),leg:s(n(19),.4,17)}],metal:s(e(5000267,5920594,12),.3,12,.7,.48),dark:xi(128,(f,g)=>({c:ri([34,34,37],.8+Gt(f,g,16,16,3,3)*.5)}),{roughness:.6,metalness:.5}),brass:s(e(11041848,9201200,14),.08,14,.8,.36),tyre:xi(256,(f,g)=>{let v=Gt(f,g,30,30,6,3),p=Un(.5,.7,Gt(f,g,5,5,8,4));return{c:si(ri([30,29,28],.8+v*.5),[84,70,52],p*.55),h:v}},{roughness:.95,bump:1.5}),hub:xi(256,(f,g)=>{let v=f-.5,p=g-.5,m=Math.hypot(v,p)*2,b=Math.atan2(p,v),M=Math.cos(b*8),_=Gt(f,g,20,20,7,3),A=m>.36&&m<.7&&M<.1,S=Math.abs(m-.27)<.035&&Math.cos(b*10)>.6,x=m>.84?[34,33,32]:m>.74?[132,126,116]:A?[18,17,16]:S?[150,144,132]:[96,92,86];return x=si(x,[92,58,34],Un(.5,.75,_)*.5),{c:ri(x,.8+_*.4),h:A?0:m>.84?.5:S?1:.75}},{roughness:.55,metalness:.4,bump:2}),wood:u,glass:xi(64,(f,g)=>({c:si([44,66,76],[92,122,130],Un(.4,.6,f+g-.5))}),{roughness:.08,metalness:.6}),solar:xi(256,(f,g)=>{let v=f*6%1,p=g*6%1,m=Math.min(v,1-v,p,1-p)<.03,b=Math.abs(f*60%1-.5)>.44;return{c:m?[150,158,170]:si(b?[38,62,118]:[16,34,82],[44,78,150],Gt(f,g,6,6,4,2)*.6)}},{roughness:.62,metalness:.25}),hazard:xi(256,(f,g)=>{let v=(f+g)*4%1,p=Gt(f,g,12,12,15,4),m=Un(.56,.66,p);return{c:si(v<.5?[196,146,38]:[34,32,29],[100,70,48],m),h:1-m}},{roughness:.6,metalness:.3,bump:.8}),pine:i([1840400,4864042,8021072],.3,21),moss:i([1972752,4208682,6182208],.62,25),leafA:a(1454110,4879428,31),leafB:o,stone:r,brick:r,grass:l,fern:c,glow:d(2.4),soft:d(2),shaft:h((f,g)=>Math.sin(f*Math.PI)**1.6*(.55+.45*Qf(f,.5,9,1,4))*Math.min(1,g*4)*Math.min(1,(1-g)*2.6))}}var tp=()=>po(256,5913116,(s,e)=>{for(let t=0;t<26;t++){s.save(),s.translate(20+e()*216,20+e()*216),s.rotate(e()*6.28);let n=8+e()*8,i=4+e()*4;s.fillStyle=mo(rs([3810324,8014370,11041338,6969908].map(Fn),e())),s.beginPath(),s.moveTo(-n,0),s.quadraticCurveTo(0,-i*1.5,n,0),s.quadraticCurveTo(0,i*1.5,-n,0),s.fill(),s.strokeStyle="#2a1a0c88",s.beginPath(),s.moveTo(-n,0),s.lineTo(n,0),s.stroke(),s.restore()}},21),np=()=>{let s=xi(512,(e,t)=>{let n=Gt(e,t,8,8,71,6),i=Gt(e,t,40,40,77,3),r=Un(.6,.64,Gt(e,t,26,18,79,2)),a=.5+(n-.5)*.9+(i-.5)*.7+r*.16;return{c:ri([255,250,240],Math.max(.08,Math.min(1,a)))}},{roughness:1});return s.colorSpace=gi,s};var go=[{x:0,z:82,mist:5221980,accent:16727962},{x:-40,z:2,mist:2069408,accent:6287615},{x:-24,z:-36,mist:3498208,accent:9422079},{x:8,z:-13,mist:7622876,accent:16743128},{x:38,z:12,mist:13666868,accent:16765018},{x:32,z:-52,mist:14177836,accent:16753978}];function Su(s){let e=[{x:qe.x,z:qe.z-14},s.gate];for(;e.length<6;){let i=r=>Math.min(...e.map(a=>Math.hypot(a.x-r.x,a.z-r.z)));e.push(s.camps.reduce((r,a)=>i(a)>i(r)?a:r))}let t=rn(s.seed+5),n=e.slice(2).map(i=>({q:i,k:t()})).sort((i,r)=>i.k-r.k).map(i=>i.q);[e[0],...n,e[1]].forEach((i,r)=>{go[r].x=i.x,go[r].z=i.z,On.uZone.value[r].set(i.x,i.z)})}function Gc(s,e,t,n=new Ae){let i=0,r=new Ae;n.setRGB(0,0,0);for(let a of go){let o=1/((s-a.x)**2+(e-a.z)**2+130)**2;i+=o,r.setHex(a[t]),n.r+=r.r*o,n.g+=r.g*o,n.b+=r.b*o}return n.multiplyScalar(1/i)}var ip=s=>go.map(e=>{let t=new Ae(e.mist);if(s){let n=t.r*.25+t.g*.6+t.b*.15;t.lerp(new Ae(n*.9,n,n*1.02),.42)}return t}),Mu={pixel:ip(!1),real:ip(!0)},Ks=720,kc=new Float32Array(Ks),wu=new Gs(kc,Ks,1,Hr,Sn);wu.wrapS=wi;var On={uCamW:{value:new lt},uCar:{value:new Dt},uSight:{value:new Dt},uClear:{value:0},uTime:{value:0},uBlock:{value:wu},uBehind:{value:null},uRes:{value:new ye(1,1)},uCloak:{value:0},uDread:{value:0},uZone:{value:go.map(s=>new ye(s.x,s.z))},uMist:{value:Mu.pixel}},Nb=null;function rp(s,e,t,n){On.uCloak.value=s,On.uBehind.value=e,On.uRes.value.set(t,n)}function Tu(s){return s.onBeforeCompile=e=>{e.uniforms.uDread=On.uDread,e.vertexShader=`uniform float uDread;
`+e.vertexShader.replace("#include <color_vertex>",`#include <color_vertex>
  { float ph = fract(sin(dot(floor(instanceMatrix[3].xz / 3.), vec2(12.99, 78.23))) * 43758.5) * .75; vColor *= 1. - .96 * smoothstep(ph, ph + .2, uDread); }`)},s}var Ub=`
        if (uCloak > .001) {
          vec3 cn = normalize(normal); float px = uRes.y / 120.; vec2 cell = floor(gl_FragCoord.xy / px); float id = h2(cell), blink = h2(cell + floor(uTime * 5. + id * 7.) * 3.1);
          vec2 bend = cn.xy * .045 + (vec2(h2(floor(cell / 3.)), h2(floor(cell / 3.) + 9.)) - .5) * .03; // \u6BCF\u584A\u65B9\u683C\u6298\u5C04\u7684\u65B9\u5411\u5DEE\u4E00\u9EDE\uFF0C\u50CF\u62FC\u8D77\u4F86\u7684\u93E1\u9762
          vec3 seen = texture2D(uBehind, clamp(gl_FragCoord.xy / uRes + bend, .002, .998)).rgb; seen *= .8 + .4 * step(.5, h2(floor(cell / 2.) + 4.));
          float edge = pow(1. - abs(dot(cn, normalize(vViewPosition))), 2.2), across = vWp.y * .5 + (vWp.x - vWp.z) * .22;
          float sweep = pow(fract(across * .55 - uTime * .42), 22.) + .6 * pow(fract(across * .9 + uTime * .23 + .4), 40.), lines = step(.82, fract(vWp.y * 7. - uTime * .8));
          vec3 mirror = seen * (1. + edge * .9) + vec3(.35, .85, 1.) * (edge * .1 + sweep * (.6 + .7 * lines) + step(.985, blink) * .45);
          outgoingLight = mix(outgoingLight, mirror, smoothstep(id * .8, id * .8 + .2, uCloak)); // \u4E00\u683C\u4E00\u683C\u7FFB\u904E\u53BB
          outgoingLight += vec3(.4, .95, 1.) * (1. - abs(uCloak * 2. - 1.)) * step(.9, blink) * .8;
        }`,sp=`varying vec3 vWp; varying vec3 vMist; varying float vUp;
`;function Rt(s,e={}){let t=mt.real,n=t&&e.ground&&!e.flat,i=t&&e.mud;s.onBeforeCompile=a=>{Object.assign(a.uniforms,On),n&&(a.uniforms.uDetail={value:Nb??=np()}),a.vertexShader=sp+`uniform mat4 uCamW; uniform vec2 uZone[6]; uniform vec3 uMist[6];
`+a.vertexShader.replace("#include <fog_vertex>",`
      vWp = (uCamW * mvPosition).xyz; vUp = 0.;
      #ifdef USE_INSTANCING
        vUp = vWp.y - instanceMatrix[3].y;
      #endif
      vec3 zc = vec3(0.); float zs = 0.; for (int i = 0; i < 6; i++) { vec2 d = vWp.xz - uZone[i]; float w = 1. / pow(dot(d, d) + 130., 2.); zc += uMist[i] * w; zs += w; } vMist = zc / zs;`),a.fragmentShader=sp+(n?`uniform sampler2D uDetail;
`:"")+`uniform float uDread; uniform mat4 uCamW; uniform vec4 uCar, uSight; uniform float uClear, uTime; uniform sampler2D uBlock;
      ${e.mud?"uniform sampler2D uBehind; uniform vec2 uRes; uniform float uCloak;":""}
      float h2(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5); }
      float n2(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(h2(i), h2(i + vec2(1, 0)), f.x), mix(h2(i + vec2(0, 1)), h2(i + vec2(1, 1)), f.x), f.y); }
      // \u8ECA\u5B50\u770B\u4E0D\u770B\u5F97\u5230\u9019\u4E00\u9EDE\uFF1A\u5148\u770B\u8DDD\u96E2\u548C\u8ECA\u71C8\u65B9\u5411\uFF0C\u518D\u770B\u4E2D\u9593\u6709\u6C92\u6709\u63A9\u9AD4\u3002uCar = \u8ECA\u7684 x\u3001\u5730\u9762\u9AD8\u3001z\u3001\u6E96\u661F\u89D2\u5EA6
      float sight() {
        vec2 d = vWp.xz - uCar.xz; float l = length(d), a = atan(-d.x, -d.y), off = abs(mod(a - uCar.w + 9.42478, 6.28319) - 3.14159);
        float reach = mix(uSight.y, uSight.x, smoothstep(uSight.z * .75, uSight.z * 1.35, off)), open = 0.;
        for (int i = -2; i <= 2; i++) open += smoothstep(1.2, -.4, l - texture2D(uBlock, vec2(a / 6.28319 + float(i) * .0022, .5)).r);
        return smoothstep(reach, reach * .62, l) * mix(1., open * .2, smoothstep(2., 4., l));
      }
    `+a.fragmentShader.replace("void main() {",`void main() { float rim = 0.;
      ${e.leaf||e.keep?`{ // \u9019\u500B\u50CF\u7D20\u84CB\u4F4F\u4E86\u5730\u9762\u54EA\u4E00\u9EDE\uFF1F\u84CB\u5230\u8ECA\u5B50\u9644\u8FD1\u5C31\u8B93\u958B\uFF0C\u4F46\u63A9\u9AD4\u7684\u6839\u90E8\u4E00\u5B9A\u7559\u8457
        vec3 eye = uCamW[3].xyz, ray = vWp - eye; vec2 over = eye.xz + ray.xz * ((uCar.y - eye.y) / min(ray.y, -.01)) - uCar.xz;
        float cut = uClear * smoothstep(25., 19., length(over)) ${e.leaf?"":`* smoothstep(${e.keep.toFixed(1)}, ${(e.keep*(t?1.18:1.55)).toFixed(1)}, vUp)`};
        rim = ${e.leaf?"0.":`uClear * smoothstep(24., 18., length(over)) * smoothstep(${(e.keep*1.1).toFixed(1)}, ${(e.keep*1.45).toFixed(1)}, vUp) * ${e.edge?"1.":".18"}`}; // \u5207\u53E3\u63CF\u4EAE\u908A
        ${t?"float dz = fract(52.9829 * fract(dot(floor(gl_FragCoord.xy), vec2(.06711056, .00583715))));":"vec2 g = mod(floor(gl_FragCoord.xy), 4.); float dz = fract((g.x * 4. + g.y * 7. + g.x * g.y * 3.) / 16.);"} if (cut > .02 && cut * 1.02 > dz) discard;
      }`:""}`).replace("#include <normal_fragment_begin>",e.leaf||e.flat?"vec3 normal = normalize(vNormal); vec3 nonPerturbedNormal = normal;":"#include <normal_fragment_begin>").replace("#include <map_fragment>","#include <map_fragment>"+(n?`
        float dt = texture2D(uDetail, vWp.xz * .34).r * .6 + texture2D(uDetail, vWp.zx * .09 + .3).r * .4; diffuseColor.rgb *= .25 + dt * 1.6;
        // \u6CE5\u571F\u8DEF\u4E0A\u7684\u7A4D\u6C34\uFF1A\u6697\u3001\u5E73\u6ED1\u3001\u6703\u53CD\u5149
        float wet = smoothstep(.56, .7, n2(vWp.xz * .27 + 7.) * .7 + n2(vWp.xz * .9) * .3) * smoothstep(.0, .02, diffuseColor.r - diffuseColor.g); diffuseColor.rgb *= 1. - .6 * wet;`:i?`
 float md = smoothstep(2.7, .1, vWp.y - uCar.y + n2(vMapUv * 7.) * 1.5 - .5) * .8; diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.085, .062, .04) * (.7 + n2(vMapUv * 40.) * .6), md);`:"")).replace("#include <roughnessmap_fragment>","#include <roughnessmap_fragment>"+(n?`
 roughnessFactor = mix(.95, .17, wet);`:i?`
 roughnessFactor = mix(roughnessFactor, .97, md);`:"")).replace("#include <metalnessmap_fragment>","#include <metalnessmap_fragment>"+(i?`
 metalnessFactor *= 1. - md;`:"")).replace("#include <normal_fragment_maps>","#include <normal_fragment_maps>"+(n?`
        { float ex = .06, hx = texture2D(uDetail, (vWp.xz + vec2(ex, 0.)) * .34).r - texture2D(uDetail, (vWp.xz - vec2(ex, 0.)) * .34).r, hz = texture2D(uDetail, (vWp.xz + vec2(0., ex)) * .34).r - texture2D(uDetail, (vWp.xz - vec2(0., ex)) * .34).r;
          normal = normalize(normal - (viewMatrix * vec4(hx, 0., hz, 0.)).xyz * 1.1 * (1. - wet)); }`:"")).replace("#include <opaque_fragment>",`
        ${t?`outgoingLight = min(outgoingLight, vec3(${n?"mix(.6, .2, wet)":e.ground?".6":"1.5"}));`:""} float see = sight(), lum = dot(outgoingLight, vec3(.3, .55, .15));
        vec3 shade = vMist * (lum * ${e.ground?"2.1 + .035":e.keep?"2.4 + .03":"1.15 + .006"}); // \u770B\u4E0D\u5230\u7684\u5730\u65B9\uFF1A\u53EA\u5269\u9727\u8272\u7684\u660E\u6697
        outgoingLight = mix(shade, outgoingLight * mix(vec3(1.), vMist * 2.6 + .25, .3) * 1.75, see) + vMist * rim * .9;
        // \u8C37\u5E95\u7A4D\u9727\uFF0C\u6703\u6162\u6162\u98C4
        float fogN = n2(vWp.xz * .11 + uTime * .12) * .65 + n2(vWp.xz * .31 - uTime * .17) * .35, low = smoothstep(1.6, -3.2, vWp.y);
        outgoingLight = mix(outgoingLight, vMist * .62, clamp(low * smoothstep(.25 - .2 * uDread, .8 - .2 * uDread, fogN) * mix(.85, .2, see), 0., 1.));
        outgoingLight = mix(outgoingLight, vec3(.62, .8, 1.) * (dot(outgoingLight, vec3(.3, .55, .15)) * .8 + .012), uDread * .72); // \u5927\u5DEB\u5E2B\u4F86\u4E86\uFF1A\u984F\u8272\u892A\u6389\u3001\u8B8A\u51B7${e.mud?Ub:""}
        #include <opaque_fragment>`).replace("#include <fog_fragment>","")};let r="lit"+JSON.stringify(e)+t;return s.customProgramCacheKey=()=>r,s}function ap(s,e,t,n,i,r){On.uMist.value=r?Mu.real:Mu.pixel;let a=s.car,o=H.vision;kc.fill(999);for(let c of s.world.obstacles){if(c.kind==="low"||c.kind==="log")continue;let h=c.x-a.x,d=c.z-a.z,u=Math.hypot(h,d);if(u>o.lamp+4||u<c.r)continue;let f=Math.atan2(-h,-d),g=Math.asin(Math.min(1,c.r/u)),v=Math.ceil(g/(Math.PI*2)*Ks),p=Math.round(f/(Math.PI*2)*Ks);for(let m=-v;m<=v;m++){let b=((p+m)%Ks+Ks)%Ks;kc[b]=Math.min(kc[b],u+c.r*.9)}}wu.needsUpdate=!0,On.uCamW.value.copy(e.matrixWorld),On.uCar.value.set(a.x,t,a.z,a.aim),On.uTime.value=n,On.uClear.value=i?0:1;let l=Co(s.dim);On.uSight.value.set(i?40:o.around+(o.crouch-o.around)*l,i?40:o.lamp+(o.crouch-o.lamp)*l,o.halfAngle,0),i||(On.uSight.value.x*=s.haze,On.uSight.value.y*=s.haze),On.uDread.value=i?0:s.hunter.dread}var Vc=class extends Os{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new bt;e.deleteAttribute("uv");let t=new Wn({side:hn}),n=new Wn,i=new Ws(16777215,900,28,2);i.position.set(.418,16.199,.3),this.add(i);let r=new Ne(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new Vn(e,n,6),o=new $t;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let l=new Ne(e,Kr(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new Ne(e,Kr(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new Ne(e,Kr(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let d=new Ne(e,Kr(43));d.position.set(-.462,8.89,14.52),d.scale.set(4.38,5.441,.088),this.add(d);let u=new Ne(e,Kr(20));u.position.set(3.235,11.486,-12.541),u.scale.set(2.5,2,.1),this.add(u);let f=new Ne(e,Kr(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){super.dispose();let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Kr(s){return new Zn({color:0,emissive:16777215,emissiveIntensity:s})}var op="varying vec2 u; void main() { u = uv; gl_Position = vec4(position.xy, 0., 1.); }",Hc=class extends Nn{constructor(t){super();this.camera=t}camera;half=new Kt(1,1,{type:In,depthBuffer:!1});find=new jt({uniforms:{tDepth:{value:null},uInv:{value:new lt},uProj:{value:new lt},uSize:{value:new ye}},vertexShader:op,depthTest:!1,depthWrite:!1,fragmentShader:`varying vec2 u; uniform sampler2D tDepth; uniform mat4 uInv, uProj; uniform vec2 uSize;
      vec3 at(vec2 p) { vec4 q = uInv * vec4(vec3(p, texture2D(tDepth, p).r) * 2. - 1., 1.); return q.xyz / q.w; }
      void main() {
        vec3 p = at(u); vec2 e = 1. / uSize; vec3 r = at(u + vec2(e.x, 0.)) - p, l = p - at(u - vec2(e.x, 0.)), t = at(u + vec2(0., e.y)) - p, b = p - at(u - vec2(0., e.y));
        vec3 n = normalize(cross(abs(r.z) < abs(l.z) ? r : l, abs(t.z) < abs(b.z) ? t : b)); // \u53D6\u6BD4\u8F03\u5E73\u9806\u7684\u90A3\u4E00\u5074\uFF0C\u908A\u7DE3\u624D\u4E0D\u6703\u7B97\u932F
        float turn = fract(52.9829 * fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715)))) * 6.2832, dark = 0.;
        vec2 span = vec2(uProj[0][0], uProj[1][1]) * .5 / -p.z;
        for (int i = 0; i < 12; i++) { float k = (float(i) + .5) / 12., a = turn + float(i) * 2.39996, far = i < 6 ? .9 : 2.4; vec3 v = at(u + vec2(cos(a), sin(a)) * sqrt(k) * far * span) - p; float d = length(v); dark += max(0., dot(n, v) / (d + .001) - .12) * smoothstep(far * 1.6, far * .4, d); }
        gl_FragColor = vec4(vec3(clamp(1. - dark / 12. * 2.6, 0., 1.)), 1.);
      }`});blend=new jt({uniforms:{tDiffuse:{value:null},tAo:{value:this.half.texture},uSize:{value:new ye}},vertexShader:op,depthTest:!1,depthWrite:!1,fragmentShader:`varying vec2 u; uniform sampler2D tDiffuse, tAo; uniform vec2 uSize;
      void main() { float a = 0.; for (int x = 0; x < 4; x++) for (int y = 0; y < 4; y++) a += texture2D(tAo, u + (vec2(float(x), float(y)) - 1.5) / uSize).r; vec4 c = texture2D(tDiffuse, u);
        float lum = dot(c.rgb, vec3(.3, .6, .1)); gl_FragColor = vec4(c.rgb * mix(1., a / 16., .92 - .7 * smoothstep(.7, 1.6, lum)), c.a); } // \u767C\u5149\u7684\u6771\u897F\u4E0D\u58D3\u6697`});quad=new Ui;dispose(){this.half.dispose(),this.find.dispose(),this.blend.dispose(),this.quad.dispose()}setSize(t,n){let i=Math.ceil(t/2),r=Math.ceil(n/2);this.half.setSize(i,r),this.find.uniforms.uSize.value.set(i,r),this.blend.uniforms.uSize.value.set(i,r)}render(t,n,i){this.find.uniforms.tDepth.value=i.depthTexture,this.find.uniforms.uInv.value.copy(this.camera.projectionMatrixInverse),this.find.uniforms.uProj.value.copy(this.camera.projectionMatrix),this.quad.material=this.find,t.setRenderTarget(this.half),this.quad.render(t),this.blend.uniforms.tDiffuse.value=i.texture,this.quad.material=this.blend,t.setRenderTarget(this.renderToScreen?null:n),this.quad.render(t)}};var xo=s=>[s>>16&255,s>>8&255,s&255];function mn(s,e,t=1){let n=document.createElement("canvas");n.width=n.height=s;let i=n.getContext("2d"),r=i.createImageData(s,s),a=rn(t);for(let o=0;o<s;o++)for(let l=0;l<s;l++){let c=e(l,o,a),h=typeof c=="number"?xo(c):c,d=(o*s+l)*4;r.data[d]=h[0],r.data[d+1]=h[1],r.data[d+2]=h[2],r.data[d+3]=h[3]??255}return i.putImageData(r,0,0),cp(n)}function cp(s){let e=new Vs(s);return e.magFilter=Yt,e.minFilter=Ja,e.wrapS=e.wrapT=wi,e.colorSpace=bn,e.anisotropy=4,e}var Tn=(s,e)=>{let[t,n,i]=xo(s);return[t*e,n*e,i*e]},Fi=(s,e)=>s[Math.min(s.length-1,Math.floor(e*s.length))],js=(s,e,t,n=9)=>mn(64,(i,r,a)=>{let o=vt(i/n+t*9,r/n+t*5)*.8+vt(i/4,r/4+t)*.2,l=Fi(s,Math.max(0,Math.min(.999,(o-.2)*1.6))),c=.86+a()*.2,h=i%32,d=r%16;return h===0||d===0?c*=.55:(h===1||d===1)&&(c*=1.2),(h===3||h===29)&&(d===3||d===13)&&(c*=1.45),vt(i/5+t*31,r/3+7)>.93-e*.4&&(l=a()<.5?6043426:7620138),Tn(l,c)},t),Au=s=>mn(64,(e,t,n)=>{let i=Math.floor(t/4),r=5+Math.floor(vt(i*3.1,s)*8),a=Math.floor((e+i*3)/r),o=vt(a*7.3+s,i*5.7),l=vt(a*3.3,i*9.1+s*3),c=l>.86?4030371:l>.78?14065978:l<.14?13616820:Fi([3947071,12075818,5916216,13653295,7037520,9058856,8090752],o),h=(e+i*3)%r===0||t%4===0?.62:1;return Tn(c,h*(.85+n()*.25))},s),lp=s=>js([7231033,9072457,12097898,13480324,12097898,9072457],.1,s,11),hp=()=>mt.real?ep():Fb();function Fb(){let s=(t,n,i)=>mn(64,(r,a,o)=>{let l=vt(r/3.2+i,a/17);return vt(r/9+i*3,a/11)>1-n?Tn(Fi([4151842,5600043,7178805,4678442],vt(r/2,a/2+i)),.8+o()*.35):Tn(Fi(t,l),(l<.3?.55:.9)+o()*.2)},i),e=(t,n)=>mn(64,(i,r,a)=>{let o=Math.floor(i/4),l=.62+vt(o*3.7+n,1)*.38,c=1-r/64,h=vt(i/2.2+n,r/5)<.24&&r>14;return 1-c>l||h?[0,0,0,0]:[...Tn(Fi(t,vt(i/3,r/6+n)*.8+c*.2),.7+a()*.3+c*.15),255]},n);return{liveries:[{name:"\u6C99\u6F20\u8FF7\u5F69",a:lp(2),b:lp(5),leg:js([9072457,12097898,13480324],.15,4)},{name:"\u7D05\u6A58\u93FD\u7532",a:js([9319200,12075306,13586992,12732972,5921332],.35,3),b:js([4869168,6119226,7170628,5657140],.35,6),leg:js([10828838,13586992,6119226],.4,8)},{name:"\u5783\u573E\u62FC\u88DD",a:Au(3),b:Au(11),leg:Au(17)}],metal:js([3815996,4868164,5722956],.3,12),dark:mn(32,(t,n,i)=>Tn(2302758,.8+i()*.5),5),brass:js([8018474,10713656,12884556],.1,14),tyre:mn(32,(t,n,i)=>Tn((t+(n%8<4?2:0))%8<3?1315862:3420975,.85+i()*.35),6),hub:mn(32,(t,n,i)=>{let r=Math.hypot(t-15.5,n-15.5),a=Math.atan2(n-15.5,t-15.5);return Tn(r>14?2236962:r>12?7828330:r<4?9209722:Math.cos(a*8)>.3?6117971:2828840,.85+i()*.25)},7),hazard:mn(32,(t,n,i)=>Tn((t+n)%16<8?13212206:2499615,.75+i()*.35),15),wood:mn(64,(t,n,i)=>Tn(Fi([5914664,7229492,8215868],vt(t/14,Math.floor(n/8)*3.3)),(n%8===0?.5:.85)+i()*.2),8),glass:mn(16,(t,n,i)=>Tn(t+n<11?7050144:3098964,.9+i()*.15),9),solar:mn(32,(t,n,i)=>Tn(t%8===0||n%8===0?10135224:2572410,.85+i()*.3),10),pine:s([2760729,4009250,5521455,3812386],.24,21),moss:s([2894362,4471334,3815968],.68,25),leafA:e([1321504,2047787,2970932,4156220],31),leafB:e([2506780,4022052,5930032,8165952],37),stone:mn(64,(t,n,i)=>{let r=vt(t/7,n/5+9)*.7+vt(t/2.5,n/2.5)*.3;return Tn(Fi([5001548,6646370,8093556,9277572],r),(vt(t/13+3,n/3)<.2?.6:.88)+i()*.18)},41),brick:mn(64,(t,n,i)=>{let r=Math.floor(n/8),a=(t+r%2*8)%16;if(n%8===0||a===0)return Tn(2829608,.9+i()*.2);let o=vt(Math.floor((t+r%2*8)/16)*5.1,r*3.3);return Tn(o>.72?6124342:Fi([6251098,7632491,8750458],o),.85+i()*.25)},43),grass:mn(32,(t,n,i)=>{let r=Math.floor(t/2),a=4+vt(r*5.1,3)*22,o=Math.floor((32-n)/11);return n>a&&(r+o)%2===0?[...Tn(Fi([3099170,4810795,7046198,9214538],(32-n)/32*.9+i()*.1),.9),255]:[0,0,0,0]},45),fern:mn(32,(t,n,i)=>{let r=Math.abs(t-15.5),a=31-n,o=Math.max(0,13*Math.sin(Math.min(1,a/31)*Math.PI)*(a%4<2?1:.35));return r<o||r<1?[...Tn(Fi([3498026,4948020,7250242],a/32*.8+i()*.2),.95),255]:[0,0,0,0]},47),glow:mn(32,(n,i)=>{let r=Math.hypot(n-15.5,i-15.5)/15.5,a=Math.max(0,1-r);return[255,255,255,Math.floor(a*a*8)/8*255]}),soft:mn(32,(t,n)=>{let i=Math.max(0,1-Math.hypot(t-15.5,n-15.5)/15.5);return[255,255,255,i*i*255]}),shaft:mn(32,(t,n)=>[255,255,255,Math.sin(t/31*Math.PI)*(.35+.65*vt(t/3,1))*Math.min(1,n/8)*Math.min(1,(31-n)/12)*255])}}function up(s,e=mt.lite?1024:mt.real?1536:2048){let t=document.createElement("canvas");t.width=t.height=e;let n=t.getContext("2d"),i=n.createImageData(e,e),r=rn(99),a=(Oe+14)*2,o=200,l=new Float32Array((o+1)**2);for(let f=0;f<=o;f++)for(let g=0;g<=o;g++){let v=g/o*a-a/2,p=f/o*a-a/2;l[f*(o+1)+g]=Math.min(s.roadDist(v,p),...s.clearings.map(m=>Math.max(0,Math.hypot(v-m.x,p-m.z)-m.r*.45)))}let c=[3943197,5060645,6244144,7296313].map(xo),h=[2240538,3097120,4281897,5663537].map(xo),d=[5913120,7358506,8739119].map(xo);for(let f=0;f<e;f++)for(let g=0;g<e;g++){let v=g/e*o,p=f/e*o,m=v|0,b=p|0,M=v-m,_=p-b,A=b*(o+1)+m,S=(l[A]*(1-M)+l[A+1]*M)*(1-_)+(l[A+o+1]*(1-M)+l[A+o+2]*M)*_,x=g/e*a,y=f/e*a,C=vt(x*.9,y*.9),P=vt(x*3.1+50,y*3.1),B=r();if(mt.real){let z=Math.max(0,Math.min(1,(S+(C-.5)*3+(P-.5)*1.2-1.2)/1.6)),I=vt(x*.22+9,y*.22),D=[92,70,48],N=I>.5?[72,88,38]:[56,76,36],Y=(f*e+g)*4,te=.8+C*.3+P*.15;for(let ne=0;ne<3;ne++)i.data[Y+ne]=(D[ne]+(N[ne]-D[ne])*z)*te;i.data[Y+3]=255;continue}let G=S+(C-.5)*3.2<1.9?c:P>.72&&B<.6?d:h,O=G[Math.min(G.length-1,Math.floor((C*.5+P*.5)*G.length*.9+B*.8))],W=.85+B*.25,w=(f*e+g)*4;i.data[w]=O[0]*W,i.data[w+1]=O[1]*W,i.data[w+2]=O[2]*W,i.data[w+3]=255}n.putImageData(i,0,0);let u=cp(t);return mt.real&&(u.magFilter=_n,u.minFilter=ns),u.wrapS=u.wrapT=Qn,{tex:u,span:a}}var Ob=22/64,Cu=0;function Xn(s,e,t,n=Ob){if(mt.real)return Math.min(s,e,t)<.055?Bb(s,e,t,n):Kf(s,e,t,n,(Cu+=.37)%1);let i=new bt(s,e,t),r=i.attributes.uv,a=[[t,e],[t,e],[s,t],[s,t],[s,e],[s,e]],o=(Cu+=.37)%1;for(let l=0;l<6;l++)for(let c=0;c<4;c++){let h=l*4+c;r.setXY(h,r.getX(h)*a[l][0]*n+o,r.getY(h)*a[l][1]*n+o*.7)}return i}var Bb=(s,e,t,n)=>zc(new bt(s,e,t).toNonIndexed(),n),Ru=class{parts=new Map;add(e,t,n=0,i=0,r=0,a=0,o=0,l=0){return t.applyMatrix4(new lt().compose(new U(n,i,r),new kn().setFromEuler(new Gn(a,o,l)),new U(1,1,1))),this.parts.set(e,[...this.parts.get(e)??[],t.index?t.toNonIndexed():t]),this}box(e,t,n,i,r,a,o,l=0,c=0,h=0){return this.add(e,Xn(t,n,i),r,a,o,l,c,h)}pair(e,t,n,i,r,a,o,l=0,c=0,h=0){return this.box(e,t,n,i,r,a,o,l,c,h).box(e,t,n,i,-r,a,o,l,-c,-h)}cyl(e,t,n,i,r,a,o=0,l=0,c=8,h=t){return this.add(e,new pn(h,t,n,mt.real?Math.max(c,20):c),i,r,a,o,0,l)}rail(e,t,n,i,r){for(let a of[-1,1]){this.box("metal",.05,.05,r,e+a*i/2,t+.32,n).box("metal",i,.05,.05,e,t+.32,n+a*r/2);for(let o=0;o<=3;o++)this.box("metal",.05,.34,.05,e+a*i/2,t+.16,n-r/2+r*o/3)}return this}door(e,t,n,i){return this.box("metal",.06,.95,.55,e*t,n,i).box("b",.08,.82,.42,e*t,n,i).box("warm",.1,.16,.24,e*t,n+.22,i)}window(e,t,n,i,r=.5){return this.box("dark",.07,.4,r+.12,e*t,n,i).box("glass",.1,.27,r,e*t,n,i).box("metal",.16,.05,r+.2,e*(t+.05),n+.23,i)}vent(e,t,n,i,r=.5){this.box("dark",.06,.4,r,e*t,n,i);for(let a=0;a<4;a++)this.box("metal",.12,.04,r,e*t,n-.14+a*.1,i,0,0,e*.5);return this}ladder(e,t,n,i,r=!1){for(let a of[-1,1])this.box("metal",.05,i,.05,e+(r?0:a*.2),t+i/2,n+(r?a*.2:0));for(let a=.12;a<i;a+=.24)this.box("metal",r?.05:.4,.05,r?.4:.05,e,t+a,n);return this}build(e){let t=new Xe;for(let[n,i]of this.parts){for(let a of i){let o=a.attributes.position,l=new Float32Array(o.count*3),c=.86+(Cu+=.618)%1*.28;for(let h=0;h<o.count;h++)l.fill(c*(.62+.4*Math.min(1,Math.max(0,(o.getY(h)+.4)/2.2))),h*3,h*3+3);a.setAttribute("color",new Ut(l,3))}let r=new Ne(Ni(i),e[n]);r.castShadow=!["lamp","cyan","warm","red"].includes(n),r.receiveShadow=!0,t.add(r)}return t}},os=1.6,Oi=1.95,jr=.8,Eu=[-2.75,-.95,.95,2.75],Wc=class{constructor(e,t){this.tex=e;this.world=t;let n=(y,C={})=>Rt(wn(y,{vertexColors:!0,...C}),{mud:!0}),i=(y,C)=>new et({color:new Ae(y).multiplyScalar(C)});this.mats={a:n(e.liveries[0].a),b:n(e.liveries[0].b),metal:n(e.metal),dark:n(e.dark),brass:n(e.brass),wood:n(e.wood),glass:n(e.glass,{emissive:2241594}),solar:n(e.solar,{emissive:660520}),lamp:i(16774088,3),warm:i(16757575,2),cyan:i(5232870,1.8),red:i(16726562,2.2),tyre:n(e.tyre),hazard:n(e.hazard)},this.legMat=n(e.liveries[0].leg);let r=()=>new Ru,a=this.mats,o=[-1,1],l=y=>y.build(a),c=r().box("metal",1.7,.42,6.6,0,0,0).pair("dark",.34,.34,6,.92,-.08,0).box("dark",1.2,.34,3.8,0,-.34,.3).pair("metal",.18,.18,6.2,.6,-.42,0);for(let y of Eu)c.pair("metal",.5,.52,.66,.98,.04,y).pair("brass",.2,.3,.3,1.2,.04,y);c.box("a",2.3,.72,1.7,0,.58,-3.3).box("a",2.12,.3,1.5,0,1.02,-3.2,-.1).box("a",2,.62,1.15,0,1.35,-2.75).box("glass",1.72,.32,.1,0,1.4,-3.34,.22).pair("metal",.07,.42,.14,.45,1.42,-3.36,.22).box("a",2.14,.12,1.35,0,1.7,-2.75).box("metal",1.9,.08,.16,0,1.64,-3.46).box("dark",1.05,.46,.1,0,.52,-4.16);for(let y=0;y<6;y++)c.box("metal",.06,.46,.06,-.42+y*.17,.52,-4.22);c.pair("dark",.46,.36,.12,.84,.6,-4.16).pair("lamp",.17,.18,.08,.95,.62,-4.23).pair("lamp",.17,.18,.08,.73,.62,-4.23).pair("warm",.12,.08,.06,.84,.36,-4.18).box("metal",2.6,.18,.2,0,.12,-4.36).box("metal",2.1,.1,.1,0,.86,-4.34).pair("metal",.12,.86,.12,.5,.45,-4.36).pair("metal",.12,.8,.12,1.02,.45,-4.32).box("hazard",1.6,.16,.06,0,.12,-4.48).pair("metal",.1,.1,.4,.6,.02,-4.5);for(let y of o)c.vent(y,1.16,.66,-3.3,.6).window(y,1.02,1.38,-2.75,.55).box("metal",.3,.06,.06,y*1.2,1.5,-3.2).box("dark",.08,.34,.22,y*1.36,1.44,-3.2);for(let y=0;y<4;y++)c.box(y%2?"metal":"a",y%2?2:2.34,y%2?1.1:1.34,.2,0,.88,-2.08+y*.2);c.box("b",2.5,.3,4.9,0,.34,1.15).box("b",2.36,1.5,4.7,0,1.1,1.15).pair("metal",.08,.1,4.9,1.22,.5,1.15).pair("metal",.08,.1,4.9,1.22,1.72,1.15);for(let y of[-1.2,.35,1.9,3.45])c.pair("metal",.1,1.4,.12,1.21,1.1,y);for(let y of o)c.door(y,1.2,1.02,y>0?-.4:1.1).window(y,1.19,1.25,y>0?.85:-.45,.6).window(y,1.19,1.25,y>0?1.45:2.45,.42).vent(y,1.2,.95,2.95,.6).box("a",.06,.6,.9,y*1.2,.92,y>0?2.35:.25).box("hazard",.07,.12,1.2,y*1.23,.58,-.4).cyl("brass",.06,2.6,y*1.28,.72,1.9,Math.PI/2).box("wood",.3,.4,.6,y*1.4,.62,3).box("metal",.36,.05,.8,y*1.4,.4,3);c.box("metal",2.3,.14,.5,0,.3,3.75).cyl("tyre",.5,.3,.55,1.05,3.68,Math.PI/2,0,12).cyl("metal",.22,.34,.55,1.05,3.68,Math.PI/2,0,8).ladder(-.55,.3,3.58,1.75).pair("red",.16,.14,.05,1.04,.55,3.54).pair("b",.2,.42,.3,.98,.6,3.82).box("hazard",2.2,.14,.05,0,.28,4.02),c.box("metal",3,.12,5.1,0,1.92,1.1).rail(0,1.98,1.1,2.94,5.04).pair("solar",1.15,.06,1.35,1.95,1.72,.1,0,0,-.42).pair("solar",1.15,.06,1.35,1.95,1.72,1.6,0,0,-.42);for(let y of[-.55,.85,2.25])c.pair("metal",1.2,.07,.07,1.93,1.67,y,0,0,-.42).pair("metal",.95,.05,.05,1.65,1.38,y,0,0,.42);c.box("a",1.75,.95,1.7,.1,2.44,.35).box("metal",1.85,.08,1.8,.1,2.06,.35).box("dark",1.5,.34,.08,.1,2.62,-.52).box("glass",1.4,.24,.1,.1,2.62,-.54).box("metal",.06,.3,.14,.1,2.62,-.55).box("hazard",1.75,.1,.05,.1,2.2,-.52);for(let y of o)c.box("dark",.06,.34,1.2,.1+y*.89,2.62,.25).box("glass",.08,.24,1.1,.1+y*.89,2.62,.25);c.box("metal",2.05,.1,2,.1,2.96,.35).rail(.1,3,.35,1.98,1.94).box("a",1.1,.55,.95,.15,3.28,.4).box("warm",.7,.16,.04,.15,3.34,-.09).box("b",1.3,.1,1.12,.15,3.6,.4).box("metal",.5,.2,.4,.4,3.75,.6).box("metal",.6,.45,.6,1,2.2,-.95).box("wood",.5,.4,.5,-1.1,2.18,-.7).box("wood",.42,.34,.6,-1.12,2.14,.1).box("b",.3,.42,.22,1.2,2.2,1.75).box("b",.3,.42,.22,1.2,2.2,2.05).ladder(.75,1.95,1.28,1.05),c.box("b",.95,1.7,.95,-.72,2.8,2.35).box("metal",1,.08,1,-.72,3.2,2.35).ladder(-1.22,1.98,2.35,1.7,!0).box("metal",1.4,.1,1.4,-.72,3.68,2.35).rail(-.72,3.72,2.35,1.34,1.34).box("b",.9,.72,.9,-.72,4.05,2.35).box("glass",.95,.26,.95,-.72,4.16,2.35).box("a",1.35,.12,1.35,-.72,4.46,2.35).box("a",.8,.12,.8,-.72,4.57,2.35).box("red",.12,.14,.12,-.72,4.7,2.35).box("dark",.05,1.7,.05,-1.2,5.3,2.8).box("dark",.05,1.3,.05,-.3,5.1,2.85).box("red",.09,.09,.09,-1.2,6.15,2.8),[[1.05,2.75,1.5],[.72,3.05,1.75],[.4,2.75,1.5]].forEach(([y,C,P])=>c.cyl("metal",.2,.3,y,2.1,C).cyl("brass",.13,P,y,2+P/2,C).cyl("a",.17,.35,y,2.35+P*.3,C).cyl("dark",.18,.22,y,2+P,C)),this.stacks[0].position.set(1.05,3.7,2.75),this.stacks[1].position.set(.72,3.9,3.05),this.body.add(c.build(a),...this.stacks),this.turret.add(r().cyl("metal",.6,.18,0,0,0,0,0,10).box("b",.95,.44,1.05,0,.3,.1).box("a",.8,.12,.8,0,.56,.1).box("dark",.7,.24,.1,0,.32,-.46).pair("metal",.13,.13,1.5,.2,.32,-1.1).pair("dark",.19,.19,.34,.2,.32,-1.8).pair("cyan",.17,.17,.2,.2,.32,-.75).pair("brass",.2,.3,.5,.56,.3,.15).cyl("metal",.14,.2,-.2,.68,.2).build(a)),this.turret.position.set(0,1.98,-.95),this.muzzle.position.set(0,.32,-2),this.turret2.add(r().cyl("metal",.4,.14,0,0,0).box("b",.56,.34,.66,0,.23,0).box("dark",.1,.1,1.1,0,.26,-.75).box("metal",.18,.18,.4,0,.26,-.4).box("brass",.2,.26,.36,.34,.2,.05).build(a)),this.turret2.position.set(0,1.78,-2.7),this.turret.add(this.muzzle),this.body.add(this.turret,this.turret2);let h=r().cyl("metal",.07,.5,0,0,0).cyl("brass",.1,.18,0,.42,-.08,1,0,9,.55).box("red",.08,.08,.08,0,.66,-.36).build(a);h.position.set(-.05,3.85,.45),this.dish=h,this.body.add(h),this.hammer.add(r().pair("metal",.2,.2,1.3,.8,0,-.5).pair("brass",.12,.12,1.1,.8,.2,-.45).box("brass",2.7,.8,.6,0,0,-1.3).pair("dark",.34,.94,.72,.95,0,-1.3).box("hazard",2,.24,.66,0,.3,-1.31).box("metal",2.2,.6,.18,0,0,-1.68).build(a)),this.hammer.position.set(0,.2,-4),this.hammerArm.add(this.hammer);let d=r().cyl("dark",.16,1.7,.95,2.8,1.2).cyl("metal",.36,.25,.95,2.08,1.2);for(let y=0;y<5;y++)d.cyl("brass",.44-y*.05,.11,.95,2.4+y*.27,1.2,0,0,10);d.box("cyan",.32,.32,.32,.95,3.85,1.2,.6,.78,0);let u=r();for(let y=0;y<3;y++)u.box("metal",.46,.5,.36,-1.12,2.24,.75+y*.44).box("cyan",.48,.08,.26,-1.12,2.4,.75+y*.44).box("hazard",.48,.07,.37,-1.12,2.08,.75+y*.44);u.box("brass",.08,.08,1.6,-.9,2.5,1.2);let f=r().box("metal",1.5,.06,.06,0,.75,0).box("metal",1.5,.06,.06,0,.1,0).cyl("metal",.07,.5,0,-.1,.05).box("cyan",.12,.12,.12,0,.42,-.25);for(let y=0;y<7;y++)f.box("brass",.05,.65,.05,-.72+y*.24,.42,.02);for(let y=0;y<2;y++)f.box("brass",1.5,.04,.04,0,.3+y*.22,.02);let g=f.build(a);g.position.set(.5,4.1,.6),this.grid=g;let v=new Xe;v.add(g),this.mods={hammer:this.hammerArm,armor:l(r().pair("a",.16,.8,1.5,1.42,.95,-.1,0,0,-.1).pair("a",.16,.8,1.5,1.42,.95,1.55,0,0,-.1).pair("hazard",.18,.12,1.5,1.46,.62,-.1,0,0,-.1).pair("a",.14,.8,1.5,1.28,.72,-3.3,0,.05,-.12).box("b",1.9,.16,1.1,0,1.24,-3.75,-.14).pair("brass",.1,.12,3.1,1.5,1.3,.7)),coil:l(d),battery:l(u),radar:v};for(let y of Object.values(this.mods))y.visible=!1,this.body.add(y);this.shield=new Ne(new ni(4.9,1),new et({color:9109432,wireframe:!0,transparent:!0,opacity:.35,depthWrite:!1})),this.shield.visible=!1,this.root.add(this.shield);let p=y=>{let C=y.index?y.toNonIndexed():y;return C.setAttribute("color",new Ut(new Float32Array(C.attributes.position.count*3).fill(1),3)),C},m=new pn(jr*.94,jr*.94,.6,mt.real?32:16).rotateZ(Math.PI/2),b=m.attributes.uv;for(let y=0;y<(mt.real?66:34);y++)b.setXY(y,b.getX(y)*6,b.getY(y));let M=[];for(let y=0;y<16;y++)for(let C of o)M.push(p(Xn(.3,.12,.17).translate(C*.16,jr*.95,0).rotateX((y+(C>0?.5:0))/16*Math.PI*2)));let _=Ni(M),A=p(new pn(.26,.34,.74,8).rotateZ(Math.PI/2)),S=Rt(wn(e.hub),{mud:!0}),x=Rt(wn(e.tyre),{mud:!0});for(let y=0;y<4;y++)for(let C of o){let P=(N,Y)=>{let te=new Ne(Array.isArray(Y)||N.attributes.color?N:p(N),Y);return te.castShadow=te.receiveShadow=!0,te},B=(N,Y,te,ne,Se,J,me)=>{let k=P(Xn(Y,te,ne),N);return k.position.set(Se,J,me),k},G=new Xe,O=new Xe,W=new Xe,w=new Xe,z=new Xe,I=new Xe,D=new Xe;G.add(B(a.metal,.22,.22,os,0,0,0),B(this.legMat,.46,.4,os*.62,0,.04,.06),B(a.brass,.5,.1,.12,0,.18,-.3),B(a.dark,.08,.08,os*.9,.2,.24,0)),O.add(B(a.metal,.24,.24,Oi,0,0,0),B(this.legMat,.5,.42,Oi*.4,0,0,-Oi*.2),B(a.metal,.36,.34,.2,0,0,Oi*.12),B(a.hazard,.52,.1,.16,0,.18,-Oi*.36)),W.add(B(a.metal,.5,.42,.42,0,0,0),B(a.brass,.6,.22,.22,0,0,0)),z.add(P(m,[x,S,S]),P(_,a.tyre),P(A,a.metal)),w.add(z),I.add(B(a.dark,.2,.2,.7,0,0,.35));for(let N=0;N<4;N++)I.add(B(a.brass,.28,.28,.06,0,0,.12+N*.16));D.add(B(a.metal,.1,.1,1,0,0,.5)),this.root.add(G,O,W,w,I,D),this.legs.push({side:C,row:y,hip:new U(C*1.1,.08,Eu[y]),foot:new U,upper:G,lower:O,joint:W,wheel:w,spin:z,tube:I,rod:D})}this.root.add(this.body)}tex;world;root=new Xe;body=new Xe;turret=new Xe;turret2=new Xe;hammerArm=new Xe;hammer=new Xe;mods;shield;muzzle=new $t;stacks=[new $t,new $t];mats;legMat;legs=[];y=0;vy=0;pitch=0;roll=0;lastV=0;ready=!1;wide=2.5;tall=2;dish;grid;livery(e){let t=this.tex.liveries[e];this.mats.a.map=t.a,this.mats.b.map=t.b,this.legMat.map=t.leg}footY(e,t){let n=Be(e,t);for(let i of this.world.obstacles)if(i.kind==="low"||i.kind==="log"){let r=Math.hypot(e-i.x,t-i.z),a=i.r+.7;r<a&&(n=Math.max(n,Be(i.x,i.z)+i.h*Math.sqrt(1-(r/a)**2)))}return n}v=new U;w=new U;k=new U;q=new U;update(e,t){let n=e.car,i=Math.cos(n.yaw),r=Math.sin(n.yaw),a=v=>1-Math.exp(-v*t),o=0,l=0,c=0,h=0,d=0,u=-99;this.wide+=((n.brace?3.2:n.crouch?3.05:2.65)-this.wide)*a(9),this.tall+=((n.brace?1.15:n.crouch?1-n.disguise*.25:2.05)-this.tall)*a(9);for(let v of this.legs){let p=v.side*this.wide,m=Eu[v.row]*1.06,b=n.x+p*i+m*r,M=n.z-p*r+m*i,_=this.footY(b,M)+jr+n.lift*.8;v.foot.set(b,this.ready?v.foot.y+(_-v.foot.y)*a(28):_,M),v.spin.rotation.x-=(n.v-n.steer*v.side*2.2*Math.min(1,Math.abs(n.v)/4))*t/jr;let A=v.foot.y-jr;o+=A/8,u=Math.max(u,A),v.side<0?l+=A/4:c+=A/4,v.row<2?h+=A/4:d+=A/4}let f=Math.max(o,u-.95)+this.tall+n.lift*.2;this.ready||(this.y=f,this.ready=!0);for(let v=0,p=Math.min(t,.1)/4;v<4;v++)this.vy+=((f-this.y)*95-this.vy*9)*p,this.y+=this.vy*p;this.y=Li.clamp(this.y,f-.55,f+.55);let g=Li.clamp((n.v-this.lastV)/Math.max(t,.001)*.006,-.11,.11);this.lastV=n.v,this.pitch+=(Math.atan2(h-d,3.8)*.75+g-this.pitch)*a(6),this.roll+=(Math.atan2(c-l,this.wide*2)*.7+n.steer*n.v*.009-this.roll)*a(6),this.body.position.set(n.x,this.y,n.z),this.body.rotation.set(this.pitch,n.yaw,this.roll,"YXZ"),this.body.updateMatrixWorld(),this.turret.rotation.y=this.turret2.rotation.y=Math.max(-H.gun.arc,Math.min(H.gun.arc,Et(n.aim-n.yaw))),this.shield.position.copy(this.body.position),this.shield.rotation.y+=t,this.shield.visible=!1;for(let v of["lamp","warm","cyan","red"])this.mats[v].visible=n.disguise<.5;this.hammerArm.rotation.y=n.swing>0?n.aim-n.yaw:0,this.hammer.position.z=-4-(n.swing>0?Math.sin(n.swing/.3*Math.PI)*2:0),this.dish.rotation.y+=t*1.2,this.grid.rotation.y-=t*2;for(let v of Object.keys(this.mods))this.mods[v].visible=e.modules.has(v);for(let v of this.legs){let p=this.v.copy(v.hip).applyMatrix4(this.body.matrixWorld),m=os+Oi-.08,b=Math.hypot(v.foot.x-p.x,v.foot.z-p.z),M=p.y-Math.sqrt(Math.max(0,m*m-b*b));v.foot.y<M&&(v.foot.y=M);let _=this.w.copy(v.foot).sub(p),A=Math.min(_.length(),os+Oi-.02);_.normalize();let S=(os*os-Oi*Oi+A*A)/(2*A),x=Math.sqrt(Math.max(0,os*os-S*S)),y=this.k.set(0,1,0).addScaledVector(_,-_.y).normalize(),C=this.q.copy(p).addScaledVector(_,S).addScaledVector(y,x);v.upper.position.copy(p).lerp(C,.5),v.upper.lookAt(C),v.lower.position.copy(v.foot).lerp(C,.5),v.lower.lookAt(v.foot),v.lower.scale.z=v.foot.distanceTo(C)/Oi,v.joint.position.copy(C),v.joint.rotation.y=n.yaw,v.wheel.position.copy(v.foot),v.wheel.rotation.y=n.yaw-n.steer*(v.row===0?.5:v.row===1?.22:v.row===2?-.22:-.5);let P=this.k.copy(C).lerp(v.foot,.55);p.y-=.15,v.tube.position.copy(p),v.tube.lookAt(P),v.rod.position.copy(p),v.rod.lookAt(P),v.rod.scale.z=p.distanceTo(P)}}};var Qs=15919314,Xc=s=>s==="hunter"?Qs:nn[s].color,vi=.082,Bn=(s,e,t,n,i)=>s.set(`${e},${t},${n}`,i),kb=[[[1,0,0],[[1,0,1],[1,0,0],[1,1,0],[1,1,1]]],[[-1,0,0],[[0,0,0],[0,0,1],[0,1,1],[0,1,0]]],[[0,1,0],[[0,1,1],[1,1,1],[1,1,0],[0,1,0]]],[[0,-1,0],[[0,0,0],[1,0,0],[1,0,1],[0,0,1]]],[[0,0,1],[[0,0,1],[1,0,1],[1,1,1],[0,1,1]]],[[0,0,-1],[[1,0,0],[0,0,0],[0,1,0],[1,1,0]]]];function vo(s,e){let t=[],n=[],i=[],r=[],a=rn(e),o=new Ae;for(let[c,h]of s){let[d,u,f]=c.split(",").map(Number),g=.82+a()*.36;for(let[v,p]of kb){if(s.has(`${d+v[0]},${u+v[1]},${f+v[2]}`))continue;let m=t.length/3;o.setHex(h).multiplyScalar(g);for(let b of p)t.push((d+b[0]-.5)*vi,(u+b[1])*vi,(f+b[2]-.5)*vi),n.push(o.r,o.g,o.b),i.push(...v);r.push(m,m+1,m+2,m,m+2,m+3)}}let l=new Ft;return l.setAttribute("position",new st(t,3)),l.setAttribute("color",new st(n,3)),l.setAttribute("normal",new st(i,3)),l.setIndex(r),l}var Gb=[2763320,3289663,3816008,2368560],Iu=[4863268,5980976],Vb=Rt(new Zn({vertexColors:!0})),dp=new et({vertexColors:!0,color:new Ae(2.2,2.2,2.2)}),Hb=Rt(new Wn({vertexColors:!0,roughness:.88,side:Ot,forceSinglePass:!0})),Pu=new Map;function Wb(s){let e=Pu.get(s+mt.real);if(e)return e;if(mt.real){let p=Xb(s);return Pu.set(s+!0,p),p}let t=rn(s.length*31+s.charCodeAt(0)),n=Xc(s),i=p=>new Ae(n).multiplyScalar(p).getHex(),r=i(.8),a=i(.45),o=()=>Gb[Math.floor(t()*4)],l=new Map,c=new Map,h=new Map,d=new Map,u=new Map;for(let p of[-1,1])for(let m=0;m<5;m++)for(let b=1;b<=3;b++)for(let M=-2;M<=1;M++)Bn(l,p*b,m,M,m===4?7031344:4008478);let f=(p,m,b,M)=>{for(let _=-Math.ceil(m);_<=m;_++)for(let A=-Math.ceil(b);A<=b;A++)if((_/(m+.4))**2+(A/(b+.4))**2<=1){let S=M(_,A,Math.atan2(A,_));S!==null&&Bn(l,_,p,A,S)}};for(let p=3;p<=21;p++){let m=(p-3)/18,b=6.6-m*2.6,M=4.6-m*1.6;f(p,b,M,(_,A,S)=>{let x=3+((Math.sin(S*7)+Math.sin(S*13+1))*.9+1.2);return p<x?null:p<x+3.2?p<x+1?a:r:p===13||p===14?Math.abs(_)<=1&&A<0?12104872:r:A<0&&Math.abs(_)>=1&&Math.abs(_)<=2&&A<=-M+1.6?r:o()})}for(let p=2;p<=22;p++){let m=8.5-(p-2)*.2,b=Math.round(5.6-p*.12);for(let M=-Math.floor(m);M<=m;M++){if(p<3+Math.abs(Math.sin(M*1.7))*3)continue;let _=Math.abs(M)>m-2.2||p<8+Math.sin(M*2.1)*2;Bn(l,M,p,b,_?t()<.7?r:a:o()),Bn(l,M,p,b-1,_?r:a)}}for(let p=20;p<=24;p++)f(p,5.2-(p-20)*.5,3.8-(p-20)*.2,()=>p===21?r:o());for(let p=25;p<=28;p++)f(p,3,2.7,()=>1052694);for(let p of[-1,1])Bn(d,p*2,26,-4,n),Bn(d,p,26,-4,n),Bn(d,p*2,27,-4,n);f(29,9,8,(p,m)=>Math.hypot(p,m)>7.2?r:o()),f(30,5.6,5.2,o);for(let p=31;p<=45;p++){let m=(p-31)/14,b=4.6*(1-m)+.5,M=Math.round(m*m*m*5);for(let _=-Math.ceil(b);_<=b;_++)for(let A=-Math.ceil(b);A<=b;A++)_*_+A*A<=b*b+.6&&Bn(l,_+M,p,A+Math.round(m*1.5),p<=33?r:o())}for(let p=5;p<=8;p++)Bn(l,p,45-(p-5),1,p===8?r:o());let g=p=>{for(let m=-10;m<=1;m++){let b=m<-6?2:1;for(let M=-b;M<=b;M++)for(let _=-b;_<=b;_++)Bn(p,M,m,_,m<=-8?r:m===-7?a:o())}for(let m=-1;m<=1;m++)for(let b=-1;b<=1;b++)Bn(p,m,-11,b,1381660)};g(c),g(h);for(let p=-21;p<=14;p++){let m=Math.round(Math.sin(p*.5)*.6);Bn(h,m,p,-2,Iu[p&1]),Bn(h,m+1,p,-2,Iu[p+1&1])}for(let[p,m]of[[-2,15],[-2,16],[3,15],[3,16],[-3,17],[4,17]])Bn(h,p,m,-2,Iu[0]);for(let p=15;p<=22;p++){let m=2.2-Math.abs(p-18.5)*.55;for(let b=-2;b<=3;b++)for(let M=-4;M<=0;M++)Math.abs(b-.5)+Math.abs(M+2)<=m+.5&&Bn(u,b,p,M,t()<.35?i(1)|4210752:n)}let v={body:vo(l,1),left:vo(c,2),right:vo(h,3),eyes:vo(d,4),gem:vo(u,5)};return Pu.set(s+!1,v),v}function Xb(s){let e=new Ae(Xc(s)),t=e.clone().offsetHSL(0,.15,0).multiplyScalar(.36),n=e.clone().multiplyScalar(.16),i=new Ae(2105388),r=new Ae(657933),a=new Ae(4863010),o=new Ae(10130826),l=(y,C)=>{let P=y.index?y.toNonIndexed():y,B=P.attributes.position,G=P.attributes.uv,O=new Float32Array(B.count*3);for(let W=0;W<B.count;W++){let w=B.getX(W),z=B.getY(W),I=B.getZ(W),D=C instanceof Ae?C:C(w,z,I,G.getX(W),G.getY(W)),N=.8+vt(w*14+40,z*9+I*11+40)*.4;O.set([D.r*N,D.g*N,D.b*N],W*3)}P.setAttribute("color",new Ut(O,3));for(let W of Object.keys(P.attributes))["position","normal","color"].includes(W)||P.deleteAttribute(W);return P},c=(y,C,P,B,G)=>{let O=new sn(1,1,P,B),W=O.attributes.position,w=O.attributes.uv;for(let z=0;z<W.count;z++){let I=y+(C-y)*w.getX(z),D=w.getY(z),[N,Y,te]=G(I,D);W.setXYZ(z,Math.sin(I)*N,Y,-Math.cos(I)*N*te)}return O.computeVertexNormals(),O},h=y=>(vt(Math.sin(y)*6+20,Math.cos(y)*6+20)-.3)*.34,d=l(c(0,Math.PI*2,72,26,(y,C)=>[(.6-.3*C**.8+(C>.55&&C<.62?-.02:0))*(1+(1-C)*(.07*Math.sin(y*9)+.05*Math.sin(y*14+2))),.2+h(y)*(1-C)**2+C*1.6,.75]),(y,C,P,B,G)=>{let O=Math.min(B,1-B);return G<.05?n:G<.2?t:G>.53&&G<.6?O<.03?o:t:O>.035&&O<.06&&P<0?t:i}),u=l(c(.95,Math.PI*2-.95,60,24,(y,C)=>{let P=Math.sin((y-.95)/(Math.PI*2-1.9)*Math.PI);return[(.8-.42*C)*(1+(1-C)*(.08*Math.sin(y*8+1)+.05*Math.sin(y*15)))+P*(1-C)*.14,.14+h(y+2)*(1-C)+C*1.72,.9]}),(y,C,P,B,G)=>Math.min(B,1-B)<.09||G<.24+vt(B*30,3)*.12?G<.06?n:t:i),f=l(c(0,Math.PI*2,48,4,(y,C)=>[.3+(1-C)*.46,2.36+(1-C)**2*(.05*Math.sin(y*2+1)-.07),.95]),(y,C,P,B,G)=>G<.28?t:i),g=c(0,Math.PI*2,36,28,(y,C)=>[.36*(1-C)**.9*(1+.05*Math.sin(C*22))+.012,2.34+C*1.3,1]),v=g.attributes.position;for(let y=0;y<v.count;y++){let C=(v.getY(y)-2.34)/1.3;v.setX(y,v.getX(y)+C**3*.55),v.setZ(y,v.getZ(y)+C*C*.18),v.setY(y,v.getY(y)-Math.max(0,C-.7)**2*3.2)}g.computeVertexNormals();let p=[-1,1].map(y=>l(new Ia(.11,.22,4,10).rotateX(.15).translate(y*.17,.2,-.05),a)),m=[0,1].map(y=>l(new Hs(.27-y*.03,.1,10,28).rotateX(Math.PI/2+(y?.14:-.1)).translate(0,1.82+y*.13,0),y?i:t)),b=Ni([d,u,f,l(g,(y,C,P,B,G)=>G>.03&&G<.2?t:i),...m,...p,l(new Hn(.25,18,14).translate(0,2.18,0),r)]),M=()=>Ni([l(new pn(.1,.21,.92,18,6,!0).translate(0,-.38,0),(y,C)=>C<-.68?t:C<-.62?n:i),l(new Hn(.14,14,10).translate(0,.06,0),i),l(new Hn(.085,12,10).translate(0,-.88,0),r)]),_=new Ri([-1.75,-1,-.3,.4,.95,1.22].map((y,C)=>new U(Math.sin(C*1.9)*.035,y,-.16))),A=(y,C)=>l(new ji(new Ri([new U(0,1.15,-.16),new U(y*.2,1.32,-.16+C),new U(y*.23,1.55,-.16+C),new U(y*.1,1.78,-.16+C*.5)]),14,.028,7),a),S=[-1,1].map(y=>l(new Hn(.05,10,8).scale(1.3,.62,.6).translate(y*.1,2.2,-.24),e)),x=l(new Na(.17,0).scale(1,1.75,1).translate(.04,1.56,-.16),e);return{body:b,left:M(),right:Ni([M(),l(new ji(_,40,.042,9),a),A(1,0),A(-1,.02),A(.1,.18),A(-.1,-.18)]),eyes:Ni(S),gem:x}}var bo=class{root=new Xe;inner=new Xe;left;right;gem=new $t;halo;walk=0;ghost;solid=new Map;reveal(e,t=!1){for(let[n,i]of this.solid)n.visible=e||t,n.material=e?i:this.ghost,n.renderOrder=e?0:5}constructor(e,t){let n=mt.real?Hb:Vb,i=Wb(e),r=(a,o)=>{let l=new Ne(a,o);return l.castShadow=o===n,l.receiveShadow=o===n,l};this.left=new Xe,this.left.position.set(-5.4*vi,21*vi,0),this.left.add(r(i.left,n)),this.right=new Xe,this.right.position.set(5.4*vi,21*vi,0),this.right.add(r(i.right,n),r(i.gem,dp)),this.gem.position.set(.5*vi,19*vi,-2*vi),this.right.add(this.gem),this.halo=new Ki(new Ji({map:t,color:Xc(e),blending:Zt,depthWrite:!1,transparent:!0})),this.gem.add(this.halo),this.inner.add(r(i.body,n),r(i.eyes,dp),this.left,this.right),this.root.add(this.inner),this.ghost=new et({color:Xc(e),transparent:!0,opacity:.32,depthTest:!1,depthWrite:!1,blending:Zt}),this.root.traverse(a=>{let o=a;o.isMesh&&this.solid.set(o,o.material)})}pose(e,t,n,i,r,a){this.walk+=n?a*9:0;let o=n?Math.sin(this.walk)*.35:Math.sin(i*1.6)*.05,l=Math.min(1,a*10),c=t>0?1.1+Math.sin(i*30)*.03*t:0;if(this.right.rotation.x+=((t>0?.9:.12)-this.right.rotation.x)*l,this.right.position.y+=(21*vi+(t>0?.35:0)-this.right.position.y)*l,this.left.rotation.x+=((c?1.5:o)-this.left.rotation.x)*l,this.left.rotation.z=c?-.4:-.12,this.inner.position.y=n?Math.abs(Math.sin(this.walk))*.08:0,this.inner.rotation.z=e==="stun"?Math.sin(i*14)*.12:0,this.inner.rotation.x=e==="stun"?.3:t>0?.08:0,this.halo.scale.setScalar(1+t*2.6+Math.sin(i*5)*.12),e==="dead"){let h=Math.min(1,r/.7);this.inner.scale.set(1-h*.4,1-h,1-h*.4),this.root.visible=r<.7}}},qc=class{root=new Xe;body;halo=new Xe;orbit=new Xe;bone;constructor(e){this.body=new bo("hunter",e),this.body.root.scale.setScalar(2.2),this.root.add(this.body.root);let t=this.bone=new et({color:new Ae(Qs).multiplyScalar(1.5)}),n=Rt(new Wn({color:12101768,roughness:.8})),i=Rt(new Wn({color:2368556,roughness:.5})),r=(a,o,l,c,h,d,u,f,g=0)=>{let v=new Ne(new bt(l,c,h),o);return v.position.set(d,u,f),v.rotation.z=g,v.castShadow=o!==t,a.add(v),v};for(let a=0;a<24;a++){if([3,4,11,17,18].includes(a))continue;let o=a/24*Math.PI*2;r(this.halo,t,.42,a%3?.12:.5,.1,Math.cos(o)*1.75,Math.sin(o)*1.75,0,o+Math.PI/2)}this.halo.position.set(0,6.1,1.1),this.halo.rotation.x=-.35,this.root.add(this.halo);for(let a of[-1,1])for(let[o,l,c,h,d]of[[.9,5.9,1.5,1.05,.2],[1.75,6.75,1.4,.35,.16],[1.3,6.7,.9,-.1,.12],[2.35,7.2,.9,1,.11]])r(this.root,n,d,c,d,a*o,l,.1,-a*h);for(let a=0;a<6;a++){let o=new Xe,l=a/6*Math.PI*2;r(o,i,.5,.1,.5,0,.45,0),r(o,i,.5,.1,.5,0,-.35,0),r(o,t,.26,.5,.26,0,.05,0),o.position.set(Math.cos(l)*2.6,2.4+a%2*.9,Math.sin(l)*2.6),this.orbit.add(o)}this.root.add(this.orbit)}pose(e,t,n,i,r){this.body.reveal(!0),this.body.pose(e==="stun"?"stun":"alert",t,!1,i,0,r),this.body.root.rotation.x=n?.16:0,this.root.children[0].position.y=.9+Math.sin(i*1.3)*.22,this.halo.rotation.z+=r*(e==="hunt"?1.6:.3),this.orbit.rotation.y+=r*(e==="stun"?.1:.7),this.bone.color.setHex(e==="hunt"?16734770:Qs).multiplyScalar(e==="stun"?.4:1.5)}};var Lu=1454126,fp=.8,er=new lt,Ts=new kn,Vt=new U,yo=new U,Yc=new Gn,ws=new Ae,zu=class{constructor(e=900,t){this.max=e;this.mesh=new Vn(t?new sn(2.3,2.3):new bt(1,1,1),t?new et({map:t,transparent:!0,depthWrite:!1}):new et,e),this.mesh.frustumCulled=!1,this.mesh.setColorAt(0,ws.set(1,1,1))}max;clear(){this.list=[],this.mesh.count=0}mesh;list=[];real=mt.real;add(e,t,n,i,r={}){for(let a=0;a<(r.n??1);a++){this.list.length>=this.max&&this.list.shift();let o=Math.random()*6.28,l=(r.speed??0)*Math.random(),c=r.spread??0,h=(r.life??.6)*(.6+Math.random()*.6);this.list.push({x:e+(Math.random()-.5)*c,y:t+(Math.random()-.5)*c,z:n+(Math.random()-.5)*c,vx:Math.cos(o)*l+(r.vx??0),vy:(r.up??0)*(.4+Math.random()),vz:Math.sin(o)*l+(r.vz??0),g:r.g??0,size:(r.size??.15)*(.6+Math.random()*.8),life:h,max:h,c:new Ae(i).multiplyScalar(.75+Math.random()*.5)})}}update(e,t){this.list=this.list.filter(i=>(i.life-=e)>0);let n=0;this.real?Ts.copy(t):Ts.identity();for(let i of this.list){i.vy-=i.g*e,i.x+=i.vx*e,i.y+=i.vy*e,i.z+=i.vz*e;let r=i.size*Math.min(1,i.life/i.max*1.6);this.mesh.setMatrixAt(n,er.compose(Vt.set(i.x,i.y,i.z),Ts,yo.set(r,r,r))),this.mesh.setColorAt(n++,i.c)}this.mesh.count=n,this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.instanceColor&&(this.mesh.instanceColor.needsUpdate=!0)}},$c=class{renderer;scene=new Os;camera=new yn(32,1,.5,320);tex=hp();car;fx=new zu(900,mt.real?this.tex.soft:void 0);real=mt.real;yaw=0;zoom=56;shake=0;title=!0;cursor={x:0,y:0};aimPoint=new U;sky=new Fa(11061464,3949624,1.35);hunter;marks=[];birds;flock={t:99,x:0,z:0,a:0};sun=new ka(14674144,2.4);lamp=new Ba(16769704,150,40,.5,.7,1.2);lights=[];cells=[];mages=new Map;shots=new Map;picks=new Map;net;orb;arrow;smoke=0;beams=[];warn;ring;behind=new Kt(1,1,{type:ln});pixels=new ye;cue;lane;grip;cones=new Map;cargo=[];shields=new Map;camp=new Xe;gateGlow;focus=new U(0,0,60);shafts=[];flies;fly=[];composer;bloom;constructor(e,t){let n=this.renderer=e;n.shadowMap.enabled=!0,n.shadowMap.type=qs,n.toneMapping=$s,n.toneMappingExposure=1.25;let i=this.scene;if(i.fog=new Ta(Lu,.0075),i.background=new Ae(Lu),this.real){let a=new Xr(n);i.environment=a.fromScene(new Vc,.04).texture,i.environmentIntensity=.42,a.dispose()}i.add(this.sky,this.sun,this.sun.target,this.lamp,this.lamp.target,this.fx.mesh),this.sun.castShadow=!0,this.sun.shadow.mapSize.set(mt.lite?1024:2048,mt.lite?1024:2048),Object.assign(this.sun.shadow.camera,{left:-46,right:46,top:46,bottom:-46,near:1,far:160}),this.sun.shadow.bias=-6e-4,this.sun.shadow.normalBias=.05;for(let a=0;a<3;a++){let o=this.glow(16742954,2.4);o.visible=!1,o.material.fog=!1,this.cells.push(o),i.add(o)}for(let a=0;a<(mt.lite?3:5);a++){let o=new Ws(16777215,0,13,1.6);this.lights.push(o),i.add(o)}this.grow(t),this.car=new Wc(this.tex,t.world),i.add(this.car.root),this.buildRam(),this.warn=new Ne(new sn(1,1).rotateX(-Math.PI/2).translate(0,0,-.5),new et({color:nn.bolt.color,transparent:!0,opacity:.4,depthTest:!1,blending:Zt})),this.warn.visible=!1,i.add(this.warn),this.tools(),this.fireflies(),this.stalker();let r=new Kt(1,1,{type:ln,samples:mt.lite?2:4});this.real&&!mt.lite&&(r.depthTexture=new fi(1,1)),this.composer=new Nc(n,r),this.composer.addPass(new Uc(i,this.camera)),this.real&&!mt.lite&&this.composer.addPass(this.ao=new Hc(this.camera)),this.bloom=new Jr(new ye(1,1),.62,.75,.75),this.composer.addPass(this.bloom),this.composer.addPass(new Zr({uniforms:{tDiffuse:{value:null}},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`const float REAL=${this.real?"1.":"0."};varying vec2 u;uniform sampler2D tDiffuse;void main(){vec4 c=texture2D(tDiffuse,u);vec2 d=(u-.5)*vec2(1.15,1.);c.rgb*=mix(1.,.16,smoothstep(.36,.78,length(d)));float l=dot(c.rgb,vec3(.2126,.7152,.0722));c.rgb=mix(c.rgb,vec3(l),.16*REAL);c.rgb*=mix(1.,.72+.5*smoothstep(0.,.5,l),REAL);c.rgb*=1.+(fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)-.5)*.07*REAL;gl_FragColor=c;}`})),this.composer.addPass(new Fc),this.pickTitleYaw(t.world.obstacles,t.car.x,t.car.z),this.resize(),this.warm(t)}titleYaw=.75;pickTitleYaw(e,t,n){let i=1e9;for(let r=0;r<48;r++){let a=r/48*Math.PI*2-Math.PI,o=Math.abs(Math.abs(a)-.75)*4;for(let l of e)for(let c of[8,13,18,24])for(let h of[-.2,0,.2]){let d=Math.hypot(t+je(a+h)*c-l.x,n+Qe(a+h)*c-l.z),u=l.kind==="moss"?9:l.kind==="pine"?4.5:l.r+1.5;o+=Math.max(0,u-d)}o<i&&(i=o,this.titleYaw=a)}}land=new Xe;seed=-1;grow(e){let t=this.land;this.land=new Xe,this.seed=e.world.seed,this.cover.clear(),this.rocks.clear(),this.down.clear(),this.falling=[],this.shafts=[],this.camp=new Xe;for(let n of e.cover)n.kind!=="pine"&&n.kind!=="moss"&&this.rocks.add(n.id);Su(e.world),this.terrain(e.world),this.nature(e.cover,e),this.gateway(e.world.gate),this.homestead(),this.scene.remove(t),this.scene.add(this.land),t.traverse(n=>{if(n instanceof Ne){n.geometry.dispose();for(let i of[n.material].flat())i.userData.own&&i.map?.dispose(),i.dispose();n instanceof Vn&&n.dispose()}})}reset(e){let t=e.world.seed!==this.seed;t?(this.grow(e),this.pickTitleYaw(e.world.obstacles,e.car.x,e.car.z)):Su(e.world),this.car.world=e.world;for(let n of this.mages.values())this.scene.remove(n.root);for(let n of this.shots.values())this.drop(n);for(let n of this.picks.values())this.scene.remove(n);for(let n of this.cones.values())n.visible=!1;for(let n of this.shields.values())this.scene.remove(n);this.shields.clear(),this.mages.clear(),this.shots.clear(),this.picks.clear(),this.syncCover(e),this.flock.t=99,this.yaw=0,this.focus.set(e.car.x,Be(e.car.x,e.car.z),e.car.z),t&&this.warm(e)}all=!1;kept=new WeakSet;warm(e){let{x:t,z:n}=e.car,i={title:this.title,touch:this.touch},r=u=>({x:t+(u%5-2)*3,z:n-6-Math.floor(u/5)*3}),a=H.spells&&["fire","water","stone","wind","bolt"].map((u,f)=>({...e.mages.find(g=>g.el===u)??e.mages[0],id:9e3+f,el:u,...r(f),state:"alert",cast:.6,castYaw:0,shield:f%2===0,level:2,t:0})),o=["fire","water","stone","wind","reflect","shard","bullet"],l=(u,f,g=!1)=>({id:9100+f,kind:u,...r(f+5),y:1,vx:0,vz:5,r:.6,life:2,age:.6,damage:1,grip:0,perfect:g}),c=Object.assign(Object.create(e),{world:Object.assign(Object.create(e.world),{obstacles:[],pickups:[...vn,"repair","cell"].map((u,f)=>({...r(f),kind:u,taken:!1,n:1}))}),mages:a,shots:[...o.map((u,f)=>l(u,f)),l("reflect",7,!0),l("bullet",8,!0)],car:{...e.car,net:!0,charged:9,cells:3,disguise:.5,hp:20},orb:{angle:0,turned:1},gust:{id:9103,held:.3},decoy:{x:t,z:n,yaw:0,t:5},fogs:[{x:t,z:n,t:5}],carry:Object.fromEntries(vn.map(u=>[u,1])),modules:new Set([...e.modules,"core"]),gateOpen:!0,hunter:Object.assign(Object.create(e.hunter),{state:"hunt",x:t+6,z:n-12,marks:[{x:t,z:n,t:.5}],charge:1,dread:.5})});this.title=!1,this.draw(c,1/60,!1),this.play([{t:"break",x:t,z:n,el:"fire"},{t:"bolt",x:t,z:n,x2:t+5,z2:n},{t:"blast",x:t,z:n,r:3}],c);for(let u of a)u.state="patrol";c.car.crouch=!0;let h=this.composer.readBuffer,d=this.renderer;this.draw(c,1/60,!1),d.setRenderTarget(h),d.compile(this.scene,this.camera),d.setRenderTarget(null),this.all=!0,this.draw(c,1/60),this.all=!1;for(let u of d.info.programs??[])this.kept.has(u)||(this.kept.add(u),u.usedTimes++);for(let u of this.shards)this.scene.remove(u.o),u.o.material.dispose();this.shards=[];for(let u of this.beams)this.drop(u.o);this.beams=[],this.fx.clear(),this.shake=0,Object.assign(this,i),this.reset(e),this.draw(e,1/60,!1)}reveal(){let e=[];return this.scene.traverse(t=>{t.isLight||(e.push([t,t.visible,t.frustumCulled]),t.visible=!0,t.frustumCulled=!1)}),()=>{for(let[t,n,i]of e)t.visible=n,t.frustumCulled=i}}dispose(){this.scene.traverse(e=>{let t=e;if(t.geometry&&t.geometry.dispose(),t.material)for(let n of[t.material].flat())n.userData.own&&n.map?.dispose(),n.dispose();e instanceof Vn&&e.dispose()});for(let e of this.pool.values())for(let t of e)this.scrap(t);this.pool.clear();for(let e of Object.values(this.tex).flat())for(let t of e instanceof Mn?[e]:[e.a,e.b,e.leg])Ss.get(t)?.bump?.dispose(),t.dispose();this.scene.environment?.dispose(),this.litter?.dispose(),this.sun.shadow.dispose(),this.behind.dispose(),this.ao?.dispose(),this.bloom.dispose(),this.composer.dispose()}quality(e){this.ao&&(this.ao.enabled=e.ao),this.every=e.every}every=1;ao;touch=!1;tock=0;wide=1;high=1;resize(e=Math.min(devicePixelRatio,1.5)){let t=this.renderer.domElement,n=this.wide=t.clientWidth||innerWidth,i=this.high=t.clientHeight||innerHeight;this.renderer.setPixelRatio(e),this.renderer.setSize(n,i,!1),this.composer.setPixelRatio(e),this.composer.setSize(n,i),this.bloom.setSize(n*e/2,i*e/2),this.camera.aspect=n/i,this.camera.updateProjectionMatrix()}terrain(e){let{tex:t,span:n}=up(e),i=8,r=50,a=i*r,o=n/a,l=a+3,c=new Float32Array(l*l);for(let u=0;u<l;u++)for(let f=0;f<l;f++)c[u*l+f]=Be((f-1)*o-n/2,(u-1)*o-n/2);let h=Rt(wn(t,{vertexColors:!0,roughness:.95}),{ground:!0});h.userData.own=!0;for(let u=0;u<i;u++)for(let f=0;f<i;f++){let g=new sn(1,1,r,r),{position:v,normal:p,uv:m}=g.attributes,b=new Float32Array(v.count*3);for(let _=0;_<=r;_++)for(let A=0;A<=r;A++){let S=_*(r+1)+A,x=f*r+A,y=u*r+_,C=(y+1)*l+x+1,P=c[C],B=c[C-1]-c[C+1],G=c[C-l]-c[C+l],O=Math.hypot(B,o*2,G);v.setXYZ(S,x*o-n/2,P,y*o-n/2),p.setXYZ(S,B/O,o*2/O,G/O),m.setXY(S,x/a,1-y/a);let W=Li.clamp(.98+P*.13,.5,1.5);b.set([W,W,W*.94],S*3)}g.setAttribute("color",new Ut(b,3));let M=new Ne(g,h);M.receiveShadow=!0,this.land.add(M)}let d=new Ne(new Hn(200,16,12),new jt({side:hn,depthWrite:!1,fog:!1,vertexShader:"varying vec3 v;void main(){v=normalize(position);gl_Position=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.);}",fragmentShader:`varying vec3 v;void main(){float h=clamp(floor((v.y+.02)*22.)/22.,0.,1.);vec3 a=vec3(${new Ae(Lu).toArray().map(u=>u.toFixed(4))}),b=vec3(.10,.26,.24);gl_FragColor=vec4(mix(a,b,smoothstep(0.,.5,h)),1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}));d.name="sky",d.frustumCulled=!1,this.land.add(d)}instanced(e,t,n,i=!0){let r=new Map;for(let a of n){let o=Math.floor(a.x/48)*100+Math.floor(a.z/48),l=r.get(o);l?l.push(a):r.set(o,[a])}for(let a of r.values()){let o=new Vn(e,t,a.length);a.forEach((l,c)=>{if(o.setMatrixAt(c,er.compose(Vt.set(l.x,l.y,l.z),Ts.setFromEuler(Yc.set(0,l.ry,0)),yo.set(...l.s))),l.c!==void 0&&o.setColorAt(c,ws.setHex(l.c)),l.id!==void 0&&l.id>=0){let h=this.cover.get(l.id)??[];h.push({m:o,i:c,o:new lt().copy(er)}),this.cover.set(l.id,h)}}),o.castShadow=i,o.receiveShadow=!0,o.computeBoundingSphere(),this.land.add(o)}}cover=new Map;falling=[];down=new Set;rocks=new Set;pose(e,t,n,i,r,a,o=1){let l=Be(t,n),c=new lt().makeTranslation(t,l-a,n).multiply(new lt().makeRotationAxis(new U(Math.cos(i),0,-Math.sin(i)),r)).multiply(new lt().makeScale(o,o,o)).multiply(new lt().makeTranslation(-t,-l,-n));for(let h of this.cover.get(e)??[])h.m.setMatrixAt(h.i,er.multiplyMatrices(c,h.o)),h.m.instanceMatrix.needsUpdate=!0}fall(e){for(let t of this.falling){t.t+=e;let n=Math.min(1,t.t/1.1),i=Math.max(0,t.t-1.6)*2.2;t.tree?this.pose(t.id,t.x,t.z,t.a,n*n*1.5,i,t.t>3?0:1):this.pose(t.id,t.x,t.z,t.a,0,0,Math.max(0,1-t.t*5))}this.falling=this.falling.filter(t=>t.t<3.1)}ghost=null;clouds=new Map;shell=new et({color:3121092,transparent:!0,opacity:.45,fog:!1});illusions(e,t){e.decoy&&!this.ghost&&(this.ghost=this.car.root.clone(!0),this.ghost.traverse(n=>{n instanceof Ne?(n.material=this.shell,n.castShadow=n.receiveShadow=!1):(n instanceof Ki||n instanceof Qi)&&(n.visible=!1)}),this.scene.add(this.ghost)),!e.decoy&&this.ghost&&(this.scene.remove(this.ghost),this.ghost=null),this.shell.opacity=.42+Math.sin(t*23)*.07+(Math.sin(t*5.3)>.94?.3:0);for(let n of e.fogs)if(!this.clouds.has(n)){let i=[];for(let r=0;r<26;r++){let a=r*2.4,o=H.steam.radius*(.35+.65*Math.sqrt(r/26)),l=n.x+Math.cos(a)*o,c=n.z+Math.sin(a)*o,h=new Ki(new Ji({map:this.tex.soft,color:14478312,transparent:!0,opacity:0,depthWrite:!1,rotation:r}));h.position.set(l,Be(l,c)+1.8+r%3*.7,c),i.push(h),this.scene.add(h)}this.clouds.set(n,i)}for(let[n,i]of this.clouds){let r=n.t,a=e.fogs.includes(n),o=H.steam.time-r;if(!a){for(let l of i)this.scene.remove(l),l.material.dispose();this.clouds.delete(n);continue}i.forEach((l,c)=>{l.material.opacity=.42*Math.min(1,o*2.2)*Math.min(1,r/1.8),l.scale.setScalar((7.5+c%4)*Math.min(1,.4+o*1.4)),l.material.rotation=c+t*.12*(c%2?1:-1)})}}syncCover(e){this.falling=[];let t=new Set(e.world.obstacles.map(n=>n.id));for(let n of this.cover.keys())t.has(n)!==!this.down.has(n)&&(this.pose(n,0,0,0,0,0,t.has(n)?1:0),t.has(n)?this.down.delete(n):this.down.add(n))}litter;nature(e,t){let n=this.tex,i=rn(t.world.seed+5),r=k=>e.filter(Z=>Z.kind===k),a=wn,o=this.real,l=Rt(a(n.pine,{side:Ot,forceSinglePass:!0}),{keep:3.6,edge:!0}),c=Rt(a(n.moss,{side:Ot,forceSinglePass:!0}),{keep:3,edge:!0}),h=Rt(a(n.leafA,{alphaTest:.5,side:Ot,forceSinglePass:!0}),{leaf:!0}),d=Rt(a(n.leafB,{alphaTest:.5,side:Ot,forceSinglePass:!0}),{leaf:!0}),u=(k,Z,K)=>{let ce=k.attributes.uv;for(let ue=0;ue<ce.count;ue++)ce.setXY(ue,ce.getX(ue)*Z,ce.getY(ue)*K);return k},g=o?[((k,Z)=>{let K=k.attributes.position;for(let ce=0;ce<K.count;ce++){let ue=K.getX(ce),fe=K.getY(ce),xe=K.getZ(ce),Ie=Math.atan2(xe,ue),He=1+Z*(Math.sin(Ie*5+fe*.7)*.5+Math.sin(Ie*9-fe*1.1)*.35)+Math.max(0,1.6-fe)*.2*Math.max(0,Math.sin(Ie*4));K.setX(ce,ue*He),K.setZ(ce,xe*He)}return k.computeVertexNormals(),k})(u(new pn(.3,1.1,18,20,24,!0),2,5).translate(0,9,0),.07)]:[u(new pn(.35,1,18,8,1),2,5).translate(0,9,0),u(new pn(1,1.7,.9,8,1),2,.4).translate(0,.3,0)];for(let k=0;k<7;k++)g.push(Xn(.12,.12,1.6).rotateX(-.35).translate(0,0,1.2).rotateY(k*2.4).translate(0,2.4+k*.75,0));let v=[];if(o)for(let k=0;k<13;k++){let Z=k/12,K=4.4*(1-Z)**.85+.7,ce=5.6+k*1.02,ue=Math.round(9-Z*3);for(let fe=0;fe<ue;fe++){let xe=K*(.8+i()*.35);v.push(yu(new sn(xe*.85,xe,1,2).translate(0,-xe/2,0).rotateX(Math.PI/2-.42-i()*.3-(1-Z)*.12).rotateZ((i()-.5)*.3).rotateY(fe/ue*6.283+k*1.7+i()*.4).translate(0,ce+i()*.5,0),0,ce-2.2,0))}}else for(let k=0;k<8;k++){let Z=k/7,K=4.6*(1-Z)+.7;v.push(u(new pn(K*.12,K,3.4-Z,9,1,!0),Math.max(2,Math.round(5-Z*3)),1).rotateY(k*1.3).rotateX((i()-.5)*.12).translate(0,6.6+k*1.75,0))}let p=k=>Ni(k.map(Z=>Z.index?Z.toNonIndexed():Z)),m=p(g),b=p(v),M=(k,Z)=>({x:k.x,y:Be(k.x,k.z)-.5,z:k.z,ry:k.rot,s:[k.r,Z,k.r],id:k.id}),_=[];for(let k=0;k<250;k++){let Z=i()*6.28,K=Oe+6+i()*7,ce=Math.cos(Z)*K,ue=Math.sin(Z)*K;Math.hypot(ce-t.world.gate.x*1.08,ue-t.world.gate.z*1.08)>15&&_.push({kind:"pine",x:ce,z:ue,r:.8+i()*.5,h:18+i()*9,rot:i()*6,id:-1})}let A=[...r("pine"),..._],S=()=>[16777215,14215376,11849664,15130808][Math.floor(i()*4)];this.instanced(m,l,A.map(k=>M(k,k.h/18))),this.instanced(b,h,A.map(k=>({...M(k,k.h/18),s:[.6+k.r*.25,k.h/18,.6+k.r*.25],c:S()})));for(let k=0;k<2;k++){let Z=rn(60+k),K=[],ce=[],ue=(xe,Ie,He,It,Mt)=>{let At=[xe.clone()],yt=xe.clone(),an=Ie.clone();for(let ht=0;ht<5;ht++)an.add(new U((Z()-.5)*.8,(Z()-.35)*.5,(Z()-.5)*.8)).normalize(),yt.addScaledVector(an,He/5),At.push(yt.clone());let Jt=new ji(new Ri(At),o?16:8,1,o?12:6),rt=Jt.attributes.position,ut=Jt.attributes.normal;for(let ht=0;ht<rt.count;ht++){let X=Math.floor(ht/(o?13:7))/(o?16:8),We=It*(1-X*.7)*(o?.88+vt(ht*.37,He*9)*.3:1);rt.setXYZ(ht,rt.getX(ht)-ut.getX(ht)*(1-We),rt.getY(ht)-ut.getY(ht)*(1-We),rt.getZ(ht)-ut.getZ(ht)*(1-We))}if(K.push(u(Jt,He/3,It*2.2+.3)),Mt>0)for(let ht=0;ht<3;ht++){let X=At[2+ht];ue(X,new U(Math.cos(ht*2.2+k*2+Z()),.35+Z()*.4,Math.sin(ht*2.2+k*2+Z())).normalize(),He*.62,It*.45,Mt-1)}else for(let ht=0;ht<2;ht++){let X=At[3+ht*2]??At[5];if(o)for(let We=0;We<9;We++){let zt=1.3+Z()*1.1,Nt=X.x+(Z()-.5)*2.2,ve=X.y+(Z()-.4)*1.3,Bt=X.z+(Z()-.5)*2.2;ce.push(yu(new sn(zt,zt).rotateX(-.5-Z()*1.6).rotateY(Z()*6.28).translate(Nt,ve,Bt),X.x,X.y-.9,X.z))}else ce.push(new Pa(1.5+Z()*.8,1.7,7,1,!0).rotateY(Z()*6).translate(X.x,X.y-.2,X.z))}};ue(new U(0,-.4,0),new U((k-.5)*.3,1,.1).normalize(),7.5,1.05,2);for(let xe=0;xe<6;xe++){let Ie=xe*1.05+Z()*.4;K.push(u(new ji(new Ri([new U(0,1.1,0),new U(Math.cos(Ie)*1.2,.45,Math.sin(Ie)*1.2),new U(Math.cos(Ie+.3)*2.6,.05,Math.sin(Ie+.3)*2.6),new U(Math.cos(Ie)*3.6,-.5,Math.sin(Ie)*3.6)]),o?12:6,.3,o?9:5),1.4,.7))}let fe=r("moss").filter((xe,Ie)=>Ie%2===k).map(xe=>M(xe,1));fe.forEach(xe=>{let Ie=xe.s[0]/1.25;xe.s=[Ie,Ie,Ie],xe.y+=.2}),this.instanced(p(K),c,fe),this.instanced(p(ce),d,fe.map(xe=>({...xe,c:S()})))}let x=Rt(wn(n.stone,{vertexColors:!0}),{keep:4.5}),y=Rt(wn(n.brick,{vertexColors:!0}),{keep:3.8}),C=k=>{let Z=k.attributes.normal,K=k.attributes.position,ce=new Float32Array(Z.count*3);for(let ue=0;ue<Z.count;ue++){let fe=Z.getY(ue),xe=o?Li.smoothstep(fe+(vt(K.getX(ue)*5+30,K.getZ(ue)*5+30)-.5)*.7,.35,.85):+(fe>.55),Ie=[.9-.28*xe,.93+.02*xe,.88-.48*xe],He=.55+Math.min(.45,Math.max(0,K.getY(ue)+.2)*.5);ce.set(Ie.map(It=>It*He),ue*3)}return k.setAttribute("color",new Ut(ce,3)),k},P=(k,Z=1)=>{let K=rn(k),ce=[];for(let ue=0;ue<6;ue++){let fe=ue?.45+K()*.5:1.15,xe=ue*1.26+K(),Ie=ue?.62:0,He=ue?fe*(.9+K()*.5):1.75;ce.push(Xn(fe*1.25,He,fe*1.15,B*Z).rotateX((K()-.5)*.35).rotateZ((K()-.5)*.35).rotateY(K()*3).translate(Math.cos(xe)*Ie,He*.38,Math.sin(xe)*Ie))}return C(p(ce))},B=.3;for(let k=0;k<3;k++){let Z=o?C(ho(80+k,.35,.1,.34,10).scale(1.05,1.02,1.05).translate(0,.42,0)):P(80+k,1.8),K=(ue,fe)=>({x:ue.x,y:Be(ue.x,ue.z)-.4,z:ue.z,ry:ue.rot,s:[ue.r,fe,ue.r],id:ue.id});this.instanced(Z,x,e.filter((ue,fe)=>(ue.kind==="rock"||ue.kind==="low")&&fe%3===k).map(ue=>K(ue,(ue.h+.3)/1.45)));let ce=[];for(let ue=0;ue<290;ue++){let fe=(i()*2-1)*Oe,xe=(i()*2-1)*Oe,Ie=.12+i()*.3;ce.push({x:fe,y:Be(fe,xe),z:xe,ry:i()*6,s:[Ie,Ie,Ie]})}this.instanced(o?C(ho(70+k,.35,0,.34,3)):Z,x,ce,!1)}for(let k=0;k<2;k++){let Z=rn(90+k),K=[];for(let ce=0;ce<6;ce++){let ue=1.9-ce*.12;K.push(Xn(ue+Z()*.3,.24,ue+Z()*.3,.7).rotateY(Z()*.7).scale(1,.95,1).translate((Z()-.5)*.35,.08+ce*.19,(Z()-.5)*.35))}this.instanced(C(o?ho(95+k,.8,.26,.42,10).scale(.98,.56,.98).translate(0,.55,0):p(K)),x,r("cliff").filter((ce,ue)=>ue%2===k).map(ce=>({x:ce.x,y:Be(ce.x,ce.z)-2,z:ce.z,ry:ce.rot,s:[ce.r,ce.h+1.4,ce.r]})))}let G=[];if(o)for(let k=0;k<6;k++)for(let Z=-1;Z<=1;Z++)G.push(Xn(.62+i()*.08,.165,.74+i()*.16,.45).rotateY((i()-.5)*.1).translate(Z*.46+(k%2-.5)*.2,.083+k*.166,(i()-.5)*.08));this.instanced(C(o?p(G):Xn(1.36,1,.8,.55).translate(0,.5,0)),y,r("wall").map(k=>({x:k.x,y:Be(k.x,k.z)-1.2,z:k.z,ry:k.rot,s:[1,k.h+.9,1],id:k.id}))),this.instanced(u(new pn(.62,.62,1.3,o?24:9),2,.5).rotateZ(Math.PI/2),c,r("log").map(k=>({x:k.x,y:Be(k.x,k.z)+.4,z:k.z,ry:k.rot,s:[1.15,1,1],id:k.id})));let O=(k,Z,K,ce=0)=>{let ue=[];for(let Ie=0;Ie<K;Ie++)ue.push(new sn(k,Z).translate(0,Z/2,0).rotateX(ce).rotateY(Ie/K*(ce?6.283:Math.PI)));let fe=p(ue),xe=fe.attributes.normal;for(let Ie=0;Ie<xe.count;Ie++)xe.setXYZ(Ie,0,1,0);return fe},W={alphaTest:.5,side:Ot,forceSinglePass:!0},w=[],z=[];for(let k=0;k<(o?mt.lite?16e3:33e3:mt.lite?14e3:2e4);k++){let Z=(i()*2-1)*Oe,K=(i()*2-1)*Oe;if(Math.hypot(Z,K)>Oe)continue;let ce=t.world.roadDist(Z,K),ue=vt(Z*.16,K*.16);if(ce<1.8+ue*2||ue<.35||t.world.clearings.some(xe=>Math.hypot(Z-xe.x,K-xe.z)<xe.r*.6)&&i()<.75)continue;let fe=.6+i()*.7;(i()<.13?z:w).push({x:Z,y:Be(Z,K)-.05,z:K,ry:i()*6,s:[fe,fe*(.7+i()*.5),fe],c:S()})}for(let k of t.world.ferns)for(let Z=0;Z<34;Z++){let K=i()*6.28,ce=Math.sqrt(i())*k.r,ue=k.x+Math.cos(K)*ce,fe=k.z+Math.sin(K)*ce,xe=1.5+i()*.7;z.push({x:ue,y:Be(ue,fe)-.05,z:fe,ry:i()*6,s:[xe,xe*1.1,xe],c:o?new Ae().setHSL(.24+i()*.06,.32,.36+i()*.16).getHex():10272904})}this.instanced(O(.9,.75,2),Rt(a(n.grass,W),{ground:!0,flat:!0}),w,!1);let I=()=>{let k=[];for(let Z=0;Z<9;Z++){let K=new sn(.46,1.15,2,5).translate(0,.575,0),ce=K.attributes.position;for(let fe=0;fe<ce.count;fe++){let xe=ce.getY(fe)/1.15,Ie=.35+xe*1.25,He=xe*1.05;ce.setXYZ(fe,ce.getX(fe),Math.cos(Ie*.75)*He-Math.abs(ce.getX(fe))*.35,Math.sin(Ie*.75)*He)}K.computeVertexNormals();let ue=K.attributes.normal;for(let fe=0;fe<ue.count;fe++){let xe=ue.getX(fe)*.6,Ie=ue.getZ(fe)*.6;ue.setXYZ(fe,xe,1,Ie)}K.normalizeNormals(),k.push(K.scale(1,.85+Z%3*.15,1).rotateY(Z/9*6.283+Z%2*.2))}return p(k)};if(this.instanced(o?I():O(.7,1.1,6,.75),Rt(a(n.fern,W),{ground:!0,flat:!0}),z,!1),o){let k=[],Z=[];for(let K=0;K<(mt.lite?5e3:11500);K++){let ce=(i()*2-1)*Oe,ue=(i()*2-1)*Oe;if(Math.hypot(ce,ue)>Oe||t.world.roadDist(ce,ue)<2.2&&i()<.7)continue;let fe=1.3+i()*1.2;i()<.8?k.push({x:ce,y:Be(ce,ue)+.06,z:ue,ry:i()*6,s:[fe,1,fe],c:S()}):Z.push({x:ce,y:Be(ce,ue)+.05,z:ue,ry:i()*6,s:[.5+i(),.6+i()*.8,.6+i()*.8]})}this.instanced(new sn(1,1).rotateX(-Math.PI/2+.12),Rt(a(this.litter??=tp(),W),{ground:!0,flat:!0}),k,!1),this.instanced(new pn(.03,.05,1.3,5).rotateZ(Math.PI/2),Rt(a(n.pine),{ground:!0}),Z,!1)}let D=[];for(let k of e)if(k.kind==="rock"||k.kind==="pine"||k.kind==="moss"){let Z=Math.round(6+k.r*5);for(let K=0;K<Z;K++){let ce=K/Z*6.28+i()*.3,ue=k.r*(k.kind==="rock"?1.1:1.25)+.25,fe=k.x+Math.cos(ce)*ue,xe=k.z+Math.sin(ce)*ue,Ie=.75+i()*.5;D.push({x:fe,y:Be(fe,xe)-.05,z:xe,ry:i()*6,s:[Ie,Ie,Ie],c:15269824,id:k.id})}}this.instanced(O(.9,.75,2),Rt(a(n.grass,{...W,emissiveMap:n.grass,emissive:6978128}),{ground:!0,flat:!0}),D,!1);let N=[],Y=[],te=[],ne=new Ae,Se=(k,Z)=>Gc(k,Z,"accent",ne).getHex(),J=(k,Z,K)=>{let ce=3+Math.floor(i()*4),ue=Be(k,Z),fe=Se(k,Z);for(let xe=0;xe<ce;xe++){let Ie=i()*6.28,He=i()*1.1*K,It=k+Math.cos(Ie)*He,Mt=Z+Math.sin(Ie)*He,At=(.13+i()*.2)*K,yt=At*(1.5+i()*2.5),an=Be(It,Mt);N.push({x:It,y:an+yt,z:Mt,ry:Ie,s:[At*1.7,At*.9,At*1.7],c:fe},{x:It,y:an+yt+At*.6,z:Mt,ry:Ie,s:[At,At*.7,At],c:fe}),Y.push({x:It,y:an+yt/2,z:Mt,ry:Ie,s:[At*.4,yt,At*.4]})}te.push({x:k,y:ue+.9,z:Z,ry:0,s:[5.5*K,1,5.5*K],c:fe})};for(let k of e)if(k.kind==="moss"&&i()<.8||k.kind==="log"&&i()<.12||k.kind==="rock"&&i()<.45||k.kind==="pine"&&i()<.16){let Z=i()*6.28,K=k.r+.9;J(k.x+Math.cos(Z)*K,k.z+Math.sin(Z)*K,.8+i()*.5)}for(let k of t.world.ferns)J(k.x,k.z,1);this.instanced(o?new Hn(.55,16,8,0,6.2832,0,1.75):new bt(1,1,1),Tu(new et({color:new Ae(2.4,2.4,2.4).multiplyScalar(o?.7:1)})),o?N.filter((k,Z)=>Z%2===0):N,!1),this.instanced(o?new pn(.4,.6,1,10):new bt(1,1,1),Rt(new Zn({color:10135696})),Y,!1),this.instanced(new sn(1,1).rotateX(-Math.PI/2),Tu(new et({map:n.soft,transparent:!0,opacity:.42,depthWrite:!1,blending:Zt})),te,!1);let me=(k,Z,K,ce)=>{let ue=new Ne(new sn(K,30),new et({map:n.shaft,color:Gc(k,Z,"mist").lerp(new Ae(16773832),.45),transparent:!0,opacity:ce,depthWrite:!1,side:Ot,forceSinglePass:!0,blending:Zt,fog:!1}));ue.position.set(k,Be(k,Z)+12,Z),ue.rotation.z=.5,ue.userData.o=ce,this.shafts.push(ue),this.land.add(ue)};for(let k of t.world.clearings)for(let Z=0;Z<4;Z++)me(k.x+(i()-.5)*k.r*2,k.z+(i()-.5)*k.r*2,2.5+i()*4,.2);for(let k=0;k<100;k++){let Z=i()*6.28,K=Math.sqrt(i())*Oe*.92;me(Math.cos(Z)*K,Math.sin(Z)*K,1.5+i()*3.5,.15)}}stalker(){this.hunter=new qc(this.tex.glow),this.hunter.root.visible=!1,this.scene.add(this.hunter.root);let e=(n,i,r)=>{let a=new Ne(n.rotateX(-Math.PI/2),new et({color:i,transparent:!0,opacity:r,depthTest:!1,depthWrite:!1,blending:Zt,fog:!1}));return a.renderOrder=6,a};for(let n=0;n<8;n++){let i=new Xe;i.add(e(new Ur(.94,1,this.real?64:16),16730658,.95),e(new Nr(.94,this.real?64:16),16726556,.3)),i.visible=!1,this.marks.push(i),this.scene.add(i)}let t=new Ft;t.setAttribute("position",new st([0,0,-.3,0,0,.35,-1,.45,.1,0,0,-.3,1,.45,.1,0,0,.35],3)),this.birds=new Vn(t,new et({color:329738,side:Ot,forceSinglePass:!0}),26),this.birds.frustumCulled=!1,this.birds.visible=!1,this.scene.add(this.birds)}drawStalker(e,t,n){let i=e.hunter,r=this.hunter,a=Be(i.x,i.z),o=i.state==="dead",l=i.state==="leave"?i.t*5:0;r.root.visible=!this.title&&(i.here||i.state==="leave"&&i.t<2||o&&i.t<3),r.root.scale.setScalar(o?Math.max(.01,1-i.t/3):1),o&&i.t<3&&this.fx.add(i.x,a+3,i.z,Math.random()<.5?16765514:16734762,{n:4,speed:7,up:5,life:1,size:.3,spread:1.6}),r.root.position.set(i.x,a+l,i.z),r.root.rotation.y=i.yaw,r.root.visible&&(r.pose(i.state,Math.min(1,i.charge),i.state==="hunt"||i.state==="search",n,t),Math.random()<.7&&this.fx.add(i.x,a+.4+l,i.z,10465472,{speed:1.5,up:.8,life:1.3,size:.4,spread:2.4})),this.cone(e,{id:-1,x:i.x,z:i.z,yaw:i.yaw,sense:i.state==="hunt"?1:i.sense,warm:!1},!this.title&&(i.state==="search"||i.state==="hunt"),i.sight(),H.hunter.halfAngle,i.state==="hunt"?.4:1.2),this.marks.forEach((h,d)=>{let u=i.marks[d];if(h.visible=!!u,!u)return;let f=1-Math.min(1,u.t/H.hunter.fuse);h.position.set(u.x,Be(u.x,u.z)+.5,u.z),h.scale.setScalar(H.hunter.blast),h.children[1].scale.set(f,1,f)}),this.fall(t),this.illusions(e,n),this.flyShards(t),this.guide(e,t,n),this.gunArc(e),this.sky.intensity=1.35*(1-.4*(this.title?0:i.dread)),this.sun.intensity=2.4*(1-.45*(this.title?0:i.dread));let c=this.flock;if(this.birds.visible=(c.t+=t)<6,this.birds.visible){for(let h=0;h<26;h++){let d=Math.max(0,c.t-h*.04)*(9+h%5),u=c.a+Math.sin(h*7)*.5,f=c.x+Math.sin(h*12.9)*9+je(u)*d,g=c.z+Math.cos(h*4.7)*9+Qe(u)*d,v=Math.sin(n*22+h*2),p=.5+h%4*.1;this.birds.setMatrixAt(h,er.compose(Vt.set(f,Be(f,g)+6+d*.32,g),Ts.setFromEuler(Yc.set(0,u,0)),yo.set(p,p*v*1.8,p)))}this.birds.instanceMatrix.needsUpdate=!0}}fireflies(){this.flies=new Vn(this.real?new ni(.5,1):new bt(1,1,1),new et({color:new Ae(3,3,3)}),130),this.flies.frustumCulled=!1;for(let t=0;t<130;t++)this.fly.push({x:999,z:999,y:0,s:Math.random()*100}),this.flies.setColorAt(t,ws.setHex(16762954));this.scene.add(this.flies)}gateway(e){let t=Math.atan2(-e.x,-e.z),n=new Xe,i=Rt(wn(this.tex.brick)),r=(p,m,b,M,_,A,S=i)=>{let x=new Ne(Xn(p,m,b,.55),S);return x.position.set(M,_,A),x.castShadow=!0,n.add(x),x};r(1.8,7,1.8,-4.6,3,0),r(1.8,7,1.8,4.6,3,0),r(12,1.2,1.6,0,6.9,0),r(9,.9,1.3,0,7.9,0,Rt(wn(this.tex.wood)));let a=new et({color:16730658}),o=new et({color:16761677}),l=(p,m,b,M,_)=>{for(let[S,x]of[[.7,.75],[.95,.45]]){let y=new Ne(this.real?new Hn(.5,18,12).scale(1.05*_,.85*_,1.05*_):new bt(S*_,x*_,S*_),a);y.position.set(m,b,M),p.add(y)}let A=new Ne(new bt(.3*_,.2*_,.3*_),o);A.position.set(m,b-.5*_,M),p.add(A)};this.gateGlow=new Xe;for(let p=0;p<5;p++)l(this.gateGlow,-3+p*1.5,5.6-Math.sin((p+.5)/5*Math.PI)*.4,0,.9);n.add(this.gateGlow),this.beacon=new Ne(new sn(9,60).translate(0,26,0),new et({map:this.tex.shaft,transparent:!0,depthWrite:!1,side:Ot,forceSinglePass:!0,blending:Zt,fog:!1})),this.beacon.position.set(e.x,Be(e.x,e.z),e.z),this.land.add(this.beacon),n.position.set(e.x,Be(e.x,e.z)-.5,e.z),n.rotation.y=t,this.land.add(n);let c=new Xe,h=rn(12),d=p=>new et({color:p,fog:!1}),u=[3425087,4143670,4861740,3099204].map(d),f=[5908e3,2575173,3487802].map(d),g=d(14256700),v=d(13187612);for(let p=0;p<46;p++){let m=Math.floor(p/8),b=(h()-.5)*(30-m*4),M=3+h()*3.5,_=3+h()*2.5,A=m*4+h()*1.5,S=-m*1.6+h()*2,x=(y,C,P,B,G,O,W)=>{let w=new Ne(new bt(y,C,P),W);w.position.set(B,G,O),w.rotation.z=(h()-.5)*.07,c.add(w)};x(M,_,4,b,A+_/2,S,u[p%4]),x(M+1.1,.7,5,b,A+_+.2,S,f[p%3]),x(.6,.9,.1,b-M*.22,A+_*.55,S+2.05,g),p%2&&x(.6,.9,.1,b+M*.2,A+_*.5,S+2.05,g),p%3===0&&x(.7,.7,.7,b+M*.5,A+_*.7,S+2.4,v),p%5===0&&x(.6,2.4,.15,b-M*.52,A+_*.5,S+2.3,f[0])}c.position.set(e.x*1.5,2,e.z*1.5),c.rotation.y=t,this.land.add(c)}edge=new et({color:8386303});homestead(){let e=this.camp,t=Rt(wn(this.tex.wood)),n=Rt(wn(this.tex.metal)),i=Rt(wn(this.tex.dark)),r=new et({color:new Ae(16757850).multiplyScalar(1.4)}),a=new et({color:8386303}),o=(l,c,h,d,u,f,g,v=0,p=0)=>{let m=qe.x+u,b=qe.z+g,M=new Ne(Xn(c,h,d,.6),l);return M.position.set(m,Be(m,b)+f,b),M.rotation.set(0,v,p),M.castShadow=M.receiveShadow=!0,e.add(M),M};for(let l of[-2.6,3.6])o(t,.3,3.6,.3,-7.2,1.6,l),o(t,.3,4.4,.3,-10.4,2,l);o(n,4.4,.14,7.4,-8.8,3.9,.5,0,-.22),o(t,.2,3,6.4,-10.4,1.7,.5),o(i,1.3,.2,4.6,-9.3,1.2,.6);for(let l of[-1.4,2.6])o(n,1,1.2,.3,-9.3,.5,l);for(let l=0;l<6;l++)o(l%2?r:a,.08,.5,.3,-10.25,2.4+l%3*.35,-1.6+l*.85);for(let l=0;l<4;l++)o([n,i,r,n][l],.5,.35,.5,-9.3,1.5,-1+l*1.1,l*.7);o(t,1.6,1.2,1.6,9.2,.5,-2.6,.3),o(t,1.2,1,1.2,9.5,1.6,-2.8,.8),o(n,1.4,1,1.4,10.6,.4,-1.4,1.1);for(let l=0;l<3;l++){let c=new Ne(new Hs(.75,.32,10,20),i);c.rotation.x=Math.PI/2,c.position.set(qe.x+8.2,Be(qe.x+8.2,qe.z-.6)+.35+l*.6,qe.z-.6),c.castShadow=!0,e.add(c)}o(n,.4,5.4,.4,10.8,2.4,-3.4),o(n,4.2,.3,.3,9,5,-3.4);for(let[l,c]of[[-6.2,-5.4],[6.2,-5.4],[-6.2,6],[6.2,6]]){o(t,.22,4.4,.22,l,2,c);let h=o(r,.55,.65,.55,l,4.4,c);h.castShadow=!1;let d=this.glow(16752714,5);d.position.copy(h.position),e.add(d)}for(let l=0;l<44;l++){let c=l/44*Math.PI*2,h=o(l%4?this.edge:r,.5,.07,.12,Math.cos(c)*qe.r,.12,Math.sin(c)*qe.r,-c+Math.PI/2);h.castShadow=!1}this.land.add(e)}tools(){let e=(n,i=.8)=>new et({color:n,transparent:!0,opacity:i,blending:Zt,depthWrite:!1});this.net=new Xe;let t=new Ne(new Hn(H.net.range*.85,10,6,0,Math.PI,.5,1.5),new et({color:8386303,wireframe:!0,transparent:!0,opacity:.34,blending:Zt,depthWrite:!1}));t.rotation.y=Math.PI,this.net.add(t);for(let n=0;n<26;n++){let i=(n/25-.5)*H.net.halfAngle*2,r=new Ne(new bt(.3,.06,.08),e(8386303));r.position.set(je(i)*H.net.range*.86,.1,Qe(i)*H.net.range*.86),r.rotation.y=i,this.net.add(r)}this.scene.add(this.net),this.orb=this.fireball(.62),this.scene.add(this.orb),this.ring=new Xe;for(let n=0;n<72;n++){let i=n/72*Math.PI*2-Math.PI,r=Math.abs(i)<H.net.gold,a=new Ne(new bt(.4,r?.14:.05,r?.5:.07),e(r?16765514:8386303,r?.95:.35));a.position.set(je(i)*H.net.orbitRadius,0,Qe(i)*H.net.orbitRadius),a.rotation.y=i,a.userData.gold=r,this.ring.add(a)}this.scene.add(this.ring),this.cue=new Xe;for(let n=0;n<40;n++){let i=n/40*Math.PI*2,r=new Ne(new bt(.17,.12,.1),e(16777215));r.position.set(Math.cos(i),0,Math.sin(i)),r.rotation.y=-i+Math.PI/2,this.cue.add(r)}this.scene.add(this.cue),this.lane=new Ne(new sn(1,1).rotateX(-Math.PI/2).translate(0,0,-.5),new et({color:16754222,transparent:!0,opacity:.2,depthTest:!1,depthWrite:!1,blending:Zt})),this.scene.add(this.lane),this.grip=new Xe;for(let n=0;n<36;n++){let i=n/36*Math.PI*2,r=new Ne(new bt(.5,.22,.3),e(16777215));r.position.set(Math.cos(i)*3.4,0,Math.sin(i)*3.4),r.rotation.y=-i+Math.PI/2,this.grip.add(r)}this.scene.add(this.grip),this.arrow=new Xe;for(let n=0;n<9;n++){let i=new Ne(new bt(.22-n*.012,.05,.7),e(16777215,.9-n*.08));i.position.z=-1.2-n*1.15,this.arrow.add(i)}for(let n of[-1,1]){let i=new Ne(new bt(.2,.05,1.1),e(16777215));i.position.set(n*.35,0,-11.2),i.rotation.y=n*.75,this.arrow.add(i)}this.scene.add(this.arrow)}ward(e){let t=new Xe,n=(i,r=!1)=>new et({color:e,transparent:!0,opacity:i,wireframe:r,depthWrite:!1,side:Ot,forceSinglePass:!0,blending:Zt});t.add(new Ne(new ni(2.3,2),n(.16,!1)));for(let[i,r,a]of[[2.7,16,-.9],[2.4,11,.7]]){let o=new Xe;for(let l=0;l<r;l++){let c=l/r*Math.PI*2,h=l%3===0,d=new Ne(new bt(h?.16:.5,h?.8:.14,.08),n(.95));d.position.set(Math.cos(c)*i,a+l%2*.12,Math.sin(c)*i),d.rotation.y=-c+Math.PI/2,o.add(d)}t.add(o)}return t}arc=[];gunArc(e){let t=e.car,n=!this.title&&!e.safe&&H.gun.arc<3,i=Et(t.aim-t.yaw),r=16,a=5,o=19;if(!this.arc.length)for(let l=0;l<2;l++){let c=new Ft,h=[],d=[];for(let f=0;f<=r;f++){let g=Math.sin(Math.min(1,f/3)*1.57)*(1-f/r);d.push(g,g,g,g,g,g),f<r&&h.push(f*2,f*2+1,f*2+2,f*2+1,f*2+3,f*2+2)}c.setAttribute("position",new Ut(new Float32Array((r+1)*6),3)),c.setAttribute("color",new st(d,3)),c.setIndex(h);let u=new Ne(c,new et({color:16769704,vertexColors:!0,transparent:!0,depthWrite:!1,side:Ot,forceSinglePass:!0,blending:Zt,fog:!1}));u.frustumCulled=!1,this.arc.push(u),this.scene.add(u)}this.arc.forEach((l,c)=>{let h=c?1:-1,d=Math.abs(i)>H.gun.arc;if(l.visible=n,!n)return;l.material.opacity=d?Math.sign(i)===h?1:.35:.26;let u=t.yaw+h*H.gun.arc,f=d&&Math.sign(i)===h?.24:.09,g=l.geometry.attributes.position;for(let v=0;v<=r;v++){let p=a+(o-a)*v/r,m=t.x+je(u)*p,b=t.z+Qe(u)*p;for(let M of[0,1]){let _=m+Qe(u)*(M*2-1)*f,A=b-je(u)*(M*2-1)*f;g.setXYZ(v*2+M,_,Be(_,A)+.25,A)}}g.needsUpdate=!0})}ram=new Xe;hot=new et({color:16734748});arcs=[];arcT=0;buildRam(){let e=(i,r,a,o,l)=>{let c=new Ne(new bt(i,r,.24),this.hot);c.position.set(a,o,l),this.ram.add(c)};e(2.66,.24,0,.12,-4.42),e(2.16,.14,0,.86,-4.38);for(let i of[-1.02,-.5,.5,1.02])e(.15,.84,i,.47,-4.38);for(let i of[-1.1,1.1])for(let r=0;r<6;r++)e(.2,.12,i,1.16+r*.02,-4.02+r*.32);e(2.2,.12,0,1.12,-4.1);let t=new et({color:13626111,side:Ot,forceSinglePass:!0,transparent:!0,depthWrite:!1,blending:Zt});for(let i=0;i<3;i++){let r=new Ft;r.setAttribute("position",new Ut(new Float32Array(48),3));let a=[];for(let l=0;l<7;l++)a.push(l*2,l*2+1,l*2+2,l*2+1,l*2+3,l*2+2);r.setIndex(a);let o=new Ne(r,t);o.frustumCulled=!1,this.arcs.push(o),this.ram.add(o)}let n=this.glow(16734748,4.2);n.position.set(0,.5,-4.7),n.material.opacity=.45,this.ram.add(n),this.ram.visible=!1,this.car.body.add(this.ram)}heat(e,t,n){if(this.ram.visible=e>0,e<=0)return;let i=Math.min(1,e/5);this.hot.color.setHex(5903880).lerp(ws.setHex(16732688),i).multiplyScalar(1+(1.5+.35*Math.sin(t*9))*i),!((this.arcT-=n)>0)&&(this.arcT=.05,this.arcs.forEach((r,a)=>{if(r.visible=Math.random()<.25+.6*i,!r.visible)return;let o=r.geometry.attributes.position,l=-1.25+Math.random()*.9,c=.35+Math.random()*.9,h=a%2?1.2:.5,d=.4+Math.random()*1.1;for(let u=0;u<8;u++){let f=u/7,g=u===0||u===7,v=l+(c-l)*f+(g?0:(Math.random()-.5)*.22),p=h+(g?0:(Math.random()-.3)*.35),m=-4.52-Math.sin(f*Math.PI)*d+(g?0:(Math.random()-.5)*.3);o.setXYZ(u*2,v,p,m-.1),o.setXYZ(u*2+1,v,p+.06,m+.1)}o.needsUpdate=!0}))}shards=[];shardGeo=new Nr(.75,3);waveGeo=new Ur(.86,1,48).rotateX(-Math.PI/2);shatter(e,t,n,i){let r=(a,o,l,c)=>{let h=new Ne(a,new et({color:o,transparent:!0,opacity:l,side:Ot,forceSinglePass:!0,depthWrite:!1,fog:!1}));return h.position.set(e,t,n),this.scene.add(h),this.shards.push({o:h,v:c,t:0}),h};for(let a=0;a<30;a++){let o=a*2.4,l=1-2*(a+.5)/30,c=Math.sqrt(1-l*l),h=new U(Math.cos(o)*c,l,Math.sin(o)*c),d=r(this.shardGeo,a%3?i:16777215,.9,h.clone().multiplyScalar(9+a%5*1.6).add(new U(0,4,0)));d.position.addScaledVector(h,2.3),d.lookAt(e,t,n),d.scale.setScalar(.7+a%4*.2)}r(this.waveGeo,15267071,1,new U).name="wave"}flyShards(e){for(let t of this.shards){t.t+=e;let n=t.t/.95;if(t.o.material.opacity=Math.max(0,1-n*n),t.o.name==="wave"){t.o.scale.setScalar(2+t.t*14);continue}t.v.y-=16*e,t.o.position.addScaledVector(t.v,e),t.o.rotation.x+=e*9,t.o.rotation.z+=e*6}this.shards=this.shards.filter(t=>t.t<.95?!0:(this.scene.remove(t.o),t.o.material.dispose(),!1))}guides=[];guideT=0;beacon;guide(e,t,n){let i=!this.title&&(e.gateOpen||e.modules.has("core")&&!e.hunter.here),r=e.gateOpen?16765514:16734762,a=e.car;if(!this.guides.length)for(let l=0;l<9;l++){let c=this.glow(16777215,3);c.material.fog=!1,c.material.depthTest=!1,this.scene.add(c),this.guides.push(c)}if((this.guideT-=t)<=0){this.guideT=.3;let l=[];if(i){let{steps:c,length:h}=e.world.toGate(a.x,a.z),d=h,u=0;for(let f=1;f<c.length&&l.length<9;f++){let g=Math.hypot(c[f].x-c[f-1].x,c[f].z-c[f-1].z),v=d;d-=g,u+=g,u>5&&Math.floor(v/5)!==Math.floor(d/5)&&l.push(c[f])}}this.guides.forEach((c,h)=>{c.userData.on=h<l.length,l[h]&&c.position.set(l[h].x,Be(l[h].x,l[h].z)+1.5,l[h].z)})}this.guides.forEach((l,c)=>{l.visible=i&&l.userData.on,l.material.color.setHex(r),l.scale.setScalar(2.5+1.2*Math.max(0,Math.sin(n*5-c*.8)))});let o=!this.title&&(e.gateOpen||e.modules.has("core"));if(this.beacon.visible=o,o){let l=this.beacon,c=l.material;c.color.setHex(r),c.opacity=(e.gateOpen?.75:.4)+Math.sin(n*2)*.08,l.rotation.y=Math.atan2(this.camera.position.x-l.position.x,this.camera.position.z-l.position.z)}}nearShield(e,t,n){let i=n.mages.find(r=>r.shield&&Math.hypot(r.x-e,r.z-t)<.5);return i&&this.shields.get(i.id)}glow(e,t){let n=new Ki(new Ji({map:this.tex.glow,color:e,blending:Zt,depthWrite:!1,transparent:!0}));return n.scale.setScalar(t),n}cubes(e,t,n,i){let r=new Xe,a=rn(i);if(this.real){let o=new Ae(e[0]),l=o.b>o.r,c=new ni(t*.95,8),h=c.attributes.position,d=new U;for(let u=0;u<h.count;u++){d.fromBufferAttribute(h,u).normalize();let f=t*.95*(1+.13*Math.sin(d.x*4+i)*Math.cos(d.y*5)+.07*Math.sin(d.z*9+d.x*6));h.setXYZ(u,d.x*f,d.y*f,d.z*f),c.attributes.normal.setXYZ(u,d.x,d.y,d.z)}if(r.add(new Ne(c,l?new Wn({color:e[0],emissive:e[0],emissiveIntensity:.35,roughness:.05,metalness:.2,transparent:!0,opacity:.78}):new et({color:e[0]}))),!l)for(let u=1;u<4;u++){let f=new Ne(new Hn(t*(.95+u*.22),18,12),new et({color:e[u%e.length],transparent:!0,opacity:.24,depthWrite:!1,blending:Zt}));r.add(f)}return r}for(let o=0;o<n;o++){let l=t*(.55+a()*.5),c=new Ne(new bt(l,l,l),new et({color:e[o%e.length]}));c.position.set((a()-.5)*t*1.2,(a()-.5)*t*1.2,(a()-.5)*t*1.2),c.rotation.set(a(),a(),a()),r.add(c)}return r}fireball(e){let t=this.cubes([16760906,16747042,15880218,13183504,16738844],e*.95,22,3);return t.add(this.glow(16734748,e*8)),t}shotMesh(e){if(this.real&&e.kind==="stone"){let n=new Xe,i=new Xe,r=new Ne(ho(e.id,.2,0,.4,7),Rt(wn(this.tex.stone,{emissive:2759172})));return r.castShadow=!0,n.scale.setScalar(1.25),n.add(r),i.add(n),i}if(e.kind==="fire")return this.fireball(e.r);if(e.kind==="reflect"){let n=this.fireball(e.r*1.25);return e.perfect&&n.add(this.glow(16769658,9)),n}if(e.kind==="water"){let n=this.cubes([12577535,6076671,3112928,2054840],e.r*1.25,11,8);return n.add(this.glow(3116543,4.5)),n}if(e.kind==="stone"){let n=new Xe,i=Rt(new Zn({map:this.tex.stone,emissive:3810308})),r=rn(e.id);for(let o=0;o<7;o++){let l=o?.9+r()*.6:1.75,c=new Ne(Xn(l,l,l,.5),i);o&&c.position.set((r()-.5)*1.5,(r()-.5)*1.5,(r()-.5)*1.5),c.rotation.set(r()*3,r()*3,r()*3),c.castShadow=!0,n.add(c)}let a=new Xe;a.add(n);for(let o=0;o<6;o++){let l=new Ne(new bt(.2,.2,.2),new et({color:nn.stone.color}));l.position.set((r()-.5)*2.2,(r()-.5)*2.2,(r()-.5)*2.2),n.add(l)}return a}if(e.kind==="wind"){let i=this.real?new Vn(new sn(2.6,5),new et({map:this.tex.soft,transparent:!0,opacity:.4,depthWrite:!1,side:Ot,forceSinglePass:!0}),130):new Vn(new bt(1,1,1),new Zn({emissive:1727034,transparent:!0,opacity:.82}),130);for(let r=0;r<130;r++)i.setColorAt(r,ws.setHex([10481855,3528314,14221286,5925704,2787928][r%5]));return i.frustumCulled=!1,i}return e.kind==="shard"?this.cubes([11577488,8093556,14721068],.4,3,e.id):new Ne(new bt(.16,.16,e.perfect?2.6:1.7),new et({color:e.perfect?14264575:9436415}))}pool=new Map;take(e){let t=[e.kind,e.r,!!e.perfect,e.kind==="stone"?e.id%3:0].join(),n=this.pool.get(t)?.pop()??this.shotMesh(e.kind==="stone"?{...e,id:e.id%3+1}:e);return n.userData.pool=t,n}drop(e){let t=e.userData.pool;if(t===void 0)return this.scrap(e);this.scene.remove(e);let n=this.pool.get(t)??[];n.push(e),this.pool.set(t,n)}scrap(e){this.scene.remove(e),e.traverse(t=>{let n=t;(n.isMesh||t.isSprite)&&(n.isMesh&&n.geometry.dispose(),n.material.dispose())})}play(e,t){let n=this.fx,i=t.car;for(let r of e){let a=Be(r.x,r.z)+1.5,o="el"in r?nn[r.el].color:0;if(r.t==="shoot")this.car.turret.updateWorldMatrix(!0,!0),this.car.muzzle.getWorldPosition(Vt),n.add(Vt.x,Vt.y,Vt.z,12582143,{n:3,speed:3,life:.12,size:.16});else if(r.t==="counter")n.add(i.x,a,i.z,16765514,{n:60,speed:9,up:3,life:.7,size:.18,spread:2}),n.add(i.x,a,i.z,8386303,{n:24,speed:5,up:5,life:.6,size:.14,spread:2});else if(r.t==="ram")this.shake=r.power?1:.7,r.power&&n.add(r.x,a,r.z,16773296,{n:80,speed:20,up:6,g:10,life:.6,size:.26}),n.add(r.x,a,r.z,r.boss?Qs:16765514,{n:46,speed:13,up:5,g:14,life:.5,size:.2}),n.add(r.x,a-1,r.z,9075292,{n:34,speed:8,up:4,g:8,life:.8,size:.36,spread:2});else if(r.t==="dash")n.add(r.x,a-1,r.z,9075292,{n:22,speed:5,up:2,life:.6,size:.3,spread:2.5});else if(r.t==="throw")n.add(r.x,a,r.z,r.grade==="perfect"?16769658:16742958,{n:26,speed:8,up:2,life:.4,size:.2}),r.grade==="perfect"&&(this.shake=.25);else if(r.t==="catchFire")n.add(r.x,a,r.z,8386303,{n:18,speed:6,up:2,life:.35});else if(r.t==="smash")n.add(r.x,a,r.z,9277572,{n:46,speed:9,up:7,g:16,life:.9,size:.34,spread:1.4}),this.shake=.35;else if(r.t==="fizzle")n.add(r.x,a,r.z,r.kind==="water"?6076671:r.kind==="stone"?9277572:r.kind==="bullet"?9436415:r.kind==="shard"?11577488:16738850,{n:r.kind==="bullet"||r.kind==="shard"?4:34,speed:r.kind==="bullet"?2:8,up:4,g:10,life:.6,size:r.kind==="bullet"?.1:.26});else if(r.t==="hit")n.add(r.x,a,r.z,o,{n:Math.min(24,3+r.damage*.4),speed:4,up:3,g:8,life:.5});else if(r.t==="kill")n.add(r.x,a,r.z,o,{n:60,speed:5,up:7,g:5,life:1.3,size:.24,spread:1.6}),n.add(r.x,a,r.z,2763320,{n:40,speed:3,up:4,g:3,life:1.4,size:.28,spread:1.6});else if(r.t==="appear")n.add(r.x,a,r.z,o,{n:50,speed:4,up:4,life:.9,size:.3,spread:1.8});else if(r.t==="sneak")this.shake=r.back?.35:.2,n.add(r.x,a+.5,r.z,16765514,{n:r.back?40:18,speed:8,up:3,life:.45,size:.18});else if(r.t==="interrupt")n.add(r.x,a+1.2,r.z,16777215,{n:20,speed:5,up:2,life:.4});else if(r.t==="hurt")this.shake=.45,n.add(r.x,a,r.z,16754222,{n:16,speed:7,up:4,g:12,life:.5});else if(r.t==="overheat")this.shake=.5,n.add(i.x,a+.5,i.z,16734748,{n:50,speed:9,up:5,g:6,life:.8,size:.26});else if(r.t==="pickup")n.add(r.x,a,r.z,16765803,{n:36,speed:4,up:6,g:6,life:.9,size:.16});else if(r.t==="die")this.shake=.8,n.add(r.x,a,r.z,16742958,{n:80,speed:9,up:8,g:9,life:1.4,size:.4}),n.add(r.x,a,r.z,2236962,{n:50,speed:3,up:5,life:2.2,size:.6});else if(r.t==="windOver")this.shake=.35,n.add(r.x,a+1,r.z,10481855,{n:90,speed:14,up:4,life:.8,size:.26,spread:1.5}),n.add(r.x,a+1,r.z,16765514,{n:30,speed:9,up:3,life:.6,size:.2});else if(r.t==="windGrab")this.shake=.15,n.add(r.x,a,r.z,8386303,{n:26,speed:7,up:2,life:.4});else if(r.t==="cloak")n.add(r.x,a+1,r.z,10482943,{n:30,speed:2,up:1.5,life:.5,size:.1,spread:3});else if(r.t==="soakUp")n.add(r.x,a,r.z,9426175,{n:26,speed:4,up:3,g:6,life:.5});else if(r.t==="block"){let l=nn[r.el].color;n.add(r.x,a+1,r.z,l,{n:60,speed:12,up:3,life:.4,size:.22,spread:2}),this.shake=.7;let c=this.nearShield(r.x,r.z,t);c&&(c.userData.hit=1)}else if(r.t==="break"){let l=nn[r.el].color;this.shake=Math.max(this.shake,.9),this.shatter(r.x,a+.6,r.z,l),n.add(r.x,a+1,r.z,l,{n:90,speed:15,up:6,g:9,life:.8,size:.26,spread:2.4}),n.add(r.x,a+1,r.z,16777215,{n:40,speed:10,up:4,g:9,life:.6,size:.16,spread:2})}else if(r.t==="home")for(let[l,c]of vn.entries())for(let h=0;h<Math.min(4,r.got[c]);h++)n.add(r.x,a+2+l*.3,r.z,Gi(c),{n:16,speed:5,up:5,g:6,life:1,size:.18,spread:2});else if(r.t==="charge")n.add(i.x,a+1,i.z,14264575,{n:40,speed:7,up:4,life:.5,size:.14});else if(r.t==="rattle")n.add(r.x,a+1.6,r.z,16765803,{n:2+r.n,speed:4,up:3,g:10,life:.35,size:.11,spread:1.6});else if(r.t==="install")n.add(r.x,a+1.6,r.z,16765803,{n:34,speed:5,up:4,g:8,life:.6,size:.14,spread:1.4});else if(r.t==="omen"){let l=Math.atan2(r.x-i.x,r.z-i.z);this.flock={t:0,x:i.x+Math.sin(l)*17,z:i.z+Math.cos(l)*17,a:Math.atan2(-(i.x-r.x),-(i.z-r.z))},this.shake=.2}else if(r.t==="hunterCome")this.shake=.5,n.add(r.x,a+2,r.z,Qs,{n:60,speed:9,up:6,life:1.2,size:.3});else if(r.t==="hunterSpot")this.shake=.5,n.add(r.x,a+5,r.z,16734770,{n:40,speed:8,up:3,life:.6,size:.3});else if(r.t==="hunterStun")this.shake=.6,n.add(r.x,a+3,r.z,16765514,{n:70,speed:11,up:6,life:.9,size:.3});else if(r.t==="hunterLeave")n.add(r.x,a+2,r.z,10465472,{n:60,speed:6,up:7,life:1.5,size:.5,spread:2});else if(r.t==="blast")this.shake=Math.max(this.shake,.45),n.add(r.x,a-.6,r.z,16738858,{n:60,speed:11,up:9,g:12,life:.8,size:.4,spread:2}),n.add(r.x,a-.6,r.z,3813416,{n:30,speed:5,up:6,g:5,life:1.3,size:.5,spread:3});else if(r.t==="topple"){let l=(this.cover.get(r.id)?.length??0)>0&&!this.rocks.has(r.id);this.down.add(r.id),this.falling.push({id:r.id,x:r.x,z:r.z,t:0,tree:l,a:Math.atan2(r.x-t.hunter.x,r.z-t.hunter.z)}),this.shake=Math.max(this.shake,.3),n.add(r.x,a-.5,r.z,l?5981232:9277572,{n:40,speed:8,up:6,g:13,life:1,size:.36,spread:2.5})}else r.t==="bolt"?this.bolt(r.x,r.z,r.x2,r.z2):r.t==="bossHit"?n.add(r.x,a+2,r.z,16734762,{n:10,speed:8,up:4,life:.4,size:.2}):r.t==="bossDown"?(this.shake=1.4,n.add(r.x,a+2,r.z,16765514,{n:160,speed:20,up:10,g:9,life:1.4,size:.34,spread:2})):r.t==="cannon"?(this.shake=.9,n.add(r.x+je(i.aim)*3.5,a+.8,r.z+Qe(i.aim)*3.5,16769658,{n:50,speed:14,up:3,life:.5,size:.3})):r.t==="catchMark"?(this.shake=.3,n.add(r.x,a,r.z,8386303,{n:40,speed:9,up:5,life:.5,size:.22,spread:3})):r.t==="steam"?n.add(r.x,a,r.z,15267572,{n:60,speed:12,up:3,life:.9,size:.5}):r.t==="decoyPop"?n.add(r.x,a,r.z,5234687,{n:60,speed:9,up:4,life:.6,size:.2,spread:2}):r.t==="jump"?n.add(r.x,a-1,r.z,9075292,{n:30,speed:6,up:3,life:.6,size:.35,spread:1.6}):r.t==="respawn"&&this.focus.set(i.x,Be(i.x,i.z),i.z)}}bolt(e,t,n,i){let r=new Xe,a=14,o=new et({color:15983359}),l=new et({color:11824127,transparent:!0,opacity:.5,blending:Zt,depthWrite:!1});for(let h=0;h<2;h++){let d=new U(e,Be(e,t)+2.6,t);for(let u=1;u<=a;u++){let f=u/a,g=u===a?0:.8,v=e+(n-e)*f,p=t+(i-t)*f,m=new U(v+(Math.random()-.5)*g*2,Be(v,p)+2.6-f+(Math.random()-.5)*g*1.6,p+(Math.random()-.5)*g*2);for(let[b,M]of[[.1,o],[.42,l]]){let _=new Ne(new bt(b,b,d.distanceTo(m)),M);_.position.copy(d).lerp(m,.5),_.lookAt(m),r.add(_)}d=m}}let c=this.glow(11824127,9);c.position.set(n,Be(n,i)+1.6,i),r.add(c),this.scene.add(r),this.beams.push({o:r,t:.22}),this.shake=Math.max(this.shake,.2),this.fx.add(n,Be(n,i)+1.4,i,14264575,{n:24,speed:8,up:3,life:.4})}cone(e,t,n,i,r,a=1){let o=this.cones.get(t.id);if(!(n&&!this.title)){o&&(o.visible=!1);return}let c=30,h=7;if(!o){let v=new Ft,p=(c+1)*(h+1),m=[];v.setAttribute("position",new Ut(new Float32Array(p*3),3)),v.setAttribute("color",new Ut(new Float32Array(p*3),3));for(let b=0;b<c;b++)for(let M=0;M<h;M++){let _=b*(h+1)+M,A=_+h+1;m.push(_,A,_+1,A,A+1,_+1)}v.setIndex(m),o=new Ne(v,new et({vertexColors:!0,transparent:!0,blending:Zt,depthWrite:!1,side:Ot,forceSinglePass:!0,fog:!1})),o.frustumCulled=!1,o.renderOrder=4,this.cones.set(t.id,o),this.scene.add(o)}o.visible=!0;let d=o.geometry.attributes.position,u=o.geometry.attributes.color,f=ws.setHex(t.warm?16751162:12576976).lerp(new Ae(16730658),Math.min(1,t.sense)),g=(.13+.2*t.sense)*a;for(let v=0;v<=c;v++){let p=t.yaw+(v/c*2-1)*r,m=t.x+je(p)*i,b=t.z+Qe(p)*i,M=i*e.blockAt(t.x,t.z,m,b,e.car.crouch);for(let _=0;_<=h;_++){let A=.8+(M-.8)*_/h,S=t.x+je(p)*A,x=t.z+Qe(p)*A,y=v*(h+1)+_,C=g*(_===h?2.4:.35+.65*_/h)*(v===0||v===h?2:1);d.setXYZ(y,S,Be(S,x)+.4,x),u.setXYZ(y,f.r*C,f.g*C,f.b*C)}}d.needsUpdate=u.needsUpdate=!0}draw(e,t,n=!0){let i=e.car,r=performance.now()/1e3,a=this.fx;this.car.update(e,t);let o=Be(i.x,i.z),l=this.title?this.titleYaw+Math.sin(r*.15)*.2:this.yaw,c=this.camera;if(this.title){c.position.set(i.x+je(l)*24,o+8,i.z+Qe(l)*24),c.position.y=Math.max(c.position.y,Be(c.position.x,c.position.z)+1.5);let w=this.renderer.domElement.clientWidth>900?3:0;c.lookAt(i.x+Math.cos(l)*w,o+2.7,i.z-Math.sin(l)*w)}else{let w=this.touch?.32:.16,z=this.touch?8:6,I=Li.clamp((this.aimPoint.x-i.x)*w,-z,z),D=Li.clamp((this.aimPoint.z-i.z)*w,-z,z);this.focus.lerp(Vt.set(i.x+i.vx*.25+I,o,i.z+i.vz*.25+D),1-Math.exp(-t*5));let N=Math.cos(fp)*this.zoom,Y=this.shake*this.shake*2.2;c.position.set(this.focus.x-je(l)*N+(Math.random()-.5)*Y,this.focus.y+Math.sin(fp)*this.zoom+(Math.random()-.5)*Y,this.focus.z-Qe(l)*N),c.lookAt(this.focus.x,this.focus.y+1,this.focus.z)}this.shake=Math.max(0,this.shake-t*1.3),c.updateMatrixWorld(),ap(e,c,o,r,this.title,this.real),this.sun.target.position.set(i.x,0,i.z),this.sun.position.copy(this.sun.target.position).add(Vt.set(-48,58,18)),this.scene.getObjectByName("sky").position.copy(this.camera.position),this.cells.forEach((w,z)=>{w.visible=!this.title&&z<i.cells&&i.disguise<.5;let I=(z-1)*.9;w.position.set(i.x-je(i.yaw)*1.6+Qe(i.yaw)*I,this.car.body.position.y+2.6,i.z-Qe(i.yaw)*1.6-je(i.yaw)*I),w.scale.setScalar(i.cells>=H.cannon.full?1.6+Math.sin(r*16)*.2:1.1)}),this.heat(this.title?0:i.charged,r,t);let h=je(i.yaw),d=Qe(i.yaw),u=this.car.body.position.y;this.lamp.intensity=i.crouch?0:150,this.lamp.position.set(i.x+h*4.4,u+.6,i.z+d*4.4),this.lamp.target.position.set(i.x+h*16,u-2.4,i.z+d*16),this.car.mats.lamp.color.setHex(i.crouch?4867638:16774088);let f=[],g=(w,z,I,D,N)=>f.push({x:w,y:z,z:I,c:D,p:N,d:(w-i.x)**2+(I-i.z)**2}),v=(w,z)=>this.cone(e,{id:w.id,x:w.x,z:w.z,yaw:w.yaw,sense:w.sense,warm:w.state==="search"},z&&(w.state==="patrol"||w.state==="search"),z?e.sightOf(w):0,H.stealth.halfAngle);this.drawStalker(e,t,r),e.hunter.here&&g(e.hunter.x,o+6,e.hunter.z,e.hunter.state==="hunt"?16738874:Qs,60);for(let w of e.mages){let z=this.mages.get(w.id);if(z||(z=new bo(w.el,this.tex.glow),this.mages.set(w.id,z),this.scene.add(z.root)),z.root.visible=w.state!=="hidden",w.state==="hidden"||w.state==="dead"&&w.t>1){z.root.visible=!1,v(w,!1);continue}let I=w.cast/H.spells[w.el].windup;z.root.position.set(w.x,Be(w.x,w.z),w.z),z.root.rotation.y=w.yaw,z.pose(w.state,I,w.moving,r+w.id,w.t,t);let D=w.state==="dead"||this.title||e.spots(w.x,w.z);if(z.reveal(D,e.senses(w)),v(w,D||e.senses(w)),!D&&I<=0&&z.halo.scale.setScalar(1.1+Math.sin(r*2+w.id)*.5),w.state!=="dead"&&(D||I>0)&&(z.gem.getWorldPosition(Vt),g(Vt.x,Vt.y,Vt.z,nn[w.el].color,12+I*50),I>0&&Math.random()<.7)){let N=Math.random()*6.28;a.add(Vt.x+Math.cos(N)*1.3,Vt.y+(Math.random()-.5)*1.6,Vt.z+Math.sin(N)*1.3,nn[w.el].color,{vx:-Math.cos(N)*3,vz:-Math.sin(N)*3,life:.4,size:.13})}}for(let[w,z]of this.mages)e.mages.some(I=>I.id===w)||(this.scene.remove(z.root),this.mages.delete(w));let p=e.mages.find(w=>w.el==="bolt"&&w.cast>.25);if(this.warn.visible=!!p,p){let w=p.cast>H.spells.bolt.windup-.35,z=e.blockAt(p.x,p.z,p.x+je(p.castYaw)*40,p.z+Qe(p.castYaw)*40,i.crouch)*40;this.warn.position.set(p.x,Math.max(Be(p.x,p.z),o)+.5,p.z),this.warn.rotation.y=p.castYaw,this.warn.scale.set(w?1.6:.35+p.cast*.3,1,z),this.warn.material.opacity=w?.55+Math.sin(r*60)*.3:.32}for(let w of e.shots){let z=this.shots.get(w.id);z||(z=this.take(w),this.shots.set(w.id,z),this.scene.add(z));let I=Be(w.x,w.z);if(w.kind==="wind"){let D=z,N=Math.min(1,w.age*2)*Math.min(1,w.life*3)*(e.gust?.id===w.id?.85-.45*e.gust.held/e.windHold:1);for(let Y=0;Y<D.count;Y++){let te=Y/D.count,ne=(.35+te*te*2.7)*N,Se=Y*2.4+r*(13-te*7),J=.12+Y%5*.06+te*.2;D.setMatrixAt(Y,er.compose(Vt.set(w.x+Math.cos(Se)*ne+Math.sin(r*3+te*4)*te*.7,I+te*7.5*N,w.z+Math.sin(Se)*ne),this.real?Ts.setFromEuler(Yc.set(0,-Se+1.57,0)):Ts.setFromEuler(Yc.set(Se,-Se,0)),yo.set(J*2.4,J*(this.real?1.1:.7),J)))}D.instanceMatrix.needsUpdate=!0,Math.random()<.6&&a.add(w.x,I+.2,w.z,7035452,{speed:6,up:3,life:.6,size:.2,spread:2}),g(w.x,I+3,w.z,3528314,26);continue}z.position.set(w.x,I+(w.kind==="stone"?1.05:w.kind==="bullet"?2.1:1.7+(w.kind==="water"?Math.sin(Math.min(1,w.age)*Math.PI)*.8:0)),w.z),w.kind==="bullet"?z.rotation.y=Math.atan2(w.vx,w.vz):w.kind==="stone"?(z.rotation.y=Math.atan2(w.vx,w.vz),z.children[0].rotation.x+=Math.hypot(w.vx,w.vz)*t/1.2,Math.random()<.8&&a.add(w.x,I+.2,w.z,7035452,{speed:2,up:2,g:4,life:.7,size:.32,spread:1.2})):(z.rotation.x+=t*7,z.rotation.y+=t*5),(w.kind==="fire"||w.kind==="reflect")&&(a.add(z.position.x,z.position.y,z.position.z,Math.random()<.5?16754222:14232594,{up:.8,life:.45,size:.3,spread:.6}),g(w.x,I+1.7,w.z,16738850,34)),w.kind==="water"&&(g(w.x,I+1.7,w.z,3116543,30),Math.random()<.6&&a.add(z.position.x,z.position.y,z.position.z,9426175,{g:8,life:.5,size:.13,spread:.7}))}for(let[w,z]of this.shots)e.shots.some(I=>I.id===w)||(this.drop(z),this.shots.delete(w));let m;for(let w of e.shots)w.kind==="stone"&&(i.x-w.x)*w.vx+(i.z-w.z)*w.vz>0&&Math.hypot(i.x-w.x,i.z-w.z)<30&&(!m||e.stoneCue(w)<e.stoneCue(m))&&(m=w);if(this.cue.visible=this.lane.visible=!!m&&e.slots>0,m){let w=e.stoneCue(m),z=w<=0,I=Be(m.x,m.z),D=Math.hypot(i.x-m.x,i.z-m.z);this.cue.position.set(m.x,I+1.2,m.z),this.cue.scale.setScalar(z?2+Math.sin(r*40)*.15:2+Math.min(1.2,w)*5);for(let N of this.cue.children)N.material.color.setHex(z?16765514:16742958).multiplyScalar(z?1.3:1);this.lane.position.set(m.x,Math.max(I,o)+.5,m.z),this.lane.rotation.y=Math.atan2(-m.vx,-m.vz),this.lane.scale.set(2.2,1,D),this.lane.material.color.setHex(z?16765514:16742958)}let b=e.gust,M=b&&e.shots.find(w=>w.id===b.id);if(this.grip.visible=!!M,b&&M){let w=b.held/e.windHold;if(this.grip.position.set(M.x,Be(M.x,M.z)+.6,M.z),this.grip.rotation.y+=t*1.5,this.grip.children.forEach((z,I)=>{let D=I/36<w;z.material.color.setHex(D?16765514:2787928).multiplyScalar(D?1.2:1),z.scale.y=D?3:1}),Math.random()<.8){let z=Math.random();a.add(i.x+(M.x-i.x)*z,u+1,i.z+(M.z-i.z)*z,8386303,{speed:1,life:.25,size:.18,spread:.5})}}let _=i.heat/100;if(this.net.visible=i.net,this.net.position.set(i.x,u,i.z),this.net.rotation.y=i.aim,i.net){let w=ws.setHex(e.slots<=0&&!e.orb?4872806:8386303).lerp(new Ae(16726556),_*_);this.net.traverse(z=>{let I=z.material;I&&I.color.copy(w)}),this.net.scale.setScalar(1+Math.sin(r*20)*.01)}let A=e.orbAim();if(this.orb.visible=this.arrow.visible=this.ring.visible=!!A,A){let w=u+.5;this.orb.position.set(A.x,w,A.z),this.orb.scale.setScalar(1+Math.min(2,e.orb.turned/6.28)*.35),this.orb.rotation.x+=t*9,a.add(A.x,w,A.z,16754222,{up:.6,life:.4,size:.26,spread:.4}),g(A.x,w,A.z,16738850,36);let z=A.grade==="perfect",I=z?16765514:16747068;this.arrow.position.set(i.x+je(i.aim)*4.5,w-.2,i.z+Qe(i.aim)*4.5),this.arrow.rotation.y=i.aim,this.arrow.scale.setScalar(z?1.15:1);for(let D of this.arrow.children)D.material.color.setHex(I);this.ring.position.set(i.x,w,i.z),this.ring.rotation.y=A.gold;for(let D of this.ring.children)D.userData.gold&&(D.scale.y=z?5:1,D.material.color.setHex(16765514).multiplyScalar(z?2.4:1))}let S=Math.hypot(i.vx,i.vz);S>4&&Math.random()<S*.05&&a.add(i.x-i.vx*.2,o+.2,i.z-i.vz*.2,6245172,{up:1,life:.9,size:.34,spread:4}),(this.smoke+=t*(1+S*.25))>.12&&(this.smoke=0,this.car.stacks[Math.random()<.5?0:1].getWorldPosition(Vt),a.add(Vt.x,Vt.y,Vt.z,3815992,{up:1.6,life:1.4,size:.3})),i.hp<40&&Math.random()<.3&&a.add(i.x,u+1.6,i.z,2763306,{up:2,life:1.3,size:.4,spread:.8}),i.boost>0&&Math.random()<.7&&a.add(i.x,u,i.z,10481855,{life:.5,size:.14,spread:3.4});let x=vn.flatMap(w=>Array(e.carry[w]).fill(Gi(w))).slice(0,6);for(let w=this.cargo.length;w<x.length;w++){let z=new Xe,I=.9,D=new Ne(Xn(I,I*.7,I,.6),Rt(wn(this.tex.wood))),N=new Ne(new ni(I*.42,0),new et({color:16777215}));N.position.y=I*.42,D.castShadow=!0,z.add(D,N),this.cargo[w]=z,this.car.body.add(z)}this.cargo.forEach((w,z)=>{if(w.visible=z<x.length&&!this.title,!w.visible)return;w.children[1].material.color.setHex(x[z]);let I=Math.min(1,Math.abs(i.v)/9),D=r*(17+z*3)+z*2;w.position.set((z%2?1:-1)*(1.15+(z>3?-1.1:0)),1.95+Math.abs(Math.sin(D))*.3*I,[1.6,1.6,.2,.2,2.6,2.6][z]),w.rotation.set(Math.sin(D*.7)*.22*I,z*.7+Math.sin(D*.31)*.2*I,.12*I+Math.cos(D*.8)*.25*I)});for(let w of e.mages){let z=this.shields.get(w.id);if(!(w.shield&&w.state!=="dead"&&w.state!=="hidden"&&!this.title)){z&&(this.scene.remove(z),this.shields.delete(w.id));continue}z||(z=this.ward(nn[w.el].color),this.shields.set(w.id,z),this.scene.add(z));let D=z.userData.hit=Math.max(0,(z.userData.hit??0)-t*3),N=e.spots(w.x,w.z)||e.senses(w);z.visible=N,z.position.set(w.x,Be(w.x,w.z)+1.7,w.z),z.scale.setScalar(1+D*.18),z.children[0].rotation.y=r*.4,z.children[1].rotation.y=r*1.1,z.children[2].rotation.y=-r*.8,z.children[0].material.opacity=.16+D*.6;let Y=N&&!!e.crackable(w),te=Y?new Ae(nn[w.el].color).lerp(new Ae(16777215),.55).getHex():nn[w.el].color;if(z.userData.open!==Y&&(z.userData.open=Y,z.traverse(ne=>{ne instanceof Ne&&ne.material.color.setHex(te)})),Y){z.children[0].material.opacity=.07+.05*Math.sin(r*14)+D*.6,z.scale.setScalar(1.08+.05*Math.sin(r*14));for(let ne of[1,2]){let Se=z.children[ne];Se.rotation.set((Math.random()-.5)*.16,ne>1?-r*.8:r*1.1,(Math.random()-.5)*.16),Se.scale.setScalar(1.18+Math.random()*.08)}}else for(let ne of[1,2])z.children[ne].rotation.x=z.children[ne].rotation.z=0,z.children[ne].scale.setScalar(1);N&&g(w.x,o+2,w.z,te,Y?14:26)}for(let[w,z]of this.shields)e.mages.some(I=>I.id===w)||(this.scene.remove(z),this.shields.delete(w));for(let w of e.world.pickups){let z=this.picks.get(w);if(w.taken){z&&(this.scene.remove(z),this.picks.delete(w));continue}let I=w.kind==="repair"||w.kind==="cell",D=w.kind==="repair"?16738890:w.kind==="cell"?3523798:Gi(w.kind);if(!z){z=new Xe;let N=I?.65:1.15,Y=new Ne(Xn(N,N,N,.6),Rt(wn(I?this.tex.metal:this.tex.wood))),te=new Ne(new bt(N*1.04,N*.22,N*1.04),new et({color:D}));Y.castShadow=!0,Y.add(te);let ne=new Ne(new sn(I?.5:1.3,I?4:13).translate(0,I?2:6.5,0),new et({map:this.tex.shaft,color:D,transparent:!0,opacity:I?.25:.5,depthWrite:!1,side:Ot,forceSinglePass:!0,blending:Zt,fog:!1}));ne.name="beam",z.add(Y,ne),z.position.set(w.x,Be(w.x,w.z),w.z),this.picks.set(w,z),this.scene.add(z)}z.children[0].position.y=.9+Math.sin(r*2+w.x)*.15,z.children[0].rotation.y=r,z.children[1].rotation.y=Math.atan2(this.camera.position.x-w.x,this.camera.position.z-w.z),I||g(w.x,2,w.z,D,14)}let y=e.hunter.hot&&!this.title;this.edge.color.setHex(y?r%.6<.35?16726556:5903370:8386303),g(qe.x-6,6,qe.z-1,16752714,40),this.ram.visible&&g(i.x+je(i.yaw)*5.4,o+1.2,i.z+Qe(i.yaw)*5.4,16734748,16+Math.random()*5),g(qe.x+6,6,qe.z-3,16752714,34),this.gateGlow.visible=e.gateOpen,e.gateOpen&&g(e.world.gate.x,5,e.world.gate.z,16734754,45),f.sort((w,z)=>w.d-z.d),this.lights.forEach((w,z)=>{let I=f[z];w.intensity=I?I.p:0,I&&(w.position.set(I.x,I.y,I.z),w.color.setHex(I.c))});for(let w of this.beams)(w.t-=t)<=0?this.drop(w.o):w.o.visible=Math.random()<.8;this.beams=this.beams.filter(w=>w.t>0);for(let w of this.shafts){w.rotation.y=Math.atan2(this.camera.position.x-w.position.x,this.camera.position.z-w.position.z)*.6;let z=Math.min(1,Math.max(0,Math.hypot(w.position.x-i.x,w.position.z-i.z)-7)/12);w.material.opacity=w.userData.o*(.25+.75*z)}if(this.fly.forEach((w,z)=>{if(Math.hypot(w.x-i.x,w.z-i.z)>34){let te=Math.random()*6.28,ne=6+Math.random()*27;w.x=i.x+Math.cos(te)*ne,w.z=i.z+Math.sin(te)*ne,this.flies.setColorAt(z,Gc(w.x,w.z,"accent",ws).lerp(new Ae(16762954),.5)),this.flies.instanceColor.needsUpdate=!0}let I=r*.5+w.s,D=.05+.09*Math.max(0,Math.sin(r*1.7+w.s*3)),N=w.x+Math.sin(I)*1.6,Y=w.z+Math.cos(I*.8)*1.6;this.flies.setMatrixAt(z,er.compose(Vt.set(N,Be(N,Y)+1.6+Math.sin(I*1.7)*.9,Y),Ts.identity(),yo.set(D,D,D)))}),this.flies.instanceMatrix.needsUpdate=!0,a.update(t,this.camera.quaternion),!n)return;let C=this.all||this.every===1,P=this.renderer.shadowMap;P.autoUpdate=C,C||(P.needsUpdate=this.tock++%this.every===0);let B=this.all?this.reveal():null,G=this.renderer,O=G.getDrawingBufferSize(this.pixels),W=this.title?0:i.disguise;if(W>.001){this.behind.setSize(Math.ceil(O.x/2),Math.ceil(O.y/2)),this.car.root.visible=!1;let w=G.shadowMap.needsUpdate;G.shadowMap.autoUpdate=G.shadowMap.needsUpdate=!1,G.setRenderTarget(this.behind),G.render(this.scene,this.camera),G.setRenderTarget(null),G.shadowMap.autoUpdate=C,G.shadowMap.needsUpdate=w,this.car.root.visible=!0}rp(W,this.behind.texture,O.x,O.y),this.composer.render(),B?.()}point(e){let t=Vt.set(this.cursor.x/this.wide*2-1,1-this.cursor.y/this.high*2,.5).unproject(this.camera).sub(this.camera.position).normalize(),n=this.camera.position,i=5;for(;i<200&&n.y+t.y*i>Be(n.x+t.x*i,n.z+t.z*i)+1;i+=.5);if(this.aimPoint.set(n.x+t.x*i,0,n.z+t.z*i),e.hunter.here){let a=this.project(e.hunter.x,Be(e.hunter.x,e.hunter.z)+4,e.hunter.z);a&&Math.hypot(a.x-this.cursor.x,a.y-this.cursor.y)<70&&this.aimPoint.set(e.hunter.x,0,e.hunter.z)}let r=46;for(let a of e.mages){if(a.state==="dead"||a.state==="hidden"||!e.spots(a.x,a.z))continue;let o=this.project(a.x,Be(a.x,a.z)+1.8,a.z),l=o?Math.hypot(o.x-this.cursor.x,o.y-this.cursor.y):99;l<r&&(r=l,this.aimPoint.set(a.x,0,a.z))}return Math.atan2(e.car.x-this.aimPoint.x,e.car.z-this.aimPoint.z)}lookAt(e,t,n){n?this.aimPoint.set(n.x,0,n.z):this.aimPoint.set(e.car.x+je(t)*20,0,e.car.z+Qe(t)*20)}project(e,t,n){return Vt.set(e,t,n).project(this.camera),Vt.z>1?null:{x:(Vt.x+1)/2*this.wide,y:(1-Vt.y)/2*this.high}}};var Qt=null,tr,Zc=!1,gp={};function Du(){if(Qt){Qt.resume();return}try{Qt=new AudioContext}catch{return}tr=Qt.createGain(),tr.gain.value=Zc?0:.5,tr.connect(Qt.destination);let s=(e,t,n,i=.7)=>{let r=Qt.createBufferSource(),a=Qt.createBiquadFilter(),o=Qt.createGain();r.buffer=vp(2,!1),r.loop=!0,a.type=n,a.frequency.value=t,a.Q.value=i,o.gain.value=0,r.connect(a).connect(o).connect(tr),r.start(),gp[e]=o};s("wind",320,"lowpass"),s("engine",95,"lowpass",4),s("net",900,"bandpass",12),s("dread",58,"bandpass",5),s("storm",480,"bandpass",2)}function xp(s){Zc=s,Qt&&(tr.gain.value=s?0:.5)}function Qr(s,e){Qt&&gp[s].gain.setTargetAtTime(e,Qt.currentTime,.08)}var pp=new Map;function vp(s,e=!0){let t=`${s}${e}`,n=pp.get(t);if(n)return n;let i=Qt.createBuffer(1,Qt.sampleRate*s,Qt.sampleRate),r=i.getChannelData(0);for(let a=0;a<r.length;a++)r[a]=(Math.random()*2-1)*(e?(1-a/r.length)**2:1);return pp.set(t,i),i}function Tt(s,e,t,n="lowpass"){if(!Qt)return;let i=Qt.createBufferSource(),r=Qt.createBiquadFilter(),a=Qt.createGain();i.buffer=vp(e),r.type=n,r.frequency.value=s,a.gain.value=t,i.connect(r).connect(a).connect(tr),i.start()}function ze(s,e,t,n,i="square",r=0){if(!Qt)return;let a=Qt.createOscillator(),o=Qt.createGain(),l=Qt.currentTime+r;a.type=i,a.frequency.setValueAtTime(s,l),a.frequency.exponentialRampToValueAtTime(Math.max(20,e),l+t),o.gain.setValueAtTime(1e-4,Qt.currentTime),o.gain.setValueAtTime(n,l),o.gain.exponentialRampToValueAtTime(.001,l+t),a.connect(o).connect(tr),a.start(l),a.stop(l+t)}var mp={fire:180,water:320,stone:90,wind:420,bolt:640},Nu=()=>ze(1400,1400,.05,.12,"triangle"),bp=()=>{ze(62,44,.14,.7,"sine"),ze(56,40,.16,.5,"sine",.2)};function Uu(s){for(let e of s)switch(e.t){case"shoot":ze(900,260,.08,.1);break;case"empty":ze(140,110,.08,.2);break;case"counter":ze(330,660,.3,.22,"sawtooth"),ze(990,1320,.4,.18,"sine",.08);break;case"ram":e.power&&(ze(60,28,.6,1,"triangle"),Tt(900,.5,1.4,"bandpass")),Tt(240,.35,e.boss?1.4:2),ze(105,34,.32,.9,"triangle"),ze(740,520,.12,.3,"square"),e.boss&&ze(196,185,1.4,.35,"sine");break;case"bump":ze(140,90,.12,.3,"triangle");break;case"dash":Tt(700,.35,.7,"bandpass");break;case"catchFire":ze(220,880,.25,.3,"sine"),Tt(1600,.2,.4,"bandpass");break;case"throw":Tt(500,.5,.9),e.grade==="perfect"?(ze(660,660,.14,.25,"triangle"),ze(990,990,.3,.25,"triangle",.09)):ze(300,120,.3,.3,"sawtooth");break;case"smash":Tt(300,.6,1.6),ze(120,40,.35,.6,"triangle");break;case"early":Tt(260,.5,1.4),ze(110,45,.3,.5,"sawtooth");break;case"hear":ze(420,560,.18,.18,"sine"),ze(560,700,.2,.16,"sine",.16);break;case"hurt":Tt(220,.45,1.4),ze(150,50,.3,.4,"sawtooth");break;case"fizzle":e.kind!=="bullet"&&e.kind!=="shard"&&Tt(420,.4,.7);break;case"interrupt":ze(500,90,.3,.3);break;case"sneak":ze(330,330,.1,.25,"triangle"),ze(495,495,.2,.25,"triangle",.08);break;case"kill":Tt(900,.9,.7,"bandpass"),ze(400,60,.8,.35,"sawtooth");break;case"cast":ze(mp[e.el],mp[e.el]*2.2,1.1,.13,"sine");break;case"spot":case"appear":ze(700,700,.08,.2),ze(1050,1050,.16,.2,"square",.09);break;case"block":ze(220,140,.5,.5,"sine"),ze(620,590,.6,.16,"sine"),Tt(500,.3,1.4);break;case"break":[880,660,495,370].forEach((t,n)=>ze(t,t*.7,.3,.2,"triangle",n*.04)),Tt(3e3,.5,1.2,"highpass");break;case"home":[330,440,554].forEach((t,n)=>ze(t,t,.5,.16,"triangle",n*.1)),Tt(300,.4,.6);break;case"soakUp":ze(700,240,.22,.35,"sine"),ze(500,180,.22,.3,"sine",.12);break;case"charge":ze(200,1600,.5,.25,"sawtooth");break;case"bolt":Tt(3500,.5,1.2,"highpass"),Tt(160,1.1,1.5);break;case"overheat":Tt(1200,.8,1),ze(300,60,.6,.4,"sawtooth");break;case"noDash":ze(110,80,.1,.2);break;case"cloak":ze(1800,2600,.35,.08,"sine"),ze(2400,1200,.5,.06,"triangle",.12);break;case"windGrab":ze(180,520,.25,.35,"triangle"),Tt(900,.4,.6,"bandpass");break;case"windSlip":ze(480,120,.35,.3,"sawtooth");break;case"windOver":Tt(700,.7,1.1,"bandpass"),ze(660,660,.12,.25,"triangle"),ze(990,990,.28,.25,"triangle",.1),ze(440,880,.4,.25,"sine");break;case"pickup":[262,330,392].forEach((t,n)=>ze(t,t,.16,.16,"triangle",n*.08));break;case"gateOpen":case"win":[392,523,659,784].forEach((t,n)=>ze(t,t,.4,.22,"triangle",n*.15));break;case"bossHit":ze(260,130,.12,.25,"sawtooth");break;case"bossDown":ze(220,40,2.6,.7,"sawtooth"),Tt(260,2.4,1.6),[196,247,294,392].forEach((t,n)=>ze(t,t,1.2,.2,"triangle",.8+n*.22));break;case"duel":ze(73,70,2.6,.7,"triangle");break;case"decoy":ze(1200,400,.3,.18,"sine"),ze(1500,500,.3,.12,"sine",.05);break;case"decoyPop":ze(900,200,.25,.2,"triangle");break;case"steam":Tt(2200,1.6,1.3,"highpass"),Tt(600,1.2,.7,"bandpass");break;case"store":ze(300+e.n*160,300+e.n*160,.18,.25,"triangle",.1);break;case"cannon":ze(80,26,.9,1,"triangle"),Tt(420,.7,2),ze(900,200,.3,.3,"sawtooth");break;case"catchMark":ze(180,720,.3,.35,"sine"),Tt(500,.3,.8);break;case"jump":Tt(500,.25,.7,"bandpass"),ze(160,420,.25,.25,"triangle");break;case"rattle":{let t=300+Math.random()*220,n=.15;ze(t,t*.8,.13,n,"triangle"),ze(t*1.9,t*1.6,.06,n*.4,"sine"),Tt(1e3,.05,n*1.6,"bandpass");break}case"install":Tt(2600,.07,.6,"bandpass"),ze(190,120,.12,.4,"square"),Tt(2600,.07,.6,"bandpass"),[523,784].forEach((t,n)=>ze(t,t,.2,.2,"triangle",.15+n*.09));break;case"omen":ze(98,92,3.2,.5,"sine"),ze(147,139,3,.25,"sine",.3);for(let t=0;t<9;t++)setTimeout(()=>Tt(1500+t*90,.09,.5,"bandpass"),t*85);break;case"hunterCome":ze(65,60,3,.8,"triangle"),ze(196,185,2.4,.3,"sine",.05),Tt(200,1.6,1.2);break;case"hunterSpot":ze(110,104,1.1,.45,"sawtooth"),ze(156,147,1.1,.35,"sawtooth",.04),ze(233,220,.9,.25,"sawtooth",.08);break;case"hunterLost":ze(220,150,.9,.25,"sine");break;case"hunterStun":ze(880,110,.7,.4,"triangle"),Tt(700,.7,1.2,"bandpass");break;case"escape":[330,415,494].forEach((t,n)=>ze(t,t,.7,.2,"triangle",n*.18));break;case"blast":Tt(170,.9,1.8),ze(90,32,.6,.7,"triangle");break;case"topple":Tt(420,.9,1),ze(130,40,.5,.35,"triangle",.25);break;case"die":Tt(180,1.4,2),ze(200,30,1.2,.5,"sawtooth");break}}var yp=s=>s.map(([e,t,n,i])=>({name:e,scale:t,ao:n,every:i})),_p=s=>yp(s?[["\u6700\u4F4E",.8,!1,4],["\u4F4E",1,!1,3],["\u4E2D",1.35,!1,2],["\u9AD8",1.8,!1,2]]:[["\u6700\u4F4E",.8,!1,3],["\u4F4E",1,!1,2],["\u4E2D",1.25,!0,2],["\u9AD8",1.5,!0,1]]);var _o=class{constructor(e,t){this.top=e;this.slow=t;this.level=e}top;slow;level;times=[];skip=20;calm=0;need=6;rest=0;fresh=0;trial=null;push(e){if(this.skip>0)return this.skip--,null;if(this.times.push(e),this.times.length<90)return null;let t=this.times.sort((r,a)=>r-a),n=t[45],i=t[Math.floor(90*.8)];if(this.times=[],this.rest=Math.max(0,this.rest-1),this.fresh=Math.max(0,this.fresh-1),this.trial){let{from:r,was:a}=this.trial;return n<a*.88?(this.trial=n>this.slow&&this.level>0?{from:this.level,was:n}:null,this.trial?this.go(this.level-1):null):this.level>0&&r-this.level<2?this.go(this.level-1):(this.trial=null,this.rest=40,this.go(r))}if(n>this.slow)return this.calm=0,this.level===0||this.rest?null:(this.fresh&&(this.need=Math.min(60,this.need*3),this.fresh=0),this.trial={from:this.level,was:n},this.go(this.level-1));if(i<18.5&&this.level<this.top){if(++this.calm>=this.need)return this.calm=0,this.fresh=3,this.go(this.level+1)}else this.calm=0;return null}go(e){return this.level=e,this.skip=20,e}};var Yb={appear:"\u9B54\u6CD5\u5E2B\u51FA\u73FE",cast:"\u65BD\u6CD5",bolt:"\u9583\u96FB",break:"\u8B77\u76FE\u7834\u4E86",block:"\u649E\u4E0A\u8B77\u76FE",ram:"\u885D\u649E",dash:"\u885D\u523A",kill:"\u6253\u5012\u9B54\u6CD5\u5E2B",pickup:"\u64BF\u6771\u897F",home:"\u56DE\u9818\u5730",omen:"\u5927\u5DEB\u5E2B\u9810\u5146",hunterCome:"\u5927\u5DEB\u5E2B\u5230\u5834",hunterSpot:"\u5927\u5DEB\u5E2B\u767C\u73FE\u4F60",blast:"\u7206\u70B8",topple:"\u63A9\u9AD4\u5012\u4E0B",cloak:"\u8FF7\u5F69",steam:"\u767D\u9727",decoy:"\u6B98\u5F71",die:"\u8ECA\u58DE\u6389",respawn:"\u91CD\u4F86",throw:"\u5C04\u56DE",counter:"\u63A5\u62DB\u6210\u529F",hunterStun:"\u5927\u5DEB\u5E2B\u505C\u4F4F",gateOpen:"\u77F3\u9580\u6253\u958B"},Jc=class{constructor(e){this.box=e}box;on=!1;times=[];stalls=[];count=0;total=0;worst=0;next=0;prev=null;before=null;show(e){this.on=e,this.box.hidden=!e,this.times=[],this.stalls=[],this.count=this.total=this.worst=0,this.prev=this.before=null}frame(e,t,n){if(!this.on)return;if(!t||e>3e3){this.prev=this.before=null;return}for(this.total+=e,this.times.push(e);this.times.length>300;)this.times.shift();if(e>50&&this.prev&&(this.count++,this.worst=Math.max(this.worst,e),this.stalls.unshift({at:this.total,ms:e,why:this.why(e)}),this.stalls.length=Math.min(5,this.stalls.length)),(this.next-=e)>0)return;this.next=500;let i=this.times.slice(-60),r=1e3*i.length/i.reduce((o,l)=>o+l,0),a=o=>`${Math.floor(o/6e4)}:${String(Math.floor(o/1e3)%60).padStart(2,"0")}`;this.box.textContent=[`\u6BCF\u79D2 ${Math.round(r)} \u683C\uFF0C\u6700\u8FD1\u6700\u4E45\u4E00\u683C ${Math.round(Math.max(...this.times))} \u6BEB\u79D2`,n(),`${a(this.total)} \u5167\u505C\u9813 ${this.count} \u6B21\uFF0C\u6700\u4E45 ${Math.round(this.worst)} \u6BEB\u79D2`,...this.stalls.map(o=>`${a(o.at)} \u505C ${Math.round(o.ms)} \u6BEB\u79D2\uFF1A${o.why}`)].join(`
`)}work(e){this.on&&(this.before=this.prev,this.prev=e)}why(e){let t=this.prev,n=this.before,i=[],r=t.sim+t.draw+t.ui;if(n){let o=t.programs-n.programs,l=t.textures-n.textures,c=t.models-n.models;o>0&&i.push(`\u7DE8\u8B6F\u7279\u6548 ${o} \u500B`),l>0&&i.push(`\u65B0\u8CBC\u5716 ${l} \u5F35`),c>3&&i.push(`\u65B0\u6A21\u578B ${c} \u500B`),n.heap-t.heap>4e6&&i.push(`\u8A18\u61B6\u9AD4\u56DE\u6536 ${Math.round((n.heap-t.heap)/1e6)}MB`)}t.quality&&i.push("\u63DB\u756B\u8CEA"),r>e*.5?i.push(t.sim>=t.draw&&t.sim>=t.ui?"\u898F\u5247\u8A08\u7B97":t.draw>=t.ui?"\u6E96\u5099\u756B\u9762":"\u66F4\u65B0\u4ECB\u9762"):i.push("\u7B49\u986F\u793A\u5361\u6216\u700F\u89BD\u5668"),i.push(`\u7A0B\u5F0F ${Math.round(r)} \u6BEB\u79D2`);let a=[...new Set(t.evs.map(o=>Yb[o.t]).filter(Boolean))];return a.length&&i.push(`\u7576\u6642\uFF1A${a.join("\u3001")}`),i.join("\uFF0C")}};var Mp=()=>({back:!1,stuck:0,free:0,mark:null}),Mo=(s,e,t)=>Math.max(e,Math.min(t,s));function $b(s,e,t){if(!e.on||e.push<.12)return t.back=!1,{x:0,y:0};let n=e.y/e.push,i=Math.abs(e.x);Math.abs(n)>.25&&(t.back=n<0);let r=Math.sign(e.x)*Mo((i-.14)/.7,0,1)**1.3,a=(t.back?-1:1)*e.push*Mo(Math.abs(n)*1.5,.45,1);if(t.back){let o=Zb(s);o!==null&&(r+=Mo(o*1.8,-.8,.8)*(1-Math.abs(r)))}return{x:r,y:a}}function Zb(s){let e=s.car;return Ou(s).filter(n=>n.id===-1||s.mages.some(i=>i.id===n.id&&(i.state==="alert"||i.state==="stun"))).map(n=>({off:Et(Lt(n.x-e.x,n.z-e.z)-e.yaw),d:n.id===-1?0:Math.hypot(n.x-e.x,n.z-e.z)})).filter(n=>Math.abs(n.off)<1.9).sort((n,i)=>n.d-i.d)[0]?.off??null}function Fu(s,e,t,n){let i=s.car;if(!e.on||e.push<.12)return t.back=!1,t.stuck=t.free=0,{x:0,y:0};let r=Et(e.yaw-i.yaw),a=Math.abs(r);if(t.back=a>(t.back?1.4:1.85),t.free>0)return t.free-=n,{x:r>0?1:-1,y:-1};if(t.back){let o=Et(r+Math.PI);return{x:Mo(o*2,-1,1),y:-e.push}}return t.stuck=Math.abs(i.v)<1&&e.push>.5&&!i.net&&i.dash<=0?t.stuck+n:0,t.stuck>.9&&(t.stuck=0,t.free=.7),{x:Mo(-r*2.4,-1,1),y:a>1.2?Math.min(e.push,.8):e.push}}var Sp=(s,e,t)=>({on:!!(s||e),x:s,y:e,push:s||e?1:0,yaw:Et(t+Math.atan2(-s,e))});function Ou(s){let e=s.car,t=[];for(let i of s.mages){if(i.state==="dead"||i.state==="hidden")continue;let r=Math.hypot(i.x-e.x,i.z-e.z);r<H.gun.range-4&&s.blockAt(e.x,e.z,i.x,i.z,!1)===1&&(s.spots(i.x,i.z)||s.senses(i)||i.state==="alert"&&r<H.vision.lamp*.88)&&t.push(i)}let n=s.hunter;return n.here&&Math.hypot(n.x-e.x,n.z-e.z)<H.gun.range&&t.push({id:-1,x:n.x,z:n.z}),t}function Jb(s,e,t){let n=s.car,i=c=>Lt(c.x-n.x,c.z-n.z),r=c=>Math.hypot(c.x-n.x,c.z-n.z);if(t&&!s.orb){let c=26,h=null;for(let u of s.shots){if(u.kind==="bullet"||u.kind==="reflect"||u.kind==="shard")continue;let f=r(u);f<c&&(n.x-u.x)*u.vx+(n.z-u.z)*u.vz>0&&(c=f,h=i(u))}let d=s.mages.filter(u=>u.el==="bolt"&&u.cast>.3&&s.sees(u)).sort((u,f)=>f.cast-u.cast)[0];if(d&&(h===null||c>12&&d.cast>H.spells.bolt.windup-.6)&&(h=i(d)),h!==null)return{yaw:h,foe:null}}let a=t||s.orb,o=c=>Math.abs(Et(i(c)-n.yaw))*(a?5:14)+r(c)-(c.id===e.mark?6:0)-(c.id===-1?8:0),l=Ou(s).filter(c=>a||s.inArc(i(c))).sort((c,h)=>o(c)-o(h))[0]??null;return e.mark=l?.id??null,{yaw:l?i(l):n.yaw,foe:l}}function Kb(s){let e=s.car;return e.charged<=0?void 0:Ou(s).filter(n=>n.id!==-1||s.hunter.weak).map(n=>({yaw:Lt(n.x-e.x,n.z-e.z),d:Math.hypot(n.x-e.x,n.z-e.z)})).filter(n=>n.d<15&&Math.abs(Et(n.yaw-e.yaw))<.7).sort((n,i)=>n.d-i.d)[0]?.yaw}var jb=[[/重新按一次左鍵/g,"\u91CD\u65B0\u6309\u4E00\u6B21\u300C\u5C04\u64CA\u300D"],[/面向它按住右鍵/g,"\u6309\u4F4F\u300C\u63A5\u62DB\u300D"],[/按住 ?右鍵/g,"\u6309\u4F4F\u300C\u63A5\u62DB\u300D"],[/按住 Shift ?/g,"\u6309\u300C\u58D3\u4F4E\u300D"],[/按空白鍵/g,"\u6309\u300C\u885D\u523A\u300D"],[/按 E /g,"\u6309\u300C\u5DE5\u4F5C\u53F0\u300D"],[/按 ?E 打開工作台/g,"\u6309\u300C\u5DE5\u4F5C\u53F0\u300D"],[/右鍵/g,"\u300C\u63A5\u62DB\u300D"],[/左鍵/g,"\u300C\u5C04\u64CA\u300D"],[/空白鍵/g,"\u300C\u885D\u523A\u300D"],[/Shift/g,"\u300C\u58D3\u4F4E\u300D"],[/飛向準星/g,"\u98DB\u5411\u7784\u6E96\u7684\u6575\u4EBA"],[/射向準星/g,"\u5C04\u5411\u7784\u6E96\u7684\u6575\u4EBA"],[/對準之後/g,""]],wp=s=>jb.reduce((e,[t,n])=>e.replace(t,n),s).replace(/按「工作台」打開工作台/g,"\u6309\u300C\u5DE5\u4F5C\u53F0\u300D"),Kc=class{constructor(e,t){this.root=e;this.point=t;let n=c=>e.querySelector("#"+c);this.base=n("stick"),this.knob=n("knob");let i=n("stick-zone"),r=52,a=(c,h)=>{h-=i.offsetTop,this.base.style.left=`${c}px`,this.base.style.top=`${h}px`};i.addEventListener("pointerdown",c=>{this.stickId===null&&(c.preventDefault(),this.stickId=c.pointerId,this.grab(i,c),this.at=this.point(c),a(this.at.x,this.at.y),this.base.classList.add("on"))}),i.addEventListener("pointermove",c=>{if(c.pointerId!==this.stickId)return;let h=this.point(c),d=h.x-this.at.x,u=h.y-this.at.y,f=Math.hypot(d,u);f>r*1.5&&(this.at.x+=d*(1-r*1.5/f),this.at.y+=u*(1-r*1.5/f),a(this.at.x,this.at.y));let g=Math.min(1,r/Math.max(f,1));d*=g,u*=g,this.vec={x:d/r,y:u/r},this.knob.style.transform=`translate(${d}px,${u}px)`});let o=c=>{c.pointerId===this.stickId&&this.center()};for(let c of["pointerup","pointercancel","lostpointercapture"])i.addEventListener(c,o);let l=(c,h,d)=>{let u=n(c);u.addEventListener("pointerdown",f=>{f.preventDefault(),this.held.set(c,f.pointerId),this.grab(u,f),u.classList.add("on"),h()});for(let f of["pointerup","pointercancel","lostpointercapture"])u.addEventListener(f,g=>{this.held.get(c)===g.pointerId&&(this.held.delete(c),u.classList.remove("on"),d())})};l("t-fire",()=>{this.fire=!0},()=>{this.fire=!1}),l("t-net",()=>{this.net=!0},()=>{this.net=!1}),l("t-dash",()=>{this.dashed=!0},()=>{}),l("t-low",()=>{this.crouch=!this.crouch},()=>{})}root;point;wheel=!0;fire=!1;net=!1;crouch=!1;dashed=!1;stickId=null;at={x:0,y:0};held=new Map;knob;base;vec={x:0,y:0};grab(e,t){try{e.setPointerCapture(t.pointerId)}catch{}}center(){this.stickId=null,this.vec={x:0,y:0},this.knob.style.transform="",this.base.classList.remove("on"),this.base.style.left=this.base.style.top=""}reset(){this.center(),this.held.clear(),this.fire=this.net=this.dashed=this.crouch=!1,this.root.querySelectorAll(".on").forEach(e=>e.classList.remove("on"))}stick(e){let{x:t,y:n}=this.vec,i=Math.min(1,Math.hypot(t,n));return{on:this.stickId!==null,x:t,y:-n,push:i,yaw:Et(e+Math.atan2(-t,-n))}}read(e,t,n,i){let r=Jb(e,t,this.net),a=this.dashed;this.dashed=!1,a&&(this.crouch=!1);let o=this.stick(n);return{...this.wheel?$b(e,o,t):Fu(e,o,t,i),aim:r.yaw,fire:this.fire,net:this.net,crouch:this.crouch,dash:a,lead:a?Kb(e):void 0,foe:r.foe}}};var _e=s=>document.getElementById(s),Ep="spider-forest-4",ct=(()=>{try{return JSON.parse(localStorage.getItem(Ep)||"{}")}catch{return{}}})(),bi=()=>{try{localStorage.setItem(Ep,JSON.stringify(ct))}catch{}},Es=matchMedia("(pointer: coarse)").matches&&navigator.maxTouchPoints>0;mt.lite=Es;var Tp=_p(Es),Ap=Es?2:3,Qb=matchMedia("(prefers-reduced-motion: reduce)").matches,As=s=>"#"+s.toString(16).padStart(6,"0");function ey(){let s=!1,e=!1,t=_e("app"),n=T=>s?wp(T):T,i=()=>{let T=innerWidth,F=innerHeight;e=s&&F>T,t.classList.toggle("turned",e),t.style.width=`${e?F:T}px`,t.style.height=`${e?T:F}px`,t.style.left=e?`${T}px`:"0"},r=T=>e?{x:T.clientY,y:innerWidth-T.clientX}:{x:T.clientX,y:T.clientY};s=Es,document.body.classList.toggle("touch",s),i();let a=_e("stage"),o=()=>Math.floor(Math.random()*eh),l=new sa(Math.random,o()),c=new Rc({canvas:a,antialias:!1,powerPreference:"high-performance"}),h={},d=T=>(mt.real=T,h[T?"real":"pixel"]??=new $c(c,l)),u=d(ct.real??!Es),f=0,g="title",v=new Kc(_e("pad"),r),p=Mp(),m=null,b=new Set,M={l:!1,r:!1},_=!1,A=u.tex.liveries,S=T=>{ct.paint=l.paint=T%A.length,u.car.livery(ct.paint),bi(),document.querySelectorAll("[data-paint]").forEach(F=>F.setAttribute("aria-pressed",String(Number(F.dataset.paint)===ct.paint)))};for(let T of document.querySelectorAll(".paints"))A.forEach((F,se)=>{let $=document.createElement("button");$.textContent=F.name,$.dataset.paint=String(se),$.addEventListener("click",()=>S(se)),T.append($)});S(ct.paint??1);let x=T=>{u.real!==T&&(_e("load").textContent=T?"\u6B63\u5728\u751F\u6210\u5BEB\u5BE6\u7248":"\u6B63\u5728\u751F\u6210\u50CF\u7D20\u7248",_e("load").hidden=!1,setTimeout(()=>{let F=u;u=d(T),u.reset(l),u.yaw=F.yaw,u.zoom=F.zoom,u.title=F.title,u.cursor=F.cursor,Es&&(F.dispose(),delete h[T?"pixel":"real"]),w(),u.car.livery(ct.paint??1),ct.real=T,bi(),y(),_e("load").hidden=!0},60))},y=()=>document.querySelectorAll("[data-real]").forEach(T=>T.setAttribute("aria-pressed",String(T.dataset.real==="1"===u.real)));document.querySelectorAll("[data-real]").forEach(T=>T.addEventListener("click",()=>x(T.dataset.real==="1"))),y();let C=_e("zoom"),P=T=>{u.zoom=Math.max(34,Math.min(78,T)),C.value=String(u.zoom),ct[s?"near":"zoom"]=u.zoom,bi()};P((s?ct.near:ct.zoom)??(s?54:56)),C.addEventListener("input",()=>P(Number(C.value)));let B=T=>{v.wheel=!T,ct.push=T,bi(),_e("how-keys").textContent=T?"\u5F80\u756B\u9762\u4E0A\u4E0B\u5DE6\u53F3\u958B\u3002\u5F80\u8ECA\u5C3E\u90A3\u908A\u662F\u5012\u8ECA\uFF0C\u8ECA\u982D\u4E0D\u6389\u982D\uFF1B\u60F3\u6389\u982D\u5C31\u5148\u5F80\u65C1\u908A\u958B":"\u524D\u9032\u3001\u715E\u8ECA\u548C\u5012\u8ECA\uFF0CA\u3001D \u662F\u65B9\u5411\u76E4\uFF0C\u8ECA\u6709\u5728\u52D5\u624D\u6703\u8F49",_e("how-stick").textContent=T?"\u6309\u4F4F\u5DE6\u534A\u908A\u5C31\u6709\u6416\u687F\uFF1A\u5F80\u756B\u9762\u54EA\u908A\u63A8\uFF0C\u8ECA\u5C31\u5F80\u90A3\u908A\u958B\u3002\u5F80\u8ECA\u5C3E\u90A3\u908A\u62C9\u662F\u5012\u8ECA\uFF0C\u8ECA\u982D\u4E0D\u6389\u982D\uFF1B\u60F3\u6389\u982D\u5C31\u5148\u5F80\u65C1\u908A\u63A8\u3002\u63A8\u4E00\u534A\u662F\u6162\u6162\u958B\uFF0C\u6BD4\u8F03\u5B89\u975C":"\u6309\u4F4F\u5DE6\u534A\u908A\u5C31\u6709\u6416\u687F\uFF1A\u4E0A\u662F\u524D\u9032\uFF0C\u4E0B\u662F\u5012\u8ECA\uFF0C\u5DE6\u53F3\u662F\u65B9\u5411\u76E4\uFF0C\u90FD\u4EE5\u8ECA\u982D\u70BA\u6E96\u3002\u63A8\u4E00\u534A\u662F\u6162\u6162\u958B\uFF0C\u6BD4\u8F03\u5B89\u975C",document.querySelectorAll("[data-push]").forEach(F=>F.setAttribute("aria-pressed",String(F.dataset.push==="1"===T)))};document.querySelectorAll("[data-push]").forEach(T=>T.addEventListener("click",()=>B(T.dataset.push==="1"))),B(!!ct.push);let G=new _o(Ap,Es?30:23),O=!1,W=()=>ct.quality??G.level,w=()=>{let T=Tp[W()];O=!0,u.quality(T),u.resize(Math.min(devicePixelRatio,T.scale))},z=T=>{ct.quality=T,bi(),T===void 0&&(G=new _o(Ap,Es?30:23)),w(),document.querySelectorAll("[data-q]").forEach(F=>F.setAttribute("aria-pressed",String(F.dataset.q===String(T??"auto"))))};document.querySelectorAll("[data-q]").forEach(T=>T.addEventListener("click",()=>z(T.dataset.q==="auto"?void 0:Number(T.dataset.q)))),z(ct.quality);let I=new Jc(_e("meter")),D=T=>{I.show(T),ct.meter=T,bi(),_e("meter-go").textContent=T?"\u95DC\u6389\u6548\u80FD\u986F\u793A":"\u6253\u958B\u6548\u80FD\u986F\u793A"};_e("meter-go").addEventListener("click",()=>D(!I.on)),D(!!ct.meter);let N=T=>{xp(T),ct.muted=T,bi(),_e("mute").textContent=T?"\u6253\u958B\u8072\u97F3":"\u95DC\u6389\u8072\u97F3"};_e("mute").addEventListener("click",()=>N(!Zc)),N(!!ct.muted);let Y=["\u5728\u68EE\u6797\u88E1\u6700\u4E0D\u986F\u773C","\u6700\u986F\u773C\uFF0C\u88AB\u770B\u5230\u7684\u8DDD\u96E2\u6C92\u6709\u6E1B\u5C11","\u6709\u4E00\u9EDE\u96DC\u8272\uFF0C\u7A0D\u5FAE\u4E0D\u986F\u773C"],te=T=>{g=T,u.title=T==="title";for(let F of["title","pause","dead","won","shop"])_e(F).hidden=F!==T;_e("hud").hidden=_e("tags").hidden=T!=="play",_e("meter").hidden=T!=="play"||!ct.meter,document.body.classList.toggle("playing",T==="play"),T!=="play"&&(b.clear(),M.l=M.r=!1,v.reset())},ne=()=>{Du(),te("play"),a.focus()},Se=(T,F)=>{let se=T!==l.world.seed;se&&(_e("load").textContent="\u6B63\u5728\u9577\u51FA\u68EE\u6797",_e("load").hidden=!1);let $=()=>{l=new sa(Math.random,T),l.paint=ct.paint??1,u.reset(l),f=0,me(),_e("load").hidden=!0,F()};se?setTimeout($,60):$()},J=_e("seed"),me=()=>{let T=String(l.world.seed).padStart(4,"0");J.value=T,document.querySelectorAll(".seed-now").forEach(F=>{F.textContent=T})};me();let k=()=>{let T=parseInt(J.value,10);return Number.isFinite(T)?Math.abs(T)%eh:l.world.seed},Z=()=>{te("title"),_e("go").focus()};_e("seed-form").addEventListener("submit",T=>{T.preventDefault(),Se(k(),Z)}),_e("reroll").addEventListener("click",()=>Se(o(),Z)),_e("go").addEventListener("click",()=>{k()===l.world.seed?ne():Se(k(),ne)}),_e("resume").addEventListener("click",ne),_e("retry").addEventListener("click",()=>{l.respawn(),ne()});for(let T of["again","reset"])_e(T).addEventListener("click",()=>Se(o(),ne));for(let T of["same","same2"])_e(T).addEventListener("click",()=>Se(l.world.seed,ne));let K=(T,F,se=!1)=>{let $=document.createElement("span");$.className=se?"chip lack":"chip",$.style.setProperty("--c",As(Gi(T)));let he=document.createElement("b"),Ue=document.createElement("i");return he.textContent=Gu(T),Ue.textContent=`${ir[T]} ${F}`,$.append(he,Ue),$},ce=T=>vn.filter(F=>T[F]).map(F=>K(F,T[F],l.store[F]<T[F])),ue=(T,F,se,$="")=>{let he=document.createElement(F);return he.textContent=n(se),he.className=$,T.append(he),he};function fe(T="",F=""){_e("shop-store").replaceChildren(...vn.map($=>{let he=K($,l.store[$]);return he.classList.toggle("none",!l.store[$]),he})),_e("shop-note").textContent=n(T);let se=$=>{let he=l.status($.id),Ue=document.createElement("button");Ue.className=`node ${he}${$.id===F?" fresh":""}`,Ue.disabled=he!=="ok",Ue.dataset.id=$.id,ue(Ue,"b",$.name),ue(Ue,"span",$.text);let dt=document.createElement("div");return he==="done"?ue(dt,"em","\u5DF2\u88DD\u4E0A"):(dt.append(...ce($.cost)),ue(dt,"em",he==="ok"?"\u6309\u4E0B\u88FD\u4F5C":he==="short"?"\u6750\u6599\u4E0D\u5920":$===Is?`\u5148\u628A\u4EFB\u5169\u689D\u5206\u652F\u505A\u5230\u5E95\uFF08${l.branches}\uFF0F${rr}\uFF09`:`\u5148\u505A${ar($.id).name}`)),Ue.append(dt),Ue.addEventListener("click",()=>{if(l.build($.id)){let en=l.events;l.events=[],u.play(en,l),Uu(en),fe(`${$.name}\u88DD\u597D\u4E86\u3002${$.text}`,$.id),(_e("shop").querySelector(".ok")??_e("leave")).focus()}}),Ue};_e("shop-tree").replaceChildren(...sr.map($=>{let he=document.createElement("section");return ue(he,"h3",$.name),ue(he,"p",$.note),he.append(...$.nodes.map(se)),he})),_e("shop-core").replaceChildren(se(Is))}let xe=!1,Ie=()=>{ne(),l.modules.has("core")&&!l.gateOpen?(xe||rt("\u5927\u5DEB\u5E2B\u5B88\u5728\u77F3\u9580\u524D","\u8DDF\u8457\u5730\u4E0A\u7684\u7D05\u8272\u71C8\u7C60\u8D70\uFF0C\u5C0F\u5730\u5716\u4E0A\u7684\u7D05\u8272\u62F1\u9580\u5C31\u662F\u77F3\u9580",9e3),xe=!0):xe=!1},He="",It=()=>{te("shop"),fe(He),He="",(_e("shop").querySelector(".ok")??_e("leave")).focus()};_e("leave").addEventListener("click",Ie),addEventListener("keydown",T=>{g==="shop"&&!T.repeat&&(T.code==="Escape"||T.code==="KeyE")&&(T.preventDefault(),T.stopImmediatePropagation(),Ie())}),addEventListener("blur",()=>{g==="play"&&te("pause")}),document.addEventListener("visibilitychange",()=>{document.hidden&&g==="play"&&te("pause")});let Mt=["KeyW","KeyA","KeyS","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space","ShiftLeft","ShiftRight","KeyE","KeyT","KeyG","KeyZ","KeyC","KeyP","Escape"],At=()=>{if(l.safe)return It();l.inHome?rt("\u5927\u5DEB\u5E2B\u9084\u76EF\u8457\u4F60","\u5148\u7529\u6389\u4ED6\uFF0C\u7B49\u4ED6\u96E2\u958B\uFF0C\u624D\u80FD\u6574\u7406\u88DD\u5099"):rt("\u56DE\u5230\u9818\u5730\u624D\u80FD\u6574\u7406\u88DD\u5099","\u5C0F\u5730\u5716\u4E0A\u7684\u5C4B\u5B50\u5C31\u662F\u9818\u5730")},yt=T=>{s!==T&&(s=T,document.body.classList.toggle("touch",T),v.reset(),i(),P((T?ct.near:ct.zoom)??(T?54:56)),we="",w())};addEventListener("pointerdown",T=>{yt(T.pointerType==="touch")},!0),addEventListener("pointermove",T=>{T.pointerType==="mouse"&&(T.movementX||T.movementY)&&yt(!1)}),addEventListener("pointerup",T=>{T.pointerType==="touch"&&Du()},!0),_e("t-pause").addEventListener("click",()=>te("pause")),_e("t-shop").addEventListener("click",At);for(let T of["gesturestart","gesturechange","dblclick"])document.addEventListener(T,F=>F.preventDefault(),{passive:!1});document.addEventListener("contextmenu",T=>{s&&T.preventDefault()}),document.addEventListener("touchmove",T=>{(e||g==="play"||!T.target.closest?.(".sheet"))&&(T.target.type!=="range"||e)&&T.preventDefault()},{passive:!1});{let T=null,F=0,se=0;addEventListener("pointerdown",$=>{T=e?$.target.closest(".sheet"):null,T&&(F=r($).y,se=T.scrollTop)}),addEventListener("pointermove",$=>{T&&(T.scrollTop=se+F-r($).y)});for(let $ of["pointerup","pointercancel"])addEventListener($,()=>{T=null})}C.addEventListener("pointerdown",T=>{if(!e)return;T.preventDefault();let F=C.getBoundingClientRect(),se=he=>P(34+(he.clientY-F.top)/F.height*44),$=()=>{removeEventListener("pointermove",se),removeEventListener("pointerup",$)};se(T),addEventListener("pointermove",se),addEventListener("pointerup",$)}),addEventListener("keydown",T=>{Mt.includes(T.code)&&g==="play"&&yt(!1),!(T.metaKey||T.ctrlKey||g!=="play"||!Mt.includes(T.code))&&(T.preventDefault(),!T.repeat&&(b.add(T.code),T.code==="Space"&&(_=!0),T.code==="KeyE"&&At(),g==="play"&&(T.code==="KeyG"&&x(!u.real),T.code==="KeyT"&&(S((ct.paint??1)+1),rt(`\u5857\u88DD\uFF1A${A[ct.paint].name}`,Y[ct.paint])),(T.code==="KeyP"||T.code==="Escape")&&te("pause"))))}),addEventListener("keyup",T=>b.delete(T.code)),a.addEventListener("contextmenu",T=>T.preventDefault()),a.addEventListener("mousedown",T=>{g!=="play"||s||(T.button===0&&(M.l=!0),T.button===2&&(M.r=!0))}),addEventListener("mouseup",T=>{T.button===0&&(M.l=!1),T.button===2&&(M.r=!1)}),addEventListener("mousemove",T=>{u.cursor.x=T.clientX,u.cursor.y=T.clientY}),a.addEventListener("wheel",T=>{g==="play"&&(T.preventDefault(),P(u.zoom+Math.sign(T.deltaY)*3))},{passive:!1});function an(T){if(u.touch=s,s){let Ue=v.read(l,p,u.yaw,T);return m=Ue.foe,u.lookAt(l,Ue.aim,m),Ue}let F=(...Ue)=>Ue.some(dt=>b.has(dt))?1:0;u.yaw+=(F("KeyZ")-F("KeyC"))*1.6*T;let se=F("KeyD","ArrowRight")-F("KeyA","ArrowLeft"),$=F("KeyW","ArrowUp")-F("KeyS","ArrowDown"),he={...nh(u.point(l)),...ct.push?Fu(l,Sp(se,$,u.yaw),p,T):{x:se,y:$},fire:M.l,net:M.r,crouch:!!F("ShiftLeft","ShiftRight"),dash:_};return _=!1,he}let Jt=0,rt=(T,F="",se=2400)=>{_e("say-main").textContent=n(T),_e("say-sub").textContent=n(F),_e("say").hidden=!1,clearTimeout(Jt),Jt=window.setTimeout(()=>{_e("say").hidden=!0},se)},ut=(T,F,se,$,he=!1)=>{let Ue=u.project(T,Be(T,F)+5,F);if(!Ue)return;let dt=document.createElement("b");dt.textContent=se,dt.className=he?"big":"",dt.style.cssText=`left:${Ue.x}px;top:${Ue.y}px;color:${$}`,_e("floats").append(dt),setTimeout(()=>dt.remove(),900)},ht=new Map,X=_e("radar"),We=X.getContext("2d"),zt=0,Nt=0,ve=0,Bt=new Map;function Ze(T){for(let F of T){if(F.t==="pickup")if(F.kind==="repair")rt("\u8ECA\u9AD4\u4FEE\u597D\u4E00\u4E9B");else if(F.kind==="cell")rt("\u80FD\u91CF\u88DC\u5145");else{let se=F.kind;ut(F.x,F.z,`${ir[se]} +${F.n}`,As(Gi(se)),!0);let $=wo.find(he=>he!==Is&&he.cost[se]&&!l.modules.has(he.id)&&(!ar(he.id)||l.modules.has(ar(he.id).id)));rt(`\u64BF\u5230${ir[se]} ${F.n} \u4EFD`,$?`\u5E36\u56DE\u9818\u5730\u53EF\u4EE5\u7528\u4F86\u505A${$.name}\uFF1A${$.brief}`:"\u5E36\u56DE\u9818\u5730\u5B58\u8D77\u4F86",4500)}else if(F.t==="home"){let se=vn.filter($=>F.got[$]).map($=>`${ir[$]} ${F.got[$]}`).join("\u3001");He=se?`\u9019\u8D9F\u5E36\u56DE\uFF1A${se}\u3002\u8ECA\u4FEE\u597D\u4E86\uFF0C\u80FD\u91CF\u88DC\u6EFF\u4E86\uFF0C\u52D5\u975C\u6B78\u96F6\u3002\u4E2D\u6BB5\u548C\u6DF1\u8655\u4F86\u4E86\u65B0\u7684\u4E00\u6279\u9B54\u6CD5\u5E2B\uFF0C\u9818\u5730\u9644\u8FD1\u7684\u6253\u5012\u5C31\u4E0D\u6703\u518D\u4F86\u3002`:"\u8ECA\u4FEE\u597D\u4E86\uFF0C\u80FD\u91CF\u88DC\u6EFF\u4E86\uFF0C\u52D5\u975C\u4E5F\u6B78\u96F6\u3002",F.fresh||wo.some($=>l.status($.id)==="ok")?It():rt("\u56DE\u5230\u9818\u5730","\u8ECA\u4FEE\u597D\u4E86\uFF0C\u80FD\u91CF\u88DC\u6EFF\u4E86\uFF0C\u52D5\u975C\u6B78\u96F6\u3002\u6309 E \u6253\u958B\u5DE5\u4F5C\u53F0",4e3)}else if(F.t==="block")ut(F.x,F.z,"\u6C92\u5145\u80FD\uFF0C\u649E\u4E0D\u7834","#ff8a66",!0),ut(l.car.x,l.car.z,`\u8ECA\u9AD4 -${H.ram.self}`,"#ff8a66"),performance.now()>Nt&&(Nt=performance.now()+14e3,rt("\u8B77\u76FE\u64CB\u4F4F\u4E86\u885D\u649E","\u63A5\u4ED6\u4E00\u62DB\uFF0C\u8ECA\u982D\u71D2\u7D05\u4E86\u518D\u649E\u3002\u6A5F\u69CD\u4E0D\u53D7\u8B77\u76FE\u5F71\u97FF",5500));else if(F.t==="spill")ve=F.n;else if(F.t==="respawn")rt("\u8ECA\u88AB\u62D6\u56DE\u9818\u5730\u4E86",ve?`\u8EAB\u4E0A\u7684 ${ve} \u4EFD\u6750\u6599\u6389\u5728\u525B\u624D\u7684\u5730\u65B9\uFF0C\u5C0F\u5730\u5716\u4E0A\u9583\u720D\u7684\u5708\u5C31\u662F\uFF0C\u958B\u56DE\u53BB\u5C31\u80FD\u64BF`:"\u5B58\u8457\u7684\u6750\u6599\u548C\u5347\u7D1A\u90FD\u9084\u5728",7e3);else if(F.t==="break")ut(F.x,F.z,"\u8B77\u76FE\u7834\u4E86","#ffd24a",!0);else if(F.t==="throw")(F.grade==="perfect"||l.stats.reflect>=3)&&(ct.learned=!0,bi()),F.grade==="perfect"&&ut(F.x,F.z,F.turns?`\u91D1\u8272\u5C04\u56DE\uFF0C\u8F49\u4E86 ${F.turns} \u5708`:"\u91D1\u8272\u5C04\u56DE","#ffd24a",!0);else if(F.t==="hit"&&F.damage>=9)ut(F.x,F.z,String(Math.round(F.damage)),"#fff");else if(F.t==="ram")ut(F.x,F.z,F.boss?"\u649E\u4E0D\u52D5\u4ED6":F.power?"\u5145\u80FD\u885D\u649E":"\u649E\u98DB",F.boss?"#ff8a66":"#ffd24a",!0),F.power||ut(l.car.x,l.car.z,`\u8ECA\u9AD4 -${F.boss?H.ram.bossSelf:H.ram.self}`,"#ff8a66");else if(F.t==="bump")E("bump",!0,"\u53EA\u628A\u4ED6\u63A8\u958B\u4E86","\u6309\u7A7A\u767D\u9375\u885D\u523A\u624D\u649E\u5F97\u50B7\u4EBA\uFF0C\u4F46\u8ECA\u4E5F\u6703\u53D7\u640D\uFF0C\u800C\u4E14\u5F88\u5435");else if(F.t==="interrupt")ut(F.x,F.z,"\u6253\u65B7","#fff",!0);else if(F.t==="sneak")ut(F.x,F.z,F.back?"\u80CC\u5F8C\u5077\u8972":"\u5077\u8972","#ffd24a",!0);else if(F.t==="hear")ut(F.x,F.z,"\u807D\u5230\u8072\u97F3","#ffb45a");else if(F.t==="early")rt("\u6309\u592A\u65E9\uFF0C\u77F3\u982D\u649E\u7A7F\u4E86\u7DB2\u5B50","\u7B49\u5708\u5708\u7E2E\u5230\u77F3\u982D\u4E0A\u3001\u8B8A\u6210\u91D1\u8272\u518D\u6309");else if(F.t==="smash")ut(F.x,F.z,"\u6253\u788E","#ffd24a",!0);else if(F.t==="counter")ut(F.x,F.z,`\u80FD\u91CF +${F.energy}`,"#7ff6ff",!0),E("power",!0,"\u63A5\u62DB\u6210\u529F\uFF0C\u885D\u649E\u5145\u80FD\u4E86","\u8ECA\u982D\u7684\u9632\u649E\u687F\u71D2\u7D05\u6642\uFF0C\u6309\u7A7A\u767D\u9375\u649E\u4ED6\u3002\u50B7\u5BB3\u52A0\u500D\uFF0C\u8ECA\u4E5F\u4E0D\u6703\u53D7\u640D\uFF0C\u8B77\u76FE\u4E5F\u64CB\u4E0D\u4F4F");else if(F.t==="charge")rt(F.stored?"\u63A5\u4F4F\u9583\u96FB\uFF0C\u6A5F\u69CD\u8D85\u8F09":"\u64CB\u4E0B\u5927\u534A\u9053\u9583\u96FB",F.stored?"":"\u505A\u51FA\u96C6\u96FB\u5854\u5C31\u80FD\u5B8C\u5168\u4E0D\u53D7\u50B7");else if(F.t==="overheat")rt("\u91CD\u529B\u7DB2\u904E\u71B1");else if(F.t==="windOver")ut(F.x,F.z,"\u9F8D\u6372\u98A8\u6253\u6563\u4E86","#ffd24a",!0);else if(F.t==="windGrab")ut(F.x,F.z,"\u6293\u4F4F\u4E86\uFF0C\u5225\u653E\u958B","#7ff6ff",!0);else if(F.t==="windSlip")ut(F.x,F.z,"\u592A\u65E9\u653E\u958B\uFF0C\u6399\u812B\u4E86","#ff8a3c",!0);else if(F.t==="lost")ut(F.x,F.z,"\u8DDF\u4E1F\u4E86","#cfe",!0);else if(F.t==="empty"&&performance.now()>zt)zt=performance.now()+4e3,rt("\u80FD\u91CF\u4E0D\u8DB3","\u8EB2\u5230\u770B\u4E0D\u898B\u4F60\u7684\u5730\u65B9\u505C\u4E0B\u6216\u58D3\u4F4E\uFF0C\u80FD\u91CF\u6703\u5F88\u5FEB\u56DE\u4F86");else if(F.t==="gateOpen")rt("\u5927\u5DEB\u5E2B\u5012\u4E0B\u4E86\uFF0C\u77F3\u9580\u6253\u958B\u4E86","\u5176\u4ED6\u9B54\u6CD5\u5E2B\u90FD\u9003\u8D70\u4E86\u3002\u8DDF\u8457\u91D1\u8272\u7684\u71C8\u7C60\u958B\u5230\u77F3\u9580\uFF0C\u96E2\u958B\u9019\u7247\u68EE\u6797",9e3);else if(F.t==="duel")rt("\u5927\u5DEB\u5E2B\u5B88\u5728\u77F3\u9580\u524D","\u63A5\u4ED6\u7684\u706B\u7403\u5C04\u56DE\u53BB\uFF0C\u8B93\u4ED6\u505C\u4F4F\uFF0C\u518D\u8D81\u4ED6\u505C\u4F4F\u7684\u6642\u5019\u6253",6e3);else if(F.t==="bossHit")F.damage>=9&&ut(F.x,F.z,String(Math.round(F.damage)),"#ffd24a",!0);else if(F.t==="decoy")ut(F.x,F.z,"\u7559\u4E0B\u6B98\u5F71","#7ff6ff",!0);else if(F.t==="decoyPop")ut(F.x,F.z,"\u6B98\u5F71\u6D88\u5931","#cfe");else if(F.t==="steam")ut(F.x,F.z,"\u767D\u9727","#e8f6f4",!0);else if(F.t==="catchMark")ut(F.x,F.z,"\u63A5\u4F4F\u7D05\u5708","#7ff6ff",!0);else if(F.t==="store")F.n>=H.cannon.full&&rt("\u84C4\u80FD\u7832\u5B58\u6EFF\u4E86","\u5C0D\u6E96\u4E4B\u5F8C\u91CD\u65B0\u6309\u4E00\u6B21\u5DE6\u9375\uFF0C\u5C04\u51FA\u91CD\u7832",3500);else if(F.t==="omen")T.some(se=>se.t==="duel")||rt("\u6709\u4EC0\u9EBC\u6771\u897F\u88AB\u5435\u9192\u4E86","\u96E2\u958B\u525B\u624D\u767C\u51FA\u8072\u97F3\u7684\u5730\u65B9\uFF0C\u627E\u63A9\u9AD4\u505C\u4F4F\u3001\u58D3\u4F4E\uFF0C\u7B49\u4ED6\u8D70",6500);else if(F.t==="hunterCome")rt("\u5927\u5DEB\u5E2B\u4F86\u4E86","\u8EB2\u597D\u5225\u88AB\u4ED6\u770B\u5230\u3002\u4E00\u65E6\u88AB\u76EF\u4E0A\uFF0C\u9818\u5730\u4E5F\u85CF\u4E0D\u4F4F\u4F60",4e3);else if(F.t==="hunterSpot")l.modules.has("core")?rt("\u4ED6\u770B\u5230\u4F60\u4E86","\u8B93\u4ED6\u505C\u4F4F\uFF0C\u624D\u6253\u5F97\u50B7\u4ED6",2500):rt("\u4ED6\u770B\u5230\u4F60\u4E86\uFF0C\u5FEB\u8DD1","\u73FE\u5728\u6253\u4E0D\u8D0F\u4ED6\u3002\u6253\u4E2D\u53EA\u80FD\u8B93\u4ED6\u505C\u4E00\u4E0B",3e3);else if(F.t==="hunterLost")rt("\u4ED6\u8DDF\u4E1F\u4E86\uFF0C\u6B63\u5728\u9644\u8FD1\u627E","\u5225\u51FA\u8072\uFF0C\u505C\u4F4F\u5C55\u958B\u8FF7\u5F69",3500);else if(F.t==="hunterStun")ut(F.x,F.z,l.modules.has("core")?"\u4ED6\u505C\u4F4F\u4E86\uFF0C\u5FEB\u6253":"\u4ED6\u505C\u4F4F\u4E86\uFF0C\u5FEB\u8DD1","#ffd24a",!0);else if(F.t==="escape")rt("\u7529\u6389\u4ED6\u4E86","\u68EE\u6797\u6062\u5FA9\u5E73\u975C\u3002\u52D5\u975C\u5927\u4E86\uFF0C\u4ED6\u9084\u6703\u518D\u4F86",5e3);else if(F.t==="spot"){if(ct.seen??=[],!ct.seen.includes(F.el)){ct.seen.push(F.el),bi();let se=nn[F.el];rt(`${se.name}\u9B54\u6CD5\u5E2B\u767C\u73FE\u4F60\u4E86`,se.tip,5e3)}}else if(F.t==="die")setTimeout(()=>{l.phase==="dead"&&(_e("dead-text").textContent=ve?`\u8EAB\u4E0A\u7684 ${ve} \u4EFD\u6750\u6599\u6389\u5728\u9019\u88E1\uFF0C\u958B\u56DE\u4F86\u5C31\u80FD\u64BF\uFF0C\u4E0D\u7528\u91CD\u6253\u3002\u9818\u5730\u88E1\u7684\u6750\u6599\u548C\u5347\u7D1A\u90FD\u9084\u5728\u3002`:"\u9818\u5730\u88E1\u7684\u6750\u6599\u548C\u5347\u7D1A\u90FD\u9084\u5728\u3002",te("dead"))},1300);else if(F.t==="win"){let se=l.stats,$=Math.floor(l.time/60),he=[["\u7528\u6642",`${$} \u5206 ${Math.floor(l.time%60)} \u79D2`],["\u5C04\u56DE\u706B\u7403",`${se.reflect} \u6B21\uFF0C\u91D1\u8272 ${se.perfect} \u6B21`],["\u6253\u788E\u6EFE\u77F3",`${se.smash} \u6B21`],["\u625B\u904E\u9F8D\u6372\u98A8",`${se.wind} \u6B21`],["\u63A5\u4F4F\u9583\u96FB",`${se.charge} \u6B21`],["\u5077\u8972",`${se.sneak} \u6B21`],["\u885D\u649E",`${se.ram} \u6B21\uFF0C\u5145\u80FD ${se.power} \u6B21`],["\u6253\u5012\u9B54\u6CD5\u5E2B",`${se.kill} \u500B`],["\u6253\u7834\u8B77\u76FE",`${se.broke} \u6B21`],["\u56DE\u9818\u5730",`${se.trips} \u8D9F`],["\u7529\u6389\u5927\u5DEB\u5E2B",`${se.escape} \u6B21`],["\u505A\u597D\u7684\u5347\u7D1A",`${l.modules.size} \u500B`],["\u8ECA\u9AD4\u5168\u6BC0",`${l.deaths} \u6B21`]];_e("score").replaceChildren(...he.flatMap(([Ue,dt])=>{let en=document.createElement("dt"),ot=document.createElement("dd");return en.textContent=Ue,ot.textContent=dt,[en,ot]})),te("won")}F.t==="die"&&(ve=T.some(se=>se.t==="spill")?ve:0),F.t==="hurt"&&(_e("hurt").classList.remove("on"),_e("hurt").offsetWidth,_e("hurt").classList.add("on"))}}let Je=!1,L=!1,E=(T,F,se,$)=>{ct.tips??=[],!(!F||ct.tips.includes(T)||!_e("say").hidden)&&(ct.tips.push(T),bi(),rt(se,$,7e3))};function j(){if(l.hunter.state!=="away")return;let T=l.car,F=l.mages.filter($=>$.state==="patrol"||$.state==="search"),se=$=>Math.hypot($.x-T.x,$.z-T.z);E("gate",!l.modules.has("core")&&oe()<24,"\u9019\u662F\u77F3\u9580\uFF0C\u73FE\u5728\u95DC\u8457","\u5927\u5DEB\u5E2B\u5B88\u8457\u9019\u9053\u9580\u3002\u505A\u51FA\u7834\u5492\u6838\u5FC3\u518D\u4F86\uFF0C\u6253\u5012\u4ED6\u9580\u624D\u6703\u958B"),E("mats",F.some($=>se($)<40),"\u6253\u5012\u9B54\u6CD5\u5E2B\u6703\u6389\u6750\u6599","\u4EC0\u9EBC\u9B54\u6CD5\u5C31\u6389\u4EC0\u9EBC\u6750\u6599\u3002\u5E36\u56DE\u9818\u5730\uFF0C\u5C31\u80FD\u63DB\u6210\u8ECA\u5B50\u7684\u5347\u7D1A"),E("haul",l.load>=2,"\u8EAB\u4E0A\u7684\u6750\u6599\u6703\u54D0\u5577\u97FF","\u5E36\u5F97\u8D8A\u591A\u8D8A\u5435\uFF0C\u8FF7\u5F69\u4E5F\u8D8A\u5BB9\u6613\u9732\u9921\u3002\u5C0F\u5730\u5716\u4E0A\u7684\u5C4B\u5B50\u662F\u9818\u5730\uFF0C\u958B\u56DE\u53BB\u505C\u4E0B\u5C31\u80FD\u5378\u8CA8\u3001\u4FEE\u8ECA\uFF0C\u52D5\u975C\u4E5F\u6703\u6B78\u96F6"),E("ward",F.some($=>$.shield&&se($)<34&&l.spots($.x,$.z)),"\u4ED6\u8EAB\u4E0A\u6709\u8B77\u76FE\uFF0C\u6703\u6389\u5169\u4EFD\u6750\u6599","\u8B77\u76FE\u53EA\u64CB\u885D\u649E\uFF0C\u6A5F\u69CD\u7167\u6A23\u6253\u5F97\u50B7\u3002\u60F3\u649E\u4ED6\uFF0C\u5148\u63A5\u4ED6\u4E00\u62DB\uFF0C\u8ECA\u982D\u71D2\u7D05\u4E86\u518D\u649E"),E("scout",F.some($=>se($)<31),"\u524D\u9762\u6709\u4E00\u500B\u9B54\u6CD5\u5E2B\uFF0C\u9084\u6C92\u767C\u73FE\u4F60","\u6309\u4F4F Shift \u58D3\u4F4E\uFF0C\u80FD\u9694\u8457\u63A9\u9AD4\u770B\u5230\u4ED6\u548C\u4ED6\u7684\u8996\u7DDA\u7BC4\u570D"),E("stab",T.crouch&&F.some($=>se($)<24),"\u5730\u4E0A\u7684\u6247\u5F62\u662F\u4ED6\u770B\u5F97\u5230\u7684\u7BC4\u570D","\u6162\u6162\u7E5E\u5230\u80CC\u5F8C\uFF0C\u9760\u8FD1\u518D\u958B\u69CD\uFF0C\u50B7\u5BB3\u9AD8\u5F88\u591A\u3002\u958B\u592A\u5FEB\u6703\u88AB\u807D\u5230"),E("disguise",T.disguise>=1&&F.some($=>se($)<26),"\u93E1\u9762\u8FF7\u5F69\u5C55\u958B","\u4ED6\u8981\u8D70\u5230\u5F88\u8FD1\u624D\u8A8D\u5F97\u51FA\u4F86\u3002\u7B49\u4ED6\u8F49\u8EAB\uFF0C\u518D\u5F9E\u80CC\u5F8C\u958B\u69CD"),E("rest",T.energy<28&&T.hidden,"\u80FD\u91CF\u5FEB\u6C92\u4E86","\u8EB2\u597D\u4E4B\u5F8C\u505C\u4E0B\u6216\u58D3\u4F4E\uFF0C\u80FD\u88DC\u56DE\u4E00\u9EDE\u61C9\u6025\u3002\u60F3\u88DC\u6EFF\u5C31\u7528\u53F3\u9375\u63A5\u62DB"),E("stir",l.hunter.stir>45&&l.hunter.state==="away","\u52D5\u975C\u592A\u5927\u4E86","\u756B\u9762\u4E0A\u65B9\u7684\u52D5\u975C\u6EFF\u4E86\uFF0C\u5927\u5DEB\u5E2B\u5C31\u6703\u4F86\u3002\u5225\u51FA\u8072\u5C31\u6703\u6162\u6162\u4E0B\u964D\uFF0C\u505C\u4F4F\u958B\u8FF7\u5F69\u964D\u5F97\u6700\u5FEB\u3002\u5077\u8972\u6BD4\u6B63\u9762\u958B\u6253\u5B89\u975C")}let pe=(T,F)=>{_e(T).style.transform=`scaleX(${Math.max(0,Math.min(1,F))})`},de=0;function Me(){let T=l.hunter,F=_e("stir"),se=T.state==="away",$={away:T.calming>H.stir.calm?"\u52D5\u975C \u25BC\u25BC \u8FF7\u5F69\u4E2D\uFF0C\u5FEB\u901F\u4E0B\u964D":T.calming>0?"\u52D5\u975C \u25BC \u4E0B\u964D\u4E2D":"\u52D5\u975C",omen:"\u4ED6\u8981\u4F86\u4E86\uFF0C\u5FEB\u96E2\u958B\u8EB2\u597D",search:"\u4ED6\u5728\u627E\u4F60",hunt:"\u88AB\u4ED6\u76EF\u4E0A\u4E86",stun:l.modules.has("core")?"\u4ED6\u505C\u4F4F\u4E86\uFF0C\u5FEB\u6253":"\u4ED6\u505C\u4F4F\u4E86\uFF0C\u5FEB\u8DD1",leave:"\u4ED6\u8D70\u9060\u4E86",dead:"\u68EE\u6797\u5B89\u975C\u4E0B\u4F86\u4E86"}[T.state];_e("stir-text").textContent=$,F.className=T.state==="hunt"?"hunt":se?T.calming>0?T.calming>H.stir.calm?"calm fast":"calm":T.stir>60?"loud":"":"near",pe("stir-bar",se?T.stir/100:T.state==="omen"?1-T.t/(T.duel?H.boss.omen:H.hunter.omen):T.state==="search"?1-T.t/(T.duel?H.boss.guard:H.hunter.patience):T.state==="stun"?T.t/(l.modules.has("core")?H.boss.stun:H.hunter.stun):T.state==="dead"?0:1);let he=T.here?u.project(T.x,Be(T.x,T.z)+9.5,T.z):null,Ue=_e("boss");if(Ue.hidden=!he,he){let dt=t.clientWidth-(s&&he.y<190?260:60);Ue.style.transform=`translate(${Math.max(60,Math.min(dt,he.x))}px,${Math.max(s?70:130,Math.min(t.clientHeight-20,he.y))}px) translate(-50%,-100%)`,_e("boss-life").hidden=!l.modules.has("core"),pe("boss-hp",T.hp/H.boss.hp),pe("boss-bar",T.state==="stun"?1:T.stagger/100),_e("boss-text").textContent=T.state==="stun"?"\u505C\u4F4F\u4E86":T.state==="hunt"?"\u8FFD\u6BBA":T.sense>.02?`\u5BDF\u89BA ${Math.round(Math.min(1,T.sense)*100)}%`:"\u641C\u7D22"}}let we="";function le(){let T=[...l.modules,l.car.cells,l.car.steam,"|",...vn.map(he=>l.carry[he])].join(),F=_e("gear");if(T===we)return;if(we=T,F.replaceChildren(),l.load){let he=document.createElement("div");he.className="haul",he.append(...vn.filter(Ue=>l.carry[Ue]).map(Ue=>K(Ue,l.carry[Ue]))),F.append(he),ue(F,"em","\u9084\u6C92\u9001\u56DE\u9818\u5730\uFF0C\u958B\u5FEB\u6703\u97FF")}let se=[...l.modules],$=se.filter((he,Ue)=>se.length<6||Ue>=se.length-3||he==="cannon"&&l.car.cells||he==="boiler"&&l.car.steam);$.length<se.length&&ue(F,"p",se.filter(he=>!$.includes(he)).map(he=>Ps(he).name).join("\u3001"));for(let he of $){let Ue=document.createElement("div");ue(Ue,"b",Ps(he).name),ue(Ue,"span",he==="cannon"&&l.car.cells?l.car.cells>=H.cannon.full?"\u5B58\u6EFF\u4E86\uFF0C\u6309\u5DE6\u9375\u5C04\u51FA":`\u5B58\u4E86 ${l.car.cells}\uFF0F${H.cannon.full} \u62DB`:he==="boiler"&&l.car.steam?"\u653E\u958B\u53F3\u9375\u5674\u51FA\u767D\u9727":Ps(he).brief),F.append(Ue)}}let oe=()=>Math.round(Math.hypot(l.world.gate.x-l.car.x,l.world.gate.z-l.car.z));function Te(){let T=l.car,F=l.threat(),se=!!F?.near&&!T.net&&l.slots>0&&T.overheated<=0,$=l.orbAim()?.grade==="perfect",he=(Ue,dt,en)=>_e(Ue).classList.toggle(dt,en);he("t-net","now",se||$),he("t-net","off",T.overheated>0||l.slots<=0&&!l.orb),he("t-dash","off",T.thrust<1),he("t-dash","now",T.charged>0),he("t-low","held",T.crouch),he("t-fire","off",T.energy<H.gun.energy),he("t-fire","now",T.cells>=H.cannon.full),_e("t-net-text").textContent=l.orb?"\u653E\u958B\u5C04\u56DE":l.gust?"\u6309\u4F4F":"\u63A5\u62DB",_e("t-shop").hidden=!l.safe}function Fe(){let T=l.car;pe("b-hp",T.hp/H.car.hp),pe("b-en",T.energy/100),pe("b-th",T.thrust/H.car.dashCharges),pe("b-he",T.overheated>0?1:T.heat/100),_e("power").hidden=T.charged<=0,pe("power-bar",T.charged/H.counter.time),_e("k-dash").classList.toggle("lit",T.charged>0),_e("b-en").classList.toggle("over",T.overload>0),_e("row-he").classList.toggle("hot",T.heat>65||T.overheated>0),_e("left").textContent=l.gateOpen?`\u77F3\u9580\u958B\u4E86\uFF0C\u8DDF\u8457\u71C8\u7C60\u8D70\uFF0C${oe()} \u516C\u5C3A`:l.modules.has("core")?`\u5230\u77F3\u9580\u524D\u6253\u6557\u5927\u5DEB\u5E2B\uFF0C${oe()} \u516C\u5C3A`:l.branches>=rr?"\u505A\u51FA\u7834\u5492\u6838\u5FC3":`\u505A\u5230\u5E95\u7684\u5206\u652F ${l.branches}\uFF0F${rr}`,le(),Me(),_e("k-e").hidden=!l.safe,_e("k-dash").classList.toggle("off",T.thrust<1),_e("k-net").classList.toggle("off",T.overheated>0||l.slots<=0&&!l.orb);let F=l.mages.filter(ae=>ae.state==="alert"||ae.state==="search");_e("hide").textContent=l.inHome&&!l.safe?"\u5927\u5DEB\u5E2B\u76EF\u4E0A\u4F60\u4E86\uFF0C\u9818\u5730\u85CF\u4E0D\u4F4F\uFF0C\u4E5F\u4E0D\u80FD\u4FEE\u8ECA\u3002\u5148\u7529\u6389\u4ED6":l.safe?"\u5728\u9818\u5730\u88E1\uFF0C\u8AB0\u90FD\u770B\u4E0D\u5230\u4F60\u3002\u6309 E \u6253\u958B\u5DE5\u4F5C\u53F0":l.fogs.some(ae=>Math.hypot(ae.x-T.x,ae.z-T.z)<H.steam.radius)?"\u767D\u9727\u88E1\uFF0C\u8D70\u5230\u9762\u524D\u624D\u770B\u5F97\u5230\u4F60":T.disguise>=1?"\u93E1\u9762\u8FF7\u5F69\u5C55\u958B\uFF0C\u5E7E\u4E4E\u770B\u4E0D\u5230\u4F60":T.disguise>0?"\u8FF7\u5F69\u5C55\u958B\u4E2D\uFF0C\u5225\u52D5":F.length&&T.hidden?"\u9B54\u6CD5\u5E2B\u770B\u4E0D\u5230\u4F60\uFF0C\u505C\u4E0B\u6216\u58D3\u4F4E\u53EF\u4EE5\u88DC\u4E00\u9EDE\u80FD\u91CF":T.crouch?T.inFern?"\u85CF\u5728\u8568\u53E2\u88E1\uFF0C\u5E7E\u4E4E\u770B\u4E0D\u5230\u4F60":"\u58D3\u4F4E\u4E2D\uFF0C\u505C\u4E0B\u4F86\u6703\u5C55\u958B\u93E1\u9762\u8FF7\u5F69":T.inFern?"\u6309\u4F4F Shift \u8EB2\u9032\u8568\u53E2":"",_e("hide").textContent=n(_e("hide").textContent),_e("hide").hidden=!_e("hide").textContent,s&&Te();let se=0,$=l.orbAim(),he=l.threat(),Ue=_e("warn"),dt="#ffd24a",en=(ae,Ke,Wt,St=!1)=>{Ue.hidden=!1,Ue.classList.toggle("now",St),Ue.style.setProperty("--c",Wt),_e("warn-sign").textContent=ae,_e("warn-text").textContent=n(Ke)};if($){let ae=$.grade==="perfect";ae&&!Je&&Nu(),Je=ae,en("\u8F49",ae?"\u91D1\u8272\uFF0C\u73FE\u5728\u653E\u958B":l.orb.turned<6.28?"\u653E\u958B\u5C31\u6703\u98DB\u5411\u6E96\u661F\uFF0C\u8F49\u6EFF\u4E00\u5708\u66F4\u75DB":"\u7B49\u5B83\u7E5E\u5230\u91D1\u8272\u90A3\u6BB5\u518D\u653E\u958B",ae?dt:"#ff8a3c",ae)}else if(l.gust)Je=!1,se=l.gust.held/l.windHold,en("\u98A8","\u6293\u4F4F\u4E86\uFF0C\u7E7C\u7E8C\u6309\u4F4F","#35d67a",!0);else if(he){let ae=nn[he.el];he.el==="stone"&&he.near&&!L&&Nu(),L=he.el==="stone"&&he.near,Je=!1,l.slots<=0||T.overheated>0?en(ae.sign,T.overheated>0?"\u7DB2\u5B50\u904E\u71B1\uFF0C\u885D\u523A\u6216\u8EB2\u5230\u63A9\u9AD4\u5F8C\u9762":"\u7DB2\u5B50\u9084\u5728\u8655\u7406\u4E0A\u4E00\u62DB\uFF0C\u885D\u523A\u6216\u8EB2\u5230\u63A9\u9AD4\u5F8C\u9762",As(ae.color)):he.near&&!T.net?en(ae.sign,he.el==="fire"||he.el==="wind"?"\u73FE\u5728\u6309\u4F4F\u53F3\u9375":"\u73FE\u5728\u6309\u53F3\u9375",dt,!0):en(ae.sign,ae.tip,As(ae.color))}else Ue.hidden=!0,Je=!1;_e("warn-bar").style.transform=`scaleX(${Math.min(1,se)})`,j();{let ae=or(T.x,T.z);ae>f&&_e("say").hidden&&(f=ae,rt(ae===1?"\u68EE\u6797\u4E2D\u6BB5":"\u68EE\u6797\u6DF1\u8655",ae===1?"\u958B\u59CB\u6709\u5E36\u8B77\u76FE\u7684\u9B54\u6CD5\u5E2B\uFF0C\u4E5F\u6709\u98A8\u548C\u96F7\u7684\u6750\u6599":"\u9019\u88E1\u5E36\u8B77\u76FE\u7684\u6703\u6389\u53E4\u7B26\u77F3\uFF0C\u505A\u9AD8\u7D1A\u5347\u7D1A\u548C\u7834\u5492\u6838\u5FC3\u90FD\u8981\u7528",3200)),l.safe&&(f=0)}for(let ae of l.mages){let Ke=ht.get(ae.id),Wt=Math.hypot(ae.x-T.x,ae.z-T.z),St=ae.state!=="dead"&&ae.state!=="hidden"&&Wt<60&&(l.spots(ae.x,ae.z)||l.senses(ae))?u.project(ae.x,Be(ae.x,ae.z)+4.5,ae.z):null;if(!St){Ke&&(Ke.hidden=!0);continue}Ke||(Ke=document.createElement("div"),Ke.innerHTML="<span></span><i><u></u></i><em></em>"+(ae.level>1?"<strong>\u8B77\u76FE</strong>":""),Ke.style.setProperty("--c",As(nn[ae.el].color)),Ke.children[0].textContent=nn[ae.el].sign,ht.set(ae.id,Ke),_e("tags").append(Ke)),Ke.hidden=!1,Ke.style.transform=`translate(${St.x}px,${St.y>0&&Math.abs(St.x-t.clientWidth/2)<220?Math.max(s?64:118,St.y):St.y}px) translate(-50%,-100%)`;{let qn=Ke.querySelector("strong");if(qn){qn.hidden=!ae.shield;let Kn=l.crackable(ae);qn.classList.toggle("open",Kn),qn.textContent=Kn?"\u73FE\u5728\u649E\u5F97\u7834":"\u8B77\u76FE\u64CB\u885D\u649E"}}Ke.querySelector("u").style.transform=`scaleX(${ae.hp/(ae.level>1?H.shield.hp:H.mage.hp)})`;let xn=ae.state==="stun"?"\u6688":ae.state==="alert"?ae.cast>0?"\u5531\u5492":"":ae.sense>.02?`\u5BDF\u89BA ${Math.round(ae.sense*100)}%`:ae.state==="search"?"\u641C\u7D22":"\u6C92\u767C\u73FE";Ke.children[2].textContent=xn}for(let[ae,Ke]of ht)l.mages.some(Wt=>Wt.id===ae)||(Ke.remove(),ht.delete(ae));for(let ae of l.world.pickups){let Ke=Bt.get(ae),Wt=!ae.taken&&Math.hypot(ae.x-T.x,ae.z-T.z)<17,St=Wt?u.project(ae.x,Be(ae.x,ae.z)+2.6,ae.z):null;if(!St){Ke&&(Ke.remove(),Bt.delete(ae));continue}Ke||(Ke=document.createElement("p"),Ke.style.color=ae.kind==="repair"?"#ff9a7a":ae.kind==="cell"?"#9ff4ff":As(Gi(ae.kind)),Bt.set(ae,Ke),_e("tags").append(Ke)),Ke.textContent=ae.kind==="repair"?T.hp>=H.car.hp?"\u4FEE\u7406\u5305\uFF0C\u8ECA\u9AD4\u5DF2\u6EFF":"\u4FEE\u7406\u5305":ae.kind==="cell"?T.energy>=H.energy.max?"\u96FB\u6C60\uFF0C\u80FD\u91CF\u5DF2\u6EFF":"\u96FB\u6C60":`${ir[ae.kind]} ${ae.n??1}`,Ke.style.transform=`translate(${St.x}px,${St.y}px) translate(-50%,-100%)`}for(let[ae,Ke]of Bt)l.world.pickups.includes(ae)||(Ke.remove(),Bt.delete(ae));let ot=X.width/2,gn=ot/42;We.clearRect(0,0,ot*2,ot*2),We.fillStyle="#0d1614cc",We.beginPath(),We.arc(ot,ot,ot,0,7),We.fill();let ai=Math.cos(u.yaw),Bi=Math.sin(u.yaw),Ln=(ae,Ke,Wt,St,xn=!1)=>{let qn=ae-T.x,Kn=Ke-T.z,ki=(qn*ai-Kn*Bi)*gn,ea=(qn*Bi+Kn*ai)*gn,ta=Math.hypot(ki,ea);if(ta>ot-8){if(!xn)return;ki*=(ot-9)/ta,ea*=(ot-9)/ta}We.fillStyle=Wt,We.fillRect(ot+ki-St,ot+ea-St,St*2,St*2)};for(let ae of l.world.obstacles)ae.kind!=="low"&&ae.kind!=="log"&&Ln(ae.x,ae.z,ae.kind==="pine"||ae.kind==="moss"?"#37553f":"#6f776e",ae.kind==="cliff"?5:2.5);for(let ae of l.world.pickups)if(!ae.taken){let Ke=ae.kind==="repair"||ae.kind==="cell";Ln(ae.x,ae.z,ae.kind==="repair"?"#ff6a4a":ae.kind==="cell"?"#7ff6ff":"#fff",Ke?3:7,!Ke),ae.kind!=="repair"&&ae.kind!=="cell"&&(ae.lost&&performance.now()%700<420&&Ln(ae.x,ae.z,"#fff",11,!0),Ln(ae.x,ae.z,As(Gi(ae.kind)),5,!0))}let nr=l.modules.has("radar");if(l.mages.filter(ae=>ae.state!=="dead"&&(nr||ae.state!=="hidden")).sort((ae,Ke)=>Math.hypot(ae.x-T.x,ae.z-T.z)-Math.hypot(Ke.x-T.x,Ke.z-T.z)).forEach((ae,Ke)=>{!nr&&Ke>1&&!l.spots(ae.x,ae.z)&&!l.senses(ae)&&ae.cast<=0||(ae.shield&&Ln(ae.x,ae.z,"#fff",8,!0),Ln(ae.x,ae.z,As(nn[ae.el].color),6,!0))}),!l.inHome){let ae=qe.x-T.x,Ke=qe.z-T.z,Wt=(ae*ai-Ke*Bi)*gn,St=(ae*Bi+Ke*ai)*gn,xn=Math.hypot(Wt,St);xn>ot-16&&(Wt*=(ot-17)/xn,St*=(ot-17)/xn),We.fillStyle=l.hunter.hot?"#8a4a3a":"#ffc34d",We.beginPath(),We.moveTo(ot+Wt,ot+St-14),We.lineTo(ot+Wt+13,ot+St-1),We.lineTo(ot+Wt+8,ot+St-1),We.lineTo(ot+Wt+8,ot+St+11),We.lineTo(ot+Wt-8,ot+St+11),We.lineTo(ot+Wt-8,ot+St-1),We.lineTo(ot+Wt-13,ot+St-1),We.fill()}{let ae=l.world.gate,Ke=ae.x-T.x,Wt=ae.z-T.z,St=l.gateOpen||l.modules.has("core"),xn=(Ke*ai-Wt*Bi)*gn,qn=(Ke*Bi+Wt*ai)*gn,Kn=Math.hypot(xn,qn);Kn>ot-18&&(xn*=(ot-19)/Kn,qn*=(ot-19)/Kn);let ki=St?1.35+Math.sin(performance.now()/180)*.2:1;We.save(),We.translate(ot+xn,ot+qn),We.scale(ki,ki),We.fillStyle="#0d1614",We.fillRect(-15,-14,30,28),We.fillStyle=l.gateOpen?"#ffd24a":St?"#ff4a22":"#aebbb4",We.fillRect(-13,-11,26,6),We.fillRect(-10,-5,5,16),We.fillRect(5,-5,5,16),We.restore()}l.hunter.here&&Ln(l.hunter.x,l.hunter.z,l.hunter.state==="hunt"?"#ff5a32":"#fff6e0",10,!0),We.save(),We.translate(ot,ot),We.rotate(u.yaw-T.yaw),We.fillStyle="#fff",We.beginPath(),We.moveTo(0,-11),We.lineTo(7,8),We.lineTo(-7,8),We.fill(),We.restore(),_e("cross").classList.toggle("off",!l.inArc(T.aim)&&!T.net&&!l.orb);{let ae=u.cursor;s&&(ae=m&&u.project(m.x,Be(m.x,m.z)+1.8,m.z)),_e("cross").hidden=!ae,ae&&(_e("cross").style.transform=`translate(${ae.x}px,${ae.y}px)`)}}let V=performance.now(),re=0,ge=!1,be=()=>{let T=l.car,F=l.stats;ct.done??=[];for(let[$,he]of[["stone",F.smash],["wind",F.wind]])he>0&&!ct.done.includes($)&&(ct.done.push($),bi());if(!ct.learned&&l.orb)return .55;if(s&&l.orb)return .75;let se=l.threat();return!se?.near||T.net||l.slots<=0||T.overheated>0?1:se.el==="fire"&&!ct.learned?.12:(se.el==="stone"||se.el==="wind")&&!ct.done.includes(se.el)?.2:1};function Ee(T,F){let se=performance.now();if(g==="play"||F){let gn=F??an(T);for(re+=T*(F?1:be());re>=1/60;re-=1/60)l.step(1/60,gn),gn.dash=!1}let $=performance.now(),he=l.events;l.events=[],u.play(he,l),Qb&&(u.shake=0),u.draw(l,T);let Ue=performance.now();Uu(he),Ze(he),g!=="title"&&Fe();let dt=l.car,en=g==="play"?1:0,ot=l.hunter.here?Math.max(0,1-Math.hypot(l.hunter.x-dt.x,l.hunter.z-dt.z)/45):0;if(en&&ot>0&&(de-=T)<=0&&(de=1.15-ot*.65,bp()),Qr("dread",en*l.hunter.dread*1.6),Qr("wind",.05+.12*l.hunter.dread),Qr("engine",en*(.12+Math.hypot(dt.vx,dt.vz)*.035)),Qr("net",en*(dt.net?.25+dt.heat*.004:0)),Qr("storm",en*(l.shots.some(gn=>gn.kind==="wind")?.5:0)),I.on){let gn=u.renderer.info,ai=performance.memory?.usedJSHeapSize??0;I.work({sim:$-se,draw:Ue-$,ui:performance.now()-Ue,programs:gn.programs?.length??0,textures:gn.memory.textures,models:gn.memory.geometries,heap:ai,evs:he,quality:O}),O=!1}}let Pe=/Edg\//.test(navigator.userAgent)?"Edge":/Chrome|CriOS/.test(navigator.userAgent)?"Chrome":/Firefox|FxiOS/.test(navigator.userAgent)?"Firefox":"Safari";function $e(T){if(requestAnimationFrame($e),ge)return;let F=(T-V)/1e3;V=T,Ee(Math.min(.05,F)),I.frame(F*1e3,g==="play",()=>`${u.real?"\u5BEB\u5BE6\u7248":"\u50CF\u7D20\u7248"}\uFF0C\u756B\u8CEA${ct.quality===void 0?"\u81EA\u52D5\uFF0C\u73FE\u5728\u662F":"\u56FA\u5B9A"}${Tp[W()].name}\uFF0C${u.renderer.domElement.width}\xD7${u.renderer.domElement.height}\uFF0C${Pe}`),g==="play"&&ct.quality===void 0&&F<.5&&G.push(F*1e3)!==null&&w()}addEventListener("resize",()=>{i(),w()}),w(),_e("load").hidden=!0,te("title"),s||_e("go").focus(),Object.assign(window,{__game:{get sim(){return l},get view(){return u},setStyle:x,tick:Ee,show:te,pad:v,get touch(){return s},get turned(){return e},stop(){ge=!0},idle:nh,dirX:je,dirZ:Qe,RADIUS:Oe}}),requestAnimationFrame(T=>{V=T,$e(T)})}requestAnimationFrame(()=>setTimeout(()=>{try{ey()}catch(s){_e("load").textContent="\u9019\u500B\u700F\u89BD\u5668\u6253\u4E0D\u958B 3D \u756B\u9762\uFF0C\u8ACB\u63DB\u6700\u65B0\u7248 Chrome \u6216 Safari\uFF0C\u4E26\u78BA\u8A8D\u6709\u958B\u555F\u786C\u9AD4\u52A0\u901F\u3002",console.error(s)}},30));
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
