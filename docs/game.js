var D={car:{hp:100,radius:1.7,speed:12.6,reverse:7.2,crouchSpeed:5.4,boostSpeed:18,accel:2.6,brake:5,turn:2.3,steer:7,spin:1.8,slope:.75,dashSpeed:37.2,dashTime:.28,dashCooldown:.34,dashCharges:3,dashRefill:3},gun:{arc:Math.PI/3,damage:4,rate:7,speed:60,range:38,energy:3.5,overloadTime:5,overloadMult:2.2},noise:{gun:24,dash:17,drive:.958,quiet:6.85},energy:{max:100,trickle:3,trickleCap:40,batteryTrickle:7,batteryCap:65,delay:1.2,lightning:90,cell:25,hide:17,hideBattery:26,hideDelay:.6},net:{range:7,halfAngle:1,drive:.5,busy:.9,timing:.45,heatOpen:9,heatFire:21,cool:26,overheatTime:3,orbitRadius:5,spin:3.7,gold:.55,assist:.35,homing:2.4,damage:45,perTurn:25,maxTurns:2,perfectMult:1.5,throwSpeed:30},counter:{energy:{fire:30,water:30,stone:35,wind:40,bolt:50},time:12,damage:80,stun:1.6,stir:6},stone:{heat:32,early:.6},hammer:{active:.3,shards:7,shardDamage:14},wind:{reach:7,pin:5,hold:1.2,drive:.3,armorHold:.6,boostTime:5,keep:1},stealth:{sight:27,halfAngle:1,near:5,crouch:.5,fern:.15,loseAfter:4,searchTime:11,ambushRange:18,ambushDamage:25,backstab:70,back:Math.PI*.75,backStun:1.8,ambushStun:.6,alarm:16,scan:30},disguise:{time:1.2,sight:.4,spot:6},paint:[.8,1,.9],vision:{around:19,lamp:34,halfAngle:.5,crouch:13},stir:{shot:1,dash:3,spotted:9,kill:7,quietKill:2,loot:6,delay:3,calm:1.35,calmHidden:3.4},ram:{reach:2.5,damage:40,stun:.8,push:17,self:8,stir:30,keep:.12,bossSelf:14,bossReach:3.4},carry:{max:10,rattle:.2,noise:.06,dash:.12,gap:.75,dense:.4,spot:.3,sight:.02},guard:{walk:2.6,pause:2.2},heist:{reach:5,lock:34,time:7,quiet:5,noise:26,grow:5,calm:.3,stir:[2,9],look:17,grace:2,notice:12,search:22,hot:28,again:14,pulse:4,hum:16,weight:5},home:{dock:.5},raid:{on:!1,loud:50,omen:12,far:38,gap:16,warn:4,rest:2,trip:30,waves:[{hp:40,chief:90,every:!1,groups:[["fight","fight","loot"],["fight","fight","loot"],["chief","loot"]]},{hp:50,chief:110,every:!0,groups:[["fight","fight","loot"],["chief","fight","loot"],["chief","fight","loot","loot"]]},{hp:50,chief:120,every:!0,groups:[["chief","fight","loot","loot"],["chief","fight","fight","loot"],["chief","chief","fight","loot","loot"]]}],march:4.8,haul:3.84,flee:6,grab:6,share:.25,most:3,cap:.5,fall:.3,sight:30,give:.9},shield:{hp:130,stun:2.4,through:.75,stir:10,rest:.8,drop:2},veil:{spot:1.6},decoy:{time:7,wait:14,touch:4},steam:{radius:10,time:9,near:3.5},cannon:{full:3,damage:130,radius:1.3,speed:42},twin:{reach:6,heat:25},silent:{stir:.1,noise:.3},jump:{extra:.4,high:4.2},boss:{hp:460,gate:17,omen:4,stun:4,half:.7,guard:60},hunter:{omen:9,enter:46,walk:6.6,run:8.64,sight:30,halfAngle:.95,near:8,spot:4.5,ears:2,patience:24,hunch:.3,keep:9,rest:3,fuse:1.25,blast:4.2,blastDamage:20,wreck:12,shoveRange:5,shoveDamage:18,gunPower:4.5,reflectPower:70,perfectPower:100,stun:3,immune:6,fight:!0,point:!0,lit:.1,ward:!0,wake:!0,aside:17,lane:.9,grace:25},mage:{hp:100,walk:1.8,run:4.32,keepMin:11,keepMax:19,interrupt:40,stun:1.5,mercy:35},chase:{run:9.36,cast:27,cut:1.1,flank:9,guess:1,miss:.5,sight:56,fooled:1.2,search:4.32,roam:14,leash:62,back:4.08},spells:{fire:{windup:1.2,rest:2.2,speed:13,radius:.6,damage:18},water:{windup:1.1,rest:2,speed:12,radius:.7,damage:9},stone:{windup:1.5,rest:2.8,speed:11,radius:1.25,damage:28},wind:{windup:1.7,rest:5,speed:5.5,radius:2.4,damage:13},bolt:{windup:1.6,rest:2.6,speed:0,radius:1.5,damage:22}}},Jt={fire:{sign:"\u706B",name:"\u706B\u7403",color:16726556,tip:"\u6309\u4F4F\u53F3\u9375\u63A5\u4F4F\uFF0C\u7E5E\u5230\u91D1\u8272\u90A3\u6BB5\u6642\u653E\u958B"},water:{sign:"\u6C34",name:"\u6C34\u7403",color:3116543,tip:"\u6309\u4F4F\u53F3\u9375\u5438\u8D70"},stone:{sign:"\u77F3",name:"\u6EFE\u77F3",color:14721068,tip:"\u7B49\u5708\u5708\u7E2E\u5230\u77F3\u982D\u4E0A\uFF0C\u8B8A\u91D1\u8272\u518D\u6309\u53F3\u9375"},wind:{sign:"\u98A8",name:"\u9F8D\u6372\u98A8",color:3528314,tip:"\u9760\u8FD1\u6642\u6309\u4F4F\u53F3\u9375\u6293\u4F4F\uFF0C\u6490\u5230\u6253\u6563"},bolt:{sign:"\u96F7",name:"\u9583\u96FB",color:11824127,tip:"\u9762\u5411\u5B83\u6309\u4F4F\u53F3\u9375\u63A5\u4E0B"}};var Vm=["fire","water","stone","wind","bolt"],qt=[...Vm,"rune"],Zi={fire:"\u706B\u6676",water:"\u51DD\u6C34\u73E0",stone:"\u5CA9\u6838",wind:"\u98A8\u7FBD",bolt:"\u96F7\u7DDA\u5708",rune:"\u53E4\u7B26\u77F3"},Ei=s=>s==="rune"?15983536:Jt[s].color,Rd=s=>s==="rune"?"\u7B26":Jt[s].sign,Qn=[{name:"\u96B1\u853D",note:"\u8EB2\u5F97\u66F4\u4E45\u3001\u66F4\u4E3B\u52D5",nodes:[{id:"radar",name:"\u5075\u6E2C\u96F7\u9054",brief:"\u5C0F\u5730\u5716\u6A19\u51FA\u6240\u6709\u9B54\u6CD5\u5E2B",text:"\u5C0F\u5730\u5716\u6A19\u51FA\u5168\u90E8\u7684\u9B54\u6CD5\u5E2B\uFF0C\u8EB2\u5728\u6697\u8655\u7684\u4E5F\u770B\u5F97\u5230\u3002\u9060\u7684\u5728\u908A\u7DE3\u6709\u5C0F\u9EDE\uFF0C\u5148\u770B\u6E05\u695A\u518D\u6C7A\u5B9A\u7E5E\u6216\u6253",cost:{bolt:1}},{id:"veil",name:"\u884C\u9032\u8FF7\u5F69",brief:"\u58D3\u4F4E\u6162\u6162\u958B\uFF0C\u8FF7\u5F69\u4E0D\u6703\u95DC",text:"\u58D3\u4F4E\u6162\u6162\u958B\uFF0C\u8FF7\u5F69\u4E5F\u4E0D\u6703\u95DC\uFF0C\u53EF\u4EE5\u96B1\u5F62\u7E5E\u5230\u80CC\u5F8C",cost:{water:2}},{id:"decoy",name:"\u6B98\u5F71\u8A98\u990C",brief:"\u88AB\u8FFD\u6642\u885D\u523A\u6703\u7559\u4E0B\u5047\u8ECA",text:"\u88AB\u8FFD\u7684\u6642\u5019\u885D\u523A\uFF0C\u539F\u5730\u6703\u7559\u4E0B\u4E00\u53F0\u6B98\u5F71\u5047\u8ECA\uFF0C\u5927\u5DEB\u5E2B\u548C\u9B54\u6CD5\u5E2B\u90FD\u5148\u53BB\u6253\u5B83",cost:{water:1,fire:1,rune:1}}]},{name:"\u63A5\u62DB",note:"\u628A\u9B54\u6CD5\u8B8A\u6210\u4F60\u7684\u6B66\u5668",nodes:[{id:"hammer",name:"\u788E\u77F3\u939A",brief:"\u6253\u788E\u6EFE\u77F3\u6703\u53CD\u64CA",text:"\u7528\u53F3\u9375\u6253\u788E\u6EFE\u77F3\u6642\uFF0C\u788E\u7247\u6703\u5C04\u5411\u6E96\u661F\uFF0C\u7DB2\u5B50\u4E5F\u4E0D\u6703\u8B8A\u71B1",cost:{stone:1}},{id:"boiler",name:"\u84B8\u6C23\u934B\u7210",brief:"\u63A5\u5230\u6C34\u7403\uFF0C\u653E\u958B\u53F3\u9375\u5674\u9727",text:"\u63A5\u4F4F\u6C34\u7403\u716E\u6210\u84B8\u6C23\uFF0C\u653E\u958B\u53F3\u9375\u5674\u51FA\u4E00\u5927\u7247\u767D\u9727\uFF0C\u5DEB\u5E2B\u770B\u4E0D\u5230\u4F60\uFF0C\u9023\u5927\u5DEB\u5E2B\u4E5F\u6703\u8DDF\u4E1F",cost:{water:1,fire:1}},{id:"twin",name:"\u96D9\u91CD\u7DB2",brief:"\u4E00\u6B21\u63A5\u5169\u62DB",text:"\u4E00\u6B21\u63A5\u5169\u62DB\uFF0C\u9023\u5927\u5DEB\u5E2B\u7684\u7D05\u5708\u4E5F\u63A5\u5F97\u4F4F",cost:{stone:1,wind:1,rune:1}}]},{name:"\u706B\u529B",note:"\u66F4\u5FEB\u6253\u5012\uFF0C\u4F46\u6BD4\u8F03\u5435",nodes:[{id:"battery",name:"\u84C4\u96FB\u7D44",brief:"\u80FD\u91CF\u81EA\u5DF1\u6062\u5FA9\u66F4\u591A",text:"\u80FD\u91CF\u81EA\u5DF1\u6062\u5FA9\u5F97\u66F4\u5FEB\uFF0C\u4E5F\u80FD\u6062\u5FA9\u5230\u66F4\u9AD8",cost:{fire:1}},{id:"coil",name:"\u96C6\u96FB\u5854",brief:"\u63A5\u9583\u96FB\u80FD\u91CF\u88DC\u6EFF",text:"\u7528\u53F3\u9375\u63A5\u4E0B\u9583\u96FB\u6642\u4E0D\u53D7\u50B7\uFF0C\u80FD\u91CF\u5E7E\u4E4E\u88DC\u6EFF\uFF0C\u6A5F\u69CD\u77ED\u66AB\u8D85\u8F09",cost:{bolt:2}},{id:"cannon",name:"\u84C4\u80FD\u7832",brief:"\u63A5\u6EFF\u4E09\u62DB\uFF0C\u5DE6\u9375\u5C04\u91CD\u7832",text:"\u6BCF\u63A5\u4E00\u62DB\u5B58\u4E00\u683C\uFF0C\u5B58\u6EFF\u4E09\u683C\uFF0C\u4E0B\u4E00\u6B21\u6309\u5DE6\u9375\u5C31\u662F\u4E00\u767C\u91CD\u7832\u3002\u6253\u5F97\u7834\u8B77\u76FE\uFF0C\u4E00\u767C\u5C31\u8B93\u5927\u5DEB\u5E2B\u505C\u4F4F",cost:{fire:1,bolt:1,rune:1}}]},{name:"\u6A5F\u52D5",note:"\u9003\u5F97\u6389\uFF0C\u4E5F\u7E5E\u5F97\u904E\u53BB",nodes:[{id:"armor",name:"\u5F37\u5316\u88DD\u7532",brief:"\u9F8D\u6372\u98A8\u4E00\u534A\u6642\u9593\u6253\u6563",text:"\u53F3\u9375\u6293\u4F4F\u9F8D\u6372\u98A8\u5F8C\uFF0C\u4E00\u534A\u6642\u9593\u5C31\u80FD\u6253\u6563\uFF0C\u9084\u6709\u4E00\u9663\u9806\u98A8\u52A0\u901F",cost:{wind:1}},{id:"silent",name:"\u975C\u97F3\u63A8\u9032",brief:"\u885D\u523A\u5E7E\u4E4E\u6C92\u6709\u52D5\u975C",text:"\u885D\u523A\u5E7E\u4E4E\u4E0D\u589E\u52A0\u52D5\u975C\uFF0C\u9760\u8FD1\u6642\u4E5F\u6562\u7528",cost:{wind:1,water:1}},{id:"jump",name:"\u8DF3\u8E8D\u817F",brief:"\u885D\u523A\u80FD\u8DF3\u904E\u5927\u77F3\u548C\u6A39",text:"\u885D\u523A\u6642\u80FD\u8DF3\u904E\u5927\u77F3\u3001\u8001\u6A39\u548C\u65B7\u7246\uFF0C\u76F4\u7DDA\u7529\u958B\u8FFD\u5175",cost:{wind:1,stone:1,rune:1}}]}],ks={id:"core",name:"\u7834\u5492\u6838\u5FC3",brief:"\u5927\u5DEB\u5E2B\u66AB\u505C\u6642\u6253\u5F97\u50B7\u4ED6",text:"\u6C92\u6709\u5B83\uFF0C\u5927\u5DEB\u5E2B\u6253\u4E0D\u6B7B\u3002\u505A\u597D\u4E4B\u5F8C\u958B\u5230\u77F3\u9580\u524D\uFF0C\u4ED6\u6703\u89AA\u81EA\u5B88\u9580\u3002\u5148\u6253\u5230\u4ED6\u505C\u4F4F\uFF0C\u518D\u8D81\u4ED6\u505C\u4F4F\u6642\u6253\uFF0C\u624D\u6703\u6263\u8840",cost:{fire:1,water:1,stone:1,wind:1,bolt:1,rune:1}},mr=2,xa=[...Qn.flatMap(s=>s.nodes),ks],yn=s=>xa.find(e=>e.id===s),Jo=s=>{let e=Qn.find(n=>n.nodes.some(i=>i.id===s))?.nodes??[],t=e.findIndex(n=>n.id===s);return t>0?e[t-1]:null},Fs=()=>({fire:0,water:0,stone:0,wind:0,bolt:0,rune:0});function un(s){return()=>{s=s+1831565813|0;let e=Math.imul(s^s>>>15,1|s);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var Ko=(s,e)=>{let t=Math.imul(s,374761393)+Math.imul(e,668265263);return t=Math.imul(t^t>>>13,1274126177),((t^t>>>16)>>>0)/4294967296};function Pt(s,e){let t=Math.floor(s),n=Math.floor(e),i=s-t,r=e-n,a=i*i*(3-2*i),o=r*r*(3-2*r),l=Ko(t,n),c=Ko(t+1,n),h=Ko(t,n+1),d=Ko(t+1,n+1);return l+(c-l)*a+(h-l)*o+(l-c-h+d)*a*o}var Qo={x:0,z:0,k:1},Oh=(s,e=1)=>{Qo={x:s*137.31%900,z:s*71.77%900,k:e}},Ge=(s,e)=>{s+=Qo.x,e+=Qo.z;let t=Pt(s*.03+9,e*.03)*5;return Qo.k*(1.9*Math.sin(s*.115+e*.06+t)+1.25*Math.sin(e*.19-s*.09+t*.7)+.42*Math.sin(s*.36+e*.27+t)+.13*Math.sin(e*.85+s*.35)+Pt(s*.4,e*.4)*.35)},qe=114,Te={x:0,z:96,r:7.5},Ji={x:0,z:98},bs=(s,e)=>{let t=Math.hypot(s-Te.x,e-Te.z);return t<78?0:t<133?1:2},Pd=1.7,Hm=(s,e,t,n)=>{let i=n[0]-t[0],r=n[1]-t[1],a=Math.max(0,Math.min(1,((s-t[0])*i+(e-t[1])*r)/(i*i+r*r||1)));return Math.hypot(s-t[0]-i*a,e-t[1]-r*a)},el=(s,e,t)=>{let n=1e9;for(let i of s)for(let r=1;r<i.length;r++)n=Math.min(n,Hm(e,t,i[r-1],i[r]));return n},gr=s=>s.kind!=="low"&&s.kind!=="log";function zd(s){let e=qe*2+1,t=new Uint8Array(e*e),n=new Uint8Array(e*e),i=(a,o)=>(o+qe)*e+a+qe;for(let a of s)if(gr(a)){let o=a.r+Pd;for(let l=Math.ceil(a.z-o);l<=a.z+o;l++)for(let c=Math.ceil(a.x-o);c<=a.x+o;c++)Math.abs(c)<=qe&&Math.abs(l)<=qe&&Math.hypot(c-a.x,l-a.z)<o&&(t[i(c,l)]=1)}let r=[[Ji.x,Ji.z]];for(n[i(Ji.x,Ji.z)]=1;r.length;){let[a,o]=r.pop();for(let[l,c]of[[1,0],[-1,0],[0,1],[0,-1]]){let h=a+l,d=o+c;Math.hypot(h,d)>qe-2||n[i(h,d)]||t[i(h,d)]||(n[i(h,d)]=1,r.push([h,d]))}}return(a,o)=>{for(let l=-2;l<=2;l++)for(let c=-2;c<=2;c++){let h=Math.round(a)+c,d=Math.round(o)+l;if(Math.abs(h)<=qe&&Math.abs(d)<=qe&&n[i(h,d)])return!0}return!1}}function Id(s){let e=T=>T[Math.floor(s()*T.length)],t=T=>{for(let z=T.length-1;z>0;z--){let N=Math.floor(s()*(z+1));[T[z],T[N]]=[T[N],T[z]]}return T},n=[],i=[],r=[],a=[],o=[],l=(s()-.5)*1.7,c={x:Math.sin(l)*(qe-2),z:-Math.cos(l)*(qe-2)};for(let[T,z,N,V,J]of[[0,3,34,72,9],[1,4,84,128,11],[2,3,138,184,13]])for(let te=0,Me=0;te<z&&Me<900;Me++){let Z=(s()-.5)*Math.PI,me=N+s()*(V-N),G=Te.x+Math.sin(Z)*me,Y=Te.z-Math.cos(Z)*me;Math.hypot(G,Y)<qe-21&&a.every(K=>Math.hypot(K.x-G,K.z-Y)>37)&&Math.hypot(G-c.x,Y-c.z)>26&&(a.push({x:G,z:Y,r:J,band:T}),te++)}let h=[{x:Te.x,z:Te.z-12},...a],d=(T,z)=>{let N=z.x-T.x,V=z.z-T.z,J=Math.hypot(N,V),te=Math.max(3,Math.round(J/9)),Me=(s()-.5)*.36*J,Z=(s()-.5)*7,me=[];for(let G=0;G<=te;G++){let Y=G/te,K=Math.sin(Y*Math.PI)*Me+Math.sin(Y*Math.PI*2)*Z,se=T.x+N*Y-V/J*K,de=T.z+V*Y+N/J*K,le=Math.hypot(se,de),be=Math.max(qe-11,G===te?999:0);le>be&&(se*=be/le,de*=be/le),me.push([se,de])}return o.push(me),me};o.push([[Te.x,Te.z],[Te.x,Te.z-12]]);let u=(T,z)=>Math.hypot(h[T].x-h[z].x,h[T].z-h[z].z),f=new Set,p=(T,z)=>(f.add(`${Math.min(T,z)},${Math.max(T,z)}`),d(h[T],h[z])),x=[];for(let T=1;T<h.length;T++){let z=0;for(let N=1;N<T;N++)u(T,N)<u(T,z)&&(z=N);x.push({p:p(z,T),band:a[T-1].band})}let m=[];for(let T=0;T<h.length;T++)for(let z=T+1;z<h.length;z++)!f.has(`${T},${z}`)&&u(T,z)<75&&m.push([T,z]);m.sort((T,z)=>u(...T)-u(...z));for(let[T,z]of m.slice(0,4))p(T,z);let g=a.reduce((T,z)=>Math.hypot(z.x-c.x,z.z-c.z)<Math.hypot(T.x-c.x,T.z-c.z)?z:T);d(g,c).push([c.x*1.13,c.z*1.13]);let v=(T,z)=>el(o,T,z),M=["fire","stone","water","wind","bolt"],y=[t(["fire","stone","water",e(M.slice(0,3))]),t([...M,"wind","bolt"]),t([...M,e(M),e(M)])],w=[t([[1],[1],[1,1]]),t([[2],[1,1],[2,1],[1,1]]),t([[2,1],[2,1,1],[2,2]])];a.forEach((T,z)=>{let N=a.findIndex(Me=>Me.band===T.band),V=w[T.band][z-N]??[1],J=s()*6.28,te=T.band>0&&V.length>1&&V[1]===1&&s()<.4;V.forEach((Me,Z)=>{let me=J+Z/V.length*6.28,G=T.r*(.3+s()*.25);r.push({el:y[T.band].pop(),x:T.x+Math.cos(me)*G,z:T.z+Math.sin(me)*G,face:s()*6.28,group:z+1,level:Me,...te&&Z===1?{ambush:13}:{}})})});let S=(T,z,N,V,J,te=s()*6.28)=>{n.push({kind:T,x:z,z:N,r:V,h:J,rot:te,id:n.length})},b=Math.round(qe*1.66);for(let T=0;T<b;T++){let z=T/b*Math.PI*2,N=qe+1+s()*2.5,V=Math.cos(z)*N,J=Math.sin(z)*N;Math.hypot(V-c.x*1.05,J-c.z*1.05)>7&&S("cliff",V,J,3+s()*.9,7+s()*7)}let _=(T,z,N)=>a.every(V=>Math.hypot(T-V.x,z-V.z)>V.r+N)&&Math.hypot(T-Te.x,z-Te.z)>Te.r+7+N,E=x.filter(T=>T.band===1).sort((T,z)=>z.p.length-T.p.length)[0]?.p??[];for(let T=1;T<E.length;T++)for(let z of[0,1/3,2/3])for(let N of[-1,1]){let[V,J]=E[T-1],[te,Me]=E[T],Z=Math.hypot(te-V,Me-J),me=N*(8+s()),G=2.5+s()*.5,Y=V+(te-V)*z-(Me-J)/Z*me,K=J+(Me-J)*z+(te-V)/Z*me;v(Y,K)>G+4.4&&_(Y,K,G)&&Math.hypot(Y,K)<qe-6&&S("cliff",Y,K,G,6+s()*4)}let I=(T,z,N)=>S("rock",T,z,N*1.35,N*1.35*1.75),U=(T,z,N=1.1)=>S("low",T,z,N,1.15),B=(T,z,N)=>{for(let V=-2;V<=2;V++)S("log",T+Math.cos(N)*V*1.2,z-Math.sin(N)*V*1.2,.75,1.1,N)},k=(T,z,N,V)=>{for(let J=0;J<V;J++){let te=J-(V-1)/2;S("wall",T+Math.cos(N)*te*1.3,z-Math.sin(N)*te*1.3,.85,2.6+s()*1.8,N)}},O=(T,z,N,V=3.4,J=5)=>Math.hypot(T,z)<qe-6-N&&v(T,z)>N+V&&r.every(te=>Math.hypot(T-te.x,z-te.z)>N+3)&&n.every(te=>Math.hypot(T-te.x,z-te.z)>te.r+N+J);for(let T of a){let z=(N,V,J)=>{for(let te=0,Me=0;te<N&&Me<80;Me++){let Z=s()*6.28,me=T.r*(.55+s()*.55),G=T.x+Math.cos(Z)*me,Y=T.z+Math.sin(Z)*me;O(G,Y,V)&&(J(G,Y,Z),te++)}};z(2,2.8,(N,V)=>I(N,V,1.7+s()*.4)),T.band>0&&z(1,3.2,(N,V,J)=>k(N,V,-J+Math.PI/2,4+Math.floor(s()*2))),z(1,2.6,(N,V,J)=>B(N,V,-J+1.2+s()*.7)),z(2,1.5,(N,V)=>U(N,V,1.2+s()*.4));for(let N=0,V=0;N<2&&V<60;V++){let J=s()*6.28,te=T.r*(.8+s()*.5),Me=T.x+Math.cos(J)*te,Z=T.z+Math.sin(J)*te;Math.hypot(Me,Z)<qe-6&&i.every(me=>Math.hypot(me.x-Me,me.z-Z)>8)&&n.every(me=>!gr(me)||Math.hypot(me.x-Me,me.z-Z)>me.r+2)&&(i.push({x:Me,z:Z,r:3.2}),N++)}}let q=[];for(let T=0,z=0;T<6&&z<400;z++){let N=e(e(o)),V=N[0]+(s()-.5)*5,J=N[1]+(s()-.5)*5;Math.hypot(V,J)<qe-8&&Math.hypot(V-Te.x,J-Te.z)>90&&q.every(te=>Math.hypot(te.x-V,te.z-J)>28)&&r.every(te=>Math.hypot(te.x-V,te.z-J)>9)&&n.every(te=>Math.hypot(te.x-V,te.z-J)>te.r+2.5)&&(q.push({kind:T%2?"cell":"repair",x:V,z:J}),T++)}let A=(T,z,N)=>{for(let V=0,J=0;V<T&&J<T*40;J++){let te=(s()*2-1)*qe,Me=(s()*2-1)*qe;Math.hypot(te,Me)<qe-2&&_(te,Me,N*.4-1)&&n.every(Z=>Math.hypot(te-Z.x,Me-Z.z)>Z.r+N+7.5)&&q.every(Z=>Math.hypot(te-Z.x,Me-Z.z)>N+3)&&i.every(Z=>Math.hypot(te-Z.x,Me-Z.z)>Z.r)&&v(te,Me)>N+4.6&&(z(te,Me),V++)}};A(10,(T,z)=>i.push({x:T,z,r:3.2}),3),A(56,(T,z)=>S("moss",T,z,1.75,12),2),A(40,(T,z)=>I(T,z,1.7+s()*.9),2.8),A(18,(T,z)=>U(T,z,1.2+s()*.5),1.2),A(90,(T,z)=>S("pine",T,z,.95+s()*.4,17+s()*8),1.2);for(let[T,z,N]of[[-8.6,-1,1.9],[-8.6,2.4,1.9],[9.2,-2.4,1.9]])S("base",Te.x+T,Te.z+z,N,3,0);return{obstacles:n,ferns:i,pickups:q.map(T=>({...T,taken:!1})),spawns:r,camps:a,clearings:[{...Te,r:7},...a],paths:o,gate:c}}function Wm(s){let e=[],t=zd(s.obstacles);s.camps.length<10&&e.push("\u906D\u9047\u9EDE\u653E\u4E0D\u4E0B"),s.pickups.length<6&&e.push("\u88DC\u7D66\u653E\u4E0D\u4E0B");for(let n of[...s.spawns,...s.camps,...s.pickups])t(n.x,n.z)||e.push("\u6709\u5730\u65B9\u958B\u4E0D\u5230");t(s.gate.x,s.gate.z)||e.push("\u77F3\u9580\u958B\u4E0D\u5230");for(let n of s.camps)s.obstacles.filter(i=>gr(i)&&i.r>.8&&Math.hypot(i.x-n.x,i.z-n.z)<n.r+6).length<2&&e.push("\u906D\u9047\u9EDE\u6C92\u6709\u63A9\u9AD4");for(let n of["fire","stone","water","wind","bolt"])s.spawns.some(i=>i.el===n)||e.push("\u5C11\u4E00\u7A2E\u6750\u6599");return s.spawns.some(n=>bs(n.x,n.z)===0&&n.level>1)&&e.push("\u9818\u5730\u9644\u8FD1\u592A\u5F37"),e}function tl(s,e,t){let n=qe*2+1,i=(c,h)=>(h+qe)*n+c+qe,r=new Uint8Array(n*n),a=new Int32Array(n*n).fill(1e9),o=[[1,0,1,0],[-1,0,1,0],[0,1,1,0],[0,-1,1,0],[1,1,0,1],[1,-1,0,1],[-1,1,0,1],[-1,-1,0,1]];for(let c=-qe;c<=qe;c++)for(let h=-qe;h<=qe;h++)Math.hypot(h,c)<qe-1&&(r[i(h,c)]=t(h,c)<3?5:11);for(let c of e)if(gr(c)){let h=c.r+Pd;for(let d=Math.ceil(c.z-h);d<=c.z+h;d++)for(let u=Math.ceil(c.x-h);u<=c.x+h;u++)Math.abs(u)<=qe&&Math.abs(d)<=qe&&Math.hypot(u-c.x,d-c.z)<h&&(r[i(u,d)]=0)}let l=[];for(let c=-3;c<=3;c++)for(let h=-3;h<=3;h++){let d=Math.round(s.x)+h,u=Math.round(s.z)+c;Math.abs(d)<=qe&&Math.abs(u)<=qe&&r[i(d,u)]&&(a[i(d,u)]=0,(l[0]??=[]).push(i(d,u)))}for(let c=0;c<l.length;c++)for(let h of l[c]??[]){if(a[h]!==c)continue;let d=h%n-qe,u=Math.floor(h/n)-qe;for(let[f,p,,x]of o){let m=d+f,g=u+p;if(Math.abs(m)>qe||Math.abs(g)>qe)continue;let v=i(m,g),M=r[v];if(!M)continue;let y=c+(x?Math.round(M*1.41):M);y<a[v]&&(a[v]=y,(l[y]??=[]).push(v))}}return(c,h)=>{let d=Math.round(c),u=Math.round(h),f=1e9;for(let m=0;m<6&&f===1e9;m++)for(let g=-m;g<=m;g++)for(let v=-m;v<=m;v++){let M=Math.round(c)+v,y=Math.round(h)+g;Math.abs(M)<=qe&&Math.abs(y)<=qe&&a[i(M,y)]<f&&(f=a[i(M,y)],d=M,u=y)}let p=[],x=0;for(;f>0&&f<1e9&&p.length<900;){p.push({x:d,z:u});let m=d,g=u;for(let[v,M]of o){let y=d+v,w=u+M;Math.abs(y)<=qe&&Math.abs(w)<=qe&&a[i(y,w)]<f&&(f=a[i(y,w)],m=y,g=w)}if(m===d&&g===u)break;x+=Math.hypot(m-d,g-u),d=m,u=g}return{steps:p,length:x}}}var jo=new Map;function Ld(s=7){Oh(s);let e=jo.get(s);if(!e){let r=un(s),a=1,o=Id(r);for(;Wm(o).length&&a<40;)o=Id(r),a++;e={map:o,tries:a},jo.size>40&&jo.clear(),jo.set(s,e)}let t=e.map,n=null,i=(r,a)=>el(t.paths,r,a);return{key:`forest-${s}`,houses:[],prize:null,bell:null,via:null,...t,seed:s,tries:e.tries,toGate:(r,a)=>(n??=tl(t.gate,t.obstacles,i))(r,a),obstacles:t.obstacles.map(r=>({...r})),pickups:t.pickups.map(r=>({...r})),roadDist:i}}var Bh=1e4;var Dd=s=>typeof s=="string"?s:`#${s.toString(16).padStart(6,"0")}`,nl="#0b1311",Vh="#ffc34d",il="#ff5a32";function Gh(s,e,t,n=!1){s.lineJoin="round",s.beginPath(),e==="mage"||e==="boss"?(s.moveTo(1,-13),s.lineTo(7,4),s.lineTo(13,6),s.lineTo(13,10),s.lineTo(-13,10),s.lineTo(-13,6),s.lineTo(-7,4),s.closePath()):e==="mat"?(s.moveTo(0,-12),s.lineTo(9,0),s.lineTo(0,12),s.lineTo(-9,0),s.closePath()):e==="fix"?(s.rect(-3.5,-10,7,20),s.rect(-10,-3.5,20,7)):e==="cell"?(s.rect(-6,-8,12,18),s.rect(-3,-11,6,3)):e==="home"?(s.moveTo(0,-14),s.lineTo(14,0),s.lineTo(9,0),s.lineTo(9,12),s.lineTo(-9,12),s.lineTo(-9,0),s.lineTo(-14,0),s.closePath()):e==="gate"?(s.rect(-13,-11,26,6),s.rect(-10,-5,5,16),s.rect(5,-5,5,16)):(s.moveTo(0,-13),s.lineTo(9,10),s.lineTo(0,5),s.lineTo(-9,10),s.closePath()),s.strokeStyle=nl,s.lineWidth=6,s.stroke(),n?(s.fillStyle=nl,s.fill(),s.strokeStyle=t,s.lineWidth=3,s.stroke()):(s.fillStyle=t,s.fill()),e==="boss"&&(s.fillStyle=nl,s.fillRect(-5,0,4,4),s.fillRect(2,0,4,4))}var Nd=[["mage","#ffffff",!0,"\u9B54\u6CD5\u5E2B\uFF0C\u9084\u6C92\u767C\u73FE\u4F60"],["mage","#ffffff",!1,"\u9B54\u6CD5\u5E2B\uFF0C\u6B63\u5728\u6253\u4F60"],["boss",il,!1,"\u5927\u5DEB\u5E2B"],["mat","#ffffff",!1,"\u6750\u6599"],["fix","#ff7a5a",!1,"\u4FEE\u7406\u5305\uFF0C\u8ECA\u53D7\u50B7\u624D\u51FA\u73FE"],["cell","#7ff6ff",!1,"\u96FB\u6C60\uFF0C\u80FD\u91CF\u5C11\u624D\u51FA\u73FE"],["home",Vh,!1,"\u9818\u5730"],["gate","#aebbb4",!1,"\u77F3\u9580"]];function Ud(s,e,t){let n=document.createElement("canvas"),i=n.getContext("2d");return n.width=n.height=40,i.translate(20,20),i.scale(1.15,1.15),Gh(i,s,e,t),n}function kd(s){let e=s.car,t=l=>Math.hypot(l.x-e.x,l.z-e.z),n=l=>l.sort((c,h)=>t(c)-t(h))[0];if(s.raid.on){let l=n(s.raid.foes.filter(d=>d.raid.sack.length));if(l)return{x:l.x,z:l.z,text:"\u6436\u56DE\u6750\u6599",color:"#ffffff"};let c=s.raid.next;if(c)return{x:c.x,z:c.z,text:"\u4ED6\u5011\u5F9E\u9019\u88E1\u4F86",color:"#ff8a3c"};let h=n([...s.raid.foes]);return h?{x:h.x,z:h.z,text:"\u6253\u9000\u4ED6\u5011",color:"#ff8a3c"}:null}let i=s.heist?.goal();if(i!==void 0)return i;let r=s.world.gate;if(s.gateOpen)return{x:r.x,z:r.z,text:"\u958B\u9032\u77F3\u9580",color:"#ffd24a",spot:!0};if(s.hunter.state==="hunt"||s.hunter.state==="stun")return null;let a=n(s.world.pickups.filter(l=>!l.taken&&l.lost&&l.kind!=="repair"&&l.kind!=="cell"));if(a)return{x:a.x,z:a.z,text:"\u64BF\u56DE\u6389\u843D\u7684\u6750\u6599",color:"#ffffff"};if(s.modules.has("core"))return{x:r.x,z:r.z,text:"\u627E\u5927\u5DEB\u5E2B\u6C7A\u6230",color:il,spot:!0};if(s.inHome)return null;let o=xa.find(l=>s.status(l.id)==="short"&&qt.every(c=>s.store[c]+s.carry[c]>=(l.cost[c]??0)));return o?{x:Te.x,z:Te.z,text:`\u56DE\u53BB\u505A${o.name}`,color:Vh,spot:!0}:null}function Fd(s,e,t,n,i,r){let a=e/2,o=a/42,l=t.car,c=Math.cos(n),h=Math.sin(n),d=performance.now(),u=r?1.3:1;s.clearRect(0,0,e,e),s.fillStyle="#0d1614cc",s.beginPath(),s.arc(a,a,a,0,7),s.fill();let f=(g,v,M=20)=>{let y=g-l.x,w=v-l.z,S=(y*c-w*h)*o,b=(y*h+w*c)*o,_=Math.hypot(S,b),E=a-M,I=_>E;return I&&(S*=E/_,b*=E/_),{x:a+S,y:a+b,out:I,a:Math.atan2(b,S)}},p=(g,v,M,y=1,w=!1)=>{s.save(),s.translate(g.x,g.y),s.scale(y*u,y*u),Gh(s,v,M,w),s.restore()};s.fillStyle="#48554d";for(let g of t.world.obstacles)if(g.kind==="cliff"){let v=f(g.x,g.z,4);v.out||(s.beginPath(),s.arc(v.x,v.y,Math.max(4,g.r*o),0,7),s.fill())}for(let g of t.world.pickups)if(!g.taken){let v=f(g.x,g.z,12);if(v.out)continue;g.kind==="repair"?l.hp<D.car.hp*.7&&p(v,"fix","#ff7a5a",.75):g.kind==="cell"?l.energy<40&&p(v,"cell","#7ff6ff",.75):p(v,"mat",Dd(Ei(g.kind)),.95)}let x=t.modules.has("radar");if(t.mages.filter(g=>g.state!=="dead"&&(!!g.raid||!t.raid.on)&&(x||g.state!=="hidden")).sort((g,v)=>Math.hypot(v.x-l.x,v.z-l.z)-Math.hypot(g.x-l.x,g.z-l.z)).forEach(g=>{let v=g.state==="alert"||g.state==="stun"||!!g.raid;if(!x&&!v&&!t.spots(g.x,g.z)&&!t.senses(g)&&g.cast<=0)return;let M=f(g.x,g.z,14),y=Dd(Jt[g.el].color);M.out&&!v?(s.fillStyle=y,s.beginPath(),s.arc(M.x+(M.x-a)*.05,M.y+(M.y-a)*.05,4*u,0,7),s.fill()):p(M,"mage",y,M.out?.7:.95,!v)}),!t.heist){let g=f(t.world.gate.x,t.world.gate.z);p(g,"gate",t.gateOpen?"#ffd24a":t.modules.has("core")?il:"#8d9a93",g.out?.8:1)}if(t.inHome||p(f(Te.x,Te.z),"home",t.hunter.hot?"#8a4a3a":Vh,.9),t.hunter.here&&p(f(t.hunter.x,t.hunter.z),"boss",t.hunter.state==="hunt"?il:"#fff6e0",1.4+(t.hunter.state==="hunt"?Math.sin(d/110)*.15:0)),i){let g=f(i.x,i.z,20);d%700<460&&(s.save(),s.translate(g.x,g.y),s.strokeStyle=s.fillStyle=i.color,s.lineWidth=4,g.out&&!i.spot?(s.rotate(g.a),s.beginPath(),s.moveTo(19,0),s.lineTo(2,-17*u),s.lineTo(2,17*u),s.closePath(),s.strokeStyle=nl,s.stroke(),s.fill()):(s.beginPath(),s.arc(0,0,18*u,0,7),s.stroke()),s.restore())}s.save(),s.translate(a,a),s.rotate(n-l.yaw),s.scale(.9*u,.9*u),Gh(s,"car","#fff"),s.restore()}var Hh=s=>s.kind==="cliff"||s.kind==="base"||s.kind==="house",ba=class{constructor(e,t){this.sim=e;this.rnd=t}sim;rnd;static ID=-1;state="away";stir=0;dread=0;x=0;z=0;yaw=0;t=0;sense=0;stagger=0;hp=D.boss.hp;duel=!1;hot=!1;marks=[];charge=0;goal={x:0,z:0};lead={x:0,z:0};pause=0;lost=0;rest=0;turnNo=0;immune=0;shove=0;alarm=0;quiet=9;grace=0;volley=0;volleyT=0;get here(){return this.state==="search"||this.state==="hunt"||this.state==="stun"}get calming(){let e=D.stir;return this.state!=="away"||this.quiet<=e.delay||this.stir<=0?0:this.sim.car.disguise>=1?e.calmHidden:e.calm}add(e){this.sim.raid.on||this.state==="away"&&(this.stir=Math.min(100,this.stir+e*(this.grace>0?.4:1)),this.quiet=0)}hush(){this.state==="away"&&(this.stir=0)}hear(e,t,n){this.sim.raid.on||(this.state==="omen"&&n>30&&(this.lead={x:e,z:t}),!(this.state!=="search"||Math.hypot(e-this.x,t-this.z)>n)&&(this.lead={x:e,z:t},this.goal={x:e,z:t},this.pause=0,this.alarm<=0&&(this.alarm=3,this.t=Math.max(0,this.t-1.5))))}summon(e=this.sim.car.x,t=this.sim.car.z,n=!1){if(this.state!=="away")return;this.duel=n;let i=this.sim.car;this.state="omen",this.t=0,this.stir=100,this.lead={x:e,z:t},this.place();for(let r of this.sim.mages)r.busy=D.hunter.fight&&(r.state==="alert"||r.state==="stun");this.sim.events.push({t:"omen",x:this.x,z:this.z})}place(){let e=this.sim.car,t=-1;for(let n=0;n<12;n++){let i=this.rnd()*Math.PI*2,r=e.x+Math.cos(i)*D.hunter.enter,a=e.z+Math.sin(i)*D.hunter.enter,o=qe-4-Math.hypot(r,a),l=Math.min(o,0)+this.rnd()*.5;(n===0||l>t)&&(t=l,this.x=r,this.z=a)}}dismiss(){this.state!=="dead"&&(this.state="away",this.hot=!1,this.hp=D.boss.hp,this.duel=!1,this.stir=0,this.marks=[],this.grace=D.hunter.grace,this.sense=this.stagger=this.charge=this.volley=0)}get lit(){return this.sim.chapter.lamps?1+D.hunter.lit*this.sim.mages.filter(e=>e.point&&e.state==="alert").length:1}sight(){let e=this.sim.car,t=D.hunter;return this.lit*(e.disguise>=1?(t.spot+this.sim.clatter*D.carry.spot)*this.sim.veiled:t.sight*(e.crouch?e.inFern?.3:.55:1))}sees(){let e=this.sim.car,t=D.hunter,n=Math.hypot(e.x-this.x,e.z-this.z);return!this.here||this.sim.safe||this.sim.fooled(this.x,this.z)||n>this.sight()?!1:(n<t.near*(e.crouch?.6:1)||Math.abs(Lt(Dt(e.x-this.x,e.z-this.z)-this.yaw))<t.halfAngle)&&this.sim.blockAt(this.x,this.z,e.x,e.z,e.crouch)===1}get weak(){return this.state==="stun"&&this.sim.modules.has("core")}hit(e,t=0,n=!1){if(this.weak){this.hp-=t,this.sim.events.push({t:"bossHit",x:this.x,z:this.z,damage:t}),this.hp<=0&&(this.hp=0,this.state="dead",this.t=0,this.marks=[],this.charge=this.volley=this.stir=0,this.sim.events.push({t:"bossDown",x:this.x,z:this.z}));return}this.here&&!this.sim.modules.has("core")&&this.sim.events.push({t:"resist",x:this.x,z:this.z}),!(!this.here||this.state==="stun"||this.immune>0&&!n)&&((this.stagger+=e)>=100?(this.stagger=0,this.immune=D.hunter.immune,this.state="stun",this.t=this.sim.modules.has("core")?D.boss.stun:D.hunter.stun,this.charge=this.volley=0,this.sim.events.push({t:"hunterStun",x:this.x,z:this.z})):this.state==="search"&&this.spot())}bumped(){this.shove=2.5,this.state==="search"&&this.spot()}spot(){this.hot=!0,this.state="hunt",this.sense=1,this.lost=0,this.rest=1.1,this.sim.events.push({t:"hunterSpot",x:this.x,z:this.z})}step(e){let t=D.hunter,n=this.sim.car,i=this.sim.events;this.quiet+=e,this.alarm-=e,this.grace=Math.max(0,this.grace-e),this.immune=Math.max(0,this.immune-e),this.shove=Math.max(0,this.shove-e);let r=this.state==="omen"?Math.min(1,this.t/(this.duel?D.boss.omen:t.omen)):this.here?1:0;if(this.dread+=Math.max(-e*.35,Math.min(e*.6,r-this.dread)),this.stepMarks(e),this.state==="away"){this.stir=Math.max(0,this.stir-this.calming*e),this.stir>=100&&this.summon();return}if(this.state==="dead"){this.t+=e;return}if(this.state==="omen"){(this.t+=e)>=(this.duel?D.boss.omen:t.omen)&&(Math.hypot(this.x-n.x,this.z-n.z)<32&&this.place(),this.state="search",this.t=0,this.sense=0,this.goal={...this.lead},this.yaw=Dt(this.goal.x-this.x,this.goal.z-this.z),i.push({t:"hunterCome",x:this.x,z:this.z}));return}if(this.state==="leave"){(this.t+=e)>2.5&&(this.dismiss(),i.push({t:"escape",x:n.x,z:n.z}),this.sim.stats.escape++);return}if(this.state==="stun"){(this.t-=e)<=0&&(this.state="hunt",this.lost=0,this.rest=.8);return}let a=this.sees(),o=n.x-this.x,l=n.z-this.z,c=Math.hypot(o,l);if(this.stagger=Math.max(0,this.stagger-3*e),this.state==="search"){if(this.t+=e,a){this.sense+=e*(.7+2.2*(1-c/(t.sight*this.lit))),this.yaw=this.turn(Dt(o,l),e*1.5),this.sense>=1&&this.spot();return}this.sense=Math.max(0,this.sense-e*.4),this.pause>0?(this.pause-=e,this.yaw+=Math.sin(this.t*1.7)*1.7*e,this.pause<=0&&this.next()):this.walk(this.goal.x,this.goal.z,t.walk,e)&&(this.pause=1.8,this.wreck()),this.t>(this.duel?D.boss.guard:t.patience)&&(this.state="leave",this.t=0,i.push({t:"hunterLeave",x:this.x,z:this.z}));return}let h=this.sim.decoy;if(h){this.charge=this.volley=0,this.yaw=this.turn(Dt(h.x-this.x,h.z-this.z),e*3),(Math.hypot(h.x-this.x,h.z-this.z)<D.decoy.touch||this.walk(h.x,h.z,t.run,e))&&(this.sim.popDecoy(),this.marks.push({x:this.x,z:this.z,t:t.fuse}),this.state="search",this.t=0,this.sense=0,this.pause=1.8,this.lead={x:this.x,z:this.z},i.push({t:"hunterLost",x:this.x,z:this.z}));return}if(a)this.lost=0,this.lead={x:n.x+n.vx*.8,z:n.z+n.vz*.8},this.yaw=this.turn(Dt(o,l),e*3),c>t.keep&&this.walk(n.x,n.z,t.run,e);else if(this.lost+=e,this.walk(this.lead.x,this.lead.z,t.run,e)&&this.lost>1.2||this.lost>4){this.state="search",this.t=0,this.sense=.3,this.pause=1.8,this.charge=this.volley=0,i.push({t:"hunterLost",x:this.x,z:this.z}),this.wreck();return}if(c<t.shoveRange&&this.shove<=0&&n.dash<=0){this.shove=2.5;let d=Dt(o,l);n.kx=st(d)*22,n.kz=rt(d)*22,n.v*=.3,this.sim.hurt(t.shoveDamage,"\u5927\u5DEB\u5E2B\u9707\u958B"),i.push({t:"blast",x:this.x,z:this.z,r:t.shoveRange},{t:"hurt",x:n.x,z:n.z})}if(this.volley>0&&(this.volleyT-=e)<=0){this.volley--,this.volleyT=.42;let d=D.spells.fire,u=c/d.speed*.5,f=Dt(o+n.vx*u,l+n.vz*u);this.sim.shoot("fire",this.x+st(f)*2.5,this.z+rt(f)*2.5,f,d.speed*1.15,d.radius,4.5,d.damage)}if(this.volley<=0&&(this.charge=Math.max(0,this.charge-e)),(this.rest-=e)<=0&&a)if(this.rest=t.rest*(this.hp<D.boss.hp/2?D.boss.half:1),this.charge=1.1,this.turnNo++%2)this.volley=3,this.volleyT=.5;else for(let d=0;d<3;d++){let u=.35+d*.55;this.marks.push({x:n.x+n.vx*u+(this.rnd()-.5)*3,z:n.z+n.vz*u+(this.rnd()-.5)*3,t:t.fuse+d*.28})}}stepMarks(e){let t=D.hunter,n=this.sim.car;for(let i of this.marks)if((i.t-=e)<=0){this.sim.events.push({t:"blast",x:i.x,z:i.z,r:t.blast});for(let r of[...this.sim.world.obstacles])!Hh(r)&&Math.hypot(r.x-i.x,r.z-i.z)<t.blast+r.r*.5&&this.sim.topple(r);if(this.sim.catchMark(i))continue;Math.hypot(n.x-i.x,n.z-i.z)<t.blast+.6&&n.dash<=0&&(this.sim.hurt(t.blastDamage,"\u7D05\u5708\u7206\u70B8"),this.sim.events.push({t:"hurt",x:n.x,z:n.z}))}this.marks=this.marks.filter(i=>i.t>0)}next(){let e=this.sim.car,t=this.rnd()<D.hunter.hunch,n=this.rnd()*Math.PI*2,i=5+this.rnd()*13,r=t?e:this.lead;this.goal={x:r.x+Math.cos(n)*i,z:r.z+Math.sin(n)*i};let a=Math.hypot(this.goal.x,this.goal.z),o=qe-4;a>o&&(this.goal.x*=o/a,this.goal.z*=o/a)}wreck(){let e=D.hunter.wreck,t=null;for(let n of this.sim.world.obstacles){if(Hh(n)||n.kind==="log"||n.kind==="low")continue;let i=Math.hypot(n.x-this.x,n.z-this.z);i<e&&(e=i,t=n)}t&&(this.marks.push({x:t.x,z:t.z,t:D.hunter.fuse}),this.charge=1)}turn(e,t){return Lt(this.yaw+Math.max(-t,Math.min(t,Lt(e-this.yaw))))}walk(e,t,n,i){let r=Dt(e-this.x,t-this.z);if(Math.hypot(e-this.x,t-this.z)<2.5)return!0;this.x+=st(r)*n*i,this.z+=rt(r)*n*i,this.state==="search"&&(this.yaw=this.turn(r,i*2.2));let a=this.x-Te.x,o=this.z-Te.z,l=Math.hypot(a,o)||1,c=Te.r+5;l<c&&!this.hot&&(this.x=Te.x+a/l*c,this.z=Te.z+o/l*c);for(let h of[...this.sim.world.obstacles])!Hh(h)&&Math.hypot(h.x-this.x,h.z-this.z)<h.r+1.4&&this.sim.topple(h);return!1}};var vs={x:0,z:38,r:70},Od=[[[0,96],[0,66],[0,47],[0,29],[0,10.5],[0,0]],[[-46,47],[46,47]],[[-46,29],[46,29]],[[-46,10.5],[46,10.5]],[[-24,66],[-24,-22],[24,-22],[24,66]],[[0,66],[-24,66]],[[0,66],[24,66]],[[-24,-13],[-12,-13]],[[24,-6.5],[12,-6.5]]],Xm=[[-12.2,56.5,13,9,0],[12.4,56,14,10,1],[-35,57,11,9,2],[35,56,12,10,0],[12.2,38,14,9.5,2],[-34.5,38,12,10,1],[35,38,11,10,1],[-12.2,19.8,14,9,1],[12.6,19.5,13,9,0],[35.5,20,11,9,2],[-35,-5,10,15,0],[35,-5,10,15,1]],sl={l:-17,r:17,t:-18,b:6},qm=[4,-13,16,7,2],$m=[[[-17,6],[-5,6]],[[5,6],[17,6]],[[17,6],[17,-2.5]],[[17,-10.5],[17,-18]],[[17,-18],[-17,-18]],[[-17,-18],[-17,-17]],[[-17,-9],[-17,6]]],Bd={x:-2,z:-4},Gd={x:-13.5,z:2.6},Ym=[{el:"fire",level:1,route:[[0,60],[0,47],[-24,47],[-24,29],[0,29],[0,47]]},{el:"stone",level:1,route:[[24,47],[24,10.5],[2,10.5],[2,29],[24,29]]},{el:"water",level:1,route:[[-24,10.5],[-24,-22],[24,-22],[24,10.5],[24,-22],[-24,-22]]},{el:"bolt",level:1,route:[[-12,-7],[-12,3],[12,3],[12,-7],[12,3],[-12,3]]},{el:"wind",level:2,route:[[0,4]],face:Math.PI}],Zm=[[-21,38],[21.2,60],[-28,20],[28,8],[-21,-17],[21,-15],[-8,40],[-39,12],[30,66]],Jm=[[-9,36],[-15,34],[-6,42.5],[-9,-.5],[9,-2],[-9.5,-11],[30,30],[-29,50]],Vd=s=>({x:s[0],z:s[1]}),Km=(s,e,t,n,i,r)=>{let a=i-t,o=r-n,l=Math.max(0,Math.min(1,((s-t)*a+(e-n)*o)/(a*a+o*o||1)));return Math.hypot(s-t-a*l,e-n-o*l)};function jm(s,e){let t=(o,l,c,h)=>s.every(d=>Km(d.x,d.z,o,l,c,h)>d.r+.6),n=e.length,i=e.map((o,l)=>e.map((c,h)=>l===h?0:t(o.x,o.z,c.x,c.z)?Math.hypot(o.x-c.x,o.z-c.z):1e9));for(let o=0;o<n;o++)for(let l=0;l<n;l++)for(let c=0;c<n;c++)i[l][c]=Math.min(i[l][c],i[l][o]+i[o][c]);let r=new Map,a=(o,l)=>{let c=`${Math.round(o)},${Math.round(l)}`,h=r.get(c);if(h===void 0){let d=1e9;h=0,e.forEach((u,f)=>{let p=Math.hypot(u.x-o,u.z-l)+(t(u.x,u.z,o,l)?0:500);p<d&&(d=p,h=f)}),r.size>400&&r.clear(),r.set(c,h)}return h};return(o,l,c,h)=>{if(t(o,l,c,h))return{x:c,z:h};let d=a(c,h),u=1e9,f={x:c,z:h};return e.forEach((p,x)=>{let m=Math.hypot(p.x-o,p.z-l);m>.8&&m+i[x][d]<u&&t(o,l,p.x,p.z)&&(u=m+i[x][d],f=p)}),f}}function Hd(s=0){Oh(s,.3);let e=un(s+77),t=s%2?-1:1,n=y=>[y[0]*t,y[1]],i=[],r=Od.map(y=>y.map(n)),a=(y,w)=>el(r,y,w),o=(y,w,S,b,_,E=e()*6.28)=>{i.push({kind:y,x:w,z:S,r:b,h:_,rot:E,id:i.length})},l=Math.round(vs.r*1.66);for(let y=0;y<l;y++){let w=y/l*Math.PI*2,S=vs.r+2+e()*2;o("cliff",vs.x+Math.cos(w)*S,vs.z+Math.sin(w)*S,3+e()*.9,6+e()*6)}let c=[...Xm,qm].map(([y,w,S,b,_])=>({x:y*t,z:w,w:S,d:b,h:3.6,roof:_}));for(let y of c){let S=Math.ceil((y.w-3.4)/2.2),b=Math.ceil((y.d-1.7*2)/2.2);for(let _=0;_<=S;_++)for(let E=0;E<=b;E++)(_===0||E===0||_===S||E===b)&&o("house",y.x-y.w/2+1.7+(y.w-1.7*2)*_/S,y.z-y.d/2+1.7+(y.d-1.7*2)*E/b,1.7,y.h,0)}for(let[y,w]of $m){let[S,b]=[n(y),n(w)],_=Math.hypot(b[0]-S[0],b[1]-S[1]),E=Math.max(1,Math.ceil(_/1.3));for(let I=0;I<=E;I++)o("wall",S[0]+(b[0]-S[0])*I/E,S[1]+(b[1]-S[1])*I/E,.85,2.6+e()*.5,S[0]===b[0]?Math.PI/2:0)}for(let y of Jm){let[w,S]=n(y);o("low",w,S,1.3+e()*.3,1.15)}o("moss",-12*t,38,1.75,12),o("moss",-35*t,20,1.75,12);let h=Zm.map(y=>({x:y[0]*t,z:y[1],r:3.2})),d={x:Bd.x*t,z:Bd.z},u=(y,w)=>y>sl.l-5&&y<sl.r+5&&w>sl.t-5&&w<sl.b+5,f=(y,w,S,b)=>{for(let _=0,E=0;_<y&&E<y*40;E++){let I=e()*6.28,U=Math.sqrt(e())*(vs.r+24),B=vs.x+Math.cos(I)*U,k=vs.z+Math.sin(I)*U,O=S();Math.hypot(B,k)<qe&&!u(B,k)&&a(B,k)>O+5&&Math.hypot(B-Te.x,k-Te.z)>Te.r+7+O&&h.every(q=>Math.hypot(q.x-B,q.z-k)>q.r+O)&&i.every(q=>Math.hypot(q.x-B,q.z-k)>q.r+O+(U>vs.r?2:4.5))&&(o(w,B,k,O,b()),_++)}};f(14,"moss",()=>1.75,()=>12),f(12,"rock",()=>2.2+e(),()=>4.5+e()),f(120,"pine",()=>.95+e()*.4,()=>15+e()*8);for(let[y,w,S]of[[-8.6,-1,1.9],[-8.6,2.4,1.9],[9.2,-2.4,1.9]])o("base",Te.x+y,Te.z+w,S,3,0);let p=Ym.map(y=>{let w=y.route.map(n).map(Vd);return{el:y.el,level:y.level,x:w[0].x,z:w[0].z,face:y.face??0,group:1,route:w}}),x=i.filter(gr),m=Od.flat(),g=[...m,...[-24,24].flatMap(y=>[47,29,10.5,-7,-13].map(w=>[y,w])),[0,47],[0,29],[-12,-5],[12,2],[-12,2],[-4,1.5],[-46,66],[46,66],[-46,-12],[46,-12]].map(y=>Vd(n(y))),v=[[-41,47,"repair"],[42,29,"cell"],[-30,-20,"cell"],[30,-20,"repair"]].map(([y,w,S])=>({kind:S,x:y*t,z:w,taken:!1})),M=[[-24,47,9],[24,29,9],[0,29,9],[0,-5,13]].map(([y,w,S],b)=>({x:y*t,z:w,r:S,band:b>2?1:0}));return{seed:s,key:`village-${s}`,tries:1,obstacles:i,ferns:h,pickups:v,spawns:p,camps:M,clearings:[{...Te,r:7},{x:0,z:-4,r:16}],paths:r,gate:{x:0,z:-(qe-2)},roadDist:a,houses:c,prize:d,bell:{x:Gd.x*t,z:Gd.z},via:jm(x,g),toGate:()=>({steps:[],length:0})}}var rl={id:"forest",name:"\u7B2C\u4E00\u7AE0",place:"\u68EE\u6797",map:Ld,gear:[],trade:!0,lamps:!0,loot:null},al={id:"village",name:"\u7B2C\u4E8C\u7AE0",place:"\u6751\u838A",map:Hd,gear:Qn.flatMap(s=>s.nodes.slice(0,2).map(e=>e.id)),trade:!1,lamps:!1,loot:"jump"};var ol=class{constructor(e,t,n){this.sim=e;this.loot=n;this.spot={...t},this.x=t.x,this.z=t.z}sim;loot;state="set";x;z;done=0;strain=0;working=!1;bell=!1;heat=0;since=0;tries=0;chased=0;beat=0;knock=0;spot;get loud(){let e=D.heist;return e.quiet+(e.noise-e.quiet)*Math.min(1,this.strain/e.grow)}get locked(){let e=this.sim;return e.hunter.state==="hunt"||e.mages.some(t=>t.state==="alert"&&Math.hypot(t.x-this.x,t.z-this.z)<D.heist.lock)}get near(){let e=this.sim.car;return Math.hypot(e.x-this.x,e.z-this.z)<D.heist.reach}step(e){let t=this.sim,n=t.car,i=D.heist,r=this.working;if(this.working=this.state==="set"&&this.near&&!this.locked&&Math.abs(n.v)<1&&!n.crouch&&!n.net&&n.dash<=0,this.state==="set"){if(!this.working){this.strain=Math.max(0,this.strain-i.calm*e),r&&t.events.push({t:"workStop",x:this.x,z:this.z,done:this.done});return}r||(this.tries++,this.knock=0,t.events.push({t:"work",x:this.x,z:this.z})),this.strain+=e,this.done=Math.min(1,this.done+e/i.time),t.hunter.add((i.stir[0]+(i.stir[1]-i.stir[0])*Math.min(1,this.strain/i.grow))*e),(this.knock-=e)<=0&&(this.knock=.5,t.noise(this.loud),t.events.push({t:"knock",x:this.x,z:this.z,loud:this.loud/i.noise})),this.done>=1&&(this.since=0,this.take(),t.events.push({t:"stolen",x:this.x,z:this.z}));return}if(this.state==="dropped"){Math.hypot(n.x-this.x,n.z-this.z)<3.4&&(this.take(),t.events.push({t:"regain",x:this.x,z:this.z}),this.ring(i.again));return}if(this.state!=="car")return;if(this.x=n.x,this.z=n.z,this.since+=e,!this.bell){(this.since>i.notice||t.inHome||this.missed())&&this.ring(i.hot);return}this.chased+=e;let a=t.hunter;this.heat>0&&(this.heat=Math.max(0,this.heat-e),a.state==="away"&&this.call(n.x,n.z),(this.beat-=e)<=0&&(this.beat=i.pulse,a.hear(n.x,n.z,999),t.noise(i.hum),t.events.push({t:"pulse",x:n.x,z:n.z})),this.heat<=0&&t.events.push({t:"cooled",x:n.x,z:n.z})),a.hot=this.heat>0||a.state==="hunt"||a.state==="stun",this.heat<=0&&t.safe&&t.docked&&Math.abs(n.v)<1&&(this.state="home",this.x=Te.x,this.z=Te.z,t.burden=0,t.fit(this.loot),t.events.push({t:"fitted",x:n.x,z:n.z}))}take(){this.state="car",this.working=!1,this.sim.burden=D.heist.weight}missed(){let e=D.heist,t=this.spot,n=this.sim;return this.since>e.grace&&n.mages.some(i=>(i.state==="patrol"||i.state==="search")&&Math.hypot(i.x-t.x,i.z-t.z)<e.look&&Math.abs(Lt(Dt(t.x-i.x,t.z-i.z)-i.yaw))<D.stealth.halfAngle&&n.blockAt(i.x,i.z,t.x,t.z,!1)===1)}ring(e){let t=this.sim,n=t.car;this.bell=!0,this.heat=e,this.beat=D.heist.pulse;let i=0;for(let r of t.mages)if(r.state==="patrol"||r.state==="search"){let a=i++%2?this.spot:n;r.state="search",r.t=D.heist.search,r.look=0,r.seen={x:a.x,z:a.z}}t.events.push({t:"bell",x:this.spot.x,z:this.spot.z}),t.hunter.state==="away"?this.call(this.spot.x,this.spot.z):t.hunter.hear(n.x,n.z,999),t.hunter.hot=!0}call(e,t){this.sim.hunter.summon(e,t)}drop(){if(this.state!=="car")return;let e=this.sim,t=e.opening(e.car.x,e.car.z);this.state="dropped",this.x=t.x,this.z=t.z,this.heat=0,e.burden=0,e.events.push({t:"partDrop",...t})}goal(){if(this.state==="set")return{x:this.x,z:this.z,text:"\u85CD\u5716\u7BB1",color:"#7ff6ff"};if(this.state==="dropped")return{x:this.x,z:this.z,text:"\u64BF\u56DE\u85CD\u5716\u7BB1",color:"#7ff6ff"};if(this.state==="car")return this.heat>0||!this.bell||this.sim.hunter.state==="hunt"?null:{x:Te.x,z:Te.z,text:"\u5E36\u85CD\u5716\u7BB1\u56DE\u9818\u5730",color:"#ffc34d",spot:!0}}get task(){return this.state==="set"?`\u76EE\u6A19\uFF1A\u5077\u8D70\u85CD\u5716\u7BB1\uFF08${yn(this.loot).name}\uFF09`:this.state==="dropped"?"\u76EE\u6A19\uFF1A\u64BF\u56DE\u6389\u5728\u8DEF\u4E0A\u7684\u85CD\u5716\u7BB1":this.state==="home"?`${yn(this.loot).name}\u88DD\u597D\u4E86`:this.bell?this.heat>0?`\u5C01\u5370\u9084\u4EAE\u8457\uFF0C\u85CF\u4E0D\u4F4F\uFF0C\u5269 ${Math.ceil(this.heat)} \u79D2`:this.sim.hunter.state==="hunt"?"\u7529\u6389\u5927\u5DEB\u5E2B":"\u5E36\u85CD\u5716\u7BB1\u56DE\u9818\u5730":"\u5F97\u624B\u4E86\uFF0C\u8D81\u6C92\u4EBA\u767C\u73FE\u5FEB\u8D70"}};var Os={x:Te.x+5.2,z:Te.z-2.2},ll=class{constructor(e,t){this.sim=e;this.rnd=t}sim;rnd;state="quiet";t=0;lost=[];back=0;down=0;outcome=null;wave=0;record=[];harmed=null;due=0;gates=[];sent=0;soon=-1;since=0;told=!1;had=0;inn=null;out=[];get on(){return this.state==="omen"||this.state==="fight"}get room(){return Math.max(0,Math.ceil(this.had*D.raid.cap)-this.lost.length-this.foes.reduce((e,t)=>e+t.raid.sack.length,0))}get total(){return qt.reduce((e,t)=>e+this.sim.store[t],0)}get plan(){return D.raid.waves[Math.max(1,this.wave)-1]}get last(){return this.wave>=D.raid.waves.length}get final(){return this.sent>=this.plan.groups.length-1}get armed(){return D.raid.on&&this.state==="quiet"&&!this.last&&this.sim.outings+(this.sim.roamed?1:0)>=this.due}get size(){return this.plan.groups.reduce((e,t)=>e+t.length,0)}get foes(){return this.sim.mages.filter(e=>e.raid&&e.state!=="dead")}get left(){return this.foes.length+this.plan.groups.slice(this.sent).reduce((e,t)=>e+t.length,0)}get next(){return this.state==="omen"?{...this.gates[0],t:D.raid.omen-this.t}:this.state==="fight"&&this.soon>0?{...this.gates[this.sent],t:this.soon}:null}hear(e){this.armed&&this.sim.hunter.state==="away"&&!this.sim.gateOpen&&e>=D.raid.loud&&this.call()}call(){let e=this.sim;this.sweep(!0),this.wave++,this.state="omen",this.t=this.sent=this.since=this.back=this.down=this.had=0,this.soon=-1,this.told=!1,this.lost=[],this.outcome=this.harmed=null,this.inn=tl(Os,e.world.obstacles,()=>99),this.gates=this.entries(this.inn),this.out=this.gates.map(t=>tl(t,e.world.obstacles,()=>99))}drill(e=1){let t=this.sim;this.wave=e-1;for(let n of[...Qn.map(i=>i.nodes[0].id),...Qn.slice(1,3).map(i=>i.nodes[1].id),Qn[0].nodes[1].id,Qn[3].nodes[1].id].slice(0,2+e*2))t.fit(n);for(let n of qt)n!=="rune"&&(t.store[n]=1+e);this.call()}entries(e){let t=D.raid;return[-1,0,1].sort(()=>this.rnd()-.5).map(i=>{let r={x:Te.x,z:Te.z-t.far},a=1e9;for(let o=0;o<14;o++){let l=i*1.05+(this.rnd()-.5)*.5,c=Te.x+Math.sin(l)*t.far,h=Te.z-Math.cos(l)*t.far,d=Math.hypot(c,h),u=qe-6;d>u&&(c*=u/d,h*=u/d);let f=e(c,h);if(!f.steps.length)continue;let p=Math.abs(f.length-t.far);p<a&&(a=p,r={x:f.steps[0].x,z:f.steps[0].z})}return r})}step(e){if(!this.on){this.state==="done"&&(this.t+=e)>3&&(this.sweep(!0),this.last||(this.state="quiet"));return}let t=this.sim,n=D.raid;if(this.t+=e,this.state==="omen"){if(!this.told&&this.t>.2&&(this.told=!0,t.events.push({t:"raidOmen",...this.gates[0]})),this.t<n.omen)return;this.state="fight",this.had=this.total,this.send();return}this.sweep(!1),this.since+=e,this.sent<this.plan.groups.length?this.soon>0?(this.soon-=e)<=0&&this.send():(this.since>n.gap||this.since>3&&this.foes.length<=1)&&(this.soon=n.warn,t.events.push({t:"raidNext",...this.gates[this.sent]})):this.foes.length||this.end(this.lost.length?"partly":"held")}send(){let e=this.sim,t=D.raid,n=this.gates[this.sent],i=this.plan;this.soon=-1,this.since=0,this.plan.groups[this.sent].forEach((r,a,o)=>{let l=r==="chief",c=l?["wind","bolt"]:i.every?["fire","water","stone","fire","water","stone","wind","bolt"]:["fire","water","stone"],h=c[Math.floor(this.rnd()*c.length)],d=(a-(o.length-1)/2)*2.2,u=Math.atan2(-(Te.x-n.x),-(Te.z-n.z)),f=e.recruit(h,90+this.sent,{x:n.x+Math.cos(u)*d,z:n.z-Math.sin(u)*d,face:u},l?2:1),p=l?i.chief:i.hp;Object.assign(f,{hp:p,state:"alert",sense:1,unseen:99,rest:.6+this.rnd(),seen:{x:Te.x,z:Te.z}}),f.raid={fighter:r!=="loot",full:p,grab:0,sack:[],leaving:!1,gate:this.sent,path:[],redo:0},e.mages.push(f)}),this.sent++,e.events.push({t:"raidGroup",...n})}think(e,t,n){let i=e.raid,r=this.sim,a=D.raid;if(i.fighter&&!i.leaving&&(t||e.unseen<a.give||e.cast>0))return i.grab=0,i.path=[],!1;if(e.cast=0,e.unseen+=n,i.leaving)return this.go(e,this.out[i.gate],this.gates[i.gate],i.sack.length?a.haul:a.flee,n)&&(this.lost.push(...i.sack),i.sack.length&&r.events.push({t:"raidGone",x:e.x,z:e.z,n:i.sack.length}),e.state="dead",e.t=99),!0;if(!this.go(e,this.inn,Os,a.march,n))return i.grab=0,!0;let o=Math.min(this.total,this.room);return o?(i.grab===0&&r.events.push({t:"raidGrab",x:e.x,z:e.z}),e.yaw=Math.atan2(-(Te.x+9.2-e.x),-(Te.z-2.4-e.z)),(i.grab+=n)<a.grab||(i.sack=this.take(Math.min(a.most,o,Math.ceil(this.had*a.share))),i.leaving=!0,i.grab=0,i.path=[],r.events.push({t:"raidLoot",x:e.x,z:e.z,n:i.sack.length})),!0):(i.leaving=!0,i.path=[],!0)}take(e){let t=this.sim,n=[];for(;e>0;e--){let i=[...qt].sort((r,a)=>+(r==="rune")-+(a==="rune")||t.store[a]-t.store[r]).find(r=>t.store[r]>0);if(!i)break;t.store[i]--,n.push(i)}return n}go(e,t,n,i,r){let a=e.raid,o=Math.hypot(n.x-e.x,n.z-e.z);if(o<1.6)return!0;if(o<5||o<9&&a.path.length===1&&Math.hypot(a.path[0].x-e.x,a.path[0].z-e.z)<1.6)return this.sim.walk(e,n.x,n.z,i,r),!1;for((!a.path.length||(a.redo-=r)<=0)&&(a.path=t(e.x,e.z).steps,a.redo=1.2);a.path.length>1&&Math.hypot(a.path[0].x-e.x,a.path[0].z-e.z)<1.6;)a.path.shift();let l=a.path[0]??n;return this.sim.walk(e,l.x,l.z,i,r),!1}fallen(e){let t=e.raid,n=t.sack.length;if(this.down++,!!n){for(let i of t.sack)this.sim.store[i]++;t.sack=[],this.back+=n,this.sim.events.push({t:"raidSaved",x:e.x,z:e.z,n})}}fall(){if(!this.on)return;this.state==="omen"&&(this.had=this.total);let e=Math.min(this.room,Math.ceil(this.total*D.raid.fall));for(let t of this.foes)this.lost.push(...t.raid.sack),t.raid.sack=[];this.lost.push(...this.take(e)),this.harmed=this.sim.harm(),this.end("fell")}end(e){let t=this.sim,n=t.car;this.state="done",this.t=0,this.outcome=e,this.record.push({outcome:e,lost:this.lost.length}),this.due=t.outings+D.raid.rest,e!=="fell"&&(t.docked=!0,Object.assign(n,{hp:D.car.hp,energy:D.energy.max,heat:0,thrust:D.car.dashCharges})),t.events.push({t:"raidEnd",x:n.x,z:n.z,outcome:e})}sweep(e){let t=this.sim;t.mages.some(n=>n.raid)&&(t.mages=t.mages.filter(n=>!n.raid||!e&&!(n.state==="dead"&&n.t>3)))}get bill(){let e=Fs();for(let t of this.lost)e[t]++;return e}};var Wh=(s=0)=>({x:0,y:0,aim:s,fire:!1,net:!1,crouch:!1,dash:!1}),Ki=Math.PI*2,Lt=s=>(s=(s+Math.PI)%Ki,(s<0?s+Ki:s)-Math.PI),st=s=>-Math.sin(s),rt=s=>-Math.cos(s),Dt=(s,e)=>Math.atan2(-s,-e),cl=s=>(s=Math.max(0,Math.min(1,s)),s*s*(3-2*s)),Ci=(s,e,t)=>Math.max(e,Math.min(t,s)),va=class s{constructor(e=Math.random,t=0,n=rl){this.chapter=n;this.world=n.map(t),this.rnd=e,this.cover=[...this.world.obstacles],this.hunter=new ba(this,e),this.raid=new ll(this,e),this.mages=this.world.spawns.map(i=>this.freshMage(i.el,i.group,i.ambush??0,{x:i.x,z:i.z,face:i.face,route:i.route},i.level)),this.heist=this.world.prize&&n.loot?new ol(this,this.world.prize,n.loot):null;for(let i of n.gear)this.fit(i)}chapter;world;car={x:Ji.x,z:Ji.z,vx:0,vz:0,yaw:0,aim:0,hp:D.car.hp,energy:70,heat:0,dash:0,dashCd:0,dashDir:1,v:0,steer:0,twist:0,kx:0,kz:0,gunCd:0,sinceShot:9,overheated:0,swing:0,boost:0,soaked:0,overload:0,charged:0,crouch:!1,brace:!1,net:!1,inFern:!1,spinning:0,netAge:9,busy:0,busy2:0,cells:0,steam:!1,lift:0,leap:0,hidden:!0,disguise:0,thrust:D.car.dashCharges};orb=null;gust=null;decoy=null;decoyWait=0;fogs=[];trigger=!1;burden=0;modules=new Set;broken=new Set;made=[];toll={};arrived=0;outings=0;roamed=!1;carry=Fs();store=Fs();docked=!0;parked=0;clank=0;lead=null;mages=[];shots=[];events=[];phase="play";paint=1;rumble=0;watched=!1;dim=0;time=0;gateOpen=!1;deaths=0;stats={reflect:0,perfect:0,smash:0,wind:0,charge:0,interrupt:0,sneak:0,kill:0,escape:0,ram:0,counter:0,power:0,trips:0,broke:0};hunter;raid;heist;cover;nextId=1;rnd;freshMage(e,t,n,i,r){return{id:this.nextId++,el:e,group:t,ambush:n,home:i,level:r,shield:r>1,x:i.x,z:i.z,yaw:i.face,hp:r>1?D.shield.hp:D.mage.hp,state:n?"hidden":"patrol",sense:0,t:0,wander:{x:i.x,z:i.z},cast:0,rest:1,poke:0,caught:!1,push:{x:0,z:0},castYaw:0,seen:{x:0,z:0},unseen:0,trail:{x:0,z:0},look:0,dodge:0,side:this.rnd()<.5?-1:1,moving:!1,leg:0}}recruit(e,t,n,i){return this.freshMage(e,t,0,n,i)}get branches(){return Qn.filter(e=>e.nodes.every(t=>this.owns(t.id))).length}owns(e){return this.modules.has(e)||this.broken.has(e)}fit(e){this.modules.add(e),this.broken.delete(e),this.made.includes(e)||this.made.push(e)}harm(){let e=[...this.made].reverse().find(t=>t!==ks.id&&this.modules.has(t))??null;return e&&(this.modules.delete(e),this.broken.add(e)),e}get spare(){return qt.filter(e=>e!=="rune"&&this.store[e]>0).sort((e,t)=>this.store[t]-this.store[e])[0]??null}get veiled(){return Math.abs(this.car.v)>.6?D.veil.spot:1}fooled(e,t){let n=this.car,i=Math.hypot(n.x-e,n.z-t),r=D.steam;return i<r.near?!1:this.decoy?!0:this.fogs.some(a=>Math.hypot(a.x-n.x,a.z-n.z)<r.radius)}get load(){return qt.reduce((e,t)=>e+this.carry[t],0)}get clatter(){return Math.min(this.load+this.burden,D.carry.max)}get inHome(){return Math.hypot(this.car.x-Te.x,this.car.z-Te.z)<Te.r}get safe(){return this.inHome&&!this.hunter.hot&&this.raid.state!=="fight"}get left(){return this.mages.filter(e=>e.state!=="dead").length}covers(e,t){return e.kind!=="low"&&e.kind!=="log"||t}blockAt(e,t,n,i,r){let a=n-e,o=i-t,l=a*a+o*o||1,c=1;for(let h of this.world.obstacles){if(!this.covers(h,r))continue;let d=((h.x-e)*a+(h.z-t)*o)/l;if(d<=0||d>=c)continue;let u=h.r*.9;(e+a*d-h.x)**2+(t+o*d-h.z)**2<u*u&&(c=d)}return c}hill(e){let t=this.car,n=Ge(e.x,e.z)+2.8,i=Ge(t.x,t.z)+(t.crouch?1.3:3.2),r=Math.ceil(Math.hypot(e.x-t.x,e.z-t.z)/2);for(let a=1;a<r;a++){let o=a/r;if(Ge(e.x+(t.x-e.x)*o,e.z+(t.z-e.z)*o)>n+(i-n)*o)return!0}return!1}sees(e){return!this.safe&&!this.fooled(e.x,e.z)&&this.blockAt(e.x,e.z,this.car.x,this.car.z,this.car.crouch)===1&&!this.hill(e)}get haze(){return 1-.22*this.hunter.dread}topple(e){let t=this.world.obstacles.indexOf(e);t<0||(this.world.obstacles.splice(t,1),this.events.push({t:"topple",x:e.x,z:e.z,id:e.id}))}get called(){return this.hunter.here||this.hunter.state==="omen"}warded(e){return D.hunter.ward&&this.called&&!e.busy&&!e.raid&&e.state!=="dead"&&e.state!=="hidden"}foes(){let e=this.mages.filter(t=>t.state!=="dead"&&t.state!=="hidden"&&!this.warded(t));return this.hunter.here&&e.push({id:ba.ID,x:this.hunter.x,z:this.hunter.z}),e}sightOf(e){let t=this.car,n=D.stealth,i=D.paint[this.paint]??1;return n.sight*(e.state==="search"?1.15:1)*i*(t.crouch?t.inFern?n.fern:n.crouch:1)*(1+(Math.min(1,D.disguise.sight+this.clatter*D.carry.sight)-1)*t.disguise)}senses(e){return this.car.crouch&&e.state!=="dead"&&e.state!=="hidden"&&Math.hypot(e.x-this.car.x,e.z-this.car.z)<D.stealth.scan}noise(e){let t=this.car;if(!this.raid.on){this.hunter.hear(t.x,t.z,e*D.hunter.ears);for(let n of this.mages)(n.state==="patrol"||n.state==="search")&&Math.hypot(n.x-t.x,n.z-t.z)<e&&(n.state==="patrol"&&this.events.push({t:"hear",x:n.x,z:n.z,el:n.el}),n.state="search",n.t=D.stealth.searchTime,n.look=0,n.seen={x:t.x,z:t.z})}}spots(e,t){let n=this.car,i=D.vision,r=e-n.x,a=t-n.z,o=Math.abs(Lt(Dt(r,a)-n.aim)),l=cl(this.dim),c=i.lamp+(i.around-i.lamp)*cl((o/i.halfAngle-.75)/.6),h=(c+(i.crouch-c)*l)*this.haze;return Math.hypot(r,a)<h*.88&&this.blockAt(n.x,n.z,e,t,!1)===1}static hop(e){return e.kind==="rock"||e.kind==="moss"||e.kind==="wall"||e.kind==="low"||e.kind==="log"}over(e){let t=this.car;return this.world.obstacles.some(n=>s.hop(n)&&n.kind!=="low"&&n.kind!=="log"&&Math.hypot(n.x-t.x,n.z-t.z)<n.r+D.car.radius+e)}ghost(){let e=this.car;!this.modules.has("decoy")||this.decoyWait>0||!(this.watched||this.hunter.state==="hunt")||(this.decoy={x:e.x,z:e.z,yaw:e.yaw,t:D.decoy.time},this.decoyWait=D.decoy.wait,this.events.push({t:"decoy",x:e.x,z:e.z}))}popDecoy(){this.decoy&&this.events.push({t:"decoyPop",x:this.decoy.x,z:this.decoy.z}),this.decoy=null}catchMark(e){let t=this.car;return!this.modules.has("twin")||!this.free()||Math.hypot(e.x-t.x,e.z-t.z)>D.twin.reach?!1:(this.occupy(),t.heat=Math.min(95,t.heat+D.twin.heat),this.events.push({t:"catchMark",x:e.x,z:e.z}),this.countered("fire"),!0)}collide(e,t,n,i=!1){for(let o of this.world.obstacles){if(n&&(o.kind==="low"||o.kind==="log")||i&&s.hop(o))continue;let l=e.x-o.x,c=e.z-o.z,h=t+o.r,d=l*l+c*c;if(d<h*h&&d>1e-6){let u=Math.sqrt(d);e.x=o.x+l/u*h,e.z=o.z+c/u*h}}let r=Math.hypot(e.x,e.z),a=qe-2;r>a&&!(this.gateOpen&&Math.hypot(e.x-this.world.gate.x,e.z-this.world.gate.z)<9)&&(e.x*=a/r,e.z*=a/r)}step(e,t){if(this.phase!=="play")return;this.time+=e;let n=this.mages.filter(o=>o.state==="alert"||o.state==="search"),i=this.hunter.sees();this.car.hidden=!i&&!n.some(o=>this.sees(o)),this.watched=i&&this.hunter.state==="hunt"||n.some(o=>o.state==="alert"&&this.sees(o)&&!this.blends(o)),this.stepCar(e,t),this.stepRam(),this.stepTools(e,t),this.stepPickups(),this.stepHome(e),this.raid.step(e);for(let o of this.mages)this.stepMage(o,e);this.hunter.step(e),this.stepShots(e),this.phase==="play"&&this.heist?.step(e);let r=this.hunter,a=this.world.gate;if(this.modules.has("core")&&r.state==="away"&&!this.raid.on&&Math.hypot(this.car.x-a.x,this.car.z-a.z)<D.boss.gate&&(r.summon(this.car.x,this.car.z,!0),this.events.push({t:"duel",x:a.x,z:a.z})),!this.gateOpen&&r.state==="dead"){this.gateOpen=!0,this.shots=[];for(let o of this.mages)o.state!=="dead"&&(o.state="dead",o.t=0);this.events.push({t:"gateOpen",x:a.x,z:a.z})}this.gateOpen&&Math.hypot(this.car.x-this.world.gate.x,this.car.z-this.world.gate.z)<5&&(this.phase="won",this.events.push({t:"win",x:this.world.gate.x,z:this.world.gate.z}))}stepRam(){let e=this.car,t=D.ram,n=this.hunter;if(e.dash>0&&n.here&&Math.hypot(n.x-e.x,n.z-e.z)<t.bossReach){let r=Dt(e.x-n.x,e.z-n.z);if(e.dash=0,e.v=0,e.kx=st(r)*14,e.kz=rt(r)*14,n.weak){let a=e.charged>0;e.charged=0,this.stats.ram++,this.events.push({t:"ram",x:n.x,z:n.z,boss:!1,power:a}),n.hit(0,a?D.counter.damage:t.damage);return}n.bumped(),this.events.push({t:"ram",x:n.x,z:n.z,boss:!0,power:!1},{t:"hurt",x:e.x,z:e.z}),this.hurt(t.bossSelf,"\u649E\u5927\u5DEB\u5E2B");return}for(let r of this.mages){if(r.state==="dead"||r.state==="hidden")continue;let a=Math.hypot(r.x-e.x,r.z-e.z);if(a>=t.reach)continue;let o=a>.05?Dt(r.x-e.x,r.z-e.z):e.yaw;if(e.dash>0){if(this.warded(r)){e.dash=0,e.v=0,e.kx=-st(o)*9,e.kz=-rt(o)*9,this.events.push({t:"ward",x:r.x,z:r.z,el:r.el,id:r.id,ram:!0}),r.state!=="alert"&&r.state!=="stun"&&this.alarm(r);return}if(r.shield&&e.charged<=0){e.dash=0,e.v=0,e.kx=-st(o)*15,e.kz=-rt(o)*15,this.stats.ram++,this.hunter.add(D.shield.stir),this.events.push({t:"block",x:r.x,z:r.z,el:r.el,id:r.id},{t:"hurt",x:e.x,z:e.z}),this.alarm(r),this.hurt(t.self,"\u81EA\u5DF1\u885D\u649E");return}let l=e.charged>0,c=D.counter;e.charged=0,l&&this.stats.power++,e.dash=0,e.v*=t.keep,r.caught=!1,r.push={x:st(o)*t.push,z:rt(o)*t.push},this.stats.ram++,this.hunter.add(l?c.stir:t.stir),this.events.push({t:"ram",x:r.x,z:r.z,boss:!1,power:l}),l||this.events.push({t:"hurt",x:e.x,z:e.z});let h=r.shield;if(h?(r.shield=!1,this.stats.broke++,this.events.push({t:"break",x:r.x,z:r.z,el:r.el}),r.state!=="alert"&&this.alarm(r)):this.damage(r,l?c.damage:t.damage,!1,0),r.hp>0&&(r.state="stun",r.t=h?D.shield.stun:l?c.stun:t.stun,r.cast=0,r.poke=0),l||this.hurt(t.self,"\u81EA\u5DF1\u885D\u649E"),this.phase!=="play")return;continue}r.x=e.x+st(o)*t.reach,r.z=e.z+rt(o)*t.reach,this.collide(r,.6,!1),Math.abs(e.v)>1&&(r.state==="patrol"||r.state==="search")&&(this.events.push({t:"bump",x:r.x,z:r.z}),this.alarm(r))}}countered(e,t=D.counter.energy[e]){let n=this.car;n.energy=Math.min(D.energy.max,n.energy+t),n.charged=D.counter.time,this.stats.counter++,this.events.push({t:"counter",x:n.x,z:n.z,el:e,energy:t}),this.modules.has("cannon")&&n.cells<D.cannon.full&&(n.cells++,this.events.push({t:"store",x:n.x,z:n.z,n:n.cells}))}stepCar(e,t){let n=this.car,i=D.car;for(let M of["dash","dashCd","gunCd","overheated","swing","busy","busy2","boost","soaked","overload","charged","spinning"])n[M]=Math.max(0,n[M]-e);n.sinceShot+=e,n.aim=t.aim,n.crouch=t.crouch&&n.dash<=0,this.dim=Ci(this.dim+(n.crouch?3:-3)*e,0,1),n.brace=!!this.gust,n.thrust=Math.min(i.dashCharges,n.thrust+e/i.dashRefill),n.inFern=this.world.ferns.some(M=>Math.hypot(n.x-M.x,n.z-M.z)<M.r);let r=n.crouch?i.crouchSpeed:n.boost>0?i.boostSpeed:i.speed,a=t.y>=0?t.y*r:t.y*Math.min(r,i.reverse);n.brace?a*=D.wind.drive:n.net&&(a*=D.net.drive),n.soaked>0&&(a*=.6),n.spinning>0&&(a*=.25);let o=st(n.yaw),l=rt(n.yaw),c=(Ge(n.x+o*2.5,n.z+l*2.5)-Ge(n.x-o*2.5,n.z-l*2.5))/5;if(a*=1-Ci(c*Math.sign(a)*i.slope,-.25,.45),t.dash&&n.dashCd<=0&&n.thrust<1)this.events.push({t:"noDash",x:n.x,z:n.z});else if(t.dash&&n.dashCd<=0){n.thrust-=1;let M=this.modules.has("silent");this.noise(D.noise.dash*(M?D.silent.noise:1)),this.hunter.add(D.stir.dash*(1+this.clatter*D.carry.dash)*(M?D.silent.stir:1)),this.ghost(),n.leap=0,n.dash=i.dashTime,n.dashCd=i.dashCooldown,n.dashDir=t.y<0?-1:1,this.events.push({t:"dash",x:n.x,z:n.z})}t.dash&&n.dash>0&&(this.lead=t.lead??null),this.lead!==null&&(n.dash<=0?this.lead=null:n.yaw=this.turn(n.yaw,this.lead,7*e));let h=this.modules.has("jump"),d=h&&n.v!==0&&this.over(1.2);if(h&&n.dash<=0&&n.leap>=0&&n.leap<D.jump.extra&&Math.abs(n.v)>i.dashSpeed*.8&&this.over(0)&&(n.dash=e,n.leap+=e),d&&n.dash>0&&n.lift<.1&&this.events.push({t:"jump",x:n.x,z:n.z}),n.lift+=((d&&n.dash>0?D.jump.high:0)-n.lift)*(1-Math.exp(-(n.dash>0?16:9)*e)),n.dash>0)n.v=n.dashDir*i.dashSpeed;else{let M=a*n.v<0||Math.abs(a)<Math.abs(n.v);n.v+=(a-n.v)*(1-Math.exp(-(M?i.brake:i.accel)*e))}n.steer+=(Ci(t.x,-1,1)-n.steer)*(1-Math.exp(-i.steer*e)),n.yaw=Lt(n.yaw-n.steer*i.turn*Ci(n.v/4,-1,1)*(n.dash>0?1.7:1)*e);let u=n.dash>0?0:Ci(t.spin??0,-1,1)*(n.crouch?.5:1)*(n.brace?D.wind.drive:n.net?D.net.drive:1)*(n.soaked>0?.6:1);(u||n.twist)&&(n.twist+=(u-n.twist)*(1-Math.exp(-i.steer*e)),Math.abs(n.twist)<.002&&(n.twist=0),n.yaw=Lt(n.yaw-n.twist*i.spin*e));let f=Math.exp(-4*e);n.kx*=f,n.kz*=f,n.vx=st(n.yaw)*n.v+n.kx,n.vz=rt(n.yaw)*n.v+n.kz;let p=n.x+n.vx*e,x=n.z+n.vz*e;n.x=p,n.z=x,this.collide(n,i.radius,!0,h&&n.dash>0);let m=Math.hypot(n.x-p,n.z-x);if(m>.001){let M=(n.x-p)/m,y=(n.z-x)/m,w=Math.sign(n.v)||1,S=Dt(st(n.yaw)*w,rt(n.yaw)*w),b=-(M*st(S)+y*rt(S));if(b>0){let _=Lt(S-Dt(-M,-y))>=0?1:-1;n.yaw=Lt(n.yaw+_*b*2.6*Math.min(1,Math.abs(t.y)+.2)*e),n.v*=1-Math.max(0,b-.55)*5*e}}n.spinning>0&&(n.yaw=Lt(n.yaw+7*e)),(this.rumble+=e)>.5&&(this.rumble=0,Math.abs(n.v)>D.noise.quiet&&this.noise(Math.abs(n.v)*D.noise.drive*(1+this.clatter*D.carry.noise))),this.stepClatter(e);let g=n.crouch&&(Math.abs(n.v)<.6||this.modules.has("veil")&&Math.abs(n.v)<=i.crouchSpeed*1.3)&&(Math.abs(n.twist)<.1||this.modules.has("veil"))&&!t.net&&n.sinceShot>.8&&!this.watched,v=n.disguise;n.disguise=Ci(n.disguise+(g?e/D.disguise.time:-4*e),0,1),v<1&&n.disguise>=1&&this.events.push({t:"cloak",x:n.x,z:n.z})}stepTools(e,t){let n=this.car,i=D.net,r=D.energy,a=this.modules.has("battery"),o=a?r.batteryCap:r.trickleCap,l=n.hidden&&(n.crouch||Math.abs(n.v)<1);n.energy>=o||(l&&n.sinceShot>r.hideDelay?n.energy=Math.min(o,n.energy+(a?r.hideBattery:r.hide)*e):n.sinceShot>r.delay&&(n.energy=Math.min(o,n.energy+(a?r.batteryTrickle:r.trickle)*e)));let c=n.net;n.net=t.net&&n.overheated<=0,n.netAge=n.net?c?n.netAge+e:0:9,n.net?n.heat+=(this.orb?i.heatFire:i.heatOpen)*e:n.heat=Math.max(0,n.heat-i.cool*e),this.orb&&(this.orb.angle+=i.spin*e,this.orb.turned+=i.spin*e,c&&!n.net&&this.throwOrb()),n.steam&&!n.net&&(n.steam=!1,this.fogs.push({x:n.x,z:n.z,t:D.steam.time}),this.events.push({t:"steam",x:n.x,z:n.z}));for(let d of this.fogs)d.t-=e;this.fogs=this.fogs.filter(d=>d.t>0),this.decoyWait-=e,this.decoy&&(this.decoy.t-=e)<=0&&this.popDecoy(),n.heat>=100&&(n.overheated=i.overheatTime,n.heat=99,n.net=!1,this.events.push({t:"overheat",x:n.x,z:n.z}),this.orb&&(this.orb=null,this.hurt(15,"\u7DB2\u5B50\u904E\u71B1")));let h=t.fire&&!this.trigger;if(this.trigger=t.fire,h&&n.cells>=D.cannon.full&&!this.orb&&!n.brace&&!n.net){let d=D.cannon,u=this.gunAim(t.aim,.2);n.cells=0,n.sinceShot=0,n.gunCd=.5,this.shoot("reflect",n.x+st(u)*3,n.z+rt(u)*3,u,d.speed,d.radius,1.4,d.damage,!0),this.shots[this.shots.length-1].heavy=!0,n.kx-=st(u)*7,n.kz-=rt(u)*7,this.events.push({t:"cannon",x:n.x,z:n.z}),this.noise(D.noise.gun),this.hunter.add(D.stir.dash)}if(t.fire&&!this.orb&&!n.brace&&!n.net&&n.gunCd<=0)if(n.energy>=D.gun.energy){let d=n.overload>0;n.gunCd=1/D.gun.rate,n.energy-=d?0:D.gun.energy,n.sinceShot=0;let u=this.gunAim(t.aim,.07)+(this.rnd()-.5)*.02;this.shoot("bullet",n.x+st(u)*2,n.z+rt(u)*2,u,D.gun.speed,.15,D.gun.range/D.gun.speed,D.gun.damage*(d?D.gun.overloadMult:1),d),this.events.push({t:"shoot",x:n.x,z:n.z}),this.noise(D.noise.gun),this.hunter.add(D.stir.shot)}else n.gunCd=.4,this.events.push({t:"empty",x:n.x,z:n.z})}get slots(){let e=this.car;return(this.modules.has("twin")?2:1)-+!!this.orb-+!!this.orb?.twin-+!!this.gust-+(e.busy>0)-+(e.busy2>0)}free(){return this.car.net&&this.slots>0}occupy(e=D.net.busy){let t=this.car;t.busy>0?t.busy2=e:t.busy=e}inCone(e,t,n,i){let r=e-this.car.x,a=t-this.car.z;return Math.hypot(r,a)<n&&Math.abs(Lt(Dt(r,a)-this.car.aim))<i}blends(e){return this.car.disguise>=1&&Math.hypot(e.x-this.car.x,e.z-this.car.z)>D.disguise.spot+this.clatter*D.carry.spot}inArc(e){return Math.abs(Lt(e-this.car.yaw))<=D.gun.arc}gunAim(e,t=0){let n=this.car.yaw,i=r=>Lt(n+Ci(Lt(r-n),-D.gun.arc,D.gun.arc));return i(this.assist(i(e),t))}assist(e,t){let n=t,i=e;for(let r of this.foes()){if(!this.spots(r.x,r.z))continue;let a=Dt(r.x-this.car.x,r.z-this.car.z),o=Math.abs(Lt(a-e));o<n&&Math.hypot(r.x-this.car.x,r.z-this.car.z)<46&&(n=o,i=a)}return i}orbAim(){if(!this.orb)return null;let e=this.car,t=D.net,n=e.aim-Math.PI/2;return{x:e.x+st(this.orb.angle)*t.orbitRadius,z:e.z+rt(this.orb.angle)*t.orbitRadius,heading:e.aim,gold:n,grade:Math.abs(Lt(this.orb.angle-n))<t.gold&&this.orb.turned>.4?"perfect":"good"}}throwOrb(){let e=D.net,t=this.orbAim(),n=Math.min(e.maxTurns,Math.floor(this.orb.turned/Ki)),i=this.car,r=t.grade==="perfect",a=!!this.orb.twin;this.orb=null;let o=null,l=e.assist;for(let d of this.foes()){if(Math.hypot(d.x-i.x,d.z-i.z)>40||!this.spots(d.x,d.z))continue;let u=Math.abs(Lt(Dt(d.x-i.x,d.z-i.z)-i.aim));u<l&&(l=u,o=d)}let c=o?o.x:i.x+st(i.aim)*24,h=o?o.z:i.z+rt(i.aim)*24;this.stats.reflect++,r&&this.stats.perfect++,this.countered("fire"),this.shoot("reflect",t.x,t.z,Dt(c-t.x,h-t.z),e.throwSpeed,.8,2,(e.damage+n*e.perTurn)*(r?e.perfectMult:1),r),o&&(this.shots[this.shots.length-1].target=o.id),a&&(this.shoot("reflect",2*i.x-t.x,2*i.z-t.z,Dt(c-2*i.x+t.x,h-2*i.z+t.z),e.throwSpeed,.8,2,e.damage+n*e.perTurn),o&&(this.shots[this.shots.length-1].target=o.id)),this.events.push({t:"throw",x:t.x,z:t.z,grade:t.grade,turns:n})}shoot(e,t,n,i,r,a,o,l,c=!1){this.shots.push({id:this.nextId++,kind:e,x:t,z:n,y:1.5,vx:st(i)*r,vz:rt(i)*r,r:a,life:o,age:0,damage:l,perfect:c,grip:0})}hurt(e,t="\u5176\u4ED6"){let n=this.car;this.phase==="play"&&(this.toll[t]=(this.toll[t]??0)+Math.min(e,n.hp),n.hp-=e,n.hp<=0&&(n.hp=0,this.phase="dead",this.deaths++,this.orb=null,this.events.push({t:"die",x:n.x,z:n.z}),this.spill(),this.heist?.drop(),this.raid.fall()))}spill(){let e=this.load,t=this.car;if(!e)return;let n=this.opening(t.x,t.z);qt.filter(i=>this.carry[i]).forEach((i,r)=>this.world.pickups.push({kind:i,x:n.x+Math.cos(r*1.26)*1.4,z:n.z+Math.sin(r*1.26)*1.4,taken:!1,n:this.carry[i],lost:!0})),this.carry=Fs(),this.events.push({t:"spill",...n,n:e})}damage(e,t,n,i=t,r=!1){if(e.state==="dead"||e.state==="hidden")return;if(this.warded(e)){this.events.push({t:"ward",x:e.x,z:e.z,el:e.el,id:e.id,ram:!1}),e.state!=="alert"&&e.state!=="stun"&&this.alarm(e);return}let a=e.shield&&r;if(a&&(e.shield=!1,this.stats.broke++,this.events.push({t:"break",x:e.x,z:e.z,el:e.el})),e.state==="patrol"||e.state==="search"){let o=this.car,l=D.stealth,c=Math.hypot(e.x-o.x,e.z-o.z)<l.ambushRange,h=n&&c,d=Math.abs(Lt(Dt(o.x-e.x,o.z-e.z)-e.yaw))>l.back;this.alarm(e,h),h&&(e.caught=!0,t+=d?l.backstab:l.ambushDamage,this.stats.sneak++,this.events.push({t:"sneak",x:e.x,z:e.z,el:e.el,back:d}),e.state="stun",e.t=d?l.backStun:l.ambushStun)}if(a&&(t*=D.shield.through,e.state="stun",e.t=D.shield.stun,e.cast=0,e.poke=0),e.hp-=t,t>1&&this.events.push({t:"hit",x:e.x,z:e.z,damage:t,el:e.el}),e.hp<=0){if(e.state="dead",e.t=0,e.cast=0,this.stats.kill++,e.raid&&this.raid.fallen(e),this.hunter.add(e.caught?D.stir.quietKill:D.stir.kill),this.events.push({t:"kill",x:e.x,z:e.z,el:e.el}),this.car.hp<D.mage.mercy&&this.world.pickups.push({kind:"repair",x:e.x,z:e.z,taken:!1,lost:!0}),this.chapter.trade&&this.world.pickups.push({kind:e.el,...this.opening(e.x,e.z),taken:!1,n:e.level>1?D.shield.drop:1}),this.chapter.trade&&e.level>1&&bs(e.home.x,e.home.z)===2){let o=this.opening(e.x+2.4,e.z);this.world.pickups.push({kind:"rune",...o,taken:!1,n:1})}return}e.cast>0&&(e.poke+=i)>=D.mage.interrupt&&(e.cast=0,e.poke=0,e.state="stun",e.t=D.mage.stun,e.rest=1,this.stats.interrupt++,this.events.push({t:"interrupt",x:e.x,z:e.z,el:e.el}))}crackable(e){return e.shield&&!this.warded(e)&&this.car.charged>0&&Math.hypot(e.x-this.car.x,e.z-this.car.z)<34}opening(e,t){for(let n=0;n<14;n++)for(let i=0;i<12;i++){let r=e+Math.cos(i/12*Ki)*n,a=t+Math.sin(i/12*Ki)*n;if(Math.hypot(r,a)<qe-4&&this.world.obstacles.every(o=>o.kind==="low"||o.kind==="log"||Math.hypot(o.x-r,o.z-a)>o.r+D.car.radius))return{x:r,z:a}}return{x:e,z:t}}alarm(e,t=!1){e.state!=="alert"&&!t&&this.hunter.add(D.stir.spotted),e.state!=="alert"&&this.events.push({t:"spot",x:e.x,z:e.z,el:e.el});for(let n of this.mages)(n===e||!t)&&n.group===e.group&&Math.hypot(n.x-e.x,n.z-e.z)<D.stealth.alarm&&(n===e||n.state==="patrol"||n.state==="search")&&(n.state="alert",n.sense=1,n.unseen=0,n.seen={x:this.car.x,z:this.car.z},n.rest=Math.max(n.rest,.5+this.rnd()))}stepMage(e,t){let n=this.car,i=D.stealth,r=n.x-e.x,a=n.z-e.z,o=Math.hypot(r,a),l=Dt(r,a);if(e.moving=e.point=!1,e.state==="dead"){e.t+=t;return}if(e.push.x||e.push.z){e.x+=e.push.x*t,e.z+=e.push.z*t;let E=Math.exp(-5*t);e.push.x*=E,e.push.z*=E,Math.hypot(e.push.x,e.push.z)<.4&&(e.push={x:0,z:0}),this.collide(e,.6,!1)}if(e.state==="hidden"){o<e.ambush&&(e.state="alert",e.rest=1.6+this.rnd()*1.5,e.sense=1,e.yaw=l,e.seen={x:n.x,z:n.z},this.events.push({t:"appear",x:e.x,z:e.z,el:e.el}));return}if(e.state==="stun"){(e.t-=t)<=0&&(e.state="alert",e.caught=!1,e.unseen=0,e.seen={x:n.x,z:n.z});return}let c=this.sees(e)&&(e.state!=="alert"||o<(e.raid?D.raid.sight:D.chase.sight)*(n.crouch?.5:1))&&!this.blends(e);if(e.raid&&this.raid.think(e,c,t))return;if(e.state==="patrol"||e.state==="search"){let E=this.sightOf(e),I=c&&o<E&&Math.abs(Lt(l-e.yaw))<i.halfAngle,U=c&&o<i.near*(n.crouch?.6:1)*(1-.4*n.disguise);if(I||U){if(e.sense+=t*(.45+1.8*(1-o/i.sight)),e.sense>=1)return e.state="patrol",this.alarm(e);e.yaw=this.turn(e.yaw,l,t*.6)}else e.sense=Math.max(0,e.sense-t*.35);if(e.t-=t,e.state==="search"){let B=D.chase;if(Math.hypot(e.x-e.home.x,e.z-e.home.z)>B.leash&&(e.t=0),Math.hypot(e.seen.x-e.x,e.seen.z-e.z)>2&&e.look<=0)this.walk(e,e.seen.x,e.seen.z,B.search,t);else if(e.look<=0)e.look=1.4;else if(e.yaw+=Math.sin(this.time*2.6+e.id)*t*2.4,(e.look-=t)<=0){let k=this.rnd()*Ki,O=4+this.rnd()*B.roam;e.seen={x:e.seen.x+Math.cos(k)*O,z:e.seen.z+Math.sin(k)*O};let q=Math.hypot(e.seen.x,e.seen.z);q>qe-6&&(e.seen.x*=(qe-6)/q,e.seen.z*=(qe-6)/q)}e.t<=0&&(e.state="patrol",e.busy=!1,e.wander={...e.home},e.t=4)}else if(e.home.route)this.beat(e,e.home.route,t);else if(Math.hypot(e.wander.x-e.x,e.wander.z-e.z)>.6&&e.t>0)this.walk(e,e.wander.x,e.wander.z,Math.hypot(e.x-e.home.x,e.z-e.home.z)>9?D.chase.back:D.mage.walk,t);else if(e.t<-2.5){let B=this.rnd()*Ki;e.wander={x:e.home.x+Math.cos(B)*5,z:e.home.z+Math.sin(B)*5},e.t=5}return}if(c)e.unseen=0,e.seen={x:n.x,z:n.z},e.trail={x:n.vx,z:n.vz};else if(e.unseen===0){let E=this.rnd()*Ki,I=(.4+this.rnd()*.6)*D.chase.miss*o;e.seen.x+=Math.cos(E)*I,e.seen.z+=Math.sin(E)*I}else e.unseen<D.chase.guess&&(e.seen.x+=e.trail.x*t,e.seen.z+=e.trail.z*t);if(!c){if((e.unseen+=t)>(this.fooled(e.x,e.z)?D.chase.fooled:i.loseAfter)&&e.cast<=0){e.state="search",e.t=i.searchTime,e.look=0,e.sense=.4,this.events.push({t:"lost",x:e.x,z:e.z,el:e.el});return}}if(this.called&&c&&this.hunter.hear(n.x,n.z,999),this.called&&!e.busy){e.cast=0,e.rest=Math.max(e.rest,2),e.yaw=this.turn(e.yaw,l,t*4),c&&D.hunter.point&&this.aside(e,o,t);return}let h=D.spells[e.el];if(e.cast>0){if(e.cast+=t,e.el!=="bolt"||e.cast<h.windup-.35){let E=e.el==="bolt"?0:o/Math.max(h.speed,1)*.55;c&&(e.castYaw=Dt(r+n.vx*E,a+n.vz*E))}e.yaw=this.turn(e.yaw,e.castYaw,t*3),e.cast>=h.windup&&(e.cast=0,e.poke=0,e.rest=h.rest*(e.level>1?D.shield.rest:1)*(.85+this.rnd()*.4),this.release(e));return}e.yaw=this.turn(e.yaw,l,t*2),e.rest-=t;let d=c?o<D.mage.keepMin?-1:o>D.mage.keepMax?1:0:1,u=Math.cos(l)*e.side,f=-Math.sin(l)*e.side,p=c?e.x+st(l)*d*4+u*3:e.seen.x,x=c?e.z+rt(l)*d*4+f*3:e.seen.z,m=D.chase,g=!c||o>D.mage.keepMax,v=this.mages.filter(E=>E.group===e.group&&E.state==="alert"),M=v.length>1?(v.indexOf(e)-(v.length-1)/2)*m.flank:0,y=g&&c?n.x+n.vx*m.cut+Math.cos(l)*M:p,w=g&&c?n.z+n.vz*m.cut-Math.sin(l)*M:x,S=e.x,b=e.z;e.dodge>0&&(e.dodge-=t);let _=g&&e.dodge>0;this.walk(e,_?e.x+u*4+st(l)*1.5:y,_?e.z+f*4+rt(l)*1.5:w,g?c||e.unseen<1.2?m.run:m.search:d?D.mage.run:D.mage.run*.5,t,!1),Math.hypot(e.x-S,e.z-b)<(g?m.search*.35:D.mage.run*.2)*t&&(e.side*=-1,g&&(e.dodge=.7)),e.rest<=0&&c&&o<D.chase.cast&&(e.cast=.001,e.poke=0,e.castYaw=l,this.rnd()<.4&&(e.side*=-1),this.events.push({t:"cast",x:e.x,z:e.z,el:e.el}))}beat(e,t,n){let i=t[e.leg%t.length],r=D.guard;if(Math.hypot(i.x-e.x,i.z-e.z)>.9){e.look=0,this.walk(e,i.x,i.z,Math.hypot(i.x-e.x,i.z-e.z)>45?D.chase.back:r.walk,n);return}if(t.length<2){e.yaw=this.turn(e.yaw,e.home.face+Math.sin(this.time*.55+e.id)*.9,n*1.2);return}e.look<=0&&(e.look=r.pause),e.yaw+=Math.sin(e.look/r.pause*Ki)*n*1.3,(e.look-=n)<=0&&(e.leg=(e.leg+1)%t.length)}aside(e,t,n){let i=this.car,r=this.hunter,a=D.hunter;if(e.point=!0,t>a.aside*2)return;let o=Dt(r.x-i.x,r.z-i.z),l=Lt(Dt(e.x-i.x,e.z-i.z)-o),c=Math.abs(l)<a.lane,h=Math.abs(l)<.1?e.side:Math.sign(l),d=this.mages.some(p=>p.id<e.id&&p.point&&Math.hypot(p.x-e.x,p.z-e.z)<5);if(t>=a.aside&&!c&&!d)return;let u=c?o+h*(a.lane+.3):o+l+(d?h*.35:0),f=Math.max(t,a.aside+1);this.walk(e,i.x+st(u)*f,i.z+rt(u)*f,D.mage.run,n,!1)}turn(e,t,n){return Lt(e+Ci(Lt(t-e),-n,n))}walk(e,t,n,i,r,a=!0){this.world.via&&({x:t,z:n}=this.world.via(e.x,e.z,t,n));let o=Dt(t-e.x,n-e.z);if(this.fogs.some(u=>{let f=Math.hypot(e.x-u.x,e.z-u.z);return f<D.steam.radius&&Math.hypot(e.x+st(o)-u.x,e.z+rt(o)-u.z)<f})){e.yaw=this.turn(e.yaw,o,r*3);return}e.x+=st(o)*i*r,e.z+=rt(o)*i*r,e.moving=!0,this.collide(e,.6,!1);let l=e.x-Te.x,c=e.z-Te.z,h=Math.hypot(l,c)||1,d=Te.r+4;h<d&&!e.raid&&(e.x=Te.x+l/h*d,e.z=Te.z+c/h*d);for(let u of this.mages)if(u!==e&&u.state!=="dead"&&u.state!=="hidden"){let f=Math.hypot(e.x-u.x,e.z-u.z);f<3&&f>.01&&(e.x+=(e.x-u.x)/f*r*2,e.z+=(e.z-u.z)/f*r*2)}a&&(e.yaw=this.turn(e.yaw,o,r*3))}release(e){let t=D.spells[e.el],n=e.castYaw,i=e.x+st(n)*1.4,r=e.z+rt(n)*1.4;if(e.el!=="bolt")return this.shoot(e.el,i,r,n,t.speed,t.radius,e.el==="wind"?8:4.5,t.damage);let a=this.car,o=40,l=i+st(n)*o,c=r+rt(n)*o,h=this.blockAt(i,r,l,c,a.crouch)*o,d=(a.x-i)*st(n)+(a.z-r)*rt(n),u=Math.abs((a.x-i)*rt(n)-(a.z-r)*st(n));if(d>0&&d<h&&u<t.radius)if(h=d,this.free()&&this.inCone(e.x,e.z,99,D.net.halfAngle)){this.occupy();let f=this.modules.has("coil");f?(a.overload=D.gun.overloadTime,this.stats.charge++):(a.heat=Math.min(95,a.heat+40),this.hurt(t.damage*.3,"\u63A5\u4E0B\u7684\u9583\u96FB")),this.events.push({t:"charge",x:a.x,z:a.z,stored:f}),this.phase==="play"&&this.countered("bolt",f?D.energy.lightning:void 0)}else a.dash<=0&&(this.hurt(t.damage,"\u9583\u96FB"),this.events.push({t:"hurt",x:a.x,z:a.z}));this.events.push({t:"bolt",x:i,z:r,x2:i+st(n)*h,z2:r+rt(n)*h})}stepShots(e){let t=this.car;for(let n of this.shots){if(n.age+=e,n.life-=e,n.life<=0)continue;let i=n.x,r=n.z,a=t.x-n.x,o=t.z-n.z,l=Math.hypot(a,o);if(n.kind==="wind"){let d=Dt(a,o),u=D.spells.wind.speed;n.vx+=(st(d)*u-n.vx)*e*1.4,n.vz+=(rt(d)*u-n.vz)*e*1.4}let c=n.target?this.foes().find(d=>d.id===n.target):null;if(c){let d=Math.hypot(n.vx,n.vz),u=this.turn(Dt(n.vx,n.vz),Dt(c.x-n.x,c.z-n.z),D.net.homing*e);n.vx=st(u)*d,n.vz=rt(u)*d}n.kind==="stone"&&(n.vx*=1+.25*e,n.vz*=1+.25*e),n.x+=n.vx*e,n.z+=n.vz*e;let h=n.kind==="bullet"||n.kind==="reflect"||n.kind==="shard";if(n.kind!=="wind"&&(this.blockAt(i,r,n.x,n.z,!h&&(t.crouch||n.kind==="stone"))<1||this.world.obstacles.some(u=>u.kind!=="low"&&u.kind!=="log"&&Math.hypot(u.x-n.x,u.z-n.z)<u.r+(n.kind==="stone"?.6:0)))){n.life=0,this.events.push({t:"fizzle",x:n.x,z:n.z,kind:n.kind});continue}if(h){let d=this.hunter;if(d.here){let u=n.x-i,f=n.z-r,p=Ci(((d.x-i)*u+(d.z-r)*f)/(u*u+f*f||1),0,1);if(Math.hypot(i+u*p-d.x,r+f*p-d.z)<n.r+1.7){n.life=0,d.hit(n.kind==="reflect"?n.perfect?D.hunter.perfectPower:D.hunter.reflectPower:D.hunter.gunPower,n.damage,!!n.heavy),this.events.push({t:"fizzle",x:n.x,z:n.z,kind:n.kind});continue}}for(let u of this.mages){if(u.state==="dead"||u.state==="hidden")continue;let f=n.x-i,p=n.z-r,x=Ci(((u.x-i)*f+(u.z-r)*p)/(f*f+p*p||1),0,1);if(Math.hypot(i+f*x-u.x,r+p*x-u.z)<n.r+.65){n.life=0,this.damage(u,n.damage,!0,n.kind==="bullet"?n.damage:99,n.kind==="reflect"),n.kind==="reflect"&&this.events.push({t:"fizzle",x:u.x,z:u.z,kind:"reflect"});break}}continue}if(n.kind==="wind"){this.stepWind(n,l,e);continue}if(n.kind==="stone"){if(this.free()&&l<D.net.range){if(n.life=0,this.occupy(),t.netAge>D.net.timing){t.heat=Math.min(95,t.heat+D.stone.heat*1.4),this.hurt(n.damage*D.stone.early,"\u77F3\u982D\u6309\u592A\u65E9"),this.events.push({t:"early",x:n.x,z:n.z},{t:"hurt",x:t.x,z:t.z},{t:"fizzle",x:n.x,z:n.z,kind:"stone"});continue}if(t.swing=D.hammer.active,this.stats.smash++,this.events.push({t:"smash",x:n.x,z:n.z}),this.countered("stone"),this.modules.has("hammer")){let d=this.assist(t.aim,.3);for(let u=0;u<D.hammer.shards;u++)this.shoot("shard",n.x,n.z,d+(u-(D.hammer.shards-1)/2)*.05,26,.3,.9,D.hammer.shardDamage)}else t.heat=Math.min(95,t.heat+D.stone.heat);continue}}else if(this.free()&&this.inCone(n.x,n.z,D.net.range,D.net.halfAngle)){n.life=0,n.kind==="fire"&&this.orb?(this.orb.twin=!0,this.events.push({t:"catchFire",x:n.x,z:n.z})):n.kind==="fire"?(this.orb={angle:Dt(n.x-t.x,n.z-t.z),turned:0},this.events.push({t:"catchFire",x:n.x,z:n.z})):(this.occupy(),this.modules.has("boiler")&&(t.steam=!0),t.heat=Math.max(0,t.heat-20),this.events.push({t:"soakUp",x:n.x,z:n.z}),this.countered("water"));continue}if(l<D.car.radius+n.r*.5&&t.dash<=0&&(n.life=0,this.hurt(n.damage,n.kind==="fire"?"\u706B\u7403":n.kind==="water"?"\u6C34\u7403":"\u6EFE\u77F3"),this.events.push({t:"hurt",x:t.x,z:t.z},{t:"fizzle",x:n.x,z:n.z,kind:n.kind}),n.kind==="water"&&(t.soaked=3,this.events.push({t:"soak",x:t.x,z:t.z})),n.kind==="stone"&&!t.brace)){let d=Math.hypot(n.vx,n.vz);t.kx=n.vx/d*14,t.kz=n.vz/d*14,t.v*=.4}}this.shots=this.shots.filter(n=>n.life>0)}stepWind(e,t,n){let i=this.car,r=D.wind,a=this.gust;if(a&&a.id===e.id){if(!i.net){this.gust=null,e.grip=0,e.kept={held:a.held,until:e.age+r.keep},this.events.push({t:"windSlip",x:e.x,z:e.z});return}a.held+=n,e.life=Math.max(e.life,1),e.vx=e.vz=0;let o=1-Math.exp(-8*n);e.x+=(i.x+st(i.aim)*r.pin-e.x)*o,e.z+=(i.z+rt(i.aim)*r.pin-e.z)*o,a.held>=this.windHold&&(this.gust=null,e.life=0,this.occupy(D.net.busy*.5),this.stats.wind++,this.modules.has("armor")&&(i.boost=r.boostTime),this.events.push({t:"windOver",x:e.x,z:e.z}),this.countered("wind"));return}if(!a&&this.free()&&t<r.reach){this.gust={id:e.id,held:e.kept&&e.age<e.kept.until?e.kept.held:0},this.events.push({t:"windGrab",x:e.x,z:e.z});return}t>e.r+1||i.dash>0||(e.grip===0&&this.events.push({t:"hurt",x:i.x,z:i.z}),e.grip+=n,e.vx*=1-5*n,e.vz*=1-5*n,this.hurt(e.damage*n,"\u9F8D\u6372\u98A8"),i.spinning=.15,i.x+=(e.x-i.x)*n*2,i.z+=(e.z-i.z)*n*2,e.grip>1.8&&(e.life=0))}get windHold(){return this.modules.has("armor")?D.wind.armorHold:D.wind.hold}stoneCue(e){let t=Math.hypot(e.vx,e.vz)||1;return(Math.hypot(this.car.x-e.x,this.car.z-e.z)-D.net.range)/t-D.net.timing+.08}stepClatter(e){let t=this.car,n=this.clatter;!n||Math.abs(t.v)<=D.noise.quiet||(this.hunter.add(n*D.carry.rattle*e),(this.clank-=e)<=0&&(this.clank=D.carry.gap/(1+n*D.carry.dense)*(.7+this.rnd()*.6),this.events.push({t:"rattle",x:t.x,z:t.z,n})))}stepHome(e){let t=this.car,n=Math.hypot(t.x-Te.x,t.z-Te.z);n>Te.r+2&&(this.docked=!1),n>D.raid.trip&&!this.raid.on&&(this.roamed=!0),this.inHome&&(!this.safe||this.load>0)&&(this.docked=!1),this.parked=this.safe&&Math.abs(t.v)<1?this.parked+e:0,!this.docked&&this.parked>=D.home.dock&&this.unload()}unload(){let e=this.car;if(!this.safe||this.docked&&!this.load)return;this.docked=!0;let t=this.carry,n=this.load>0;this.carry=Fs();for(let i of qt)this.store[i]+=t[i];if(Object.assign(e,{hp:D.car.hp,energy:D.energy.max,heat:0,overheated:0,thrust:D.car.dashCharges}),this.arrived=this.hunter.stir,n&&(this.roamed&&this.outings++,this.roamed=!1,this.raid.hear(this.hunter.stir)),this.hunter.hush(),n){this.stats.trips++,this.mages=this.mages.map(i=>i.state==="dead"&&bs(i.home.x,i.home.z)>0?this.freshMage(i.el,i.group,i.ambush,i.home,i.level):i);for(let i of this.world.pickups)!i.lost&&(i.kind==="repair"||i.kind==="cell")&&(i.taken=!1)}this.events.push({t:"home",x:e.x,z:e.z,got:t,fresh:n})}status(e){let t=yn(e),n=Jo(e);return this.modules.has(e)?"done":this.broken.has(e)?"broken":e===ks.id&&this.branches<mr||n&&!this.owns(n.id)?"locked":qt.every(i=>this.store[i]>=(t.cost[i]??0))?"ok":"short"}build(e){if(this.safe&&this.status(e)==="broken"){let n=this.spare;return n?(this.store[n]--,this.fit(e),this.events.push({t:"install",x:this.car.x,z:this.car.z,kind:e}),!0):!1}if(!this.safe||this.status(e)!=="ok")return!1;let t=yn(e).cost;for(let n of qt)this.store[n]-=t[n]??0;return this.fit(e),this.events.push({t:"install",x:this.car.x,z:this.car.z,kind:e}),!0}stepPickups(){let e=this.car;for(let t of this.world.pickups)if(!(t.taken||Math.hypot(t.x-e.x,t.z-e.z)>3.4)){if(t.kind==="repair"){if(e.hp>=D.car.hp)continue;e.hp=Math.min(D.car.hp,e.hp+35)}else if(t.kind==="cell"){if(e.energy>=D.energy.max)continue;e.energy=Math.min(D.energy.max,e.energy+D.energy.cell)}else this.carry[t.kind]+=t.n??1;t.kind!=="repair"&&t.kind!=="cell"&&this.hunter.add(D.stir.loot),t.taken=!0,this.events.push({t:"pickup",x:t.x,z:t.z,kind:t.kind,n:t.n??1})}}respawn(){let e=this.car;Object.assign(e,{x:Ji.x,z:Ji.z,yaw:0,disguise:0,vx:0,vz:0,v:0,steer:0,twist:0,kx:0,kz:0,hp:D.car.hp,energy:Math.max(60,e.energy),heat:0,overheated:0,soaked:0,boost:0,charged:0,spinning:0,net:!1,thrust:D.car.dashCharges}),this.hunter.dismiss(),this.shots=[],this.fogs=[],this.decoy=null,this.orb=this.gust=null,Object.assign(e,{cells:0,steam:!1,lift:0,busy:0,busy2:0}),this.phase="play",this.docked=!0,this.mages=this.mages.filter(t=>!t.raid).map(t=>t.state==="dead"?t:this.freshMage(t.el,t.group,t.ambush,t.home,t.level)),this.events.push({t:"respawn",x:e.x,z:e.z})}threat(){let e=this.car,t=1e9,n=null,i=!1;for(let a of this.shots){if(a.kind==="bullet"||a.kind==="reflect"||a.kind==="shard")continue;let o=e.x-a.x,l=e.z-a.z,c=Math.hypot(o,l);c<26&&o*a.vx+l*a.vz>0&&c<t&&(t=c,n=a.kind,i=a.kind==="stone"?this.stoneCue(a)<=0:c<(a.kind==="wind"?D.wind.reach+1:D.net.range+.5))}if(n)return{el:n,near:i};let r=this.mages.find(a=>a.el==="bolt"&&a.cast>.3&&this.sees(a));return r?{el:"bolt",near:r.cast>D.spells.bolt.windup-.5}:null}};var Rf=0,Ru=1,If=2;var ir=1,Pf=2,Kr=3,Rs=0,_n=1,Wt=2,ls=0,jr=1,Ft=2,Iu=3,Pu=4,zf=5;var sr=100,Lf=101,Df=102,Nf=103,Uf=104,kf=200,Ff=201,Of=202,Bf=203,zu=204,Lu=205,Gf=206,Vf=207,Hf=208,Wf=209,Xf=210,qf=211,$f=212,Yf=213,Zf=214,Hl=0,Wl=1,Xl=2,Ur=3,ql=4,$l=5,Yl=6,Zl=7,_c=0,Jf=1,Kf=2,Oi=0,uo=1,fo=2,po=3,rr=4,mo=5,go=6,xo=7;var Du=300,cs=301,Is=302,bo=303,vo=304,zi=1e3,ai=1001,Jl=1002,sn=1003,Mc=1004;var yo=1005;var Rn=1006,jf=1007;var hs=1008;var Fn=1009,Nu=1010,Uu=1011,Qr=1012,Sc=1013,yi=1014,Pn=1015,bn=1016,wc=1017,Tc=1018,ar=1020,ku=35902,Fu=35899,Ou=1021,Bu=1022,_i=1023,Li=1026,Bi=1027,ea=1028,Ac=1029,Ps=1030,Ec=1031;var Cc=1033,_o=33776,Mo=33777,So=33778,wo=33779,Rc=35840,Ic=35841,Pc=35842,zc=35843,Lc=36196,Dc=37492,Nc=37496,Uc=37488,kc=37489,To=37490,Fc=37491,Oc=37808,Bc=37809,Gc=37810,Vc=37811,Hc=37812,Wc=37813,Xc=37814,qc=37815,$c=37816,Yc=37817,Zc=37818,Jc=37819,Kc=37820,jc=37821,Qc=36492,eh=36494,th=36495,nh=36283,ih=36284,Ao=36285,sh=36286;var Da=2300,Kl=2301,Gl=2302,xu=2303,bu=2400,vu=2401,yu=2402;var Qf=3200;var Eo=0,ep=1,Mi="",En="srgb",Na="srgb-linear",Ua="linear",kt="srgb";var Vl=7680;var tp=519,np=512,ip=513,sp=514,Gu=515,rp=516,ap=517,Vu=518,Hu=519,Wu=35044;var Xu="300 es",oi=2e3,kr=2001;function Qm(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}var e0={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(e0.Float16Array=Float16Array);function t0(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function ka(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function op(){let s=ka("canvas");return s.style.display="block",s}var Wd={},Fr=null;function Fa(...s){let e="THREE."+s.shift();Fr?Fr("log",e,...s):console.log(e,...s)}function lp(s){let e=s[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=s[1];t&&t.isStackTrace?s[0]+=" "+t.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function dt(...s){s=lp(s);let e="THREE."+s.shift();if(Fr)Fr("warn",e,...s);else{let t=s[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...s)}}function ht(...s){s=lp(s);let e="THREE."+s.shift();if(Fr)Fr("error",e,...s);else{let t=s[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...s)}}function Pi(...s){let e=s.join(" ");e in Wd||(Wd[e]=!0,dt(...s))}function cp(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var hp={[Hl]:Hl,[Xl]:Yl,[ql]:ql,[Ur]:$l,[Wl]:Wl,[Yl]:Xl,[Zl]:Zl,[$l]:Ur},Di=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,e);e.target=null}}},Un=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Xd=1234567,Ia=Math.PI/180,qs=180/Math.PI;function us(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Un[s&255]+Un[s>>8&255]+Un[s>>16&255]+Un[s>>24&255]+"-"+Un[e&255]+Un[e>>8&255]+"-"+Un[e>>16&15|64]+Un[e>>24&255]+"-"+Un[t&63|128]+Un[t>>8&255]+"-"+Un[t>>16&255]+Un[t>>24&255]+Un[n&255]+Un[n>>8&255]+Un[n>>16&255]+Un[n>>24&255]).toLowerCase()}function At(s,e,t){return Math.max(e,Math.min(t,s))}function qu(s,e){return(s%e+e)%e}function n0(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function i0(s,e,t){return s!==e?(t-s)/(e-s):0}function Pa(s,e,t){return(1-t)*s+t*e}function s0(s,e,t,n){return Pa(s,e,1-Math.exp(-t*n))}function r0(s,e=1){return e-Math.abs(qu(s,e*2)-e)}function a0(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function o0(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function l0(s,e){return s+Math.floor(Math.random()*(e-s+1))}function c0(s,e){return s+Math.random()*(e-s)}function h0(s){return s*(.5-Math.random())}function u0(s){s!==void 0&&(Xd=s);let e=Xd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function d0(s){return s*Ia}function f0(s){return s*qs}function p0(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function m0(s){return Math.pow(2,Math.ceil(Math.log2(s)))}function Co(s){return Math.pow(2,Math.floor(Math.log2(s)))}function g0(s,e,t,n,i){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),h=a((e+n)/2),d=r((e-n)/2),u=a((e-n)/2),f=r((n-e)/2),p=a((n-e)/2);switch(i){case"XYX":s.set(o*h,l*d,l*u,o*c);break;case"YZY":s.set(l*u,o*h,l*d,o*c);break;case"ZXZ":s.set(l*d,l*u,o*h,o*c);break;case"XZX":s.set(o*h,l*p,l*f,o*c);break;case"YXY":s.set(l*f,o*h,l*p,o*c);break;case"ZYZ":s.set(l*p,l*f,o*h,o*c);break;default:dt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function rh(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function $u(s,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return s;let t=rh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/t,-1)}function Yu(s,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return s;let t=rh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*t)}var Gi={DEG2RAD:Ia,RAD2DEG:qs,generateUUID:us,clamp:At,euclideanModulo:qu,mapLinear:n0,inverseLerp:i0,lerp:Pa,damp:s0,pingpong:r0,smoothstep:a0,smootherstep:o0,randInt:l0,randFloat:c0,randFloatSpread:h0,seededRandom:u0,degToRad:d0,radToDeg:f0,isPowerOfTwo:p0,ceilPowerOfTwo:m0,floorPowerOfTwo:Co,setQuaternionFromProperEuler:g0,normalize:Yu,denormalize:$u},fe=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=At(this.x,e.x,t.x),this.y=At(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=At(this.x,e,t),this.y=At(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(At(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(At(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*i+e.x,this.y=r*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Zn=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],d=n[i+3],u=r[a+0],f=r[a+1],p=r[a+2],x=r[a+3];if(d!==x||l!==u||c!==f||h!==p){let m=l*u+c*f+h*p+d*x;m<0&&(u=-u,f=-f,p=-p,x=-x,m=-m);let g=1-o;if(m<.9995){let v=Math.acos(m),M=Math.sin(v);g=Math.sin(g*v)/M,o=Math.sin(o*v)/M,l=l*g+u*o,c=c*g+f*o,h=h*g+p*o,d=d*g+x*o}else{l=l*g+u*o,c=c*g+f*o,h=h*g+p*o,d=d*g+x*o;let v=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=v,c*=v,h*=v,d*=v}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,i,r,a){let o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],d=r[a],u=r[a+1],f=r[a+2],p=r[a+3];return e[t]=o*p+h*d+l*f-c*u,e[t+1]=l*p+h*u+c*d-o*f,e[t+2]=c*p+h*f+o*u-l*d,e[t+3]=h*p-o*d-l*u-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),d=o(r/2),u=l(n/2),f=l(i/2),p=l(r/2);switch(a){case"XYZ":this._x=u*h*d+c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d-u*f*p;break;case"YXZ":this._x=u*h*d+c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d+u*f*p;break;case"ZXY":this._x=u*h*d-c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d-u*f*p;break;case"ZYX":this._x=u*h*d-c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d+u*f*p;break;case"YZX":this._x=u*h*d+c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d-u*f*p;break;case"XZY":this._x=u*h*d-c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d+u*f*p;break;default:dt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],d=t[10],u=n+o+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-i)*f}else if(n>o&&n>d){let f=2*Math.sqrt(1+n-o-d);this._w=(h-l)/f,this._x=.25*f,this._y=(i+a)/f,this._z=(r+c)/f}else if(o>d){let f=2*Math.sqrt(1+o-n-d);this._w=(r-c)/f,this._x=(i+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-n-o);this._w=(a-i)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(At(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+i*c-r*l,this._y=i*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,i=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,i=-i,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(qd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(qd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*i-o*n),h=2*(o*t-r*i),d=2*(r*n-a*t);return this.x=t+l*c+a*d-o*h,this.y=n+l*h+o*c-r*d,this.z=i+l*d+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=At(this.x,e.x,t.x),this.y=At(this.y,e.y,t.y),this.z=At(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=At(this.x,e,t),this.y=At(this.y,e,t),this.z=At(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(At(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Xh.copy(this).projectOnVector(e),this.sub(Xh)}reflect(e){return this.sub(Xh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(At(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Xh=new F,qd=new Zn,gt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,i,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,l,c)}set(e,t,n,i,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=i,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],f=n[5],p=n[8],x=i[0],m=i[3],g=i[6],v=i[1],M=i[4],y=i[7],w=i[2],S=i[5],b=i[8];return r[0]=a*x+o*v+l*w,r[3]=a*m+o*M+l*S,r[6]=a*g+o*y+l*b,r[1]=c*x+h*v+d*w,r[4]=c*m+h*M+d*S,r[7]=c*g+h*y+d*b,r[2]=u*x+f*v+p*w,r[5]=u*m+f*M+p*S,r[8]=u*g+f*y+p*b,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+i*r*c-i*a*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=h*a-o*c,u=o*l-h*r,f=c*r-a*l,p=t*d+n*u+i*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return e[0]=d*x,e[1]=(i*c-h*n)*x,e[2]=(o*n-i*a)*x,e[3]=u*x,e[4]=(h*t-i*l)*x,e[5]=(i*r-o*t)*x,e[6]=f*x,e[7]=(n*l-c*t)*x,e[8]=(a*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-i*c,i*l,-i*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Pi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(qh.makeScale(e,t)),this}rotate(e){return Pi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(qh.makeRotation(-e)),this}translate(e,t){return Pi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(qh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},qh=new gt,$d=new gt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Yd=new gt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function x0(){let s={enabled:!0,workingColorSpace:Na,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===kt&&(i.r=is(i.r),i.g=is(i.g),i.b=is(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===kt&&(i.r=Nr(i.r),i.g=Nr(i.g),i.b=Nr(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Mi?Ua:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Na]:{primaries:e,whitePoint:n,transfer:Ua,toXYZ:$d,fromXYZ:Yd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:En},outputColorSpaceConfig:{drawingBufferColorSpace:En}},[En]:{primaries:e,whitePoint:n,transfer:kt,toXYZ:$d,fromXYZ:Yd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:En}}}),s}var It=x0();function is(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Nr(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var xr,jl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{xr===void 0&&(xr=ka("canvas")),xr.width=e.width,xr.height=e.height;let i=xr.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=xr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ka("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=is(r[a]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(is(t[n]/255)*255):t[n]=is(t[n]);return{data:t,width:e.width,height:e.height}}else return dt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},b0=0,Or=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:b0++}),this.uuid=us(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push($h(i[a].image)):r.push($h(i[a]))}else r=$h(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function $h(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?jl.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(dt("Texture: Unable to serialize Texture."),{})}var v0=0,Yh=new F,In=class s extends Di{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=ai,i=ai,r=Rn,a=hs,o=_i,l=Fn,c=s.DEFAULT_ANISOTROPY,h=Mi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:v0++}),this.uuid=us(),this.name="",this.source=new Or(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new fe(0,0),this.repeat=new fe(1,1),this.center=new fe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new gt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Yh).x}get height(){return this.source.getSize(Yh).y}get depth(){return this.source.getSize(Yh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){dt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){dt(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Du)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case zi:e.x=e.x-Math.floor(e.x);break;case ai:e.x=e.x<0?0:1;break;case Jl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case zi:e.y=e.y-Math.floor(e.y);break;case ai:e.y=e.y<0?0:1;break;case Jl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};In.DEFAULT_IMAGE=null;In.DEFAULT_MAPPING=Du;In.DEFAULT_ANISOTROPY=1;var Ht=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=At(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,l=e.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],p=l[9],x=l[2],m=l[6],g=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+x)<.1&&Math.abs(p+m)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(c+1)/2,y=(f+1)/2,w=(g+1)/2,S=(h+u)/4,b=(d+x)/4,_=(p+m)/4;return M>y&&M>w?M<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(M),i=S/n,r=b/n):y>w?y<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(y),n=S/i,r=_/i):w<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(w),n=b/r,i=_/r),this.set(n,i,r,t),this}let v=Math.sqrt((m-p)*(m-p)+(d-x)*(d-x)+(u-h)*(u-h));return Math.abs(v)<.001&&(v=1),this.x=(m-p)/v,this.y=(d-x)/v,this.z=(u-h)/v,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=At(this.x,e.x,t.x),this.y=At(this.y,e.y,t.y),this.z=At(this.z,e.z,t.z),this.w=At(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=At(this.x,e,t),this.y=At(this.y,e,t),this.z=At(this.z,e,t),this.w=At(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(At(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ql=class extends Di{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Rn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Ht(0,0,e,t),this.scissorTest=!1,this.viewport=new Ht(0,0,e,t),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new In({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Rn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let i=this._depthTexture;this.textures.length===0&&i!==null&&i.renderTarget===this&&(i.image.width=e,i.image.height=t,i.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new Or(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ln=class extends Ql{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Oa=class extends In{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=sn,this.minFilter=sn,this.wrapR=ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ec=class extends In{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=sn,this.minFilter=sn,this.wrapR=ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var _t=class s{static{this.prototype.isMatrix4=!0}constructor(e,t,n,i,r,a,o,l,c,h,d,u,f,p,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,l,c,h,d,u,f,p,x,m)}set(e,t,n,i,r,a,o,l,c,h,d,u,f,p,x,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=i,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=d,g[14]=u,g[3]=f,g[7]=p,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,i=1/br.setFromMatrixColumn(e,0).length(),r=1/br.setFromMatrixColumn(e,1).length(),a=1/br.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let u=a*h,f=a*d,p=o*h,x=o*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=f+p*c,t[5]=u-x*c,t[9]=-o*l,t[2]=x-u*c,t[6]=p+f*c,t[10]=a*l}else if(e.order==="YXZ"){let u=l*h,f=l*d,p=c*h,x=c*d;t[0]=u+x*o,t[4]=p*o-f,t[8]=a*c,t[1]=a*d,t[5]=a*h,t[9]=-o,t[2]=f*o-p,t[6]=x+u*o,t[10]=a*l}else if(e.order==="ZXY"){let u=l*h,f=l*d,p=c*h,x=c*d;t[0]=u-x*o,t[4]=-a*d,t[8]=p+f*o,t[1]=f+p*o,t[5]=a*h,t[9]=x-u*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let u=a*h,f=a*d,p=o*h,x=o*d;t[0]=l*h,t[4]=p*c-f,t[8]=u*c+x,t[1]=l*d,t[5]=x*c+u,t[9]=f*c-p,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let u=a*l,f=a*c,p=o*l,x=o*c;t[0]=l*h,t[4]=x-u*d,t[8]=p*d+f,t[1]=d,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*d+p,t[10]=u-x*d}else if(e.order==="XZY"){let u=a*l,f=a*c,p=o*l,x=o*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=u*d+x,t[5]=a*h,t[9]=f*d-p,t[2]=p*d-f,t[6]=o*h,t[10]=x*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(y0,e,_0)}lookAt(e,t,n){let i=this.elements;return ei.subVectors(e,t),ei.lengthSq()===0&&(ei.z=1),ei.normalize(),ys.crossVectors(n,ei),ys.lengthSq()===0&&(Math.abs(n.z)===1?ei.x+=1e-4:ei.z+=1e-4,ei.normalize(),ys.crossVectors(n,ei)),ys.normalize(),hl.crossVectors(ei,ys),i[0]=ys.x,i[4]=hl.x,i[8]=ei.x,i[1]=ys.y,i[5]=hl.y,i[9]=ei.y,i[2]=ys.z,i[6]=hl.z,i[10]=ei.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],f=n[13],p=n[2],x=n[6],m=n[10],g=n[14],v=n[3],M=n[7],y=n[11],w=n[15],S=i[0],b=i[4],_=i[8],E=i[12],I=i[1],U=i[5],B=i[9],k=i[13],O=i[2],q=i[6],A=i[10],T=i[14],z=i[3],N=i[7],V=i[11],J=i[15];return r[0]=a*S+o*I+l*O+c*z,r[4]=a*b+o*U+l*q+c*N,r[8]=a*_+o*B+l*A+c*V,r[12]=a*E+o*k+l*T+c*J,r[1]=h*S+d*I+u*O+f*z,r[5]=h*b+d*U+u*q+f*N,r[9]=h*_+d*B+u*A+f*V,r[13]=h*E+d*k+u*T+f*J,r[2]=p*S+x*I+m*O+g*z,r[6]=p*b+x*U+m*q+g*N,r[10]=p*_+x*B+m*A+g*V,r[14]=p*E+x*k+m*T+g*J,r[3]=v*S+M*I+y*O+w*z,r[7]=v*b+M*U+y*q+w*N,r[11]=v*_+M*B+y*A+w*V,r[15]=v*E+M*k+y*T+w*J,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],d=e[6],u=e[10],f=e[14],p=e[3],x=e[7],m=e[11],g=e[15],v=l*f-c*u,M=o*f-c*d,y=o*u-l*d,w=a*f-c*h,S=a*u-l*h,b=a*d-o*h;return t*(x*v-m*M+g*y)-n*(p*v-m*w+g*S)+i*(p*M-x*w+g*b)-r*(p*y-x*S+m*b)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-n*(r*h-o*l)+i*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=e[9],u=e[10],f=e[11],p=e[12],x=e[13],m=e[14],g=e[15],v=t*o-n*a,M=t*l-i*a,y=t*c-r*a,w=n*l-i*o,S=n*c-r*o,b=i*c-r*l,_=h*x-d*p,E=h*m-u*p,I=h*g-f*p,U=d*m-u*x,B=d*g-f*x,k=u*g-f*m,O=v*k-M*B+y*U+w*I-S*E+b*_;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let q=1/O;return e[0]=(o*k-l*B+c*U)*q,e[1]=(i*B-n*k-r*U)*q,e[2]=(x*b-m*S+g*w)*q,e[3]=(u*S-d*b-f*w)*q,e[4]=(l*I-a*k-c*E)*q,e[5]=(t*k-i*I+r*E)*q,e[6]=(m*y-p*b-g*M)*q,e[7]=(h*b-u*y+f*M)*q,e[8]=(a*B-o*I+c*_)*q,e[9]=(n*I-t*B-r*_)*q,e[10]=(p*S-x*y+g*v)*q,e[11]=(d*y-h*S-f*v)*q,e[12]=(o*E-a*U-l*_)*q,e[13]=(t*U-n*E+i*_)*q,e[14]=(x*M-p*w-m*v)*q,e[15]=(h*w-d*M+u*v)*q,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,a){return this.set(1,n,r,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,d=o+o,u=r*c,f=r*h,p=r*d,x=a*h,m=a*d,g=o*d,v=l*c,M=l*h,y=l*d,w=n.x,S=n.y,b=n.z;return i[0]=(1-(x+g))*w,i[1]=(f+y)*w,i[2]=(p-M)*w,i[3]=0,i[4]=(f-y)*S,i[5]=(1-(u+g))*S,i[6]=(m+v)*S,i[7]=0,i[8]=(p+M)*b,i[9]=(m-v)*b,i[10]=(1-(u+x))*b,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=br.set(i[0],i[1],i[2]).length(),o=br.set(i[4],i[5],i[6]).length(),l=br.set(i[8],i[9],i[10]).length();r<0&&(a=-a),pi.copy(this);let c=1/a,h=1/o,d=1/l;return pi.elements[0]*=c,pi.elements[1]*=c,pi.elements[2]*=c,pi.elements[4]*=h,pi.elements[5]*=h,pi.elements[6]*=h,pi.elements[8]*=d,pi.elements[9]*=d,pi.elements[10]*=d,t.setFromRotationMatrix(pi),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,i,r,a,o=oi,l=!1){let c=this.elements,h=2*r/(t-e),d=2*r/(n-i),u=(t+e)/(t-e),f=(n+i)/(n-i),p,x;if(l)p=r/(a-r),x=a*r/(a-r);else if(o===oi)p=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===kr)p=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,r,a,o=oi,l=!1){let c=this.elements,h=2/(t-e),d=2/(n-i),u=-(t+e)/(t-e),f=-(n+i)/(n-i),p,x;if(l)p=1/(a-r),x=a/(a-r);else if(o===oi)p=-2/(a-r),x=-(a+r)/(a-r);else if(o===kr)p=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},br=new F,pi=new _t,y0=new F(0,0,0),_0=new F(1,1,1),ys=new F,hl=new F,ei=new F,Zd=new _t,Jd=new Zn,Jn=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],d=i[2],u=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(At(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-At(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(At(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-At(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(At(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-At(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:dt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Zd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Zd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Jd.setFromEuler(this),this.setFromQuaternion(Jd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Jn.DEFAULT_ORDER="XYZ";var Ba=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},M0=0,Kd=new F,vr=new Zn,ji=new _t,ul=new F,ya=new F,S0=new F,w0=new Zn,jd=new F(1,0,0),Qd=new F(0,1,0),ef=new F(0,0,1),tf={type:"added"},T0={type:"removed"},yr={type:"childadded",child:null},Zh={type:"childremoved",child:null},Jh=!0,Kh=!0,rn=class s extends Di{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:M0++}),this.uuid=us(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new F,t=new Jn,n=new Zn,i=new F(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new _t},normalMatrix:{value:new gt}}),this.matrix=new _t,this.matrixWorld=new _t,this.matrixAutoUpdate=Jh,this.matrixWorldAutoUpdate=Kh,this.matrixWorldNeedsUpdate=!1,this.layers=new Ba,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return vr.setFromAxisAngle(e,t),this.quaternion.multiply(vr),this}rotateOnWorldAxis(e,t){return vr.setFromAxisAngle(e,t),this.quaternion.premultiply(vr),this}rotateX(e){return this.rotateOnAxis(jd,e)}rotateY(e){return this.rotateOnAxis(Qd,e)}rotateZ(e){return this.rotateOnAxis(ef,e)}translateOnAxis(e,t){return Kd.copy(e).applyQuaternion(this.quaternion),this.position.add(Kd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(jd,e)}translateY(e){return this.translateOnAxis(Qd,e)}translateZ(e){return this.translateOnAxis(ef,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ji.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ul.copy(e):ul.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),ya.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ji.lookAt(ya,ul,this.up):ji.lookAt(ul,ya,this.up),this.quaternion.setFromRotationMatrix(ji),i&&(ji.extractRotation(i.matrixWorld),vr.setFromRotationMatrix(ji),this.quaternion.premultiply(vr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ht("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(tf),yr.child=e,this.dispatchEvent(yr),yr.child=null):ht("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(T0),Zh.child=e,this.dispatchEvent(Zh),Zh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ji.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ji.multiply(e.parent.matrixWorld)),e.applyMatrix4(ji),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(tf),yr.child=e,this.dispatchEvent(yr),yr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ya,e,S0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ya,w0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,i=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*i,r[13]+=n-r[1]*t-r[5]*n-r[9]*i,r[14]+=i-r[2]*t-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(i.count=this.count),this.isInstancedMesh&&(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(i.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));i.material=o}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),d=a(e.shapes),u=a(e.skeletons),f=a(e.animations),p=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=i,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Pi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Jh}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Pi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Jh=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Pi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Kh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Pi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Kh=e}};rn.DEFAULT_UP=new F(0,1,0);var $e=class extends rn{constructor(){super(),this.isGroup=!0,this.type="Group"}},A0={type:"move"},Br=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new $e,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new $e,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new $e,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),g=this._getHandJoint(c,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,p=.005;c.inputState.pinching&&u>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(A0)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new $e;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},up={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},mi={h:0,s:0,l:0},Bs={h:0,s:0,l:0};function jh(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var Le=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=En){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,It.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=It.workingColorSpace){return this.r=e,this.g=t,this.b=n,It.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=It.workingColorSpace){if(e=qu(e,1),t=At(t,0,1),n=At(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=jh(a,r,e+1/3),this.g=jh(a,r,e),this.b=jh(a,r,e-1/3)}return It.colorSpaceToWorking(this,i),this}setStyle(e,t=En){function n(r){r!==void 0&&parseFloat(r)<1&&dt("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:dt("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);dt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=En){let n=up[e.toLowerCase()];return n!==void 0?this.setHex(n,t):dt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=is(e.r),this.g=is(e.g),this.b=is(e.b),this}copyLinearToSRGB(e){return this.r=Nr(e.r),this.g=Nr(e.g),this.b=Nr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=En){return It.workingToColorSpace(kn.copy(this),e),Math.round(At(kn.r*255,0,255))*65536+Math.round(At(kn.g*255,0,255))*256+Math.round(At(kn.b*255,0,255))}getHexString(e=En){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=It.workingColorSpace){It.workingToColorSpace(kn.copy(this),t);let n=kn.r,i=kn.g,r=kn.b,a=Math.max(n,i,r),o=Math.min(n,i,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case n:l=(i-r)/d+(i<r?6:0);break;case i:l=(r-n)/d+2;break;case r:l=(n-i)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=It.workingColorSpace){return It.workingToColorSpace(kn.copy(this),t),e.r=kn.r,e.g=kn.g,e.b=kn.b,e}getStyle(e=En){It.workingToColorSpace(kn.copy(this),e);let t=kn.r,n=kn.g,i=kn.b;return e!==En?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(mi),this.setHSL(mi.h+e,mi.s+t,mi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(mi),e.getHSL(Bs),mi.s===0&&(mi.h=Bs.h),Bs.s===0&&(Bs.h=mi.h);let n=Pa(mi.h,Bs.h,t),i=Pa(mi.s,Bs.s,t),r=Pa(mi.l,Bs.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},kn=new Le;Le.NAMES=up;var Ga=class s{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Le(e),this.density=t}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var $s=class extends rn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Jn,this.environmentIntensity=1,this.environmentRotation=new Jn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},gi=new F,Qi=new F,Qh=new F,es=new F,_r=new F,Mr=new F,nf=new F,eu=new F,tu=new F,nu=new F,iu=new Ht,su=new Ht,ru=new Ht,Gr=class s{constructor(e=new F,t=new F,n=new F){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),gi.subVectors(e,t),i.cross(gi);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){gi.subVectors(i,t),Qi.subVectors(n,t),Qh.subVectors(e,t);let a=gi.dot(gi),o=gi.dot(Qi),l=gi.dot(Qh),c=Qi.dot(Qi),h=Qi.dot(Qh),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(c*l-o*h)*u,p=(a*h-o*l)*u;return r.set(1-f-p,p,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,es)===null?!1:es.x>=0&&es.y>=0&&es.x+es.y<=1}static getInterpolation(e,t,n,i,r,a,o,l){return this.getBarycoord(e,t,n,i,es)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,es.x),l.addScaledVector(a,es.y),l.addScaledVector(o,es.z),l)}static getInterpolatedAttribute(e,t,n,i,r,a){return iu.setScalar(0),su.setScalar(0),ru.setScalar(0),iu.fromBufferAttribute(e,t),su.fromBufferAttribute(e,n),ru.fromBufferAttribute(e,i),a.setScalar(0),a.addScaledVector(iu,r.x),a.addScaledVector(su,r.y),a.addScaledVector(ru,r.z),a}static isFrontFacing(e,t,n,i){return gi.subVectors(n,t),Qi.subVectors(e,t),gi.cross(Qi).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return gi.subVectors(this.c,this.b),Qi.subVectors(this.a,this.b),gi.cross(Qi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,a,o;_r.subVectors(i,n),Mr.subVectors(r,n),eu.subVectors(e,n);let l=_r.dot(eu),c=Mr.dot(eu);if(l<=0&&c<=0)return t.copy(n);tu.subVectors(e,i);let h=_r.dot(tu),d=Mr.dot(tu);if(h>=0&&d<=h)return t.copy(i);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(n).addScaledVector(_r,a);nu.subVectors(e,r);let f=_r.dot(nu),p=Mr.dot(nu);if(p>=0&&f<=p)return t.copy(r);let x=f*c-l*p;if(x<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Mr,o);let m=h*p-f*d;if(m<=0&&d-h>=0&&f-p>=0)return nf.subVectors(r,i),o=(d-h)/(d-h+(f-p)),t.copy(i).addScaledVector(nf,o);let g=1/(m+x+u);return a=x*g,o=u*g,t.copy(n).addScaledVector(_r,a).addScaledVector(Mr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ni=class{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(xi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(xi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=xi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,xi):xi.fromBufferAttribute(r,a),xi.applyMatrix4(e.matrixWorld),this.expandByPoint(xi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),dl.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),dl.copy(n.boundingBox)),dl.applyMatrix4(e.matrixWorld),this.union(dl)}let i=e.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,xi),xi.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(_a),fl.subVectors(this.max,_a),Sr.subVectors(e.a,_a),wr.subVectors(e.b,_a),Tr.subVectors(e.c,_a),!au(E0,Sr,wr,Tr,fl)))return!1;_s.subVectors(wr,Sr),Ms.subVectors(Tr,wr),Gs.subVectors(Sr,Tr);let t=[0,-_s.z,_s.y,0,-Ms.z,Ms.y,0,-Gs.z,Gs.y,_s.z,0,-_s.x,Ms.z,0,-Ms.x,Gs.z,0,-Gs.x,-_s.y,_s.x,0,-Ms.y,Ms.x,0,-Gs.y,Gs.x,0];return au(t,Sr,wr,Tr,fl)?(pl.crossVectors(_s,Ms),t=[pl.x,pl.y,pl.z],au(t,Sr,wr,Tr,fl)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,xi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(xi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ts[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ts[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ts[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ts[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ts[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ts[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ts[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ts[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ts),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ts=[new F,new F,new F,new F,new F,new F,new F,new F],xi=new F,dl=new Ni,Sr=new F,wr=new F,Tr=new F,_s=new F,Ms=new F,Gs=new F,_a=new F,fl=new F,pl=new F,Vs=new F,E0=[1,0,0,0,1,0,0,0,1];function au(s,e,t,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){Vs.fromArray(s,r);let o=i.x*Math.abs(Vs.x)+i.y*Math.abs(Vs.y)+i.z*Math.abs(Vs.z),l=e.dot(Vs),c=t.dot(Vs),h=n.dot(Vs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var xn=new F,ml=new fe,C0=0,$t=class extends Di{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:C0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Wu,this.updateRanges=[],this.gpuType=Pn,this.version=0,this._normalizationScale=e!==void 0?rh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ml.fromBufferAttribute(this,t),ml.applyMatrix3(e),this.setXY(t,ml.x,ml.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)xn.fromBufferAttribute(this,t),xn.applyMatrix3(e),this.setXYZ(t,xn.x,xn.y,xn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)xn.fromBufferAttribute(this,t),xn.applyMatrix4(e),this.setXYZ(t,xn.x,xn.y,xn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)xn.fromBufferAttribute(this,t),xn.applyNormalMatrix(e),this.setXYZ(t,xn.x,xn.y,xn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)xn.fromBufferAttribute(this,t),xn.transformDirection(e),this.setXYZ(t,xn.x,xn.y,xn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):$u(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Yu(e,this.array)}};var Ys=class extends $t{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Zs=class extends $t{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var lt=class extends $t{constructor(e,t,n){super(new Float32Array(e),t,n)}},R0=new Ni,Ma=new F,ou=new F,ws=class{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):R0.setFromPoints(e).getCenter(n);let i=0;for(let r=0,a=e.length;r<a;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ma.subVectors(e,this.center);let t=Ma.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Ma,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ou.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ma.copy(e.center).add(ou)),this.expandByPoint(Ma.copy(e.center).sub(ou))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},I0=0,ri=new _t,lu=new rn,Ar=new F,ti=new Ni,Sa=new Ni,Ri=new F,gl=new F,xl=new F,Gt=class s extends Di{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:I0++}),this.uuid=us(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Qm(e)?Zs:Ys)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new gt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ri.makeRotationFromQuaternion(e),this.applyMatrix4(ri),this}rotateX(e){return ri.makeRotationX(e),this.applyMatrix4(ri),this}rotateY(e){return ri.makeRotationY(e),this.applyMatrix4(ri),this}rotateZ(e){return ri.makeRotationZ(e),this.applyMatrix4(ri),this}translate(e,t,n){return ri.makeTranslation(e,t,n),this.applyMatrix4(ri),this}scale(e,t,n){return ri.makeScale(e,t,n),this.applyMatrix4(ri),this}lookAt(e){return lu.lookAt(e),lu.updateMatrix(),this.applyMatrix4(lu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ar).negate(),this.translate(Ar.x,Ar.y,Ar.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let a=e[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new lt(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&dt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ni);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ht("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];ti.setFromBufferAttribute(r),this.morphTargetsRelative?(gl.addVectors(this.boundingBox.min,ti.min),xl.addVectors(this.boundingBox.max,ti.max),this.boundingBox.expandByPoint(gl),this.boundingBox.expandByPoint(xl)):(this.boundingBox.expandByPoint(ti.min),this.boundingBox.expandByPoint(ti.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ht('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ws);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ht("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){let n=this.boundingSphere.center;if(ti.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Sa.setFromBufferAttribute(o),this.morphTargetsRelative?(gl.addVectors(ti.min,Sa.min),xl.addVectors(ti.max,Sa.max),ti.expandByPoint(gl),ti.expandByPoint(xl)):(ti.expandByPoint(Sa.min),ti.expandByPoint(Sa.max))}ti.getCenter(n);let i=0;for(let r=0,a=e.count;r<a;r++)Ri.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(Ri));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Ri.fromBufferAttribute(o,c),l&&(Ar.fromBufferAttribute(e,c),Ri.add(Ar)),i=Math.max(i,n.distanceToSquared(Ri))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&ht('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ht("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new $t(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let E=0;E<n.count;E++)o[E]=new F,l[E]=new F;let h=new F,d=new F,u=new F,f=new fe,p=new fe,x=new fe,m=new F,g=new F;function v(E,I,U){c[E]=c[I]=c[U]=1,h.fromBufferAttribute(n,E),d.fromBufferAttribute(n,I),u.fromBufferAttribute(n,U),f.fromBufferAttribute(r,E),p.fromBufferAttribute(r,I),x.fromBufferAttribute(r,U),d.sub(h),u.sub(h),p.sub(f),x.sub(f);let B=1/(p.x*x.y-x.x*p.y);isFinite(B)&&(m.copy(d).multiplyScalar(x.y).addScaledVector(u,-p.y).multiplyScalar(B),g.copy(u).multiplyScalar(p.x).addScaledVector(d,-x.x).multiplyScalar(B),o[E].add(m),o[I].add(m),o[U].add(m),l[E].add(g),l[I].add(g),l[U].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let E=0,I=M.length;E<I;++E){let U=M[E],B=U.start,k=U.count;for(let O=B,q=Math.min(e.count,B+k);O<q;O+=3)v(e.getX(O+0),e.getX(O+1),e.getX(O+2))}let y=new F,w=new F,S=new F,b=new F;function _(E){S.fromBufferAttribute(i,E),b.copy(S);let I=o[E];y.copy(I),y.sub(S.multiplyScalar(S.dot(I))).normalize(),y.lengthSq()===0&&(Math.abs(b.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(b,y).normalize()),w.crossVectors(b,I);let B=w.dot(l[E])<0?-1:1;a.setXYZW(E,y.x,y.y,y.z,B)}for(let E=0,I=n.count;E<I;++E)c[E]&&_(E);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new $t(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let i=new F,r=new F,a=new F,o=new F,l=new F,c=new F,h=new F,d=new F;if(e)for(let u=0,f=e.count;u<f;u+=3){let p=e.getX(u+0),x=e.getX(u+1),m=e.getX(u+2);i.fromBufferAttribute(t,p),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,m),h.subVectors(a,r),d.subVectors(i,r),h.cross(d),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,f=t.count;u<f;u+=3)i.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,r),d.subVectors(i,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ri.fromBufferAttribute(e,t),Ri.normalize(),e.setXYZ(t,Ri.x,Ri.y,Ri.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),f=0,p=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?f=l[x]*o.data.stride+o.offset:f=l[x]*h;for(let g=0;g<h;g++)u[p++]=c[f++]}return new $t(u,h,d)}if(this.index===null)return dt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let o in i){let l=i[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=e(u,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(e.data))}h.length>0&&(i[l]=h,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Va=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Wu,this.updateRanges=[],this.version=0,this.uuid=us()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=sf(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=sf(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function sf(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=us()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}var Gn=new F,Vr=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i,this._normalizationScale=e!==void 0?rh(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Gn.fromBufferAttribute(this,t),Gn.applyMatrix4(e),this.setXYZ(t,Gn.x,Gn.y,Gn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Gn.fromBufferAttribute(this,t),Gn.applyNormalMatrix(e),this.setXYZ(t,Gn.x,Gn.y,Gn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Gn.fromBufferAttribute(this,t),Gn.transformDirection(e),this.setXYZ(t,Gn.x,Gn.y,Gn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Fa("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new $t(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Fa("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):$u(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Yu(e,this.data.array)}},cu=new F,P0=new F,z0=new gt,bi=class{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=cu.subVectors(n,t).cross(P0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let i=e.delta(cu),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(i,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||z0.getNormalMatrix(e),i=this.coplanarPoint(cu).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},L0=0,Ui=class extends Di{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:L0++}),this.uuid=us(),this.name="",this.type="Material",this.blending=jr,this.side=Rs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=zu,this.blendDst=Lu,this.blendEquation=sr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Le(0,0,0),this.blendAlpha=0,this.depthFunc=Ur,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=tp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Vl,this.stencilZFail=Vl,this.stencilZPass=Vl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){dt(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){dt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=i(e.textures),a=i(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Le().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new bi().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new fe().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new fe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},ss=class extends Ui{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Le(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Er,wa=new F,Cr=new F,Rr=new F,Ir=new fe,Ta=new fe,dp=new _t,bl=new F,Aa=new F,vl=new F,rf=new fe,hu=new fe,af=new fe,rs=class extends rn{constructor(e=new ss){if(super(),this.isSprite=!0,this.type="Sprite",Er===void 0){Er=new Gt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Va(t,5);Er.setIndex([0,1,2,0,2,3]),Er.setAttribute("position",new Vr(n,3,0,!1)),Er.setAttribute("uv",new Vr(n,2,3,!1))}this.geometry=Er,this.material=e,this.center=new fe(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&ht('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Cr.setFromMatrixScale(this.matrixWorld),dp.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Rr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Cr.multiplyScalar(-Rr.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let a=this.center;yl(bl.set(-.5,-.5,0),Rr,a,Cr,i,r),yl(Aa.set(.5,-.5,0),Rr,a,Cr,i,r),yl(vl.set(.5,.5,0),Rr,a,Cr,i,r),rf.set(0,0),hu.set(1,0),af.set(1,1);let o=e.ray.intersectTriangle(bl,Aa,vl,!1,wa);if(o===null&&(yl(Aa.set(-.5,.5,0),Rr,a,Cr,i,r),hu.set(0,1),o=e.ray.intersectTriangle(bl,vl,Aa,!1,wa),o===null))return;let l=e.ray.origin.distanceTo(wa);l<e.near||l>e.far||t.push({distance:l,point:wa.clone(),uv:Gr.getInterpolation(wa,bl,Aa,vl,rf,hu,af,new fe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function yl(s,e,t,n,i,r){Ir.subVectors(s,t).addScalar(.5).multiply(n),i!==void 0?(Ta.x=r*Ir.x-i*Ir.y,Ta.y=i*Ir.x+r*Ir.y):Ta.copy(Ir),s.copy(e),s.x+=Ta.x,s.y+=Ta.y,s.applyMatrix4(dp)}var ns=new F,uu=new F,_l=new F,Ml=new F,tc=class{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ns)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ns.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ns.copy(this.origin).addScaledVector(this.direction,t),ns.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){uu.copy(e).add(t).multiplyScalar(.5),_l.copy(t).sub(e).normalize(),Ml.copy(this.origin).sub(uu);let r=e.distanceTo(t)*.5,a=-this.direction.dot(_l),o=Ml.dot(this.direction),l=-Ml.dot(_l),c=Ml.lengthSq(),h=Math.abs(1-a*a),d,u,f,p;if(h>0)if(d=a*l-o,u=a*o-l,p=r*h,d>=0)if(u>=-p)if(u<=p){let x=1/h;d*=x,u*=x,f=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u<=-p?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=p?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(uu).addScaledVector(_l,u),f}intersectSphere(e,t){if(e.radius<0)return null;ns.subVectors(e.center,this.origin);let n=ns.dot(this.direction),i=ns.dot(ns)-n*n,r=e.radius*e.radius;if(i>r)return null;let a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,i=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,i=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),d>=0?(o=(e.min.z-u.z)*d,l=(e.max.z-u.z)*d):(o=(e.max.z-u.z)*d,l=(e.min.z-u.z)*d),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,ns)!==null}intersectTriangle(e,t,n,i,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=e.x-a.x,u=e.y-a.y,f=e.z-a.z,p=t.x-a.x,x=t.y-a.y,m=t.z-a.z,g=n.x-a.x,v=n.y-a.y,M=n.z-a.z,y=Math.abs(l),w=Math.abs(c),S=Math.abs(h),b,_,E,I,U,B,k,O,q,A,T,z;if(y>=w&&y>=S?(E=l,B=d,q=p,z=g,l>=0?(b=c,_=h,I=u,U=f,k=x,O=m,A=v,T=M):(b=h,_=c,I=f,U=u,k=m,O=x,A=M,T=v)):w>=S?(E=c,B=u,q=x,z=v,c>=0?(b=h,_=l,I=f,U=d,k=m,O=p,A=M,T=g):(b=l,_=h,I=d,U=f,k=p,O=m,A=g,T=M)):(E=h,B=f,q=m,z=M,h>=0?(b=l,_=c,I=d,U=u,k=p,O=x,A=g,T=v):(b=c,_=l,I=u,U=d,k=x,O=p,A=v,T=g)),E===0)return null;let N=b/E,V=_/E,J=1/E,te=I-N*B,Me=U-V*B,Z=k-N*q,me=O-V*q,G=A-N*z,Y=T-V*z,K=G*me-Y*Z,se=te*Y-Me*G,de=Z*Me-me*te;if(i){if(K<0||se<0||de<0)return null}else if((K<0||se<0||de<0)&&(K>0||se>0||de>0))return null;let le=K+se+de;if(le===0)return null;let be=J*(K*B+se*q+de*z);return(le>0?be<0:be>0)?null:this.at(be/le,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},et=class extends Ui{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Le(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Jn,this.combine=_c,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},of=new _t,Hs=new tc,Sl=new ws,lf=new F,wl=new F,Tl=new F,Al=new F,cf=new F,hf=new F,uf=new F,El=new fe,Cl=new fe,Rl=new fe,du=new Ht,Il=new Ht,df=new F,Pl=new F,Ne=class extends rn{constructor(e=new Gt,t=new et){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let i=this.geometry,r=i.attributes[e],a=i.morphAttributes[e],o=i.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){Il.setScalar(0);for(let c=0,h=a.length;c<h;c++){let d=l[c];d!==0&&(du.fromBufferAttribute(a[c],t),o?Il.addScaledVector(du,d):Il.addScaledVector(du.sub(n),d))}n.add(Il)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Sl.copy(n.boundingSphere),Sl.applyMatrix4(r),Hs.copy(e.ray).recast(e.near),!(Sl.containsPoint(Hs.origin)===!1&&(Hs.intersectSphere(Sl,lf)===null||Hs.origin.distanceToSquared(lf)>(e.far-e.near)**2))&&(of.copy(r).invert(),Hs.copy(e.ray).applyMatrix4(of),!(n.boundingBox!==null&&Hs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Hs)))}_computeIntersections(e,t,n){let i,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,x=u.length;p<x;p++){let m=u[p],g=a[m.materialIndex],v=Math.max(m.start,f.start),M=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let y=v,w=M;y<w;y+=3){let S=o.getX(y),b=o.getX(y+1),_=o.getX(y+2);i=zl(this,g,e,n,c,h,d,S,b,_),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let p=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let m=p,g=x;m<g;m+=3){let v=o.getX(m),M=o.getX(m+1),y=o.getX(m+2);i=zl(this,a,e,n,c,h,d,v,M,y),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,x=u.length;p<x;p++){let m=u[p],g=a[m.materialIndex],v=Math.max(m.start,f.start),M=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let y=v,w=M;y<w;y+=3){let S=y,b=y+1,_=y+2;i=zl(this,g,e,n,c,h,d,S,b,_),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let p=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=p,g=x;m<g;m+=3){let v=m,M=m+1,y=m+2;i=zl(this,a,e,n,c,h,d,v,M,y),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}};function D0(s,e,t,n,i,r,a,o){let l;if(e.side===_n?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,e.side===Rs,o),l===null)return null;Pl.copy(o),Pl.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(Pl);return c<t.near||c>t.far?null:{distance:c,point:Pl.clone(),object:s}}function zl(s,e,t,n,i,r,a,o,l,c){s.getVertexAttribute("position",o,wl),s.getVertexAttribute("position",l,Tl),s.getVertexAttribute("position",c,Al);let h=D0(s,e,t,n,wl,Tl,Al,df);if(h){let d=new F;Gr.getBarycoord(df,wl,Tl,Al,d),i&&(s.getVertexAttribute("uv",o,El),s.getVertexAttribute("uv",l,Cl),s.getVertexAttribute("uv",c,Rl),h.uv=new fe().addScaledVector(El,d.x).addScaledVector(Cl,d.y).addScaledVector(Rl,d.z)),r&&(s.getVertexAttribute("uv1",o,El),s.getVertexAttribute("uv1",l,Cl),s.getVertexAttribute("uv1",c,Rl),h.uv1=new fe().addScaledVector(El,d.x).addScaledVector(Cl,d.y).addScaledVector(Rl,d.z)),a&&(s.getVertexAttribute("normal",o,cf),s.getVertexAttribute("normal",l,hf),s.getVertexAttribute("normal",c,uf),h.normal=new F().addScaledVector(cf,d.x).addScaledVector(hf,d.y).addScaledVector(uf,d.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new F,materialIndex:0};Gr.getNormal(wl,Tl,Al,u.normal),h.face=u,h.barycoord=d}return h}var Js=class extends In{constructor(e=null,t=1,n=1,i,r,a,o,l,c=sn,h=sn,d,u){super(null,a,o,l,c,h,i,r,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Hr=class extends $t{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Pr=new _t,ff=new _t,Ll=[],pf=new Ni,N0=new _t,Ea=new Ne,Ca=new ws,Kn=class extends Ne{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Hr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,N0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ni),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Pr),pf.copy(e.boundingBox).applyMatrix4(Pr),this.boundingBox.union(pf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ws),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Pr),Ca.copy(e.boundingSphere).applyMatrix4(Pr),this.boundingSphere.union(Ca)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(Ea.geometry=this.geometry,Ea.material=this.material,Ea.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ca.copy(this.boundingSphere),Ca.applyMatrix4(n),e.ray.intersectsSphere(Ca)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Pr),ff.multiplyMatrices(n,Pr),Ea.matrixWorld=ff,Ea.raycast(e,Ll);for(let a=0,o=Ll.length;a<o;a++){let l=Ll[a];l.instanceId=r,l.object=this,t.push(l)}Ll.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Hr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Js(new Float32Array(i*this.count),i,this.count,ea,Pn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=i*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Ws=new ws,U0=new fe(.5,.5),Dl=new F,Ts=class{constructor(e=new bi,t=new bi,n=new bi,i=new bi,r=new bi,a=new bi){this.planes=[e,t,n,i,r,a]}set(e,t,n,i,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=oi,n=!1){let i=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],f=r[7],p=r[8],x=r[9],m=r[10],g=r[11],v=r[12],M=r[13],y=r[14],w=r[15];if(i[0].setComponents(c-a,f-h,g-p,w-v).normalize(),i[1].setComponents(c+a,f+h,g+p,w+v).normalize(),i[2].setComponents(c+o,f+d,g+x,w+M).normalize(),i[3].setComponents(c-o,f-d,g-x,w-M).normalize(),n)i[4].setComponents(l,u,m,y).normalize(),i[5].setComponents(c-l,f-u,g-m,w-y).normalize();else if(i[4].setComponents(c-l,f-u,g-m,w-y).normalize(),t===oi)i[5].setComponents(c+l,f+u,g+m,w+y).normalize();else if(t===kr)i[5].setComponents(l,u,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ws.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ws.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ws)}intersectsSprite(e){Ws.center.set(0,0,0);let t=U0.distanceTo(e.center);return Ws.radius=.7071067811865476+t,Ws.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ws)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Dl.x=i.normal.x>0?e.max.x:e.min.x,Dl.y=i.normal.y>0?e.max.y:e.min.y,Dl.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Dl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},mf=new _t,nc=class s{constructor(){this.coordinateSystem=oi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){let r=t[i];mf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new Ts),n[i].setFromProjectionMatrix(mf,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++)t[i]===void 0&&(t[i]=new Ts),t[i].copy(n[i]);return this._count=e._count,this}clone(){return new s().copy(this)}};var Ha=class extends In{constructor(e=[],t=cs,n,i,r,a,o,l,c,h){super(e,t,n,i,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ks=class extends In{constructor(e,t,n,i,r,a,o,l,c){super(e,t,n,i,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var vi=class extends In{constructor(e,t,n=yi,i,r,a,o=sn,l=sn,c,h=Li,d=1){if(h!==Li&&h!==Bi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:d};super(u,i,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Or(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Wa=class extends vi{constructor(e,t=yi,n=cs,i,r,a=sn,o=sn,l,c=Li){let h={width:e,height:e,depth:1},d=[h,h,h,h,h,h];super(e,e,t,n,i,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Xa=class extends In{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},wt=class s extends Gt{constructor(e=1,t=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],u=0,f=0;p("z","y","x",-1,-1,n,t,e,a,r,0),p("z","y","x",1,-1,n,t,-e,a,r,1),p("x","z","y",1,1,e,n,t,i,a,2),p("x","z","y",1,-1,e,n,-t,i,a,3),p("x","y","z",1,-1,e,t,n,i,r,4),p("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new lt(c,3)),this.setAttribute("normal",new lt(h,3)),this.setAttribute("uv",new lt(d,2));function p(x,m,g,v,M,y,w,S,b,_,E){let I=y/b,U=w/_,B=y/2,k=w/2,O=S/2,q=b+1,A=_+1,T=0,z=0,N=new F;for(let V=0;V<A;V++){let J=V*U-k;for(let te=0;te<q;te++){let Me=te*I-B;N[x]=Me*v,N[m]=J*M,N[g]=O,c.push(N.x,N.y,N.z),N[x]=0,N[m]=0,N[g]=S>0?1:-1,h.push(N.x,N.y,N.z),d.push(te/b),d.push(1-V/_),T+=1}}for(let V=0;V<_;V++)for(let J=0;J<b;J++){let te=u+J+q*V,Me=u+J+q*(V+1),Z=u+(J+1)+q*(V+1),me=u+(J+1)+q*V;l.push(te,Me,me),l.push(Me,Z,me),z+=6}o.addGroup(f,z,E),f+=z,u+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},qa=class s extends Gt{constructor(e=1,t=1,n=4,i=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:i,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=t/2,d=Math.PI/2*e,u=t,f=2*d+u,p=n*2+r,x=i+1,m=new F,g=new F;for(let v=0;v<=p;v++){let M=0,y=0,w=0,S=0;if(v<=n){let E=v/n,I=E*Math.PI/2;y=-h-e*Math.cos(I),w=e*Math.sin(I),S=-e*Math.cos(I),M=E*d}else if(v<=n+r){let E=(v-n)/r;y=-h+E*t,w=e,S=0,M=d+E*u}else{let E=(v-n-r)/n,I=E*Math.PI/2;y=h+e*Math.sin(I),w=e*Math.cos(I),S=e*Math.sin(I),M=d+u+E*d}let b=Math.max(0,Math.min(1,M/f)),_=0;v===0?_=-.5/i:v===p&&(_=.5/i);for(let E=0;E<=i;E++){let I=E/i,U=I*Math.PI*2,B=Math.sin(U),k=Math.cos(U);g.x=-w*k,g.y=y,g.z=w*B,o.push(g.x,g.y,g.z),m.set(-w*k,S,w*B),m.normalize(),l.push(m.x,m.y,m.z),c.push(I+_,b)}if(v>0){let E=(v-1)*x;for(let I=0;I<i;I++){let U=E+I,B=E+I+1,k=v*x+I,O=v*x+I+1;a.push(U,B,k),a.push(B,O,k)}}}this.setIndex(a),this.setAttribute("position",new lt(o,3)),this.setAttribute("normal",new lt(l,3)),this.setAttribute("uv",new lt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},Wr=class s extends Gt{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new F,h=new fe;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=t;d++,u+=3){let f=n+d/t*i;c.x=e*Math.cos(f),c.y=e*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/e+1)/2,h.y=(a[u+1]/e+1)/2,l.push(h.x,h.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new lt(a,3)),this.setAttribute("normal",new lt(o,3)),this.setAttribute("uv",new lt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.segments,e.thetaStart,e.thetaLength)}},cn=class s extends Gt{constructor(e=1,t=1,n=1,i=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let h=[],d=[],u=[],f=[],p=0,x=[],m=n/2,g=0;v(),a===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new lt(d,3)),this.setAttribute("normal",new lt(u,3)),this.setAttribute("uv",new lt(f,2));function v(){let y=new F,w=new F,S=0,b=(t-e)/n;for(let _=0;_<=r;_++){let E=[],I=_/r,U=I*(t-e)+e;for(let B=0;B<=i;B++){let k=B/i,O=k*l+o,q=Math.sin(O),A=Math.cos(O);w.x=U*q,w.y=-I*n+m,w.z=U*A,d.push(w.x,w.y,w.z),y.set(q,b,A).normalize(),u.push(y.x,y.y,y.z),f.push(k,1-I),E.push(p++)}x.push(E)}for(let _=0;_<i;_++)for(let E=0;E<r;E++){let I=x[E][_],U=x[E+1][_],B=x[E+1][_+1],k=x[E][_+1];(e>0||E!==0)&&(h.push(I,U,k),S+=3),(t>0||E!==r-1)&&(h.push(U,B,k),S+=3)}c.addGroup(g,S,0),g+=S}function M(y){let w=p,S=new fe,b=new F,_=0,E=y===!0?e:t,I=y===!0?1:-1;for(let B=1;B<=i;B++)d.push(0,m*I,0),u.push(0,I,0),f.push(.5,.5),p++;let U=p;for(let B=0;B<=i;B++){let O=B/i*l+o,q=Math.cos(O),A=Math.sin(O);b.x=E*A,b.y=m*I,b.z=E*q,d.push(b.x,b.y,b.z),u.push(0,I,0),S.x=q*.5+.5,S.y=A*.5*I+.5,f.push(S.x,S.y),p++}for(let B=0;B<i;B++){let k=w+B,O=U+B;y===!0?h.push(O,O+1,k):h.push(O+1,O,k),_+=3}c.addGroup(g,_,y===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},js=class s extends cn{constructor(e=1,t=1,n=32,i=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,i,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new s(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},$a=class s extends Gt{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let r=[],a=[];o(i),c(n),h(),this.setAttribute("position",new lt(r,3)),this.setAttribute("normal",new lt(r.slice(),3)),this.setAttribute("uv",new lt(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let M=new F,y=new F,w=new F;for(let S=0;S<t.length;S+=3)f(t[S+0],M),f(t[S+1],y),f(t[S+2],w),l(M,y,w,v)}function l(v,M,y,w){let S=w+1,b=[];for(let _=0;_<=S;_++){b[_]=[];let E=v.clone().lerp(y,_/S),I=M.clone().lerp(y,_/S),U=S-_;for(let B=0;B<=U;B++)B===0&&_===S?b[_][B]=E:b[_][B]=E.clone().lerp(I,B/U)}for(let _=0;_<S;_++)for(let E=0;E<2*(S-_)-1;E++){let I=Math.floor(E/2);E%2===0?(u(b[_][I+1]),u(b[_+1][I]),u(b[_][I])):(u(b[_][I+1]),u(b[_+1][I+1]),u(b[_+1][I]))}}function c(v){let M=new F;for(let y=0;y<r.length;y+=3)M.x=r[y+0],M.y=r[y+1],M.z=r[y+2],M.normalize().multiplyScalar(v),r[y+0]=M.x,r[y+1]=M.y,r[y+2]=M.z}function h(){let v=new F;for(let M=0;M<r.length;M+=3){v.x=r[M+0],v.y=r[M+1],v.z=r[M+2];let y=m(v)/2/Math.PI+.5,w=g(v)/Math.PI+.5;a.push(y,1-w)}p(),d()}function d(){for(let v=0;v<a.length;v+=6){let M=a[v+0],y=a[v+2],w=a[v+4],S=Math.max(M,y,w),b=Math.min(M,y,w);S>.9&&b<.1&&(M<.2&&(a[v+0]+=1),y<.2&&(a[v+2]+=1),w<.2&&(a[v+4]+=1))}}function u(v){r.push(v.x,v.y,v.z)}function f(v,M){let y=v*3;M.x=e[y+0],M.y=e[y+1],M.z=e[y+2]}function p(){let v=new F,M=new F,y=new F,w=new F,S=new fe,b=new fe,_=new fe;for(let E=0,I=0;E<r.length;E+=9,I+=6){v.set(r[E+0],r[E+1],r[E+2]),M.set(r[E+3],r[E+4],r[E+5]),y.set(r[E+6],r[E+7],r[E+8]),S.set(a[I+0],a[I+1]),b.set(a[I+2],a[I+3]),_.set(a[I+4],a[I+5]),w.copy(v).add(M).add(y).divideScalar(3);let U=m(w);x(S,I+0,v,U),x(b,I+2,M,U),x(_,I+4,y,U)}}function x(v,M,y,w){w<0&&v.x===1&&(a[M]=v.x-1),y.x===0&&y.z===0&&(a[M]=w/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function g(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.vertices,e.indices,e.radius,e.detail)}};var ni=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){dt("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),c=n[i]-a,c<0)o=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===a)return i/(r-1);let h=n[i],u=n[i+1]-h,f=(a-h)/u;return(i+f)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let a=this.getPoint(i),o=this.getPoint(r),l=t||(a.isVector2?new fe:new F);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new F,i=[],r=[],a=[],o=new F,l=new _t;for(let f=0;f<=e;f++){let p=f/e;i[f]=this.getTangentAt(p,new F)}r[0]=new F,a[0]=new F;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),d=Math.abs(i[0].y),u=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(i[f-1],i[f]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(At(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,p))}a[f].crossVectors(i[f],r[f])}if(t===!0){let f=Math.acos(At(r[0].dot(r[e]),-1,1));f/=e,i[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(i[p],f*p)),a[p].crossVectors(i[p],r[p])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Xr=class extends ni{constructor(e=0,t=0,n=1,i=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new fe){let n=t,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(a?r=0:r=i),this.aClockwise===!0&&!a&&(r===i?r=-i:r=r-i);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ic=class extends Xr{constructor(e,t,n,i,r,a){super(e,t,n,n,i,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Zu(){let s=0,e=0,t=0,n=0;function i(r,a,o,l){s=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){i(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,d){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+d)+(l-o)/d;u*=h,f*=h,i(a,o,u,f)},calc:function(r){let a=r*r,o=a*r;return s+e*r+t*a+n*o}}}var gf=new F,xf=new F,fu=new Zu,pu=new Zu,mu=new Zu,ki=class extends ni{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new F){let n=t,i=this.points,r=i.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=i[(o-1)%r]:(xf.subVectors(i[0],i[1]).add(i[0]),c=xf);let d=i[o%r],u=i[(o+1)%r];if(this.closed||o+2<r?h=i[(o+2)%r]:(gf.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=gf),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(d),f),x=Math.pow(d.distanceToSquared(u),f),m=Math.pow(u.distanceToSquared(h),f);x<1e-4&&(x=1),p<1e-4&&(p=x),m<1e-4&&(m=x),fu.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,p,x,m),pu.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,p,x,m),mu.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,p,x,m)}else this.curveType==="catmullrom"&&(fu.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),pu.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),mu.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return n.set(fu.calc(l),pu.calc(l),mu.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new F().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function bf(s,e,t,n,i){let r=(n-e)*.5,a=(i-t)*.5,o=s*s,l=s*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*s+t}function k0(s,e){let t=1-s;return t*t*e}function F0(s,e){return 2*(1-s)*s*e}function O0(s,e){return s*s*e}function za(s,e,t,n){return k0(s,e)+F0(s,t)+O0(s,n)}function B0(s,e){let t=1-s;return t*t*t*e}function G0(s,e){let t=1-s;return 3*t*t*s*e}function V0(s,e){return 3*(1-s)*s*s*e}function H0(s,e){return s*s*s*e}function La(s,e,t,n,i){return B0(s,e)+G0(s,t)+V0(s,n)+H0(s,i)}var Ya=class extends ni{constructor(e=new fe,t=new fe,n=new fe,i=new fe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new fe){let n=t,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(La(e,i.x,r.x,a.x,o.x),La(e,i.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},sc=class extends ni{constructor(e=new F,t=new F,n=new F,i=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new F){let n=t,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(La(e,i.x,r.x,a.x,o.x),La(e,i.y,r.y,a.y,o.y),La(e,i.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Za=class extends ni{constructor(e=new fe,t=new fe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new fe){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new fe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},rc=class extends ni{constructor(e=new F,t=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new F){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new F){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ja=class extends ni{constructor(e=new fe,t=new fe,n=new fe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new fe){let n=t,i=this.v0,r=this.v1,a=this.v2;return n.set(za(e,i.x,r.x,a.x),za(e,i.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ka=class extends ni{constructor(e=new F,t=new F,n=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new F){let n=t,i=this.v0,r=this.v1,a=this.v2;return n.set(za(e,i.x,r.x,a.x),za(e,i.y,r.y,a.y),za(e,i.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ja=class extends ni{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new fe){let n=t,i=this.points,r=(i.length-1)*e,a=Math.floor(r),o=r-a,l=i[a===0?a:a-1],c=i[a],h=i[a>i.length-2?i.length-1:a+1],d=i[a>i.length-3?i.length-1:a+2];return n.set(bf(o,l.x,c.x,h.x,d.x),bf(o,l.y,c.y,h.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new fe().fromArray(i))}return this}},ac=Object.freeze({__proto__:null,ArcCurve:ic,CatmullRomCurve3:ki,CubicBezierCurve:Ya,CubicBezierCurve3:sc,EllipseCurve:Xr,LineCurve:Za,LineCurve3:rc,QuadraticBezierCurve:Ja,QuadraticBezierCurve3:Ka,SplineCurve:ja}),oc=class extends ni{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ac[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let a=i[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,r=this.curves;i<r.length;i++){let a=r[i],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new ac[i.type]().fromJSON(i))}return this.cacheLengths=null,this}},Qa=class extends oc{constructor(e){super(),this.type="Path",this.currentPoint=new fe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Za(this.currentPoint.clone(),new fe(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let r=new Ja(this.currentPoint.clone(),new fe(e,t),new fe(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,a){let o=new Ya(this.currentPoint.clone(),new fe(e,t),new fe(n,i),new fe(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new ja(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,i,r,a),this}absarc(e,t,n,i,r,a){return this.absellipse(e,t,n,n,i,r,a),this}ellipse(e,t,n,i,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,i,r,a,o,l),this}absellipse(e,t,n,i,r,a,o,l){let c=new Xr(e,t,n,i,r,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},qr=class extends Qa{constructor(e){super(e),this.uuid=us(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new Qa().fromJSON(i))}return this}};function W0(s,e,t=2){let n=e&&e.length,i=n?e[0]*t:s.length,r=fp(s,0,i,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=Z0(s,e,r,t)),s.length>80*t){o=s[0],l=s[1];let h=o,d=l;for(let u=t;u<i;u+=t){let f=s[u],p=s[u+1];f<o&&(o=f),p<l&&(l=p),f>h&&(h=f),p>d&&(d=p)}c=Math.max(h-o,d-l),c=c!==0?32767/c:0}return eo(r,a,t,o,l,c,0),a}function fp(s,e,t,n,i){let r;if(i===ag(s,e,t,n)>0)for(let a=e;a<t;a+=n)r=vf(a/n|0,s[a],s[a+1],r);else for(let a=t-n;a>=e;a-=n)r=vf(a/n|0,s[a],s[a+1],r);return r&&$r(r,r.next)&&(no(r),r=r.next),r}function Qs(s,e){if(!s)return s;e||(e=s);let t=s,n;do if(n=!1,!t.steiner&&($r(t,t.next)||dn(t.prev,t,t.next)===0)){if(no(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function eo(s,e,t,n,i,r,a){if(!s)return;!a&&r&&eg(s,n,i,r);let o=s;for(;s.prev!==s.next;){let l=s.prev,c=s.next;if(r?q0(s,n,i,r):X0(s)){e.push(l.i,s.i,c.i),no(s),s=c.next,o=c.next;continue}if(s=c,s===o){a?a===1?(s=$0(Qs(s),e),eo(s,e,t,n,i,r,2)):a===2&&Y0(s,e,t,n,i,r):eo(Qs(s),e,t,n,i,r,1);break}}}function X0(s){let e=s.prev,t=s,n=s.next;if(dn(e,t,n)>=0)return!1;let i=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=Math.min(i,r,a),d=Math.min(o,l,c),u=Math.max(i,r,a),f=Math.max(o,l,c),p=n.next;for(;p!==e;){if(p.x>=h&&p.x<=u&&p.y>=d&&p.y<=f&&Ra(i,o,r,l,a,c,p.x,p.y)&&dn(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function q0(s,e,t,n){let i=s.prev,r=s,a=s.next;if(dn(i,r,a)>=0)return!1;let o=i.x,l=r.x,c=a.x,h=i.y,d=r.y,u=a.y,f=Math.min(o,l,c),p=Math.min(h,d,u),x=Math.max(o,l,c),m=Math.max(h,d,u),g=_u(f,p,e,t,n),v=_u(x,m,e,t,n),M=s.prevZ,y=s.nextZ;for(;M&&M.z>=g&&y&&y.z<=v;){if(M.x>=f&&M.x<=x&&M.y>=p&&M.y<=m&&M!==i&&M!==a&&Ra(o,h,l,d,c,u,M.x,M.y)&&dn(M.prev,M,M.next)>=0||(M=M.prevZ,y.x>=f&&y.x<=x&&y.y>=p&&y.y<=m&&y!==i&&y!==a&&Ra(o,h,l,d,c,u,y.x,y.y)&&dn(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;M&&M.z>=g;){if(M.x>=f&&M.x<=x&&M.y>=p&&M.y<=m&&M!==i&&M!==a&&Ra(o,h,l,d,c,u,M.x,M.y)&&dn(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;y&&y.z<=v;){if(y.x>=f&&y.x<=x&&y.y>=p&&y.y<=m&&y!==i&&y!==a&&Ra(o,h,l,d,c,u,y.x,y.y)&&dn(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function $0(s,e){let t=s;do{let n=t.prev,i=t.next.next;!$r(n,i)&&mp(n,t,t.next,i)&&to(n,i)&&to(i,n)&&(e.push(n.i,t.i,i.i),no(t),no(t.next),t=s=i),t=t.next}while(t!==s);return Qs(t)}function Y0(s,e,t,n,i,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&ig(a,o)){let l=gp(a,o);a=Qs(a,a.next),l=Qs(l,l.next),eo(a,e,t,n,i,r,0),eo(l,e,t,n,i,r,0);return}o=o.next}a=a.next}while(a!==s)}function Z0(s,e,t,n){let i=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,l=r<a-1?e[r+1]*n:s.length,c=fp(s,o,l,n,!1);c===c.next&&(c.steiner=!0),i.push(ng(c))}i.sort(J0);for(let r=0;r<i.length;r++)t=K0(i[r],t);return t}function J0(s,e){let t=s.x-e.x;if(t===0&&(t=s.y-e.y,t===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),i=(e.next.y-e.y)/(e.next.x-e.x);t=n-i}return t}function K0(s,e){let t=j0(s,e);if(!t)return e;let n=gp(t,s);return Qs(n,n.next),Qs(t,t.next)}function j0(s,e){let t=e,n=s.x,i=s.y,r=-1/0,a;if($r(s,t))return t;do{if($r(s,t.next))return t.next;if(i<=t.y&&i>=t.next.y&&t.next.y!==t.y){let d=t.x+(i-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=n&&d>r&&(r=d,a=t.x<t.next.x?t:t.next,d===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&pp(i<c?n:r,i,l,c,i<c?r:n,i,t.x,t.y)){let d=Math.abs(i-t.y)/(n-t.x);to(t,s)&&(d<h||d===h&&(t.x>a.x||t.x===a.x&&Q0(a,t)))&&(a=t,h=d)}t=t.next}while(t!==o);return a}function Q0(s,e){return dn(s.prev,s,e.prev)<0&&dn(e.next,s,s.next)<0}function eg(s,e,t,n){let i=s;do i.z===0&&(i.z=_u(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,tg(i)}function tg(s){let e,t=1;do{let n=s,i;s=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(i=n,n=n.nextZ,o--):(i=a,a=a.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=a}r.nextZ=null,t*=2}while(e>1);return s}function _u(s,e,t,n,i){return s=(s-t)*i|0,e=(e-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function ng(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function pp(s,e,t,n,i,r,a,o){return(i-a)*(e-o)>=(s-a)*(r-o)&&(s-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(i-a)*(n-o)}function Ra(s,e,t,n,i,r,a,o){return!(s===a&&e===o)&&pp(s,e,t,n,i,r,a,o)}function ig(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!sg(s,e)&&(to(s,e)&&to(e,s)&&rg(s,e)&&(dn(s.prev,s,e.prev)||dn(s,e.prev,e))||$r(s,e)&&dn(s.prev,s,s.next)>0&&dn(e.prev,e,e.next)>0)}function dn(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function $r(s,e){return s.x===e.x&&s.y===e.y}function mp(s,e,t,n){let i=Ul(dn(s,e,t)),r=Ul(dn(s,e,n)),a=Ul(dn(t,n,s)),o=Ul(dn(t,n,e));return!!(i!==r&&a!==o||i===0&&Nl(s,t,e)||r===0&&Nl(s,n,e)||a===0&&Nl(t,s,n)||o===0&&Nl(t,e,n))}function Nl(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function Ul(s){return s>0?1:s<0?-1:0}function sg(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&mp(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function to(s,e){return dn(s.prev,s,s.next)<0?dn(s,e,s.next)>=0&&dn(s,s.prev,e)>=0:dn(s,e,s.prev)<0||dn(s,s.next,e)<0}function rg(s,e){let t=s,n=!1,i=(s.x+e.x)/2,r=(s.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&i<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function gp(s,e){let t=Mu(s.i,s.x,s.y),n=Mu(e.i,e.x,e.y),i=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function vf(s,e,t,n){let i=Mu(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function no(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Mu(s,e,t){return{i:s,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function ag(s,e,t,n){let i=0;for(let r=e,a=t-n;r<t;r+=n)i+=(s[a]-s[r])*(s[r+1]+s[a+1]),a=r;return i}var Su=class{static triangulate(e,t,n=2){return W0(e,t,n)}},Xs=class s{static area(e){let t=e.length,n=0;for(let i=t-1,r=0;r<t;i=r++)n+=e[i].x*e[r].y-e[r].x*e[i].y;return n*.5}static isClockWise(e){return s.area(e)<0}static triangulateShape(e,t){let n=[],i=[],r=[];yf(e),_f(n,e);let a=e.length;t.forEach(yf);for(let l=0;l<t.length;l++)i.push(a),a+=t[l].length,_f(n,t[l]);let o=Su.triangulate(n,i);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function yf(s){let e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function _f(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}var io=class s extends Gt{constructor(e=new qr([new fe(.5,.5),new fe(-.5,.5),new fe(-.5,-.5),new fe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new lt(i,3)),this.setAttribute("uv",new lt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:f-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:og,M,y=!1,w,S,b,_;if(g){M=g.getSpacedPoints(h),y=!0,u=!1;let ie=g.isCatmullRomCurve3?g.closed:!1;w=g.computeFrenetFrames(h,ie),S=new F,b=new F,_=new F}u||(m=0,f=0,p=0,x=0);let E=o.extractPoints(c),I=E.shape,U=E.holes;!Xs.isClockWise(I)&&(I=I.reverse());for(let ie=0,we=U.length;ie<we;ie++){let Se=U[ie];Xs.isClockWise(Se)&&(U[ie]=Se.reverse())}function k(ie){let Se=10000000000000001e-36,De=ie[0];for(let Ae=1;Ae<=ie.length;Ae++){let ot=Ae%ie.length,Xe=ie[ot],pt=Xe.x-De.x,yt=Xe.y-De.y,Je=pt*pt+yt*yt,X=Math.max(Math.abs(Xe.x),Math.abs(Xe.y),Math.abs(De.x),Math.abs(De.y)),Vt=Se*X*X;if(Je<=Vt){ie.splice(ot,1),Ae--;continue}De=Xe}}k(I),U.forEach(k);let O=U.length,q=I;for(let ie=0;ie<O;ie++){let we=U[ie];I=I.concat(we)}function A(ie,we,Se){return we||ht("ExtrudeGeometry: vec does not exist"),ie.clone().addScaledVector(we,Se)}let T=I.length;function z(ie,we,Se){let De,Ae,ot,Xe=ie.x-we.x,pt=ie.y-we.y,yt=Se.x-ie.x,Je=Se.y-ie.y,X=Xe*Xe+pt*pt,Vt=Xe*Je-pt*yt;if(Math.abs(Vt)>Number.EPSILON){let xt=Math.sqrt(X),Nt=Math.sqrt(yt*yt+Je*Je),Pe=we.x-pt/xt,Yt=we.y+Xe/xt,Ze=Se.x-Je/Nt,nt=Se.y+yt/Nt,L=((Ze-Pe)*Je-(nt-Yt)*yt)/(Xe*Je-pt*yt);De=Pe+Xe*L-ie.x,Ae=Yt+pt*L-ie.y;let C=De*De+Ae*Ae;if(C<=2)return new fe(De,Ae);ot=Math.sqrt(C/2)}else{let xt=!1;Xe>Number.EPSILON?yt>Number.EPSILON&&(xt=!0):Xe<-Number.EPSILON?yt<-Number.EPSILON&&(xt=!0):Math.sign(pt)===Math.sign(Je)&&(xt=!0),xt?(De=-pt,Ae=Xe,ot=Math.sqrt(X)):(De=Xe,Ae=pt,ot=Math.sqrt(X/2))}return new fe(De/ot,Ae/ot)}let N=[];for(let ie=0,we=q.length,Se=we-1,De=ie+1;ie<we;ie++,Se++,De++)Se===we&&(Se=0),De===we&&(De=0),N[ie]=z(q[ie],q[Se],q[De]);let V=[],J,te=N.concat();for(let ie=0,we=O;ie<we;ie++){let Se=U[ie];J=[];for(let De=0,Ae=Se.length,ot=Ae-1,Xe=De+1;De<Ae;De++,ot++,Xe++)ot===Ae&&(ot=0),Xe===Ae&&(Xe=0),J[De]=z(Se[De],Se[ot],Se[Xe]);V.push(J),te=te.concat(J)}let Me;if(m===0)Me=Xs.triangulateShape(q,U);else{let ie=[],we=[];for(let Se=0;Se<m;Se++){let De=Se/m,Ae=f*Math.cos(De*Math.PI/2),ot=p*Math.sin(De*Math.PI/2)+x;for(let Xe=0,pt=q.length;Xe<pt;Xe++){let yt=A(q[Xe],N[Xe],ot);se(yt.x,yt.y,-Ae),De===0&&ie.push(yt)}for(let Xe=0,pt=O;Xe<pt;Xe++){let yt=U[Xe];J=V[Xe];let Je=[];for(let X=0,Vt=yt.length;X<Vt;X++){let xt=A(yt[X],J[X],ot);se(xt.x,xt.y,-Ae),De===0&&Je.push(xt)}De===0&&we.push(Je)}}Me=Xs.triangulateShape(ie,we)}let Z=Me.length,me=p+x;for(let ie=0;ie<T;ie++){let we=u?A(I[ie],te[ie],me):I[ie];y?(b.copy(w.normals[0]).multiplyScalar(we.x),S.copy(w.binormals[0]).multiplyScalar(we.y),_.copy(M[0]).add(b).add(S),se(_.x,_.y,_.z)):se(we.x,we.y,0)}for(let ie=1;ie<=h;ie++)for(let we=0;we<T;we++){let Se=u?A(I[we],te[we],me):I[we];y?(b.copy(w.normals[ie]).multiplyScalar(Se.x),S.copy(w.binormals[ie]).multiplyScalar(Se.y),_.copy(M[ie]).add(b).add(S),se(_.x,_.y,_.z)):se(Se.x,Se.y,d/h*ie)}for(let ie=m-1;ie>=0;ie--){let we=ie/m,Se=f*Math.cos(we*Math.PI/2),De=p*Math.sin(we*Math.PI/2)+x;for(let Ae=0,ot=q.length;Ae<ot;Ae++){let Xe=A(q[Ae],N[Ae],De);se(Xe.x,Xe.y,d+Se)}for(let Ae=0,ot=U.length;Ae<ot;Ae++){let Xe=U[Ae];J=V[Ae];for(let pt=0,yt=Xe.length;pt<yt;pt++){let Je=A(Xe[pt],J[pt],De);y?se(Je.x,Je.y+M[h-1].y,M[h-1].x+Se):se(Je.x,Je.y,d+Se)}}}G(),Y();function G(){let ie=i.length/3;if(u){let we=0,Se=T*we;for(let De=0;De<Z;De++){let Ae=Me[De];de(Ae[2]+Se,Ae[1]+Se,Ae[0]+Se)}we=h+m*2,Se=T*we;for(let De=0;De<Z;De++){let Ae=Me[De];de(Ae[0]+Se,Ae[1]+Se,Ae[2]+Se)}}else{for(let we=0;we<Z;we++){let Se=Me[we];de(Se[2],Se[1],Se[0])}for(let we=0;we<Z;we++){let Se=Me[we];de(Se[0]+T*h,Se[1]+T*h,Se[2]+T*h)}}n.addGroup(ie,i.length/3-ie,0)}function Y(){let ie=i.length/3,we=0;K(q,we),we+=q.length;for(let Se=0,De=U.length;Se<De;Se++){let Ae=U[Se];K(Ae,we),we+=Ae.length}n.addGroup(ie,i.length/3-ie,1)}function K(ie,we){let Se=ie.length;for(;--Se>=0;){let De=Se,Ae=Se-1;Ae<0&&(Ae=ie.length-1);for(let ot=0,Xe=h+m*2;ot<Xe;ot++){let pt=T*ot,yt=T*(ot+1),Je=we+De+pt,X=we+Ae+pt,Vt=we+Ae+yt,xt=we+De+yt;le(Je,X,Vt,xt)}}}function se(ie,we,Se){l.push(ie),l.push(we),l.push(Se)}function de(ie,we,Se){be(ie),be(we),be(Se);let De=i.length/3,Ae=v.generateTopUV(n,i,De-3,De-2,De-1);Ce(Ae[0]),Ce(Ae[1]),Ce(Ae[2])}function le(ie,we,Se,De){be(ie),be(we),be(De),be(we),be(Se),be(De);let Ae=i.length/3,ot=v.generateSideWallUV(n,i,Ae-6,Ae-3,Ae-2,Ae-1);Ce(ot[0]),Ce(ot[1]),Ce(ot[3]),Ce(ot[1]),Ce(ot[2]),Ce(ot[3])}function be(ie){i.push(l[ie*3+0]),i.push(l[ie*3+1]),i.push(l[ie*3+2])}function Ce(ie){r.push(ie.x),r.push(ie.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return lg(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new ac[i.type]().fromJSON(i)),new s(n,e.options)}},og={generateTopUV:function(s,e,t,n,i){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[i*3],h=e[i*3+1];return[new fe(r,a),new fe(o,l),new fe(c,h)]},generateSideWallUV:function(s,e,t,n,i,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],d=e[n*3+2],u=e[i*3],f=e[i*3+1],p=e[i*3+2],x=e[r*3],m=e[r*3+1],g=e[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new fe(a,1-l),new fe(c,1-d),new fe(u,1-p),new fe(x,1-g)]:[new fe(o,1-l),new fe(h,1-d),new fe(f,1-p),new fe(m,1-g)]}};function lg(s,e,t){if(t.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];t.shapes.push(r.uuid)}else t.shapes.push(s.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var li=class s extends $a{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}};var so=class s extends $a{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},an=class s extends Gt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,d=e/o,u=t/l,f=[],p=[],x=[],m=[];for(let g=0;g<h;g++){let v=g*u-a;for(let M=0;M<c;M++){let y=M*d-r;p.push(y,-v,0),x.push(0,0,1),m.push(M/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let v=0;v<o;v++){let M=v+c*g,y=v+c*(g+1),w=v+1+c*(g+1),S=v+1+c*g;f.push(M,y,S),f.push(y,w,S)}this.setIndex(f),this.setAttribute("position",new lt(p,3)),this.setAttribute("normal",new lt(x,3)),this.setAttribute("uv",new lt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}},Fi=class s extends Gt{constructor(e=.5,t=1,n=32,i=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);let o=[],l=[],c=[],h=[],d=e,u=(t-e)/i,f=new F,p=new fe;for(let x=0;x<=i;x++){for(let m=0;m<=n;m++){let g=r+m/n*a;f.x=d*Math.cos(g),f.y=d*Math.sin(g),l.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,h.push(p.x,p.y)}d+=u}for(let x=0;x<i;x++){let m=x*(n+1);for(let g=0;g<n;g++){let v=g+m,M=v,y=v+n+1,w=v+n+2,S=v+1;o.push(M,y,S),o.push(y,w,S)}}this.setIndex(o),this.setAttribute("position",new lt(l,3)),this.setAttribute("normal",new lt(c,3)),this.setAttribute("uv",new lt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Tn=class s extends Gt{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],d=new F,u=new F,f=[],p=[],x=[],m=[];for(let g=0;g<=n;g++){let v=[],M=g/n,y=a+M*o,w=e*Math.cos(y),S=Math.sqrt(e*e-w*w),b=0;g===0&&a===0?b=.5/t:g===n&&l===Math.PI&&(b=-.5/t);for(let _=0;_<=t;_++){let E=_/t,I=i+E*r;d.x=-S*Math.cos(I),d.y=w,d.z=S*Math.sin(I),p.push(d.x,d.y,d.z),u.copy(d).normalize(),x.push(u.x,u.y,u.z),m.push(E+b,1-M),v.push(c++)}h.push(v)}for(let g=0;g<n;g++)for(let v=0;v<t;v++){let M=h[g][v+1],y=h[g][v],w=h[g+1][v],S=h[g+1][v+1];(g!==0||a>0)&&f.push(M,y,S),(g!==n-1||l<Math.PI)&&f.push(y,w,S)}this.setIndex(f),this.setAttribute("position",new lt(p,3)),this.setAttribute("normal",new lt(x,3)),this.setAttribute("uv",new lt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var er=class s extends Gt{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),i=Math.floor(i);let l=[],c=[],h=[],d=[],u=new F,f=new F,p=new F;for(let x=0;x<=n;x++){let m=a+x/n*o;for(let g=0;g<=i;g++){let v=g/i*r;f.x=(e+t*Math.cos(m))*Math.cos(v),f.y=(e+t*Math.cos(m))*Math.sin(v),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),u.x=e*Math.cos(v),u.y=e*Math.sin(v),p.subVectors(f,u).normalize(),h.push(p.x,p.y,p.z),d.push(g/i),d.push(x/n)}}for(let x=1;x<=n;x++)for(let m=1;m<=i;m++){let g=(i+1)*x+m-1,v=(i+1)*(x-1)+m-1,M=(i+1)*(x-1)+m,y=(i+1)*x+m;l.push(g,v,y),l.push(v,M,y)}this.setIndex(l),this.setAttribute("position",new lt(c,3)),this.setAttribute("normal",new lt(h,3)),this.setAttribute("uv",new lt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var as=class s extends Gt{constructor(e=new Ka(new F(-1,-1,0),new F(-1,1,0),new F(1,1,0)),t=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new F,l=new F,c=new fe,h=new F,d=[],u=[],f=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new lt(d,3)),this.setAttribute("normal",new lt(u,3)),this.setAttribute("uv",new lt(f,2));function x(){for(let M=0;M<t;M++)m(M);m(r===!1?t:0),v(),g()}function m(M){h=e.getPointAt(M/t,h);let y=a.normals[M],w=a.binormals[M];for(let S=0;S<=i;S++){let b=S/i*Math.PI*2,_=Math.sin(b),E=-Math.cos(b);l.x=E*y.x+_*w.x,l.y=E*y.y+_*w.y,l.z=E*y.z+_*w.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,d.push(o.x,o.y,o.z)}}function g(){for(let M=1;M<=t;M++)for(let y=1;y<=i;y++){let w=(i+1)*(M-1)+(y-1),S=(i+1)*M+(y-1),b=(i+1)*M+y,_=(i+1)*(M-1)+y;p.push(w,S,_),p.push(S,b,_)}}function v(){for(let M=0;M<=t;M++)for(let y=0;y<=i;y++)c.x=M/t,c.y=y/i,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new s(new ac[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function or(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];if(Mf(i))i.isRenderTargetTexture?(dt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone();else if(Array.isArray(i))if(Mf(i[0])){let r=[];for(let a=0,o=i.length;a<o;a++)r[a]=i[a].clone();e[t][n]=r}else e[t][n]=i.slice();else e[t][n]=i}}return e}function On(s){let e={};for(let t=0;t<s.length;t++){let n=or(s[t]);for(let i in n)e[i]=n[i]}return e}function Mf(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function cg(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Ju(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:It.workingColorSpace}var ds={clone:or,merge:On},hg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ug=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,hn=class extends Ui{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=hg,this.fragmentShader=ug,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=or(e.uniforms),this.uniformsGroups=cg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?t.uniforms[i]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[i]={type:"m4",value:a.toArray()}:t.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new Le().setHex(i.value);break;case"v2":this.uniforms[n].value=new fe().fromArray(i.value);break;case"v3":this.uniforms[n].value=new F().fromArray(i.value);break;case"v4":this.uniforms[n].value=new Ht().fromArray(i.value);break;case"m3":this.uniforms[n].value=new gt().fromArray(i.value);break;case"m4":this.uniforms[n].value=new _t().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Yr=class extends hn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},jn=class extends Ui{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Le(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Le(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Eo,this.normalScale=new fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Jn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Vn=class extends Ui{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Le(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Le(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Eo,this.normalScale=new fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Jn,this.combine=_c,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},lc=class extends Ui{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Qf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},cc=class extends Ui{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function zr(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function kl(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var As=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=t[++n],e<i)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let a=0;a!==i;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},hc=class extends As{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:bu,endingEnd:bu}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,a=e+1,o=i[r],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case vu:r=e,o=2*t-n;break;case yu:r=i.length-2,o=t+i[r]-i[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case vu:a=e,l=2*n-t;break;case yu:a=1,l=n+i[1]-i[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,p=(n-t)/(i-t),x=p*p,m=x*p,g=-u*m+2*u*x-u*p,v=(1+u)*m+(-1.5-2*u)*x+(-.5+u)*p+1,M=(-1-f)*m+(1.5+f)*x+.5*p,y=f*m-f*x;for(let w=0;w!==o;++w)r[w]=g*a[h+w]+v*a[c+w]+M*a[l+w]+y*a[d+w];return r}},uc=class extends As{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(i-t),d=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*d+a[l+u]*h;return r}},dc=class extends As{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},fc=class extends As{interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let p=(n-t)/(i-t),x=1-p;for(let m=0;m!==o;++m)r[m]=a[c+m]*x+a[l+m]*p;return r}let u=o*2,f=e-1;for(let p=0;p!==o;++p){let x=a[c+p],m=a[l+p],g=f*u+p*2,v=d[g],M=d[g+1],y=e*u+p*2,w=h[y],S=h[y+1],b=fg(n,t,v,w,i);r[p]=xp(b,x,M,S,m)}return r}};function xp(s,e,t,n,i){let r=1-s;return r*r*r*e+3*r*r*s*t+3*r*s*s*n+s*s*s*i}function dg(s,e,t,n,i){let r=1-s;return 3*r*r*(t-e)+6*r*s*(n-t)+3*s*s*(i-n)}function fg(s,e,t,n,i){let r=(s-e)/(i-e);for(let a=0;a<8;a++){let o=xp(r,e,t,n,i)-s;if(Math.abs(o)<1e-10)break;let l=dg(r,e,t,n,i);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var ii=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=zr(t,this.TimeBufferType),this.values=zr(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:zr(e.times,Array),values:zr(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i),kl(e.settings)&&(n.settings={inTangents:zr(e.settings.inTangents,Array),outTangents:zr(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new dc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new uc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new hc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new fc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Da:t=this.InterpolantFactoryMethodDiscrete;break;case Kl:t=this.InterpolantFactoryMethodLinear;break;case Gl:t=this.InterpolantFactoryMethodSmooth;break;case xu:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return dt("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Da;case this.InterpolantFactoryMethodLinear:return Kl;case this.InterpolantFactoryMethodSmooth:return Gl;case this.InterpolantFactoryMethodBezier:return xu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e;kl(this.settings)&&(Sf(this.settings.inTangents,e),Sf(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;kl(this.settings)&&(wf(this.settings.inTangents,e),wf(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ht("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(ht("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){ht("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){ht("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(i!==void 0&&t0(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){ht("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Gl,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(i)l=!0;else{let d=o*n,u=d-n,f=d+n;for(let p=0;p!==n;++p){let x=t[d+p];if(x!==t[u+p]||x!==t[f+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let d=o*n,u=a*n;for(let f=0;f!==n;++f)t[u+f]=t[d+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,kl(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function Sf(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]+=e}function wf(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]*=e}ii.prototype.ValueTypeName="";ii.prototype.TimeBufferType=Float32Array;ii.prototype.ValueBufferType=Float32Array;ii.prototype.DefaultInterpolation=Kl;var Es=class extends ii{constructor(e,t,n){super(e,t,n)}};Es.prototype.ValueTypeName="bool";Es.prototype.ValueBufferType=Array;Es.prototype.DefaultInterpolation=Da;Es.prototype.InterpolantFactoryMethodLinear=void 0;Es.prototype.InterpolantFactoryMethodSmooth=void 0;var pc=class extends ii{constructor(e,t,n,i){super(e,t,n,i)}};pc.prototype.ValueTypeName="color";var mc=class extends ii{constructor(e,t,n,i){super(e,t,n,i)}};mc.prototype.ValueTypeName="number";var gc=class extends As{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(i-t),c=e*o;for(let h=c+o;c!==h;c+=4)Zn.slerpFlat(r,0,a,c-o,a,c,l);return r}},ro=class extends ii{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new gc(this.times,this.values,this.getValueSize(),e)}};ro.prototype.ValueTypeName="quaternion";ro.prototype.InterpolantFactoryMethodSmooth=void 0;var Cs=class extends ii{constructor(e,t,n){super(e,t,n)}};Cs.prototype.ValueTypeName="string";Cs.prototype.ValueBufferType=Array;Cs.prototype.DefaultInterpolation=Da;Cs.prototype.InterpolantFactoryMethodLinear=void 0;Cs.prototype.InterpolantFactoryMethodSmooth=void 0;var xc=class extends ii{constructor(e,t,n,i){super(e,t,n,i)}};xc.prototype.ValueTypeName="vector";var bc=class{constructor(e,t,n){let i=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&i.onStart!==void 0&&i.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],p=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},bp=new bc,vc=class{constructor(e){this.manager=e!==void 0?e:bp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};vc.DEFAULT_MATERIAL_NAME="__DEFAULT";var os=class extends rn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Le(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},ao=class extends os{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(rn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Le(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},gu=new _t,Tf=new F,Af=new F,Zr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new fe(512,512),this.mapType=Fn,this.map=null,this.mapPass=null,this.matrix=new _t,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ts,this._frameExtents=new fe(1,1),this._viewportCount=1,this._viewports=[new Ht(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Tf.setFromMatrixPosition(e.matrixWorld),t.position.copy(Tf),Af.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Af),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,i){gu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(gu,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=i?i.z/r.x:1,o=i?i.w/r.y:1,l=i?i.x/r.x:0,c=i?i.y/r.y:0;e.coordinateSystem===kr||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(gu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Fl=new F,Ol=new Zn,Ii=new F,oo=class extends rn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new _t,this.projectionMatrix=new _t,this.projectionMatrixInverse=new _t,this.coordinateSystem=oi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Fl,Ol,Ii),Ii.x===1&&Ii.y===1&&Ii.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Fl,Ol,Ii.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let i=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Fl,Ol,Ii),Ii.x===1&&Ii.y===1&&Ii.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Fl,Ol,Ii.set(1,1,1)).invert(),i}clone(){return new this.constructor().copy(this)}},Ss=new F,Ef=new fe,Cf=new fe,Cn=class extends oo{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=qs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ia*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return qs*2*Math.atan(Math.tan(Ia*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ss.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ss.x,Ss.y).multiplyScalar(-e/Ss.z),Ss.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ss.x,Ss.y).multiplyScalar(-e/Ss.z)}getViewSize(e,t){return this.getViewBounds(e,Ef,Cf),t.subVectors(Cf,Ef)}setViewOffset(e,t,n,i,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ia*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/l,t-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},wu=class extends Zr{constructor(){super(new Cn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=qs*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},lo=class extends os{constructor(e,t,n=0,i=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(rn.DEFAULT_UP),this.updateMatrix(),this.target=new rn,this.distance=n,this.angle=i,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new wu}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Tu=class extends Zr{constructor(){super(new Cn(90,1,.5,500)),this.isPointLightShadow=!0}},tr=class extends os{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Tu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},nr=class extends oo{constructor(e=-1,t=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,a=n+e,o=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Au=class extends Zr{constructor(){super(new nr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},co=class extends os{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(rn.DEFAULT_UP),this.updateMatrix(),this.target=new rn,this.shadow=new Au}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Lr=-90,Dr=1,Jr=class extends rn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Cn(Lr,Dr,e,t);i.layers=this.layers,this.add(i);let r=new Cn(Lr,Dr,e,t);r.layers=this.layers,this.add(r);let a=new Cn(Lr,Dr,e,t);a.layers=this.layers,this.add(a);let o=new Cn(Lr,Dr,e,t);o.layers=this.layers,this.add(o);let l=new Cn(Lr,Dr,e,t);l.layers=this.layers,this.add(l);let c=new Cn(Lr,Dr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===oi)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===kr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=x,e.setRenderTarget(n,5,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(d,u,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},yc=class extends Cn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},ho=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=pg.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function pg(){this._document.hidden===!1&&this.reset()}var Ku="\\[\\]\\.:\\/",mg=new RegExp("["+Ku+"]","g"),ju="[^"+Ku+"]",gg="[^"+Ku.replace("\\.","")+"]",xg=/((?:WC+[\/:])*)/.source.replace("WC",ju),bg=/(WCOD+)?/.source.replace("WCOD",gg),vg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ju),yg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ju),_g=new RegExp("^"+xg+bg+vg+yg+"$"),Mg=["material","materials","bones","map"],Bl=["__proto__","constructor","prototype"],Eu=class{constructor(e,t,n){let i=n||nn.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},nn=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(mg,"")}static parseTrackName(e){let t=_g.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);Mg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){dt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Bl.includes(n)||Bl.includes(t.objectIndex)||Bl.includes(i)||Bl.includes(r)){ht("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){ht("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ht("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ht("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ht("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ht("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){ht("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){ht("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[i];if(a===void 0){let c=t.nodeName;ht("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){ht("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ht("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){ht("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};nn.Composite=Eu;nn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};nn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};nn.prototype.GetterByBindingType=[nn.prototype._getValue_direct,nn.prototype._getValue_array,nn.prototype._getValue_arrayElement,nn.prototype._getValue_toArray];nn.prototype.SetterByBindingTypeAndVersioning=[[nn.prototype._setValue_direct,nn.prototype._setValue_direct_setNeedsUpdate,nn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[nn.prototype._setValue_array,nn.prototype._setValue_array_setNeedsUpdate,nn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[nn.prototype._setValue_arrayElement,nn.prototype._setValue_arrayElement_setNeedsUpdate,nn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[nn.prototype._setValue_fromArray,nn.prototype._setValue_fromArray_setNeedsUpdate,nn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var T_=new Float32Array(1);var Cu=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,i){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=i,this}};function Qu(s,e,t,n){let i=Sg(n);switch(t){case Ou:return s*e;case ea:return s*e/i.components*i.byteLength;case Ac:return s*e/i.components*i.byteLength;case Ps:return s*e*2/i.components*i.byteLength;case Ec:return s*e*2/i.components*i.byteLength;case Bu:return s*e*3/i.components*i.byteLength;case _i:return s*e*4/i.components*i.byteLength;case Cc:return s*e*4/i.components*i.byteLength;case _o:case Mo:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case So:case wo:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Ic:case zc:return Math.max(s,16)*Math.max(e,8)/4;case Rc:case Pc:return Math.max(s,8)*Math.max(e,8)/2;case Lc:case Dc:case Uc:case kc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Nc:case To:case Fc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Oc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Bc:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Gc:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Vc:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Hc:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Wc:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Xc:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case qc:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case $c:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Yc:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Zc:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Jc:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Kc:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case jc:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Qc:case eh:case th:return Math.ceil(s/4)*Math.ceil(e/4)*16;case nh:case ih:return Math.ceil(s/4)*Math.ceil(e/4)*8;case Ao:case sh:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Sg(s){switch(s){case Fn:case Nu:return{byteLength:1,components:1};case Qr:case Uu:case bn:return{byteLength:2,components:1};case wc:case Tc:return{byteLength:2,components:4};case yi:case Sc:case Pn:return{byteLength:4,components:1};case ku:case Fu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?dt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Bp(){let s=null,e=!1,t=null,n=null;function i(r,a){n=s.requestAnimationFrame(i),t(r,a)}return{start:function(){e!==!0&&t!==null&&s!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function Cg(s){let e=new WeakMap;function t(l,c){let h=l.array,d=l.usage,u=h.byteLength,f=s.createBuffer();s.bindBuffer(c,f),s.bufferData(c,h,d),l.onUploadCallback();let p;if(h instanceof Float32Array)p=s.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=s.HALF_FLOAT;else if(h instanceof Uint16Array)p=s.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=s.SHORT;else if(h instanceof Uint32Array)p=s.UNSIGNED_INT;else if(h instanceof Int32Array)p=s.INT;else if(h instanceof Int8Array)p=s.BYTE;else if(h instanceof Uint8Array)p=s.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){let d=c.array,u=c.updateRanges;if(s.bindBuffer(h,l),u.length===0)s.bufferSubData(h,0,d);else{u.sort(i);let f=0;for(let p=1;p<u.length;p++){let x=u[f],m=u[p];m.start<=x.start+x.count+1?x.count=Math.max(x.count,m.start+m.count-x.start):(++f,u[f]=m)}u.length=f+1;for(let p=0,x=u.length;p<x;p++){let m=u[p];s.bufferSubData(h,m.start*d.BYTES_PER_ELEMENT,d,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(s.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=e.get(l);(!d||d.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var Rg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ig=`#ifdef USE_ALPHAHASH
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
#endif`,Pg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,zg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Lg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Dg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ng=`#ifdef USE_AOMAP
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
#endif`,Ug=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,kg=`#ifdef USE_BATCHING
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
#endif`,Fg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Og=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Bg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Gg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Vg=`#ifdef USE_IRIDESCENCE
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
#endif`,Hg=`#ifdef USE_BUMPMAP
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
#endif`,Wg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Xg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,qg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,$g=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Yg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Zg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Jg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Kg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,jg=`#define PI 3.141592653589793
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
} // validated`,Qg=`vec3 transformedNormal = objectNormal;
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
#endif`,ex=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,tx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,nx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ix=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,sx="gl_FragColor = linearToOutputTexel( gl_FragColor );",rx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ax=`#ifdef USE_ENVMAP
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
#endif`,ox=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,lx=`#ifdef USE_ENVMAP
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
#endif`,cx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,hx=`#ifdef USE_ENVMAP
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
#endif`,ux=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,dx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,px=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,mx=`#ifdef USE_GRADIENTMAP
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
}`,gx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,xx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,bx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,vx=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,yx=`#ifdef USE_ANISOTROPY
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
#endif`,_x=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Mx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Sx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,wx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Tx=`PhysicalMaterial material;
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
#endif`,Ax=`uniform sampler2D dfgLUT;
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
}`,Ex=`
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
#endif`,Cx=`#if defined( RE_IndirectDiffuse )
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
#endif`,Rx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ix=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Px=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,zx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Lx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Dx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Nx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ux=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,kx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Fx=`#if defined( USE_POINTS_UV )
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
#endif`,Ox=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Bx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Gx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Vx=`#if defined( USE_MORPHCOLORS )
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
#endif`,Hx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Wx=`#ifdef USE_MORPHTARGETS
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
#endif`,Xx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,qx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,$x=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Yx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Zx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Kx=`#ifdef USE_NORMALMAP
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
#endif`,jx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Qx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,eb=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,tb=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,nb=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ib=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,sb=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,rb=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ab=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ob=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,lb=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,cb=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,hb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ub=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,db=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,fb=`float getShadowMask() {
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
}`,pb=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,mb=`#ifdef USE_SKINNING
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
#endif`,gb=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,xb=`#ifdef USE_SKINNING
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
#endif`,bb=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,vb=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,yb=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,_b=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Mb=`#ifdef USE_TRANSMISSION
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
#endif`,Sb=`#ifdef USE_TRANSMISSION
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
#endif`,wb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Tb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ab=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Eb=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Cb=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Rb=`uniform sampler2D t2D;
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
}`,Ib=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Pb=`uniform float backgroundBlurriness;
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
}`,zb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Lb=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Db=`#include <common>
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
}`,Nb=`#if DEPTH_PACKING == 3200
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
}`,Ub=`#define DISTANCE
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
}`,kb=`#define DISTANCE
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
}`,Fb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ob=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Bb=`uniform float scale;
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
}`,Gb=`uniform vec3 diffuse;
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
}`,Vb=`#include <common>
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
}`,Hb=`uniform vec3 diffuse;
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
}`,Wb=`#define LAMBERT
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
}`,Xb=`#define LAMBERT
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
}`,qb=`#define MATCAP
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
}`,$b=`#define MATCAP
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
}`,Yb=`#define NORMAL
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
}`,Zb=`#define NORMAL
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
}`,Jb=`#define PHONG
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
}`,Kb=`#define PHONG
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
}`,jb=`#define STANDARD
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
}`,Qb=`#define STANDARD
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
}`,ev=`#define TOON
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
}`,tv=`#define TOON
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
}`,nv=`uniform float size;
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
}`,iv=`uniform vec3 diffuse;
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
}`,sv=`#include <common>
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
}`,rv=`uniform vec3 color;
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
}`,av=`uniform float rotation;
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
}`,ov=`uniform vec3 diffuse;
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
}`,Tt={alphahash_fragment:Rg,alphahash_pars_fragment:Ig,alphamap_fragment:Pg,alphamap_pars_fragment:zg,alphatest_fragment:Lg,alphatest_pars_fragment:Dg,aomap_fragment:Ng,aomap_pars_fragment:Ug,batching_pars_vertex:kg,batching_vertex:Fg,begin_vertex:Og,beginnormal_vertex:Bg,bsdfs:Gg,iridescence_fragment:Vg,bumpmap_pars_fragment:Hg,clipping_planes_fragment:Wg,clipping_planes_pars_fragment:Xg,clipping_planes_pars_vertex:qg,clipping_planes_vertex:$g,color_fragment:Yg,color_pars_fragment:Zg,color_pars_vertex:Jg,color_vertex:Kg,common:jg,defaultnormal_vertex:Qg,displacementmap_pars_vertex:ex,displacementmap_vertex:tx,emissivemap_fragment:nx,emissivemap_pars_fragment:ix,colorspace_fragment:sx,colorspace_pars_fragment:rx,envmap_fragment:ax,envmap_common_pars_fragment:ox,envmap_pars_fragment:lx,envmap_pars_vertex:cx,envmap_physical_pars_fragment:yx,envmap_vertex:hx,fog_vertex:ux,fog_pars_vertex:dx,fog_fragment:fx,fog_pars_fragment:px,gradientmap_pars_fragment:mx,lightmap_pars_fragment:gx,lights_lambert_fragment:xx,lights_lambert_pars_fragment:bx,lights_pars_begin:vx,lights_toon_fragment:_x,lights_toon_pars_fragment:Mx,lights_phong_fragment:Sx,lights_phong_pars_fragment:wx,lights_physical_fragment:Tx,lights_physical_pars_fragment:Ax,lights_fragment_begin:Ex,lights_fragment_maps:Cx,lights_fragment_end:Rx,lightprobes_pars_fragment:Ix,logdepthbuf_fragment:Px,logdepthbuf_pars_fragment:zx,logdepthbuf_pars_vertex:Lx,logdepthbuf_vertex:Dx,map_fragment:Nx,map_pars_fragment:Ux,map_particle_fragment:kx,map_particle_pars_fragment:Fx,metalnessmap_fragment:Ox,metalnessmap_pars_fragment:Bx,morphinstance_vertex:Gx,morphcolor_vertex:Vx,morphnormal_vertex:Hx,morphtarget_pars_vertex:Wx,morphtarget_vertex:Xx,normal_fragment_begin:qx,normal_fragment_maps:$x,normal_pars_fragment:Yx,normal_pars_vertex:Zx,normal_vertex:Jx,normalmap_pars_fragment:Kx,clearcoat_normal_fragment_begin:jx,clearcoat_normal_fragment_maps:Qx,clearcoat_pars_fragment:eb,iridescence_pars_fragment:tb,opaque_fragment:nb,packing:ib,premultiplied_alpha_fragment:sb,project_vertex:rb,dithering_fragment:ab,dithering_pars_fragment:ob,roughnessmap_fragment:lb,roughnessmap_pars_fragment:cb,shadowmap_pars_fragment:hb,shadowmap_pars_vertex:ub,shadowmap_vertex:db,shadowmask_pars_fragment:fb,skinbase_vertex:pb,skinning_pars_vertex:mb,skinning_vertex:gb,skinnormal_vertex:xb,specularmap_fragment:bb,specularmap_pars_fragment:vb,tonemapping_fragment:yb,tonemapping_pars_fragment:_b,transmission_fragment:Mb,transmission_pars_fragment:Sb,uv_pars_fragment:wb,uv_pars_vertex:Tb,uv_vertex:Ab,worldpos_vertex:Eb,background_vert:Cb,background_frag:Rb,backgroundCube_vert:Ib,backgroundCube_frag:Pb,cube_vert:zb,cube_frag:Lb,depth_vert:Db,depth_frag:Nb,distance_vert:Ub,distance_frag:kb,equirect_vert:Fb,equirect_frag:Ob,linedashed_vert:Bb,linedashed_frag:Gb,meshbasic_vert:Vb,meshbasic_frag:Hb,meshlambert_vert:Wb,meshlambert_frag:Xb,meshmatcap_vert:qb,meshmatcap_frag:$b,meshnormal_vert:Yb,meshnormal_frag:Zb,meshphong_vert:Jb,meshphong_frag:Kb,meshphysical_vert:jb,meshphysical_frag:Qb,meshtoon_vert:ev,meshtoon_frag:tv,points_vert:nv,points_frag:iv,shadow_vert:sv,shadow_frag:rv,sprite_vert:av,sprite_frag:ov},Po=class extends ln{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Ha(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new wt(5,5,5),r=new hn({name:"CubemapFromEquirect",uniforms:or(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:_n,blending:ls});r.uniforms.tEquirect.value=t;let a=new Ne(i,r),o=t.minFilter;return t.minFilter===hs&&(t.minFilter=Rn),new Jr(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(r)}},lh=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Jr(1,10,null),this._boxMesh=new Ne(new wt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===cs||e.mapping===Is?(this._cubemapMaterial===null&&(this._cubemapMaterial=yp(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=vp(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=yp(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=vp(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function ch(s,e,t){return new Po(s,{minFilter:hs,generateMipmaps:e,type:bn,colorSpace:Na,depthBuffer:t})}function ia(s,e,t){return new hn({name:s,uniforms:e,vertexShader:Tt.cube_vert,fragmentShader:t,side:_n,blending:ls,depthTest:!1,depthWrite:!1})}function vp(s){return ia(s+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function yp(s){return ia(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var lv=256,_p=256,cv=512,nd=class{constructor(e){this._cubeMapGenerator=new lh(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let i=t*9-1,r=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,a=Math.min(Math.max(Co(6/r),16),lv),o=Math.min(2*a,_p),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=ch(a,!1,!1),n.texture.minFilter=Rn);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=hv());let u=this._blurMaterial.uniforms;return u.envMap.value=d.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(d.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,i=e.mapping===cs||e.mapping===Is?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Co(i),_p),cv);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=ch(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function hv(){return ia("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ve={common:{diffuse:{value:new Le(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new gt},alphaMap:{value:null},alphaMapTransform:{value:new gt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new gt}},envmap:{envMap:{value:null},envMapRotation:{value:new gt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new gt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new gt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new gt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new gt},normalScale:{value:new fe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new gt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new gt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new gt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new gt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Le(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Le(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new gt},alphaTest:{value:0},uvTransform:{value:new gt}},sprite:{diffuse:{value:new Le(16777215)},opacity:{value:1},center:{value:new fe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new gt},alphaMap:{value:null},alphaMapTransform:{value:new gt},alphaTest:{value:0}}},Hi={basic:{uniforms:On([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.fog]),vertexShader:Tt.meshbasic_vert,fragmentShader:Tt.meshbasic_frag},lambert:{uniforms:On([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,Ve.lights,{emissive:{value:new Le(0)},envMapIntensity:{value:1}}]),vertexShader:Tt.meshlambert_vert,fragmentShader:Tt.meshlambert_frag},phong:{uniforms:On([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,Ve.lights,{emissive:{value:new Le(0)},specular:{value:new Le(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Tt.meshphong_vert,fragmentShader:Tt.meshphong_frag},standard:{uniforms:On([Ve.common,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.roughnessmap,Ve.metalnessmap,Ve.fog,Ve.lights,{emissive:{value:new Le(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Tt.meshphysical_vert,fragmentShader:Tt.meshphysical_frag},toon:{uniforms:On([Ve.common,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.gradientmap,Ve.fog,Ve.lights,{emissive:{value:new Le(0)}}]),vertexShader:Tt.meshtoon_vert,fragmentShader:Tt.meshtoon_frag},matcap:{uniforms:On([Ve.common,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,{matcap:{value:null}}]),vertexShader:Tt.meshmatcap_vert,fragmentShader:Tt.meshmatcap_frag},points:{uniforms:On([Ve.points,Ve.fog]),vertexShader:Tt.points_vert,fragmentShader:Tt.points_frag},dashed:{uniforms:On([Ve.common,Ve.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Tt.linedashed_vert,fragmentShader:Tt.linedashed_frag},depth:{uniforms:On([Ve.common,Ve.displacementmap]),vertexShader:Tt.depth_vert,fragmentShader:Tt.depth_frag},normal:{uniforms:On([Ve.common,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,{opacity:{value:1}}]),vertexShader:Tt.meshnormal_vert,fragmentShader:Tt.meshnormal_frag},sprite:{uniforms:On([Ve.sprite,Ve.fog]),vertexShader:Tt.sprite_vert,fragmentShader:Tt.sprite_frag},background:{uniforms:{uvTransform:{value:new gt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Tt.background_vert,fragmentShader:Tt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new gt}},vertexShader:Tt.backgroundCube_vert,fragmentShader:Tt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Tt.cube_vert,fragmentShader:Tt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Tt.equirect_vert,fragmentShader:Tt.equirect_frag},distance:{uniforms:On([Ve.common,Ve.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Tt.distance_vert,fragmentShader:Tt.distance_frag},shadow:{uniforms:On([Ve.lights,Ve.fog,{color:{value:new Le(0)},opacity:{value:1}}]),vertexShader:Tt.shadow_vert,fragmentShader:Tt.shadow_frag}};Hi.physical={uniforms:On([Hi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new gt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new gt},clearcoatNormalScale:{value:new fe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new gt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new gt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new gt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new gt},sheen:{value:0},sheenColor:{value:new Le(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new gt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new gt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new gt},transmissionSamplerSize:{value:new fe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new gt},attenuationDistance:{value:0},attenuationColor:{value:new Le(0)},specularColor:{value:new Le(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new gt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new gt},anisotropyVector:{value:new fe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new gt}}]),vertexShader:Tt.meshphysical_vert,fragmentShader:Tt.meshphysical_frag};var ah={r:0,b:0,g:0},uv=new _t,Gp=new gt;Gp.set(-1,0,0,0,1,0,0,0,1);function dv(s,e,t,n,i,r){let a=new Le(0),o=i===!0?0:1,l,c,h=null,d=0,u=null,f=new WeakMap,p=null;function x(w){let S=w.isScene===!0?w.background:null;if(S&&S.isTexture){let b=S.mapping;(b===cs||b===Is||b===bo||b===vo)&&w.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=m(w):S=e.get(S)}return S}function m(w){let S=w.background,b=f.get(w);b===void 0&&(b={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){b.texture.removeEventListener("dispose",b.onTextureDispose),b.texture=null,b.renderTarget.dispose(),b.renderTarget=null}},f.set(w,b));let _=w.backgroundBlurriness;if(b.texture!==S||b.version!==S.pmremVersion||b.blurriness!==_){let E=S.image;if(!(E&&(S.isCubeTexture===!0?E.length===6&&E.includes(void 0)===!1:E.height>0)))return null;p===null&&(p=new nd(s)),b.renderTarget=p.fromTexture(S,_,b.renderTarget),b.texture!==S&&(b.texture!==null&&b.texture.removeEventListener("dispose",b.onTextureDispose),S.addEventListener("dispose",b.onTextureDispose),b.texture=S),b.version=S.pmremVersion,b.blurriness=_}return b.renderTarget.texture}function g(w){let S=!1,b=x(w);b===null?M(a,o):b&&b.isColor&&(M(b,1),S=!0);let _=s.xr.getEnvironmentBlendMode();_==="additive"?t.buffers.color.setClear(0,0,0,1,r):_==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(s.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function v(w,S){let b=x(S);b&&b.isCubeTexture?(c===void 0&&(c=new Ne(new wt(1,1,1),new hn({name:"BackgroundCubeMaterial",uniforms:or(Hi.backgroundCube.uniforms),vertexShader:Hi.backgroundCube.vertexShader,fragmentShader:Hi.backgroundCube.fragmentShader,side:_n,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(_,E,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=b,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(uv.makeRotationFromEuler(S.backgroundRotation)).transpose(),b.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Gp),c.material.toneMapped=It.getTransfer(b.colorSpace)!==kt,(h!==b||d!==b.version||u!==s.toneMapping)&&(c.material.needsUpdate=!0,h=b,d=b.version,u=s.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new Ne(new an(2,2),new hn({name:"BackgroundMaterial",uniforms:or(Hi.background.uniforms),vertexShader:Hi.background.vertexShader,fragmentShader:Hi.background.fragmentShader,side:Rs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=It.getTransfer(b.colorSpace)!==kt,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(h!==b||d!==b.version||u!==s.toneMapping)&&(l.material.needsUpdate=!0,h=b,d=b.version,u=s.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function M(w,S){w.getRGB(ah,Ju(s)),t.buffers.color.setClear(ah.r,ah.g,ah.b,S,r)}function y(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(w,S=1){a.set(w),o=S,M(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(w){o=w,M(a,o)},render:g,addToRenderList:v,dispose:y}}function fv(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=u(null),r=i,a=!1;function o(U,B,k,O,q){let A=!1,T=d(U,O,k,B);r!==T&&(r=T,c(r.object)),A=f(U,O,k,q),A&&p(U,O,k,q),q!==null&&e.update(q,s.ELEMENT_ARRAY_BUFFER),(A||a)&&(a=!1,y(U,B,k,O),q!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(q).buffer))}function l(){return s.createVertexArray()}function c(U){return s.bindVertexArray(U)}function h(U){return s.deleteVertexArray(U)}function d(U,B,k,O){let q=O.wireframe===!0,A=n[B.id];A===void 0&&(A={},n[B.id]=A);let T=U.isInstancedMesh===!0?U.id:0,z=A[T];z===void 0&&(z={},A[T]=z);let N=z[k.id];N===void 0&&(N={},z[k.id]=N);let V=N[q];return V===void 0&&(V=u(l()),N[q]=V),V}function u(U){let B=[],k=[],O=[];for(let q=0;q<t;q++)B[q]=0,k[q]=0,O[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:k,attributeDivisors:O,object:U,attributes:{},index:null}}function f(U,B,k,O){let q=r.attributes,A=B.attributes,T=0,z=k.getAttributes();for(let N in z)if(z[N].location>=0){let J=q[N],te=A[N];if(te===void 0&&(N==="instanceMatrix"&&U.instanceMatrix&&(te=U.instanceMatrix),N==="instanceColor"&&U.instanceColor&&(te=U.instanceColor)),J===void 0||J.attribute!==te||te&&J.data!==te.data)return!0;T++}return r.attributesNum!==T||r.index!==O}function p(U,B,k,O){let q={},A=B.attributes,T=0,z=k.getAttributes();for(let N in z)if(z[N].location>=0){let J=A[N];J===void 0&&(N==="instanceMatrix"&&U.instanceMatrix&&(J=U.instanceMatrix),N==="instanceColor"&&U.instanceColor&&(J=U.instanceColor));let te={};te.attribute=J,J&&J.data&&(te.data=J.data),q[N]=te,T++}r.attributes=q,r.attributesNum=T,r.index=O}function x(){let U=r.newAttributes;for(let B=0,k=U.length;B<k;B++)U[B]=0}function m(U){g(U,0)}function g(U,B){let k=r.newAttributes,O=r.enabledAttributes,q=r.attributeDivisors;k[U]=1,O[U]===0&&(s.enableVertexAttribArray(U),O[U]=1),q[U]!==B&&(s.vertexAttribDivisor(U,B),q[U]=B)}function v(){let U=r.newAttributes,B=r.enabledAttributes;for(let k=0,O=B.length;k<O;k++)B[k]!==U[k]&&(s.disableVertexAttribArray(k),B[k]=0)}function M(U,B,k,O,q,A,T){T===!0?s.vertexAttribIPointer(U,B,k,q,A):s.vertexAttribPointer(U,B,k,O,q,A)}function y(U,B,k,O){x();let q=O.attributes,A=k.getAttributes(),T=B.defaultAttributeValues;for(let z in A){let N=A[z];if(N.location>=0){let V=q[z];if(V===void 0&&(z==="instanceMatrix"&&U.instanceMatrix&&(V=U.instanceMatrix),z==="instanceColor"&&U.instanceColor&&(V=U.instanceColor)),V!==void 0){let J=V.normalized,te=V.itemSize,Me=e.get(V);if(Me===void 0)continue;let Z=Me.buffer,me=Me.type,G=Me.bytesPerElement,Y=me===s.INT||me===s.UNSIGNED_INT||V.gpuType===Sc;if(V.isInterleavedBufferAttribute){let K=V.data,se=K.isInterleavedBuffer===!0?K.stride:K.itemSize,de=V.offset;if(K.isInstancedInterleavedBuffer||K.isInstancedBufferAttribute){for(let le=0;le<N.locationSize;le++)g(N.location+le,K.meshPerAttribute);U.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let le=0;le<N.locationSize;le++)m(N.location+le);s.bindBuffer(s.ARRAY_BUFFER,Z);for(let le=0;le<N.locationSize;le++)M(N.location+le,te/N.locationSize,me,J,se*G,(de+te/N.locationSize*le)*G,Y)}else{if(V.isInstancedBufferAttribute){for(let K=0;K<N.locationSize;K++)g(N.location+K,V.meshPerAttribute);U.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let K=0;K<N.locationSize;K++)m(N.location+K);s.bindBuffer(s.ARRAY_BUFFER,Z);for(let K=0;K<N.locationSize;K++)M(N.location+K,te/N.locationSize,me,J,te*G,te/N.locationSize*K*G,Y)}}else if(T!==void 0){let J=T[z];if(J!==void 0)switch(J.length){case 2:s.vertexAttrib2fv(N.location,J);break;case 3:s.vertexAttrib3fv(N.location,J);break;case 4:s.vertexAttrib4fv(N.location,J);break;default:s.vertexAttrib1fv(N.location,J)}}}}v()}function w(){E();for(let U in n){let B=n[U];for(let k in B){let O=B[k];for(let q in O){let A=O[q];for(let T in A)h(A[T].object),delete A[T];delete O[q]}}delete n[U]}}function S(U){if(n[U.id]===void 0)return;let B=n[U.id];for(let k in B){let O=B[k];for(let q in O){let A=O[q];for(let T in A)h(A[T].object),delete A[T];delete O[q]}}delete n[U.id]}function b(U){for(let B in n){let k=n[B];for(let O in k){let q=k[O];if(q[U.id]===void 0)continue;let A=q[U.id];for(let T in A)h(A[T].object),delete A[T];delete q[U.id]}}}function _(U){for(let B in n){let k=n[B],O=U.isInstancedMesh===!0?U.id:0,q=k[O];if(q!==void 0){for(let A in q){let T=q[A];for(let z in T)h(T[z].object),delete T[z];delete q[A]}delete k[O],Object.keys(k).length===0&&delete n[B]}}}function E(){I(),a=!0,r!==i&&(r=i,c(r.object))}function I(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:E,resetDefaultState:I,dispose:w,releaseStatesOfGeometry:S,releaseStatesOfObject:_,releaseStatesOfProgram:b,initAttributes:x,enableAttribute:m,disableUnusedAttributes:v}}function pv(s,e,t){let n;function i(l){n=l}function r(l,c){s.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,h){h!==0&&(s.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];t.update(u,n,1)}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function mv(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let b=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(b){return!(b!==_i&&n.convert(b)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(b){let _=b===bn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(b!==Fn&&b!==Pn&&!_&&n.convert(b)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(b){if(b==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(dt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&dt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&dt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),g=s.getParameter(s.MAX_VERTEX_ATTRIBS),v=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),M=s.getParameter(s.MAX_VARYING_VECTORS),y=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),w=s.getParameter(s.MAX_SAMPLES),S=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:v,maxVaryings:M,maxFragmentUniforms:y,maxSamples:w,samples:S}}function gv(s){let e=this,t=null,n=0,i=!1,r=!1,a=new bi,o=new gt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||n!==0||i;return i=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){t=h(d,u,0)},this.setState=function(d,u,f){let p=d.clippingPlanes,x=d.clipIntersection,m=d.clipShadows,g=s.get(d);if(!i||p===null||p.length===0||r&&!m)r?h(null):c();else{let v=r?0:n,M=v*4,y=g.clippingState||null;l.value=y,y=h(p,u,M,f);for(let w=0;w!==M;++w)y[w]=t[w];g.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(d,u,f,p){let x=d!==null?d.length:0,m=null;if(x!==0){if(m=l.value,p!==!0||m===null){let g=f+x*4,v=u.matrixWorldInverse;o.getNormalMatrix(v),(m===null||m.length<g)&&(m=new Float32Array(g));for(let M=0,y=f;M!==x;++M,y+=4)a.copy(d[M]).applyMatrix4(v,o),a.normal.toArray(m,y),m[y+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}var Mp=256,xv=3,bv=20,Vp=256,Hp=16,vv=3,yv=new F,_v=new Le,na=class s{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new lh(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,i=100,r={}){let{size:a=256,position:o=yv}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(_v));let m=new Jr(n,i,h);return m.position.copy(o),m.update(l,e),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=p,e.background=x,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Mp,Co(e))}_fromTexture(e,t){e.mapping===cs||e.mapping===Is?this._setSize(e.image.length===0?Mp:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=ch(e,!1,!1),n=Math.log2(e)-xv;for(let i=0;i<=n;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=ch(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Mv(),this._integrationMaterial=Sv());let t=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Hp);for(let a=0;a<=n;a++){let o=s.lodToRoughness(a,n);if(a>n-vv)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(Vp*Math.pow(o,4)))+.5:0;i.roughness.value=o,i.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=wv());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),i.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function Mv(){return ia("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Vp}u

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
	`)}function Sv(){return ia("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Hp}},`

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
	`)}function wv(){return ia("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${bv}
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
	`)}function Tv(s){let e=new WeakMap,t=new WeakMap,n=null;function i(u,f=!1){return u==null?null:f?a(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===bo||f===vo)if(e.has(u)){let p=e.get(u).texture;return o(p,u.mapping)}else{let p=u.image;if(p&&p.height>0){let x=new Po(p.height);return x.fromEquirectangularTexture(s,u),e.set(u,x),u.addEventListener("dispose",c),o(x.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,p=f===bo||f===vo,x=f===cs||f===Is;if(p||x){let m=t.get(u),g=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return n===null&&(n=new na(s)),m=p?n.fromEquirectangular(u,m):n.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),m.texture;if(m!==void 0)return m.texture;{let v=u.image;return p&&v&&v.height>0||x&&v&&l(v)?(n===null&&(n=new na(s)),m=p?n.fromEquirectangular(u):n.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function o(u,f){return f===bo?u.mapping=cs:f===vo&&(u.mapping=Is),u}function l(u){let f=0,p=6;for(let x=0;x<p;x++)u[x]!==void 0&&f++;return f===p}function c(u){let f=u.target;f.removeEventListener("dispose",c);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:d}}function Av(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i=s.getExtension(n);return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&Pi("WebGLRenderer: "+n+" extension not supported."),i}}}function Ev(s,e,t,n){let i={},r=new WeakMap,a=new FinalizationRegistry(p=>delete i[p]);function o(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete i[p.id],a.unregister(p);let x=r.get(p);x&&(e.remove(x),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,x){return i[x.id]!==void 0||(x.addEventListener("dispose",o),i[x.id]=new WeakRef(x),a.register(x,x.id,x),t.memory.geometries++),x}function h(p){let x=p.attributes;for(let m in x)e.update(x[m],s.ARRAY_BUFFER)}function d(p){let x=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let v=x!==null?x.count:m.count-1,M=m.count>=65535?Zs:Ys,y=new M(Math.ceil(v/3)*6,1),w=y.array;if(x!==null){let b=x.array;g=x.version;for(let _=0,E=0;_<v;_+=3){let I=b[_+0],U=b[_+1],B=b[_+2];w[E++]=I,w[E++]=U,w[E++]=U,w[E++]=B,w[E++]=B,w[E++]=I}}else{g=m.version;for(let b=0,_=0;b<v;b+=3){let E=b+0,I=b+1,U=b+2;w[_++]=E,w[_++]=I,w[_++]=I,w[_++]=U,w[_++]=U,w[_++]=E}}y.version=g;let S=r.get(p);S&&e.remove(S),r.set(p,y)}function u(p){let x=r.get(p);if(x){let m=p.index;m!==null&&x.version<m.version&&d(p)}else d(p);return r.get(p)}function f(){for(let p in i){let x=i[p].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:u,dispose:f}}function Cv(s,e,t){let n;function i(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,u){s.drawElements(n,u,r,d*a),t.update(u,n,1)}function c(d,u,f){f!==0&&(s.drawElementsInstanced(n,u,r,d*a,f),t.update(u,n,f))}function h(d,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,f);let x=0;for(let m=0;m<f;m++)x+=u[m];t.update(x,n,1)}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Rv(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case s.TRIANGLES:t.triangles+=o*(r/3);break;case s.LINES:t.lines+=o*(r/2);break;case s.LINE_STRIP:t.lines+=o*(r-1);break;case s.LINE_LOOP:t.lines+=o*r;break;case s.POINTS:t.points+=o*r;break;default:ht("WebGLInfo: Unknown draw mode:",a);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function Iv(s,e,t){let n=new WeakMap,i=new Ht;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==d){let E=function(){b.dispose(),n.delete(o),o.removeEventListener("dispose",E)};u!==void 0&&u.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],M=0;f===!0&&(M=1),p===!0&&(M=2),x===!0&&(M=3);let y=o.attributes.position.count*M,w=1;y>e.maxTextureSize&&(w=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let S=new Float32Array(y*w*4*d),b=new Oa(S,y,w,d);b.type=Pn,b.needsUpdate=!0;let _=M*4;for(let I=0;I<d;I++){let U=m[I],B=g[I],k=v[I],O=y*w*4*I;for(let q=0;q<U.count;q++){let A=q*_;f===!0&&(i.fromBufferAttribute(U,q),S[O+A+0]=i.x,S[O+A+1]=i.y,S[O+A+2]=i.z,S[O+A+3]=0),p===!0&&(i.fromBufferAttribute(B,q),S[O+A+4]=i.x,S[O+A+5]=i.y,S[O+A+6]=i.z,S[O+A+7]=0),x===!0&&(i.fromBufferAttribute(k,q),S[O+A+8]=i.x,S[O+A+9]=i.y,S[O+A+10]=i.z,S[O+A+11]=k.itemSize===4?i.w:1)}}u={count:d,texture:b,size:new fe(y,w)},n.set(o,u),o.addEventListener("dispose",E)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,t);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let p=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",p),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",u.size)}return{update:r}}function Pv(s,e,t,n,i){let r=new WeakMap;function a(c){let h=i.render.frame,d=c.geometry,u=e.get(c,d);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var zv={[uo]:"LINEAR_TONE_MAPPING",[fo]:"REINHARD_TONE_MAPPING",[po]:"CINEON_TONE_MAPPING",[rr]:"ACES_FILMIC_TONE_MAPPING",[go]:"AGX_TONE_MAPPING",[xo]:"NEUTRAL_TONE_MAPPING",[mo]:"CUSTOM_TONE_MAPPING"};function Lv(s,e,t,n,i,r){let a=new ln(e,t,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Gt;h.setAttribute("position",new lt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new lt([0,2,0,0,2,0],2));let d=new Yr({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Ne(h,d),f=new nr(-1,1,1,-1,0,1),p=null,x=null,m=!1,g,v=null,M=[],y=!1,w=performance.now();this.setSize=function(S,b){a.setSize(S,b),o!==null&&o.setSize(S,b),l!==null&&l.setSize(S,b);for(let _=0;_<M.length;_++){let E=M[_];E.setSize&&E.setSize(S,b)}},this.setEffects=function(S){M=S,y=M.length>0&&M[0].isRenderPass===!0;let b=a.width,_=a.height;M.length>0&&o===null&&(o=new ln(b,_,{type:bn,depthBuffer:!1,stencilBuffer:!1}),l=new ln(b,_,{type:bn,depthBuffer:!1,stencilBuffer:!1}));let E=i===!0&&M.some(I=>I.needsDepthTexture===!0);E!==(a.depthTexture!==null)&&(E===!0&&c===null&&(c=new vi(b,_),r===!0&&(c.format=Bi,c.type=ar)),a.dispose(),a.depthTexture=E?c:null,a.resolveDepthBuffer=E,a.storeMultisampledDepthBuffer=E);for(let I=0;I<M.length;I++){let U=M[I];U.setSize&&U.setSize(b,_),E&&U.needsDepthTexture===!0&&U.setDepthTexture&&U.setDepthTexture(c)}},this.begin=function(S,b){if(m||S.toneMapping===Oi&&M.length===0)return!1;if(v=b,b!==null){let _=b.width,E=b.height;(a.width!==_||a.height!==E)&&this.setSize(_,E)}return y===!1&&S.setRenderTarget(a),g=S.toneMapping,S.toneMapping=Oi,!0},this.hasRenderPass=function(){return y},this.end=function(S){S.toneMapping=g,m=!0;let b=performance.now(),_=(b-w)/1e3;w=b;let E=a,I=o;for(let U=0;U<M.length;U++){let B=M[U];B.enabled!==!1&&(B.render(S,I,E,_),B.needsSwap!==!1&&(E=I,I=I===o?l:o))}if(p!==S.outputColorSpace||x!==S.toneMapping){p=S.outputColorSpace,x=S.toneMapping,d.defines={},It.getTransfer(p)===kt&&(d.defines.SRGB_TRANSFER="");let U=zv[x];U&&(d.defines[U]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=E.texture,S.setRenderTarget(v),S.render(u,f),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}var Wp=new In,Xp=new vi(1,1),qp=new Wa(1),$p=new Oa,Yp=new ec,Zp=new Ha,Sp=[],wp=[],Tp=new Float32Array(16),Ap=new Float32Array(9),Ep=new Float32Array(4);function sa(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=Sp[i];if(r===void 0&&(r=new Float32Array(i),Sp[i]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,s[a].toArray(r,o)}return r}function Mn(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function Sn(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function uh(s,e){let t=wp[e];t===void 0&&(t=new Int32Array(e),wp[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function Dv(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function Nv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mn(t,e))return;s.uniform2fv(this.addr,e),Sn(t,e)}}function Uv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Mn(t,e))return;s.uniform3fv(this.addr,e),Sn(t,e)}}function kv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mn(t,e))return;s.uniform4fv(this.addr,e),Sn(t,e)}}function Fv(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Mn(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Sn(t,e)}else{if(Mn(t,n))return;Ep.set(n),s.uniformMatrix2fv(this.addr,!1,Ep),Sn(t,n)}}function Ov(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Mn(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Sn(t,e)}else{if(Mn(t,n))return;Ap.set(n),s.uniformMatrix3fv(this.addr,!1,Ap),Sn(t,n)}}function Bv(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Mn(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Sn(t,e)}else{if(Mn(t,n))return;Tp.set(n),s.uniformMatrix4fv(this.addr,!1,Tp),Sn(t,n)}}function Gv(s,e){let t=this.cache;e=Number(e),t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function Vv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mn(t,e))return;s.uniform2iv(this.addr,e),Sn(t,e)}}function Hv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Mn(t,e))return;s.uniform3iv(this.addr,e),Sn(t,e)}}function Wv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mn(t,e))return;s.uniform4iv(this.addr,e),Sn(t,e)}}function Xv(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function qv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mn(t,e))return;s.uniform2uiv(this.addr,e),Sn(t,e)}}function $v(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Mn(t,e))return;s.uniform3uiv(this.addr,e),Sn(t,e)}}function Yv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mn(t,e))return;s.uniform4uiv(this.addr,e),Sn(t,e)}}function dh(s){return s.version===0&&(s.compareFunction=Hu,s.needsUpdate=!0),s}function Zv(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=dh(Xp):r=Wp,t.setTexture2D(e||r,i)}function Jv(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Yp,i)}function Kv(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=dh(qp):r=Zp,t.setTextureCube(e||r,i)}function jv(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||$p,i)}function Qv(s){switch(s){case 5126:return Dv;case 35664:return Nv;case 35665:return Uv;case 35666:return kv;case 35674:return Fv;case 35675:return Ov;case 35676:return Bv;case 5124:case 35670:return Gv;case 35667:case 35671:return Vv;case 35668:case 35672:return Hv;case 35669:case 35673:return Wv;case 5125:return Xv;case 36294:return qv;case 36295:return $v;case 36296:return Yv;case 35678:case 36198:case 36298:case 36306:case 35682:return Zv;case 35679:case 36299:case 36307:return Jv;case 35680:case 36300:case 36308:case 36293:return Kv;case 36289:case 36303:case 36311:case 36292:return jv}}function ey(s,e){s.uniform1fv(this.addr,e)}function ty(s,e){let t=sa(e,this.size,2);s.uniform2fv(this.addr,t)}function ny(s,e){let t=sa(e,this.size,3);s.uniform3fv(this.addr,t)}function iy(s,e){let t=sa(e,this.size,4);s.uniform4fv(this.addr,t)}function sy(s,e){let t=sa(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function ry(s,e){let t=sa(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function ay(s,e){let t=sa(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function oy(s,e){s.uniform1iv(this.addr,e)}function ly(s,e){s.uniform2iv(this.addr,e)}function cy(s,e){s.uniform3iv(this.addr,e)}function hy(s,e){s.uniform4iv(this.addr,e)}function uy(s,e){s.uniform1uiv(this.addr,e)}function dy(s,e){s.uniform2uiv(this.addr,e)}function fy(s,e){s.uniform3uiv(this.addr,e)}function py(s,e){s.uniform4uiv(this.addr,e)}function my(s,e,t){let n=this.cache,i=e.length,r=uh(t,i);Mn(n,r)||(s.uniform1iv(this.addr,r),Sn(n,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=dh(Xp):a=Wp;for(let o=0;o!==i;++o)t.setTexture2D(e[o]||a,r[o])}function gy(s,e,t){let n=this.cache,i=e.length,r=uh(t,i);Mn(n,r)||(s.uniform1iv(this.addr,r),Sn(n,r));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||Yp,r[a])}function xy(s,e,t){let n=this.cache,i=e.length,r=uh(t,i);Mn(n,r)||(s.uniform1iv(this.addr,r),Sn(n,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=dh(qp):a=Zp;for(let o=0;o!==i;++o)t.setTextureCube(e[o]||a,r[o])}function by(s,e,t){let n=this.cache,i=e.length,r=uh(t,i);Mn(n,r)||(s.uniform1iv(this.addr,r),Sn(n,r));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||$p,r[a])}function vy(s){switch(s){case 5126:return ey;case 35664:return ty;case 35665:return ny;case 35666:return iy;case 35674:return sy;case 35675:return ry;case 35676:return ay;case 5124:case 35670:return oy;case 35667:case 35671:return ly;case 35668:case 35672:return cy;case 35669:case 35673:return hy;case 5125:return uy;case 36294:return dy;case 36295:return fy;case 36296:return py;case 35678:case 36198:case 36298:case 36306:case 35682:return my;case 35679:case 36299:case 36307:return gy;case 35680:case 36300:case 36308:case 36293:return xy;case 36289:case 36303:case 36311:case 36292:return by}}var id=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Qv(t.type)}},sd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=vy(t.type)}},rd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let o=i[r];o.setValue(e,t[o.id],n)}}},ed=/(\w+)(\])?(\[|\.)?/g;function Cp(s,e){s.seq.push(e),s.map[e.id]=e}function yy(s,e,t){let n=s.name,i=n.length;for(ed.lastIndex=0;;){let r=ed.exec(n),a=ed.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){Cp(t,c===void 0?new id(o,s,e):new sd(o,s,e));break}else{let d=t.map[o];d===void 0&&(d=new rd(o),Cp(t,d)),t=d}}}var ta=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);yy(o,l,this)}let i=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?i.push(a):r.push(a);i.length>0&&(this.seq=i.concat(r))}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let a=e[i];a.id in t&&n.push(a)}return n}};function Rp(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var _y=37297,My=0;function Sy(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=i;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Ip=new gt;function wy(s){It._getMatrix(Ip,It.workingColorSpace,s);let e=`mat3( ${Ip.elements.map(t=>t.toFixed(4))} )`;switch(It.getTransfer(s)){case Ua:return[e,"LinearTransferOETF"];case kt:return[e,"sRGBTransferOETF"];default:return dt("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Pp(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Sy(s.getShaderSource(e),o)}else return r}function Ty(s,e){let t=wy(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Ay={[uo]:"Linear",[fo]:"Reinhard",[po]:"Cineon",[rr]:"ACESFilmic",[go]:"AgX",[xo]:"Neutral",[mo]:"Custom"};function Ey(s,e){let t=Ay[e];return t===void 0?(dt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var oh=new F;function Cy(){It.getLuminanceCoefficients(oh);let s=oh.x.toFixed(4),e=oh.y.toFixed(4),t=oh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ry(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Io).join(`
`)}function Iy(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Py(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:s.getAttribLocation(e,a),locationSize:o}}return t}function Io(s){return s!==""}function zp(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Lp(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var zy=/^[ \t]*#include +<([\w\d./]+)>/gm;function ad(s){return s.replace(zy,Ly)}function Ly(s,e){let t=Tt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return ad(t)}var Dy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Dp(s){return s.replace(Dy,Ny)}function Ny(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Np(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}var Uy={[ir]:"SHADOWMAP_TYPE_PCF",[Kr]:"SHADOWMAP_TYPE_VSM"};function ky(s){return Uy[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Fy={[Is]:"ENVMAP_MODE_REFRACTION"};function Oy(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":Fy[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var By={[_c]:"ENVMAP_BLENDING_MULTIPLY",[Jf]:"ENVMAP_BLENDING_MIX",[Kf]:"ENVMAP_BLENDING_ADD"};function Gy(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":By[s.combine]||"ENVMAP_BLENDING_NONE"}function Vy(s,e,t,n){let i=s.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=ky(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Oy(t),d=Gy(t),u=Ry(t),f=Iy(r),p=i.createProgram(),x,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Io).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Io).join(`
`),m.length>0&&(m+=`
`)):(x=[Np(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Io).join(`
`),m=[Np(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Oi?"#define TONE_MAPPING":"",t.toneMapping!==Oi?Tt.tonemapping_pars_fragment:"",t.toneMapping!==Oi?Ey("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Tt.colorspace_pars_fragment,Ty("linearToOutputTexel",t.outputColorSpace),Cy(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Io).join(`
`)),a=ad(a),a=zp(a,t),a=Lp(a,t),o=ad(o),o=zp(o,t),o=Lp(o,t),a=Dp(a),o=Dp(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",t.glslVersion===Xu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Xu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=g+x+a,M=g+m+o,y=Rp(i,i.VERTEX_SHADER,v),w=Rp(i,i.FRAGMENT_SHADER,M);i.attachShader(p,y),i.attachShader(p,w),t.index0AttributeName!==void 0?i.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&i.bindAttribLocation(p,0,"position"),i.linkProgram(p);function S(I){if(s.debug.checkShaderErrors){let U=i.getProgramInfoLog(p)||"",B=i.getShaderInfoLog(y)||"",k=i.getShaderInfoLog(w)||"",O=U.trim(),q=B.trim(),A=k.trim(),T=!0,z=!0;if(i.getProgramParameter(p,i.LINK_STATUS)===!1)if(T=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,p,y,w);else{let N=Pp(i,y,"vertex"),V=Pp(i,w,"fragment");ht("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(p,i.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+O+`
`+N+`
`+V)}else O!==""?dt("WebGLProgram: Program Info Log:",O):(q===""||A==="")&&(z=!1);z&&(I.diagnostics={runnable:T,programLog:O,vertexShader:{log:q,prefix:x},fragmentShader:{log:A,prefix:m}})}i.deleteShader(y),i.deleteShader(w),b=new ta(i,p),_=Py(i,p)}let b;this.getUniforms=function(){return b===void 0&&S(this),b};let _;this.getAttributes=function(){return _===void 0&&S(this),_};let E=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=i.getProgramParameter(p,_y)),E},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=My++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=y,this.fragmentShader=w,this}var Hy=0,od=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let i=this._getShaderCacheForMaterial(e);return i.has(t)===!1&&(i.add(t),t.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new ld(e),t.set(e,n)),n}},ld=class{constructor(e){this.id=Hy++,this.code=e,this.usedTimes=0}};function Wy(s){return s===Ps||s===To||s===Ao}function Xy(s,e,t,n,i,r){let a=new Ba,o=new od,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(b){return l.add(b),b===0?"uv":`uv${b}`}function p(b,_,E,I,U,B){let k=I.fog,O=U.geometry,q=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?I.environment:null,A=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap,T=e.get(b.envMap||q,A),z=u[b.type],N=n.precision;b.precision!==null&&(N=n.getMaxPrecision(b.precision),N!==b.precision&&dt("WebGLProgram.getParameters:",b.precision,"not supported, using",N,"instead."));let V=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,J=V!==void 0?V.length:0,te=0;O.morphAttributes.position!==void 0&&(te=1),O.morphAttributes.normal!==void 0&&(te=2),O.morphAttributes.color!==void 0&&(te=3);let Me,Z,me,G;if(z){let Be=Hi[z];Me=Be.vertexShader,Z=Be.fragmentShader}else{Me=b.vertexShader,Z=b.fragmentShader;let Be=o.getVertexShaderStage(b),bt=o.getFragmentShaderStage(b);o.update(b,Be,bt),me=Be.id,G=bt.id}let Y=s.getRenderTarget(),K=s.state.buffers.depth.getReversed(),se=U.isInstancedMesh===!0,de=U.isBatchedMesh===!0,le=!!b.map,be=!!b.matcap,Ce=!!T,ie=Ce&&T.isPMREMTexture===!0,we=!!b.aoMap,Se=!!b.lightMap,De=!!b.bumpMap&&b.wireframe===!1,Ae=!!b.normalMap,ot=!!b.displacementMap,Xe=!!b.emissiveMap,pt=!!b.metalnessMap,yt=!!b.roughnessMap,Je=b.anisotropy>0,X=b.clearcoat>0,Vt=b.diffuseRoughness>0,xt=b.dispersion>0,Nt=b.retroreflectivity>0,Pe=b.iridescence>0,Yt=b.sheen>0,Ze=b.transmission>0,nt=Je&&!!b.anisotropyMap,L=X&&!!b.clearcoatMap,C=X&&!!b.clearcoatNormalMap,Q=X&&!!b.clearcoatRoughnessMap,ge=Vt&&!!b.diffuseRoughnessMap,he=Pe&&!!b.iridescenceMap,Ie=Pe&&!!b.iridescenceThicknessMap,Ue=Yt&&!!b.sheenColorMap,ae=Yt&&!!b.sheenRoughnessMap,oe=!!b.specularMap,ze=!!b.specularColorMap,Ye=!!b.specularIntensityMap,H=Ze&&!!b.transmissionMap,re=Ze&&!!b.thicknessMap,ve=!!b.gradientMap,Re=!!b.alphaMap,Ee=b.alphaTest>0,ke=!!b.alphaHash,ct=!!b.extensions,_e=Oi;b.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(_e=s.toneMapping);let ut=ie?T.isCompressedCubeTexture?T.image[0].mipmaps:T.mipmaps:null,Qe={shaderID:z,shaderType:b.type,shaderName:b.name,vertexShader:Me,fragmentShader:Z,defines:b.defines,customVertexShaderID:me,customFragmentShaderID:G,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:N,batching:de,batchingColor:de&&U._colorsTexture!==null,instancing:se,instancingColor:se&&U.instanceColor!==null,instancingMorph:se&&U.morphTexture!==null,outputColorSpace:Y===null?s.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:It.workingColorSpace,alphaToCoverage:!!b.alphaToCoverage,map:le,matcap:be,envMap:Ce,envMapMode:Ce&&T.mapping,envMapPMREM:ie,envMapMaxLod:ie?ut.length-1:null,envMapSize:ie?ut[0].width:null,aoMap:we,lightMap:Se,bumpMap:De,normalMap:Ae,displacementMap:ot,emissiveMap:Xe,normalMapObjectSpace:Ae&&b.normalMapType===ep,normalMapTangentSpace:Ae&&b.normalMapType===Eo,packedNormalMap:Ae&&b.normalMapType===Eo&&Wy(b.normalMap.format),metalnessMap:pt,roughnessMap:yt,anisotropy:Je,anisotropyMap:nt,clearcoat:X,clearcoatMap:L,clearcoatNormalMap:C,clearcoatRoughnessMap:Q,diffuseRoughness:Vt,diffuseRoughnessMap:ge,dispersion:xt,retroreflection:Nt,iridescence:Pe,iridescenceMap:he,iridescenceThicknessMap:Ie,sheen:Yt,sheenColorMap:Ue,sheenRoughnessMap:ae,specularMap:oe,specularColorMap:ze,specularIntensityMap:Ye,transmission:Ze,transmissionMap:H,thicknessMap:re,gradientMap:ve,opaque:b.transparent===!1&&b.blending===jr&&b.alphaToCoverage===!1,alphaMap:Re,alphaTest:Ee,alphaHash:ke,combine:b.combine,mapUv:le&&f(b.map.channel),aoMapUv:we&&f(b.aoMap.channel),lightMapUv:Se&&f(b.lightMap.channel),bumpMapUv:De&&f(b.bumpMap.channel),normalMapUv:Ae&&f(b.normalMap.channel),displacementMapUv:ot&&f(b.displacementMap.channel),emissiveMapUv:Xe&&f(b.emissiveMap.channel),metalnessMapUv:pt&&f(b.metalnessMap.channel),roughnessMapUv:yt&&f(b.roughnessMap.channel),anisotropyMapUv:nt&&f(b.anisotropyMap.channel),clearcoatMapUv:L&&f(b.clearcoatMap.channel),clearcoatNormalMapUv:C&&f(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Q&&f(b.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ge&&f(b.diffuseRoughnessMap.channel),iridescenceMapUv:he&&f(b.iridescenceMap.channel),iridescenceThicknessMapUv:Ie&&f(b.iridescenceThicknessMap.channel),sheenColorMapUv:Ue&&f(b.sheenColorMap.channel),sheenRoughnessMapUv:ae&&f(b.sheenRoughnessMap.channel),specularMapUv:oe&&f(b.specularMap.channel),specularColorMapUv:ze&&f(b.specularColorMap.channel),specularIntensityMapUv:Ye&&f(b.specularIntensityMap.channel),transmissionMapUv:H&&f(b.transmissionMap.channel),thicknessMapUv:re&&f(b.thicknessMap.channel),alphaMapUv:Re&&f(b.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(Ae||Je),vertexNormals:!!O.attributes.normal,vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!O.attributes.uv&&(le||Re),fog:!!k,useFog:b.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:b.wireframe===!1&&(b.flatShading===!0||O.attributes.normal===void 0&&Ae===!1&&(b.isMeshLambertMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isMeshPhysicalMaterial)),sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:K,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:J,morphTextureStride:te,numSunLights:_.sun.length,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numSunLightShadows:_.sunShadowMap.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbeGrids:B.filter(Be=>Be.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:b.dithering,shadowMapEnabled:s.shadowMap.enabled&&E.length>0,shadowMapType:s.shadowMap.type,toneMapping:_e,decodeVideoTexture:le&&b.map.isVideoTexture===!0&&It.getTransfer(b.map.colorSpace)===kt,decodeVideoTextureEmissive:Xe&&b.emissiveMap.isVideoTexture===!0&&It.getTransfer(b.emissiveMap.colorSpace)===kt,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Wt,flipSided:b.side===_n,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:ct&&b.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ct&&b.extensions.multiDraw===!0||de)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Qe.vertexUv1s=l.has(1),Qe.vertexUv2s=l.has(2),Qe.vertexUv3s=l.has(3),l.clear(),Qe}function x(b){let _=[];if(b.shaderID?_.push(b.shaderID):(_.push(b.customVertexShaderID),_.push(b.customFragmentShaderID)),b.defines!==void 0)for(let E in b.defines)_.push(E),_.push(b.defines[E]);return b.isRawShaderMaterial===!1&&(m(_,b),g(_,b)),_.push(b.customProgramCacheKey),_.join()}function m(b,_){b.push(_.precision),b.push(_.outputColorSpace),b.push(_.envMapMode),b.push(_.envMapPMREM),b.push(_.envMapMaxLod),b.push(_.envMapSize),b.push(_.mapUv),b.push(_.alphaMapUv),b.push(_.lightMapUv),b.push(_.aoMapUv),b.push(_.bumpMapUv),b.push(_.normalMapUv),b.push(_.displacementMapUv),b.push(_.emissiveMapUv),b.push(_.metalnessMapUv),b.push(_.roughnessMapUv),b.push(_.anisotropyMapUv),b.push(_.clearcoatMapUv),b.push(_.clearcoatNormalMapUv),b.push(_.clearcoatRoughnessMapUv),b.push(_.diffuseRoughnessMapUv),b.push(_.iridescenceMapUv),b.push(_.iridescenceThicknessMapUv),b.push(_.sheenColorMapUv),b.push(_.sheenRoughnessMapUv),b.push(_.specularMapUv),b.push(_.specularColorMapUv),b.push(_.specularIntensityMapUv),b.push(_.transmissionMapUv),b.push(_.thicknessMapUv),b.push(_.combine),b.push(_.fogExp2),b.push(_.sizeAttenuation),b.push(_.morphTargetsCount),b.push(_.numSunLights),b.push(_.numDirLights),b.push(_.numPointLights),b.push(_.numSpotLights),b.push(_.numSpotLightMaps),b.push(_.numHemiLights),b.push(_.numRectAreaLights),b.push(_.numSunLightShadows),b.push(_.numDirLightShadows),b.push(_.numPointLightShadows),b.push(_.numSpotLightShadows),b.push(_.numSpotLightShadowsWithMaps),b.push(_.numLightProbeGrids),b.push(_.shadowMapType),b.push(_.toneMapping),b.push(_.numClippingPlanes),b.push(_.numClipIntersection),b.push(_.depthPacking)}function g(b,_){a.disableAll(),_.instancing&&a.enable(0),_.instancingColor&&a.enable(1),_.instancingMorph&&a.enable(2),_.matcap&&a.enable(3),_.envMap&&a.enable(4),_.normalMapObjectSpace&&a.enable(5),_.normalMapTangentSpace&&a.enable(6),_.clearcoat&&a.enable(7),_.iridescence&&a.enable(8),_.alphaTest&&a.enable(9),_.vertexColors&&a.enable(10),_.vertexAlphas&&a.enable(11),_.vertexUv1s&&a.enable(12),_.vertexUv2s&&a.enable(13),_.vertexUv3s&&a.enable(14),_.vertexTangents&&a.enable(15),_.anisotropy&&a.enable(16),_.alphaHash&&a.enable(17),_.batching&&a.enable(18),_.dispersion&&a.enable(19),_.retroreflection&&a.enable(24),_.diffuseRoughness&&a.enable(25),_.batchingColor&&a.enable(20),_.gradientMap&&a.enable(21),_.packedNormalMap&&a.enable(22),_.vertexNormals&&a.enable(23),b.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reversedDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),_.numLightProbeGrids>0&&a.enable(22),_.hasPositionAttribute&&a.enable(23),b.push(a.mask)}function v(b){let _=u[b.type],E;if(_){let I=Hi[_];E=ds.clone(I.uniforms)}else E=b.uniforms;return E}function M(b,_){let E=h.get(_);return E!==void 0?++E.usedTimes:(E=new Vy(s,_,b,i),c.push(E),h.set(_,E)),E}function y(b){if(--b.usedTimes===0){let _=c.indexOf(b);c[_]=c[c.length-1],c.pop(),h.delete(b.cacheKey),b.destroy()}}function w(b){o.remove(b)}function S(){o.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:v,acquireProgram:M,releaseProgram:y,releaseShaderCache:w,programs:c,dispose:S}}function qy(){let s=new WeakMap;function e(a){return s.has(a)}function t(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function $y(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.materialVariant!==e.materialVariant?s.materialVariant-e.materialVariant:s.z!==e.z?s.z-e.z:s.id-e.id}function Up(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function kp(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,p,x,m,g){let v=s[e];return v===void 0?(v={id:u.id,object:u,geometry:f,material:p,materialVariant:a(u),groupOrder:x,renderOrder:u.renderOrder,z:m,group:g},s[e]=v):(v.id=u.id,v.object=u,v.geometry=f,v.material=p,v.materialVariant=a(u),v.groupOrder=x,v.renderOrder=u.renderOrder,v.z=m,v.group=g),e++,v}function l(u,f,p,x,m,g,v){v.reversedDepth===!0&&(m=-m);let M=o(u,f,p,x,m,g);p.transmission>0?n.push(M):p.transparent===!0?i.push(M):t.push(M)}function c(u,f,p,x,m,g){let v=o(u,f,p,x,m,g);p.transmission>0?n.unshift(v):p.transparent===!0?i.unshift(v):t.unshift(v)}function h(u,f){t.length>1&&t.sort(u||$y),n.length>1&&n.sort(f||Up),i.length>1&&i.sort(f||Up)}function d(){for(let u=e,f=s.length;u<f;u++){let p=s[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:l,unshift:c,finish:d,sort:h}}function Yy(){let s=new WeakMap;function e(n,i){let r=s.get(n),a;return r===void 0?(a=new kp,s.set(n,[a])):i>=r.length?(a=new kp,r.push(a)):a=r[i],a}function t(){s=new WeakMap}return{get:e,dispose:t}}function Zy(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new F,color:new Le};break;case"SpotLight":t={position:new F,direction:new F,color:new Le,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new Le,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new Le,groundColor:new Le};break;case"RectAreaLight":t={color:new Le,position:new F,halfWidth:new F,halfHeight:new F};break}return s[e.id]=t,t}}}function Jy(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var Ky=0;function jy(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function Qy(s){let e=new Zy,t=Jy(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new F,r=new _t,a=new _t;function o(c){let h=0,d=0,u=0,f=0,p=0,x=0,m=0,g=0,v=0,M=0,y=0,w=0,S=0,b=0,_=0,E=0;c.sort(jy);for(let U=0,B=c.length;U<B;U++){let k=c[U],O=k.color,q=k.intensity,A=k.distance,T=null;if(k.shadow&&k.shadow.map&&(k.shadow.map.texture.format===Ps?T=k.shadow.map.texture:T=k.shadow.map.depthTexture||k.shadow.map.texture),k.isAmbientLight)h+=O.r*q,d+=O.g*q,u+=O.b*q;else if(k.isSunLight){let z=e.get(k);if(z.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){let N=k.shadow,V=t.get(k);V.shadowIntensity=N.intensity,V.shadowBias=N.bias,V.shadowNormalBias=N.normalBias,V.shadowRadius=N.radius,V.shadowMapSize.copy(N.mapSize).multiply(N.getFrameExtents()),n.sunShadow[p]=V,n.sunShadowMap[p]=T;let J=N.getViewportCount();for(let te=0;te<J;te++)n.sunShadowMatrix[x+te]=N.getMatrix(te),n.sunShadowCascade[x+te]=N._cascadeData[te];x+=J,p++}n.sun[f]=z,f++}else if(k.isDirectionalLight){let z=e.get(k);if(z.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){let N=k.shadow,V=t.get(k);V.shadowIntensity=N.intensity,V.shadowBias=N.bias,V.shadowNormalBias=N.normalBias,V.shadowRadius=N.radius,V.shadowMapSize=N.mapSize,n.directionalShadow[m]=V,n.directionalShadowMap[m]=T,n.directionalShadowMatrix[m]=k.shadow.matrix,w++}n.directional[m]=z,m++}else if(k.isSpotLight){let z=e.get(k);z.position.setFromMatrixPosition(k.matrixWorld),z.color.copy(O).multiplyScalar(q),z.distance=A,z.coneCos=Math.cos(k.angle),z.penumbraCos=Math.cos(k.angle*(1-k.penumbra)),z.decay=k.decay,n.spot[v]=z;let N=k.shadow;if(k.map&&(n.spotLightMap[_]=k.map,_++,N.updateMatrices(k),k.castShadow&&E++),n.spotLightMatrix[v]=N.matrix,k.castShadow){let V=t.get(k);V.shadowIntensity=N.intensity,V.shadowBias=N.bias,V.shadowNormalBias=N.normalBias,V.shadowRadius=N.radius,V.shadowMapSize=N.mapSize,n.spotShadow[v]=V,n.spotShadowMap[v]=T,b++}v++}else if(k.isRectAreaLight){let z=e.get(k);z.color.copy(O).multiplyScalar(q),z.halfWidth.set(k.width*.5,0,0),z.halfHeight.set(0,k.height*.5,0),n.rectArea[M]=z,M++}else if(k.isPointLight){let z=e.get(k);if(z.color.copy(k.color).multiplyScalar(k.intensity),z.distance=k.distance,z.decay=k.decay,k.castShadow){let N=k.shadow,V=t.get(k);V.shadowIntensity=N.intensity,V.shadowBias=N.bias,V.shadowNormalBias=N.normalBias,V.shadowRadius=N.radius,V.shadowMapSize=N.mapSize,V.shadowCameraNear=N.camera.near,V.shadowCameraFar=N.camera.far,n.pointShadow[g]=V,n.pointShadowMap[g]=T,n.pointShadowMatrix[g]=k.shadow.matrix,S++}n.point[g]=z,g++}else if(k.isHemisphereLight){let z=e.get(k);z.skyColor.copy(k.color).multiplyScalar(q),z.groundColor.copy(k.groundColor).multiplyScalar(q),n.hemi[y]=z,y++}}M>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ve.LTC_FLOAT_1,n.rectAreaLTC2=Ve.LTC_FLOAT_2):(n.rectAreaLTC1=Ve.LTC_HALF_1,n.rectAreaLTC2=Ve.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let I=n.hash;(I.sunLength!==f||I.directionalLength!==m||I.pointLength!==g||I.spotLength!==v||I.rectAreaLength!==M||I.hemiLength!==y||I.numSunShadows!==p||I.numDirectionalShadows!==w||I.numPointShadows!==S||I.numSpotShadows!==b||I.numSpotMaps!==_)&&(n.sun.length=f,n.directional.length=m,n.spot.length=v,n.rectArea.length=M,n.point.length=g,n.hemi.length=y,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=b,n.spotShadowMap.length=b,n.spotLightMatrix.length=b+_-E,n.spotLightMap.length=_,n.numSpotLightShadowsWithMaps=E,I.sunLength=f,I.directionalLength=m,I.pointLength=g,I.spotLength=v,I.rectAreaLength=M,I.hemiLength=y,I.numSunShadows=p,I.numDirectionalShadows=w,I.numPointShadows=S,I.numSpotShadows=b,I.numSpotMaps=_,n.version=Ky++)}function l(c,h){let d=0,u=0,f=0,p=0,x=0,m=0,g=h.matrixWorldInverse;for(let v=0,M=c.length;v<M;v++){let y=c[v];if(y.isSunLight){let w=n.sun[d];w.direction.setFromMatrixPosition(y.matrixWorld),w.direction.transformDirection(g),d++}else if(y.isDirectionalLight){let w=n.directional[u];w.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(i),w.direction.transformDirection(g),u++}else if(y.isSpotLight){let w=n.spot[p];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(g),w.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(i),w.direction.transformDirection(g),p++}else if(y.isRectAreaLight){let w=n.rectArea[x];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(g),a.identity(),r.copy(y.matrixWorld),r.premultiply(g),a.extractRotation(r),w.halfWidth.set(y.width*.5,0,0),w.halfHeight.set(0,y.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),x++}else if(y.isPointLight){let w=n.point[f];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(g),f++}else if(y.isHemisphereLight){let w=n.hemi[m];w.direction.setFromMatrixPosition(y.matrixWorld),w.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:n}}function Fp(s){let e=new Qy(s),t=[],n=[],i=[];function r(d){h.camera=d,t.length=0,n.length=0,i.length=0}function a(d){d.isLightProbeGrid?i.push(d):t.push(d)}function o(d){n.push(d)}function l(){e.setup(t),i.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){e.setupView(t,d)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function e1(s){let e=new WeakMap;function t(i,r=0){let a=e.get(i),o;return a===void 0?(o=new Fp(s),e.set(i,[o])):r>=a.length?(o=new Fp(s),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var t1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,n1=`uniform sampler2D shadow_pass;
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
}`,i1=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],s1=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],Op=new _t,Ro=new F,td=new F;function r1(s,e,t){let n=new Ts,i=new fe,r=new fe,a=new Ht,o=new lc,l=new cc,c={},h=t.maxTextureSize,d={[Rs]:_n,[_n]:Rs,[Wt]:Wt},u=new hn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new fe},radius:{value:4}},vertexShader:t1,fragmentShader:n1}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let p=new Gt;p.setAttribute("position",new $t(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Ne(p,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ir;let g=this.type;this.render=function(S,b,_){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;this.type===Pf&&(dt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ir);let E=s.getRenderTarget(),I=s.getActiveCubeFace(),U=s.getActiveMipmapLevel(),B=s.state;B.setBlending(ls),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let k=g!==this.type;k&&b.traverse(function(O){O.material&&(Array.isArray(O.material)?O.material.forEach(q=>q.needsUpdate=!0):O.material.needsUpdate=!0)});for(let O=0,q=S.length;O<q;O++){let A=S[O],T=A.shadow;if(T===void 0){dt("WebGLShadowMap:",A,"has no shadow.");continue}if(T.autoUpdate===!1&&T.needsUpdate===!1)continue;i.copy(T.mapSize);let z=T.getFrameExtents();i.multiply(z),r.copy(T.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/z.x),i.x=r.x*z.x,T.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/z.y),i.y=r.y*z.y,T.mapSize.y=r.y));let N=s.state.buffers.depth.getReversed();if(T.camera._reversedDepth=N,T.map===null||k===!0){if(T.map!==null&&(T.map.depthTexture!==null&&(T.map.depthTexture.dispose(),T.map.depthTexture=null),T.map.dispose()),this.type===Kr){if(A.isPointLight){dt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}T.map=new ln(i.x,i.y,{format:Ps,type:bn,minFilter:Rn,magFilter:Rn,generateMipmaps:!1}),T.map.texture.name=A.name+".shadowMap",T.map.depthTexture=new vi(i.x,i.y,Pn),T.map.depthTexture.name=A.name+".shadowMapDepth",T.map.depthTexture.format=Li,T.map.depthTexture.compareFunction=null,T.map.depthTexture.minFilter=sn,T.map.depthTexture.magFilter=sn}else A.isPointLight?(T.map=new Po(i.x),T.map.depthTexture=new Wa(i.x,yi)):(T.map=new ln(i.x,i.y),T.map.depthTexture=new vi(i.x,i.y,yi)),T.map.depthTexture.name=A.name+".shadowMap",T.map.depthTexture.format=Li,this.type===ir?(T.map.depthTexture.compareFunction=N?Vu:Gu,T.map.depthTexture.minFilter=Rn,T.map.depthTexture.magFilter=Rn):(T.map.depthTexture.compareFunction=null,T.map.depthTexture.minFilter=sn,T.map.depthTexture.magFilter=sn);T.camera.updateProjectionMatrix()}T.map.isWebGLCubeRenderTarget!==!0&&(T.map.width!==i.x||T.map.height!==i.y)&&T.map.setSize(i.x,i.y);let V=T.map.isWebGLCubeRenderTarget?6:T.getViewportCount();A.isPointLight!==!0&&T.updateMatrices(A,_);let J=(T.camera.layers.mask&4294967294)!==0?T.camera.layers:_.layers;for(let te=0;te<V;te++){let Me=T.getCamera(te);if(A.isPointLight){let Z=T.camera,me=T.matrix,G=A.distance||Z.far;G!==Z.far&&(Z.far=G,Z.updateProjectionMatrix()),Ro.setFromMatrixPosition(A.matrixWorld),Z.position.copy(Ro),td.copy(Z.position),td.add(i1[te]),Z.up.copy(s1[te]),Z.lookAt(td),Z.updateMatrixWorld(),me.makeTranslation(-Ro.x,-Ro.y,-Ro.z),Op.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),T._frustum.setFromProjectionMatrix(Op,Z.coordinateSystem,Z.reversedDepth)}if(T.map.isWebGLCubeRenderTarget)s.setRenderTarget(T.map,te),s.clear();else{te===0&&(s.setRenderTarget(T.map),s.clear());let Z=T.getViewport(te);a.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),B.viewport(a)}n=T.getFrustum(te),y(b,_,Me,A,J,this.type)}T.isPointLightShadow!==!0&&this.type===Kr&&v(T,_),T.needsUpdate=!1}g=this.type,m.needsUpdate=!1,s.setRenderTarget(E,I,U)};function v(S,b){let _=e.update(x);u.defines.VSM_SAMPLES!==S.blurSamples&&(u.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null?S.mapPass=new ln(i.x,i.y,{format:Ps,type:bn}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),u.uniforms.shadow_pass.value=S.map.depthTexture,u.uniforms.resolution.value.set(S.map.width,S.map.height),u.uniforms.radius.value=S.radius,s.setRenderTarget(S.mapPass),s.clear(),s.renderBufferDirect(b,null,_,u,x,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,s.setRenderTarget(S.map),s.clear(),s.renderBufferDirect(b,null,_,f,x,null)}function M(S,b,_,E){let I=null,U=_.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(U!==void 0)I=U;else if(I=_.isPointLight===!0?l:o,s.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0||b.alphaToCoverage===!0){let B=I.uuid,k=b.uuid,O=c[B];O===void 0&&(O={},c[B]=O);let q=O[k];q===void 0&&(q=I.clone(),O[k]=q,b.addEventListener("dispose",w)),I=q}if(I.visible=b.visible,I.wireframe=b.wireframe,E===Kr?I.side=b.shadowSide!==null?b.shadowSide:b.side:I.side=b.shadowSide!==null?b.shadowSide:d[b.side],I.alphaMap=b.alphaMap,I.alphaTest=b.alphaToCoverage===!0?.5:b.alphaTest,I.map=b.map,I.clipShadows=b.clipShadows,I.clippingPlanes=b.clippingPlanes,I.clipIntersection=b.clipIntersection,I.displacementMap=b.displacementMap,I.displacementScale=b.displacementScale,I.displacementBias=b.displacementBias,I.wireframeLinewidth=b.wireframeLinewidth,I.linewidth=b.linewidth,_.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let B=s.properties.get(I);B.light=_}return I}function y(S,b,_,E,I,U){if(S.visible===!1)return;if(S.layers.test(I)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&U===Kr)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,S.matrixWorld);let O=e.update(S),q=S.material;if(Array.isArray(q)){let A=O.groups;for(let T=0,z=A.length;T<z;T++){let N=A[T],V=q[N.materialIndex];if(V&&V.visible){let J=M(S,V,E,U);S.onBeforeShadow(s,S,b,_,O,J,N),s.renderBufferDirect(_,null,O,J,S,N),S.onAfterShadow(s,S,b,_,O,J,N)}}}else if(q.visible){let A=M(S,q,E,U);S.onBeforeShadow(s,S,b,_,O,A,null),s.renderBufferDirect(_,null,O,A,S,null),S.onAfterShadow(s,S,b,_,O,A,null)}}let k=S.children;for(let O=0,q=k.length;O<q;O++)y(k[O],b,_,E,I,U)}function w(S){S.target.removeEventListener("dispose",w);for(let _ in c){let E=c[_],I=S.target.uuid;I in E&&(E[I].dispose(),delete E[I])}}}function a1(s,e){function t(){let H=!1,re=new Ht,ve=null,Re=new Ht(0,0,0,0);return{setMask:function(Ee){ve!==Ee&&!H&&(s.colorMask(Ee,Ee,Ee,Ee),ve=Ee)},setLocked:function(Ee){H=Ee},setClear:function(Ee,ke,ct,_e,ut){ut===!0&&(Ee*=_e,ke*=_e,ct*=_e),re.set(Ee,ke,ct,_e),Re.equals(re)===!1&&(s.clearColor(Ee,ke,ct,_e),Re.copy(re))},reset:function(){H=!1,ve=null,Re.set(-1,0,0,0)}}}function n(){let H=!1,re=!1,ve=null,Re=null,Ee=null;return{setReversed:function(ke){if(re!==ke){let ct=e.get("EXT_clip_control");ke?ct.clipControlEXT(ct.LOWER_LEFT_EXT,ct.ZERO_TO_ONE_EXT):ct.clipControlEXT(ct.LOWER_LEFT_EXT,ct.NEGATIVE_ONE_TO_ONE_EXT),re=ke;let _e=Ee;Ee=null,this.setClear(_e)}},getReversed:function(){return re},setTest:function(ke){ke?K(s.DEPTH_TEST):se(s.DEPTH_TEST)},setMask:function(ke){ve!==ke&&!H&&(s.depthMask(ke),ve=ke)},setFunc:function(ke){if(re&&(ke=hp[ke]),Re!==ke){switch(ke){case Hl:s.depthFunc(s.NEVER);break;case Wl:s.depthFunc(s.ALWAYS);break;case Xl:s.depthFunc(s.LESS);break;case Ur:s.depthFunc(s.LEQUAL);break;case ql:s.depthFunc(s.EQUAL);break;case $l:s.depthFunc(s.GEQUAL);break;case Yl:s.depthFunc(s.GREATER);break;case Zl:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Re=ke}},setLocked:function(ke){H=ke},setClear:function(ke){Ee!==ke&&(Ee=ke,re&&(ke=1-ke),s.clearDepth(ke))},reset:function(){H=!1,ve=null,Re=null,Ee=null,re=!1}}}function i(){let H=!1,re=null,ve=null,Re=null,Ee=null,ke=null,ct=null,_e=null,ut=null;return{setTest:function(Qe){H||(Qe?K(s.STENCIL_TEST):se(s.STENCIL_TEST))},setMask:function(Qe){re!==Qe&&!H&&(s.stencilMask(Qe),re=Qe)},setFunc:function(Qe,Be,bt){(ve!==Qe||Re!==Be||Ee!==bt)&&(s.stencilFunc(Qe,Be,bt),ve=Qe,Re=Be,Ee=bt)},setOp:function(Qe,Be,bt){(ke!==Qe||ct!==Be||_e!==bt)&&(s.stencilOp(Qe,Be,bt),ke=Qe,ct=Be,_e=bt)},setLocked:function(Qe){H=Qe},setClear:function(Qe){ut!==Qe&&(s.clearStencil(Qe),ut=Qe)},reset:function(){H=!1,re=null,ve=null,Re=null,Ee=null,ke=null,ct=null,_e=null,ut=null}}}let r=new t,a=new n,o=new i,l={},c=new WeakMap,h={},d={},u={},f=new WeakMap,p=[],x=null,m=!1,g=null,v=null,M=null,y=null,w=null,S=null,b=null,_=new Le(0,0,0),E=0,I=!1,U=null,B=null,k=null,O=null,q=null,A=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),T=!1,z=0,N=s.getParameter(s.VERSION);N.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(N)[1]),T=z>=1):N.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),T=z>=2);let V=null,J={},te=s.getParameter(s.SCISSOR_BOX),Me=s.getParameter(s.VIEWPORT),Z=new Ht().fromArray(te),me=new Ht().fromArray(Me);function G(H,re,ve,Re){let Ee=new Uint8Array(4),ke=s.createTexture();s.bindTexture(H,ke),s.texParameteri(H,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(H,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let ct=0;ct<ve;ct++)H===s.TEXTURE_3D||H===s.TEXTURE_2D_ARRAY?s.texImage3D(re,0,s.RGBA,1,1,Re,0,s.RGBA,s.UNSIGNED_BYTE,Ee):s.texImage2D(re+ct,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Ee);return ke}let Y={};Y[s.TEXTURE_2D]=G(s.TEXTURE_2D,s.TEXTURE_2D,1),Y[s.TEXTURE_CUBE_MAP]=G(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[s.TEXTURE_2D_ARRAY]=G(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Y[s.TEXTURE_3D]=G(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),K(s.DEPTH_TEST),a.setFunc(Ur),Ae(!1),ot(Ru),K(s.CULL_FACE),Se(ls);function K(H){h[H]!==!0&&(s.enable(H),h[H]=!0)}function se(H){h[H]!==!1&&(s.disable(H),h[H]=!1)}function de(H,re){return H===s.FRAMEBUFFER?u[s.DRAW_FRAMEBUFFER]===re&&u[s.READ_FRAMEBUFFER]===re?!1:(s.bindFramebuffer(s.FRAMEBUFFER,re),u[s.DRAW_FRAMEBUFFER]=re,u[s.READ_FRAMEBUFFER]=re,!0):u[H]===re?!1:(s.bindFramebuffer(H,re),u[H]=re,!0)}function le(H){return H===s.FRAMEBUFFER&&(H=s.DRAW_FRAMEBUFFER),u[H]||null}function be(H,re){let ve=p,Re=!1;if(H){ve=f.get(re),ve===void 0&&(ve=[],f.set(re,ve));let Ee=H.textures;if(ve.length!==Ee.length||ve[0]!==s.COLOR_ATTACHMENT0){for(let ke=0,ct=Ee.length;ke<ct;ke++)ve[ke]=s.COLOR_ATTACHMENT0+ke;ve.length=Ee.length,Re=!0}}else ve[0]!==s.BACK&&(ve[0]=s.BACK,Re=!0);Re&&s.drawBuffers(ve)}function Ce(H){return x!==H?(s.useProgram(H),x=H,!0):!1}let ie={[sr]:s.FUNC_ADD,[Lf]:s.FUNC_SUBTRACT,[Df]:s.FUNC_REVERSE_SUBTRACT};ie[Nf]=s.MIN,ie[Uf]=s.MAX;let we={[kf]:s.ZERO,[Ff]:s.ONE,[Of]:s.SRC_COLOR,[zu]:s.SRC_ALPHA,[Xf]:s.SRC_ALPHA_SATURATE,[Hf]:s.DST_COLOR,[Gf]:s.DST_ALPHA,[Bf]:s.ONE_MINUS_SRC_COLOR,[Lu]:s.ONE_MINUS_SRC_ALPHA,[Wf]:s.ONE_MINUS_DST_COLOR,[Vf]:s.ONE_MINUS_DST_ALPHA,[qf]:s.CONSTANT_COLOR,[$f]:s.ONE_MINUS_CONSTANT_COLOR,[Yf]:s.CONSTANT_ALPHA,[Zf]:s.ONE_MINUS_CONSTANT_ALPHA};function Se(H,re,ve,Re,Ee,ke,ct,_e,ut,Qe){if(H===ls){m===!0&&(se(s.BLEND),m=!1);return}if(m===!1&&(K(s.BLEND),m=!0),H!==zf){if(H!==g||Qe!==I){if((v!==sr||w!==sr)&&(s.blendEquation(s.FUNC_ADD),v=sr,w=sr),Qe)switch(H){case jr:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ft:s.blendFunc(s.ONE,s.ONE);break;case Iu:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Pu:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:ht("WebGLState: Invalid blending: ",H);break}else switch(H){case jr:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ft:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Iu:ht("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Pu:ht("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ht("WebGLState: Invalid blending: ",H);break}M=null,y=null,S=null,b=null,_.set(0,0,0),E=0,g=H,I=Qe}return}Ee=Ee||re,ke=ke||ve,ct=ct||Re,(re!==v||Ee!==w)&&(s.blendEquationSeparate(ie[re],ie[Ee]),v=re,w=Ee),(ve!==M||Re!==y||ke!==S||ct!==b)&&(s.blendFuncSeparate(we[ve],we[Re],we[ke],we[ct]),M=ve,y=Re,S=ke,b=ct),(_e.equals(_)===!1||ut!==E)&&(s.blendColor(_e.r,_e.g,_e.b,ut),_.copy(_e),E=ut),g=H,I=!1}function De(H,re){H.side===Wt?se(s.CULL_FACE):K(s.CULL_FACE);let ve=H.side===_n;re&&(ve=!ve),Ae(ve),H.blending===jr&&H.transparent===!1?Se(ls):Se(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),a.setFunc(H.depthFunc),a.setTest(H.depthTest),a.setMask(H.depthWrite),r.setMask(H.colorWrite);let Re=H.stencilWrite;o.setTest(Re),Re&&(o.setMask(H.stencilWriteMask),o.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),o.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),pt(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?K(s.SAMPLE_ALPHA_TO_COVERAGE):se(s.SAMPLE_ALPHA_TO_COVERAGE)}function Ae(H){U!==H&&(H?s.frontFace(s.CW):s.frontFace(s.CCW),U=H)}function ot(H){H!==Rf?(K(s.CULL_FACE),H!==B&&(H===Ru?s.cullFace(s.BACK):H===If?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):se(s.CULL_FACE),B=H}function Xe(H){H!==k&&(T&&s.lineWidth(H),k=H)}function pt(H,re,ve){H?(K(s.POLYGON_OFFSET_FILL),(O!==re||q!==ve)&&(O=re,q=ve,a.getReversed()&&(re=-re,ve=-ve),s.polygonOffset(re,ve))):se(s.POLYGON_OFFSET_FILL)}function yt(H){H?K(s.SCISSOR_TEST):se(s.SCISSOR_TEST)}function Je(H){H===void 0&&(H=s.TEXTURE0+A-1),V!==H&&(s.activeTexture(H),V=H)}function X(H,re,ve){ve===void 0&&(V===null?ve=s.TEXTURE0+A-1:ve=V);let Re=J[ve];Re===void 0&&(Re={type:void 0,texture:void 0},J[ve]=Re),(Re.type!==H||Re.texture!==re)&&(V!==ve&&(s.activeTexture(ve),V=ve),s.bindTexture(H,re||Y[H]),Re.type=H,Re.texture=re)}function Vt(){let H=J[V];H!==void 0&&H.type!==void 0&&(s.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function xt(){try{s.compressedTexImage2D(...arguments)}catch(H){ht("WebGLState:",H)}}function Nt(){try{s.compressedTexImage3D(...arguments)}catch(H){ht("WebGLState:",H)}}function Pe(){try{s.texSubImage2D(...arguments)}catch(H){ht("WebGLState:",H)}}function Yt(){try{s.texSubImage3D(...arguments)}catch(H){ht("WebGLState:",H)}}function Ze(){try{s.compressedTexSubImage2D(...arguments)}catch(H){ht("WebGLState:",H)}}function nt(){try{s.compressedTexSubImage3D(...arguments)}catch(H){ht("WebGLState:",H)}}function L(){try{s.texStorage2D(...arguments)}catch(H){ht("WebGLState:",H)}}function C(){try{s.texStorage3D(...arguments)}catch(H){ht("WebGLState:",H)}}function Q(){try{s.texImage2D(...arguments)}catch(H){ht("WebGLState:",H)}}function ge(){try{s.texImage3D(...arguments)}catch(H){ht("WebGLState:",H)}}function he(H){return d[H]!==void 0?d[H]:s.getParameter(H)}function Ie(H,re){d[H]!==re&&(s.pixelStorei(H,re),d[H]=re)}function Ue(H){Z.equals(H)===!1&&(s.scissor(H.x,H.y,H.z,H.w),Z.copy(H))}function ae(H){me.equals(H)===!1&&(s.viewport(H.x,H.y,H.z,H.w),me.copy(H))}function oe(H,re){let ve=c.get(re);ve===void 0&&(ve=new WeakMap,c.set(re,ve));let Re=ve.get(H);Re===void 0&&(Re=s.getUniformBlockIndex(re,H.name),s.uniformBlockBinding(re,Re,Re),ve.set(H,Re))}function ze(H,re,ve){let Ee=c.get(re).get(H);l[Ee]!==ve&&(s.bindBufferBase(s.UNIFORM_BUFFER,Ee,ve),l[Ee]=ve)}function Ye(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},d={},V=null,J={},u={},l={},f=new WeakMap,p=[],x=null,m=!1,g=null,v=null,M=null,y=null,w=null,S=null,b=null,_=new Le(0,0,0),E=0,I=!1,U=null,B=null,k=null,O=null,q=null,Z.set(0,0,s.canvas.width,s.canvas.height),me.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:K,disable:se,bindFramebuffer:de,getBoundFramebuffer:le,drawBuffers:be,useProgram:Ce,setBlending:Se,setMaterial:De,setFlipSided:Ae,setCullFace:ot,setLineWidth:Xe,setPolygonOffset:pt,setScissorTest:yt,activeTexture:Je,bindTexture:X,unbindTexture:Vt,compressedTexImage2D:xt,compressedTexImage3D:Nt,texImage2D:Q,texImage3D:ge,pixelStorei:Ie,getParameter:he,updateUBOMapping:oe,uniformBlockBinding:ze,texStorage2D:L,texStorage3D:C,texSubImage2D:Pe,texSubImage3D:Yt,compressedTexSubImage2D:Ze,compressedTexSubImage3D:nt,scissor:Ue,viewport:ae,reset:Ye}}function o1(s,e,t,n,i,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new fe,h=new WeakMap,d=new Set,u,f=new WeakMap,p=new Set,x=new FinalizationRegistry(L=>p.delete(L)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(L,C){return m?new OffscreenCanvas(L,C):ka("canvas")}function v(L,C,Q){let ge=1,he=nt(L);if((he.width>Q||he.height>Q)&&(ge=Q/Math.max(he.width,he.height)),ge<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let Ie=Math.floor(ge*he.width),Ue=Math.floor(ge*he.height);u===void 0&&(u=g(Ie,Ue));let ae=C?g(Ie,Ue):u;return ae.width=Ie,ae.height=Ue,ae.getContext("2d").drawImage(L,0,0,Ie,Ue),dt("WebGLRenderer: Texture has been resized from ("+he.width+"x"+he.height+") to ("+Ie+"x"+Ue+")."),ae}else return"data"in L&&dt("WebGLRenderer: Image in DataTexture is too big ("+he.width+"x"+he.height+")."),L;return L}function M(L){return L.type===Pn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:L.generateMipmaps}function y(L){s.generateMipmap(L)}function w(L){return L.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?s.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function S(L,C,Q,ge,he,Ie=!1){if(L!==null){if(s[L]!==void 0)return s[L];dt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let Ue;ge&&(Ue=e.get("EXT_texture_norm16"),Ue||dt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ae=C;if(C===s.RED&&(Q===s.FLOAT&&(ae=s.R32F),Q===s.HALF_FLOAT&&(ae=s.R16F),Q===s.UNSIGNED_BYTE&&(ae=s.R8),Q===s.UNSIGNED_SHORT&&Ue&&(ae=Ue.R16_EXT),Q===s.SHORT&&Ue&&(ae=Ue.R16_SNORM_EXT)),C===s.RED_INTEGER&&(Q===s.UNSIGNED_BYTE&&(ae=s.R8UI),Q===s.UNSIGNED_SHORT&&(ae=s.R16UI),Q===s.UNSIGNED_INT&&(ae=s.R32UI),Q===s.BYTE&&(ae=s.R8I),Q===s.SHORT&&(ae=s.R16I),Q===s.INT&&(ae=s.R32I)),C===s.RG&&(Q===s.FLOAT&&(ae=s.RG32F),Q===s.HALF_FLOAT&&(ae=s.RG16F),Q===s.UNSIGNED_BYTE&&(ae=s.RG8),Q===s.UNSIGNED_SHORT&&Ue&&(ae=Ue.RG16_EXT),Q===s.SHORT&&Ue&&(ae=Ue.RG16_SNORM_EXT)),C===s.RG_INTEGER&&(Q===s.UNSIGNED_BYTE&&(ae=s.RG8UI),Q===s.UNSIGNED_SHORT&&(ae=s.RG16UI),Q===s.UNSIGNED_INT&&(ae=s.RG32UI),Q===s.BYTE&&(ae=s.RG8I),Q===s.SHORT&&(ae=s.RG16I),Q===s.INT&&(ae=s.RG32I)),C===s.RGB_INTEGER&&(Q===s.UNSIGNED_BYTE&&(ae=s.RGB8UI),Q===s.UNSIGNED_SHORT&&(ae=s.RGB16UI),Q===s.UNSIGNED_INT&&(ae=s.RGB32UI),Q===s.BYTE&&(ae=s.RGB8I),Q===s.SHORT&&(ae=s.RGB16I),Q===s.INT&&(ae=s.RGB32I)),C===s.RGBA_INTEGER&&(Q===s.UNSIGNED_BYTE&&(ae=s.RGBA8UI),Q===s.UNSIGNED_SHORT&&(ae=s.RGBA16UI),Q===s.UNSIGNED_INT&&(ae=s.RGBA32UI),Q===s.BYTE&&(ae=s.RGBA8I),Q===s.SHORT&&(ae=s.RGBA16I),Q===s.INT&&(ae=s.RGBA32I)),C===s.RGB&&(Q===s.UNSIGNED_SHORT&&Ue&&(ae=Ue.RGB16_EXT),Q===s.SHORT&&Ue&&(ae=Ue.RGB16_SNORM_EXT),Q===s.UNSIGNED_INT_5_9_9_9_REV&&(ae=s.RGB9_E5),Q===s.UNSIGNED_INT_10F_11F_11F_REV&&(ae=s.R11F_G11F_B10F)),C===s.RGBA){let oe=Ie?Ua:It.getTransfer(he);Q===s.FLOAT&&(ae=s.RGBA32F),Q===s.HALF_FLOAT&&(ae=s.RGBA16F),Q===s.UNSIGNED_BYTE&&(ae=oe===kt?s.SRGB8_ALPHA8:s.RGBA8),Q===s.UNSIGNED_SHORT&&Ue&&(ae=Ue.RGBA16_EXT),Q===s.SHORT&&Ue&&(ae=Ue.RGBA16_SNORM_EXT),Q===s.UNSIGNED_SHORT_4_4_4_4&&(ae=s.RGBA4),Q===s.UNSIGNED_SHORT_5_5_5_1&&(ae=s.RGB5_A1)}return(ae===s.R16F||ae===s.R32F||ae===s.RG16F||ae===s.RG32F||ae===s.RGBA16F||ae===s.RGBA32F)&&e.get("EXT_color_buffer_float"),ae}function b(L,C){let Q;return L?C===null||C===yi||C===ar?Q=s.DEPTH24_STENCIL8:C===Pn?Q=s.DEPTH32F_STENCIL8:C===Qr&&(Q=s.DEPTH24_STENCIL8,dt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===yi||C===ar?Q=s.DEPTH_COMPONENT24:C===Pn?Q=s.DEPTH_COMPONENT32F:C===Qr&&(Q=s.DEPTH_COMPONENT16),Q}function _(L,C){return M(L)===!0||L.isFramebufferTexture&&L.minFilter!==sn&&L.minFilter!==Rn?Math.log2(Math.max(C.width,C.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?C.mipmaps.length:1}function E(L){let C=new WeakRef(L);n.get(L).__ref=C,p.add(C),x.register(L,C,C)}function I(L){let C=n.get(L).__ref;C!==void 0&&(p.delete(C),x.unregister(C))}function U(L){k(L.target)}function B(L){O(L.target)}function k(L){L.removeEventListener("dispose",U),I(L),A(L),L.isVideoTexture&&h.delete(L),L.isHTMLTexture&&d.delete(L)}function O(L){L.removeEventListener("dispose",B),I(L),z(L)}function q(){for(let L of p){let C=L.deref();C!==void 0&&(C.isRenderTarget===!0?O(C):k(C))}p.clear(),d.clear()}function A(L){let C=n.get(L);if(C.__webglInit===void 0)return;let Q=L.source,ge=f.get(Q);if(ge){let he=ge[C.__cacheKey];he.usedTimes--,he.usedTimes===0&&T(L),Object.keys(ge).length===0&&f.delete(Q)}n.remove(L)}function T(L){let C=n.get(L);s.deleteTexture(C.__webglTexture);let Q=L.source,ge=f.get(Q);delete ge[C.__cacheKey],a.memory.textures--}function z(L){let C=n.get(L);C.__depthDisposeCallback&&C.__depthDisposeCallback();let Q=L.depthTexture;if(Q&&Q.renderTarget===L&&k(Q),L.isWebGLCubeRenderTarget)for(let he=0;he<6;he++){if(Array.isArray(C.__webglFramebuffer[he]))for(let Ie=0;Ie<C.__webglFramebuffer[he].length;Ie++)s.deleteFramebuffer(C.__webglFramebuffer[he][Ie]);else s.deleteFramebuffer(C.__webglFramebuffer[he]);C.__webglDepthbuffer&&s.deleteRenderbuffer(C.__webglDepthbuffer[he])}else{if(Array.isArray(C.__webglFramebuffer))for(let he=0;he<C.__webglFramebuffer.length;he++)s.deleteFramebuffer(C.__webglFramebuffer[he]);else s.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&s.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&s.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let he=0;he<C.__webglColorRenderbuffer.length;he++)C.__webglColorRenderbuffer[he]&&s.deleteRenderbuffer(C.__webglColorRenderbuffer[he]);C.__webglDepthRenderbuffer&&s.deleteRenderbuffer(C.__webglDepthRenderbuffer)}let ge=L.textures;for(let he=0,Ie=ge.length;he<Ie;he++){let Ue=n.get(ge[he]);Ue.__webglTexture&&(s.deleteTexture(Ue.__webglTexture),a.memory.textures--),n.remove(ge[he])}n.remove(L)}let N=0;function V(){N=0}function J(){return N}function te(L){N=L}function Me(){let L=N;return L>=i.maxTextures&&dt("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+i.maxTextures),N+=1,L}function Z(L){let C=[];return C.push(L.wrapS),C.push(L.wrapT),C.push(L.wrapR||0),C.push(L.magFilter),C.push(L.minFilter),C.push(L.anisotropy),C.push(L.internalFormat),C.push(L.format),C.push(L.type),C.push(L.generateMipmaps),C.push(L.mipmapsAutoUpdate),C.push(L.premultiplyAlpha),C.push(L.flipY),C.push(L.unpackAlignment),C.push(L.colorSpace),C.join()}function me(L,C){let Q=n.get(L);if(L.isVideoTexture&&Yt(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&Q.__version!==L.version){let ge=L.image;if(ge===null)dt("WebGLRenderer: Texture marked for update but no image data found.");else if(ge.complete===!1)dt("WebGLRenderer: Texture marked for update but image is incomplete");else{Se(Q,L,C);return}}else L.isExternalTexture&&(Q.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,Q.__webglTexture,s.TEXTURE0+C)}function G(L,C){let Q=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&Q.__version!==L.version){Se(Q,L,C);return}else L.isExternalTexture&&(Q.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(s.TEXTURE_2D_ARRAY,Q.__webglTexture,s.TEXTURE0+C)}function Y(L,C){let Q=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&Q.__version!==L.version){Se(Q,L,C);return}t.bindTexture(s.TEXTURE_3D,Q.__webglTexture,s.TEXTURE0+C)}function K(L,C){let Q=n.get(L);if(L.version>0&&Q.__version!==L.version){De(Q,L,C);return}t.bindTexture(s.TEXTURE_CUBE_MAP,Q.__webglTexture,s.TEXTURE0+C)}let se={[zi]:s.REPEAT,[ai]:s.CLAMP_TO_EDGE,[Jl]:s.MIRRORED_REPEAT},de={[sn]:s.NEAREST,[Mc]:s.NEAREST_MIPMAP_NEAREST,[yo]:s.NEAREST_MIPMAP_LINEAR,[Rn]:s.LINEAR,[jf]:s.LINEAR_MIPMAP_NEAREST,[hs]:s.LINEAR_MIPMAP_LINEAR},le={[np]:s.NEVER,[Hu]:s.ALWAYS,[ip]:s.LESS,[Gu]:s.LEQUAL,[sp]:s.EQUAL,[Vu]:s.GEQUAL,[rp]:s.GREATER,[ap]:s.NOTEQUAL};function be(L,C){let Q=C.magFilter,ge=C.minFilter;if(C.type===Pn&&C.format!==Li&&C.format!==Bi&&e.has("OES_texture_float_linear")===!1&&((Q!==sn||ge!==sn&&ge!==Mc)&&Pi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),Q=sn,ge=ge!==sn&&ge!==Rn&&C.mipmaps.length>0?Mc:sn),s.texParameteri(L,s.TEXTURE_WRAP_S,se[C.wrapS]),s.texParameteri(L,s.TEXTURE_WRAP_T,se[C.wrapT]),(L===s.TEXTURE_3D||L===s.TEXTURE_2D_ARRAY)&&s.texParameteri(L,s.TEXTURE_WRAP_R,se[C.wrapR]),s.texParameteri(L,s.TEXTURE_MAG_FILTER,de[Q]),s.texParameteri(L,s.TEXTURE_MIN_FILTER,de[ge]),C.compareFunction&&(s.texParameteri(L,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(L,s.TEXTURE_COMPARE_FUNC,le[C.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===sn||C.minFilter!==yo&&C.minFilter!==hs||C.type===Pn&&e.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||n.get(C).__currentAnisotropy){let he=e.get("EXT_texture_filter_anisotropic");s.texParameterf(L,he.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,i.getMaxAnisotropy())),n.get(C).__currentAnisotropy=C.anisotropy}}}function Ce(L,C){let Q=!1;L.__webglInit===void 0&&(L.__webglInit=!0,C.addEventListener("dispose",U),E(C));let ge=C.source,he=f.get(ge);he===void 0&&(he={},f.set(ge,he));let Ie=Z(C);if(Ie!==L.__cacheKey){he[Ie]===void 0&&(he[Ie]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,Q=!0),he[Ie].usedTimes++;let Ue=he[L.__cacheKey];Ue!==void 0&&(he[L.__cacheKey].usedTimes--,Ue.usedTimes===0&&T(C)),L.__cacheKey=Ie,L.__webglTexture=he[Ie].texture}return Q}function ie(L,C,Q){return Math.floor(Math.floor(L/Q)/C)}function we(L,C,Q,ge){let Ie=L.updateRanges;if(Ie.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,C.width,C.height,Q,ge,C.data);else{Ie.sort((Ye,H)=>Ye.start-H.start);let Ue=0;for(let Ye=1;Ye<Ie.length;Ye++){let H=Ie[Ue],re=Ie[Ye],ve=H.start+H.count,Re=ie(re.start,C.width,4),Ee=ie(H.start,C.width,4);re.start<=ve+1&&Re===Ee&&ie(re.start+re.count-1,C.width,4)===Re?H.count=Math.max(H.count,re.start+re.count-H.start):(++Ue,Ie[Ue]=re)}Ie.length=Ue+1;let ae=t.getParameter(s.UNPACK_ROW_LENGTH),oe=t.getParameter(s.UNPACK_SKIP_PIXELS),ze=t.getParameter(s.UNPACK_SKIP_ROWS);t.pixelStorei(s.UNPACK_ROW_LENGTH,C.width);for(let Ye=0,H=Ie.length;Ye<H;Ye++){let re=Ie[Ye],ve=Math.floor(re.start/4),Re=Math.ceil(re.count/4),Ee=ve%C.width,ke=Math.floor(ve/C.width),ct=Re,_e=1;t.pixelStorei(s.UNPACK_SKIP_PIXELS,Ee),t.pixelStorei(s.UNPACK_SKIP_ROWS,ke),t.texSubImage2D(s.TEXTURE_2D,0,Ee,ke,ct,_e,Q,ge,C.data)}L.clearUpdateRanges(),t.pixelStorei(s.UNPACK_ROW_LENGTH,ae),t.pixelStorei(s.UNPACK_SKIP_PIXELS,oe),t.pixelStorei(s.UNPACK_SKIP_ROWS,ze)}}function Se(L,C,Q){let ge=s.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(ge=s.TEXTURE_2D_ARRAY),C.isData3DTexture&&(ge=s.TEXTURE_3D);let he=Ce(L,C),Ie=C.source;t.bindTexture(ge,L.__webglTexture,s.TEXTURE0+Q);let Ue=n.get(Ie);if(Ie.version!==Ue.__version||he===!0){if(t.activeTexture(s.TEXTURE0+Q),(typeof ImageBitmap<"u"&&C.image instanceof ImageBitmap)===!1){let _e=It.getPrimaries(It.workingColorSpace),ut=C.colorSpace===Mi?null:It.getPrimaries(C.colorSpace),Qe=C.colorSpace===Mi||_e===ut?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,C.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Qe)}t.pixelStorei(s.UNPACK_ALIGNMENT,C.unpackAlignment);let oe=v(C.image,!1,i.maxTextureSize);oe=Ze(C,oe);let ze=r.convert(C.format,C.colorSpace),Ye=r.convert(C.type),H=S(C.internalFormat,ze,Ye,C.normalized,C.colorSpace,C.isVideoTexture);be(ge,C);let re,ve=C.mipmaps,Re=C.isVideoTexture!==!0,Ee=Ue.__version===void 0||he===!0,ke=Ie.dataReady,ct=_(C,oe);if(C.isDepthTexture)H=b(C.format===Bi,C.type),Ee&&(Re?t.texStorage2D(s.TEXTURE_2D,1,H,oe.width,oe.height):t.texImage2D(s.TEXTURE_2D,0,H,oe.width,oe.height,0,ze,Ye,null));else if(C.isDataTexture)if(ve.length>0){Re&&Ee&&t.texStorage2D(s.TEXTURE_2D,ct,H,ve[0].width,ve[0].height);for(let _e=0,ut=ve.length;_e<ut;_e++)re=ve[_e],Re?ke&&t.texSubImage2D(s.TEXTURE_2D,_e,0,0,re.width,re.height,ze,Ye,re.data):t.texImage2D(s.TEXTURE_2D,_e,H,re.width,re.height,0,ze,Ye,re.data);C.generateMipmaps=!1}else Re?(Ee&&t.texStorage2D(s.TEXTURE_2D,ct,H,oe.width,oe.height),ke&&we(C,oe,ze,Ye)):t.texImage2D(s.TEXTURE_2D,0,H,oe.width,oe.height,0,ze,Ye,oe.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){Re&&Ee&&t.texStorage3D(s.TEXTURE_2D_ARRAY,ct,H,ve[0].width,ve[0].height,oe.depth);for(let _e=0,ut=ve.length;_e<ut;_e++)if(re=ve[_e],C.format!==_i)if(ze!==null)if(Re){if(ke)if(C.layerUpdates.size>0){let Qe=Qu(re.width,re.height,C.format,C.type);for(let Be of C.layerUpdates){let bt=re.data.subarray(Be*Qe/re.data.BYTES_PER_ELEMENT,(Be+1)*Qe/re.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,_e,0,0,Be,re.width,re.height,1,ze,bt)}}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,_e,0,0,0,re.width,re.height,oe.depth,ze,re.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,_e,H,re.width,re.height,oe.depth,0,re.data,0,0);else dt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Re?ke&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,_e,0,0,0,re.width,re.height,oe.depth,ze,Ye,re.data):t.texImage3D(s.TEXTURE_2D_ARRAY,_e,H,re.width,re.height,oe.depth,0,ze,Ye,re.data);C.layerUpdates.size>0&&C.clearLayerUpdates()}else{Re&&Ee&&t.texStorage2D(s.TEXTURE_2D,ct,H,ve[0].width,ve[0].height);for(let _e=0,ut=ve.length;_e<ut;_e++)re=ve[_e],C.format!==_i?ze!==null?Re?ke&&t.compressedTexSubImage2D(s.TEXTURE_2D,_e,0,0,re.width,re.height,ze,re.data):t.compressedTexImage2D(s.TEXTURE_2D,_e,H,re.width,re.height,0,re.data):dt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Re?ke&&t.texSubImage2D(s.TEXTURE_2D,_e,0,0,re.width,re.height,ze,Ye,re.data):t.texImage2D(s.TEXTURE_2D,_e,H,re.width,re.height,0,ze,Ye,re.data)}else if(C.isDataArrayTexture)if(Re){if(Ee&&t.texStorage3D(s.TEXTURE_2D_ARRAY,ct,H,oe.width,oe.height,oe.depth),ke)if(C.layerUpdates.size>0){let _e=Qu(oe.width,oe.height,C.format,C.type);for(let ut of C.layerUpdates){let Qe=oe.data.subarray(ut*_e/oe.data.BYTES_PER_ELEMENT,(ut+1)*_e/oe.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,ut,oe.width,oe.height,1,ze,Ye,Qe)}C.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,oe.width,oe.height,oe.depth,ze,Ye,oe.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,H,oe.width,oe.height,oe.depth,0,ze,Ye,oe.data);else if(C.isData3DTexture)Re?(Ee&&t.texStorage3D(s.TEXTURE_3D,ct,H,oe.width,oe.height,oe.depth),ke&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,oe.width,oe.height,oe.depth,ze,Ye,oe.data)):t.texImage3D(s.TEXTURE_3D,0,H,oe.width,oe.height,oe.depth,0,ze,Ye,oe.data);else if(C.isFramebufferTexture){if(Ee)if(Re)t.texStorage2D(s.TEXTURE_2D,ct,H,oe.width,oe.height);else{let _e=oe.width,ut=oe.height;for(let Qe=0;Qe<ct;Qe++)t.texImage2D(s.TEXTURE_2D,Qe,H,_e,ut,0,ze,Ye,null),_e>>=1,ut>>=1}}else if(C.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){let _e=s.canvas;if(_e.getAttribute("content")!=="drawable"&&_e.setAttribute("content","drawable"),oe.hasAttribute("drawable")||oe.setAttribute("drawable",""),oe.parentNode!==_e){_e.appendChild(oe),d.add(C),_e.onpaint=bt=>{let pn=bt.changedElements;for(let Yn of d)pn.includes(Yn.image)&&(Yn.needsUpdate=!0)},_e.requestPaint();return}let ut;try{ut=_e.getElementImageDefaultSize(oe)}catch(bt){if(bt.name!=="InvalidStateError")throw bt;_e.requestPaint();return}let Qe=Math.ceil(ut.width),Be=Math.ceil(ut.height);if(Qe===0||Be===0)return;(Ee||L.__width!==Qe||L.__height!==Be)&&(t.texImage2D(s.TEXTURE_2D,0,s.RGBA8,Qe,Be,0,s.RGBA,s.UNSIGNED_BYTE,null),L.__width=Qe,L.__height=Be),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,oe,{width:Qe,height:Be}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(ve.length>0){if(Re&&Ee){let _e=nt(ve[0]);t.texStorage2D(s.TEXTURE_2D,ct,H,_e.width,_e.height)}for(let _e=0,ut=ve.length;_e<ut;_e++)re=ve[_e],Re?ke&&t.texSubImage2D(s.TEXTURE_2D,_e,0,0,ze,Ye,re):t.texImage2D(s.TEXTURE_2D,_e,H,ze,Ye,re);C.generateMipmaps=!1}else if(Re){if(Ee){let _e=nt(oe);t.texStorage2D(s.TEXTURE_2D,ct,H,_e.width,_e.height)}ke&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,ze,Ye,oe)}else t.texImage2D(s.TEXTURE_2D,0,H,ze,Ye,oe);M(C)&&C.mipmapsAutoUpdate===!0&&y(ge),Ue.__version=Ie.version,C.onUpdate&&C.onUpdate(C)}L.__version=C.version}function De(L,C,Q){if(C.image.length!==6)return;let ge=Ce(L,C),he=C.source;t.bindTexture(s.TEXTURE_CUBE_MAP,L.__webglTexture,s.TEXTURE0+Q);let Ie=n.get(he);if(he.version!==Ie.__version||ge===!0){t.activeTexture(s.TEXTURE0+Q);let Ue=It.getPrimaries(It.workingColorSpace),ae=C.colorSpace===Mi?null:It.getPrimaries(C.colorSpace),oe=C.colorSpace===Mi||Ue===ae?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,C.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),t.pixelStorei(s.UNPACK_ALIGNMENT,C.unpackAlignment),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,oe);let ze=C.isCompressedTexture||C.image[0].isCompressedTexture,Ye=C.image[0]&&C.image[0].isDataTexture,H=[];for(let Be=0;Be<6;Be++)!ze&&!Ye?H[Be]=v(C.image[Be],!0,i.maxCubemapSize):H[Be]=Ye?C.image[Be].image:C.image[Be],H[Be]=Ze(C,H[Be]);let re=H[0],ve=r.convert(C.format,C.colorSpace),Re=r.convert(C.type),Ee=S(C.internalFormat,ve,Re,C.normalized,C.colorSpace),ke=C.isVideoTexture!==!0,ct=Ie.__version===void 0||ge===!0,_e=he.dataReady,ut=_(C,re);be(s.TEXTURE_CUBE_MAP,C);let Qe;if(C.isDepthTexture){if(Ee=b(C.format===Bi,C.type),ct)if(ke)t.texStorage2D(s.TEXTURE_CUBE_MAP,1,Ee,re.width,re.height);else for(let Be=0;Be<6;Be++)t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,Ee,re.width,re.height,0,ve,Re,null)}else if(ze){ke&&ct&&t.texStorage2D(s.TEXTURE_CUBE_MAP,ut,Ee,re.width,re.height);for(let Be=0;Be<6;Be++){Qe=H[Be].mipmaps;for(let bt=0;bt<Qe.length;bt++){let pn=Qe[bt];C.format!==_i?ve!==null?ke?_e&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Be,bt,0,0,pn.width,pn.height,ve,pn.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Be,bt,Ee,pn.width,pn.height,0,pn.data):dt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ke?_e&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Be,bt,0,0,pn.width,pn.height,ve,Re,pn.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Be,bt,Ee,pn.width,pn.height,0,ve,Re,pn.data)}}}else{if(Qe=C.mipmaps,ke&&ct){Qe.length>0&&ut++;let Be=nt(H[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,ut,Ee,Be.width,Be.height)}for(let Be=0;Be<6;Be++)if(Ye){ke?_e&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,0,0,H[Be].width,H[Be].height,ve,Re,H[Be].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,Ee,H[Be].width,H[Be].height,0,ve,Re,H[Be].data);for(let bt=0;bt<Qe.length;bt++){let Yn=Qe[bt].image[Be].image;ke?_e&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Be,bt+1,0,0,Yn.width,Yn.height,ve,Re,Yn.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Be,bt+1,Ee,Yn.width,Yn.height,0,ve,Re,Yn.data)}}else{ke?_e&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,0,0,ve,Re,H[Be]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,Ee,ve,Re,H[Be]);for(let bt=0;bt<Qe.length;bt++){let pn=Qe[bt];ke?_e&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Be,bt+1,0,0,ve,Re,pn.image[Be]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Be,bt+1,Ee,ve,Re,pn.image[Be])}}}M(C)&&C.mipmapsAutoUpdate===!0&&y(s.TEXTURE_CUBE_MAP),Ie.__version=he.version,C.onUpdate&&C.onUpdate(C)}L.__version=C.version}function Ae(L,C,Q,ge,he,Ie){let Ue=r.convert(Q.format,Q.colorSpace),ae=r.convert(Q.type),oe=S(Q.internalFormat,Ue,ae,Q.normalized,Q.colorSpace),ze=n.get(C),Ye=n.get(Q);if(Ye.__renderTarget=C,!ze.__hasExternalTextures){let H=Math.max(1,C.width>>Ie),re=Math.max(1,C.height>>Ie);he===s.TEXTURE_3D||he===s.TEXTURE_2D_ARRAY?t.texImage3D(he,Ie,oe,H,re,C.depth,0,Ue,ae,null):t.texImage2D(he,Ie,oe,H,re,0,Ue,ae,null)}t.bindFramebuffer(s.FRAMEBUFFER,L),Pe(C)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ge,he,Ye.__webglTexture,0,Nt(C)):(he===s.TEXTURE_2D||he>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&he<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,ge,he,Ye.__webglTexture,Ie),t.bindFramebuffer(s.FRAMEBUFFER,null)}function ot(L,C,Q){if(s.bindRenderbuffer(s.RENDERBUFFER,L),C.depthBuffer){let ge=C.depthTexture,he=ge&&ge.isDepthTexture?ge.type:null,Ie=b(C.stencilBuffer,he),Ue=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;Pe(C)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Nt(C),Ie,C.width,C.height):Q?s.renderbufferStorageMultisample(s.RENDERBUFFER,Nt(C),Ie,C.width,C.height):s.renderbufferStorage(s.RENDERBUFFER,Ie,C.width,C.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Ue,s.RENDERBUFFER,L)}else{let ge=C.textures;for(let he=0;he<ge.length;he++){let Ie=ge[he],Ue=r.convert(Ie.format,Ie.colorSpace),ae=r.convert(Ie.type),oe=S(Ie.internalFormat,Ue,ae,Ie.normalized,Ie.colorSpace);Pe(C)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Nt(C),oe,C.width,C.height):Q?s.renderbufferStorageMultisample(s.RENDERBUFFER,Nt(C),oe,C.width,C.height):s.renderbufferStorage(s.RENDERBUFFER,oe,C.width,C.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Xe(L,C,Q){let ge=C.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(s.FRAMEBUFFER,L),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let he=n.get(C.depthTexture);he.__renderTarget=C;let Ie=ge?C.depthTexture.image[0]:C.depthTexture.image;(!he.__webglTexture||Ie.width!==C.width||Ie.height!==C.height)&&(Ie.width=C.width,Ie.height=C.height,C.depthTexture.needsUpdate=!0),ge?K(C.depthTexture,0):me(C.depthTexture,0);let Ue=he.__webglTexture,ae=Nt(C),oe=ge?s.TEXTURE_CUBE_MAP_POSITIVE_X+Q:s.TEXTURE_2D,ze=C.depthTexture.format===Bi?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(C.depthTexture.format===Li)Pe(C)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ze,oe,Ue,0,ae):s.framebufferTexture2D(s.FRAMEBUFFER,ze,oe,Ue,0);else if(C.depthTexture.format===Bi)Pe(C)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ze,oe,Ue,0,ae):s.framebufferTexture2D(s.FRAMEBUFFER,ze,oe,Ue,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function pt(L){let C=n.get(L),Q=L.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==L.depthTexture){let ge=L.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),ge){let he=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,ge.removeEventListener("dispose",he)};ge.addEventListener("dispose",he),C.__depthDisposeCallback=he}C.__boundDepthTexture=ge}if(L.depthTexture&&!C.__autoAllocateDepthBuffer)if(Q)for(let ge=0;ge<6;ge++)Xe(C.__webglFramebuffer[ge],L,ge);else L.texture.mipmaps.length>0?Xe(C.__webglFramebuffer[0],L,0):Xe(C.__webglFramebuffer,L,0);else if(Q){C.__webglDepthbuffer=[];for(let ge=0;ge<6;ge++)if(t.bindFramebuffer(s.FRAMEBUFFER,C.__webglFramebuffer[ge]),C.__webglDepthbuffer[ge]===void 0)C.__webglDepthbuffer[ge]=s.createRenderbuffer(),ot(C.__webglDepthbuffer[ge],L,!1);else{let he=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ie=C.__webglDepthbuffer[ge];s.bindRenderbuffer(s.RENDERBUFFER,Ie),s.framebufferRenderbuffer(s.FRAMEBUFFER,he,s.RENDERBUFFER,Ie)}}else if(L.texture.mipmaps.length>0?t.bindFramebuffer(s.FRAMEBUFFER,C.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=s.createRenderbuffer(),ot(C.__webglDepthbuffer,L,!1);else{let he=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ie=C.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,Ie),s.framebufferRenderbuffer(s.FRAMEBUFFER,he,s.RENDERBUFFER,Ie)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function yt(L,C,Q){let ge=n.get(L);C!==void 0&&Ae(ge.__webglFramebuffer,L,L.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),Q!==void 0&&pt(L)}function Je(L){let C=L.texture,Q=n.get(L),ge=n.get(C);L.addEventListener("dispose",B),E(L);let he=L.textures,Ie=L.isWebGLCubeRenderTarget===!0,Ue=he.length>1;if(Ue||(ge.__webglTexture===void 0&&(ge.__webglTexture=s.createTexture()),ge.__version=C.version,a.memory.textures++),Ie){Q.__webglFramebuffer=[];for(let ae=0;ae<6;ae++)if(C.mipmaps.length>0){Q.__webglFramebuffer[ae]=[];for(let oe=0;oe<C.mipmaps.length;oe++)Q.__webglFramebuffer[ae][oe]=s.createFramebuffer()}else Q.__webglFramebuffer[ae]=s.createFramebuffer()}else{if(C.mipmaps.length>0){Q.__webglFramebuffer=[];for(let ae=0;ae<C.mipmaps.length;ae++)Q.__webglFramebuffer[ae]=s.createFramebuffer()}else Q.__webglFramebuffer=s.createFramebuffer();if(Ue)for(let ae=0,oe=he.length;ae<oe;ae++){let ze=n.get(he[ae]);ze.__webglTexture===void 0&&(ze.__webglTexture=s.createTexture(),a.memory.textures++)}if(L.samples>0&&Pe(L)===!1){Q.__webglMultisampledFramebuffer=s.createFramebuffer(),Q.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,Q.__webglMultisampledFramebuffer);for(let ae=0;ae<he.length;ae++){let oe=he[ae];Q.__webglColorRenderbuffer[ae]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,Q.__webglColorRenderbuffer[ae]);let ze=r.convert(oe.format,oe.colorSpace),Ye=r.convert(oe.type),H=S(oe.internalFormat,ze,Ye,oe.normalized,oe.colorSpace,L.isXRRenderTarget===!0),re=Nt(L);s.renderbufferStorageMultisample(s.RENDERBUFFER,re,H,L.width,L.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ae,s.RENDERBUFFER,Q.__webglColorRenderbuffer[ae])}s.bindRenderbuffer(s.RENDERBUFFER,null),L.depthBuffer&&(Q.__webglDepthRenderbuffer=s.createRenderbuffer(),ot(Q.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(Ie){t.bindTexture(s.TEXTURE_CUBE_MAP,ge.__webglTexture),be(s.TEXTURE_CUBE_MAP,C);for(let ae=0;ae<6;ae++)if(C.mipmaps.length>0)for(let oe=0;oe<C.mipmaps.length;oe++)Ae(Q.__webglFramebuffer[ae][oe],L,C,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ae,oe);else Ae(Q.__webglFramebuffer[ae],L,C,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0);M(C)?y(s.TEXTURE_CUBE_MAP):C.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),t.unbindTexture()}else if(Ue){for(let ae=0,oe=he.length;ae<oe;ae++){let ze=he[ae],Ye=n.get(ze),H=s.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(H=L.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(H,Ye.__webglTexture),be(H,ze),Ae(Q.__webglFramebuffer,L,ze,s.COLOR_ATTACHMENT0+ae,H,0),M(ze)&&y(H)}t.unbindTexture()}else{let ae=s.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(ae=L.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(ae,ge.__webglTexture),be(ae,C),C.mipmaps.length>0)for(let oe=0;oe<C.mipmaps.length;oe++)Ae(Q.__webglFramebuffer[oe],L,C,s.COLOR_ATTACHMENT0,ae,oe);else Ae(Q.__webglFramebuffer,L,C,s.COLOR_ATTACHMENT0,ae,0);M(C)?y(ae):C.mipmaps.length>0&&s.texParameteri(ae,s.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),t.unbindTexture()}L.depthBuffer&&pt(L)}function X(L){let C=L.textures;for(let Q=0,ge=C.length;Q<ge;Q++){let he=C[Q];if(M(he)&&he.mipmapsAutoUpdate===!0){let Ie=w(L),Ue=n.get(he).__webglTexture;t.bindTexture(Ie,Ue),y(Ie),t.unbindTexture()}}}let Vt=[];function xt(L){if(L.samples>0){if(Pe(L)===!1){let C=L.textures,Q=L.width,ge=L.height,he=s.COLOR_BUFFER_BIT,Ie=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ue=n.get(L),ae=C.length>1;if(ae)for(let ze=0;ze<C.length;ze++)t.bindFramebuffer(s.FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ze,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Ue.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ze,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ue.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ue.__webglFramebuffer);for(let ze=0;ze<C.length;ze++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(he|=s.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(he|=s.STENCIL_BUFFER_BIT)),ae){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Ue.__webglColorRenderbuffer[ze]);let Ye=n.get(C[ze]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Ye,0)}s.blitFramebuffer(0,0,Q,ge,0,0,Q,ge,he,s.NEAREST),l===!0&&(Vt.length=0,Vt.push(s.COLOR_ATTACHMENT0+ze),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&Vt.push(Ie),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Vt))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ae)for(let ze=0;ze<C.length;ze++){t.bindFramebuffer(s.FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ze,s.RENDERBUFFER,Ue.__webglColorRenderbuffer[ze]);let Ye=n.get(C[ze]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Ue.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ze,s.TEXTURE_2D,Ye,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ue.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&l){let C=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[C])}}}function Nt(L){return Math.min(i.maxSamples,L.samples)}function Pe(L){let C=n.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function Yt(L){let C=a.render.frame;h.get(L)!==C&&(h.set(L,C),L.update())}function Ze(L,C){let Q=L.colorSpace,ge=L.format,he=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||Q!==Na&&Q!==Mi&&(It.getTransfer(Q)===kt?(ge!==_i||he!==Fn)&&dt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ht("WebGLTextures: Unsupported texture color space:",Q)),C}function nt(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=Me,this.resetTextureUnits=V,this.getTextureUnits=J,this.setTextureUnits=te,this.setTexture2D=me,this.setTexture2DArray=G,this.setTexture3D=Y,this.setTextureCube=K,this.rebindTextures=yt,this.setupRenderTarget=Je,this.updateRenderTargetMipmap=X,this.updateMultisampleRenderTarget=xt,this.setupDepthRenderbuffer=pt,this.setupFrameBufferTexture=Ae,this.useMultisampledRTT=Pe,this.dispose=q}function l1(s,e){function t(n,i=Mi){let r,a=It.getTransfer(i);if(n===Fn)return s.UNSIGNED_BYTE;if(n===wc)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Tc)return s.UNSIGNED_SHORT_5_5_5_1;if(n===ku)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Fu)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===Nu)return s.BYTE;if(n===Uu)return s.SHORT;if(n===Qr)return s.UNSIGNED_SHORT;if(n===Sc)return s.INT;if(n===yi)return s.UNSIGNED_INT;if(n===Pn)return s.FLOAT;if(n===bn)return s.HALF_FLOAT;if(n===Ou)return s.ALPHA;if(n===Bu)return s.RGB;if(n===_i)return s.RGBA;if(n===Li)return s.DEPTH_COMPONENT;if(n===Bi)return s.DEPTH_STENCIL;if(n===ea)return s.RED;if(n===Ac)return s.RED_INTEGER;if(n===Ps)return s.RG;if(n===Ec)return s.RG_INTEGER;if(n===Cc)return s.RGBA_INTEGER;if(n===_o||n===Mo||n===So||n===wo)if(a===kt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===_o)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Mo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===So)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===wo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===_o)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Mo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===So)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===wo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Rc||n===Ic||n===Pc||n===zc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Rc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ic)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Pc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===zc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Lc||n===Dc||n===Nc||n===Uc||n===kc||n===To||n===Fc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Lc||n===Dc)return a===kt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Nc)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Uc)return r.COMPRESSED_R11_EAC;if(n===kc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===To)return r.COMPRESSED_RG11_EAC;if(n===Fc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Oc||n===Bc||n===Gc||n===Vc||n===Hc||n===Wc||n===Xc||n===qc||n===$c||n===Yc||n===Zc||n===Jc||n===Kc||n===jc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Oc)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Bc)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Gc)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Vc)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Hc)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Wc)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Xc)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===qc)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===$c)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Yc)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Zc)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Jc)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Kc)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===jc)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Qc||n===eh||n===th)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Qc)return a===kt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===eh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===th)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===nh||n===ih||n===Ao||n===sh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===nh)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ih)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ao)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===sh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ar?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}var c1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,h1=`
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

}`,cd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Xa(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new hn({vertexShader:c1,fragmentShader:h1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ne(new an(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},hd=class extends Di{constructor(e,t){super();let n=this,i=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,p=null,x=typeof XRWebGLBinding<"u",m=new cd,g={},v=t.getContextAttributes(),M=null,y=null,w=[],S=[],b=new fe,_=null,E=null,I=new Cn;I.viewport=new Ht;let U=new Cn;U.viewport=new Ht;let B=[I,U],k=new yc,O=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let me=w[Z];return me===void 0&&(me=new Br,w[Z]=me),me.getTargetRaySpace()},this.getControllerGrip=function(Z){let me=w[Z];return me===void 0&&(me=new Br,w[Z]=me),me.getGripSpace()},this.getHand=function(Z){let me=w[Z];return me===void 0&&(me=new Br,w[Z]=me),me.getHandSpace()};function A(Z){let me=S.indexOf(Z.inputSource);if(me===-1)return;let G=w[me];G!==void 0&&(G.update(Z.inputSource,Z.frame,c||a),G.dispatchEvent({type:Z.type,data:Z.inputSource}))}function T(){i.removeEventListener("select",A),i.removeEventListener("selectstart",A),i.removeEventListener("selectend",A),i.removeEventListener("squeeze",A),i.removeEventListener("squeezestart",A),i.removeEventListener("squeezeend",A),i.removeEventListener("end",T),i.removeEventListener("inputsourceschange",z);for(let Z=0;Z<w.length;Z++){let me=S[Z];me!==null&&(S[Z]=null,w[Z].disconnect(me))}O=null,q=null,m.reset();for(let Z in g)delete g[Z];if(e.setRenderTarget(M),f=null,u=null,d=null,i=null,y=null,Me.stop(),n.isPresenting=!1,e.setPixelRatio(_),e.setSize(b.width,b.height,!1),E!==null){let Z=E.camera;Z.fov=E.fov,Z.zoom=E.zoom,Z.updateProjectionMatrix(),E=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&dt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,n.isPresenting===!0&&dt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(i,t)),d},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(Z){if(i=Z,i!==null){if(M=e.getRenderTarget(),i.addEventListener("select",A),i.addEventListener("selectstart",A),i.addEventListener("selectend",A),i.addEventListener("squeeze",A),i.addEventListener("squeezestart",A),i.addEventListener("squeezeend",A),i.addEventListener("end",T),i.addEventListener("inputsourceschange",z),v.xrCompatible!==!0&&await t.makeXRCompatible(),_=e.getPixelRatio(),e.getSize(b),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let G=null,Y=null,K=null;v.depth&&(K=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,G=v.stencil?Bi:Li,Y=v.stencil?ar:yi);let se={colorFormat:t.RGBA8,depthFormat:K,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(se),i.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),y=new ln(u.textureWidth,u.textureHeight,{format:_i,type:Fn,depthTexture:new vi(u.textureWidth,u.textureHeight,Y,void 0,void 0,void 0,void 0,void 0,void 0,G),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let G={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,t,G),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new ln(f.framebufferWidth,f.framebufferHeight,{format:_i,type:Fn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),Me.setContext(i),Me.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function z(Z){for(let me=0;me<Z.removed.length;me++){let G=Z.removed[me],Y=S.indexOf(G);Y>=0&&(S[Y]=null,w[Y].disconnect(G))}for(let me=0;me<Z.added.length;me++){let G=Z.added[me],Y=S.indexOf(G);if(Y===-1){for(let se=0;se<w.length;se++)if(se>=S.length){S.push(G),Y=se;break}else if(S[se]===null){S[se]=G,Y=se;break}if(Y===-1)break}let K=w[Y];K&&K.connect(G)}}function N(Z,me){me===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(me.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(i===null)return;let me=Z.near,G=Z.far;m.texture!==null&&(m.depthNear>0&&(me=m.depthNear),m.depthFar>0&&(G=m.depthFar)),k.near=U.near=I.near=me,k.far=U.far=I.far=G,(O!==k.near||q!==k.far)&&(i.updateRenderState({depthNear:k.near,depthFar:k.far}),O=k.near,q=k.far),k.layers.mask=Z.layers.mask|6,I.layers.mask=k.layers.mask&-5,U.layers.mask=k.layers.mask&-3;let Y=Z.parent,K=k.cameras;N(k,Y);for(let se=0;se<K.length;se++)N(K[se],Y);k.projectionMatrix.copy(I.projectionMatrix),k.projectionMatrixInverse.copy(I.projectionMatrixInverse),E===null&&Z.isPerspectiveCamera&&(E={camera:Z,fov:Z.fov,zoom:Z.zoom}),V(Z,k,Y)};function V(Z,me,G){G===null?Z.matrix.copy(me.matrixWorld):(Z.matrix.copy(G.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(me.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(me.projectionMatrix),Z.projectionMatrixInverse.copy(me.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=qs*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(Z){l=Z,u!==null&&(u.fixedFoveation=Z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Z)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(k)},this.getCameraTexture=function(Z){return g[Z]};let J=null;function te(Z,me){if(h=me.getViewerPose(c||a),p=me,h!==null){let G=h.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let Y=!1;G.length!==k.cameras.length&&(k.cameras.length=0,Y=!0);for(let le=0;le<G.length;le++){let be=G[le],Ce=null;if(f!==null)Ce=f.getViewport(be);else{let we=d.getViewSubImage(u,be);Ce=we.viewport,le===0&&(e.setRenderTargetTextures(y,we.colorTexture,we.depthStencilTexture),e.setRenderTarget(y))}let ie=B[le];ie===void 0&&(ie=new Cn,ie.layers.enable(le),ie.viewport=new Ht,B[le]=ie),ie.matrix.fromArray(be.transform.matrix),ie.matrix.decompose(ie.position,ie.quaternion,ie.scale),ie.projectionMatrix.fromArray(be.projectionMatrix),ie.projectionMatrixInverse.copy(ie.projectionMatrix).invert(),ie.viewport.set(Ce.x,Ce.y,Ce.width,Ce.height),le===0&&(k.matrix.copy(ie.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),Y===!0&&k.cameras.push(ie)}let K=i.enabledFeatures;if(K&&K.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){d=n.getBinding();let le=d.getDepthInformation(G[0]);le&&le.isValid&&le.texture&&m.init(le,i.renderState)}if(K&&K.includes("camera-access")&&x){e.state.unbindTexture(),d=n.getBinding();for(let le=0;le<G.length;le++){let be=G[le].camera;if(be){let Ce=g[be];Ce||(Ce=new Xa,g[be]=Ce);let ie=d.getCameraImage(be);Ce.sourceTexture=ie}}}}for(let G=0;G<w.length;G++){let Y=S[G],K=w[G];Y!==null&&K!==void 0&&K.update(Y,me,c||a)}J&&J(Z,me),me.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:me}),p=null}let Me=new Bp;Me.setAnimationLoop(te),this.setAnimationLoop=function(Z){J=Z},this.dispose=function(){}}},u1=new _t,Jp=new gt;Jp.set(-1,0,0,0,1,0,0,0,1);function d1(s,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Ju(s)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function i(m,g,v,M,y){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),d(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),u(m,g),g.isMeshPhysicalMaterial&&f(m,g,y)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),x(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,v,M):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===_n&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===_n&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let v=e.get(g),M=v.envMap,y=v.envMapRotation;M&&(m.envMap.value=M,m.envMapRotation.value.setFromMatrix4(u1.makeRotationFromEuler(y)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Jp),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,v,M){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*v,m.scale.value=M*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function d(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function u(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,v){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===_n&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let v=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function f1(s,e,t,n){let i={},r={};function a(v,M){let y=M.program;n.uniformBlockBinding(v,y,i[v.id])}function o(v,M){let y=i[v.id];y===void 0&&(p(v),y=l(v),i[v.id]=y,v.addEventListener("dispose",m));let w=M.program;n.updateUBOMapping(v,w);let S=e.render.frame;r[v.id]!==S&&(c(v),r[v.id]=S)}function l(v){let M=s.createBuffer(),y=v.__size,w=v.usage;return s.bindBuffer(s.UNIFORM_BUFFER,M),s.bufferData(s.UNIFORM_BUFFER,y,w),s.bindBuffer(s.UNIFORM_BUFFER,null),M}function c(v){let M=i[v.id],y=v.uniforms,w=v.__cache;s.bindBuffer(s.UNIFORM_BUFFER,M);for(let S=0,b=y.length;S<b;S++){let _=y[S];if(Array.isArray(_))for(let E=0,I=_.length;E<I;E++)h(_[E],S,E,w);else h(_,S,0,w)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(v,M,y,w){if(u(v,M,y,w)===!0){let S=v.__offset,b=v.value;if(Array.isArray(b)){let _=0;for(let E=0;E<b.length;E++){let I=b[E],U=x(I,!0);d(I,v.__data,_),_+=U.storage/Float32Array.BYTES_PER_ELEMENT}}else d(b,v.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,S,v.__data)}}function d(v,M,y){typeof v=="number"||typeof v=="boolean"?M[y]=v:v.isMatrix3?(M[y]=v.elements[0],M[y+1]=v.elements[1],M[y+2]=v.elements[2],M[y+3]=0,M[y+4]=v.elements[3],M[y+5]=v.elements[4],M[y+6]=v.elements[5],M[y+7]=0,M[y+8]=v.elements[6],M[y+9]=v.elements[7],M[y+10]=v.elements[8],M[y+11]=0):ArrayBuffer.isView(v)?M.set(v.subarray(0,M.length-y),y):v.toArray(M,y)}function u(v,M,y,w){let S=v.value,b=M+"_"+y;if(Array.isArray(S)){w[b]===void 0&&(w[b]=[]);let _=w[b],E=!1;for(let I=0;I<S.length;I++)f(S[I],_,I)===!0&&(E=!0);return E}return f(S,w,b)}function f(v,M,y){if(M[y]===void 0)return typeof v=="number"||typeof v=="boolean"?M[y]=v:ArrayBuffer.isView(v)?M[y]=v.slice():M[y]=v.clone(),!0;{let w=M[y];if(typeof v=="number"||typeof v=="boolean"){if(w!==v)return M[y]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(w.equals(v)===!1)return w.copy(v),!0}}return!1}function p(v){let M=v.uniforms,y=0,w=16;for(let b=0,_=M.length;b<_;b++){let E=Array.isArray(M[b])?M[b]:[M[b]];for(let I=0,U=E.length;I<U;I++){let B=E[I],k=Array.isArray(B.value)?B.value:[B.value],O=Array.isArray(M[b])||Array.isArray(B.value),q=y;for(let T=0,z=k.length;T<z;T++){let N=k[T],V=x(N,O),J=y%w,te=J%V.boundary,Me=J+te;y+=te,Me!==0&&w-Me<V.storage&&(y+=w-Me),T===0&&(q=y),y+=V.storage}let A=B.type==="int"?Int32Array:B.type==="uint"?Uint32Array:Float32Array;B.__data=new A((y-q)/Float32Array.BYTES_PER_ELEMENT),B.__offset=q}}let S=y%w;return S>0&&(y+=w-S),v.__size=y,v.__cache={},this}function x(v,M){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=16,y.storage=48):v.isMatrix4?(y.boundary=16,y.storage=64):v.isTexture?dt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(y.boundary=16,y.storage=v.byteLength):dt("WebGLRenderer: Unsupported uniform value type.",v),M===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function m(v){let M=v.target;M.removeEventListener("dispose",m),s.deleteBuffer(i[M.id]),delete i[M.id],delete r[M.id]}function g(){for(let v in i)s.deleteBuffer(i[v]);i={},r={}}return{bind:a,update:o,dispose:g}}var p1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Vi=null;function m1(){return Vi===null&&(Vi=new Js(p1,16,16,Ps,bn),Vi.name="DFG_LUT",Vi.minFilter=Rn,Vi.magFilter=Rn,Vi.wrapS=ai,Vi.wrapT=ai,Vi.generateMipmaps=!1,Vi.needsUpdate=!0),Vi}var hh=class{constructor(e={}){let{canvas:t=op(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=Fn}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let x=f,m=new Set([Cc,Ec,Ac]),g=new Set([Fn,yi,Qr,ar,wc,Tc]),v=new Uint32Array(4),M=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,S=null,b=[],_=[],E=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Oi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,U=!1,B=null,k=null,O=null,q=null;this._outputColorSpace=En;let A=0,T=0,z=null,N=-1,V=null,J=new Ht,te=new Ht,Me=null,Z=new Le(0),me=0,G=t.width,Y=t.height,K=1,se=null,de=null,le=new Ht(0,0,G,Y),be=new Ht(0,0,G,Y),Ce=!1,ie=new Ts,we=new nc,Se=!1,De=!1,Ae=new _t,ot=new F,Xe=new Ht,pt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},yt=!1;function Je(){return z===null?K:1}let X=n;function Vt(R,$){return t.getContext(R,$)}let xt,Nt,Pe,Yt,Ze,nt,L,C,Q,ge,he,Ie,Ue,ae,oe,ze,Ye,H,re,ve,Re,Ee,ke;try{let R={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",ut,!1),t.addEventListener("webglcontextrestored",Qe,!1),t.addEventListener("webglcontextcreationerror",Be,!1),X===null){let $="webgl2";if(X=Vt($,R),X===null)throw Vt($)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ct()}catch(R){throw t.removeEventListener("webglcontextlost",ut,!1),t.removeEventListener("webglcontextrestored",Qe,!1),t.removeEventListener("webglcontextcreationerror",Be,!1),ht("WebGLRenderer: "+R.message),R}function ct(){xt=new Av(X),xt.init(),Re=new l1(X,xt),Nt=new mv(X,xt,e,Re),Pe=new a1(X,xt),Nt.reversedDepthBuffer&&u&&Pe.buffers.depth.setReversed(!0),k=X.createFramebuffer(),O=X.createFramebuffer(),q=X.createFramebuffer(),Yt=new Rv(X),Ze=new qy,nt=new o1(X,xt,Pe,Ze,Nt,Re,Yt),L=new Tv(I),C=new Cg(X),Ee=new fv(X,C),Q=new Ev(X,C,Yt,Ee),ge=new Pv(X,Q,C,Ee,Yt),H=new Iv(X,Nt,nt),oe=new gv(Ze),he=new Xy(I,L,xt,Nt,Ee,oe),Ie=new d1(I,Ze),Ue=new Yy,ae=new e1(xt),Ye=new dv(I,L,Pe,ge,p,l),ze=new r1(I,ge,Nt),ke=new f1(X,Yt,Nt,Pe),re=new pv(X,xt,Yt),ve=new Cv(X,xt,Yt),Yt.programs=he.programs,I.capabilities=Nt,I.extensions=xt,I.properties=Ze,I.renderLists=Ue,I.shadowMap=ze,I.state=Pe,I.info=Yt}x!==Fn&&(E=new Lv(x,t.width,t.height,o,i,r));let _e=new hd(I,X);this.xr=_e,this.getContext=function(){return X},this.getContextAttributes=function(){return X.getContextAttributes()},this.forceContextLoss=function(){let R=xt.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=xt.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return K},this.setPixelRatio=function(R){R===void 0||R===K||(K=R,this.setSize(G,Y,!1))},this.getSize=function(R){return R.set(G,Y)},this.setSize=function(R,$,ne=!0){if(_e.isPresenting){dt("WebGLRenderer: Can't change size while VR device is presenting.");return}G=R,Y=$,t.width=Math.floor(R*K),t.height=Math.floor($*K),ne===!0&&(t.style.width=R+"px",t.style.height=$+"px"),E!==null&&E.setSize(t.width,t.height),this.setViewport(0,0,R,$)},this.getDrawingBufferSize=function(R){return R.set(G*K,Y*K).floor()},this.setDrawingBufferSize=function(R,$,ne){G=R,Y=$,K=ne,t.width=Math.floor(R*ne),t.height=Math.floor($*ne),E!==null&&E.setSize(t.width,t.height),this.setViewport(0,0,R,$)},this.setEffects=function(R){if(x===Fn){ht("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let $=0;$<R.length;$++)if(R[$].isOutputPass===!0){dt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}E.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(J)},this.getViewport=function(R){return R.copy(le)},this.setViewport=function(R,$,ne,j){R.isVector4?le.set(R.x,R.y,R.z,R.w):le.set(R,$,ne,j),Pe.viewport(J.copy(le).multiplyScalar(Je()).round())},this.getScissor=function(R){return R.copy(be)},this.setScissor=function(R,$,ne,j){R.isVector4?be.set(R.x,R.y,R.z,R.w):be.set(R,$,ne,j),Pe.scissor(te.copy(be).multiplyScalar(Je()).round())},this.getScissorTest=function(){return Ce},this.setScissorTest=function(R){Pe.setScissorTest(Ce=R)},this.setOpaqueSort=function(R){se=R},this.setTransparentSort=function(R){de=R},this.getClearColor=function(R){return R.copy(Ye.getClearColor())},this.setClearColor=function(){Ye.setClearColor(...arguments)},this.getClearAlpha=function(){return Ye.getClearAlpha()},this.setClearAlpha=function(){Ye.setClearAlpha(...arguments)},this.clear=function(R=!0,$=!0,ne=!0){let j=0;if(R){let ee=!1;if(z!==null){let Fe=z.texture.format;ee=m.has(Fe)}if(ee){let Fe=z.texture.type,Ke=g.has(Fe),Oe=Ye.getClearColor(),We=Ye.getClearAlpha(),it=Oe.r,ft=Oe.g,zt=Oe.b;Ke?(v[0]=it,v[1]=ft,v[2]=zt,v[3]=We,X.clearBufferuiv(X.COLOR,0,v)):(M[0]=it,M[1]=ft,M[2]=zt,M[3]=We,X.clearBufferiv(X.COLOR,0,M))}else j|=X.COLOR_BUFFER_BIT}$&&(j|=X.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ne&&(j|=X.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),j!==0&&X.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),B=R},this.dispose=function(){t.removeEventListener("webglcontextlost",ut,!1),t.removeEventListener("webglcontextrestored",Qe,!1),t.removeEventListener("webglcontextcreationerror",Be,!1),E!==null&&E.dispose(),Ye.dispose(),Ue.dispose(),ae.dispose(),nt.dispose(),Ze.dispose(),L.dispose(),ge.dispose(),Q.dispose(),Ee.dispose(),ke.dispose(),he.dispose(),_e.dispose(),_e.removeEventListener("sessionstart",fr),_e.removeEventListener("sessionend",ma),Yi.stop()};function ut(R){R.preventDefault(),Fa("WebGLRenderer: Context Lost."),U=!0}function Qe(){Fa("WebGLRenderer: Context Restored."),U=!1;let R=Yt.autoReset,$=ze.enabled,ne=ze.autoUpdate,j=ze.needsUpdate,ee=ze.type;ct(),Yt.autoReset=R,ze.enabled=$,ze.autoUpdate=ne,ze.needsUpdate=j,ze.type=ee}function Be(R){ht("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function bt(R){let $=R.target;$.removeEventListener("dispose",bt),pn($)}function pn(R){Yn(R),Ze.remove(R)}function Yn(R){let $=Ze.get(R).programs;$!==void 0&&($.forEach(function(ne){he.releaseProgram(ne)}),(R.isShaderMaterial||R.isNodeMaterial)&&he.releaseShaderCache(R))}this.renderBufferDirect=function(R,$,ne,j,ee,Fe){$===null&&($=pt);let Ke=ee.isMesh&&ee.matrixWorld.determinantAffine()<0,Oe=pe(R,$,ne,j,ee);Pe.setMaterial(j,Ke);let We=ne.index,it=1;if(j.wireframe===!0){if(We=Q.getWireframeAttribute(ne),We===void 0)return;it=2}let ft=ne.drawRange,zt=ne.attributes.position,tt=ft.start*it,Rt=(ft.start+ft.count)*it;Fe!==null&&(tt=Math.max(tt,Fe.start*it),Rt=Math.min(Rt,(Fe.start+Fe.count)*it)),We!==null?(tt=Math.max(tt,0),Rt=Math.min(Rt,We.count)):zt!=null&&(tt=Math.max(tt,0),Rt=Math.min(Rt,zt.count));let mn=Rt-tt;if(mn<0||mn===1/0)return;Ee.setup(ee,j,Oe,ne,We);let en,Zt=re;if(We!==null&&(en=C.get(We),Zt=ve,Zt.setIndex(en)),ee.isMesh)j.wireframe===!0?(Pe.setLineWidth(j.wireframeLinewidth*Je()),Zt.setMode(X.LINES)):Zt.setMode(X.TRIANGLES);else if(ee.isLine){let Dn=j.linewidth;Dn===void 0&&(Dn=1),Pe.setLineWidth(Dn*Je()),ee.isLineSegments?Zt.setMode(X.LINES):ee.isLineLoop?Zt.setMode(X.LINE_LOOP):Zt.setMode(X.LINE_STRIP)}else ee.isPoints?Zt.setMode(X.POINTS):ee.isSprite&&Zt.setMode(X.TRIANGLES);if(ee.isBatchedMesh)if(xt.get("WEBGL_multi_draw"))Zt.renderMultiDraw(ee._multiDrawStarts,ee._multiDrawCounts,ee._multiDrawCount);else{let Dn=ee._multiDrawStarts,je=ee._multiDrawCounts,Bn=ee._multiDrawCount,Bt=We?C.get(We).bytesPerElement:1,Ns=Ze.get(j).currentProgram.getUniforms();for(let Nn=0;Nn<Bn;Nn++)Ns.setValue(X,"_gl_DrawID",Nn),Zt.render(Dn[Nn]/Bt,je[Nn])}else if(ee.isInstancedMesh)Zt.renderInstances(tt,mn,ee.count);else if(ne.isInstancedBufferGeometry){let Dn=ne._maxInstanceCount!==void 0?ne._maxInstanceCount:1/0,je=Math.min(ne.instanceCount,Dn);Zt.renderInstances(tt,mn,je)}else Zt.render(tt,mn)};function Yo(R,$,ne,j){B!==null&&R.isNodeMaterial&&B.setObject(j,R),Se===!0&&oe.setState(R,ne,!1),R.transparent===!0&&R.side===Wt&&R.forceSinglePass===!1?(R.side=_n,R.needsUpdate=!0,He(R,$,j),R.side=Rs,R.needsUpdate=!0,He(R,$,j),R.side=Wt):He(R,$,j)}this.compile=function(R,$,ne=null){ne===null&&(ne=R),B!==null&&B.renderStart(R,$,ne),S=ae.get(ne),S.init($),_.push(S),ne.traverseVisible(function(ee){ee.isLight&&ee.layers.test($.layers)&&(S.pushLight(ee),ee.castShadow&&S.pushShadow(ee))}),R!==ne&&R.traverseVisible(function(ee){ee.isLight&&ee.layers.test($.layers)&&(S.pushLight(ee),ee.castShadow&&S.pushShadow(ee))}),S.setupLights(),B!==null&&B.updateLights(S.state.lightsArray),De=this.localClippingEnabled,Se=oe.init(this.clippingPlanes,De),Se===!0&&oe.setGlobalState(this.clippingPlanes,$),B!==null&&ze.render(S.state.shadowsArray,ne,$);let j=new Set;return R.traverse(function(ee){if(!(ee.isMesh||ee.isPoints||ee.isLine||ee.isSprite))return;let Fe=ee.material;if(Fe)if(Array.isArray(Fe))for(let Ke=0;Ke<Fe.length;Ke++){let Oe=Fe[Ke];Yo(Oe,ne,$,ee),j.add(Oe)}else Yo(Fe,ne,$,ee),j.add(Fe)}),S=_.pop(),B!==null&&B.renderEnd(),j},this.compileAsync=function(R,$,ne=null){let j=this.compile(R,$,ne);return new Promise(ee=>{function Fe(){if(j.forEach(function(Ke){let We=Ze.get(Ke).currentProgram;(We===void 0||We.isReady())&&j.delete(Ke)}),j.size===0){ee(R);return}setTimeout(Fe,10)}xt.get("KHR_parallel_shader_compile")!==null?Fe():setTimeout(Fe,10)})};let fa=null;function pa(R){fa&&fa(R)}function fr(){Yi.stop()}function ma(){Yi.start()}let Yi=new Bp;Yi.setAnimationLoop(pa),typeof self<"u"&&Yi.setContext(self),this.setAnimationLoop=function(R){fa=R,_e.setAnimationLoop(R),R===null?Yi.stop():Yi.start()},_e.addEventListener("sessionstart",fr),_e.addEventListener("sessionend",ma),this.render=function(R,$){if($!==void 0&&$.isCamera!==!0){ht("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;B!==null&&B.renderStart(R,$);let ne=_e.enabled===!0&&_e.isPresenting===!0,j=E!==null&&(z===null||ne)&&E.begin(I,z);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),$.parent===null&&$.matrixWorldAutoUpdate===!0&&$.updateMatrixWorld(),_e.enabled===!0&&_e.isPresenting===!0&&(E===null||E.isCompositing()===!1)&&(_e.cameraAutoUpdate===!0&&_e.updateCamera($),$=_e.getCamera()),R.isScene===!0&&R.onBeforeRender(I,R,$,z),S=ae.get(R,_.length),S.init($),S.state.textureUnits=nt.getTextureUnits(),_.push(S),Ae.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),$.isArrayCamera?we.setFromArrayCamera($):ie.setFromProjectionMatrix(Ae,oi,$.reversedDepth),De=this.localClippingEnabled,Se=oe.init(this.clippingPlanes,De),w=Ue.get(R,b.length),w.init(),b.push(w),this.info.render.frame++,_e.enabled===!0&&_e.isPresenting===!0){let Ke=I.xr.getDepthSensingMesh();Ke!==null&&pr(Ke,$,-1/0,I.sortObjects)}pr(R,$,0,I.sortObjects),w.finish(),B!==null&&B.updateLights(S.state.lightsArray),I.sortObjects===!0&&w.sort(se,de),yt=_e.enabled===!1||_e.isPresenting===!1||_e.hasDepthSensing()===!1,yt&&Ye.addToRenderList(w,R),this.info.autoReset===!0&&this.info.reset(),Se===!0&&oe.beginShadows();let ee=S.state.shadowsArray;if(ze.render(ee,R,$),Se===!0&&oe.endShadows(),(j&&E.hasRenderPass())===!1){let Ke=w.opaque,Oe=w.transmissive;if(S.setupLights(),$.isArrayCamera){let We=$.cameras;if(Oe.length>0)for(let it=0,ft=We.length;it<ft;it++){let zt=We[it];P(Ke,Oe,R,zt)}yt&&Ye.render(R);for(let it=0,ft=We.length;it<ft;it++){let zt=We[it];ga(w,R,zt,zt.viewport)}}else Oe.length>0&&P(Ke,Oe,R,$),yt&&Ye.render(R),ga(w,R,$)}z!==null&&T===0&&(nt.updateMultisampleRenderTarget(z),nt.updateRenderTargetMipmap(z)),j&&E.end(I),R.isScene===!0&&R.onAfterRender(I,R,$),Ee.resetDefaultState(),N=-1,V=null,_.pop(),_.length>0?(S=_[_.length-1],nt.setTextureUnits(S.state.textureUnits),Se===!0&&oe.setGlobalState(I.clippingPlanes,S.state.camera)):S=null,b.pop(),b.length>0?w=b[b.length-1]:w=null,B!==null&&B.renderEnd()};function pr(R,$,ne,j){if(R.visible===!1)return;if(R.layers.test($.layers)){if(R.isGroup)ne=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update($);else if(R.isLight)S.pushLight(R),R.castShadow&&S.pushShadow(R);else if(R.isSprite){let Ke=$.isArrayCamera?we:ie;if(!R.frustumCulled||R.intersectsFrustum(Ke)){j&&Xe.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Ae);let Oe=ge.update(R),We=R.material;We.visible&&w.push(R,Oe,We,ne,Xe.z,null,$)}}else if(R.isMesh||R.isLine||R.isPoints){let Ke=$.isArrayCamera?we:ie;if(!R.frustumCulled||R.intersectsFrustum(Ke)){let Oe=ge.update(R),We=R.material;if(j&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Xe.copy(R.boundingSphere.center)):(Oe.boundingSphere===null&&Oe.computeBoundingSphere(),Xe.copy(Oe.boundingSphere.center)),Xe.applyMatrix4(R.matrixWorld).applyMatrix4(Ae)),Array.isArray(We)){let it=Oe.groups;for(let ft=0,zt=it.length;ft<zt;ft++){let tt=it[ft],Rt=We[tt.materialIndex];Rt&&Rt.visible&&w.push(R,Oe,Rt,ne,Xe.z,tt,$)}}else We.visible&&w.push(R,Oe,We,ne,Xe.z,null,$)}}}let Fe=R.children;for(let Ke=0,Oe=Fe.length;Ke<Oe;Ke++)pr(Fe[Ke],$,ne,j)}function ga(R,$,ne,j){let{opaque:ee,transmissive:Fe,transparent:Ke}=R;S.setupLightsView(ne),Se===!0&&oe.setGlobalState(I.clippingPlanes,ne),j&&Pe.viewport(J.copy(j)),ee.length>0&&W(ee,$,ne),Fe.length>0&&W(Fe,$,ne),Ke.length>0&&W(Ke,$,ne),Pe.buffers.depth.setTest(!0),Pe.buffers.depth.setMask(!0),Pe.buffers.color.setMask(!0),Pe.setPolygonOffset(!1)}function P(R,$,ne,j){if((ne.isScene===!0?ne.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[j.id]===void 0){let tt=xt.has("EXT_color_buffer_half_float")||xt.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[j.id]=new ln(1,1,{generateMipmaps:!0,type:tt?bn:Fn,minFilter:hs,samples:Math.max(4,Nt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:It.workingColorSpace})}let Fe=S.state.transmissionRenderTarget[j.id],Ke=j.viewport||J;Fe.setSize(Ke.z*I.transmissionResolutionScale,Ke.w*I.transmissionResolutionScale);let Oe=I.getRenderTarget(),We=I.getActiveCubeFace(),it=I.getActiveMipmapLevel();I.setRenderTarget(Fe),I.getClearColor(Z),me=I.getClearAlpha(),me<1&&I.setClearColor(16777215,.5),I.clear(),yt&&Ye.render(ne);let ft=I.toneMapping;I.toneMapping=Oi;let zt=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),S.setupLightsView(j),Se===!0&&oe.setGlobalState(I.clippingPlanes,j),W(R,ne,j),nt.updateMultisampleRenderTarget(Fe),nt.updateRenderTargetMipmap(Fe),xt.has("WEBGL_multisampled_render_to_texture")===!1){let tt=!1;for(let Rt=0,mn=$.length;Rt<mn;Rt++){let en=$[Rt],{object:Zt,geometry:Dn,material:je,group:Bn}=en;if(je.side===Wt&&Zt.layers.test(j.layers)){let Bt=je.side;je.side=_n,je.needsUpdate=!0,xe(Zt,ne,j,Dn,je,Bn),je.side=Bt,je.needsUpdate=!0,tt=!0}}tt===!0&&(nt.updateMultisampleRenderTarget(Fe),nt.updateRenderTargetMipmap(Fe))}I.setRenderTarget(Oe,We,it),I.setClearColor(Z,me),zt!==void 0&&(j.viewport=zt),I.toneMapping=ft}function W(R,$,ne){let j=$.isScene===!0?$.overrideMaterial:null;for(let ee=0,Fe=R.length;ee<Fe;ee++){let Ke=R[ee],{object:Oe,geometry:We,group:it}=Ke,ft=Ke.material;ft.allowOverride===!0&&j!==null&&(ft=j),Oe.layers.test(ne.layers)&&xe(Oe,$,ne,We,ft,it)}}function xe(R,$,ne,j,ee,Fe){B!==null&&ee.isNodeMaterial&&B.setObject(R,ee),R.onBeforeRender(I,$,ne,j,ee,Fe),R.modelViewMatrix.multiplyMatrices(ne.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),ee.onBeforeRender(I,$,ne,j,R,Fe),ee.transparent===!0&&ee.side===Wt&&ee.forceSinglePass===!1?(ee.side=_n,ee.needsUpdate=!0,I.renderBufferDirect(ne,$,j,ee,R,Fe),ee.side=Rs,ee.needsUpdate=!0,I.renderBufferDirect(ne,$,j,ee,R,Fe),ee.side=Wt):I.renderBufferDirect(ne,$,j,ee,R,Fe),R.onAfterRender(I,$,ne,j,ee,Fe)}function ce(R){let $=0;for(let ne of R)ne.texture!==null&&$++;return $}function He(R,$,ne){$.isScene!==!0&&($=pt);let j=Ze.get(R),ee=S.state.lights,Fe=S.state.shadowsArray,Ke=ee.state.version,Oe=he.getParameters(R,ee.state,Fe,$,ne,S.state.lightProbeGridArray),We=he.getProgramCacheKey(Oe),it=j.programs;j.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?$.environment:null,j.fog=$.fog;let ft=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;j.envMap=L.get(R.envMap||j.environment,ft),j.envMapRotation=j.environment!==null&&R.envMap===null?$.environmentRotation:R.envMapRotation,it===void 0&&(R.addEventListener("dispose",bt),it=new Map,j.programs=it,j.programVariants=new Map);let zt=it.get(We);if(zt!==void 0){if(j.currentProgram===zt&&j.lightsStateVersion===Ke)return Xt(R,Oe),zt}else Oe.uniforms=he.getUniforms(R),B!==null&&R.isNodeMaterial&&B.build(R,ne,Oe),R.onBeforeCompile(Oe,I),zt=he.acquireProgram(Oe,We),it.set(We,zt),j.uniforms=Oe.uniforms;let tt=j.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(tt.clippingPlanes=oe.uniform),Xt(R,Oe),j.needsLights=on(R),j.lightsStateVersion=Ke,j.needsLights&&(tt.ambientLightColor.value=ee.state.ambient,tt.sunLights.value=ee.state.sun,tt.sunLightShadows.value=ee.state.sunShadow,tt.directionalLights.value=ee.state.directional,tt.directionalLightShadows.value=ee.state.directionalShadow,tt.spotLights.value=ee.state.spot,tt.spotLightShadows.value=ee.state.spotShadow,tt.rectAreaLights.value=ee.state.rectArea,tt.ltc_1.value=ee.state.rectAreaLTC1,tt.ltc_2.value=ee.state.rectAreaLTC2,tt.pointLights.value=ee.state.point,tt.pointLightShadows.value=ee.state.pointShadow,tt.hemisphereLights.value=ee.state.hemi,tt.sunShadowMatrix.value=ee.state.sunShadowMatrix,tt.sunShadowCascade.value=ee.state.sunShadowCascade,tt.directionalShadowMatrix.value=ee.state.directionalShadowMatrix,tt.spotLightMatrix.value=ee.state.spotLightMatrix,tt.spotLightMap.value=ee.state.spotLightMap,tt.pointShadowMatrix.value=ee.state.pointShadowMatrix),j.numLightProbeGrids=ce(S.state.lightProbeGridArray),j.currentProgram=zt,j.uniformsList=null,zt}function mt(R,$,ne,j,ee){let Fe=Ze.get(R),Ke=Fe.currentProgram.id+","+j+","+ee,Oe=Fe.programVariants.get(Ke);return Oe===void 0?(Oe=He(R,$,ne),Fe.programVariants.set(Ke,Oe)):(Fe.currentProgram=Oe,Fe.uniformsList=null,Fe.outputColorSpace=j,Fe.toneMapping=ee),Oe}function St(R){if(R.uniformsList===null){let $=R.currentProgram.getUniforms();R.uniformsList=ta.seqWithValue($.seq,R.uniforms)}return R.uniformsList}function Xt(R,$){let ne=Ze.get(R);ne.outputColorSpace=$.outputColorSpace,ne.batching=$.batching,ne.batchingColor=$.batchingColor,ne.instancing=$.instancing,ne.instancingColor=$.instancingColor,ne.instancingMorph=$.instancingMorph,ne.skinning=$.skinning,ne.morphTargets=$.morphTargets,ne.morphNormals=$.morphNormals,ne.morphColors=$.morphColors,ne.morphTargetsCount=$.morphTargetsCount,ne.numClippingPlanes=$.numClippingPlanes,ne.numIntersection=$.numClipIntersection,ne.vertexAlphas=$.vertexAlphas,ne.vertexTangents=$.vertexTangents,ne.toneMapping=$.toneMapping}function pe(R,$,ne,j,ee){$.isScene!==!0&&($=pt),nt.resetTextureUnits();let Fe=$.fog,Ke=j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial?$.environment:null,Oe=z===null?I.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:It.workingColorSpace,We=j.isMeshStandardMaterial||j.isMeshLambertMaterial&&!j.envMap||j.isMeshPhongMaterial&&!j.envMap,it=L.get(j.envMap||Ke,We),ft=j.vertexColors===!0&&!!ne.attributes.color&&ne.attributes.color.itemSize===4,zt=!!ne.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),tt=!!ne.morphAttributes.position,Rt=!!ne.morphAttributes.normal,mn=!!ne.morphAttributes.color,en=Oi;j.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(en=I.toneMapping);let Zt=ne.morphAttributes.position||ne.morphAttributes.normal||ne.morphAttributes.color,Dn=Zt!==void 0?Zt.length:0,je=Ze.get(j),Bn=S.state.lights;if(Se===!0&&(De===!0||R!==V)){let tn=R===V&&j.id===N;oe.setState(j,R,tn)}let Bt=!1,Ns=!1;j.version===je.__version?je.needsLights&&je.lightsStateVersion!==Bn.state.version||ee.isBatchedMesh&&je.batching===!1||!ee.isBatchedMesh&&je.batching===!0||ee.isBatchedMesh&&je.batchingColor===!0&&ee._colorsTexture===null||ee.isBatchedMesh&&je.batchingColor===!1&&ee._colorsTexture!==null||ee.isInstancedMesh&&je.instancing===!1||!ee.isInstancedMesh&&je.instancing===!0||ee.isSkinnedMesh&&je.skinning===!1||!ee.isSkinnedMesh&&je.skinning===!0||ee.isInstancedMesh&&je.instancingColor===!0&&ee.instanceColor===null||ee.isInstancedMesh&&je.instancingColor===!1&&ee.instanceColor!==null||ee.isInstancedMesh&&je.instancingMorph===!0&&ee.morphTexture===null||ee.isInstancedMesh&&je.instancingMorph===!1&&ee.morphTexture!==null||je.envMap!==it||j.fog===!0&&je.fog!==Fe||je.numClippingPlanes!==void 0&&(je.numClippingPlanes!==oe.numPlanes||je.numIntersection!==oe.numIntersection)||je.vertexAlphas!==ft||je.vertexTangents!==zt||je.morphTargets!==tt||je.morphNormals!==Rt||je.morphColors!==mn||je.morphTargetsCount!==Dn||je.numLightProbeGrids!==ce(S.state.lightProbeGridArray)?Bt=!0:(je.outputColorSpace!==Oe||je.toneMapping!==en)&&(Ns=!0):(Bt=!0,je.__version=j.version);let Nn=je.currentProgram;(Bt===!0||Ns===!0)&&(Nn=Ns===!0?mt(j,$,ee,Oe,en):He(j,$,ee),B&&j.isNodeMaterial&&B.onUpdateProgram(j,Nn,je));let Zo=!1,xs=!1,Us=!1,Ut=Nn.getUniforms(),wn=je.uniforms;if(Pe.useProgram(Nn.program)&&(Zo=!0,xs=!0,Us=!0),j.id!==N&&(N=j.id,xs=!0),Zo||V!==R){Pe.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),Ut.setValue(X,"projectionMatrix",R.projectionMatrix),Ut.setValue(X,"viewMatrix",R.matrixWorldInverse);let vn=Ut.map.cameraPosition;vn!==void 0&&vn.setValue(X,ot.setFromMatrixPosition(R.matrixWorld)),Nt.logarithmicDepthBuffer&&Ut.setValue(X,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&Ut.setValue(X,"isOrthographic",R.isOrthographicCamera===!0),V!==R&&(V=R,xs=!0,Us=!0)}if(je.needsLights&&(Bn.state.sunShadowMap.length>0&&Ut.setValue(X,"sunShadowMap",Bn.state.sunShadowMap,nt),Bn.state.directionalShadowMap.length>0&&Ut.setValue(X,"directionalShadowMap",Bn.state.directionalShadowMap,nt),Bn.state.spotShadowMap.length>0&&Ut.setValue(X,"spotShadowMap",Bn.state.spotShadowMap,nt),Bn.state.pointShadowMap.length>0&&Ut.setValue(X,"pointShadowMap",Bn.state.pointShadowMap,nt)),ee.isSkinnedMesh){Ut.setOptional(X,ee,"bindMatrix"),Ut.setOptional(X,ee,"bindMatrixInverse");let tn=ee.skeleton;tn&&(tn.boneTexture===null&&tn.computeBoneTexture(),Ut.setValue(X,"boneTexture",tn.boneTexture,nt))}ee.isBatchedMesh&&(Ut.setOptional(X,ee,"batchingTexture"),Ut.setValue(X,"batchingTexture",ee._matricesTexture,nt),Ut.setOptional(X,ee,"batchingIdTexture"),Ut.setValue(X,"batchingIdTexture",ee._indirectTexture,nt),Ut.setOptional(X,ee,"batchingColorTexture"),ee._colorsTexture!==null&&Ut.setValue(X,"batchingColorTexture",ee._colorsTexture,nt));let fi=ne.morphAttributes;if((fi.position!==void 0||fi.normal!==void 0||fi.color!==void 0)&&H.update(ee,ne,Nn),(xs||je.receiveShadow!==ee.receiveShadow)&&(je.receiveShadow=ee.receiveShadow,Ut.setValue(X,"receiveShadow",ee.receiveShadow)),(j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial)&&j.envMap===null&&$.environment!==null&&(wn.envMapIntensity.value=$.environmentIntensity),wn.dfgLUT!==void 0&&(wn.dfgLUT.value=m1()),xs){if(Ut.setValue(X,"toneMappingExposure",I.toneMappingExposure),je.needsLights&&vt(wn,Us),Fe&&j.fog===!0&&Ie.refreshFogUniforms(wn,Fe),Ie.refreshMaterialUniforms(wn,j,K,Y,S.state.transmissionRenderTarget[R.id]),je.needsLights&&je.numLightProbeGrids>0){let tn=y,vn=0;for(let Ai of S.state.lightProbeGridArray)Ai.texture!==null&&(tn.textures[vn]=Ai.texture,tn.min[vn]=Ai.boundingBox.min,tn.max[vn]=Ai.boundingBox.max,tn.resolution[vn]=Ai.resolution,tn.intensity[vn]=Ai.intensity,vn++);for(let Ai in tn)tn[Ai].length=vn;wn.probesSH.value=tn.textures,wn.probesMin.value=tn.min,wn.probesMax.value=tn.max,wn.probesResolution.value=tn.resolution,wn.probesIntensity.value=tn.intensity}ta.upload(X,St(je),wn,nt)}if(j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(ta.upload(X,St(je),wn,nt),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&Ut.setValue(X,"center",ee.center),Ut.setValue(X,"modelViewMatrix",ee.modelViewMatrix),Ut.setValue(X,"normalMatrix",ee.normalMatrix),Ut.setValue(X,"modelMatrix",ee.matrixWorld),j.uniformsGroups!==void 0){let tn=j.uniformsGroups;for(let vn=0,Ai=tn.length;vn<Ai;vn++){let Cd=tn[vn];ke.update(Cd,Nn),ke.bind(Cd,Nn)}}return Nn}function vt(R,$){R.ambientLightColor.needsUpdate=$,R.sunLights.needsUpdate=$,R.sunLightShadows.needsUpdate=$,R.directionalLights.needsUpdate=$,R.directionalLightShadows.needsUpdate=$,R.pointLights.needsUpdate=$,R.pointLightShadows.needsUpdate=$,R.spotLights.needsUpdate=$,R.spotLightShadows.needsUpdate=$,R.rectAreaLights.needsUpdate=$,R.hemisphereLights.needsUpdate=$}function on(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return z},this.setRenderTargetTextures=function(R,$,ne){let j=Ze.get(R);j.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,j.__autoAllocateDepthBuffer===!1&&(j.__useRenderToTexture=!1),Ze.get(R.texture).__webglTexture=$,Ze.get(R.depthTexture).__webglTexture=j.__autoAllocateDepthBuffer?void 0:ne,j.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,$){let ne=Ze.get(R);ne.__webglFramebuffer=$,ne.__useDefaultFramebuffer=$===void 0},this.setRenderTarget=function(R,$=0,ne=0){z=R,A=$,T=ne;let j=null,ee=!1,Fe=!1;if(R){let Oe=Ze.get(R);if(Oe.__useDefaultFramebuffer!==void 0){Pe.bindFramebuffer(X.FRAMEBUFFER,Oe.__webglFramebuffer),J.copy(R.viewport),te.copy(R.scissor),Me=R.scissorTest,Pe.viewport(J),Pe.scissor(te),Pe.setScissorTest(Me),N=-1;return}else if(Oe.__webglFramebuffer===void 0)nt.setupRenderTarget(R);else if(Oe.__hasExternalTextures)nt.rebindTextures(R,Ze.get(R.texture).__webglTexture,Ze.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let ft=R.depthTexture;if(Oe.__boundDepthTexture!==ft){if(ft!==null&&Ze.has(ft)&&(R.width!==ft.image.width||R.height!==ft.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");nt.setupDepthRenderbuffer(R)}}let We=R.texture;(We.isData3DTexture||We.isDataArrayTexture||We.isCompressedArrayTexture)&&(Fe=!0);let it=Ze.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(it[$])?j=it[$][ne]:j=it[$],ee=!0):R.samples>0&&nt.useMultisampledRTT(R)===!1?j=Ze.get(R).__webglMultisampledFramebuffer:Array.isArray(it)?j=it[ne]:j=it,J.copy(R.viewport),te.copy(R.scissor),Me=R.scissorTest}else J.copy(le).multiplyScalar(K).round(),te.copy(be).multiplyScalar(K).round(),Me=Ce;if(ne!==0&&(j=k),Pe.bindFramebuffer(X.FRAMEBUFFER,j)&&Pe.drawBuffers(R,j),Pe.viewport(J),Pe.scissor(te),Pe.setScissorTest(Me),ee){let Oe=Ze.get(R.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_CUBE_MAP_POSITIVE_X+$,Oe.__webglTexture,ne)}else if(Fe){let Oe=$;for(let We=0;We<R.textures.length;We++){let it=Ze.get(R.textures[We]);X.framebufferTextureLayer(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0+We,it.__webglTexture,ne,Oe)}}else if(R!==null&&ne!==0){let Oe=Ze.get(R.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,Oe.__webglTexture,ne)}N=-1};function gn(R){let $=Ze.get(R);return($.__readFormat!==R.format||$.__readType!==R.type)&&($.__readFormat=R.format,$.__readType=R.type,$.__formatReadable=Nt.textureFormatReadable(R.format),$.__typeReadable=Nt.textureTypeReadable(R.type)),$}this.readRenderTargetPixels=function(R,$,ne,j,ee,Fe,Ke,Oe=0){if(!(R&&R.isWebGLRenderTarget)){ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let We=Ze.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ke!==void 0&&(We=We[Ke]),Array.isArray(We)&&(We=We[0]),We){let it=Pe.getBoundFramebuffer(X.READ_FRAMEBUFFER);Pe.bindFramebuffer(X.READ_FRAMEBUFFER,We);try{let ft=R.textures[Oe],zt=ft.format,tt=ft.type;R.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+Oe);let Rt=gn(ft);if(Rt.__formatReadable===!1){ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Rt.__typeReadable===!1){ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}$>=0&&$<=R.width-j&&ne>=0&&ne<=R.height-ee&&X.readPixels($,ne,j,ee,Re.convert(zt),Re.convert(tt),Fe)}finally{Pe.bindFramebuffer(X.READ_FRAMEBUFFER,it)}}},this.readRenderTargetPixelsAsync=async function(R,$,ne,j,ee,Fe,Ke,Oe=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let We=Ze.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ke!==void 0&&(We=We[Ke]),Array.isArray(We)&&(We=We[0]),We)if($>=0&&$<=R.width-j&&ne>=0&&ne<=R.height-ee){let it=Pe.getBoundFramebuffer(X.READ_FRAMEBUFFER);Pe.bindFramebuffer(X.READ_FRAMEBUFFER,We);let ft=R.textures[Oe],zt=ft.format,tt=ft.type;R.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+Oe);let Rt=gn(ft);if(Rt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Rt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let mn=X.createBuffer();X.bindBuffer(X.PIXEL_PACK_BUFFER,mn),X.bufferData(X.PIXEL_PACK_BUFFER,Fe.byteLength,X.STREAM_READ),X.readPixels($,ne,j,ee,Re.convert(zt),Re.convert(tt),0),X.bindBuffer(X.PIXEL_PACK_BUFFER,null),Pe.bindFramebuffer(X.READ_FRAMEBUFFER,it);let en=X.fenceSync(X.SYNC_GPU_COMMANDS_COMPLETE,0);return X.flush(),await cp(X,en,4),X.bindBuffer(X.PIXEL_PACK_BUFFER,mn),X.getBufferSubData(X.PIXEL_PACK_BUFFER,0,Fe),X.bindBuffer(X.PIXEL_PACK_BUFFER,null),X.deleteBuffer(mn),X.deleteSync(en),Fe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,$=null,ne=0){let j=Math.pow(2,-ne),ee=Math.floor(R.image.width*j),Fe=Math.floor(R.image.height*j),Ke=$!==null?$.x:0,Oe=$!==null?$.y:0;nt.setTexture2D(R,0),Pe.activeTexture(X.TEXTURE0),X.copyTexSubImage2D(X.TEXTURE_2D,ne,0,0,Ke,Oe,ee,Fe),Pe.unbindTexture()},this.copyTextureToTexture=function(R,$,ne=null,j=null,ee=0,Fe=0){let Ke,Oe,We,it,ft,zt,tt,Rt,mn,en=R.isCompressedTexture?R.mipmaps[Fe]:R.image;if(ne!==null)Ke=ne.max.x-ne.min.x,Oe=ne.max.y-ne.min.y,We=ne.isBox3?ne.max.z-ne.min.z:1,it=ne.min.x,ft=ne.min.y,zt=ne.isBox3?ne.min.z:0;else{let Ut=Math.pow(2,-ee);Ke=Math.floor(R.width*Ut),Oe=Math.floor(R.height*Ut),R.isDataArrayTexture?We=en.depth:R.isData3DTexture?We=Math.floor(en.depth*Ut):We=1,it=0,ft=0,zt=0}j!==null?(tt=j.x,Rt=j.y,mn=j.z):(tt=0,Rt=0,mn=0);let Zt=Re.convert($.format),Dn=Re.convert($.type),je;$.isData3DTexture?(nt.setTexture3D($,0),je=X.TEXTURE_3D):$.isDataArrayTexture||$.isCompressedArrayTexture?(nt.setTexture2DArray($,0),je=X.TEXTURE_2D_ARRAY):(nt.setTexture2D($,0),je=X.TEXTURE_2D),Pe.activeTexture(X.TEXTURE0),Pe.pixelStorei(X.UNPACK_FLIP_Y_WEBGL,$.flipY),Pe.pixelStorei(X.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),Pe.pixelStorei(X.UNPACK_ALIGNMENT,$.unpackAlignment);let Bn=Pe.getParameter(X.UNPACK_ROW_LENGTH),Bt=Pe.getParameter(X.UNPACK_IMAGE_HEIGHT),Ns=Pe.getParameter(X.UNPACK_SKIP_PIXELS),Nn=Pe.getParameter(X.UNPACK_SKIP_ROWS),Zo=Pe.getParameter(X.UNPACK_SKIP_IMAGES);Pe.pixelStorei(X.UNPACK_ROW_LENGTH,en.width),Pe.pixelStorei(X.UNPACK_IMAGE_HEIGHT,en.height),Pe.pixelStorei(X.UNPACK_SKIP_PIXELS,it),Pe.pixelStorei(X.UNPACK_SKIP_ROWS,ft),Pe.pixelStorei(X.UNPACK_SKIP_IMAGES,zt);let xs=R.isDataArrayTexture||R.isData3DTexture,Us=$.isDataArrayTexture||$.isData3DTexture;if(R.isDepthTexture){let Ut=Ze.get(R),wn=Ze.get($),fi=Ze.get(Ut.__renderTarget),tn=Ze.get(wn.__renderTarget);Pe.bindFramebuffer(X.READ_FRAMEBUFFER,fi.__webglFramebuffer),Pe.bindFramebuffer(X.DRAW_FRAMEBUFFER,tn.__webglFramebuffer);for(let vn=0;vn<We;vn++)xs&&(X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,Ze.get(R).__webglTexture,ee,zt+vn),X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,Ze.get($).__webglTexture,Fe,mn+vn)),X.blitFramebuffer(it,ft,it+Ke,ft+Oe,tt,Rt,tt+Ke,Rt+Oe,X.DEPTH_BUFFER_BIT,X.NEAREST);Pe.bindFramebuffer(X.READ_FRAMEBUFFER,null),Pe.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else if(ee!==0||R.isRenderTargetTexture||Ze.has(R)){let Ut=Ze.get(R),wn=Ze.get($);Pe.bindFramebuffer(X.READ_FRAMEBUFFER,O),Pe.bindFramebuffer(X.DRAW_FRAMEBUFFER,q);for(let fi=0;fi<We;fi++)xs?X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,Ut.__webglTexture,ee,zt+fi):X.framebufferTexture2D(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,Ut.__webglTexture,ee),Us?X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,wn.__webglTexture,Fe,mn+fi):X.framebufferTexture2D(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,wn.__webglTexture,Fe),ee!==0?X.blitFramebuffer(it,ft,it+Ke,ft+Oe,tt,Rt,tt+Ke,Rt+Oe,X.COLOR_BUFFER_BIT,X.NEAREST):Us?X.copyTexSubImage3D(je,Fe,tt,Rt,mn+fi,it,ft,Ke,Oe):X.copyTexSubImage2D(je,Fe,tt,Rt,it,ft,Ke,Oe);Pe.bindFramebuffer(X.READ_FRAMEBUFFER,null),Pe.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else Us?R.isDataTexture||R.isData3DTexture?X.texSubImage3D(je,Fe,tt,Rt,mn,Ke,Oe,We,Zt,Dn,en.data):$.isCompressedArrayTexture?X.compressedTexSubImage3D(je,Fe,tt,Rt,mn,en.width,en.height,We,Zt,en.data):X.texSubImage3D(je,Fe,tt,Rt,mn,Ke,Oe,We,Zt,Dn,en):R.isDataTexture?X.texSubImage2D(X.TEXTURE_2D,Fe,tt,Rt,Ke,Oe,Zt,Dn,en.data):R.isCompressedTexture?X.compressedTexSubImage2D(X.TEXTURE_2D,Fe,tt,Rt,en.width,en.height,Zt,en.data):X.texSubImage2D(X.TEXTURE_2D,Fe,tt,Rt,Ke,Oe,Zt,Dn,en);Pe.pixelStorei(X.UNPACK_ROW_LENGTH,Bn),Pe.pixelStorei(X.UNPACK_IMAGE_HEIGHT,Bt),Pe.pixelStorei(X.UNPACK_SKIP_PIXELS,Ns),Pe.pixelStorei(X.UNPACK_SKIP_ROWS,Nn),Pe.pixelStorei(X.UNPACK_SKIP_IMAGES,Zo),Fe===0&&$.generateMipmaps===!0&&$.mipmapsAutoUpdate===!0&&X.generateMipmap(je),Pe.unbindTexture()},this.initRenderTarget=function(R){Ze.get(R).__webglFramebuffer===void 0&&nt.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?nt.setTextureCube(R,0):R.isData3DTexture?nt.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?nt.setTexture2DArray(R,0):nt.setTexture2D(R,0),Pe.unbindTexture()},this.resetState=function(){A=0,T=0,z=null,Pe.reset(),Ee.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return oi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=It._getDrawingBufferColorSpace(e),t.unpackColorSpace=It._getUnpackColorSpace()}};var zo=new F;function ci(s,e,t,n,i,r){let a=2*Math.PI*i/4,o=Math.max(r-2*i,0),l=Math.PI/4;zo.copy(e),zo[n]=0,zo.normalize();let c=.5*a/(a+o),h=1-zo.angleTo(s)/l;return Math.sign(zo[t])===1?h*c:o/(a+o)+c+c*(1-h)}var fh=class s extends wt{constructor(e=1,t=1,n=1,i=2,r=.1){let a=i*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:i,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new F,c=new F,h=new F(e,t,n).divideScalar(2).subScalar(r),d=this.attributes.position.array,u=this.attributes.normal.array,f=this.attributes.uv.array,p=d.length/6,x=new F,m=.5/a;for(let g=0,v=0;g<d.length;g+=3,v+=2)switch(l.fromArray(d,g),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),d[g+0]=h.x*Math.sign(l.x)+c.x*r,d[g+1]=h.y*Math.sign(l.y)+c.y*r,d[g+2]=h.z*Math.sign(l.z)+c.z*r,u[g+0]=c.x,u[g+1]=c.y,u[g+2]=c.z,Math.floor(g/p)){case 0:x.set(1,0,0),f[v+0]=ci(x,c,"z","y",r,n),f[v+1]=1-ci(x,c,"y","z",r,t);break;case 1:x.set(-1,0,0),f[v+0]=1-ci(x,c,"z","y",r,n),f[v+1]=1-ci(x,c,"y","z",r,t);break;case 2:x.set(0,1,0),f[v+0]=1-ci(x,c,"x","z",r,e),f[v+1]=ci(x,c,"z","x",r,n);break;case 3:x.set(0,-1,0),f[v+0]=1-ci(x,c,"x","z",r,e),f[v+1]=1-ci(x,c,"z","x",r,n);break;case 4:x.set(0,0,1),f[v+0]=1-ci(x,c,"x","y",r,e),f[v+1]=1-ci(x,c,"y","x",r,t);break;case 5:x.set(0,0,-1),f[v+0]=ci(x,c,"x","y",r,e),f[v+1]=1-ci(x,c,"y","x",r,t);break}}static fromJSON(e){return new s(e.width,e.height,e.depth,e.segments,e.radius)}};function hi(s,e=!1){let t=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},a={},o=s[0].morphTargetsRelative,l=new Gt;l.morphTargetsRelative=o;let c=0;for(let h=0;h<s.length;++h){let d=s[h],u=0,f=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in d.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(d.attributes[p]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in d.morphAttributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[p].length!==s[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(d.morphAttributes[p]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let p;if(t)p=d.index.count;else if(d.attributes.position!==void 0)p=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(t){let h=0,d=[];for(let u=0;u<s.length;++u){let f=s[u].index;for(let p=0;p<f.count;++p)d.push(f.getX(p)+h);h+=s[u].attributes.position.count}l.setIndex(d)}for(let h in r){let d=Kp(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(let h in a){let d=a[h][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<d;++u){let f=[];for(let x=0;x<a[h].length;++x)f.push(a[h][x][u]);let p=Kp(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function Kp(s){let e,t,n,i=-1,r=0;for(let c=0;c<s.length;++c){let h=s[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let d=h.isInterleavedBufferAttribute?Pn:h.gpuType;if(i===-1&&(i=d),i!==d)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let a=new e(r),o=new $t(a,t,n),l=0;for(let c=0;c<s.length;++c){let h=s[c];if(h.isInterleavedBufferAttribute){let d=l/t;for(let u=0,f=h.count;u<f;u++)for(let p=0;p<t;p++){let x=h.getComponent(u,p);o.setComponent(u+d,p,x)}}else a.set(h.array,l);l+=h.count*t}return i!==void 0&&(o.gpuType=i),o}var em=new Float64Array(1),jp=new Int32Array(em.buffer);function tm(s,e=1e-4){e=Math.max(e,Number.EPSILON);let t=s.getIndex(),n=Object.values(s.attributes),i=0;for(let S of n)i+=S.itemSize;let r=n.length>0?n[0].count:0,a=t?t.count:r,o=e*.5,l=Math.pow(10,Math.log10(1/e)),c=o*l,h=new Float64Array(r*i),d=0;for(let S of n){let b=S.itemSize;for(let _=0;_<r;_++)for(let E=0;E<b;E++){let I=Math.trunc(S.getComponent(_,E)*l+c)+0;h[_*i+d+E]=I===I?I:.5}d+=b}let u=1;for(;u<r*2;)u<<=1;let f=u-1,p=new Uint32Array(u).fill(4294967295),x=new Uint32Array(r).fill(4294967295),m=new Uint32Array(r),g=new Uint32Array(a),v=0;for(let S=0;S<a;S++){let b=t?t.getX(S):S,_=x[b];if(_===4294967295){let E=b*i,I=-2128831035;for(let B=0;B<i;B++)em[0]=h[E+B],I^=jp[0]^jp[1],I=Math.imul(I,2654435761),I^=I>>>16;I=Math.imul(I,2246822507),I^=I>>>13,I=Math.imul(I,3266489909),I^=I>>>16;let U=I&f;for(;;){let B=p[U];if(B===4294967295){m[v]=b,_=v++,p[U]=b;break}let k=B*i,O=!0;for(let q=0;q<i;q++)if(h[k+q]!==h[E+q]){O=!1;break}if(O){_=x[B];break}U=U+1&f}x[b]=_}g[S]=_}let M=m.subarray(0,v),y=new Map,w=s.clone();for(let S in s.attributes)w.setAttribute(S,Qp(s.attributes[S],M,y));for(let S in s.morphAttributes)w.morphAttributes[S]=s.morphAttributes[S].map(b=>Qp(b,M,y));return w.setIndex(v>65535?new Zs(g.buffer,1):new Ys(g,1)),w}function Qp(s,e,t=new Map){let n=s.isInterleavedBufferAttribute,i=n?s.data:s,r=n?i.stride:s.itemSize,a=n?t.get(i):void 0;if(a===void 0){let l=new i.array.constructor(e.length*r);for(let c=0;c<e.length;c++)for(let h=0;h<r;h++)l[c*r+h]=i.array[e[c]*r+h];a=n?new i.constructor(l,r,i.meshPerAttribute):new s.constructor(l,s.itemSize,s.normalized,s.meshPerAttribute),a.setUsage(i.usage),n&&t.set(i,a)}let o=n?new s.constructor(a,s.itemSize,s.offset,s.normalized):a;return o.name=s.name,n||(o.gpuType=s.gpuType),o}var Et={real:!1,lite:!1},zs=new WeakMap;function Kt(s,e={}){let t=Et.lite&&!((zs.get(s)?.metalness??0)>.2||zs.get(s)?.varied);if(!Et.real||t){let{roughness:r,metalness:a,...o}=e;return new Vn({map:s,...o})}let n=zs.get(s),i=n?.bump&&n.varied?{roughness:1,metalness:1,roughnessMap:n.bump,metalnessMap:n.bump}:{roughness:n?.roughness??.85,metalness:n?.metalness??0};return new jn({map:s,...i,...n?.bump&&!Et.lite?{bumpMap:n.bump,bumpScale:n.bumpScale??1}:{},...e})}function ph(s,e,t=0){let n=s.attributes.position,i=new Float32Array(n.count*2),r=new F,a=new F,o=new F;for(let l=0;l<n.count;l+=3){r.fromBufferAttribute(n,l),a.fromBufferAttribute(n,l+1).sub(r),o.fromBufferAttribute(n,l+2).sub(r),a.cross(o);let c=Math.abs(a.x),h=Math.abs(a.y),d=Math.abs(a.z);for(let u=l;u<l+3;u++){let f=n.getX(u),p=n.getY(u),x=n.getZ(u);i[u*2]=(c>h&&c>d?x:f)*e+t,i[u*2+1]=(h>c&&h>d?x:p)*e+t*.7}}return s.setAttribute("uv",new $t(i,2)),s}function nm(s,e,t,n,i){let r=Math.min(s,e,t),a=new fh(s,e,t,r>.3&&Math.max(s,e,t)>.9?2:1,Math.min(.07,r*.3));return a.clearGroups(),ph(a.index?a.toNonIndexed():a,n,i)}var Lo=(s,e,t,n)=>(Pt(s*n+31,e*n+t*n*.7+17)+Pt(t*n+57,e*n-s*n*.6+91))/2-.5;function Do(s,e,t,n,i=9){let r=tm(new li(1,i).deleteAttribute("uv").deleteAttribute("normal")),a=r.attributes.position,o=new F,l=un(s),c=l()*50;for(let h=0;h<a.count;h++){o.fromBufferAttribute(a,h);let d=1-e,u=Math.max(Math.abs(o.x),Math.abs(o.y),Math.abs(o.z));o.multiplyScalar(d+e/u*.85);let f=t*(Pt(Math.floor(o.y*7+Lo(o.x,o.y,o.z,1.5)*3)*3.7+c,5)-.5),p=1+Lo(o.x+c,o.y,o.z,1.3)*.6+Lo(o.x,o.y+c,o.z,3.5)*.24+Lo(o.x,o.y,o.z+c,9)*.09;o.x*=p+f,o.z*=p+f,o.y*=1+Lo(o.x+c,3,o.z,1.6)*.4,a.setXYZ(h,o.x,o.y,o.z)}return r.computeVertexNormals(),ph(r.toNonIndexed(),n,l())}function ud(s,e,t,n){let i=s.attributes.position,r=s.attributes.normal,a=new F;for(let o=0;o<i.count;o++)a.set(i.getX(o)-e,i.getY(o)-t,i.getZ(o)-n).normalize(),a.y+=.5,a.normalize(),r.setXYZ(o,a.x,a.y,a.z);return s}var ra={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Hn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},g1=new nr(-1,1,1,-1,0,1),dd=class extends Gt{constructor(){super(),this.setAttribute("position",new lt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new lt([0,2,0,0,2,0],2))}},x1=new dd,Xi=class{constructor(e){this._mesh=new Ne(x1,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,g1)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var aa=class extends Hn{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof hn?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=ds.clone(e.uniforms),this.material=new hn({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Xi(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var No=class extends Hn{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let i=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),r.buffers.stencil.setFunc(i.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(i.EQUAL,1,4294967295),r.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),r.buffers.stencil.setLocked(!0)}},mh=class extends Hn{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var gh=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new fe);this._width=n.width,this._height=n.height,t=new ln(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:bn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new aa(ra),this.copyPass.material.blending=ls,this.timer=new ho}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let i=0,r=this.passes.length;i<r;i++){let a=this.passes[i];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}No!==void 0&&(a instanceof No?n=!0:a instanceof mh&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new fe);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,i)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var xh=class extends Hn{constructor(e,t,n=null,i=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Le}render(e,t,n){let i=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=i}};var im={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Le(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var oa=class s extends Hn{constructor(e,t=1,n,i){super(),this.strength=t,this.radius=n,this.threshold=i,this.resolution=e!==void 0?new fe(e.x,e.y):new fe(256,256),this.clearColor=new Le(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new ln(r,a,{type:bn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let d=new ln(r,a,{type:bn,depthBuffer:!1});d.texture.name="UnrealBloomPass.h"+h,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let u=new ln(r,a,{type:bn,depthBuffer:!1});u.texture.name="UnrealBloomPass.v"+h,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),r=Math.round(r/2),a=Math.round(a/2)}let o=im;this.highPassUniforms=ds.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new hn({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new fe(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new F(1,1,1),new F(1,1,1),new F(1,1,1),new F(1,1,1),new F(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=ds.clone(ra.uniforms),this.blendMaterial=new hn({uniforms:this.copyUniforms,vertexShader:ra.vertexShader,fragmentShader:ra.fragmentShader,premultipliedAlpha:!0,blending:Ft,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Le,this._oldClearAlpha=1,this._basic=new et,this._fsQuad=new Xi(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),i=Math.round(t/2);this.renderTargetBright.setSize(n,i);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,i),this.renderTargetsVertical[r].setSize(n,i),this.separableBlurMaterials[r].uniforms.invSize.value=new fe(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(e,t,n,i,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=s.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=s.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let a=0;a<e;a++)t.push(.39894*Math.exp(-.5*a*a/(n*n))/n);let i=[],r=[];for(let a=1;a<e;a+=2){let o=t[a],l=a+1<e?t[a+1]:0,c=o+l;i.push((a*o+(a+1)*l)/c),r.push(c)}return new hn({defines:{KERNEL_PAIRS:i.length},uniforms:{colorTexture:{value:null},invSize:{value:new fe(.5,.5)},direction:{value:new fe(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:i},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new hn({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};oa.BlurDirectionX=new fe(1,0);oa.BlurDirectionY=new fe(0,1);var Uo={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var bh=class extends Hn{constructor(){super(),this.isOutputPass=!0,this.uniforms=ds.clone(Uo.uniforms),this.material=new Yr({name:Uo.name,uniforms:this.uniforms,vertexShader:Uo.vertexShader,fragmentShader:Uo.fragmentShader}),this._fsQuad=new Xi(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},It.getTransfer(this._outputColorSpace)===kt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===uo?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===fo?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===po?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===rr?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===go?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===xo?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===mo&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var ps=(s,e,t)=>{let n=Math.imul(s+t*131,374761393)+Math.imul(e,668265263);return n=Math.imul(n^n>>>13,1274126177),((n^n>>>16)>>>0)/4294967296},sm=(s,e,t,n,i)=>{let r=s*t,a=e*n,o=Math.floor(r),l=Math.floor(a),c=r-o,h=a-l,d=c*c*(3-2*c),u=h*h*(3-2*h),f=(o%t+t)%t,p=(l%n+n)%n,x=(f+1)%t,m=(p+1)%n,g=ps(f,p,i),v=ps(x,p,i),M=ps(f,m,i),y=ps(x,m,i);return g+(v-g)*d+(M-g)*u+(g-v-M+y)*d*u},jt=(s,e,t,n,i,r=4)=>{let a=0,o=.5,l=0;for(let c=0;c<r;c++)a+=sm(s,e,t<<c,n<<c,i+c)*o,l+=o,o*=.5;return a/l},Wn=(s,e,t)=>{let n=Math.max(0,Math.min(1,(t-s)/(e-s)));return n*n*(3-2*n)},Xn=s=>[s>>16&255,s>>8&255,s&255],ui=(s,e,t)=>[s[0]+(e[0]-s[0])*t,s[1]+(e[1]-s[1])*t,s[2]+(e[2]-s[2])*t],di=(s,e)=>[s[0]*e,s[1]*e,s[2]*e],fs=(s,e)=>{let t=Math.max(0,Math.min(.9999,e))*(s.length-1),n=Math.floor(t);return ui(s[n],s[n+1],t-n)};function vh(s,e=!0){let t=new Ks(s);return t.wrapS=t.wrapT=zi,t.anisotropy=Et.lite?2:8,e&&(t.colorSpace=En),t}var yh=s=>{let e=document.createElement("canvas");return e.width=e.height=s,e};function Si(s,e,t){Et.lite&&s>128&&(s/=2);let n=yh(s),i=yh(s),r=n.getContext("2d"),a=i.getContext("2d"),o=r.createImageData(s,s),l=a.createImageData(s,s),c=!1;for(let d=0;d<s;d++)for(let u=0;u<s;u++){let f=e(u/s,d/s),p=(d*s+u)*4;o.data.set([f.c[0],f.c[1],f.c[2],f.a??255],p),f.r!==void 0&&(c=!0),l.data.set([(f.h??0)*255,(f.r??t.roughness)*255,(f.m??t.metalness??0)*255,255],p)}r.putImageData(o,0,0),a.putImageData(l,0,0);let h=vh(n);return zs.set(h,{roughness:t.roughness,metalness:t.metalness??0,bump:t.bump?vh(i,!1):void 0,bumpScale:t.bump,varied:c}),h}function ko(s,e,t,n=1){let i=yh(s),r=i.getContext("2d");t(r,un(n));let a=r.getImageData(0,0,s,s),o=Xn(e);for(let c=0;c<a.data.length;c+=4){let h=a.data[c+3]/255;if(h<.98)for(let d=0;d<3;d++)a.data[c+d]=a.data[c+d]*h+o[d]*(1-h)}r.putImageData(a,0,0);let l=vh(i);return zs.set(l,{roughness:.75,metalness:0}),l}var Fo=(s,e=1)=>`rgb(${s.map(t=>Math.min(255,t*e)|0).join()})`;function rm(){let s=(f,p,x,m=.35,g=.52)=>Si(512,(v,M)=>{let y=v*2%1,w=M*3%1,S=Math.min(y,1-y)/2,b=Math.min(w,1-w)/3,_=1-Wn(.0015,.004,Math.min(S,b)),E=Math.abs(v*12%1-.5)/12,I=Math.abs(b-.014),U=1-Wn(.003,.0055,Math.hypot(E,I)),B=jt(v,M,48,48,x+5,2),k=jt(v,M,40,4,x+9,3),O=jt(v,M,5,5,x+20,5),q=Wn(.66-p*.3,.8-p*.3,O*.72+k*.28+(_||U?.07:0)),A=Wn(.71,.74,jt(v,M,22,22,x+33,3)),T=di(f(v,M),.84+B*.18+k*.12);return T=ui(T,[112,104,94],A*.7),T=ui(T,fs([[52,28,17],[104,54,27],[138,78,40]],B*.6+k*.4),q),T=di(T,(1-_*.6+U*.15)*(.62+.38*Wn(.3,.62,jt(v,M,7,7,x+50,4)))),{c:T,h:.6-_*.6+U*.4-q*.16*B-A*.08,r:Math.min(1,Math.max(q*.95,g-.12+B*.22+k*.12-A*.12)),m:Math.max(m,A*.85)*(1-q)}},{roughness:g,metalness:m,bump:1.6}),e=(f,p,x)=>{let m=Xn(f),g=Xn(p);return(v,M)=>ui(m,g,Wn(.42,.58,jt(v,M,3,3,x,3)))},t=f=>{let p=[12032620,8217152,13678732,5916464].map(Xn);return(x,m)=>{let g=jt(x,m,3,3,f,3),v=jt(x,m,4,4,f+40,3),M=jt(x,m,5,5,f+80,3);return v>.57?p[1]:M>.6?p[3]:g>.55?p[2]:p[0]}},n=f=>{let p=[10631714,5917242,7304303,12610090,3955304,9208434,6957600,11569722].map(Xn);return(x,m)=>{let g=9,v=0;for(let M=-1;M<=1;M++)for(let y=-1;y<=1;y++){let w=Math.floor(x*6)+y,S=Math.floor(m*8)+M,b=(w+6)%6,_=(S+8)%8,E=Math.max(Math.abs(x*6-w-.2-ps(b,_,f)*.6),Math.abs(m*8-S-.2-ps(b,_,f+1)*.6));E<g&&(g=E,v=ps(b,_,f+2)*8|0)}return di(p[v],g>.52?.5:1)}},i=(f,p,x)=>{let m=f.map(Xn),g=[2899222,5006372,7637560].map(Xn);return Si(512,(v,M)=>{let y=jt(v,M,4,4,x+3,3)*.16,w=Math.abs(jt(v+y,M,14,3,x,4)-.5)*3.4,S=jt(v,M,40,20,x+7,3),b=Math.min(1,w*.8+S*.25),_=Wn(1-p-.08,1-p+.08,jt(v,M,4,4,x+13,5)+(1-b)*.08);return{c:ui(di(fs(m,b),.8+S*.35),di(fs(g,S),.75+b*.4),_),h:b*(1-_*.4)+_*S*.5}},{roughness:.95,bump:4})},r=Si(512,(f,p)=>{let x=jt(f,p,4,4,41,6),m=1-Wn(0,.035,Math.abs(jt(f+x*.1,p,5,5,47,4)-.5)),g=jt(f,p,60,60,49,2),v=Wn(.6,.66,jt(f,p,9,9,53,4)),M=di(fs([3421231,5921362,8420720].map(Xn),x*1.4-.2),.78+g*.4);return M=ui(M,[136,140,104],v*.3),{c:di(M,1-m*.16),h:x*.8+g*.2-m*.12}},{roughness:.92,bump:4}),a=(f,p,x)=>ko(256,f,(m,g)=>{let v=Xn(f),M=Xn(p);m.lineCap="round",m.strokeStyle="#3a2a1c",m.lineWidth=4,m.beginPath(),m.moveTo(128,0),m.lineTo(128,235),m.stroke();for(let y=4;y<236;y+=7)for(let w of[-1,1]){let S=(1-Math.abs(y/236-.35)*1.05)*112*(.8+g()*.3);for(let b=0;b<S;b+=3.2){let _=128+w*b,E=y+b*.55;m.strokeStyle=Fo(ui(v,M,g()*.7+b/S*.3)),m.lineWidth=1.5;for(let I of[-1,1])m.beginPath(),m.moveTo(_,E),m.lineTo(_+w*(4+g()*5),E+I*5+5+g()*4),m.stroke()}}},x),o=ko(256,3820060,(f,p)=>{for(let x=0;x<330;x++){let m=p()*6.28,g=Math.sqrt(p())*112,v=128+Math.cos(m)*g,M=128+Math.sin(m)*g;f.save(),f.translate(v,M),f.rotate(p()*6.28),f.fillStyle=Fo(fs([2504719,4875296,8361528].map(Xn),p())),f.beginPath(),f.ellipse(0,0,9+p()*5,4+p()*2,0,0,7),f.fill(),f.strokeStyle="#a0b46055",f.beginPath(),f.moveTo(-9,0),f.lineTo(9,0),f.stroke(),f.restore()}},5),l=ko(256,3491868,(f,p)=>{for(let x=0;x<62;x++){let m=30+p()*196,g=90+p()*150,v=(p()-.5)*90,M=3+p()*4,y=f.createLinearGradient(0,256,0,256-g);y.addColorStop(0,"#1e2a10"),y.addColorStop(1,Fo(fs([5929516,9083974,11577440].map(Xn),p()))),f.fillStyle=y,f.beginPath(),f.moveTo(m-M,256),f.quadraticCurveTo(m,256-g*.6,m+v,256-g),f.quadraticCurveTo(m+M,256-g*.55,m+M,256),f.fill()}},7),c=ko(256,2901016,(f,p)=>{f.strokeStyle="#5c5a2a",f.lineWidth=3,f.beginPath(),f.moveTo(128,256),f.lineTo(128,8),f.stroke();for(let x=238;x>8;x-=8){let m=1-x/256,g=116*Math.sin(Math.min(1,m*1.15+.12)*Math.PI)**.8;if(g>0)for(let v of[-1,1]){f.fillStyle=Fo(fs([1847312,3955746,7112248].map(Xn),m*.6+p()*.4),.6+m*.7);for(let M=0;M<g;M+=6){let y=5.5*(1-M/g)+1.5;f.beginPath(),f.ellipse(128+v*M,x-M*.32,4.4,y,v*.5,0,7),f.fill()}}}},9),h=f=>{let p=yh(128),x=p.getContext("2d"),m=x.createImageData(128,128);for(let g=0;g<128;g++)for(let v=0;v<128;v++)m.data.set([255,255,255,f(v/127,g/127)*255],(g*128+v)*4);return x.putImageData(m,0,0),vh(p)},d=f=>h((p,x)=>Math.max(0,1-Math.hypot(p-.5,x-.5)*2)**f),u=Si(512,(f,p)=>{let x=Math.floor(p*8),m=Math.min(p*8%1,1-p*8%1),g=jt(f+ps(x,1,3),p,5,90,61,3),v=1-Wn(.02,.06,m);return{c:di(fs([4862496,8018490,10254928].map(Xn),g*.8+ps(x,2,3)*.3),1-v*.7),h:.7+g*.3-v*.7}},{roughness:.85,bump:2});return{liveries:[{name:"\u6C99\u6F20\u8FF7\u5F69",a:s(t(2),.1,2),b:s(t(9),.12,5),leg:s(t(14),.2,7)},{name:"\u7D05\u6A58\u93FD\u7532",a:s(e(9056028,10503206,3),.42,3),b:s(e(5461562,4672050,6),.4,6),leg:s(e(9451807,8138267,8),.5,8)},{name:"\u5783\u573E\u62FC\u88DD",a:s(n(3),.32,13),b:s(n(11),.36,15),leg:s(n(19),.4,17)}],metal:s(e(5000267,5920594,12),.3,12,.7,.48),dark:Si(128,(f,p)=>({c:di([34,34,37],.8+jt(f,p,16,16,3,3)*.5)}),{roughness:.6,metalness:.5}),brass:s(e(11041848,9201200,14),.08,14,.8,.36),tyre:Si(256,(f,p)=>{let x=jt(f,p,30,30,6,3),m=Wn(.5,.7,jt(f,p,5,5,8,4));return{c:ui(di([30,29,28],.8+x*.5),[84,70,52],m*.55),h:x}},{roughness:.95,bump:1.5}),hub:Si(256,(f,p)=>{let x=f-.5,m=p-.5,g=Math.hypot(x,m)*2,v=Math.atan2(m,x),M=Math.cos(v*8),y=jt(f,p,20,20,7,3),w=g>.36&&g<.7&&M<.1,S=Math.abs(g-.27)<.035&&Math.cos(v*10)>.6,b=g>.84?[34,33,32]:g>.74?[132,126,116]:w?[18,17,16]:S?[150,144,132]:[96,92,86];return b=ui(b,[92,58,34],Wn(.5,.75,y)*.5),{c:di(b,.8+y*.4),h:w?0:g>.84?.5:S?1:.75}},{roughness:.55,metalness:.4,bump:2}),wood:u,glass:Si(64,(f,p)=>({c:ui([44,66,76],[92,122,130],Wn(.4,.6,f+p-.5))}),{roughness:.08,metalness:.6}),solar:Si(256,(f,p)=>{let x=f*6%1,m=p*6%1,g=Math.min(x,1-x,m,1-m)<.03,v=Math.abs(f*60%1-.5)>.44;return{c:g?[150,158,170]:ui(v?[38,62,118]:[16,34,82],[44,78,150],jt(f,p,6,6,4,2)*.6)}},{roughness:.62,metalness:.25}),hazard:Si(256,(f,p)=>{let x=(f+p)*4%1,m=jt(f,p,12,12,15,4),g=Wn(.56,.66,m);return{c:ui(x<.5?[196,146,38]:[34,32,29],[100,70,48],g),h:1-g}},{roughness:.6,metalness:.3,bump:.8}),pine:i([1840400,4864042,8021072],.3,21),moss:i([1972752,4208682,6182208],.62,25),leafA:a(1454110,4879428,31),leafB:o,stone:r,brick:r,grass:l,fern:c,glow:d(2.4),soft:d(2),shaft:h((f,p)=>Math.sin(f*Math.PI)**1.6*(.55+.45*sm(f,.5,9,1,4))*Math.min(1,p*4)*Math.min(1,(1-p)*2.6))}}var am=()=>ko(256,5913116,(s,e)=>{for(let t=0;t<26;t++){s.save(),s.translate(20+e()*216,20+e()*216),s.rotate(e()*6.28);let n=8+e()*8,i=4+e()*4;s.fillStyle=Fo(fs([3810324,8014370,11041338,6969908].map(Xn),e())),s.beginPath(),s.moveTo(-n,0),s.quadraticCurveTo(0,-i*1.5,n,0),s.quadraticCurveTo(0,i*1.5,-n,0),s.fill(),s.strokeStyle="#2a1a0c88",s.beginPath(),s.moveTo(-n,0),s.lineTo(n,0),s.stroke(),s.restore()}},21),om=()=>{let s=Si(512,(e,t)=>{let n=jt(e,t,8,8,71,6),i=jt(e,t,40,40,77,3),r=Wn(.6,.64,jt(e,t,26,18,79,2)),a=.5+(n-.5)*.9+(i-.5)*.7+r*.16;return{c:di([255,250,240],Math.max(.08,Math.min(1,a)))}},{roughness:1});return s.colorSpace=Mi,s};var Oo=[{x:0,z:82,mist:5221980,accent:16727962},{x:-40,z:2,mist:2069408,accent:6287615},{x:-24,z:-36,mist:3498208,accent:9422079},{x:8,z:-13,mist:7622876,accent:16743128},{x:38,z:12,mist:13666868,accent:16765018},{x:32,z:-52,mist:14177836,accent:16753978}];function pd(s){let e=[{x:Te.x,z:Te.z-14},s.gate];for(;e.length<6;){let i=r=>Math.min(...e.map(a=>Math.hypot(a.x-r.x,a.z-r.z)));e.push(s.camps.reduce((r,a)=>i(a)>i(r)?a:r))}let t=un(s.seed+5),n=e.slice(2).map(i=>({q:i,k:t()})).sort((i,r)=>i.k-r.k).map(i=>i.q);[e[0],...n,e[1]].forEach((i,r)=>{Oo[r].x=i.x,Oo[r].z=i.z,qn.uZone.value[r].set(i.x,i.z)})}function Mh(s,e,t,n=new Le){let i=0,r=new Le;n.setRGB(0,0,0);for(let a of Oo){let o=1/((s-a.x)**2+(e-a.z)**2+130)**2;i+=o,r.setHex(a[t]),n.r+=r.r*o,n.g+=r.g*o,n.b+=r.b*o}return n.multiplyScalar(1/i)}var lm=s=>Oo.map(e=>{let t=new Le(e.mist);if(s){let n=t.r*.25+t.g*.6+t.b*.15;t.lerp(new Le(n*.9,n,n*1.02),.42)}return t}),fd={pixel:lm(!1),real:lm(!0)},lr=720,_h=new Float32Array(lr),md=new Js(_h,lr,1,ea,Pn);md.wrapS=zi;var qn={uCamW:{value:new _t},uCar:{value:new Ht},uSight:{value:new Ht},uClear:{value:0},uTime:{value:0},uBlock:{value:md},uBehind:{value:null},uRes:{value:new fe(1,1)},uCloak:{value:0},uDread:{value:0},uZone:{value:Oo.map(s=>new fe(s.x,s.z))},uMist:{value:fd.pixel}},b1=null;function hm(s,e,t,n){qn.uCloak.value=s,qn.uBehind.value=e,qn.uRes.value.set(t,n)}function Bo(s){return s.onBeforeCompile=e=>{e.uniforms.uDread=qn.uDread,e.vertexShader=`uniform float uDread;
`+e.vertexShader.replace("#include <color_vertex>",`#include <color_vertex>
  { float ph = fract(sin(dot(floor(instanceMatrix[3].xz / 3.), vec2(12.99, 78.23))) * 43758.5) * .75; vColor *= 1. - .96 * smoothstep(ph, ph + .2, uDread); }`)},s}var v1=`
        if (uCloak > .001) {
          vec3 cn = normalize(normal); float px = uRes.y / 120.; vec2 cell = floor(gl_FragCoord.xy / px); float id = h2(cell), blink = h2(cell + floor(uTime * 5. + id * 7.) * 3.1);
          vec2 bend = cn.xy * .045 + (vec2(h2(floor(cell / 3.)), h2(floor(cell / 3.) + 9.)) - .5) * .03; // \u6BCF\u584A\u65B9\u683C\u6298\u5C04\u7684\u65B9\u5411\u5DEE\u4E00\u9EDE\uFF0C\u50CF\u62FC\u8D77\u4F86\u7684\u93E1\u9762
          vec3 seen = texture2D(uBehind, clamp(gl_FragCoord.xy / uRes + bend, .002, .998)).rgb; seen *= .8 + .4 * step(.5, h2(floor(cell / 2.) + 4.));
          float edge = pow(1. - abs(dot(cn, normalize(vViewPosition))), 2.2), across = vWp.y * .5 + (vWp.x - vWp.z) * .22;
          float sweep = pow(fract(across * .55 - uTime * .42), 22.) + .6 * pow(fract(across * .9 + uTime * .23 + .4), 40.), lines = step(.82, fract(vWp.y * 7. - uTime * .8));
          vec3 mirror = seen * (1. + edge * .9) + vec3(.35, .85, 1.) * (edge * .1 + sweep * (.6 + .7 * lines) + step(.985, blink) * .45);
          outgoingLight = mix(outgoingLight, mirror, smoothstep(id * .8, id * .8 + .2, uCloak)); // \u4E00\u683C\u4E00\u683C\u7FFB\u904E\u53BB
          outgoingLight += vec3(.4, .95, 1.) * (1. - abs(uCloak * 2. - 1.)) * step(.9, blink) * .8;
        }`,cm=`varying vec3 vWp; varying vec3 vMist; varying float vUp;
`;function Mt(s,e={}){let t=Et.real,n=t&&e.ground&&!e.flat,i=t&&e.mud;s.onBeforeCompile=a=>{Object.assign(a.uniforms,qn),n&&(a.uniforms.uDetail={value:b1??=om()}),a.vertexShader=cm+`uniform mat4 uCamW; uniform vec2 uZone[6]; uniform vec3 uMist[6];
`+a.vertexShader.replace("#include <fog_vertex>",`
      vWp = (uCamW * mvPosition).xyz; vUp = 0.;
      #ifdef USE_INSTANCING
        vUp = vWp.y - instanceMatrix[3].y;
      #endif
      vec3 zc = vec3(0.); float zs = 0.; for (int i = 0; i < 6; i++) { vec2 d = vWp.xz - uZone[i]; float w = 1. / pow(dot(d, d) + 130., 2.); zc += uMist[i] * w; zs += w; } vMist = zc / zs;`),a.fragmentShader=cm+(n?`uniform sampler2D uDetail;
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
        float cut = uClear * smoothstep(${e.near?"11., 7.":"25., 19."}, length(over)) ${e.leaf?"":`* smoothstep(${e.keep.toFixed(1)}, ${(e.keep*(t?1.18:1.55)).toFixed(1)}, vUp)`};
        rim = ${e.leaf?"0.":`uClear * smoothstep(${e.near?"10.5, 6.5":"24., 18."}, length(over)) * smoothstep(${(e.keep*1.1).toFixed(1)}, ${(e.keep*1.45).toFixed(1)}, vUp) * .18`}; // \u5207\u53E3\u63CF\u4EAE\u908A
        ${t?"float dz = fract(52.9829 * fract(dot(floor(gl_FragCoord.xy), vec2(.06711056, .00583715))));":"vec2 g = mod(floor(gl_FragCoord.xy), 4.); float dz = fract((g.x * 4. + g.y * 7. + g.x * g.y * 3.) / 16.);"} if (cut > .02 && cut * 1.02 > dz) discard;
      }`:""}`).replace("#include <normal_fragment_begin>",e.leaf&&!e.near||e.flat?"vec3 normal = normalize(vNormal); vec3 nonPerturbedNormal = normal;":"#include <normal_fragment_begin>").replace("#include <map_fragment>","#include <map_fragment>"+(n?`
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
        vec3 shade = vMist * (lum * ${e.ground?"2.1 + .035":e.keep||e.trunk||e.near?"2.4 + .03":"1.15 + .006"}); // \u770B\u4E0D\u5230\u7684\u5730\u65B9\uFF1A\u53EA\u5269\u9727\u8272\u7684\u660E\u6697
        outgoingLight = mix(shade, outgoingLight * mix(vec3(1.), vMist * 2.6 + .25, .3) * 1.75, see) + vMist * rim * .9;
        // \u8C37\u5E95\u7A4D\u9727\uFF0C\u6703\u6162\u6162\u98C4
        float fogN = n2(vWp.xz * .11 + uTime * .12) * .65 + n2(vWp.xz * .31 - uTime * .17) * .35, low = smoothstep(1.6, -3.2, vWp.y);
        outgoingLight = mix(outgoingLight, vMist * .62, clamp(low * smoothstep(.25 - .2 * uDread, .8 - .2 * uDread, fogN) * mix(.85, .2, see), 0., 1.));
        outgoingLight = mix(outgoingLight, vec3(.62, .8, 1.) * (dot(outgoingLight, vec3(.3, .55, .15)) * .8 + .012), uDread * .72); // \u5927\u5DEB\u5E2B\u4F86\u4E86\uFF1A\u984F\u8272\u892A\u6389\u3001\u8B8A\u51B7${e.mud?v1:""}
        #include <opaque_fragment>`).replace("#include <fog_fragment>","")};let r="lit"+JSON.stringify(e)+t;return s.customProgramCacheKey=()=>r,s}function um(s,e,t,n,i,r){qn.uMist.value=r?fd.real:fd.pixel;let a=s.car,o=D.vision;_h.fill(999);for(let c of s.world.obstacles){if(c.kind==="low"||c.kind==="log")continue;let h=c.x-a.x,d=c.z-a.z,u=Math.hypot(h,d);if(u>o.lamp+4||u<c.r)continue;let f=Math.atan2(-h,-d),p=Math.asin(Math.min(1,c.r/u)),x=Math.ceil(p/(Math.PI*2)*lr),m=Math.round(f/(Math.PI*2)*lr);for(let g=-x;g<=x;g++){let v=((m+g)%lr+lr)%lr;_h[v]=Math.min(_h[v],u+c.r*.9)}}md.needsUpdate=!0,qn.uCamW.value.copy(e.matrixWorld),qn.uCar.value.set(a.x,t,a.z,a.aim),qn.uTime.value=n,qn.uClear.value=i?0:1;let l=cl(s.dim);qn.uSight.value.set(i?40:o.around+(o.crouch-o.around)*l,i?40:o.lamp+(o.crouch-o.lamp)*l,o.halfAngle,0),i||(qn.uSight.value.x*=s.haze,qn.uSight.value.y*=s.haze),qn.uDread.value=i?0:s.hunter.dread}var Sh=class extends $s{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new wt;e.deleteAttribute("uv");let t=new jn({side:_n}),n=new jn,i=new tr(16777215,900,28,2);i.position.set(.418,16.199,.3),this.add(i);let r=new Ne(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new Kn(e,n,6),o=new rn;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let l=new Ne(e,la(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new Ne(e,la(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new Ne(e,la(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let d=new Ne(e,la(43));d.position.set(-.462,8.89,14.52),d.scale.set(4.38,5.441,.088),this.add(d);let u=new Ne(e,la(20));u.position.set(3.235,11.486,-12.541),u.scale.set(2.5,2,.1),this.add(u);let f=new Ne(e,la(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){super.dispose();let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function la(s){return new Vn({color:0,emissive:16777215,emissiveIntensity:s})}var dm="varying vec2 u; void main() { u = uv; gl_Position = vec4(position.xy, 0., 1.); }",wh=class extends Hn{constructor(t){super();this.camera=t}camera;half=new ln(1,1,{type:Fn,depthBuffer:!1});find=new hn({uniforms:{tDepth:{value:null},uInv:{value:new _t},uProj:{value:new _t},uSize:{value:new fe}},vertexShader:dm,depthTest:!1,depthWrite:!1,fragmentShader:`varying vec2 u; uniform sampler2D tDepth; uniform mat4 uInv, uProj; uniform vec2 uSize;
      vec3 at(vec2 p) { vec4 q = uInv * vec4(vec3(p, texture2D(tDepth, p).r) * 2. - 1., 1.); return q.xyz / q.w; }
      void main() {
        vec3 p = at(u); vec2 e = 1. / uSize; vec3 r = at(u + vec2(e.x, 0.)) - p, l = p - at(u - vec2(e.x, 0.)), t = at(u + vec2(0., e.y)) - p, b = p - at(u - vec2(0., e.y));
        vec3 n = normalize(cross(abs(r.z) < abs(l.z) ? r : l, abs(t.z) < abs(b.z) ? t : b)); // \u53D6\u6BD4\u8F03\u5E73\u9806\u7684\u90A3\u4E00\u5074\uFF0C\u908A\u7DE3\u624D\u4E0D\u6703\u7B97\u932F
        float turn = fract(52.9829 * fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715)))) * 6.2832, dark = 0.;
        vec2 span = vec2(uProj[0][0], uProj[1][1]) * .5 / -p.z;
        for (int i = 0; i < 12; i++) { float k = (float(i) + .5) / 12., a = turn + float(i) * 2.39996, far = i < 6 ? .9 : 2.4; vec3 v = at(u + vec2(cos(a), sin(a)) * sqrt(k) * far * span) - p; float d = length(v); dark += max(0., dot(n, v) / (d + .001) - .12) * smoothstep(far * 1.6, far * .4, d); }
        gl_FragColor = vec4(vec3(clamp(1. - dark / 12. * 2.6, 0., 1.)), 1.);
      }`});blend=new hn({uniforms:{tDiffuse:{value:null},tAo:{value:this.half.texture},uSize:{value:new fe}},vertexShader:dm,depthTest:!1,depthWrite:!1,fragmentShader:`varying vec2 u; uniform sampler2D tDiffuse, tAo; uniform vec2 uSize;
      void main() { float a = 0.; for (int x = 0; x < 4; x++) for (int y = 0; y < 4; y++) a += texture2D(tAo, u + (vec2(float(x), float(y)) - 1.5) / uSize).r; vec4 c = texture2D(tDiffuse, u);
        float lum = dot(c.rgb, vec3(.3, .6, .1)); gl_FragColor = vec4(c.rgb * mix(1., a / 16., .92 - .7 * smoothstep(.7, 1.6, lum)), c.a); } // \u767C\u5149\u7684\u6771\u897F\u4E0D\u58D3\u6697`});quad=new Xi;dispose(){this.half.dispose(),this.find.dispose(),this.blend.dispose(),this.quad.dispose()}setSize(t,n){let i=Math.ceil(t/2),r=Math.ceil(n/2);this.half.setSize(i,r),this.find.uniforms.uSize.value.set(i,r),this.blend.uniforms.uSize.value.set(i,r)}render(t,n,i){this.find.uniforms.tDepth.value=i.depthTexture,this.find.uniforms.uInv.value.copy(this.camera.projectionMatrixInverse),this.find.uniforms.uProj.value.copy(this.camera.projectionMatrix),this.quad.material=this.find,t.setRenderTarget(this.half),this.quad.render(t),this.blend.uniforms.tDiffuse.value=i.texture,this.quad.material=this.blend,t.setRenderTarget(this.renderToScreen?null:n),this.quad.render(t)}};var Go=s=>[s>>16&255,s>>8&255,s&255];function An(s,e,t=1){let n=document.createElement("canvas");n.width=n.height=s;let i=n.getContext("2d"),r=i.createImageData(s,s),a=un(t);for(let o=0;o<s;o++)for(let l=0;l<s;l++){let c=e(l,o,a),h=typeof c=="number"?Go(c):c,d=(o*s+l)*4;r.data[d]=h[0],r.data[d+1]=h[1],r.data[d+2]=h[2],r.data[d+3]=h[3]??255}return i.putImageData(r,0,0),pm(n)}function pm(s){let e=new Ks(s);return e.magFilter=sn,e.minFilter=yo,e.wrapS=e.wrapT=zi,e.colorSpace=En,e.anisotropy=4,e}var zn=(s,e)=>{let[t,n,i]=Go(s);return[t*e,n*e,i*e]},qi=(s,e)=>s[Math.min(s.length-1,Math.floor(e*s.length))],cr=(s,e,t,n=9)=>An(64,(i,r,a)=>{let o=Pt(i/n+t*9,r/n+t*5)*.8+Pt(i/4,r/4+t)*.2,l=qi(s,Math.max(0,Math.min(.999,(o-.2)*1.6))),c=.86+a()*.2,h=i%32,d=r%16;return h===0||d===0?c*=.55:(h===1||d===1)&&(c*=1.2),(h===3||h===29)&&(d===3||d===13)&&(c*=1.45),Pt(i/5+t*31,r/3+7)>.93-e*.4&&(l=a()<.5?6043426:7620138),zn(l,c)},t),gd=s=>An(64,(e,t,n)=>{let i=Math.floor(t/4),r=5+Math.floor(Pt(i*3.1,s)*8),a=Math.floor((e+i*3)/r),o=Pt(a*7.3+s,i*5.7),l=Pt(a*3.3,i*9.1+s*3),c=l>.86?4030371:l>.78?14065978:l<.14?13616820:qi([3947071,12075818,5916216,13653295,7037520,9058856,8090752],o),h=(e+i*3)%r===0||t%4===0?.62:1;return zn(c,h*(.85+n()*.25))},s),fm=s=>cr([7231033,9072457,12097898,13480324,12097898,9072457],.1,s,11),mm=()=>Et.real?rm():y1();function y1(){let s=(t,n,i)=>An(64,(r,a,o)=>{let l=Pt(r/3.2+i,a/17);return Pt(r/9+i*3,a/11)>1-n?zn(qi([4151842,5600043,7178805,4678442],Pt(r/2,a/2+i)),.8+o()*.35):zn(qi(t,l),(l<.3?.55:.9)+o()*.2)},i),e=(t,n)=>An(64,(i,r,a)=>{let o=Math.floor(i/4),l=.62+Pt(o*3.7+n,1)*.38,c=1-r/64,h=Pt(i/2.2+n,r/5)<.24&&r>14;return 1-c>l||h?[0,0,0,0]:[...zn(qi(t,Pt(i/3,r/6+n)*.8+c*.2),.7+a()*.3+c*.15),255]},n);return{liveries:[{name:"\u6C99\u6F20\u8FF7\u5F69",a:fm(2),b:fm(5),leg:cr([9072457,12097898,13480324],.15,4)},{name:"\u7D05\u6A58\u93FD\u7532",a:cr([9319200,12075306,13586992,12732972,5921332],.35,3),b:cr([4869168,6119226,7170628,5657140],.35,6),leg:cr([10828838,13586992,6119226],.4,8)},{name:"\u5783\u573E\u62FC\u88DD",a:gd(3),b:gd(11),leg:gd(17)}],metal:cr([3815996,4868164,5722956],.3,12),dark:An(32,(t,n,i)=>zn(2302758,.8+i()*.5),5),brass:cr([8018474,10713656,12884556],.1,14),tyre:An(32,(t,n,i)=>zn((t+(n%8<4?2:0))%8<3?1315862:3420975,.85+i()*.35),6),hub:An(32,(t,n,i)=>{let r=Math.hypot(t-15.5,n-15.5),a=Math.atan2(n-15.5,t-15.5);return zn(r>14?2236962:r>12?7828330:r<4?9209722:Math.cos(a*8)>.3?6117971:2828840,.85+i()*.25)},7),hazard:An(32,(t,n,i)=>zn((t+n)%16<8?13212206:2499615,.75+i()*.35),15),wood:An(64,(t,n,i)=>zn(qi([5914664,7229492,8215868],Pt(t/14,Math.floor(n/8)*3.3)),(n%8===0?.5:.85)+i()*.2),8),glass:An(16,(t,n,i)=>zn(t+n<11?7050144:3098964,.9+i()*.15),9),solar:An(32,(t,n,i)=>zn(t%8===0||n%8===0?10135224:2572410,.85+i()*.3),10),pine:s([2760729,4009250,5521455,3812386],.24,21),moss:s([2894362,4471334,3815968],.68,25),leafA:e([1321504,2047787,2970932,4156220],31),leafB:e([2506780,4022052,5930032,8165952],37),stone:An(64,(t,n,i)=>{let r=Pt(t/7,n/5+9)*.7+Pt(t/2.5,n/2.5)*.3;return zn(qi([5001548,6646370,8093556,9277572],r),(Pt(t/13+3,n/3)<.2?.6:.88)+i()*.18)},41),brick:An(64,(t,n,i)=>{let r=Math.floor(n/8),a=(t+r%2*8)%16;if(n%8===0||a===0)return zn(2829608,.9+i()*.2);let o=Pt(Math.floor((t+r%2*8)/16)*5.1,r*3.3);return zn(o>.72?6124342:qi([6251098,7632491,8750458],o),.85+i()*.25)},43),grass:An(32,(t,n,i)=>{let r=Math.floor(t/2),a=4+Pt(r*5.1,3)*22,o=Math.floor((32-n)/11);return n>a&&(r+o)%2===0?[...zn(qi([3099170,4810795,7046198,9214538],(32-n)/32*.9+i()*.1),.9),255]:[0,0,0,0]},45),fern:An(32,(t,n,i)=>{let r=Math.abs(t-15.5),a=31-n,o=Math.max(0,13*Math.sin(Math.min(1,a/31)*Math.PI)*(a%4<2?1:.35));return r<o||r<1?[...zn(qi([3498026,4948020,7250242],a/32*.8+i()*.2),.95),255]:[0,0,0,0]},47),glow:An(32,(n,i)=>{let r=Math.hypot(n-15.5,i-15.5)/15.5,a=Math.max(0,1-r);return[255,255,255,Math.floor(a*a*8)/8*255]}),soft:An(32,(t,n)=>{let i=Math.max(0,1-Math.hypot(t-15.5,n-15.5)/15.5);return[255,255,255,i*i*255]}),shaft:An(32,(t,n)=>[255,255,255,Math.sin(t/31*Math.PI)*(.35+.65*Pt(t/3,1))*Math.min(1,n/8)*Math.min(1,(31-n)/12)*255])}}function gm(s,e=Et.lite?1024:Et.real?1536:2048){let t=document.createElement("canvas");t.width=t.height=e;let n=t.getContext("2d"),i=n.createImageData(e,e),r=un(99),a=(qe+14)*2,o=200,l=new Float32Array((o+1)**2);for(let f=0;f<=o;f++)for(let p=0;p<=o;p++){let x=p/o*a-a/2,m=f/o*a-a/2;l[f*(o+1)+p]=Math.min(s.roadDist(x,m),...s.clearings.map(g=>Math.max(0,Math.hypot(x-g.x,m-g.z)-g.r*.45)))}let c=[3943197,5060645,6244144,7296313].map(Go),h=[2240538,3097120,4281897,5663537].map(Go),d=[5913120,7358506,8739119].map(Go);for(let f=0;f<e;f++)for(let p=0;p<e;p++){let x=p/e*o,m=f/e*o,g=x|0,v=m|0,M=x-g,y=m-v,w=v*(o+1)+g,S=(l[w]*(1-M)+l[w+1]*M)*(1-y)+(l[w+o+1]*(1-M)+l[w+o+2]*M)*y,b=p/e*a,_=f/e*a,E=Pt(b*.9,_*.9),I=Pt(b*3.1+50,_*3.1),U=r();if(Et.real){let A=Math.max(0,Math.min(1,(S+(E-.5)*3+(I-.5)*1.2-1.2)/1.6)),T=Pt(b*.22+9,_*.22),z=[92,70,48],N=T>.5?[72,88,38]:[56,76,36],V=(f*e+p)*4,J=.8+E*.3+I*.15;for(let te=0;te<3;te++)i.data[V+te]=(z[te]+(N[te]-z[te])*A)*J;i.data[V+3]=255;continue}let B=S+(E-.5)*3.2<1.9?c:I>.72&&U<.6?d:h,k=B[Math.min(B.length-1,Math.floor((E*.5+I*.5)*B.length*.9+U*.8))],O=.85+U*.25,q=(f*e+p)*4;i.data[q]=k[0]*O,i.data[q+1]=k[1]*O,i.data[q+2]=k[2]*O,i.data[q+3]=255}n.putImageData(i,0,0);let u=pm(t);return Et.real&&(u.magFilter=Rn,u.minFilter=hs),u.wrapS=u.wrapT=ai,{tex:u,span:a}}var _1=22/64,bd=0;function Qt(s,e,t,n=_1){if(Et.real)return Math.min(s,e,t)<.055?M1(s,e,t,n):nm(s,e,t,n,(bd+=.37)%1);let i=new wt(s,e,t),r=i.attributes.uv,a=[[t,e],[t,e],[s,t],[s,t],[s,e],[s,e]],o=(bd+=.37)%1;for(let l=0;l<6;l++)for(let c=0;c<4;c++){let h=l*4+c;r.setXY(h,r.getX(h)*a[l][0]*n+o,r.getY(h)*a[l][1]*n+o*.7)}return i}var M1=(s,e,t,n)=>ph(new wt(s,e,t).toNonIndexed(),n),vd=class{parts=new Map;add(e,t,n=0,i=0,r=0,a=0,o=0,l=0){return t.applyMatrix4(new _t().compose(new F(n,i,r),new Zn().setFromEuler(new Jn(a,o,l)),new F(1,1,1))),this.parts.set(e,[...this.parts.get(e)??[],t.index?t.toNonIndexed():t]),this}box(e,t,n,i,r,a,o,l=0,c=0,h=0){return this.add(e,Qt(t,n,i),r,a,o,l,c,h)}pair(e,t,n,i,r,a,o,l=0,c=0,h=0){return this.box(e,t,n,i,r,a,o,l,c,h).box(e,t,n,i,-r,a,o,l,-c,-h)}cyl(e,t,n,i,r,a,o=0,l=0,c=8,h=t){return this.add(e,new cn(h,t,n,Et.real?Math.max(c,20):c),i,r,a,o,0,l)}rail(e,t,n,i,r){for(let a of[-1,1]){this.box("metal",.05,.05,r,e+a*i/2,t+.32,n).box("metal",i,.05,.05,e,t+.32,n+a*r/2);for(let o=0;o<=3;o++)this.box("metal",.05,.34,.05,e+a*i/2,t+.16,n-r/2+r*o/3)}return this}door(e,t,n,i){return this.box("metal",.06,.95,.55,e*t,n,i).box("b",.08,.82,.42,e*t,n,i).box("warm",.1,.16,.24,e*t,n+.22,i)}window(e,t,n,i,r=.5){return this.box("dark",.07,.4,r+.12,e*t,n,i).box("glass",.1,.27,r,e*t,n,i).box("metal",.16,.05,r+.2,e*(t+.05),n+.23,i)}vent(e,t,n,i,r=.5){this.box("dark",.06,.4,r,e*t,n,i);for(let a=0;a<4;a++)this.box("metal",.12,.04,r,e*t,n-.14+a*.1,i,0,0,e*.5);return this}ladder(e,t,n,i,r=!1){for(let a of[-1,1])this.box("metal",.05,i,.05,e+(r?0:a*.2),t+i/2,n+(r?a*.2:0));for(let a=.12;a<i;a+=.24)this.box("metal",r?.05:.4,.05,r?.4:.05,e,t+a,n);return this}build(e){let t=new $e;for(let[n,i]of this.parts){for(let a of i){let o=a.attributes.position,l=new Float32Array(o.count*3),c=.86+(bd+=.618)%1*.28;for(let h=0;h<o.count;h++)l.fill(c*(.62+.4*Math.min(1,Math.max(0,(o.getY(h)+.4)/2.2))),h*3,h*3+3);a.setAttribute("color",new $t(l,3))}let r=new Ne(hi(i),e[n]);r.castShadow=!["lamp","cyan","warm","red"].includes(n),r.receiveShadow=!0,t.add(r)}return t}},ms=1.6,$i=1.95,ca=.8,xd=[-2.75,-.95,.95,2.75],Th=class{constructor(e,t){this.tex=e;this.world=t;let n=(_,E={})=>Mt(Kt(_,{vertexColors:!0,...E}),{mud:!0}),i=(_,E)=>new et({color:new Le(_).multiplyScalar(E)});this.mats={a:n(e.liveries[0].a),b:n(e.liveries[0].b),metal:n(e.metal),dark:n(e.dark),brass:n(e.brass),wood:n(e.wood),glass:n(e.glass,{emissive:2241594}),solar:n(e.solar,{emissive:660520}),lamp:i(16774088,3),warm:i(16757575,2),cyan:i(5232870,1.8),red:i(16726562,2.2),tyre:n(e.tyre),hazard:n(e.hazard)},this.legMat=n(e.liveries[0].leg);let r=()=>new vd,a=this.mats,o=[-1,1],l=_=>_.build(a),c=r().box("metal",1.7,.42,6.6,0,0,0).pair("dark",.34,.34,6,.92,-.08,0).box("dark",1.2,.34,3.8,0,-.34,.3).pair("metal",.18,.18,6.2,.6,-.42,0);for(let _ of xd)c.pair("metal",.5,.52,.66,.98,.04,_).pair("brass",.2,.3,.3,1.2,.04,_);c.box("a",2.3,.72,1.7,0,.58,-3.3).box("a",2.12,.3,1.5,0,1.02,-3.2,-.1).box("a",2,.62,1.15,0,1.35,-2.75).box("glass",1.72,.32,.1,0,1.4,-3.34,.22).pair("metal",.07,.42,.14,.45,1.42,-3.36,.22).box("a",2.14,.12,1.35,0,1.7,-2.75).box("metal",1.9,.08,.16,0,1.64,-3.46).box("dark",1.05,.46,.1,0,.52,-4.16);for(let _=0;_<6;_++)c.box("metal",.06,.46,.06,-.42+_*.17,.52,-4.22);c.pair("dark",.46,.36,.12,.84,.6,-4.16).pair("lamp",.17,.18,.08,.95,.62,-4.23).pair("lamp",.17,.18,.08,.73,.62,-4.23).pair("warm",.12,.08,.06,.84,.36,-4.18).box("metal",2.6,.18,.2,0,.12,-4.36).box("metal",2.1,.1,.1,0,.86,-4.34).pair("metal",.12,.86,.12,.5,.45,-4.36).pair("metal",.12,.8,.12,1.02,.45,-4.32).box("hazard",1.6,.16,.06,0,.12,-4.48).pair("metal",.1,.1,.4,.6,.02,-4.5);for(let _ of o)c.vent(_,1.16,.66,-3.3,.6).window(_,1.02,1.38,-2.75,.55).box("metal",.3,.06,.06,_*1.2,1.5,-3.2).box("dark",.08,.34,.22,_*1.36,1.44,-3.2);for(let _=0;_<4;_++)c.box(_%2?"metal":"a",_%2?2:2.34,_%2?1.1:1.34,.2,0,.88,-2.08+_*.2);c.box("b",2.5,.3,4.9,0,.34,1.15).box("b",2.36,1.5,4.7,0,1.1,1.15).pair("metal",.08,.1,4.9,1.22,.5,1.15).pair("metal",.08,.1,4.9,1.22,1.72,1.15);for(let _ of[-1.2,.35,1.9,3.45])c.pair("metal",.1,1.4,.12,1.21,1.1,_);for(let _ of o)c.door(_,1.2,1.02,_>0?-.4:1.1).window(_,1.19,1.25,_>0?.85:-.45,.6).window(_,1.19,1.25,_>0?1.45:2.45,.42).vent(_,1.2,.95,2.95,.6).box("a",.06,.6,.9,_*1.2,.92,_>0?2.35:.25).box("hazard",.07,.12,1.2,_*1.23,.58,-.4).cyl("brass",.06,2.6,_*1.28,.72,1.9,Math.PI/2).box("wood",.3,.4,.6,_*1.4,.62,3).box("metal",.36,.05,.8,_*1.4,.4,3);c.box("metal",2.3,.14,.5,0,.3,3.75).cyl("tyre",.5,.3,.55,1.05,3.68,Math.PI/2,0,12).cyl("metal",.22,.34,.55,1.05,3.68,Math.PI/2,0,8).ladder(-.55,.3,3.58,1.75).pair("red",.16,.14,.05,1.04,.55,3.54).pair("b",.2,.42,.3,.98,.6,3.82).box("hazard",2.2,.14,.05,0,.28,4.02),c.box("metal",3,.12,5.1,0,1.92,1.1).rail(0,1.98,1.1,2.94,5.04).pair("solar",1.15,.06,1.35,1.95,1.72,.1,0,0,-.42).pair("solar",1.15,.06,1.35,1.95,1.72,1.6,0,0,-.42);for(let _ of[-.55,.85,2.25])c.pair("metal",1.2,.07,.07,1.93,1.67,_,0,0,-.42).pair("metal",.95,.05,.05,1.65,1.38,_,0,0,.42);c.box("a",1.75,.95,1.7,.1,2.44,.35).box("metal",1.85,.08,1.8,.1,2.06,.35).box("dark",1.5,.34,.08,.1,2.62,-.52).box("glass",1.4,.24,.1,.1,2.62,-.54).box("metal",.06,.3,.14,.1,2.62,-.55).box("hazard",1.75,.1,.05,.1,2.2,-.52);for(let _ of o)c.box("dark",.06,.34,1.2,.1+_*.89,2.62,.25).box("glass",.08,.24,1.1,.1+_*.89,2.62,.25);c.box("metal",2.05,.1,2,.1,2.96,.35).rail(.1,3,.35,1.98,1.94).box("a",1.1,.55,.95,.15,3.28,.4).box("warm",.7,.16,.04,.15,3.34,-.09).box("b",1.3,.1,1.12,.15,3.6,.4).box("metal",.5,.2,.4,.4,3.75,.6).box("metal",.6,.45,.6,1,2.2,-.95).box("wood",.5,.4,.5,-1.1,2.18,-.7).box("wood",.42,.34,.6,-1.12,2.14,.1).box("b",.3,.42,.22,1.2,2.2,1.75).box("b",.3,.42,.22,1.2,2.2,2.05).ladder(.75,1.95,1.28,1.05),c.box("b",.95,1.7,.95,-.72,2.8,2.35).box("metal",1,.08,1,-.72,3.2,2.35).ladder(-1.22,1.98,2.35,1.7,!0).box("metal",1.4,.1,1.4,-.72,3.68,2.35).rail(-.72,3.72,2.35,1.34,1.34).box("b",.9,.72,.9,-.72,4.05,2.35).box("glass",.95,.26,.95,-.72,4.16,2.35).box("a",1.35,.12,1.35,-.72,4.46,2.35).box("a",.8,.12,.8,-.72,4.57,2.35).box("red",.12,.14,.12,-.72,4.7,2.35).box("dark",.05,1.7,.05,-1.2,5.3,2.8).box("dark",.05,1.3,.05,-.3,5.1,2.85).box("red",.09,.09,.09,-1.2,6.15,2.8),[[1.05,2.75,1.5],[.72,3.05,1.75],[.4,2.75,1.5]].forEach(([_,E,I])=>c.cyl("metal",.2,.3,_,2.1,E).cyl("brass",.13,I,_,2+I/2,E).cyl("a",.17,.35,_,2.35+I*.3,E).cyl("dark",.18,.22,_,2+I,E)),this.stacks[0].position.set(1.05,3.7,2.75),this.stacks[1].position.set(.72,3.9,3.05),this.body.add(c.build(a),...this.stacks),this.turret.add(r().cyl("metal",.6,.18,0,0,0,0,0,10).box("b",.95,.44,1.05,0,.3,.1).box("a",.8,.12,.8,0,.56,.1).box("dark",.7,.24,.1,0,.32,-.46).pair("metal",.13,.13,1.5,.2,.32,-1.1).pair("dark",.19,.19,.34,.2,.32,-1.8).pair("cyan",.17,.17,.2,.2,.32,-.75).pair("brass",.2,.3,.5,.56,.3,.15).cyl("metal",.14,.2,-.2,.68,.2).build(a)),this.turret.position.set(0,1.98,-.95),this.muzzle.position.set(0,.32,-2),this.turret2.add(r().cyl("metal",.4,.14,0,0,0).box("b",.56,.34,.66,0,.23,0).box("dark",.1,.1,1.1,0,.26,-.75).box("metal",.18,.18,.4,0,.26,-.4).box("brass",.2,.26,.36,.34,.2,.05).build(a)),this.turret2.position.set(0,1.78,-2.7),this.turret.add(this.muzzle),this.body.add(this.turret,this.turret2);let h=r().cyl("metal",.07,.5,0,0,0).cyl("brass",.1,.18,0,.42,-.08,1,0,9,.55).box("red",.08,.08,.08,0,.66,-.36).build(a);h.position.set(-.05,3.85,.45),this.dish=h,this.body.add(h),this.hammer.add(r().pair("metal",.2,.2,1.3,.8,0,-.5).pair("brass",.12,.12,1.1,.8,.2,-.45).box("brass",2.7,.8,.6,0,0,-1.3).pair("dark",.34,.94,.72,.95,0,-1.3).box("hazard",2,.24,.66,0,.3,-1.31).box("metal",2.2,.6,.18,0,0,-1.68).build(a)),this.hammer.position.set(0,.2,-4),this.hammerArm.add(this.hammer);let d=r().cyl("dark",.16,1.7,.95,2.8,1.2).cyl("metal",.36,.25,.95,2.08,1.2);for(let _=0;_<5;_++)d.cyl("brass",.44-_*.05,.11,.95,2.4+_*.27,1.2,0,0,10);d.box("cyan",.32,.32,.32,.95,3.85,1.2,.6,.78,0);let u=r();for(let _=0;_<3;_++)u.box("metal",.46,.5,.36,-1.12,2.24,.75+_*.44).box("cyan",.48,.08,.26,-1.12,2.4,.75+_*.44).box("hazard",.48,.07,.37,-1.12,2.08,.75+_*.44);u.box("brass",.08,.08,1.6,-.9,2.5,1.2);let f=r().box("metal",1.5,.06,.06,0,.75,0).box("metal",1.5,.06,.06,0,.1,0).cyl("metal",.07,.5,0,-.1,.05).box("cyan",.12,.12,.12,0,.42,-.25);for(let _=0;_<7;_++)f.box("brass",.05,.65,.05,-.72+_*.24,.42,.02);for(let _=0;_<2;_++)f.box("brass",1.5,.04,.04,0,.3+_*.22,.02);let p=f.build(a);p.position.set(.5,4.1,.6),this.grid=p;let x=new $e;x.add(p),this.mods={hammer:this.hammerArm,armor:l(r().pair("a",.16,.8,1.5,1.42,.95,-.1,0,0,-.1).pair("a",.16,.8,1.5,1.42,.95,1.55,0,0,-.1).pair("hazard",.18,.12,1.5,1.46,.62,-.1,0,0,-.1).pair("a",.14,.8,1.5,1.28,.72,-3.3,0,.05,-.12).box("b",1.9,.16,1.1,0,1.24,-3.75,-.14).pair("brass",.1,.12,3.1,1.5,1.3,.7)),coil:l(d),battery:l(u),radar:x};for(let _ of Object.values(this.mods))_.visible=!1,this.body.add(_);this.shield=new Ne(new li(4.9,1),new et({color:9109432,wireframe:!0,transparent:!0,opacity:.35,depthWrite:!1})),this.shield.visible=!1,this.root.add(this.shield);let m=_=>{let E=_.index?_.toNonIndexed():_;return E.setAttribute("color",new $t(new Float32Array(E.attributes.position.count*3).fill(1),3)),E},g=new cn(ca*.94,ca*.94,.6,Et.real?32:16).rotateZ(Math.PI/2),v=g.attributes.uv;for(let _=0;_<(Et.real?66:34);_++)v.setXY(_,v.getX(_)*6,v.getY(_));let M=[];for(let _=0;_<16;_++)for(let E of o)M.push(m(Qt(.3,.12,.17).translate(E*.16,ca*.95,0).rotateX((_+(E>0?.5:0))/16*Math.PI*2)));let y=hi(M),w=m(new cn(.26,.34,.74,8).rotateZ(Math.PI/2)),S=Mt(Kt(e.hub),{mud:!0}),b=Mt(Kt(e.tyre),{mud:!0});for(let _=0;_<4;_++)for(let E of o){let I=(N,V)=>{let J=new Ne(Array.isArray(V)||N.attributes.color?N:m(N),V);return J.castShadow=J.receiveShadow=!0,J},U=(N,V,J,te,Me,Z,me)=>{let G=I(Qt(V,J,te),N);return G.position.set(Me,Z,me),G},B=new $e,k=new $e,O=new $e,q=new $e,A=new $e,T=new $e,z=new $e;B.add(U(a.metal,.22,.22,ms,0,0,0),U(this.legMat,.46,.4,ms*.62,0,.04,.06),U(a.brass,.5,.1,.12,0,.18,-.3),U(a.dark,.08,.08,ms*.9,.2,.24,0)),k.add(U(a.metal,.24,.24,$i,0,0,0),U(this.legMat,.5,.42,$i*.4,0,0,-$i*.2),U(a.metal,.36,.34,.2,0,0,$i*.12),U(a.hazard,.52,.1,.16,0,.18,-$i*.36)),O.add(U(a.metal,.5,.42,.42,0,0,0),U(a.brass,.6,.22,.22,0,0,0)),A.add(I(g,[b,S,S]),I(y,a.tyre),I(w,a.metal)),q.add(A),T.add(U(a.dark,.2,.2,.7,0,0,.35));for(let N=0;N<4;N++)T.add(U(a.brass,.28,.28,.06,0,0,.12+N*.16));z.add(U(a.metal,.1,.1,1,0,0,.5)),this.root.add(B,k,O,q,T,z),this.legs.push({side:E,row:_,hip:new F(E*1.1,.08,xd[_]),foot:new F,upper:B,lower:k,joint:O,wheel:q,spin:A,tube:T,rod:z})}this.root.add(this.body)}tex;world;root=new $e;body=new $e;turret=new $e;turret2=new $e;hammerArm=new $e;hammer=new $e;mods;shield;muzzle=new rn;stacks=[new rn,new rn];mats;legMat;legs=[];y=0;vy=0;pitch=0;roll=0;lastV=0;ready=!1;wide=2.5;tall=2;dish;grid;livery(e){let t=this.tex.liveries[e];this.mats.a.map=t.a,this.mats.b.map=t.b,this.legMat.map=t.leg}footY(e,t){let n=Ge(e,t);for(let i of this.world.obstacles)if(i.kind==="low"||i.kind==="log"){let r=Math.hypot(e-i.x,t-i.z),a=i.r+.7;r<a&&(n=Math.max(n,Ge(i.x,i.z)+i.h*Math.sqrt(1-(r/a)**2)))}return n}v=new F;w=new F;k=new F;q=new F;update(e,t){let n=e.car,i=Math.cos(n.yaw),r=Math.sin(n.yaw),a=x=>1-Math.exp(-x*t),o=0,l=0,c=0,h=0,d=0,u=-99;this.wide+=((n.brace?3.2:n.crouch?3.05:2.65)-this.wide)*a(9),this.tall+=((n.brace?1.15:n.crouch?1-n.disguise*.25:2.05)-this.tall)*a(9);for(let x of this.legs){let m=x.side*this.wide,g=xd[x.row]*1.06,v=n.x+m*i+g*r,M=n.z-m*r+g*i,y=this.footY(v,M)+ca+n.lift*.8;x.foot.set(v,this.ready?x.foot.y+(y-x.foot.y)*a(28):y,M),x.spin.rotation.x-=(n.v-n.steer*x.side*2.2*Math.min(1,Math.abs(n.v)/4)-n.twist*x.side*3)*t/ca;let w=x.foot.y-ca;o+=w/8,u=Math.max(u,w),x.side<0?l+=w/4:c+=w/4,x.row<2?h+=w/4:d+=w/4}let f=Math.max(o,u-.95)+this.tall+n.lift*.2;this.ready||(this.y=f,this.ready=!0);for(let x=0,m=Math.min(t,.1)/4;x<4;x++)this.vy+=((f-this.y)*95-this.vy*9)*m,this.y+=this.vy*m;this.y=Gi.clamp(this.y,f-.55,f+.55);let p=Gi.clamp((n.v-this.lastV)/Math.max(t,.001)*.006,-.11,.11);this.lastV=n.v,this.pitch+=(Math.atan2(h-d,3.8)*.75+p-this.pitch)*a(6),this.roll+=(Math.atan2(c-l,this.wide*2)*.7+n.steer*n.v*.009-this.roll)*a(6),this.body.position.set(n.x,this.y,n.z),this.body.rotation.set(this.pitch,n.yaw,this.roll,"YXZ"),this.body.updateMatrixWorld(),this.turret.rotation.y=this.turret2.rotation.y=Math.max(-D.gun.arc,Math.min(D.gun.arc,Lt(n.aim-n.yaw))),this.shield.position.copy(this.body.position),this.shield.rotation.y+=t,this.shield.visible=!1;for(let x of["lamp","warm","cyan","red"])this.mats[x].visible=n.disguise<.5;this.hammerArm.rotation.y=n.swing>0?n.aim-n.yaw:0,this.hammer.position.z=-4-(n.swing>0?Math.sin(n.swing/.3*Math.PI)*2:0),this.dish.rotation.y+=t*1.2,this.grid.rotation.y-=t*2;for(let x of Object.keys(this.mods))this.mods[x].visible=e.modules.has(x);for(let x of this.legs){let m=this.v.copy(x.hip).applyMatrix4(this.body.matrixWorld),g=ms+$i-.08,v=Math.hypot(x.foot.x-m.x,x.foot.z-m.z),M=m.y-Math.sqrt(Math.max(0,g*g-v*v));x.foot.y<M&&(x.foot.y=M);let y=this.w.copy(x.foot).sub(m),w=Math.min(y.length(),ms+$i-.02);y.normalize();let S=(ms*ms-$i*$i+w*w)/(2*w),b=Math.sqrt(Math.max(0,ms*ms-S*S)),_=this.k.set(0,1,0).addScaledVector(y,-y.y).normalize(),E=this.q.copy(m).addScaledVector(y,S).addScaledVector(_,b);x.upper.position.copy(m).lerp(E,.5),x.upper.lookAt(E),x.lower.position.copy(x.foot).lerp(E,.5),x.lower.lookAt(x.foot),x.lower.scale.z=x.foot.distanceTo(E)/$i,x.joint.position.copy(E),x.joint.rotation.y=n.yaw,x.wheel.position.copy(x.foot),x.wheel.rotation.y=n.yaw-n.steer*(x.row===0?.5:x.row===1?.22:x.row===2?-.22:-.5);let I=this.k.copy(E).lerp(x.foot,.55);m.y-=.15,x.tube.position.copy(m),x.tube.lookAt(I),x.rod.position.copy(m),x.rod.lookAt(I),x.rod.scale.z=m.distanceTo(I)}}};var hr=15919314,Ah=s=>s==="hunter"?hr:Jt[s].color,wi=.082,$n=(s,e,t,n,i)=>s.set(`${e},${t},${n}`,i),S1=[[[1,0,0],[[1,0,1],[1,0,0],[1,1,0],[1,1,1]]],[[-1,0,0],[[0,0,0],[0,0,1],[0,1,1],[0,1,0]]],[[0,1,0],[[0,1,1],[1,1,1],[1,1,0],[0,1,0]]],[[0,-1,0],[[0,0,0],[1,0,0],[1,0,1],[0,0,1]]],[[0,0,1],[[0,0,1],[1,0,1],[1,1,1],[0,1,1]]],[[0,0,-1],[[1,0,0],[0,0,0],[0,1,0],[1,1,0]]]];function Vo(s,e){let t=[],n=[],i=[],r=[],a=un(e),o=new Le;for(let[c,h]of s){let[d,u,f]=c.split(",").map(Number),p=.82+a()*.36;for(let[x,m]of S1){if(s.has(`${d+x[0]},${u+x[1]},${f+x[2]}`))continue;let g=t.length/3;o.setHex(h).multiplyScalar(p);for(let v of m)t.push((d+v[0]-.5)*wi,(u+v[1])*wi,(f+v[2]-.5)*wi),n.push(o.r,o.g,o.b),i.push(...x);r.push(g,g+1,g+2,g,g+2,g+3)}}let l=new Gt;return l.setAttribute("position",new lt(t,3)),l.setAttribute("color",new lt(n,3)),l.setAttribute("normal",new lt(i,3)),l.setIndex(r),l}var w1=[2763320,3289663,3816008,2368560],yd=[4863268,5980976],T1=Mt(new Vn({vertexColors:!0})),xm=new et({vertexColors:!0,color:new Le(2.2,2.2,2.2)}),A1=Mt(new jn({vertexColors:!0,roughness:.88,side:Wt,forceSinglePass:!0})),_d=new Map;function E1(s){let e=_d.get(s+Et.real);if(e)return e;if(Et.real){let m=C1(s);return _d.set(s+!0,m),m}let t=un(s.length*31+s.charCodeAt(0)),n=Ah(s),i=m=>new Le(n).multiplyScalar(m).getHex(),r=i(.8),a=i(.45),o=()=>w1[Math.floor(t()*4)],l=new Map,c=new Map,h=new Map,d=new Map,u=new Map;for(let m of[-1,1])for(let g=0;g<5;g++)for(let v=1;v<=3;v++)for(let M=-2;M<=1;M++)$n(l,m*v,g,M,g===4?7031344:4008478);let f=(m,g,v,M)=>{for(let y=-Math.ceil(g);y<=g;y++)for(let w=-Math.ceil(v);w<=v;w++)if((y/(g+.4))**2+(w/(v+.4))**2<=1){let S=M(y,w,Math.atan2(w,y));S!==null&&$n(l,y,m,w,S)}};for(let m=3;m<=21;m++){let g=(m-3)/18,v=6.6-g*2.6,M=4.6-g*1.6;f(m,v,M,(y,w,S)=>{let b=3+((Math.sin(S*7)+Math.sin(S*13+1))*.9+1.2);return m<b?null:m<b+3.2?m<b+1?a:r:m===13||m===14?Math.abs(y)<=1&&w<0?12104872:r:w<0&&Math.abs(y)>=1&&Math.abs(y)<=2&&w<=-M+1.6?r:o()})}for(let m=2;m<=22;m++){let g=8.5-(m-2)*.2,v=Math.round(5.6-m*.12);for(let M=-Math.floor(g);M<=g;M++){if(m<3+Math.abs(Math.sin(M*1.7))*3)continue;let y=Math.abs(M)>g-2.2||m<8+Math.sin(M*2.1)*2;$n(l,M,m,v,y?t()<.7?r:a:o()),$n(l,M,m,v-1,y?r:a)}}for(let m=20;m<=24;m++)f(m,5.2-(m-20)*.5,3.8-(m-20)*.2,()=>m===21?r:o());for(let m=25;m<=28;m++)f(m,3,2.7,()=>1052694);for(let m of[-1,1])$n(d,m*2,26,-4,n),$n(d,m,26,-4,n),$n(d,m*2,27,-4,n);f(29,9,8,(m,g)=>Math.hypot(m,g)>7.2?r:o()),f(30,5.6,5.2,o);for(let m=31;m<=45;m++){let g=(m-31)/14,v=4.6*(1-g)+.5,M=Math.round(g*g*g*5);for(let y=-Math.ceil(v);y<=v;y++)for(let w=-Math.ceil(v);w<=v;w++)y*y+w*w<=v*v+.6&&$n(l,y+M,m,w+Math.round(g*1.5),m<=33?r:o())}for(let m=5;m<=8;m++)$n(l,m,45-(m-5),1,m===8?r:o());let p=m=>{for(let g=-10;g<=1;g++){let v=g<-6?2:1;for(let M=-v;M<=v;M++)for(let y=-v;y<=v;y++)$n(m,M,g,y,g<=-8?r:g===-7?a:o())}for(let g=-1;g<=1;g++)for(let v=-1;v<=1;v++)$n(m,g,-11,v,1381660)};p(c),p(h);for(let m=-21;m<=14;m++){let g=Math.round(Math.sin(m*.5)*.6);$n(h,g,m,-2,yd[m&1]),$n(h,g+1,m,-2,yd[m+1&1])}for(let[m,g]of[[-2,15],[-2,16],[3,15],[3,16],[-3,17],[4,17]])$n(h,m,g,-2,yd[0]);for(let m=15;m<=22;m++){let g=2.2-Math.abs(m-18.5)*.55;for(let v=-2;v<=3;v++)for(let M=-4;M<=0;M++)Math.abs(v-.5)+Math.abs(M+2)<=g+.5&&$n(u,v,m,M,t()<.35?i(1)|4210752:n)}let x={body:Vo(l,1),left:Vo(c,2),right:Vo(h,3),eyes:Vo(d,4),gem:Vo(u,5)};return _d.set(s+!1,x),x}function C1(s){let e=new Le(Ah(s)),t=e.clone().offsetHSL(0,.15,0).multiplyScalar(.36),n=e.clone().multiplyScalar(.16),i=new Le(2105388),r=new Le(657933),a=new Le(4863010),o=new Le(10130826),l=(_,E)=>{let I=_.index?_.toNonIndexed():_,U=I.attributes.position,B=I.attributes.uv,k=new Float32Array(U.count*3);for(let O=0;O<U.count;O++){let q=U.getX(O),A=U.getY(O),T=U.getZ(O),z=E instanceof Le?E:E(q,A,T,B.getX(O),B.getY(O)),N=.8+Pt(q*14+40,A*9+T*11+40)*.4;k.set([z.r*N,z.g*N,z.b*N],O*3)}I.setAttribute("color",new $t(k,3));for(let O of Object.keys(I.attributes))["position","normal","color"].includes(O)||I.deleteAttribute(O);return I},c=(_,E,I,U,B)=>{let k=new an(1,1,I,U),O=k.attributes.position,q=k.attributes.uv;for(let A=0;A<O.count;A++){let T=_+(E-_)*q.getX(A),z=q.getY(A),[N,V,J]=B(T,z);O.setXYZ(A,Math.sin(T)*N,V,-Math.cos(T)*N*J)}return k.computeVertexNormals(),k},h=_=>(Pt(Math.sin(_)*6+20,Math.cos(_)*6+20)-.3)*.34,d=l(c(0,Math.PI*2,72,26,(_,E)=>[(.6-.3*E**.8+(E>.55&&E<.62?-.02:0))*(1+(1-E)*(.07*Math.sin(_*9)+.05*Math.sin(_*14+2))),.2+h(_)*(1-E)**2+E*1.6,.75]),(_,E,I,U,B)=>{let k=Math.min(U,1-U);return B<.05?n:B<.2?t:B>.53&&B<.6?k<.03?o:t:k>.035&&k<.06&&I<0?t:i}),u=l(c(.95,Math.PI*2-.95,60,24,(_,E)=>{let I=Math.sin((_-.95)/(Math.PI*2-1.9)*Math.PI);return[(.8-.42*E)*(1+(1-E)*(.08*Math.sin(_*8+1)+.05*Math.sin(_*15)))+I*(1-E)*.14,.14+h(_+2)*(1-E)+E*1.72,.9]}),(_,E,I,U,B)=>Math.min(U,1-U)<.09||B<.24+Pt(U*30,3)*.12?B<.06?n:t:i),f=l(c(0,Math.PI*2,48,4,(_,E)=>[.3+(1-E)*.46,2.36+(1-E)**2*(.05*Math.sin(_*2+1)-.07),.95]),(_,E,I,U,B)=>B<.28?t:i),p=c(0,Math.PI*2,36,28,(_,E)=>[.36*(1-E)**.9*(1+.05*Math.sin(E*22))+.012,2.34+E*1.3,1]),x=p.attributes.position;for(let _=0;_<x.count;_++){let E=(x.getY(_)-2.34)/1.3;x.setX(_,x.getX(_)+E**3*.55),x.setZ(_,x.getZ(_)+E*E*.18),x.setY(_,x.getY(_)-Math.max(0,E-.7)**2*3.2)}p.computeVertexNormals();let m=[-1,1].map(_=>l(new qa(.11,.22,4,10).rotateX(.15).translate(_*.17,.2,-.05),a)),g=[0,1].map(_=>l(new er(.27-_*.03,.1,10,28).rotateX(Math.PI/2+(_?.14:-.1)).translate(0,1.82+_*.13,0),_?i:t)),v=hi([d,u,f,l(p,(_,E,I,U,B)=>B>.03&&B<.2?t:i),...g,...m,l(new Tn(.25,18,14).translate(0,2.18,0),r)]),M=()=>hi([l(new cn(.1,.21,.92,18,6,!0).translate(0,-.38,0),(_,E)=>E<-.68?t:E<-.62?n:i),l(new Tn(.14,14,10).translate(0,.06,0),i),l(new Tn(.085,12,10).translate(0,-.88,0),r)]),y=new ki([-1.75,-1,-.3,.4,.95,1.22].map((_,E)=>new F(Math.sin(E*1.9)*.035,_,-.16))),w=(_,E)=>l(new as(new ki([new F(0,1.15,-.16),new F(_*.2,1.32,-.16+E),new F(_*.23,1.55,-.16+E),new F(_*.1,1.78,-.16+E*.5)]),14,.028,7),a),S=[-1,1].map(_=>l(new Tn(.05,10,8).scale(1.3,.62,.6).translate(_*.1,2.2,-.24),e)),b=l(new so(.17,0).scale(1,1.75,1).translate(.04,1.56,-.16),e);return{body:v,left:M(),right:hi([M(),l(new as(y,40,.042,9),a),w(1,0),w(-1,.02),w(.1,.18),w(-.1,-.18)]),eyes:hi(S),gem:b}}var R1=(()=>{let s=new qr;for(let e=0;e<10;e++){let t=e/10*Math.PI*2+Math.PI/2,n=e%2?.15:.36;s[e?"lineTo":"moveTo"](Math.cos(t)*n,Math.sin(t)*n)}return s.closePath(),new io(s,{depth:.1,bevelEnabled:!1}).translate(0,0,-.05).rotateX(-.7)})(),I1=new et({color:16761370}),Ho=class{root=new $e;inner=new $e;left;right;gem=new rn;halo;walk=0;ghost;solid=new Map;reveal(e,t=!1){for(let[n,i]of this.solid)n.visible=e||t,n.material=e?i:this.ghost,n.renderOrder=e?0:5}stars=new $e;constructor(e,t){let n=Et.real?A1:T1,i=E1(e),r=(a,o)=>{let l=new Ne(a,o);return l.castShadow=o===n,l.receiveShadow=o===n,l};this.left=new $e,this.left.position.set(-5.4*wi,21*wi,0),this.left.add(r(i.left,n)),this.right=new $e,this.right.position.set(5.4*wi,21*wi,0),this.right.add(r(i.right,n),r(i.gem,xm)),this.gem.position.set(.5*wi,19*wi,-2*wi),this.right.add(this.gem),this.halo=new rs(new ss({map:t,color:Ah(e),blending:Ft,depthWrite:!1,transparent:!0})),this.gem.add(this.halo),this.inner.add(r(i.body,n),r(i.eyes,xm),this.left,this.right),this.root.add(this.inner),this.ghost=new et({color:Ah(e),transparent:!0,opacity:.32,depthTest:!1,depthWrite:!1,blending:Ft}),this.root.traverse(a=>{let o=a;o.isMesh&&this.solid.set(o,o.material)});for(let a=0;a<5;a++){let o=new Ne(R1,I1),l=a/5*Math.PI*2;o.position.set(Math.cos(l)*1.3,0,Math.sin(l)*1.3),o.scale.setScalar(a%2?1.15:1.5),this.stars.add(o)}this.stars.position.y=3.3,this.stars.visible=!1,this.root.add(this.stars)}daze(e,t){if(this.stars.visible=e>0,!(e<=0)){this.stars.scale.setScalar(Math.min(1,.25+e*1.6)),this.stars.rotation.set(Math.sin(t*3)*.16,t*4.5,Math.cos(t*3)*.16);for(let[n,i]of this.stars.children.entries())i.rotation.y=t*3+n,i.position.y=Math.sin(t*7+n*2.5)*.12}}pose(e,t,n,i,r,a){this.walk+=n?a*9:0;let o=n?Math.sin(this.walk)*.35:Math.sin(i*1.6)*.05,l=Math.min(1,a*10),c=t>0?1.1+Math.sin(i*30)*.03*t:0;if(this.right.rotation.x+=((t>0?.9:.12)-this.right.rotation.x)*l,this.right.position.y+=(21*wi+(t>0?.35:0)-this.right.position.y)*l,this.left.rotation.x+=((c?1.5:o)-this.left.rotation.x)*l,this.left.rotation.z=c?-.4:-.12,this.inner.position.y=n?Math.abs(Math.sin(this.walk))*.08:0,this.inner.rotation.z=e==="stun"?Math.sin(i*14)*.12:0,this.inner.rotation.x=e==="stun"?.3:t>0?.08:0,this.halo.scale.setScalar(1+t*2.6+Math.sin(i*5)*.12),e==="dead"){let h=Math.min(1,r/.7);this.inner.scale.set(1-h*.4,1-h,1-h*.4),this.root.visible=r<.7}}},Eh=class{root=new $e;body;halo=new $e;orbit=new $e;bone;constructor(e){this.body=new Ho("hunter",e),this.body.root.scale.setScalar(2.2),this.root.add(this.body.root);let t=this.bone=new et({color:new Le(hr).multiplyScalar(1.5)}),n=Mt(new jn({color:12101768,roughness:.8})),i=Mt(new jn({color:2368556,roughness:.5})),r=(a,o,l,c,h,d,u,f,p=0)=>{let x=new Ne(new wt(l,c,h),o);return x.position.set(d,u,f),x.rotation.z=p,x.castShadow=o!==t,a.add(x),x};for(let a=0;a<24;a++){if([3,4,11,17,18].includes(a))continue;let o=a/24*Math.PI*2;r(this.halo,t,.42,a%3?.12:.5,.1,Math.cos(o)*1.75,Math.sin(o)*1.75,0,o+Math.PI/2)}this.halo.position.set(0,6.1,1.1),this.halo.rotation.x=-.35,this.root.add(this.halo);for(let a of[-1,1])for(let[o,l,c,h,d]of[[.9,5.9,1.5,1.05,.2],[1.75,6.75,1.4,.35,.16],[1.3,6.7,.9,-.1,.12],[2.35,7.2,.9,1,.11]])r(this.root,n,d,c,d,a*o,l,.1,-a*h);for(let a=0;a<6;a++){let o=new $e,l=a/6*Math.PI*2;r(o,i,.5,.1,.5,0,.45,0),r(o,i,.5,.1,.5,0,-.35,0),r(o,t,.26,.5,.26,0,.05,0),o.position.set(Math.cos(l)*2.6,2.4+a%2*.9,Math.sin(l)*2.6),this.orbit.add(o)}this.root.add(this.orbit)}pose(e,t,n,i,r){this.body.reveal(!0),this.body.pose(e==="stun"?"stun":"alert",t,!1,i,0,r),this.body.root.rotation.x=n?.16:0,this.root.children[0].position.y=.9+Math.sin(i*1.3)*.22,this.halo.rotation.z+=r*(e==="hunt"?1.6:.3),this.orbit.rotation.y+=r*(e==="stun"?.1:.7),this.bone.color.setHex(e==="hunt"?16734770:hr).multiplyScalar(e==="stun"?.4:1.5)}};var vm=[9057060,3107420,5922672],Wo=8386303,Ch=16734756,P1=16761677,z1=new Le,Xo=s=>hi(s.map(e=>e.index?e.toNonIndexed():e)),Ln=(s,e,t,n,i,r,a=.5)=>Qt(s,e,t,a).translate(n,i,r);function bm(s,e,t,n){let i=Math.hypot(e,t),r=Math.atan2(t,e),a=[Qt(s,.22,i,.6).translate(0,0,i/2)];for(let o=0,l=Math.round(s/.85);o<=l;o++)a.push(Qt(.16,.16,i,.6).translate(-s/2+s*o/l,.17,i/2));return a.push(Qt(s+.2,.2,.9,.6).rotateX(-r*.8).translate(0,.12,i+.3)),a.map(o=>o.rotateX(r).rotateY(n>0?0:Math.PI))}function ym(s,e,t,n,i){let r=[];if(!s.houses?.length)return r;let a=Mt(Kt(e.brick),{keep:2.4,near:!0}),o=Mt(Kt(e.wood),{keep:2.4,near:!0}),l=Mt(Kt(e.wood),{leaf:!0,near:!0}),c=Bo(new et({color:new Le(1.5,1.5,1.5)}));l.color.setScalar(2.4);let h=(d,u)=>{let f=d.w>=d.d,p=(f?d.w:d.d)-.5,x=(f?d.d:d.w)-.5,m=d.h,g=Ge(d.x,d.z)-.1,v=f?0:Math.PI/2,M={x:d.x,y:g,z:d.z,ry:v,s:[1,1,1]},y=p/2,w=x/2,S=[Ln(p+.5,1.7,x+.5,0,-.4,0)],b=[],_=[],E=[];S.push(Ln(p,m-.4,.4,0,m/2+.2,w-.2),Ln(p,m-.4,.4,0,m/2+.2,.2-w),Ln(.4,m-.4,x-.4,y-.2,m/2+.2,0),Ln(.4,m-.4,x-.4,.2-y,m/2+.2,0));let I=Math.max(2,Math.round(p/3.4));for(let O of[-1,1]){for(let V=0;V<=I;V++)b.push(Ln(.36,m,.3,-y+.1+(p-.2)*V/I,m/2+.1,O*w));b.push(Ln(p+.3,.32,.34,0,m,O*w),Ln(p,.2,.26,0,1.25,O*w),Ln(.34,.32,x+.3,O*y,m,0));let q=(u+(O>0?0:1))%I;for(let V=0;V<I;V++){let J=-y+p*(V+.5)/I;if(V===q){b.push(Ln(1.7,2.5,.2,J,1.65,O*(w+.05),.8));continue}(V*7+u*3+(O>0?1:0))%3!==0&&(_.push(Ln(1.2,.95,.12,J,2.1,O*(w+.04))),b.push(Ln(.1,.95,.16,J,2.1,O*(w+.07)),Ln(1.2,.1,.16,J,2.1,O*(w+.07))))}let A=-y+p*(q+.5)/I,T=(V,J)=>({x:d.x+Math.cos(v)*V+Math.sin(v)*J,z:d.z-Math.sin(v)*V+Math.cos(v)*J});for(let V of[-1.25,1.25])E.push(new Tn(.36,12,8).scale(1,.85,1).translate(A+V,2.75,O*(w+.75))),b.push(Ln(.08,.08,.8,A+V,3.2,O*(w+.4)));let z=T(A,O*(w+.9)),N=n(16738868,3.6);N.position.set(z.x,g+2.75,z.z),i.add(N),r.push({x:z.x,y:g+2.75,z:z.z})}let U=w*.55+.4,B=[...bm(p+2,w+1,U,1),...bm(p+2,w+1,U,-1),Ln(p+2.3,.42,.5,0,.12,0),Ln(.5,.7,.6,p/2+1.1,.4,0),Ln(.5,.7,.6,-p/2-1.1,.4,0)].map(O=>O.translate(0,m+U+.05-U/(w+1)*.2,0)),k=O=>{let q=new Gt;return q.setAttribute("position",new lt([O,m,-w,O,m,w,O,m+U*w/(w+1),0,O,m,w,O,m,-w,O,m+U*w/(w+1),0],3)),q.setAttribute("uv",new lt([0,0,2,0,1,1,0,0,2,0,1,1],2)),q.computeVertexNormals(),q};t(Xo(S),a,[{...M,c:13155496}]),t(Xo(b),o,[{...M,c:10123874}]),t(Xo([...B,k(y),k(-y)]),l,[{...M,c:vm[d.roof]}]),_.length&&t(Xo(_),c,[{...M,c:16756810}],!1),t(Xo(E),c,[{...M,c:16730658}],!1)};return s.houses.forEach(h),r}var Rh=class{root=new $e;chest=new $e;strips=new et({color:Wo});ticks=[];meter=new $e;loud;wave;beam;halo;bell=new $e;swing=0;ping=9;jolt=0;table=new $e;lamps=[];constructor(e,t,n){let i=e.prize,r=Ge(i.x,i.z),a=Mt(Kt(t.brick)),o=Mt(Kt(t.wood)),l=Mt(Kt(t.metal)),c=(m,g,v)=>{let M=new Ne(m,g);return M.castShadow=M.receiveShadow=!0,v.add(M),M},h=(m,g)=>new et({color:m,transparent:!0,opacity:g,depthWrite:!1,depthTest:!1,blending:Ft,fog:!1});c(new cn(1.75,2,.9,8).translate(0,0,0),a,this.table),c(new cn(1.25,1.4,.5,8).translate(0,.6,0),a,this.table),this.table.position.set(i.x,r,i.z),this.root.add(this.table),c(Qt(1.7,.95,1.15,.7).translate(0,.5,0),o,this.chest);for(let m of[-.72,.72])c(Qt(.2,1.03,1.23,.7).translate(m,.5,0),l,this.chest);for(let m of[-.3,.05,.4])c(new cn(.14,.14,1.5,10).rotateZ(Math.PI/2).translate(0,1.1,m-.05),new Vn({color:15260856}),this.chest);for(let m of[Qt(1.1,.12,1.21,1).translate(0,.55,0),Qt(.3,.42,1.24,1).translate(0,.55,0)])c(m,this.strips,this.chest).castShadow=!1;this.halo=n(Wo,5),this.halo.position.y=.8,this.chest.add(this.halo),this.root.add(this.chest),this.beam=new Ne(new an(3.4,26).translate(0,13,0),new et({map:t.shaft,color:Wo,transparent:!0,opacity:.4,depthWrite:!1,side:Wt,forceSinglePass:!0,blending:Ft,fog:!1})),this.root.add(this.beam);for(let m=0;m<40;m++){let g=m/40*Math.PI*2,v=new Ne(new wt(.42,.1,.3),h(16777215,.9));v.position.set(Math.sin(g)*2.9,0,-Math.cos(g)*2.9),v.rotation.y=-g,v.renderOrder=7,this.meter.add(v),this.ticks.push(v)}this.root.add(this.meter);let d=m=>{let g=new Ne(new Fi(.975,1,96).rotateX(-Math.PI/2),h(16777215,m));return g.renderOrder=6,this.root.add(g),g};this.loud=d(.8),this.wave=d(.9);let u=e.bell,f=Ge(u.x,u.z),p=new $e;p.position.set(u.x,f,u.z);for(let[m,g]of[[-1,-1],[1,-1],[-1,1],[1,1]])c(Qt(.28,6.4,.28,.6).translate(m,3,g),o,p);for(let m of[1.6,4])for(let g of[-1,1])c(Qt(2.2,.2,.2,.6).translate(0,m,g),o,p),c(Qt(.2,.2,2.2,.6).translate(g,m,0),o,p);let x=Mt(Kt(t.wood,{color:vm[0]}));c(new js(2.3,1.5,4,1).rotateY(Math.PI/4).translate(0,6.9,0),x,p),c(new cn(.32,.72,1.1,14).translate(0,-.75,0),Mt(Kt(t.metal,{color:16762976})),this.bell),c(new Tn(.16,8,6).translate(0,-1.35,0),l,this.bell),this.bell.position.y=6,p.add(this.bell),this.root.add(p)}hear(e){e==="bell"&&(this.swing=1),e==="pulse"&&(this.ping=0),e==="knock"&&(this.jolt=1)}update(e,t,n,i,r,a,o){let l=e.heist;if(!l)return;let c=Ge(l.x,l.z),h=l.state==="set",d=l.state==="car",u=h&&l.locked||d&&(l.heat>0||!l.bell),f=u&&!(d&&!l.bell)?Ch:d&&l.bell?P1:Wo,p=d&&l.heat>0?.55+.45*Math.sin(n*9):1;this.jolt=Math.max(0,this.jolt-t*5),this.ping+=t,this.swing=Math.max(0,this.swing-t/9),this.bell.rotation.z=Math.sin(n*6.5)*.75*Math.min(1,this.swing*2),this.chest.visible=l.state!=="home"&&!(d&&i),d?(a.updateWorldMatrix(!0,!1),this.chest.position.set(0,2.05,3).applyMatrix4(a.matrixWorld),this.chest.quaternion.setFromRotationMatrix(a.matrixWorld),this.chest.scale.setScalar(.85)):(this.chest.position.set(l.x+Math.sin(n*60)*.06*this.jolt,c+(h?.84:.1),l.z),this.chest.rotation.set(0,h?0:.6,h?0:.12),this.chest.scale.setScalar(1)),this.strips.color.setHex(f).multiplyScalar(.35+1.1*p),this.halo.material.color.setHex(f),this.halo.material.opacity=.75*p,l.state!=="home"&&!i&&o(this.chest.position.x,this.chest.position.y+1.4,this.chest.position.z,f,26*p),this.beam.visible=!d&&l.state!=="home"&&!i,this.beam.position.set(l.x,c,l.z),this.beam.rotation.y=r(l.x,l.z),this.beam.material.color.setHex(f),this.meter.visible=h&&!i&&(l.near||l.done>0),this.meter.position.set(l.x,c+.55,l.z);let x=l.done*this.ticks.length;this.ticks.forEach((y,w)=>{let S=y.material,b=w<x;S.color.setHex(l.locked?Ch:b?Wo:16777215),S.opacity=b?l.working?1:.7:.14});let m=this.loud,g=m.material;m.visible=h&&l.working&&!i,m.position.set(l.x,c+.6,l.z),m.scale.setScalar(l.loud),g.color.set(16777215).lerp(z1.setHex(Ch),Math.min(1,l.strain/D.heist.grow)),g.opacity=.35+.45*this.jolt;let v=this.ping/1.4;this.wave.visible=v<1&&d&&!i,this.wave.position.set(l.x,c+.8,l.z),this.wave.scale.setScalar(2+v*D.heist.hum);let M=this.wave.material;M.color.setHex(Ch),M.opacity=.9*(1-Math.min(1,v));for(let y of this.lamps)o(y.x,y.y,y.z,16742970,16)}};var Md=1454126,_m=.8,ur=new _t,Ds=new Zn,Ot=new F,qo=new F,Ih=new Jn,Ls=new Le,Sd=class{constructor(e=900,t){this.max=e;this.mesh=new Kn(t?new an(2.3,2.3):new wt(1,1,1),t?new et({map:t,transparent:!0,depthWrite:!1}):new et,e),this.mesh.frustumCulled=!1,this.mesh.setColorAt(0,Ls.set(1,1,1))}max;clear(){this.list=[],this.mesh.count=0}mesh;list=[];real=Et.real;add(e,t,n,i,r={}){for(let a=0;a<(r.n??1);a++){this.list.length>=this.max&&this.list.shift();let o=Math.random()*6.28,l=(r.speed??0)*Math.random(),c=r.spread??0,h=(r.life??.6)*(.6+Math.random()*.6);this.list.push({x:e+(Math.random()-.5)*c,y:t+(Math.random()-.5)*c,z:n+(Math.random()-.5)*c,vx:Math.cos(o)*l+(r.vx??0),vy:(r.up??0)*(.4+Math.random()),vz:Math.sin(o)*l+(r.vz??0),g:r.g??0,size:(r.size??.15)*(.6+Math.random()*.8),life:h,max:h,c:new Le(i).multiplyScalar(.75+Math.random()*.5)})}}update(e,t){this.list=this.list.filter(i=>(i.life-=e)>0);let n=0;this.real?Ds.copy(t):Ds.identity();for(let i of this.list){i.vy-=i.g*e,i.x+=i.vx*e,i.y+=i.vy*e,i.z+=i.vz*e;let r=i.size*Math.min(1,i.life/i.max*1.6);this.mesh.setMatrixAt(n,ur.compose(Ot.set(i.x,i.y,i.z),Ds,qo.set(r,r,r))),this.mesh.setColorAt(n++,i.c)}this.mesh.count=n,this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.instanceColor&&(this.mesh.instanceColor.needsUpdate=!0)}},Ph=class{renderer;scene=new $s;camera=new Cn(32,1,.5,320);tex=mm();car;fx=new Sd(900,Et.real?this.tex.soft:void 0);real=Et.real;yaw=0;zoom=56;shake=0;title=!0;cursor={x:0,y:0};aimPoint=new F;sky=new ao(11061464,3949624,1.35);hunter;marks=[];birds;flock={t:99,x:0,z:0,a:0};sun=new co(14674144,2.4);lamp=new lo(16769704,150,40,.5,.7,1.2);lights=[];cells=[];mages=new Map;shots=new Map;picks=new Map;net;orb;arrow;smoke=0;beams=[];warn;ring;behind=new ln(1,1,{type:bn});pixels=new fe;cue;lane;grip;cones=new Map;cargo=[];shields=new Map;domes=new Map;rays=new Map;camp=new $e;gateGlow;focus=new F(0,0,60);shafts=[];flies;fly=[];composer;bloom;constructor(e,t){let n=this.renderer=e;n.shadowMap.enabled=!0,n.shadowMap.type=ir,n.toneMapping=rr,n.toneMappingExposure=1.25;let i=this.scene;if(i.fog=new Ga(Md,.0075),i.background=new Le(Md),this.real){let a=new na(n);i.environment=a.fromScene(new Sh,.04).texture,i.environmentIntensity=.42,a.dispose()}i.add(this.sky,this.sun,this.sun.target,this.lamp,this.lamp.target,this.fx.mesh),this.sun.castShadow=!0,this.sun.shadow.mapSize.set(Et.lite?1024:2048,Et.lite?1024:2048),Object.assign(this.sun.shadow.camera,{left:-46,right:46,top:46,bottom:-46,near:1,far:160}),this.sun.shadow.bias=-6e-4,this.sun.shadow.normalBias=.05;for(let a=0;a<3;a++){let o=this.glow(16742954,2.4);o.visible=!1,o.material.fog=!1,this.cells.push(o),i.add(o)}for(let a=0;a<(Et.lite?3:5);a++){let o=new tr(16777215,0,13,1.6);this.lights.push(o),i.add(o)}this.grow(t),this.car=new Th(this.tex,t.world),i.add(this.car.root),this.buildRam(),this.warn=new Ne(new an(1,1).rotateX(-Math.PI/2).translate(0,0,-.5),new et({color:Jt.bolt.color,transparent:!0,opacity:.4,depthTest:!1,blending:Ft})),this.warn.visible=!1,i.add(this.warn),this.tools(),this.fireflies(),this.stalker();let r=new ln(1,1,{type:bn,samples:Et.lite?2:4});this.real&&!Et.lite&&(r.depthTexture=new vi(1,1)),this.composer=new gh(n,r),this.composer.addPass(new xh(i,this.camera)),this.real&&!Et.lite&&this.composer.addPass(this.ao=new wh(this.camera)),this.bloom=new oa(new fe(1,1),.62,.75,.75),this.composer.addPass(this.bloom),this.composer.addPass(new aa({uniforms:{tDiffuse:{value:null}},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`const float REAL=${this.real?"1.":"0."};varying vec2 u;uniform sampler2D tDiffuse;void main(){vec4 c=texture2D(tDiffuse,u);vec2 d=(u-.5)*vec2(1.15,1.);c.rgb*=mix(1.,.16,smoothstep(.36,.78,length(d)));float l=dot(c.rgb,vec3(.2126,.7152,.0722));c.rgb=mix(c.rgb,vec3(l),.16*REAL);c.rgb*=mix(1.,.72+.5*smoothstep(0.,.5,l),REAL);c.rgb*=1.+(fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)-.5)*.07*REAL;gl_FragColor=c;}`})),this.composer.addPass(new bh),this.pickTitleYaw(t.world.obstacles,t.car.x,t.car.z),this.resize(),this.warm(t)}titleYaw=.75;pickTitleYaw(e,t,n){let i=1e9;for(let r=0;r<48;r++){let a=r/48*Math.PI*2-Math.PI,o=Math.abs(Math.abs(a)-.75)*4;for(let l of e)for(let c of[8,13,18,24])for(let h of[-.2,0,.2]){let d=Math.hypot(t+st(a+h)*c-l.x,n+rt(a+h)*c-l.z),u=l.kind==="moss"?9:l.kind==="pine"?4.5:l.r+1.5;o+=Math.max(0,u-d)}o<i&&(i=o,this.titleYaw=a)}}land=new $e;seed="";heist=null;grow(e){let t=this.land;this.land=new $e,this.seed=e.world.key,this.cover.clear(),this.rocks.clear(),this.down.clear(),this.falling=[],this.shafts=[],this.camp=new $e;for(let r of e.cover)r.kind!=="pine"&&r.kind!=="moss"&&this.rocks.add(r.id);pd(e.world),this.terrain(e.world),this.nature(e.cover,e),this.gateway(e.world.gate),this.homestead();let n=(r,a)=>this.glow(r,a),i=ym(e.world,this.tex,(r,a,o,l)=>this.instanced(r,a,o,l),n,this.land);this.heist=e.heist?new Rh(e.world,this.tex,n):null,this.heist&&(this.heist.lamps=i,this.land.add(this.heist.root)),this.scene.remove(t),this.scene.add(this.land),t.traverse(r=>{if(r instanceof Ne){r.geometry.dispose();for(let a of[r.material].flat())a.userData.own&&a.map?.dispose(),a.dispose();r instanceof Kn&&r.dispose()}})}reset(e){let t=e.world.key!==this.seed;t?(this.grow(e),this.pickTitleYaw(e.world.obstacles,e.car.x,e.car.z)):pd(e.world),this.car.world=e.world;for(let n of this.mages.values())this.scene.remove(n.root);for(let n of this.shots.values())this.drop(n);for(let n of this.picks.values())this.scene.remove(n);for(let n of this.cones.values())n.visible=!1;for(let n of this.shields.values())this.scene.remove(n);this.shields.clear();for(let n of[this.domes,this.rays]){for(let i of n.values())this.scene.remove(i);n.clear()}this.mages.clear(),this.shots.clear(),this.picks.clear(),this.syncCover(e),this.flock.t=99,this.yaw=0,this.focus.set(e.car.x,Ge(e.car.x,e.car.z),e.car.z),t&&this.warm(e)}all=!1;kept=new WeakSet;warm(e){let{x:t,z:n}=e.car,i={title:this.title,touch:this.touch},r=u=>({x:t+(u%5-2)*3,z:n-6-Math.floor(u/5)*3}),a=D.spells&&["fire","water","stone","wind","bolt"].map((u,f)=>({...e.mages.find(p=>p.el===u)??e.mages[0],id:9e3+f,el:u,...r(f),state:"alert",cast:.6,castYaw:0,shield:f%2===0,level:2,t:0})),o=["fire","water","stone","wind","reflect","shard","bullet"],l=(u,f,p=!1)=>({id:9100+f,kind:u,...r(f+5),y:1,vx:0,vz:5,r:.6,life:2,age:.6,damage:1,grip:0,perfect:p}),c=Object.assign(Object.create(e),{world:Object.assign(Object.create(e.world),{obstacles:[],pickups:[...qt,"repair","cell"].map((u,f)=>({...r(f),kind:u,taken:!1,n:1}))}),mages:a,shots:[...o.map((u,f)=>l(u,f)),l("reflect",7,!0),l("bullet",8,!0)],car:{...e.car,net:!0,charged:9,cells:3,disguise:.5,hp:20},orb:{angle:0,turned:1},gust:{id:9103,held:.3},decoy:{x:t,z:n,yaw:0,t:5},fogs:[{x:t,z:n,t:5}],carry:Object.fromEntries(qt.map(u=>[u,1])),modules:new Set([...e.modules,"core"]),gateOpen:!0,hunter:Object.assign(Object.create(e.hunter),{state:"hunt",x:t+6,z:n-12,marks:[{x:t,z:n,t:.5}],charge:1,dread:.5})});this.title=!1,a.forEach((u,f)=>{let p=u;f%2?p.point=!0:p.raid={sack:[]}}),this.draw(c,1/60,!1),this.play([{t:"break",x:t,z:n,el:"fire"},{t:"bolt",x:t,z:n,x2:t+5,z2:n},{t:"blast",x:t,z:n,r:3}],c);for(let u of a)Object.assign(u,{state:"stun",t:1});this.draw(c,1/60,!1);for(let u of a)u.state="patrol";c.car.crouch=!0;let h=this.composer.readBuffer,d=this.renderer;this.draw(c,1/60,!1),d.setRenderTarget(h),d.compile(this.scene,this.camera),d.setRenderTarget(null),this.all=!0,this.draw(c,1/60),this.all=!1;for(let u of d.info.programs??[])this.kept.has(u)||(this.kept.add(u),u.usedTimes++);for(let u of this.shards)this.scene.remove(u.o),u.o.material.dispose();this.shards=[];for(let u of this.beams)this.drop(u.o);this.beams=[],this.fx.clear(),this.shake=0,Object.assign(this,i),this.reset(e),this.draw(e,1/60,!1)}reveal(){let e=[];return this.scene.traverse(t=>{t.isLight||(e.push([t,t.visible,t.frustumCulled]),t.visible=!0,t.frustumCulled=!1)}),()=>{for(let[t,n,i]of e)t.visible=n,t.frustumCulled=i}}dispose(){this.scene.traverse(e=>{let t=e;if(t.geometry&&t.geometry.dispose(),t.material)for(let n of[t.material].flat())n.userData.own&&n.map?.dispose(),n.dispose();e instanceof Kn&&e.dispose()});for(let e of this.pool.values())for(let t of e)this.scrap(t);this.pool.clear();for(let e of Object.values(this.tex).flat())for(let t of e instanceof In?[e]:[e.a,e.b,e.leg])zs.get(t)?.bump?.dispose(),t.dispose();this.scene.environment?.dispose(),this.litter?.dispose(),this.sun.shadow.dispose(),this.behind.dispose(),this.ao?.dispose(),this.bloom.dispose(),this.composer.dispose()}quality(e){this.ao&&(this.ao.enabled=e.ao),this.every=e.every}every=1;ao;touch=!1;tock=0;wide=1;high=1;lift=0;far=1;resize(e=Math.min(devicePixelRatio,1.5)){let t=this.renderer.domElement,n=this.wide=t.clientWidth||innerWidth,i=this.high=t.clientHeight||innerHeight;this.renderer.setPixelRatio(e),this.renderer.setSize(n,i,!1),this.composer.setPixelRatio(e),this.composer.setSize(n,i),this.bloom.setSize(n*e/2,i*e/2),this.camera.aspect=n/i,this.lift?this.camera.setViewOffset(n,i,0,this.lift,n,i):this.camera.clearViewOffset(),this.camera.updateProjectionMatrix(),this.scene.fog.density=.0075/this.far}terrain(e){let{tex:t,span:n}=gm(e),i=8,r=50,a=i*r,o=n/a,l=a+3,c=new Float32Array(l*l);for(let u=0;u<l;u++)for(let f=0;f<l;f++)c[u*l+f]=Ge((f-1)*o-n/2,(u-1)*o-n/2);let h=Mt(Kt(t,{vertexColors:!0,roughness:.95}),{ground:!0});h.userData.own=!0;for(let u=0;u<i;u++)for(let f=0;f<i;f++){let p=new an(1,1,r,r),{position:x,normal:m,uv:g}=p.attributes,v=new Float32Array(x.count*3);for(let y=0;y<=r;y++)for(let w=0;w<=r;w++){let S=y*(r+1)+w,b=f*r+w,_=u*r+y,E=(_+1)*l+b+1,I=c[E],U=c[E-1]-c[E+1],B=c[E-l]-c[E+l],k=Math.hypot(U,o*2,B);x.setXYZ(S,b*o-n/2,I,_*o-n/2),m.setXYZ(S,U/k,o*2/k,B/k),g.setXY(S,b/a,1-_/a);let O=Gi.clamp(.98+I*.13,.5,1.5);v.set([O,O,O*.94],S*3)}p.setAttribute("color",new $t(v,3));let M=new Ne(p,h);M.receiveShadow=!0,this.land.add(M)}let d=new Ne(new Tn(200,16,12),new hn({side:_n,depthWrite:!1,fog:!1,vertexShader:"varying vec3 v;void main(){v=normalize(position);gl_Position=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.);}",fragmentShader:`varying vec3 v;void main(){float h=clamp(floor((v.y+.02)*22.)/22.,0.,1.);vec3 a=vec3(${new Le(Md).toArray().map(u=>u.toFixed(4))}),b=vec3(.10,.26,.24);gl_FragColor=vec4(mix(a,b,smoothstep(0.,.5,h)),1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}));d.name="sky",d.frustumCulled=!1,this.land.add(d)}instanced(e,t,n,i=!0){let r=new Map;for(let a of n){let o=Math.floor(a.x/48)*100+Math.floor(a.z/48),l=r.get(o);l?l.push(a):r.set(o,[a])}for(let a of r.values()){let o=new Kn(e,t,a.length);a.forEach((l,c)=>{if(o.setMatrixAt(c,ur.compose(Ot.set(l.x,l.y,l.z),Ds.setFromEuler(Ih.set(0,l.ry,0)),qo.set(...l.s))),l.c!==void 0&&o.setColorAt(c,Ls.setHex(l.c)),l.id!==void 0&&l.id>=0){let h=this.cover.get(l.id)??[];h.push({m:o,i:c,o:new _t().copy(ur)}),this.cover.set(l.id,h)}}),o.castShadow=i,o.receiveShadow=!0,o.computeBoundingSphere(),this.land.add(o)}}cover=new Map;falling=[];down=new Set;rocks=new Set;pose(e,t,n,i,r,a,o=1){let l=Ge(t,n),c=new _t().makeTranslation(t,l-a,n).multiply(new _t().makeRotationAxis(new F(Math.cos(i),0,-Math.sin(i)),r)).multiply(new _t().makeScale(o,o,o)).multiply(new _t().makeTranslation(-t,-l,-n));for(let h of this.cover.get(e)??[])h.m.setMatrixAt(h.i,ur.multiplyMatrices(c,h.o)),h.m.instanceMatrix.needsUpdate=!0}fall(e){for(let t of this.falling){t.t+=e;let n=Math.min(1,t.t/1.1),i=Math.max(0,t.t-1.6)*2.2;t.tree?this.pose(t.id,t.x,t.z,t.a,n*n*1.5,i,t.t>3?0:1):this.pose(t.id,t.x,t.z,t.a,0,0,Math.max(0,1-t.t*5))}this.falling=this.falling.filter(t=>t.t<3.1)}ghost=null;clouds=new Map;shell=new et({color:3121092,transparent:!0,opacity:.45,fog:!1});illusions(e,t){e.decoy&&!this.ghost&&(this.ghost=this.car.root.clone(!0),this.ghost.traverse(n=>{n instanceof Ne?(n.material=this.shell,n.castShadow=n.receiveShadow=!1):(n instanceof rs||n instanceof os)&&(n.visible=!1)}),this.scene.add(this.ghost)),!e.decoy&&this.ghost&&(this.scene.remove(this.ghost),this.ghost=null),this.shell.opacity=.42+Math.sin(t*23)*.07+(Math.sin(t*5.3)>.94?.3:0);for(let n of e.fogs)if(!this.clouds.has(n)){let i=[];for(let r=0;r<26;r++){let a=r*2.4,o=D.steam.radius*(.35+.65*Math.sqrt(r/26)),l=n.x+Math.cos(a)*o,c=n.z+Math.sin(a)*o,h=new rs(new ss({map:this.tex.soft,color:14478312,transparent:!0,opacity:0,depthWrite:!1,rotation:r}));h.position.set(l,Ge(l,c)+1.8+r%3*.7,c),i.push(h),this.scene.add(h)}this.clouds.set(n,i)}for(let[n,i]of this.clouds){let r=n.t,a=e.fogs.includes(n),o=D.steam.time-r;if(!a){for(let l of i)this.scene.remove(l),l.material.dispose();this.clouds.delete(n);continue}i.forEach((l,c)=>{l.material.opacity=.42*Math.min(1,o*2.2)*Math.min(1,r/1.8),l.scale.setScalar((7.5+c%4)*Math.min(1,.4+o*1.4)),l.material.rotation=c+t*.12*(c%2?1:-1)})}}syncCover(e){this.falling=[];let t=new Set(e.world.obstacles.map(n=>n.id));for(let n of this.cover.keys())t.has(n)!==!this.down.has(n)&&(this.pose(n,0,0,0,0,0,t.has(n)?1:0),t.has(n)?this.down.delete(n):this.down.add(n))}litter;nature(e,t){let n=this.tex,i=un(t.world.seed+5),r=G=>e.filter(Y=>Y.kind===G),a=Kt,o=this.real,l=Mt(a(n.pine,{side:Wt,forceSinglePass:!0}),{trunk:!0}),c=Mt(a(n.moss,{side:Wt,forceSinglePass:!0}),{trunk:!0}),h=Mt(a(n.leafA,{alphaTest:.5,side:Wt,forceSinglePass:!0}),{leaf:!0}),d=Mt(a(n.leafB,{alphaTest:.5,side:Wt,forceSinglePass:!0}),{leaf:!0}),u=(G,Y,K)=>{let se=G.attributes.uv;for(let de=0;de<se.count;de++)se.setXY(de,se.getX(de)*Y,se.getY(de)*K);return G},p=o?[((G,Y)=>{let K=G.attributes.position;for(let se=0;se<K.count;se++){let de=K.getX(se),le=K.getY(se),be=K.getZ(se),Ce=Math.atan2(be,de),ie=1+Y*(Math.sin(Ce*5+le*.7)*.5+Math.sin(Ce*9-le*1.1)*.35)+Math.max(0,1.6-le)*.2*Math.max(0,Math.sin(Ce*4));K.setX(se,de*ie),K.setZ(se,be*ie)}return G.computeVertexNormals(),G})(u(new cn(.3,1.1,18,20,24,!0),2,5).translate(0,9,0),.07)]:[u(new cn(.35,1,18,8,1),2,5).translate(0,9,0),u(new cn(1,1.7,.9,8,1),2,.4).translate(0,.3,0)];for(let G=0;G<7;G++)p.push(Qt(.12,.12,1.6).rotateX(-.35).translate(0,0,1.2).rotateY(G*2.4).translate(0,2.4+G*.75,0));let x=[];if(o)for(let G=0;G<13;G++){let Y=G/12,K=4.4*(1-Y)**.85+.7,se=5.6+G*1.02,de=Math.round(9-Y*3);for(let le=0;le<de;le++){let be=K*(.8+i()*.35);x.push(ud(new an(be*.85,be,1,2).translate(0,-be/2,0).rotateX(Math.PI/2-.42-i()*.3-(1-Y)*.12).rotateZ((i()-.5)*.3).rotateY(le/de*6.283+G*1.7+i()*.4).translate(0,se+i()*.5,0),0,se-2.2,0))}}else for(let G=0;G<8;G++){let Y=G/7,K=4.6*(1-Y)+.7;x.push(u(new cn(K*.12,K,3.4-Y,9,1,!0),Math.max(2,Math.round(5-Y*3)),1).rotateY(G*1.3).rotateX((i()-.5)*.12).translate(0,6.6+G*1.75,0))}let m=G=>hi(G.map(Y=>Y.index?Y.toNonIndexed():Y)),g=m(p),v=m(x),M=(G,Y)=>({x:G.x,y:Ge(G.x,G.z)-.5,z:G.z,ry:G.rot,s:[G.r,Y,G.r],id:G.id}),y=[];for(let G=0;G<250;G++){let Y=i()*6.28,K=qe+6+i()*7,se=Math.cos(Y)*K,de=Math.sin(Y)*K;Math.hypot(se-t.world.gate.x*1.08,de-t.world.gate.z*1.08)>15&&y.push({kind:"pine",x:se,z:de,r:.8+i()*.5,h:18+i()*9,rot:i()*6,id:-1})}let w=[...r("pine"),...y],S=()=>[16777215,14215376,11849664,15130808][Math.floor(i()*4)];this.instanced(g,l,w.map(G=>M(G,G.h/18))),this.instanced(v,h,w.map(G=>({...M(G,G.h/18),s:[.6+G.r*.25,G.h/18,.6+G.r*.25],c:S()})));for(let G=0;G<2;G++){let Y=un(60+G),K=[],se=[],de=(be,Ce,ie,we,Se)=>{let De=[be.clone()],Ae=be.clone(),ot=Ce.clone();for(let Je=0;Je<5;Je++)ot.add(new F((Y()-.5)*.8,(Y()-.35)*.5,(Y()-.5)*.8)).normalize(),Ae.addScaledVector(ot,ie/5),De.push(Ae.clone());let Xe=new as(new ki(De),o?16:8,1,o?12:6),pt=Xe.attributes.position,yt=Xe.attributes.normal;for(let Je=0;Je<pt.count;Je++){let X=Math.floor(Je/(o?13:7))/(o?16:8),Vt=we*(1-X*.7)*(o?.88+Pt(Je*.37,ie*9)*.3:1);pt.setXYZ(Je,pt.getX(Je)-yt.getX(Je)*(1-Vt),pt.getY(Je)-yt.getY(Je)*(1-Vt),pt.getZ(Je)-yt.getZ(Je)*(1-Vt))}if(K.push(u(Xe,ie/3,we*2.2+.3)),Se>0)for(let Je=0;Je<3;Je++){let X=De[2+Je];de(X,new F(Math.cos(Je*2.2+G*2+Y()),.35+Y()*.4,Math.sin(Je*2.2+G*2+Y())).normalize(),ie*.62,we*.45,Se-1)}else for(let Je=0;Je<2;Je++){let X=De[3+Je*2]??De[5];if(o)for(let Vt=0;Vt<9;Vt++){let xt=1.3+Y()*1.1,Nt=X.x+(Y()-.5)*2.2,Pe=X.y+(Y()-.4)*1.3,Yt=X.z+(Y()-.5)*2.2;se.push(ud(new an(xt,xt).rotateX(-.5-Y()*1.6).rotateY(Y()*6.28).translate(Nt,Pe,Yt),X.x,X.y-.9,X.z))}else se.push(new js(1.5+Y()*.8,1.7,7,1,!0).rotateY(Y()*6).translate(X.x,X.y-.2,X.z))}};de(new F(0,-.4,0),new F((G-.5)*.3,1,.1).normalize(),7.5,1.05,2);for(let be=0;be<6;be++){let Ce=be*1.05+Y()*.4;K.push(u(new as(new ki([new F(0,1.1,0),new F(Math.cos(Ce)*1.2,.45,Math.sin(Ce)*1.2),new F(Math.cos(Ce+.3)*2.6,.05,Math.sin(Ce+.3)*2.6),new F(Math.cos(Ce)*3.6,-.5,Math.sin(Ce)*3.6)]),o?12:6,.3,o?9:5),1.4,.7))}let le=r("moss").filter((be,Ce)=>Ce%2===G).map(be=>M(be,1));le.forEach(be=>{let Ce=be.s[0]/1.25;be.s=[Ce,Ce,Ce],be.y+=.2}),this.instanced(m(K),c,le),this.instanced(m(se),d,le.map(be=>({...be,c:S()})))}let b=Mt(Kt(n.stone,{vertexColors:!0}),{keep:4.5}),_=Mt(Kt(n.brick,{vertexColors:!0}),{keep:3.8}),E=G=>{let Y=G.attributes.normal,K=G.attributes.position,se=new Float32Array(Y.count*3);for(let de=0;de<Y.count;de++){let le=Y.getY(de),be=o?Gi.smoothstep(le+(Pt(K.getX(de)*5+30,K.getZ(de)*5+30)-.5)*.7,.35,.85):+(le>.55),Ce=[.9-.28*be,.93+.02*be,.88-.48*be],ie=.55+Math.min(.45,Math.max(0,K.getY(de)+.2)*.5);se.set(Ce.map(we=>we*ie),de*3)}return G.setAttribute("color",new $t(se,3)),G},I=(G,Y=1)=>{let K=un(G),se=[];for(let de=0;de<6;de++){let le=de?.45+K()*.5:1.15,be=de*1.26+K(),Ce=de?.62:0,ie=de?le*(.9+K()*.5):1.75;se.push(Qt(le*1.25,ie,le*1.15,U*Y).rotateX((K()-.5)*.35).rotateZ((K()-.5)*.35).rotateY(K()*3).translate(Math.cos(be)*Ce,ie*.38,Math.sin(be)*Ce))}return E(m(se))},U=.3;for(let G=0;G<3;G++){let Y=o?E(Do(80+G,.35,.1,.34,10).scale(1.05,1.02,1.05).translate(0,.42,0)):I(80+G,1.8),K=(de,le)=>({x:de.x,y:Ge(de.x,de.z)-.4,z:de.z,ry:de.rot,s:[de.r,le,de.r],id:de.id});this.instanced(Y,b,e.filter((de,le)=>(de.kind==="rock"||de.kind==="low")&&le%3===G).map(de=>K(de,(de.h+.3)/1.45)));let se=[];for(let de=0;de<290;de++){let le=(i()*2-1)*qe,be=(i()*2-1)*qe,Ce=.12+i()*.3;se.push({x:le,y:Ge(le,be),z:be,ry:i()*6,s:[Ce,Ce,Ce]})}this.instanced(o?E(Do(70+G,.35,0,.34,3)):Y,b,se,!1)}for(let G=0;G<2;G++){let Y=un(90+G),K=[];for(let se=0;se<6;se++){let de=1.9-se*.12;K.push(Qt(de+Y()*.3,.24,de+Y()*.3,.7).rotateY(Y()*.7).scale(1,.95,1).translate((Y()-.5)*.35,.08+se*.19,(Y()-.5)*.35))}this.instanced(E(o?Do(95+G,.8,.26,.42,10).scale(.98,.56,.98).translate(0,.55,0):m(K)),b,r("cliff").filter((se,de)=>de%2===G).map(se=>({x:se.x,y:Ge(se.x,se.z)-2,z:se.z,ry:se.rot,s:[se.r,se.h+1.4,se.r]})))}let B=[];if(o)for(let G=0;G<6;G++)for(let Y=-1;Y<=1;Y++)B.push(Qt(.62+i()*.08,.165,.74+i()*.16,.45).rotateY((i()-.5)*.1).translate(Y*.46+(G%2-.5)*.2,.083+G*.166,(i()-.5)*.08));this.instanced(E(o?m(B):Qt(1.36,1,.8,.55).translate(0,.5,0)),_,r("wall").map(G=>({x:G.x,y:Ge(G.x,G.z)-1.2,z:G.z,ry:G.rot,s:[1,G.h+.9,1],id:G.id}))),this.instanced(u(new cn(.62,.62,1.3,o?24:9),2,.5).rotateZ(Math.PI/2),c,r("log").map(G=>({x:G.x,y:Ge(G.x,G.z)+.4,z:G.z,ry:G.rot,s:[1.15,1,1],id:G.id})));let k=(G,Y,K,se=0)=>{let de=[];for(let Ce=0;Ce<K;Ce++)de.push(new an(G,Y).translate(0,Y/2,0).rotateX(se).rotateY(Ce/K*(se?6.283:Math.PI)));let le=m(de),be=le.attributes.normal;for(let Ce=0;Ce<be.count;Ce++)be.setXYZ(Ce,0,1,0);return le},O={alphaTest:.5,side:Wt,forceSinglePass:!0},q=[],A=[];for(let G=0;G<(o?Et.lite?16e3:33e3:Et.lite?14e3:2e4);G++){let Y=(i()*2-1)*qe,K=(i()*2-1)*qe;if(Math.hypot(Y,K)>qe)continue;let se=t.world.roadDist(Y,K),de=Pt(Y*.16,K*.16);if(se<1.8+de*2||de<.35||t.world.clearings.some(be=>Math.hypot(Y-be.x,K-be.z)<be.r*.6)&&i()<.75)continue;let le=.6+i()*.7;(i()<.13?A:q).push({x:Y,y:Ge(Y,K)-.05,z:K,ry:i()*6,s:[le,le*(.7+i()*.5),le],c:S()})}for(let G of t.world.ferns)for(let Y=0;Y<34;Y++){let K=i()*6.28,se=Math.sqrt(i())*G.r,de=G.x+Math.cos(K)*se,le=G.z+Math.sin(K)*se,be=1.5+i()*.7;A.push({x:de,y:Ge(de,le)-.05,z:le,ry:i()*6,s:[be,be*1.1,be],c:o?new Le().setHSL(.24+i()*.06,.32,.36+i()*.16).getHex():10272904})}this.instanced(k(.9,.75,2),Mt(a(n.grass,O),{ground:!0,flat:!0}),q,!1);let T=()=>{let G=[];for(let Y=0;Y<9;Y++){let K=new an(.46,1.15,2,5).translate(0,.575,0),se=K.attributes.position;for(let le=0;le<se.count;le++){let be=se.getY(le)/1.15,Ce=.35+be*1.25,ie=be*1.05;se.setXYZ(le,se.getX(le),Math.cos(Ce*.75)*ie-Math.abs(se.getX(le))*.35,Math.sin(Ce*.75)*ie)}K.computeVertexNormals();let de=K.attributes.normal;for(let le=0;le<de.count;le++){let be=de.getX(le)*.6,Ce=de.getZ(le)*.6;de.setXYZ(le,be,1,Ce)}K.normalizeNormals(),G.push(K.scale(1,.85+Y%3*.15,1).rotateY(Y/9*6.283+Y%2*.2))}return m(G)};if(this.instanced(o?T():k(.7,1.1,6,.75),Mt(a(n.fern,O),{ground:!0,flat:!0}),A,!1),o){let G=[],Y=[];for(let K=0;K<(Et.lite?5e3:11500);K++){let se=(i()*2-1)*qe,de=(i()*2-1)*qe;if(Math.hypot(se,de)>qe||t.world.roadDist(se,de)<2.2&&i()<.7)continue;let le=1.3+i()*1.2;i()<.8?G.push({x:se,y:Ge(se,de)+.06,z:de,ry:i()*6,s:[le,1,le],c:S()}):Y.push({x:se,y:Ge(se,de)+.05,z:de,ry:i()*6,s:[.5+i(),.6+i()*.8,.6+i()*.8]})}this.instanced(new an(1,1).rotateX(-Math.PI/2+.12),Mt(a(this.litter??=am(),O),{ground:!0,flat:!0}),G,!1),this.instanced(new cn(.03,.05,1.3,5).rotateZ(Math.PI/2),Mt(a(n.pine),{ground:!0}),Y,!1)}let z=[];for(let G of e)if(G.kind==="rock"||G.kind==="pine"||G.kind==="moss"){let Y=Math.round(6+G.r*5);for(let K=0;K<Y;K++){let se=K/Y*6.28+i()*.3,de=G.r*(G.kind==="rock"?1.1:1.25)+.25,le=G.x+Math.cos(se)*de,be=G.z+Math.sin(se)*de,Ce=.75+i()*.5;z.push({x:le,y:Ge(le,be)-.05,z:be,ry:i()*6,s:[Ce,Ce,Ce],c:15269824,id:G.id})}}this.instanced(k(.9,.75,2),Mt(a(n.grass,{...O,emissiveMap:n.grass,emissive:6978128}),{ground:!0,flat:!0}),z,!1);let N=[],V=[],J=[],te=new Le,Me=(G,Y)=>Mh(G,Y,"accent",te).getHex(),Z=(G,Y,K)=>{let se=3+Math.floor(i()*4),de=Ge(G,Y),le=Me(G,Y);for(let be=0;be<se;be++){let Ce=i()*6.28,ie=i()*1.1*K,we=G+Math.cos(Ce)*ie,Se=Y+Math.sin(Ce)*ie,De=(.13+i()*.2)*K,Ae=De*(1.5+i()*2.5),ot=Ge(we,Se);N.push({x:we,y:ot+Ae,z:Se,ry:Ce,s:[De*1.7,De*.9,De*1.7],c:le},{x:we,y:ot+Ae+De*.6,z:Se,ry:Ce,s:[De,De*.7,De],c:le}),V.push({x:we,y:ot+Ae/2,z:Se,ry:Ce,s:[De*.4,Ae,De*.4]})}J.push({x:G,y:de+.9,z:Y,ry:0,s:[5.5*K,1,5.5*K],c:le})};for(let G of e)if(G.kind==="moss"&&i()<.8||G.kind==="log"&&i()<.12||G.kind==="rock"&&i()<.45||G.kind==="pine"&&i()<.16){let Y=i()*6.28,K=G.r+.9;Z(G.x+Math.cos(Y)*K,G.z+Math.sin(Y)*K,.8+i()*.5)}for(let G of t.world.ferns)Z(G.x,G.z,1);this.instanced(o?new Tn(.55,16,8,0,6.2832,0,1.75):new wt(1,1,1),Bo(new et({color:new Le(2.4,2.4,2.4).multiplyScalar(o?.7:1)})),o?N.filter((G,Y)=>Y%2===0):N,!1),this.instanced(o?new cn(.4,.6,1,10):new wt(1,1,1),Mt(new Vn({color:10135696})),V,!1),this.instanced(new an(1,1).rotateX(-Math.PI/2),Bo(new et({map:n.soft,transparent:!0,opacity:.42,depthWrite:!1,blending:Ft})),J,!1);let me=(G,Y,K,se)=>{let de=new Ne(new an(K,30),new et({map:n.shaft,color:Mh(G,Y,"mist").lerp(new Le(16773832),.45),transparent:!0,opacity:se,depthWrite:!1,side:Wt,forceSinglePass:!0,blending:Ft,fog:!1}));de.position.set(G,Ge(G,Y)+12,Y),de.rotation.z=.5,de.userData.o=se,this.shafts.push(de),this.land.add(de)};for(let G of t.world.clearings)for(let Y=0;Y<4;Y++)me(G.x+(i()-.5)*G.r*2,G.z+(i()-.5)*G.r*2,2.5+i()*4,.2);for(let G=0;G<100;G++){let Y=i()*6.28,K=Math.sqrt(i())*qe*.92;me(Math.cos(Y)*K,Math.sin(Y)*K,1.5+i()*3.5,.15)}}stalker(){this.hunter=new Eh(this.tex.glow),this.hunter.root.visible=!1,this.scene.add(this.hunter.root);let e=(n,i,r)=>{let a=new Ne(n.rotateX(-Math.PI/2),new et({color:i,transparent:!0,opacity:r,depthTest:!1,depthWrite:!1,blending:Ft,fog:!1}));return a.renderOrder=6,a};for(let n=0;n<8;n++){let i=new $e;i.add(e(new Fi(.94,1,this.real?64:16),16730658,.95),e(new Wr(.94,this.real?64:16),16726556,.3)),i.visible=!1,this.marks.push(i),this.scene.add(i)}let t=new Gt;t.setAttribute("position",new lt([0,0,-.3,0,0,.35,-1,.45,.1,0,0,-.3,1,.45,.1,0,0,.35],3)),this.birds=new Kn(t,new et({color:329738,side:Wt,forceSinglePass:!0}),26),this.birds.frustumCulled=!1,this.birds.visible=!1,this.scene.add(this.birds)}drawStalker(e,t,n){let i=e.hunter,r=this.hunter,a=Ge(i.x,i.z),o=i.state==="dead",l=i.state==="leave"?i.t*5:0;r.root.visible=!this.title&&(i.here||i.state==="leave"&&i.t<2||o&&i.t<3),r.root.scale.setScalar(o?Math.max(.01,1-i.t/3):1),o&&i.t<3&&this.fx.add(i.x,a+3,i.z,Math.random()<.5?16765514:16734762,{n:4,speed:7,up:5,life:1,size:.3,spread:1.6}),r.root.position.set(i.x,a+l,i.z),r.root.rotation.y=i.yaw,r.root.visible&&(r.pose(i.state,Math.min(1,i.charge),i.state==="hunt"||i.state==="search",n,t),Math.random()<.7&&this.fx.add(i.x,a+.4+l,i.z,10465472,{speed:1.5,up:.8,life:1.3,size:.4,spread:2.4})),this.cone(e,{id:-1,x:i.x,z:i.z,yaw:i.yaw,sense:i.state==="hunt"?1:i.sense,warm:!1},!this.title&&(i.state==="search"||i.state==="hunt"),i.sight(),D.hunter.halfAngle,i.state==="hunt"?.4:1.2),this.marks.forEach((h,d)=>{let u=i.marks[d];if(h.visible=!!u,!u)return;let f=1-Math.min(1,u.t/D.hunter.fuse);h.position.set(u.x,Ge(u.x,u.z)+.5,u.z),h.scale.setScalar(D.hunter.blast),h.children[1].scale.set(f,1,f)}),this.fall(t),this.illusions(e,n),this.flyShards(t),this.guide(e,t,n),this.gunArc(e),this.sky.intensity=1.35*(1-.4*(this.title?0:i.dread)),this.sun.intensity=2.4*(1-.45*(this.title?0:i.dread));let c=this.flock;if(this.birds.visible=(c.t+=t)<6,this.birds.visible){for(let h=0;h<26;h++){let d=Math.max(0,c.t-h*.04)*(9+h%5),u=c.a+Math.sin(h*7)*.5,f=c.x+Math.sin(h*12.9)*9+st(u)*d,p=c.z+Math.cos(h*4.7)*9+rt(u)*d,x=Math.sin(n*22+h*2),m=.5+h%4*.1;this.birds.setMatrixAt(h,ur.compose(Ot.set(f,Ge(f,p)+6+d*.32,p),Ds.setFromEuler(Ih.set(0,u,0)),qo.set(m,m*x*1.8,m)))}this.birds.instanceMatrix.needsUpdate=!0}}fireflies(){this.flies=new Kn(this.real?new li(.5,1):new wt(1,1,1),new et({color:new Le(3,3,3)}),130),this.flies.frustumCulled=!1;for(let t=0;t<130;t++)this.fly.push({x:999,z:999,y:0,s:Math.random()*100}),this.flies.setColorAt(t,Ls.setHex(16762954));this.scene.add(this.flies)}gateway(e){let t=Math.atan2(-e.x,-e.z),n=new $e,i=Mt(Kt(this.tex.brick)),r=(m,g,v,M,y,w,S=i)=>{let b=new Ne(Qt(m,g,v,.55),S);return b.position.set(M,y,w),b.castShadow=!0,n.add(b),b};r(1.8,7,1.8,-4.6,3,0),r(1.8,7,1.8,4.6,3,0),r(12,1.2,1.6,0,6.9,0),r(9,.9,1.3,0,7.9,0,Mt(Kt(this.tex.wood)));let a=new et({color:16730658}),o=new et({color:16761677}),l=(m,g,v,M,y)=>{for(let[S,b]of[[.7,.75],[.95,.45]]){let _=new Ne(this.real?new Tn(.5,18,12).scale(1.05*y,.85*y,1.05*y):new wt(S*y,b*y,S*y),a);_.position.set(g,v,M),m.add(_)}let w=new Ne(new wt(.3*y,.2*y,.3*y),o);w.position.set(g,v-.5*y,M),m.add(w)};this.gateGlow=new $e;for(let m=0;m<5;m++)l(this.gateGlow,-3+m*1.5,5.6-Math.sin((m+.5)/5*Math.PI)*.4,0,.9);n.add(this.gateGlow),this.beacon=new Ne(new an(9,60).translate(0,26,0),new et({map:this.tex.shaft,transparent:!0,depthWrite:!1,side:Wt,forceSinglePass:!0,blending:Ft,fog:!1})),this.beacon.position.set(e.x,Ge(e.x,e.z),e.z),this.land.add(this.beacon),n.position.set(e.x,Ge(e.x,e.z)-.5,e.z),n.rotation.y=t,this.land.add(n);let c=new $e,h=un(12),d=m=>new et({color:m,fog:!1}),u=[3425087,4143670,4861740,3099204].map(d),f=[5908e3,2575173,3487802].map(d),p=d(14256700),x=d(13187612);for(let m=0;m<46;m++){let g=Math.floor(m/8),v=(h()-.5)*(30-g*4),M=3+h()*3.5,y=3+h()*2.5,w=g*4+h()*1.5,S=-g*1.6+h()*2,b=(_,E,I,U,B,k,O)=>{let q=new Ne(new wt(_,E,I),O);q.position.set(U,B,k),q.rotation.z=(h()-.5)*.07,c.add(q)};b(M,y,4,v,w+y/2,S,u[m%4]),b(M+1.1,.7,5,v,w+y+.2,S,f[m%3]),b(.6,.9,.1,v-M*.22,w+y*.55,S+2.05,p),m%2&&b(.6,.9,.1,v+M*.2,w+y*.5,S+2.05,p),m%3===0&&b(.7,.7,.7,v+M*.5,w+y*.7,S+2.4,x),m%5===0&&b(.6,2.4,.15,v-M*.52,w+y*.5,S+2.3,f[0])}c.position.set(e.x*1.5,2,e.z*1.5),c.rotation.y=t,this.land.add(c)}edge=new et({color:8386303});homeLamp=new et({color:new Le(16757850).multiplyScalar(1.4)});lampGlow=[];torches=[];sacks=[];pile;drawRaid(e,t,n){if(!this.pile){this.pile=new Ne(new Fi(1.7,2,40).rotateX(-Math.PI/2),new et({color:16761677,transparent:!0,opacity:.8,depthWrite:!1,fog:!1})),this.scene.add(this.pile);for(let u=0;u<4;u++){let f=this.glow(16742954,3);f.material.fog=!1,this.scene.add(f),this.torches.push(f)}for(let u=0;u<13;u++){let f=new $e,p=new Ne(Qt(.95,.8,.8,.6),Mt(Kt(this.tex.wood))),x=new Ne(new wt(.98,.2,.84),new et({color:16765514}));p.castShadow=!0,f.add(p,x),this.scene.add(f),this.sacks.push(f)}}let i=e.raid,r=i.on&&!this.title,a=t%.9<.5,o=r?a?16726556:9051148:16757850;this.homeLamp.color.setHex(o).multiplyScalar(1.4);for(let u of this.lampGlow)u.material.color.setHex(r?o:16752714);let l=r?i.next:null,c=l?Math.min(1,l.t/(i.state==="omen"?D.raid.omen:D.raid.warn)):0;this.torches.forEach((u,f)=>{if(u.visible=!!l,!l)return;let p=Math.atan2(l.x-Te.x,l.z-Te.z),x=c*9,m=l.x+Math.sin(p)*x+Math.cos(p)*(f-1.5)*1.7,g=l.z+Math.cos(p)*x-Math.sin(p)*(f-1.5)*1.7;u.position.set(m,Ge(m,g)+2.6+Math.sin(t*5+f*2)*.25,g),u.scale.setScalar(2.6+Math.random()*.8)}),l&&n(l.x,4,l.z,16738850,40);let h=i.foes.some(u=>u.raid.grab>0);this.pile.visible=r,this.pile.position.set(Os.x,Ge(Os.x,Os.z)+.3,Os.z),this.pile.scale.setScalar(h?1+Math.sin(t*12)*.12:1),this.pile.material.color.setHex(h?16726556:16761677);let d=i.foes.filter(u=>u.raid.sack.length);this.sacks.forEach((u,f)=>{let p=d[f];u.visible=!!p,p&&(u.position.set(p.x-st(p.yaw)*.7,Ge(p.x,p.z)+1.9+Math.sin(t*9+f)*.08,p.z-rt(p.yaw)*.7),u.rotation.y=p.yaw,n(p.x,3,p.z,16765514,18))})}homestead(){this.lampGlow=[];let e=this.camp,t=Mt(Kt(this.tex.wood)),n=Mt(Kt(this.tex.metal)),i=Mt(Kt(this.tex.dark)),r=this.homeLamp,a=new et({color:8386303}),o=(l,c,h,d,u,f,p,x=0,m=0)=>{let g=Te.x+u,v=Te.z+p,M=new Ne(Qt(c,h,d,.6),l);return M.position.set(g,Ge(g,v)+f,v),M.rotation.set(0,x,m),M.castShadow=M.receiveShadow=!0,e.add(M),M};for(let l of[-2.6,3.6])o(t,.3,3.6,.3,-7.2,1.6,l),o(t,.3,4.4,.3,-10.4,2,l);o(n,4.4,.14,7.4,-8.8,3.9,.5,0,-.22),o(t,.2,3,6.4,-10.4,1.7,.5),o(i,1.3,.2,4.6,-9.3,1.2,.6);for(let l of[-1.4,2.6])o(n,1,1.2,.3,-9.3,.5,l);for(let l=0;l<6;l++)o(l%2?r:a,.08,.5,.3,-10.25,2.4+l%3*.35,-1.6+l*.85);for(let l=0;l<4;l++)o([n,i,r,n][l],.5,.35,.5,-9.3,1.5,-1+l*1.1,l*.7);o(t,1.6,1.2,1.6,9.2,.5,-2.6,.3),o(t,1.2,1,1.2,9.5,1.6,-2.8,.8),o(n,1.4,1,1.4,10.6,.4,-1.4,1.1);for(let l=0;l<3;l++){let c=new Ne(new er(.75,.32,10,20),i);c.rotation.x=Math.PI/2,c.position.set(Te.x+8.2,Ge(Te.x+8.2,Te.z-.6)+.35+l*.6,Te.z-.6),c.castShadow=!0,e.add(c)}o(n,.4,5.4,.4,10.8,2.4,-3.4),o(n,4.2,.3,.3,9,5,-3.4);for(let[l,c]of[[-6.2,-5.4],[6.2,-5.4],[-6.2,6],[6.2,6]]){o(t,.22,4.4,.22,l,2,c);let h=o(r,.55,.65,.55,l,4.4,c);h.castShadow=!1;let d=this.glow(16752714,5);d.position.copy(h.position),e.add(d),this.lampGlow.push(d)}for(let l=0;l<44;l++){let c=l/44*Math.PI*2,h=o(l%4?this.edge:r,.5,.07,.12,Math.cos(c)*Te.r,.12,Math.sin(c)*Te.r,-c+Math.PI/2);h.castShadow=!1}this.land.add(e)}tools(){let e=(n,i=.8)=>new et({color:n,transparent:!0,opacity:i,blending:Ft,depthWrite:!1});this.net=new $e;let t=new Ne(new Tn(D.net.range*.85,10,6,0,Math.PI,.5,1.5),new et({color:8386303,wireframe:!0,transparent:!0,opacity:.34,blending:Ft,depthWrite:!1}));t.rotation.y=Math.PI,this.net.add(t);for(let n=0;n<26;n++){let i=(n/25-.5)*D.net.halfAngle*2,r=new Ne(new wt(.3,.06,.08),e(8386303));r.position.set(st(i)*D.net.range*.86,.1,rt(i)*D.net.range*.86),r.rotation.y=i,this.net.add(r)}this.scene.add(this.net),this.orb=this.fireball(.62),this.scene.add(this.orb),this.ring=new $e;for(let n=0;n<72;n++){let i=n/72*Math.PI*2-Math.PI,r=Math.abs(i)<D.net.gold,a=new Ne(new wt(.4,r?.14:.05,r?.5:.07),e(r?16765514:8386303,r?.95:.35));a.position.set(st(i)*D.net.orbitRadius,0,rt(i)*D.net.orbitRadius),a.rotation.y=i,a.userData.gold=r,this.ring.add(a)}this.scene.add(this.ring),this.cue=new $e;for(let n=0;n<40;n++){let i=n/40*Math.PI*2,r=new Ne(new wt(.17,.12,.1),e(16777215));r.position.set(Math.cos(i),0,Math.sin(i)),r.rotation.y=-i+Math.PI/2,this.cue.add(r)}this.scene.add(this.cue),this.lane=new Ne(new an(1,1).rotateX(-Math.PI/2).translate(0,0,-.5),new et({color:16754222,transparent:!0,opacity:.2,depthTest:!1,depthWrite:!1,blending:Ft})),this.scene.add(this.lane),this.grip=new $e;for(let n=0;n<36;n++){let i=n/36*Math.PI*2,r=new Ne(new wt(.5,.22,.3),e(16777215));r.position.set(Math.cos(i)*3.4,0,Math.sin(i)*3.4),r.rotation.y=-i+Math.PI/2,this.grip.add(r)}this.scene.add(this.grip),this.arrow=new $e;for(let n=0;n<9;n++){let i=new Ne(new wt(.22-n*.012,.05,.7),e(16777215,.9-n*.08));i.position.z=-1.2-n*1.15,this.arrow.add(i)}for(let n of[-1,1]){let i=new Ne(new wt(.2,.05,1.1),e(16777215));i.position.set(n*.35,0,-11.2),i.rotation.y=n*.75,this.arrow.add(i)}this.scene.add(this.arrow)}domeGeo=new Tn(2.5,28,18);hoopGeo=new Fi(2.45,2.75,48).rotateX(-Math.PI/2);dome(e){let t=new $e,n=new hn({transparent:!0,depthWrite:!1,blending:Ft,uniforms:{tint:{value:new Le(e)},hit:{value:0},time:{value:0}},vertexShader:"varying vec3 n; varying vec3 e; varying float h; void main() { vec4 p = modelViewMatrix * vec4(position, 1.0); n = normalize(normalMatrix * normal); e = normalize(-p.xyz); h = position.y; gl_Position = projectionMatrix * p; }",fragmentShader:"uniform vec3 tint; uniform float hit; uniform float time; varying vec3 n; varying vec3 e; varying float h; void main() { float f = pow(1.0 - abs(dot(normalize(n), normalize(e))), 2.2), w = smoothstep(0.86, 1.0, sin(h * 5.0 - time * 2.5)); vec3 c = mix(tint, vec3(1.0), f * 0.35 + hit * 0.5); gl_FragColor = vec4(c, 0.16 + f * 1.1 + w * 0.12 + hit * 0.5); }"});return t.add(new Ne(this.domeGeo,n),new Ne(this.hoopGeo,new et({color:e,transparent:!0,opacity:.7,depthWrite:!1,blending:Ft}))),t.children[1].position.y=-1.45,t}rayGeo=(()=>{let e=new cn(1,.1,1,20,1,!0).translate(0,.5,0).rotateX(Math.PI/2),t=e.attributes.position,n=[];for(let i=0;i<t.count;i++){let r=1-.72*t.getZ(i);n.push(r,r,r)}return e.setAttribute("color",new lt(n,3)),e})();ray(){let e=new $e;for(let[t,n]of[[.16,2.5],[.14,1.5]]){let i=new Ne(this.rayGeo,new et({color:16054015,vertexColors:!0,transparent:!0,opacity:t,depthWrite:!1,blending:Ft,fog:!1}));i.userData.w=n,i.frustumCulled=!1,e.add(i)}return e}pool0;drawCalled(e,t,n){let i=e.car,r=!this.title,a=this.car.body.position.y+.6,o=0;this.pool0||(this.pool0=new Ne(new an(13,13).rotateX(-Math.PI/2),new et({map:this.tex.glow,color:16054015,transparent:!0,opacity:0,depthWrite:!1,blending:Ft,fog:!1})),this.scene.add(this.pool0));for(let l of e.mages){let c=this.domes.get(l.id);if(!r||!e.warded(l))c&&(this.scene.remove(c),this.domes.delete(l.id));else{c||(c=this.dome(Jt[l.el].color),this.domes.set(l.id,c),this.scene.add(c));let f=c.userData.hit=Math.max(0,(c.userData.hit??0)-n*4),p=c.userData.grow=Math.min(1,(c.userData.grow??0)+n*3),x=c.children[0].material.uniforms;c.visible=e.spots(l.x,l.z)||e.senses(l)||!!l.point,c.position.set(l.x,Ge(l.x,l.z)+1.7,l.z),c.scale.setScalar(p*(1+f*.12)),x.hit.value=f,x.time.value=t}let h=this.rays.get(l.id);if(!r||!l.point){h&&(this.scene.remove(h),this.rays.delete(l.id));continue}h||(h=this.ray(),this.rays.set(l.id,h),this.scene.add(h)),this.mages.get(l.id).gem.getWorldPosition(Ot);let d=Math.hypot(i.x-Ot.x,a-Ot.y,i.z-Ot.z),u=h.userData.k=Math.min(1,(h.userData.k??0)+n*2.5);h.position.copy(Ot),h.lookAt(i.x,a,i.z);for(let f of h.children)f.scale.set(f.userData.w,f.userData.w,d*u);o+=u}this.pool0.visible=o>0,this.pool0.position.set(i.x,Ge(i.x,i.z)+.7,i.z),this.pool0.material.opacity=Math.min(.5,.26+o*.06)*Math.min(1,o);for(let l of[this.domes,this.rays])for(let[c,h]of l)e.mages.some(d=>d.id===c)||(this.scene.remove(h),l.delete(c))}ward(e){let t=new $e,n=(i,r=!1)=>new et({color:e,transparent:!0,opacity:i,wireframe:r,depthWrite:!1,side:Wt,forceSinglePass:!0,blending:Ft});t.add(new Ne(new li(2.3,2),n(.16,!1)));for(let[i,r,a]of[[2.7,16,-.9],[2.4,11,.7]]){let o=new $e;for(let l=0;l<r;l++){let c=l/r*Math.PI*2,h=l%3===0,d=new Ne(new wt(h?.16:.5,h?.8:.14,.08),n(.95));d.position.set(Math.cos(c)*i,a+l%2*.12,Math.sin(c)*i),d.rotation.y=-c+Math.PI/2,o.add(d)}t.add(o)}return t}arc=[];gunArc(e){let t=e.car,n=!this.title&&!e.safe&&D.gun.arc<3,i=Lt(t.aim-t.yaw),r=16,a=5,o=19;if(!this.arc.length)for(let l=0;l<2;l++){let c=new Gt,h=[],d=[];for(let f=0;f<=r;f++){let p=Math.sin(Math.min(1,f/3)*1.57)*(1-f/r);d.push(p,p,p,p,p,p),f<r&&h.push(f*2,f*2+1,f*2+2,f*2+1,f*2+3,f*2+2)}c.setAttribute("position",new $t(new Float32Array((r+1)*6),3)),c.setAttribute("color",new lt(d,3)),c.setIndex(h);let u=new Ne(c,new et({color:16769704,vertexColors:!0,transparent:!0,depthWrite:!1,side:Wt,forceSinglePass:!0,blending:Ft,fog:!1}));u.frustumCulled=!1,this.arc.push(u),this.scene.add(u)}this.arc.forEach((l,c)=>{let h=c?1:-1,d=Math.abs(i)>D.gun.arc;if(l.visible=n,!n)return;l.material.opacity=d?Math.sign(i)===h?1:.35:.26;let u=t.yaw+h*D.gun.arc,f=d&&Math.sign(i)===h?.24:.09,p=l.geometry.attributes.position;for(let x=0;x<=r;x++){let m=a+(o-a)*x/r,g=t.x+st(u)*m,v=t.z+rt(u)*m;for(let M of[0,1]){let y=g+rt(u)*(M*2-1)*f,w=v-st(u)*(M*2-1)*f;p.setXYZ(x*2+M,y,Ge(y,w)+.25,w)}}p.needsUpdate=!0})}ram=new $e;hot=new et({color:16734748});arcs=[];arcT=0;buildRam(){let e=(i,r,a,o,l)=>{let c=new Ne(new wt(i,r,.24),this.hot);c.position.set(a,o,l),this.ram.add(c)};e(2.66,.24,0,.12,-4.42),e(2.16,.14,0,.86,-4.38);for(let i of[-1.02,-.5,.5,1.02])e(.15,.84,i,.47,-4.38);for(let i of[-1.1,1.1])for(let r=0;r<6;r++)e(.2,.12,i,1.16+r*.02,-4.02+r*.32);e(2.2,.12,0,1.12,-4.1);let t=new et({color:13626111,side:Wt,forceSinglePass:!0,transparent:!0,depthWrite:!1,blending:Ft});for(let i=0;i<3;i++){let r=new Gt;r.setAttribute("position",new $t(new Float32Array(48),3));let a=[];for(let l=0;l<7;l++)a.push(l*2,l*2+1,l*2+2,l*2+1,l*2+3,l*2+2);r.setIndex(a);let o=new Ne(r,t);o.frustumCulled=!1,this.arcs.push(o),this.ram.add(o)}let n=this.glow(16734748,4.2);n.position.set(0,.5,-4.7),n.material.opacity=.45,this.ram.add(n),this.ram.visible=!1,this.car.body.add(this.ram)}heat(e,t,n){if(this.ram.visible=e>0,e<=0)return;let i=Math.min(1,e/5);this.hot.color.setHex(5903880).lerp(Ls.setHex(16732688),i).multiplyScalar(1+(1.5+.35*Math.sin(t*9))*i),!((this.arcT-=n)>0)&&(this.arcT=.05,this.arcs.forEach((r,a)=>{if(r.visible=Math.random()<.25+.6*i,!r.visible)return;let o=r.geometry.attributes.position,l=-1.25+Math.random()*.9,c=.35+Math.random()*.9,h=a%2?1.2:.5,d=.4+Math.random()*1.1;for(let u=0;u<8;u++){let f=u/7,p=u===0||u===7,x=l+(c-l)*f+(p?0:(Math.random()-.5)*.22),m=h+(p?0:(Math.random()-.3)*.35),g=-4.52-Math.sin(f*Math.PI)*d+(p?0:(Math.random()-.5)*.3);o.setXYZ(u*2,x,m,g-.1),o.setXYZ(u*2+1,x,m+.06,g+.1)}o.needsUpdate=!0}))}shards=[];shardGeo=new Wr(.75,3);waveGeo=new Fi(.86,1,48).rotateX(-Math.PI/2);shatter(e,t,n,i){let r=(a,o,l,c)=>{let h=new Ne(a,new et({color:o,transparent:!0,opacity:l,side:Wt,forceSinglePass:!0,depthWrite:!1,fog:!1}));return h.position.set(e,t,n),this.scene.add(h),this.shards.push({o:h,v:c,t:0}),h};for(let a=0;a<30;a++){let o=a*2.4,l=1-2*(a+.5)/30,c=Math.sqrt(1-l*l),h=new F(Math.cos(o)*c,l,Math.sin(o)*c),d=r(this.shardGeo,a%3?i:16777215,.9,h.clone().multiplyScalar(9+a%5*1.6).add(new F(0,4,0)));d.position.addScaledVector(h,2.3),d.lookAt(e,t,n),d.scale.setScalar(.7+a%4*.2)}r(this.waveGeo,15267071,1,new F).name="wave"}flyShards(e){for(let t of this.shards){t.t+=e;let n=t.t/.95;if(t.o.material.opacity=Math.max(0,1-n*n),t.o.name==="wave"){t.o.scale.setScalar(2+t.t*14);continue}t.v.y-=16*e,t.o.position.addScaledVector(t.v,e),t.o.rotation.x+=e*9,t.o.rotation.z+=e*6}this.shards=this.shards.filter(t=>t.t<.95?!0:(this.scene.remove(t.o),t.o.material.dispose(),!1))}guides=[];guideT=0;beacon;guide(e,t,n){let i=!this.title&&(e.gateOpen||e.modules.has("core")&&!e.hunter.here),r=e.gateOpen?16765514:16734762,a=e.car;if(!this.guides.length)for(let l=0;l<9;l++){let c=this.glow(16777215,3);c.material.fog=!1,c.material.depthTest=!1,this.scene.add(c),this.guides.push(c)}if((this.guideT-=t)<=0){this.guideT=.3;let l=[];if(i){let{steps:c,length:h}=e.world.toGate(a.x,a.z),d=h,u=0;for(let f=1;f<c.length&&l.length<9;f++){let p=Math.hypot(c[f].x-c[f-1].x,c[f].z-c[f-1].z),x=d;d-=p,u+=p,u>5&&Math.floor(x/5)!==Math.floor(d/5)&&l.push(c[f])}}this.guides.forEach((c,h)=>{c.userData.on=h<l.length,l[h]&&c.position.set(l[h].x,Ge(l[h].x,l[h].z)+1.5,l[h].z)})}this.guides.forEach((l,c)=>{l.visible=i&&l.userData.on,l.material.color.setHex(r),l.scale.setScalar(2.5+1.2*Math.max(0,Math.sin(n*5-c*.8)))});let o=!this.title&&(e.gateOpen||e.modules.has("core"));if(this.beacon.visible=o,o){let l=this.beacon,c=l.material;c.color.setHex(r),c.opacity=(e.gateOpen?.75:.4)+Math.sin(n*2)*.08,l.rotation.y=Math.atan2(this.camera.position.x-l.position.x,this.camera.position.z-l.position.z)}}nearShield(e,t,n){let i=n.mages.find(r=>r.shield&&Math.hypot(r.x-e,r.z-t)<.5);return i&&this.shields.get(i.id)}glow(e,t){let n=new rs(new ss({map:this.tex.glow,color:e,blending:Ft,depthWrite:!1,transparent:!0}));return n.scale.setScalar(t),n}cubes(e,t,n,i){let r=new $e,a=un(i);if(this.real){let o=new Le(e[0]),l=o.b>o.r,c=new li(t*.95,8),h=c.attributes.position,d=new F;for(let u=0;u<h.count;u++){d.fromBufferAttribute(h,u).normalize();let f=t*.95*(1+.13*Math.sin(d.x*4+i)*Math.cos(d.y*5)+.07*Math.sin(d.z*9+d.x*6));h.setXYZ(u,d.x*f,d.y*f,d.z*f),c.attributes.normal.setXYZ(u,d.x,d.y,d.z)}if(r.add(new Ne(c,l?new jn({color:e[0],emissive:e[0],emissiveIntensity:.35,roughness:.05,metalness:.2,transparent:!0,opacity:.78}):new et({color:e[0]}))),!l)for(let u=1;u<4;u++){let f=new Ne(new Tn(t*(.95+u*.22),18,12),new et({color:e[u%e.length],transparent:!0,opacity:.24,depthWrite:!1,blending:Ft}));r.add(f)}return r}for(let o=0;o<n;o++){let l=t*(.55+a()*.5),c=new Ne(new wt(l,l,l),new et({color:e[o%e.length]}));c.position.set((a()-.5)*t*1.2,(a()-.5)*t*1.2,(a()-.5)*t*1.2),c.rotation.set(a(),a(),a()),r.add(c)}return r}fireball(e){let t=this.cubes([16760906,16747042,15880218,13183504,16738844],e*.95,22,3);return t.add(this.glow(16734748,e*8)),t}shotMesh(e){if(this.real&&e.kind==="stone"){let n=new $e,i=new $e,r=new Ne(Do(e.id,.2,0,.4,7),Mt(Kt(this.tex.stone,{emissive:2759172})));return r.castShadow=!0,n.scale.setScalar(1.25),n.add(r),i.add(n),i}if(e.kind==="fire")return this.fireball(e.r);if(e.kind==="reflect"){let n=this.fireball(e.r*1.25);return e.perfect&&n.add(this.glow(16769658,9)),n}if(e.kind==="water"){let n=this.cubes([12577535,6076671,3112928,2054840],e.r*1.25,11,8);return n.add(this.glow(3116543,4.5)),n}if(e.kind==="stone"){let n=new $e,i=Mt(new Vn({map:this.tex.stone,emissive:3810308})),r=un(e.id);for(let o=0;o<7;o++){let l=o?.9+r()*.6:1.75,c=new Ne(Qt(l,l,l,.5),i);o&&c.position.set((r()-.5)*1.5,(r()-.5)*1.5,(r()-.5)*1.5),c.rotation.set(r()*3,r()*3,r()*3),c.castShadow=!0,n.add(c)}let a=new $e;a.add(n);for(let o=0;o<6;o++){let l=new Ne(new wt(.2,.2,.2),new et({color:Jt.stone.color}));l.position.set((r()-.5)*2.2,(r()-.5)*2.2,(r()-.5)*2.2),n.add(l)}return a}if(e.kind==="wind"){let i=this.real?new Kn(new an(2.6,5),new et({map:this.tex.soft,transparent:!0,opacity:.4,depthWrite:!1,side:Wt,forceSinglePass:!0}),130):new Kn(new wt(1,1,1),new Vn({emissive:1727034,transparent:!0,opacity:.82}),130);for(let r=0;r<130;r++)i.setColorAt(r,Ls.setHex([10481855,3528314,14221286,5925704,2787928][r%5]));return i.frustumCulled=!1,i}return e.kind==="shard"?this.cubes([11577488,8093556,14721068],.4,3,e.id):new Ne(new wt(.16,.16,e.perfect?2.6:1.7),new et({color:e.perfect?14264575:9436415}))}pool=new Map;take(e){let t=[e.kind,e.r,!!e.perfect,e.kind==="stone"?e.id%3:0].join(),n=this.pool.get(t)?.pop()??this.shotMesh(e.kind==="stone"?{...e,id:e.id%3+1}:e);return n.userData.pool=t,n}drop(e){let t=e.userData.pool;if(t===void 0)return this.scrap(e);this.scene.remove(e);let n=this.pool.get(t)??[];n.push(e),this.pool.set(t,n)}scrap(e){this.scene.remove(e),e.traverse(t=>{let n=t;(n.isMesh||t.isSprite)&&(n.isMesh&&n.geometry.dispose(),n.material.dispose())})}play(e,t){let n=this.fx,i=t.car;for(let r of e){this.heist?.hear(r.t);let a=Ge(r.x,r.z)+1.5,o="el"in r?Jt[r.el].color:0;if(r.t==="shoot")this.car.turret.updateWorldMatrix(!0,!0),this.car.muzzle.getWorldPosition(Ot),n.add(Ot.x,Ot.y,Ot.z,12582143,{n:3,speed:3,life:.12,size:.16});else if(r.t==="counter")n.add(i.x,a,i.z,16765514,{n:60,speed:9,up:3,life:.7,size:.18,spread:2}),n.add(i.x,a,i.z,8386303,{n:24,speed:5,up:5,life:.6,size:.14,spread:2});else if(r.t==="ram")this.shake=r.power?1:.7,r.power&&n.add(r.x,a,r.z,16773296,{n:80,speed:20,up:6,g:10,life:.6,size:.26}),n.add(r.x,a,r.z,r.boss?hr:16765514,{n:46,speed:13,up:5,g:14,life:.5,size:.2}),n.add(r.x,a-1,r.z,9075292,{n:34,speed:8,up:4,g:8,life:.8,size:.36,spread:2});else if(r.t==="dash")n.add(r.x,a-1,r.z,9075292,{n:22,speed:5,up:2,life:.6,size:.3,spread:2.5});else if(r.t==="throw")n.add(r.x,a,r.z,r.grade==="perfect"?16769658:16742958,{n:26,speed:8,up:2,life:.4,size:.2}),r.grade==="perfect"&&(this.shake=.25);else if(r.t==="catchFire")n.add(r.x,a,r.z,8386303,{n:18,speed:6,up:2,life:.35});else if(r.t==="smash")n.add(r.x,a,r.z,9277572,{n:46,speed:9,up:7,g:16,life:.9,size:.34,spread:1.4}),this.shake=.35;else if(r.t==="fizzle")n.add(r.x,a,r.z,r.kind==="water"?6076671:r.kind==="stone"?9277572:r.kind==="bullet"?9436415:r.kind==="shard"?11577488:16738850,{n:r.kind==="bullet"||r.kind==="shard"?4:34,speed:r.kind==="bullet"?2:8,up:4,g:10,life:.6,size:r.kind==="bullet"?.1:.26});else if(r.t==="hit")n.add(r.x,a,r.z,o,{n:Math.min(24,3+r.damage*.4),speed:4,up:3,g:8,life:.5});else if(r.t==="kill")n.add(r.x,a,r.z,o,{n:60,speed:5,up:7,g:5,life:1.3,size:.24,spread:1.6}),n.add(r.x,a,r.z,2763320,{n:40,speed:3,up:4,g:3,life:1.4,size:.28,spread:1.6});else if(r.t==="appear")n.add(r.x,a,r.z,o,{n:50,speed:4,up:4,life:.9,size:.3,spread:1.8});else if(r.t==="sneak")this.shake=r.back?.35:.2,n.add(r.x,a+.5,r.z,16765514,{n:r.back?40:18,speed:8,up:3,life:.45,size:.18});else if(r.t==="interrupt")n.add(r.x,a+1.2,r.z,16777215,{n:20,speed:5,up:2,life:.4});else if(r.t==="hurt")this.shake=.45,n.add(r.x,a,r.z,16754222,{n:16,speed:7,up:4,g:12,life:.5});else if(r.t==="overheat")this.shake=.5,n.add(i.x,a+.5,i.z,16734748,{n:50,speed:9,up:5,g:6,life:.8,size:.26});else if(r.t==="pickup")n.add(r.x,a,r.z,16765803,{n:36,speed:4,up:6,g:6,life:.9,size:.16});else if(r.t==="die")this.shake=.8,n.add(r.x,a,r.z,16742958,{n:80,speed:9,up:8,g:9,life:1.4,size:.4}),n.add(r.x,a,r.z,2236962,{n:50,speed:3,up:5,life:2.2,size:.6});else if(r.t==="windOver")this.shake=.35,n.add(r.x,a+1,r.z,10481855,{n:90,speed:14,up:4,life:.8,size:.26,spread:1.5}),n.add(r.x,a+1,r.z,16765514,{n:30,speed:9,up:3,life:.6,size:.2});else if(r.t==="windGrab")this.shake=.15,n.add(r.x,a,r.z,8386303,{n:26,speed:7,up:2,life:.4});else if(r.t==="cloak")n.add(r.x,a+1,r.z,10482943,{n:30,speed:2,up:1.5,life:.5,size:.1,spread:3});else if(r.t==="soakUp")n.add(r.x,a,r.z,9426175,{n:26,speed:4,up:3,g:6,life:.5});else if(r.t==="block"){let l=Jt[r.el].color;n.add(r.x,a+1,r.z,l,{n:60,speed:12,up:3,life:.4,size:.22,spread:2}),this.shake=.7;let c=this.nearShield(r.x,r.z,t);c&&(c.userData.hit=1)}else if(r.t==="ward"){let l=this.domes.get(r.id);l&&(l.userData.hit=1),n.add(r.x+(i.x-r.x)*.15,a+.8,r.z+(i.z-r.z)*.15,Jt[r.el].color,{n:r.ram?40:5,speed:r.ram?10:5,up:2,life:.35,size:.18,spread:1}),r.ram&&(this.shake=.5)}else if(r.t==="break"){let l=Jt[r.el].color;this.shake=Math.max(this.shake,.9),this.shatter(r.x,a+.6,r.z,l),n.add(r.x,a+1,r.z,l,{n:90,speed:15,up:6,g:9,life:.8,size:.26,spread:2.4}),n.add(r.x,a+1,r.z,16777215,{n:40,speed:10,up:4,g:9,life:.6,size:.16,spread:2})}else if(r.t==="raidLoot")n.add(r.x,a+1,r.z,16734770,{n:30,speed:5,up:5,g:8,life:.8,size:.2,spread:1.5});else if(r.t==="raidSaved")n.add(r.x,a+1,r.z,16765514,{n:60,speed:7,up:8,g:7,life:1.2,size:.22,spread:1.5});else if(r.t==="raidEnd"){if(r.outcome!=="fell"){this.shake=.5;for(let[l,c]of[16765514,8386303,16752714,16773296].entries())n.add(Te.x+(l%2?6:-6),Ge(Te.x,Te.z)+5,Te.z+(l<2?-5:5),c,{n:60,speed:9,up:11,g:9,life:1.8,size:.24,spread:1})}}else if(r.t==="home")for(let[l,c]of qt.entries())for(let h=0;h<Math.min(4,r.got[c]);h++)n.add(r.x,a+2+l*.3,r.z,Ei(c),{n:16,speed:5,up:5,g:6,life:1,size:.18,spread:2});else if(r.t==="charge")n.add(i.x,a+1,i.z,14264575,{n:40,speed:7,up:4,life:.5,size:.14});else if(r.t==="rattle")n.add(r.x,a+1.6,r.z,16765803,{n:2+r.n,speed:4,up:3,g:10,life:.35,size:.11,spread:1.6});else if(r.t==="install")n.add(r.x,a+1.6,r.z,16765803,{n:34,speed:5,up:4,g:8,life:.6,size:.14,spread:1.4});else if(r.t==="omen"){let l=Math.atan2(r.x-i.x,r.z-i.z);this.flock={t:0,x:i.x+Math.sin(l)*17,z:i.z+Math.cos(l)*17,a:Math.atan2(-(i.x-r.x),-(i.z-r.z))},this.shake=.2}else if(r.t==="hunterCome")this.shake=.5,n.add(r.x,a+2,r.z,hr,{n:60,speed:9,up:6,life:1.2,size:.3});else if(r.t==="hunterSpot")this.shake=.5,n.add(r.x,a+5,r.z,16734770,{n:40,speed:8,up:3,life:.6,size:.3});else if(r.t==="hunterStun")this.shake=.6,n.add(r.x,a+3,r.z,16765514,{n:70,speed:11,up:6,life:.9,size:.3});else if(r.t==="hunterLeave")n.add(r.x,a+2,r.z,10465472,{n:60,speed:6,up:7,life:1.5,size:.5,spread:2});else if(r.t==="blast")this.shake=Math.max(this.shake,.45),n.add(r.x,a-.6,r.z,16738858,{n:60,speed:11,up:9,g:12,life:.8,size:.4,spread:2}),n.add(r.x,a-.6,r.z,3813416,{n:30,speed:5,up:6,g:5,life:1.3,size:.5,spread:3});else if(r.t==="topple"){let l=(this.cover.get(r.id)?.length??0)>0&&!this.rocks.has(r.id);this.down.add(r.id),this.falling.push({id:r.id,x:r.x,z:r.z,t:0,tree:l,a:Math.atan2(r.x-t.hunter.x,r.z-t.hunter.z)}),this.shake=Math.max(this.shake,.3),n.add(r.x,a-.5,r.z,l?5981232:9277572,{n:40,speed:8,up:6,g:13,life:1,size:.36,spread:2.5})}else if(r.t==="bolt")this.bolt(r.x,r.z,r.x2,r.z2);else if(r.t==="bossHit")n.add(r.x,a+2,r.z,16734762,{n:10,speed:8,up:4,life:.4,size:.2});else if(r.t==="bossDown")this.shake=1.4,n.add(r.x,a+2,r.z,16765514,{n:160,speed:20,up:10,g:9,life:1.4,size:.34,spread:2});else if(r.t==="cannon")this.shake=.9,n.add(r.x+st(i.aim)*3.5,a+.8,r.z+rt(i.aim)*3.5,16769658,{n:50,speed:14,up:3,life:.5,size:.3});else if(r.t==="catchMark")this.shake=.3,n.add(r.x,a,r.z,8386303,{n:40,speed:9,up:5,life:.5,size:.22,spread:3});else if(r.t==="steam")n.add(r.x,a,r.z,15267572,{n:60,speed:12,up:3,life:.9,size:.5});else if(r.t==="decoyPop")n.add(r.x,a,r.z,5234687,{n:60,speed:9,up:4,life:.6,size:.2,spread:2});else if(r.t==="jump")n.add(r.x,a-1,r.z,9075292,{n:30,speed:6,up:3,life:.6,size:.35,spread:1.6});else if(r.t==="knock")n.add(r.x,a+.6,r.z,16765803,{n:3+Math.round(r.loud*9),speed:4+r.loud*4,up:4,g:11,life:.4,size:.12,spread:1}),this.shake=Math.max(this.shake,.06+r.loud*.12);else if(r.t==="stolen"||r.t==="regain")n.add(r.x,a+1,r.z,8386303,{n:50,speed:8,up:6,g:6,life:.8,size:.18,spread:1.4}),this.shake=.3;else if(r.t==="pulse")n.add(r.x,a+1.6,r.z,16734756,{n:26,speed:9,up:2,life:.6,size:.16});else if(r.t==="cooled")n.add(r.x,a+1.6,r.z,16761677,{n:40,speed:5,up:4,g:5,life:.9,size:.16,spread:1.4});else if(r.t==="partDrop")n.add(r.x,a+1,r.z,8386303,{n:40,speed:7,up:6,g:9,life:.9,size:.18,spread:1.4});else if(r.t==="fitted"){this.shake=.4;for(let l of[8386303,16765514])n.add(r.x,a+1.5,r.z,l,{n:70,speed:8,up:9,g:7,life:1.3,size:.2,spread:2})}else r.t==="respawn"&&this.focus.set(i.x,Ge(i.x,i.z),i.z)}}bolt(e,t,n,i){let r=new $e,a=14,o=new et({color:15983359}),l=new et({color:11824127,transparent:!0,opacity:.5,blending:Ft,depthWrite:!1});for(let h=0;h<2;h++){let d=new F(e,Ge(e,t)+2.6,t);for(let u=1;u<=a;u++){let f=u/a,p=u===a?0:.8,x=e+(n-e)*f,m=t+(i-t)*f,g=new F(x+(Math.random()-.5)*p*2,Ge(x,m)+2.6-f+(Math.random()-.5)*p*1.6,m+(Math.random()-.5)*p*2);for(let[v,M]of[[.1,o],[.42,l]]){let y=new Ne(new wt(v,v,d.distanceTo(g)),M);y.position.copy(d).lerp(g,.5),y.lookAt(g),r.add(y)}d=g}}let c=this.glow(11824127,9);c.position.set(n,Ge(n,i)+1.6,i),r.add(c),this.scene.add(r),this.beams.push({o:r,t:.22}),this.shake=Math.max(this.shake,.2),this.fx.add(n,Ge(n,i)+1.4,i,14264575,{n:24,speed:8,up:3,life:.4})}cone(e,t,n,i,r,a=1){let o=this.cones.get(t.id);if(!(n&&!this.title)){o&&(o.visible=!1);return}let c=30,h=7;if(!o){let x=new Gt,m=(c+1)*(h+1),g=[];x.setAttribute("position",new $t(new Float32Array(m*3),3)),x.setAttribute("color",new $t(new Float32Array(m*3),3));for(let v=0;v<c;v++)for(let M=0;M<h;M++){let y=v*(h+1)+M,w=y+h+1;g.push(y,w,y+1,w,w+1,y+1)}x.setIndex(g),o=new Ne(x,new et({vertexColors:!0,transparent:!0,blending:Ft,depthWrite:!1,side:Wt,forceSinglePass:!0,fog:!1})),o.frustumCulled=!1,o.renderOrder=4,this.cones.set(t.id,o),this.scene.add(o)}o.visible=!0;let d=o.geometry.attributes.position,u=o.geometry.attributes.color,f=Ls.setHex(t.warm?16751162:12576976).lerp(new Le(16730658),Math.min(1,t.sense)),p=(.13+.2*t.sense)*a;for(let x=0;x<=c;x++){let m=t.yaw+(x/c*2-1)*r,g=t.x+st(m)*i,v=t.z+rt(m)*i,M=i*e.blockAt(t.x,t.z,g,v,e.car.crouch);for(let y=0;y<=h;y++){let w=.8+(M-.8)*y/h,S=t.x+st(m)*w,b=t.z+rt(m)*w,_=x*(h+1)+y,E=p*(y===h?2.4:.35+.65*y/h)*(x===0||x===h?2:1);d.setXYZ(_,S,Ge(S,b)+.4,b),u.setXYZ(_,f.r*E,f.g*E,f.b*E)}}d.needsUpdate=u.needsUpdate=!0}draw(e,t,n=!0){let i=e.car,r=performance.now()/1e3,a=this.fx;this.car.update(e,t);let o=Ge(i.x,i.z),l=this.title?this.titleYaw+Math.sin(r*.15)*.2:this.yaw,c=this.camera;if(this.title){let A=this.far>1?31:24;c.position.set(i.x+st(l)*A,o+A/3,i.z+rt(l)*A),c.position.y=Math.max(c.position.y,Ge(c.position.x,c.position.z)+1.5);let T=this.renderer.domElement.clientWidth>900?3:0;c.lookAt(i.x+Math.cos(l)*T,o+2.7,i.z-Math.sin(l)*T)}else{let A=this.touch?.32:.16,T=this.touch?8:6,z=Gi.clamp((this.aimPoint.x-i.x)*A,-T,T),N=Gi.clamp((this.aimPoint.z-i.z)*A,-T,T);this.focus.lerp(Ot.set(i.x+i.vx*.25+z,o,i.z+i.vz*.25+N),1-Math.exp(-t*5));let V=this.zoom*this.far,J=Math.cos(_m)*V,te=this.shake*this.shake*2.2;c.position.set(this.focus.x-st(l)*J+(Math.random()-.5)*te,this.focus.y+Math.sin(_m)*V+(Math.random()-.5)*te,this.focus.z-rt(l)*J),c.lookAt(this.focus.x,this.focus.y+1,this.focus.z)}this.shake=Math.max(0,this.shake-t*1.3),c.updateMatrixWorld(),um(e,c,o,r,this.title,this.real),this.sun.target.position.set(i.x,0,i.z),this.sun.position.copy(this.sun.target.position).add(Ot.set(-48,58,18)),this.scene.getObjectByName("sky").position.copy(this.camera.position),this.cells.forEach((A,T)=>{A.visible=!this.title&&T<i.cells&&i.disguise<.5;let z=(T-1)*.9;A.position.set(i.x-st(i.yaw)*1.6+rt(i.yaw)*z,this.car.body.position.y+2.6,i.z-rt(i.yaw)*1.6-st(i.yaw)*z),A.scale.setScalar(i.cells>=D.cannon.full?1.6+Math.sin(r*16)*.2:1.1)}),this.heat(this.title?0:i.charged,r,t);let h=st(i.yaw),d=rt(i.yaw),u=this.car.body.position.y;this.lamp.intensity=i.crouch?0:150,this.lamp.position.set(i.x+h*4.4,u+.6,i.z+d*4.4),this.lamp.target.position.set(i.x+h*16,u-2.4,i.z+d*16),this.car.mats.lamp.color.setHex(i.crouch?4867638:16774088);let f=[],p=(A,T,z,N,V)=>f.push({x:A,y:T,z,c:N,p:V,d:(A-i.x)**2+(z-i.z)**2}),x=(A,T)=>this.cone(e,{id:A.id,x:A.x,z:A.z,yaw:A.yaw,sense:A.sense,warm:A.state==="search"},T&&(A.state==="patrol"||A.state==="search"),T?e.sightOf(A):0,D.stealth.halfAngle);this.heist?.update(e,t,r,this.title,(A,T)=>Math.atan2(c.position.x-A,c.position.z-T),this.car.body,p),this.drawStalker(e,t,r),e.hunter.here&&p(e.hunter.x,o+6,e.hunter.z,e.hunter.state==="hunt"?16738874:hr,60);for(let A of e.mages){let T=this.mages.get(A.id);if(T||(T=new Ho(A.el,this.tex.glow),this.mages.set(A.id,T),this.scene.add(T.root)),T.root.visible=A.state!=="hidden",A.state==="hidden"||A.state==="dead"&&A.t>1){T.root.visible=!1,x(A,!1);continue}let z=A.cast/D.spells[A.el].windup;T.root.position.set(A.x,Ge(A.x,A.z),A.z),T.root.rotation.y=A.yaw,T.pose(A.state,A.point?.35:z,A.moving,r+A.id,A.t,t);let N=A.state==="dead"||this.title||!!A.point||e.spots(A.x,A.z)||!!A.raid&&Math.hypot(A.x-i.x,A.z-i.z)<46;if(T.reveal(N,e.senses(A)),T.daze(A.state==="stun"&&(N||e.senses(A))?A.t:0,r),x(A,N||e.senses(A)),T.halo.material.color.setHex(A.point?16054015:Jt[A.el].color),!N&&z<=0&&T.halo.scale.setScalar(1.1+Math.sin(r*2+A.id)*.5),A.state!=="dead"&&(N||z>0)&&(T.gem.getWorldPosition(Ot),p(Ot.x,Ot.y,Ot.z,A.point?16054015:Jt[A.el].color,12+z*50),z>0&&Math.random()<.7)){let V=Math.random()*6.28;a.add(Ot.x+Math.cos(V)*1.3,Ot.y+(Math.random()-.5)*1.6,Ot.z+Math.sin(V)*1.3,Jt[A.el].color,{vx:-Math.cos(V)*3,vz:-Math.sin(V)*3,life:.4,size:.13})}}for(let[A,T]of this.mages)e.mages.some(z=>z.id===A)||(this.scene.remove(T.root),this.mages.delete(A));let m=e.mages.find(A=>A.el==="bolt"&&A.cast>.25);if(this.warn.visible=!!m,m){let A=m.cast>D.spells.bolt.windup-.35,T=e.blockAt(m.x,m.z,m.x+st(m.castYaw)*40,m.z+rt(m.castYaw)*40,i.crouch)*40;this.warn.position.set(m.x,Math.max(Ge(m.x,m.z),o)+.5,m.z),this.warn.rotation.y=m.castYaw,this.warn.scale.set(A?1.6:.35+m.cast*.3,1,T),this.warn.material.opacity=A?.55+Math.sin(r*60)*.3:.32}for(let A of e.shots){let T=this.shots.get(A.id);T||(T=this.take(A),this.shots.set(A.id,T),this.scene.add(T));let z=Ge(A.x,A.z);if(A.kind==="wind"){let N=T,V=Math.min(1,A.age*2)*Math.min(1,A.life*3)*(e.gust?.id===A.id?.85-.45*e.gust.held/e.windHold:1);for(let J=0;J<N.count;J++){let te=J/N.count,Me=(.35+te*te*2.7)*V,Z=J*2.4+r*(13-te*7),me=.12+J%5*.06+te*.2;N.setMatrixAt(J,ur.compose(Ot.set(A.x+Math.cos(Z)*Me+Math.sin(r*3+te*4)*te*.7,z+te*7.5*V,A.z+Math.sin(Z)*Me),this.real?Ds.setFromEuler(Ih.set(0,-Z+1.57,0)):Ds.setFromEuler(Ih.set(Z,-Z,0)),qo.set(me*2.4,me*(this.real?1.1:.7),me)))}N.instanceMatrix.needsUpdate=!0,Math.random()<.6&&a.add(A.x,z+.2,A.z,7035452,{speed:6,up:3,life:.6,size:.2,spread:2}),p(A.x,z+3,A.z,3528314,26);continue}T.position.set(A.x,z+(A.kind==="stone"?1.05:A.kind==="bullet"?2.1:1.7+(A.kind==="water"?Math.sin(Math.min(1,A.age)*Math.PI)*.8:0)),A.z),A.kind==="bullet"?T.rotation.y=Math.atan2(A.vx,A.vz):A.kind==="stone"?(T.rotation.y=Math.atan2(A.vx,A.vz),T.children[0].rotation.x+=Math.hypot(A.vx,A.vz)*t/1.2,Math.random()<.8&&a.add(A.x,z+.2,A.z,7035452,{speed:2,up:2,g:4,life:.7,size:.32,spread:1.2})):(T.rotation.x+=t*7,T.rotation.y+=t*5),(A.kind==="fire"||A.kind==="reflect")&&(a.add(T.position.x,T.position.y,T.position.z,Math.random()<.5?16754222:14232594,{up:.8,life:.45,size:.3,spread:.6}),p(A.x,z+1.7,A.z,16738850,34)),A.kind==="water"&&(p(A.x,z+1.7,A.z,3116543,30),Math.random()<.6&&a.add(T.position.x,T.position.y,T.position.z,9426175,{g:8,life:.5,size:.13,spread:.7}))}for(let[A,T]of this.shots)e.shots.some(z=>z.id===A)||(this.drop(T),this.shots.delete(A));let g;for(let A of e.shots)A.kind==="stone"&&(i.x-A.x)*A.vx+(i.z-A.z)*A.vz>0&&Math.hypot(i.x-A.x,i.z-A.z)<30&&(!g||e.stoneCue(A)<e.stoneCue(g))&&(g=A);if(this.cue.visible=this.lane.visible=!!g&&e.slots>0,g){let A=e.stoneCue(g),T=A<=0,z=Ge(g.x,g.z),N=Math.hypot(i.x-g.x,i.z-g.z);this.cue.position.set(g.x,z+1.2,g.z),this.cue.scale.setScalar(T?2+Math.sin(r*40)*.15:2+Math.min(1.2,A)*5);for(let V of this.cue.children)V.material.color.setHex(T?16765514:16742958).multiplyScalar(T?1.3:1);this.lane.position.set(g.x,Math.max(z,o)+.5,g.z),this.lane.rotation.y=Math.atan2(-g.vx,-g.vz),this.lane.scale.set(2.2,1,N),this.lane.material.color.setHex(T?16765514:16742958)}let v=e.gust,M=v&&e.shots.find(A=>A.id===v.id);if(this.grip.visible=!!M,v&&M){let A=v.held/e.windHold;if(this.grip.position.set(M.x,Ge(M.x,M.z)+.6,M.z),this.grip.rotation.y+=t*1.5,this.grip.children.forEach((T,z)=>{let N=z/36<A;T.material.color.setHex(N?16765514:2787928).multiplyScalar(N?1.2:1),T.scale.y=N?3:1}),Math.random()<.8){let T=Math.random();a.add(i.x+(M.x-i.x)*T,u+1,i.z+(M.z-i.z)*T,8386303,{speed:1,life:.25,size:.18,spread:.5})}}let y=i.heat/100;if(this.net.visible=i.net,this.net.position.set(i.x,u,i.z),this.net.rotation.y=i.aim,i.net){let A=Ls.setHex(e.slots<=0&&!e.orb?4872806:8386303).lerp(new Le(16726556),y*y);this.net.traverse(T=>{let z=T.material;z&&z.color.copy(A)}),this.net.scale.setScalar(1+Math.sin(r*20)*.01)}let w=e.orbAim();if(this.orb.visible=this.arrow.visible=this.ring.visible=!!w,w){let A=u+.5;this.orb.position.set(w.x,A,w.z),this.orb.scale.setScalar(1+Math.min(2,e.orb.turned/6.28)*.35),this.orb.rotation.x+=t*9,a.add(w.x,A,w.z,16754222,{up:.6,life:.4,size:.26,spread:.4}),p(w.x,A,w.z,16738850,36);let T=w.grade==="perfect",z=T?16765514:16747068;this.arrow.position.set(i.x+st(i.aim)*4.5,A-.2,i.z+rt(i.aim)*4.5),this.arrow.rotation.y=i.aim,this.arrow.scale.setScalar(T?1.15:1);for(let N of this.arrow.children)N.material.color.setHex(z);this.ring.position.set(i.x,A,i.z),this.ring.rotation.y=w.gold;for(let N of this.ring.children)N.userData.gold&&(N.scale.y=T?5:1,N.material.color.setHex(16765514).multiplyScalar(T?2.4:1))}let S=Math.hypot(i.vx,i.vz);S>4&&Math.random()<S*.05&&a.add(i.x-i.vx*.2,o+.2,i.z-i.vz*.2,6245172,{up:1,life:.9,size:.34,spread:4}),(this.smoke+=t*(1+S*.25))>.12&&(this.smoke=0,this.car.stacks[Math.random()<.5?0:1].getWorldPosition(Ot),a.add(Ot.x,Ot.y,Ot.z,3815992,{up:1.6,life:1.4,size:.3})),i.hp<40&&Math.random()<.3&&a.add(i.x,u+1.6,i.z,2763306,{up:2,life:1.3,size:.4,spread:.8}),i.boost>0&&Math.random()<.7&&a.add(i.x,u,i.z,10481855,{life:.5,size:.14,spread:3.4});let b=qt.flatMap(A=>Array(e.carry[A]).fill(Ei(A))).slice(0,6);for(let A=this.cargo.length;A<b.length;A++){let T=new $e,z=.9,N=new Ne(Qt(z,z*.7,z,.6),Mt(Kt(this.tex.wood))),V=new Ne(new li(z*.42,0),new et({color:16777215}));V.position.y=z*.42,N.castShadow=!0,T.add(N,V),this.cargo[A]=T,this.car.body.add(T)}this.cargo.forEach((A,T)=>{if(A.visible=T<b.length&&!this.title,!A.visible)return;A.children[1].material.color.setHex(b[T]);let z=Math.min(1,Math.abs(i.v)/9),N=r*(17+T*3)+T*2;A.position.set((T%2?1:-1)*(1.15+(T>3?-1.1:0)),1.95+Math.abs(Math.sin(N))*.3*z,[1.6,1.6,.2,.2,2.6,2.6][T]),A.rotation.set(Math.sin(N*.7)*.22*z,T*.7+Math.sin(N*.31)*.2*z,.12*z+Math.cos(N*.8)*.25*z)});for(let A of e.mages){let T=this.shields.get(A.id);if(!(A.shield&&!e.warded(A)&&A.state!=="dead"&&A.state!=="hidden"&&!this.title)){T&&(this.scene.remove(T),this.shields.delete(A.id));continue}T||(T=this.ward(Jt[A.el].color),this.shields.set(A.id,T),this.scene.add(T));let N=T.userData.hit=Math.max(0,(T.userData.hit??0)-t*3),V=e.spots(A.x,A.z)||e.senses(A);T.visible=V,T.position.set(A.x,Ge(A.x,A.z)+1.7,A.z),T.scale.setScalar(1+N*.18),T.children[0].rotation.y=r*.4,T.children[1].rotation.y=r*1.1,T.children[2].rotation.y=-r*.8,T.children[0].material.opacity=.16+N*.6;let J=V&&!!e.crackable(A),te=J?new Le(Jt[A.el].color).lerp(new Le(16777215),.55).getHex():Jt[A.el].color;if(T.userData.open!==J&&(T.userData.open=J,T.traverse(Me=>{Me instanceof Ne&&Me.material.color.setHex(te)})),J){T.children[0].material.opacity=.07+.05*Math.sin(r*14)+N*.6,T.scale.setScalar(1.08+.05*Math.sin(r*14));for(let Me of[1,2]){let Z=T.children[Me];Z.rotation.set((Math.random()-.5)*.16,Me>1?-r*.8:r*1.1,(Math.random()-.5)*.16),Z.scale.setScalar(1.18+Math.random()*.08)}}else for(let Me of[1,2])T.children[Me].rotation.x=T.children[Me].rotation.z=0,T.children[Me].scale.setScalar(1);V&&p(A.x,o+2,A.z,te,J?14:26)}for(let[A,T]of this.shields)e.mages.some(z=>z.id===A)||(this.scene.remove(T),this.shields.delete(A));this.drawCalled(e,r,t);for(let A of e.world.pickups){let T=this.picks.get(A);if(A.taken){T&&(this.scene.remove(T),this.picks.delete(A));continue}let z=A.kind==="repair"||A.kind==="cell",N=A.kind==="repair"?16738890:A.kind==="cell"?3523798:Ei(A.kind);if(!T){T=new $e;let V=z?.65:1.15,J=new Ne(Qt(V,V,V,.6),Mt(Kt(z?this.tex.metal:this.tex.wood))),te=new Ne(new wt(V*1.04,V*.22,V*1.04),new et({color:N}));J.castShadow=!0,J.add(te);let Me=new Ne(new an(z?.5:1.3,z?4:13).translate(0,z?2:6.5,0),new et({map:this.tex.shaft,color:N,transparent:!0,opacity:z?.25:.5,depthWrite:!1,side:Wt,forceSinglePass:!0,blending:Ft,fog:!1}));Me.name="beam",T.add(J,Me),T.position.set(A.x,Ge(A.x,A.z),A.z),this.picks.set(A,T),this.scene.add(T)}T.children[0].position.y=.9+Math.sin(r*2+A.x)*.15,T.children[0].rotation.y=r,T.children[1].rotation.y=Math.atan2(this.camera.position.x-A.x,this.camera.position.z-A.z),z||p(A.x,2,A.z,N,14)}this.drawRaid(e,r,p);let _=(e.hunter.hot||e.raid.state==="fight")&&!this.title;this.edge.color.setHex(_?r%.6<.35?16726556:5903370:8386303);let E=e.raid.on&&!this.title?16730658:16752714;p(Te.x-6,6,Te.z-1,E,40),this.ram.visible&&p(i.x+st(i.yaw)*5.4,o+1.2,i.z+rt(i.yaw)*5.4,16734748,16+Math.random()*5),p(Te.x+6,6,Te.z-3,E,34),this.gateGlow.visible=e.gateOpen,e.gateOpen&&p(e.world.gate.x,5,e.world.gate.z,16734754,45),f.sort((A,T)=>A.d-T.d),this.lights.forEach((A,T)=>{let z=f[T];A.intensity=z?z.p:0,z&&(A.position.set(z.x,z.y,z.z),A.color.setHex(z.c))});for(let A of this.beams)(A.t-=t)<=0?this.drop(A.o):A.o.visible=Math.random()<.8;this.beams=this.beams.filter(A=>A.t>0);for(let A of this.shafts){A.rotation.y=Math.atan2(this.camera.position.x-A.position.x,this.camera.position.z-A.position.z)*.6;let T=Math.min(1,Math.max(0,Math.hypot(A.position.x-i.x,A.position.z-i.z)-7)/12);A.material.opacity=A.userData.o*(.25+.75*T)}if(this.fly.forEach((A,T)=>{if(Math.hypot(A.x-i.x,A.z-i.z)>34){let te=Math.random()*6.28,Me=6+Math.random()*27;A.x=i.x+Math.cos(te)*Me,A.z=i.z+Math.sin(te)*Me,this.flies.setColorAt(T,Mh(A.x,A.z,"accent",Ls).lerp(new Le(16762954),.5)),this.flies.instanceColor.needsUpdate=!0}let z=r*.5+A.s,N=.05+.09*Math.max(0,Math.sin(r*1.7+A.s*3)),V=A.x+Math.sin(z)*1.6,J=A.z+Math.cos(z*.8)*1.6;this.flies.setMatrixAt(T,ur.compose(Ot.set(V,Ge(V,J)+1.6+Math.sin(z*1.7)*.9,J),Ds.identity(),qo.set(N,N,N)))}),this.flies.instanceMatrix.needsUpdate=!0,a.update(t,this.camera.quaternion),!n)return;let I=this.all||this.every===1,U=this.renderer.shadowMap;U.autoUpdate=I,I||(U.needsUpdate=this.tock++%this.every===0);let B=this.all?this.reveal():null,k=this.renderer,O=k.getDrawingBufferSize(this.pixels),q=this.title?0:i.disguise;if(q>.001){this.behind.setSize(Math.ceil(O.x/2),Math.ceil(O.y/2)),this.car.root.visible=!1;let A=k.shadowMap.needsUpdate;k.shadowMap.autoUpdate=k.shadowMap.needsUpdate=!1,k.setRenderTarget(this.behind),k.render(this.scene,this.camera),k.setRenderTarget(null),k.shadowMap.autoUpdate=I,k.shadowMap.needsUpdate=A,this.car.root.visible=!0}hm(q,this.behind.texture,O.x,O.y),this.composer.render(),B?.()}point(e){let t=Ot.set(this.cursor.x/this.wide*2-1,1-this.cursor.y/this.high*2,.5).unproject(this.camera).sub(this.camera.position).normalize(),n=this.camera.position,i=5;for(;i<200&&n.y+t.y*i>Ge(n.x+t.x*i,n.z+t.z*i)+1;i+=.5);if(this.aimPoint.set(n.x+t.x*i,0,n.z+t.z*i),e.hunter.here){let a=this.project(e.hunter.x,Ge(e.hunter.x,e.hunter.z)+4,e.hunter.z);a&&Math.hypot(a.x-this.cursor.x,a.y-this.cursor.y)<70&&this.aimPoint.set(e.hunter.x,0,e.hunter.z)}let r=46;for(let a of e.mages){if(a.state==="dead"||a.state==="hidden"||e.warded(a)||!e.spots(a.x,a.z))continue;let o=this.project(a.x,Ge(a.x,a.z)+1.8,a.z),l=o?Math.hypot(o.x-this.cursor.x,o.y-this.cursor.y):99;l<r&&(r=l,this.aimPoint.set(a.x,0,a.z))}return Math.atan2(e.car.x-this.aimPoint.x,e.car.z-this.aimPoint.z)}lookAt(e,t,n){n?this.aimPoint.set(n.x,0,n.z):this.aimPoint.set(e.car.x+st(t)*20,0,e.car.z+rt(t)*20)}project(e,t,n){return Ot.set(e,t,n).project(this.camera),Ot.z>1?null:{x:(Ot.x+1)/2*this.wide,y:(1-Ot.y)/2*this.high}}};var fn=null,dr,zh=!1,wm={};function wd(){if(fn){fn.resume();return}try{fn=new AudioContext}catch{return}dr=fn.createGain(),dr.gain.value=zh?0:.5,dr.connect(fn.destination);let s=(e,t,n,i=.7)=>{let r=fn.createBufferSource(),a=fn.createBiquadFilter(),o=fn.createGain();r.buffer=Am(2,!1),r.loop=!0,a.type=n,a.frequency.value=t,a.Q.value=i,o.gain.value=0,r.connect(a).connect(o).connect(dr),r.start(),wm[e]=o};s("wind",320,"lowpass"),s("engine",95,"lowpass",4),s("net",900,"bandpass",12),s("dread",58,"bandpass",5),s("storm",480,"bandpass",2)}function Tm(s){zh=s,fn&&(dr.gain.value=s?0:.5)}function ha(s,e){fn&&wm[s].gain.setTargetAtTime(e,fn.currentTime,.08)}var Mm=new Map;function Am(s,e=!0){let t=`${s}${e}`,n=Mm.get(t);if(n)return n;let i=fn.createBuffer(1,fn.sampleRate*s,fn.sampleRate),r=i.getChannelData(0);for(let a=0;a<r.length;a++)r[a]=(Math.random()*2-1)*(e?(1-a/r.length)**2:1);return Mm.set(t,i),i}function Ct(s,e,t,n="lowpass"){if(!fn)return;let i=fn.createBufferSource(),r=fn.createBiquadFilter(),a=fn.createGain();i.buffer=Am(e),r.type=n,r.frequency.value=s,a.gain.value=t,i.connect(r).connect(a).connect(dr),i.start()}function ye(s,e,t,n,i="square",r=0){if(!fn)return;let a=fn.createOscillator(),o=fn.createGain(),l=fn.currentTime+r;a.type=i,a.frequency.setValueAtTime(s,l),a.frequency.exponentialRampToValueAtTime(Math.max(20,e),l+t),o.gain.setValueAtTime(1e-4,fn.currentTime),o.gain.setValueAtTime(n,l),o.gain.exponentialRampToValueAtTime(.001,l+t),a.connect(o).connect(dr),a.start(l),a.stop(l+t)}var Sm={fire:180,water:320,stone:90,wind:420,bolt:640},Td=()=>ye(1400,1400,.05,.12,"triangle"),Em=()=>{ye(62,44,.14,.7,"sine"),ye(56,40,.16,.5,"sine",.2)};function Lh(s){for(let e of s)switch(e.t){case"shoot":ye(900,260,.08,.1);break;case"empty":ye(140,110,.08,.2);break;case"counter":ye(330,660,.3,.22,"sawtooth"),ye(990,1320,.4,.18,"sine",.08);break;case"ram":e.power&&(ye(60,28,.6,1,"triangle"),Ct(900,.5,1.4,"bandpass")),Ct(240,.35,e.boss?1.4:2),ye(105,34,.32,.9,"triangle"),ye(740,520,.12,.3,"square"),e.boss&&ye(196,185,1.4,.35,"sine");break;case"bump":ye(140,90,.12,.3,"triangle");break;case"dash":Ct(700,.35,.7,"bandpass");break;case"catchFire":ye(220,880,.25,.3,"sine"),Ct(1600,.2,.4,"bandpass");break;case"throw":Ct(500,.5,.9),e.grade==="perfect"?(ye(660,660,.14,.25,"triangle"),ye(990,990,.3,.25,"triangle",.09)):ye(300,120,.3,.3,"sawtooth");break;case"smash":Ct(300,.6,1.6),ye(120,40,.35,.6,"triangle");break;case"early":Ct(260,.5,1.4),ye(110,45,.3,.5,"sawtooth");break;case"hear":ye(420,560,.18,.18,"sine"),ye(560,700,.2,.16,"sine",.16);break;case"hurt":Ct(220,.45,1.4),ye(150,50,.3,.4,"sawtooth");break;case"fizzle":e.kind!=="bullet"&&e.kind!=="shard"&&Ct(420,.4,.7);break;case"interrupt":ye(500,90,.3,.3);break;case"sneak":ye(330,330,.1,.25,"triangle"),ye(495,495,.2,.25,"triangle",.08);break;case"kill":Ct(900,.9,.7,"bandpass"),ye(400,60,.8,.35,"sawtooth");break;case"cast":ye(Sm[e.el],Sm[e.el]*2.2,1.1,.13,"sine");break;case"spot":case"appear":ye(700,700,.08,.2),ye(1050,1050,.16,.2,"square",.09);break;case"ward":e.ram?(ye(300,210,.4,.4,"sine"),Ct(700,.2,1)):ye(900,760,.07,.1,"sine");break;case"block":ye(220,140,.5,.5,"sine"),ye(620,590,.6,.16,"sine"),Ct(500,.3,1.4);break;case"break":[880,660,495,370].forEach((t,n)=>ye(t,t*.7,.3,.2,"triangle",n*.04)),Ct(3e3,.5,1.2,"highpass");break;case"home":[330,440,554].forEach((t,n)=>ye(t,t,.5,.16,"triangle",n*.1)),Ct(300,.4,.6);break;case"soakUp":ye(700,240,.22,.35,"sine"),ye(500,180,.22,.3,"sine",.12);break;case"charge":ye(200,1600,.5,.25,"sawtooth");break;case"bolt":Ct(3500,.5,1.2,"highpass"),Ct(160,1.1,1.5);break;case"overheat":Ct(1200,.8,1),ye(300,60,.6,.4,"sawtooth");break;case"noDash":ye(110,80,.1,.2);break;case"cloak":ye(1800,2600,.35,.08,"sine"),ye(2400,1200,.5,.06,"triangle",.12);break;case"windGrab":ye(180,520,.25,.35,"triangle"),Ct(900,.4,.6,"bandpass");break;case"windSlip":ye(480,120,.35,.3,"sawtooth");break;case"windOver":Ct(700,.7,1.1,"bandpass"),ye(660,660,.12,.25,"triangle"),ye(990,990,.28,.25,"triangle",.1),ye(440,880,.4,.25,"sine");break;case"pickup":[262,330,392].forEach((t,n)=>ye(t,t,.16,.16,"triangle",n*.08));break;case"gateOpen":case"win":[392,523,659,784].forEach((t,n)=>ye(t,t,.4,.22,"triangle",n*.15));break;case"bossHit":ye(260,130,.12,.25,"sawtooth");break;case"bossDown":ye(220,40,2.6,.7,"sawtooth"),Ct(260,2.4,1.6),[196,247,294,392].forEach((t,n)=>ye(t,t,1.2,.2,"triangle",.8+n*.22));break;case"duel":ye(73,70,2.6,.7,"triangle");break;case"decoy":ye(1200,400,.3,.18,"sine"),ye(1500,500,.3,.12,"sine",.05);break;case"decoyPop":ye(900,200,.25,.2,"triangle");break;case"steam":Ct(2200,1.6,1.3,"highpass"),Ct(600,1.2,.7,"bandpass");break;case"store":ye(300+e.n*160,300+e.n*160,.18,.25,"triangle",.1);break;case"cannon":ye(80,26,.9,1,"triangle"),Ct(420,.7,2),ye(900,200,.3,.3,"sawtooth");break;case"catchMark":ye(180,720,.3,.35,"sine"),Ct(500,.3,.8);break;case"jump":Ct(500,.25,.7,"bandpass"),ye(160,420,.25,.25,"triangle");break;case"rattle":{let t=300+Math.random()*220,n=.15;ye(t,t*.8,.13,n,"triangle"),ye(t*1.9,t*1.6,.06,n*.4,"sine"),Ct(1e3,.05,n*1.6,"bandpass");break}case"install":Ct(2600,.07,.6,"bandpass"),ye(190,120,.12,.4,"square"),Ct(2600,.07,.6,"bandpass"),[523,784].forEach((t,n)=>ye(t,t,.2,.2,"triangle",.15+n*.09));break;case"knock":{let t=.12+e.loud*.55,n=420+Math.random()*160;ye(n,n*.7,.1,t,"square"),ye(n*2.7,n*2.4,.16,t*.35,"sine"),Ct(1800,.05,t*1.6,"bandpass");break}case"workStop":ye(260,170,.12,.2,"triangle");break;case"stolen":Ct(900,.2,1.1,"bandpass"),ye(150,70,.3,.6,"square"),[392,523,784].forEach((t,n)=>ye(t,t,.3,.22,"triangle",.12+n*.08));break;case"regain":ye(150,80,.2,.5,"square"),[392,523].forEach((t,n)=>ye(t,t,.2,.2,"triangle",.1+n*.08));break;case"bell":for(let t=0;t<7;t++)for(let[n,i]of[[1,.4],[2.02,.2],[2.76,.16],[5.4,.06]])ye(392*n,390*n,1.5/Math.sqrt(n),i,"sine",t*.72);break;case"pulse":ye(1180,1180,.12,.2,"sine"),ye(1180,760,.35,.16,"sine",.14),ye(66,48,.4,.5,"sine");break;case"cooled":[880,659,440].forEach((t,n)=>ye(t,t*.98,.3,.18,"sine",n*.12));break;case"partDrop":ye(140,60,.3,.6,"square"),Ct(700,.25,.9,"bandpass");break;case"fitted":Ct(2600,.07,.6,"bandpass"),ye(190,120,.12,.4,"square"),[262,392,523,659,784].forEach((t,n)=>{ye(t,t,.8,.22,"triangle",.2+n*.12),ye(t/2,t/2,.8,.12,"sawtooth",.2+n*.12)});break;case"raidOmen":for(let[t,n]of[147,147,196].entries())ye(n,n*.98,t===2?1.6:.6,.5,"sawtooth",t*.7),ye(n/2,n/2,t===2?1.6:.6,.5,"triangle",t*.7);break;case"raidNext":ye(147,144,.9,.4,"sawtooth"),ye(73,72,.9,.4,"triangle");break;case"raidGroup":for(let t=0;t<4;t++)ye(t%2?70:92,40,.28,.8,"sine",t*.2);break;case"raidGrab":ye(320,220,.12,.3,"square"),ye(320,220,.12,.3,"square",.18);break;case"raidLoot":ye(520,520,.12,.3,"square"),ye(390,390,.12,.3,"square",.14),ye(520,520,.12,.3,"square",.28);break;case"raidGone":ye(330,120,.8,.35,"sawtooth");break;case"raidSaved":[440,554,659].forEach((t,n)=>ye(t,t,.25,.24,"triangle",n*.08));break;case"raidEnd":e.outcome==="fell"?ye(147,60,1.6,.5,"sawtooth"):([262,330,392,523,659].forEach((t,n)=>{ye(t,t,.9,.24,"triangle",n*.13),ye(t/2,t/2,.9,.14,"sawtooth",n*.13)}),Ct(300,1.2,1.4));break;case"omen":ye(98,92,3.2,.5,"sine"),ye(147,139,3,.25,"sine",.3);for(let t=0;t<9;t++)setTimeout(()=>Ct(1500+t*90,.09,.5,"bandpass"),t*85);break;case"hunterCome":ye(65,60,3,.8,"triangle"),ye(196,185,2.4,.3,"sine",.05),Ct(200,1.6,1.2);break;case"hunterSpot":ye(110,104,1.1,.45,"sawtooth"),ye(156,147,1.1,.35,"sawtooth",.04),ye(233,220,.9,.25,"sawtooth",.08);break;case"hunterLost":ye(220,150,.9,.25,"sine");break;case"hunterStun":ye(880,110,.7,.4,"triangle"),Ct(700,.7,1.2,"bandpass");break;case"escape":[330,415,494].forEach((t,n)=>ye(t,t,.7,.2,"triangle",n*.18));break;case"blast":Ct(170,.9,1.8),ye(90,32,.6,.7,"triangle");break;case"topple":Ct(420,.9,1),ye(130,40,.5,.35,"triangle",.25);break;case"die":Ct(180,1.4,2),ye(200,30,1.2,.5,"sawtooth");break}}var Cm=s=>s.map(([e,t,n,i])=>({name:e,scale:t,ao:n,every:i})),Rm=s=>Cm(s?[["\u6700\u4F4E",.8,!1,4],["\u4F4E",1,!1,3],["\u4E2D",1.35,!1,2],["\u9AD8",1.8,!1,2]]:[["\u6700\u4F4E",.8,!1,3],["\u4F4E",1,!1,2],["\u4E2D",1.25,!0,2],["\u9AD8",1.5,!0,1]]);var $o=class{constructor(e,t){this.top=e;this.slow=t;this.level=e}top;slow;level;times=[];skip=20;calm=0;need=6;rest=0;fresh=0;trial=null;push(e){if(this.skip>0)return this.skip--,null;if(this.times.push(e),this.times.length<90)return null;let t=this.times.sort((r,a)=>r-a),n=t[45],i=t[Math.floor(90*.8)];if(this.times=[],this.rest=Math.max(0,this.rest-1),this.fresh=Math.max(0,this.fresh-1),this.trial){let{from:r,was:a}=this.trial;return n<a*.88?(this.trial=n>this.slow&&this.level>0?{from:this.level,was:n}:null,this.trial?this.go(this.level-1):null):this.level>0&&r-this.level<2?this.go(this.level-1):(this.trial=null,this.rest=40,this.go(r))}if(n>this.slow)return this.calm=0,this.level===0||this.rest?null:(this.fresh&&(this.need=Math.min(60,this.need*3),this.fresh=0),this.trial={from:this.level,was:n},this.go(this.level-1));if(i<18.5&&this.level<this.top){if(++this.calm>=this.need)return this.calm=0,this.fresh=3,this.go(this.level+1)}else this.calm=0;return null}go(e){return this.level=e,this.skip=20,e}};var Im="spider-forest-log",Dh=3,D1=900,N1=50,Pm=s=>`${Math.floor(s/60)}:${String(Math.floor(s%60)).padStart(2,"0")}`,U1=["\u8FD1\u8655","\u4E2D\u6BB5","\u6DF1\u8655"],ua=s=>Jt[s].name,zm={held:"\u5168\u5B88\u4F4F",partly:"\u88AB\u642C\u8D70\u4E00\u4E9B",fell:"\u5B88\u8F38"},Nh=class{lines=[];head="";old=[];sim;saved=0;toll={};pain={};painAt=0;painT=0;vain=0;dull=0;minute=0;span={fight:0,hide:0,still:0,drive:0,frames:0,real:0,slow:0,shots:0};constructor(){try{let e=JSON.parse(localStorage.getItem(Im)||"[]");Array.isArray(e)&&(this.old=e.filter(t=>typeof t=="string").slice(0,Dh))}catch{}}net={down:-1e9,up:-1e9,gap:1e9,held:0,skips:0};press(e){let t=this.net;t.gap=e-t.up,t.down=e,t.gap<N1&&t.skips++}lift(e){let t=this.net;t.up=e,t.held=e-t.down}slip(){let e=this.net,t=Math.round;return this.sim.car.overheated>0?"\u7DB2\u5B50\u904E\u71B1\uFF0C\u9F8D\u6372\u98A8\u6399\u812B":e.down<0?"\u9F8D\u6372\u98A8\u592A\u65E9\u653E\u958B\uFF08\u624B\u6A5F\u6309\u9215\uFF09":`\u9F8D\u6372\u98A8\u592A\u65E9\u653E\u958B\uFF08\u53F3\u9375\u6309\u4E86 ${t(e.held)} \u6BEB\u79D2${e.gap<2e3?`\uFF0C\u6309\u4E0B\u524D\u53EA\u653E\u958B ${t(e.gap)} \u6BEB\u79D2`:""}\uFF09`}start(e,t){this.sim&&this.sim.time>10&&(this.flush(),this.old=[this.page(),...this.old].slice(0,Dh)),this.sim=e,this.head=t,this.lines=[],this.toll={},this.pain={},this.minute=0,this.saved=0,this.vain=this.dull=0,this.clear()}clear(){this.span={fight:0,hide:0,still:0,drive:0,frames:0,real:0,slow:0,shots:0}}note(e,t=this.sim.time){this.lines.length<D1&&this.lines.push(`${Pm(t)} ${e}`)}get empty(){return(!this.sim||this.sim.time<1)&&!this.old.length}step(e,t,n){let i=this.sim,r=i.car,a=this.span,o=i.mages.some(l=>l.state==="alert"||l.state==="stun")||i.hunter.state==="hunt";i.phase==="play"&&(o?a.fight+=t:r.crouch?a.hide+=t:Math.abs(r.v)<1?a.still+=t:a.drive+=t),a.frames++,a.real+=n,a.slow=Math.max(a.slow,n);for(let[l,c]of Object.entries(i.toll)){let h=c-(this.toll[l]??0);h>0&&(Object.keys(this.pain).length||(this.painAt=i.time),this.pain[l]=(this.pain[l]??0)+h,this.toll[l]=c,this.painT=i.time)}(e.some(l=>l.t==="die")||i.time-this.painT>3)&&this.flush();for(let l of e)this.event(l,e);i.time>=(this.minute+1)*60&&(this.minute++,this.status()),(i.time-this.saved>5||e.some(l=>l.t==="die"||l.t==="fitted"||l.t==="win"||l.t==="raidEnd"))&&this.save()}flush(){let e=Object.entries(this.pain);e.length&&(this.note(`\u53D7\u50B7 ${Math.round(e.reduce((t,[,n])=>t+n,0))}\uFF08${e.map(([t,n])=>`${t} ${Math.round(n)}`).join("\u3001")}\uFF09\uFF0C\u8ECA\u9AD4\u5269 ${Math.round(this.sim.car.hp)}`,this.painAt),this.pain={})}where(){let e=this.sim,t=Math.round(Math.hypot(e.car.x-Te.x,e.car.z-Te.z));return e.inHome?"\u5728\u9818\u5730":`${U1[bs(e.car.x,e.car.z)]}\uFF0C\u96E2\u5BB6 ${t} \u516C\u5C3A`}bag(e){return qt.filter(t=>e[t]).map(t=>`${Zi[t]}${e[t]}`).join("\u3001")||"\u6C92\u6709"}status(){let e=this.sim,t=this.span,n=Math.round,i=Math.max(1,t.fight+t.hide+t.still+t.drive),r=a=>n(a/i*100);this.note(`\u3010\u6BCF\u5206\u9418\u3011${this.where()}\uFF5C\u8ECA\u9AD4 ${n(e.car.hp)}\u3001\u80FD\u91CF ${n(e.car.energy)}\u3001\u52D5\u975C ${n(e.hunter.stir)}\u3001\u5E36 ${e.load} \u4EFD\uFF5C\u9019\u5206\u9418\uFF1A\u6253\u9B25 ${r(t.fight)}%\u3001\u58D3\u4F4E ${r(t.hide)}%\u3001\u958B\u8ECA\u6C92\u9047\u6575 ${r(t.drive)}%\u3001\u505C\u8457 ${r(t.still)}%\uFF5C\u6BCF\u79D2 ${n(t.frames/Math.max(.01,t.real))} \u683C\uFF0C\u6700\u4E45\u4E00\u683C ${n(t.slow*1e3)} \u6BEB\u79D2${this.net.skips?`\uFF5C\u53F3\u9375\u65B7\u6389\u53C8\u99AC\u4E0A\u63A5\u4E0A ${this.net.skips} \u6B21`:""}`),this.net.skips=0,this.clear()}event(e,t){let n=this.sim,i=a=>this.note(a),r=`\u52D5\u975C ${Math.round(n.hunter.stir)}`;switch(e.t){case"spot":i(`\u88AB${ua(e.el)}\u9B54\u6CD5\u5E2B\u767C\u73FE\uFF08${this.where()}\uFF09`);break;case"lost":i(`\u7529\u958B${ua(e.el)}\u9B54\u6CD5\u5E2B`);break;case"sneak":i(`${e.back?"\u80CC\u5F8C":""}\u5077\u8972${ua(e.el)}\u9B54\u6CD5\u5E2B`);break;case"kill":i(`\u6253\u5012${ua(e.el)}\u9B54\u6CD5\u5E2B\uFF0C${r}${n.called?"\uFF0C\u5927\u5DEB\u5E2B\u4F86\u7684\u6642\u5019":""}`);break;case"counter":i(`\u63A5\u62DB\u6210\u529F\uFF1A${ua(e.el)}`);break;case"throw":i(`\u5C04\u56DE\u706B\u7403${e.grade==="perfect"?"\uFF08\u91D1\u8272\uFF09":""}`);break;case"early":i("\u6253\u77F3\u982D\u6309\u592A\u65E9");break;case"windSlip":i(this.slip());break;case"overheat":i("\u7DB2\u5B50\u904E\u71B1");break;case"empty":++this.span.shots===1&&i("\u80FD\u91CF\u4E0D\u8DB3\uFF0C\u5C04\u4E0D\u51FA\u4F86");break;case"ram":i(e.boss?"\u649E\u5927\u5DEB\u5E2B":e.power?"\u5145\u80FD\u885D\u649E":"\u666E\u901A\u885D\u649E");break;case"block":i("\u649E\u5728\u8B77\u76FE\u4E0A");break;case"break":i(`\u6253\u7834${ua(e.el)}\u9B54\u6CD5\u5E2B\u7684\u8B77\u76FE`);break;case"pickup":i(`\u64BF\u5230${e.kind==="repair"?"\u4FEE\u7406\u5305":e.kind==="cell"?"\u96FB\u6C60":`${Zi[e.kind]} ${e.n}`}\uFF0C\u8EAB\u4E0A ${n.load} \u4EFD`);break;case"home":i(`\u56DE\u9818\u5730\u5378\u8CA8\uFF1A${this.bag(e.got)}\uFF0C\u7576\u6642\u52D5\u975C ${Math.round(n.arrived)}\uFF0C\u5B58\u91CF ${this.bag(n.store)}`);break;case"install":i(`\u88FD\u4F5C\u6216\u4FEE\u597D\u300C${yn(e.kind).name}\u300D\uFF0C\u5171 ${n.modules.size} \u500B\u80FD\u7528`);break;case"resist":++this.vain===1&&i("\u6C92\u6709\u7834\u5492\u6838\u5FC3\uFF0C\u9084\u662F\u958B\u59CB\u6253\u5927\u5DEB\u5E2B");break;case"ward":++this.dull===1&&i(e.ram?"\u649E\u5728\u5927\u5DEB\u5E2B\u7D66\u7684\u9632\u8B77\u7F69\u4E0A":"\u6253\u5728\u5927\u5DEB\u5E2B\u7D66\u7684\u9632\u8B77\u7F69\u4E0A");break;case"omen":this.vain=this.dull=0;{let a=n.mages.filter(o=>o.busy&&(o.state==="alert"||o.state==="stun")).length;i(`\u5927\u5DEB\u5E2B\u8981\u4F86\u4E86\uFF08${this.where()}\uFF09${a?`\uFF0C${a} \u500B\u5C0F\u9B54\u6CD5\u5E2B\u9084\u5728\u8DDF\u4F60\u6253`:""}`)}break;case"hunterCome":i("\u5927\u5DEB\u5E2B\u5230\u5834");break;case"hunterSpot":i("\u88AB\u5927\u5DEB\u5E2B\u76EF\u4E0A");break;case"hunterLost":i("\u5927\u5DEB\u5E2B\u8DDF\u4E1F");break;case"hunterStun":i("\u5927\u5DEB\u5E2B\u505C\u4F4F");break;case"escape":i(`\u7529\u6389\u5927\u5DEB\u5E2B${this.vain?`\uFF0C\u6C92\u6709\u6838\u5FC3\u537B\u6253\u4E2D\u4ED6 ${this.vain} \u4E0B`:""}`);break;case"duel":i(`\u5230\u77F3\u9580\u6C7A\u6230\uFF0C\u5347\u7D1A ${n.modules.size} \u500B`);break;case"gateOpen":i("\u6253\u8D0F\u5927\u5DEB\u5E2B\uFF0C\u77F3\u9580\u958B\u4E86");break;case"raidOmen":i(`\u3010\u4F86\u8972\u3011\u7B2C ${n.raid.wave} \u6CE2\uFF0C\u5171 ${n.raid.size} \u500B\u4EBA\uFF0C\u5B58\u91CF ${this.bag(n.store)}\uFF0C\u5347\u7D1A ${n.modules.size} \u500B`);break;case"raidGroup":i(`\u4E00\u7D44\u4EBA\u5230\u4E86\uFF0C\u9084\u6709 ${n.raid.left} \u500B`);break;case"raidLoot":i(`\u88AB\u625B\u8D70 ${e.n} \u4EFD`);break;case"raidSaved":i(`\u6436\u56DE ${e.n} \u4EFD`);break;case"raidGone":i(`${e.n} \u4EFD\u88AB\u5E36\u8D70`);break;case"raidEnd":i(`\u3010\u4F86\u8972\u7D50\u675F\u3011\u7B2C ${n.raid.wave} \u6CE2\uFF1A${zm[e.outcome]}\uFF0C\u6253\u5012 ${n.raid.down} \u500B\uFF0C\u640D\u5931 ${this.bag(n.raid.bill)}${n.raid.harmed?`\uFF0C\u300C${yn(n.raid.harmed).name}\u300D\u53D7\u640D`:""}`);break;case"work":i(`\u958B\u59CB\u62C6\u7BB1\u5B50\uFF0C\u7B2C ${n.heist.tries} \u6B21\uFF0C\u5DF2\u7D93\u62C6\u4E86 ${Math.round(n.heist.done*100)}%`);break;case"workStop":i(`\u505C\u624B\uFF0C\u62C6\u4E86 ${Math.round(e.done*100)}%\uFF0C\u9023\u7E8C\u62C6\u4E86 ${n.heist.strain.toFixed(1)} \u79D2`);break;case"stolen":i(`\u3010\u5F97\u624B\u3011\u7BB1\u5B50\u62C6\u4E0B\u4F86\u4E86\uFF0C${r}`);break;case"bell":i("\u6572\u9418\uFF0C\u6751\u5B50\u958B\u59CB\u641C\u7D22");break;case"cooled":i("\u5C01\u5370\u7184\u4E86");break;case"partDrop":i("\u7BB1\u5B50\u6389\u5728\u8DEF\u4E0A");break;case"regain":i("\u64BF\u56DE\u7BB1\u5B50\uFF0C\u5C01\u5370\u53C8\u4EAE\u4E86");break;case"fitted":i(`\u3010\u5E36\u56DE\u9818\u5730\u3011\u88DD\u4E0A\u300C${yn(n.heist.loot).name}\u300D\uFF0C\u88AB\u8FFD\u4E86 ${Math.round(n.heist.chased)} \u79D2`);break;case"die":i(`\u3010\u8ECA\u58DE\u4E86\u3011\u7B2C ${n.deaths} \u6B21\uFF0C${this.where()}\uFF0C${r}\uFF0C\u5927\u5DEB\u5E2B${n.hunter.here?"\u5728\u5834":"\u4E0D\u5728"}${n.hunter.here&&!n.modules.has("core")?`\uFF0C\u9084\u6C92\u6709\u6838\u5FC3\uFF0C\u6253\u4E2D\u4ED6 ${this.vain} \u4E0B`:""}`);break;case"spill":i(`\u6389\u4E86 ${e.n} \u4EFD\u6750\u6599`);break;case"respawn":i("\u5F9E\u9818\u5730\u91CD\u4F86");break;case"win":i("\u3010\u904E\u95DC\u3011");break}}page(){let e=this.sim,t=e.stats,n=Object.entries(e.toll).sort((i,r)=>r[1]-i[1]).map(([i,r])=>`${i} ${Math.round(r)}`).join("\u3001")||"\u6C92\u6709";return[`== \u8718\u86DB\u8ECA\u68EE\u6797\u7D00\u9304${e.heist?"\uFF0C\u7B2C\u4E8C\u7AE0\u8A66\u73A9":""} ==`,this.head,`${e.chapter.place} ${String(e.world.seed).padStart(4,"0")}\uFF0C\u73A9\u4E86 ${Pm(e.time)}\uFF0C${e.phase==="won"||e.heist?.state==="home"?"\u904E\u95DC":e.phase==="dead"?"\u8ECA\u58DE\u4E86":"\u9084\u6C92\u904E\u95DC"}\uFF0C\u8ECA\u58DE ${e.deaths} \u6B21\uFF0C\u6253\u5012 ${t.kill} \u500B\uFF0C\u5E36\u6750\u6599\u56DE\u5BB6 ${e.outings} \u8D9F`,`\u63A5\u62DB ${t.counter}\u3001\u5C04\u56DE ${t.reflect}\uFF08\u91D1\u8272 ${t.perfect}\uFF09\u3001\u885D\u649E ${t.ram}\uFF08\u5145\u80FD ${t.power}\uFF09\u3001\u5077\u8972 ${t.sneak}\u3001\u6253\u65B7 ${t.interrupt}\u3001\u7529\u6389\u5927\u5DEB\u5E2B ${t.escape}`,`\u53D7\u50B7\u4F86\u6E90\uFF1A${n}`,`\u80FD\u7528\u7684\u5347\u7D1A\uFF1A${[...e.modules].map(i=>yn(i).name).join("\u3001")||"\u6C92\u6709"}${e.broken.size?`\uFF1B\u53D7\u640D\uFF1A${[...e.broken].map(i=>yn(i).name).join("\u3001")}`:""}`,D.raid.on?`\u4F86\u8972\uFF1A${e.raid.record.map((i,r)=>`\u7B2C ${r+1} \u6B21${zm[i.outcome]}\u3001\u5C11 ${i.lost} \u4EFD`).join("\uFF1B")||"\u6C92\u6709"}\uFF08\u5F15\u4F86\u7684\u52D5\u975C\u9580\u6ABB ${D.raid.loud}\uFF09`:"\u4F86\u8972\uFF1A\u9019\u4E00\u7248\u95DC\u9589","--",...this.lines].join(`
`)}text(){return this.sim.time>=1&&this.flush(),[...this.sim.time>=1?[this.page()]:[],...this.old].slice(0,Dh).join(`

`)}save(){if(!(!this.sim||this.sim.time<1)){this.saved=this.sim.time;try{localStorage.setItem(Im,JSON.stringify([this.page(),...this.old].slice(0,Dh)))}catch{}}}};var k1={appear:"\u9B54\u6CD5\u5E2B\u51FA\u73FE",cast:"\u65BD\u6CD5",bolt:"\u9583\u96FB",break:"\u8B77\u76FE\u7834\u4E86",block:"\u649E\u4E0A\u8B77\u76FE",ram:"\u885D\u649E",dash:"\u885D\u523A",kill:"\u6253\u5012\u9B54\u6CD5\u5E2B",pickup:"\u64BF\u6771\u897F",home:"\u56DE\u9818\u5730",omen:"\u5927\u5DEB\u5E2B\u9810\u5146",hunterCome:"\u5927\u5DEB\u5E2B\u5230\u5834",hunterSpot:"\u5927\u5DEB\u5E2B\u767C\u73FE\u4F60",blast:"\u7206\u70B8",topple:"\u63A9\u9AD4\u5012\u4E0B",cloak:"\u8FF7\u5F69",steam:"\u767D\u9727",decoy:"\u6B98\u5F71",die:"\u8ECA\u58DE\u6389",respawn:"\u91CD\u4F86",throw:"\u5C04\u56DE",counter:"\u63A5\u62DB\u6210\u529F",hunterStun:"\u5927\u5DEB\u5E2B\u505C\u4F4F",gateOpen:"\u77F3\u9580\u6253\u958B",raidOmen:"\u4F86\u8972\u9810\u5146",raidGroup:"\u4F86\u8972\u7684\u4EBA\u5230\u5834",raidLoot:"\u6750\u6599\u88AB\u642C",raidEnd:"\u5B88\u5BB6\u7D50\u675F"},Uh=class{constructor(e){this.box=e}box;on=!1;times=[];stalls=[];count=0;total=0;worst=0;next=0;prev=null;before=null;show(e){this.on=e,this.box.hidden=!e,this.times=[],this.stalls=[],this.count=this.total=this.worst=0,this.prev=this.before=null}frame(e,t,n){if(!this.on)return;if(!t||e>3e3){this.prev=this.before=null;return}for(this.total+=e,this.times.push(e);this.times.length>300;)this.times.shift();if(e>50&&this.prev&&(this.count++,this.worst=Math.max(this.worst,e),this.stalls.unshift({at:this.total,ms:e,why:this.why(e)}),this.stalls.length=Math.min(5,this.stalls.length)),(this.next-=e)>0)return;this.next=500;let i=this.times.slice(-60),r=1e3*i.length/i.reduce((o,l)=>o+l,0),a=o=>`${Math.floor(o/6e4)}:${String(Math.floor(o/1e3)%60).padStart(2,"0")}`;this.box.textContent=[`\u6BCF\u79D2 ${Math.round(r)} \u683C\uFF0C\u6700\u8FD1\u6700\u4E45\u4E00\u683C ${Math.round(Math.max(...this.times))} \u6BEB\u79D2`,n(),`${a(this.total)} \u5167\u505C\u9813 ${this.count} \u6B21\uFF0C\u6700\u4E45 ${Math.round(this.worst)} \u6BEB\u79D2`,...this.stalls.map(o=>`${a(o.at)} \u505C ${Math.round(o.ms)} \u6BEB\u79D2\uFF1A${o.why}`)].join(`
`)}work(e){this.on&&(this.before=this.prev,this.prev=e)}why(e){let t=this.prev,n=this.before,i=[],r=t.sim+t.draw+t.ui;if(n){let o=t.programs-n.programs,l=t.textures-n.textures,c=t.models-n.models;o>0&&i.push(`\u7DE8\u8B6F\u7279\u6548 ${o} \u500B`),l>0&&i.push(`\u65B0\u8CBC\u5716 ${l} \u5F35`),c>3&&i.push(`\u65B0\u6A21\u578B ${c} \u500B`),n.heap-t.heap>4e6&&i.push(`\u8A18\u61B6\u9AD4\u56DE\u6536 ${Math.round((n.heap-t.heap)/1e6)}MB`)}t.quality&&i.push("\u63DB\u756B\u8CEA"),r>e*.5?i.push(t.sim>=t.draw&&t.sim>=t.ui?"\u898F\u5247\u8A08\u7B97":t.draw>=t.ui?"\u6E96\u5099\u756B\u9762":"\u66F4\u65B0\u4ECB\u9762"):i.push("\u7B49\u986F\u793A\u5361\u6216\u700F\u89BD\u5668"),i.push(`\u7A0B\u5F0F ${Math.round(r)} \u6BEB\u79D2`);let a=[...new Set(t.evs.map(o=>k1[o.t]).filter(Boolean))];return a.length&&i.push(`\u7576\u6642\uFF1A${a.join("\u3001")}`),i.join("\uFF0C")}};var Lm=()=>({back:!1,spin:!1,stuck:0,free:0,mark:null}),Ad=(s,e,t)=>Math.max(e,Math.min(t,s));function Ed(s,e,t,n){let i=s.car;if(!e.on||e.push<.12)return t.back=!1,t.stuck=t.free=0,{x:0,y:0};let r=Lt(e.yaw-i.yaw),a=Math.abs(r);if(t.back=a>(t.back?1.4:1.85),t.free>0)return t.free-=n,{x:r>0?1:-1,y:-1};if(t.back){let o=Lt(r+Math.PI);return{x:Ad(o*2,-1,1),y:-e.push}}return t.stuck=Math.abs(i.v)<1&&e.push>.5&&!i.net&&i.dash<=0?t.stuck+n:0,t.stuck>.9&&(t.stuck=0,t.free=.7),{x:Ad(-r*2.4,-1,1),y:a>1.2?Math.min(e.push,.8):e.push}}function F1(s,e){if(!s.on||s.push<.12)return e.spin=e.back=!1,{x:0,y:0,spin:0};if(e.spin=Math.abs(Math.atan2(s.y,Math.abs(s.x)))<(e.spin?.33:Nm.car[2]),e.spin)return{x:0,y:0,spin:Math.sign(s.x)*s.push};e.back=s.y<0;let t=Math.abs(s.x)/s.push;return{x:Math.sign(s.x)*Ad((t-.1)/.8,0,1)**1.2,y:e.back?-s.push:s.push,spin:0}}var Dm=(s,e)=>e?{x:s,y:e,spin:0}:{x:0,y:0,spin:s},Nm={car:[Math.PI*5/12,Math.PI*7/12,Math.PI/12],screen:[1.4,1.85]},Um=(s,e,t)=>({on:!!(s||e),x:s,y:e,push:s||e?1:0,yaw:Lt(t+Math.atan2(-s,e))});function km(s){let e=s.car,t=[];for(let i of s.mages){if(i.state==="dead"||i.state==="hidden"||s.warded(i))continue;let r=Math.hypot(i.x-e.x,i.z-e.z);r<D.gun.range-4&&s.blockAt(e.x,e.z,i.x,i.z,!1)===1&&(s.spots(i.x,i.z)||s.senses(i)||i.state==="alert"&&r<D.vision.lamp*.88)&&t.push(i)}let n=s.hunter;return n.here&&Math.hypot(n.x-e.x,n.z-e.z)<D.gun.range&&t.push({id:-1,x:n.x,z:n.z}),t}function O1(s,e,t){let n=s.car,i=c=>Dt(c.x-n.x,c.z-n.z),r=c=>Math.hypot(c.x-n.x,c.z-n.z);if(t&&!s.orb){let c=26,h=null;for(let u of s.shots){if(u.kind==="bullet"||u.kind==="reflect"||u.kind==="shard")continue;let f=r(u);f<c&&(n.x-u.x)*u.vx+(n.z-u.z)*u.vz>0&&(c=f,h=i(u))}let d=s.mages.filter(u=>u.el==="bolt"&&u.cast>.3&&s.sees(u)).sort((u,f)=>f.cast-u.cast)[0];if(d&&(h===null||c>12&&d.cast>D.spells.bolt.windup-.6)&&(h=i(d)),h!==null)return{yaw:h,foe:null}}let a=t||s.orb,o=c=>Math.abs(Lt(i(c)-n.yaw))*(a?5:14)+r(c)-(c.id===e.mark?6:0)-(c.id===-1&&s.modules.has("core")||s.raid.on&&s.mages.some(h=>h.id===c.id&&h.raid?.sack.length)?8:0),l=km(s).filter(c=>a||s.inArc(i(c))).sort((c,h)=>o(c)-o(h))[0]??null;return e.mark=l?.id??null,{yaw:l?i(l):n.yaw,foe:l}}function B1(s){let e=s.car;return e.charged<=0?void 0:km(s).filter(n=>n.id!==-1||s.hunter.weak).map(n=>({yaw:Dt(n.x-e.x,n.z-e.z),d:Math.hypot(n.x-e.x,n.z-e.z)})).filter(n=>n.d<15&&Math.abs(Lt(n.yaw-e.yaw))<.7).sort((n,i)=>n.d-i.d)[0]?.yaw}var G1=[[/重新按一次左鍵/g,"\u91CD\u65B0\u6309\u4E00\u6B21\u300C\u5C04\u64CA\u300D"],[/面向它按住右鍵/g,"\u6309\u4F4F\u300C\u63A5\u62DB\u300D"],[/按住 ?右鍵/g,"\u6309\u4F4F\u300C\u63A5\u62DB\u300D"],[/按住 Shift ?/g,"\u6309\u300C\u58D3\u4F4E\u300D"],[/按空白鍵/g,"\u6309\u300C\u885D\u523A\u300D"],[/按 E /g,"\u6309\u300C\u5DE5\u4F5C\u53F0\u300D"],[/按 ?E 打開工作台/g,"\u6309\u300C\u5DE5\u4F5C\u53F0\u300D"],[/右鍵/g,"\u300C\u63A5\u62DB\u300D"],[/左鍵/g,"\u300C\u5C04\u64CA\u300D"],[/空白鍵/g,"\u300C\u885D\u523A\u300D"],[/Shift/g,"\u300C\u58D3\u4F4E\u300D"],[/飛向準星/g,"\u98DB\u5411\u7784\u6E96\u7684\u6575\u4EBA"],[/射向準星/g,"\u5C04\u5411\u7784\u6E96\u7684\u6575\u4EBA"],[/對準之後/g,""]],Fm=s=>G1.reduce((e,[t,n])=>e.replace(t,n),s).replace(/按「工作台」打開工作台/g,"\u6309\u300C\u5DE5\u4F5C\u53F0\u300D"),kh=class{constructor(e,t){this.root=e;this.point=t;let n=c=>e.querySelector("#"+c);this.base=n("stick"),this.knob=n("knob"),this.ring=e.querySelector("#zones");let i=n("stick-zone"),r=52,a=(c,h)=>{h-=i.offsetTop,this.base.style.left=`${c}px`,this.base.style.top=`${h}px`};i.addEventListener("pointerdown",c=>{this.stickId===null&&(c.preventDefault(),this.stickId=c.pointerId,this.grab(i,c),this.at=this.point(c),a(this.at.x,this.at.y),this.base.classList.add("on"))}),i.addEventListener("pointermove",c=>{if(c.pointerId!==this.stickId)return;let h=this.point(c),d=h.x-this.at.x,u=h.y-this.at.y,f=Math.hypot(d,u);f>r*1.5&&(this.at.x+=d*(1-r*1.5/f),this.at.y+=u*(1-r*1.5/f),a(this.at.x,this.at.y));let p=Math.min(1,r/Math.max(f,1));d*=p,u*=p,this.vec={x:d/r,y:u/r},this.knob.style.transform=`translate(${d}px,${u}px)`});let o=c=>{c.pointerId===this.stickId&&this.center()};for(let c of["pointerup","pointercancel","lostpointercapture"])i.addEventListener(c,o);let l=(c,h,d)=>{let u=n(c);u.addEventListener("pointerdown",f=>{f.preventDefault(),this.held.set(c,f.pointerId),this.grab(u,f),u.classList.add("on"),h()});for(let f of["pointerup","pointercancel","lostpointercapture"])u.addEventListener(f,p=>{this.held.get(c)===p.pointerId&&(this.held.delete(c),u.classList.remove("on"),d())})};l("t-fire",()=>{this.fire=!0},()=>{this.fire=!1}),l("t-net",()=>{this.net=!0},()=>{this.net=!1}),l("t-dash",()=>{this.dashed=!0},()=>{}),l("t-low",()=>{this.crouch=!this.crouch},()=>{})}root;point;drive="car";drawn="";ring;fire=!1;net=!1;crouch=!1;dashed=!1;stickId=null;at={x:0,y:0};held=new Map;knob;base;vec={x:0,y:0};grab(e,t){try{e.setPointerCapture(t.pointerId)}catch{}}center(){this.stickId=null,this.vec={x:0,y:0},this.knob.style.transform="",this.base.classList.remove("on"),this.base.style.left=this.base.style.top=""}reset(){this.center(),this.held.clear(),this.fire=this.net=this.dashed=this.crouch=!1,this.root.querySelectorAll(".on").forEach(e=>e.classList.remove("on"))}stick(e){let{x:t,y:n}=this.vec,i=Math.min(1,Math.hypot(t,n));return{on:this.stickId!==null,x:t,y:-n,push:i,yaw:Lt(e+Math.atan2(-t,-n))}}paint(e,t,n,i){let r=this.drive==="screen"?Math.round((n-e.car.yaw)*180/Math.PI):0,a=i?t.spin?this.vec.x<0?"left":"right":t.back?"back":"go":"",o=`${this.drive} ${r} ${a} ${t.back}`;if(o!==this.drawn){if(!this.drawn.startsWith(this.drive+" ")){let[l,c]=Nm[this.drive],h=(p,x=62)=>`${(Math.sin(p)*x).toFixed(1)} ${(-Math.cos(p)*x).toFixed(1)}`,d=(p,x)=>`M${h(p)}A62 62 0 ${x-p>Math.PI?1:0} 1 ${h(x)}`,u=(p,x)=>`${d(p,x)}L0 0Z`,f=(p,x)=>`<g class="z-icon" transform="translate(${p} 0) scale(${x} 1)"><path class="z-line" d="M-3.6 -5.4A6.5 6.5 0 1 0 3.6 -5.4"/><path class="z-head" d="M-1 -8.2L5.6 -8.8L1.8 -2.2Z" stroke="none"/></g>`;this.ring.innerHTML=`<path class="z-go" d="${d(-l,l)}"/><path class="z-back" d="${d(c,2*Math.PI-c)}"/><path class="z-side z-right" d="${d(l,c)}"/><path class="z-side z-left" d="${d(-c,-l)}"/>`+(this.drive==="car"?`<path class="z-wedge z-left" d="${u(-c,-l)}"/><path class="z-wedge z-right" d="${u(l,c)}"/>${f(-49,1)}${f(49,-1)}`:"")+'<path class="z-icon" d="M-8 -45L0 -53L8 -45"/><path class="z-icon" d="M-8 45L0 53L8 45"/>'}this.drawn=o,this.ring.style.transform=`rotate(${r}deg)`,this.base.dataset.drive=this.drive,this.base.dataset.now=a,this.base.dataset.gear=t.back?"back":"go"}}read(e,t,n,i){let r=O1(e,t,this.net),a=this.dashed;this.dashed=!1,a&&(this.crouch=!1);let o=this.stick(n),l=this.drive==="car"?F1(o,t):Ed(e,o,t,i);return this.paint(e,t,n,o.on&&o.push>=.12),{...l,aim:r.yaw,fire:this.fire,net:this.net,crouch:this.crouch,dash:a,lead:a?B1(e):void 0,foe:r.foe}}};var ue=s=>document.getElementById(s),Gm="spider-forest-4",at=(()=>{try{return JSON.parse(localStorage.getItem(Gm)||"{}")}catch{return{}}})(),Ti=document.body.dataset.chapter==="village"?al:rl;Ti===al&&!at.tips&&Object.assign(at,{learned:!0,done:["stone","wind"],known:["fire","water","stone","wind","bolt"],tips:["power","mats","raid","scout","stab","stir","rune","ward","rest","cannon"]});var Fh=at.known??(at.tips?.includes("power")||at.learned?["fire","water","stone","wind","bolt"]:[]);!at.known&&at.tips?.includes("ward")&&at.tips.push("cannon","rune");var si=()=>{try{localStorage.setItem(Gm,JSON.stringify(at))}catch{}},gs=matchMedia("(pointer: coarse)").matches&&navigator.maxTouchPoints>0;Et.lite=gs;var Om=Rm(gs),Bm=gs?2:3,V1=matchMedia("(prefers-reduced-motion: reduce)").matches,da=s=>"#"+s.toString(16).padStart(6,"0");function H1(){let s=!1,e=!1,t=ue("app"),n=P=>s?Fm(P):P,i=!1,r=()=>{let P=innerWidth,W=innerHeight,xe=s&&W>P;i=xe&&!at.wide,e=xe&&!i,t.classList.toggle("turned",e),t.classList.toggle("tall",i),ue("lay").hidden=ue("lay2").hidden=!xe,t.style.width=`${e?W:P}px`,t.style.height=`${e?P:W}px`,t.style.left=e?`${P}px`:"0",document.querySelectorAll("[data-lay]").forEach(ce=>ce.setAttribute("aria-pressed",String(ce.dataset.lay==="wide"==!!at.wide)))},a=()=>{let P=t.clientHeight,W=He=>parseFloat(getComputedStyle(t).getPropertyValue(He))||0;if(!i){p.lift=0,p.far=1;return}let xe=Math.max(10,W("--st"))+74,ce=Math.max(14,W("--sb"))+286;p.lift=P/2-(xe+Math.max(80,P-ce-xe)*.56),p.far=P/393},o=P=>e?{x:P.clientY,y:innerWidth-P.clientX}:{x:P.clientX,y:P.clientY};s=gs,document.body.classList.toggle("touch",s),r();let l=ue("stage"),c=()=>Math.floor(Math.random()*Bh),h=new va(Math.random,c(),Ti),d=new hh({canvas:l,antialias:!1,powerPreference:"high-performance"}),u={},f=P=>(Et.real=P,u[P?"real":"pixel"]??=new Ph(d,h)),p=f(at.real??!gs),x="title",m=0,g=new kh(ue("pad"),o),v=Lm(),M=null,y=new Set,w={l:!1,r:!1},S=!1,b=p.tex.liveries,_=P=>{at.paint=h.paint=P%b.length,p.car.livery(at.paint),si(),document.querySelectorAll("[data-paint]").forEach(W=>W.setAttribute("aria-pressed",String(Number(W.dataset.paint)===at.paint)))};for(let P of document.querySelectorAll(".paints"))b.forEach((W,xe)=>{let ce=document.createElement("button");ce.textContent=W.name,ce.dataset.paint=String(xe),ce.addEventListener("click",()=>_(xe)),P.append(ce)});_(at.paint??1);let E=P=>{p.real!==P&&(ue("load").textContent=P?"\u6B63\u5728\u751F\u6210\u5BEB\u5BE6\u7248":"\u6B63\u5728\u751F\u6210\u50CF\u7D20\u7248",ue("load").hidden=!1,setTimeout(()=>{let W=p;p=f(P),p.reset(h),p.yaw=W.yaw,p.zoom=W.zoom,p.title=W.title,p.cursor=W.cursor,gs&&(W.dispose(),delete u[P?"pixel":"real"]),V(),p.car.livery(at.paint??1),at.real=P,si(),I(),ue("load").hidden=!0},60))},I=()=>document.querySelectorAll("[data-real]").forEach(P=>P.setAttribute("aria-pressed",String(P.dataset.real==="1"===p.real)));document.querySelectorAll("[data-real]").forEach(P=>P.addEventListener("click",()=>E(P.dataset.real==="1"))),I();let U=ue("zoom"),B=P=>{p.zoom=Math.max(34,Math.min(78,P)),U.value=String(p.zoom),at[i?"tall":s?"near":"zoom"]=p.zoom,si()},k=()=>B((i?at.tall:s?at.near:at.zoom)??(i?66:s?54:56));k(),U.addEventListener("input",()=>B(Number(U.value)));let O={screen:{name:"\u770B\u87A2\u5E55",keys:"\u5F80\u756B\u9762\u4E0A\u4E0B\u5DE6\u53F3\u958B\u3002\u5F80\u8ECA\u5C3E\u90A3\u908A\u662F\u5012\u8ECA\uFF0C\u8ECA\u982D\u4E0D\u6389\u982D\uFF1B\u60F3\u6389\u982D\u5C31\u5148\u5F80\u65C1\u908A\u958B",stick:"\u6309\u4F4F\u5DE6\u534A\u908A\u5C31\u6709\u6416\u687F\uFF1A\u5F80\u756B\u9762\u54EA\u908A\u63A8\uFF0C\u8ECA\u5C31\u5F80\u90A3\u908A\u958B\u3002\u5F80\u8ECA\u5C3E\u90A3\u908A\u62C9\u662F\u5012\u8ECA\uFF0C\u8ECA\u982D\u4E0D\u6389\u982D\uFF1B\u60F3\u6389\u982D\u5C31\u5148\u5F80\u65C1\u908A\u63A8\u3002\u63A8\u4E00\u534A\u662F\u6162\u6162\u958B\uFF0C\u6BD4\u8F03\u5B89\u975C"},car:{name:"\u770B\u8ECA\u982D",keys:"W \u524D\u9032\uFF0CS \u5F8C\u9000\u3002\u53EA\u6309 A \u6216 D \u662F\u539F\u5730\u65CB\u8F49\uFF0C\u52A0\u4E0A W\u3001S \u5C31\u908A\u958B\u908A\u8F49",stick:"\u6309\u4F4F\u5DE6\u534A\u908A\u5C31\u6709\u6416\u687F\uFF1A\u7DA0\u8272\u90A3\u534A\u524D\u9032\uFF0C\u6A58\u8272\u90A3\u534A\u5F8C\u9000\uFF0C\u5DE6\u53F3\u85CD\u8272\u662F\u539F\u5730\u65CB\u8F49\u3002\u63A8\u4E00\u534A\u662F\u6162\u6162\u958B\uFF0C\u6BD4\u8F03\u5B89\u975C"}},q=()=>(s?at.padWay??"screen":at.keyWay??"car")==="screen"?"screen":"car",A=()=>{let P=g.drive=q();ue("how-keys").textContent=O[P].keys,ue("how-stick").textContent=O[P].stick,document.querySelectorAll("button[data-drive]").forEach(W=>W.setAttribute("aria-pressed",String(W.dataset.drive===P)))};document.querySelectorAll("button[data-drive]").forEach(P=>P.addEventListener("click",()=>{at[s?"padWay":"keyWay"]=P.dataset.drive,si(),A()})),A();let T=new $o(Bm,gs?30:23),z=!1,N=()=>at.quality??T.level,V=()=>{let P=Om[N()];z=!0,p.quality(P),a(),p.resize(Math.min(devicePixelRatio,P.scale))},J=P=>{at.quality=P,si(),P===void 0&&(T=new $o(Bm,gs?30:23)),V(),document.querySelectorAll("[data-q]").forEach(W=>W.setAttribute("aria-pressed",String(W.dataset.q===String(P??"auto"))))};document.querySelectorAll("[data-q]").forEach(P=>P.addEventListener("click",()=>J(P.dataset.q==="auto"?void 0:Number(P.dataset.q)))),J(at.quality);let te=new Uh(ue("meter")),Me=P=>{te.show(P),at.meter=P,si(),ue("meter-go").textContent=P?"\u95DC\u6389\u6548\u80FD\u986F\u793A":"\u6253\u958B\u6548\u80FD\u986F\u793A"};ue("meter-go").addEventListener("click",()=>Me(!te.on)),Me(!!at.meter);let Z=P=>{Tm(P),at.muted=P,si(),ue("mute").textContent=P?"\u6253\u958B\u8072\u97F3":"\u95DC\u6389\u8072\u97F3"};ue("mute").addEventListener("click",()=>Z(!zh)),Z(!!at.muted);let me=/Edg\//.test(navigator.userAgent)?"Edge":/Chrome|CriOS/.test(navigator.userAgent)?"Chrome":/Firefox|FxiOS/.test(navigator.userAgent)?"Firefox":"Safari",G=Ti===al?"\u7B2C\u4E8C\u7AE0\u8A66\u73A9\u7B2C\u4E00\u7248":"\u7B2C\u4E09\u5341\u516B\u7248",Y=new Nh,K=(P="\u4E00\u822C")=>`${G}\uFF0C${new Date().toLocaleString("zh-TW",{hour12:!1})}\uFF0C${P}\u958B\u5C40\uFF0C${gs?"\u624B\u6A5F\u6216\u5E73\u677F":"\u96FB\u8166"}\uFF0C${me}\uFF0C${p.real?"\u5BEB\u5BE6\u7248":"\u50CF\u7D20\u7248"}\uFF0C\u958B\u8ECA\u65B9\u5F0F\uFF1A${O[q()].name}`,se=(P,W)=>{let xe=P.dataset.name??=P.textContent;P.textContent=W?"\u5DF2\u8907\u88FD\uFF0C\u53EF\u4EE5\u8CBC\u4E0A\u4E86":"\u8ACB\u624B\u52D5\u8907\u88FD",setTimeout(()=>{P.textContent=xe},2500)},de=async P=>{let W=Y.text(),xe=ue("log-text");xe.value=W;let ce=!1;try{await navigator.clipboard.writeText(W),ce=!0}catch{}if(!ce){ue("log").hidden=!1,xe.focus(),xe.setSelectionRange(0,W.length);try{ce=document.execCommand("copy")}catch{}ce&&(ue("log").hidden=!0)}se(P,ce)};document.querySelectorAll("[data-log]").forEach(P=>P.addEventListener("click",()=>{de(P)})),ue("log-close").addEventListener("click",()=>{ue("log").hidden=!0}),addEventListener("pagehide",()=>Y.save()),document.addEventListener("visibilitychange",()=>{document.hidden&&Y.save()});let le=P=>{h.time>1&&P!==x&&(P==="pause"?(Y.note("\u66AB\u505C"),Y.save()):x==="pause"&&P==="play"&&Y.note("\u7E7C\u7E8C")),P==="title"&&(ue("title-log").hidden=Y.empty),x=P,p.title=P==="title";for(let W of["title","pause","dead","won","shop","loot"])ue(W).hidden=W!==P;ue("hud").hidden=ue("tags").hidden=P!=="play",ue("meter").hidden=P!=="play"||!at.meter,document.body.classList.toggle("playing",P==="play"),P!=="play"&&(y.clear(),w.l=w.r=!1,g.reset())},be=()=>{wd(),le("play"),l.focus()},Ce=(P,W,xe)=>{let ce=P!==h.world.seed;ce&&(ue("load").textContent=`\u6B63\u5728\u9577\u51FA${Ti.place}`,ue("load").hidden=!1);let He=()=>{h=new va(Math.random,P,Ti),m=0,Y.start(h,K(xe)),h.paint=at.paint??1,p.reset(h),we(),ue("load").hidden=!0,W()};ce?setTimeout(He,60):He()},ie=ue("seed"),we=()=>{let P=String(h.world.seed).padStart(4,"0");ie.value=P,document.querySelectorAll(".seed-now").forEach(W=>{W.textContent=P})};we();let Se=()=>{let P=parseInt(ie.value,10);return Number.isFinite(P)?Math.abs(P)%Bh:h.world.seed},De=()=>{le("title"),ue("go").focus()};ue("seed-form").addEventListener("submit",P=>{P.preventDefault(),Ce(Se(),De)}),ue("reroll").addEventListener("click",()=>Ce(c(),De)),ue("go").addEventListener("click",()=>{Se()===h.world.seed?(h.time<1&&Y.start(h,K()),be()):Ce(Se(),be)}),ue("resume").addEventListener("click",be),ue("ride").addEventListener("click",be),ue("retry").addEventListener("click",()=>{h.respawn(),be()});for(let P of["again","reset","again2"])ue(P).addEventListener("click",()=>Ce(c(),be));document.querySelectorAll("[data-drill]").forEach(P=>P.addEventListener("click",()=>{let W=Se();Ce(x==="title"?W:h.world.seed,()=>{h.raid.drill(Number(P.dataset.drill)),be()},`\u8A66\u5B88\u7B2C ${P.dataset.drill} \u6CE2`)}));for(let P of["same","same2"])ue(P).addEventListener("click",()=>Ce(h.world.seed,be));let Ae=(P,W,xe=!1)=>{let ce=document.createElement("span");ce.className=xe?"chip lack":"chip",ce.style.setProperty("--c",da(Ei(P)));let He=document.createElement("b"),mt=document.createElement("i");return He.textContent=Rd(P),mt.textContent=`${Zi[P]} ${W}`,ce.append(He,mt),ce},ot=P=>qt.filter(W=>P[W]).map(W=>Ae(W,P[W],h.store[W]<P[W])),Xe=(P,W,xe,ce="")=>{let He=document.createElement(W);return He.textContent=n(xe),He.className=ce,P.append(He),He};function pt(P="",W=""){ue("shop-store").replaceChildren(...qt.map(ce=>{let He=Ae(ce,h.store[ce]);return He.classList.toggle("none",!h.store[ce]),He})),ue("shop-note").textContent=n(P);let xe=ce=>{let He=h.status(ce.id),mt=document.createElement("button");mt.className=`node ${He}${ce.id===W?" fresh":""}`,mt.disabled=He!=="ok"&&!(He==="broken"&&h.spare),mt.dataset.id=ce.id,Xe(mt,"b",ce.name),Xe(mt,"span",ce.text);let St=document.createElement("div");if(He==="done")Xe(St,"em","\u5DF2\u88DD\u4E0A");else if(He==="broken"){let Xt=h.spare;Xt&&St.append(Ae(Xt,1)),Xe(St,"em",Xt?"\u53D7\u640D\u4E86\uFF0C\u6309\u4E0B\u4FEE\u597D":"\u53D7\u640D\u4E86\uFF0C\u4FEE\u7406\u8981 1 \u4EFD\u666E\u901A\u6750\u6599")}else St.append(...ot(ce.cost)),Xe(St,"em",He==="ok"?"\u6309\u4E0B\u88FD\u4F5C":He==="short"?"\u6750\u6599\u4E0D\u5920":ce===ks?`\u5148\u628A\u4EFB\u5169\u689D\u5206\u652F\u505A\u5230\u5E95\uFF08${h.branches}\uFF0F${mr}\uFF09`:`\u5148\u505A${Jo(ce.id).name}`);return mt.append(St),mt.addEventListener("click",()=>{if(h.build(ce.id)){let Xt=h.events;h.events=[],p.play(Xt,h),Lh(Xt),Y.step(Xt,0,0),pt(`${ce.name}${He==="broken"?"\u4FEE\u597D\u4E86":"\u88DD\u597D\u4E86"}\u3002${ce.text}`,ce.id),(ue("shop").querySelector(".ok")??ue("leave")).focus()}}),mt};ue("shop-tree").replaceChildren(...Qn.map(ce=>{let He=document.createElement("section");return Xe(He,"h3",ce.name),Xe(He,"p",ce.note),He.append(...ce.nodes.map(xe)),He})),ue("shop-core").replaceChildren(xe(ks))}let yt=()=>be(),Je="",X=()=>{le("shop"),pt(Je),Je="",(ue("shop").querySelector(".ok")??ue("leave")).focus()};ue("leave").addEventListener("click",yt),addEventListener("keydown",P=>{x==="shop"&&!P.repeat&&(P.code==="Escape"||P.code==="KeyE")&&(P.preventDefault(),P.stopImmediatePropagation(),yt())}),addEventListener("blur",()=>{x==="play"&&le("pause")}),document.addEventListener("visibilitychange",()=>{document.hidden&&x==="play"&&le("pause")});let Vt=["KeyW","KeyA","KeyS","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space","ShiftLeft","ShiftRight","KeyE","KeyT","KeyG","KeyZ","KeyC","KeyP","Escape"],xt=()=>{if(Ti.trade){if(h.safe){h.unload();let P=h.events;h.events=[],p.play(P,h),Lh(P),Y.step(P,0,0),Ye(P),x!=="shop"&&X();return}h.raid.state==="fight"?Ze("\u9818\u5730\u6B63\u88AB\u653B\u64CA","\u6253\u9000\u4ED6\u5011\uFF0C\u624D\u80FD\u7528\u5DE5\u4F5C\u53F0"):h.inHome?Ze("\u5148\u7529\u6389\u5927\u5DEB\u5E2B"):Ze("\u56DE\u5230\u9818\u5730\u624D\u80FD\u7528")}},Nt=P=>{s!==P&&(s=P,A(),document.body.classList.toggle("touch",P),g.reset(),r(),k(),bt="",V())};document.querySelectorAll("[data-lay]").forEach(P=>P.addEventListener("click",()=>{at.wide=P.dataset.lay==="wide",si(),g.reset(),r(),k(),V()})),addEventListener("pointerdown",P=>{Nt(P.pointerType==="touch")},!0),addEventListener("pointermove",P=>{P.pointerType==="mouse"&&(P.movementX||P.movementY)&&Nt(!1)}),addEventListener("pointerup",P=>{P.pointerType==="touch"&&wd()},!0),ue("t-pause").addEventListener("click",()=>le("pause")),ue("t-shop").addEventListener("click",xt);for(let P of["gesturestart","gesturechange","dblclick"])document.addEventListener(P,W=>W.preventDefault(),{passive:!1});document.addEventListener("contextmenu",P=>{s&&P.target.id!=="log-text"&&P.preventDefault()}),document.addEventListener("touchmove",P=>{(e||x==="play"||!P.target.closest?.(".sheet,#log"))&&(P.target.type!=="range"||e)&&P.preventDefault()},{passive:!1});{let P=null,W=0,xe=0;addEventListener("pointerdown",ce=>{P=e?ce.target.closest(".sheet"):null,P&&(W=o(ce).y,xe=P.scrollTop)}),addEventListener("pointermove",ce=>{P&&(P.scrollTop=xe+W-o(ce).y)});for(let ce of["pointerup","pointercancel"])addEventListener(ce,()=>{P=null})}U.addEventListener("pointerdown",P=>{if(!e)return;P.preventDefault();let W=U.getBoundingClientRect(),xe=He=>B(34+(He.clientY-W.top)/W.height*44),ce=()=>{removeEventListener("pointermove",xe),removeEventListener("pointerup",ce)};xe(P),addEventListener("pointermove",xe),addEventListener("pointerup",ce)}),addEventListener("keydown",P=>{if(!ue("log").hidden){P.code==="Escape"&&(ue("log").hidden=!0);return}Vt.includes(P.code)&&x==="play"&&Nt(!1),!(P.metaKey||P.ctrlKey||x!=="play"||!Vt.includes(P.code))&&(P.preventDefault(),!P.repeat&&(y.add(P.code),P.code==="Space"&&(S=!0),P.code==="KeyE"&&xt(),x==="play"&&(P.code==="KeyG"&&E(!p.real),P.code==="KeyT"&&(_((at.paint??1)+1),Ze(`\u5857\u88DD\uFF1A${b[at.paint].name}`)),(P.code==="KeyP"||P.code==="Escape")&&le("pause"))))}),addEventListener("keyup",P=>y.delete(P.code)),l.addEventListener("contextmenu",P=>P.preventDefault()),l.addEventListener("mousedown",P=>{x!=="play"||s||(P.button===0&&(w.l=!0),P.button===2&&(w.r=!0,Y.press(P.timeStamp)))}),addEventListener("mouseup",P=>{P.button===0&&(w.l=!1),P.button===2&&(w.r&&Y.lift(P.timeStamp),w.r=!1)}),addEventListener("mousemove",P=>{p.cursor.x=P.clientX,p.cursor.y=P.clientY}),l.addEventListener("wheel",P=>{x==="play"&&(P.preventDefault(),B(p.zoom+Math.sign(P.deltaY)*3))},{passive:!1});function Pe(P){if(p.touch=s,s){let mt=g.read(h,v,p.yaw,P);return M=mt.foe,p.lookAt(h,mt.aim,M),mt}let W=(...mt)=>mt.some(St=>y.has(St))?1:0;p.yaw+=(W("KeyZ")-W("KeyC"))*1.6*P;let xe=W("KeyD","ArrowRight")-W("KeyA","ArrowLeft"),ce=W("KeyW","ArrowUp")-W("KeyS","ArrowDown"),He={...Wh(p.point(h)),...g.drive==="car"?Dm(xe,ce):Ed(h,Um(xe,ce,p.yaw),v,P),fire:w.l,net:w.r,crouch:!!W("ShiftLeft","ShiftRight"),dash:S};return S=!1,He}let Yt=0,Ze=(P,W="",xe=2400)=>{ue("say-main").textContent=n(P),ue("say-sub").textContent=n(W),ue("say").hidden=!1,clearTimeout(Yt),Yt=window.setTimeout(()=>{ue("say").hidden=!0},xe)},nt=(P,W,xe,ce,He=!1)=>{let mt=p.project(P,Ge(P,W)+5,W);if(!mt)return;let St=document.createElement("b");St.textContent=xe,St.className=He?"big":"",St.style.cssText=`left:${mt.x}px;top:${mt.y}px;color:${ce}`,ue("floats").append(St),setTimeout(()=>St.remove(),900)};ue("legend").append(...Nd.filter(P=>Ti.trade||P[0]!=="gate"&&P[0]!=="mat").map(([P,W,xe,ce])=>{let He=document.createElement("span");return He.append(Ud(P,W,xe),ce),He}));let L=new Map,C=ue("radar"),Q=C.getContext("2d"),ge=0,he=new Map;for(let P of document.querySelectorAll("[data-raid]"))P.hidden=!D.raid.on;let Ie=()=>"\u96F6\u4E00\u4E8C\u4E09\u56DB\u4E94\u516D\u4E03\u516B\u4E5D"[h.raid.wave],Ue=0,ae="",oe=()=>{let P=h.raid.bill;return qt.filter(W=>P[W]).map(W=>`${Zi[W]} ${P[W]} \u4EFD`).join("\u3001")},ze=P=>{let W=P.x-Te.x,xe=P.z-Te.z,ce=W*Math.cos(p.yaw)-xe*Math.sin(p.yaw),He=W*Math.sin(p.yaw)+xe*Math.cos(p.yaw);return Math.abs(ce)>Math.abs(He)?ce>0?"\u53F3\u908A":"\u5DE6\u908A":He>0?"\u4E0B\u65B9":"\u4E0A\u65B9"};function Ye(P){for(let W of P){if(W.t==="pickup")W.kind!=="repair"&&W.kind!=="cell"&&nt(W.x,W.z,`${Zi[W.kind]} +${W.n}`,da(Ei(W.kind)),!0);else if(W.t==="home"){let xe=qt.filter(ce=>W.got[ce]).map(ce=>`${Zi[ce]} ${W.got[ce]}`).join("\u3001");if(!Ti.trade)continue;Je=xe?`\u5E36\u56DE\uFF1A${xe}`:"",h.raid.state==="omen"&&(Je=`\u4F60\u4E00\u8DEF\u592A\u5435\uFF0C\u7B2C${Ie()}\u6CE2\u9B54\u6CD5\u5E2B\u5FAA\u8457\u8072\u97F3\u8DDF\u4F86\u4E86\uFF0C\u96E2\u958B\u5DE5\u4F5C\u53F0\u5F8C ${D.raid.omen} \u79D2\u5C31\u5230\u3002\u4ED6\u5011\u6703\u6436\u5B58\u8457\u7684\u6750\u6599\uFF1B\u8ECA\u88AB\u6253\u58DE\u7684\u8A71\uFF0C\u6700\u5F8C\u505A\u7684\u5347\u7D1A\u6703\u53D7\u640D\u3002${Je}`),(W.fresh||xa.some(ce=>h.status(ce.id)==="ok"))&&X()}else if(W.t==="raidOmen")Ze(h.raid.wave<2?"\u865F\u89D2\u8072\uFF0C\u6709\u4E00\u968A\u9B54\u6CD5\u5E2B\u627E\u5230\u4F60\u7684\u9818\u5730\u4E86":h.raid.last?"\u865F\u89D2\u8072\uFF0C\u6700\u5F8C\u4E00\u6CE2\uFF0C\u4EBA\u6700\u591A\u4E5F\u6700\u5F37":`\u865F\u89D2\u8072\uFF0C\u7B2C${Ie()}\u6CE2\u4F86\u4E86\uFF0C\u6BD4\u4E0A\u6B21\u66F4\u5F37`,`${ze(W)}\u6709\u706B\u5149\u3002\u4ED6\u5011\u8981\u642C\u8D70\u4F60\u5B58\u7684\u6750\u6599\uFF0C\u5B88\u5728\u9EC3\u5708\u65C1\u908A`,6500);else if(W.t==="raidNext")Ze(h.raid.final?"\u6700\u5F8C\u4E00\u7D44\u4EBA\u5FEB\u5230\u4E86\uFF0C\u968A\u9577\u5E36\u8457\u8B77\u76FE":"\u7B2C\u4E8C\u7D44\u4EBA\u5FEB\u5230\u4E86",`${ze(W)}\u6709\u706B\u5149`,3500);else if(W.t==="raidGrab")nt(W.x,W.z,"\u5728\u642C\u4F60\u7684\u6750\u6599","#ff8a66",!0);else if(W.t==="raidLoot")nt(W.x,W.z,`\u625B\u8D70 ${W.n} \u4EFD`,"#ff8a66",!0),Ze("\u6750\u6599\u88AB\u625B\u8D70\u4E86\uFF0C\u5FEB\u8FFD","\u5728\u4ED6\u96E2\u958B\u4E4B\u524D\u6253\u5012\u4ED6\uFF0C\u5C31\u6436\u5F97\u56DE\u4F86\u3002\u5C0F\u5730\u5716\u4E0A\u9583\u767D\u5149\u7684\u5C31\u662F\u4ED6",4e3);else if(W.t==="raidSaved")nt(W.x,W.z,`\u6436\u56DE ${W.n} \u4EFD`,"#ffd24a",!0);else if(W.t==="raidGone")Ze(`${W.n} \u4EFD\u6750\u6599\u88AB\u5E36\u8D70\u4E86`,"",2500);else if(W.t==="raidEnd"){let xe=h.raid,ce=xe.back?`\uFF0C\u6436\u56DE ${xe.back} \u4EFD`:"";W.outcome==="fell"?ae=`${xe.lost.length?`\u4ED6\u5011\u642C\u8D70\u4E86${oe()}\u3002`:""}${xe.harmed?`\u300C${yn(xe.harmed).name}\u300D\u53D7\u640D\uFF0C\u66AB\u6642\u6C92\u6709\u4F5C\u7528\uFF0C\u5728\u5DE5\u4F5C\u53F0\u82B1 1 \u4EFD\u6750\u6599\u5C31\u80FD\u4FEE\u597D\u3002`:""}`||"\u9019\u6B21\u6C92\u6709\u640D\u5931\u3002":(Ue=performance.now()+1100,Ze(W.outcome==="held"?xe.last?"\u4E09\u6CE2\u90FD\u904E\u53BB\u4E86\uFF0C\u9818\u5730\u5B88\u4F4F\u4E86":"\u5B88\u4F4F\u9818\u5730\u4E86":"\u4ED6\u5011\u9000\u8D70\u4E86",`${W.outcome==="held"?`\u6253\u5012 ${xe.down} \u500B${ce}\uFF0C\u6750\u6599\u4E00\u4EFD\u90FD\u6C92\u5C11`:`\u6253\u5012 ${xe.down} \u500B${ce}\uFF0C\u88AB\u642C\u8D70${oe()}`}\u3002\u8ECA\u4FEE\u597D\u4E86\uFF0C\u4ED6\u5011\u6389\u7684\u6750\u6599\u64BF\u8D77\u4F86\u5C31\u80FD\u7528${xe.last?"\u3002\u4E4B\u5F8C\u4ED6\u5011\u4E0D\u6703\u518D\u4F86\u4E86":""}`,8e3))}else if(W.t==="spot")m++;else if(W.t==="work")Ee("work",!0,"\u62C6\u8D8A\u4E45\u8D8A\u5927\u8072\uFF0C\u58D3\u4F4E\u5C31\u505C\u624B\u8EB2\u597D");else if(W.t==="stolen")nt(W.x,W.z,"\u5230\u624B","#7ff6ff",!0);else if(W.t==="bell")Ze("\u9418\u97FF\u4E86","\u7BB1\u5B50\u7684\u5C01\u5370\u4EAE\u8457\uFF0C\u9818\u5730\u4E5F\u85CF\u4E0D\u4F4F\u4F60",4500);else if(W.t==="cooled")Ee("cooled",!0,"\u5C01\u5370\u7184\u4E86\uFF0C\u7529\u6389\u4ED6\u5C31\u80FD\u56DE\u9818\u5730");else if(W.t==="fitted")setTimeout(()=>{h.heist?.state==="home"&&re()},1500);else if(W.t==="spill")ge=W.n;else if(W.t==="respawn")h.raid.state==="done"&&h.raid.harmed&&Ze(`\u300C${yn(h.raid.harmed).name}\u300D\u53D7\u640D\u4E86`,"\u56DE\u5DE5\u4F5C\u53F0\u4FEE");else if(W.t==="throw")(W.grade==="perfect"||h.stats.reflect>=3)&&(at.learned=!0,si()),W.grade==="perfect"&&nt(W.x,W.z,"\u91D1\u8272","#ffd24a",!0);else if(W.t==="hit"&&W.damage>=9)nt(W.x,W.z,String(Math.round(W.damage)),"#fff");else if(W.t==="hear")nt(W.x,W.z,"\uFF1F","#ffb45a",!0);else if(W.t==="counter")Fh.includes(W.el)||(Fh.push(W.el),at.known=Fh,si());else if(W.t==="block")Ee("ward",!0,"\u6709\u8B77\u76FE\u7684\uFF0C\u5148\u63A5\u4ED6\u4E00\u62DB\u518D\u649E");else if(W.t==="empty")Ee("rest",!0,"\u80FD\u91CF\u4E0D\u8DB3\uFF0C\u63A5\u62DB\u5C31\u80FD\u88DC");else if(W.t==="store")W.n>=D.cannon.full&&Ee("cannon",!0,"\u84C4\u80FD\u7832\u6EFF\u4E86\uFF0C\u91CD\u65B0\u6309\u4E00\u6B21\u5DE6\u9375");else if(W.t==="bossHit")W.damage>=9&&nt(W.x,W.z,String(Math.round(W.damage)),"#ffd24a",!0);else if(W.t==="gateOpen")Ze("\u77F3\u9580\u6253\u958B\u4E86","",4e3);else if(W.t==="die")setTimeout(()=>{h.phase==="dead"&&(ue("dead-text").textContent=ge?`${ge} \u4EFD\u6750\u6599\u6389\u5728\u539F\u5730\uFF0C\u958B\u56DE\u53BB\u5C31\u80FD\u64BF`:h.heist?.state==="dropped"?"\u85CD\u5716\u7BB1\u6389\u5728\u539F\u5730\uFF0C\u958B\u56DE\u53BB\u5C31\u80FD\u64BF":"",ae&&(ue("dead-text").textContent=`\u9818\u5730\u6C92\u5B88\u4F4F\u3002${ae}${h.raid.harmed?"\u5176\u4ED6\u5347\u7D1A\u90FD\u9084\u5728\u3002":"\u505A\u597D\u7684\u5347\u7D1A\u90FD\u9084\u5728\u3002"}${ge?`\u8EAB\u4E0A\u7684 ${ge} \u4EFD\u6750\u6599\u6389\u5728\u9818\u5730\u88E1\u3002`:""}`),ue("dead-text").textContent=n(ue("dead-text").textContent),ae="",le("dead"))},1300);else if(W.t==="win"){let xe=h.stats,ce=Math.floor(h.time/60),He=[["\u7528\u6642",`${ce} \u5206 ${Math.floor(h.time%60)} \u79D2`],["\u5C04\u56DE\u706B\u7403",`${xe.reflect} \u6B21\uFF0C\u91D1\u8272 ${xe.perfect} \u6B21`],["\u6253\u788E\u6EFE\u77F3",`${xe.smash} \u6B21`],["\u625B\u904E\u9F8D\u6372\u98A8",`${xe.wind} \u6B21`],["\u63A5\u4F4F\u9583\u96FB",`${xe.charge} \u6B21`],["\u5077\u8972",`${xe.sneak} \u6B21`],["\u885D\u649E",`${xe.ram} \u6B21\uFF0C\u5145\u80FD ${xe.power} \u6B21`],["\u6253\u5012\u9B54\u6CD5\u5E2B",`${xe.kill} \u500B`],["\u6253\u7834\u8B77\u76FE",`${xe.broke} \u6B21`],["\u56DE\u9818\u5730",`${xe.trips} \u8D9F`],["\u7529\u6389\u5927\u5DEB\u5E2B",`${xe.escape} \u6B21`],...D.raid.on?[["\u5B88\u9818\u5730",h.raid.record.length?`${h.raid.record.length} \u6CE2\uFF0C\u5B88\u4F4F ${h.raid.record.filter(mt=>mt.outcome!=="fell").length} \u6CE2\uFF0C\u88AB\u642C\u8D70 ${h.raid.record.reduce((mt,St)=>mt+St.lost,0)} \u4EFD`:"\u6C92\u6709\u9047\u5230"]]:[],["\u505A\u597D\u7684\u5347\u7D1A",`${h.modules.size+h.broken.size} \u500B`],["\u8ECA\u9AD4\u5168\u6BC0",`${h.deaths} \u6B21`]];ue("score").replaceChildren(...He.flatMap(([mt,St])=>{let Xt=document.createElement("dt"),pe=document.createElement("dd");return Xt.textContent=mt,pe.textContent=St,[Xt,pe]})),le("won")}W.t==="die"&&(ge=P.some(xe=>xe.t==="spill")?ge:0),W.t==="hurt"&&(ue("hurt").classList.remove("on"),ue("hurt").offsetWidth,ue("hurt").classList.add("on"))}}let H=(P,W)=>ue(P).replaceChildren(...W.flatMap(([xe,ce])=>{let He=document.createElement("dt"),mt=document.createElement("dd");return He.textContent=xe,mt.textContent=ce,[He,mt]})),re=()=>{let P=h.heist,W=yn(P.loot);ue("loot-name").textContent=`${W.name}\u88DD\u597D\u4E86`,ue("loot-text").textContent=n(W.text),H("loot-score",[["\u7528\u6642",`${Math.floor(h.time/60)} \u5206 ${Math.floor(h.time%60)} \u79D2`],["\u62C6\u7BB1",`\u52D5\u624B ${P.tries} \u6B21`],["\u88AB\u767C\u73FE",`${m} \u6B21`],["\u88AB\u8FFD",`${Math.round(P.chased)} \u79D2`],["\u8ECA\u9AD4\u5168\u6BC0",`${h.deaths} \u6B21`]]),le("loot"),ue("ride").focus()},ve=!1,Re=!1,Ee=(P,W,xe)=>{at.tips??=[],!(!W||at.tips.includes(P)||!ue("say").hidden||!ue("warn").hidden)&&(at.tips.push(P),si(),Ze(xe,"",4500),ke={id:P,at:performance.now()})},ke=null,ct=()=>{ke&&(performance.now()-ke.at<2e3&&(at.tips=at.tips.filter(P=>P!==ke.id),si(),ue("say").hidden=!0),ke=null)};function _e(){if(h.hunter.state!=="away"||h.raid.on||h.heist)return;let P=h.car,W=h.mages.filter(ce=>ce.state==="patrol"||ce.state==="search"),xe=ce=>Math.hypot(ce.x-P.x,ce.z-P.z);Ee("power",P.charged>0,"\u8ECA\u982D\u71D2\u7D05\u4E86\uFF0C\u6309\u7A7A\u767D\u9375\u649E\u4ED6"),Ee("mats",W.some(ce=>xe(ce)<40),"\u6253\u5012\u9B54\u6CD5\u5E2B\u6703\u6389\u6750\u6599\uFF0C\u5E36\u56DE\u9818\u5730\u63DB\u5347\u7D1A"),Ee("raid",h.raid.armed&&h.load>0&&h.hunter.stir>=D.raid.loud,"\u52D5\u975C\u592A\u5927\uFF0C\u56DE\u5BB6\u6703\u6709\u4EBA\u8DDF\u4F86"),Ee("scout",W.some(ce=>xe(ce)<31),"\u6309\u4F4F Shift \u58D3\u4F4E\uFF0C\u770B\u5F97\u5230\u4ED6\u7684\u8996\u7DDA"),Ee("stab",P.crouch&&W.some(ce=>xe(ce)<24),"\u7E5E\u5230\u6B63\u5F8C\u65B9\u958B\u69CD\u6700\u75DB"),Ee("stir",h.hunter.stir>45&&h.hunter.state==="away","\u52D5\u975C\u6EFF\u4E86\uFF0C\u5927\u5DEB\u5E2B\u5C31\u6703\u4F86"),Ee("rune",bs(P.x,P.z)===2,"\u6DF1\u8655\u6709\u8B77\u76FE\u7684\uFF0C\u6703\u6389\u53E4\u7B26\u77F3")}let ut=(P,W)=>{ue(P).style.transform=`scaleX(${Math.max(0,Math.min(1,W))})`},Qe=0;function Be(){let P=h.raid;if(P.on){let pe=P.next,vt=ue("stir"),on=P.foes.filter(R=>R.raid.sack.length).length,gn=P.foes.some(R=>R.raid.grab>0);vt.className="raid",ue("boss").hidden=!0,ue("stir-text").textContent=P.state==="omen"?`\u7B2C${Ie()}\u6CE2 ${Math.ceil(pe.t)} \u79D2\u5F8C\u653B\u9032\u4F86\uFF0C${ze(pe)}`:on?`\u5FEB\u8FFD\uFF0C\u6750\u6599\u88AB\u625B\u8D70\u4E86\u3002\u9084\u6709 ${P.left} \u500B`:gn?`\u6709\u4EBA\u5728\u642C\u6750\u6599\u3002\u9084\u6709 ${P.left} \u500B`:`\u7B2C${Ie()}\u6CE2\uFF0C\u9084\u6709 ${P.left} \u500B`,ut("stir-bar",P.state==="omen"?pe.t/D.raid.omen:P.left/P.size);return}let W=h.hunter,xe=ue("stir"),ce=W.state==="away",He=P.armed&&h.load>0&&W.stir>=D.raid.loud,mt={away:He?`\u52D5\u975C${W.calming>0?" \u25BC":""} \u73FE\u5728\u56DE\u5BB6\u6703\u6709\u4EBA\u8DDF\u4F86`:W.calming>D.stir.calm?"\u52D5\u975C \u25BC\u25BC \u8FF7\u5F69\u4E2D\uFF0C\u5FEB\u901F\u4E0B\u964D":W.calming>0?"\u52D5\u975C \u25BC \u4E0B\u964D\u4E2D":"\u52D5\u975C",omen:"\u4ED6\u8981\u4F86\u4E86\uFF0C\u5FEB\u96E2\u958B\u8EB2\u597D",search:"\u4ED6\u5728\u627E\u4F60",hunt:"\u88AB\u4ED6\u76EF\u4E0A\u4E86",stun:h.modules.has("core")?"\u4ED6\u505C\u4F4F\u4E86\uFF0C\u5FEB\u6253":"\u4ED6\u505C\u4F4F\u4E86\uFF0C\u5FEB\u8DD1",leave:"\u4ED6\u8D70\u9060\u4E86",dead:"\u68EE\u6797\u5B89\u975C\u4E0B\u4F86\u4E86"}[W.state];ue("stir-text").textContent=mt,xe.className=W.state==="hunt"?"hunt":ce?W.calming>0?W.calming>D.stir.calm?"calm fast":"calm":W.stir>60?"loud":"":"near",ut("stir-bar",ce?W.stir/100:W.state==="omen"?1-W.t/(W.duel?D.boss.omen:D.hunter.omen):W.state==="search"?1-W.t/(W.duel?D.boss.guard:D.hunter.patience):W.state==="stun"?W.t/(h.modules.has("core")?D.boss.stun:D.hunter.stun):W.state==="dead"?0:1);let St=W.here?p.project(W.x,Ge(W.x,W.z)+9.5,W.z):null,Xt=ue("boss");if(Xt.hidden=!St,St){let pe=t.clientWidth-(i?St.y<215?170:50:s&&St.y<190?260:60);Xt.style.transform=`translate(${Math.max(60,Math.min(pe,St.x))}px,${Math.max(i?178:s?104:130,Math.min(t.clientHeight-20,St.y))}px) translate(-50%,-100%)`,ue("boss-life").hidden=!h.modules.has("core"),ut("boss-hp",W.hp/D.boss.hp),ut("boss-bar",W.state==="stun"?1:W.stagger/100),ue("boss-safe").hidden=h.modules.has("core");{let vt=h.modules.has("core")?D.boss.stun:D.hunter.stun,on=D.hunter.wake&&W.state==="stun",gn=W.t<1.2,R=ue("wake");R.hidden=!on,on&&(R.classList.toggle("soon",gn),R.classList.toggle("side",!!St&&St.y<(i?178:s?104:130)+76),R.style.setProperty("--k",String(Math.max(0,W.t/vt))),ue("wake-n").textContent=String(Math.max(1,Math.ceil(W.t))))}ue("boss-text").textContent=W.state==="search"&&W.sense>.02?`\u5BDF\u89BA ${Math.round(Math.min(1,W.sense)*100)}%`:""}}let bt="";function pn(){let P=[...h.modules,"|",...h.broken,h.car.cells,h.car.steam,"|",...qt.map(xe=>h.carry[xe])].join(),W=ue("gear");if(P!==bt){if(bt=P,W.replaceChildren(),h.load){let xe=document.createElement("div");xe.className="haul",xe.append(...qt.filter(ce=>h.carry[ce]).map(ce=>Ae(ce,h.carry[ce]))),W.append(xe)}for(let xe of h.broken){let ce=document.createElement("div");ce.className="harm",Xe(ce,"b",yn(xe).name),Xe(ce,"span","\u53D7\u640D\uFF0C\u56DE\u5DE5\u4F5C\u53F0\u4FEE"),W.append(ce)}h.modules.size&&Ti.trade&&Xe(W,"p",[...h.modules].map(xe=>xe==="cannon"&&h.car.cells?`${yn(xe).name} ${h.car.cells}\uFF0F${D.cannon.full}`:yn(xe).name).join("\u3001"))}}let Yn=()=>Math.round(Math.hypot(h.world.gate.x-h.car.x,h.world.gate.z-h.car.z));function Yo(){let P=h.car,W=h.threat(),xe=!!W?.near&&!P.net&&h.slots>0&&P.overheated<=0,ce=h.orbAim()?.grade==="perfect",He=(mt,St,Xt)=>ue(mt).classList.toggle(St,Xt);He("t-net","now",xe||ce),He("t-net","off",P.overheated>0||h.slots<=0&&!h.orb),He("t-dash","off",P.thrust<1),He("t-dash","now",P.charged>0),He("t-low","held",P.crouch),He("t-fire","off",P.energy<D.gun.energy),He("t-fire","now",P.cells>=D.cannon.full),ue("t-net-text").textContent=h.orb?"\u653E\u958B\u5C04\u56DE":h.gust?"\u6309\u4F4F":"\u63A5\u62DB",ue("t-shop").hidden=!h.safe||!Ti.trade}function fa(){let P=h.car;ut("b-hp",P.hp/D.car.hp),ut("b-en",P.energy/100),ut("b-th",P.thrust/D.car.dashCharges),ut("b-he",P.overheated>0?1:P.heat/100),ue("k-dash").classList.toggle("lit",P.charged>0),ue("b-en").classList.toggle("over",P.overload>0),ue("row-he").classList.toggle("hot",P.heat>65||P.overheated>0),ue("left").textContent=h.heist?h.heist.task:h.raid.on?`\u9818\u5730\u5B58\u8457 ${qt.reduce((pe,vt)=>pe+h.store[vt],0)} \u4EFD\u6750\u6599`:h.gateOpen?`\u77F3\u9580\u958B\u4E86\uFF0C\u8DDF\u8457\u71C8\u7C60\u8D70\uFF0C${Yn()} \u516C\u5C3A`:h.modules.has("core")?`\u5230\u77F3\u9580\u524D\u6253\u6557\u5927\u5DEB\u5E2B\uFF0C${Yn()} \u516C\u5C3A`:h.branches>=mr?"\u76EE\u6A19\uFF1A\u56DE\u9818\u5730\u505A\u7834\u5492\u6838\u5FC3":`\u76EE\u6A19\uFF1A\u7834\u5492\u6838\u5FC3\uFF0C\u5206\u652F ${h.branches}\uFF0F${mr}`,pn(),Be();{let pe=h.heist;pe&&pe.state==="set"&&pe.near&&pe.locked&&!P.crouch&&Ee("locked",!0,"\u6709\u4EBA\u5728\u6253\u4F60\uFF0C\u7BB1\u5B50\u9396\u4F4F\u4E86\uFF0C\u5148\u7529\u6389\u4ED6")}ue("k-e").hidden=!h.safe||!Ti.trade,ue("k-dash").classList.toggle("off",P.thrust<1),ue("k-net").classList.toggle("off",P.overheated>0||h.slots<=0&&!h.orb),ue("hide").textContent=h.raid.state==="omen"&&h.safe?"\u4ED6\u5011\u5FEB\u5230\u4E86\u3002\u6309 E \u9084\u80FD\u7528\u5DE5\u4F5C\u53F0\uFF0C\u82B1\u6389\u7684\u6750\u6599\u5C31\u6436\u4E0D\u8D70":h.raid.state==="fight"&&h.inHome?"\u9818\u5730\u6B63\u88AB\u653B\u64CA\uFF0C\u85CF\u4E0D\u4F4F\u4F60\uFF0C\u4E5F\u4E0D\u80FD\u4FEE\u8ECA":"",ue("hide").textContent=n(ue("hide").textContent),ue("hide").hidden=!ue("hide").textContent,s&&Yo();let W=0,xe=h.orbAim(),ce=h.threat(),He=ue("warn"),mt="#ffd24a",St=(pe,vt,on,gn=!1)=>{He.hidden=!1,He.classList.toggle("now",gn),He.style.setProperty("--c",on),ue("warn-sign").textContent=pe,ue("warn-text").textContent=n(vt),ue("warn-text").hidden=!vt,He.classList.toggle("busy",h.slots<=0&&!xe&&!h.gust||P.overheated>0)},Xt=(pe,vt)=>Fh.includes(pe)?"":vt;if(xe){let pe=xe.grade==="perfect";pe&&!ve&&Td(),ve=pe,St("\u8F49",at.learned?"":pe?"\u73FE\u5728\u653E\u958B":"\u7E5E\u5230\u91D1\u8272\u518D\u653E\u958B",pe?mt:"#ff8a3c",pe)}else if(h.gust)ve=!1,W=h.gust.held/h.windHold,St("\u98A8",Xt("wind","\u7E7C\u7E8C\u6309\u4F4F"),"#35d67a",!0);else if(ce){let pe=Jt[ce.el];ce.el==="stone"&&ce.near&&!Re&&Td(),Re=ce.el==="stone"&&ce.near,ve=!1,h.slots<=0||P.overheated>0?St(pe.sign,"",da(pe.color)):ce.near&&!P.net?St(pe.sign,Xt(ce.el,ce.el==="fire"||ce.el==="wind"?"\u73FE\u5728\u6309\u4F4F\u53F3\u9375":"\u73FE\u5728\u6309\u53F3\u9375"),mt,!0):St(pe.sign,Xt(ce.el,pe.tip),da(pe.color))}else He.hidden=!0,ve=!1;ue("warn-bar").style.transform=`scaleX(${Math.min(1,W)})`;{let pe=!He.hidden&&!!ue("warn-text").textContent;ue("say").classList.toggle("wait",pe),pe&&ct()}ue("acts").classList.toggle("known",!!at.learned),_e();for(let pe of h.mages){let vt=L.get(pe.id),on=Math.hypot(pe.x-P.x,pe.z-P.z),gn=pe.state!=="dead"&&pe.state!=="hidden"&&on<60&&(h.spots(pe.x,pe.z)||pe.point||pe.raid&&on<46||h.senses(pe))?p.project(pe.x,Ge(pe.x,pe.z)+4.5,pe.z):null;if(!gn){vt&&(vt.hidden=!0);continue}vt||(vt=document.createElement("div"),vt.innerHTML='<span></span><i><u></u></i><em></em><i class="cast"><u></u></i>',vt.style.setProperty("--c",da(Jt[pe.el].color)),vt.children[0].textContent=Jt[pe.el].sign,L.set(pe.id,vt),ue("tags").append(vt)),vt.hidden=!1,vt.style.transform=`translate(${gn.x}px,${gn.y>0&&Math.abs(gn.x-t.clientWidth/2)<220?Math.max(s?64:118,gn.y):gn.y}px) translate(-50%,-100%)`,vt.querySelector("u").style.transform=`scaleX(${pe.hp/(pe.raid?.full??(pe.level>1?D.shield.hp:D.mage.hp))})`;let R=pe.raid?.sack.length?`\u625B\u8457 ${pe.raid.sack.length} \u4EFD`:pe.raid?.grab?`\u642C ${Math.round(pe.raid.grab/D.raid.grab*100)}%`:pe.state!=="alert"&&pe.state!=="stun"&&pe.sense>.02?`\u5BDF\u89BA ${Math.round(pe.sense*100)}%`:"";vt.children[2].textContent=R;{let $=vt.children[3],ne=pe.state==="alert"&&pe.cast>0;if($.hidden=!ne,ne){let j=D.spells[pe.el].windup;$.children[0].style.transform=`scaleX(${Math.min(1,pe.cast/j)})`,$.classList.toggle("now",pe.el==="bolt"&&pe.cast>j-.5)}}}for(let[pe,vt]of L)h.mages.some(on=>on.id===pe)||(vt.remove(),L.delete(pe));for(let pe of h.world.pickups){let vt=he.get(pe),on=!pe.taken&&Math.hypot(pe.x-P.x,pe.z-P.z)<17,gn=on?p.project(pe.x,Ge(pe.x,pe.z)+2.6,pe.z):null;if(!gn){vt&&(vt.remove(),he.delete(pe));continue}vt||(vt=document.createElement("p"),vt.style.color=pe.kind==="repair"?"#ff9a7a":pe.kind==="cell"?"#9ff4ff":da(Ei(pe.kind)),he.set(pe,vt),ue("tags").append(vt)),vt.textContent=pe.kind==="repair"?P.hp>=D.car.hp?"\u4FEE\u7406\u5305\uFF0C\u8ECA\u9AD4\u5DF2\u6EFF":"\u4FEE\u7406\u5305":pe.kind==="cell"?P.energy>=D.energy.max?"\u96FB\u6C60\uFF0C\u80FD\u91CF\u5DF2\u6EFF":"\u96FB\u6C60":`${Zi[pe.kind]} ${pe.n??1}`,vt.style.transform=`translate(${gn.x}px,${gn.y}px) translate(-50%,-100%)`}for(let[pe,vt]of he)h.world.pickups.includes(pe)||(vt.remove(),he.delete(pe));{let pe=kd(h);Fd(Q,C.width,h,p.yaw,pe,s),ue("goal").textContent=pe?.text??"",pe&&(ue("goal").style.color=pe.color==="#ff5a32"?"#ff8a66":pe.color)}ue("cross").classList.toggle("off",!h.inArc(P.aim)&&!P.net&&!h.orb);{let pe=p.cursor;s&&(pe=M&&p.project(M.x,Ge(M.x,M.z)+1.8,M.z)),ue("cross").hidden=!pe,pe&&(ue("cross").style.transform=`translate(${pe.x}px,${pe.y}px)`)}}let pa=performance.now(),fr=0,ma=!1,Yi=()=>{if(performance.now()<Ue)return .3;let P=h.car,W=h.stats;at.done??=[];for(let[ce,He]of[["stone",W.smash],["wind",W.wind]])He>0&&!at.done.includes(ce)&&(at.done.push(ce),si());if(!at.learned&&h.orb)return .55;if(s&&h.orb)return .75;let xe=h.threat();return!xe?.near||P.net||h.slots<=0||P.overheated>0?1:xe.el==="fire"&&!at.learned?.12:(xe.el==="stone"||xe.el==="wind")&&!at.done.includes(xe.el)?.2:1};function pr(P,W,xe=P){let ce=performance.now();if(x==="play"||W){let on=W??Pe(P);for(fr+=P*(W?1:Yi());fr>=1/60;fr-=1/60)h.step(1/60,on),on.dash=!1}let He=performance.now(),mt=h.events;h.events=[],p.play(mt,h),V1&&(p.shake=0),p.draw(h,P);let St=performance.now();Lh(mt),(x==="play"||mt.length)&&Y.step(mt,x==="play"?P:0,x==="play"?xe:0),Ye(mt),x!=="title"&&fa();let Xt=h.car,pe=x==="play"?1:0,vt=h.hunter.here?Math.max(0,1-Math.hypot(h.hunter.x-Xt.x,h.hunter.z-Xt.z)/45):0;if(pe&&vt>0&&(Qe-=P)<=0&&(Qe=1.15-vt*.65,Em()),ha("dread",pe*h.hunter.dread*1.6),ha("wind",.05+.12*h.hunter.dread),ha("engine",pe*(.12+Math.hypot(Xt.vx,Xt.vz)*.029)),ha("net",pe*(Xt.net?.25+Xt.heat*.004:0)),ha("storm",pe*(h.shots.some(on=>on.kind==="wind")?.5:0)),te.on){let on=p.renderer.info,gn=performance.memory?.usedJSHeapSize??0;te.work({sim:He-ce,draw:St-He,ui:performance.now()-St,programs:on.programs?.length??0,textures:on.memory.textures,models:on.memory.geometries,heap:gn,evs:mt,quality:z}),z=!1}}function ga(P){if(requestAnimationFrame(ga),ma)return;let W=(P-pa)/1e3;pa=P,pr(Math.min(.05,W),void 0,W),te.frame(W*1e3,x==="play",()=>`${p.real?"\u5BEB\u5BE6\u7248":"\u50CF\u7D20\u7248"}\uFF0C\u756B\u8CEA${at.quality===void 0?"\u81EA\u52D5\uFF0C\u73FE\u5728\u662F":"\u56FA\u5B9A"}${Om[N()].name}\uFF0C${p.renderer.domElement.width}\xD7${p.renderer.domElement.height}\uFF0C${me}`),x==="play"&&at.quality===void 0&&W<.5&&T.push(W*1e3)!==null&&V()}addEventListener("resize",()=>{let P=i;r(),i!==P&&(g.reset(),k()),V()}),V(),Y.start(h,K()),ue("load").hidden=!0,le("title"),s||ue("go").focus(),Object.assign(window,{__game:{get sim(){return h},get view(){return p},setStyle:E,tick:pr,show:le,log:Y,pad:g,get touch(){return s},get turned(){return e},get tall(){return i},stop(){ma=!0},idle:Wh,dirX:st,dirZ:rt,RADIUS:qe}}),requestAnimationFrame(P=>{pa=P,ga(P)})}requestAnimationFrame(()=>setTimeout(()=>{try{H1()}catch(s){ue("load").textContent="\u9019\u500B\u700F\u89BD\u5668\u6253\u4E0D\u958B 3D \u756B\u9762\uFF0C\u8ACB\u63DB\u6700\u65B0\u7248 Chrome \u6216 Safari\uFF0C\u4E26\u78BA\u8A8D\u6709\u958B\u555F\u786C\u9AD4\u52A0\u901F\u3002",console.error(s)}},30));
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
