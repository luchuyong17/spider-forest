var L={car:{hp:100,radius:1.7,speed:12.6,reverse:7.2,crouchSpeed:5.4,boostSpeed:18,accel:2.6,brake:5,turn:2.3,steer:7,spin:1.8,slope:.75,dashSpeed:37.2,dashTime:.28,dashCooldown:.34,dashCharges:3,dashRefill:3},gun:{arc:Math.PI/3,damage:4,rate:7,speed:60,range:38,energy:3.5,overloadTime:5,overloadMult:2.2},noise:{gun:24,dash:17,drive:.958,quiet:6.85},energy:{max:100,trickle:3,trickleCap:40,batteryTrickle:7,batteryCap:65,delay:1.2,lightning:90,cell:25,hide:17,hideBattery:26,hideDelay:.6},net:{range:7,halfAngle:1,drive:.5,busy:.9,timing:.45,heatOpen:9,heatFire:21,cool:26,overheatTime:3,orbitRadius:5,spin:3.7,gold:.55,assist:.35,homing:2.4,damage:45,perTurn:25,maxTurns:2,perfectMult:1.5,throwSpeed:30},counter:{energy:{fire:30,water:30,stone:35,wind:40,bolt:50},time:12,damage:80,stun:1.6,stir:6},stone:{heat:32,early:.6},hammer:{active:.3,shards:7,shardDamage:14},wind:{reach:7,pin:5,hold:1.2,drive:.3,armorHold:.6,boostTime:5,keep:1},stealth:{sight:27,halfAngle:1,near:5,crouch:.5,fern:.15,loseAfter:4,searchTime:11,ambushRange:18,ambushDamage:25,backstab:70,back:Math.PI*.75,backStun:1.8,ambushStun:.6,alarm:16,scan:30},disguise:{time:1.2,sight:.4,spot:6},paint:[.8,1,.9],vision:{around:19,lamp:34,halfAngle:.5,crouch:13},stir:{shot:1,dash:3,spotted:9,kill:7,quietKill:2,loot:6,delay:3,calm:1.35,calmHidden:3.4},ram:{reach:2.5,damage:40,stun:.8,push:17,self:8,stir:30,keep:.12,bossSelf:14,bossReach:3.4},carry:{max:10,rattle:.2,noise:.06,dash:.12,gap:.75,dense:.4,spot:.3,sight:.02},guard:{walk:2.6,pause:2.2},heist:{reach:5,lock:34,time:7,quiet:5,noise:26,still:3.2,grow:3,calm:.8,stir:[2,9],look:17,grace:.5,notice:1,search:22,hot:28,again:14,pulse:4,hum:16,weight:5},rouse:{count:10,again:5,most:10,first:.4,gap:.8,batch:2,near:12,far:60,run:7.2,search:12,gone:40},lamp:{height:13,radius:4.6,speed:8,need:.6,hold:3,follow:6,calls:3,gap:2.5,search:14},home:{dock:.5},raid:{on:!1,loud:50,omen:12,far:38,gap:16,warn:4,rest:2,trip:30,waves:[{hp:40,chief:90,every:!1,groups:[["fight","fight","loot"],["fight","fight","loot"],["chief","loot"]]},{hp:50,chief:110,every:!0,groups:[["fight","fight","loot"],["chief","fight","loot"],["chief","fight","loot","loot"]]},{hp:50,chief:120,every:!0,groups:[["chief","fight","loot","loot"],["chief","fight","fight","loot"],["chief","chief","fight","loot","loot"]]}],march:4.8,haul:3.84,flee:6,grab:6,share:.25,most:3,cap:.5,fall:.3,sight:30,give:.9},shield:{hp:130,stun:2.4,through:.75,stir:10,rest:.8,drop:2},veil:{spot:1.6},decoy:{time:7,wait:14,touch:4},steam:{radius:10,time:9,near:3.5},cannon:{full:3,damage:130,radius:1.3,speed:42},twin:{reach:6,heat:25},silent:{stir:.1,noise:.3},jump:{extra:.4,high:4.2},boss:{hp:460,gate:17,omen:4,stun:4,half:.7,guard:60},hunter:{omen:9,enter:46,walk:6.6,run:8.64,sight:30,halfAngle:.95,near:8,spot:4.5,ears:2,patience:24,hunch:.3,keep:9,rest:3,fuse:1.25,blast:4.2,blastDamage:20,wreck:12,shoveRange:5,shoveDamage:18,gunPower:4.5,reflectPower:70,perfectPower:100,stun:3,immune:6,fight:!0,point:!0,lit:.1,ward:!0,wake:!0,aside:17,lane:.9,grace:25},mage:{hp:100,walk:1.8,run:4.32,keepMin:11,keepMax:19,interrupt:40,stun:1.5,mercy:35},chase:{run:9.36,cast:27,cut:1.1,flank:9,guess:1,miss:.5,sight:56,fooled:1.2,search:4.32,roam:14,leash:62,back:4.08},spells:{fire:{windup:1.2,rest:2.2,speed:13,radius:.6,damage:18},water:{windup:1.1,rest:2,speed:12,radius:.7,damage:9},stone:{windup:1.5,rest:2.8,speed:11,radius:1.25,damage:28},wind:{windup:1.7,rest:5,speed:5.5,radius:2.4,damage:13},bolt:{windup:1.6,rest:2.6,speed:0,radius:1.5,damage:22}}},jt={fire:{sign:"\u706B",name:"\u706B\u7403",color:16726556,tip:"\u6309\u4F4F\u53F3\u9375\u63A5\u4F4F\uFF0C\u7E5E\u5230\u91D1\u8272\u90A3\u6BB5\u6642\u653E\u958B"},water:{sign:"\u6C34",name:"\u6C34\u7403",color:3116543,tip:"\u6309\u4F4F\u53F3\u9375\u5438\u8D70"},stone:{sign:"\u77F3",name:"\u6EFE\u77F3",color:14721068,tip:"\u7B49\u5708\u5708\u7E2E\u5230\u77F3\u982D\u4E0A\uFF0C\u8B8A\u91D1\u8272\u518D\u6309\u53F3\u9375"},wind:{sign:"\u98A8",name:"\u9F8D\u6372\u98A8",color:3528314,tip:"\u9760\u8FD1\u6642\u6309\u4F4F\u53F3\u9375\u6293\u4F4F\uFF0C\u6490\u5230\u6253\u6563"},bolt:{sign:"\u96F7",name:"\u9583\u96FB",color:11824127,tip:"\u9762\u5411\u5B83\u6309\u4F4F\u53F3\u9375\u63A5\u4E0B"}};var s0=["fire","water","stone","wind","bolt"],Zt=[...s0,"rune"],Ci={fire:"\u706B\u6676",water:"\u51DD\u6C34\u73E0",stone:"\u5CA9\u6838",wind:"\u98A8\u7FBD",bolt:"\u96F7\u7DDA\u5708",rune:"\u53E4\u7B26\u77F3"},Ri=s=>s==="rune"?15983536:jt[s].color,$d=s=>s==="rune"?"\u7B26":jt[s].sign,Qn=[{name:"\u96B1\u853D",note:"\u8EB2\u5F97\u66F4\u4E45\u3001\u66F4\u4E3B\u52D5",nodes:[{id:"radar",name:"\u5075\u6E2C\u96F7\u9054",brief:"\u5C0F\u5730\u5716\u6A19\u51FA\u6240\u6709\u9B54\u6CD5\u5E2B",text:"\u5C0F\u5730\u5716\u6A19\u51FA\u5168\u90E8\u7684\u9B54\u6CD5\u5E2B\uFF0C\u8EB2\u5728\u6697\u8655\u7684\u4E5F\u770B\u5F97\u5230\u3002\u9060\u7684\u5728\u908A\u7DE3\u6709\u5C0F\u9EDE\uFF0C\u5148\u770B\u6E05\u695A\u518D\u6C7A\u5B9A\u7E5E\u6216\u6253",cost:{bolt:1}},{id:"veil",name:"\u884C\u9032\u8FF7\u5F69",brief:"\u58D3\u4F4E\u6162\u6162\u958B\uFF0C\u8FF7\u5F69\u4E0D\u6703\u95DC",text:"\u58D3\u4F4E\u6162\u6162\u958B\uFF0C\u8FF7\u5F69\u4E5F\u4E0D\u6703\u95DC\uFF0C\u53EF\u4EE5\u96B1\u5F62\u7E5E\u5230\u80CC\u5F8C",cost:{water:2}},{id:"decoy",name:"\u6B98\u5F71\u8A98\u990C",brief:"\u88AB\u8FFD\u6642\u885D\u523A\u6703\u7559\u4E0B\u5047\u8ECA",text:"\u88AB\u8FFD\u7684\u6642\u5019\u885D\u523A\uFF0C\u539F\u5730\u6703\u7559\u4E0B\u4E00\u53F0\u6B98\u5F71\u5047\u8ECA\uFF0C\u5927\u5DEB\u5E2B\u548C\u9B54\u6CD5\u5E2B\u90FD\u5148\u53BB\u6253\u5B83",cost:{water:1,fire:1,rune:1}}]},{name:"\u63A5\u62DB",note:"\u628A\u9B54\u6CD5\u8B8A\u6210\u4F60\u7684\u6B66\u5668",nodes:[{id:"hammer",name:"\u788E\u77F3\u939A",brief:"\u6253\u788E\u6EFE\u77F3\u6703\u53CD\u64CA",text:"\u7528\u53F3\u9375\u6253\u788E\u6EFE\u77F3\u6642\uFF0C\u788E\u7247\u6703\u5C04\u5411\u6E96\u661F\uFF0C\u7DB2\u5B50\u4E5F\u4E0D\u6703\u8B8A\u71B1",cost:{stone:1}},{id:"boiler",name:"\u84B8\u6C23\u934B\u7210",brief:"\u63A5\u5230\u6C34\u7403\uFF0C\u653E\u958B\u53F3\u9375\u5674\u9727",text:"\u63A5\u4F4F\u6C34\u7403\u716E\u6210\u84B8\u6C23\uFF0C\u653E\u958B\u53F3\u9375\u5674\u51FA\u4E00\u5927\u7247\u767D\u9727\uFF0C\u5DEB\u5E2B\u770B\u4E0D\u5230\u4F60\uFF0C\u9023\u5927\u5DEB\u5E2B\u4E5F\u6703\u8DDF\u4E1F",cost:{water:1,fire:1}},{id:"twin",name:"\u96D9\u91CD\u7DB2",brief:"\u4E00\u6B21\u63A5\u5169\u62DB",text:"\u4E00\u6B21\u63A5\u5169\u62DB\uFF0C\u9023\u5927\u5DEB\u5E2B\u7684\u7D05\u5708\u4E5F\u63A5\u5F97\u4F4F",cost:{stone:1,wind:1,rune:1}}]},{name:"\u706B\u529B",note:"\u66F4\u5FEB\u6253\u5012\uFF0C\u4F46\u6BD4\u8F03\u5435",nodes:[{id:"battery",name:"\u84C4\u96FB\u7D44",brief:"\u80FD\u91CF\u81EA\u5DF1\u6062\u5FA9\u66F4\u591A",text:"\u80FD\u91CF\u81EA\u5DF1\u6062\u5FA9\u5F97\u66F4\u5FEB\uFF0C\u4E5F\u80FD\u6062\u5FA9\u5230\u66F4\u9AD8",cost:{fire:1}},{id:"coil",name:"\u96C6\u96FB\u5854",brief:"\u63A5\u9583\u96FB\u80FD\u91CF\u88DC\u6EFF",text:"\u7528\u53F3\u9375\u63A5\u4E0B\u9583\u96FB\u6642\u4E0D\u53D7\u50B7\uFF0C\u80FD\u91CF\u5E7E\u4E4E\u88DC\u6EFF\uFF0C\u6A5F\u69CD\u77ED\u66AB\u8D85\u8F09",cost:{bolt:2}},{id:"cannon",name:"\u84C4\u80FD\u7832",brief:"\u63A5\u6EFF\u4E09\u62DB\uFF0C\u5DE6\u9375\u5C04\u91CD\u7832",text:"\u6BCF\u63A5\u4E00\u62DB\u5B58\u4E00\u683C\uFF0C\u5B58\u6EFF\u4E09\u683C\uFF0C\u4E0B\u4E00\u6B21\u6309\u5DE6\u9375\u5C31\u662F\u4E00\u767C\u91CD\u7832\u3002\u6253\u5F97\u7834\u8B77\u76FE\uFF0C\u4E00\u767C\u5C31\u8B93\u5927\u5DEB\u5E2B\u505C\u4F4F",cost:{fire:1,bolt:1,rune:1}}]},{name:"\u6A5F\u52D5",note:"\u9003\u5F97\u6389\uFF0C\u4E5F\u7E5E\u5F97\u904E\u53BB",nodes:[{id:"armor",name:"\u5F37\u5316\u88DD\u7532",brief:"\u9F8D\u6372\u98A8\u4E00\u534A\u6642\u9593\u6253\u6563",text:"\u53F3\u9375\u6293\u4F4F\u9F8D\u6372\u98A8\u5F8C\uFF0C\u4E00\u534A\u6642\u9593\u5C31\u80FD\u6253\u6563\uFF0C\u9084\u6709\u4E00\u9663\u9806\u98A8\u52A0\u901F",cost:{wind:1}},{id:"silent",name:"\u975C\u97F3\u63A8\u9032",brief:"\u885D\u523A\u5E7E\u4E4E\u6C92\u6709\u52D5\u975C",text:"\u885D\u523A\u5E7E\u4E4E\u4E0D\u589E\u52A0\u52D5\u975C\uFF0C\u9760\u8FD1\u6642\u4E5F\u6562\u7528",cost:{wind:1,water:1}},{id:"jump",name:"\u8DF3\u8E8D\u817F",brief:"\u885D\u523A\u80FD\u8DF3\u904E\u5927\u77F3\u548C\u6A39",text:"\u885D\u523A\u6642\u80FD\u8DF3\u904E\u5927\u77F3\u3001\u8001\u6A39\u548C\u65B7\u7246\uFF0C\u76F4\u7DDA\u7529\u958B\u8FFD\u5175",cost:{wind:1,stone:1,rune:1}}]}],Bs={id:"core",name:"\u7834\u5492\u6838\u5FC3",brief:"\u5927\u5DEB\u5E2B\u66AB\u505C\u6642\u6253\u5F97\u50B7\u4ED6",text:"\u6C92\u6709\u5B83\uFF0C\u5927\u5DEB\u5E2B\u6253\u4E0D\u6B7B\u3002\u505A\u597D\u4E4B\u5F8C\u958B\u5230\u77F3\u9580\u524D\uFF0C\u4ED6\u6703\u89AA\u81EA\u5B88\u9580\u3002\u5148\u6253\u5230\u4ED6\u505C\u4F4F\uFF0C\u518D\u8D81\u4ED6\u505C\u4F4F\u6642\u6253\uFF0C\u624D\u6703\u6263\u8840",cost:{fire:1,water:1,stone:1,wind:1,bolt:1,rune:1}},vr=2,Ma=[...Qn.flatMap(s=>s.nodes),Bs],yn=s=>Ma.find(e=>e.id===s),nl=s=>{let e=Qn.find(n=>n.nodes.some(i=>i.id===s))?.nodes??[],t=e.findIndex(n=>n.id===s);return t>0?e[t-1]:null},Gs=()=>({fire:0,water:0,stone:0,wind:0,bolt:0,rune:0});function rn(s){return()=>{s=s+1831565813|0;let e=Math.imul(s^s>>>15,1|s);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var il=(s,e)=>{let t=Math.imul(s,374761393)+Math.imul(e,668265263);return t=Math.imul(t^t>>>13,1274126177),((t^t>>>16)>>>0)/4294967296};function Pt(s,e){let t=Math.floor(s),n=Math.floor(e),i=s-t,r=e-n,a=i*i*(3-2*i),o=r*r*(3-2*r),l=il(t,n),c=il(t+1,n),h=il(t,n+1),d=il(t+1,n+1);return l+(c-l)*a+(h-l)*o+(l-c-h+d)*a*o}var rl={x:0,z:0,k:1},Zh=(s,e=1)=>{rl={x:s*137.31%900,z:s*71.77%900,k:e}},ke=(s,e)=>{s+=rl.x,e+=rl.z;let t=Pt(s*.03+9,e*.03)*5;return rl.k*(1.9*Math.sin(s*.115+e*.06+t)+1.25*Math.sin(e*.19-s*.09+t*.7)+.42*Math.sin(s*.36+e*.27+t)+.13*Math.sin(e*.85+s*.35)+Pt(s*.4,e*.4)*.35)},$e=114,Ee={x:0,z:96,r:7.5},Ki={x:0,z:98},vs=(s,e)=>{let t=Math.hypot(s-Ee.x,e-Ee.z);return t<78?0:t<133?1:2},Zd=1.7,r0=(s,e,t,n)=>{let i=n[0]-t[0],r=n[1]-t[1],a=Math.max(0,Math.min(1,((s-t[0])*i+(e-t[1])*r)/(i*i+r*r||1)));return Math.hypot(s-t[0]-i*a,e-t[1]-r*a)},al=(s,e,t)=>{let n=1e9;for(let i of s)for(let r=1;r<i.length;r++)n=Math.min(n,r0(e,t,i[r-1],i[r]));return n},Vs=s=>s.kind!=="low"&&s.kind!=="log";function Jh(s){let e=$e*2+1,t=new Uint8Array(e*e),n=new Uint8Array(e*e),i=(a,o)=>(o+$e)*e+a+$e;for(let a of s)if(Vs(a)){let o=a.r+Zd;for(let l=Math.ceil(a.z-o);l<=a.z+o;l++)for(let c=Math.ceil(a.x-o);c<=a.x+o;c++)Math.abs(c)<=$e&&Math.abs(l)<=$e&&Math.hypot(c-a.x,l-a.z)<o&&(t[i(c,l)]=1)}let r=[[Ki.x,Ki.z]];for(n[i(Ki.x,Ki.z)]=1;r.length;){let[a,o]=r.pop();for(let[l,c]of[[1,0],[-1,0],[0,1],[0,-1]]){let h=a+l,d=o+c;Math.hypot(h,d)>$e-2||n[i(h,d)]||t[i(h,d)]||(n[i(h,d)]=1,r.push([h,d]))}}return(a,o)=>{for(let l=-2;l<=2;l++)for(let c=-2;c<=2;c++){let h=Math.round(a)+c,d=Math.round(o)+l;if(Math.abs(h)<=$e&&Math.abs(d)<=$e&&n[i(h,d)])return!0}return!1}}function Yd(s){let e=T=>T[Math.floor(s()*T.length)],t=T=>{for(let I=T.length-1;I>0;I--){let N=Math.floor(s()*(I+1));[T[I],T[N]]=[T[N],T[I]]}return T},n=[],i=[],r=[],a=[],o=[],l=(s()-.5)*1.7,c={x:Math.sin(l)*($e-2),z:-Math.cos(l)*($e-2)};for(let[T,I,N,X,K]of[[0,3,34,72,9],[1,4,84,128,11],[2,3,138,184,13]])for(let te=0,we=0;te<I&&we<900;we++){let B=(s()-.5)*Math.PI,ne=N+s()*(X-N),U=Ee.x+Math.sin(B)*ne,Y=Ee.z-Math.cos(B)*ne;Math.hypot(U,Y)<$e-21&&a.every(J=>Math.hypot(J.x-U,J.z-Y)>37)&&Math.hypot(U-c.x,Y-c.z)>26&&(a.push({x:U,z:Y,r:K,band:T}),te++)}let h=[{x:Ee.x,z:Ee.z-12},...a],d=(T,I)=>{let N=I.x-T.x,X=I.z-T.z,K=Math.hypot(N,X),te=Math.max(3,Math.round(K/9)),we=(s()-.5)*.36*K,B=(s()-.5)*7,ne=[];for(let U=0;U<=te;U++){let Y=U/te,J=Math.sin(Y*Math.PI)*we+Math.sin(Y*Math.PI*2)*B,re=T.x+N*Y-X/K*J,ae=T.z+X*Y+N/K*J,oe=Math.hypot(re,ae),pe=Math.max($e-11,U===te?999:0);oe>pe&&(re*=pe/oe,ae*=pe/oe),ne.push([re,ae])}return o.push(ne),ne};o.push([[Ee.x,Ee.z],[Ee.x,Ee.z-12]]);let u=(T,I)=>Math.hypot(h[T].x-h[I].x,h[T].z-h[I].z),f=new Set,p=(T,I)=>(f.add(`${Math.min(T,I)},${Math.max(T,I)}`),d(h[T],h[I])),x=[];for(let T=1;T<h.length;T++){let I=0;for(let N=1;N<T;N++)u(T,N)<u(T,I)&&(I=N);x.push({p:p(I,T),band:a[T-1].band})}let m=[];for(let T=0;T<h.length;T++)for(let I=T+1;I<h.length;I++)!f.has(`${T},${I}`)&&u(T,I)<75&&m.push([T,I]);m.sort((T,I)=>u(...T)-u(...I));for(let[T,I]of m.slice(0,4))p(T,I);let g=a.reduce((T,I)=>Math.hypot(I.x-c.x,I.z-c.z)<Math.hypot(T.x-c.x,T.z-c.z)?I:T);d(g,c).push([c.x*1.13,c.z*1.13]);let v=(T,I)=>al(o,T,I),y=["fire","stone","water","wind","bolt"],_=[t(["fire","stone","water",e(y.slice(0,3))]),t([...y,"wind","bolt"]),t([...y,e(y),e(y)])],S=[t([[1],[1],[1,1]]),t([[2],[1,1],[2,1],[1,1]]),t([[2,1],[2,1,1],[2,2]])];a.forEach((T,I)=>{let N=a.findIndex(we=>we.band===T.band),X=S[T.band][I-N]??[1],K=s()*6.28,te=T.band>0&&X.length>1&&X[1]===1&&s()<.4;X.forEach((we,B)=>{let ne=K+B/X.length*6.28,U=T.r*(.3+s()*.25);r.push({el:_[T.band].pop(),x:T.x+Math.cos(ne)*U,z:T.z+Math.sin(ne)*U,face:s()*6.28,group:I+1,level:we,...te&&B===1?{ambush:13}:{}})})});let w=(T,I,N,X,K,te=s()*6.28)=>{n.push({kind:T,x:I,z:N,r:X,h:K,rot:te,id:n.length})},b=Math.round($e*1.66);for(let T=0;T<b;T++){let I=T/b*Math.PI*2,N=$e+1+s()*2.5,X=Math.cos(I)*N,K=Math.sin(I)*N;Math.hypot(X-c.x*1.05,K-c.z*1.05)>7&&w("cliff",X,K,3+s()*.9,7+s()*7)}let M=(T,I,N)=>a.every(X=>Math.hypot(T-X.x,I-X.z)>X.r+N)&&Math.hypot(T-Ee.x,I-Ee.z)>Ee.r+7+N,E=x.filter(T=>T.band===1).sort((T,I)=>I.p.length-T.p.length)[0]?.p??[];for(let T=1;T<E.length;T++)for(let I of[0,1/3,2/3])for(let N of[-1,1]){let[X,K]=E[T-1],[te,we]=E[T],B=Math.hypot(te-X,we-K),ne=N*(8+s()),U=2.5+s()*.5,Y=X+(te-X)*I-(we-K)/B*ne,J=K+(we-K)*I+(te-X)/B*ne;v(Y,J)>U+4.4&&M(Y,J,U)&&Math.hypot(Y,J)<$e-6&&w("cliff",Y,J,U,6+s()*4)}let C=(T,I,N)=>w("rock",T,I,N*1.35,N*1.35*1.75),F=(T,I,N=1.1)=>w("low",T,I,N,1.15),G=(T,I,N)=>{for(let X=-2;X<=2;X++)w("log",T+Math.cos(N)*X*1.2,I-Math.sin(N)*X*1.2,.75,1.1,N)},k=(T,I,N,X)=>{for(let K=0;K<X;K++){let te=K-(X-1)/2;w("wall",T+Math.cos(N)*te*1.3,I-Math.sin(N)*te*1.3,.85,2.6+s()*1.8,N)}},V=(T,I,N,X=3.4,K=5)=>Math.hypot(T,I)<$e-6-N&&v(T,I)>N+X&&r.every(te=>Math.hypot(T-te.x,I-te.z)>N+3)&&n.every(te=>Math.hypot(T-te.x,I-te.z)>te.r+N+K);for(let T of a){let I=(N,X,K)=>{for(let te=0,we=0;te<N&&we<80;we++){let B=s()*6.28,ne=T.r*(.55+s()*.55),U=T.x+Math.cos(B)*ne,Y=T.z+Math.sin(B)*ne;V(U,Y,X)&&(K(U,Y,B),te++)}};I(2,2.8,(N,X)=>C(N,X,1.7+s()*.4)),T.band>0&&I(1,3.2,(N,X,K)=>k(N,X,-K+Math.PI/2,4+Math.floor(s()*2))),I(1,2.6,(N,X,K)=>G(N,X,-K+1.2+s()*.7)),I(2,1.5,(N,X)=>F(N,X,1.2+s()*.4));for(let N=0,X=0;N<2&&X<60;X++){let K=s()*6.28,te=T.r*(.8+s()*.5),we=T.x+Math.cos(K)*te,B=T.z+Math.sin(K)*te;Math.hypot(we,B)<$e-6&&i.every(ne=>Math.hypot(ne.x-we,ne.z-B)>8)&&n.every(ne=>!Vs(ne)||Math.hypot(ne.x-we,ne.z-B)>ne.r+2)&&(i.push({x:we,z:B,r:3.2}),N++)}}let $=[];for(let T=0,I=0;T<6&&I<400;I++){let N=e(e(o)),X=N[0]+(s()-.5)*5,K=N[1]+(s()-.5)*5;Math.hypot(X,K)<$e-8&&Math.hypot(X-Ee.x,K-Ee.z)>90&&$.every(te=>Math.hypot(te.x-X,te.z-K)>28)&&r.every(te=>Math.hypot(te.x-X,te.z-K)>9)&&n.every(te=>Math.hypot(te.x-X,te.z-K)>te.r+2.5)&&($.push({kind:T%2?"cell":"repair",x:X,z:K}),T++)}let A=(T,I,N)=>{for(let X=0,K=0;X<T&&K<T*40;K++){let te=(s()*2-1)*$e,we=(s()*2-1)*$e;Math.hypot(te,we)<$e-2&&M(te,we,N*.4-1)&&n.every(B=>Math.hypot(te-B.x,we-B.z)>B.r+N+7.5)&&$.every(B=>Math.hypot(te-B.x,we-B.z)>N+3)&&i.every(B=>Math.hypot(te-B.x,we-B.z)>B.r)&&v(te,we)>N+4.6&&(I(te,we),X++)}};A(10,(T,I)=>i.push({x:T,z:I,r:3.2}),3),A(56,(T,I)=>w("moss",T,I,1.75,12),2),A(40,(T,I)=>C(T,I,1.7+s()*.9),2.8),A(18,(T,I)=>F(T,I,1.2+s()*.5),1.2),A(90,(T,I)=>w("pine",T,I,.95+s()*.4,17+s()*8),1.2);for(let[T,I,N]of[[-8.6,-1,1.9],[-8.6,2.4,1.9],[9.2,-2.4,1.9]])w("base",Ee.x+T,Ee.z+I,N,3,0);return{obstacles:n,ferns:i,pickups:$.map(T=>({...T,taken:!1})),spawns:r,camps:a,clearings:[{...Ee,r:7},...a],paths:o,gate:c}}function a0(s){let e=[],t=Jh(s.obstacles);s.camps.length<10&&e.push("\u906D\u9047\u9EDE\u653E\u4E0D\u4E0B"),s.pickups.length<6&&e.push("\u88DC\u7D66\u653E\u4E0D\u4E0B");for(let n of[...s.spawns,...s.camps,...s.pickups])t(n.x,n.z)||e.push("\u6709\u5730\u65B9\u958B\u4E0D\u5230");t(s.gate.x,s.gate.z)||e.push("\u77F3\u9580\u958B\u4E0D\u5230");for(let n of s.camps)s.obstacles.filter(i=>Vs(i)&&i.r>.8&&Math.hypot(i.x-n.x,i.z-n.z)<n.r+6).length<2&&e.push("\u906D\u9047\u9EDE\u6C92\u6709\u63A9\u9AD4");for(let n of["fire","stone","water","wind","bolt"])s.spawns.some(i=>i.el===n)||e.push("\u5C11\u4E00\u7A2E\u6750\u6599");return s.spawns.some(n=>vs(n.x,n.z)===0&&n.level>1)&&e.push("\u9818\u5730\u9644\u8FD1\u592A\u5F37"),e}function ol(s,e,t){let n=$e*2+1,i=(c,h)=>(h+$e)*n+c+$e,r=new Uint8Array(n*n),a=new Int32Array(n*n).fill(1e9),o=[[1,0,1,0],[-1,0,1,0],[0,1,1,0],[0,-1,1,0],[1,1,0,1],[1,-1,0,1],[-1,1,0,1],[-1,-1,0,1]];for(let c=-$e;c<=$e;c++)for(let h=-$e;h<=$e;h++)Math.hypot(h,c)<$e-1&&(r[i(h,c)]=t(h,c)<3?5:11);for(let c of e)if(Vs(c)){let h=c.r+Zd;for(let d=Math.ceil(c.z-h);d<=c.z+h;d++)for(let u=Math.ceil(c.x-h);u<=c.x+h;u++)Math.abs(u)<=$e&&Math.abs(d)<=$e&&Math.hypot(u-c.x,d-c.z)<h&&(r[i(u,d)]=0)}let l=[];for(let c=-3;c<=3;c++)for(let h=-3;h<=3;h++){let d=Math.round(s.x)+h,u=Math.round(s.z)+c;Math.abs(d)<=$e&&Math.abs(u)<=$e&&r[i(d,u)]&&(a[i(d,u)]=0,(l[0]??=[]).push(i(d,u)))}for(let c=0;c<l.length;c++)for(let h of l[c]??[]){if(a[h]!==c)continue;let d=h%n-$e,u=Math.floor(h/n)-$e;for(let[f,p,,x]of o){let m=d+f,g=u+p;if(Math.abs(m)>$e||Math.abs(g)>$e)continue;let v=i(m,g),y=r[v];if(!y)continue;let _=c+(x?Math.round(y*1.41):y);_<a[v]&&(a[v]=_,(l[_]??=[]).push(v))}}return(c,h)=>{let d=Math.round(c),u=Math.round(h),f=1e9;for(let m=0;m<6&&f===1e9;m++)for(let g=-m;g<=m;g++)for(let v=-m;v<=m;v++){let y=Math.round(c)+v,_=Math.round(h)+g;Math.abs(y)<=$e&&Math.abs(_)<=$e&&a[i(y,_)]<f&&(f=a[i(y,_)],d=y,u=_)}let p=[],x=0;for(;f>0&&f<1e9&&p.length<900;){p.push({x:d,z:u});let m=d,g=u;for(let[v,y]of o){let _=d+v,S=u+y;Math.abs(_)<=$e&&Math.abs(S)<=$e&&a[i(_,S)]<f&&(f=a[i(_,S)],m=_,g=S)}if(m===d&&g===u)break;x+=Math.hypot(m-d,g-u),d=m,u=g}return{steps:p,length:x}}}var sl=new Map;function Jd(s=7){Zh(s);let e=sl.get(s);if(!e){let r=rn(s),a=1,o=Yd(r);for(;a0(o).length&&a<40;)o=Yd(r),a++;e={map:o,tries:a},sl.size>40&&sl.clear(),sl.set(s,e)}let t=e.map,n=null,i=(r,a)=>al(t.paths,r,a);return{key:`forest-${s}`,houses:[],doors:[],prize:null,bell:null,lamps:[],size:1,via:null,...t,seed:s,tries:e.tries,toGate:(r,a)=>(n??=ol(t.gate,t.obstacles,i))(r,a),obstacles:t.obstacles.map(r=>({...r})),pickups:t.pickups.map(r=>({...r})),roadDist:i}}var Kh=1e4;var Kd=s=>typeof s=="string"?s:`#${s.toString(16).padStart(6,"0")}`,ll="#0b1311",Qh="#ffc34d",cl="#ff5a32";function jh(s,e,t,n=!1){s.lineJoin="round",s.beginPath(),e==="mage"||e==="boss"?(s.moveTo(1,-13),s.lineTo(7,4),s.lineTo(13,6),s.lineTo(13,10),s.lineTo(-13,10),s.lineTo(-13,6),s.lineTo(-7,4),s.closePath()):e==="mat"?(s.moveTo(0,-12),s.lineTo(9,0),s.lineTo(0,12),s.lineTo(-9,0),s.closePath()):e==="fix"?(s.rect(-3.5,-10,7,20),s.rect(-10,-3.5,20,7)):e==="cell"?(s.rect(-6,-8,12,18),s.rect(-3,-11,6,3)):e==="home"?(s.moveTo(0,-14),s.lineTo(14,0),s.lineTo(9,0),s.lineTo(9,12),s.lineTo(-9,12),s.lineTo(-9,0),s.lineTo(-14,0),s.closePath()):e==="gate"?(s.rect(-13,-11,26,6),s.rect(-10,-5,5,16),s.rect(5,-5,5,16)):(s.moveTo(0,-13),s.lineTo(9,10),s.lineTo(0,5),s.lineTo(-9,10),s.closePath()),s.strokeStyle=ll,s.lineWidth=6,s.stroke(),n?(s.fillStyle=ll,s.fill(),s.strokeStyle=t,s.lineWidth=3,s.stroke()):(s.fillStyle=t,s.fill()),e==="boss"&&(s.fillStyle=ll,s.fillRect(-5,0,4,4),s.fillRect(2,0,4,4))}var jd=[["mage","#ffffff",!0,"\u9B54\u6CD5\u5E2B\uFF0C\u9084\u6C92\u767C\u73FE\u4F60"],["mage","#ffffff",!1,"\u9B54\u6CD5\u5E2B\uFF0C\u6B63\u5728\u6253\u4F60"],["boss",cl,!1,"\u5927\u5DEB\u5E2B"],["mat","#ffffff",!1,"\u6750\u6599"],["fix","#ff7a5a",!1,"\u4FEE\u7406\u5305\uFF0C\u8ECA\u53D7\u50B7\u624D\u51FA\u73FE"],["cell","#7ff6ff",!1,"\u96FB\u6C60\uFF0C\u80FD\u91CF\u5C11\u624D\u51FA\u73FE"],["home",Qh,!1,"\u9818\u5730"],["gate","#aebbb4",!1,"\u77F3\u9580"]];function Qd(s,e,t){let n=document.createElement("canvas"),i=n.getContext("2d");return n.width=n.height=40,i.translate(20,20),i.scale(1.15,1.15),jh(i,s,e,t),n}function ef(s){let e=s.car,t=l=>Math.hypot(l.x-e.x,l.z-e.z),n=l=>l.sort((c,h)=>t(c)-t(h))[0];if(s.raid.on){let l=n(s.raid.foes.filter(d=>d.raid.sack.length));if(l)return{x:l.x,z:l.z,text:"\u6436\u56DE\u6750\u6599",color:"#ffffff"};let c=s.raid.next;if(c)return{x:c.x,z:c.z,text:"\u4ED6\u5011\u5F9E\u9019\u88E1\u4F86",color:"#ff8a3c"};let h=n([...s.raid.foes]);return h?{x:h.x,z:h.z,text:"\u6253\u9000\u4ED6\u5011",color:"#ff8a3c"}:null}let i=s.heist?.goal();if(i!==void 0)return i;let r=s.world.gate;if(s.gateOpen)return{x:r.x,z:r.z,text:"\u958B\u9032\u77F3\u9580",color:"#ffd24a",spot:!0};if(s.hunter.state==="hunt"||s.hunter.state==="stun")return null;let a=n(s.world.pickups.filter(l=>!l.taken&&l.lost&&l.kind!=="repair"&&l.kind!=="cell"));if(a)return{x:a.x,z:a.z,text:"\u64BF\u56DE\u6389\u843D\u7684\u6750\u6599",color:"#ffffff"};if(s.modules.has("core"))return{x:r.x,z:r.z,text:"\u627E\u5927\u5DEB\u5E2B\u6C7A\u6230",color:cl,spot:!0};if(s.inHome)return null;let o=Ma.find(l=>s.status(l.id)==="short"&&Zt.every(c=>s.store[c]+s.carry[c]>=(l.cost[c]??0)));return o?{x:Ee.x,z:Ee.z,text:`\u56DE\u53BB\u505A${o.name}`,color:Qh,spot:!0}:null}function tf(s,e,t,n,i,r){let a=e/2,o=a/42,l=t.car,c=Math.cos(n),h=Math.sin(n),d=performance.now(),u=r?1.3:1;s.clearRect(0,0,e,e),s.fillStyle="#0d1614cc",s.beginPath(),s.arc(a,a,a,0,7),s.fill();let f=(g,v,y=20)=>{let _=g-l.x,S=v-l.z,w=(_*c-S*h)*o,b=(_*h+S*c)*o,M=Math.hypot(w,b),E=a-y,C=M>E;return C&&(w*=E/M,b*=E/M),{x:a+w,y:a+b,out:C,a:Math.atan2(b,w)}},p=(g,v,y,_=1,S=!1)=>{s.save(),s.translate(g.x,g.y),s.scale(_*u,_*u),jh(s,v,y,S),s.restore()};s.fillStyle="#48554d";for(let g of t.world.obstacles)if(g.kind==="cliff"){let v=f(g.x,g.z,4);v.out||(s.beginPath(),s.arc(v.x,v.y,Math.max(4,g.r*o),0,7),s.fill())}for(let g of t.world.pickups)if(!g.taken){let v=f(g.x,g.z,12);if(v.out)continue;g.kind==="repair"?l.hp<L.car.hp*.7&&p(v,"fix","#ff7a5a",.75):g.kind==="cell"?l.energy<40&&p(v,"cell","#7ff6ff",.75):p(v,"mat",Kd(Ri(g.kind)),.95)}let x=t.modules.has("radar");if(t.mages.filter(g=>g.state!=="dead"&&(!!g.raid||!t.raid.on)&&(x||g.state!=="hidden")).sort((g,v)=>Math.hypot(v.x-l.x,v.z-l.z)-Math.hypot(g.x-l.x,g.z-l.z)).forEach(g=>{let v=g.state==="alert"||g.state==="stun"||!!g.raid;if(!x&&!v&&!t.spots(g.x,g.z)&&!t.senses(g)&&g.cast<=0)return;let y=f(g.x,g.z,14),_=Kd(jt[g.el].color);y.out&&!v?(s.fillStyle=_,s.beginPath(),s.arc(y.x+(y.x-a)*.05,y.y+(y.y-a)*.05,4*u,0,7),s.fill()):p(y,"mage",_,y.out?.7:.95,!v)}),!t.heist){let g=f(t.world.gate.x,t.world.gate.z);p(g,"gate",t.gateOpen?"#ffd24a":t.modules.has("core")?cl:"#8d9a93",g.out?.8:1)}if(t.inHome||p(f(Ee.x,Ee.z),"home",t.hunter.hot?"#8a4a3a":Qh,.9),t.hunter.here&&p(f(t.hunter.x,t.hunter.z),"boss",t.hunter.state==="hunt"?cl:"#fff6e0",1.4+(t.hunter.state==="hunt"?Math.sin(d/110)*.15:0)),i){let g=f(i.x,i.z,20);d%700<460&&(s.save(),s.translate(g.x,g.y),s.strokeStyle=s.fillStyle=i.color,s.lineWidth=4,g.out&&!i.spot?(s.rotate(g.a),s.beginPath(),s.moveTo(19,0),s.lineTo(2,-17*u),s.lineTo(2,17*u),s.closePath(),s.strokeStyle=ll,s.stroke(),s.fill()):(s.beginPath(),s.arc(0,0,18*u,0,7),s.stroke()),s.restore())}s.save(),s.translate(a,a),s.rotate(n-l.yaw),s.scale(.9*u,.9*u),jh(s,"car","#fff"),s.restore()}var eu=s=>s.kind==="cliff"||s.kind==="base"||s.kind==="house",_a=class{constructor(e,t){this.sim=e;this.rnd=t}sim;rnd;static ID=-1;state="away";stir=0;dread=0;x=0;z=0;yaw=0;t=0;sense=0;stagger=0;hp=L.boss.hp;duel=!1;hot=!1;marks=[];charge=0;goal={x:0,z:0};lead={x:0,z:0};pause=0;lost=0;rest=0;turnNo=0;immune=0;shove=0;alarm=0;quiet=9;grace=0;volley=0;volleyT=0;get here(){return this.state==="search"||this.state==="hunt"||this.state==="stun"}get calming(){let e=L.stir;return this.state!=="away"||this.quiet<=e.delay||this.stir<=0?0:this.sim.car.disguise>=1?e.calmHidden:e.calm}add(e){this.sim.raid.on||this.state==="away"&&(this.stir=Math.min(100,this.stir+e*(this.grace>0?.4:1)),this.quiet=0)}hush(){this.state==="away"&&(this.stir=0)}hear(e,t,n){this.sim.raid.on||(this.state==="omen"&&n>30&&(this.lead={x:e,z:t}),!(this.state!=="search"||Math.hypot(e-this.x,t-this.z)>n)&&(this.lead={x:e,z:t},this.goal={x:e,z:t},this.pause=0,this.alarm<=0&&(this.alarm=3,this.t=Math.max(0,this.t-1.5))))}summon(e=this.sim.car.x,t=this.sim.car.z,n=!1){if(this.state!=="away")return;this.duel=n;let i=this.sim.car;this.state="omen",this.t=0,this.stir=100,this.lead={x:e,z:t},this.place();for(let r of this.sim.mages)r.busy=L.hunter.fight&&(r.state==="alert"||r.state==="stun");this.sim.events.push({t:"omen",x:this.x,z:this.z})}place(){let e=this.sim.car,t=-1;for(let n=0;n<12;n++){let i=this.rnd()*Math.PI*2,r=e.x+Math.cos(i)*L.hunter.enter,a=e.z+Math.sin(i)*L.hunter.enter,o=$e-4-Math.hypot(r,a),l=Math.min(o,0)+this.rnd()*.5;(n===0||l>t)&&(t=l,this.x=r,this.z=a)}}dismiss(){this.state!=="dead"&&(this.state="away",this.hot=!1,this.hp=L.boss.hp,this.duel=!1,this.stir=0,this.marks=[],this.grace=L.hunter.grace,this.sense=this.stagger=this.charge=this.volley=0)}get lit(){return this.sim.chapter.lamps?1+L.hunter.lit*this.sim.mages.filter(e=>e.point&&e.state==="alert").length:1}sight(){let e=this.sim.car,t=L.hunter;return this.lit*(e.disguise>=1?(t.spot+this.sim.clatter*L.carry.spot)*this.sim.veiled:t.sight*(e.crouch?e.inFern?.3:.55:1))}sees(){let e=this.sim.car,t=L.hunter,n=Math.hypot(e.x-this.x,e.z-this.z);return!this.here||this.sim.safe||this.sim.fooled(this.x,this.z)||n>this.sight()?!1:(n<t.near*(e.crouch?.6:1)||Math.abs(Lt(Nt(e.x-this.x,e.z-this.z)-this.yaw))<t.halfAngle)&&this.sim.blockAt(this.x,this.z,e.x,e.z,e.crouch)===1}get weak(){return this.state==="stun"&&this.sim.modules.has("core")}hit(e,t=0,n=!1){if(this.weak){this.hp-=t,this.sim.events.push({t:"bossHit",x:this.x,z:this.z,damage:t}),this.hp<=0&&(this.hp=0,this.state="dead",this.t=0,this.marks=[],this.charge=this.volley=this.stir=0,this.sim.events.push({t:"bossDown",x:this.x,z:this.z}));return}this.here&&!this.sim.modules.has("core")&&this.sim.events.push({t:"resist",x:this.x,z:this.z}),!(!this.here||this.state==="stun"||this.immune>0&&!n)&&((this.stagger+=e)>=100?(this.stagger=0,this.immune=L.hunter.immune,this.state="stun",this.t=this.sim.modules.has("core")?L.boss.stun:L.hunter.stun,this.charge=this.volley=0,this.sim.events.push({t:"hunterStun",x:this.x,z:this.z})):this.state==="search"&&this.spot())}bumped(){this.shove=2.5,this.state==="search"&&this.spot()}spot(){this.hot=!0,this.state="hunt",this.sense=1,this.lost=0,this.rest=1.1,this.sim.events.push({t:"hunterSpot",x:this.x,z:this.z})}step(e){let t=L.hunter,n=this.sim.car,i=this.sim.events;this.quiet+=e,this.alarm-=e,this.grace=Math.max(0,this.grace-e),this.immune=Math.max(0,this.immune-e),this.shove=Math.max(0,this.shove-e);let r=this.state==="omen"?Math.min(1,this.t/(this.duel?L.boss.omen:t.omen)):this.here?1:0;if(this.dread+=Math.max(-e*.35,Math.min(e*.6,r-this.dread)),this.stepMarks(e),this.state==="away"){this.stir=Math.max(0,this.stir-this.calming*e),this.stir>=100&&this.summon();return}if(this.state==="dead"){this.t+=e;return}if(this.state==="omen"){(this.t+=e)>=(this.duel?L.boss.omen:t.omen)&&(Math.hypot(this.x-n.x,this.z-n.z)<32&&this.place(),this.state="search",this.t=0,this.sense=0,this.goal={...this.lead},this.yaw=Nt(this.goal.x-this.x,this.goal.z-this.z),i.push({t:"hunterCome",x:this.x,z:this.z}));return}if(this.state==="leave"){(this.t+=e)>2.5&&(this.dismiss(),i.push({t:"escape",x:n.x,z:n.z}),this.sim.stats.escape++);return}if(this.state==="stun"){(this.t-=e)<=0&&(this.state="hunt",this.lost=0,this.rest=.8);return}let a=this.sees(),o=n.x-this.x,l=n.z-this.z,c=Math.hypot(o,l);if(this.stagger=Math.max(0,this.stagger-3*e),this.state==="search"){if(this.t+=e,a){this.sense+=e*(.7+2.2*(1-c/(t.sight*this.lit))),this.yaw=this.turn(Nt(o,l),e*1.5),this.sense>=1&&this.spot();return}this.sense=Math.max(0,this.sense-e*.4),this.pause>0?(this.pause-=e,this.yaw+=Math.sin(this.t*1.7)*1.7*e,this.pause<=0&&this.next()):this.walk(this.goal.x,this.goal.z,t.walk,e)&&(this.pause=1.8,this.wreck()),this.t>(this.duel?L.boss.guard:t.patience)&&(this.state="leave",this.t=0,i.push({t:"hunterLeave",x:this.x,z:this.z}));return}let h=this.sim.decoy;if(h){this.charge=this.volley=0,this.yaw=this.turn(Nt(h.x-this.x,h.z-this.z),e*3),(Math.hypot(h.x-this.x,h.z-this.z)<L.decoy.touch||this.walk(h.x,h.z,t.run,e))&&(this.sim.popDecoy(),this.marks.push({x:this.x,z:this.z,t:t.fuse}),this.state="search",this.t=0,this.sense=0,this.pause=1.8,this.lead={x:this.x,z:this.z},i.push({t:"hunterLost",x:this.x,z:this.z}));return}if(a)this.lost=0,this.lead={x:n.x+n.vx*.8,z:n.z+n.vz*.8},this.yaw=this.turn(Nt(o,l),e*3),c>t.keep&&this.walk(n.x,n.z,t.run,e);else if(this.lost+=e,this.walk(this.lead.x,this.lead.z,t.run,e)&&this.lost>1.2||this.lost>4){this.state="search",this.t=0,this.sense=.3,this.pause=1.8,this.charge=this.volley=0,i.push({t:"hunterLost",x:this.x,z:this.z}),this.wreck();return}if(c<t.shoveRange&&this.shove<=0&&n.dash<=0){this.shove=2.5;let d=Nt(o,l);n.kx=st(d)*22,n.kz=rt(d)*22,n.v*=.3,this.sim.hurt(t.shoveDamage,"\u5927\u5DEB\u5E2B\u9707\u958B"),i.push({t:"blast",x:this.x,z:this.z,r:t.shoveRange},{t:"hurt",x:n.x,z:n.z})}if(this.volley>0&&(this.volleyT-=e)<=0){this.volley--,this.volleyT=.42;let d=L.spells.fire,u=c/d.speed*.5,f=Nt(o+n.vx*u,l+n.vz*u);this.sim.shoot("fire",this.x+st(f)*2.5,this.z+rt(f)*2.5,f,d.speed*1.15,d.radius,4.5,d.damage)}if(this.volley<=0&&(this.charge=Math.max(0,this.charge-e)),(this.rest-=e)<=0&&a)if(this.rest=t.rest*(this.hp<L.boss.hp/2?L.boss.half:1),this.charge=1.1,this.turnNo++%2)this.volley=3,this.volleyT=.5;else for(let d=0;d<3;d++){let u=.35+d*.55;this.marks.push({x:n.x+n.vx*u+(this.rnd()-.5)*3,z:n.z+n.vz*u+(this.rnd()-.5)*3,t:t.fuse+d*.28})}}stepMarks(e){let t=L.hunter,n=this.sim.car;for(let i of this.marks)if((i.t-=e)<=0){this.sim.events.push({t:"blast",x:i.x,z:i.z,r:t.blast});for(let r of[...this.sim.world.obstacles])!eu(r)&&Math.hypot(r.x-i.x,r.z-i.z)<t.blast+r.r*.5&&this.sim.topple(r);if(this.sim.catchMark(i))continue;Math.hypot(n.x-i.x,n.z-i.z)<t.blast+.6&&n.dash<=0&&(this.sim.hurt(t.blastDamage,"\u7D05\u5708\u7206\u70B8"),this.sim.events.push({t:"hurt",x:n.x,z:n.z}))}this.marks=this.marks.filter(i=>i.t>0)}next(){let e=this.sim.car,t=this.rnd()<L.hunter.hunch,n=this.rnd()*Math.PI*2,i=5+this.rnd()*13,r=t?e:this.lead;this.goal={x:r.x+Math.cos(n)*i,z:r.z+Math.sin(n)*i};let a=Math.hypot(this.goal.x,this.goal.z),o=$e-4;a>o&&(this.goal.x*=o/a,this.goal.z*=o/a)}wreck(){let e=L.hunter.wreck,t=null;for(let n of this.sim.world.obstacles){if(eu(n)||n.kind==="log"||n.kind==="low")continue;let i=Math.hypot(n.x-this.x,n.z-this.z);i<e&&(e=i,t=n)}t&&(this.marks.push({x:t.x,z:t.z,t:L.hunter.fuse}),this.charge=1)}turn(e,t){return Lt(this.yaw+Math.max(-t,Math.min(t,Lt(e-this.yaw))))}walk(e,t,n,i){let r=Nt(e-this.x,t-this.z);if(Math.hypot(e-this.x,t-this.z)<2.5)return!0;this.x+=st(r)*n*i,this.z+=rt(r)*n*i,this.state==="search"&&(this.yaw=this.turn(r,i*2.2));let a=this.x-Ee.x,o=this.z-Ee.z,l=Math.hypot(a,o)||1,c=Ee.r+5;l<c&&!this.hot&&(this.x=Ee.x+a/l*c,this.z=Ee.z+o/l*c);for(let h of[...this.sim.world.obstacles])!eu(h)&&Math.hypot(h.x-this.x,h.z-this.z)<h.r+1.4&&this.sim.topple(h);return!1}};var Hs=(s,e=0,t=0)=>({from:[t,e],to:[t+s-1,e],a:!0,b:!0}),hl=s=>({from:[s,0],to:[s,1],a:!1,b:!0}),tu={I:{cells:[[0,0],[1,0],[2,0]],ridges:[Hs(3)]},L:{cells:[[0,0],[1,0],[2,0],[0,1]],ridges:[Hs(3),hl(0)]},T:{cells:[[0,0],[1,0],[2,0],[1,1]],ridges:[Hs(3),hl(1)]},Z:{cells:[[0,0],[1,0],[1,1],[2,1]],ridges:[Hs(2),Hs(2,1,1),{from:[1,0],to:[1,1],a:!1,b:!1}]},O:{cells:[[0,0],[1,0],[0,1],[1,1]],ridges:[{from:[0,.5],to:[1,.5],a:!0,b:!0,wide:!0}]},U:{cells:[[0,0],[1,0],[2,0],[0,1],[2,1]],ridges:[Hs(3),hl(0),hl(2)]},one:{cells:[[0,0]],ridges:[Hs(1)]}};function nu(s,e,t,n,i={}){let r=tu[s],a=i.w??5.2,o=i.d??5.2,l=([y,_])=>{let S=i.fx?-y:y,w=i.fz?-_:_;return i.swap?[w,S]:[S,w]},c=r.cells.map(l),h=y=>(Math.min(...c.map(_=>_[y]))+Math.max(...c.map(_=>_[y])))/2,d=h(0),u=h(1),f=y=>e+(y-d)*a,p=y=>t+(y-u)*o,x=(y,_)=>c.some(S=>S[0]===y&&S[1]===_),m=y=>(Math.max(...c.map(_=>_[y]))-Math.min(...c.map(_=>_[y]))+1)*(y?o:a),g=[];for(let[y,_]of c)for(let[S,w]of[[0,1],[0,-1],[1,0],[-1,0]]){if(x(y+S,_+w))continue;let b=w,M=-S,E=C=>!x(y+b*C,_+M*C)&&!x(y+b*C+S,_+M*C+w);g.push({x:f(y)+S*a/2,z:p(_)+w*o/2,nx:S,nz:w,len:w?a:o,l:E(-1),r:E(1),more:x(y+b,_+M)&&!x(y+b+S,_+M+w)})}let v=r.ridges.map(y=>{let _=l(y.from),S=l(y.to),w=i.swap?y.from[1]===y.to[1]?1:0:y.from[0]!==y.to[0]||y.from[1]===y.to[1]?0:1,b=w?o:a,M=(w?a:o)*(y.wide?2:1),E=w?p(_[1]):f(_[0]),C=w?p(S[1]):f(S[0]),F=C>E||C===E,G=Math.min(E,C),k=Math.max(E,C),V=F?y.a:y.b,$=F?y.b:y.a,A=G-(V?b/2:0),T=k+($?b/2:0);return w?{x:f(_[0]),z:(A+T)/2,len:T-A,half:M/2,turn:-Math.PI/2,a:V,b:$}:{x:(A+T)/2,z:p(_[1]),len:T-A,half:M/2,turn:0,a:V,b:$}});return{x:e,z:t,w:m(0),d:m(1),h:3.6,roof:n,shape:s,cells:c.map(([y,_])=>({x:f(y),z:p(_),w:a,d:o})),walls:g,ridges:v,doors:[]}}function nf(s){let t=[],n=(a,o)=>s.cells.some(l=>Math.abs(l.x-a)<l.w/2&&Math.abs(l.z-o)<l.d/2),i=(a,o)=>[-2.2,0,2.2].some(l=>[-2.2,0,2.2].some(c=>!n(a+l,o+c))),r=(a,o)=>{i(a,o)&&t.push({x:a,z:o,r:1.7})};for(let a of s.cells){let o=Math.ceil((a.w-3.4)/2.2),l=Math.ceil((a.d-1.7*2)/2.2),c=d=>a.x-a.w/2+1.7+(a.w-1.7*2)*d/o,h=d=>a.z-a.d/2+1.7+(a.d-1.7*2)*d/l;for(let d=0;d<=o;d++)for(let u=0;u<=l;u++)(d===0||u===0||d===o||u===l)&&r(c(d),h(u));if(n(a.x+a.w,a.z))for(let d of[0,l])r(a.x+a.w/2,h(d));if(n(a.x,a.z+a.d))for(let d of[0,o])r(c(d),a.z+a.d/2)}return t}var Sa=s=>Math.max(1,Math.round(s.len/2.6)),yr=(s,e,t)=>{let n=-s.len/2+s.len*(e+.5)/Sa(s);return{x:s.x+s.nz*n+s.nx*t,z:s.z-s.nx*n+s.nz*t}};var o0={rim:{x:0,z:38,r:70},side:46},l0={rim:{x:0,z:22,r:86},side:48},c0=s=>rn(s+501)()<.5?1:2,h0=s=>[[[0,96],[0,66],[0,47],[0,29],[0,10.5],[0,0]],[[-s,47],[s,47]],[[-s,29],[s,29]],[[-s,10.5],[s,10.5]],[[-24,66],[-24,-22],[24,-22],[24,66]],[[0,66],[-24,66]],[[0,66],[24,66]],[[-24,-13],[-12,-13]],[[24,-6.5],[12,-6.5]]],u0=[[[-48,47],[-48,29],[-48,10.5],[-48,-22],[-48,-40],[-24,-40],[0,-40],[24,-40],[48,-40],[48,-22],[48,10.5],[48,29],[48,47]],[[-48,-22],[-24,-22],[-24,-40]],[[48,-22],[24,-22],[24,-40]]],iu=[[-12,56.5],[12,56.5],[-12,38],[12,38],[-12,19.75],[12,19.75]],su=[[-36,56.5],[36,56.5],[-36,38],[36,38],[-36,19.75],[36,19.75]],d0=[[-36,-5],[36,-5]],f0=[[-57.8,38],[57.8,38],[-57.8,3],[57.8,3]],p0=[[-36,-31],[-12,-31],[12,-31],[36,-31]],ul={l:-17,r:17,t:-18,b:6},wa={x:4,z:-14,w:16,d:6,roof:2},m0=[[[-17,6],[-5,6]],[[5,6],[17,6]],[[17,6],[17,-2.5]],[[17,-10.5],[17,-18]],[[17,-18],[-17,-18]],[[-17,-18],[-17,-17]],[[-17,-9],[-17,6]],[[5,-3.5],[5,0]]],g0=[[.8,-4.7],[1.1,-5.5]],sf={x:-2,z:-4},rf={x:-13.5,z:2.6},x0=[[-2,-4],[-17,-13],[-24,8],[-24,45],[24,45],[24,10.5],[0,10.5],[0,45],[0,8]],b0=[[0,60],[-24,66],[-36,47],[-48,47],[-48,29],[0,29],[48,29],[48,47],[24,66]],v0=[{el:"fire",level:1,route:[[0,60],[0,47],[-24,47],[-24,29],[0,29],[0,47]]},{el:"stone",level:1,route:[[24,47],[24,10.5],[2,10.5],[2,29],[24,29]]},{el:"water",level:1,route:[[-24,10.5],[-24,-22],[24,-22],[24,10.5],[24,-22],[-24,-22]]},{el:"bolt",level:1,route:[[-12,-7],[-12,3],[12,3],[12,-7],[24,-7],[24,-22],[-24,-22],[-24,-13],[-12,-13]]},{el:"wind",level:2,route:[[0,3],[0,10.5],[10,10.5],[0,10.5]]},{el:"water",level:1,route:[[24,66],[-24,66],[-24,47],[24,47]]},{el:"stone",level:1,route:[[-24,29],[24,29],[24,10.5],[-24,10.5]]},{el:"fire",level:2,route:[[20,-22],[-20,-22]]}],y0=[{el:"stone",level:1,route:[[48,-22],[48,-40],[0,-40],[48,-40]]},{el:"wind",level:1,route:[[-48,-22],[-48,-40],[-24,-40],[-24,-22]]}],M0=[[28,8],[-21,-17],[21,-15],[-39,12],[30,66],[21.2,60],[-28,20]],_0=[[-9,-.5],[-9.5,-11],[30,30],[-29,50]],dl={ferns:[[5,3],[-8,0]],lows:[[4,-3],[-3.5,-4.2],[6.5,4.8]],tree:[-1.5,.5],tower:[4.5,0]},Mr=s=>({x:s[0],z:s[1]}),S0=(s,e,t,n,i,r)=>{let a=i-t,o=r-n,l=Math.max(0,Math.min(1,((s-t)*a+(e-n)*o)/(a*a+o*o||1)));return Math.hypot(s-t-a*l,e-n-o*l)};function w0(s,e){let t=(o,l,c,h)=>s.every(d=>S0(d.x,d.z,o,l,c,h)>d.r+.6),n=e.length,i=e.map((o,l)=>e.map((c,h)=>l===h?0:t(o.x,o.z,c.x,c.z)?Math.hypot(o.x-c.x,o.z-c.z):1e9));for(let o=0;o<n;o++)for(let l=0;l<n;l++)for(let c=0;c<n;c++)i[l][c]=Math.min(i[l][c],i[l][o]+i[o][c]);let r=new Map,a=(o,l)=>{let c=`${Math.round(o)},${Math.round(l)}`,h=r.get(c);if(h===void 0){let d=1e9;h=0,e.forEach((u,f)=>{let p=Math.hypot(u.x-o,u.z-l)+(t(u.x,u.z,o,l)?0:500);p<d&&(d=p,h=f)}),r.size>400&&r.clear(),r.set(c,h)}return h};return(o,l,c,h)=>{if(t(o,l,c,h))return{x:c,z:h};let d=a(c,h),u=1e9,f={x:c,z:h};return e.forEach((p,x)=>{let m=Math.hypot(p.x-o,p.z-l);m>.8&&m+i[x][d]<u&&t(o,l,p.x,p.z)&&(u=m+i[x][d],f=p)}),f}}function af(s=0){Zh(s,.3);let e=c0(s),t=e>1?l0:o0,n=t.rim,i=[...h0(t.side),...e>1?u0:[]],r=rn(s+77),a=s%2?-1:1,o=B=>[B[0]*a,B[1]],l=[],c=i.map(B=>B.map(o)),h=(B,ne)=>al(c,B,ne),d=(B,ne,U,Y,J,re=r()*6.28)=>{l.push({kind:B,x:ne,z:U,r:Y,h:J,rot:re,id:l.length})},u=Math.round(n.r*1.66);for(let B=0;B<u;B++){let ne=B/u*Math.PI*2,U=n.r+2+r()*2;d("cliff",n.x+Math.cos(ne)*U,n.z+Math.sin(ne)*U,3+r()*.9,6+r()*6)}let f=[],p=()=>(f.length||(f=Object.keys(tu).filter(B=>B!=="one").map(B=>[r(),B]).sort((B,ne)=>B[0]-ne[0]).map(B=>B[1])),f.pop()),x=()=>r()<.5,m=iu[Math.floor(r()*iu.length)],g=su[Math.floor(r()*su.length)],v=(B,ne)=>nu(p(),B[0]*a,B[1],Math.floor(r()*3),{fx:x(),fz:x(),swap:ne}),y=[...[...iu,...su,...e>1?p0:[]].filter(B=>B!==m&&B!==g).map(B=>v(B,!1)),...[...d0,...e>1?f0:[]].map(B=>v(B,!0)),nu("one",wa.x*a,wa.z,wa.roof,{w:wa.w,d:wa.d})];for(let B of y)for(let ne of nf(B))d("house",ne.x,ne.z,ne.r,B.h,0);for(let[B,ne]of m0){let[U,Y]=[o(B),o(ne)],J=Math.hypot(Y[0]-U[0],Y[1]-U[1]),re=Math.max(1,Math.ceil(J/1.3));for(let ae=0;ae<=re;ae++)d("wall",U[0]+(Y[0]-U[0])*ae/re,U[1]+(Y[1]-U[1])*ae/re,.85,2.6+r()*.5,U[0]===Y[0]?Math.PI/2:0)}for(let B of g0){let[ne,U]=o(B);d("wall",ne,U,.85,3.7,Math.PI/2)}let _=B=>[m[0]+B[0],m[1]+B[1]];for(let B of[..._0,...dl.lows.map(_)]){let[ne,U]=o(B);d("low",ne,U,1.3+r()*.3,1.15)}for(let B of[_(dl.tree),g]){let[ne,U]=o(B);d("moss",ne,U,1.75,12)}let S=[...M0,...dl.ferns.map(_)].map(B=>({x:B[0]*a,z:B[1],r:3.2})),w={x:sf.x*a,z:sf.z},b=(B,ne)=>B>ul.l-5&&B<ul.r+5&&ne>ul.t-5&&ne<ul.b+5,M=(B,ne,U,Y)=>{for(let J=0,re=0;J<B&&re<B*40;re++){let ae=r()*6.28,oe=Math.sqrt(r())*(n.r+24),pe=n.x+Math.cos(ae)*oe,_e=n.z+Math.sin(ae)*oe,se=U();Math.hypot(pe,_e)<$e&&!b(pe,_e)&&h(pe,_e)>se+5&&Math.hypot(pe-Ee.x,_e-Ee.z)>Ee.r+7+se&&S.every(Me=>Math.hypot(Me.x-pe,Me.z-_e)>Me.r+se)&&l.every(Me=>Math.hypot(Me.x-pe,Me.z-_e)>Me.r+se+(oe>n.r?2:4.5))&&(d(ne,pe,_e,se,Y()),J++)}};M(14,"moss",()=>1.75,()=>12),M(12,"rock",()=>2.2+r(),()=>4.5+r()),M(120,"pine",()=>.95+r()*.4,()=>15+r()*8);for(let[B,ne,U]of[[-8.6,-1,1.9],[-8.6,2.4,1.9],[9.2,-2.4,1.9]])d("base",Ee.x+B,Ee.z+ne,U,3,0);let E=l.filter(Vs),C=Jh(l),F=(B,ne)=>E.every(U=>Math.hypot(U.x-B,U.z-ne)>U.r+.4),G=[];y.forEach((B,ne)=>{let U=B.walls.flatMap((ae,oe)=>Array.from({length:Sa(ae)},(pe,_e)=>({wall:oe,bay:_e,w:ae,sort:r()}))).sort((ae,oe)=>ae.sort-oe.sort),Y=U.filter(({w:ae,bay:oe})=>{let pe=yr(ae,oe,1.6),_e=[2.7,3.7].map(se=>yr(ae,oe,se));return F(pe.x,pe.z)&&_e.some(se=>C(se.x,se.z))}),J=Y[0],re=J&&Y.find(ae=>ae.w.nx!==J.w.nx||ae.w.nz!==J.w.nz);for(let ae of[J,re])if(ae){let oe=yr(ae.w,ae.bay,1);B.doors.push({wall:ae.wall,bay:ae.bay}),G.push({x:oe.x,z:oe.z,face:Math.atan2(-ae.w.nx,-ae.w.nz),house:ne})}J||B.doors.push({wall:U[0].wall,bay:U[0].bay})});let k=rn(s+311),V=[...v0,...e>1?y0:[]].map(B=>{let ne=B.route.map(o).map(Mr),U=Math.floor(k()*ne.length),Y=[...ne.slice(U),...ne.slice(0,U)];return{el:B.el,level:B.level,x:Y[0].x,z:Y[0].z,face:B.face??0,group:1,route:Y}}),$=l.filter(Vs),A=i.flat(),T=t.side,I=[...A,...[-24,24].flatMap(B=>[47,29,10.5,-7,-13].map(ne=>[B,ne])),[0,47],[0,29],[-12,-5],[12,2],[-12,2],[-4,1.5],[-T,66],[T,66],[-T,-12],[T,-12]].map(B=>Mr(o(B))),N=[[-41,47,"repair"],[42,29,"cell"],[-30,-20,"cell"],[30,-20,"repair"],...e>1?[[0,-40,"repair"],[-48,20,"cell"]]:[]].map(([B,ne,U])=>({kind:U,x:B*a,z:ne,taken:!1})),X=[[-24,47,9],[24,29,9],[0,29,9],[0,-5,13]].map(([B,ne,U],Y)=>({x:B*a,z:ne,r:U,band:Y>2?1:0})),K=Mr(o(_(dl.tower))),te=Mr(o([rf.x,rf.z])),we=[{...te,route:x0.map(o).map(Mr)},...e>1?[{...K,route:b0.map(o).map(Mr)}]:[]];return{seed:s,size:e,key:`village-${s}`,tries:1,obstacles:l,ferns:S,pickups:N,spawns:V,camps:X,clearings:[{...Ee,r:7},{x:0,z:-4,r:16}],paths:c,gate:{x:0,z:-($e-2)},roadDist:h,houses:y,doors:G,prize:w,bell:te,lamps:we,via:w0($,I),toGate:()=>({steps:[],length:0})}}var fl={id:"forest",name:"\u7B2C\u4E00\u7AE0",place:"\u68EE\u6797",map:Jd,gear:[],trade:!0,lamps:!0,loot:null},pl={id:"village",name:"\u7B2C\u4E8C\u7AE0",place:"\u6751\u838A",map:af,gear:Qn.flatMap(s=>s.nodes.slice(0,2).map(e=>e.id)),trade:!1,lamps:!1,loot:"jump"};var of=["fire","water","stone","fire","bolt","water","stone","wind"],ml=class{constructor(e,t){this.sim=e;this.rnd=t}sim;rnd;total=0;left=0;wait=0;used=new Set;get mob(){return this.sim.mages.filter(e=>e.mob)}start(e){let t=L.rouse;this.left=Math.max(0,Math.min(e,t.most-this.mob.filter(n=>n.state!=="dead").length)),this.wait=t.first,this.used.clear()}stop(){this.left=0}step(e,t){if(t){if(this.left>0&&(this.wait-=e)<=0){this.wait=L.rouse.gap;for(let r=0;r<L.rouse.batch&&this.left>0;r++)this.out()}return}this.left=0;let n=this.sim,i=n.car;this.mob.length&&(n.mages=n.mages.filter(r=>!r.mob||r.state==="alert"||r.state==="stun"||Math.hypot(r.x-i.x,r.z-i.z)<L.rouse.gone))}out(){let e=this.sim,t=e.car,n=L.rouse,i=o=>Math.hypot(o.x-t.x,o.z-t.z),r=e.world.doors.filter(o=>!this.used.has(o)&&i(o)>n.near&&i(o)<n.far).sort((o,l)=>i(o)-i(l))[0];if(!r)return;for(let o of e.world.doors)o.house===r.house&&this.used.add(o);let a=e.recruit(of[Math.floor(this.rnd()*of.length)],70+this.total%5,{x:r.x,z:r.z,face:r.face},1);Object.assign(a,{mob:!0,hurry:!0,busy:this.total%2===0,state:"search",sense:.3,t:n.search+e.trip(a,t),seen:{x:t.x,z:t.z},rest:1.5}),e.mages.push(a),this.total++,this.left--,e.events.push({t:"rouse",x:r.x,z:r.z,face:r.face})}};var gl=class{constructor(e,t,n){this.sim=e;this.loot=n;this.spot={...t},this.x=t.x,this.z=t.z,this.rouse=new ml(e,e.random)}sim;loot;state="set";x;z;done=0;strain=0;working=!1;bell=!1;heat=0;since=0;tries=0;chased=0;rouse;beat=0;knock=0;spot;get rough(){let e=L.heist;return Math.max(0,Math.min(1,(this.strain-e.still)/e.grow))}get loud(){let e=L.heist;return e.quiet+(e.noise-e.quiet)*this.rough}get locked(){let e=this.sim;return e.hunter.state==="hunt"||e.mages.some(t=>t.state==="alert"&&Math.hypot(t.x-this.x,t.z-this.z)<L.heist.lock)}get near(){let e=this.sim.car;return Math.hypot(e.x-this.x,e.z-this.z)<L.heist.reach}step(e){let t=this.sim,n=t.car,i=L.heist,r=this.working;if(this.rouse.step(e,this.state==="car"&&this.heat>0),this.working=this.state==="set"&&this.near&&!this.locked&&Math.abs(n.v)<1&&!n.crouch&&!n.net&&n.dash<=0,this.state==="set"){if(!this.working){this.strain=Math.max(0,this.strain-i.calm*e),r&&t.events.push({t:"workStop",x:this.x,z:this.z,done:this.done});return}r||(this.tries++,this.knock=0,t.events.push({t:"work",x:this.x,z:this.z})),this.strain=Math.min(i.still+i.grow,this.strain+e),this.done=Math.min(1,this.done+e/i.time),t.hunter.add((i.stir[0]+(i.stir[1]-i.stir[0])*this.rough)*e),(this.knock-=e)<=0&&(this.knock=.5,t.noise(this.loud),t.events.push({t:"knock",x:this.x,z:this.z,loud:this.loud/i.noise})),this.done>=1&&(this.since=0,this.take(),t.events.push({t:"stolen",x:this.x,z:this.z}));return}if(this.state==="dropped"){Math.hypot(n.x-this.x,n.z-this.z)<3.4&&(this.take(),t.events.push({t:"regain",x:this.x,z:this.z}),this.ring(i.again));return}if(this.state!=="car")return;if(this.x=n.x,this.z=n.z,this.since+=e,!this.bell){(this.since>i.notice||t.inHome||this.missed())&&this.ring(i.hot);return}this.chased+=e;let a=t.hunter;this.heat>0&&(this.heat=Math.max(0,this.heat-e),a.state==="away"&&this.call(n.x,n.z),(this.beat-=e)<=0&&(this.beat=i.pulse,a.hear(n.x,n.z,999),t.noise(i.hum),t.events.push({t:"pulse",x:n.x,z:n.z})),this.heat<=0&&t.events.push({t:"cooled",x:n.x,z:n.z})),a.hot=this.heat>0||a.state==="hunt"||a.state==="stun",this.heat<=0&&t.safe&&t.docked&&Math.abs(n.v)<1&&(this.state="home",this.x=Ee.x,this.z=Ee.z,t.burden=0,t.fit(this.loot),t.events.push({t:"fitted",x:n.x,z:n.z}))}take(){this.state="car",this.working=!1,this.sim.burden=L.heist.weight}missed(){let e=L.heist,t=this.spot,n=this.sim;return this.since>e.grace&&n.mages.some(i=>(i.state==="patrol"||i.state==="search")&&Math.hypot(i.x-t.x,i.z-t.z)<e.look&&Math.abs(Lt(Nt(t.x-i.x,t.z-i.z)-i.yaw))<L.stealth.halfAngle&&n.blockAt(i.x,i.z,t.x,t.z,!1)===1)}ring(e){let t=this.sim,n=t.car;this.bell=!0,this.heat=e,this.beat=L.heist.pulse;let i=0;for(let r of t.mages)if(r.state==="patrol"||r.state==="search"){let a=i++%2?this.spot:n;r.state="search",r.t=L.heist.search,r.look=0,r.seen={x:a.x,z:a.z}}this.rouse.start(e===L.heist.again?L.rouse.again:L.rouse.count),t.events.push({t:"bell",x:this.spot.x,z:this.spot.z}),t.hunter.state==="away"?this.call(this.spot.x,this.spot.z):t.hunter.hear(n.x,n.z,999),t.hunter.hot=!0}call(e,t){this.sim.hunter.summon(e,t)}drop(){if(this.state!=="car")return;let e=this.sim,t=e.opening(e.car.x,e.car.z);this.state="dropped",this.x=t.x,this.z=t.z,this.heat=0,e.burden=0,e.events.push({t:"partDrop",...t})}goal(){if(this.state==="set")return{x:this.x,z:this.z,text:"\u85CD\u5716\u7BB1",color:"#7ff6ff"};if(this.state==="dropped")return{x:this.x,z:this.z,text:"\u64BF\u56DE\u85CD\u5716\u7BB1",color:"#7ff6ff"};if(this.state==="car")return this.heat>0||!this.bell||this.sim.hunter.state==="hunt"?null:{x:Ee.x,z:Ee.z,text:"\u5E36\u85CD\u5716\u7BB1\u56DE\u9818\u5730",color:"#ffc34d",spot:!0}}get task(){return this.state==="set"?`\u76EE\u6A19\uFF1A\u5077\u8D70\u85CD\u5716\u7BB1\uFF08${yn(this.loot).name}\uFF09`:this.state==="dropped"?"\u76EE\u6A19\uFF1A\u64BF\u56DE\u6389\u5728\u8DEF\u4E0A\u7684\u85CD\u5716\u7BB1":this.state==="home"?`${yn(this.loot).name}\u88DD\u597D\u4E86`:this.bell?this.heat>0?`\u5C01\u5370\u9084\u4EAE\u8457\uFF0C\u85CF\u4E0D\u4F4F\uFF0C\u5269 ${Math.ceil(this.heat)} \u79D2`:this.sim.hunter.state==="hunt"?"\u7529\u6389\u5927\u5DEB\u5E2B":"\u5E36\u85CD\u5716\u7BB1\u56DE\u9818\u5730":"\u5F97\u624B\u4E86\uFF0C\u8D81\u6C92\u4EBA\u767C\u73FE\u5FEB\u8D70"}};var xl=class{constructor(e,t){this.sim=e;this.post=t;this.spot={...t.route[0]},this.seen={...this.spot}}sim;post;spot;lit=0;hold=0;times=0;seen;leg=1;calls=0;wait=0;sent=new Set;get top(){return ke(this.post.x,this.post.z)+L.lamp.height}near(e,t,n){let i=this.post,r=e-i.x,a=t-i.z,o=r*r+a*a||1;return this.sim.world.obstacles.filter(l=>{let c=Math.max(0,Math.min(1,((l.x-i.x)*r+(l.z-i.z)*a)/o));return Math.hypot(i.x+r*c-l.x,i.z+a*c-l.z)<l.r+n})}reach(e,t,n=.3,i=this.sim.world.obstacles){let r=this.post,a=e-r.x,o=t-r.z,l=a*a+o*o||1,c=this.top,h=ke(e,t)+n,d=1;for(let u of i){let f=((u.x-r.x)*a+(u.z-r.z)*o)/l;if(f<=0||f>=d)continue;let p=u.r*.9;(r.x+a*f-u.x)**2+(r.z+o*f-u.z)**2>p*p||c+(h-c)*f<ke(u.x,u.z)+u.h+(u.kind==="house"?1.2:0)&&(d=f)}return d}get on(){let e=this.sim.car;return!this.sim.safe&&Math.hypot(e.x-this.spot.x,e.z-this.spot.z)<L.lamp.radius&&this.reach(e.x,e.z,e.crouch?.9:1.8)===1}step(e){let t=this.sim,n=t.car,i=L.lamp,r=this.hold>0,a=r?this.seen:this.post.route[this.leg],o=a.x-this.spot.x,l=a.z-this.spot.z,c=Math.hypot(o,l),h=(r?i.follow:i.speed)*e;c>h?(this.spot.x+=o/c*h,this.spot.z+=l/c*h):(this.spot={x:a.x,z:a.z},r||(this.leg=(this.leg+1)%this.post.route.length));let d=this.on;if(this.lit=Math.max(0,Math.min(1,this.lit+(d?e/i.need:-e*.8))),d&&(r||this.lit>=1)){r||(this.times++,this.calls=i.calls,this.wait=i.gap*.4,this.sent.clear(),t.events.push({t:"lit",x:n.x,z:n.z})),this.hold=i.hold,this.seen={x:n.x,z:n.z},this.calls=Math.max(this.calls,1);for(let u of this.sent)u.state==="search"&&(u.seen={...this.seen})}else r&&(this.hold-=e);this.calls>0&&(this.wait-=e)<=0&&(this.wait=i.gap,this.calls--,this.call())}call(){let e=this.sim,t=i=>Math.hypot(i.x-this.seen.x,i.z-this.seen.z),n=e.mages.filter(i=>(i.state==="patrol"||i.state==="search")&&!this.sent.has(i)).sort((i,r)=>t(i)-t(r))[0];n&&(this.sent.add(n),n.state="search",n.t=L.lamp.search+e.trip(n,this.seen),n.look=0,n.seen={...this.seen},e.events.push({t:"hear",x:n.x,z:n.z,el:n.el}))}};var Ws={x:Ee.x+5.2,z:Ee.z-2.2},bl=class{constructor(e,t){this.sim=e;this.rnd=t}sim;rnd;state="quiet";t=0;lost=[];back=0;down=0;outcome=null;wave=0;record=[];harmed=null;due=0;gates=[];sent=0;soon=-1;since=0;told=!1;had=0;inn=null;out=[];get on(){return this.state==="omen"||this.state==="fight"}get room(){return Math.max(0,Math.ceil(this.had*L.raid.cap)-this.lost.length-this.foes.reduce((e,t)=>e+t.raid.sack.length,0))}get total(){return Zt.reduce((e,t)=>e+this.sim.store[t],0)}get plan(){return L.raid.waves[Math.max(1,this.wave)-1]}get last(){return this.wave>=L.raid.waves.length}get final(){return this.sent>=this.plan.groups.length-1}get armed(){return L.raid.on&&this.state==="quiet"&&!this.last&&this.sim.outings+(this.sim.roamed?1:0)>=this.due}get size(){return this.plan.groups.reduce((e,t)=>e+t.length,0)}get foes(){return this.sim.mages.filter(e=>e.raid&&e.state!=="dead")}get left(){return this.foes.length+this.plan.groups.slice(this.sent).reduce((e,t)=>e+t.length,0)}get next(){return this.state==="omen"?{...this.gates[0],t:L.raid.omen-this.t}:this.state==="fight"&&this.soon>0?{...this.gates[this.sent],t:this.soon}:null}hear(e){this.armed&&this.sim.hunter.state==="away"&&!this.sim.gateOpen&&e>=L.raid.loud&&this.call()}call(){let e=this.sim;this.sweep(!0),this.wave++,this.state="omen",this.t=this.sent=this.since=this.back=this.down=this.had=0,this.soon=-1,this.told=!1,this.lost=[],this.outcome=this.harmed=null,this.inn=ol(Ws,e.world.obstacles,()=>99),this.gates=this.entries(this.inn),this.out=this.gates.map(t=>ol(t,e.world.obstacles,()=>99))}drill(e=1){let t=this.sim;this.wave=e-1;for(let n of[...Qn.map(i=>i.nodes[0].id),...Qn.slice(1,3).map(i=>i.nodes[1].id),Qn[0].nodes[1].id,Qn[3].nodes[1].id].slice(0,2+e*2))t.fit(n);for(let n of Zt)n!=="rune"&&(t.store[n]=1+e);this.call()}entries(e){let t=L.raid;return[-1,0,1].sort(()=>this.rnd()-.5).map(i=>{let r={x:Ee.x,z:Ee.z-t.far},a=1e9;for(let o=0;o<14;o++){let l=i*1.05+(this.rnd()-.5)*.5,c=Ee.x+Math.sin(l)*t.far,h=Ee.z-Math.cos(l)*t.far,d=Math.hypot(c,h),u=$e-6;d>u&&(c*=u/d,h*=u/d);let f=e(c,h);if(!f.steps.length)continue;let p=Math.abs(f.length-t.far);p<a&&(a=p,r={x:f.steps[0].x,z:f.steps[0].z})}return r})}step(e){if(!this.on){this.state==="done"&&(this.t+=e)>3&&(this.sweep(!0),this.last||(this.state="quiet"));return}let t=this.sim,n=L.raid;if(this.t+=e,this.state==="omen"){if(!this.told&&this.t>.2&&(this.told=!0,t.events.push({t:"raidOmen",...this.gates[0]})),this.t<n.omen)return;this.state="fight",this.had=this.total,this.send();return}this.sweep(!1),this.since+=e,this.sent<this.plan.groups.length?this.soon>0?(this.soon-=e)<=0&&this.send():(this.since>n.gap||this.since>3&&this.foes.length<=1)&&(this.soon=n.warn,t.events.push({t:"raidNext",...this.gates[this.sent]})):this.foes.length||this.end(this.lost.length?"partly":"held")}send(){let e=this.sim,t=L.raid,n=this.gates[this.sent],i=this.plan;this.soon=-1,this.since=0,this.plan.groups[this.sent].forEach((r,a,o)=>{let l=r==="chief",c=l?["wind","bolt"]:i.every?["fire","water","stone","fire","water","stone","wind","bolt"]:["fire","water","stone"],h=c[Math.floor(this.rnd()*c.length)],d=(a-(o.length-1)/2)*2.2,u=Math.atan2(-(Ee.x-n.x),-(Ee.z-n.z)),f=e.recruit(h,90+this.sent,{x:n.x+Math.cos(u)*d,z:n.z-Math.sin(u)*d,face:u},l?2:1),p=l?i.chief:i.hp;Object.assign(f,{hp:p,state:"alert",sense:1,unseen:99,rest:.6+this.rnd(),seen:{x:Ee.x,z:Ee.z}}),f.raid={fighter:r!=="loot",full:p,grab:0,sack:[],leaving:!1,gate:this.sent,path:[],redo:0},e.mages.push(f)}),this.sent++,e.events.push({t:"raidGroup",...n})}think(e,t,n){let i=e.raid,r=this.sim,a=L.raid;if(i.fighter&&!i.leaving&&(t||e.unseen<a.give||e.cast>0))return i.grab=0,i.path=[],!1;if(e.cast=0,e.unseen+=n,i.leaving)return this.go(e,this.out[i.gate],this.gates[i.gate],i.sack.length?a.haul:a.flee,n)&&(this.lost.push(...i.sack),i.sack.length&&r.events.push({t:"raidGone",x:e.x,z:e.z,n:i.sack.length}),e.state="dead",e.t=99),!0;if(!this.go(e,this.inn,Ws,a.march,n))return i.grab=0,!0;let o=Math.min(this.total,this.room);return o?(i.grab===0&&r.events.push({t:"raidGrab",x:e.x,z:e.z}),e.yaw=Math.atan2(-(Ee.x+9.2-e.x),-(Ee.z-2.4-e.z)),(i.grab+=n)<a.grab||(i.sack=this.take(Math.min(a.most,o,Math.ceil(this.had*a.share))),i.leaving=!0,i.grab=0,i.path=[],r.events.push({t:"raidLoot",x:e.x,z:e.z,n:i.sack.length})),!0):(i.leaving=!0,i.path=[],!0)}take(e){let t=this.sim,n=[];for(;e>0;e--){let i=[...Zt].sort((r,a)=>+(r==="rune")-+(a==="rune")||t.store[a]-t.store[r]).find(r=>t.store[r]>0);if(!i)break;t.store[i]--,n.push(i)}return n}go(e,t,n,i,r){let a=e.raid,o=Math.hypot(n.x-e.x,n.z-e.z);if(o<1.6)return!0;if(o<5||o<9&&a.path.length===1&&Math.hypot(a.path[0].x-e.x,a.path[0].z-e.z)<1.6)return this.sim.walk(e,n.x,n.z,i,r),!1;for((!a.path.length||(a.redo-=r)<=0)&&(a.path=t(e.x,e.z).steps,a.redo=1.2);a.path.length>1&&Math.hypot(a.path[0].x-e.x,a.path[0].z-e.z)<1.6;)a.path.shift();let l=a.path[0]??n;return this.sim.walk(e,l.x,l.z,i,r),!1}fallen(e){let t=e.raid,n=t.sack.length;if(this.down++,!!n){for(let i of t.sack)this.sim.store[i]++;t.sack=[],this.back+=n,this.sim.events.push({t:"raidSaved",x:e.x,z:e.z,n})}}fall(){if(!this.on)return;this.state==="omen"&&(this.had=this.total);let e=Math.min(this.room,Math.ceil(this.total*L.raid.fall));for(let t of this.foes)this.lost.push(...t.raid.sack),t.raid.sack=[];this.lost.push(...this.take(e)),this.harmed=this.sim.harm(),this.end("fell")}end(e){let t=this.sim,n=t.car;this.state="done",this.t=0,this.outcome=e,this.record.push({outcome:e,lost:this.lost.length}),this.due=t.outings+L.raid.rest,e!=="fell"&&(t.docked=!0,Object.assign(n,{hp:L.car.hp,energy:L.energy.max,heat:0,thrust:L.car.dashCharges})),t.events.push({t:"raidEnd",x:n.x,z:n.z,outcome:e})}sweep(e){let t=this.sim;t.mages.some(n=>n.raid)&&(t.mages=t.mages.filter(n=>!n.raid||!e&&!(n.state==="dead"&&n.t>3)))}get bill(){let e=Gs();for(let t of this.lost)e[t]++;return e}};var ru=(s=0)=>({x:0,y:0,aim:s,fire:!1,net:!1,crouch:!1,dash:!1}),ji=Math.PI*2,Lt=s=>(s=(s+Math.PI)%ji,(s<0?s+ji:s)-Math.PI),st=s=>-Math.sin(s),rt=s=>-Math.cos(s),Nt=(s,e)=>Math.atan2(-s,-e),vl=s=>(s=Math.max(0,Math.min(1,s)),s*s*(3-2*s)),zi=(s,e,t)=>Math.max(e,Math.min(t,s)),Ta=class s{constructor(e=Math.random,t=0,n=fl){this.chapter=n;this.world=n.map(t),this.rnd=e,this.cover=[...this.world.obstacles],this.hunter=new _a(this,e),this.raid=new bl(this,e),this.mages=this.world.spawns.map(i=>this.freshMage(i.el,i.group,i.ambush??0,{x:i.x,z:i.z,face:i.face,route:i.route},i.level)),this.heist=this.world.prize&&n.loot?new gl(this,this.world.prize,n.loot):null,this.lamps=this.world.lamps.map(i=>new xl(this,i));for(let i of n.gear)this.fit(i)}chapter;world;car={x:Ki.x,z:Ki.z,vx:0,vz:0,yaw:0,aim:0,hp:L.car.hp,energy:70,heat:0,dash:0,dashCd:0,dashDir:1,v:0,steer:0,twist:0,kx:0,kz:0,gunCd:0,sinceShot:9,overheated:0,swing:0,boost:0,soaked:0,overload:0,charged:0,crouch:!1,brace:!1,net:!1,inFern:!1,spinning:0,netAge:9,busy:0,busy2:0,cells:0,steam:!1,lift:0,leap:0,hidden:!0,disguise:0,thrust:L.car.dashCharges};orb=null;gust=null;decoy=null;decoyWait=0;fogs=[];trigger=!1;burden=0;modules=new Set;broken=new Set;made=[];toll={};arrived=0;outings=0;roamed=!1;carry=Gs();store=Gs();docked=!0;parked=0;clank=0;lead=null;mages=[];shots=[];events=[];phase="play";paint=1;rumble=0;watched=!1;dim=0;time=0;gateOpen=!1;deaths=0;stats={reflect:0,perfect:0,smash:0,wind:0,charge:0,interrupt:0,sneak:0,kill:0,escape:0,ram:0,counter:0,power:0,trips:0,broke:0};hunter;raid;heist;lamps;cover;nextId=1;rnd;freshMage(e,t,n,i,r){return{id:this.nextId++,el:e,group:t,ambush:n,home:i,level:r,shield:r>1,x:i.x,z:i.z,yaw:i.face,hp:r>1?L.shield.hp:L.mage.hp,state:n?"hidden":"patrol",sense:0,t:0,wander:{x:i.x,z:i.z},cast:0,rest:1,poke:0,caught:!1,push:{x:0,z:0},castYaw:0,seen:{x:0,z:0},unseen:0,trail:{x:0,z:0},look:0,dodge:0,side:this.rnd()<.5?-1:1,moving:!1,leg:0}}get random(){return this.rnd}recruit(e,t,n,i){return this.freshMage(e,t,0,n,i)}get branches(){return Qn.filter(e=>e.nodes.every(t=>this.owns(t.id))).length}owns(e){return this.modules.has(e)||this.broken.has(e)}fit(e){this.modules.add(e),this.broken.delete(e),this.made.includes(e)||this.made.push(e)}harm(){let e=[...this.made].reverse().find(t=>t!==Bs.id&&this.modules.has(t))??null;return e&&(this.modules.delete(e),this.broken.add(e)),e}get spare(){return Zt.filter(e=>e!=="rune"&&this.store[e]>0).sort((e,t)=>this.store[t]-this.store[e])[0]??null}get veiled(){return Math.abs(this.car.v)>.6?L.veil.spot:1}fooled(e,t){let n=this.car,i=Math.hypot(n.x-e,n.z-t),r=L.steam;return i<r.near?!1:this.decoy?!0:this.fogs.some(a=>Math.hypot(a.x-n.x,a.z-n.z)<r.radius)}get load(){return Zt.reduce((e,t)=>e+this.carry[t],0)}get clatter(){return Math.min(this.load+this.burden,L.carry.max)}get inHome(){return Math.hypot(this.car.x-Ee.x,this.car.z-Ee.z)<Ee.r}get safe(){return this.inHome&&!this.hunter.hot&&this.raid.state!=="fight"}get left(){return this.mages.filter(e=>e.state!=="dead").length}covers(e,t){return e.kind!=="low"&&e.kind!=="log"||t}blockAt(e,t,n,i,r){let a=n-e,o=i-t,l=a*a+o*o||1,c=1;for(let h of this.world.obstacles){if(!this.covers(h,r))continue;let d=((h.x-e)*a+(h.z-t)*o)/l;if(d<=0||d>=c)continue;let u=h.r*.9;(e+a*d-h.x)**2+(t+o*d-h.z)**2<u*u&&(c=d)}return c}hill(e){let t=this.car,n=ke(e.x,e.z)+2.8,i=ke(t.x,t.z)+(t.crouch?1.3:3.2),r=Math.ceil(Math.hypot(e.x-t.x,e.z-t.z)/2);for(let a=1;a<r;a++){let o=a/r;if(ke(e.x+(t.x-e.x)*o,e.z+(t.z-e.z)*o)>n+(i-n)*o)return!0}return!1}sees(e){return!this.safe&&!this.fooled(e.x,e.z)&&this.blockAt(e.x,e.z,this.car.x,this.car.z,this.car.crouch)===1&&!this.hill(e)}get haze(){return 1-.22*this.hunter.dread}topple(e){let t=this.world.obstacles.indexOf(e);t<0||(this.world.obstacles.splice(t,1),this.events.push({t:"topple",x:e.x,z:e.z,id:e.id}))}get called(){return this.hunter.here||this.hunter.state==="omen"}warded(e){return L.hunter.ward&&this.called&&!e.busy&&!e.raid&&e.state!=="dead"&&e.state!=="hidden"}foes(){let e=this.mages.filter(t=>t.state!=="dead"&&t.state!=="hidden"&&!this.warded(t));return this.hunter.here&&e.push({id:_a.ID,x:this.hunter.x,z:this.hunter.z}),e}sightOf(e){let t=this.car,n=L.stealth,i=L.paint[this.paint]??1;return n.sight*(e.state==="search"?1.15:1)*i*(t.crouch?t.inFern?n.fern:n.crouch:1)*(1+(Math.min(1,L.disguise.sight+this.clatter*L.carry.sight)-1)*t.disguise)}senses(e){return this.car.crouch&&e.state!=="dead"&&e.state!=="hidden"&&Math.hypot(e.x-this.car.x,e.z-this.car.z)<L.stealth.scan}trip(e,t){return this.heist?Math.hypot(e.x-t.x,e.z-t.z)/L.chase.search:0}noise(e){let t=this.car;if(!this.raid.on){this.hunter.hear(t.x,t.z,e*L.hunter.ears);for(let n of this.mages)(n.state==="patrol"||n.state==="search")&&Math.hypot(n.x-t.x,n.z-t.z)<e&&(n.state==="patrol"&&this.events.push({t:"hear",x:n.x,z:n.z,el:n.el}),n.state="search",n.t=L.stealth.searchTime+this.trip(n,t),n.look=0,n.seen={x:t.x,z:t.z})}}spots(e,t){let n=this.car,i=L.vision,r=e-n.x,a=t-n.z,o=Math.abs(Lt(Nt(r,a)-n.aim)),l=vl(this.dim),c=i.lamp+(i.around-i.lamp)*vl((o/i.halfAngle-.75)/.6),h=(c+(i.crouch-c)*l)*this.haze;return Math.hypot(r,a)<h*.88&&this.blockAt(n.x,n.z,e,t,!1)===1}static hop(e){return e.kind==="rock"||e.kind==="moss"||e.kind==="wall"||e.kind==="low"||e.kind==="log"}over(e){let t=this.car;return this.world.obstacles.some(n=>s.hop(n)&&n.kind!=="low"&&n.kind!=="log"&&Math.hypot(n.x-t.x,n.z-t.z)<n.r+L.car.radius+e)}ghost(){let e=this.car;!this.modules.has("decoy")||this.decoyWait>0||!(this.watched||this.hunter.state==="hunt")||(this.decoy={x:e.x,z:e.z,yaw:e.yaw,t:L.decoy.time},this.decoyWait=L.decoy.wait,this.events.push({t:"decoy",x:e.x,z:e.z}))}popDecoy(){this.decoy&&this.events.push({t:"decoyPop",x:this.decoy.x,z:this.decoy.z}),this.decoy=null}catchMark(e){let t=this.car;return!this.modules.has("twin")||!this.free()||Math.hypot(e.x-t.x,e.z-t.z)>L.twin.reach?!1:(this.occupy(),t.heat=Math.min(95,t.heat+L.twin.heat),this.events.push({t:"catchMark",x:e.x,z:e.z}),this.countered("fire"),!0)}collide(e,t,n,i=!1){for(let o of this.world.obstacles){if(n&&(o.kind==="low"||o.kind==="log")||i&&s.hop(o))continue;let l=e.x-o.x,c=e.z-o.z,h=t+o.r,d=l*l+c*c;if(d<h*h&&d>1e-6){let u=Math.sqrt(d);e.x=o.x+l/u*h,e.z=o.z+c/u*h}}let r=Math.hypot(e.x,e.z),a=$e-2;r>a&&!(this.gateOpen&&Math.hypot(e.x-this.world.gate.x,e.z-this.world.gate.z)<9)&&(e.x*=a/r,e.z*=a/r)}step(e,t){if(this.phase!=="play")return;this.time+=e;let n=this.mages.filter(o=>o.state==="alert"||o.state==="search"),i=this.hunter.sees();this.car.hidden=!i&&!n.some(o=>this.sees(o)),this.watched=i&&this.hunter.state==="hunt"||n.some(o=>o.state==="alert"&&this.sees(o)&&!this.blends(o)),this.stepCar(e,t),this.stepRam(),this.stepTools(e,t),this.stepPickups(),this.stepHome(e),this.raid.step(e);for(let o of this.mages)this.stepMage(o,e);if(this.hunter.step(e),this.stepShots(e),this.phase==="play"){this.heist?.step(e);for(let o of this.lamps)o.step(e)}let r=this.hunter,a=this.world.gate;if(this.modules.has("core")&&r.state==="away"&&!this.raid.on&&Math.hypot(this.car.x-a.x,this.car.z-a.z)<L.boss.gate&&(r.summon(this.car.x,this.car.z,!0),this.events.push({t:"duel",x:a.x,z:a.z})),!this.gateOpen&&r.state==="dead"){this.gateOpen=!0,this.shots=[];for(let o of this.mages)o.state!=="dead"&&(o.state="dead",o.t=0);this.events.push({t:"gateOpen",x:a.x,z:a.z})}this.gateOpen&&Math.hypot(this.car.x-this.world.gate.x,this.car.z-this.world.gate.z)<5&&(this.phase="won",this.events.push({t:"win",x:this.world.gate.x,z:this.world.gate.z}))}stepRam(){let e=this.car,t=L.ram,n=this.hunter;if(e.dash>0&&n.here&&Math.hypot(n.x-e.x,n.z-e.z)<t.bossReach){let r=Nt(e.x-n.x,e.z-n.z);if(e.dash=0,e.v=0,e.kx=st(r)*14,e.kz=rt(r)*14,n.weak){let a=e.charged>0;e.charged=0,this.stats.ram++,this.events.push({t:"ram",x:n.x,z:n.z,boss:!1,power:a}),n.hit(0,a?L.counter.damage:t.damage);return}n.bumped(),this.events.push({t:"ram",x:n.x,z:n.z,boss:!0,power:!1},{t:"hurt",x:e.x,z:e.z}),this.hurt(t.bossSelf,"\u649E\u5927\u5DEB\u5E2B");return}for(let r of this.mages){if(r.state==="dead"||r.state==="hidden")continue;let a=Math.hypot(r.x-e.x,r.z-e.z);if(a>=t.reach)continue;let o=a>.05?Nt(r.x-e.x,r.z-e.z):e.yaw;if(e.dash>0){if(this.warded(r)){e.dash=0,e.v=0,e.kx=-st(o)*9,e.kz=-rt(o)*9,this.events.push({t:"ward",x:r.x,z:r.z,el:r.el,id:r.id,ram:!0}),r.state!=="alert"&&r.state!=="stun"&&this.alarm(r);return}if(r.shield&&e.charged<=0){e.dash=0,e.v=0,e.kx=-st(o)*15,e.kz=-rt(o)*15,this.stats.ram++,this.hunter.add(L.shield.stir),this.events.push({t:"block",x:r.x,z:r.z,el:r.el,id:r.id},{t:"hurt",x:e.x,z:e.z}),this.alarm(r),this.hurt(t.self,"\u81EA\u5DF1\u885D\u649E");return}let l=e.charged>0,c=L.counter;e.charged=0,l&&this.stats.power++,e.dash=0,e.v*=t.keep,r.caught=!1,r.push={x:st(o)*t.push,z:rt(o)*t.push},this.stats.ram++,this.hunter.add(l?c.stir:t.stir),this.events.push({t:"ram",x:r.x,z:r.z,boss:!1,power:l}),l||this.events.push({t:"hurt",x:e.x,z:e.z});let h=r.shield;if(h?(r.shield=!1,this.stats.broke++,this.events.push({t:"break",x:r.x,z:r.z,el:r.el}),r.state!=="alert"&&this.alarm(r)):this.damage(r,l?c.damage:t.damage,!1,0),r.hp>0&&(r.state="stun",r.t=h?L.shield.stun:l?c.stun:t.stun,r.cast=0,r.poke=0),l||this.hurt(t.self,"\u81EA\u5DF1\u885D\u649E"),this.phase!=="play")return;continue}r.x=e.x+st(o)*t.reach,r.z=e.z+rt(o)*t.reach,this.collide(r,.6,!1),Math.abs(e.v)>1&&(r.state==="patrol"||r.state==="search")&&(this.events.push({t:"bump",x:r.x,z:r.z}),this.alarm(r))}}countered(e,t=L.counter.energy[e]){let n=this.car;n.energy=Math.min(L.energy.max,n.energy+t),n.charged=L.counter.time,this.stats.counter++,this.events.push({t:"counter",x:n.x,z:n.z,el:e,energy:t}),this.modules.has("cannon")&&n.cells<L.cannon.full&&(n.cells++,this.events.push({t:"store",x:n.x,z:n.z,n:n.cells}))}stepCar(e,t){let n=this.car,i=L.car;for(let y of["dash","dashCd","gunCd","overheated","swing","busy","busy2","boost","soaked","overload","charged","spinning"])n[y]=Math.max(0,n[y]-e);n.sinceShot+=e,n.aim=t.aim,n.crouch=t.crouch&&n.dash<=0,this.dim=zi(this.dim+(n.crouch?3:-3)*e,0,1),n.brace=!!this.gust,n.thrust=Math.min(i.dashCharges,n.thrust+e/i.dashRefill),n.inFern=this.world.ferns.some(y=>Math.hypot(n.x-y.x,n.z-y.z)<y.r);let r=n.crouch?i.crouchSpeed:n.boost>0?i.boostSpeed:i.speed,a=t.y>=0?t.y*r:t.y*Math.min(r,i.reverse);n.brace?a*=L.wind.drive:n.net&&(a*=L.net.drive),n.soaked>0&&(a*=.6),n.spinning>0&&(a*=.25);let o=st(n.yaw),l=rt(n.yaw),c=(ke(n.x+o*2.5,n.z+l*2.5)-ke(n.x-o*2.5,n.z-l*2.5))/5;if(a*=1-zi(c*Math.sign(a)*i.slope,-.25,.45),t.dash&&n.dashCd<=0&&n.thrust<1)this.events.push({t:"noDash",x:n.x,z:n.z});else if(t.dash&&n.dashCd<=0){n.thrust-=1;let y=this.modules.has("silent");this.noise(L.noise.dash*(y?L.silent.noise:1)),this.hunter.add(L.stir.dash*(1+this.clatter*L.carry.dash)*(y?L.silent.stir:1)),this.ghost(),n.leap=0,n.dash=i.dashTime,n.dashCd=i.dashCooldown,n.dashDir=t.y<0?-1:1,this.events.push({t:"dash",x:n.x,z:n.z})}t.dash&&n.dash>0&&(this.lead=t.lead??null),this.lead!==null&&(n.dash<=0?this.lead=null:n.yaw=this.turn(n.yaw,this.lead,7*e));let h=this.modules.has("jump"),d=h&&n.v!==0&&this.over(1.2);if(h&&n.dash<=0&&n.leap>=0&&n.leap<L.jump.extra&&Math.abs(n.v)>i.dashSpeed*.8&&this.over(0)&&(n.dash=e,n.leap+=e),d&&n.dash>0&&n.lift<.1&&this.events.push({t:"jump",x:n.x,z:n.z}),n.lift+=((d&&n.dash>0?L.jump.high:0)-n.lift)*(1-Math.exp(-(n.dash>0?16:9)*e)),n.dash>0)n.v=n.dashDir*i.dashSpeed;else{let y=a*n.v<0||Math.abs(a)<Math.abs(n.v);n.v+=(a-n.v)*(1-Math.exp(-(y?i.brake:i.accel)*e))}n.steer+=(zi(t.x,-1,1)-n.steer)*(1-Math.exp(-i.steer*e)),n.yaw=Lt(n.yaw-n.steer*i.turn*zi(n.v/4,-1,1)*(n.dash>0?1.7:1)*e);let u=n.dash>0?0:zi(t.spin??0,-1,1)*(n.crouch?.5:1)*(n.brace?L.wind.drive:n.net?L.net.drive:1)*(n.soaked>0?.6:1);(u||n.twist)&&(n.twist+=(u-n.twist)*(1-Math.exp(-i.steer*e)),Math.abs(n.twist)<.002&&(n.twist=0),n.yaw=Lt(n.yaw-n.twist*i.spin*e));let f=Math.exp(-4*e);n.kx*=f,n.kz*=f,n.vx=st(n.yaw)*n.v+n.kx,n.vz=rt(n.yaw)*n.v+n.kz;let p=n.x+n.vx*e,x=n.z+n.vz*e;n.x=p,n.z=x,this.collide(n,i.radius,!0,h&&n.dash>0);let m=Math.hypot(n.x-p,n.z-x);if(m>.001){let y=(n.x-p)/m,_=(n.z-x)/m,S=Math.sign(n.v)||1,w=Nt(st(n.yaw)*S,rt(n.yaw)*S),b=-(y*st(w)+_*rt(w));if(b>0){let M=Lt(w-Nt(-y,-_))>=0?1:-1;n.yaw=Lt(n.yaw+M*b*2.6*Math.min(1,Math.abs(t.y)+.2)*e),n.v*=1-Math.max(0,b-.55)*5*e}}n.spinning>0&&(n.yaw=Lt(n.yaw+7*e)),(this.rumble+=e)>.5&&(this.rumble=0,Math.abs(n.v)>L.noise.quiet&&this.noise(Math.abs(n.v)*L.noise.drive*(1+this.clatter*L.carry.noise))),this.stepClatter(e);let g=n.crouch&&(Math.abs(n.v)<.6||this.modules.has("veil")&&Math.abs(n.v)<=i.crouchSpeed*1.3)&&(Math.abs(n.twist)<.1||this.modules.has("veil"))&&!t.net&&n.sinceShot>.8&&!this.watched,v=n.disguise;n.disguise=zi(n.disguise+(g?e/L.disguise.time:-4*e),0,1),v<1&&n.disguise>=1&&this.events.push({t:"cloak",x:n.x,z:n.z})}stepTools(e,t){let n=this.car,i=L.net,r=L.energy,a=this.modules.has("battery"),o=a?r.batteryCap:r.trickleCap,l=n.hidden&&(n.crouch||Math.abs(n.v)<1);n.energy>=o||(l&&n.sinceShot>r.hideDelay?n.energy=Math.min(o,n.energy+(a?r.hideBattery:r.hide)*e):n.sinceShot>r.delay&&(n.energy=Math.min(o,n.energy+(a?r.batteryTrickle:r.trickle)*e)));let c=n.net;n.net=t.net&&n.overheated<=0,n.netAge=n.net?c?n.netAge+e:0:9,n.net?n.heat+=(this.orb?i.heatFire:i.heatOpen)*e:n.heat=Math.max(0,n.heat-i.cool*e),this.orb&&(this.orb.angle+=i.spin*e,this.orb.turned+=i.spin*e,c&&!n.net&&this.throwOrb()),n.steam&&!n.net&&(n.steam=!1,this.fogs.push({x:n.x,z:n.z,t:L.steam.time}),this.events.push({t:"steam",x:n.x,z:n.z}));for(let d of this.fogs)d.t-=e;this.fogs=this.fogs.filter(d=>d.t>0),this.decoyWait-=e,this.decoy&&(this.decoy.t-=e)<=0&&this.popDecoy(),n.heat>=100&&(n.overheated=i.overheatTime,n.heat=99,n.net=!1,this.events.push({t:"overheat",x:n.x,z:n.z}),this.orb&&(this.orb=null,this.hurt(15,"\u7DB2\u5B50\u904E\u71B1")));let h=t.fire&&!this.trigger;if(this.trigger=t.fire,h&&n.cells>=L.cannon.full&&!this.orb&&!n.brace&&!n.net){let d=L.cannon,u=this.gunAim(t.aim,.2);n.cells=0,n.sinceShot=0,n.gunCd=.5,this.shoot("reflect",n.x+st(u)*3,n.z+rt(u)*3,u,d.speed,d.radius,1.4,d.damage,!0),this.shots[this.shots.length-1].heavy=!0,n.kx-=st(u)*7,n.kz-=rt(u)*7,this.events.push({t:"cannon",x:n.x,z:n.z}),this.noise(L.noise.gun),this.hunter.add(L.stir.dash)}if(t.fire&&!this.orb&&!n.brace&&!n.net&&n.gunCd<=0)if(n.energy>=L.gun.energy){let d=n.overload>0;n.gunCd=1/L.gun.rate,n.energy-=d?0:L.gun.energy,n.sinceShot=0;let u=this.gunAim(t.aim,.07)+(this.rnd()-.5)*.02;this.shoot("bullet",n.x+st(u)*2,n.z+rt(u)*2,u,L.gun.speed,.15,L.gun.range/L.gun.speed,L.gun.damage*(d?L.gun.overloadMult:1),d),this.events.push({t:"shoot",x:n.x,z:n.z}),this.noise(L.noise.gun),this.hunter.add(L.stir.shot)}else n.gunCd=.4,this.events.push({t:"empty",x:n.x,z:n.z})}get slots(){let e=this.car;return(this.modules.has("twin")?2:1)-+!!this.orb-+!!this.orb?.twin-+!!this.gust-+(e.busy>0)-+(e.busy2>0)}free(){return this.car.net&&this.slots>0}occupy(e=L.net.busy){let t=this.car;t.busy>0?t.busy2=e:t.busy=e}inCone(e,t,n,i){let r=e-this.car.x,a=t-this.car.z;return Math.hypot(r,a)<n&&Math.abs(Lt(Nt(r,a)-this.car.aim))<i}blends(e){return this.car.disguise>=1&&Math.hypot(e.x-this.car.x,e.z-this.car.z)>L.disguise.spot+this.clatter*L.carry.spot}inArc(e){return Math.abs(Lt(e-this.car.yaw))<=L.gun.arc}get lamp(){return this.lamps[0]??null}get lampTimes(){return this.lamps.reduce((e,t)=>e+t.times,0)}gunAim(e,t=0){let n=this.car.yaw,i=r=>Lt(n+zi(Lt(r-n),-L.gun.arc,L.gun.arc));return i(this.assist(i(e),t))}assist(e,t){let n=t,i=e;for(let r of this.foes()){if(!this.spots(r.x,r.z))continue;let a=Nt(r.x-this.car.x,r.z-this.car.z),o=Math.abs(Lt(a-e));o<n&&Math.hypot(r.x-this.car.x,r.z-this.car.z)<46&&(n=o,i=a)}return i}orbAim(){if(!this.orb)return null;let e=this.car,t=L.net,n=e.aim-Math.PI/2;return{x:e.x+st(this.orb.angle)*t.orbitRadius,z:e.z+rt(this.orb.angle)*t.orbitRadius,heading:e.aim,gold:n,grade:Math.abs(Lt(this.orb.angle-n))<t.gold&&this.orb.turned>.4?"perfect":"good"}}throwOrb(){let e=L.net,t=this.orbAim(),n=Math.min(e.maxTurns,Math.floor(this.orb.turned/ji)),i=this.car,r=t.grade==="perfect",a=!!this.orb.twin;this.orb=null;let o=null,l=e.assist;for(let d of this.foes()){if(Math.hypot(d.x-i.x,d.z-i.z)>40||!this.spots(d.x,d.z))continue;let u=Math.abs(Lt(Nt(d.x-i.x,d.z-i.z)-i.aim));u<l&&(l=u,o=d)}let c=o?o.x:i.x+st(i.aim)*24,h=o?o.z:i.z+rt(i.aim)*24;this.stats.reflect++,r&&this.stats.perfect++,this.countered("fire"),this.shoot("reflect",t.x,t.z,Nt(c-t.x,h-t.z),e.throwSpeed,.8,2,(e.damage+n*e.perTurn)*(r?e.perfectMult:1),r),o&&(this.shots[this.shots.length-1].target=o.id),a&&(this.shoot("reflect",2*i.x-t.x,2*i.z-t.z,Nt(c-2*i.x+t.x,h-2*i.z+t.z),e.throwSpeed,.8,2,e.damage+n*e.perTurn),o&&(this.shots[this.shots.length-1].target=o.id)),this.events.push({t:"throw",x:t.x,z:t.z,grade:t.grade,turns:n})}shoot(e,t,n,i,r,a,o,l,c=!1){this.shots.push({id:this.nextId++,kind:e,x:t,z:n,y:1.5,vx:st(i)*r,vz:rt(i)*r,r:a,life:o,age:0,damage:l,perfect:c,grip:0})}hurt(e,t="\u5176\u4ED6"){let n=this.car;this.phase==="play"&&(this.toll[t]=(this.toll[t]??0)+Math.min(e,n.hp),n.hp-=e,n.hp<=0&&(n.hp=0,this.phase="dead",this.deaths++,this.orb=null,this.events.push({t:"die",x:n.x,z:n.z}),this.spill(),this.heist?.drop(),this.raid.fall()))}spill(){let e=this.load,t=this.car;if(!e)return;let n=this.opening(t.x,t.z);Zt.filter(i=>this.carry[i]).forEach((i,r)=>this.world.pickups.push({kind:i,x:n.x+Math.cos(r*1.26)*1.4,z:n.z+Math.sin(r*1.26)*1.4,taken:!1,n:this.carry[i],lost:!0})),this.carry=Gs(),this.events.push({t:"spill",...n,n:e})}damage(e,t,n,i=t,r=!1){if(e.state==="dead"||e.state==="hidden")return;if(this.warded(e)){this.events.push({t:"ward",x:e.x,z:e.z,el:e.el,id:e.id,ram:!1}),e.state!=="alert"&&e.state!=="stun"&&this.alarm(e);return}let a=e.shield&&r;if(a&&(e.shield=!1,this.stats.broke++,this.events.push({t:"break",x:e.x,z:e.z,el:e.el})),e.state==="patrol"||e.state==="search"){let o=this.car,l=L.stealth,c=Math.hypot(e.x-o.x,e.z-o.z)<l.ambushRange,h=n&&c,d=Math.abs(Lt(Nt(o.x-e.x,o.z-e.z)-e.yaw))>l.back;this.alarm(e,h),h&&(e.caught=!0,t+=d?l.backstab:l.ambushDamage,this.stats.sneak++,this.events.push({t:"sneak",x:e.x,z:e.z,el:e.el,back:d}),e.state="stun",e.t=d?l.backStun:l.ambushStun)}if(a&&(t*=L.shield.through,e.state="stun",e.t=L.shield.stun,e.cast=0,e.poke=0),e.hp-=t,t>1&&this.events.push({t:"hit",x:e.x,z:e.z,damage:t,el:e.el}),e.hp<=0){if(e.state="dead",e.t=0,e.cast=0,this.stats.kill++,e.raid&&this.raid.fallen(e),this.hunter.add(e.caught?L.stir.quietKill:L.stir.kill),this.events.push({t:"kill",x:e.x,z:e.z,el:e.el}),this.car.hp<L.mage.mercy&&this.world.pickups.push({kind:"repair",x:e.x,z:e.z,taken:!1,lost:!0}),this.chapter.trade&&this.world.pickups.push({kind:e.el,...this.opening(e.x,e.z),taken:!1,n:e.level>1?L.shield.drop:1}),this.chapter.trade&&e.level>1&&vs(e.home.x,e.home.z)===2){let o=this.opening(e.x+2.4,e.z);this.world.pickups.push({kind:"rune",...o,taken:!1,n:1})}return}e.cast>0&&(e.poke+=i)>=L.mage.interrupt&&(e.cast=0,e.poke=0,e.state="stun",e.t=L.mage.stun,e.rest=1,this.stats.interrupt++,this.events.push({t:"interrupt",x:e.x,z:e.z,el:e.el}))}crackable(e){return e.shield&&!this.warded(e)&&this.car.charged>0&&Math.hypot(e.x-this.car.x,e.z-this.car.z)<34}opening(e,t){for(let n=0;n<14;n++)for(let i=0;i<12;i++){let r=e+Math.cos(i/12*ji)*n,a=t+Math.sin(i/12*ji)*n;if(Math.hypot(r,a)<$e-4&&this.world.obstacles.every(o=>o.kind==="low"||o.kind==="log"||Math.hypot(o.x-r,o.z-a)>o.r+L.car.radius))return{x:r,z:a}}return{x:e,z:t}}alarm(e,t=!1){e.state!=="alert"&&!t&&this.hunter.add(L.stir.spotted),e.state!=="alert"&&this.events.push({t:"spot",x:e.x,z:e.z,el:e.el});for(let n of this.mages)(n===e||!t)&&n.group===e.group&&Math.hypot(n.x-e.x,n.z-e.z)<L.stealth.alarm&&(n===e||n.state==="patrol"||n.state==="search")&&(n.state="alert",n.sense=1,n.unseen=0,n.seen={x:this.car.x,z:this.car.z},n.rest=Math.max(n.rest,.5+this.rnd()))}stepMage(e,t){let n=this.car,i=L.stealth,r=n.x-e.x,a=n.z-e.z,o=Math.hypot(r,a),l=Nt(r,a);if(e.moving=e.point=!1,e.state==="dead"){e.t+=t;return}if(e.push.x||e.push.z){e.x+=e.push.x*t,e.z+=e.push.z*t;let E=Math.exp(-5*t);e.push.x*=E,e.push.z*=E,Math.hypot(e.push.x,e.push.z)<.4&&(e.push={x:0,z:0}),this.collide(e,.6,!1)}if(e.state==="hidden"){o<e.ambush&&(e.state="alert",e.rest=1.6+this.rnd()*1.5,e.sense=1,e.yaw=l,e.seen={x:n.x,z:n.z},this.events.push({t:"appear",x:e.x,z:e.z,el:e.el}));return}if(e.state==="stun"){(e.t-=t)<=0&&(e.state="alert",e.caught=!1,e.unseen=0,e.seen={x:n.x,z:n.z});return}let c=this.sees(e)&&(e.state!=="alert"||o<(e.raid?L.raid.sight:L.chase.sight)*(n.crouch?.5:1))&&!this.blends(e);if(e.raid&&this.raid.think(e,c,t))return;if(e.state==="patrol"||e.state==="search"){let E=this.sightOf(e),C=c&&o<E&&Math.abs(Lt(l-e.yaw))<i.halfAngle,F=c&&o<i.near*(n.crouch?.6:1)*(1-.4*n.disguise);if(C||F){if(e.sense+=t*(.45+1.8*(1-o/i.sight)),e.sense>=1)return e.state="patrol",this.alarm(e);e.yaw=this.turn(e.yaw,l,t*.6)}else e.sense=Math.max(0,e.sense-t*.35);if(e.t-=t,e.state==="search"){let G=L.chase;if(Math.hypot(e.x-e.home.x,e.z-e.home.z)>G.leash&&(e.t=0),Math.hypot(e.seen.x-e.x,e.seen.z-e.z)>2&&e.look<=0)this.walk(e,e.seen.x,e.seen.z,e.hurry?L.rouse.run:G.search,t);else if(e.look<=0)e.look=1.4,e.hurry=!1;else if(e.yaw+=Math.sin(this.time*2.6+e.id)*t*2.4,(e.look-=t)<=0){let k=this.rnd()*ji,V=4+this.rnd()*G.roam;e.seen={x:e.seen.x+Math.cos(k)*V,z:e.seen.z+Math.sin(k)*V};let $=Math.hypot(e.seen.x,e.seen.z);$>$e-6&&(e.seen.x*=($e-6)/$,e.seen.z*=($e-6)/$)}e.t<=0&&(e.state="patrol",e.busy=!1,e.wander={...e.home},e.t=4)}else if(e.home.route)this.beat(e,e.home.route,t);else if(Math.hypot(e.wander.x-e.x,e.wander.z-e.z)>.6&&e.t>0)this.walk(e,e.wander.x,e.wander.z,Math.hypot(e.x-e.home.x,e.z-e.home.z)>9?L.chase.back:L.mage.walk,t);else if(e.t<-2.5){let G=this.rnd()*ji;e.wander={x:e.home.x+Math.cos(G)*5,z:e.home.z+Math.sin(G)*5},e.t=5}return}if(c)e.unseen=0,e.seen={x:n.x,z:n.z},e.trail={x:n.vx,z:n.vz};else if(e.unseen===0){let E=this.rnd()*ji,C=(.4+this.rnd()*.6)*L.chase.miss*o;e.seen.x+=Math.cos(E)*C,e.seen.z+=Math.sin(E)*C}else e.unseen<L.chase.guess&&(e.seen.x+=e.trail.x*t,e.seen.z+=e.trail.z*t);if(!c){if((e.unseen+=t)>(this.fooled(e.x,e.z)?L.chase.fooled:i.loseAfter)&&e.cast<=0){e.state="search",e.t=i.searchTime,e.look=0,e.sense=.4,this.events.push({t:"lost",x:e.x,z:e.z,el:e.el});return}}if(this.called&&c&&this.hunter.hear(n.x,n.z,999),this.called&&!e.busy){e.cast=0,e.rest=Math.max(e.rest,2),e.yaw=this.turn(e.yaw,l,t*4),c&&L.hunter.point&&this.aside(e,o,t);return}let h=L.spells[e.el];if(e.cast>0){if(e.cast+=t,e.el!=="bolt"||e.cast<h.windup-.35){let E=e.el==="bolt"?0:o/Math.max(h.speed,1)*.55;c&&(e.castYaw=Nt(r+n.vx*E,a+n.vz*E))}e.yaw=this.turn(e.yaw,e.castYaw,t*3),e.cast>=h.windup&&(e.cast=0,e.poke=0,e.rest=h.rest*(e.level>1?L.shield.rest:1)*(.85+this.rnd()*.4),this.release(e));return}e.yaw=this.turn(e.yaw,l,t*2),e.rest-=t;let d=c?o<L.mage.keepMin?-1:o>L.mage.keepMax?1:0:1,u=Math.cos(l)*e.side,f=-Math.sin(l)*e.side,p=c?e.x+st(l)*d*4+u*3:e.seen.x,x=c?e.z+rt(l)*d*4+f*3:e.seen.z,m=L.chase,g=!c||o>L.mage.keepMax,v=this.mages.filter(E=>E.group===e.group&&E.state==="alert"),y=v.length>1?(v.indexOf(e)-(v.length-1)/2)*m.flank:0,_=g&&c?n.x+n.vx*m.cut+Math.cos(l)*y:p,S=g&&c?n.z+n.vz*m.cut-Math.sin(l)*y:x,w=e.x,b=e.z;e.dodge>0&&(e.dodge-=t);let M=g&&e.dodge>0;this.walk(e,M?e.x+u*4+st(l)*1.5:_,M?e.z+f*4+rt(l)*1.5:S,g?c||e.unseen<1.2?m.run:m.search:d?L.mage.run:L.mage.run*.5,t,!1),Math.hypot(e.x-w,e.z-b)<(g?m.search*.35:L.mage.run*.2)*t&&(e.side*=-1,g&&(e.dodge=.7)),e.rest<=0&&c&&o<L.chase.cast&&(e.cast=.001,e.poke=0,e.castYaw=l,this.rnd()<.4&&(e.side*=-1),this.events.push({t:"cast",x:e.x,z:e.z,el:e.el}))}beat(e,t,n){let i=t[e.leg%t.length],r=L.guard;if(Math.hypot(i.x-e.x,i.z-e.z)>.9){e.look=0,this.walk(e,i.x,i.z,Math.hypot(i.x-e.x,i.z-e.z)>45?L.chase.back:r.walk,n);return}if(t.length<2){e.yaw=this.turn(e.yaw,e.home.face+Math.sin(this.time*.55+e.id)*.9,n*1.2);return}e.look<=0&&(e.look=r.pause),e.yaw+=Math.sin(e.look/r.pause*ji)*n*1.3,(e.look-=n)<=0&&(e.leg=(e.leg+1)%t.length)}aside(e,t,n){let i=this.car,r=this.hunter,a=L.hunter;if(e.point=!0,t>a.aside*2)return;let o=Nt(r.x-i.x,r.z-i.z),l=Lt(Nt(e.x-i.x,e.z-i.z)-o),c=Math.abs(l)<a.lane,h=Math.abs(l)<.1?e.side:Math.sign(l),d=this.mages.some(p=>p.id<e.id&&p.point&&Math.hypot(p.x-e.x,p.z-e.z)<5);if(t>=a.aside&&!c&&!d)return;let u=c?o+h*(a.lane+.3):o+l+(d?h*.35:0),f=Math.max(t,a.aside+1);this.walk(e,i.x+st(u)*f,i.z+rt(u)*f,L.mage.run,n,!1)}turn(e,t,n){return Lt(e+zi(Lt(t-e),-n,n))}walk(e,t,n,i,r,a=!0){this.world.via&&({x:t,z:n}=this.world.via(e.x,e.z,t,n));let o=Nt(t-e.x,n-e.z);if(this.fogs.some(u=>{let f=Math.hypot(e.x-u.x,e.z-u.z);return f<L.steam.radius&&Math.hypot(e.x+st(o)-u.x,e.z+rt(o)-u.z)<f})){e.yaw=this.turn(e.yaw,o,r*3);return}e.x+=st(o)*i*r,e.z+=rt(o)*i*r,e.moving=!0,this.collide(e,.6,!1);let l=e.x-Ee.x,c=e.z-Ee.z,h=Math.hypot(l,c)||1,d=Ee.r+4;h<d&&!e.raid&&(e.x=Ee.x+l/h*d,e.z=Ee.z+c/h*d);for(let u of this.mages)if(u!==e&&u.state!=="dead"&&u.state!=="hidden"){let f=Math.hypot(e.x-u.x,e.z-u.z);f<3&&f>.01&&(e.x+=(e.x-u.x)/f*r*2,e.z+=(e.z-u.z)/f*r*2)}a&&(e.yaw=this.turn(e.yaw,o,r*3))}release(e){let t=L.spells[e.el],n=e.castYaw,i=e.x+st(n)*1.4,r=e.z+rt(n)*1.4;if(e.el!=="bolt")return this.shoot(e.el,i,r,n,t.speed,t.radius,e.el==="wind"?8:4.5,t.damage);let a=this.car,o=40,l=i+st(n)*o,c=r+rt(n)*o,h=this.blockAt(i,r,l,c,a.crouch)*o,d=(a.x-i)*st(n)+(a.z-r)*rt(n),u=Math.abs((a.x-i)*rt(n)-(a.z-r)*st(n));if(d>0&&d<h&&u<t.radius)if(h=d,this.free()&&this.inCone(e.x,e.z,99,L.net.halfAngle)){this.occupy();let f=this.modules.has("coil");this.stats.charge++,f?a.overload=L.gun.overloadTime:(a.heat=Math.min(95,a.heat+40),this.hurt(t.damage*.3,"\u63A5\u4E0B\u7684\u9583\u96FB")),this.events.push({t:"charge",x:a.x,z:a.z,stored:f}),this.phase==="play"&&this.countered("bolt",f?L.energy.lightning:void 0)}else a.dash<=0&&(this.hurt(t.damage,"\u9583\u96FB"),this.events.push({t:"hurt",x:a.x,z:a.z}));this.events.push({t:"bolt",x:i,z:r,x2:i+st(n)*h,z2:r+rt(n)*h})}stepShots(e){let t=this.car;for(let n of this.shots){if(n.age+=e,n.life-=e,n.life<=0)continue;let i=n.x,r=n.z,a=t.x-n.x,o=t.z-n.z,l=Math.hypot(a,o);if(n.kind==="wind"){let d=Nt(a,o),u=L.spells.wind.speed;n.vx+=(st(d)*u-n.vx)*e*1.4,n.vz+=(rt(d)*u-n.vz)*e*1.4}let c=n.target?this.foes().find(d=>d.id===n.target):null;if(c){let d=Math.hypot(n.vx,n.vz),u=this.turn(Nt(n.vx,n.vz),Nt(c.x-n.x,c.z-n.z),L.net.homing*e);n.vx=st(u)*d,n.vz=rt(u)*d}n.kind==="stone"&&(n.vx*=1+.25*e,n.vz*=1+.25*e),n.x+=n.vx*e,n.z+=n.vz*e;let h=n.kind==="bullet"||n.kind==="reflect"||n.kind==="shard";if(n.kind!=="wind"&&(this.blockAt(i,r,n.x,n.z,!h&&(t.crouch||n.kind==="stone"))<1||this.world.obstacles.some(u=>u.kind!=="low"&&u.kind!=="log"&&Math.hypot(u.x-n.x,u.z-n.z)<u.r+(n.kind==="stone"?.6:0)))){n.life=0,this.events.push({t:"fizzle",x:n.x,z:n.z,kind:n.kind});continue}if(h){let d=this.hunter;if(d.here){let u=n.x-i,f=n.z-r,p=zi(((d.x-i)*u+(d.z-r)*f)/(u*u+f*f||1),0,1);if(Math.hypot(i+u*p-d.x,r+f*p-d.z)<n.r+1.7){n.life=0,d.hit(n.kind==="reflect"?n.perfect?L.hunter.perfectPower:L.hunter.reflectPower:L.hunter.gunPower,n.damage,!!n.heavy),this.events.push({t:"fizzle",x:n.x,z:n.z,kind:n.kind});continue}}for(let u of this.mages){if(u.state==="dead"||u.state==="hidden")continue;let f=n.x-i,p=n.z-r,x=zi(((u.x-i)*f+(u.z-r)*p)/(f*f+p*p||1),0,1);if(Math.hypot(i+f*x-u.x,r+p*x-u.z)<n.r+.65){n.life=0,this.damage(u,n.damage,!0,n.kind==="bullet"?n.damage:99,n.kind==="reflect"),n.kind==="reflect"&&this.events.push({t:"fizzle",x:u.x,z:u.z,kind:"reflect"});break}}continue}if(n.kind==="wind"){this.stepWind(n,l,e);continue}if(n.kind==="stone"){if(this.free()&&l<L.net.range){if(n.life=0,this.occupy(),t.netAge>L.net.timing){t.heat=Math.min(95,t.heat+L.stone.heat*1.4),this.hurt(n.damage*L.stone.early,"\u77F3\u982D\u6309\u592A\u65E9"),this.events.push({t:"early",x:n.x,z:n.z},{t:"hurt",x:t.x,z:t.z},{t:"fizzle",x:n.x,z:n.z,kind:"stone"});continue}if(t.swing=L.hammer.active,this.stats.smash++,this.events.push({t:"smash",x:n.x,z:n.z}),this.countered("stone"),this.modules.has("hammer")){let d=this.assist(t.aim,.3);for(let u=0;u<L.hammer.shards;u++)this.shoot("shard",n.x,n.z,d+(u-(L.hammer.shards-1)/2)*.05,26,.3,.9,L.hammer.shardDamage)}else t.heat=Math.min(95,t.heat+L.stone.heat);continue}}else if(this.free()&&this.inCone(n.x,n.z,L.net.range,L.net.halfAngle)){n.life=0,n.kind==="fire"&&this.orb?(this.orb.twin=!0,this.events.push({t:"catchFire",x:n.x,z:n.z})):n.kind==="fire"?(this.orb={angle:Nt(n.x-t.x,n.z-t.z),turned:0},this.events.push({t:"catchFire",x:n.x,z:n.z})):(this.occupy(),this.modules.has("boiler")&&(t.steam=!0),t.heat=Math.max(0,t.heat-20),this.events.push({t:"soakUp",x:n.x,z:n.z}),this.countered("water"));continue}if(l<L.car.radius+n.r*.5&&t.dash<=0&&(n.life=0,this.hurt(n.damage,n.kind==="fire"?"\u706B\u7403":n.kind==="water"?"\u6C34\u7403":"\u6EFE\u77F3"),this.events.push({t:"hurt",x:t.x,z:t.z},{t:"fizzle",x:n.x,z:n.z,kind:n.kind}),n.kind==="water"&&(t.soaked=3,this.events.push({t:"soak",x:t.x,z:t.z})),n.kind==="stone"&&!t.brace)){let d=Math.hypot(n.vx,n.vz);t.kx=n.vx/d*14,t.kz=n.vz/d*14,t.v*=.4}}this.shots=this.shots.filter(n=>n.life>0)}stepWind(e,t,n){let i=this.car,r=L.wind,a=this.gust;if(a&&a.id===e.id){if(!i.net){this.gust=null,e.grip=0,e.kept={held:a.held,until:e.age+r.keep},this.events.push({t:"windSlip",x:e.x,z:e.z});return}a.held+=n,e.life=Math.max(e.life,1),e.vx=e.vz=0;let o=1-Math.exp(-8*n);e.x+=(i.x+st(i.aim)*r.pin-e.x)*o,e.z+=(i.z+rt(i.aim)*r.pin-e.z)*o,a.held>=this.windHold&&(this.gust=null,e.life=0,this.occupy(L.net.busy*.5),this.stats.wind++,this.modules.has("armor")&&(i.boost=r.boostTime),this.events.push({t:"windOver",x:e.x,z:e.z}),this.countered("wind"));return}if(!a&&this.free()&&t<r.reach){this.gust={id:e.id,held:e.kept&&e.age<e.kept.until?e.kept.held:0},this.events.push({t:"windGrab",x:e.x,z:e.z});return}t>e.r+1||i.dash>0||(e.grip===0&&this.events.push({t:"hurt",x:i.x,z:i.z}),e.grip+=n,e.vx*=1-5*n,e.vz*=1-5*n,this.hurt(e.damage*n,"\u9F8D\u6372\u98A8"),i.spinning=.15,i.x+=(e.x-i.x)*n*2,i.z+=(e.z-i.z)*n*2,e.grip>1.8&&(e.life=0))}get windHold(){return this.modules.has("armor")?L.wind.armorHold:L.wind.hold}stoneCue(e){let t=Math.hypot(e.vx,e.vz)||1;return(Math.hypot(this.car.x-e.x,this.car.z-e.z)-L.net.range)/t-L.net.timing+.08}stepClatter(e){let t=this.car,n=this.clatter;!n||Math.abs(t.v)<=L.noise.quiet||(this.hunter.add(n*L.carry.rattle*e),(this.clank-=e)<=0&&(this.clank=L.carry.gap/(1+n*L.carry.dense)*(.7+this.rnd()*.6),this.events.push({t:"rattle",x:t.x,z:t.z,n})))}stepHome(e){let t=this.car,n=Math.hypot(t.x-Ee.x,t.z-Ee.z);n>Ee.r+2&&(this.docked=!1),n>L.raid.trip&&!this.raid.on&&(this.roamed=!0),this.inHome&&(!this.safe||this.load>0)&&(this.docked=!1),this.parked=this.safe&&Math.abs(t.v)<1?this.parked+e:0,!this.docked&&this.parked>=L.home.dock&&this.unload()}unload(){let e=this.car;if(!this.safe||this.docked&&!this.load)return;this.docked=!0;let t=this.carry,n=this.load>0;this.carry=Gs();for(let i of Zt)this.store[i]+=t[i];if(Object.assign(e,{hp:L.car.hp,energy:L.energy.max,heat:0,overheated:0,thrust:L.car.dashCharges}),this.arrived=this.hunter.stir,n&&(this.roamed&&this.outings++,this.roamed=!1,this.raid.hear(this.hunter.stir)),this.hunter.hush(),n){this.stats.trips++,this.mages=this.mages.map(i=>i.state==="dead"&&vs(i.home.x,i.home.z)>0?this.freshMage(i.el,i.group,i.ambush,i.home,i.level):i);for(let i of this.world.pickups)!i.lost&&(i.kind==="repair"||i.kind==="cell")&&(i.taken=!1)}this.events.push({t:"home",x:e.x,z:e.z,got:t,fresh:n})}status(e){let t=yn(e),n=nl(e);return this.modules.has(e)?"done":this.broken.has(e)?"broken":e===Bs.id&&this.branches<vr||n&&!this.owns(n.id)?"locked":Zt.every(i=>this.store[i]>=(t.cost[i]??0))?"ok":"short"}build(e){if(this.safe&&this.status(e)==="broken"){let n=this.spare;return n?(this.store[n]--,this.fit(e),this.events.push({t:"install",x:this.car.x,z:this.car.z,kind:e}),!0):!1}if(!this.safe||this.status(e)!=="ok")return!1;let t=yn(e).cost;for(let n of Zt)this.store[n]-=t[n]??0;return this.fit(e),this.events.push({t:"install",x:this.car.x,z:this.car.z,kind:e}),!0}stepPickups(){let e=this.car;for(let t of this.world.pickups)if(!(t.taken||Math.hypot(t.x-e.x,t.z-e.z)>3.4)){if(t.kind==="repair"){if(e.hp>=L.car.hp)continue;e.hp=Math.min(L.car.hp,e.hp+35)}else if(t.kind==="cell"){if(e.energy>=L.energy.max)continue;e.energy=Math.min(L.energy.max,e.energy+L.energy.cell)}else this.carry[t.kind]+=t.n??1;t.kind!=="repair"&&t.kind!=="cell"&&this.hunter.add(L.stir.loot),t.taken=!0,this.events.push({t:"pickup",x:t.x,z:t.z,kind:t.kind,n:t.n??1})}}respawn(){let e=this.car;Object.assign(e,{x:Ki.x,z:Ki.z,yaw:0,disguise:0,vx:0,vz:0,v:0,steer:0,twist:0,kx:0,kz:0,hp:L.car.hp,energy:Math.max(60,e.energy),heat:0,overheated:0,soaked:0,boost:0,charged:0,spinning:0,net:!1,thrust:L.car.dashCharges}),this.hunter.dismiss(),this.shots=[],this.fogs=[],this.decoy=null,this.orb=this.gust=null,Object.assign(e,{cells:0,steam:!1,lift:0,busy:0,busy2:0}),this.phase="play",this.docked=!0,this.mages=this.mages.filter(t=>!t.raid&&!t.mob).map(t=>t.state==="dead"?t:this.freshMage(t.el,t.group,t.ambush,t.home,t.level)),this.events.push({t:"respawn",x:e.x,z:e.z})}threat(){let e=this.car,t=1e9,n=null,i=!1;for(let a of this.shots){if(a.kind==="bullet"||a.kind==="reflect"||a.kind==="shard")continue;let o=e.x-a.x,l=e.z-a.z,c=Math.hypot(o,l);c<26&&o*a.vx+l*a.vz>0&&c<t&&(t=c,n=a.kind,i=a.kind==="stone"?this.stoneCue(a)<=0:c<(a.kind==="wind"?L.wind.reach+1:L.net.range+.5))}if(n)return{el:n,near:i};let r=this.mages.find(a=>a.el==="bolt"&&a.cast>.3&&this.sees(a));return r?{el:"bolt",near:r.cast>L.spells.bolt.windup-.5}:null}};var qf=0,Wu=1,$f=2;var lr=1,Yf=2,ta=3,zs=0,Mn=1,Ht=2,cs=0,na=1,Dt=2,Xu=3,qu=4,Zf=5;var cr=100,Jf=101,Kf=102,jf=103,Qf=104,ep=200,tp=201,np=202,ip=203,$u=204,Yu=205,sp=206,rp=207,ap=208,op=209,lp=210,cp=211,hp=212,up=213,dp=214,Ql=0,ec=1,tc=2,Gr=3,nc=4,ic=5,sc=6,rc=7,Pc=0,fp=1,pp=2,Gi=0,bo=1,vo=2,yo=3,hr=4,Mo=5,_o=6,So=7;var Zu=300,hs=301,Ps=302,wo=303,To=304,Di=1e3,oi=1001,ac=1002,on=1003,Ic=1004;var Ao=1005;var Rn=1006,mp=1007;var us=1008;var Fn=1009,Ju=1010,Ku=1011,ia=1012,Lc=1013,Mi=1014,Pn=1015,bn=1016,Dc=1017,Nc=1018,ur=1020,ju=35902,Qu=35899,ed=1021,td=1022,_i=1023,Ni=1026,Vi=1027,sa=1028,Uc=1029,Is=1030,kc=1031;var Fc=1033,Eo=33776,Co=33777,Ro=33778,zo=33779,Oc=35840,Bc=35841,Gc=35842,Vc=35843,Hc=36196,Wc=37492,Xc=37496,qc=37488,$c=37489,Po=37490,Yc=37491,Zc=37808,Jc=37809,Kc=37810,jc=37811,Qc=37812,eh=37813,th=37814,nh=37815,ih=37816,sh=37817,rh=37818,ah=37819,oh=37820,lh=37821,ch=36492,hh=36494,uh=36495,dh=36283,fh=36284,Io=36285,ph=36286;var Ba=2300,oc=2301,Kl=2302,Iu=2303,Lu=2400,Du=2401,Nu=2402;var gp=3200;var Lo=0,xp=1,Si="",En="srgb",Ga="srgb-linear",Va="linear",Ft="srgb";var jl=7680;var bp=519,vp=512,yp=513,Mp=514,nd=515,_p=516,Sp=517,id=518,sd=519,rd=35044;var ad="300 es",li=2e3,Vr=2001;function T0(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}var A0={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(A0.Float16Array=Float16Array);function E0(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Ha(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function wp(){let s=Ha("canvas");return s.style.display="block",s}var lf={},Hr=null;function Wa(...s){let e="THREE."+s.shift();Hr?Hr("log",e,...s):console.log(e,...s)}function Tp(s){let e=s[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=s[1];t&&t.isStackTrace?s[0]+=" "+t.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function dt(...s){s=Tp(s);let e="THREE."+s.shift();if(Hr)Hr("warn",e,...s);else{let t=s[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...s)}}function ht(...s){s=Tp(s);let e="THREE."+s.shift();if(Hr)Hr("error",e,...s);else{let t=s[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...s)}}function Li(...s){let e=s.join(" ");e in lf||(lf[e]=!0,dt(...s))}function Ap(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Ep={[Ql]:Ql,[tc]:sc,[nc]:nc,[Gr]:ic,[ec]:ec,[sc]:tc,[rc]:rc,[ic]:Gr},Ui=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,e);e.target=null}}},Un=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],cf=1234567,Ua=Math.PI/180,Ks=180/Math.PI;function ds(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Un[s&255]+Un[s>>8&255]+Un[s>>16&255]+Un[s>>24&255]+"-"+Un[e&255]+Un[e>>8&255]+"-"+Un[e>>16&15|64]+Un[e>>24&255]+"-"+Un[t&63|128]+Un[t>>8&255]+"-"+Un[t>>16&255]+Un[t>>24&255]+Un[n&255]+Un[n>>8&255]+Un[n>>16&255]+Un[n>>24&255]).toLowerCase()}function At(s,e,t){return Math.max(e,Math.min(t,s))}function od(s,e){return(s%e+e)%e}function C0(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function R0(s,e,t){return s!==e?(t-s)/(e-s):0}function ka(s,e,t){return(1-t)*s+t*e}function z0(s,e,t,n){return ka(s,e,1-Math.exp(-t*n))}function P0(s,e=1){return e-Math.abs(od(s,e*2)-e)}function I0(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function L0(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function D0(s,e){return s+Math.floor(Math.random()*(e-s+1))}function N0(s,e){return s+Math.random()*(e-s)}function U0(s){return s*(.5-Math.random())}function k0(s){s!==void 0&&(cf=s);let e=cf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function F0(s){return s*Ua}function O0(s){return s*Ks}function B0(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function G0(s){return Math.pow(2,Math.ceil(Math.log2(s)))}function Do(s){return Math.pow(2,Math.floor(Math.log2(s)))}function V0(s,e,t,n,i){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),h=a((e+n)/2),d=r((e-n)/2),u=a((e-n)/2),f=r((n-e)/2),p=a((n-e)/2);switch(i){case"XYX":s.set(o*h,l*d,l*u,o*c);break;case"YZY":s.set(l*u,o*h,l*d,o*c);break;case"ZXZ":s.set(l*d,l*u,o*h,o*c);break;case"XZX":s.set(o*h,l*p,l*f,o*c);break;case"YXY":s.set(l*f,o*h,l*p,o*c);break;case"ZYZ":s.set(l*p,l*f,o*h,o*c);break;default:dt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function mh(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function ld(s,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return s;let t=mh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/t,-1)}function cd(s,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return s;let t=mh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*t)}var Hi={DEG2RAD:Ua,RAD2DEG:Ks,generateUUID:ds,clamp:At,euclideanModulo:od,mapLinear:C0,inverseLerp:R0,lerp:ka,damp:z0,pingpong:P0,smoothstep:I0,smootherstep:L0,randInt:D0,randFloat:N0,randFloatSpread:U0,seededRandom:k0,degToRad:F0,radToDeg:O0,isPowerOfTwo:B0,ceilPowerOfTwo:G0,floorPowerOfTwo:Do,setQuaternionFromProperEuler:V0,normalize:cd,denormalize:ld},me=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=At(this.x,e.x,t.x),this.y=At(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=At(this.x,e,t),this.y=At(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(At(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(At(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*i+e.x,this.y=r*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Zn=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],d=n[i+3],u=r[a+0],f=r[a+1],p=r[a+2],x=r[a+3];if(d!==x||l!==u||c!==f||h!==p){let m=l*u+c*f+h*p+d*x;m<0&&(u=-u,f=-f,p=-p,x=-x,m=-m);let g=1-o;if(m<.9995){let v=Math.acos(m),y=Math.sin(v);g=Math.sin(g*v)/y,o=Math.sin(o*v)/y,l=l*g+u*o,c=c*g+f*o,h=h*g+p*o,d=d*g+x*o}else{l=l*g+u*o,c=c*g+f*o,h=h*g+p*o,d=d*g+x*o;let v=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=v,c*=v,h*=v,d*=v}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,i,r,a){let o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],d=r[a],u=r[a+1],f=r[a+2],p=r[a+3];return e[t]=o*p+h*d+l*f-c*u,e[t+1]=l*p+h*u+c*d-o*f,e[t+2]=c*p+h*f+o*u-l*d,e[t+3]=h*p-o*d-l*u-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),d=o(r/2),u=l(n/2),f=l(i/2),p=l(r/2);switch(a){case"XYZ":this._x=u*h*d+c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d-u*f*p;break;case"YXZ":this._x=u*h*d+c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d+u*f*p;break;case"ZXY":this._x=u*h*d-c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d-u*f*p;break;case"ZYX":this._x=u*h*d-c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d+u*f*p;break;case"YZX":this._x=u*h*d+c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d-u*f*p;break;case"XZY":this._x=u*h*d-c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d+u*f*p;break;default:dt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],d=t[10],u=n+o+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-i)*f}else if(n>o&&n>d){let f=2*Math.sqrt(1+n-o-d);this._w=(h-l)/f,this._x=.25*f,this._y=(i+a)/f,this._z=(r+c)/f}else if(o>d){let f=2*Math.sqrt(1+o-n-d);this._w=(r-c)/f,this._x=(i+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-n-o);this._w=(a-i)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(At(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+i*c-r*l,this._y=i*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,i=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,i=-i,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(hf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(hf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*i-o*n),h=2*(o*t-r*i),d=2*(r*n-a*t);return this.x=t+l*c+a*d-o*h,this.y=n+l*h+o*c-r*d,this.z=i+l*d+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=At(this.x,e.x,t.x),this.y=At(this.y,e.y,t.y),this.z=At(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=At(this.x,e,t),this.y=At(this.y,e,t),this.z=At(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(At(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return au.copy(this).projectOnVector(e),this.sub(au)}reflect(e){return this.sub(au.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(At(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},au=new O,hf=new Zn,gt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,i,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,l,c)}set(e,t,n,i,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=i,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],f=n[5],p=n[8],x=i[0],m=i[3],g=i[6],v=i[1],y=i[4],_=i[7],S=i[2],w=i[5],b=i[8];return r[0]=a*x+o*v+l*S,r[3]=a*m+o*y+l*w,r[6]=a*g+o*_+l*b,r[1]=c*x+h*v+d*S,r[4]=c*m+h*y+d*w,r[7]=c*g+h*_+d*b,r[2]=u*x+f*v+p*S,r[5]=u*m+f*y+p*w,r[8]=u*g+f*_+p*b,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+i*r*c-i*a*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=h*a-o*c,u=o*l-h*r,f=c*r-a*l,p=t*d+n*u+i*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return e[0]=d*x,e[1]=(i*c-h*n)*x,e[2]=(o*n-i*a)*x,e[3]=u*x,e[4]=(h*t-i*l)*x,e[5]=(i*r-o*t)*x,e[6]=f*x,e[7]=(n*l-c*t)*x,e[8]=(a*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-i*c,i*l,-i*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Li("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ou.makeScale(e,t)),this}rotate(e){return Li("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ou.makeRotation(-e)),this}translate(e,t){return Li("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ou.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ou=new gt,uf=new gt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),df=new gt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function H0(){let s={enabled:!0,workingColorSpace:Ga,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ft&&(i.r=ss(i.r),i.g=ss(i.g),i.b=ss(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ft&&(i.r=Br(i.r),i.g=Br(i.g),i.b=Br(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Si?Va:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Ga]:{primaries:e,whitePoint:n,transfer:Va,toXYZ:uf,fromXYZ:df,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:En},outputColorSpaceConfig:{drawingBufferColorSpace:En}},[En]:{primaries:e,whitePoint:n,transfer:Ft,toXYZ:uf,fromXYZ:df,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:En}}}),s}var zt=H0();function ss(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Br(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var _r,lc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{_r===void 0&&(_r=Ha("canvas")),_r.width=e.width,_r.height=e.height;let i=_r.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=_r}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ha("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=ss(r[a]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ss(t[n]/255)*255):t[n]=ss(t[n]);return{data:t,width:e.width,height:e.height}}else return dt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},W0=0,Wr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:W0++}),this.uuid=ds(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(lu(i[a].image)):r.push(lu(i[a]))}else r=lu(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function lu(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?lc.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(dt("Texture: Unable to serialize Texture."),{})}var X0=0,cu=new O,zn=class s extends Ui{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=oi,i=oi,r=Rn,a=us,o=_i,l=Fn,c=s.DEFAULT_ANISOTROPY,h=Si){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:X0++}),this.uuid=ds(),this.name="",this.source=new Wr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new me(0,0),this.repeat=new me(1,1),this.center=new me(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new gt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(cu).x}get height(){return this.source.getSize(cu).y}get depth(){return this.source.getSize(cu).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){dt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){dt(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Zu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Di:e.x=e.x-Math.floor(e.x);break;case oi:e.x=e.x<0?0:1;break;case ac:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Di:e.y=e.y-Math.floor(e.y);break;case oi:e.y=e.y<0?0:1;break;case ac:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};zn.DEFAULT_IMAGE=null;zn.DEFAULT_MAPPING=Zu;zn.DEFAULT_ANISOTROPY=1;var $t=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=At(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,l=e.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],p=l[9],x=l[2],m=l[6],g=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+x)<.1&&Math.abs(p+m)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(c+1)/2,_=(f+1)/2,S=(g+1)/2,w=(h+u)/4,b=(d+x)/4,M=(p+m)/4;return y>_&&y>S?y<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(y),i=w/n,r=b/n):_>S?_<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(_),n=w/i,r=M/i):S<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(S),n=b/r,i=M/r),this.set(n,i,r,t),this}let v=Math.sqrt((m-p)*(m-p)+(d-x)*(d-x)+(u-h)*(u-h));return Math.abs(v)<.001&&(v=1),this.x=(m-p)/v,this.y=(d-x)/v,this.z=(u-h)/v,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=At(this.x,e.x,t.x),this.y=At(this.y,e.y,t.y),this.z=At(this.z,e.z,t.z),this.w=At(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=At(this.x,e,t),this.y=At(this.y,e,t),this.z=At(this.z,e,t),this.w=At(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(At(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},cc=class extends Ui{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Rn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new $t(0,0,e,t),this.scissorTest=!1,this.viewport=new $t(0,0,e,t),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new zn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Rn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let i=this._depthTexture;this.textures.length===0&&i!==null&&i.renderTarget===this&&(i.image.width=e,i.image.height=t,i.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new Wr(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},un=class extends cc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Xa=class extends zn{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=on,this.minFilter=on,this.wrapR=oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var hc=class extends zn{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=on,this.minFilter=on,this.wrapR=oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var _t=class s{static{this.prototype.isMatrix4=!0}constructor(e,t,n,i,r,a,o,l,c,h,d,u,f,p,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,l,c,h,d,u,f,p,x,m)}set(e,t,n,i,r,a,o,l,c,h,d,u,f,p,x,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=i,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=d,g[14]=u,g[3]=f,g[7]=p,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,i=1/Sr.setFromMatrixColumn(e,0).length(),r=1/Sr.setFromMatrixColumn(e,1).length(),a=1/Sr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let u=a*h,f=a*d,p=o*h,x=o*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=f+p*c,t[5]=u-x*c,t[9]=-o*l,t[2]=x-u*c,t[6]=p+f*c,t[10]=a*l}else if(e.order==="YXZ"){let u=l*h,f=l*d,p=c*h,x=c*d;t[0]=u+x*o,t[4]=p*o-f,t[8]=a*c,t[1]=a*d,t[5]=a*h,t[9]=-o,t[2]=f*o-p,t[6]=x+u*o,t[10]=a*l}else if(e.order==="ZXY"){let u=l*h,f=l*d,p=c*h,x=c*d;t[0]=u-x*o,t[4]=-a*d,t[8]=p+f*o,t[1]=f+p*o,t[5]=a*h,t[9]=x-u*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let u=a*h,f=a*d,p=o*h,x=o*d;t[0]=l*h,t[4]=p*c-f,t[8]=u*c+x,t[1]=l*d,t[5]=x*c+u,t[9]=f*c-p,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let u=a*l,f=a*c,p=o*l,x=o*c;t[0]=l*h,t[4]=x-u*d,t[8]=p*d+f,t[1]=d,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*d+p,t[10]=u-x*d}else if(e.order==="XZY"){let u=a*l,f=a*c,p=o*l,x=o*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=u*d+x,t[5]=a*h,t[9]=f*d-p,t[2]=p*d-f,t[6]=o*h,t[10]=x*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(q0,e,$0)}lookAt(e,t,n){let i=this.elements;return ei.subVectors(e,t),ei.lengthSq()===0&&(ei.z=1),ei.normalize(),ys.crossVectors(n,ei),ys.lengthSq()===0&&(Math.abs(n.z)===1?ei.x+=1e-4:ei.z+=1e-4,ei.normalize(),ys.crossVectors(n,ei)),ys.normalize(),yl.crossVectors(ei,ys),i[0]=ys.x,i[4]=yl.x,i[8]=ei.x,i[1]=ys.y,i[5]=yl.y,i[9]=ei.y,i[2]=ys.z,i[6]=yl.z,i[10]=ei.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],f=n[13],p=n[2],x=n[6],m=n[10],g=n[14],v=n[3],y=n[7],_=n[11],S=n[15],w=i[0],b=i[4],M=i[8],E=i[12],C=i[1],F=i[5],G=i[9],k=i[13],V=i[2],$=i[6],A=i[10],T=i[14],I=i[3],N=i[7],X=i[11],K=i[15];return r[0]=a*w+o*C+l*V+c*I,r[4]=a*b+o*F+l*$+c*N,r[8]=a*M+o*G+l*A+c*X,r[12]=a*E+o*k+l*T+c*K,r[1]=h*w+d*C+u*V+f*I,r[5]=h*b+d*F+u*$+f*N,r[9]=h*M+d*G+u*A+f*X,r[13]=h*E+d*k+u*T+f*K,r[2]=p*w+x*C+m*V+g*I,r[6]=p*b+x*F+m*$+g*N,r[10]=p*M+x*G+m*A+g*X,r[14]=p*E+x*k+m*T+g*K,r[3]=v*w+y*C+_*V+S*I,r[7]=v*b+y*F+_*$+S*N,r[11]=v*M+y*G+_*A+S*X,r[15]=v*E+y*k+_*T+S*K,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],d=e[6],u=e[10],f=e[14],p=e[3],x=e[7],m=e[11],g=e[15],v=l*f-c*u,y=o*f-c*d,_=o*u-l*d,S=a*f-c*h,w=a*u-l*h,b=a*d-o*h;return t*(x*v-m*y+g*_)-n*(p*v-m*S+g*w)+i*(p*y-x*S+g*b)-r*(p*_-x*w+m*b)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-n*(r*h-o*l)+i*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=e[9],u=e[10],f=e[11],p=e[12],x=e[13],m=e[14],g=e[15],v=t*o-n*a,y=t*l-i*a,_=t*c-r*a,S=n*l-i*o,w=n*c-r*o,b=i*c-r*l,M=h*x-d*p,E=h*m-u*p,C=h*g-f*p,F=d*m-u*x,G=d*g-f*x,k=u*g-f*m,V=v*k-y*G+_*F+S*C-w*E+b*M;if(V===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let $=1/V;return e[0]=(o*k-l*G+c*F)*$,e[1]=(i*G-n*k-r*F)*$,e[2]=(x*b-m*w+g*S)*$,e[3]=(u*w-d*b-f*S)*$,e[4]=(l*C-a*k-c*E)*$,e[5]=(t*k-i*C+r*E)*$,e[6]=(m*_-p*b-g*y)*$,e[7]=(h*b-u*_+f*y)*$,e[8]=(a*G-o*C+c*M)*$,e[9]=(n*C-t*G-r*M)*$,e[10]=(p*w-x*_+g*v)*$,e[11]=(d*_-h*w-f*v)*$,e[12]=(o*E-a*F-l*M)*$,e[13]=(t*F-n*E+i*M)*$,e[14]=(x*y-p*S-m*v)*$,e[15]=(h*S-d*y+u*v)*$,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,a){return this.set(1,n,r,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,d=o+o,u=r*c,f=r*h,p=r*d,x=a*h,m=a*d,g=o*d,v=l*c,y=l*h,_=l*d,S=n.x,w=n.y,b=n.z;return i[0]=(1-(x+g))*S,i[1]=(f+_)*S,i[2]=(p-y)*S,i[3]=0,i[4]=(f-_)*w,i[5]=(1-(u+g))*w,i[6]=(m+v)*w,i[7]=0,i[8]=(p+y)*b,i[9]=(m-v)*b,i[10]=(1-(u+x))*b,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Sr.set(i[0],i[1],i[2]).length(),o=Sr.set(i[4],i[5],i[6]).length(),l=Sr.set(i[8],i[9],i[10]).length();r<0&&(a=-a),mi.copy(this);let c=1/a,h=1/o,d=1/l;return mi.elements[0]*=c,mi.elements[1]*=c,mi.elements[2]*=c,mi.elements[4]*=h,mi.elements[5]*=h,mi.elements[6]*=h,mi.elements[8]*=d,mi.elements[9]*=d,mi.elements[10]*=d,t.setFromRotationMatrix(mi),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,i,r,a,o=li,l=!1){let c=this.elements,h=2*r/(t-e),d=2*r/(n-i),u=(t+e)/(t-e),f=(n+i)/(n-i),p,x;if(l)p=r/(a-r),x=a*r/(a-r);else if(o===li)p=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Vr)p=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,r,a,o=li,l=!1){let c=this.elements,h=2/(t-e),d=2/(n-i),u=-(t+e)/(t-e),f=-(n+i)/(n-i),p,x;if(l)p=1/(a-r),x=a/(a-r);else if(o===li)p=-2/(a-r),x=-(a+r)/(a-r);else if(o===Vr)p=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Sr=new O,mi=new _t,q0=new O(0,0,0),$0=new O(1,1,1),ys=new O,yl=new O,ei=new O,ff=new _t,pf=new Zn,Jn=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],d=i[2],u=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(At(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-At(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(At(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-At(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(At(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-At(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:dt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ff.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ff,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return pf.setFromEuler(this),this.setFromQuaternion(pf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Jn.DEFAULT_ORDER="XYZ";var qa=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Y0=0,mf=new O,wr=new Zn,Qi=new _t,Ml=new O,Aa=new O,Z0=new O,J0=new Zn,gf=new O(1,0,0),xf=new O(0,1,0),bf=new O(0,0,1),vf={type:"added"},K0={type:"removed"},Tr={type:"childadded",child:null},hu={type:"childremoved",child:null},uu=!0,du=!0,ln=class s extends Ui{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Y0++}),this.uuid=ds(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new O,t=new Jn,n=new Zn,i=new O(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new _t},normalMatrix:{value:new gt}}),this.matrix=new _t,this.matrixWorld=new _t,this.matrixAutoUpdate=uu,this.matrixWorldAutoUpdate=du,this.matrixWorldNeedsUpdate=!1,this.layers=new qa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return wr.setFromAxisAngle(e,t),this.quaternion.multiply(wr),this}rotateOnWorldAxis(e,t){return wr.setFromAxisAngle(e,t),this.quaternion.premultiply(wr),this}rotateX(e){return this.rotateOnAxis(gf,e)}rotateY(e){return this.rotateOnAxis(xf,e)}rotateZ(e){return this.rotateOnAxis(bf,e)}translateOnAxis(e,t){return mf.copy(e).applyQuaternion(this.quaternion),this.position.add(mf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(gf,e)}translateY(e){return this.translateOnAxis(xf,e)}translateZ(e){return this.translateOnAxis(bf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Qi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ml.copy(e):Ml.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Aa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Qi.lookAt(Aa,Ml,this.up):Qi.lookAt(Ml,Aa,this.up),this.quaternion.setFromRotationMatrix(Qi),i&&(Qi.extractRotation(i.matrixWorld),wr.setFromRotationMatrix(Qi),this.quaternion.premultiply(wr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ht("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(vf),Tr.child=e,this.dispatchEvent(Tr),Tr.child=null):ht("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(K0),hu.child=e,this.dispatchEvent(hu),hu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Qi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Qi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Qi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(vf),Tr.child=e,this.dispatchEvent(Tr),Tr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Aa,e,Z0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Aa,J0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,i=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*i,r[13]+=n-r[1]*t-r[5]*n-r[9]*i,r[14]+=i-r[2]*t-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(i.count=this.count),this.isInstancedMesh&&(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(i.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));i.material=o}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),d=a(e.shapes),u=a(e.skeletons),f=a(e.animations),p=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=i,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Li('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),uu}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Li('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),uu=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Li('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),du}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Li('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),du=e}};ln.DEFAULT_UP=new O(0,1,0);var qe=class extends ln{constructor(){super(),this.isGroup=!0,this.type="Group"}},j0={type:"move"},Xr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new qe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new qe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new qe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),g=this._getHandJoint(c,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,p=.005;c.inputState.pinching&&u>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(j0)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new qe;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Cp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},gi={h:0,s:0,l:0},Xs={h:0,s:0,l:0};function fu(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var Le=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=En){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,zt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=zt.workingColorSpace){return this.r=e,this.g=t,this.b=n,zt.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=zt.workingColorSpace){if(e=od(e,1),t=At(t,0,1),n=At(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=fu(a,r,e+1/3),this.g=fu(a,r,e),this.b=fu(a,r,e-1/3)}return zt.colorSpaceToWorking(this,i),this}setStyle(e,t=En){function n(r){r!==void 0&&parseFloat(r)<1&&dt("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:dt("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);dt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=En){let n=Cp[e.toLowerCase()];return n!==void 0?this.setHex(n,t):dt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ss(e.r),this.g=ss(e.g),this.b=ss(e.b),this}copyLinearToSRGB(e){return this.r=Br(e.r),this.g=Br(e.g),this.b=Br(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=En){return zt.workingToColorSpace(kn.copy(this),e),Math.round(At(kn.r*255,0,255))*65536+Math.round(At(kn.g*255,0,255))*256+Math.round(At(kn.b*255,0,255))}getHexString(e=En){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=zt.workingColorSpace){zt.workingToColorSpace(kn.copy(this),t);let n=kn.r,i=kn.g,r=kn.b,a=Math.max(n,i,r),o=Math.min(n,i,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case n:l=(i-r)/d+(i<r?6:0);break;case i:l=(r-n)/d+2;break;case r:l=(n-i)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=zt.workingColorSpace){return zt.workingToColorSpace(kn.copy(this),t),e.r=kn.r,e.g=kn.g,e.b=kn.b,e}getStyle(e=En){zt.workingToColorSpace(kn.copy(this),e);let t=kn.r,n=kn.g,i=kn.b;return e!==En?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(gi),this.setHSL(gi.h+e,gi.s+t,gi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(gi),e.getHSL(Xs),gi.s===0&&(gi.h=Xs.h),Xs.s===0&&(Xs.h=gi.h);let n=ka(gi.h,Xs.h,t),i=ka(gi.s,Xs.s,t),r=ka(gi.l,Xs.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},kn=new Le;Le.NAMES=Cp;var $a=class s{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Le(e),this.density=t}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var js=class extends ln{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Jn,this.environmentIntensity=1,this.environmentRotation=new Jn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},xi=new O,es=new O,pu=new O,ts=new O,Ar=new O,Er=new O,yf=new O,mu=new O,gu=new O,xu=new O,bu=new $t,vu=new $t,yu=new $t,qr=class s{constructor(e=new O,t=new O,n=new O){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),xi.subVectors(e,t),i.cross(xi);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){xi.subVectors(i,t),es.subVectors(n,t),pu.subVectors(e,t);let a=xi.dot(xi),o=xi.dot(es),l=xi.dot(pu),c=es.dot(es),h=es.dot(pu),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(c*l-o*h)*u,p=(a*h-o*l)*u;return r.set(1-f-p,p,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,ts)===null?!1:ts.x>=0&&ts.y>=0&&ts.x+ts.y<=1}static getInterpolation(e,t,n,i,r,a,o,l){return this.getBarycoord(e,t,n,i,ts)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ts.x),l.addScaledVector(a,ts.y),l.addScaledVector(o,ts.z),l)}static getInterpolatedAttribute(e,t,n,i,r,a){return bu.setScalar(0),vu.setScalar(0),yu.setScalar(0),bu.fromBufferAttribute(e,t),vu.fromBufferAttribute(e,n),yu.fromBufferAttribute(e,i),a.setScalar(0),a.addScaledVector(bu,r.x),a.addScaledVector(vu,r.y),a.addScaledVector(yu,r.z),a}static isFrontFacing(e,t,n,i){return xi.subVectors(n,t),es.subVectors(e,t),xi.cross(es).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return xi.subVectors(this.c,this.b),es.subVectors(this.a,this.b),xi.cross(es).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,a,o;Ar.subVectors(i,n),Er.subVectors(r,n),mu.subVectors(e,n);let l=Ar.dot(mu),c=Er.dot(mu);if(l<=0&&c<=0)return t.copy(n);gu.subVectors(e,i);let h=Ar.dot(gu),d=Er.dot(gu);if(h>=0&&d<=h)return t.copy(i);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(n).addScaledVector(Ar,a);xu.subVectors(e,r);let f=Ar.dot(xu),p=Er.dot(xu);if(p>=0&&f<=p)return t.copy(r);let x=f*c-l*p;if(x<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Er,o);let m=h*p-f*d;if(m<=0&&d-h>=0&&f-p>=0)return yf.subVectors(r,i),o=(d-h)/(d-h+(f-p)),t.copy(i).addScaledVector(yf,o);let g=1/(m+x+u);return a=x*g,o=u*g,t.copy(n).addScaledVector(Ar,a).addScaledVector(Er,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ki=class{constructor(e=new O(1/0,1/0,1/0),t=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(bi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(bi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=bi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,bi):bi.fromBufferAttribute(r,a),bi.applyMatrix4(e.matrixWorld),this.expandByPoint(bi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),_l.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),_l.copy(n.boundingBox)),_l.applyMatrix4(e.matrixWorld),this.union(_l)}let i=e.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,bi),bi.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Ea),Sl.subVectors(this.max,Ea),Cr.subVectors(e.a,Ea),Rr.subVectors(e.b,Ea),zr.subVectors(e.c,Ea),!Mu(Q0,Cr,Rr,zr,Sl)))return!1;Ms.subVectors(Rr,Cr),_s.subVectors(zr,Rr),qs.subVectors(Cr,zr);let t=[0,-Ms.z,Ms.y,0,-_s.z,_s.y,0,-qs.z,qs.y,Ms.z,0,-Ms.x,_s.z,0,-_s.x,qs.z,0,-qs.x,-Ms.y,Ms.x,0,-_s.y,_s.x,0,-qs.y,qs.x,0];return Mu(t,Cr,Rr,zr,Sl)?(wl.crossVectors(Ms,_s),t=[wl.x,wl.y,wl.z],Mu(t,Cr,Rr,zr,Sl)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,bi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(bi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ns[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ns[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ns[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ns[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ns[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ns[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ns[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ns[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ns),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ns=[new O,new O,new O,new O,new O,new O,new O,new O],bi=new O,_l=new ki,Cr=new O,Rr=new O,zr=new O,Ms=new O,_s=new O,qs=new O,Ea=new O,Sl=new O,wl=new O,$s=new O,Q0=[1,0,0,0,1,0,0,0,1];function Mu(s,e,t,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){$s.fromArray(s,r);let o=i.x*Math.abs($s.x)+i.y*Math.abs($s.y)+i.z*Math.abs($s.z),l=e.dot($s),c=t.dot($s),h=n.dot($s);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var xn=new O,Tl=new me,eg=0,Vt=class extends Ui{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:eg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=rd,this.updateRanges=[],this.gpuType=Pn,this.version=0,this._normalizationScale=e!==void 0?mh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Tl.fromBufferAttribute(this,t),Tl.applyMatrix3(e),this.setXY(t,Tl.x,Tl.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)xn.fromBufferAttribute(this,t),xn.applyMatrix3(e),this.setXYZ(t,xn.x,xn.y,xn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)xn.fromBufferAttribute(this,t),xn.applyMatrix4(e),this.setXYZ(t,xn.x,xn.y,xn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)xn.fromBufferAttribute(this,t),xn.applyNormalMatrix(e),this.setXYZ(t,xn.x,xn.y,xn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)xn.fromBufferAttribute(this,t),xn.transformDirection(e),this.setXYZ(t,xn.x,xn.y,xn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):ld(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):cd(e,this.array)}};var Qs=class extends Vt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var er=class extends Vt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var at=class extends Vt{constructor(e,t,n){super(new Float32Array(e),t,n)}},tg=new ki,Ca=new O,_u=new O,ws=class{constructor(e=new O,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):tg.setFromPoints(e).getCenter(n);let i=0;for(let r=0,a=e.length;r<a;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ca.subVectors(e,this.center);let t=Ca.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Ca,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(_u.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ca.copy(e.center).add(_u)),this.expandByPoint(Ca.copy(e.center).sub(_u))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ng=0,ai=new _t,Su=new ln,Pr=new O,ti=new ki,Ra=new ki,Pi=new O,Al=new O,El=new O,Ot=class s extends Ui{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ng++}),this.uuid=ds(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(T0(e)?er:Qs)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new gt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ai.makeRotationFromQuaternion(e),this.applyMatrix4(ai),this}rotateX(e){return ai.makeRotationX(e),this.applyMatrix4(ai),this}rotateY(e){return ai.makeRotationY(e),this.applyMatrix4(ai),this}rotateZ(e){return ai.makeRotationZ(e),this.applyMatrix4(ai),this}translate(e,t,n){return ai.makeTranslation(e,t,n),this.applyMatrix4(ai),this}scale(e,t,n){return ai.makeScale(e,t,n),this.applyMatrix4(ai),this}lookAt(e){return Su.lookAt(e),Su.updateMatrix(),this.applyMatrix4(Su.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Pr).negate(),this.translate(Pr.x,Pr.y,Pr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let a=e[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new at(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&dt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ki);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ht("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];ti.setFromBufferAttribute(r),this.morphTargetsRelative?(Al.addVectors(this.boundingBox.min,ti.min),El.addVectors(this.boundingBox.max,ti.max),this.boundingBox.expandByPoint(Al),this.boundingBox.expandByPoint(El)):(this.boundingBox.expandByPoint(ti.min),this.boundingBox.expandByPoint(ti.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ht('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ws);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ht("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(e){let n=this.boundingSphere.center;if(ti.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Ra.setFromBufferAttribute(o),this.morphTargetsRelative?(Al.addVectors(ti.min,Ra.min),El.addVectors(ti.max,Ra.max),ti.expandByPoint(Al),ti.expandByPoint(El)):(ti.expandByPoint(Ra.min),ti.expandByPoint(Ra.max))}ti.getCenter(n);let i=0;for(let r=0,a=e.count;r<a;r++)Pi.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(Pi));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Pi.fromBufferAttribute(o,c),l&&(Pr.fromBufferAttribute(e,c),Pi.add(Pr)),i=Math.max(i,n.distanceToSquared(Pi))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&ht('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ht("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Vt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let E=0;E<n.count;E++)o[E]=new O,l[E]=new O;let h=new O,d=new O,u=new O,f=new me,p=new me,x=new me,m=new O,g=new O;function v(E,C,F){c[E]=c[C]=c[F]=1,h.fromBufferAttribute(n,E),d.fromBufferAttribute(n,C),u.fromBufferAttribute(n,F),f.fromBufferAttribute(r,E),p.fromBufferAttribute(r,C),x.fromBufferAttribute(r,F),d.sub(h),u.sub(h),p.sub(f),x.sub(f);let G=1/(p.x*x.y-x.x*p.y);isFinite(G)&&(m.copy(d).multiplyScalar(x.y).addScaledVector(u,-p.y).multiplyScalar(G),g.copy(u).multiplyScalar(p.x).addScaledVector(d,-x.x).multiplyScalar(G),o[E].add(m),o[C].add(m),o[F].add(m),l[E].add(g),l[C].add(g),l[F].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let E=0,C=y.length;E<C;++E){let F=y[E],G=F.start,k=F.count;for(let V=G,$=Math.min(e.count,G+k);V<$;V+=3)v(e.getX(V+0),e.getX(V+1),e.getX(V+2))}let _=new O,S=new O,w=new O,b=new O;function M(E){w.fromBufferAttribute(i,E),b.copy(w);let C=o[E];_.copy(C),_.sub(w.multiplyScalar(w.dot(C))).normalize(),_.lengthSq()===0&&(Math.abs(b.x)<.9?_.set(1,0,0):_.set(0,1,0),_.crossVectors(b,_).normalize()),S.crossVectors(b,C);let G=S.dot(l[E])<0?-1:1;a.setXYZW(E,_.x,_.y,_.z,G)}for(let E=0,C=n.count;E<C;++E)c[E]&&M(E);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Vt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let i=new O,r=new O,a=new O,o=new O,l=new O,c=new O,h=new O,d=new O;if(e)for(let u=0,f=e.count;u<f;u+=3){let p=e.getX(u+0),x=e.getX(u+1),m=e.getX(u+2);i.fromBufferAttribute(t,p),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,m),h.subVectors(a,r),d.subVectors(i,r),h.cross(d),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,f=t.count;u<f;u+=3)i.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,r),d.subVectors(i,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Pi.fromBufferAttribute(e,t),Pi.normalize(),e.setXYZ(t,Pi.x,Pi.y,Pi.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),f=0,p=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?f=l[x]*o.data.stride+o.offset:f=l[x]*h;for(let g=0;g<h;g++)u[p++]=c[f++]}return new Vt(u,h,d)}if(this.index===null)return dt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let o in i){let l=i[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=e(u,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(e.data))}h.length>0&&(i[l]=h,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ya=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=rd,this.updateRanges=[],this.version=0,this.uuid=ds()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Mf(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Mf(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Mf(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=ds()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}var Gn=new O,$r=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i,this._normalizationScale=e!==void 0?mh(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Gn.fromBufferAttribute(this,t),Gn.applyMatrix4(e),this.setXYZ(t,Gn.x,Gn.y,Gn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Gn.fromBufferAttribute(this,t),Gn.applyNormalMatrix(e),this.setXYZ(t,Gn.x,Gn.y,Gn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Gn.fromBufferAttribute(this,t),Gn.transformDirection(e),this.setXYZ(t,Gn.x,Gn.y,Gn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Wa("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new Vt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Wa("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):ld(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):cd(e,this.data.array)}},wu=new O,ig=new O,sg=new gt,vi=class{constructor(e=new O(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=wu.subVectors(n,t).cross(ig.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let i=e.delta(wu),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(i,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||sg.getNormalMatrix(e),i=this.coplanarPoint(wu).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},rg=0,Fi=class extends Ui{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:rg++}),this.uuid=ds(),this.name="",this.type="Material",this.blending=na,this.side=zs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=$u,this.blendDst=Yu,this.blendEquation=cr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Le(0,0,0),this.blendAlpha=0,this.depthFunc=Gr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=bp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=jl,this.stencilZFail=jl,this.stencilZPass=jl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){dt(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){dt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=i(e.textures),a=i(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Le().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new vi().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new me().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new me().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},rs=class extends Fi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Le(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ir,za=new O,Lr=new O,Dr=new O,Nr=new me,Pa=new me,Rp=new _t,Cl=new O,Ia=new O,Rl=new O,_f=new me,Tu=new me,Sf=new me,as=class extends ln{constructor(e=new rs){if(super(),this.isSprite=!0,this.type="Sprite",Ir===void 0){Ir=new Ot;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Ya(t,5);Ir.setIndex([0,1,2,0,2,3]),Ir.setAttribute("position",new $r(n,3,0,!1)),Ir.setAttribute("uv",new $r(n,2,3,!1))}this.geometry=Ir,this.material=e,this.center=new me(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&ht('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Lr.setFromMatrixScale(this.matrixWorld),Rp.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Dr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Lr.multiplyScalar(-Dr.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let a=this.center;zl(Cl.set(-.5,-.5,0),Dr,a,Lr,i,r),zl(Ia.set(.5,-.5,0),Dr,a,Lr,i,r),zl(Rl.set(.5,.5,0),Dr,a,Lr,i,r),_f.set(0,0),Tu.set(1,0),Sf.set(1,1);let o=e.ray.intersectTriangle(Cl,Ia,Rl,!1,za);if(o===null&&(zl(Ia.set(-.5,.5,0),Dr,a,Lr,i,r),Tu.set(0,1),o=e.ray.intersectTriangle(Cl,Rl,Ia,!1,za),o===null))return;let l=e.ray.origin.distanceTo(za);l<e.near||l>e.far||t.push({distance:l,point:za.clone(),uv:qr.getInterpolation(za,Cl,Ia,Rl,_f,Tu,Sf,new me),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function zl(s,e,t,n,i,r){Nr.subVectors(s,t).addScalar(.5).multiply(n),i!==void 0?(Pa.x=r*Nr.x-i*Nr.y,Pa.y=i*Nr.x+r*Nr.y):Pa.copy(Nr),s.copy(e),s.x+=Pa.x,s.y+=Pa.y,s.applyMatrix4(Rp)}var is=new O,Au=new O,Pl=new O,Il=new O,uc=class{constructor(e=new O,t=new O(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,is)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=is.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(is.copy(this.origin).addScaledVector(this.direction,t),is.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Au.copy(e).add(t).multiplyScalar(.5),Pl.copy(t).sub(e).normalize(),Il.copy(this.origin).sub(Au);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Pl),o=Il.dot(this.direction),l=-Il.dot(Pl),c=Il.lengthSq(),h=Math.abs(1-a*a),d,u,f,p;if(h>0)if(d=a*l-o,u=a*o-l,p=r*h,d>=0)if(u>=-p)if(u<=p){let x=1/h;d*=x,u*=x,f=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u<=-p?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=p?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(Au).addScaledVector(Pl,u),f}intersectSphere(e,t){if(e.radius<0)return null;is.subVectors(e.center,this.origin);let n=is.dot(this.direction),i=is.dot(is)-n*n,r=e.radius*e.radius;if(i>r)return null;let a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,i=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,i=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),d>=0?(o=(e.min.z-u.z)*d,l=(e.max.z-u.z)*d):(o=(e.max.z-u.z)*d,l=(e.min.z-u.z)*d),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,is)!==null}intersectTriangle(e,t,n,i,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=e.x-a.x,u=e.y-a.y,f=e.z-a.z,p=t.x-a.x,x=t.y-a.y,m=t.z-a.z,g=n.x-a.x,v=n.y-a.y,y=n.z-a.z,_=Math.abs(l),S=Math.abs(c),w=Math.abs(h),b,M,E,C,F,G,k,V,$,A,T,I;if(_>=S&&_>=w?(E=l,G=d,$=p,I=g,l>=0?(b=c,M=h,C=u,F=f,k=x,V=m,A=v,T=y):(b=h,M=c,C=f,F=u,k=m,V=x,A=y,T=v)):S>=w?(E=c,G=u,$=x,I=v,c>=0?(b=h,M=l,C=f,F=d,k=m,V=p,A=y,T=g):(b=l,M=h,C=d,F=f,k=p,V=m,A=g,T=y)):(E=h,G=f,$=m,I=y,h>=0?(b=l,M=c,C=d,F=u,k=p,V=x,A=g,T=v):(b=c,M=l,C=u,F=d,k=x,V=p,A=v,T=g)),E===0)return null;let N=b/E,X=M/E,K=1/E,te=C-N*G,we=F-X*G,B=k-N*$,ne=V-X*$,U=A-N*I,Y=T-X*I,J=U*ne-Y*B,re=te*Y-we*U,ae=B*we-ne*te;if(i){if(J<0||re<0||ae<0)return null}else if((J<0||re<0||ae<0)&&(J>0||re>0||ae>0))return null;let oe=J+re+ae;if(oe===0)return null;let pe=K*(J*G+re*$+ae*I);return(oe>0?pe<0:pe>0)?null:this.at(pe/oe,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ze=class extends Fi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Le(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Jn,this.combine=Pc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},wf=new _t,Ys=new uc,Ll=new ws,Tf=new O,Dl=new O,Nl=new O,Ul=new O,Af=new O,Ef=new O,Cf=new O,kl=new me,Fl=new me,Ol=new me,Eu=new $t,Bl=new $t,Rf=new O,Gl=new O,ze=class extends ln{constructor(e=new Ot,t=new Ze){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let i=this.geometry,r=i.attributes[e],a=i.morphAttributes[e],o=i.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){Bl.setScalar(0);for(let c=0,h=a.length;c<h;c++){let d=l[c];d!==0&&(Eu.fromBufferAttribute(a[c],t),o?Bl.addScaledVector(Eu,d):Bl.addScaledVector(Eu.sub(n),d))}n.add(Bl)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ll.copy(n.boundingSphere),Ll.applyMatrix4(r),Ys.copy(e.ray).recast(e.near),!(Ll.containsPoint(Ys.origin)===!1&&(Ys.intersectSphere(Ll,Tf)===null||Ys.origin.distanceToSquared(Tf)>(e.far-e.near)**2))&&(wf.copy(r).invert(),Ys.copy(e.ray).applyMatrix4(wf),!(n.boundingBox!==null&&Ys.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ys)))}_computeIntersections(e,t,n){let i,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,x=u.length;p<x;p++){let m=u[p],g=a[m.materialIndex],v=Math.max(m.start,f.start),y=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let _=v,S=y;_<S;_+=3){let w=o.getX(_),b=o.getX(_+1),M=o.getX(_+2);i=Vl(this,g,e,n,c,h,d,w,b,M),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let p=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let m=p,g=x;m<g;m+=3){let v=o.getX(m),y=o.getX(m+1),_=o.getX(m+2);i=Vl(this,a,e,n,c,h,d,v,y,_),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,x=u.length;p<x;p++){let m=u[p],g=a[m.materialIndex],v=Math.max(m.start,f.start),y=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let _=v,S=y;_<S;_+=3){let w=_,b=_+1,M=_+2;i=Vl(this,g,e,n,c,h,d,w,b,M),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let p=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=p,g=x;m<g;m+=3){let v=m,y=m+1,_=m+2;i=Vl(this,a,e,n,c,h,d,v,y,_),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}};function ag(s,e,t,n,i,r,a,o){let l;if(e.side===Mn?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,e.side===zs,o),l===null)return null;Gl.copy(o),Gl.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(Gl);return c<t.near||c>t.far?null:{distance:c,point:Gl.clone(),object:s}}function Vl(s,e,t,n,i,r,a,o,l,c){s.getVertexAttribute("position",o,Dl),s.getVertexAttribute("position",l,Nl),s.getVertexAttribute("position",c,Ul);let h=ag(s,e,t,n,Dl,Nl,Ul,Rf);if(h){let d=new O;qr.getBarycoord(Rf,Dl,Nl,Ul,d),i&&(s.getVertexAttribute("uv",o,kl),s.getVertexAttribute("uv",l,Fl),s.getVertexAttribute("uv",c,Ol),h.uv=new me().addScaledVector(kl,d.x).addScaledVector(Fl,d.y).addScaledVector(Ol,d.z)),r&&(s.getVertexAttribute("uv1",o,kl),s.getVertexAttribute("uv1",l,Fl),s.getVertexAttribute("uv1",c,Ol),h.uv1=new me().addScaledVector(kl,d.x).addScaledVector(Fl,d.y).addScaledVector(Ol,d.z)),a&&(s.getVertexAttribute("normal",o,Af),s.getVertexAttribute("normal",l,Ef),s.getVertexAttribute("normal",c,Cf),h.normal=new O().addScaledVector(Af,d.x).addScaledVector(Ef,d.y).addScaledVector(Cf,d.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new O,materialIndex:0};qr.getNormal(Dl,Nl,Ul,u.normal),h.face=u,h.barycoord=d}return h}var tr=class extends zn{constructor(e=null,t=1,n=1,i,r,a,o,l,c=on,h=on,d,u){super(null,a,o,l,c,h,i,r,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Yr=class extends Vt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ur=new _t,zf=new _t,Hl=[],Pf=new ki,og=new _t,La=new ze,Da=new ws,Kn=class extends ze{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Yr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,og)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ki),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ur),Pf.copy(e.boundingBox).applyMatrix4(Ur),this.boundingBox.union(Pf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ws),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ur),Da.copy(e.boundingSphere).applyMatrix4(Ur),this.boundingSphere.union(Da)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(La.geometry=this.geometry,La.material=this.material,La.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Da.copy(this.boundingSphere),Da.applyMatrix4(n),e.ray.intersectsSphere(Da)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Ur),zf.multiplyMatrices(n,Ur),La.matrixWorld=zf,La.raycast(e,Hl);for(let a=0,o=Hl.length;a<o;a++){let l=Hl[a];l.instanceId=r,l.object=this,t.push(l)}Hl.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Yr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new tr(new Float32Array(i*this.count),i,this.count,sa,Pn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=i*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Zs=new ws,lg=new me(.5,.5),Wl=new O,Ts=class{constructor(e=new vi,t=new vi,n=new vi,i=new vi,r=new vi,a=new vi){this.planes=[e,t,n,i,r,a]}set(e,t,n,i,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=li,n=!1){let i=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],f=r[7],p=r[8],x=r[9],m=r[10],g=r[11],v=r[12],y=r[13],_=r[14],S=r[15];if(i[0].setComponents(c-a,f-h,g-p,S-v).normalize(),i[1].setComponents(c+a,f+h,g+p,S+v).normalize(),i[2].setComponents(c+o,f+d,g+x,S+y).normalize(),i[3].setComponents(c-o,f-d,g-x,S-y).normalize(),n)i[4].setComponents(l,u,m,_).normalize(),i[5].setComponents(c-l,f-u,g-m,S-_).normalize();else if(i[4].setComponents(c-l,f-u,g-m,S-_).normalize(),t===li)i[5].setComponents(c+l,f+u,g+m,S+_).normalize();else if(t===Vr)i[5].setComponents(l,u,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Zs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Zs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Zs)}intersectsSprite(e){Zs.center.set(0,0,0);let t=lg.distanceTo(e.center);return Zs.radius=.7071067811865476+t,Zs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Zs)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Wl.x=i.normal.x>0?e.max.x:e.min.x,Wl.y=i.normal.y>0?e.max.y:e.min.y,Wl.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Wl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},If=new _t,dc=class s{constructor(){this.coordinateSystem=li,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){let r=t[i];If.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new Ts),n[i].setFromProjectionMatrix(If,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++)t[i]===void 0&&(t[i]=new Ts),t[i].copy(n[i]);return this._count=e._count,this}clone(){return new s().copy(this)}};var Za=class extends zn{constructor(e=[],t=hs,n,i,r,a,o,l,c,h){super(e,t,n,i,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},nr=class extends zn{constructor(e,t,n,i,r,a,o,l,c){super(e,t,n,i,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var yi=class extends zn{constructor(e,t,n=Mi,i,r,a,o=on,l=on,c,h=Ni,d=1){if(h!==Ni&&h!==Vi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:d};super(u,i,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Wr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ja=class extends yi{constructor(e,t=Mi,n=hs,i,r,a=on,o=on,l,c=Ni){let h={width:e,height:e,depth:1},d=[h,h,h,h,h,h];super(e,e,t,n,i,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Ka=class extends zn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},wt=class s extends Ot{constructor(e=1,t=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],u=0,f=0;p("z","y","x",-1,-1,n,t,e,a,r,0),p("z","y","x",1,-1,n,t,-e,a,r,1),p("x","z","y",1,1,e,n,t,i,a,2),p("x","z","y",1,-1,e,n,-t,i,a,3),p("x","y","z",1,-1,e,t,n,i,r,4),p("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new at(c,3)),this.setAttribute("normal",new at(h,3)),this.setAttribute("uv",new at(d,2));function p(x,m,g,v,y,_,S,w,b,M,E){let C=_/b,F=S/M,G=_/2,k=S/2,V=w/2,$=b+1,A=M+1,T=0,I=0,N=new O;for(let X=0;X<A;X++){let K=X*F-k;for(let te=0;te<$;te++){let we=te*C-G;N[x]=we*v,N[m]=K*y,N[g]=V,c.push(N.x,N.y,N.z),N[x]=0,N[m]=0,N[g]=w>0?1:-1,h.push(N.x,N.y,N.z),d.push(te/b),d.push(1-X/M),T+=1}}for(let X=0;X<M;X++)for(let K=0;K<b;K++){let te=u+K+$*X,we=u+K+$*(X+1),B=u+(K+1)+$*(X+1),ne=u+(K+1)+$*X;l.push(te,we,ne),l.push(we,B,ne),I+=6}o.addGroup(f,I,E),f+=I,u+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},ja=class s extends Ot{constructor(e=1,t=1,n=4,i=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:i,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=t/2,d=Math.PI/2*e,u=t,f=2*d+u,p=n*2+r,x=i+1,m=new O,g=new O;for(let v=0;v<=p;v++){let y=0,_=0,S=0,w=0;if(v<=n){let E=v/n,C=E*Math.PI/2;_=-h-e*Math.cos(C),S=e*Math.sin(C),w=-e*Math.cos(C),y=E*d}else if(v<=n+r){let E=(v-n)/r;_=-h+E*t,S=e,w=0,y=d+E*u}else{let E=(v-n-r)/n,C=E*Math.PI/2;_=h+e*Math.sin(C),S=e*Math.cos(C),w=e*Math.sin(C),y=d+u+E*d}let b=Math.max(0,Math.min(1,y/f)),M=0;v===0?M=-.5/i:v===p&&(M=.5/i);for(let E=0;E<=i;E++){let C=E/i,F=C*Math.PI*2,G=Math.sin(F),k=Math.cos(F);g.x=-S*k,g.y=_,g.z=S*G,o.push(g.x,g.y,g.z),m.set(-S*k,w,S*G),m.normalize(),l.push(m.x,m.y,m.z),c.push(C+M,b)}if(v>0){let E=(v-1)*x;for(let C=0;C<i;C++){let F=E+C,G=E+C+1,k=v*x+C,V=v*x+C+1;a.push(F,G,k),a.push(G,V,k)}}}this.setIndex(a),this.setAttribute("position",new at(o,3)),this.setAttribute("normal",new at(l,3)),this.setAttribute("uv",new at(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},As=class s extends Ot{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new O,h=new me;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=t;d++,u+=3){let f=n+d/t*i;c.x=e*Math.cos(f),c.y=e*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/e+1)/2,h.y=(a[u+1]/e+1)/2,l.push(h.x,h.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new at(a,3)),this.setAttribute("normal",new at(o,3)),this.setAttribute("uv",new at(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Qt=class s extends Ot{constructor(e=1,t=1,n=1,i=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let h=[],d=[],u=[],f=[],p=0,x=[],m=n/2,g=0;v(),a===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new at(d,3)),this.setAttribute("normal",new at(u,3)),this.setAttribute("uv",new at(f,2));function v(){let _=new O,S=new O,w=0,b=(t-e)/n;for(let M=0;M<=r;M++){let E=[],C=M/r,F=C*(t-e)+e;for(let G=0;G<=i;G++){let k=G/i,V=k*l+o,$=Math.sin(V),A=Math.cos(V);S.x=F*$,S.y=-C*n+m,S.z=F*A,d.push(S.x,S.y,S.z),_.set($,b,A).normalize(),u.push(_.x,_.y,_.z),f.push(k,1-C),E.push(p++)}x.push(E)}for(let M=0;M<i;M++)for(let E=0;E<r;E++){let C=x[E][M],F=x[E+1][M],G=x[E+1][M+1],k=x[E][M+1];(e>0||E!==0)&&(h.push(C,F,k),w+=3),(t>0||E!==r-1)&&(h.push(F,G,k),w+=3)}c.addGroup(g,w,0),g+=w}function y(_){let S=p,w=new me,b=new O,M=0,E=_===!0?e:t,C=_===!0?1:-1;for(let G=1;G<=i;G++)d.push(0,m*C,0),u.push(0,C,0),f.push(.5,.5),p++;let F=p;for(let G=0;G<=i;G++){let V=G/i*l+o,$=Math.cos(V),A=Math.sin(V);b.x=E*A,b.y=m*C,b.z=E*$,d.push(b.x,b.y,b.z),u.push(0,C,0),w.x=$*.5+.5,w.y=A*.5*C+.5,f.push(w.x,w.y),p++}for(let G=0;G<i;G++){let k=S+G,V=F+G;_===!0?h.push(V,V+1,k):h.push(V+1,V,k),M+=3}c.addGroup(g,M,_===!0?1:2),g+=M}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ir=class s extends Qt{constructor(e=1,t=1,n=32,i=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,i,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new s(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Qa=class s extends Ot{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let r=[],a=[];o(i),c(n),h(),this.setAttribute("position",new at(r,3)),this.setAttribute("normal",new at(r.slice(),3)),this.setAttribute("uv",new at(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let y=new O,_=new O,S=new O;for(let w=0;w<t.length;w+=3)f(t[w+0],y),f(t[w+1],_),f(t[w+2],S),l(y,_,S,v)}function l(v,y,_,S){let w=S+1,b=[];for(let M=0;M<=w;M++){b[M]=[];let E=v.clone().lerp(_,M/w),C=y.clone().lerp(_,M/w),F=w-M;for(let G=0;G<=F;G++)G===0&&M===w?b[M][G]=E:b[M][G]=E.clone().lerp(C,G/F)}for(let M=0;M<w;M++)for(let E=0;E<2*(w-M)-1;E++){let C=Math.floor(E/2);E%2===0?(u(b[M][C+1]),u(b[M+1][C]),u(b[M][C])):(u(b[M][C+1]),u(b[M+1][C+1]),u(b[M+1][C]))}}function c(v){let y=new O;for(let _=0;_<r.length;_+=3)y.x=r[_+0],y.y=r[_+1],y.z=r[_+2],y.normalize().multiplyScalar(v),r[_+0]=y.x,r[_+1]=y.y,r[_+2]=y.z}function h(){let v=new O;for(let y=0;y<r.length;y+=3){v.x=r[y+0],v.y=r[y+1],v.z=r[y+2];let _=m(v)/2/Math.PI+.5,S=g(v)/Math.PI+.5;a.push(_,1-S)}p(),d()}function d(){for(let v=0;v<a.length;v+=6){let y=a[v+0],_=a[v+2],S=a[v+4],w=Math.max(y,_,S),b=Math.min(y,_,S);w>.9&&b<.1&&(y<.2&&(a[v+0]+=1),_<.2&&(a[v+2]+=1),S<.2&&(a[v+4]+=1))}}function u(v){r.push(v.x,v.y,v.z)}function f(v,y){let _=v*3;y.x=e[_+0],y.y=e[_+1],y.z=e[_+2]}function p(){let v=new O,y=new O,_=new O,S=new O,w=new me,b=new me,M=new me;for(let E=0,C=0;E<r.length;E+=9,C+=6){v.set(r[E+0],r[E+1],r[E+2]),y.set(r[E+3],r[E+4],r[E+5]),_.set(r[E+6],r[E+7],r[E+8]),w.set(a[C+0],a[C+1]),b.set(a[C+2],a[C+3]),M.set(a[C+4],a[C+5]),S.copy(v).add(y).add(_).divideScalar(3);let F=m(S);x(w,C+0,v,F),x(b,C+2,y,F),x(M,C+4,_,F)}}function x(v,y,_,S){S<0&&v.x===1&&(a[y]=v.x-1),_.x===0&&_.z===0&&(a[y]=S/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function g(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.vertices,e.indices,e.radius,e.detail)}};var ni=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){dt("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),c=n[i]-a,c<0)o=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===a)return i/(r-1);let h=n[i],u=n[i+1]-h,f=(a-h)/u;return(i+f)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let a=this.getPoint(i),o=this.getPoint(r),l=t||(a.isVector2?new me:new O);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new O,i=[],r=[],a=[],o=new O,l=new _t;for(let f=0;f<=e;f++){let p=f/e;i[f]=this.getTangentAt(p,new O)}r[0]=new O,a[0]=new O;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),d=Math.abs(i[0].y),u=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(i[f-1],i[f]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(At(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,p))}a[f].crossVectors(i[f],r[f])}if(t===!0){let f=Math.acos(At(r[0].dot(r[e]),-1,1));f/=e,i[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(i[p],f*p)),a[p].crossVectors(i[p],r[p])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Zr=class extends ni{constructor(e=0,t=0,n=1,i=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new me){let n=t,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(a?r=0:r=i),this.aClockwise===!0&&!a&&(r===i?r=-i:r=r-i);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},fc=class extends Zr{constructor(e,t,n,i,r,a){super(e,t,n,n,i,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function hd(){let s=0,e=0,t=0,n=0;function i(r,a,o,l){s=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){i(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,d){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+d)+(l-o)/d;u*=h,f*=h,i(a,o,u,f)},calc:function(r){let a=r*r,o=a*r;return s+e*r+t*a+n*o}}}var Lf=new O,Df=new O,Cu=new hd,Ru=new hd,zu=new hd,Oi=class extends ni{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new O){let n=t,i=this.points,r=i.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=i[(o-1)%r]:(Df.subVectors(i[0],i[1]).add(i[0]),c=Df);let d=i[o%r],u=i[(o+1)%r];if(this.closed||o+2<r?h=i[(o+2)%r]:(Lf.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=Lf),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(d),f),x=Math.pow(d.distanceToSquared(u),f),m=Math.pow(u.distanceToSquared(h),f);x<1e-4&&(x=1),p<1e-4&&(p=x),m<1e-4&&(m=x),Cu.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,p,x,m),Ru.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,p,x,m),zu.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,p,x,m)}else this.curveType==="catmullrom"&&(Cu.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),Ru.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),zu.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return n.set(Cu.calc(l),Ru.calc(l),zu.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new O().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Nf(s,e,t,n,i){let r=(n-e)*.5,a=(i-t)*.5,o=s*s,l=s*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*s+t}function cg(s,e){let t=1-s;return t*t*e}function hg(s,e){return 2*(1-s)*s*e}function ug(s,e){return s*s*e}function Fa(s,e,t,n){return cg(s,e)+hg(s,t)+ug(s,n)}function dg(s,e){let t=1-s;return t*t*t*e}function fg(s,e){let t=1-s;return 3*t*t*s*e}function pg(s,e){return 3*(1-s)*s*s*e}function mg(s,e){return s*s*s*e}function Oa(s,e,t,n,i){return dg(s,e)+fg(s,t)+pg(s,n)+mg(s,i)}var eo=class extends ni{constructor(e=new me,t=new me,n=new me,i=new me){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new me){let n=t,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Oa(e,i.x,r.x,a.x,o.x),Oa(e,i.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},pc=class extends ni{constructor(e=new O,t=new O,n=new O,i=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new O){let n=t,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Oa(e,i.x,r.x,a.x,o.x),Oa(e,i.y,r.y,a.y,o.y),Oa(e,i.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},to=class extends ni{constructor(e=new me,t=new me){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new me){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new me){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},mc=class extends ni{constructor(e=new O,t=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new O){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new O){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},no=class extends ni{constructor(e=new me,t=new me,n=new me){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new me){let n=t,i=this.v0,r=this.v1,a=this.v2;return n.set(Fa(e,i.x,r.x,a.x),Fa(e,i.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},io=class extends ni{constructor(e=new O,t=new O,n=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new O){let n=t,i=this.v0,r=this.v1,a=this.v2;return n.set(Fa(e,i.x,r.x,a.x),Fa(e,i.y,r.y,a.y),Fa(e,i.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},so=class extends ni{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new me){let n=t,i=this.points,r=(i.length-1)*e,a=Math.floor(r),o=r-a,l=i[a===0?a:a-1],c=i[a],h=i[a>i.length-2?i.length-1:a+1],d=i[a>i.length-3?i.length-1:a+2];return n.set(Nf(o,l.x,c.x,h.x,d.x),Nf(o,l.y,c.y,h.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new me().fromArray(i))}return this}},gc=Object.freeze({__proto__:null,ArcCurve:fc,CatmullRomCurve3:Oi,CubicBezierCurve:eo,CubicBezierCurve3:pc,EllipseCurve:Zr,LineCurve:to,LineCurve3:mc,QuadraticBezierCurve:no,QuadraticBezierCurve3:io,SplineCurve:so}),xc=class extends ni{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new gc[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let a=i[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,r=this.curves;i<r.length;i++){let a=r[i],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new gc[i.type]().fromJSON(i))}return this.cacheLengths=null,this}},ro=class extends xc{constructor(e){super(),this.type="Path",this.currentPoint=new me,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new to(this.currentPoint.clone(),new me(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let r=new no(this.currentPoint.clone(),new me(e,t),new me(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,a){let o=new eo(this.currentPoint.clone(),new me(e,t),new me(n,i),new me(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new so(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,i,r,a),this}absarc(e,t,n,i,r,a){return this.absellipse(e,t,n,n,i,r,a),this}ellipse(e,t,n,i,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,i,r,a,o,l),this}absellipse(e,t,n,i,r,a,o,l){let c=new Zr(e,t,n,i,r,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Jr=class extends ro{constructor(e){super(e),this.uuid=ds(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new ro().fromJSON(i))}return this}};function gg(s,e,t=2){let n=e&&e.length,i=n?e[0]*t:s.length,r=zp(s,0,i,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=Mg(s,e,r,t)),s.length>80*t){o=s[0],l=s[1];let h=o,d=l;for(let u=t;u<i;u+=t){let f=s[u],p=s[u+1];f<o&&(o=f),p<l&&(l=p),f>h&&(h=f),p>d&&(d=p)}c=Math.max(h-o,d-l),c=c!==0?32767/c:0}return ao(r,a,t,o,l,c,0),a}function zp(s,e,t,n,i){let r;if(i===Ig(s,e,t,n)>0)for(let a=e;a<t;a+=n)r=Uf(a/n|0,s[a],s[a+1],r);else for(let a=t-n;a>=e;a-=n)r=Uf(a/n|0,s[a],s[a+1],r);return r&&Kr(r,r.next)&&(lo(r),r=r.next),r}function sr(s,e){if(!s)return s;e||(e=s);let t=s,n;do if(n=!1,!t.steiner&&(Kr(t,t.next)||fn(t.prev,t,t.next)===0)){if(lo(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function ao(s,e,t,n,i,r,a){if(!s)return;!a&&r&&Ag(s,n,i,r);let o=s;for(;s.prev!==s.next;){let l=s.prev,c=s.next;if(r?bg(s,n,i,r):xg(s)){e.push(l.i,s.i,c.i),lo(s),s=c.next,o=c.next;continue}if(s=c,s===o){a?a===1?(s=vg(sr(s),e),ao(s,e,t,n,i,r,2)):a===2&&yg(s,e,t,n,i,r):ao(sr(s),e,t,n,i,r,1);break}}}function xg(s){let e=s.prev,t=s,n=s.next;if(fn(e,t,n)>=0)return!1;let i=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=Math.min(i,r,a),d=Math.min(o,l,c),u=Math.max(i,r,a),f=Math.max(o,l,c),p=n.next;for(;p!==e;){if(p.x>=h&&p.x<=u&&p.y>=d&&p.y<=f&&Na(i,o,r,l,a,c,p.x,p.y)&&fn(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function bg(s,e,t,n){let i=s.prev,r=s,a=s.next;if(fn(i,r,a)>=0)return!1;let o=i.x,l=r.x,c=a.x,h=i.y,d=r.y,u=a.y,f=Math.min(o,l,c),p=Math.min(h,d,u),x=Math.max(o,l,c),m=Math.max(h,d,u),g=Uu(f,p,e,t,n),v=Uu(x,m,e,t,n),y=s.prevZ,_=s.nextZ;for(;y&&y.z>=g&&_&&_.z<=v;){if(y.x>=f&&y.x<=x&&y.y>=p&&y.y<=m&&y!==i&&y!==a&&Na(o,h,l,d,c,u,y.x,y.y)&&fn(y.prev,y,y.next)>=0||(y=y.prevZ,_.x>=f&&_.x<=x&&_.y>=p&&_.y<=m&&_!==i&&_!==a&&Na(o,h,l,d,c,u,_.x,_.y)&&fn(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;y&&y.z>=g;){if(y.x>=f&&y.x<=x&&y.y>=p&&y.y<=m&&y!==i&&y!==a&&Na(o,h,l,d,c,u,y.x,y.y)&&fn(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;_&&_.z<=v;){if(_.x>=f&&_.x<=x&&_.y>=p&&_.y<=m&&_!==i&&_!==a&&Na(o,h,l,d,c,u,_.x,_.y)&&fn(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function vg(s,e){let t=s;do{let n=t.prev,i=t.next.next;!Kr(n,i)&&Ip(n,t,t.next,i)&&oo(n,i)&&oo(i,n)&&(e.push(n.i,t.i,i.i),lo(t),lo(t.next),t=s=i),t=t.next}while(t!==s);return sr(t)}function yg(s,e,t,n,i,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Rg(a,o)){let l=Lp(a,o);a=sr(a,a.next),l=sr(l,l.next),ao(a,e,t,n,i,r,0),ao(l,e,t,n,i,r,0);return}o=o.next}a=a.next}while(a!==s)}function Mg(s,e,t,n){let i=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,l=r<a-1?e[r+1]*n:s.length,c=zp(s,o,l,n,!1);c===c.next&&(c.steiner=!0),i.push(Cg(c))}i.sort(_g);for(let r=0;r<i.length;r++)t=Sg(i[r],t);return t}function _g(s,e){let t=s.x-e.x;if(t===0&&(t=s.y-e.y,t===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),i=(e.next.y-e.y)/(e.next.x-e.x);t=n-i}return t}function Sg(s,e){let t=wg(s,e);if(!t)return e;let n=Lp(t,s);return sr(n,n.next),sr(t,t.next)}function wg(s,e){let t=e,n=s.x,i=s.y,r=-1/0,a;if(Kr(s,t))return t;do{if(Kr(s,t.next))return t.next;if(i<=t.y&&i>=t.next.y&&t.next.y!==t.y){let d=t.x+(i-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=n&&d>r&&(r=d,a=t.x<t.next.x?t:t.next,d===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Pp(i<c?n:r,i,l,c,i<c?r:n,i,t.x,t.y)){let d=Math.abs(i-t.y)/(n-t.x);oo(t,s)&&(d<h||d===h&&(t.x>a.x||t.x===a.x&&Tg(a,t)))&&(a=t,h=d)}t=t.next}while(t!==o);return a}function Tg(s,e){return fn(s.prev,s,e.prev)<0&&fn(e.next,s,s.next)<0}function Ag(s,e,t,n){let i=s;do i.z===0&&(i.z=Uu(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,Eg(i)}function Eg(s){let e,t=1;do{let n=s,i;s=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(i=n,n=n.nextZ,o--):(i=a,a=a.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=a}r.nextZ=null,t*=2}while(e>1);return s}function Uu(s,e,t,n,i){return s=(s-t)*i|0,e=(e-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function Cg(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function Pp(s,e,t,n,i,r,a,o){return(i-a)*(e-o)>=(s-a)*(r-o)&&(s-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(i-a)*(n-o)}function Na(s,e,t,n,i,r,a,o){return!(s===a&&e===o)&&Pp(s,e,t,n,i,r,a,o)}function Rg(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!zg(s,e)&&(oo(s,e)&&oo(e,s)&&Pg(s,e)&&(fn(s.prev,s,e.prev)||fn(s,e.prev,e))||Kr(s,e)&&fn(s.prev,s,s.next)>0&&fn(e.prev,e,e.next)>0)}function fn(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function Kr(s,e){return s.x===e.x&&s.y===e.y}function Ip(s,e,t,n){let i=ql(fn(s,e,t)),r=ql(fn(s,e,n)),a=ql(fn(t,n,s)),o=ql(fn(t,n,e));return!!(i!==r&&a!==o||i===0&&Xl(s,t,e)||r===0&&Xl(s,n,e)||a===0&&Xl(t,s,n)||o===0&&Xl(t,e,n))}function Xl(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function ql(s){return s>0?1:s<0?-1:0}function zg(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&Ip(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function oo(s,e){return fn(s.prev,s,s.next)<0?fn(s,e,s.next)>=0&&fn(s,s.prev,e)>=0:fn(s,e,s.prev)<0||fn(s,s.next,e)<0}function Pg(s,e){let t=s,n=!1,i=(s.x+e.x)/2,r=(s.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&i<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function Lp(s,e){let t=ku(s.i,s.x,s.y),n=ku(e.i,e.x,e.y),i=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Uf(s,e,t,n){let i=ku(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function lo(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function ku(s,e,t){return{i:s,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Ig(s,e,t,n){let i=0;for(let r=e,a=t-n;r<t;r+=n)i+=(s[a]-s[r])*(s[r+1]+s[a+1]),a=r;return i}var Fu=class{static triangulate(e,t,n=2){return gg(e,t,n)}},Js=class s{static area(e){let t=e.length,n=0;for(let i=t-1,r=0;r<t;i=r++)n+=e[i].x*e[r].y-e[r].x*e[i].y;return n*.5}static isClockWise(e){return s.area(e)<0}static triangulateShape(e,t){let n=[],i=[],r=[];kf(e),Ff(n,e);let a=e.length;t.forEach(kf);for(let l=0;l<t.length;l++)i.push(a),a+=t[l].length,Ff(n,t[l]);let o=Fu.triangulate(n,i);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function kf(s){let e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function Ff(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}var co=class s extends Ot{constructor(e=new Jr([new me(.5,.5),new me(-.5,.5),new me(-.5,-.5),new me(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new at(i,3)),this.setAttribute("uv",new at(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:f-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:Lg,y,_=!1,S,w,b,M;if(g){y=g.getSpacedPoints(h),_=!0,u=!1;let se=g.isCatmullRomCurve3?g.closed:!1;S=g.computeFrenetFrames(h,se),w=new O,b=new O,M=new O}u||(m=0,f=0,p=0,x=0);let E=o.extractPoints(c),C=E.shape,F=E.holes;!Js.isClockWise(C)&&(C=C.reverse());for(let se=0,Me=F.length;se<Me;se++){let Te=F[se];Js.isClockWise(Te)&&(F[se]=Te.reverse())}function k(se){let Te=10000000000000001e-36,Ne=se[0];for(let Ce=1;Ce<=se.length;Ce++){let lt=Ce%se.length,Xe=se[lt],pt=Xe.x-Ne.x,Mt=Xe.y-Ne.y,Ke=pt*pt+Mt*Mt,q=Math.max(Math.abs(Xe.x),Math.abs(Xe.y),Math.abs(Ne.x),Math.abs(Ne.y)),Xt=Te*q*q;if(Ke<=Xt){se.splice(lt,1),Ce--;continue}Ne=Xe}}k(C),F.forEach(k);let V=F.length,$=C;for(let se=0;se<V;se++){let Me=F[se];C=C.concat(Me)}function A(se,Me,Te){return Me||ht("ExtrudeGeometry: vec does not exist"),se.clone().addScaledVector(Me,Te)}let T=C.length;function I(se,Me,Te){let Ne,Ce,lt,Xe=se.x-Me.x,pt=se.y-Me.y,Mt=Te.x-se.x,Ke=Te.y-se.y,q=Xe*Xe+pt*pt,Xt=Xe*Ke-pt*Mt;if(Math.abs(Xt)>Number.EPSILON){let xt=Math.sqrt(q),Ut=Math.sqrt(Mt*Mt+Ke*Ke),Ie=Me.x-pt/xt,Jt=Me.y+Xe/xt,Je=Te.x-Ke/Ut,nt=Te.y+Mt/Ut,D=((Je-Ie)*Ke-(nt-Jt)*Mt)/(Xe*Ke-pt*Mt);Ne=Ie+Xe*D-se.x,Ce=Jt+pt*D-se.y;let R=Ne*Ne+Ce*Ce;if(R<=2)return new me(Ne,Ce);lt=Math.sqrt(R/2)}else{let xt=!1;Xe>Number.EPSILON?Mt>Number.EPSILON&&(xt=!0):Xe<-Number.EPSILON?Mt<-Number.EPSILON&&(xt=!0):Math.sign(pt)===Math.sign(Ke)&&(xt=!0),xt?(Ne=-pt,Ce=Xe,lt=Math.sqrt(q)):(Ne=Xe,Ce=pt,lt=Math.sqrt(q/2))}return new me(Ne/lt,Ce/lt)}let N=[];for(let se=0,Me=$.length,Te=Me-1,Ne=se+1;se<Me;se++,Te++,Ne++)Te===Me&&(Te=0),Ne===Me&&(Ne=0),N[se]=I($[se],$[Te],$[Ne]);let X=[],K,te=N.concat();for(let se=0,Me=V;se<Me;se++){let Te=F[se];K=[];for(let Ne=0,Ce=Te.length,lt=Ce-1,Xe=Ne+1;Ne<Ce;Ne++,lt++,Xe++)lt===Ce&&(lt=0),Xe===Ce&&(Xe=0),K[Ne]=I(Te[Ne],Te[lt],Te[Xe]);X.push(K),te=te.concat(K)}let we;if(m===0)we=Js.triangulateShape($,F);else{let se=[],Me=[];for(let Te=0;Te<m;Te++){let Ne=Te/m,Ce=f*Math.cos(Ne*Math.PI/2),lt=p*Math.sin(Ne*Math.PI/2)+x;for(let Xe=0,pt=$.length;Xe<pt;Xe++){let Mt=A($[Xe],N[Xe],lt);re(Mt.x,Mt.y,-Ce),Ne===0&&se.push(Mt)}for(let Xe=0,pt=V;Xe<pt;Xe++){let Mt=F[Xe];K=X[Xe];let Ke=[];for(let q=0,Xt=Mt.length;q<Xt;q++){let xt=A(Mt[q],K[q],lt);re(xt.x,xt.y,-Ce),Ne===0&&Ke.push(xt)}Ne===0&&Me.push(Ke)}}we=Js.triangulateShape(se,Me)}let B=we.length,ne=p+x;for(let se=0;se<T;se++){let Me=u?A(C[se],te[se],ne):C[se];_?(b.copy(S.normals[0]).multiplyScalar(Me.x),w.copy(S.binormals[0]).multiplyScalar(Me.y),M.copy(y[0]).add(b).add(w),re(M.x,M.y,M.z)):re(Me.x,Me.y,0)}for(let se=1;se<=h;se++)for(let Me=0;Me<T;Me++){let Te=u?A(C[Me],te[Me],ne):C[Me];_?(b.copy(S.normals[se]).multiplyScalar(Te.x),w.copy(S.binormals[se]).multiplyScalar(Te.y),M.copy(y[se]).add(b).add(w),re(M.x,M.y,M.z)):re(Te.x,Te.y,d/h*se)}for(let se=m-1;se>=0;se--){let Me=se/m,Te=f*Math.cos(Me*Math.PI/2),Ne=p*Math.sin(Me*Math.PI/2)+x;for(let Ce=0,lt=$.length;Ce<lt;Ce++){let Xe=A($[Ce],N[Ce],Ne);re(Xe.x,Xe.y,d+Te)}for(let Ce=0,lt=F.length;Ce<lt;Ce++){let Xe=F[Ce];K=X[Ce];for(let pt=0,Mt=Xe.length;pt<Mt;pt++){let Ke=A(Xe[pt],K[pt],Ne);_?re(Ke.x,Ke.y+y[h-1].y,y[h-1].x+Te):re(Ke.x,Ke.y,d+Te)}}}U(),Y();function U(){let se=i.length/3;if(u){let Me=0,Te=T*Me;for(let Ne=0;Ne<B;Ne++){let Ce=we[Ne];ae(Ce[2]+Te,Ce[1]+Te,Ce[0]+Te)}Me=h+m*2,Te=T*Me;for(let Ne=0;Ne<B;Ne++){let Ce=we[Ne];ae(Ce[0]+Te,Ce[1]+Te,Ce[2]+Te)}}else{for(let Me=0;Me<B;Me++){let Te=we[Me];ae(Te[2],Te[1],Te[0])}for(let Me=0;Me<B;Me++){let Te=we[Me];ae(Te[0]+T*h,Te[1]+T*h,Te[2]+T*h)}}n.addGroup(se,i.length/3-se,0)}function Y(){let se=i.length/3,Me=0;J($,Me),Me+=$.length;for(let Te=0,Ne=F.length;Te<Ne;Te++){let Ce=F[Te];J(Ce,Me),Me+=Ce.length}n.addGroup(se,i.length/3-se,1)}function J(se,Me){let Te=se.length;for(;--Te>=0;){let Ne=Te,Ce=Te-1;Ce<0&&(Ce=se.length-1);for(let lt=0,Xe=h+m*2;lt<Xe;lt++){let pt=T*lt,Mt=T*(lt+1),Ke=Me+Ne+pt,q=Me+Ce+pt,Xt=Me+Ce+Mt,xt=Me+Ne+Mt;oe(Ke,q,Xt,xt)}}}function re(se,Me,Te){l.push(se),l.push(Me),l.push(Te)}function ae(se,Me,Te){pe(se),pe(Me),pe(Te);let Ne=i.length/3,Ce=v.generateTopUV(n,i,Ne-3,Ne-2,Ne-1);_e(Ce[0]),_e(Ce[1]),_e(Ce[2])}function oe(se,Me,Te,Ne){pe(se),pe(Me),pe(Ne),pe(Me),pe(Te),pe(Ne);let Ce=i.length/3,lt=v.generateSideWallUV(n,i,Ce-6,Ce-3,Ce-2,Ce-1);_e(lt[0]),_e(lt[1]),_e(lt[3]),_e(lt[1]),_e(lt[2]),_e(lt[3])}function pe(se){i.push(l[se*3+0]),i.push(l[se*3+1]),i.push(l[se*3+2])}function _e(se){r.push(se.x),r.push(se.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Dg(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new gc[i.type]().fromJSON(i)),new s(n,e.options)}},Lg={generateTopUV:function(s,e,t,n,i){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[i*3],h=e[i*3+1];return[new me(r,a),new me(o,l),new me(c,h)]},generateSideWallUV:function(s,e,t,n,i,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],d=e[n*3+2],u=e[i*3],f=e[i*3+1],p=e[i*3+2],x=e[r*3],m=e[r*3+1],g=e[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new me(a,1-l),new me(c,1-d),new me(u,1-p),new me(x,1-g)]:[new me(o,1-l),new me(h,1-d),new me(f,1-p),new me(m,1-g)]}};function Dg(s,e,t){if(t.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];t.shapes.push(r.uuid)}else t.shapes.push(s.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var ci=class s extends Qa{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}};var ho=class s extends Qa{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},cn=class s extends Ot{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,d=e/o,u=t/l,f=[],p=[],x=[],m=[];for(let g=0;g<h;g++){let v=g*u-a;for(let y=0;y<c;y++){let _=y*d-r;p.push(_,-v,0),x.push(0,0,1),m.push(y/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let v=0;v<o;v++){let y=v+c*g,_=v+c*(g+1),S=v+1+c*(g+1),w=v+1+c*g;f.push(y,_,w),f.push(_,S,w)}this.setIndex(f),this.setAttribute("position",new at(p,3)),this.setAttribute("normal",new at(x,3)),this.setAttribute("uv",new at(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}},Bi=class s extends Ot{constructor(e=.5,t=1,n=32,i=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);let o=[],l=[],c=[],h=[],d=e,u=(t-e)/i,f=new O,p=new me;for(let x=0;x<=i;x++){for(let m=0;m<=n;m++){let g=r+m/n*a;f.x=d*Math.cos(g),f.y=d*Math.sin(g),l.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,h.push(p.x,p.y)}d+=u}for(let x=0;x<i;x++){let m=x*(n+1);for(let g=0;g<n;g++){let v=g+m,y=v,_=v+n+1,S=v+n+2,w=v+1;o.push(y,_,w),o.push(_,S,w)}}this.setIndex(o),this.setAttribute("position",new at(l,3)),this.setAttribute("normal",new at(c,3)),this.setAttribute("uv",new at(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Tn=class s extends Ot{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],d=new O,u=new O,f=[],p=[],x=[],m=[];for(let g=0;g<=n;g++){let v=[],y=g/n,_=a+y*o,S=e*Math.cos(_),w=Math.sqrt(e*e-S*S),b=0;g===0&&a===0?b=.5/t:g===n&&l===Math.PI&&(b=-.5/t);for(let M=0;M<=t;M++){let E=M/t,C=i+E*r;d.x=-w*Math.cos(C),d.y=S,d.z=w*Math.sin(C),p.push(d.x,d.y,d.z),u.copy(d).normalize(),x.push(u.x,u.y,u.z),m.push(E+b,1-y),v.push(c++)}h.push(v)}for(let g=0;g<n;g++)for(let v=0;v<t;v++){let y=h[g][v+1],_=h[g][v],S=h[g+1][v],w=h[g+1][v+1];(g!==0||a>0)&&f.push(y,_,w),(g!==n-1||l<Math.PI)&&f.push(_,S,w)}this.setIndex(f),this.setAttribute("position",new at(p,3)),this.setAttribute("normal",new at(x,3)),this.setAttribute("uv",new at(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var rr=class s extends Ot{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),i=Math.floor(i);let l=[],c=[],h=[],d=[],u=new O,f=new O,p=new O;for(let x=0;x<=n;x++){let m=a+x/n*o;for(let g=0;g<=i;g++){let v=g/i*r;f.x=(e+t*Math.cos(m))*Math.cos(v),f.y=(e+t*Math.cos(m))*Math.sin(v),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),u.x=e*Math.cos(v),u.y=e*Math.sin(v),p.subVectors(f,u).normalize(),h.push(p.x,p.y,p.z),d.push(g/i),d.push(x/n)}}for(let x=1;x<=n;x++)for(let m=1;m<=i;m++){let g=(i+1)*x+m-1,v=(i+1)*(x-1)+m-1,y=(i+1)*(x-1)+m,_=(i+1)*x+m;l.push(g,v,_),l.push(v,y,_)}this.setIndex(l),this.setAttribute("position",new at(c,3)),this.setAttribute("normal",new at(h,3)),this.setAttribute("uv",new at(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var os=class s extends Ot{constructor(e=new io(new O(-1,-1,0),new O(-1,1,0),new O(1,1,0)),t=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new O,l=new O,c=new me,h=new O,d=[],u=[],f=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new at(d,3)),this.setAttribute("normal",new at(u,3)),this.setAttribute("uv",new at(f,2));function x(){for(let y=0;y<t;y++)m(y);m(r===!1?t:0),v(),g()}function m(y){h=e.getPointAt(y/t,h);let _=a.normals[y],S=a.binormals[y];for(let w=0;w<=i;w++){let b=w/i*Math.PI*2,M=Math.sin(b),E=-Math.cos(b);l.x=E*_.x+M*S.x,l.y=E*_.y+M*S.y,l.z=E*_.z+M*S.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,d.push(o.x,o.y,o.z)}}function g(){for(let y=1;y<=t;y++)for(let _=1;_<=i;_++){let S=(i+1)*(y-1)+(_-1),w=(i+1)*y+(_-1),b=(i+1)*y+_,M=(i+1)*(y-1)+_;p.push(S,w,M),p.push(w,b,M)}}function v(){for(let y=0;y<=t;y++)for(let _=0;_<=i;_++)c.x=y/t,c.y=_/i,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new s(new gc[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function dr(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];if(Of(i))i.isRenderTargetTexture?(dt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone();else if(Array.isArray(i))if(Of(i[0])){let r=[];for(let a=0,o=i.length;a<o;a++)r[a]=i[a].clone();e[t][n]=r}else e[t][n]=i.slice();else e[t][n]=i}}return e}function On(s){let e={};for(let t=0;t<s.length;t++){let n=dr(s[t]);for(let i in n)e[i]=n[i]}return e}function Of(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function Ng(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function ud(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:zt.workingColorSpace}var fs={clone:dr,merge:On},Ug=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,kg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,dn=class extends Fi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ug,this.fragmentShader=kg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=dr(e.uniforms),this.uniformsGroups=Ng(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?t.uniforms[i]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[i]={type:"m4",value:a.toArray()}:t.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new Le().setHex(i.value);break;case"v2":this.uniforms[n].value=new me().fromArray(i.value);break;case"v3":this.uniforms[n].value=new O().fromArray(i.value);break;case"v4":this.uniforms[n].value=new $t().fromArray(i.value);break;case"m3":this.uniforms[n].value=new gt().fromArray(i.value);break;case"m4":this.uniforms[n].value=new _t().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},jr=class extends dn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},jn=class extends Fi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Le(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Le(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Lo,this.normalScale=new me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Jn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Vn=class extends Fi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Le(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Le(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Lo,this.normalScale=new me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Jn,this.combine=Pc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},bc=class extends Fi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=gp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},vc=class extends Fi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function kr(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function $l(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var Es=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=t[++n],e<i)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let a=0;a!==i;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},yc=class extends Es{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Lu,endingEnd:Lu}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,a=e+1,o=i[r],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case Du:r=e,o=2*t-n;break;case Nu:r=i.length-2,o=t+i[r]-i[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Du:a=e,l=2*n-t;break;case Nu:a=1,l=n+i[1]-i[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,p=(n-t)/(i-t),x=p*p,m=x*p,g=-u*m+2*u*x-u*p,v=(1+u)*m+(-1.5-2*u)*x+(-.5+u)*p+1,y=(-1-f)*m+(1.5+f)*x+.5*p,_=f*m-f*x;for(let S=0;S!==o;++S)r[S]=g*a[h+S]+v*a[c+S]+y*a[l+S]+_*a[d+S];return r}},Mc=class extends Es{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(i-t),d=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*d+a[l+u]*h;return r}},_c=class extends Es{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},Sc=class extends Es{interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let p=(n-t)/(i-t),x=1-p;for(let m=0;m!==o;++m)r[m]=a[c+m]*x+a[l+m]*p;return r}let u=o*2,f=e-1;for(let p=0;p!==o;++p){let x=a[c+p],m=a[l+p],g=f*u+p*2,v=d[g],y=d[g+1],_=e*u+p*2,S=h[_],w=h[_+1],b=Og(n,t,v,S,i);r[p]=Dp(b,x,y,w,m)}return r}};function Dp(s,e,t,n,i){let r=1-s;return r*r*r*e+3*r*r*s*t+3*r*s*s*n+s*s*s*i}function Fg(s,e,t,n,i){let r=1-s;return 3*r*r*(t-e)+6*r*s*(n-t)+3*s*s*(i-n)}function Og(s,e,t,n,i){let r=(s-e)/(i-e);for(let a=0;a<8;a++){let o=Dp(r,e,t,n,i)-s;if(Math.abs(o)<1e-10)break;let l=Fg(r,e,t,n,i);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var ii=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=kr(t,this.TimeBufferType),this.values=kr(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:kr(e.times,Array),values:kr(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i),$l(e.settings)&&(n.settings={inTangents:kr(e.settings.inTangents,Array),outTangents:kr(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new _c(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Mc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new yc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Sc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ba:t=this.InterpolantFactoryMethodDiscrete;break;case oc:t=this.InterpolantFactoryMethodLinear;break;case Kl:t=this.InterpolantFactoryMethodSmooth;break;case Iu:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return dt("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ba;case this.InterpolantFactoryMethodLinear:return oc;case this.InterpolantFactoryMethodSmooth:return Kl;case this.InterpolantFactoryMethodBezier:return Iu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e;$l(this.settings)&&(Bf(this.settings.inTangents,e),Bf(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;$l(this.settings)&&(Gf(this.settings.inTangents,e),Gf(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ht("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(ht("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){ht("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){ht("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(i!==void 0&&E0(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){ht("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Kl,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(i)l=!0;else{let d=o*n,u=d-n,f=d+n;for(let p=0;p!==n;++p){let x=t[d+p];if(x!==t[u+p]||x!==t[f+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let d=o*n,u=a*n;for(let f=0;f!==n;++f)t[u+f]=t[d+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,$l(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function Bf(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]+=e}function Gf(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]*=e}ii.prototype.ValueTypeName="";ii.prototype.TimeBufferType=Float32Array;ii.prototype.ValueBufferType=Float32Array;ii.prototype.DefaultInterpolation=oc;var Cs=class extends ii{constructor(e,t,n){super(e,t,n)}};Cs.prototype.ValueTypeName="bool";Cs.prototype.ValueBufferType=Array;Cs.prototype.DefaultInterpolation=Ba;Cs.prototype.InterpolantFactoryMethodLinear=void 0;Cs.prototype.InterpolantFactoryMethodSmooth=void 0;var wc=class extends ii{constructor(e,t,n,i){super(e,t,n,i)}};wc.prototype.ValueTypeName="color";var Tc=class extends ii{constructor(e,t,n,i){super(e,t,n,i)}};Tc.prototype.ValueTypeName="number";var Ac=class extends Es{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(i-t),c=e*o;for(let h=c+o;c!==h;c+=4)Zn.slerpFlat(r,0,a,c-o,a,c,l);return r}},uo=class extends ii{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new Ac(this.times,this.values,this.getValueSize(),e)}};uo.prototype.ValueTypeName="quaternion";uo.prototype.InterpolantFactoryMethodSmooth=void 0;var Rs=class extends ii{constructor(e,t,n){super(e,t,n)}};Rs.prototype.ValueTypeName="string";Rs.prototype.ValueBufferType=Array;Rs.prototype.DefaultInterpolation=Ba;Rs.prototype.InterpolantFactoryMethodLinear=void 0;Rs.prototype.InterpolantFactoryMethodSmooth=void 0;var Ec=class extends ii{constructor(e,t,n,i){super(e,t,n,i)}};Ec.prototype.ValueTypeName="vector";var Cc=class{constructor(e,t,n){let i=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&i.onStart!==void 0&&i.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],p=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Np=new Cc,Rc=class{constructor(e){this.manager=e!==void 0?e:Np,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Rc.DEFAULT_MATERIAL_NAME="__DEFAULT";var ls=class extends ln{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Le(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},fo=class extends ls{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ln.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Le(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Pu=new _t,Vf=new O,Hf=new O,Qr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new me(512,512),this.mapType=Fn,this.map=null,this.mapPass=null,this.matrix=new _t,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ts,this._frameExtents=new me(1,1),this._viewportCount=1,this._viewports=[new $t(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Vf.setFromMatrixPosition(e.matrixWorld),t.position.copy(Vf),Hf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Hf),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,i){Pu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Pu,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=i?i.z/r.x:1,o=i?i.w/r.y:1,l=i?i.x/r.x:0,c=i?i.y/r.y:0;e.coordinateSystem===Vr||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Pu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Yl=new O,Zl=new Zn,Ii=new O,po=class extends ln{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new _t,this.projectionMatrix=new _t,this.projectionMatrixInverse=new _t,this.coordinateSystem=li,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Yl,Zl,Ii),Ii.x===1&&Ii.y===1&&Ii.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Yl,Zl,Ii.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let i=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Yl,Zl,Ii),Ii.x===1&&Ii.y===1&&Ii.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Yl,Zl,Ii.set(1,1,1)).invert(),i}clone(){return new this.constructor().copy(this)}},Ss=new O,Wf=new me,Xf=new me,Cn=class extends po{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ks*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ua*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ks*2*Math.atan(Math.tan(Ua*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ss.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ss.x,Ss.y).multiplyScalar(-e/Ss.z),Ss.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ss.x,Ss.y).multiplyScalar(-e/Ss.z)}getViewSize(e,t){return this.getViewBounds(e,Wf,Xf),t.subVectors(Xf,Wf)}setViewOffset(e,t,n,i,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ua*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/l,t-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ou=class extends Qr{constructor(){super(new Cn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Ks*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},mo=class extends ls{constructor(e,t,n=0,i=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(ln.DEFAULT_UP),this.updateMatrix(),this.target=new ln,this.distance=n,this.angle=i,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Ou}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Bu=class extends Qr{constructor(){super(new Cn(90,1,.5,500)),this.isPointLightShadow=!0}},ar=class extends ls{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Bu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},or=class extends po{constructor(e=-1,t=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,a=n+e,o=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Gu=class extends Qr{constructor(){super(new or(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},go=class extends ls{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ln.DEFAULT_UP),this.updateMatrix(),this.target=new ln,this.shadow=new Gu}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Fr=-90,Or=1,ea=class extends ln{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Cn(Fr,Or,e,t);i.layers=this.layers,this.add(i);let r=new Cn(Fr,Or,e,t);r.layers=this.layers,this.add(r);let a=new Cn(Fr,Or,e,t);a.layers=this.layers,this.add(a);let o=new Cn(Fr,Or,e,t);o.layers=this.layers,this.add(o);let l=new Cn(Fr,Or,e,t);l.layers=this.layers,this.add(l);let c=new Cn(Fr,Or,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===li)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Vr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=x,e.setRenderTarget(n,5,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(d,u,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},zc=class extends Cn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},xo=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=Bg.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function Bg(){this._document.hidden===!1&&this.reset()}var dd="\\[\\]\\.:\\/",Gg=new RegExp("["+dd+"]","g"),fd="[^"+dd+"]",Vg="[^"+dd.replace("\\.","")+"]",Hg=/((?:WC+[\/:])*)/.source.replace("WC",fd),Wg=/(WCOD+)?/.source.replace("WCOD",Vg),Xg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",fd),qg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",fd),$g=new RegExp("^"+Hg+Wg+Xg+qg+"$"),Yg=["material","materials","bones","map"],Jl=["__proto__","constructor","prototype"],Vu=class{constructor(e,t,n){let i=n||an.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},an=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Gg,"")}static parseTrackName(e){let t=$g.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);Yg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){dt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Jl.includes(n)||Jl.includes(t.objectIndex)||Jl.includes(i)||Jl.includes(r)){ht("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){ht("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ht("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ht("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ht("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ht("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){ht("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){ht("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[i];if(a===void 0){let c=t.nodeName;ht("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){ht("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ht("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){ht("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};an.Composite=Vu;an.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};an.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};an.prototype.GetterByBindingType=[an.prototype._getValue_direct,an.prototype._getValue_array,an.prototype._getValue_arrayElement,an.prototype._getValue_toArray];an.prototype.SetterByBindingTypeAndVersioning=[[an.prototype._setValue_direct,an.prototype._setValue_direct_setNeedsUpdate,an.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[an.prototype._setValue_array,an.prototype._setValue_array_setNeedsUpdate,an.prototype._setValue_array_setMatrixWorldNeedsUpdate],[an.prototype._setValue_arrayElement,an.prototype._setValue_arrayElement_setNeedsUpdate,an.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[an.prototype._setValue_fromArray,an.prototype._setValue_fromArray_setNeedsUpdate,an.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var l_=new Float32Array(1);var Hu=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,i){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=i,this}};function pd(s,e,t,n){let i=Zg(n);switch(t){case ed:return s*e;case sa:return s*e/i.components*i.byteLength;case Uc:return s*e/i.components*i.byteLength;case Is:return s*e*2/i.components*i.byteLength;case kc:return s*e*2/i.components*i.byteLength;case td:return s*e*3/i.components*i.byteLength;case _i:return s*e*4/i.components*i.byteLength;case Fc:return s*e*4/i.components*i.byteLength;case Eo:case Co:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Ro:case zo:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Bc:case Vc:return Math.max(s,16)*Math.max(e,8)/4;case Oc:case Gc:return Math.max(s,8)*Math.max(e,8)/2;case Hc:case Wc:case qc:case $c:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Xc:case Po:case Yc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Zc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Jc:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Kc:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case jc:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Qc:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case eh:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case th:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case nh:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case ih:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case sh:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case rh:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case ah:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case oh:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case lh:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case ch:case hh:case uh:return Math.ceil(s/4)*Math.ceil(e/4)*16;case dh:case fh:return Math.ceil(s/4)*Math.ceil(e/4)*8;case Io:case ph:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Zg(s){switch(s){case Fn:case Ju:return{byteLength:1,components:1};case ia:case Ku:case bn:return{byteLength:2,components:1};case Dc:case Nc:return{byteLength:2,components:4};case Mi:case Lc:case Pn:return{byteLength:4,components:1};case ju:case Qu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?dt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function im(){let s=null,e=!1,t=null,n=null;function i(r,a){n=s.requestAnimationFrame(i),t(r,a)}return{start:function(){e!==!0&&t!==null&&s!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function ex(s){let e=new WeakMap;function t(l,c){let h=l.array,d=l.usage,u=h.byteLength,f=s.createBuffer();s.bindBuffer(c,f),s.bufferData(c,h,d),l.onUploadCallback();let p;if(h instanceof Float32Array)p=s.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=s.HALF_FLOAT;else if(h instanceof Uint16Array)p=s.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=s.SHORT;else if(h instanceof Uint32Array)p=s.UNSIGNED_INT;else if(h instanceof Int32Array)p=s.INT;else if(h instanceof Int8Array)p=s.BYTE;else if(h instanceof Uint8Array)p=s.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){let d=c.array,u=c.updateRanges;if(s.bindBuffer(h,l),u.length===0)s.bufferSubData(h,0,d);else{u.sort(i);let f=0;for(let p=1;p<u.length;p++){let x=u[f],m=u[p];m.start<=x.start+x.count+1?x.count=Math.max(x.count,m.start+m.count-x.start):(++f,u[f]=m)}u.length=f+1;for(let p=0,x=u.length;p<x;p++){let m=u[p];s.bufferSubData(h,m.start*d.BYTES_PER_ELEMENT,d,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(s.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=e.get(l);(!d||d.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var tx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,nx=`#ifdef USE_ALPHAHASH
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
#endif`,ix=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,sx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,rx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ax=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ox=`#ifdef USE_AOMAP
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
#endif`,lx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,cx=`#ifdef USE_BATCHING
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
#endif`,hx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ux=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,dx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,fx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,px=`#ifdef USE_IRIDESCENCE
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
#endif`,mx=`#ifdef USE_BUMPMAP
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
#endif`,gx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,xx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,bx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,vx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,yx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Mx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,_x=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Sx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,wx=`#define PI 3.141592653589793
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
} // validated`,Tx=`vec3 transformedNormal = objectNormal;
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
#endif`,Ax=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ex=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Cx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Rx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,zx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Px=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ix=`#ifdef USE_ENVMAP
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
#endif`,Lx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Dx=`#ifdef USE_ENVMAP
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
#endif`,Nx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ux=`#ifdef USE_ENVMAP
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
#endif`,kx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Fx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ox=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Bx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Gx=`#ifdef USE_GRADIENTMAP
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
}`,Vx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Hx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Wx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Xx=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,qx=`#ifdef USE_ANISOTROPY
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
#endif`,$x=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Yx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Zx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Jx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Kx=`PhysicalMaterial material;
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
#endif`,jx=`uniform sampler2D dfgLUT;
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
}`,Qx=`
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
#endif`,eb=`#if defined( RE_IndirectDiffuse )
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
#endif`,tb=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,nb=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,ib=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,sb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,rb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ab=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ob=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,lb=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,cb=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,hb=`#if defined( USE_POINTS_UV )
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
#endif`,ub=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,db=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,fb=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,pb=`#if defined( USE_MORPHCOLORS )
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
#endif`,mb=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gb=`#ifdef USE_MORPHTARGETS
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
#endif`,xb=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,bb=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,vb=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,yb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Mb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_b=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Sb=`#ifdef USE_NORMALMAP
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
#endif`,wb=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Tb=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ab=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Eb=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Cb=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Rb=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,zb=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Pb=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ib=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Lb=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Db=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Nb=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ub=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,kb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Fb=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ob=`float getShadowMask() {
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
}`,Bb=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Gb=`#ifdef USE_SKINNING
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
#endif`,Vb=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Hb=`#ifdef USE_SKINNING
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
#endif`,Wb=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Xb=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,qb=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,$b=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Yb=`#ifdef USE_TRANSMISSION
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
#endif`,Zb=`#ifdef USE_TRANSMISSION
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
#endif`,Jb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Kb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qb=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ev=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,tv=`uniform sampler2D t2D;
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
}`,nv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,iv=`uniform float backgroundBlurriness;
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
}`,sv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,rv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,av=`#include <common>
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
}`,ov=`#if DEPTH_PACKING == 3200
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
}`,lv=`#define DISTANCE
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
}`,cv=`#define DISTANCE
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
}`,hv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,uv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dv=`uniform float scale;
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
}`,fv=`uniform vec3 diffuse;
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
}`,pv=`#include <common>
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
}`,mv=`uniform vec3 diffuse;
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
}`,gv=`#define LAMBERT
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
}`,xv=`#define LAMBERT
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
}`,bv=`#define MATCAP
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
}`,vv=`#define MATCAP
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
}`,yv=`#define NORMAL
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
}`,Mv=`#define NORMAL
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
}`,_v=`#define PHONG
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
}`,Sv=`#define PHONG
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
}`,wv=`#define STANDARD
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
}`,Tv=`#define STANDARD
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
}`,Av=`#define TOON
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
}`,Ev=`#define TOON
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
}`,Cv=`uniform float size;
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
}`,Rv=`uniform vec3 diffuse;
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
}`,zv=`#include <common>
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
}`,Pv=`uniform vec3 color;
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
}`,Iv=`uniform float rotation;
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
}`,Lv=`uniform vec3 diffuse;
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
}`,Tt={alphahash_fragment:tx,alphahash_pars_fragment:nx,alphamap_fragment:ix,alphamap_pars_fragment:sx,alphatest_fragment:rx,alphatest_pars_fragment:ax,aomap_fragment:ox,aomap_pars_fragment:lx,batching_pars_vertex:cx,batching_vertex:hx,begin_vertex:ux,beginnormal_vertex:dx,bsdfs:fx,iridescence_fragment:px,bumpmap_pars_fragment:mx,clipping_planes_fragment:gx,clipping_planes_pars_fragment:xx,clipping_planes_pars_vertex:bx,clipping_planes_vertex:vx,color_fragment:yx,color_pars_fragment:Mx,color_pars_vertex:_x,color_vertex:Sx,common:wx,defaultnormal_vertex:Tx,displacementmap_pars_vertex:Ax,displacementmap_vertex:Ex,emissivemap_fragment:Cx,emissivemap_pars_fragment:Rx,colorspace_fragment:zx,colorspace_pars_fragment:Px,envmap_fragment:Ix,envmap_common_pars_fragment:Lx,envmap_pars_fragment:Dx,envmap_pars_vertex:Nx,envmap_physical_pars_fragment:qx,envmap_vertex:Ux,fog_vertex:kx,fog_pars_vertex:Fx,fog_fragment:Ox,fog_pars_fragment:Bx,gradientmap_pars_fragment:Gx,lightmap_pars_fragment:Vx,lights_lambert_fragment:Hx,lights_lambert_pars_fragment:Wx,lights_pars_begin:Xx,lights_toon_fragment:$x,lights_toon_pars_fragment:Yx,lights_phong_fragment:Zx,lights_phong_pars_fragment:Jx,lights_physical_fragment:Kx,lights_physical_pars_fragment:jx,lights_fragment_begin:Qx,lights_fragment_maps:eb,lights_fragment_end:tb,lightprobes_pars_fragment:nb,logdepthbuf_fragment:ib,logdepthbuf_pars_fragment:sb,logdepthbuf_pars_vertex:rb,logdepthbuf_vertex:ab,map_fragment:ob,map_pars_fragment:lb,map_particle_fragment:cb,map_particle_pars_fragment:hb,metalnessmap_fragment:ub,metalnessmap_pars_fragment:db,morphinstance_vertex:fb,morphcolor_vertex:pb,morphnormal_vertex:mb,morphtarget_pars_vertex:gb,morphtarget_vertex:xb,normal_fragment_begin:bb,normal_fragment_maps:vb,normal_pars_fragment:yb,normal_pars_vertex:Mb,normal_vertex:_b,normalmap_pars_fragment:Sb,clearcoat_normal_fragment_begin:wb,clearcoat_normal_fragment_maps:Tb,clearcoat_pars_fragment:Ab,iridescence_pars_fragment:Eb,opaque_fragment:Cb,packing:Rb,premultiplied_alpha_fragment:zb,project_vertex:Pb,dithering_fragment:Ib,dithering_pars_fragment:Lb,roughnessmap_fragment:Db,roughnessmap_pars_fragment:Nb,shadowmap_pars_fragment:Ub,shadowmap_pars_vertex:kb,shadowmap_vertex:Fb,shadowmask_pars_fragment:Ob,skinbase_vertex:Bb,skinning_pars_vertex:Gb,skinning_vertex:Vb,skinnormal_vertex:Hb,specularmap_fragment:Wb,specularmap_pars_fragment:Xb,tonemapping_fragment:qb,tonemapping_pars_fragment:$b,transmission_fragment:Yb,transmission_pars_fragment:Zb,uv_pars_fragment:Jb,uv_pars_vertex:Kb,uv_vertex:jb,worldpos_vertex:Qb,background_vert:ev,background_frag:tv,backgroundCube_vert:nv,backgroundCube_frag:iv,cube_vert:sv,cube_frag:rv,depth_vert:av,depth_frag:ov,distance_vert:lv,distance_frag:cv,equirect_vert:hv,equirect_frag:uv,linedashed_vert:dv,linedashed_frag:fv,meshbasic_vert:pv,meshbasic_frag:mv,meshlambert_vert:gv,meshlambert_frag:xv,meshmatcap_vert:bv,meshmatcap_frag:vv,meshnormal_vert:yv,meshnormal_frag:Mv,meshphong_vert:_v,meshphong_frag:Sv,meshphysical_vert:wv,meshphysical_frag:Tv,meshtoon_vert:Av,meshtoon_frag:Ev,points_vert:Cv,points_frag:Rv,shadow_vert:zv,shadow_frag:Pv,sprite_vert:Iv,sprite_frag:Lv},ko=class extends un{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Za(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new wt(5,5,5),r=new dn({name:"CubemapFromEquirect",uniforms:dr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Mn,blending:cs});r.uniforms.tEquirect.value=t;let a=new ze(i,r),o=t.minFilter;return t.minFilter===us&&(t.minFilter=Rn),new ea(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(r)}},bh=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new ea(1,10,null),this._boxMesh=new ze(new wt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===hs||e.mapping===Ps?(this._cubemapMaterial===null&&(this._cubemapMaterial=kp(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Up(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=kp(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Up(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function vh(s,e,t){return new ko(s,{minFilter:us,generateMipmaps:e,type:bn,colorSpace:Ga,depthBuffer:t})}function oa(s,e,t){return new dn({name:s,uniforms:e,vertexShader:Tt.cube_vert,fragmentShader:t,side:Mn,blending:cs,depthTest:!1,depthWrite:!1})}function Up(s){return oa(s+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function kp(s){return oa(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Dv=256,Fp=256,Nv=512,xd=class{constructor(e){this._cubeMapGenerator=new bh(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let i=t*9-1,r=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,a=Math.min(Math.max(Do(6/r),16),Dv),o=Math.min(2*a,Fp),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=vh(a,!1,!1),n.texture.minFilter=Rn);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Uv());let u=this._blurMaterial.uniforms;return u.envMap.value=d.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(d.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,i=e.mapping===hs||e.mapping===Ps?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Do(i),Fp),Nv);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=vh(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Uv(){return oa("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ve={common:{diffuse:{value:new Le(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new gt},alphaMap:{value:null},alphaMapTransform:{value:new gt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new gt}},envmap:{envMap:{value:null},envMapRotation:{value:new gt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new gt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new gt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new gt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new gt},normalScale:{value:new me(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new gt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new gt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new gt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new gt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Le(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Le(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new gt},alphaTest:{value:0},uvTransform:{value:new gt}},sprite:{diffuse:{value:new Le(16777215)},opacity:{value:1},center:{value:new me(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new gt},alphaMap:{value:null},alphaMapTransform:{value:new gt},alphaTest:{value:0}}},Xi={basic:{uniforms:On([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.fog]),vertexShader:Tt.meshbasic_vert,fragmentShader:Tt.meshbasic_frag},lambert:{uniforms:On([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,Ve.lights,{emissive:{value:new Le(0)},envMapIntensity:{value:1}}]),vertexShader:Tt.meshlambert_vert,fragmentShader:Tt.meshlambert_frag},phong:{uniforms:On([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,Ve.lights,{emissive:{value:new Le(0)},specular:{value:new Le(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Tt.meshphong_vert,fragmentShader:Tt.meshphong_frag},standard:{uniforms:On([Ve.common,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.roughnessmap,Ve.metalnessmap,Ve.fog,Ve.lights,{emissive:{value:new Le(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Tt.meshphysical_vert,fragmentShader:Tt.meshphysical_frag},toon:{uniforms:On([Ve.common,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.gradientmap,Ve.fog,Ve.lights,{emissive:{value:new Le(0)}}]),vertexShader:Tt.meshtoon_vert,fragmentShader:Tt.meshtoon_frag},matcap:{uniforms:On([Ve.common,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,{matcap:{value:null}}]),vertexShader:Tt.meshmatcap_vert,fragmentShader:Tt.meshmatcap_frag},points:{uniforms:On([Ve.points,Ve.fog]),vertexShader:Tt.points_vert,fragmentShader:Tt.points_frag},dashed:{uniforms:On([Ve.common,Ve.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Tt.linedashed_vert,fragmentShader:Tt.linedashed_frag},depth:{uniforms:On([Ve.common,Ve.displacementmap]),vertexShader:Tt.depth_vert,fragmentShader:Tt.depth_frag},normal:{uniforms:On([Ve.common,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,{opacity:{value:1}}]),vertexShader:Tt.meshnormal_vert,fragmentShader:Tt.meshnormal_frag},sprite:{uniforms:On([Ve.sprite,Ve.fog]),vertexShader:Tt.sprite_vert,fragmentShader:Tt.sprite_frag},background:{uniforms:{uvTransform:{value:new gt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Tt.background_vert,fragmentShader:Tt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new gt}},vertexShader:Tt.backgroundCube_vert,fragmentShader:Tt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Tt.cube_vert,fragmentShader:Tt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Tt.equirect_vert,fragmentShader:Tt.equirect_frag},distance:{uniforms:On([Ve.common,Ve.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Tt.distance_vert,fragmentShader:Tt.distance_frag},shadow:{uniforms:On([Ve.lights,Ve.fog,{color:{value:new Le(0)},opacity:{value:1}}]),vertexShader:Tt.shadow_vert,fragmentShader:Tt.shadow_frag}};Xi.physical={uniforms:On([Xi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new gt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new gt},clearcoatNormalScale:{value:new me(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new gt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new gt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new gt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new gt},sheen:{value:0},sheenColor:{value:new Le(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new gt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new gt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new gt},transmissionSamplerSize:{value:new me},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new gt},attenuationDistance:{value:0},attenuationColor:{value:new Le(0)},specularColor:{value:new Le(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new gt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new gt},anisotropyVector:{value:new me},anisotropyMap:{value:null},anisotropyMapTransform:{value:new gt}}]),vertexShader:Tt.meshphysical_vert,fragmentShader:Tt.meshphysical_frag};var gh={r:0,b:0,g:0},kv=new _t,sm=new gt;sm.set(-1,0,0,0,1,0,0,0,1);function Fv(s,e,t,n,i,r){let a=new Le(0),o=i===!0?0:1,l,c,h=null,d=0,u=null,f=new WeakMap,p=null;function x(S){let w=S.isScene===!0?S.background:null;if(w&&w.isTexture){let b=w.mapping;(b===hs||b===Ps||b===wo||b===To)&&S.backgroundBlurriness>0&&w.isPMREMTexture===!1?w=m(S):w=e.get(w)}return w}function m(S){let w=S.background,b=f.get(S);b===void 0&&(b={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){b.texture.removeEventListener("dispose",b.onTextureDispose),b.texture=null,b.renderTarget.dispose(),b.renderTarget=null}},f.set(S,b));let M=S.backgroundBlurriness;if(b.texture!==w||b.version!==w.pmremVersion||b.blurriness!==M){let E=w.image;if(!(E&&(w.isCubeTexture===!0?E.length===6&&E.includes(void 0)===!1:E.height>0)))return null;p===null&&(p=new xd(s)),b.renderTarget=p.fromTexture(w,M,b.renderTarget),b.texture!==w&&(b.texture!==null&&b.texture.removeEventListener("dispose",b.onTextureDispose),w.addEventListener("dispose",b.onTextureDispose),b.texture=w),b.version=w.pmremVersion,b.blurriness=M}return b.renderTarget.texture}function g(S){let w=!1,b=x(S);b===null?y(a,o):b&&b.isColor&&(y(b,1),w=!0);let M=s.xr.getEnvironmentBlendMode();M==="additive"?t.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(s.autoClear||w)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function v(S,w){let b=x(w);b&&b.isCubeTexture?(c===void 0&&(c=new ze(new wt(1,1,1),new dn({name:"BackgroundCubeMaterial",uniforms:dr(Xi.backgroundCube.uniforms),vertexShader:Xi.backgroundCube.vertexShader,fragmentShader:Xi.backgroundCube.fragmentShader,side:Mn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,E,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=b,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(kv.makeRotationFromEuler(w.backgroundRotation)).transpose(),b.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(sm),c.material.toneMapped=zt.getTransfer(b.colorSpace)!==Ft,(h!==b||d!==b.version||u!==s.toneMapping)&&(c.material.needsUpdate=!0,h=b,d=b.version,u=s.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new ze(new cn(2,2),new dn({name:"BackgroundMaterial",uniforms:dr(Xi.background.uniforms),vertexShader:Xi.background.vertexShader,fragmentShader:Xi.background.fragmentShader,side:zs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=zt.getTransfer(b.colorSpace)!==Ft,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(h!==b||d!==b.version||u!==s.toneMapping)&&(l.material.needsUpdate=!0,h=b,d=b.version,u=s.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function y(S,w){S.getRGB(gh,ud(s)),t.buffers.color.setClear(gh.r,gh.g,gh.b,w,r)}function _(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(S,w=1){a.set(S),o=w,y(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(S){o=S,y(a,o)},render:g,addToRenderList:v,dispose:_}}function Ov(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=u(null),r=i,a=!1;function o(F,G,k,V,$){let A=!1,T=d(F,V,k,G);r!==T&&(r=T,c(r.object)),A=f(F,V,k,$),A&&p(F,V,k,$),$!==null&&e.update($,s.ELEMENT_ARRAY_BUFFER),(A||a)&&(a=!1,_(F,G,k,V),$!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get($).buffer))}function l(){return s.createVertexArray()}function c(F){return s.bindVertexArray(F)}function h(F){return s.deleteVertexArray(F)}function d(F,G,k,V){let $=V.wireframe===!0,A=n[G.id];A===void 0&&(A={},n[G.id]=A);let T=F.isInstancedMesh===!0?F.id:0,I=A[T];I===void 0&&(I={},A[T]=I);let N=I[k.id];N===void 0&&(N={},I[k.id]=N);let X=N[$];return X===void 0&&(X=u(l()),N[$]=X),X}function u(F){let G=[],k=[],V=[];for(let $=0;$<t;$++)G[$]=0,k[$]=0,V[$]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:G,enabledAttributes:k,attributeDivisors:V,object:F,attributes:{},index:null}}function f(F,G,k,V){let $=r.attributes,A=G.attributes,T=0,I=k.getAttributes();for(let N in I)if(I[N].location>=0){let K=$[N],te=A[N];if(te===void 0&&(N==="instanceMatrix"&&F.instanceMatrix&&(te=F.instanceMatrix),N==="instanceColor"&&F.instanceColor&&(te=F.instanceColor)),K===void 0||K.attribute!==te||te&&K.data!==te.data)return!0;T++}return r.attributesNum!==T||r.index!==V}function p(F,G,k,V){let $={},A=G.attributes,T=0,I=k.getAttributes();for(let N in I)if(I[N].location>=0){let K=A[N];K===void 0&&(N==="instanceMatrix"&&F.instanceMatrix&&(K=F.instanceMatrix),N==="instanceColor"&&F.instanceColor&&(K=F.instanceColor));let te={};te.attribute=K,K&&K.data&&(te.data=K.data),$[N]=te,T++}r.attributes=$,r.attributesNum=T,r.index=V}function x(){let F=r.newAttributes;for(let G=0,k=F.length;G<k;G++)F[G]=0}function m(F){g(F,0)}function g(F,G){let k=r.newAttributes,V=r.enabledAttributes,$=r.attributeDivisors;k[F]=1,V[F]===0&&(s.enableVertexAttribArray(F),V[F]=1),$[F]!==G&&(s.vertexAttribDivisor(F,G),$[F]=G)}function v(){let F=r.newAttributes,G=r.enabledAttributes;for(let k=0,V=G.length;k<V;k++)G[k]!==F[k]&&(s.disableVertexAttribArray(k),G[k]=0)}function y(F,G,k,V,$,A,T){T===!0?s.vertexAttribIPointer(F,G,k,$,A):s.vertexAttribPointer(F,G,k,V,$,A)}function _(F,G,k,V){x();let $=V.attributes,A=k.getAttributes(),T=G.defaultAttributeValues;for(let I in A){let N=A[I];if(N.location>=0){let X=$[I];if(X===void 0&&(I==="instanceMatrix"&&F.instanceMatrix&&(X=F.instanceMatrix),I==="instanceColor"&&F.instanceColor&&(X=F.instanceColor)),X!==void 0){let K=X.normalized,te=X.itemSize,we=e.get(X);if(we===void 0)continue;let B=we.buffer,ne=we.type,U=we.bytesPerElement,Y=ne===s.INT||ne===s.UNSIGNED_INT||X.gpuType===Lc;if(X.isInterleavedBufferAttribute){let J=X.data,re=J.isInterleavedBuffer===!0?J.stride:J.itemSize,ae=X.offset;if(J.isInstancedInterleavedBuffer||J.isInstancedBufferAttribute){for(let oe=0;oe<N.locationSize;oe++)g(N.location+oe,J.meshPerAttribute);F.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let oe=0;oe<N.locationSize;oe++)m(N.location+oe);s.bindBuffer(s.ARRAY_BUFFER,B);for(let oe=0;oe<N.locationSize;oe++)y(N.location+oe,te/N.locationSize,ne,K,re*U,(ae+te/N.locationSize*oe)*U,Y)}else{if(X.isInstancedBufferAttribute){for(let J=0;J<N.locationSize;J++)g(N.location+J,X.meshPerAttribute);F.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let J=0;J<N.locationSize;J++)m(N.location+J);s.bindBuffer(s.ARRAY_BUFFER,B);for(let J=0;J<N.locationSize;J++)y(N.location+J,te/N.locationSize,ne,K,te*U,te/N.locationSize*J*U,Y)}}else if(T!==void 0){let K=T[I];if(K!==void 0)switch(K.length){case 2:s.vertexAttrib2fv(N.location,K);break;case 3:s.vertexAttrib3fv(N.location,K);break;case 4:s.vertexAttrib4fv(N.location,K);break;default:s.vertexAttrib1fv(N.location,K)}}}}v()}function S(){E();for(let F in n){let G=n[F];for(let k in G){let V=G[k];for(let $ in V){let A=V[$];for(let T in A)h(A[T].object),delete A[T];delete V[$]}}delete n[F]}}function w(F){if(n[F.id]===void 0)return;let G=n[F.id];for(let k in G){let V=G[k];for(let $ in V){let A=V[$];for(let T in A)h(A[T].object),delete A[T];delete V[$]}}delete n[F.id]}function b(F){for(let G in n){let k=n[G];for(let V in k){let $=k[V];if($[F.id]===void 0)continue;let A=$[F.id];for(let T in A)h(A[T].object),delete A[T];delete $[F.id]}}}function M(F){for(let G in n){let k=n[G],V=F.isInstancedMesh===!0?F.id:0,$=k[V];if($!==void 0){for(let A in $){let T=$[A];for(let I in T)h(T[I].object),delete T[I];delete $[A]}delete k[V],Object.keys(k).length===0&&delete n[G]}}}function E(){C(),a=!0,r!==i&&(r=i,c(r.object))}function C(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:E,resetDefaultState:C,dispose:S,releaseStatesOfGeometry:w,releaseStatesOfObject:M,releaseStatesOfProgram:b,initAttributes:x,enableAttribute:m,disableUnusedAttributes:v}}function Bv(s,e,t){let n;function i(l){n=l}function r(l,c){s.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,h){h!==0&&(s.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];t.update(u,n,1)}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Gv(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let b=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(b){return!(b!==_i&&n.convert(b)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(b){let M=b===bn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(b!==Fn&&b!==Pn&&!M&&n.convert(b)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(b){if(b==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(dt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&dt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&dt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),g=s.getParameter(s.MAX_VERTEX_ATTRIBS),v=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),y=s.getParameter(s.MAX_VARYING_VECTORS),_=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),S=s.getParameter(s.MAX_SAMPLES),w=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:_,maxSamples:S,samples:w}}function Vv(s){let e=this,t=null,n=0,i=!1,r=!1,a=new vi,o=new gt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||n!==0||i;return i=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){t=h(d,u,0)},this.setState=function(d,u,f){let p=d.clippingPlanes,x=d.clipIntersection,m=d.clipShadows,g=s.get(d);if(!i||p===null||p.length===0||r&&!m)r?h(null):c();else{let v=r?0:n,y=v*4,_=g.clippingState||null;l.value=_,_=h(p,u,y,f);for(let S=0;S!==y;++S)_[S]=t[S];g.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(d,u,f,p){let x=d!==null?d.length:0,m=null;if(x!==0){if(m=l.value,p!==!0||m===null){let g=f+x*4,v=u.matrixWorldInverse;o.getNormalMatrix(v),(m===null||m.length<g)&&(m=new Float32Array(g));for(let y=0,_=f;y!==x;++y,_+=4)a.copy(d[y]).applyMatrix4(v,o),a.normal.toArray(m,_),m[_+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}var Op=256,Hv=3,Wv=20,rm=256,am=16,Xv=3,qv=new O,$v=new Le,aa=class s{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new bh(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,i=100,r={}){let{size:a=256,position:o=qv}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor($v));let m=new ea(n,i,h);return m.position.copy(o),m.update(l,e),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=p,e.background=x,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Op,Do(e))}_fromTexture(e,t){e.mapping===hs||e.mapping===Ps?this._setSize(e.image.length===0?Op:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=vh(e,!1,!1),n=Math.log2(e)-Hv;for(let i=0;i<=n;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=vh(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Yv(),this._integrationMaterial=Zv());let t=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/am);for(let a=0;a<=n;a++){let o=s.lodToRoughness(a,n);if(a>n-Xv)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(rm*Math.pow(o,4)))+.5:0;i.roughness.value=o,i.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Jv());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),i.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function Yv(){return oa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${rm}u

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
	`)}function Zv(){return oa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:am}},`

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
	`)}function Jv(){return oa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Wv}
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
	`)}function Kv(s){let e=new WeakMap,t=new WeakMap,n=null;function i(u,f=!1){return u==null?null:f?a(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===wo||f===To)if(e.has(u)){let p=e.get(u).texture;return o(p,u.mapping)}else{let p=u.image;if(p&&p.height>0){let x=new ko(p.height);return x.fromEquirectangularTexture(s,u),e.set(u,x),u.addEventListener("dispose",c),o(x.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,p=f===wo||f===To,x=f===hs||f===Ps;if(p||x){let m=t.get(u),g=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return n===null&&(n=new aa(s)),m=p?n.fromEquirectangular(u,m):n.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),m.texture;if(m!==void 0)return m.texture;{let v=u.image;return p&&v&&v.height>0||x&&v&&l(v)?(n===null&&(n=new aa(s)),m=p?n.fromEquirectangular(u):n.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function o(u,f){return f===wo?u.mapping=hs:f===To&&(u.mapping=Ps),u}function l(u){let f=0,p=6;for(let x=0;x<p;x++)u[x]!==void 0&&f++;return f===p}function c(u){let f=u.target;f.removeEventListener("dispose",c);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:d}}function jv(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i=s.getExtension(n);return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&Li("WebGLRenderer: "+n+" extension not supported."),i}}}function Qv(s,e,t,n){let i={},r=new WeakMap,a=new FinalizationRegistry(p=>delete i[p]);function o(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete i[p.id],a.unregister(p);let x=r.get(p);x&&(e.remove(x),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,x){return i[x.id]!==void 0||(x.addEventListener("dispose",o),i[x.id]=new WeakRef(x),a.register(x,x.id,x),t.memory.geometries++),x}function h(p){let x=p.attributes;for(let m in x)e.update(x[m],s.ARRAY_BUFFER)}function d(p){let x=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let v=x!==null?x.count:m.count-1,y=m.count>=65535?er:Qs,_=new y(Math.ceil(v/3)*6,1),S=_.array;if(x!==null){let b=x.array;g=x.version;for(let M=0,E=0;M<v;M+=3){let C=b[M+0],F=b[M+1],G=b[M+2];S[E++]=C,S[E++]=F,S[E++]=F,S[E++]=G,S[E++]=G,S[E++]=C}}else{g=m.version;for(let b=0,M=0;b<v;b+=3){let E=b+0,C=b+1,F=b+2;S[M++]=E,S[M++]=C,S[M++]=C,S[M++]=F,S[M++]=F,S[M++]=E}}_.version=g;let w=r.get(p);w&&e.remove(w),r.set(p,_)}function u(p){let x=r.get(p);if(x){let m=p.index;m!==null&&x.version<m.version&&d(p)}else d(p);return r.get(p)}function f(){for(let p in i){let x=i[p].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:u,dispose:f}}function ey(s,e,t){let n;function i(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,u){s.drawElements(n,u,r,d*a),t.update(u,n,1)}function c(d,u,f){f!==0&&(s.drawElementsInstanced(n,u,r,d*a,f),t.update(u,n,f))}function h(d,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,f);let x=0;for(let m=0;m<f;m++)x+=u[m];t.update(x,n,1)}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function ty(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case s.TRIANGLES:t.triangles+=o*(r/3);break;case s.LINES:t.lines+=o*(r/2);break;case s.LINE_STRIP:t.lines+=o*(r-1);break;case s.LINE_LOOP:t.lines+=o*r;break;case s.POINTS:t.points+=o*r;break;default:ht("WebGLInfo: Unknown draw mode:",a);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function ny(s,e,t){let n=new WeakMap,i=new $t;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==d){let E=function(){b.dispose(),n.delete(o),o.removeEventListener("dispose",E)};u!==void 0&&u.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],y=0;f===!0&&(y=1),p===!0&&(y=2),x===!0&&(y=3);let _=o.attributes.position.count*y,S=1;_>e.maxTextureSize&&(S=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let w=new Float32Array(_*S*4*d),b=new Xa(w,_,S,d);b.type=Pn,b.needsUpdate=!0;let M=y*4;for(let C=0;C<d;C++){let F=m[C],G=g[C],k=v[C],V=_*S*4*C;for(let $=0;$<F.count;$++){let A=$*M;f===!0&&(i.fromBufferAttribute(F,$),w[V+A+0]=i.x,w[V+A+1]=i.y,w[V+A+2]=i.z,w[V+A+3]=0),p===!0&&(i.fromBufferAttribute(G,$),w[V+A+4]=i.x,w[V+A+5]=i.y,w[V+A+6]=i.z,w[V+A+7]=0),x===!0&&(i.fromBufferAttribute(k,$),w[V+A+8]=i.x,w[V+A+9]=i.y,w[V+A+10]=i.z,w[V+A+11]=k.itemSize===4?i.w:1)}}u={count:d,texture:b,size:new me(_,S)},n.set(o,u),o.addEventListener("dispose",E)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,t);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let p=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",p),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",u.size)}return{update:r}}function iy(s,e,t,n,i){let r=new WeakMap;function a(c){let h=i.render.frame,d=c.geometry,u=e.get(c,d);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var sy={[bo]:"LINEAR_TONE_MAPPING",[vo]:"REINHARD_TONE_MAPPING",[yo]:"CINEON_TONE_MAPPING",[hr]:"ACES_FILMIC_TONE_MAPPING",[_o]:"AGX_TONE_MAPPING",[So]:"NEUTRAL_TONE_MAPPING",[Mo]:"CUSTOM_TONE_MAPPING"};function ry(s,e,t,n,i,r){let a=new un(e,t,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Ot;h.setAttribute("position",new at([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new at([0,2,0,0,2,0],2));let d=new jr({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new ze(h,d),f=new or(-1,1,1,-1,0,1),p=null,x=null,m=!1,g,v=null,y=[],_=!1,S=performance.now();this.setSize=function(w,b){a.setSize(w,b),o!==null&&o.setSize(w,b),l!==null&&l.setSize(w,b);for(let M=0;M<y.length;M++){let E=y[M];E.setSize&&E.setSize(w,b)}},this.setEffects=function(w){y=w,_=y.length>0&&y[0].isRenderPass===!0;let b=a.width,M=a.height;y.length>0&&o===null&&(o=new un(b,M,{type:bn,depthBuffer:!1,stencilBuffer:!1}),l=new un(b,M,{type:bn,depthBuffer:!1,stencilBuffer:!1}));let E=i===!0&&y.some(C=>C.needsDepthTexture===!0);E!==(a.depthTexture!==null)&&(E===!0&&c===null&&(c=new yi(b,M),r===!0&&(c.format=Vi,c.type=ur)),a.dispose(),a.depthTexture=E?c:null,a.resolveDepthBuffer=E,a.storeMultisampledDepthBuffer=E);for(let C=0;C<y.length;C++){let F=y[C];F.setSize&&F.setSize(b,M),E&&F.needsDepthTexture===!0&&F.setDepthTexture&&F.setDepthTexture(c)}},this.begin=function(w,b){if(m||w.toneMapping===Gi&&y.length===0)return!1;if(v=b,b!==null){let M=b.width,E=b.height;(a.width!==M||a.height!==E)&&this.setSize(M,E)}return _===!1&&w.setRenderTarget(a),g=w.toneMapping,w.toneMapping=Gi,!0},this.hasRenderPass=function(){return _},this.end=function(w){w.toneMapping=g,m=!0;let b=performance.now(),M=(b-S)/1e3;S=b;let E=a,C=o;for(let F=0;F<y.length;F++){let G=y[F];G.enabled!==!1&&(G.render(w,C,E,M),G.needsSwap!==!1&&(E=C,C=C===o?l:o))}if(p!==w.outputColorSpace||x!==w.toneMapping){p=w.outputColorSpace,x=w.toneMapping,d.defines={},zt.getTransfer(p)===Ft&&(d.defines.SRGB_TRANSFER="");let F=sy[x];F&&(d.defines[F]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=E.texture,w.setRenderTarget(v),w.render(u,f),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}var om=new zn,lm=new yi(1,1),cm=new Ja(1),hm=new Xa,um=new hc,dm=new Za,Bp=[],Gp=[],Vp=new Float32Array(16),Hp=new Float32Array(9),Wp=new Float32Array(4);function la(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=Bp[i];if(r===void 0&&(r=new Float32Array(i),Bp[i]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,s[a].toArray(r,o)}return r}function _n(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function Sn(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function Mh(s,e){let t=Gp[e];t===void 0&&(t=new Int32Array(e),Gp[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function ay(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function oy(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(_n(t,e))return;s.uniform2fv(this.addr,e),Sn(t,e)}}function ly(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(_n(t,e))return;s.uniform3fv(this.addr,e),Sn(t,e)}}function cy(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(_n(t,e))return;s.uniform4fv(this.addr,e),Sn(t,e)}}function hy(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(_n(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Sn(t,e)}else{if(_n(t,n))return;Wp.set(n),s.uniformMatrix2fv(this.addr,!1,Wp),Sn(t,n)}}function uy(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(_n(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Sn(t,e)}else{if(_n(t,n))return;Hp.set(n),s.uniformMatrix3fv(this.addr,!1,Hp),Sn(t,n)}}function dy(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(_n(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Sn(t,e)}else{if(_n(t,n))return;Vp.set(n),s.uniformMatrix4fv(this.addr,!1,Vp),Sn(t,n)}}function fy(s,e){let t=this.cache;e=Number(e),t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function py(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(_n(t,e))return;s.uniform2iv(this.addr,e),Sn(t,e)}}function my(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(_n(t,e))return;s.uniform3iv(this.addr,e),Sn(t,e)}}function gy(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(_n(t,e))return;s.uniform4iv(this.addr,e),Sn(t,e)}}function xy(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function by(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(_n(t,e))return;s.uniform2uiv(this.addr,e),Sn(t,e)}}function vy(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(_n(t,e))return;s.uniform3uiv(this.addr,e),Sn(t,e)}}function yy(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(_n(t,e))return;s.uniform4uiv(this.addr,e),Sn(t,e)}}function _h(s){return s.version===0&&(s.compareFunction=sd,s.needsUpdate=!0),s}function My(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=_h(lm):r=om,t.setTexture2D(e||r,i)}function _y(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||um,i)}function Sy(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=_h(cm):r=dm,t.setTextureCube(e||r,i)}function wy(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||hm,i)}function Ty(s){switch(s){case 5126:return ay;case 35664:return oy;case 35665:return ly;case 35666:return cy;case 35674:return hy;case 35675:return uy;case 35676:return dy;case 5124:case 35670:return fy;case 35667:case 35671:return py;case 35668:case 35672:return my;case 35669:case 35673:return gy;case 5125:return xy;case 36294:return by;case 36295:return vy;case 36296:return yy;case 35678:case 36198:case 36298:case 36306:case 35682:return My;case 35679:case 36299:case 36307:return _y;case 35680:case 36300:case 36308:case 36293:return Sy;case 36289:case 36303:case 36311:case 36292:return wy}}function Ay(s,e){s.uniform1fv(this.addr,e)}function Ey(s,e){let t=la(e,this.size,2);s.uniform2fv(this.addr,t)}function Cy(s,e){let t=la(e,this.size,3);s.uniform3fv(this.addr,t)}function Ry(s,e){let t=la(e,this.size,4);s.uniform4fv(this.addr,t)}function zy(s,e){let t=la(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function Py(s,e){let t=la(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function Iy(s,e){let t=la(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function Ly(s,e){s.uniform1iv(this.addr,e)}function Dy(s,e){s.uniform2iv(this.addr,e)}function Ny(s,e){s.uniform3iv(this.addr,e)}function Uy(s,e){s.uniform4iv(this.addr,e)}function ky(s,e){s.uniform1uiv(this.addr,e)}function Fy(s,e){s.uniform2uiv(this.addr,e)}function Oy(s,e){s.uniform3uiv(this.addr,e)}function By(s,e){s.uniform4uiv(this.addr,e)}function Gy(s,e,t){let n=this.cache,i=e.length,r=Mh(t,i);_n(n,r)||(s.uniform1iv(this.addr,r),Sn(n,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=_h(lm):a=om;for(let o=0;o!==i;++o)t.setTexture2D(e[o]||a,r[o])}function Vy(s,e,t){let n=this.cache,i=e.length,r=Mh(t,i);_n(n,r)||(s.uniform1iv(this.addr,r),Sn(n,r));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||um,r[a])}function Hy(s,e,t){let n=this.cache,i=e.length,r=Mh(t,i);_n(n,r)||(s.uniform1iv(this.addr,r),Sn(n,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=_h(cm):a=dm;for(let o=0;o!==i;++o)t.setTextureCube(e[o]||a,r[o])}function Wy(s,e,t){let n=this.cache,i=e.length,r=Mh(t,i);_n(n,r)||(s.uniform1iv(this.addr,r),Sn(n,r));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||hm,r[a])}function Xy(s){switch(s){case 5126:return Ay;case 35664:return Ey;case 35665:return Cy;case 35666:return Ry;case 35674:return zy;case 35675:return Py;case 35676:return Iy;case 5124:case 35670:return Ly;case 35667:case 35671:return Dy;case 35668:case 35672:return Ny;case 35669:case 35673:return Uy;case 5125:return ky;case 36294:return Fy;case 36295:return Oy;case 36296:return By;case 35678:case 36198:case 36298:case 36306:case 35682:return Gy;case 35679:case 36299:case 36307:return Vy;case 35680:case 36300:case 36308:case 36293:return Hy;case 36289:case 36303:case 36311:case 36292:return Wy}}var bd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Ty(t.type)}},vd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Xy(t.type)}},yd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let o=i[r];o.setValue(e,t[o.id],n)}}},md=/(\w+)(\])?(\[|\.)?/g;function Xp(s,e){s.seq.push(e),s.map[e.id]=e}function qy(s,e,t){let n=s.name,i=n.length;for(md.lastIndex=0;;){let r=md.exec(n),a=md.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){Xp(t,c===void 0?new bd(o,s,e):new vd(o,s,e));break}else{let d=t.map[o];d===void 0&&(d=new yd(o),Xp(t,d)),t=d}}}var ra=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);qy(o,l,this)}let i=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?i.push(a):r.push(a);i.length>0&&(this.seq=i.concat(r))}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let a=e[i];a.id in t&&n.push(a)}return n}};function qp(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var $y=37297,Yy=0;function Zy(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=i;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var $p=new gt;function Jy(s){zt._getMatrix($p,zt.workingColorSpace,s);let e=`mat3( ${$p.elements.map(t=>t.toFixed(4))} )`;switch(zt.getTransfer(s)){case Va:return[e,"LinearTransferOETF"];case Ft:return[e,"sRGBTransferOETF"];default:return dt("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Yp(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Zy(s.getShaderSource(e),o)}else return r}function Ky(s,e){let t=Jy(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var jy={[bo]:"Linear",[vo]:"Reinhard",[yo]:"Cineon",[hr]:"ACESFilmic",[_o]:"AgX",[So]:"Neutral",[Mo]:"Custom"};function Qy(s,e){let t=jy[e];return t===void 0?(dt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var xh=new O;function e1(){zt.getLuminanceCoefficients(xh);let s=xh.x.toFixed(4),e=xh.y.toFixed(4),t=xh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function t1(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Uo).join(`
`)}function n1(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function i1(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:s.getAttribLocation(e,a),locationSize:o}}return t}function Uo(s){return s!==""}function Zp(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Jp(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var s1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Md(s){return s.replace(s1,r1)}function r1(s,e){let t=Tt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Md(t)}var a1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Kp(s){return s.replace(a1,o1)}function o1(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function jp(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}var l1={[lr]:"SHADOWMAP_TYPE_PCF",[ta]:"SHADOWMAP_TYPE_VSM"};function c1(s){return l1[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var h1={[Ps]:"ENVMAP_MODE_REFRACTION"};function u1(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":h1[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var d1={[Pc]:"ENVMAP_BLENDING_MULTIPLY",[fp]:"ENVMAP_BLENDING_MIX",[pp]:"ENVMAP_BLENDING_ADD"};function f1(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":d1[s.combine]||"ENVMAP_BLENDING_NONE"}function p1(s,e,t,n){let i=s.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=c1(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=u1(t),d=f1(t),u=t1(t),f=n1(r),p=i.createProgram(),x,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Uo).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Uo).join(`
`),m.length>0&&(m+=`
`)):(x=[jp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Uo).join(`
`),m=[jp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Gi?"#define TONE_MAPPING":"",t.toneMapping!==Gi?Tt.tonemapping_pars_fragment:"",t.toneMapping!==Gi?Qy("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Tt.colorspace_pars_fragment,Ky("linearToOutputTexel",t.outputColorSpace),e1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Uo).join(`
`)),a=Md(a),a=Zp(a,t),a=Jp(a,t),o=Md(o),o=Zp(o,t),o=Jp(o,t),a=Kp(a),o=Kp(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",t.glslVersion===ad?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ad?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=g+x+a,y=g+m+o,_=qp(i,i.VERTEX_SHADER,v),S=qp(i,i.FRAGMENT_SHADER,y);i.attachShader(p,_),i.attachShader(p,S),t.index0AttributeName!==void 0?i.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&i.bindAttribLocation(p,0,"position"),i.linkProgram(p);function w(C){if(s.debug.checkShaderErrors){let F=i.getProgramInfoLog(p)||"",G=i.getShaderInfoLog(_)||"",k=i.getShaderInfoLog(S)||"",V=F.trim(),$=G.trim(),A=k.trim(),T=!0,I=!0;if(i.getProgramParameter(p,i.LINK_STATUS)===!1)if(T=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,p,_,S);else{let N=Yp(i,_,"vertex"),X=Yp(i,S,"fragment");ht("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(p,i.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+V+`
`+N+`
`+X)}else V!==""?dt("WebGLProgram: Program Info Log:",V):($===""||A==="")&&(I=!1);I&&(C.diagnostics={runnable:T,programLog:V,vertexShader:{log:$,prefix:x},fragmentShader:{log:A,prefix:m}})}i.deleteShader(_),i.deleteShader(S),b=new ra(i,p),M=i1(i,p)}let b;this.getUniforms=function(){return b===void 0&&w(this),b};let M;this.getAttributes=function(){return M===void 0&&w(this),M};let E=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=i.getProgramParameter(p,$y)),E},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Yy++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=_,this.fragmentShader=S,this}var m1=0,_d=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let i=this._getShaderCacheForMaterial(e);return i.has(t)===!1&&(i.add(t),t.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Sd(e),t.set(e,n)),n}},Sd=class{constructor(e){this.id=m1++,this.code=e,this.usedTimes=0}};function g1(s){return s===Is||s===Po||s===Io}function x1(s,e,t,n,i,r){let a=new qa,o=new _d,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(b){return l.add(b),b===0?"uv":`uv${b}`}function p(b,M,E,C,F,G){let k=C.fog,V=F.geometry,$=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?C.environment:null,A=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap,T=e.get(b.envMap||$,A),I=u[b.type],N=n.precision;b.precision!==null&&(N=n.getMaxPrecision(b.precision),N!==b.precision&&dt("WebGLProgram.getParameters:",b.precision,"not supported, using",N,"instead."));let X=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,K=X!==void 0?X.length:0,te=0;V.morphAttributes.position!==void 0&&(te=1),V.morphAttributes.normal!==void 0&&(te=2),V.morphAttributes.color!==void 0&&(te=3);let we,B,ne,U;if(I){let Ge=Xi[I];we=Ge.vertexShader,B=Ge.fragmentShader}else{we=b.vertexShader,B=b.fragmentShader;let Ge=o.getVertexShaderStage(b),bt=o.getFragmentShaderStage(b);o.update(b,Ge,bt),ne=Ge.id,U=bt.id}let Y=s.getRenderTarget(),J=s.state.buffers.depth.getReversed(),re=F.isInstancedMesh===!0,ae=F.isBatchedMesh===!0,oe=!!b.map,pe=!!b.matcap,_e=!!T,se=_e&&T.isPMREMTexture===!0,Me=!!b.aoMap,Te=!!b.lightMap,Ne=!!b.bumpMap&&b.wireframe===!1,Ce=!!b.normalMap,lt=!!b.displacementMap,Xe=!!b.emissiveMap,pt=!!b.metalnessMap,Mt=!!b.roughnessMap,Ke=b.anisotropy>0,q=b.clearcoat>0,Xt=b.diffuseRoughness>0,xt=b.dispersion>0,Ut=b.retroreflectivity>0,Ie=b.iridescence>0,Jt=b.sheen>0,Je=b.transmission>0,nt=Ke&&!!b.anisotropyMap,D=q&&!!b.clearcoatMap,R=q&&!!b.clearcoatNormalMap,Q=q&&!!b.clearcoatRoughnessMap,xe=Xt&&!!b.diffuseRoughnessMap,de=Ie&&!!b.iridescenceMap,Pe=Ie&&!!b.iridescenceThicknessMap,Ue=Jt&&!!b.sheenColorMap,ce=Jt&&!!b.sheenRoughnessMap,he=!!b.specularMap,De=!!b.specularColorMap,Ye=!!b.specularIntensityMap,W=Je&&!!b.transmissionMap,le=Je&&!!b.thicknessMap,ye=!!b.gradientMap,Re=!!b.alphaMap,Ae=b.alphaTest>0,Fe=!!b.alphaHash,ct=!!b.extensions,Se=Gi;b.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(Se=s.toneMapping);let ut=se?T.isCompressedCubeTexture?T.image[0].mipmaps:T.mipmaps:null,et={shaderID:I,shaderType:b.type,shaderName:b.name,vertexShader:we,fragmentShader:B,defines:b.defines,customVertexShaderID:ne,customFragmentShaderID:U,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:N,batching:ae,batchingColor:ae&&F._colorsTexture!==null,instancing:re,instancingColor:re&&F.instanceColor!==null,instancingMorph:re&&F.morphTexture!==null,outputColorSpace:Y===null?s.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:zt.workingColorSpace,alphaToCoverage:!!b.alphaToCoverage,map:oe,matcap:pe,envMap:_e,envMapMode:_e&&T.mapping,envMapPMREM:se,envMapMaxLod:se?ut.length-1:null,envMapSize:se?ut[0].width:null,aoMap:Me,lightMap:Te,bumpMap:Ne,normalMap:Ce,displacementMap:lt,emissiveMap:Xe,normalMapObjectSpace:Ce&&b.normalMapType===xp,normalMapTangentSpace:Ce&&b.normalMapType===Lo,packedNormalMap:Ce&&b.normalMapType===Lo&&g1(b.normalMap.format),metalnessMap:pt,roughnessMap:Mt,anisotropy:Ke,anisotropyMap:nt,clearcoat:q,clearcoatMap:D,clearcoatNormalMap:R,clearcoatRoughnessMap:Q,diffuseRoughness:Xt,diffuseRoughnessMap:xe,dispersion:xt,retroreflection:Ut,iridescence:Ie,iridescenceMap:de,iridescenceThicknessMap:Pe,sheen:Jt,sheenColorMap:Ue,sheenRoughnessMap:ce,specularMap:he,specularColorMap:De,specularIntensityMap:Ye,transmission:Je,transmissionMap:W,thicknessMap:le,gradientMap:ye,opaque:b.transparent===!1&&b.blending===na&&b.alphaToCoverage===!1,alphaMap:Re,alphaTest:Ae,alphaHash:Fe,combine:b.combine,mapUv:oe&&f(b.map.channel),aoMapUv:Me&&f(b.aoMap.channel),lightMapUv:Te&&f(b.lightMap.channel),bumpMapUv:Ne&&f(b.bumpMap.channel),normalMapUv:Ce&&f(b.normalMap.channel),displacementMapUv:lt&&f(b.displacementMap.channel),emissiveMapUv:Xe&&f(b.emissiveMap.channel),metalnessMapUv:pt&&f(b.metalnessMap.channel),roughnessMapUv:Mt&&f(b.roughnessMap.channel),anisotropyMapUv:nt&&f(b.anisotropyMap.channel),clearcoatMapUv:D&&f(b.clearcoatMap.channel),clearcoatNormalMapUv:R&&f(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Q&&f(b.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:xe&&f(b.diffuseRoughnessMap.channel),iridescenceMapUv:de&&f(b.iridescenceMap.channel),iridescenceThicknessMapUv:Pe&&f(b.iridescenceThicknessMap.channel),sheenColorMapUv:Ue&&f(b.sheenColorMap.channel),sheenRoughnessMapUv:ce&&f(b.sheenRoughnessMap.channel),specularMapUv:he&&f(b.specularMap.channel),specularColorMapUv:De&&f(b.specularColorMap.channel),specularIntensityMapUv:Ye&&f(b.specularIntensityMap.channel),transmissionMapUv:W&&f(b.transmissionMap.channel),thicknessMapUv:le&&f(b.thicknessMap.channel),alphaMapUv:Re&&f(b.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(Ce||Ke),vertexNormals:!!V.attributes.normal,vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!V.attributes.uv&&(oe||Re),fog:!!k,useFog:b.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:b.wireframe===!1&&(b.flatShading===!0||V.attributes.normal===void 0&&Ce===!1&&(b.isMeshLambertMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isMeshPhysicalMaterial)),sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:J,skinning:F.isSkinnedMesh===!0,hasPositionAttribute:V.attributes.position!==void 0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:K,morphTextureStride:te,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:G.filter(Ge=>Ge.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:b.dithering,shadowMapEnabled:s.shadowMap.enabled&&E.length>0,shadowMapType:s.shadowMap.type,toneMapping:Se,decodeVideoTexture:oe&&b.map.isVideoTexture===!0&&zt.getTransfer(b.map.colorSpace)===Ft,decodeVideoTextureEmissive:Xe&&b.emissiveMap.isVideoTexture===!0&&zt.getTransfer(b.emissiveMap.colorSpace)===Ft,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Ht,flipSided:b.side===Mn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:ct&&b.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ct&&b.extensions.multiDraw===!0||ae)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return et.vertexUv1s=l.has(1),et.vertexUv2s=l.has(2),et.vertexUv3s=l.has(3),l.clear(),et}function x(b){let M=[];if(b.shaderID?M.push(b.shaderID):(M.push(b.customVertexShaderID),M.push(b.customFragmentShaderID)),b.defines!==void 0)for(let E in b.defines)M.push(E),M.push(b.defines[E]);return b.isRawShaderMaterial===!1&&(m(M,b),g(M,b)),M.push(b.customProgramCacheKey),M.join()}function m(b,M){b.push(M.precision),b.push(M.outputColorSpace),b.push(M.envMapMode),b.push(M.envMapPMREM),b.push(M.envMapMaxLod),b.push(M.envMapSize),b.push(M.mapUv),b.push(M.alphaMapUv),b.push(M.lightMapUv),b.push(M.aoMapUv),b.push(M.bumpMapUv),b.push(M.normalMapUv),b.push(M.displacementMapUv),b.push(M.emissiveMapUv),b.push(M.metalnessMapUv),b.push(M.roughnessMapUv),b.push(M.anisotropyMapUv),b.push(M.clearcoatMapUv),b.push(M.clearcoatNormalMapUv),b.push(M.clearcoatRoughnessMapUv),b.push(M.diffuseRoughnessMapUv),b.push(M.iridescenceMapUv),b.push(M.iridescenceThicknessMapUv),b.push(M.sheenColorMapUv),b.push(M.sheenRoughnessMapUv),b.push(M.specularMapUv),b.push(M.specularColorMapUv),b.push(M.specularIntensityMapUv),b.push(M.transmissionMapUv),b.push(M.thicknessMapUv),b.push(M.combine),b.push(M.fogExp2),b.push(M.sizeAttenuation),b.push(M.morphTargetsCount),b.push(M.numSunLights),b.push(M.numDirLights),b.push(M.numPointLights),b.push(M.numSpotLights),b.push(M.numSpotLightMaps),b.push(M.numHemiLights),b.push(M.numRectAreaLights),b.push(M.numSunLightShadows),b.push(M.numDirLightShadows),b.push(M.numPointLightShadows),b.push(M.numSpotLightShadows),b.push(M.numSpotLightShadowsWithMaps),b.push(M.numLightProbeGrids),b.push(M.shadowMapType),b.push(M.toneMapping),b.push(M.numClippingPlanes),b.push(M.numClipIntersection),b.push(M.depthPacking)}function g(b,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),b.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),b.push(a.mask)}function v(b){let M=u[b.type],E;if(M){let C=Xi[M];E=fs.clone(C.uniforms)}else E=b.uniforms;return E}function y(b,M){let E=h.get(M);return E!==void 0?++E.usedTimes:(E=new p1(s,M,b,i),c.push(E),h.set(M,E)),E}function _(b){if(--b.usedTimes===0){let M=c.indexOf(b);c[M]=c[c.length-1],c.pop(),h.delete(b.cacheKey),b.destroy()}}function S(b){o.remove(b)}function w(){o.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:v,acquireProgram:y,releaseProgram:_,releaseShaderCache:S,programs:c,dispose:w}}function b1(){let s=new WeakMap;function e(a){return s.has(a)}function t(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function v1(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.materialVariant!==e.materialVariant?s.materialVariant-e.materialVariant:s.z!==e.z?s.z-e.z:s.id-e.id}function Qp(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function em(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,p,x,m,g){let v=s[e];return v===void 0?(v={id:u.id,object:u,geometry:f,material:p,materialVariant:a(u),groupOrder:x,renderOrder:u.renderOrder,z:m,group:g},s[e]=v):(v.id=u.id,v.object=u,v.geometry=f,v.material=p,v.materialVariant=a(u),v.groupOrder=x,v.renderOrder=u.renderOrder,v.z=m,v.group=g),e++,v}function l(u,f,p,x,m,g,v){v.reversedDepth===!0&&(m=-m);let y=o(u,f,p,x,m,g);p.transmission>0?n.push(y):p.transparent===!0?i.push(y):t.push(y)}function c(u,f,p,x,m,g){let v=o(u,f,p,x,m,g);p.transmission>0?n.unshift(v):p.transparent===!0?i.unshift(v):t.unshift(v)}function h(u,f){t.length>1&&t.sort(u||v1),n.length>1&&n.sort(f||Qp),i.length>1&&i.sort(f||Qp)}function d(){for(let u=e,f=s.length;u<f;u++){let p=s[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:l,unshift:c,finish:d,sort:h}}function y1(){let s=new WeakMap;function e(n,i){let r=s.get(n),a;return r===void 0?(a=new em,s.set(n,[a])):i>=r.length?(a=new em,r.push(a)):a=r[i],a}function t(){s=new WeakMap}return{get:e,dispose:t}}function M1(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new O,color:new Le};break;case"SpotLight":t={position:new O,direction:new O,color:new Le,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new O,color:new Le,distance:0,decay:0};break;case"HemisphereLight":t={direction:new O,skyColor:new Le,groundColor:new Le};break;case"RectAreaLight":t={color:new Le,position:new O,halfWidth:new O,halfHeight:new O};break}return s[e.id]=t,t}}}function _1(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var S1=0;function w1(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function T1(s){let e=new M1,t=_1(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new O,r=new _t,a=new _t;function o(c){let h=0,d=0,u=0,f=0,p=0,x=0,m=0,g=0,v=0,y=0,_=0,S=0,w=0,b=0,M=0,E=0;c.sort(w1);for(let F=0,G=c.length;F<G;F++){let k=c[F],V=k.color,$=k.intensity,A=k.distance,T=null;if(k.shadow&&k.shadow.map&&(k.shadow.map.texture.format===Is?T=k.shadow.map.texture:T=k.shadow.map.depthTexture||k.shadow.map.texture),k.isAmbientLight)h+=V.r*$,d+=V.g*$,u+=V.b*$;else if(k.isSunLight){let I=e.get(k);if(I.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){let N=k.shadow,X=t.get(k);X.shadowIntensity=N.intensity,X.shadowBias=N.bias,X.shadowNormalBias=N.normalBias,X.shadowRadius=N.radius,X.shadowMapSize.copy(N.mapSize).multiply(N.getFrameExtents()),n.sunShadow[p]=X,n.sunShadowMap[p]=T;let K=N.getViewportCount();for(let te=0;te<K;te++)n.sunShadowMatrix[x+te]=N.getMatrix(te),n.sunShadowCascade[x+te]=N._cascadeData[te];x+=K,p++}n.sun[f]=I,f++}else if(k.isDirectionalLight){let I=e.get(k);if(I.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){let N=k.shadow,X=t.get(k);X.shadowIntensity=N.intensity,X.shadowBias=N.bias,X.shadowNormalBias=N.normalBias,X.shadowRadius=N.radius,X.shadowMapSize=N.mapSize,n.directionalShadow[m]=X,n.directionalShadowMap[m]=T,n.directionalShadowMatrix[m]=k.shadow.matrix,S++}n.directional[m]=I,m++}else if(k.isSpotLight){let I=e.get(k);I.position.setFromMatrixPosition(k.matrixWorld),I.color.copy(V).multiplyScalar($),I.distance=A,I.coneCos=Math.cos(k.angle),I.penumbraCos=Math.cos(k.angle*(1-k.penumbra)),I.decay=k.decay,n.spot[v]=I;let N=k.shadow;if(k.map&&(n.spotLightMap[M]=k.map,M++,N.updateMatrices(k),k.castShadow&&E++),n.spotLightMatrix[v]=N.matrix,k.castShadow){let X=t.get(k);X.shadowIntensity=N.intensity,X.shadowBias=N.bias,X.shadowNormalBias=N.normalBias,X.shadowRadius=N.radius,X.shadowMapSize=N.mapSize,n.spotShadow[v]=X,n.spotShadowMap[v]=T,b++}v++}else if(k.isRectAreaLight){let I=e.get(k);I.color.copy(V).multiplyScalar($),I.halfWidth.set(k.width*.5,0,0),I.halfHeight.set(0,k.height*.5,0),n.rectArea[y]=I,y++}else if(k.isPointLight){let I=e.get(k);if(I.color.copy(k.color).multiplyScalar(k.intensity),I.distance=k.distance,I.decay=k.decay,k.castShadow){let N=k.shadow,X=t.get(k);X.shadowIntensity=N.intensity,X.shadowBias=N.bias,X.shadowNormalBias=N.normalBias,X.shadowRadius=N.radius,X.shadowMapSize=N.mapSize,X.shadowCameraNear=N.camera.near,X.shadowCameraFar=N.camera.far,n.pointShadow[g]=X,n.pointShadowMap[g]=T,n.pointShadowMatrix[g]=k.shadow.matrix,w++}n.point[g]=I,g++}else if(k.isHemisphereLight){let I=e.get(k);I.skyColor.copy(k.color).multiplyScalar($),I.groundColor.copy(k.groundColor).multiplyScalar($),n.hemi[_]=I,_++}}y>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ve.LTC_FLOAT_1,n.rectAreaLTC2=Ve.LTC_FLOAT_2):(n.rectAreaLTC1=Ve.LTC_HALF_1,n.rectAreaLTC2=Ve.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let C=n.hash;(C.sunLength!==f||C.directionalLength!==m||C.pointLength!==g||C.spotLength!==v||C.rectAreaLength!==y||C.hemiLength!==_||C.numSunShadows!==p||C.numDirectionalShadows!==S||C.numPointShadows!==w||C.numSpotShadows!==b||C.numSpotMaps!==M)&&(n.sun.length=f,n.directional.length=m,n.spot.length=v,n.rectArea.length=y,n.point.length=g,n.hemi.length=_,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.directionalShadowMatrix.length=S,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=b,n.spotShadowMap.length=b,n.spotLightMatrix.length=b+M-E,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=E,C.sunLength=f,C.directionalLength=m,C.pointLength=g,C.spotLength=v,C.rectAreaLength=y,C.hemiLength=_,C.numSunShadows=p,C.numDirectionalShadows=S,C.numPointShadows=w,C.numSpotShadows=b,C.numSpotMaps=M,n.version=S1++)}function l(c,h){let d=0,u=0,f=0,p=0,x=0,m=0,g=h.matrixWorldInverse;for(let v=0,y=c.length;v<y;v++){let _=c[v];if(_.isSunLight){let S=n.sun[d];S.direction.setFromMatrixPosition(_.matrixWorld),S.direction.transformDirection(g),d++}else if(_.isDirectionalLight){let S=n.directional[u];S.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),S.direction.sub(i),S.direction.transformDirection(g),u++}else if(_.isSpotLight){let S=n.spot[p];S.position.setFromMatrixPosition(_.matrixWorld),S.position.applyMatrix4(g),S.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),S.direction.sub(i),S.direction.transformDirection(g),p++}else if(_.isRectAreaLight){let S=n.rectArea[x];S.position.setFromMatrixPosition(_.matrixWorld),S.position.applyMatrix4(g),a.identity(),r.copy(_.matrixWorld),r.premultiply(g),a.extractRotation(r),S.halfWidth.set(_.width*.5,0,0),S.halfHeight.set(0,_.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),x++}else if(_.isPointLight){let S=n.point[f];S.position.setFromMatrixPosition(_.matrixWorld),S.position.applyMatrix4(g),f++}else if(_.isHemisphereLight){let S=n.hemi[m];S.direction.setFromMatrixPosition(_.matrixWorld),S.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:n}}function tm(s){let e=new T1(s),t=[],n=[],i=[];function r(d){h.camera=d,t.length=0,n.length=0,i.length=0}function a(d){d.isLightProbeGrid?i.push(d):t.push(d)}function o(d){n.push(d)}function l(){e.setup(t),i.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){e.setupView(t,d)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function A1(s){let e=new WeakMap;function t(i,r=0){let a=e.get(i),o;return a===void 0?(o=new tm(s),e.set(i,[o])):r>=a.length?(o=new tm(s),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var E1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,C1=`uniform sampler2D shadow_pass;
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
}`,R1=[new O(1,0,0),new O(-1,0,0),new O(0,1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1)],z1=[new O(0,-1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1),new O(0,-1,0),new O(0,-1,0)],nm=new _t,No=new O,gd=new O;function P1(s,e,t){let n=new Ts,i=new me,r=new me,a=new $t,o=new bc,l=new vc,c={},h=t.maxTextureSize,d={[zs]:Mn,[Mn]:zs,[Ht]:Ht},u=new dn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new me},radius:{value:4}},vertexShader:E1,fragmentShader:C1}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let p=new Ot;p.setAttribute("position",new Vt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ze(p,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=lr;let g=this.type;this.render=function(w,b,M){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;this.type===Yf&&(dt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=lr);let E=s.getRenderTarget(),C=s.getActiveCubeFace(),F=s.getActiveMipmapLevel(),G=s.state;G.setBlending(cs),G.buffers.depth.getReversed()===!0?G.buffers.color.setClear(0,0,0,0):G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);let k=g!==this.type;k&&b.traverse(function(V){V.material&&(Array.isArray(V.material)?V.material.forEach($=>$.needsUpdate=!0):V.material.needsUpdate=!0)});for(let V=0,$=w.length;V<$;V++){let A=w[V],T=A.shadow;if(T===void 0){dt("WebGLShadowMap:",A,"has no shadow.");continue}if(T.autoUpdate===!1&&T.needsUpdate===!1)continue;i.copy(T.mapSize);let I=T.getFrameExtents();i.multiply(I),r.copy(T.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/I.x),i.x=r.x*I.x,T.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/I.y),i.y=r.y*I.y,T.mapSize.y=r.y));let N=s.state.buffers.depth.getReversed();if(T.camera._reversedDepth=N,T.map===null||k===!0){if(T.map!==null&&(T.map.depthTexture!==null&&(T.map.depthTexture.dispose(),T.map.depthTexture=null),T.map.dispose()),this.type===ta){if(A.isPointLight){dt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}T.map=new un(i.x,i.y,{format:Is,type:bn,minFilter:Rn,magFilter:Rn,generateMipmaps:!1}),T.map.texture.name=A.name+".shadowMap",T.map.depthTexture=new yi(i.x,i.y,Pn),T.map.depthTexture.name=A.name+".shadowMapDepth",T.map.depthTexture.format=Ni,T.map.depthTexture.compareFunction=null,T.map.depthTexture.minFilter=on,T.map.depthTexture.magFilter=on}else A.isPointLight?(T.map=new ko(i.x),T.map.depthTexture=new Ja(i.x,Mi)):(T.map=new un(i.x,i.y),T.map.depthTexture=new yi(i.x,i.y,Mi)),T.map.depthTexture.name=A.name+".shadowMap",T.map.depthTexture.format=Ni,this.type===lr?(T.map.depthTexture.compareFunction=N?id:nd,T.map.depthTexture.minFilter=Rn,T.map.depthTexture.magFilter=Rn):(T.map.depthTexture.compareFunction=null,T.map.depthTexture.minFilter=on,T.map.depthTexture.magFilter=on);T.camera.updateProjectionMatrix()}T.map.isWebGLCubeRenderTarget!==!0&&(T.map.width!==i.x||T.map.height!==i.y)&&T.map.setSize(i.x,i.y);let X=T.map.isWebGLCubeRenderTarget?6:T.getViewportCount();A.isPointLight!==!0&&T.updateMatrices(A,M);let K=(T.camera.layers.mask&4294967294)!==0?T.camera.layers:M.layers;for(let te=0;te<X;te++){let we=T.getCamera(te);if(A.isPointLight){let B=T.camera,ne=T.matrix,U=A.distance||B.far;U!==B.far&&(B.far=U,B.updateProjectionMatrix()),No.setFromMatrixPosition(A.matrixWorld),B.position.copy(No),gd.copy(B.position),gd.add(R1[te]),B.up.copy(z1[te]),B.lookAt(gd),B.updateMatrixWorld(),ne.makeTranslation(-No.x,-No.y,-No.z),nm.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),T._frustum.setFromProjectionMatrix(nm,B.coordinateSystem,B.reversedDepth)}if(T.map.isWebGLCubeRenderTarget)s.setRenderTarget(T.map,te),s.clear();else{te===0&&(s.setRenderTarget(T.map),s.clear());let B=T.getViewport(te);a.set(r.x*B.x,r.y*B.y,r.x*B.z,r.y*B.w),G.viewport(a)}n=T.getFrustum(te),_(b,M,we,A,K,this.type)}T.isPointLightShadow!==!0&&this.type===ta&&v(T,M),T.needsUpdate=!1}g=this.type,m.needsUpdate=!1,s.setRenderTarget(E,C,F)};function v(w,b){let M=e.update(x);u.defines.VSM_SAMPLES!==w.blurSamples&&(u.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null?w.mapPass=new un(i.x,i.y,{format:Is,type:bn}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),u.uniforms.shadow_pass.value=w.map.depthTexture,u.uniforms.resolution.value.set(w.map.width,w.map.height),u.uniforms.radius.value=w.radius,s.setRenderTarget(w.mapPass),s.clear(),s.renderBufferDirect(b,null,M,u,x,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,s.setRenderTarget(w.map),s.clear(),s.renderBufferDirect(b,null,M,f,x,null)}function y(w,b,M,E){let C=null,F=M.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(F!==void 0)C=F;else if(C=M.isPointLight===!0?l:o,s.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0||b.alphaToCoverage===!0){let G=C.uuid,k=b.uuid,V=c[G];V===void 0&&(V={},c[G]=V);let $=V[k];$===void 0&&($=C.clone(),V[k]=$,b.addEventListener("dispose",S)),C=$}if(C.visible=b.visible,C.wireframe=b.wireframe,E===ta?C.side=b.shadowSide!==null?b.shadowSide:b.side:C.side=b.shadowSide!==null?b.shadowSide:d[b.side],C.alphaMap=b.alphaMap,C.alphaTest=b.alphaToCoverage===!0?.5:b.alphaTest,C.map=b.map,C.clipShadows=b.clipShadows,C.clippingPlanes=b.clippingPlanes,C.clipIntersection=b.clipIntersection,C.displacementMap=b.displacementMap,C.displacementScale=b.displacementScale,C.displacementBias=b.displacementBias,C.wireframeLinewidth=b.wireframeLinewidth,C.linewidth=b.linewidth,M.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let G=s.properties.get(C);G.light=M}return C}function _(w,b,M,E,C,F){if(w.visible===!1)return;if(w.layers.test(C)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&F===ta)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,w.matrixWorld);let V=e.update(w),$=w.material;if(Array.isArray($)){let A=V.groups;for(let T=0,I=A.length;T<I;T++){let N=A[T],X=$[N.materialIndex];if(X&&X.visible){let K=y(w,X,E,F);w.onBeforeShadow(s,w,b,M,V,K,N),s.renderBufferDirect(M,null,V,K,w,N),w.onAfterShadow(s,w,b,M,V,K,N)}}}else if($.visible){let A=y(w,$,E,F);w.onBeforeShadow(s,w,b,M,V,A,null),s.renderBufferDirect(M,null,V,A,w,null),w.onAfterShadow(s,w,b,M,V,A,null)}}let k=w.children;for(let V=0,$=k.length;V<$;V++)_(k[V],b,M,E,C,F)}function S(w){w.target.removeEventListener("dispose",S);for(let M in c){let E=c[M],C=w.target.uuid;C in E&&(E[C].dispose(),delete E[C])}}}function I1(s,e){function t(){let W=!1,le=new $t,ye=null,Re=new $t(0,0,0,0);return{setMask:function(Ae){ye!==Ae&&!W&&(s.colorMask(Ae,Ae,Ae,Ae),ye=Ae)},setLocked:function(Ae){W=Ae},setClear:function(Ae,Fe,ct,Se,ut){ut===!0&&(Ae*=Se,Fe*=Se,ct*=Se),le.set(Ae,Fe,ct,Se),Re.equals(le)===!1&&(s.clearColor(Ae,Fe,ct,Se),Re.copy(le))},reset:function(){W=!1,ye=null,Re.set(-1,0,0,0)}}}function n(){let W=!1,le=!1,ye=null,Re=null,Ae=null;return{setReversed:function(Fe){if(le!==Fe){let ct=e.get("EXT_clip_control");Fe?ct.clipControlEXT(ct.LOWER_LEFT_EXT,ct.ZERO_TO_ONE_EXT):ct.clipControlEXT(ct.LOWER_LEFT_EXT,ct.NEGATIVE_ONE_TO_ONE_EXT),le=Fe;let Se=Ae;Ae=null,this.setClear(Se)}},getReversed:function(){return le},setTest:function(Fe){Fe?J(s.DEPTH_TEST):re(s.DEPTH_TEST)},setMask:function(Fe){ye!==Fe&&!W&&(s.depthMask(Fe),ye=Fe)},setFunc:function(Fe){if(le&&(Fe=Ep[Fe]),Re!==Fe){switch(Fe){case Ql:s.depthFunc(s.NEVER);break;case ec:s.depthFunc(s.ALWAYS);break;case tc:s.depthFunc(s.LESS);break;case Gr:s.depthFunc(s.LEQUAL);break;case nc:s.depthFunc(s.EQUAL);break;case ic:s.depthFunc(s.GEQUAL);break;case sc:s.depthFunc(s.GREATER);break;case rc:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Re=Fe}},setLocked:function(Fe){W=Fe},setClear:function(Fe){Ae!==Fe&&(Ae=Fe,le&&(Fe=1-Fe),s.clearDepth(Fe))},reset:function(){W=!1,ye=null,Re=null,Ae=null,le=!1}}}function i(){let W=!1,le=null,ye=null,Re=null,Ae=null,Fe=null,ct=null,Se=null,ut=null;return{setTest:function(et){W||(et?J(s.STENCIL_TEST):re(s.STENCIL_TEST))},setMask:function(et){le!==et&&!W&&(s.stencilMask(et),le=et)},setFunc:function(et,Ge,bt){(ye!==et||Re!==Ge||Ae!==bt)&&(s.stencilFunc(et,Ge,bt),ye=et,Re=Ge,Ae=bt)},setOp:function(et,Ge,bt){(Fe!==et||ct!==Ge||Se!==bt)&&(s.stencilOp(et,Ge,bt),Fe=et,ct=Ge,Se=bt)},setLocked:function(et){W=et},setClear:function(et){ut!==et&&(s.clearStencil(et),ut=et)},reset:function(){W=!1,le=null,ye=null,Re=null,Ae=null,Fe=null,ct=null,Se=null,ut=null}}}let r=new t,a=new n,o=new i,l={},c=new WeakMap,h={},d={},u={},f=new WeakMap,p=[],x=null,m=!1,g=null,v=null,y=null,_=null,S=null,w=null,b=null,M=new Le(0,0,0),E=0,C=!1,F=null,G=null,k=null,V=null,$=null,A=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),T=!1,I=0,N=s.getParameter(s.VERSION);N.indexOf("WebGL")!==-1?(I=parseFloat(/^WebGL (\d)/.exec(N)[1]),T=I>=1):N.indexOf("OpenGL ES")!==-1&&(I=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),T=I>=2);let X=null,K={},te=s.getParameter(s.SCISSOR_BOX),we=s.getParameter(s.VIEWPORT),B=new $t().fromArray(te),ne=new $t().fromArray(we);function U(W,le,ye,Re){let Ae=new Uint8Array(4),Fe=s.createTexture();s.bindTexture(W,Fe),s.texParameteri(W,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(W,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let ct=0;ct<ye;ct++)W===s.TEXTURE_3D||W===s.TEXTURE_2D_ARRAY?s.texImage3D(le,0,s.RGBA,1,1,Re,0,s.RGBA,s.UNSIGNED_BYTE,Ae):s.texImage2D(le+ct,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Ae);return Fe}let Y={};Y[s.TEXTURE_2D]=U(s.TEXTURE_2D,s.TEXTURE_2D,1),Y[s.TEXTURE_CUBE_MAP]=U(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[s.TEXTURE_2D_ARRAY]=U(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Y[s.TEXTURE_3D]=U(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),J(s.DEPTH_TEST),a.setFunc(Gr),Ce(!1),lt(Wu),J(s.CULL_FACE),Te(cs);function J(W){h[W]!==!0&&(s.enable(W),h[W]=!0)}function re(W){h[W]!==!1&&(s.disable(W),h[W]=!1)}function ae(W,le){return W===s.FRAMEBUFFER?u[s.DRAW_FRAMEBUFFER]===le&&u[s.READ_FRAMEBUFFER]===le?!1:(s.bindFramebuffer(s.FRAMEBUFFER,le),u[s.DRAW_FRAMEBUFFER]=le,u[s.READ_FRAMEBUFFER]=le,!0):u[W]===le?!1:(s.bindFramebuffer(W,le),u[W]=le,!0)}function oe(W){return W===s.FRAMEBUFFER&&(W=s.DRAW_FRAMEBUFFER),u[W]||null}function pe(W,le){let ye=p,Re=!1;if(W){ye=f.get(le),ye===void 0&&(ye=[],f.set(le,ye));let Ae=W.textures;if(ye.length!==Ae.length||ye[0]!==s.COLOR_ATTACHMENT0){for(let Fe=0,ct=Ae.length;Fe<ct;Fe++)ye[Fe]=s.COLOR_ATTACHMENT0+Fe;ye.length=Ae.length,Re=!0}}else ye[0]!==s.BACK&&(ye[0]=s.BACK,Re=!0);Re&&s.drawBuffers(ye)}function _e(W){return x!==W?(s.useProgram(W),x=W,!0):!1}let se={[cr]:s.FUNC_ADD,[Jf]:s.FUNC_SUBTRACT,[Kf]:s.FUNC_REVERSE_SUBTRACT};se[jf]=s.MIN,se[Qf]=s.MAX;let Me={[ep]:s.ZERO,[tp]:s.ONE,[np]:s.SRC_COLOR,[$u]:s.SRC_ALPHA,[lp]:s.SRC_ALPHA_SATURATE,[ap]:s.DST_COLOR,[sp]:s.DST_ALPHA,[ip]:s.ONE_MINUS_SRC_COLOR,[Yu]:s.ONE_MINUS_SRC_ALPHA,[op]:s.ONE_MINUS_DST_COLOR,[rp]:s.ONE_MINUS_DST_ALPHA,[cp]:s.CONSTANT_COLOR,[hp]:s.ONE_MINUS_CONSTANT_COLOR,[up]:s.CONSTANT_ALPHA,[dp]:s.ONE_MINUS_CONSTANT_ALPHA};function Te(W,le,ye,Re,Ae,Fe,ct,Se,ut,et){if(W===cs){m===!0&&(re(s.BLEND),m=!1);return}if(m===!1&&(J(s.BLEND),m=!0),W!==Zf){if(W!==g||et!==C){if((v!==cr||S!==cr)&&(s.blendEquation(s.FUNC_ADD),v=cr,S=cr),et)switch(W){case na:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Dt:s.blendFunc(s.ONE,s.ONE);break;case Xu:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case qu:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:ht("WebGLState: Invalid blending: ",W);break}else switch(W){case na:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Dt:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Xu:ht("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case qu:ht("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ht("WebGLState: Invalid blending: ",W);break}y=null,_=null,w=null,b=null,M.set(0,0,0),E=0,g=W,C=et}return}Ae=Ae||le,Fe=Fe||ye,ct=ct||Re,(le!==v||Ae!==S)&&(s.blendEquationSeparate(se[le],se[Ae]),v=le,S=Ae),(ye!==y||Re!==_||Fe!==w||ct!==b)&&(s.blendFuncSeparate(Me[ye],Me[Re],Me[Fe],Me[ct]),y=ye,_=Re,w=Fe,b=ct),(Se.equals(M)===!1||ut!==E)&&(s.blendColor(Se.r,Se.g,Se.b,ut),M.copy(Se),E=ut),g=W,C=!1}function Ne(W,le){W.side===Ht?re(s.CULL_FACE):J(s.CULL_FACE);let ye=W.side===Mn;le&&(ye=!ye),Ce(ye),W.blending===na&&W.transparent===!1?Te(cs):Te(W.blending,W.blendEquation,W.blendSrc,W.blendDst,W.blendEquationAlpha,W.blendSrcAlpha,W.blendDstAlpha,W.blendColor,W.blendAlpha,W.premultipliedAlpha),a.setFunc(W.depthFunc),a.setTest(W.depthTest),a.setMask(W.depthWrite),r.setMask(W.colorWrite);let Re=W.stencilWrite;o.setTest(Re),Re&&(o.setMask(W.stencilWriteMask),o.setFunc(W.stencilFunc,W.stencilRef,W.stencilFuncMask),o.setOp(W.stencilFail,W.stencilZFail,W.stencilZPass)),pt(W.polygonOffset,W.polygonOffsetFactor,W.polygonOffsetUnits),W.alphaToCoverage===!0?J(s.SAMPLE_ALPHA_TO_COVERAGE):re(s.SAMPLE_ALPHA_TO_COVERAGE)}function Ce(W){F!==W&&(W?s.frontFace(s.CW):s.frontFace(s.CCW),F=W)}function lt(W){W!==qf?(J(s.CULL_FACE),W!==G&&(W===Wu?s.cullFace(s.BACK):W===$f?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):re(s.CULL_FACE),G=W}function Xe(W){W!==k&&(T&&s.lineWidth(W),k=W)}function pt(W,le,ye){W?(J(s.POLYGON_OFFSET_FILL),(V!==le||$!==ye)&&(V=le,$=ye,a.getReversed()&&(le=-le,ye=-ye),s.polygonOffset(le,ye))):re(s.POLYGON_OFFSET_FILL)}function Mt(W){W?J(s.SCISSOR_TEST):re(s.SCISSOR_TEST)}function Ke(W){W===void 0&&(W=s.TEXTURE0+A-1),X!==W&&(s.activeTexture(W),X=W)}function q(W,le,ye){ye===void 0&&(X===null?ye=s.TEXTURE0+A-1:ye=X);let Re=K[ye];Re===void 0&&(Re={type:void 0,texture:void 0},K[ye]=Re),(Re.type!==W||Re.texture!==le)&&(X!==ye&&(s.activeTexture(ye),X=ye),s.bindTexture(W,le||Y[W]),Re.type=W,Re.texture=le)}function Xt(){let W=K[X];W!==void 0&&W.type!==void 0&&(s.bindTexture(W.type,null),W.type=void 0,W.texture=void 0)}function xt(){try{s.compressedTexImage2D(...arguments)}catch(W){ht("WebGLState:",W)}}function Ut(){try{s.compressedTexImage3D(...arguments)}catch(W){ht("WebGLState:",W)}}function Ie(){try{s.texSubImage2D(...arguments)}catch(W){ht("WebGLState:",W)}}function Jt(){try{s.texSubImage3D(...arguments)}catch(W){ht("WebGLState:",W)}}function Je(){try{s.compressedTexSubImage2D(...arguments)}catch(W){ht("WebGLState:",W)}}function nt(){try{s.compressedTexSubImage3D(...arguments)}catch(W){ht("WebGLState:",W)}}function D(){try{s.texStorage2D(...arguments)}catch(W){ht("WebGLState:",W)}}function R(){try{s.texStorage3D(...arguments)}catch(W){ht("WebGLState:",W)}}function Q(){try{s.texImage2D(...arguments)}catch(W){ht("WebGLState:",W)}}function xe(){try{s.texImage3D(...arguments)}catch(W){ht("WebGLState:",W)}}function de(W){return d[W]!==void 0?d[W]:s.getParameter(W)}function Pe(W,le){d[W]!==le&&(s.pixelStorei(W,le),d[W]=le)}function Ue(W){B.equals(W)===!1&&(s.scissor(W.x,W.y,W.z,W.w),B.copy(W))}function ce(W){ne.equals(W)===!1&&(s.viewport(W.x,W.y,W.z,W.w),ne.copy(W))}function he(W,le){let ye=c.get(le);ye===void 0&&(ye=new WeakMap,c.set(le,ye));let Re=ye.get(W);Re===void 0&&(Re=s.getUniformBlockIndex(le,W.name),s.uniformBlockBinding(le,Re,Re),ye.set(W,Re))}function De(W,le,ye){let Ae=c.get(le).get(W);l[Ae]!==ye&&(s.bindBufferBase(s.UNIFORM_BUFFER,Ae,ye),l[Ae]=ye)}function Ye(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},d={},X=null,K={},u={},l={},f=new WeakMap,p=[],x=null,m=!1,g=null,v=null,y=null,_=null,S=null,w=null,b=null,M=new Le(0,0,0),E=0,C=!1,F=null,G=null,k=null,V=null,$=null,B.set(0,0,s.canvas.width,s.canvas.height),ne.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:J,disable:re,bindFramebuffer:ae,getBoundFramebuffer:oe,drawBuffers:pe,useProgram:_e,setBlending:Te,setMaterial:Ne,setFlipSided:Ce,setCullFace:lt,setLineWidth:Xe,setPolygonOffset:pt,setScissorTest:Mt,activeTexture:Ke,bindTexture:q,unbindTexture:Xt,compressedTexImage2D:xt,compressedTexImage3D:Ut,texImage2D:Q,texImage3D:xe,pixelStorei:Pe,getParameter:de,updateUBOMapping:he,uniformBlockBinding:De,texStorage2D:D,texStorage3D:R,texSubImage2D:Ie,texSubImage3D:Jt,compressedTexSubImage2D:Je,compressedTexSubImage3D:nt,scissor:Ue,viewport:ce,reset:Ye}}function L1(s,e,t,n,i,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new me,h=new WeakMap,d=new Set,u,f=new WeakMap,p=new Set,x=new FinalizationRegistry(D=>p.delete(D)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(D,R){return m?new OffscreenCanvas(D,R):Ha("canvas")}function v(D,R,Q){let xe=1,de=nt(D);if((de.width>Q||de.height>Q)&&(xe=Q/Math.max(de.width,de.height)),xe<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let Pe=Math.floor(xe*de.width),Ue=Math.floor(xe*de.height);u===void 0&&(u=g(Pe,Ue));let ce=R?g(Pe,Ue):u;return ce.width=Pe,ce.height=Ue,ce.getContext("2d").drawImage(D,0,0,Pe,Ue),dt("WebGLRenderer: Texture has been resized from ("+de.width+"x"+de.height+") to ("+Pe+"x"+Ue+")."),ce}else return"data"in D&&dt("WebGLRenderer: Image in DataTexture is too big ("+de.width+"x"+de.height+")."),D;return D}function y(D){return D.type===Pn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:D.generateMipmaps}function _(D){s.generateMipmap(D)}function S(D){return D.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?s.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function w(D,R,Q,xe,de,Pe=!1){if(D!==null){if(s[D]!==void 0)return s[D];dt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let Ue;xe&&(Ue=e.get("EXT_texture_norm16"),Ue||dt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ce=R;if(R===s.RED&&(Q===s.FLOAT&&(ce=s.R32F),Q===s.HALF_FLOAT&&(ce=s.R16F),Q===s.UNSIGNED_BYTE&&(ce=s.R8),Q===s.UNSIGNED_SHORT&&Ue&&(ce=Ue.R16_EXT),Q===s.SHORT&&Ue&&(ce=Ue.R16_SNORM_EXT)),R===s.RED_INTEGER&&(Q===s.UNSIGNED_BYTE&&(ce=s.R8UI),Q===s.UNSIGNED_SHORT&&(ce=s.R16UI),Q===s.UNSIGNED_INT&&(ce=s.R32UI),Q===s.BYTE&&(ce=s.R8I),Q===s.SHORT&&(ce=s.R16I),Q===s.INT&&(ce=s.R32I)),R===s.RG&&(Q===s.FLOAT&&(ce=s.RG32F),Q===s.HALF_FLOAT&&(ce=s.RG16F),Q===s.UNSIGNED_BYTE&&(ce=s.RG8),Q===s.UNSIGNED_SHORT&&Ue&&(ce=Ue.RG16_EXT),Q===s.SHORT&&Ue&&(ce=Ue.RG16_SNORM_EXT)),R===s.RG_INTEGER&&(Q===s.UNSIGNED_BYTE&&(ce=s.RG8UI),Q===s.UNSIGNED_SHORT&&(ce=s.RG16UI),Q===s.UNSIGNED_INT&&(ce=s.RG32UI),Q===s.BYTE&&(ce=s.RG8I),Q===s.SHORT&&(ce=s.RG16I),Q===s.INT&&(ce=s.RG32I)),R===s.RGB_INTEGER&&(Q===s.UNSIGNED_BYTE&&(ce=s.RGB8UI),Q===s.UNSIGNED_SHORT&&(ce=s.RGB16UI),Q===s.UNSIGNED_INT&&(ce=s.RGB32UI),Q===s.BYTE&&(ce=s.RGB8I),Q===s.SHORT&&(ce=s.RGB16I),Q===s.INT&&(ce=s.RGB32I)),R===s.RGBA_INTEGER&&(Q===s.UNSIGNED_BYTE&&(ce=s.RGBA8UI),Q===s.UNSIGNED_SHORT&&(ce=s.RGBA16UI),Q===s.UNSIGNED_INT&&(ce=s.RGBA32UI),Q===s.BYTE&&(ce=s.RGBA8I),Q===s.SHORT&&(ce=s.RGBA16I),Q===s.INT&&(ce=s.RGBA32I)),R===s.RGB&&(Q===s.UNSIGNED_SHORT&&Ue&&(ce=Ue.RGB16_EXT),Q===s.SHORT&&Ue&&(ce=Ue.RGB16_SNORM_EXT),Q===s.UNSIGNED_INT_5_9_9_9_REV&&(ce=s.RGB9_E5),Q===s.UNSIGNED_INT_10F_11F_11F_REV&&(ce=s.R11F_G11F_B10F)),R===s.RGBA){let he=Pe?Va:zt.getTransfer(de);Q===s.FLOAT&&(ce=s.RGBA32F),Q===s.HALF_FLOAT&&(ce=s.RGBA16F),Q===s.UNSIGNED_BYTE&&(ce=he===Ft?s.SRGB8_ALPHA8:s.RGBA8),Q===s.UNSIGNED_SHORT&&Ue&&(ce=Ue.RGBA16_EXT),Q===s.SHORT&&Ue&&(ce=Ue.RGBA16_SNORM_EXT),Q===s.UNSIGNED_SHORT_4_4_4_4&&(ce=s.RGBA4),Q===s.UNSIGNED_SHORT_5_5_5_1&&(ce=s.RGB5_A1)}return(ce===s.R16F||ce===s.R32F||ce===s.RG16F||ce===s.RG32F||ce===s.RGBA16F||ce===s.RGBA32F)&&e.get("EXT_color_buffer_float"),ce}function b(D,R){let Q;return D?R===null||R===Mi||R===ur?Q=s.DEPTH24_STENCIL8:R===Pn?Q=s.DEPTH32F_STENCIL8:R===ia&&(Q=s.DEPTH24_STENCIL8,dt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===Mi||R===ur?Q=s.DEPTH_COMPONENT24:R===Pn?Q=s.DEPTH_COMPONENT32F:R===ia&&(Q=s.DEPTH_COMPONENT16),Q}function M(D,R){return y(D)===!0||D.isFramebufferTexture&&D.minFilter!==on&&D.minFilter!==Rn?Math.log2(Math.max(R.width,R.height))+1:D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?R.mipmaps.length:1}function E(D){let R=new WeakRef(D);n.get(D).__ref=R,p.add(R),x.register(D,R,R)}function C(D){let R=n.get(D).__ref;R!==void 0&&(p.delete(R),x.unregister(R))}function F(D){k(D.target)}function G(D){V(D.target)}function k(D){D.removeEventListener("dispose",F),C(D),A(D),D.isVideoTexture&&h.delete(D),D.isHTMLTexture&&d.delete(D)}function V(D){D.removeEventListener("dispose",G),C(D),I(D)}function $(){for(let D of p){let R=D.deref();R!==void 0&&(R.isRenderTarget===!0?V(R):k(R))}p.clear(),d.clear()}function A(D){let R=n.get(D);if(R.__webglInit===void 0)return;let Q=D.source,xe=f.get(Q);if(xe){let de=xe[R.__cacheKey];de.usedTimes--,de.usedTimes===0&&T(D),Object.keys(xe).length===0&&f.delete(Q)}n.remove(D)}function T(D){let R=n.get(D);s.deleteTexture(R.__webglTexture);let Q=D.source,xe=f.get(Q);delete xe[R.__cacheKey],a.memory.textures--}function I(D){let R=n.get(D);R.__depthDisposeCallback&&R.__depthDisposeCallback();let Q=D.depthTexture;if(Q&&Q.renderTarget===D&&k(Q),D.isWebGLCubeRenderTarget)for(let de=0;de<6;de++){if(Array.isArray(R.__webglFramebuffer[de]))for(let Pe=0;Pe<R.__webglFramebuffer[de].length;Pe++)s.deleteFramebuffer(R.__webglFramebuffer[de][Pe]);else s.deleteFramebuffer(R.__webglFramebuffer[de]);R.__webglDepthbuffer&&s.deleteRenderbuffer(R.__webglDepthbuffer[de])}else{if(Array.isArray(R.__webglFramebuffer))for(let de=0;de<R.__webglFramebuffer.length;de++)s.deleteFramebuffer(R.__webglFramebuffer[de]);else s.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&s.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&s.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let de=0;de<R.__webglColorRenderbuffer.length;de++)R.__webglColorRenderbuffer[de]&&s.deleteRenderbuffer(R.__webglColorRenderbuffer[de]);R.__webglDepthRenderbuffer&&s.deleteRenderbuffer(R.__webglDepthRenderbuffer)}let xe=D.textures;for(let de=0,Pe=xe.length;de<Pe;de++){let Ue=n.get(xe[de]);Ue.__webglTexture&&(s.deleteTexture(Ue.__webglTexture),a.memory.textures--),n.remove(xe[de])}n.remove(D)}let N=0;function X(){N=0}function K(){return N}function te(D){N=D}function we(){let D=N;return D>=i.maxTextures&&dt("WebGLTextures: Trying to use "+(D+1)+" texture units while this GPU supports only "+i.maxTextures),N+=1,D}function B(D){let R=[];return R.push(D.wrapS),R.push(D.wrapT),R.push(D.wrapR||0),R.push(D.magFilter),R.push(D.minFilter),R.push(D.anisotropy),R.push(D.internalFormat),R.push(D.format),R.push(D.type),R.push(D.generateMipmaps),R.push(D.mipmapsAutoUpdate),R.push(D.premultiplyAlpha),R.push(D.flipY),R.push(D.unpackAlignment),R.push(D.colorSpace),R.join()}function ne(D,R){let Q=n.get(D);if(D.isVideoTexture&&Jt(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&Q.__version!==D.version){let xe=D.image;if(xe===null)dt("WebGLRenderer: Texture marked for update but no image data found.");else if(xe.complete===!1)dt("WebGLRenderer: Texture marked for update but image is incomplete");else{Te(Q,D,R);return}}else D.isExternalTexture&&(Q.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,Q.__webglTexture,s.TEXTURE0+R)}function U(D,R){let Q=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&Q.__version!==D.version){Te(Q,D,R);return}else D.isExternalTexture&&(Q.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(s.TEXTURE_2D_ARRAY,Q.__webglTexture,s.TEXTURE0+R)}function Y(D,R){let Q=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&Q.__version!==D.version){Te(Q,D,R);return}t.bindTexture(s.TEXTURE_3D,Q.__webglTexture,s.TEXTURE0+R)}function J(D,R){let Q=n.get(D);if(D.version>0&&Q.__version!==D.version){Ne(Q,D,R);return}t.bindTexture(s.TEXTURE_CUBE_MAP,Q.__webglTexture,s.TEXTURE0+R)}let re={[Di]:s.REPEAT,[oi]:s.CLAMP_TO_EDGE,[ac]:s.MIRRORED_REPEAT},ae={[on]:s.NEAREST,[Ic]:s.NEAREST_MIPMAP_NEAREST,[Ao]:s.NEAREST_MIPMAP_LINEAR,[Rn]:s.LINEAR,[mp]:s.LINEAR_MIPMAP_NEAREST,[us]:s.LINEAR_MIPMAP_LINEAR},oe={[vp]:s.NEVER,[sd]:s.ALWAYS,[yp]:s.LESS,[nd]:s.LEQUAL,[Mp]:s.EQUAL,[id]:s.GEQUAL,[_p]:s.GREATER,[Sp]:s.NOTEQUAL};function pe(D,R){let Q=R.magFilter,xe=R.minFilter;if(R.type===Pn&&R.format!==Ni&&R.format!==Vi&&e.has("OES_texture_float_linear")===!1&&((Q!==on||xe!==on&&xe!==Ic)&&Li("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),Q=on,xe=xe!==on&&xe!==Rn&&R.mipmaps.length>0?Ic:on),s.texParameteri(D,s.TEXTURE_WRAP_S,re[R.wrapS]),s.texParameteri(D,s.TEXTURE_WRAP_T,re[R.wrapT]),(D===s.TEXTURE_3D||D===s.TEXTURE_2D_ARRAY)&&s.texParameteri(D,s.TEXTURE_WRAP_R,re[R.wrapR]),s.texParameteri(D,s.TEXTURE_MAG_FILTER,ae[Q]),s.texParameteri(D,s.TEXTURE_MIN_FILTER,ae[xe]),R.compareFunction&&(s.texParameteri(D,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(D,s.TEXTURE_COMPARE_FUNC,oe[R.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===on||R.minFilter!==Ao&&R.minFilter!==us||R.type===Pn&&e.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||n.get(R).__currentAnisotropy){let de=e.get("EXT_texture_filter_anisotropic");s.texParameterf(D,de.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,i.getMaxAnisotropy())),n.get(R).__currentAnisotropy=R.anisotropy}}}function _e(D,R){let Q=!1;D.__webglInit===void 0&&(D.__webglInit=!0,R.addEventListener("dispose",F),E(R));let xe=R.source,de=f.get(xe);de===void 0&&(de={},f.set(xe,de));let Pe=B(R);if(Pe!==D.__cacheKey){de[Pe]===void 0&&(de[Pe]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,Q=!0),de[Pe].usedTimes++;let Ue=de[D.__cacheKey];Ue!==void 0&&(de[D.__cacheKey].usedTimes--,Ue.usedTimes===0&&T(R)),D.__cacheKey=Pe,D.__webglTexture=de[Pe].texture}return Q}function se(D,R,Q){return Math.floor(Math.floor(D/Q)/R)}function Me(D,R,Q,xe){let Pe=D.updateRanges;if(Pe.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,R.width,R.height,Q,xe,R.data);else{Pe.sort((Ye,W)=>Ye.start-W.start);let Ue=0;for(let Ye=1;Ye<Pe.length;Ye++){let W=Pe[Ue],le=Pe[Ye],ye=W.start+W.count,Re=se(le.start,R.width,4),Ae=se(W.start,R.width,4);le.start<=ye+1&&Re===Ae&&se(le.start+le.count-1,R.width,4)===Re?W.count=Math.max(W.count,le.start+le.count-W.start):(++Ue,Pe[Ue]=le)}Pe.length=Ue+1;let ce=t.getParameter(s.UNPACK_ROW_LENGTH),he=t.getParameter(s.UNPACK_SKIP_PIXELS),De=t.getParameter(s.UNPACK_SKIP_ROWS);t.pixelStorei(s.UNPACK_ROW_LENGTH,R.width);for(let Ye=0,W=Pe.length;Ye<W;Ye++){let le=Pe[Ye],ye=Math.floor(le.start/4),Re=Math.ceil(le.count/4),Ae=ye%R.width,Fe=Math.floor(ye/R.width),ct=Re,Se=1;t.pixelStorei(s.UNPACK_SKIP_PIXELS,Ae),t.pixelStorei(s.UNPACK_SKIP_ROWS,Fe),t.texSubImage2D(s.TEXTURE_2D,0,Ae,Fe,ct,Se,Q,xe,R.data)}D.clearUpdateRanges(),t.pixelStorei(s.UNPACK_ROW_LENGTH,ce),t.pixelStorei(s.UNPACK_SKIP_PIXELS,he),t.pixelStorei(s.UNPACK_SKIP_ROWS,De)}}function Te(D,R,Q){let xe=s.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(xe=s.TEXTURE_2D_ARRAY),R.isData3DTexture&&(xe=s.TEXTURE_3D);let de=_e(D,R),Pe=R.source;t.bindTexture(xe,D.__webglTexture,s.TEXTURE0+Q);let Ue=n.get(Pe);if(Pe.version!==Ue.__version||de===!0){if(t.activeTexture(s.TEXTURE0+Q),(typeof ImageBitmap<"u"&&R.image instanceof ImageBitmap)===!1){let Se=zt.getPrimaries(zt.workingColorSpace),ut=R.colorSpace===Si?null:zt.getPrimaries(R.colorSpace),et=R.colorSpace===Si||Se===ut?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,R.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,et)}t.pixelStorei(s.UNPACK_ALIGNMENT,R.unpackAlignment);let he=v(R.image,!1,i.maxTextureSize);he=Je(R,he);let De=r.convert(R.format,R.colorSpace),Ye=r.convert(R.type),W=w(R.internalFormat,De,Ye,R.normalized,R.colorSpace,R.isVideoTexture);pe(xe,R);let le,ye=R.mipmaps,Re=R.isVideoTexture!==!0,Ae=Ue.__version===void 0||de===!0,Fe=Pe.dataReady,ct=M(R,he);if(R.isDepthTexture)W=b(R.format===Vi,R.type),Ae&&(Re?t.texStorage2D(s.TEXTURE_2D,1,W,he.width,he.height):t.texImage2D(s.TEXTURE_2D,0,W,he.width,he.height,0,De,Ye,null));else if(R.isDataTexture)if(ye.length>0){Re&&Ae&&t.texStorage2D(s.TEXTURE_2D,ct,W,ye[0].width,ye[0].height);for(let Se=0,ut=ye.length;Se<ut;Se++)le=ye[Se],Re?Fe&&t.texSubImage2D(s.TEXTURE_2D,Se,0,0,le.width,le.height,De,Ye,le.data):t.texImage2D(s.TEXTURE_2D,Se,W,le.width,le.height,0,De,Ye,le.data);R.generateMipmaps=!1}else Re?(Ae&&t.texStorage2D(s.TEXTURE_2D,ct,W,he.width,he.height),Fe&&Me(R,he,De,Ye)):t.texImage2D(s.TEXTURE_2D,0,W,he.width,he.height,0,De,Ye,he.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){Re&&Ae&&t.texStorage3D(s.TEXTURE_2D_ARRAY,ct,W,ye[0].width,ye[0].height,he.depth);for(let Se=0,ut=ye.length;Se<ut;Se++)if(le=ye[Se],R.format!==_i)if(De!==null)if(Re){if(Fe)if(R.layerUpdates.size>0){let et=pd(le.width,le.height,R.format,R.type);for(let Ge of R.layerUpdates){let bt=le.data.subarray(Ge*et/le.data.BYTES_PER_ELEMENT,(Ge+1)*et/le.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Se,0,0,Ge,le.width,le.height,1,De,bt)}}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Se,0,0,0,le.width,le.height,he.depth,De,le.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,Se,W,le.width,le.height,he.depth,0,le.data,0,0);else dt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Re?Fe&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,Se,0,0,0,le.width,le.height,he.depth,De,Ye,le.data):t.texImage3D(s.TEXTURE_2D_ARRAY,Se,W,le.width,le.height,he.depth,0,De,Ye,le.data);R.layerUpdates.size>0&&R.clearLayerUpdates()}else{Re&&Ae&&t.texStorage2D(s.TEXTURE_2D,ct,W,ye[0].width,ye[0].height);for(let Se=0,ut=ye.length;Se<ut;Se++)le=ye[Se],R.format!==_i?De!==null?Re?Fe&&t.compressedTexSubImage2D(s.TEXTURE_2D,Se,0,0,le.width,le.height,De,le.data):t.compressedTexImage2D(s.TEXTURE_2D,Se,W,le.width,le.height,0,le.data):dt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Re?Fe&&t.texSubImage2D(s.TEXTURE_2D,Se,0,0,le.width,le.height,De,Ye,le.data):t.texImage2D(s.TEXTURE_2D,Se,W,le.width,le.height,0,De,Ye,le.data)}else if(R.isDataArrayTexture)if(Re){if(Ae&&t.texStorage3D(s.TEXTURE_2D_ARRAY,ct,W,he.width,he.height,he.depth),Fe)if(R.layerUpdates.size>0){let Se=pd(he.width,he.height,R.format,R.type);for(let ut of R.layerUpdates){let et=he.data.subarray(ut*Se/he.data.BYTES_PER_ELEMENT,(ut+1)*Se/he.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,ut,he.width,he.height,1,De,Ye,et)}R.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,he.width,he.height,he.depth,De,Ye,he.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,W,he.width,he.height,he.depth,0,De,Ye,he.data);else if(R.isData3DTexture)Re?(Ae&&t.texStorage3D(s.TEXTURE_3D,ct,W,he.width,he.height,he.depth),Fe&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,he.width,he.height,he.depth,De,Ye,he.data)):t.texImage3D(s.TEXTURE_3D,0,W,he.width,he.height,he.depth,0,De,Ye,he.data);else if(R.isFramebufferTexture){if(Ae)if(Re)t.texStorage2D(s.TEXTURE_2D,ct,W,he.width,he.height);else{let Se=he.width,ut=he.height;for(let et=0;et<ct;et++)t.texImage2D(s.TEXTURE_2D,et,W,Se,ut,0,De,Ye,null),Se>>=1,ut>>=1}}else if(R.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){let Se=s.canvas;if(Se.getAttribute("content")!=="drawable"&&Se.setAttribute("content","drawable"),he.hasAttribute("drawable")||he.setAttribute("drawable",""),he.parentNode!==Se){Se.appendChild(he),d.add(R),Se.onpaint=bt=>{let pn=bt.changedElements;for(let Yn of d)pn.includes(Yn.image)&&(Yn.needsUpdate=!0)},Se.requestPaint();return}let ut;try{ut=Se.getElementImageDefaultSize(he)}catch(bt){if(bt.name!=="InvalidStateError")throw bt;Se.requestPaint();return}let et=Math.ceil(ut.width),Ge=Math.ceil(ut.height);if(et===0||Ge===0)return;(Ae||D.__width!==et||D.__height!==Ge)&&(t.texImage2D(s.TEXTURE_2D,0,s.RGBA8,et,Ge,0,s.RGBA,s.UNSIGNED_BYTE,null),D.__width=et,D.__height=Ge),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,he,{width:et,height:Ge}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(ye.length>0){if(Re&&Ae){let Se=nt(ye[0]);t.texStorage2D(s.TEXTURE_2D,ct,W,Se.width,Se.height)}for(let Se=0,ut=ye.length;Se<ut;Se++)le=ye[Se],Re?Fe&&t.texSubImage2D(s.TEXTURE_2D,Se,0,0,De,Ye,le):t.texImage2D(s.TEXTURE_2D,Se,W,De,Ye,le);R.generateMipmaps=!1}else if(Re){if(Ae){let Se=nt(he);t.texStorage2D(s.TEXTURE_2D,ct,W,Se.width,Se.height)}Fe&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,De,Ye,he)}else t.texImage2D(s.TEXTURE_2D,0,W,De,Ye,he);y(R)&&R.mipmapsAutoUpdate===!0&&_(xe),Ue.__version=Pe.version,R.onUpdate&&R.onUpdate(R)}D.__version=R.version}function Ne(D,R,Q){if(R.image.length!==6)return;let xe=_e(D,R),de=R.source;t.bindTexture(s.TEXTURE_CUBE_MAP,D.__webglTexture,s.TEXTURE0+Q);let Pe=n.get(de);if(de.version!==Pe.__version||xe===!0){t.activeTexture(s.TEXTURE0+Q);let Ue=zt.getPrimaries(zt.workingColorSpace),ce=R.colorSpace===Si?null:zt.getPrimaries(R.colorSpace),he=R.colorSpace===Si||Ue===ce?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,R.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),t.pixelStorei(s.UNPACK_ALIGNMENT,R.unpackAlignment),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,he);let De=R.isCompressedTexture||R.image[0].isCompressedTexture,Ye=R.image[0]&&R.image[0].isDataTexture,W=[];for(let Ge=0;Ge<6;Ge++)!De&&!Ye?W[Ge]=v(R.image[Ge],!0,i.maxCubemapSize):W[Ge]=Ye?R.image[Ge].image:R.image[Ge],W[Ge]=Je(R,W[Ge]);let le=W[0],ye=r.convert(R.format,R.colorSpace),Re=r.convert(R.type),Ae=w(R.internalFormat,ye,Re,R.normalized,R.colorSpace),Fe=R.isVideoTexture!==!0,ct=Pe.__version===void 0||xe===!0,Se=de.dataReady,ut=M(R,le);pe(s.TEXTURE_CUBE_MAP,R);let et;if(R.isDepthTexture){if(Ae=b(R.format===Vi,R.type),ct)if(Fe)t.texStorage2D(s.TEXTURE_CUBE_MAP,1,Ae,le.width,le.height);else for(let Ge=0;Ge<6;Ge++)t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,0,Ae,le.width,le.height,0,ye,Re,null)}else if(De){Fe&&ct&&t.texStorage2D(s.TEXTURE_CUBE_MAP,ut,Ae,le.width,le.height);for(let Ge=0;Ge<6;Ge++){et=W[Ge].mipmaps;for(let bt=0;bt<et.length;bt++){let pn=et[bt];R.format!==_i?ye!==null?Fe?Se&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,bt,0,0,pn.width,pn.height,ye,pn.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,bt,Ae,pn.width,pn.height,0,pn.data):dt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Fe?Se&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,bt,0,0,pn.width,pn.height,ye,Re,pn.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,bt,Ae,pn.width,pn.height,0,ye,Re,pn.data)}}}else{if(et=R.mipmaps,Fe&&ct){et.length>0&&ut++;let Ge=nt(W[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,ut,Ae,Ge.width,Ge.height)}for(let Ge=0;Ge<6;Ge++)if(Ye){Fe?Se&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,0,0,0,W[Ge].width,W[Ge].height,ye,Re,W[Ge].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,0,Ae,W[Ge].width,W[Ge].height,0,ye,Re,W[Ge].data);for(let bt=0;bt<et.length;bt++){let Yn=et[bt].image[Ge].image;Fe?Se&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,bt+1,0,0,Yn.width,Yn.height,ye,Re,Yn.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,bt+1,Ae,Yn.width,Yn.height,0,ye,Re,Yn.data)}}else{Fe?Se&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,0,0,0,ye,Re,W[Ge]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,0,Ae,ye,Re,W[Ge]);for(let bt=0;bt<et.length;bt++){let pn=et[bt];Fe?Se&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,bt+1,0,0,ye,Re,pn.image[Ge]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,bt+1,Ae,ye,Re,pn.image[Ge])}}}y(R)&&R.mipmapsAutoUpdate===!0&&_(s.TEXTURE_CUBE_MAP),Pe.__version=de.version,R.onUpdate&&R.onUpdate(R)}D.__version=R.version}function Ce(D,R,Q,xe,de,Pe){let Ue=r.convert(Q.format,Q.colorSpace),ce=r.convert(Q.type),he=w(Q.internalFormat,Ue,ce,Q.normalized,Q.colorSpace),De=n.get(R),Ye=n.get(Q);if(Ye.__renderTarget=R,!De.__hasExternalTextures){let W=Math.max(1,R.width>>Pe),le=Math.max(1,R.height>>Pe);de===s.TEXTURE_3D||de===s.TEXTURE_2D_ARRAY?t.texImage3D(de,Pe,he,W,le,R.depth,0,Ue,ce,null):t.texImage2D(de,Pe,he,W,le,0,Ue,ce,null)}t.bindFramebuffer(s.FRAMEBUFFER,D),Ie(R)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,xe,de,Ye.__webglTexture,0,Ut(R)):(de===s.TEXTURE_2D||de>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&de<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,xe,de,Ye.__webglTexture,Pe),t.bindFramebuffer(s.FRAMEBUFFER,null)}function lt(D,R,Q){if(s.bindRenderbuffer(s.RENDERBUFFER,D),R.depthBuffer){let xe=R.depthTexture,de=xe&&xe.isDepthTexture?xe.type:null,Pe=b(R.stencilBuffer,de),Ue=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;Ie(R)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ut(R),Pe,R.width,R.height):Q?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ut(R),Pe,R.width,R.height):s.renderbufferStorage(s.RENDERBUFFER,Pe,R.width,R.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Ue,s.RENDERBUFFER,D)}else{let xe=R.textures;for(let de=0;de<xe.length;de++){let Pe=xe[de],Ue=r.convert(Pe.format,Pe.colorSpace),ce=r.convert(Pe.type),he=w(Pe.internalFormat,Ue,ce,Pe.normalized,Pe.colorSpace);Ie(R)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ut(R),he,R.width,R.height):Q?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ut(R),he,R.width,R.height):s.renderbufferStorage(s.RENDERBUFFER,he,R.width,R.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Xe(D,R,Q){let xe=R.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(s.FRAMEBUFFER,D),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let de=n.get(R.depthTexture);de.__renderTarget=R;let Pe=xe?R.depthTexture.image[0]:R.depthTexture.image;(!de.__webglTexture||Pe.width!==R.width||Pe.height!==R.height)&&(Pe.width=R.width,Pe.height=R.height,R.depthTexture.needsUpdate=!0),xe?J(R.depthTexture,0):ne(R.depthTexture,0);let Ue=de.__webglTexture,ce=Ut(R),he=xe?s.TEXTURE_CUBE_MAP_POSITIVE_X+Q:s.TEXTURE_2D,De=R.depthTexture.format===Vi?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(R.depthTexture.format===Ni)Ie(R)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,De,he,Ue,0,ce):s.framebufferTexture2D(s.FRAMEBUFFER,De,he,Ue,0);else if(R.depthTexture.format===Vi)Ie(R)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,De,he,Ue,0,ce):s.framebufferTexture2D(s.FRAMEBUFFER,De,he,Ue,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function pt(D){let R=n.get(D),Q=D.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==D.depthTexture){let xe=D.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),xe){let de=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,xe.removeEventListener("dispose",de)};xe.addEventListener("dispose",de),R.__depthDisposeCallback=de}R.__boundDepthTexture=xe}if(D.depthTexture&&!R.__autoAllocateDepthBuffer)if(Q)for(let xe=0;xe<6;xe++)Xe(R.__webglFramebuffer[xe],D,xe);else D.texture.mipmaps.length>0?Xe(R.__webglFramebuffer[0],D,0):Xe(R.__webglFramebuffer,D,0);else if(Q){R.__webglDepthbuffer=[];for(let xe=0;xe<6;xe++)if(t.bindFramebuffer(s.FRAMEBUFFER,R.__webglFramebuffer[xe]),R.__webglDepthbuffer[xe]===void 0)R.__webglDepthbuffer[xe]=s.createRenderbuffer(),lt(R.__webglDepthbuffer[xe],D,!1);else{let de=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Pe=R.__webglDepthbuffer[xe];s.bindRenderbuffer(s.RENDERBUFFER,Pe),s.framebufferRenderbuffer(s.FRAMEBUFFER,de,s.RENDERBUFFER,Pe)}}else if(D.texture.mipmaps.length>0?t.bindFramebuffer(s.FRAMEBUFFER,R.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=s.createRenderbuffer(),lt(R.__webglDepthbuffer,D,!1);else{let de=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Pe=R.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,Pe),s.framebufferRenderbuffer(s.FRAMEBUFFER,de,s.RENDERBUFFER,Pe)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function Mt(D,R,Q){let xe=n.get(D);R!==void 0&&Ce(xe.__webglFramebuffer,D,D.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),Q!==void 0&&pt(D)}function Ke(D){let R=D.texture,Q=n.get(D),xe=n.get(R);D.addEventListener("dispose",G),E(D);let de=D.textures,Pe=D.isWebGLCubeRenderTarget===!0,Ue=de.length>1;if(Ue||(xe.__webglTexture===void 0&&(xe.__webglTexture=s.createTexture()),xe.__version=R.version,a.memory.textures++),Pe){Q.__webglFramebuffer=[];for(let ce=0;ce<6;ce++)if(R.mipmaps.length>0){Q.__webglFramebuffer[ce]=[];for(let he=0;he<R.mipmaps.length;he++)Q.__webglFramebuffer[ce][he]=s.createFramebuffer()}else Q.__webglFramebuffer[ce]=s.createFramebuffer()}else{if(R.mipmaps.length>0){Q.__webglFramebuffer=[];for(let ce=0;ce<R.mipmaps.length;ce++)Q.__webglFramebuffer[ce]=s.createFramebuffer()}else Q.__webglFramebuffer=s.createFramebuffer();if(Ue)for(let ce=0,he=de.length;ce<he;ce++){let De=n.get(de[ce]);De.__webglTexture===void 0&&(De.__webglTexture=s.createTexture(),a.memory.textures++)}if(D.samples>0&&Ie(D)===!1){Q.__webglMultisampledFramebuffer=s.createFramebuffer(),Q.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,Q.__webglMultisampledFramebuffer);for(let ce=0;ce<de.length;ce++){let he=de[ce];Q.__webglColorRenderbuffer[ce]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,Q.__webglColorRenderbuffer[ce]);let De=r.convert(he.format,he.colorSpace),Ye=r.convert(he.type),W=w(he.internalFormat,De,Ye,he.normalized,he.colorSpace,D.isXRRenderTarget===!0),le=Ut(D);s.renderbufferStorageMultisample(s.RENDERBUFFER,le,W,D.width,D.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ce,s.RENDERBUFFER,Q.__webglColorRenderbuffer[ce])}s.bindRenderbuffer(s.RENDERBUFFER,null),D.depthBuffer&&(Q.__webglDepthRenderbuffer=s.createRenderbuffer(),lt(Q.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(Pe){t.bindTexture(s.TEXTURE_CUBE_MAP,xe.__webglTexture),pe(s.TEXTURE_CUBE_MAP,R);for(let ce=0;ce<6;ce++)if(R.mipmaps.length>0)for(let he=0;he<R.mipmaps.length;he++)Ce(Q.__webglFramebuffer[ce][he],D,R,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ce,he);else Ce(Q.__webglFramebuffer[ce],D,R,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0);y(R)?_(s.TEXTURE_CUBE_MAP):R.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),t.unbindTexture()}else if(Ue){for(let ce=0,he=de.length;ce<he;ce++){let De=de[ce],Ye=n.get(De),W=s.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(W=D.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(W,Ye.__webglTexture),pe(W,De),Ce(Q.__webglFramebuffer,D,De,s.COLOR_ATTACHMENT0+ce,W,0),y(De)&&_(W)}t.unbindTexture()}else{let ce=s.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(ce=D.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(ce,xe.__webglTexture),pe(ce,R),R.mipmaps.length>0)for(let he=0;he<R.mipmaps.length;he++)Ce(Q.__webglFramebuffer[he],D,R,s.COLOR_ATTACHMENT0,ce,he);else Ce(Q.__webglFramebuffer,D,R,s.COLOR_ATTACHMENT0,ce,0);y(R)?_(ce):R.mipmaps.length>0&&s.texParameteri(ce,s.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),t.unbindTexture()}D.depthBuffer&&pt(D)}function q(D){let R=D.textures;for(let Q=0,xe=R.length;Q<xe;Q++){let de=R[Q];if(y(de)&&de.mipmapsAutoUpdate===!0){let Pe=S(D),Ue=n.get(de).__webglTexture;t.bindTexture(Pe,Ue),_(Pe),t.unbindTexture()}}}let Xt=[];function xt(D){if(D.samples>0){if(Ie(D)===!1){let R=D.textures,Q=D.width,xe=D.height,de=s.COLOR_BUFFER_BIT,Pe=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ue=n.get(D),ce=R.length>1;if(ce)for(let De=0;De<R.length;De++)t.bindFramebuffer(s.FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+De,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Ue.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+De,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),D.texture.mipmaps.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ue.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ue.__webglFramebuffer);for(let De=0;De<R.length;De++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(de|=s.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(de|=s.STENCIL_BUFFER_BIT)),ce){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Ue.__webglColorRenderbuffer[De]);let Ye=n.get(R[De]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Ye,0)}s.blitFramebuffer(0,0,Q,xe,0,0,Q,xe,de,s.NEAREST),l===!0&&(Xt.length=0,Xt.push(s.COLOR_ATTACHMENT0+De),D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&Xt.push(Pe),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Xt))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ce)for(let De=0;De<R.length;De++){t.bindFramebuffer(s.FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+De,s.RENDERBUFFER,Ue.__webglColorRenderbuffer[De]);let Ye=n.get(R[De]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Ue.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+De,s.TEXTURE_2D,Ye,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ue.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&l){let R=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[R])}}}function Ut(D){return Math.min(i.maxSamples,D.samples)}function Ie(D){let R=n.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function Jt(D){let R=a.render.frame;h.get(D)!==R&&(h.set(D,R),D.update())}function Je(D,R){let Q=D.colorSpace,xe=D.format,de=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||Q!==Ga&&Q!==Si&&(zt.getTransfer(Q)===Ft?(xe!==_i||de!==Fn)&&dt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ht("WebGLTextures: Unsupported texture color space:",Q)),R}function nt(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=we,this.resetTextureUnits=X,this.getTextureUnits=K,this.setTextureUnits=te,this.setTexture2D=ne,this.setTexture2DArray=U,this.setTexture3D=Y,this.setTextureCube=J,this.rebindTextures=Mt,this.setupRenderTarget=Ke,this.updateRenderTargetMipmap=q,this.updateMultisampleRenderTarget=xt,this.setupDepthRenderbuffer=pt,this.setupFrameBufferTexture=Ce,this.useMultisampledRTT=Ie,this.dispose=$}function D1(s,e){function t(n,i=Si){let r,a=zt.getTransfer(i);if(n===Fn)return s.UNSIGNED_BYTE;if(n===Dc)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Nc)return s.UNSIGNED_SHORT_5_5_5_1;if(n===ju)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Qu)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ju)return s.BYTE;if(n===Ku)return s.SHORT;if(n===ia)return s.UNSIGNED_SHORT;if(n===Lc)return s.INT;if(n===Mi)return s.UNSIGNED_INT;if(n===Pn)return s.FLOAT;if(n===bn)return s.HALF_FLOAT;if(n===ed)return s.ALPHA;if(n===td)return s.RGB;if(n===_i)return s.RGBA;if(n===Ni)return s.DEPTH_COMPONENT;if(n===Vi)return s.DEPTH_STENCIL;if(n===sa)return s.RED;if(n===Uc)return s.RED_INTEGER;if(n===Is)return s.RG;if(n===kc)return s.RG_INTEGER;if(n===Fc)return s.RGBA_INTEGER;if(n===Eo||n===Co||n===Ro||n===zo)if(a===Ft)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Eo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Co)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ro)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===zo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Eo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Co)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ro)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===zo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Oc||n===Bc||n===Gc||n===Vc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Oc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Bc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Gc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Vc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Hc||n===Wc||n===Xc||n===qc||n===$c||n===Po||n===Yc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Hc||n===Wc)return a===Ft?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Xc)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===qc)return r.COMPRESSED_R11_EAC;if(n===$c)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Po)return r.COMPRESSED_RG11_EAC;if(n===Yc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Zc||n===Jc||n===Kc||n===jc||n===Qc||n===eh||n===th||n===nh||n===ih||n===sh||n===rh||n===ah||n===oh||n===lh)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Zc)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Jc)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Kc)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===jc)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Qc)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===eh)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===th)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===nh)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ih)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===sh)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===rh)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ah)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===oh)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===lh)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ch||n===hh||n===uh)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===ch)return a===Ft?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===hh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===uh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===dh||n===fh||n===Io||n===ph)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===dh)return r.COMPRESSED_RED_RGTC1_EXT;if(n===fh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Io)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ph)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ur?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}var N1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,U1=`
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

}`,wd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ka(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new dn({vertexShader:N1,fragmentShader:U1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ze(new cn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Td=class extends Ui{constructor(e,t){super();let n=this,i=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,p=null,x=typeof XRWebGLBinding<"u",m=new wd,g={},v=t.getContextAttributes(),y=null,_=null,S=[],w=[],b=new me,M=null,E=null,C=new Cn;C.viewport=new $t;let F=new Cn;F.viewport=new $t;let G=[C,F],k=new zc,V=null,$=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(B){let ne=S[B];return ne===void 0&&(ne=new Xr,S[B]=ne),ne.getTargetRaySpace()},this.getControllerGrip=function(B){let ne=S[B];return ne===void 0&&(ne=new Xr,S[B]=ne),ne.getGripSpace()},this.getHand=function(B){let ne=S[B];return ne===void 0&&(ne=new Xr,S[B]=ne),ne.getHandSpace()};function A(B){let ne=w.indexOf(B.inputSource);if(ne===-1)return;let U=S[ne];U!==void 0&&(U.update(B.inputSource,B.frame,c||a),U.dispatchEvent({type:B.type,data:B.inputSource}))}function T(){i.removeEventListener("select",A),i.removeEventListener("selectstart",A),i.removeEventListener("selectend",A),i.removeEventListener("squeeze",A),i.removeEventListener("squeezestart",A),i.removeEventListener("squeezeend",A),i.removeEventListener("end",T),i.removeEventListener("inputsourceschange",I);for(let B=0;B<S.length;B++){let ne=w[B];ne!==null&&(w[B]=null,S[B].disconnect(ne))}V=null,$=null,m.reset();for(let B in g)delete g[B];if(e.setRenderTarget(y),f=null,u=null,d=null,i=null,_=null,we.stop(),n.isPresenting=!1,e.setPixelRatio(M),e.setSize(b.width,b.height,!1),E!==null){let B=E.camera;B.fov=E.fov,B.zoom=E.zoom,B.updateProjectionMatrix(),E=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(B){r=B,n.isPresenting===!0&&dt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(B){o=B,n.isPresenting===!0&&dt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(B){c=B},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(i,t)),d},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(B){if(i=B,i!==null){if(y=e.getRenderTarget(),i.addEventListener("select",A),i.addEventListener("selectstart",A),i.addEventListener("selectend",A),i.addEventListener("squeeze",A),i.addEventListener("squeezestart",A),i.addEventListener("squeezeend",A),i.addEventListener("end",T),i.addEventListener("inputsourceschange",I),v.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(b),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let U=null,Y=null,J=null;v.depth&&(J=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,U=v.stencil?Vi:Ni,Y=v.stencil?ur:Mi);let re={colorFormat:t.RGBA8,depthFormat:J,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(re),i.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),_=new un(u.textureWidth,u.textureHeight,{format:_i,type:Fn,depthTexture:new yi(u.textureWidth,u.textureHeight,Y,void 0,void 0,void 0,void 0,void 0,void 0,U),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let U={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,t,U),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new un(f.framebufferWidth,f.framebufferHeight,{format:_i,type:Fn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),we.setContext(i),we.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function I(B){for(let ne=0;ne<B.removed.length;ne++){let U=B.removed[ne],Y=w.indexOf(U);Y>=0&&(w[Y]=null,S[Y].disconnect(U))}for(let ne=0;ne<B.added.length;ne++){let U=B.added[ne],Y=w.indexOf(U);if(Y===-1){for(let re=0;re<S.length;re++)if(re>=w.length){w.push(U),Y=re;break}else if(w[re]===null){w[re]=U,Y=re;break}if(Y===-1)break}let J=S[Y];J&&J.connect(U)}}function N(B,ne){ne===null?B.matrixWorld.copy(B.matrix):B.matrixWorld.multiplyMatrices(ne.matrixWorld,B.matrix),B.matrixWorldInverse.copy(B.matrixWorld).invert()}this.updateCamera=function(B){if(i===null)return;let ne=B.near,U=B.far;m.texture!==null&&(m.depthNear>0&&(ne=m.depthNear),m.depthFar>0&&(U=m.depthFar)),k.near=F.near=C.near=ne,k.far=F.far=C.far=U,(V!==k.near||$!==k.far)&&(i.updateRenderState({depthNear:k.near,depthFar:k.far}),V=k.near,$=k.far),k.layers.mask=B.layers.mask|6,C.layers.mask=k.layers.mask&-5,F.layers.mask=k.layers.mask&-3;let Y=B.parent,J=k.cameras;N(k,Y);for(let re=0;re<J.length;re++)N(J[re],Y);k.projectionMatrix.copy(C.projectionMatrix),k.projectionMatrixInverse.copy(C.projectionMatrixInverse),E===null&&B.isPerspectiveCamera&&(E={camera:B,fov:B.fov,zoom:B.zoom}),X(B,k,Y)};function X(B,ne,U){U===null?B.matrix.copy(ne.matrixWorld):(B.matrix.copy(U.matrixWorld),B.matrix.invert(),B.matrix.multiply(ne.matrixWorld)),B.matrix.decompose(B.position,B.quaternion,B.scale),B.updateMatrixWorld(!0),B.projectionMatrix.copy(ne.projectionMatrix),B.projectionMatrixInverse.copy(ne.projectionMatrixInverse),B.isPerspectiveCamera&&(B.fov=Ks*2*Math.atan(1/B.projectionMatrix.elements[5]),B.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(B){l=B,u!==null&&(u.fixedFoveation=B),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=B)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(k)},this.getCameraTexture=function(B){return g[B]};let K=null;function te(B,ne){if(h=ne.getViewerPose(c||a),p=ne,h!==null){let U=h.views;f!==null&&(e.setRenderTargetFramebuffer(_,f.framebuffer),e.setRenderTarget(_));let Y=!1;U.length!==k.cameras.length&&(k.cameras.length=0,Y=!0);for(let oe=0;oe<U.length;oe++){let pe=U[oe],_e=null;if(f!==null)_e=f.getViewport(pe);else{let Me=d.getViewSubImage(u,pe);_e=Me.viewport,oe===0&&(e.setRenderTargetTextures(_,Me.colorTexture,Me.depthStencilTexture),e.setRenderTarget(_))}let se=G[oe];se===void 0&&(se=new Cn,se.layers.enable(oe),se.viewport=new $t,G[oe]=se),se.matrix.fromArray(pe.transform.matrix),se.matrix.decompose(se.position,se.quaternion,se.scale),se.projectionMatrix.fromArray(pe.projectionMatrix),se.projectionMatrixInverse.copy(se.projectionMatrix).invert(),se.viewport.set(_e.x,_e.y,_e.width,_e.height),oe===0&&(k.matrix.copy(se.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),Y===!0&&k.cameras.push(se)}let J=i.enabledFeatures;if(J&&J.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){d=n.getBinding();let oe=d.getDepthInformation(U[0]);oe&&oe.isValid&&oe.texture&&m.init(oe,i.renderState)}if(J&&J.includes("camera-access")&&x){e.state.unbindTexture(),d=n.getBinding();for(let oe=0;oe<U.length;oe++){let pe=U[oe].camera;if(pe){let _e=g[pe];_e||(_e=new Ka,g[pe]=_e);let se=d.getCameraImage(pe);_e.sourceTexture=se}}}}for(let U=0;U<S.length;U++){let Y=w[U],J=S[U];Y!==null&&J!==void 0&&J.update(Y,ne,c||a)}K&&K(B,ne),ne.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ne}),p=null}let we=new im;we.setAnimationLoop(te),this.setAnimationLoop=function(B){K=B},this.dispose=function(){}}},k1=new _t,fm=new gt;fm.set(-1,0,0,0,1,0,0,0,1);function F1(s,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,ud(s)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function i(m,g,v,y,_){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),d(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),u(m,g),g.isMeshPhysicalMaterial&&f(m,g,_)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),x(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,v,y):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Mn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Mn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let v=e.get(g),y=v.envMap,_=v.envMapRotation;y&&(m.envMap.value=y,m.envMapRotation.value.setFromMatrix4(k1.makeRotationFromEuler(_)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(fm),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,v,y){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*v,m.scale.value=y*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function d(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function u(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,v){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Mn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let v=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function O1(s,e,t,n){let i={},r={};function a(v,y){let _=y.program;n.uniformBlockBinding(v,_,i[v.id])}function o(v,y){let _=i[v.id];_===void 0&&(p(v),_=l(v),i[v.id]=_,v.addEventListener("dispose",m));let S=y.program;n.updateUBOMapping(v,S);let w=e.render.frame;r[v.id]!==w&&(c(v),r[v.id]=w)}function l(v){let y=s.createBuffer(),_=v.__size,S=v.usage;return s.bindBuffer(s.UNIFORM_BUFFER,y),s.bufferData(s.UNIFORM_BUFFER,_,S),s.bindBuffer(s.UNIFORM_BUFFER,null),y}function c(v){let y=i[v.id],_=v.uniforms,S=v.__cache;s.bindBuffer(s.UNIFORM_BUFFER,y);for(let w=0,b=_.length;w<b;w++){let M=_[w];if(Array.isArray(M))for(let E=0,C=M.length;E<C;E++)h(M[E],w,E,S);else h(M,w,0,S)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(v,y,_,S){if(u(v,y,_,S)===!0){let w=v.__offset,b=v.value;if(Array.isArray(b)){let M=0;for(let E=0;E<b.length;E++){let C=b[E],F=x(C,!0);d(C,v.__data,M),M+=F.storage/Float32Array.BYTES_PER_ELEMENT}}else d(b,v.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,w,v.__data)}}function d(v,y,_){typeof v=="number"||typeof v=="boolean"?y[_]=v:v.isMatrix3?(y[_]=v.elements[0],y[_+1]=v.elements[1],y[_+2]=v.elements[2],y[_+3]=0,y[_+4]=v.elements[3],y[_+5]=v.elements[4],y[_+6]=v.elements[5],y[_+7]=0,y[_+8]=v.elements[6],y[_+9]=v.elements[7],y[_+10]=v.elements[8],y[_+11]=0):ArrayBuffer.isView(v)?y.set(v.subarray(0,y.length-_),_):v.toArray(y,_)}function u(v,y,_,S){let w=v.value,b=y+"_"+_;if(Array.isArray(w)){S[b]===void 0&&(S[b]=[]);let M=S[b],E=!1;for(let C=0;C<w.length;C++)f(w[C],M,C)===!0&&(E=!0);return E}return f(w,S,b)}function f(v,y,_){if(y[_]===void 0)return typeof v=="number"||typeof v=="boolean"?y[_]=v:ArrayBuffer.isView(v)?y[_]=v.slice():y[_]=v.clone(),!0;{let S=y[_];if(typeof v=="number"||typeof v=="boolean"){if(S!==v)return y[_]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(S.equals(v)===!1)return S.copy(v),!0}}return!1}function p(v){let y=v.uniforms,_=0,S=16;for(let b=0,M=y.length;b<M;b++){let E=Array.isArray(y[b])?y[b]:[y[b]];for(let C=0,F=E.length;C<F;C++){let G=E[C],k=Array.isArray(G.value)?G.value:[G.value],V=Array.isArray(y[b])||Array.isArray(G.value),$=_;for(let T=0,I=k.length;T<I;T++){let N=k[T],X=x(N,V),K=_%S,te=K%X.boundary,we=K+te;_+=te,we!==0&&S-we<X.storage&&(_+=S-we),T===0&&($=_),_+=X.storage}let A=G.type==="int"?Int32Array:G.type==="uint"?Uint32Array:Float32Array;G.__data=new A((_-$)/Float32Array.BYTES_PER_ELEMENT),G.__offset=$}}let w=_%S;return w>0&&(_+=S-w),v.__size=_,v.__cache={},this}function x(v,y){let _={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(_.boundary=4,_.storage=4):v.isVector2?(_.boundary=8,_.storage=8):v.isVector3||v.isColor?(_.boundary=16,_.storage=12):v.isVector4?(_.boundary=16,_.storage=16):v.isMatrix3?(_.boundary=16,_.storage=48):v.isMatrix4?(_.boundary=16,_.storage=64):v.isTexture?dt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(_.boundary=16,_.storage=v.byteLength):dt("WebGLRenderer: Unsupported uniform value type.",v),y===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function m(v){let y=v.target;y.removeEventListener("dispose",m),s.deleteBuffer(i[y.id]),delete i[y.id],delete r[y.id]}function g(){for(let v in i)s.deleteBuffer(i[v]);i={},r={}}return{bind:a,update:o,dispose:g}}var B1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Wi=null;function G1(){return Wi===null&&(Wi=new tr(B1,16,16,Is,bn),Wi.name="DFG_LUT",Wi.minFilter=Rn,Wi.magFilter=Rn,Wi.wrapS=oi,Wi.wrapT=oi,Wi.generateMipmaps=!1,Wi.needsUpdate=!0),Wi}var yh=class{constructor(e={}){let{canvas:t=wp(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=Fn}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let x=f,m=new Set([Fc,kc,Uc]),g=new Set([Fn,Mi,ia,ur,Dc,Nc]),v=new Uint32Array(4),y=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[],intensity:[]},S=null,w=null,b=[],M=[],E=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Gi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,F=!1,G=null,k=null,V=null,$=null;this._outputColorSpace=En;let A=0,T=0,I=null,N=-1,X=null,K=new $t,te=new $t,we=null,B=new Le(0),ne=0,U=t.width,Y=t.height,J=1,re=null,ae=null,oe=new $t(0,0,U,Y),pe=new $t(0,0,U,Y),_e=!1,se=new Ts,Me=new dc,Te=!1,Ne=!1,Ce=new _t,lt=new O,Xe=new $t,pt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Mt=!1;function Ke(){return I===null?J:1}let q=n;function Xt(z,Z){return t.getContext(z,Z)}let xt,Ut,Ie,Jt,Je,nt,D,R,Q,xe,de,Pe,Ue,ce,he,De,Ye,W,le,ye,Re,Ae,Fe;try{let z={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",ut,!1),t.addEventListener("webglcontextrestored",et,!1),t.addEventListener("webglcontextcreationerror",Ge,!1),q===null){let Z="webgl2";if(q=Xt(Z,z),q===null)throw Xt(Z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ct()}catch(z){throw t.removeEventListener("webglcontextlost",ut,!1),t.removeEventListener("webglcontextrestored",et,!1),t.removeEventListener("webglcontextcreationerror",Ge,!1),ht("WebGLRenderer: "+z.message),z}function ct(){xt=new jv(q),xt.init(),Re=new D1(q,xt),Ut=new Gv(q,xt,e,Re),Ie=new I1(q,xt),Ut.reversedDepthBuffer&&u&&Ie.buffers.depth.setReversed(!0),k=q.createFramebuffer(),V=q.createFramebuffer(),$=q.createFramebuffer(),Jt=new ty(q),Je=new b1,nt=new L1(q,xt,Ie,Je,Ut,Re,Jt),D=new Kv(C),R=new ex(q),Ae=new Ov(q,R),Q=new Qv(q,R,Jt,Ae),xe=new iy(q,Q,R,Ae,Jt),W=new ny(q,Ut,nt),he=new Vv(Je),de=new x1(C,D,xt,Ut,Ae,he),Pe=new F1(C,Je),Ue=new y1,ce=new A1(xt),Ye=new Fv(C,D,Ie,xe,p,l),De=new P1(C,xe,Ut),Fe=new O1(q,Jt,Ut,Ie),le=new Bv(q,xt,Jt),ye=new ey(q,xt,Jt),Jt.programs=de.programs,C.capabilities=Ut,C.extensions=xt,C.properties=Je,C.renderLists=Ue,C.shadowMap=De,C.state=Ie,C.info=Jt}x!==Fn&&(E=new ry(x,t.width,t.height,o,i,r));let Se=new Td(C,q);this.xr=Se,this.getContext=function(){return q},this.getContextAttributes=function(){return q.getContextAttributes()},this.forceContextLoss=function(){let z=xt.get("WEBGL_lose_context");z&&z.loseContext()},this.forceContextRestore=function(){let z=xt.get("WEBGL_lose_context");z&&z.restoreContext()},this.getPixelRatio=function(){return J},this.setPixelRatio=function(z){z===void 0||z===J||(J=z,this.setSize(U,Y,!1))},this.getSize=function(z){return z.set(U,Y)},this.setSize=function(z,Z,ie=!0){if(Se.isPresenting){dt("WebGLRenderer: Can't change size while VR device is presenting.");return}U=z,Y=Z,t.width=Math.floor(z*J),t.height=Math.floor(Z*J),ie===!0&&(t.style.width=z+"px",t.style.height=Z+"px"),E!==null&&E.setSize(t.width,t.height),this.setViewport(0,0,z,Z)},this.getDrawingBufferSize=function(z){return z.set(U*J,Y*J).floor()},this.setDrawingBufferSize=function(z,Z,ie){U=z,Y=Z,J=ie,t.width=Math.floor(z*ie),t.height=Math.floor(Z*ie),E!==null&&E.setSize(t.width,t.height),this.setViewport(0,0,z,Z)},this.setEffects=function(z){if(x===Fn){ht("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(z){for(let Z=0;Z<z.length;Z++)if(z[Z].isOutputPass===!0){dt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}E.setEffects(z||[])},this.getCurrentViewport=function(z){return z.copy(K)},this.getViewport=function(z){return z.copy(oe)},this.setViewport=function(z,Z,ie,j){z.isVector4?oe.set(z.x,z.y,z.z,z.w):oe.set(z,Z,ie,j),Ie.viewport(K.copy(oe).multiplyScalar(Ke()).round())},this.getScissor=function(z){return z.copy(pe)},this.setScissor=function(z,Z,ie,j){z.isVector4?pe.set(z.x,z.y,z.z,z.w):pe.set(z,Z,ie,j),Ie.scissor(te.copy(pe).multiplyScalar(Ke()).round())},this.getScissorTest=function(){return _e},this.setScissorTest=function(z){Ie.setScissorTest(_e=z)},this.setOpaqueSort=function(z){re=z},this.setTransparentSort=function(z){ae=z},this.getClearColor=function(z){return z.copy(Ye.getClearColor())},this.setClearColor=function(){Ye.setClearColor(...arguments)},this.getClearAlpha=function(){return Ye.getClearAlpha()},this.setClearAlpha=function(){Ye.setClearAlpha(...arguments)},this.clear=function(z=!0,Z=!0,ie=!0){let j=0;if(z){let ee=!1;if(I!==null){let Oe=I.texture.format;ee=m.has(Oe)}if(ee){let Oe=I.texture.type,je=g.has(Oe),Be=Ye.getClearColor(),We=Ye.getClearAlpha(),it=Be.r,ft=Be.g,It=Be.b;je?(v[0]=it,v[1]=ft,v[2]=It,v[3]=We,q.clearBufferuiv(q.COLOR,0,v)):(y[0]=it,y[1]=ft,y[2]=It,y[3]=We,q.clearBufferiv(q.COLOR,0,y))}else j|=q.COLOR_BUFFER_BIT}Z&&(j|=q.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ie&&(j|=q.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),j!==0&&q.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(z){z.setRenderer(this),G=z},this.dispose=function(){t.removeEventListener("webglcontextlost",ut,!1),t.removeEventListener("webglcontextrestored",et,!1),t.removeEventListener("webglcontextcreationerror",Ge,!1),E!==null&&E.dispose(),Ye.dispose(),Ue.dispose(),ce.dispose(),nt.dispose(),Je.dispose(),D.dispose(),xe.dispose(),Q.dispose(),Ae.dispose(),Fe.dispose(),de.dispose(),Se.dispose(),Se.removeEventListener("sessionstart",xr),Se.removeEventListener("sessionend",va),Ji.stop()};function ut(z){z.preventDefault(),Wa("WebGLRenderer: Context Lost."),F=!0}function et(){Wa("WebGLRenderer: Context Restored."),F=!1;let z=Jt.autoReset,Z=De.enabled,ie=De.autoUpdate,j=De.needsUpdate,ee=De.type;ct(),Jt.autoReset=z,De.enabled=Z,De.autoUpdate=ie,De.needsUpdate=j,De.type=ee}function Ge(z){ht("WebGLRenderer: A WebGL context could not be created. Reason: ",z.statusMessage)}function bt(z){let Z=z.target;Z.removeEventListener("dispose",bt),pn(Z)}function pn(z){Yn(z),Je.remove(z)}function Yn(z){let Z=Je.get(z).programs;Z!==void 0&&(Z.forEach(function(ie){de.releaseProgram(ie)}),(z.isShaderMaterial||z.isNodeMaterial)&&de.releaseShaderCache(z))}this.renderBufferDirect=function(z,Z,ie,j,ee,Oe){Z===null&&(Z=pt);let je=ee.isMesh&&ee.matrixWorld.determinantAffine()<0,Be=ge(z,Z,ie,j,ee);Ie.setMaterial(j,je);let We=ie.index,it=1;if(j.wireframe===!0){if(We=Q.getWireframeAttribute(ie),We===void 0)return;it=2}let ft=ie.drawRange,It=ie.attributes.position,tt=ft.start*it,Rt=(ft.start+ft.count)*it;Oe!==null&&(tt=Math.max(tt,Oe.start*it),Rt=Math.min(Rt,(Oe.start+Oe.count)*it)),We!==null?(tt=Math.max(tt,0),Rt=Math.min(Rt,We.count)):It!=null&&(tt=Math.max(tt,0),Rt=Math.min(Rt,It.count));let mn=Rt-tt;if(mn<0||mn===1/0)return;Ae.setup(ee,j,Be,ie,We);let nn,Kt=le;if(We!==null&&(nn=R.get(We),Kt=ye,Kt.setIndex(nn)),ee.isMesh)j.wireframe===!0?(Ie.setLineWidth(j.wireframeLinewidth*Ke()),Kt.setMode(q.LINES)):Kt.setMode(q.TRIANGLES);else if(ee.isLine){let Dn=j.linewidth;Dn===void 0&&(Dn=1),Ie.setLineWidth(Dn*Ke()),ee.isLineSegments?Kt.setMode(q.LINES):ee.isLineLoop?Kt.setMode(q.LINE_LOOP):Kt.setMode(q.LINE_STRIP)}else ee.isPoints?Kt.setMode(q.POINTS):ee.isSprite&&Kt.setMode(q.TRIANGLES);if(ee.isBatchedMesh)if(xt.get("WEBGL_multi_draw"))Kt.renderMultiDraw(ee._multiDrawStarts,ee._multiDrawCounts,ee._multiDrawCount);else{let Dn=ee._multiDrawStarts,Qe=ee._multiDrawCounts,Bn=ee._multiDrawCount,Gt=We?R.get(We).bytesPerElement:1,Fs=Je.get(j).currentProgram.getUniforms();for(let Nn=0;Nn<Bn;Nn++)Fs.setValue(q,"_gl_DrawID",Nn),Kt.render(Dn[Nn]/Gt,Qe[Nn])}else if(ee.isInstancedMesh)Kt.renderInstances(tt,mn,ee.count);else if(ie.isInstancedBufferGeometry){let Dn=ie._maxInstanceCount!==void 0?ie._maxInstanceCount:1/0,Qe=Math.min(ie.instanceCount,Dn);Kt.renderInstances(tt,mn,Qe)}else Kt.render(tt,mn)};function el(z,Z,ie,j){G!==null&&z.isNodeMaterial&&G.setObject(j,z),Te===!0&&he.setState(z,ie,!1),z.transparent===!0&&z.side===Ht&&z.forceSinglePass===!1?(z.side=Mn,z.needsUpdate=!0,He(z,Z,j),z.side=zs,z.needsUpdate=!0,He(z,Z,j),z.side=Ht):He(z,Z,j)}this.compile=function(z,Z,ie=null){ie===null&&(ie=z),G!==null&&G.renderStart(z,Z,ie),w=ce.get(ie),w.init(Z),M.push(w),ie.traverseVisible(function(ee){ee.isLight&&ee.layers.test(Z.layers)&&(w.pushLight(ee),ee.castShadow&&w.pushShadow(ee))}),z!==ie&&z.traverseVisible(function(ee){ee.isLight&&ee.layers.test(Z.layers)&&(w.pushLight(ee),ee.castShadow&&w.pushShadow(ee))}),w.setupLights(),G!==null&&G.updateLights(w.state.lightsArray),Ne=this.localClippingEnabled,Te=he.init(this.clippingPlanes,Ne),Te===!0&&he.setGlobalState(this.clippingPlanes,Z),G!==null&&De.render(w.state.shadowsArray,ie,Z);let j=new Set;return z.traverse(function(ee){if(!(ee.isMesh||ee.isPoints||ee.isLine||ee.isSprite))return;let Oe=ee.material;if(Oe)if(Array.isArray(Oe))for(let je=0;je<Oe.length;je++){let Be=Oe[je];el(Be,ie,Z,ee),j.add(Be)}else el(Oe,ie,Z,ee),j.add(Oe)}),w=M.pop(),G!==null&&G.renderEnd(),j},this.compileAsync=function(z,Z,ie=null){let j=this.compile(z,Z,ie);return new Promise(ee=>{function Oe(){if(j.forEach(function(je){let We=Je.get(je).currentProgram;(We===void 0||We.isReady())&&j.delete(je)}),j.size===0){ee(z);return}setTimeout(Oe,10)}xt.get("KHR_parallel_shader_compile")!==null?Oe():setTimeout(Oe,10)})};let xa=null;function ba(z){xa&&xa(z)}function xr(){Ji.stop()}function va(){Ji.start()}let Ji=new im;Ji.setAnimationLoop(ba),typeof self<"u"&&Ji.setContext(self),this.setAnimationLoop=function(z){xa=z,Se.setAnimationLoop(z),z===null?Ji.stop():Ji.start()},Se.addEventListener("sessionstart",xr),Se.addEventListener("sessionend",va),this.render=function(z,Z){if(Z!==void 0&&Z.isCamera!==!0){ht("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;G!==null&&G.renderStart(z,Z);let ie=Se.enabled===!0&&Se.isPresenting===!0,j=E!==null&&(I===null||ie)&&E.begin(C,I);if(z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),Z.parent===null&&Z.matrixWorldAutoUpdate===!0&&Z.updateMatrixWorld(),Se.enabled===!0&&Se.isPresenting===!0&&(E===null||E.isCompositing()===!1)&&(Se.cameraAutoUpdate===!0&&Se.updateCamera(Z),Z=Se.getCamera()),z.isScene===!0&&z.onBeforeRender(C,z,Z,I),w=ce.get(z,M.length),w.init(Z),w.state.textureUnits=nt.getTextureUnits(),M.push(w),Ce.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),Z.isArrayCamera?Me.setFromArrayCamera(Z):se.setFromProjectionMatrix(Ce,li,Z.reversedDepth),Ne=this.localClippingEnabled,Te=he.init(this.clippingPlanes,Ne),S=Ue.get(z,b.length),S.init(),b.push(S),this.info.render.frame++,Se.enabled===!0&&Se.isPresenting===!0){let je=C.xr.getDepthSensingMesh();je!==null&&br(je,Z,-1/0,C.sortObjects)}br(z,Z,0,C.sortObjects),S.finish(),G!==null&&G.updateLights(w.state.lightsArray),C.sortObjects===!0&&S.sort(re,ae),Mt=Se.enabled===!1||Se.isPresenting===!1||Se.hasDepthSensing()===!1,Mt&&Ye.addToRenderList(S,z),this.info.autoReset===!0&&this.info.reset(),Te===!0&&he.beginShadows();let ee=w.state.shadowsArray;if(De.render(ee,z,Z),Te===!0&&he.endShadows(),(j&&E.hasRenderPass())===!1){let je=S.opaque,Be=S.transmissive;if(w.setupLights(),Z.isArrayCamera){let We=Z.cameras;if(Be.length>0)for(let it=0,ft=We.length;it<ft;it++){let It=We[it];P(je,Be,z,It)}Mt&&Ye.render(z);for(let it=0,ft=We.length;it<ft;it++){let It=We[it];ya(S,z,It,It.viewport)}}else Be.length>0&&P(je,Be,z,Z),Mt&&Ye.render(z),ya(S,z,Z)}I!==null&&T===0&&(nt.updateMultisampleRenderTarget(I),nt.updateRenderTargetMipmap(I)),j&&E.end(C),z.isScene===!0&&z.onAfterRender(C,z,Z),Ae.resetDefaultState(),N=-1,X=null,M.pop(),M.length>0?(w=M[M.length-1],nt.setTextureUnits(w.state.textureUnits),Te===!0&&he.setGlobalState(C.clippingPlanes,w.state.camera)):w=null,b.pop(),b.length>0?S=b[b.length-1]:S=null,G!==null&&G.renderEnd()};function br(z,Z,ie,j){if(z.visible===!1)return;if(z.layers.test(Z.layers)){if(z.isGroup)ie=z.renderOrder;else if(z.isLOD)z.autoUpdate===!0&&z.update(Z);else if(z.isLight)w.pushLight(z),z.castShadow&&w.pushShadow(z);else if(z.isSprite){let je=Z.isArrayCamera?Me:se;if(!z.frustumCulled||z.intersectsFrustum(je)){j&&Xe.setFromMatrixPosition(z.matrixWorld).applyMatrix4(Ce);let Be=xe.update(z),We=z.material;We.visible&&S.push(z,Be,We,ie,Xe.z,null,Z)}}else if(z.isMesh||z.isLine||z.isPoints){let je=Z.isArrayCamera?Me:se;if(!z.frustumCulled||z.intersectsFrustum(je)){let Be=xe.update(z),We=z.material;if(j&&(z.boundingSphere!==void 0?(z.boundingSphere===null&&z.computeBoundingSphere(),Xe.copy(z.boundingSphere.center)):(Be.boundingSphere===null&&Be.computeBoundingSphere(),Xe.copy(Be.boundingSphere.center)),Xe.applyMatrix4(z.matrixWorld).applyMatrix4(Ce)),Array.isArray(We)){let it=Be.groups;for(let ft=0,It=it.length;ft<It;ft++){let tt=it[ft],Rt=We[tt.materialIndex];Rt&&Rt.visible&&S.push(z,Be,Rt,ie,Xe.z,tt,Z)}}else We.visible&&S.push(z,Be,We,ie,Xe.z,null,Z)}}}let Oe=z.children;for(let je=0,Be=Oe.length;je<Be;je++)br(Oe[je],Z,ie,j)}function ya(z,Z,ie,j){let{opaque:ee,transmissive:Oe,transparent:je}=z;w.setupLightsView(ie),Te===!0&&he.setGlobalState(C.clippingPlanes,ie),j&&Ie.viewport(K.copy(j)),ee.length>0&&H(ee,Z,ie),Oe.length>0&&H(Oe,Z,ie),je.length>0&&H(je,Z,ie),Ie.buffers.depth.setTest(!0),Ie.buffers.depth.setMask(!0),Ie.buffers.color.setMask(!0),Ie.setPolygonOffset(!1)}function P(z,Z,ie,j){if((ie.isScene===!0?ie.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[j.id]===void 0){let tt=xt.has("EXT_color_buffer_half_float")||xt.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[j.id]=new un(1,1,{generateMipmaps:!0,type:tt?bn:Fn,minFilter:us,samples:Math.max(4,Ut.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:zt.workingColorSpace})}let Oe=w.state.transmissionRenderTarget[j.id],je=j.viewport||K;Oe.setSize(je.z*C.transmissionResolutionScale,je.w*C.transmissionResolutionScale);let Be=C.getRenderTarget(),We=C.getActiveCubeFace(),it=C.getActiveMipmapLevel();C.setRenderTarget(Oe),C.getClearColor(B),ne=C.getClearAlpha(),ne<1&&C.setClearColor(16777215,.5),C.clear(),Mt&&Ye.render(ie);let ft=C.toneMapping;C.toneMapping=Gi;let It=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),w.setupLightsView(j),Te===!0&&he.setGlobalState(C.clippingPlanes,j),H(z,ie,j),nt.updateMultisampleRenderTarget(Oe),nt.updateRenderTargetMipmap(Oe),xt.has("WEBGL_multisampled_render_to_texture")===!1){let tt=!1;for(let Rt=0,mn=Z.length;Rt<mn;Rt++){let nn=Z[Rt],{object:Kt,geometry:Dn,material:Qe,group:Bn}=nn;if(Qe.side===Ht&&Kt.layers.test(j.layers)){let Gt=Qe.side;Qe.side=Mn,Qe.needsUpdate=!0,be(Kt,ie,j,Dn,Qe,Bn),Qe.side=Gt,Qe.needsUpdate=!0,tt=!0}}tt===!0&&(nt.updateMultisampleRenderTarget(Oe),nt.updateRenderTargetMipmap(Oe))}C.setRenderTarget(Be,We,it),C.setClearColor(B,ne),It!==void 0&&(j.viewport=It),C.toneMapping=ft}function H(z,Z,ie){let j=Z.isScene===!0?Z.overrideMaterial:null;for(let ee=0,Oe=z.length;ee<Oe;ee++){let je=z[ee],{object:Be,geometry:We,group:it}=je,ft=je.material;ft.allowOverride===!0&&j!==null&&(ft=j),Be.layers.test(ie.layers)&&be(Be,Z,ie,We,ft,it)}}function be(z,Z,ie,j,ee,Oe){G!==null&&ee.isNodeMaterial&&G.setObject(z,ee),z.onBeforeRender(C,Z,ie,j,ee,Oe),z.modelViewMatrix.multiplyMatrices(ie.matrixWorldInverse,z.matrixWorld),z.normalMatrix.getNormalMatrix(z.modelViewMatrix),ee.onBeforeRender(C,Z,ie,j,z,Oe),ee.transparent===!0&&ee.side===Ht&&ee.forceSinglePass===!1?(ee.side=Mn,ee.needsUpdate=!0,C.renderBufferDirect(ie,Z,j,ee,z,Oe),ee.side=zs,ee.needsUpdate=!0,C.renderBufferDirect(ie,Z,j,ee,z,Oe),ee.side=Ht):C.renderBufferDirect(ie,Z,j,ee,z,Oe),z.onAfterRender(C,Z,ie,j,ee,Oe)}function ue(z){let Z=0;for(let ie of z)ie.texture!==null&&Z++;return Z}function He(z,Z,ie){Z.isScene!==!0&&(Z=pt);let j=Je.get(z),ee=w.state.lights,Oe=w.state.shadowsArray,je=ee.state.version,Be=de.getParameters(z,ee.state,Oe,Z,ie,w.state.lightProbeGridArray),We=de.getProgramCacheKey(Be),it=j.programs;j.environment=z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial?Z.environment:null,j.fog=Z.fog;let ft=z.isMeshStandardMaterial||z.isMeshLambertMaterial&&!z.envMap||z.isMeshPhongMaterial&&!z.envMap;j.envMap=D.get(z.envMap||j.environment,ft),j.envMapRotation=j.environment!==null&&z.envMap===null?Z.environmentRotation:z.envMapRotation,it===void 0&&(z.addEventListener("dispose",bt),it=new Map,j.programs=it,j.programVariants=new Map);let It=it.get(We);if(It!==void 0){if(j.currentProgram===It&&j.lightsStateVersion===je)return qt(z,Be),It}else Be.uniforms=de.getUniforms(z),G!==null&&z.isNodeMaterial&&G.build(z,ie,Be),z.onBeforeCompile(Be,C),It=de.acquireProgram(Be,We),it.set(We,It),j.uniforms=Be.uniforms;let tt=j.uniforms;return(!z.isShaderMaterial&&!z.isRawShaderMaterial||z.clipping===!0)&&(tt.clippingPlanes=he.uniform),qt(z,Be),j.needsLights=hn(z),j.lightsStateVersion=je,j.needsLights&&(tt.ambientLightColor.value=ee.state.ambient,tt.sunLights.value=ee.state.sun,tt.sunLightShadows.value=ee.state.sunShadow,tt.directionalLights.value=ee.state.directional,tt.directionalLightShadows.value=ee.state.directionalShadow,tt.spotLights.value=ee.state.spot,tt.spotLightShadows.value=ee.state.spotShadow,tt.rectAreaLights.value=ee.state.rectArea,tt.ltc_1.value=ee.state.rectAreaLTC1,tt.ltc_2.value=ee.state.rectAreaLTC2,tt.pointLights.value=ee.state.point,tt.pointLightShadows.value=ee.state.pointShadow,tt.hemisphereLights.value=ee.state.hemi,tt.sunShadowMatrix.value=ee.state.sunShadowMatrix,tt.sunShadowCascade.value=ee.state.sunShadowCascade,tt.directionalShadowMatrix.value=ee.state.directionalShadowMatrix,tt.spotLightMatrix.value=ee.state.spotLightMatrix,tt.spotLightMap.value=ee.state.spotLightMap,tt.pointShadowMatrix.value=ee.state.pointShadowMatrix),j.numLightProbeGrids=ue(w.state.lightProbeGridArray),j.currentProgram=It,j.uniformsList=null,It}function mt(z,Z,ie,j,ee){let Oe=Je.get(z),je=Oe.currentProgram.id+","+j+","+ee,Be=Oe.programVariants.get(je);return Be===void 0?(Be=He(z,Z,ie),Oe.programVariants.set(je,Be)):(Oe.currentProgram=Be,Oe.uniformsList=null,Oe.outputColorSpace=j,Oe.toneMapping=ee),Be}function St(z){if(z.uniformsList===null){let Z=z.currentProgram.getUniforms();z.uniformsList=ra.seqWithValue(Z.seq,z.uniforms)}return z.uniformsList}function qt(z,Z){let ie=Je.get(z);ie.outputColorSpace=Z.outputColorSpace,ie.batching=Z.batching,ie.batchingColor=Z.batchingColor,ie.instancing=Z.instancing,ie.instancingColor=Z.instancingColor,ie.instancingMorph=Z.instancingMorph,ie.skinning=Z.skinning,ie.morphTargets=Z.morphTargets,ie.morphNormals=Z.morphNormals,ie.morphColors=Z.morphColors,ie.morphTargetsCount=Z.morphTargetsCount,ie.numClippingPlanes=Z.numClippingPlanes,ie.numIntersection=Z.numClipIntersection,ie.vertexAlphas=Z.vertexAlphas,ie.vertexTangents=Z.vertexTangents,ie.toneMapping=Z.toneMapping}function ge(z,Z,ie,j,ee){Z.isScene!==!0&&(Z=pt),nt.resetTextureUnits();let Oe=Z.fog,je=j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial?Z.environment:null,Be=I===null?C.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:zt.workingColorSpace,We=j.isMeshStandardMaterial||j.isMeshLambertMaterial&&!j.envMap||j.isMeshPhongMaterial&&!j.envMap,it=D.get(j.envMap||je,We),ft=j.vertexColors===!0&&!!ie.attributes.color&&ie.attributes.color.itemSize===4,It=!!ie.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),tt=!!ie.morphAttributes.position,Rt=!!ie.morphAttributes.normal,mn=!!ie.morphAttributes.color,nn=Gi;j.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(nn=C.toneMapping);let Kt=ie.morphAttributes.position||ie.morphAttributes.normal||ie.morphAttributes.color,Dn=Kt!==void 0?Kt.length:0,Qe=Je.get(j),Bn=w.state.lights;if(Te===!0&&(Ne===!0||z!==X)){let sn=z===X&&j.id===N;he.setState(j,z,sn)}let Gt=!1,Fs=!1;j.version===Qe.__version?Qe.needsLights&&Qe.lightsStateVersion!==Bn.state.version||ee.isBatchedMesh&&Qe.batching===!1||!ee.isBatchedMesh&&Qe.batching===!0||ee.isBatchedMesh&&Qe.batchingColor===!0&&ee._colorsTexture===null||ee.isBatchedMesh&&Qe.batchingColor===!1&&ee._colorsTexture!==null||ee.isInstancedMesh&&Qe.instancing===!1||!ee.isInstancedMesh&&Qe.instancing===!0||ee.isSkinnedMesh&&Qe.skinning===!1||!ee.isSkinnedMesh&&Qe.skinning===!0||ee.isInstancedMesh&&Qe.instancingColor===!0&&ee.instanceColor===null||ee.isInstancedMesh&&Qe.instancingColor===!1&&ee.instanceColor!==null||ee.isInstancedMesh&&Qe.instancingMorph===!0&&ee.morphTexture===null||ee.isInstancedMesh&&Qe.instancingMorph===!1&&ee.morphTexture!==null||Qe.envMap!==it||j.fog===!0&&Qe.fog!==Oe||Qe.numClippingPlanes!==void 0&&(Qe.numClippingPlanes!==he.numPlanes||Qe.numIntersection!==he.numIntersection)||Qe.vertexAlphas!==ft||Qe.vertexTangents!==It||Qe.morphTargets!==tt||Qe.morphNormals!==Rt||Qe.morphColors!==mn||Qe.morphTargetsCount!==Dn||Qe.numLightProbeGrids!==ue(w.state.lightProbeGridArray)?Gt=!0:(Qe.outputColorSpace!==Be||Qe.toneMapping!==nn)&&(Fs=!0):(Gt=!0,Qe.__version=j.version);let Nn=Qe.currentProgram;(Gt===!0||Fs===!0)&&(Nn=Fs===!0?mt(j,Z,ee,Be,nn):He(j,Z,ee),G&&j.isNodeMaterial&&G.onUpdateProgram(j,Nn,Qe));let tl=!1,bs=!1,Os=!1,kt=Nn.getUniforms(),wn=Qe.uniforms;if(Ie.useProgram(Nn.program)&&(tl=!0,bs=!0,Os=!0),j.id!==N&&(N=j.id,bs=!0),tl||X!==z){Ie.buffers.depth.getReversed()&&z.reversedDepth!==!0&&(z._reversedDepth=!0,z.updateProjectionMatrix()),kt.setValue(q,"projectionMatrix",z.projectionMatrix),kt.setValue(q,"viewMatrix",z.matrixWorldInverse);let vn=kt.map.cameraPosition;vn!==void 0&&vn.setValue(q,lt.setFromMatrixPosition(z.matrixWorld)),Ut.logarithmicDepthBuffer&&kt.setValue(q,"logDepthBufFC",2/(Math.log(z.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&kt.setValue(q,"isOrthographic",z.isOrthographicCamera===!0),X!==z&&(X=z,bs=!0,Os=!0)}if(Qe.needsLights&&(Bn.state.sunShadowMap.length>0&&kt.setValue(q,"sunShadowMap",Bn.state.sunShadowMap,nt),Bn.state.directionalShadowMap.length>0&&kt.setValue(q,"directionalShadowMap",Bn.state.directionalShadowMap,nt),Bn.state.spotShadowMap.length>0&&kt.setValue(q,"spotShadowMap",Bn.state.spotShadowMap,nt),Bn.state.pointShadowMap.length>0&&kt.setValue(q,"pointShadowMap",Bn.state.pointShadowMap,nt)),ee.isSkinnedMesh){kt.setOptional(q,ee,"bindMatrix"),kt.setOptional(q,ee,"bindMatrixInverse");let sn=ee.skeleton;sn&&(sn.boneTexture===null&&sn.computeBoneTexture(),kt.setValue(q,"boneTexture",sn.boneTexture,nt))}ee.isBatchedMesh&&(kt.setOptional(q,ee,"batchingTexture"),kt.setValue(q,"batchingTexture",ee._matricesTexture,nt),kt.setOptional(q,ee,"batchingIdTexture"),kt.setValue(q,"batchingIdTexture",ee._indirectTexture,nt),kt.setOptional(q,ee,"batchingColorTexture"),ee._colorsTexture!==null&&kt.setValue(q,"batchingColorTexture",ee._colorsTexture,nt));let pi=ie.morphAttributes;if((pi.position!==void 0||pi.normal!==void 0||pi.color!==void 0)&&W.update(ee,ie,Nn),(bs||Qe.receiveShadow!==ee.receiveShadow)&&(Qe.receiveShadow=ee.receiveShadow,kt.setValue(q,"receiveShadow",ee.receiveShadow)),(j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial)&&j.envMap===null&&Z.environment!==null&&(wn.envMapIntensity.value=Z.environmentIntensity),wn.dfgLUT!==void 0&&(wn.dfgLUT.value=G1()),bs){if(kt.setValue(q,"toneMappingExposure",C.toneMappingExposure),Qe.needsLights&&vt(wn,Os),Oe&&j.fog===!0&&Pe.refreshFogUniforms(wn,Oe),Pe.refreshMaterialUniforms(wn,j,J,Y,w.state.transmissionRenderTarget[z.id]),Qe.needsLights&&Qe.numLightProbeGrids>0){let sn=_,vn=0;for(let Ei of w.state.lightProbeGridArray)Ei.texture!==null&&(sn.textures[vn]=Ei.texture,sn.min[vn]=Ei.boundingBox.min,sn.max[vn]=Ei.boundingBox.max,sn.resolution[vn]=Ei.resolution,sn.intensity[vn]=Ei.intensity,vn++);for(let Ei in sn)sn[Ei].length=vn;wn.probesSH.value=sn.textures,wn.probesMin.value=sn.min,wn.probesMax.value=sn.max,wn.probesResolution.value=sn.resolution,wn.probesIntensity.value=sn.intensity}ra.upload(q,St(Qe),wn,nt)}if(j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(ra.upload(q,St(Qe),wn,nt),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&kt.setValue(q,"center",ee.center),kt.setValue(q,"modelViewMatrix",ee.modelViewMatrix),kt.setValue(q,"normalMatrix",ee.normalMatrix),kt.setValue(q,"modelMatrix",ee.matrixWorld),j.uniformsGroups!==void 0){let sn=j.uniformsGroups;for(let vn=0,Ei=sn.length;vn<Ei;vn++){let qd=sn[vn];Fe.update(qd,Nn),Fe.bind(qd,Nn)}}return Nn}function vt(z,Z){z.ambientLightColor.needsUpdate=Z,z.sunLights.needsUpdate=Z,z.sunLightShadows.needsUpdate=Z,z.directionalLights.needsUpdate=Z,z.directionalLightShadows.needsUpdate=Z,z.pointLights.needsUpdate=Z,z.pointLightShadows.needsUpdate=Z,z.spotLights.needsUpdate=Z,z.spotLightShadows.needsUpdate=Z,z.rectAreaLights.needsUpdate=Z,z.hemisphereLights.needsUpdate=Z}function hn(z){return z.isMeshLambertMaterial||z.isMeshToonMaterial||z.isMeshPhongMaterial||z.isMeshStandardMaterial||z.isShadowMaterial||z.isShaderMaterial&&z.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(z,Z,ie){let j=Je.get(z);j.__autoAllocateDepthBuffer=z.resolveDepthBuffer===!1,j.__autoAllocateDepthBuffer===!1&&(j.__useRenderToTexture=!1),Je.get(z.texture).__webglTexture=Z,Je.get(z.depthTexture).__webglTexture=j.__autoAllocateDepthBuffer?void 0:ie,j.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(z,Z){let ie=Je.get(z);ie.__webglFramebuffer=Z,ie.__useDefaultFramebuffer=Z===void 0},this.setRenderTarget=function(z,Z=0,ie=0){I=z,A=Z,T=ie;let j=null,ee=!1,Oe=!1;if(z){let Be=Je.get(z);if(Be.__useDefaultFramebuffer!==void 0){Ie.bindFramebuffer(q.FRAMEBUFFER,Be.__webglFramebuffer),K.copy(z.viewport),te.copy(z.scissor),we=z.scissorTest,Ie.viewport(K),Ie.scissor(te),Ie.setScissorTest(we),N=-1;return}else if(Be.__webglFramebuffer===void 0)nt.setupRenderTarget(z);else if(Be.__hasExternalTextures)nt.rebindTextures(z,Je.get(z.texture).__webglTexture,Je.get(z.depthTexture).__webglTexture);else if(z.depthBuffer){let ft=z.depthTexture;if(Be.__boundDepthTexture!==ft){if(ft!==null&&Je.has(ft)&&(z.width!==ft.image.width||z.height!==ft.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");nt.setupDepthRenderbuffer(z)}}let We=z.texture;(We.isData3DTexture||We.isDataArrayTexture||We.isCompressedArrayTexture)&&(Oe=!0);let it=Je.get(z).__webglFramebuffer;z.isWebGLCubeRenderTarget?(Array.isArray(it[Z])?j=it[Z][ie]:j=it[Z],ee=!0):z.samples>0&&nt.useMultisampledRTT(z)===!1?j=Je.get(z).__webglMultisampledFramebuffer:Array.isArray(it)?j=it[ie]:j=it,K.copy(z.viewport),te.copy(z.scissor),we=z.scissorTest}else K.copy(oe).multiplyScalar(J).round(),te.copy(pe).multiplyScalar(J).round(),we=_e;if(ie!==0&&(j=k),Ie.bindFramebuffer(q.FRAMEBUFFER,j)&&Ie.drawBuffers(z,j),Ie.viewport(K),Ie.scissor(te),Ie.setScissorTest(we),ee){let Be=Je.get(z.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Be.__webglTexture,ie)}else if(Oe){let Be=Z;for(let We=0;We<z.textures.length;We++){let it=Je.get(z.textures[We]);q.framebufferTextureLayer(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0+We,it.__webglTexture,ie,Be)}}else if(z!==null&&ie!==0){let Be=Je.get(z.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,Be.__webglTexture,ie)}N=-1};function gn(z){let Z=Je.get(z);return(Z.__readFormat!==z.format||Z.__readType!==z.type)&&(Z.__readFormat=z.format,Z.__readType=z.type,Z.__formatReadable=Ut.textureFormatReadable(z.format),Z.__typeReadable=Ut.textureTypeReadable(z.type)),Z}this.readRenderTargetPixels=function(z,Z,ie,j,ee,Oe,je,Be=0){if(!(z&&z.isWebGLRenderTarget)){ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let We=Je.get(z).__webglFramebuffer;if(z.isWebGLCubeRenderTarget&&je!==void 0&&(We=We[je]),Array.isArray(We)&&(We=We[0]),We){let it=Ie.getBoundFramebuffer(q.READ_FRAMEBUFFER);Ie.bindFramebuffer(q.READ_FRAMEBUFFER,We);try{let ft=z.textures[Be],It=ft.format,tt=ft.type;z.textures.length>1&&q.readBuffer(q.COLOR_ATTACHMENT0+Be);let Rt=gn(ft);if(Rt.__formatReadable===!1){ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Rt.__typeReadable===!1){ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Z>=0&&Z<=z.width-j&&ie>=0&&ie<=z.height-ee&&q.readPixels(Z,ie,j,ee,Re.convert(It),Re.convert(tt),Oe)}finally{Ie.bindFramebuffer(q.READ_FRAMEBUFFER,it)}}},this.readRenderTargetPixelsAsync=async function(z,Z,ie,j,ee,Oe,je,Be=0){if(!(z&&z.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let We=Je.get(z).__webglFramebuffer;if(z.isWebGLCubeRenderTarget&&je!==void 0&&(We=We[je]),Array.isArray(We)&&(We=We[0]),We)if(Z>=0&&Z<=z.width-j&&ie>=0&&ie<=z.height-ee){let it=Ie.getBoundFramebuffer(q.READ_FRAMEBUFFER);Ie.bindFramebuffer(q.READ_FRAMEBUFFER,We);let ft=z.textures[Be],It=ft.format,tt=ft.type;z.textures.length>1&&q.readBuffer(q.COLOR_ATTACHMENT0+Be);let Rt=gn(ft);if(Rt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Rt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let mn=q.createBuffer();q.bindBuffer(q.PIXEL_PACK_BUFFER,mn),q.bufferData(q.PIXEL_PACK_BUFFER,Oe.byteLength,q.STREAM_READ),q.readPixels(Z,ie,j,ee,Re.convert(It),Re.convert(tt),0),q.bindBuffer(q.PIXEL_PACK_BUFFER,null),Ie.bindFramebuffer(q.READ_FRAMEBUFFER,it);let nn=q.fenceSync(q.SYNC_GPU_COMMANDS_COMPLETE,0);return q.flush(),await Ap(q,nn,4),q.bindBuffer(q.PIXEL_PACK_BUFFER,mn),q.getBufferSubData(q.PIXEL_PACK_BUFFER,0,Oe),q.bindBuffer(q.PIXEL_PACK_BUFFER,null),q.deleteBuffer(mn),q.deleteSync(nn),Oe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(z,Z=null,ie=0){let j=Math.pow(2,-ie),ee=Math.floor(z.image.width*j),Oe=Math.floor(z.image.height*j),je=Z!==null?Z.x:0,Be=Z!==null?Z.y:0;nt.setTexture2D(z,0),Ie.activeTexture(q.TEXTURE0),q.copyTexSubImage2D(q.TEXTURE_2D,ie,0,0,je,Be,ee,Oe),Ie.unbindTexture()},this.copyTextureToTexture=function(z,Z,ie=null,j=null,ee=0,Oe=0){let je,Be,We,it,ft,It,tt,Rt,mn,nn=z.isCompressedTexture?z.mipmaps[Oe]:z.image;if(ie!==null)je=ie.max.x-ie.min.x,Be=ie.max.y-ie.min.y,We=ie.isBox3?ie.max.z-ie.min.z:1,it=ie.min.x,ft=ie.min.y,It=ie.isBox3?ie.min.z:0;else{let kt=Math.pow(2,-ee);je=Math.floor(z.width*kt),Be=Math.floor(z.height*kt),z.isDataArrayTexture?We=nn.depth:z.isData3DTexture?We=Math.floor(nn.depth*kt):We=1,it=0,ft=0,It=0}j!==null?(tt=j.x,Rt=j.y,mn=j.z):(tt=0,Rt=0,mn=0);let Kt=Re.convert(Z.format),Dn=Re.convert(Z.type),Qe;Z.isData3DTexture?(nt.setTexture3D(Z,0),Qe=q.TEXTURE_3D):Z.isDataArrayTexture||Z.isCompressedArrayTexture?(nt.setTexture2DArray(Z,0),Qe=q.TEXTURE_2D_ARRAY):(nt.setTexture2D(Z,0),Qe=q.TEXTURE_2D),Ie.activeTexture(q.TEXTURE0),Ie.pixelStorei(q.UNPACK_FLIP_Y_WEBGL,Z.flipY),Ie.pixelStorei(q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),Ie.pixelStorei(q.UNPACK_ALIGNMENT,Z.unpackAlignment);let Bn=Ie.getParameter(q.UNPACK_ROW_LENGTH),Gt=Ie.getParameter(q.UNPACK_IMAGE_HEIGHT),Fs=Ie.getParameter(q.UNPACK_SKIP_PIXELS),Nn=Ie.getParameter(q.UNPACK_SKIP_ROWS),tl=Ie.getParameter(q.UNPACK_SKIP_IMAGES);Ie.pixelStorei(q.UNPACK_ROW_LENGTH,nn.width),Ie.pixelStorei(q.UNPACK_IMAGE_HEIGHT,nn.height),Ie.pixelStorei(q.UNPACK_SKIP_PIXELS,it),Ie.pixelStorei(q.UNPACK_SKIP_ROWS,ft),Ie.pixelStorei(q.UNPACK_SKIP_IMAGES,It);let bs=z.isDataArrayTexture||z.isData3DTexture,Os=Z.isDataArrayTexture||Z.isData3DTexture;if(z.isDepthTexture){let kt=Je.get(z),wn=Je.get(Z),pi=Je.get(kt.__renderTarget),sn=Je.get(wn.__renderTarget);Ie.bindFramebuffer(q.READ_FRAMEBUFFER,pi.__webglFramebuffer),Ie.bindFramebuffer(q.DRAW_FRAMEBUFFER,sn.__webglFramebuffer);for(let vn=0;vn<We;vn++)bs&&(q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,Je.get(z).__webglTexture,ee,It+vn),q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,Je.get(Z).__webglTexture,Oe,mn+vn)),q.blitFramebuffer(it,ft,it+je,ft+Be,tt,Rt,tt+je,Rt+Be,q.DEPTH_BUFFER_BIT,q.NEAREST);Ie.bindFramebuffer(q.READ_FRAMEBUFFER,null),Ie.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else if(ee!==0||z.isRenderTargetTexture||Je.has(z)){let kt=Je.get(z),wn=Je.get(Z);Ie.bindFramebuffer(q.READ_FRAMEBUFFER,V),Ie.bindFramebuffer(q.DRAW_FRAMEBUFFER,$);for(let pi=0;pi<We;pi++)bs?q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,kt.__webglTexture,ee,It+pi):q.framebufferTexture2D(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,kt.__webglTexture,ee),Os?q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,wn.__webglTexture,Oe,mn+pi):q.framebufferTexture2D(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,wn.__webglTexture,Oe),ee!==0?q.blitFramebuffer(it,ft,it+je,ft+Be,tt,Rt,tt+je,Rt+Be,q.COLOR_BUFFER_BIT,q.NEAREST):Os?q.copyTexSubImage3D(Qe,Oe,tt,Rt,mn+pi,it,ft,je,Be):q.copyTexSubImage2D(Qe,Oe,tt,Rt,it,ft,je,Be);Ie.bindFramebuffer(q.READ_FRAMEBUFFER,null),Ie.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else Os?z.isDataTexture||z.isData3DTexture?q.texSubImage3D(Qe,Oe,tt,Rt,mn,je,Be,We,Kt,Dn,nn.data):Z.isCompressedArrayTexture?q.compressedTexSubImage3D(Qe,Oe,tt,Rt,mn,nn.width,nn.height,We,Kt,nn.data):q.texSubImage3D(Qe,Oe,tt,Rt,mn,je,Be,We,Kt,Dn,nn):z.isDataTexture?q.texSubImage2D(q.TEXTURE_2D,Oe,tt,Rt,je,Be,Kt,Dn,nn.data):z.isCompressedTexture?q.compressedTexSubImage2D(q.TEXTURE_2D,Oe,tt,Rt,nn.width,nn.height,Kt,nn.data):q.texSubImage2D(q.TEXTURE_2D,Oe,tt,Rt,je,Be,Kt,Dn,nn);Ie.pixelStorei(q.UNPACK_ROW_LENGTH,Bn),Ie.pixelStorei(q.UNPACK_IMAGE_HEIGHT,Gt),Ie.pixelStorei(q.UNPACK_SKIP_PIXELS,Fs),Ie.pixelStorei(q.UNPACK_SKIP_ROWS,Nn),Ie.pixelStorei(q.UNPACK_SKIP_IMAGES,tl),Oe===0&&Z.generateMipmaps===!0&&Z.mipmapsAutoUpdate===!0&&q.generateMipmap(Qe),Ie.unbindTexture()},this.initRenderTarget=function(z){Je.get(z).__webglFramebuffer===void 0&&nt.setupRenderTarget(z)},this.initTexture=function(z){z.isCubeTexture?nt.setTextureCube(z,0):z.isData3DTexture?nt.setTexture3D(z,0):z.isDataArrayTexture||z.isCompressedArrayTexture?nt.setTexture2DArray(z,0):nt.setTexture2D(z,0),Ie.unbindTexture()},this.resetState=function(){A=0,T=0,I=null,Ie.reset(),Ae.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return li}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=zt._getDrawingBufferColorSpace(e),t.unpackColorSpace=zt._getUnpackColorSpace()}};var Fo=new O;function hi(s,e,t,n,i,r){let a=2*Math.PI*i/4,o=Math.max(r-2*i,0),l=Math.PI/4;Fo.copy(e),Fo[n]=0,Fo.normalize();let c=.5*a/(a+o),h=1-Fo.angleTo(s)/l;return Math.sign(Fo[t])===1?h*c:o/(a+o)+c+c*(1-h)}var Sh=class s extends wt{constructor(e=1,t=1,n=1,i=2,r=.1){let a=i*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:i,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new O,c=new O,h=new O(e,t,n).divideScalar(2).subScalar(r),d=this.attributes.position.array,u=this.attributes.normal.array,f=this.attributes.uv.array,p=d.length/6,x=new O,m=.5/a;for(let g=0,v=0;g<d.length;g+=3,v+=2)switch(l.fromArray(d,g),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),d[g+0]=h.x*Math.sign(l.x)+c.x*r,d[g+1]=h.y*Math.sign(l.y)+c.y*r,d[g+2]=h.z*Math.sign(l.z)+c.z*r,u[g+0]=c.x,u[g+1]=c.y,u[g+2]=c.z,Math.floor(g/p)){case 0:x.set(1,0,0),f[v+0]=hi(x,c,"z","y",r,n),f[v+1]=1-hi(x,c,"y","z",r,t);break;case 1:x.set(-1,0,0),f[v+0]=1-hi(x,c,"z","y",r,n),f[v+1]=1-hi(x,c,"y","z",r,t);break;case 2:x.set(0,1,0),f[v+0]=1-hi(x,c,"x","z",r,e),f[v+1]=hi(x,c,"z","x",r,n);break;case 3:x.set(0,-1,0),f[v+0]=1-hi(x,c,"x","z",r,e),f[v+1]=1-hi(x,c,"z","x",r,n);break;case 4:x.set(0,0,1),f[v+0]=1-hi(x,c,"x","y",r,e),f[v+1]=1-hi(x,c,"y","x",r,t);break;case 5:x.set(0,0,-1),f[v+0]=hi(x,c,"x","y",r,e),f[v+1]=1-hi(x,c,"y","x",r,t);break}}static fromJSON(e){return new s(e.width,e.height,e.depth,e.segments,e.radius)}};function ui(s,e=!1){let t=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},a={},o=s[0].morphTargetsRelative,l=new Ot;l.morphTargetsRelative=o;let c=0;for(let h=0;h<s.length;++h){let d=s[h],u=0,f=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in d.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(d.attributes[p]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in d.morphAttributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[p].length!==s[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(d.morphAttributes[p]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let p;if(t)p=d.index.count;else if(d.attributes.position!==void 0)p=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(t){let h=0,d=[];for(let u=0;u<s.length;++u){let f=s[u].index;for(let p=0;p<f.count;++p)d.push(f.getX(p)+h);h+=s[u].attributes.position.count}l.setIndex(d)}for(let h in r){let d=pm(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(let h in a){let d=a[h][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<d;++u){let f=[];for(let x=0;x<a[h].length;++x)f.push(a[h][x][u]);let p=pm(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function pm(s){let e,t,n,i=-1,r=0;for(let c=0;c<s.length;++c){let h=s[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let d=h.isInterleavedBufferAttribute?Pn:h.gpuType;if(i===-1&&(i=d),i!==d)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let a=new e(r),o=new Vt(a,t,n),l=0;for(let c=0;c<s.length;++c){let h=s[c];if(h.isInterleavedBufferAttribute){let d=l/t;for(let u=0,f=h.count;u<f;u++)for(let p=0;p<t;p++){let x=h.getComponent(u,p);o.setComponent(u+d,p,x)}}else a.set(h.array,l);l+=h.count*t}return i!==void 0&&(o.gpuType=i),o}var xm=new Float64Array(1),mm=new Int32Array(xm.buffer);function bm(s,e=1e-4){e=Math.max(e,Number.EPSILON);let t=s.getIndex(),n=Object.values(s.attributes),i=0;for(let w of n)i+=w.itemSize;let r=n.length>0?n[0].count:0,a=t?t.count:r,o=e*.5,l=Math.pow(10,Math.log10(1/e)),c=o*l,h=new Float64Array(r*i),d=0;for(let w of n){let b=w.itemSize;for(let M=0;M<r;M++)for(let E=0;E<b;E++){let C=Math.trunc(w.getComponent(M,E)*l+c)+0;h[M*i+d+E]=C===C?C:.5}d+=b}let u=1;for(;u<r*2;)u<<=1;let f=u-1,p=new Uint32Array(u).fill(4294967295),x=new Uint32Array(r).fill(4294967295),m=new Uint32Array(r),g=new Uint32Array(a),v=0;for(let w=0;w<a;w++){let b=t?t.getX(w):w,M=x[b];if(M===4294967295){let E=b*i,C=-2128831035;for(let G=0;G<i;G++)xm[0]=h[E+G],C^=mm[0]^mm[1],C=Math.imul(C,2654435761),C^=C>>>16;C=Math.imul(C,2246822507),C^=C>>>13,C=Math.imul(C,3266489909),C^=C>>>16;let F=C&f;for(;;){let G=p[F];if(G===4294967295){m[v]=b,M=v++,p[F]=b;break}let k=G*i,V=!0;for(let $=0;$<i;$++)if(h[k+$]!==h[E+$]){V=!1;break}if(V){M=x[G];break}F=F+1&f}x[b]=M}g[w]=M}let y=m.subarray(0,v),_=new Map,S=s.clone();for(let w in s.attributes)S.setAttribute(w,gm(s.attributes[w],y,_));for(let w in s.morphAttributes)S.morphAttributes[w]=s.morphAttributes[w].map(b=>gm(b,y,_));return S.setIndex(v>65535?new er(g.buffer,1):new Qs(g,1)),S}function gm(s,e,t=new Map){let n=s.isInterleavedBufferAttribute,i=n?s.data:s,r=n?i.stride:s.itemSize,a=n?t.get(i):void 0;if(a===void 0){let l=new i.array.constructor(e.length*r);for(let c=0;c<e.length;c++)for(let h=0;h<r;h++)l[c*r+h]=i.array[e[c]*r+h];a=n?new i.constructor(l,r,i.meshPerAttribute):new s.constructor(l,s.itemSize,s.normalized,s.meshPerAttribute),a.setUsage(i.usage),n&&t.set(i,a)}let o=n?new s.constructor(a,s.itemSize,s.offset,s.normalized):a;return o.name=s.name,n||(o.gpuType=s.gpuType),o}var Et={real:!1,lite:!1},Ls=new WeakMap;function Yt(s,e={}){let t=Et.lite&&!((Ls.get(s)?.metalness??0)>.2||Ls.get(s)?.varied);if(!Et.real||t){let{roughness:r,metalness:a,...o}=e;return new Vn({map:s,...o})}let n=Ls.get(s),i=n?.bump&&n.varied?{roughness:1,metalness:1,roughnessMap:n.bump,metalnessMap:n.bump}:{roughness:n?.roughness??.85,metalness:n?.metalness??0};return new jn({map:s,...i,...n?.bump&&!Et.lite?{bumpMap:n.bump,bumpScale:n.bumpScale??1}:{},...e})}function wh(s,e,t=0){let n=s.attributes.position,i=new Float32Array(n.count*2),r=new O,a=new O,o=new O;for(let l=0;l<n.count;l+=3){r.fromBufferAttribute(n,l),a.fromBufferAttribute(n,l+1).sub(r),o.fromBufferAttribute(n,l+2).sub(r),a.cross(o);let c=Math.abs(a.x),h=Math.abs(a.y),d=Math.abs(a.z);for(let u=l;u<l+3;u++){let f=n.getX(u),p=n.getY(u),x=n.getZ(u);i[u*2]=(c>h&&c>d?x:f)*e+t,i[u*2+1]=(h>c&&h>d?x:p)*e+t*.7}}return s.setAttribute("uv",new Vt(i,2)),s}function vm(s,e,t,n,i){let r=Math.min(s,e,t),a=new Sh(s,e,t,r>.3&&Math.max(s,e,t)>.9?2:1,Math.min(.07,r*.3));return a.clearGroups(),wh(a.index?a.toNonIndexed():a,n,i)}var Oo=(s,e,t,n)=>(Pt(s*n+31,e*n+t*n*.7+17)+Pt(t*n+57,e*n-s*n*.6+91))/2-.5;function Bo(s,e,t,n,i=9){let r=bm(new ci(1,i).deleteAttribute("uv").deleteAttribute("normal")),a=r.attributes.position,o=new O,l=rn(s),c=l()*50;for(let h=0;h<a.count;h++){o.fromBufferAttribute(a,h);let d=1-e,u=Math.max(Math.abs(o.x),Math.abs(o.y),Math.abs(o.z));o.multiplyScalar(d+e/u*.85);let f=t*(Pt(Math.floor(o.y*7+Oo(o.x,o.y,o.z,1.5)*3)*3.7+c,5)-.5),p=1+Oo(o.x+c,o.y,o.z,1.3)*.6+Oo(o.x,o.y+c,o.z,3.5)*.24+Oo(o.x,o.y,o.z+c,9)*.09;o.x*=p+f,o.z*=p+f,o.y*=1+Oo(o.x+c,3,o.z,1.6)*.4,a.setXYZ(h,o.x,o.y,o.z)}return r.computeVertexNormals(),wh(r.toNonIndexed(),n,l())}function Ad(s,e,t,n){let i=s.attributes.position,r=s.attributes.normal,a=new O;for(let o=0;o<i.count;o++)a.set(i.getX(o)-e,i.getY(o)-t,i.getZ(o)-n).normalize(),a.y+=.5,a.normalize(),r.setXYZ(o,a.x,a.y,a.z);return s}var ca={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Hn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},V1=new or(-1,1,1,-1,0,1),Ed=class extends Ot{constructor(){super(),this.setAttribute("position",new at([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new at([0,2,0,0,2,0],2))}},H1=new Ed,$i=class{constructor(e){this._mesh=new ze(H1,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,V1)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var ha=class extends Hn{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof dn?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=fs.clone(e.uniforms),this.material=new dn({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new $i(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Go=class extends Hn{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let i=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),r.buffers.stencil.setFunc(i.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(i.EQUAL,1,4294967295),r.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),r.buffers.stencil.setLocked(!0)}},Th=class extends Hn{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var Ah=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new me);this._width=n.width,this._height=n.height,t=new un(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:bn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new ha(ca),this.copyPass.material.blending=cs,this.timer=new xo}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let i=0,r=this.passes.length;i<r;i++){let a=this.passes[i];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Go!==void 0&&(a instanceof Go?n=!0:a instanceof Th&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new me);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,i)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Eh=class extends Hn{constructor(e,t,n=null,i=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Le}render(e,t,n){let i=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=i}};var ym={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Le(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var ua=class s extends Hn{constructor(e,t=1,n,i){super(),this.strength=t,this.radius=n,this.threshold=i,this.resolution=e!==void 0?new me(e.x,e.y):new me(256,256),this.clearColor=new Le(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new un(r,a,{type:bn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let d=new un(r,a,{type:bn,depthBuffer:!1});d.texture.name="UnrealBloomPass.h"+h,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let u=new un(r,a,{type:bn,depthBuffer:!1});u.texture.name="UnrealBloomPass.v"+h,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),r=Math.round(r/2),a=Math.round(a/2)}let o=ym;this.highPassUniforms=fs.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new dn({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new me(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new O(1,1,1),new O(1,1,1),new O(1,1,1),new O(1,1,1),new O(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=fs.clone(ca.uniforms),this.blendMaterial=new dn({uniforms:this.copyUniforms,vertexShader:ca.vertexShader,fragmentShader:ca.fragmentShader,premultipliedAlpha:!0,blending:Dt,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Le,this._oldClearAlpha=1,this._basic=new Ze,this._fsQuad=new $i(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),i=Math.round(t/2);this.renderTargetBright.setSize(n,i);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,i),this.renderTargetsVertical[r].setSize(n,i),this.separableBlurMaterials[r].uniforms.invSize.value=new me(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(e,t,n,i,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=s.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=s.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let a=0;a<e;a++)t.push(.39894*Math.exp(-.5*a*a/(n*n))/n);let i=[],r=[];for(let a=1;a<e;a+=2){let o=t[a],l=a+1<e?t[a+1]:0,c=o+l;i.push((a*o+(a+1)*l)/c),r.push(c)}return new dn({defines:{KERNEL_PAIRS:i.length},uniforms:{colorTexture:{value:null},invSize:{value:new me(.5,.5)},direction:{value:new me(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:i},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new dn({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};ua.BlurDirectionX=new me(1,0);ua.BlurDirectionY=new me(0,1);var Vo={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var Ch=class extends Hn{constructor(){super(),this.isOutputPass=!0,this.uniforms=fs.clone(Vo.uniforms),this.material=new jr({name:Vo.name,uniforms:this.uniforms,vertexShader:Vo.vertexShader,fragmentShader:Vo.fragmentShader}),this._fsQuad=new $i(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},zt.getTransfer(this._outputColorSpace)===Ft&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===bo?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===vo?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===yo?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===hr?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===_o?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===So?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Mo&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var ms=(s,e,t)=>{let n=Math.imul(s+t*131,374761393)+Math.imul(e,668265263);return n=Math.imul(n^n>>>13,1274126177),((n^n>>>16)>>>0)/4294967296},Mm=(s,e,t,n,i)=>{let r=s*t,a=e*n,o=Math.floor(r),l=Math.floor(a),c=r-o,h=a-l,d=c*c*(3-2*c),u=h*h*(3-2*h),f=(o%t+t)%t,p=(l%n+n)%n,x=(f+1)%t,m=(p+1)%n,g=ms(f,p,i),v=ms(x,p,i),y=ms(f,m,i),_=ms(x,m,i);return g+(v-g)*d+(y-g)*u+(g-v-y+_)*d*u},en=(s,e,t,n,i,r=4)=>{let a=0,o=.5,l=0;for(let c=0;c<r;c++)a+=Mm(s,e,t<<c,n<<c,i+c)*o,l+=o,o*=.5;return a/l},Wn=(s,e,t)=>{let n=Math.max(0,Math.min(1,(t-s)/(e-s)));return n*n*(3-2*n)},Xn=s=>[s>>16&255,s>>8&255,s&255],di=(s,e,t)=>[s[0]+(e[0]-s[0])*t,s[1]+(e[1]-s[1])*t,s[2]+(e[2]-s[2])*t],fi=(s,e)=>[s[0]*e,s[1]*e,s[2]*e],ps=(s,e)=>{let t=Math.max(0,Math.min(.9999,e))*(s.length-1),n=Math.floor(t);return di(s[n],s[n+1],t-n)};function Rh(s,e=!0){let t=new nr(s);return t.wrapS=t.wrapT=Di,t.anisotropy=Et.lite?2:8,e&&(t.colorSpace=En),t}var zh=s=>{let e=document.createElement("canvas");return e.width=e.height=s,e};function wi(s,e,t){Et.lite&&s>128&&(s/=2);let n=zh(s),i=zh(s),r=n.getContext("2d"),a=i.getContext("2d"),o=r.createImageData(s,s),l=a.createImageData(s,s),c=!1;for(let d=0;d<s;d++)for(let u=0;u<s;u++){let f=e(u/s,d/s),p=(d*s+u)*4;o.data.set([f.c[0],f.c[1],f.c[2],f.a??255],p),f.r!==void 0&&(c=!0),l.data.set([(f.h??0)*255,(f.r??t.roughness)*255,(f.m??t.metalness??0)*255,255],p)}r.putImageData(o,0,0),a.putImageData(l,0,0);let h=Rh(n);return Ls.set(h,{roughness:t.roughness,metalness:t.metalness??0,bump:t.bump?Rh(i,!1):void 0,bumpScale:t.bump,varied:c}),h}function Ho(s,e,t,n=1){let i=zh(s),r=i.getContext("2d");t(r,rn(n));let a=r.getImageData(0,0,s,s),o=Xn(e);for(let c=0;c<a.data.length;c+=4){let h=a.data[c+3]/255;if(h<.98)for(let d=0;d<3;d++)a.data[c+d]=a.data[c+d]*h+o[d]*(1-h)}r.putImageData(a,0,0);let l=Rh(i);return Ls.set(l,{roughness:.75,metalness:0}),l}var Wo=(s,e=1)=>`rgb(${s.map(t=>Math.min(255,t*e)|0).join()})`;function _m(){let s=(f,p,x,m=.35,g=.52)=>wi(512,(v,y)=>{let _=v*2%1,S=y*3%1,w=Math.min(_,1-_)/2,b=Math.min(S,1-S)/3,M=1-Wn(.0015,.004,Math.min(w,b)),E=Math.abs(v*12%1-.5)/12,C=Math.abs(b-.014),F=1-Wn(.003,.0055,Math.hypot(E,C)),G=en(v,y,48,48,x+5,2),k=en(v,y,40,4,x+9,3),V=en(v,y,5,5,x+20,5),$=Wn(.66-p*.3,.8-p*.3,V*.72+k*.28+(M||F?.07:0)),A=Wn(.71,.74,en(v,y,22,22,x+33,3)),T=fi(f(v,y),.84+G*.18+k*.12);return T=di(T,[112,104,94],A*.7),T=di(T,ps([[52,28,17],[104,54,27],[138,78,40]],G*.6+k*.4),$),T=fi(T,(1-M*.6+F*.15)*(.62+.38*Wn(.3,.62,en(v,y,7,7,x+50,4)))),{c:T,h:.6-M*.6+F*.4-$*.16*G-A*.08,r:Math.min(1,Math.max($*.95,g-.12+G*.22+k*.12-A*.12)),m:Math.max(m,A*.85)*(1-$)}},{roughness:g,metalness:m,bump:1.6}),e=(f,p,x)=>{let m=Xn(f),g=Xn(p);return(v,y)=>di(m,g,Wn(.42,.58,en(v,y,3,3,x,3)))},t=f=>{let p=[12032620,8217152,13678732,5916464].map(Xn);return(x,m)=>{let g=en(x,m,3,3,f,3),v=en(x,m,4,4,f+40,3),y=en(x,m,5,5,f+80,3);return v>.57?p[1]:y>.6?p[3]:g>.55?p[2]:p[0]}},n=f=>{let p=[10631714,5917242,7304303,12610090,3955304,9208434,6957600,11569722].map(Xn);return(x,m)=>{let g=9,v=0;for(let y=-1;y<=1;y++)for(let _=-1;_<=1;_++){let S=Math.floor(x*6)+_,w=Math.floor(m*8)+y,b=(S+6)%6,M=(w+8)%8,E=Math.max(Math.abs(x*6-S-.2-ms(b,M,f)*.6),Math.abs(m*8-w-.2-ms(b,M,f+1)*.6));E<g&&(g=E,v=ms(b,M,f+2)*8|0)}return fi(p[v],g>.52?.5:1)}},i=(f,p,x)=>{let m=f.map(Xn),g=[2899222,5006372,7637560].map(Xn);return wi(512,(v,y)=>{let _=en(v,y,4,4,x+3,3)*.16,S=Math.abs(en(v+_,y,14,3,x,4)-.5)*3.4,w=en(v,y,40,20,x+7,3),b=Math.min(1,S*.8+w*.25),M=Wn(1-p-.08,1-p+.08,en(v,y,4,4,x+13,5)+(1-b)*.08);return{c:di(fi(ps(m,b),.8+w*.35),fi(ps(g,w),.75+b*.4),M),h:b*(1-M*.4)+M*w*.5}},{roughness:.95,bump:4})},r=wi(512,(f,p)=>{let x=en(f,p,4,4,41,6),m=1-Wn(0,.035,Math.abs(en(f+x*.1,p,5,5,47,4)-.5)),g=en(f,p,60,60,49,2),v=Wn(.6,.66,en(f,p,9,9,53,4)),y=fi(ps([3421231,5921362,8420720].map(Xn),x*1.4-.2),.78+g*.4);return y=di(y,[136,140,104],v*.3),{c:fi(y,1-m*.16),h:x*.8+g*.2-m*.12}},{roughness:.92,bump:4}),a=(f,p,x)=>Ho(256,f,(m,g)=>{let v=Xn(f),y=Xn(p);m.lineCap="round",m.strokeStyle="#3a2a1c",m.lineWidth=4,m.beginPath(),m.moveTo(128,0),m.lineTo(128,235),m.stroke();for(let _=4;_<236;_+=7)for(let S of[-1,1]){let w=(1-Math.abs(_/236-.35)*1.05)*112*(.8+g()*.3);for(let b=0;b<w;b+=3.2){let M=128+S*b,E=_+b*.55;m.strokeStyle=Wo(di(v,y,g()*.7+b/w*.3)),m.lineWidth=1.5;for(let C of[-1,1])m.beginPath(),m.moveTo(M,E),m.lineTo(M+S*(4+g()*5),E+C*5+5+g()*4),m.stroke()}}},x),o=Ho(256,3820060,(f,p)=>{for(let x=0;x<330;x++){let m=p()*6.28,g=Math.sqrt(p())*112,v=128+Math.cos(m)*g,y=128+Math.sin(m)*g;f.save(),f.translate(v,y),f.rotate(p()*6.28),f.fillStyle=Wo(ps([2504719,4875296,8361528].map(Xn),p())),f.beginPath(),f.ellipse(0,0,9+p()*5,4+p()*2,0,0,7),f.fill(),f.strokeStyle="#a0b46055",f.beginPath(),f.moveTo(-9,0),f.lineTo(9,0),f.stroke(),f.restore()}},5),l=Ho(256,3491868,(f,p)=>{for(let x=0;x<62;x++){let m=30+p()*196,g=90+p()*150,v=(p()-.5)*90,y=3+p()*4,_=f.createLinearGradient(0,256,0,256-g);_.addColorStop(0,"#1e2a10"),_.addColorStop(1,Wo(ps([5929516,9083974,11577440].map(Xn),p()))),f.fillStyle=_,f.beginPath(),f.moveTo(m-y,256),f.quadraticCurveTo(m,256-g*.6,m+v,256-g),f.quadraticCurveTo(m+y,256-g*.55,m+y,256),f.fill()}},7),c=Ho(256,2901016,(f,p)=>{f.strokeStyle="#5c5a2a",f.lineWidth=3,f.beginPath(),f.moveTo(128,256),f.lineTo(128,8),f.stroke();for(let x=238;x>8;x-=8){let m=1-x/256,g=116*Math.sin(Math.min(1,m*1.15+.12)*Math.PI)**.8;if(g>0)for(let v of[-1,1]){f.fillStyle=Wo(ps([1847312,3955746,7112248].map(Xn),m*.6+p()*.4),.6+m*.7);for(let y=0;y<g;y+=6){let _=5.5*(1-y/g)+1.5;f.beginPath(),f.ellipse(128+v*y,x-y*.32,4.4,_,v*.5,0,7),f.fill()}}}},9),h=f=>{let p=zh(128),x=p.getContext("2d"),m=x.createImageData(128,128);for(let g=0;g<128;g++)for(let v=0;v<128;v++)m.data.set([255,255,255,f(v/127,g/127)*255],(g*128+v)*4);return x.putImageData(m,0,0),Rh(p)},d=f=>h((p,x)=>Math.max(0,1-Math.hypot(p-.5,x-.5)*2)**f),u=wi(512,(f,p)=>{let x=Math.floor(p*8),m=Math.min(p*8%1,1-p*8%1),g=en(f+ms(x,1,3),p,5,90,61,3),v=1-Wn(.02,.06,m);return{c:fi(ps([4862496,8018490,10254928].map(Xn),g*.8+ms(x,2,3)*.3),1-v*.7),h:.7+g*.3-v*.7}},{roughness:.85,bump:2});return{liveries:[{name:"\u6C99\u6F20\u8FF7\u5F69",a:s(t(2),.1,2),b:s(t(9),.12,5),leg:s(t(14),.2,7)},{name:"\u7D05\u6A58\u93FD\u7532",a:s(e(9056028,10503206,3),.42,3),b:s(e(5461562,4672050,6),.4,6),leg:s(e(9451807,8138267,8),.5,8)},{name:"\u5783\u573E\u62FC\u88DD",a:s(n(3),.32,13),b:s(n(11),.36,15),leg:s(n(19),.4,17)}],metal:s(e(5000267,5920594,12),.3,12,.7,.48),dark:wi(128,(f,p)=>({c:fi([34,34,37],.8+en(f,p,16,16,3,3)*.5)}),{roughness:.6,metalness:.5}),brass:s(e(11041848,9201200,14),.08,14,.8,.36),tyre:wi(256,(f,p)=>{let x=en(f,p,30,30,6,3),m=Wn(.5,.7,en(f,p,5,5,8,4));return{c:di(fi([30,29,28],.8+x*.5),[84,70,52],m*.55),h:x}},{roughness:.95,bump:1.5}),hub:wi(256,(f,p)=>{let x=f-.5,m=p-.5,g=Math.hypot(x,m)*2,v=Math.atan2(m,x),y=Math.cos(v*8),_=en(f,p,20,20,7,3),S=g>.36&&g<.7&&y<.1,w=Math.abs(g-.27)<.035&&Math.cos(v*10)>.6,b=g>.84?[34,33,32]:g>.74?[132,126,116]:S?[18,17,16]:w?[150,144,132]:[96,92,86];return b=di(b,[92,58,34],Wn(.5,.75,_)*.5),{c:fi(b,.8+_*.4),h:S?0:g>.84?.5:w?1:.75}},{roughness:.55,metalness:.4,bump:2}),wood:u,glass:wi(64,(f,p)=>({c:di([44,66,76],[92,122,130],Wn(.4,.6,f+p-.5))}),{roughness:.08,metalness:.6}),solar:wi(256,(f,p)=>{let x=f*6%1,m=p*6%1,g=Math.min(x,1-x,m,1-m)<.03,v=Math.abs(f*60%1-.5)>.44;return{c:g?[150,158,170]:di(v?[38,62,118]:[16,34,82],[44,78,150],en(f,p,6,6,4,2)*.6)}},{roughness:.62,metalness:.25}),hazard:wi(256,(f,p)=>{let x=(f+p)*4%1,m=en(f,p,12,12,15,4),g=Wn(.56,.66,m);return{c:di(x<.5?[196,146,38]:[34,32,29],[100,70,48],g),h:1-g}},{roughness:.6,metalness:.3,bump:.8}),pine:i([1840400,4864042,8021072],.3,21),moss:i([1972752,4208682,6182208],.62,25),leafA:a(1454110,4879428,31),leafB:o,stone:r,brick:r,grass:l,fern:c,glow:d(2.4),soft:d(2),shaft:h((f,p)=>Math.sin(f*Math.PI)**1.6*(.55+.45*Mm(f,.5,9,1,4))*Math.min(1,p*4)*Math.min(1,(1-p)*2.6))}}var Sm=()=>Ho(256,5913116,(s,e)=>{for(let t=0;t<26;t++){s.save(),s.translate(20+e()*216,20+e()*216),s.rotate(e()*6.28);let n=8+e()*8,i=4+e()*4;s.fillStyle=Wo(ps([3810324,8014370,11041338,6969908].map(Xn),e())),s.beginPath(),s.moveTo(-n,0),s.quadraticCurveTo(0,-i*1.5,n,0),s.quadraticCurveTo(0,i*1.5,-n,0),s.fill(),s.strokeStyle="#2a1a0c88",s.beginPath(),s.moveTo(-n,0),s.lineTo(n,0),s.stroke(),s.restore()}},21),wm=()=>{let s=wi(512,(e,t)=>{let n=en(e,t,8,8,71,6),i=en(e,t,40,40,77,3),r=Wn(.6,.64,en(e,t,26,18,79,2)),a=.5+(n-.5)*.9+(i-.5)*.7+r*.16;return{c:fi([255,250,240],Math.max(.08,Math.min(1,a)))}},{roughness:1});return s.colorSpace=Si,s};var Xo=[{x:0,z:82,mist:5221980,accent:16727962},{x:-40,z:2,mist:2069408,accent:6287615},{x:-24,z:-36,mist:3498208,accent:9422079},{x:8,z:-13,mist:7622876,accent:16743128},{x:38,z:12,mist:13666868,accent:16765018},{x:32,z:-52,mist:14177836,accent:16753978}];function Rd(s){let e=[{x:Ee.x,z:Ee.z-14},s.gate];for(;e.length<6;){let i=r=>Math.min(...e.map(a=>Math.hypot(a.x-r.x,a.z-r.z)));e.push(s.camps.reduce((r,a)=>i(a)>i(r)?a:r))}let t=rn(s.seed+5),n=e.slice(2).map(i=>({q:i,k:t()})).sort((i,r)=>i.k-r.k).map(i=>i.q);[e[0],...n,e[1]].forEach((i,r)=>{Xo[r].x=i.x,Xo[r].z=i.z,qn.uZone.value[r].set(i.x,i.z)})}function Ih(s,e,t,n=new Le){let i=0,r=new Le;n.setRGB(0,0,0);for(let a of Xo){let o=1/((s-a.x)**2+(e-a.z)**2+130)**2;i+=o,r.setHex(a[t]),n.r+=r.r*o,n.g+=r.g*o,n.b+=r.b*o}return n.multiplyScalar(1/i)}var Tm=s=>Xo.map(e=>{let t=new Le(e.mist);if(s){let n=t.r*.25+t.g*.6+t.b*.15;t.lerp(new Le(n*.9,n,n*1.02),.42)}return t}),Cd={pixel:Tm(!1),real:Tm(!0)},fr=720,Ph=new Float32Array(fr),zd=new tr(Ph,fr,1,sa,Pn);zd.wrapS=Di;var qn={uCamW:{value:new _t},uCar:{value:new $t},uSight:{value:new $t},uClear:{value:0},uTime:{value:0},uBlock:{value:zd},uBehind:{value:null},uRes:{value:new me(1,1)},uCloak:{value:0},uDread:{value:0},uZone:{value:Xo.map(s=>new me(s.x,s.z))},uMist:{value:Cd.pixel}},W1=null;function Em(s,e,t,n){qn.uCloak.value=s,qn.uBehind.value=e,qn.uRes.value.set(t,n)}function qo(s){return s.onBeforeCompile=e=>{e.uniforms.uDread=qn.uDread,e.vertexShader=`uniform float uDread;
`+e.vertexShader.replace("#include <color_vertex>",`#include <color_vertex>
  { float ph = fract(sin(dot(floor(instanceMatrix[3].xz / 3.), vec2(12.99, 78.23))) * 43758.5) * .75; vColor *= 1. - .96 * smoothstep(ph, ph + .2, uDread); }`)},s}var X1=`
        if (uCloak > .001) {
          vec3 cn = normalize(normal); float px = uRes.y / 120.; vec2 cell = floor(gl_FragCoord.xy / px); float id = h2(cell), blink = h2(cell + floor(uTime * 5. + id * 7.) * 3.1);
          vec2 bend = cn.xy * .045 + (vec2(h2(floor(cell / 3.)), h2(floor(cell / 3.) + 9.)) - .5) * .03; // \u6BCF\u584A\u65B9\u683C\u6298\u5C04\u7684\u65B9\u5411\u5DEE\u4E00\u9EDE\uFF0C\u50CF\u62FC\u8D77\u4F86\u7684\u93E1\u9762
          vec3 seen = texture2D(uBehind, clamp(gl_FragCoord.xy / uRes + bend, .002, .998)).rgb; seen *= .8 + .4 * step(.5, h2(floor(cell / 2.) + 4.));
          float edge = pow(1. - abs(dot(cn, normalize(vViewPosition))), 2.2), across = vWp.y * .5 + (vWp.x - vWp.z) * .22;
          float sweep = pow(fract(across * .55 - uTime * .42), 22.) + .6 * pow(fract(across * .9 + uTime * .23 + .4), 40.), lines = step(.82, fract(vWp.y * 7. - uTime * .8));
          vec3 mirror = seen * (1. + edge * .9) + vec3(.35, .85, 1.) * (edge * .1 + sweep * (.6 + .7 * lines) + step(.985, blink) * .45);
          outgoingLight = mix(outgoingLight, mirror, smoothstep(id * .8, id * .8 + .2, uCloak)); // \u4E00\u683C\u4E00\u683C\u7FFB\u904E\u53BB
          outgoingLight += vec3(.4, .95, 1.) * (1. - abs(uCloak * 2. - 1.)) * step(.9, blink) * .8;
        }`,Am=`varying vec3 vWp; varying vec3 vMist; varying float vUp;
`;function yt(s,e={}){let t=Et.real,n=t&&e.ground&&!e.flat,i=t&&e.mud;s.onBeforeCompile=a=>{Object.assign(a.uniforms,qn),n&&(a.uniforms.uDetail={value:W1??=wm()}),a.vertexShader=Am+`uniform mat4 uCamW; uniform vec2 uZone[6]; uniform vec3 uMist[6];
`+a.vertexShader.replace("#include <fog_vertex>",`
      vWp = (uCamW * mvPosition).xyz; vUp = 0.;
      #ifdef USE_INSTANCING
        vUp = vWp.y - instanceMatrix[3].y;
      #endif
      vec3 zc = vec3(0.); float zs = 0.; for (int i = 0; i < 6; i++) { vec2 d = vWp.xz - uZone[i]; float w = 1. / pow(dot(d, d) + 130., 2.); zc += uMist[i] * w; zs += w; } vMist = zc / zs;`),a.fragmentShader=Am+(n?`uniform sampler2D uDetail;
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
        outgoingLight = mix(outgoingLight, vec3(.62, .8, 1.) * (dot(outgoingLight, vec3(.3, .55, .15)) * .8 + .012), uDread * .72); // \u5927\u5DEB\u5E2B\u4F86\u4E86\uFF1A\u984F\u8272\u892A\u6389\u3001\u8B8A\u51B7${e.mud?X1:""}
        #include <opaque_fragment>`).replace("#include <fog_fragment>","")};let r="lit"+JSON.stringify(e)+t;return s.customProgramCacheKey=()=>r,s}function Cm(s,e,t,n,i,r){qn.uMist.value=r?Cd.real:Cd.pixel;let a=s.car,o=L.vision;Ph.fill(999);for(let c of s.world.obstacles){if(c.kind==="low"||c.kind==="log")continue;let h=c.x-a.x,d=c.z-a.z,u=Math.hypot(h,d);if(u>o.lamp+4||u<c.r)continue;let f=Math.atan2(-h,-d),p=Math.asin(Math.min(1,c.r/u)),x=Math.ceil(p/(Math.PI*2)*fr),m=Math.round(f/(Math.PI*2)*fr);for(let g=-x;g<=x;g++){let v=((m+g)%fr+fr)%fr;Ph[v]=Math.min(Ph[v],u+c.r*.9)}}zd.needsUpdate=!0,qn.uCamW.value.copy(e.matrixWorld),qn.uCar.value.set(a.x,t,a.z,a.aim),qn.uTime.value=n,qn.uClear.value=i?0:1;let l=vl(s.dim);qn.uSight.value.set(i?40:o.around+(o.crouch-o.around)*l,i?40:o.lamp+(o.crouch-o.lamp)*l,o.halfAngle,0),i||(qn.uSight.value.x*=s.haze,qn.uSight.value.y*=s.haze),qn.uDread.value=i?0:s.hunter.dread}var Lh=class extends js{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new wt;e.deleteAttribute("uv");let t=new jn({side:Mn}),n=new jn,i=new ar(16777215,900,28,2);i.position.set(.418,16.199,.3),this.add(i);let r=new ze(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new Kn(e,n,6),o=new ln;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let l=new ze(e,da(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new ze(e,da(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new ze(e,da(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let d=new ze(e,da(43));d.position.set(-.462,8.89,14.52),d.scale.set(4.38,5.441,.088),this.add(d);let u=new ze(e,da(20));u.position.set(3.235,11.486,-12.541),u.scale.set(2.5,2,.1),this.add(u);let f=new ze(e,da(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){super.dispose();let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function da(s){return new Vn({color:0,emissive:16777215,emissiveIntensity:s})}var Rm="varying vec2 u; void main() { u = uv; gl_Position = vec4(position.xy, 0., 1.); }",Dh=class extends Hn{constructor(t){super();this.camera=t}camera;half=new un(1,1,{type:Fn,depthBuffer:!1});find=new dn({uniforms:{tDepth:{value:null},uInv:{value:new _t},uProj:{value:new _t},uSize:{value:new me}},vertexShader:Rm,depthTest:!1,depthWrite:!1,fragmentShader:`varying vec2 u; uniform sampler2D tDepth; uniform mat4 uInv, uProj; uniform vec2 uSize;
      vec3 at(vec2 p) { vec4 q = uInv * vec4(vec3(p, texture2D(tDepth, p).r) * 2. - 1., 1.); return q.xyz / q.w; }
      void main() {
        vec3 p = at(u); vec2 e = 1. / uSize; vec3 r = at(u + vec2(e.x, 0.)) - p, l = p - at(u - vec2(e.x, 0.)), t = at(u + vec2(0., e.y)) - p, b = p - at(u - vec2(0., e.y));
        vec3 n = normalize(cross(abs(r.z) < abs(l.z) ? r : l, abs(t.z) < abs(b.z) ? t : b)); // \u53D6\u6BD4\u8F03\u5E73\u9806\u7684\u90A3\u4E00\u5074\uFF0C\u908A\u7DE3\u624D\u4E0D\u6703\u7B97\u932F
        float turn = fract(52.9829 * fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715)))) * 6.2832, dark = 0.;
        vec2 span = vec2(uProj[0][0], uProj[1][1]) * .5 / -p.z;
        for (int i = 0; i < 12; i++) { float k = (float(i) + .5) / 12., a = turn + float(i) * 2.39996, far = i < 6 ? .9 : 2.4; vec3 v = at(u + vec2(cos(a), sin(a)) * sqrt(k) * far * span) - p; float d = length(v); dark += max(0., dot(n, v) / (d + .001) - .12) * smoothstep(far * 1.6, far * .4, d); }
        gl_FragColor = vec4(vec3(clamp(1. - dark / 12. * 2.6, 0., 1.)), 1.);
      }`});blend=new dn({uniforms:{tDiffuse:{value:null},tAo:{value:this.half.texture},uSize:{value:new me}},vertexShader:Rm,depthTest:!1,depthWrite:!1,fragmentShader:`varying vec2 u; uniform sampler2D tDiffuse, tAo; uniform vec2 uSize;
      void main() { float a = 0.; for (int x = 0; x < 4; x++) for (int y = 0; y < 4; y++) a += texture2D(tAo, u + (vec2(float(x), float(y)) - 1.5) / uSize).r; vec4 c = texture2D(tDiffuse, u);
        float lum = dot(c.rgb, vec3(.3, .6, .1)); gl_FragColor = vec4(c.rgb * mix(1., a / 16., .92 - .7 * smoothstep(.7, 1.6, lum)), c.a); } // \u767C\u5149\u7684\u6771\u897F\u4E0D\u58D3\u6697`});quad=new $i;dispose(){this.half.dispose(),this.find.dispose(),this.blend.dispose(),this.quad.dispose()}setSize(t,n){let i=Math.ceil(t/2),r=Math.ceil(n/2);this.half.setSize(i,r),this.find.uniforms.uSize.value.set(i,r),this.blend.uniforms.uSize.value.set(i,r)}render(t,n,i){this.find.uniforms.tDepth.value=i.depthTexture,this.find.uniforms.uInv.value.copy(this.camera.projectionMatrixInverse),this.find.uniforms.uProj.value.copy(this.camera.projectionMatrix),this.quad.material=this.find,t.setRenderTarget(this.half),this.quad.render(t),this.blend.uniforms.tDiffuse.value=i.texture,this.quad.material=this.blend,t.setRenderTarget(this.renderToScreen?null:n),this.quad.render(t)}};var $o=s=>[s>>16&255,s>>8&255,s&255];function An(s,e,t=1){let n=document.createElement("canvas");n.width=n.height=s;let i=n.getContext("2d"),r=i.createImageData(s,s),a=rn(t);for(let o=0;o<s;o++)for(let l=0;l<s;l++){let c=e(l,o,a),h=typeof c=="number"?$o(c):c,d=(o*s+l)*4;r.data[d]=h[0],r.data[d+1]=h[1],r.data[d+2]=h[2],r.data[d+3]=h[3]??255}return i.putImageData(r,0,0),Pm(n)}function Pm(s){let e=new nr(s);return e.magFilter=on,e.minFilter=Ao,e.wrapS=e.wrapT=Di,e.colorSpace=En,e.anisotropy=4,e}var In=(s,e)=>{let[t,n,i]=$o(s);return[t*e,n*e,i*e]},Yi=(s,e)=>s[Math.min(s.length-1,Math.floor(e*s.length))],pr=(s,e,t,n=9)=>An(64,(i,r,a)=>{let o=Pt(i/n+t*9,r/n+t*5)*.8+Pt(i/4,r/4+t)*.2,l=Yi(s,Math.max(0,Math.min(.999,(o-.2)*1.6))),c=.86+a()*.2,h=i%32,d=r%16;return h===0||d===0?c*=.55:(h===1||d===1)&&(c*=1.2),(h===3||h===29)&&(d===3||d===13)&&(c*=1.45),Pt(i/5+t*31,r/3+7)>.93-e*.4&&(l=a()<.5?6043426:7620138),In(l,c)},t),Pd=s=>An(64,(e,t,n)=>{let i=Math.floor(t/4),r=5+Math.floor(Pt(i*3.1,s)*8),a=Math.floor((e+i*3)/r),o=Pt(a*7.3+s,i*5.7),l=Pt(a*3.3,i*9.1+s*3),c=l>.86?4030371:l>.78?14065978:l<.14?13616820:Yi([3947071,12075818,5916216,13653295,7037520,9058856,8090752],o),h=(e+i*3)%r===0||t%4===0?.62:1;return In(c,h*(.85+n()*.25))},s),zm=s=>pr([7231033,9072457,12097898,13480324,12097898,9072457],.1,s,11),Im=()=>Et.real?_m():q1();function q1(){let s=(t,n,i)=>An(64,(r,a,o)=>{let l=Pt(r/3.2+i,a/17);return Pt(r/9+i*3,a/11)>1-n?In(Yi([4151842,5600043,7178805,4678442],Pt(r/2,a/2+i)),.8+o()*.35):In(Yi(t,l),(l<.3?.55:.9)+o()*.2)},i),e=(t,n)=>An(64,(i,r,a)=>{let o=Math.floor(i/4),l=.62+Pt(o*3.7+n,1)*.38,c=1-r/64,h=Pt(i/2.2+n,r/5)<.24&&r>14;return 1-c>l||h?[0,0,0,0]:[...In(Yi(t,Pt(i/3,r/6+n)*.8+c*.2),.7+a()*.3+c*.15),255]},n);return{liveries:[{name:"\u6C99\u6F20\u8FF7\u5F69",a:zm(2),b:zm(5),leg:pr([9072457,12097898,13480324],.15,4)},{name:"\u7D05\u6A58\u93FD\u7532",a:pr([9319200,12075306,13586992,12732972,5921332],.35,3),b:pr([4869168,6119226,7170628,5657140],.35,6),leg:pr([10828838,13586992,6119226],.4,8)},{name:"\u5783\u573E\u62FC\u88DD",a:Pd(3),b:Pd(11),leg:Pd(17)}],metal:pr([3815996,4868164,5722956],.3,12),dark:An(32,(t,n,i)=>In(2302758,.8+i()*.5),5),brass:pr([8018474,10713656,12884556],.1,14),tyre:An(32,(t,n,i)=>In((t+(n%8<4?2:0))%8<3?1315862:3420975,.85+i()*.35),6),hub:An(32,(t,n,i)=>{let r=Math.hypot(t-15.5,n-15.5),a=Math.atan2(n-15.5,t-15.5);return In(r>14?2236962:r>12?7828330:r<4?9209722:Math.cos(a*8)>.3?6117971:2828840,.85+i()*.25)},7),hazard:An(32,(t,n,i)=>In((t+n)%16<8?13212206:2499615,.75+i()*.35),15),wood:An(64,(t,n,i)=>In(Yi([5914664,7229492,8215868],Pt(t/14,Math.floor(n/8)*3.3)),(n%8===0?.5:.85)+i()*.2),8),glass:An(16,(t,n,i)=>In(t+n<11?7050144:3098964,.9+i()*.15),9),solar:An(32,(t,n,i)=>In(t%8===0||n%8===0?10135224:2572410,.85+i()*.3),10),pine:s([2760729,4009250,5521455,3812386],.24,21),moss:s([2894362,4471334,3815968],.68,25),leafA:e([1321504,2047787,2970932,4156220],31),leafB:e([2506780,4022052,5930032,8165952],37),stone:An(64,(t,n,i)=>{let r=Pt(t/7,n/5+9)*.7+Pt(t/2.5,n/2.5)*.3;return In(Yi([5001548,6646370,8093556,9277572],r),(Pt(t/13+3,n/3)<.2?.6:.88)+i()*.18)},41),brick:An(64,(t,n,i)=>{let r=Math.floor(n/8),a=(t+r%2*8)%16;if(n%8===0||a===0)return In(2829608,.9+i()*.2);let o=Pt(Math.floor((t+r%2*8)/16)*5.1,r*3.3);return In(o>.72?6124342:Yi([6251098,7632491,8750458],o),.85+i()*.25)},43),grass:An(32,(t,n,i)=>{let r=Math.floor(t/2),a=4+Pt(r*5.1,3)*22,o=Math.floor((32-n)/11);return n>a&&(r+o)%2===0?[...In(Yi([3099170,4810795,7046198,9214538],(32-n)/32*.9+i()*.1),.9),255]:[0,0,0,0]},45),fern:An(32,(t,n,i)=>{let r=Math.abs(t-15.5),a=31-n,o=Math.max(0,13*Math.sin(Math.min(1,a/31)*Math.PI)*(a%4<2?1:.35));return r<o||r<1?[...In(Yi([3498026,4948020,7250242],a/32*.8+i()*.2),.95),255]:[0,0,0,0]},47),glow:An(32,(n,i)=>{let r=Math.hypot(n-15.5,i-15.5)/15.5,a=Math.max(0,1-r);return[255,255,255,Math.floor(a*a*8)/8*255]}),soft:An(32,(t,n)=>{let i=Math.max(0,1-Math.hypot(t-15.5,n-15.5)/15.5);return[255,255,255,i*i*255]}),shaft:An(32,(t,n)=>[255,255,255,Math.sin(t/31*Math.PI)*(.35+.65*Pt(t/3,1))*Math.min(1,n/8)*Math.min(1,(31-n)/12)*255])}}function Lm(s,e=Et.lite?1024:Et.real?1536:2048){let t=document.createElement("canvas");t.width=t.height=e;let n=t.getContext("2d"),i=n.createImageData(e,e),r=rn(99),a=($e+14)*2,o=200,l=new Float32Array((o+1)**2);for(let f=0;f<=o;f++)for(let p=0;p<=o;p++){let x=p/o*a-a/2,m=f/o*a-a/2;l[f*(o+1)+p]=Math.min(s.roadDist(x,m),...s.clearings.map(g=>Math.max(0,Math.hypot(x-g.x,m-g.z)-g.r*.45)))}let c=[3943197,5060645,6244144,7296313].map($o),h=[2240538,3097120,4281897,5663537].map($o),d=[5913120,7358506,8739119].map($o);for(let f=0;f<e;f++)for(let p=0;p<e;p++){let x=p/e*o,m=f/e*o,g=x|0,v=m|0,y=x-g,_=m-v,S=v*(o+1)+g,w=(l[S]*(1-y)+l[S+1]*y)*(1-_)+(l[S+o+1]*(1-y)+l[S+o+2]*y)*_,b=p/e*a,M=f/e*a,E=Pt(b*.9,M*.9),C=Pt(b*3.1+50,M*3.1),F=r();if(Et.real){let A=Math.max(0,Math.min(1,(w+(E-.5)*3+(C-.5)*1.2-1.2)/1.6)),T=Pt(b*.22+9,M*.22),I=[92,70,48],N=T>.5?[72,88,38]:[56,76,36],X=(f*e+p)*4,K=.8+E*.3+C*.15;for(let te=0;te<3;te++)i.data[X+te]=(I[te]+(N[te]-I[te])*A)*K;i.data[X+3]=255;continue}let G=w+(E-.5)*3.2<1.9?c:C>.72&&F<.6?d:h,k=G[Math.min(G.length-1,Math.floor((E*.5+C*.5)*G.length*.9+F*.8))],V=.85+F*.25,$=(f*e+p)*4;i.data[$]=k[0]*V,i.data[$+1]=k[1]*V,i.data[$+2]=k[2]*V,i.data[$+3]=255}n.putImageData(i,0,0);let u=Pm(t);return Et.real&&(u.magFilter=Rn,u.minFilter=us),u.wrapS=u.wrapT=oi,{tex:u,span:a}}var $1=22/64,Ld=0;function tn(s,e,t,n=$1){if(Et.real)return Math.min(s,e,t)<.055?Y1(s,e,t,n):vm(s,e,t,n,(Ld+=.37)%1);let i=new wt(s,e,t),r=i.attributes.uv,a=[[t,e],[t,e],[s,t],[s,t],[s,e],[s,e]],o=(Ld+=.37)%1;for(let l=0;l<6;l++)for(let c=0;c<4;c++){let h=l*4+c;r.setXY(h,r.getX(h)*a[l][0]*n+o,r.getY(h)*a[l][1]*n+o*.7)}return i}var Y1=(s,e,t,n)=>wh(new wt(s,e,t).toNonIndexed(),n),Dd=class{parts=new Map;add(e,t,n=0,i=0,r=0,a=0,o=0,l=0){return t.applyMatrix4(new _t().compose(new O(n,i,r),new Zn().setFromEuler(new Jn(a,o,l)),new O(1,1,1))),this.parts.set(e,[...this.parts.get(e)??[],t.index?t.toNonIndexed():t]),this}box(e,t,n,i,r,a,o,l=0,c=0,h=0){return this.add(e,tn(t,n,i),r,a,o,l,c,h)}pair(e,t,n,i,r,a,o,l=0,c=0,h=0){return this.box(e,t,n,i,r,a,o,l,c,h).box(e,t,n,i,-r,a,o,l,-c,-h)}cyl(e,t,n,i,r,a,o=0,l=0,c=8,h=t){return this.add(e,new Qt(h,t,n,Et.real?Math.max(c,20):c),i,r,a,o,0,l)}rail(e,t,n,i,r){for(let a of[-1,1]){this.box("metal",.05,.05,r,e+a*i/2,t+.32,n).box("metal",i,.05,.05,e,t+.32,n+a*r/2);for(let o=0;o<=3;o++)this.box("metal",.05,.34,.05,e+a*i/2,t+.16,n-r/2+r*o/3)}return this}door(e,t,n,i){return this.box("metal",.06,.95,.55,e*t,n,i).box("b",.08,.82,.42,e*t,n,i).box("warm",.1,.16,.24,e*t,n+.22,i)}window(e,t,n,i,r=.5){return this.box("dark",.07,.4,r+.12,e*t,n,i).box("glass",.1,.27,r,e*t,n,i).box("metal",.16,.05,r+.2,e*(t+.05),n+.23,i)}vent(e,t,n,i,r=.5){this.box("dark",.06,.4,r,e*t,n,i);for(let a=0;a<4;a++)this.box("metal",.12,.04,r,e*t,n-.14+a*.1,i,0,0,e*.5);return this}ladder(e,t,n,i,r=!1){for(let a of[-1,1])this.box("metal",.05,i,.05,e+(r?0:a*.2),t+i/2,n+(r?a*.2:0));for(let a=.12;a<i;a+=.24)this.box("metal",r?.05:.4,.05,r?.4:.05,e,t+a,n);return this}build(e){let t=new qe;for(let[n,i]of this.parts){for(let a of i){let o=a.attributes.position,l=new Float32Array(o.count*3),c=.86+(Ld+=.618)%1*.28;for(let h=0;h<o.count;h++)l.fill(c*(.62+.4*Math.min(1,Math.max(0,(o.getY(h)+.4)/2.2))),h*3,h*3+3);a.setAttribute("color",new Vt(l,3))}let r=new ze(ui(i),e[n]);r.castShadow=!["lamp","cyan","warm","red"].includes(n),r.receiveShadow=!0,t.add(r)}return t}},gs=1.6,Zi=1.95,fa=.8,Id=[-2.75,-.95,.95,2.75],Nh=class{constructor(e,t){this.tex=e;this.world=t;let n=(M,E={})=>yt(Yt(M,{vertexColors:!0,...E}),{mud:!0}),i=(M,E)=>new Ze({color:new Le(M).multiplyScalar(E)});this.mats={a:n(e.liveries[0].a),b:n(e.liveries[0].b),metal:n(e.metal),dark:n(e.dark),brass:n(e.brass),wood:n(e.wood),glass:n(e.glass,{emissive:2241594}),solar:n(e.solar,{emissive:660520}),lamp:i(16774088,3),warm:i(16757575,2),cyan:i(5232870,1.8),red:i(16726562,2.2),tyre:n(e.tyre),hazard:n(e.hazard)},this.legMat=n(e.liveries[0].leg);let r=()=>new Dd,a=this.mats,o=[-1,1],l=M=>M.build(a),c=r().box("metal",1.7,.42,6.6,0,0,0).pair("dark",.34,.34,6,.92,-.08,0).box("dark",1.2,.34,3.8,0,-.34,.3).pair("metal",.18,.18,6.2,.6,-.42,0);for(let M of Id)c.pair("metal",.5,.52,.66,.98,.04,M).pair("brass",.2,.3,.3,1.2,.04,M);c.box("a",2.3,.72,1.7,0,.58,-3.3).box("a",2.12,.3,1.5,0,1.02,-3.2,-.1).box("a",2,.62,1.15,0,1.35,-2.75).box("glass",1.72,.32,.1,0,1.4,-3.34,.22).pair("metal",.07,.42,.14,.45,1.42,-3.36,.22).box("a",2.14,.12,1.35,0,1.7,-2.75).box("metal",1.9,.08,.16,0,1.64,-3.46).box("dark",1.05,.46,.1,0,.52,-4.16);for(let M=0;M<6;M++)c.box("metal",.06,.46,.06,-.42+M*.17,.52,-4.22);c.pair("dark",.46,.36,.12,.84,.6,-4.16).pair("lamp",.17,.18,.08,.95,.62,-4.23).pair("lamp",.17,.18,.08,.73,.62,-4.23).pair("warm",.12,.08,.06,.84,.36,-4.18).box("metal",2.6,.18,.2,0,.12,-4.36).box("metal",2.1,.1,.1,0,.86,-4.34).pair("metal",.12,.86,.12,.5,.45,-4.36).pair("metal",.12,.8,.12,1.02,.45,-4.32).box("hazard",1.6,.16,.06,0,.12,-4.48).pair("metal",.1,.1,.4,.6,.02,-4.5);for(let M of o)c.vent(M,1.16,.66,-3.3,.6).window(M,1.02,1.38,-2.75,.55).box("metal",.3,.06,.06,M*1.2,1.5,-3.2).box("dark",.08,.34,.22,M*1.36,1.44,-3.2);for(let M=0;M<4;M++)c.box(M%2?"metal":"a",M%2?2:2.34,M%2?1.1:1.34,.2,0,.88,-2.08+M*.2);c.box("b",2.5,.3,4.9,0,.34,1.15).box("b",2.36,1.5,4.7,0,1.1,1.15).pair("metal",.08,.1,4.9,1.22,.5,1.15).pair("metal",.08,.1,4.9,1.22,1.72,1.15);for(let M of[-1.2,.35,1.9,3.45])c.pair("metal",.1,1.4,.12,1.21,1.1,M);for(let M of o)c.door(M,1.2,1.02,M>0?-.4:1.1).window(M,1.19,1.25,M>0?.85:-.45,.6).window(M,1.19,1.25,M>0?1.45:2.45,.42).vent(M,1.2,.95,2.95,.6).box("a",.06,.6,.9,M*1.2,.92,M>0?2.35:.25).box("hazard",.07,.12,1.2,M*1.23,.58,-.4).cyl("brass",.06,2.6,M*1.28,.72,1.9,Math.PI/2).box("wood",.3,.4,.6,M*1.4,.62,3).box("metal",.36,.05,.8,M*1.4,.4,3);c.box("metal",2.3,.14,.5,0,.3,3.75).cyl("tyre",.5,.3,.55,1.05,3.68,Math.PI/2,0,12).cyl("metal",.22,.34,.55,1.05,3.68,Math.PI/2,0,8).ladder(-.55,.3,3.58,1.75).pair("red",.16,.14,.05,1.04,.55,3.54).pair("b",.2,.42,.3,.98,.6,3.82).box("hazard",2.2,.14,.05,0,.28,4.02),c.box("metal",3,.12,5.1,0,1.92,1.1).rail(0,1.98,1.1,2.94,5.04).pair("solar",1.15,.06,1.35,1.95,1.72,.1,0,0,-.42).pair("solar",1.15,.06,1.35,1.95,1.72,1.6,0,0,-.42);for(let M of[-.55,.85,2.25])c.pair("metal",1.2,.07,.07,1.93,1.67,M,0,0,-.42).pair("metal",.95,.05,.05,1.65,1.38,M,0,0,.42);c.box("a",1.75,.95,1.7,.1,2.44,.35).box("metal",1.85,.08,1.8,.1,2.06,.35).box("dark",1.5,.34,.08,.1,2.62,-.52).box("glass",1.4,.24,.1,.1,2.62,-.54).box("metal",.06,.3,.14,.1,2.62,-.55).box("hazard",1.75,.1,.05,.1,2.2,-.52);for(let M of o)c.box("dark",.06,.34,1.2,.1+M*.89,2.62,.25).box("glass",.08,.24,1.1,.1+M*.89,2.62,.25);c.box("metal",2.05,.1,2,.1,2.96,.35).rail(.1,3,.35,1.98,1.94).box("a",1.1,.55,.95,.15,3.28,.4).box("warm",.7,.16,.04,.15,3.34,-.09).box("b",1.3,.1,1.12,.15,3.6,.4).box("metal",.5,.2,.4,.4,3.75,.6).box("metal",.6,.45,.6,1,2.2,-.95).box("wood",.5,.4,.5,-1.1,2.18,-.7).box("wood",.42,.34,.6,-1.12,2.14,.1).box("b",.3,.42,.22,1.2,2.2,1.75).box("b",.3,.42,.22,1.2,2.2,2.05).ladder(.75,1.95,1.28,1.05),c.box("b",.95,1.7,.95,-.72,2.8,2.35).box("metal",1,.08,1,-.72,3.2,2.35).ladder(-1.22,1.98,2.35,1.7,!0).box("metal",1.4,.1,1.4,-.72,3.68,2.35).rail(-.72,3.72,2.35,1.34,1.34).box("b",.9,.72,.9,-.72,4.05,2.35).box("glass",.95,.26,.95,-.72,4.16,2.35).box("a",1.35,.12,1.35,-.72,4.46,2.35).box("a",.8,.12,.8,-.72,4.57,2.35).box("red",.12,.14,.12,-.72,4.7,2.35).box("dark",.05,1.7,.05,-1.2,5.3,2.8).box("dark",.05,1.3,.05,-.3,5.1,2.85).box("red",.09,.09,.09,-1.2,6.15,2.8),[[1.05,2.75,1.5],[.72,3.05,1.75],[.4,2.75,1.5]].forEach(([M,E,C])=>c.cyl("metal",.2,.3,M,2.1,E).cyl("brass",.13,C,M,2+C/2,E).cyl("a",.17,.35,M,2.35+C*.3,E).cyl("dark",.18,.22,M,2+C,E)),this.stacks[0].position.set(1.05,3.7,2.75),this.stacks[1].position.set(.72,3.9,3.05),this.body.add(c.build(a),...this.stacks),this.turret.add(r().cyl("metal",.6,.18,0,0,0,0,0,10).box("b",.95,.44,1.05,0,.3,.1).box("a",.8,.12,.8,0,.56,.1).box("dark",.7,.24,.1,0,.32,-.46).pair("metal",.13,.13,1.5,.2,.32,-1.1).pair("dark",.19,.19,.34,.2,.32,-1.8).pair("cyan",.17,.17,.2,.2,.32,-.75).pair("brass",.2,.3,.5,.56,.3,.15).cyl("metal",.14,.2,-.2,.68,.2).build(a)),this.turret.position.set(0,1.98,-.95),this.muzzle.position.set(0,.32,-2),this.turret2.add(r().cyl("metal",.4,.14,0,0,0).box("b",.56,.34,.66,0,.23,0).box("dark",.1,.1,1.1,0,.26,-.75).box("metal",.18,.18,.4,0,.26,-.4).box("brass",.2,.26,.36,.34,.2,.05).build(a)),this.turret2.position.set(0,1.78,-2.7),this.turret.add(this.muzzle),this.body.add(this.turret,this.turret2);let h=r().cyl("metal",.07,.5,0,0,0).cyl("brass",.1,.18,0,.42,-.08,1,0,9,.55).box("red",.08,.08,.08,0,.66,-.36).build(a);h.position.set(-.05,3.85,.45),this.dish=h,this.body.add(h),this.hammer.add(r().pair("metal",.2,.2,1.3,.8,0,-.5).pair("brass",.12,.12,1.1,.8,.2,-.45).box("brass",2.7,.8,.6,0,0,-1.3).pair("dark",.34,.94,.72,.95,0,-1.3).box("hazard",2,.24,.66,0,.3,-1.31).box("metal",2.2,.6,.18,0,0,-1.68).build(a)),this.hammer.position.set(0,.2,-4),this.hammerArm.add(this.hammer);let d=r().cyl("dark",.16,1.7,.95,2.8,1.2).cyl("metal",.36,.25,.95,2.08,1.2);for(let M=0;M<5;M++)d.cyl("brass",.44-M*.05,.11,.95,2.4+M*.27,1.2,0,0,10);d.box("cyan",.32,.32,.32,.95,3.85,1.2,.6,.78,0);let u=r();for(let M=0;M<3;M++)u.box("metal",.46,.5,.36,-1.12,2.24,.75+M*.44).box("cyan",.48,.08,.26,-1.12,2.4,.75+M*.44).box("hazard",.48,.07,.37,-1.12,2.08,.75+M*.44);u.box("brass",.08,.08,1.6,-.9,2.5,1.2);let f=r().box("metal",1.5,.06,.06,0,.75,0).box("metal",1.5,.06,.06,0,.1,0).cyl("metal",.07,.5,0,-.1,.05).box("cyan",.12,.12,.12,0,.42,-.25);for(let M=0;M<7;M++)f.box("brass",.05,.65,.05,-.72+M*.24,.42,.02);for(let M=0;M<2;M++)f.box("brass",1.5,.04,.04,0,.3+M*.22,.02);let p=f.build(a);p.position.set(.5,4.1,.6),this.grid=p;let x=new qe;x.add(p),this.mods={hammer:this.hammerArm,armor:l(r().pair("a",.16,.8,1.5,1.42,.95,-.1,0,0,-.1).pair("a",.16,.8,1.5,1.42,.95,1.55,0,0,-.1).pair("hazard",.18,.12,1.5,1.46,.62,-.1,0,0,-.1).pair("a",.14,.8,1.5,1.28,.72,-3.3,0,.05,-.12).box("b",1.9,.16,1.1,0,1.24,-3.75,-.14).pair("brass",.1,.12,3.1,1.5,1.3,.7)),coil:l(d),battery:l(u),radar:x};for(let M of Object.values(this.mods))M.visible=!1,this.body.add(M);this.shield=new ze(new ci(4.9,1),new Ze({color:9109432,wireframe:!0,transparent:!0,opacity:.35,depthWrite:!1})),this.shield.visible=!1,this.root.add(this.shield);let m=M=>{let E=M.index?M.toNonIndexed():M;return E.setAttribute("color",new Vt(new Float32Array(E.attributes.position.count*3).fill(1),3)),E},g=new Qt(fa*.94,fa*.94,.6,Et.real?32:16).rotateZ(Math.PI/2),v=g.attributes.uv;for(let M=0;M<(Et.real?66:34);M++)v.setXY(M,v.getX(M)*6,v.getY(M));let y=[];for(let M=0;M<16;M++)for(let E of o)y.push(m(tn(.3,.12,.17).translate(E*.16,fa*.95,0).rotateX((M+(E>0?.5:0))/16*Math.PI*2)));let _=ui(y),S=m(new Qt(.26,.34,.74,8).rotateZ(Math.PI/2)),w=yt(Yt(e.hub),{mud:!0}),b=yt(Yt(e.tyre),{mud:!0});for(let M=0;M<4;M++)for(let E of o){let C=(N,X)=>{let K=new ze(Array.isArray(X)||N.attributes.color?N:m(N),X);return K.castShadow=K.receiveShadow=!0,K},F=(N,X,K,te,we,B,ne)=>{let U=C(tn(X,K,te),N);return U.position.set(we,B,ne),U},G=new qe,k=new qe,V=new qe,$=new qe,A=new qe,T=new qe,I=new qe;G.add(F(a.metal,.22,.22,gs,0,0,0),F(this.legMat,.46,.4,gs*.62,0,.04,.06),F(a.brass,.5,.1,.12,0,.18,-.3),F(a.dark,.08,.08,gs*.9,.2,.24,0)),k.add(F(a.metal,.24,.24,Zi,0,0,0),F(this.legMat,.5,.42,Zi*.4,0,0,-Zi*.2),F(a.metal,.36,.34,.2,0,0,Zi*.12),F(a.hazard,.52,.1,.16,0,.18,-Zi*.36)),V.add(F(a.metal,.5,.42,.42,0,0,0),F(a.brass,.6,.22,.22,0,0,0)),A.add(C(g,[b,w,w]),C(_,a.tyre),C(S,a.metal)),$.add(A),T.add(F(a.dark,.2,.2,.7,0,0,.35));for(let N=0;N<4;N++)T.add(F(a.brass,.28,.28,.06,0,0,.12+N*.16));I.add(F(a.metal,.1,.1,1,0,0,.5)),this.root.add(G,k,V,$,T,I),this.legs.push({side:E,row:M,hip:new O(E*1.1,.08,Id[M]),foot:new O,upper:G,lower:k,joint:V,wheel:$,spin:A,tube:T,rod:I})}this.root.add(this.body)}tex;world;root=new qe;body=new qe;turret=new qe;turret2=new qe;hammerArm=new qe;hammer=new qe;mods;shield;muzzle=new ln;stacks=[new ln,new ln];mats;legMat;legs=[];y=0;vy=0;pitch=0;roll=0;lastV=0;ready=!1;wide=2.5;tall=2;dish;grid;livery(e){let t=this.tex.liveries[e];this.mats.a.map=t.a,this.mats.b.map=t.b,this.legMat.map=t.leg}footY(e,t){let n=ke(e,t);for(let i of this.world.obstacles)if(i.kind==="low"||i.kind==="log"){let r=Math.hypot(e-i.x,t-i.z),a=i.r+.7;r<a&&(n=Math.max(n,ke(i.x,i.z)+i.h*Math.sqrt(1-(r/a)**2)))}return n}v=new O;w=new O;k=new O;q=new O;update(e,t){let n=e.car,i=Math.cos(n.yaw),r=Math.sin(n.yaw),a=x=>1-Math.exp(-x*t),o=0,l=0,c=0,h=0,d=0,u=-99;this.wide+=((n.brace?3.2:n.crouch?3.05:2.65)-this.wide)*a(9),this.tall+=((n.brace?1.15:n.crouch?1-n.disguise*.25:2.05)-this.tall)*a(9);for(let x of this.legs){let m=x.side*this.wide,g=Id[x.row]*1.06,v=n.x+m*i+g*r,y=n.z-m*r+g*i,_=this.footY(v,y)+fa+n.lift*.8;x.foot.set(v,this.ready?x.foot.y+(_-x.foot.y)*a(28):_,y),x.spin.rotation.x-=(n.v-n.steer*x.side*2.2*Math.min(1,Math.abs(n.v)/4)-n.twist*x.side*3)*t/fa;let S=x.foot.y-fa;o+=S/8,u=Math.max(u,S),x.side<0?l+=S/4:c+=S/4,x.row<2?h+=S/4:d+=S/4}let f=Math.max(o,u-.95)+this.tall+n.lift*.2;this.ready||(this.y=f,this.ready=!0);for(let x=0,m=Math.min(t,.1)/4;x<4;x++)this.vy+=((f-this.y)*95-this.vy*9)*m,this.y+=this.vy*m;this.y=Hi.clamp(this.y,f-.55,f+.55);let p=Hi.clamp((n.v-this.lastV)/Math.max(t,.001)*.006,-.11,.11);this.lastV=n.v,this.pitch+=(Math.atan2(h-d,3.8)*.75+p-this.pitch)*a(6),this.roll+=(Math.atan2(c-l,this.wide*2)*.7+n.steer*n.v*.009-this.roll)*a(6),this.body.position.set(n.x,this.y,n.z),this.body.rotation.set(this.pitch,n.yaw,this.roll,"YXZ"),this.body.updateMatrixWorld(),this.turret.rotation.y=this.turret2.rotation.y=Math.max(-L.gun.arc,Math.min(L.gun.arc,Lt(n.aim-n.yaw))),this.shield.position.copy(this.body.position),this.shield.rotation.y+=t,this.shield.visible=!1;for(let x of["lamp","warm","cyan","red"])this.mats[x].visible=n.disguise<.5;this.hammerArm.rotation.y=n.swing>0?n.aim-n.yaw:0,this.hammer.position.z=-4-(n.swing>0?Math.sin(n.swing/.3*Math.PI)*2:0),this.dish.rotation.y+=t*1.2,this.grid.rotation.y-=t*2;for(let x of Object.keys(this.mods))this.mods[x].visible=e.modules.has(x);for(let x of this.legs){let m=this.v.copy(x.hip).applyMatrix4(this.body.matrixWorld),g=gs+Zi-.08,v=Math.hypot(x.foot.x-m.x,x.foot.z-m.z),y=m.y-Math.sqrt(Math.max(0,g*g-v*v));x.foot.y<y&&(x.foot.y=y);let _=this.w.copy(x.foot).sub(m),S=Math.min(_.length(),gs+Zi-.02);_.normalize();let w=(gs*gs-Zi*Zi+S*S)/(2*S),b=Math.sqrt(Math.max(0,gs*gs-w*w)),M=this.k.set(0,1,0).addScaledVector(_,-_.y).normalize(),E=this.q.copy(m).addScaledVector(_,w).addScaledVector(M,b);x.upper.position.copy(m).lerp(E,.5),x.upper.lookAt(E),x.lower.position.copy(x.foot).lerp(E,.5),x.lower.lookAt(x.foot),x.lower.scale.z=x.foot.distanceTo(E)/Zi,x.joint.position.copy(E),x.joint.rotation.y=n.yaw,x.wheel.position.copy(x.foot),x.wheel.rotation.y=n.yaw-n.steer*(x.row===0?.5:x.row===1?.22:x.row===2?-.22:-.5);let C=this.k.copy(E).lerp(x.foot,.55);m.y-=.15,x.tube.position.copy(m),x.tube.lookAt(C),x.rod.position.copy(m),x.rod.lookAt(C),x.rod.scale.z=m.distanceTo(C)}}};var mr=15919314,Uh=s=>s==="hunter"?mr:jt[s].color,Ti=.082,$n=(s,e,t,n,i)=>s.set(`${e},${t},${n}`,i),Z1=[[[1,0,0],[[1,0,1],[1,0,0],[1,1,0],[1,1,1]]],[[-1,0,0],[[0,0,0],[0,0,1],[0,1,1],[0,1,0]]],[[0,1,0],[[0,1,1],[1,1,1],[1,1,0],[0,1,0]]],[[0,-1,0],[[0,0,0],[1,0,0],[1,0,1],[0,0,1]]],[[0,0,1],[[0,0,1],[1,0,1],[1,1,1],[0,1,1]]],[[0,0,-1],[[1,0,0],[0,0,0],[0,1,0],[1,1,0]]]];function Yo(s,e){let t=[],n=[],i=[],r=[],a=rn(e),o=new Le;for(let[c,h]of s){let[d,u,f]=c.split(",").map(Number),p=.82+a()*.36;for(let[x,m]of Z1){if(s.has(`${d+x[0]},${u+x[1]},${f+x[2]}`))continue;let g=t.length/3;o.setHex(h).multiplyScalar(p);for(let v of m)t.push((d+v[0]-.5)*Ti,(u+v[1])*Ti,(f+v[2]-.5)*Ti),n.push(o.r,o.g,o.b),i.push(...x);r.push(g,g+1,g+2,g,g+2,g+3)}}let l=new Ot;return l.setAttribute("position",new at(t,3)),l.setAttribute("color",new at(n,3)),l.setAttribute("normal",new at(i,3)),l.setIndex(r),l}var J1=[2763320,3289663,3816008,2368560],Nd=[4863268,5980976],K1=yt(new Vn({vertexColors:!0})),Dm=new Ze({vertexColors:!0,color:new Le(2.2,2.2,2.2)}),j1=yt(new jn({vertexColors:!0,roughness:.88,side:Ht,forceSinglePass:!0})),Ud=new Map;function Q1(s){let e=Ud.get(s+Et.real);if(e)return e;if(Et.real){let m=eM(s);return Ud.set(s+!0,m),m}let t=rn(s.length*31+s.charCodeAt(0)),n=Uh(s),i=m=>new Le(n).multiplyScalar(m).getHex(),r=i(.8),a=i(.45),o=()=>J1[Math.floor(t()*4)],l=new Map,c=new Map,h=new Map,d=new Map,u=new Map;for(let m of[-1,1])for(let g=0;g<5;g++)for(let v=1;v<=3;v++)for(let y=-2;y<=1;y++)$n(l,m*v,g,y,g===4?7031344:4008478);let f=(m,g,v,y)=>{for(let _=-Math.ceil(g);_<=g;_++)for(let S=-Math.ceil(v);S<=v;S++)if((_/(g+.4))**2+(S/(v+.4))**2<=1){let w=y(_,S,Math.atan2(S,_));w!==null&&$n(l,_,m,S,w)}};for(let m=3;m<=21;m++){let g=(m-3)/18,v=6.6-g*2.6,y=4.6-g*1.6;f(m,v,y,(_,S,w)=>{let b=3+((Math.sin(w*7)+Math.sin(w*13+1))*.9+1.2);return m<b?null:m<b+3.2?m<b+1?a:r:m===13||m===14?Math.abs(_)<=1&&S<0?12104872:r:S<0&&Math.abs(_)>=1&&Math.abs(_)<=2&&S<=-y+1.6?r:o()})}for(let m=2;m<=22;m++){let g=8.5-(m-2)*.2,v=Math.round(5.6-m*.12);for(let y=-Math.floor(g);y<=g;y++){if(m<3+Math.abs(Math.sin(y*1.7))*3)continue;let _=Math.abs(y)>g-2.2||m<8+Math.sin(y*2.1)*2;$n(l,y,m,v,_?t()<.7?r:a:o()),$n(l,y,m,v-1,_?r:a)}}for(let m=20;m<=24;m++)f(m,5.2-(m-20)*.5,3.8-(m-20)*.2,()=>m===21?r:o());for(let m=25;m<=28;m++)f(m,3,2.7,()=>1052694);for(let m of[-1,1])$n(d,m*2,26,-4,n),$n(d,m,26,-4,n),$n(d,m*2,27,-4,n);f(29,9,8,(m,g)=>Math.hypot(m,g)>7.2?r:o()),f(30,5.6,5.2,o);for(let m=31;m<=45;m++){let g=(m-31)/14,v=4.6*(1-g)+.5,y=Math.round(g*g*g*5);for(let _=-Math.ceil(v);_<=v;_++)for(let S=-Math.ceil(v);S<=v;S++)_*_+S*S<=v*v+.6&&$n(l,_+y,m,S+Math.round(g*1.5),m<=33?r:o())}for(let m=5;m<=8;m++)$n(l,m,45-(m-5),1,m===8?r:o());let p=m=>{for(let g=-10;g<=1;g++){let v=g<-6?2:1;for(let y=-v;y<=v;y++)for(let _=-v;_<=v;_++)$n(m,y,g,_,g<=-8?r:g===-7?a:o())}for(let g=-1;g<=1;g++)for(let v=-1;v<=1;v++)$n(m,g,-11,v,1381660)};p(c),p(h);for(let m=-21;m<=14;m++){let g=Math.round(Math.sin(m*.5)*.6);$n(h,g,m,-2,Nd[m&1]),$n(h,g+1,m,-2,Nd[m+1&1])}for(let[m,g]of[[-2,15],[-2,16],[3,15],[3,16],[-3,17],[4,17]])$n(h,m,g,-2,Nd[0]);for(let m=15;m<=22;m++){let g=2.2-Math.abs(m-18.5)*.55;for(let v=-2;v<=3;v++)for(let y=-4;y<=0;y++)Math.abs(v-.5)+Math.abs(y+2)<=g+.5&&$n(u,v,m,y,t()<.35?i(1)|4210752:n)}let x={body:Yo(l,1),left:Yo(c,2),right:Yo(h,3),eyes:Yo(d,4),gem:Yo(u,5)};return Ud.set(s+!1,x),x}function eM(s){let e=new Le(Uh(s)),t=e.clone().offsetHSL(0,.15,0).multiplyScalar(.36),n=e.clone().multiplyScalar(.16),i=new Le(2105388),r=new Le(657933),a=new Le(4863010),o=new Le(10130826),l=(M,E)=>{let C=M.index?M.toNonIndexed():M,F=C.attributes.position,G=C.attributes.uv,k=new Float32Array(F.count*3);for(let V=0;V<F.count;V++){let $=F.getX(V),A=F.getY(V),T=F.getZ(V),I=E instanceof Le?E:E($,A,T,G.getX(V),G.getY(V)),N=.8+Pt($*14+40,A*9+T*11+40)*.4;k.set([I.r*N,I.g*N,I.b*N],V*3)}C.setAttribute("color",new Vt(k,3));for(let V of Object.keys(C.attributes))["position","normal","color"].includes(V)||C.deleteAttribute(V);return C},c=(M,E,C,F,G)=>{let k=new cn(1,1,C,F),V=k.attributes.position,$=k.attributes.uv;for(let A=0;A<V.count;A++){let T=M+(E-M)*$.getX(A),I=$.getY(A),[N,X,K]=G(T,I);V.setXYZ(A,Math.sin(T)*N,X,-Math.cos(T)*N*K)}return k.computeVertexNormals(),k},h=M=>(Pt(Math.sin(M)*6+20,Math.cos(M)*6+20)-.3)*.34,d=l(c(0,Math.PI*2,72,26,(M,E)=>[(.6-.3*E**.8+(E>.55&&E<.62?-.02:0))*(1+(1-E)*(.07*Math.sin(M*9)+.05*Math.sin(M*14+2))),.2+h(M)*(1-E)**2+E*1.6,.75]),(M,E,C,F,G)=>{let k=Math.min(F,1-F);return G<.05?n:G<.2?t:G>.53&&G<.6?k<.03?o:t:k>.035&&k<.06&&C<0?t:i}),u=l(c(.95,Math.PI*2-.95,60,24,(M,E)=>{let C=Math.sin((M-.95)/(Math.PI*2-1.9)*Math.PI);return[(.8-.42*E)*(1+(1-E)*(.08*Math.sin(M*8+1)+.05*Math.sin(M*15)))+C*(1-E)*.14,.14+h(M+2)*(1-E)+E*1.72,.9]}),(M,E,C,F,G)=>Math.min(F,1-F)<.09||G<.24+Pt(F*30,3)*.12?G<.06?n:t:i),f=l(c(0,Math.PI*2,48,4,(M,E)=>[.3+(1-E)*.46,2.36+(1-E)**2*(.05*Math.sin(M*2+1)-.07),.95]),(M,E,C,F,G)=>G<.28?t:i),p=c(0,Math.PI*2,36,28,(M,E)=>[.36*(1-E)**.9*(1+.05*Math.sin(E*22))+.012,2.34+E*1.3,1]),x=p.attributes.position;for(let M=0;M<x.count;M++){let E=(x.getY(M)-2.34)/1.3;x.setX(M,x.getX(M)+E**3*.55),x.setZ(M,x.getZ(M)+E*E*.18),x.setY(M,x.getY(M)-Math.max(0,E-.7)**2*3.2)}p.computeVertexNormals();let m=[-1,1].map(M=>l(new ja(.11,.22,4,10).rotateX(.15).translate(M*.17,.2,-.05),a)),g=[0,1].map(M=>l(new rr(.27-M*.03,.1,10,28).rotateX(Math.PI/2+(M?.14:-.1)).translate(0,1.82+M*.13,0),M?i:t)),v=ui([d,u,f,l(p,(M,E,C,F,G)=>G>.03&&G<.2?t:i),...g,...m,l(new Tn(.25,18,14).translate(0,2.18,0),r)]),y=()=>ui([l(new Qt(.1,.21,.92,18,6,!0).translate(0,-.38,0),(M,E)=>E<-.68?t:E<-.62?n:i),l(new Tn(.14,14,10).translate(0,.06,0),i),l(new Tn(.085,12,10).translate(0,-.88,0),r)]),_=new Oi([-1.75,-1,-.3,.4,.95,1.22].map((M,E)=>new O(Math.sin(E*1.9)*.035,M,-.16))),S=(M,E)=>l(new os(new Oi([new O(0,1.15,-.16),new O(M*.2,1.32,-.16+E),new O(M*.23,1.55,-.16+E),new O(M*.1,1.78,-.16+E*.5)]),14,.028,7),a),w=[-1,1].map(M=>l(new Tn(.05,10,8).scale(1.3,.62,.6).translate(M*.1,2.2,-.24),e)),b=l(new ho(.17,0).scale(1,1.75,1).translate(.04,1.56,-.16),e);return{body:v,left:y(),right:ui([y(),l(new os(_,40,.042,9),a),S(1,0),S(-1,.02),S(.1,.18),S(-.1,-.18)]),eyes:ui(w),gem:b}}var tM=(()=>{let s=new Jr;for(let e=0;e<10;e++){let t=e/10*Math.PI*2+Math.PI/2,n=e%2?.15:.36;s[e?"lineTo":"moveTo"](Math.cos(t)*n,Math.sin(t)*n)}return s.closePath(),new co(s,{depth:.1,bevelEnabled:!1}).translate(0,0,-.05).rotateX(-.7)})(),nM=new Ze({color:16761370}),Zo=class{root=new qe;inner=new qe;left;right;gem=new ln;halo;walk=0;ghost;solid=new Map;reveal(e,t=!1){for(let[n,i]of this.solid)n.visible=e||t,n.material=e?i:this.ghost,n.renderOrder=e?0:5}stars=new qe;constructor(e,t){let n=Et.real?j1:K1,i=Q1(e),r=(a,o)=>{let l=new ze(a,o);return l.castShadow=o===n,l.receiveShadow=o===n,l};this.left=new qe,this.left.position.set(-5.4*Ti,21*Ti,0),this.left.add(r(i.left,n)),this.right=new qe,this.right.position.set(5.4*Ti,21*Ti,0),this.right.add(r(i.right,n),r(i.gem,Dm)),this.gem.position.set(.5*Ti,19*Ti,-2*Ti),this.right.add(this.gem),this.halo=new as(new rs({map:t,color:Uh(e),blending:Dt,depthWrite:!1,transparent:!0})),this.gem.add(this.halo),this.inner.add(r(i.body,n),r(i.eyes,Dm),this.left,this.right),this.root.add(this.inner),this.ghost=new Ze({color:Uh(e),transparent:!0,opacity:.32,depthTest:!1,depthWrite:!1,blending:Dt}),this.root.traverse(a=>{let o=a;o.isMesh&&this.solid.set(o,o.material)});for(let a=0;a<5;a++){let o=new ze(tM,nM),l=a/5*Math.PI*2;o.position.set(Math.cos(l)*1.3,0,Math.sin(l)*1.3),o.scale.setScalar(a%2?1.15:1.5),this.stars.add(o)}this.stars.position.y=3.3,this.stars.visible=!1,this.root.add(this.stars)}daze(e,t){if(this.stars.visible=e>0,!(e<=0)){this.stars.scale.setScalar(Math.min(1,.25+e*1.6)),this.stars.rotation.set(Math.sin(t*3)*.16,t*4.5,Math.cos(t*3)*.16);for(let[n,i]of this.stars.children.entries())i.rotation.y=t*3+n,i.position.y=Math.sin(t*7+n*2.5)*.12}}pose(e,t,n,i,r,a){this.walk+=n?a*9:0;let o=n?Math.sin(this.walk)*.35:Math.sin(i*1.6)*.05,l=Math.min(1,a*10),c=t>0?1.1+Math.sin(i*30)*.03*t:0;if(this.right.rotation.x+=((t>0?.9:.12)-this.right.rotation.x)*l,this.right.position.y+=(21*Ti+(t>0?.35:0)-this.right.position.y)*l,this.left.rotation.x+=((c?1.5:o)-this.left.rotation.x)*l,this.left.rotation.z=c?-.4:-.12,this.inner.position.y=n?Math.abs(Math.sin(this.walk))*.08:0,this.inner.rotation.z=e==="stun"?Math.sin(i*14)*.12:0,this.inner.rotation.x=e==="stun"?.3:t>0?.08:0,this.halo.scale.setScalar(1+t*2.6+Math.sin(i*5)*.12),e==="dead"){let h=Math.min(1,r/.7);this.inner.scale.set(1-h*.4,1-h,1-h*.4),this.root.visible=r<.7}}},kh=class{root=new qe;body;halo=new qe;orbit=new qe;bone;constructor(e){this.body=new Zo("hunter",e),this.body.root.scale.setScalar(2.2),this.root.add(this.body.root);let t=this.bone=new Ze({color:new Le(mr).multiplyScalar(1.5)}),n=yt(new jn({color:12101768,roughness:.8})),i=yt(new jn({color:2368556,roughness:.5})),r=(a,o,l,c,h,d,u,f,p=0)=>{let x=new ze(new wt(l,c,h),o);return x.position.set(d,u,f),x.rotation.z=p,x.castShadow=o!==t,a.add(x),x};for(let a=0;a<24;a++){if([3,4,11,17,18].includes(a))continue;let o=a/24*Math.PI*2;r(this.halo,t,.42,a%3?.12:.5,.1,Math.cos(o)*1.75,Math.sin(o)*1.75,0,o+Math.PI/2)}this.halo.position.set(0,6.1,1.1),this.halo.rotation.x=-.35,this.root.add(this.halo);for(let a of[-1,1])for(let[o,l,c,h,d]of[[.9,5.9,1.5,1.05,.2],[1.75,6.75,1.4,.35,.16],[1.3,6.7,.9,-.1,.12],[2.35,7.2,.9,1,.11]])r(this.root,n,d,c,d,a*o,l,.1,-a*h);for(let a=0;a<6;a++){let o=new qe,l=a/6*Math.PI*2;r(o,i,.5,.1,.5,0,.45,0),r(o,i,.5,.1,.5,0,-.35,0),r(o,t,.26,.5,.26,0,.05,0),o.position.set(Math.cos(l)*2.6,2.4+a%2*.9,Math.sin(l)*2.6),this.orbit.add(o)}this.root.add(this.orbit)}pose(e,t,n,i,r){this.body.reveal(!0),this.body.pose(e==="stun"?"stun":"alert",t,!1,i,0,r),this.body.root.rotation.x=n?.16:0,this.root.children[0].position.y=.9+Math.sin(i*1.3)*.22,this.halo.rotation.z+=r*(e==="hunt"?1.6:.3),this.orbit.rotation.y+=r*(e==="stun"?.1:.7),this.bone.color.setHex(e==="hunt"?16734770:mr).multiplyScalar(e==="stun"?.4:1.5)}};var Nm=[9057060,3107420,5922672],Jo=8386303,Fh=16734756,iM=16761677,sM=new Le,Ln={rings:7,n:36},Ko=s=>ui(s.map(e=>e.index?e.toNonIndexed():e)),si=(s,e,t,n,i,r,a=.5)=>tn(s,e,t,a).translate(n,i,r);function rM(s,e,t,n){let i=Math.hypot(e,t),r=Math.atan2(t,e),a=[tn(s,.22,i,.6).translate(0,0,i/2)];for(let o=0,l=Math.round(s/.85);o<=l;o++)a.push(tn(.16,.16,i,.6).translate(-s/2+s*o/l,.17,i/2));return a.push(tn(s+.2,.2,.9,.6).rotateX(-r*.8).translate(0,.12,i+.3)),a.map(o=>o.rotateX(r).rotateY(n>0?0:Math.PI))}function Um(s,e,t,n,i){let r=[];if(!s.houses?.length)return r;let a=yt(Yt(e.brick),{keep:2.4,near:!0}),o=yt(Yt(e.wood),{keep:2.4,near:!0}),l=yt(Yt(e.wood),{leaf:!0,near:!0}),c=qo(new Ze({color:new Le(1.5,1.5,1.5)}));l.color.setScalar(2.4);let h=(d,u)=>{let f=d.h,p=ke(d.x,d.z)-.1,x={x:d.x,y:p,z:d.z,ry:0,s:[1,1,1]},m=[],g=[],v=[],y=[],_=[];for(let S of d.cells)m.push(si(S.w,1.7,S.d,S.x-d.x,-.4,S.z-d.z));d.walls.forEach((S,w)=>{let b=Math.atan2(S.nx,S.nz),M=V=>V.rotateY(b).translate(S.x-d.x,0,S.z-d.z),E=Sa(S),C=S.nx!==0,F=C&&S.l?.4:0,G=C&&S.r?.4:0,k=S.len;m.push(M(si(k-F-G,f-.4,.4,(F-G)/2,f/2+.2,-.2)),M(si(k+(S.l&&!C?.25:0)+(S.r&&!C?.25:0),1.7,.5,((S.r&&!C?.25:0)-(S.l&&!C?.25:0))/2,-.4,0)));for(let V=0;V<=E;V++)(V<E||!S.more)&&g.push(M(si(.34,f,.3,-k/2+k*V/E,f/2+.1,C?.01:0)));g.push(M(si(k+.3,.32,.34,0,C?f-.01:f,0)),M(si(k,.2,.26,0,1.25,0)));for(let V=0;V<E;V++){let $=-k/2+k*(V+.5)/E;if(d.doors.some(A=>A.wall===w&&A.bay===V)){g.push(M(si(1.7,2.5,.2,$,1.65,.05,.8)));for(let I of[-1.25,1.25])y.push(M(new Tn(.36,12,8).scale(1,.85,1).translate($+I,2.75,.75))),g.push(M(si(.08,.08,.8,$+I,3.2,.4)));let A=yr(S,V,.9),T=n(16738868,3.6);T.position.set(A.x,p+2.75,A.z),i.add(T),r.push({x:A.x,y:p+2.75,z:A.z});continue}(V*7+u*3+w*5)%3!==0&&(v.push(M(si(1.2,.95,.12,$,2.1,.04))),g.push(M(si(.1,.95,.16,$,2.1,.07)),M(si(1.2,.1,.16,$,2.1,.07))))}});for(let S of d.ridges){let w=S.half+.75,b=(S.half-.25)*.55+.4,M=S.a?1:0,E=S.b?1:0,C=S.len+M+E,F=(E-M)/2,G=f+b+.05-b/w*.2,k=V=>V.rotateY(S.turn).translate(S.x-d.x,0,S.z-d.z);for(let V of[1,-1])for(let $ of rM(C,w,b,V))_.push(k($.translate(F,G,0)));_.push(k(si(C+(M+E)*.15,.42,.5,F,G+.12,0)));for(let[V,$]of[[S.a,-1],[S.b,1]])if(V){let A=$*(S.len/2+.98),T=$*(S.len/2-.05),I=S.half-.05,N=f+b*I/w,X=new Ot;_.push(k(si(.5,.7,.6,A,G+.4,0))),X.setAttribute("position",new at([T,f,-I,T,f,I,T,N,0,T,f,I,T,f,-I,T,N,0],3)),X.setAttribute("uv",new at([0,0,2,0,1,1,0,0,2,0,1,1],2)),X.computeVertexNormals(),_.push(k(X))}}t(Ko(m),a,[{...x,c:13155496}]),t(Ko(g),o,[{...x,c:10123874}]),t(Ko(_),l,[{...x,c:Nm[d.roof]}]),v.length&&t(Ko(v),c,[{...x,c:16756810}],!1),y.length&&t(Ko(y),c,[{...x,c:16730658}],!1)};return s.houses.forEach(h),r}var Oh=class{root=new qe;chest=new qe;strips=new Ze({color:Jo});ticks=[];meter=new qe;loud;wave;beam;halo;towers=[];ping=9;jolt=0;table=new qe;lamps=[];constructor(e,t,n){let i=e.prize,r=ke(i.x,i.z),a=yt(Yt(t.brick)),o=yt(Yt(t.wood)),l=yt(Yt(t.metal)),c=(u,f,p)=>{let x=new ze(u,f);return x.castShadow=x.receiveShadow=!0,p.add(x),x},h=(u,f)=>new Ze({color:u,transparent:!0,opacity:f,depthWrite:!1,depthTest:!1,blending:Dt,fog:!1});c(new Qt(1.75,2,.9,8).translate(0,0,0),a,this.table),c(new Qt(1.25,1.4,.5,8).translate(0,.6,0),a,this.table),this.table.position.set(i.x,r,i.z),this.root.add(this.table),c(tn(1.7,.95,1.15,.7).translate(0,.5,0),o,this.chest);for(let u of[-.72,.72])c(tn(.2,1.03,1.23,.7).translate(u,.5,0),l,this.chest);for(let u of[-.3,.05,.4])c(new Qt(.14,.14,1.5,10).rotateZ(Math.PI/2).translate(0,1.1,u-.05),new Vn({color:15260856}),this.chest);for(let u of[tn(1.1,.12,1.21,1).translate(0,.55,0),tn(.3,.42,1.24,1).translate(0,.55,0)])c(u,this.strips,this.chest).castShadow=!1;this.halo=n(Jo,5),this.halo.position.y=.8,this.chest.add(this.halo),this.root.add(this.chest),this.beam=new ze(new cn(3.4,26).translate(0,13,0),new Ze({map:t.shaft,color:Jo,transparent:!0,opacity:.4,depthWrite:!1,side:Ht,forceSinglePass:!0,blending:Dt,fog:!1})),this.root.add(this.beam);for(let u=0;u<40;u++){let f=u/40*Math.PI*2,p=new ze(new wt(.42,.1,.3),h(16777215,.9));p.position.set(Math.sin(f)*2.9,0,-Math.cos(f)*2.9),p.rotation.y=-f,p.renderOrder=7,this.meter.add(p),this.ticks.push(p)}this.root.add(this.meter);let d=u=>{let f=new ze(new Bi(.975,1,96).rotateX(-Math.PI/2),h(16777215,u));return f.renderOrder=6,this.root.add(f),f};this.loud=d(.8),this.wave=d(.9),this.towers=e.lamps.map(u=>new kd(u,t,n)),this.root.add(...this.towers.map(u=>u.root))}hear(e){if(e==="bell")for(let t of this.towers)t.swing=1;e==="pulse"&&(this.ping=0),e==="knock"&&(this.jolt=1)}update(e,t,n,i,r,a,o){let l=e.heist;if(!l)return;let c=ke(l.x,l.z),h=l.state==="set",d=l.state==="car",u=h&&l.locked||d&&(l.heat>0||!l.bell),f=u&&!(d&&!l.bell)?Fh:d&&l.bell?iM:Jo,p=d&&l.heat>0?.55+.45*Math.sin(n*9):1;this.jolt=Math.max(0,this.jolt-t*5),this.ping+=t,this.chest.visible=l.state!=="home"&&!(d&&i),d?(a.updateWorldMatrix(!0,!1),this.chest.position.set(0,2.05,3).applyMatrix4(a.matrixWorld),this.chest.quaternion.setFromRotationMatrix(a.matrixWorld),this.chest.scale.setScalar(.85)):(this.chest.position.set(l.x+Math.sin(n*60)*.06*this.jolt,c+(h?.84:.1),l.z),this.chest.rotation.set(0,h?0:.6,h?0:.12),this.chest.scale.setScalar(1)),this.strips.color.setHex(f).multiplyScalar(.35+1.1*p),this.halo.material.color.setHex(f),this.halo.material.opacity=.75*p,l.state!=="home"&&!i&&o(this.chest.position.x,this.chest.position.y+1.4,this.chest.position.z,f,26*p),this.beam.visible=!d&&l.state!=="home"&&!i,this.beam.position.set(l.x,c,l.z),this.beam.rotation.y=r(l.x,l.z),this.beam.material.color.setHex(f),this.meter.visible=h&&!i&&(l.near||l.done>0),this.meter.position.set(l.x,c+.55,l.z);let x=l.done*this.ticks.length;this.ticks.forEach((_,S)=>{let w=_.material,b=S<x;w.color.setHex(l.locked?Fh:b?Jo:16777215),w.opacity=b?l.working?1:.7:.14});let m=this.loud,g=m.material;m.visible=h&&l.working&&!i,m.position.set(l.x,c+.6,l.z),m.scale.setScalar(l.loud),g.color.set(16777215).lerp(sM.setHex(Fh),l.rough),g.opacity=.35+.45*this.jolt;let v=this.ping/1.4;this.wave.visible=v<1&&d&&!i,this.wave.position.set(l.x,c+.8,l.z),this.wave.scale.setScalar(2+v*L.heist.hum);let y=this.wave.material;y.color.setHex(Fh),y.opacity=.9*(1-Math.min(1,v)),this.towers.forEach((_,S)=>_.update(e.lamps[S],i,t,n,o));for(let _ of this.lamps)o(_.x,_.y,_.z,16742970,16)}},kd=class{root=new qe;swing=0;bell=new qe;light=new qe;rays=[];pool;eye;constructor(e,t,n){let i=ke(e.x,e.z),r=yt(Yt(t.wood)),a=yt(Yt(t.metal)),o=(v,y,_)=>{let S=new ze(v,y);return S.castShadow=S.receiveShadow=!0,_.add(S),S},l=new qe;l.position.set(e.x,i,e.z);for(let[v,y]of[[-1,-1],[1,-1],[-1,1],[1,1]])o(tn(.28,10.4,.28,.6).translate(v,5,y),r,l);for(let v of[1.6,4,6.4,8.4])for(let y of[-1,1])o(tn(2.2,.2,.2,.6).translate(0,v,y),r,l),o(tn(.2,.2,2.2,.6).translate(y,v,0),r,l);let c=yt(Yt(t.wood,{color:Nm[0]}));o(new ir(2.3,1.5,4,1).rotateY(Math.PI/4).translate(0,10.9,0),c,l),o(new Qt(.32,.72,1.1,14).translate(0,-.75,0),yt(Yt(t.metal,{color:16762976})),this.bell),o(new Tn(.16,8,6).translate(0,-1.35,0),a,this.bell),this.bell.position.y=10,l.add(this.bell),this.root.add(l);let h=L.lamp.height,d=new Ze({color:new Le(1.6,1.62,1.7),fog:!1});o(new Qt(.16,.2,h-11,8).translate(0,(h+11)/2,0),a,l),o(new Qt(.75,.42,1.2,14).rotateX(Math.PI/2),a,this.light),o(new As(.62,20).translate(0,0,.62),d,this.light).castShadow=!1,this.eye=n(16054015,6),this.eye.position.z=.9,this.light.add(this.eye),this.light.position.set(e.x,i+h,e.z),this.root.add(this.light);let u=new Qt(1,.09,1,28,1,!0).translate(0,.5,0).rotateX(Math.PI/2),f=u.attributes.position,p=[];for(let v=0;v<f.count;v++){let y=1-.75*f.getZ(v);p.push(y,y,y)}u.setAttribute("color",new at(p,3));for(let v of[.13,.1]){let y=new ze(u,new Ze({color:16054015,vertexColors:!0,transparent:!0,opacity:v,depthWrite:!1,blending:Dt,fog:!1}));y.frustumCulled=!1,this.rays.push(y),this.root.add(y)}let x=new Ot,m=[];for(let v=0;v<Ln.rings;v++)for(let y=0;y<Ln.n;y++){let _=v*Ln.n+y,S=v*Ln.n+(y+1)%Ln.n;m.push(_,_+Ln.n,S,S,_+Ln.n,S+Ln.n)}let g=(Ln.rings+1)*Ln.n*3;x.setAttribute("position",new Vt(new Float32Array(g),3)),x.setAttribute("color",new Vt(new Float32Array(g),3)),x.setIndex(m),this.pool=new ze(x,new Ze({color:16054015,vertexColors:!0,transparent:!0,depthWrite:!1,side:Ht,forceSinglePass:!0,blending:Dt,fog:!1})),this.pool.frustumCulled=!1,this.root.add(this.pool)}update(e,t,n,i,r){this.swing=Math.max(0,this.swing-n/9),this.bell.rotation.z=Math.sin(i*6.5)*.75*Math.min(1,this.swing*2);for(let m of[...this.rays,this.pool])m.visible=!!e&&!t;if(!e)return;let a=e.spot,o=L.lamp.radius,l=this.light.position,c=ke(a.x,a.z);if(this.light.lookAt(a.x,c,a.z),t)return;let h=e.near(a.x,a.z,o),d=e.reach(a.x,a.z,.3,h),u=Math.hypot(a.x-l.x,c-l.y,a.z-l.z)*d,f=.75+.5*e.lit;this.rays.forEach((m,g)=>{let v=o*d*(g?.6:.95);m.position.copy(l),m.lookAt(a.x,c,a.z),m.scale.set(v,v,u)});let p=this.pool.geometry.attributes.position,x=this.pool.geometry.attributes.color;for(let m=0;m<=Ln.rings;m++)for(let g=0;g<Ln.n;g++){let v=g/Ln.n*Math.PI*2,y=o*m/Ln.rings,_=a.x+Math.sin(v)*y,S=a.z+Math.cos(v)*y,w=e.reach(_,S,.3,h)<1?0:f*(m===Ln.rings?0:.2-.04*m/Ln.rings),b=m*Ln.n+g;p.setXYZ(b,_,ke(_,S)+.35,S),x.setXYZ(b,w,w,w)}p.needsUpdate=x.needsUpdate=!0,d===1&&r(a.x,c+4,a.z,16054015,38)}};var Fd=1454126,km=.8,gr=new _t,Ns=new Zn,Bt=new O,jo=new O,Bh=new Jn,Ds=new Le,Od=class{constructor(e=900,t){this.max=e;this.mesh=new Kn(t?new cn(2.3,2.3):new wt(1,1,1),t?new Ze({map:t,transparent:!0,depthWrite:!1}):new Ze,e),this.mesh.frustumCulled=!1,this.mesh.setColorAt(0,Ds.set(1,1,1))}max;clear(){this.list=[],this.mesh.count=0}mesh;list=[];real=Et.real;add(e,t,n,i,r={}){for(let a=0;a<(r.n??1);a++){this.list.length>=this.max&&this.list.shift();let o=Math.random()*6.28,l=(r.speed??0)*Math.random(),c=r.spread??0,h=(r.life??.6)*(.6+Math.random()*.6);this.list.push({x:e+(Math.random()-.5)*c,y:t+(Math.random()-.5)*c,z:n+(Math.random()-.5)*c,vx:Math.cos(o)*l+(r.vx??0),vy:(r.up??0)*(.4+Math.random()),vz:Math.sin(o)*l+(r.vz??0),g:r.g??0,size:(r.size??.15)*(.6+Math.random()*.8),life:h,max:h,c:new Le(i).multiplyScalar(.75+Math.random()*.5)})}}update(e,t){this.list=this.list.filter(i=>(i.life-=e)>0);let n=0;this.real?Ns.copy(t):Ns.identity();for(let i of this.list){i.vy-=i.g*e,i.x+=i.vx*e,i.y+=i.vy*e,i.z+=i.vz*e;let r=i.size*Math.min(1,i.life/i.max*1.6);this.mesh.setMatrixAt(n,gr.compose(Bt.set(i.x,i.y,i.z),Ns,jo.set(r,r,r))),this.mesh.setColorAt(n++,i.c)}this.mesh.count=n,this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.instanceColor&&(this.mesh.instanceColor.needsUpdate=!0)}},Gh=class{renderer;scene=new js;camera=new Cn(32,1,.5,320);tex=Im();car;fx=new Od(900,Et.real?this.tex.soft:void 0);real=Et.real;yaw=0;zoom=56;shake=0;title=!0;cursor={x:0,y:0};aimPoint=new O;sky=new fo(11061464,3949624,1.35);hunter;marks=[];birds;flock={t:99,x:0,z:0,a:0};sun=new go(14674144,2.4);lamp=new mo(16769704,150,40,.5,.7,1.2);lights=[];cells=[];mages=new Map;shots=new Map;picks=new Map;net;orb;arrow;smoke=0;beams=[];warn;ring;behind=new un(1,1,{type:bn});pixels=new me;cue;lane;grip;cones=new Map;cargo=[];shields=new Map;domes=new Map;rays=new Map;camp=new qe;gateGlow;focus=new O(0,0,60);shafts=[];flies;fly=[];composer;bloom;constructor(e,t){let n=this.renderer=e;n.shadowMap.enabled=!0,n.shadowMap.type=lr,n.toneMapping=hr,n.toneMappingExposure=1.25;let i=this.scene;if(i.fog=new $a(Fd,.0075),i.background=new Le(Fd),this.real){let a=new aa(n);i.environment=a.fromScene(new Lh,.04).texture,i.environmentIntensity=.42,a.dispose()}i.add(this.sky,this.sun,this.sun.target,this.lamp,this.lamp.target,this.fx.mesh),this.sun.castShadow=!0,this.sun.shadow.mapSize.set(Et.lite?1024:2048,Et.lite?1024:2048),Object.assign(this.sun.shadow.camera,{left:-46,right:46,top:46,bottom:-46,near:1,far:160}),this.sun.shadow.bias=-6e-4,this.sun.shadow.normalBias=.05;for(let a=0;a<3;a++){let o=this.glow(16742954,2.4);o.visible=!1,o.material.fog=!1,this.cells.push(o),i.add(o)}for(let a=0;a<(Et.lite?3:5);a++){let o=new ar(16777215,0,13,1.6);this.lights.push(o),i.add(o)}this.grow(t),this.car=new Nh(this.tex,t.world),i.add(this.car.root),this.buildRam(),this.warn=new ze(new cn(1,1).rotateX(-Math.PI/2).translate(0,0,-.5),new Ze({color:jt.bolt.color,transparent:!0,opacity:.4,depthTest:!1,blending:Dt})),this.warn.visible=!1,i.add(this.warn),this.tools(),this.fireflies(),this.stalker();let r=new un(1,1,{type:bn,samples:Et.lite?2:4});this.real&&!Et.lite&&(r.depthTexture=new yi(1,1)),this.composer=new Ah(n,r),this.composer.addPass(new Eh(i,this.camera)),this.real&&!Et.lite&&this.composer.addPass(this.ao=new Dh(this.camera)),this.bloom=new ua(new me(1,1),.62,.75,.75),this.composer.addPass(this.bloom),this.composer.addPass(new ha({uniforms:{tDiffuse:{value:null}},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`const float REAL=${this.real?"1.":"0."};varying vec2 u;uniform sampler2D tDiffuse;void main(){vec4 c=texture2D(tDiffuse,u);vec2 d=(u-.5)*vec2(1.15,1.);c.rgb*=mix(1.,.16,smoothstep(.36,.78,length(d)));float l=dot(c.rgb,vec3(.2126,.7152,.0722));c.rgb=mix(c.rgb,vec3(l),.16*REAL);c.rgb*=mix(1.,.72+.5*smoothstep(0.,.5,l),REAL);c.rgb*=1.+(fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)-.5)*.07*REAL;gl_FragColor=c;}`})),this.composer.addPass(new Ch),this.pickTitleYaw(t.world.obstacles,t.car.x,t.car.z),this.resize(),this.warm(t)}titleYaw=.75;pickTitleYaw(e,t,n){let i=1e9;for(let r=0;r<48;r++){let a=r/48*Math.PI*2-Math.PI,o=Math.abs(Math.abs(a)-.75)*4;for(let l of e)for(let c of[8,13,18,24])for(let h of[-.2,0,.2]){let d=Math.hypot(t+st(a+h)*c-l.x,n+rt(a+h)*c-l.z),u=l.kind==="moss"?9:l.kind==="pine"?4.5:l.r+1.5;o+=Math.max(0,u-d)}o<i&&(i=o,this.titleYaw=a)}}land=new qe;seed="";heist=null;grow(e){let t=this.land;this.land=new qe,this.seed=e.world.key,this.cover.clear(),this.rocks.clear(),this.down.clear(),this.falling=[],this.shafts=[],this.camp=new qe;for(let r of e.cover)r.kind!=="pine"&&r.kind!=="moss"&&this.rocks.add(r.id);Rd(e.world),this.terrain(e.world),this.nature(e.cover,e),this.gateway(e.world.gate),this.homestead();let n=(r,a)=>this.glow(r,a),i=Um(e.world,this.tex,(r,a,o,l)=>this.instanced(r,a,o,l),n,this.land);this.heist=e.heist?new Oh(e.world,this.tex,n):null,this.heist&&(this.heist.lamps=i,this.land.add(this.heist.root)),this.scene.remove(t),this.scene.add(this.land),t.traverse(r=>{if(r instanceof ze){r.geometry.dispose();for(let a of[r.material].flat())a.userData.own&&a.map?.dispose(),a.dispose();r instanceof Kn&&r.dispose()}})}reset(e){let t=e.world.key!==this.seed;t?(this.grow(e),this.pickTitleYaw(e.world.obstacles,e.car.x,e.car.z)):Rd(e.world),this.car.world=e.world;for(let n of this.mages.values())this.scene.remove(n.root);for(let n of this.shots.values())this.drop(n);for(let n of this.picks.values())this.scene.remove(n);for(let n of this.cones.values())n.visible=!1;for(let n of this.shields.values())this.scene.remove(n);this.shields.clear();for(let n of[this.domes,this.rays]){for(let i of n.values())this.scene.remove(i);n.clear()}this.mages.clear(),this.shots.clear(),this.picks.clear(),this.syncCover(e),this.flock.t=99,this.yaw=0,this.focus.set(e.car.x,ke(e.car.x,e.car.z),e.car.z),t&&this.warm(e)}all=!1;kept=new WeakSet;warm(e){let{x:t,z:n}=e.car,i={title:this.title,touch:this.touch},r=u=>({x:t+(u%5-2)*3,z:n-6-Math.floor(u/5)*3}),a=L.spells&&["fire","water","stone","wind","bolt"].map((u,f)=>({...e.mages.find(p=>p.el===u)??e.mages[0],id:9e3+f,el:u,...r(f),state:"alert",cast:.6,castYaw:0,shield:f%2===0,level:2,t:0})),o=["fire","water","stone","wind","reflect","shard","bullet"],l=(u,f,p=!1)=>({id:9100+f,kind:u,...r(f+5),y:1,vx:0,vz:5,r:.6,life:2,age:.6,damage:1,grip:0,perfect:p}),c=Object.assign(Object.create(e),{world:Object.assign(Object.create(e.world),{obstacles:[],pickups:[...Zt,"repair","cell"].map((u,f)=>({...r(f),kind:u,taken:!1,n:1}))}),mages:a,shots:[...o.map((u,f)=>l(u,f)),l("reflect",7,!0),l("bullet",8,!0)],car:{...e.car,net:!0,charged:9,cells:3,disguise:.5,hp:20},orb:{angle:0,turned:1},gust:{id:9103,held:.3},decoy:{x:t,z:n,yaw:0,t:5},fogs:[{x:t,z:n,t:5}],carry:Object.fromEntries(Zt.map(u=>[u,1])),modules:new Set([...e.modules,"core"]),gateOpen:!0,hunter:Object.assign(Object.create(e.hunter),{state:"hunt",x:t+6,z:n-12,marks:[{x:t,z:n,t:.5}],charge:1,dread:.5})});this.title=!1,a.forEach((u,f)=>{let p=u;f%2?p.point=!0:p.raid={sack:[]}}),this.draw(c,1/60,!1),this.play([{t:"break",x:t,z:n,el:"fire"},{t:"bolt",x:t,z:n,x2:t+5,z2:n},{t:"blast",x:t,z:n,r:3}],c);for(let u of a)Object.assign(u,{state:"stun",t:1});this.draw(c,1/60,!1);for(let u of a)u.state="patrol";c.car.crouch=!0;let h=this.composer.readBuffer,d=this.renderer;this.draw(c,1/60,!1),d.setRenderTarget(h),d.compile(this.scene,this.camera),d.setRenderTarget(null),this.all=!0,this.draw(c,1/60),this.all=!1;for(let u of d.info.programs??[])this.kept.has(u)||(this.kept.add(u),u.usedTimes++);for(let u of this.shards)this.scene.remove(u.o),u.o.material.dispose();this.shards=[];for(let u of this.beams)this.drop(u.o);this.beams=[],this.fx.clear(),this.shake=0,Object.assign(this,i),this.reset(e),this.draw(e,1/60,!1)}reveal(){let e=[];return this.scene.traverse(t=>{t.isLight||(e.push([t,t.visible,t.frustumCulled]),t.visible=!0,t.frustumCulled=!1)}),()=>{for(let[t,n,i]of e)t.visible=n,t.frustumCulled=i}}dispose(){this.scene.traverse(e=>{let t=e;if(t.geometry&&t.geometry.dispose(),t.material)for(let n of[t.material].flat())n.userData.own&&n.map?.dispose(),n.dispose();e instanceof Kn&&e.dispose()});for(let e of this.pool.values())for(let t of e)this.scrap(t);this.pool.clear();for(let e of Object.values(this.tex).flat())for(let t of e instanceof zn?[e]:[e.a,e.b,e.leg])Ls.get(t)?.bump?.dispose(),t.dispose();this.scene.environment?.dispose(),this.litter?.dispose(),this.sun.shadow.dispose(),this.behind.dispose(),this.ao?.dispose(),this.bloom.dispose(),this.composer.dispose()}quality(e){this.ao&&(this.ao.enabled=e.ao),this.every=e.every}every=1;ao;touch=!1;tock=0;wide=1;high=1;lift=0;far=1;resize(e=Math.min(devicePixelRatio,1.5)){let t=this.renderer.domElement,n=this.wide=t.clientWidth||innerWidth,i=this.high=t.clientHeight||innerHeight;this.renderer.setPixelRatio(e),this.renderer.setSize(n,i,!1),this.composer.setPixelRatio(e),this.composer.setSize(n,i),this.bloom.setSize(n*e/2,i*e/2),this.camera.aspect=n/i,this.lift?this.camera.setViewOffset(n,i,0,this.lift,n,i):this.camera.clearViewOffset(),this.camera.updateProjectionMatrix(),this.scene.fog.density=.0075/this.far}terrain(e){let{tex:t,span:n}=Lm(e),i=8,r=50,a=i*r,o=n/a,l=a+3,c=new Float32Array(l*l);for(let u=0;u<l;u++)for(let f=0;f<l;f++)c[u*l+f]=ke((f-1)*o-n/2,(u-1)*o-n/2);let h=yt(Yt(t,{vertexColors:!0,roughness:.95}),{ground:!0});h.userData.own=!0;for(let u=0;u<i;u++)for(let f=0;f<i;f++){let p=new cn(1,1,r,r),{position:x,normal:m,uv:g}=p.attributes,v=new Float32Array(x.count*3);for(let _=0;_<=r;_++)for(let S=0;S<=r;S++){let w=_*(r+1)+S,b=f*r+S,M=u*r+_,E=(M+1)*l+b+1,C=c[E],F=c[E-1]-c[E+1],G=c[E-l]-c[E+l],k=Math.hypot(F,o*2,G);x.setXYZ(w,b*o-n/2,C,M*o-n/2),m.setXYZ(w,F/k,o*2/k,G/k),g.setXY(w,b/a,1-M/a);let V=Hi.clamp(.98+C*.13,.5,1.5);v.set([V,V,V*.94],w*3)}p.setAttribute("color",new Vt(v,3));let y=new ze(p,h);y.receiveShadow=!0,this.land.add(y)}let d=new ze(new Tn(200,16,12),new dn({side:Mn,depthWrite:!1,fog:!1,vertexShader:"varying vec3 v;void main(){v=normalize(position);gl_Position=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.);}",fragmentShader:`varying vec3 v;void main(){float h=clamp(floor((v.y+.02)*22.)/22.,0.,1.);vec3 a=vec3(${new Le(Fd).toArray().map(u=>u.toFixed(4))}),b=vec3(.10,.26,.24);gl_FragColor=vec4(mix(a,b,smoothstep(0.,.5,h)),1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}));d.name="sky",d.frustumCulled=!1,this.land.add(d)}instanced(e,t,n,i=!0){let r=new Map;for(let a of n){let o=Math.floor(a.x/48)*100+Math.floor(a.z/48),l=r.get(o);l?l.push(a):r.set(o,[a])}for(let a of r.values()){let o=new Kn(e,t,a.length);a.forEach((l,c)=>{if(o.setMatrixAt(c,gr.compose(Bt.set(l.x,l.y,l.z),Ns.setFromEuler(Bh.set(0,l.ry,0)),jo.set(...l.s))),l.c!==void 0&&o.setColorAt(c,Ds.setHex(l.c)),l.id!==void 0&&l.id>=0){let h=this.cover.get(l.id)??[];h.push({m:o,i:c,o:new _t().copy(gr)}),this.cover.set(l.id,h)}}),o.castShadow=i,o.receiveShadow=!0,o.computeBoundingSphere(),this.land.add(o)}}cover=new Map;falling=[];down=new Set;rocks=new Set;pose(e,t,n,i,r,a,o=1){let l=ke(t,n),c=new _t().makeTranslation(t,l-a,n).multiply(new _t().makeRotationAxis(new O(Math.cos(i),0,-Math.sin(i)),r)).multiply(new _t().makeScale(o,o,o)).multiply(new _t().makeTranslation(-t,-l,-n));for(let h of this.cover.get(e)??[])h.m.setMatrixAt(h.i,gr.multiplyMatrices(c,h.o)),h.m.instanceMatrix.needsUpdate=!0}fall(e){for(let t of this.falling){t.t+=e;let n=Math.min(1,t.t/1.1),i=Math.max(0,t.t-1.6)*2.2;t.tree?this.pose(t.id,t.x,t.z,t.a,n*n*1.5,i,t.t>3?0:1):this.pose(t.id,t.x,t.z,t.a,0,0,Math.max(0,1-t.t*5))}this.falling=this.falling.filter(t=>t.t<3.1)}ghost=null;clouds=new Map;shell=new Ze({color:3121092,transparent:!0,opacity:.45,fog:!1});illusions(e,t){e.decoy&&!this.ghost&&(this.ghost=this.car.root.clone(!0),this.ghost.traverse(n=>{n instanceof ze?(n.material=this.shell,n.castShadow=n.receiveShadow=!1):(n instanceof as||n instanceof ls)&&(n.visible=!1)}),this.scene.add(this.ghost)),!e.decoy&&this.ghost&&(this.scene.remove(this.ghost),this.ghost=null),this.shell.opacity=.42+Math.sin(t*23)*.07+(Math.sin(t*5.3)>.94?.3:0);for(let n of e.fogs)if(!this.clouds.has(n)){let i=[];for(let r=0;r<26;r++){let a=r*2.4,o=L.steam.radius*(.35+.65*Math.sqrt(r/26)),l=n.x+Math.cos(a)*o,c=n.z+Math.sin(a)*o,h=new as(new rs({map:this.tex.soft,color:14478312,transparent:!0,opacity:0,depthWrite:!1,rotation:r}));h.position.set(l,ke(l,c)+1.8+r%3*.7,c),i.push(h),this.scene.add(h)}this.clouds.set(n,i)}for(let[n,i]of this.clouds){let r=n.t,a=e.fogs.includes(n),o=L.steam.time-r;if(!a){for(let l of i)this.scene.remove(l),l.material.dispose();this.clouds.delete(n);continue}i.forEach((l,c)=>{l.material.opacity=.42*Math.min(1,o*2.2)*Math.min(1,r/1.8),l.scale.setScalar((7.5+c%4)*Math.min(1,.4+o*1.4)),l.material.rotation=c+t*.12*(c%2?1:-1)})}}syncCover(e){this.falling=[];let t=new Set(e.world.obstacles.map(n=>n.id));for(let n of this.cover.keys())t.has(n)!==!this.down.has(n)&&(this.pose(n,0,0,0,0,0,t.has(n)?1:0),t.has(n)?this.down.delete(n):this.down.add(n))}litter;nature(e,t){let n=this.tex,i=rn(t.world.seed+5),r=U=>e.filter(Y=>Y.kind===U),a=Yt,o=this.real,l=yt(a(n.pine,{side:Ht,forceSinglePass:!0}),{trunk:!0}),c=yt(a(n.moss,{side:Ht,forceSinglePass:!0}),{trunk:!0}),h=yt(a(n.leafA,{alphaTest:.5,side:Ht,forceSinglePass:!0}),{leaf:!0}),d=yt(a(n.leafB,{alphaTest:.5,side:Ht,forceSinglePass:!0}),{leaf:!0}),u=(U,Y,J)=>{let re=U.attributes.uv;for(let ae=0;ae<re.count;ae++)re.setXY(ae,re.getX(ae)*Y,re.getY(ae)*J);return U},p=o?[((U,Y)=>{let J=U.attributes.position;for(let re=0;re<J.count;re++){let ae=J.getX(re),oe=J.getY(re),pe=J.getZ(re),_e=Math.atan2(pe,ae),se=1+Y*(Math.sin(_e*5+oe*.7)*.5+Math.sin(_e*9-oe*1.1)*.35)+Math.max(0,1.6-oe)*.2*Math.max(0,Math.sin(_e*4));J.setX(re,ae*se),J.setZ(re,pe*se)}return U.computeVertexNormals(),U})(u(new Qt(.3,1.1,18,20,24,!0),2,5).translate(0,9,0),.07)]:[u(new Qt(.35,1,18,8,1),2,5).translate(0,9,0),u(new Qt(1,1.7,.9,8,1),2,.4).translate(0,.3,0)];for(let U=0;U<7;U++)p.push(tn(.12,.12,1.6).rotateX(-.35).translate(0,0,1.2).rotateY(U*2.4).translate(0,2.4+U*.75,0));let x=[];if(o)for(let U=0;U<13;U++){let Y=U/12,J=4.4*(1-Y)**.85+.7,re=5.6+U*1.02,ae=Math.round(9-Y*3);for(let oe=0;oe<ae;oe++){let pe=J*(.8+i()*.35);x.push(Ad(new cn(pe*.85,pe,1,2).translate(0,-pe/2,0).rotateX(Math.PI/2-.42-i()*.3-(1-Y)*.12).rotateZ((i()-.5)*.3).rotateY(oe/ae*6.283+U*1.7+i()*.4).translate(0,re+i()*.5,0),0,re-2.2,0))}}else for(let U=0;U<8;U++){let Y=U/7,J=4.6*(1-Y)+.7;x.push(u(new Qt(J*.12,J,3.4-Y,9,1,!0),Math.max(2,Math.round(5-Y*3)),1).rotateY(U*1.3).rotateX((i()-.5)*.12).translate(0,6.6+U*1.75,0))}let m=U=>ui(U.map(Y=>Y.index?Y.toNonIndexed():Y)),g=m(p),v=m(x),y=(U,Y)=>({x:U.x,y:ke(U.x,U.z)-.5,z:U.z,ry:U.rot,s:[U.r,Y,U.r],id:U.id}),_=[];for(let U=0;U<250;U++){let Y=i()*6.28,J=$e+6+i()*7,re=Math.cos(Y)*J,ae=Math.sin(Y)*J;Math.hypot(re-t.world.gate.x*1.08,ae-t.world.gate.z*1.08)>15&&_.push({kind:"pine",x:re,z:ae,r:.8+i()*.5,h:18+i()*9,rot:i()*6,id:-1})}let S=[...r("pine"),..._],w=()=>[16777215,14215376,11849664,15130808][Math.floor(i()*4)];this.instanced(g,l,S.map(U=>y(U,U.h/18))),this.instanced(v,h,S.map(U=>({...y(U,U.h/18),s:[.6+U.r*.25,U.h/18,.6+U.r*.25],c:w()})));for(let U=0;U<2;U++){let Y=rn(60+U),J=[],re=[],ae=(pe,_e,se,Me,Te)=>{let Ne=[pe.clone()],Ce=pe.clone(),lt=_e.clone();for(let Ke=0;Ke<5;Ke++)lt.add(new O((Y()-.5)*.8,(Y()-.35)*.5,(Y()-.5)*.8)).normalize(),Ce.addScaledVector(lt,se/5),Ne.push(Ce.clone());let Xe=new os(new Oi(Ne),o?16:8,1,o?12:6),pt=Xe.attributes.position,Mt=Xe.attributes.normal;for(let Ke=0;Ke<pt.count;Ke++){let q=Math.floor(Ke/(o?13:7))/(o?16:8),Xt=Me*(1-q*.7)*(o?.88+Pt(Ke*.37,se*9)*.3:1);pt.setXYZ(Ke,pt.getX(Ke)-Mt.getX(Ke)*(1-Xt),pt.getY(Ke)-Mt.getY(Ke)*(1-Xt),pt.getZ(Ke)-Mt.getZ(Ke)*(1-Xt))}if(J.push(u(Xe,se/3,Me*2.2+.3)),Te>0)for(let Ke=0;Ke<3;Ke++){let q=Ne[2+Ke];ae(q,new O(Math.cos(Ke*2.2+U*2+Y()),.35+Y()*.4,Math.sin(Ke*2.2+U*2+Y())).normalize(),se*.62,Me*.45,Te-1)}else for(let Ke=0;Ke<2;Ke++){let q=Ne[3+Ke*2]??Ne[5];if(o)for(let Xt=0;Xt<9;Xt++){let xt=1.3+Y()*1.1,Ut=q.x+(Y()-.5)*2.2,Ie=q.y+(Y()-.4)*1.3,Jt=q.z+(Y()-.5)*2.2;re.push(Ad(new cn(xt,xt).rotateX(-.5-Y()*1.6).rotateY(Y()*6.28).translate(Ut,Ie,Jt),q.x,q.y-.9,q.z))}else re.push(new ir(1.5+Y()*.8,1.7,7,1,!0).rotateY(Y()*6).translate(q.x,q.y-.2,q.z))}};ae(new O(0,-.4,0),new O((U-.5)*.3,1,.1).normalize(),7.5,1.05,2);for(let pe=0;pe<6;pe++){let _e=pe*1.05+Y()*.4;J.push(u(new os(new Oi([new O(0,1.1,0),new O(Math.cos(_e)*1.2,.45,Math.sin(_e)*1.2),new O(Math.cos(_e+.3)*2.6,.05,Math.sin(_e+.3)*2.6),new O(Math.cos(_e)*3.6,-.5,Math.sin(_e)*3.6)]),o?12:6,.3,o?9:5),1.4,.7))}let oe=r("moss").filter((pe,_e)=>_e%2===U).map(pe=>y(pe,1));oe.forEach(pe=>{let _e=pe.s[0]/1.25;pe.s=[_e,_e,_e],pe.y+=.2}),this.instanced(m(J),c,oe),this.instanced(m(re),d,oe.map(pe=>({...pe,c:w()})))}let b=yt(Yt(n.stone,{vertexColors:!0}),{keep:4.5}),M=yt(Yt(n.brick,{vertexColors:!0}),{keep:3.8}),E=U=>{let Y=U.attributes.normal,J=U.attributes.position,re=new Float32Array(Y.count*3);for(let ae=0;ae<Y.count;ae++){let oe=Y.getY(ae),pe=o?Hi.smoothstep(oe+(Pt(J.getX(ae)*5+30,J.getZ(ae)*5+30)-.5)*.7,.35,.85):+(oe>.55),_e=[.9-.28*pe,.93+.02*pe,.88-.48*pe],se=.55+Math.min(.45,Math.max(0,J.getY(ae)+.2)*.5);re.set(_e.map(Me=>Me*se),ae*3)}return U.setAttribute("color",new Vt(re,3)),U},C=(U,Y=1)=>{let J=rn(U),re=[];for(let ae=0;ae<6;ae++){let oe=ae?.45+J()*.5:1.15,pe=ae*1.26+J(),_e=ae?.62:0,se=ae?oe*(.9+J()*.5):1.75;re.push(tn(oe*1.25,se,oe*1.15,F*Y).rotateX((J()-.5)*.35).rotateZ((J()-.5)*.35).rotateY(J()*3).translate(Math.cos(pe)*_e,se*.38,Math.sin(pe)*_e))}return E(m(re))},F=.3;for(let U=0;U<3;U++){let Y=o?E(Bo(80+U,.35,.1,.34,10).scale(1.05,1.02,1.05).translate(0,.42,0)):C(80+U,1.8),J=(ae,oe)=>({x:ae.x,y:ke(ae.x,ae.z)-.4,z:ae.z,ry:ae.rot,s:[ae.r,oe,ae.r],id:ae.id});this.instanced(Y,b,e.filter((ae,oe)=>(ae.kind==="rock"||ae.kind==="low")&&oe%3===U).map(ae=>J(ae,(ae.h+.3)/1.45)));let re=[];for(let ae=0;ae<290;ae++){let oe=(i()*2-1)*$e,pe=(i()*2-1)*$e,_e=.12+i()*.3;re.push({x:oe,y:ke(oe,pe),z:pe,ry:i()*6,s:[_e,_e,_e]})}this.instanced(o?E(Bo(70+U,.35,0,.34,3)):Y,b,re,!1)}for(let U=0;U<2;U++){let Y=rn(90+U),J=[];for(let re=0;re<6;re++){let ae=1.9-re*.12;J.push(tn(ae+Y()*.3,.24,ae+Y()*.3,.7).rotateY(Y()*.7).scale(1,.95,1).translate((Y()-.5)*.35,.08+re*.19,(Y()-.5)*.35))}this.instanced(E(o?Bo(95+U,.8,.26,.42,10).scale(.98,.56,.98).translate(0,.55,0):m(J)),b,r("cliff").filter((re,ae)=>ae%2===U).map(re=>({x:re.x,y:ke(re.x,re.z)-2,z:re.z,ry:re.rot,s:[re.r,re.h+1.4,re.r]})))}let G=[];if(o)for(let U=0;U<6;U++)for(let Y=-1;Y<=1;Y++)G.push(tn(.62+i()*.08,.165,.74+i()*.16,.45).rotateY((i()-.5)*.1).translate(Y*.46+(U%2-.5)*.2,.083+U*.166,(i()-.5)*.08));this.instanced(E(o?m(G):tn(1.36,1,.8,.55).translate(0,.5,0)),M,r("wall").map(U=>({x:U.x,y:ke(U.x,U.z)-1.2,z:U.z,ry:U.rot,s:[1,U.h+.9,1],id:U.id}))),this.instanced(u(new Qt(.62,.62,1.3,o?24:9),2,.5).rotateZ(Math.PI/2),c,r("log").map(U=>({x:U.x,y:ke(U.x,U.z)+.4,z:U.z,ry:U.rot,s:[1.15,1,1],id:U.id})));let k=(U,Y,J,re=0)=>{let ae=[];for(let _e=0;_e<J;_e++)ae.push(new cn(U,Y).translate(0,Y/2,0).rotateX(re).rotateY(_e/J*(re?6.283:Math.PI)));let oe=m(ae),pe=oe.attributes.normal;for(let _e=0;_e<pe.count;_e++)pe.setXYZ(_e,0,1,0);return oe},V={alphaTest:.5,side:Ht,forceSinglePass:!0},$=[],A=[];for(let U=0;U<(o?Et.lite?16e3:33e3:Et.lite?14e3:2e4);U++){let Y=(i()*2-1)*$e,J=(i()*2-1)*$e;if(Math.hypot(Y,J)>$e)continue;let re=t.world.roadDist(Y,J),ae=Pt(Y*.16,J*.16);if(re<1.8+ae*2||ae<.35||t.world.clearings.some(pe=>Math.hypot(Y-pe.x,J-pe.z)<pe.r*.6)&&i()<.75)continue;let oe=.6+i()*.7;(i()<.13?A:$).push({x:Y,y:ke(Y,J)-.05,z:J,ry:i()*6,s:[oe,oe*(.7+i()*.5),oe],c:w()})}for(let U of t.world.ferns)for(let Y=0;Y<34;Y++){let J=i()*6.28,re=Math.sqrt(i())*U.r,ae=U.x+Math.cos(J)*re,oe=U.z+Math.sin(J)*re,pe=1.5+i()*.7;A.push({x:ae,y:ke(ae,oe)-.05,z:oe,ry:i()*6,s:[pe,pe*1.1,pe],c:o?new Le().setHSL(.24+i()*.06,.32,.36+i()*.16).getHex():10272904})}this.instanced(k(.9,.75,2),yt(a(n.grass,V),{ground:!0,flat:!0}),$,!1);let T=()=>{let U=[];for(let Y=0;Y<9;Y++){let J=new cn(.46,1.15,2,5).translate(0,.575,0),re=J.attributes.position;for(let oe=0;oe<re.count;oe++){let pe=re.getY(oe)/1.15,_e=.35+pe*1.25,se=pe*1.05;re.setXYZ(oe,re.getX(oe),Math.cos(_e*.75)*se-Math.abs(re.getX(oe))*.35,Math.sin(_e*.75)*se)}J.computeVertexNormals();let ae=J.attributes.normal;for(let oe=0;oe<ae.count;oe++){let pe=ae.getX(oe)*.6,_e=ae.getZ(oe)*.6;ae.setXYZ(oe,pe,1,_e)}J.normalizeNormals(),U.push(J.scale(1,.85+Y%3*.15,1).rotateY(Y/9*6.283+Y%2*.2))}return m(U)};if(this.instanced(o?T():k(.7,1.1,6,.75),yt(a(n.fern,V),{ground:!0,flat:!0}),A,!1),o){let U=[],Y=[];for(let J=0;J<(Et.lite?5e3:11500);J++){let re=(i()*2-1)*$e,ae=(i()*2-1)*$e;if(Math.hypot(re,ae)>$e||t.world.roadDist(re,ae)<2.2&&i()<.7)continue;let oe=1.3+i()*1.2;i()<.8?U.push({x:re,y:ke(re,ae)+.06,z:ae,ry:i()*6,s:[oe,1,oe],c:w()}):Y.push({x:re,y:ke(re,ae)+.05,z:ae,ry:i()*6,s:[.5+i(),.6+i()*.8,.6+i()*.8]})}this.instanced(new cn(1,1).rotateX(-Math.PI/2+.12),yt(a(this.litter??=Sm(),V),{ground:!0,flat:!0}),U,!1),this.instanced(new Qt(.03,.05,1.3,5).rotateZ(Math.PI/2),yt(a(n.pine),{ground:!0}),Y,!1)}let I=[];for(let U of e)if(U.kind==="rock"||U.kind==="pine"||U.kind==="moss"){let Y=Math.round(6+U.r*5);for(let J=0;J<Y;J++){let re=J/Y*6.28+i()*.3,ae=U.r*(U.kind==="rock"?1.1:1.25)+.25,oe=U.x+Math.cos(re)*ae,pe=U.z+Math.sin(re)*ae,_e=.75+i()*.5;I.push({x:oe,y:ke(oe,pe)-.05,z:pe,ry:i()*6,s:[_e,_e,_e],c:15269824,id:U.id})}}this.instanced(k(.9,.75,2),yt(a(n.grass,{...V,emissiveMap:n.grass,emissive:6978128}),{ground:!0,flat:!0}),I,!1);let N=[],X=[],K=[],te=new Le,we=(U,Y)=>Ih(U,Y,"accent",te).getHex(),B=(U,Y,J)=>{let re=3+Math.floor(i()*4),ae=ke(U,Y),oe=we(U,Y);for(let pe=0;pe<re;pe++){let _e=i()*6.28,se=i()*1.1*J,Me=U+Math.cos(_e)*se,Te=Y+Math.sin(_e)*se,Ne=(.13+i()*.2)*J,Ce=Ne*(1.5+i()*2.5),lt=ke(Me,Te);N.push({x:Me,y:lt+Ce,z:Te,ry:_e,s:[Ne*1.7,Ne*.9,Ne*1.7],c:oe},{x:Me,y:lt+Ce+Ne*.6,z:Te,ry:_e,s:[Ne,Ne*.7,Ne],c:oe}),X.push({x:Me,y:lt+Ce/2,z:Te,ry:_e,s:[Ne*.4,Ce,Ne*.4]})}K.push({x:U,y:ae+.9,z:Y,ry:0,s:[5.5*J,1,5.5*J],c:oe})};for(let U of e)if(U.kind==="moss"&&i()<.8||U.kind==="log"&&i()<.12||U.kind==="rock"&&i()<.45||U.kind==="pine"&&i()<.16){let Y=i()*6.28,J=U.r+.9;B(U.x+Math.cos(Y)*J,U.z+Math.sin(Y)*J,.8+i()*.5)}for(let U of t.world.ferns)B(U.x,U.z,1);this.instanced(o?new Tn(.55,16,8,0,6.2832,0,1.75):new wt(1,1,1),qo(new Ze({color:new Le(2.4,2.4,2.4).multiplyScalar(o?.7:1)})),o?N.filter((U,Y)=>Y%2===0):N,!1),this.instanced(o?new Qt(.4,.6,1,10):new wt(1,1,1),yt(new Vn({color:10135696})),X,!1),this.instanced(new cn(1,1).rotateX(-Math.PI/2),qo(new Ze({map:n.soft,transparent:!0,opacity:.42,depthWrite:!1,blending:Dt})),K,!1);let ne=(U,Y,J,re)=>{let ae=new ze(new cn(J,30),new Ze({map:n.shaft,color:Ih(U,Y,"mist").lerp(new Le(16773832),.45),transparent:!0,opacity:re,depthWrite:!1,side:Ht,forceSinglePass:!0,blending:Dt,fog:!1}));ae.position.set(U,ke(U,Y)+12,Y),ae.rotation.z=.5,ae.userData.o=re,this.shafts.push(ae),this.land.add(ae)};for(let U of t.world.clearings)for(let Y=0;Y<4;Y++)ne(U.x+(i()-.5)*U.r*2,U.z+(i()-.5)*U.r*2,2.5+i()*4,.2);for(let U=0;U<100;U++){let Y=i()*6.28,J=Math.sqrt(i())*$e*.92;ne(Math.cos(Y)*J,Math.sin(Y)*J,1.5+i()*3.5,.15)}}stalker(){this.hunter=new kh(this.tex.glow),this.hunter.root.visible=!1,this.scene.add(this.hunter.root);let e=(n,i,r)=>{let a=new ze(n.rotateX(-Math.PI/2),new Ze({color:i,transparent:!0,opacity:r,depthTest:!1,depthWrite:!1,blending:Dt,fog:!1}));return a.renderOrder=6,a};for(let n=0;n<8;n++){let i=new qe;i.add(e(new Bi(.94,1,this.real?64:16),16730658,.95),e(new As(.94,this.real?64:16),16726556,.3)),i.visible=!1,this.marks.push(i),this.scene.add(i)}let t=new Ot;t.setAttribute("position",new at([0,0,-.3,0,0,.35,-1,.45,.1,0,0,-.3,1,.45,.1,0,0,.35],3)),this.birds=new Kn(t,new Ze({color:329738,side:Ht,forceSinglePass:!0}),26),this.birds.frustumCulled=!1,this.birds.visible=!1,this.scene.add(this.birds)}drawStalker(e,t,n){let i=e.hunter,r=this.hunter,a=ke(i.x,i.z),o=i.state==="dead",l=i.state==="leave"?i.t*5:0;r.root.visible=!this.title&&(i.here||i.state==="leave"&&i.t<2||o&&i.t<3),r.root.scale.setScalar(o?Math.max(.01,1-i.t/3):1),o&&i.t<3&&this.fx.add(i.x,a+3,i.z,Math.random()<.5?16765514:16734762,{n:4,speed:7,up:5,life:1,size:.3,spread:1.6}),r.root.position.set(i.x,a+l,i.z),r.root.rotation.y=i.yaw,r.root.visible&&(r.pose(i.state,Math.min(1,i.charge),i.state==="hunt"||i.state==="search",n,t),Math.random()<.7&&this.fx.add(i.x,a+.4+l,i.z,10465472,{speed:1.5,up:.8,life:1.3,size:.4,spread:2.4})),this.cone(e,{id:-1,x:i.x,z:i.z,yaw:i.yaw,sense:i.state==="hunt"?1:i.sense,warm:!1},!this.title&&(i.state==="search"||i.state==="hunt"),i.sight(),L.hunter.halfAngle,i.state==="hunt"?.4:1.2),this.marks.forEach((h,d)=>{let u=i.marks[d];if(h.visible=!!u,!u)return;let f=1-Math.min(1,u.t/L.hunter.fuse);h.position.set(u.x,ke(u.x,u.z)+.5,u.z),h.scale.setScalar(L.hunter.blast),h.children[1].scale.set(f,1,f)}),this.fall(t),this.illusions(e,n),this.flyShards(t),this.guide(e,t,n),this.gunArc(e),this.sky.intensity=1.35*(1-.4*(this.title?0:i.dread)),this.sun.intensity=2.4*(1-.45*(this.title?0:i.dread));let c=this.flock;if(this.birds.visible=(c.t+=t)<6,this.birds.visible){for(let h=0;h<26;h++){let d=Math.max(0,c.t-h*.04)*(9+h%5),u=c.a+Math.sin(h*7)*.5,f=c.x+Math.sin(h*12.9)*9+st(u)*d,p=c.z+Math.cos(h*4.7)*9+rt(u)*d,x=Math.sin(n*22+h*2),m=.5+h%4*.1;this.birds.setMatrixAt(h,gr.compose(Bt.set(f,ke(f,p)+6+d*.32,p),Ns.setFromEuler(Bh.set(0,u,0)),jo.set(m,m*x*1.8,m)))}this.birds.instanceMatrix.needsUpdate=!0}}fireflies(){this.flies=new Kn(this.real?new ci(.5,1):new wt(1,1,1),new Ze({color:new Le(3,3,3)}),130),this.flies.frustumCulled=!1;for(let t=0;t<130;t++)this.fly.push({x:999,z:999,y:0,s:Math.random()*100}),this.flies.setColorAt(t,Ds.setHex(16762954));this.scene.add(this.flies)}gateway(e){let t=Math.atan2(-e.x,-e.z),n=new qe,i=yt(Yt(this.tex.brick)),r=(m,g,v,y,_,S,w=i)=>{let b=new ze(tn(m,g,v,.55),w);return b.position.set(y,_,S),b.castShadow=!0,n.add(b),b};r(1.8,7,1.8,-4.6,3,0),r(1.8,7,1.8,4.6,3,0),r(12,1.2,1.6,0,6.9,0),r(9,.9,1.3,0,7.9,0,yt(Yt(this.tex.wood)));let a=new Ze({color:16730658}),o=new Ze({color:16761677}),l=(m,g,v,y,_)=>{for(let[w,b]of[[.7,.75],[.95,.45]]){let M=new ze(this.real?new Tn(.5,18,12).scale(1.05*_,.85*_,1.05*_):new wt(w*_,b*_,w*_),a);M.position.set(g,v,y),m.add(M)}let S=new ze(new wt(.3*_,.2*_,.3*_),o);S.position.set(g,v-.5*_,y),m.add(S)};this.gateGlow=new qe;for(let m=0;m<5;m++)l(this.gateGlow,-3+m*1.5,5.6-Math.sin((m+.5)/5*Math.PI)*.4,0,.9);n.add(this.gateGlow),this.beacon=new ze(new cn(9,60).translate(0,26,0),new Ze({map:this.tex.shaft,transparent:!0,depthWrite:!1,side:Ht,forceSinglePass:!0,blending:Dt,fog:!1})),this.beacon.position.set(e.x,ke(e.x,e.z),e.z),this.land.add(this.beacon),n.position.set(e.x,ke(e.x,e.z)-.5,e.z),n.rotation.y=t,this.land.add(n);let c=new qe,h=rn(12),d=m=>new Ze({color:m,fog:!1}),u=[3425087,4143670,4861740,3099204].map(d),f=[5908e3,2575173,3487802].map(d),p=d(14256700),x=d(13187612);for(let m=0;m<46;m++){let g=Math.floor(m/8),v=(h()-.5)*(30-g*4),y=3+h()*3.5,_=3+h()*2.5,S=g*4+h()*1.5,w=-g*1.6+h()*2,b=(M,E,C,F,G,k,V)=>{let $=new ze(new wt(M,E,C),V);$.position.set(F,G,k),$.rotation.z=(h()-.5)*.07,c.add($)};b(y,_,4,v,S+_/2,w,u[m%4]),b(y+1.1,.7,5,v,S+_+.2,w,f[m%3]),b(.6,.9,.1,v-y*.22,S+_*.55,w+2.05,p),m%2&&b(.6,.9,.1,v+y*.2,S+_*.5,w+2.05,p),m%3===0&&b(.7,.7,.7,v+y*.5,S+_*.7,w+2.4,x),m%5===0&&b(.6,2.4,.15,v-y*.52,S+_*.5,w+2.3,f[0])}c.position.set(e.x*1.5,2,e.z*1.5),c.rotation.y=t,this.land.add(c)}edge=new Ze({color:8386303});homeLamp=new Ze({color:new Le(16757850).multiplyScalar(1.4)});lampGlow=[];torches=[];sacks=[];pile;drawRaid(e,t,n){if(!this.pile){this.pile=new ze(new Bi(1.7,2,40).rotateX(-Math.PI/2),new Ze({color:16761677,transparent:!0,opacity:.8,depthWrite:!1,fog:!1})),this.scene.add(this.pile);for(let u=0;u<4;u++){let f=this.glow(16742954,3);f.material.fog=!1,this.scene.add(f),this.torches.push(f)}for(let u=0;u<13;u++){let f=new qe,p=new ze(tn(.95,.8,.8,.6),yt(Yt(this.tex.wood))),x=new ze(new wt(.98,.2,.84),new Ze({color:16765514}));p.castShadow=!0,f.add(p,x),this.scene.add(f),this.sacks.push(f)}}let i=e.raid,r=i.on&&!this.title,a=t%.9<.5,o=r?a?16726556:9051148:16757850;this.homeLamp.color.setHex(o).multiplyScalar(1.4);for(let u of this.lampGlow)u.material.color.setHex(r?o:16752714);let l=r?i.next:null,c=l?Math.min(1,l.t/(i.state==="omen"?L.raid.omen:L.raid.warn)):0;this.torches.forEach((u,f)=>{if(u.visible=!!l,!l)return;let p=Math.atan2(l.x-Ee.x,l.z-Ee.z),x=c*9,m=l.x+Math.sin(p)*x+Math.cos(p)*(f-1.5)*1.7,g=l.z+Math.cos(p)*x-Math.sin(p)*(f-1.5)*1.7;u.position.set(m,ke(m,g)+2.6+Math.sin(t*5+f*2)*.25,g),u.scale.setScalar(2.6+Math.random()*.8)}),l&&n(l.x,4,l.z,16738850,40);let h=i.foes.some(u=>u.raid.grab>0);this.pile.visible=r,this.pile.position.set(Ws.x,ke(Ws.x,Ws.z)+.3,Ws.z),this.pile.scale.setScalar(h?1+Math.sin(t*12)*.12:1),this.pile.material.color.setHex(h?16726556:16761677);let d=i.foes.filter(u=>u.raid.sack.length);this.sacks.forEach((u,f)=>{let p=d[f];u.visible=!!p,p&&(u.position.set(p.x-st(p.yaw)*.7,ke(p.x,p.z)+1.9+Math.sin(t*9+f)*.08,p.z-rt(p.yaw)*.7),u.rotation.y=p.yaw,n(p.x,3,p.z,16765514,18))})}homestead(){this.lampGlow=[];let e=this.camp,t=yt(Yt(this.tex.wood)),n=yt(Yt(this.tex.metal)),i=yt(Yt(this.tex.dark)),r=this.homeLamp,a=new Ze({color:8386303}),o=(l,c,h,d,u,f,p,x=0,m=0)=>{let g=Ee.x+u,v=Ee.z+p,y=new ze(tn(c,h,d,.6),l);return y.position.set(g,ke(g,v)+f,v),y.rotation.set(0,x,m),y.castShadow=y.receiveShadow=!0,e.add(y),y};for(let l of[-2.6,3.6])o(t,.3,3.6,.3,-7.2,1.6,l),o(t,.3,4.4,.3,-10.4,2,l);o(n,4.4,.14,7.4,-8.8,3.9,.5,0,-.22),o(t,.2,3,6.4,-10.4,1.7,.5),o(i,1.3,.2,4.6,-9.3,1.2,.6);for(let l of[-1.4,2.6])o(n,1,1.2,.3,-9.3,.5,l);for(let l=0;l<6;l++)o(l%2?r:a,.08,.5,.3,-10.25,2.4+l%3*.35,-1.6+l*.85);for(let l=0;l<4;l++)o([n,i,r,n][l],.5,.35,.5,-9.3,1.5,-1+l*1.1,l*.7);o(t,1.6,1.2,1.6,9.2,.5,-2.6,.3),o(t,1.2,1,1.2,9.5,1.6,-2.8,.8),o(n,1.4,1,1.4,10.6,.4,-1.4,1.1);for(let l=0;l<3;l++){let c=new ze(new rr(.75,.32,10,20),i);c.rotation.x=Math.PI/2,c.position.set(Ee.x+8.2,ke(Ee.x+8.2,Ee.z-.6)+.35+l*.6,Ee.z-.6),c.castShadow=!0,e.add(c)}o(n,.4,5.4,.4,10.8,2.4,-3.4),o(n,4.2,.3,.3,9,5,-3.4);for(let[l,c]of[[-6.2,-5.4],[6.2,-5.4],[-6.2,6],[6.2,6]]){o(t,.22,4.4,.22,l,2,c);let h=o(r,.55,.65,.55,l,4.4,c);h.castShadow=!1;let d=this.glow(16752714,5);d.position.copy(h.position),e.add(d),this.lampGlow.push(d)}for(let l=0;l<44;l++){let c=l/44*Math.PI*2,h=o(l%4?this.edge:r,.5,.07,.12,Math.cos(c)*Ee.r,.12,Math.sin(c)*Ee.r,-c+Math.PI/2);h.castShadow=!1}this.land.add(e)}tools(){let e=(n,i=.8)=>new Ze({color:n,transparent:!0,opacity:i,blending:Dt,depthWrite:!1});this.net=new qe;let t=new ze(new Tn(L.net.range*.85,10,6,0,Math.PI,.5,1.5),new Ze({color:8386303,wireframe:!0,transparent:!0,opacity:.34,blending:Dt,depthWrite:!1}));t.rotation.y=Math.PI,this.net.add(t);for(let n=0;n<26;n++){let i=(n/25-.5)*L.net.halfAngle*2,r=new ze(new wt(.3,.06,.08),e(8386303));r.position.set(st(i)*L.net.range*.86,.1,rt(i)*L.net.range*.86),r.rotation.y=i,this.net.add(r)}this.scene.add(this.net),this.orb=this.fireball(.62),this.scene.add(this.orb),this.ring=new qe;for(let n=0;n<72;n++){let i=n/72*Math.PI*2-Math.PI,r=Math.abs(i)<L.net.gold,a=new ze(new wt(.4,r?.14:.05,r?.5:.07),e(r?16765514:8386303,r?.95:.35));a.position.set(st(i)*L.net.orbitRadius,0,rt(i)*L.net.orbitRadius),a.rotation.y=i,a.userData.gold=r,this.ring.add(a)}this.scene.add(this.ring),this.cue=new qe;for(let n=0;n<40;n++){let i=n/40*Math.PI*2,r=new ze(new wt(.17,.12,.1),e(16777215));r.position.set(Math.cos(i),0,Math.sin(i)),r.rotation.y=-i+Math.PI/2,this.cue.add(r)}this.scene.add(this.cue),this.lane=new ze(new cn(1,1).rotateX(-Math.PI/2).translate(0,0,-.5),new Ze({color:16754222,transparent:!0,opacity:.2,depthTest:!1,depthWrite:!1,blending:Dt})),this.scene.add(this.lane),this.grip=new qe;for(let n=0;n<36;n++){let i=n/36*Math.PI*2,r=new ze(new wt(.5,.22,.3),e(16777215));r.position.set(Math.cos(i)*3.4,0,Math.sin(i)*3.4),r.rotation.y=-i+Math.PI/2,this.grip.add(r)}this.scene.add(this.grip),this.arrow=new qe;for(let n=0;n<9;n++){let i=new ze(new wt(.22-n*.012,.05,.7),e(16777215,.9-n*.08));i.position.z=-1.2-n*1.15,this.arrow.add(i)}for(let n of[-1,1]){let i=new ze(new wt(.2,.05,1.1),e(16777215));i.position.set(n*.35,0,-11.2),i.rotation.y=n*.75,this.arrow.add(i)}this.scene.add(this.arrow)}domeGeo=new Tn(2.5,28,18);hoopGeo=new Bi(2.45,2.75,48).rotateX(-Math.PI/2);dome(e){let t=new qe,n=new dn({transparent:!0,depthWrite:!1,blending:Dt,uniforms:{tint:{value:new Le(e)},hit:{value:0},time:{value:0}},vertexShader:"varying vec3 n; varying vec3 e; varying float h; void main() { vec4 p = modelViewMatrix * vec4(position, 1.0); n = normalize(normalMatrix * normal); e = normalize(-p.xyz); h = position.y; gl_Position = projectionMatrix * p; }",fragmentShader:"uniform vec3 tint; uniform float hit; uniform float time; varying vec3 n; varying vec3 e; varying float h; void main() { float f = pow(1.0 - abs(dot(normalize(n), normalize(e))), 2.2), w = smoothstep(0.86, 1.0, sin(h * 5.0 - time * 2.5)); vec3 c = mix(tint, vec3(1.0), f * 0.35 + hit * 0.5); gl_FragColor = vec4(c, 0.16 + f * 1.1 + w * 0.12 + hit * 0.5); }"});return t.add(new ze(this.domeGeo,n),new ze(this.hoopGeo,new Ze({color:e,transparent:!0,opacity:.7,depthWrite:!1,blending:Dt}))),t.children[1].position.y=-1.45,t}rayGeo=(()=>{let e=new Qt(1,.1,1,20,1,!0).translate(0,.5,0).rotateX(Math.PI/2),t=e.attributes.position,n=[];for(let i=0;i<t.count;i++){let r=1-.72*t.getZ(i);n.push(r,r,r)}return e.setAttribute("color",new at(n,3)),e})();ray(){let e=new qe;for(let[t,n]of[[.16,2.5],[.14,1.5]]){let i=new ze(this.rayGeo,new Ze({color:16054015,vertexColors:!0,transparent:!0,opacity:t,depthWrite:!1,blending:Dt,fog:!1}));i.userData.w=n,i.frustumCulled=!1,e.add(i)}return e}pool0;drawCalled(e,t,n){let i=e.car,r=!this.title,a=this.car.body.position.y+.6,o=0;this.pool0||(this.pool0=new ze(new cn(13,13).rotateX(-Math.PI/2),new Ze({map:this.tex.glow,color:16054015,transparent:!0,opacity:0,depthWrite:!1,blending:Dt,fog:!1})),this.scene.add(this.pool0));for(let l of e.mages){let c=this.domes.get(l.id);if(!r||!e.warded(l))c&&(this.scene.remove(c),this.domes.delete(l.id));else{c||(c=this.dome(jt[l.el].color),this.domes.set(l.id,c),this.scene.add(c));let f=c.userData.hit=Math.max(0,(c.userData.hit??0)-n*4),p=c.userData.grow=Math.min(1,(c.userData.grow??0)+n*3),x=c.children[0].material.uniforms;c.visible=e.spots(l.x,l.z)||e.senses(l)||!!l.point,c.position.set(l.x,ke(l.x,l.z)+1.7,l.z),c.scale.setScalar(p*(1+f*.12)),x.hit.value=f,x.time.value=t}let h=this.rays.get(l.id);if(!r||!l.point){h&&(this.scene.remove(h),this.rays.delete(l.id));continue}h||(h=this.ray(),this.rays.set(l.id,h),this.scene.add(h)),this.mages.get(l.id).gem.getWorldPosition(Bt);let d=Math.hypot(i.x-Bt.x,a-Bt.y,i.z-Bt.z),u=h.userData.k=Math.min(1,(h.userData.k??0)+n*2.5);h.position.copy(Bt),h.lookAt(i.x,a,i.z);for(let f of h.children)f.scale.set(f.userData.w,f.userData.w,d*u);o+=u}this.pool0.visible=o>0,this.pool0.position.set(i.x,ke(i.x,i.z)+.7,i.z),this.pool0.material.opacity=Math.min(.5,.26+o*.06)*Math.min(1,o);for(let l of[this.domes,this.rays])for(let[c,h]of l)e.mages.some(d=>d.id===c)||(this.scene.remove(h),l.delete(c))}ward(e){let t=new qe,n=(i,r=!1)=>new Ze({color:e,transparent:!0,opacity:i,wireframe:r,depthWrite:!1,side:Ht,forceSinglePass:!0,blending:Dt});t.add(new ze(new ci(2.3,2),n(.16,!1)));for(let[i,r,a]of[[2.7,16,-.9],[2.4,11,.7]]){let o=new qe;for(let l=0;l<r;l++){let c=l/r*Math.PI*2,h=l%3===0,d=new ze(new wt(h?.16:.5,h?.8:.14,.08),n(.95));d.position.set(Math.cos(c)*i,a+l%2*.12,Math.sin(c)*i),d.rotation.y=-c+Math.PI/2,o.add(d)}t.add(o)}return t}arc=[];gunArc(e){let t=e.car,n=!this.title&&!e.safe&&L.gun.arc<3,i=Lt(t.aim-t.yaw),r=16,a=5,o=19;if(!this.arc.length)for(let l=0;l<2;l++){let c=new Ot,h=[],d=[];for(let f=0;f<=r;f++){let p=Math.sin(Math.min(1,f/3)*1.57)*(1-f/r);d.push(p,p,p,p,p,p),f<r&&h.push(f*2,f*2+1,f*2+2,f*2+1,f*2+3,f*2+2)}c.setAttribute("position",new Vt(new Float32Array((r+1)*6),3)),c.setAttribute("color",new at(d,3)),c.setIndex(h);let u=new ze(c,new Ze({color:16769704,vertexColors:!0,transparent:!0,depthWrite:!1,side:Ht,forceSinglePass:!0,blending:Dt,fog:!1}));u.frustumCulled=!1,this.arc.push(u),this.scene.add(u)}this.arc.forEach((l,c)=>{let h=c?1:-1,d=Math.abs(i)>L.gun.arc;if(l.visible=n,!n)return;l.material.opacity=d?Math.sign(i)===h?1:.35:.26;let u=t.yaw+h*L.gun.arc,f=d&&Math.sign(i)===h?.24:.09,p=l.geometry.attributes.position;for(let x=0;x<=r;x++){let m=a+(o-a)*x/r,g=t.x+st(u)*m,v=t.z+rt(u)*m;for(let y of[0,1]){let _=g+rt(u)*(y*2-1)*f,S=v-st(u)*(y*2-1)*f;p.setXYZ(x*2+y,_,ke(_,S)+.25,S)}}p.needsUpdate=!0})}ram=new qe;hot=new Ze({color:16734748});arcs=[];arcT=0;buildRam(){let e=(i,r,a,o,l)=>{let c=new ze(new wt(i,r,.24),this.hot);c.position.set(a,o,l),this.ram.add(c)};e(2.66,.24,0,.12,-4.42),e(2.16,.14,0,.86,-4.38);for(let i of[-1.02,-.5,.5,1.02])e(.15,.84,i,.47,-4.38);for(let i of[-1.1,1.1])for(let r=0;r<6;r++)e(.2,.12,i,1.16+r*.02,-4.02+r*.32);e(2.2,.12,0,1.12,-4.1);let t=new Ze({color:13626111,side:Ht,forceSinglePass:!0,transparent:!0,depthWrite:!1,blending:Dt});for(let i=0;i<3;i++){let r=new Ot;r.setAttribute("position",new Vt(new Float32Array(48),3));let a=[];for(let l=0;l<7;l++)a.push(l*2,l*2+1,l*2+2,l*2+1,l*2+3,l*2+2);r.setIndex(a);let o=new ze(r,t);o.frustumCulled=!1,this.arcs.push(o),this.ram.add(o)}let n=this.glow(16734748,4.2);n.position.set(0,.5,-4.7),n.material.opacity=.45,this.ram.add(n),this.ram.visible=!1,this.car.body.add(this.ram)}heat(e,t,n){if(this.ram.visible=e>0,e<=0)return;let i=Math.min(1,e/5);this.hot.color.setHex(5903880).lerp(Ds.setHex(16732688),i).multiplyScalar(1+(1.5+.35*Math.sin(t*9))*i),!((this.arcT-=n)>0)&&(this.arcT=.05,this.arcs.forEach((r,a)=>{if(r.visible=Math.random()<.25+.6*i,!r.visible)return;let o=r.geometry.attributes.position,l=-1.25+Math.random()*.9,c=.35+Math.random()*.9,h=a%2?1.2:.5,d=.4+Math.random()*1.1;for(let u=0;u<8;u++){let f=u/7,p=u===0||u===7,x=l+(c-l)*f+(p?0:(Math.random()-.5)*.22),m=h+(p?0:(Math.random()-.3)*.35),g=-4.52-Math.sin(f*Math.PI)*d+(p?0:(Math.random()-.5)*.3);o.setXYZ(u*2,x,m,g-.1),o.setXYZ(u*2+1,x,m+.06,g+.1)}o.needsUpdate=!0}))}shards=[];shardGeo=new As(.75,3);waveGeo=new Bi(.86,1,48).rotateX(-Math.PI/2);shatter(e,t,n,i){let r=(a,o,l,c)=>{let h=new ze(a,new Ze({color:o,transparent:!0,opacity:l,side:Ht,forceSinglePass:!0,depthWrite:!1,fog:!1}));return h.position.set(e,t,n),this.scene.add(h),this.shards.push({o:h,v:c,t:0}),h};for(let a=0;a<30;a++){let o=a*2.4,l=1-2*(a+.5)/30,c=Math.sqrt(1-l*l),h=new O(Math.cos(o)*c,l,Math.sin(o)*c),d=r(this.shardGeo,a%3?i:16777215,.9,h.clone().multiplyScalar(9+a%5*1.6).add(new O(0,4,0)));d.position.addScaledVector(h,2.3),d.lookAt(e,t,n),d.scale.setScalar(.7+a%4*.2)}r(this.waveGeo,15267071,1,new O).name="wave"}flyShards(e){for(let t of this.shards){t.t+=e;let n=t.t/.95;if(t.o.material.opacity=Math.max(0,1-n*n),t.o.name==="wave"){t.o.scale.setScalar(2+t.t*14);continue}t.v.y-=16*e,t.o.position.addScaledVector(t.v,e),t.o.rotation.x+=e*9,t.o.rotation.z+=e*6}this.shards=this.shards.filter(t=>t.t<.95?!0:(this.scene.remove(t.o),t.o.material.dispose(),!1))}guides=[];guideT=0;beacon;guide(e,t,n){let i=!this.title&&(e.gateOpen||e.modules.has("core")&&!e.hunter.here),r=e.gateOpen?16765514:16734762,a=e.car;if(!this.guides.length)for(let l=0;l<9;l++){let c=this.glow(16777215,3);c.material.fog=!1,c.material.depthTest=!1,this.scene.add(c),this.guides.push(c)}if((this.guideT-=t)<=0){this.guideT=.3;let l=[];if(i){let{steps:c,length:h}=e.world.toGate(a.x,a.z),d=h,u=0;for(let f=1;f<c.length&&l.length<9;f++){let p=Math.hypot(c[f].x-c[f-1].x,c[f].z-c[f-1].z),x=d;d-=p,u+=p,u>5&&Math.floor(x/5)!==Math.floor(d/5)&&l.push(c[f])}}this.guides.forEach((c,h)=>{c.userData.on=h<l.length,l[h]&&c.position.set(l[h].x,ke(l[h].x,l[h].z)+1.5,l[h].z)})}this.guides.forEach((l,c)=>{l.visible=i&&l.userData.on,l.material.color.setHex(r),l.scale.setScalar(2.5+1.2*Math.max(0,Math.sin(n*5-c*.8)))});let o=!this.title&&(e.gateOpen||e.modules.has("core"));if(this.beacon.visible=o,o){let l=this.beacon,c=l.material;c.color.setHex(r),c.opacity=(e.gateOpen?.75:.4)+Math.sin(n*2)*.08,l.rotation.y=Math.atan2(this.camera.position.x-l.position.x,this.camera.position.z-l.position.z)}}nearShield(e,t,n){let i=n.mages.find(r=>r.shield&&Math.hypot(r.x-e,r.z-t)<.5);return i&&this.shields.get(i.id)}glow(e,t){let n=new as(new rs({map:this.tex.glow,color:e,blending:Dt,depthWrite:!1,transparent:!0}));return n.scale.setScalar(t),n}cubes(e,t,n,i){let r=new qe,a=rn(i);if(this.real){let o=new Le(e[0]),l=o.b>o.r,c=new ci(t*.95,8),h=c.attributes.position,d=new O;for(let u=0;u<h.count;u++){d.fromBufferAttribute(h,u).normalize();let f=t*.95*(1+.13*Math.sin(d.x*4+i)*Math.cos(d.y*5)+.07*Math.sin(d.z*9+d.x*6));h.setXYZ(u,d.x*f,d.y*f,d.z*f),c.attributes.normal.setXYZ(u,d.x,d.y,d.z)}if(r.add(new ze(c,l?new jn({color:e[0],emissive:e[0],emissiveIntensity:.35,roughness:.05,metalness:.2,transparent:!0,opacity:.78}):new Ze({color:e[0]}))),!l)for(let u=1;u<4;u++){let f=new ze(new Tn(t*(.95+u*.22),18,12),new Ze({color:e[u%e.length],transparent:!0,opacity:.24,depthWrite:!1,blending:Dt}));r.add(f)}return r}for(let o=0;o<n;o++){let l=t*(.55+a()*.5),c=new ze(new wt(l,l,l),new Ze({color:e[o%e.length]}));c.position.set((a()-.5)*t*1.2,(a()-.5)*t*1.2,(a()-.5)*t*1.2),c.rotation.set(a(),a(),a()),r.add(c)}return r}fireball(e){let t=this.cubes([16760906,16747042,15880218,13183504,16738844],e*.95,22,3);return t.add(this.glow(16734748,e*8)),t}shotMesh(e){if(this.real&&e.kind==="stone"){let n=new qe,i=new qe,r=new ze(Bo(e.id,.2,0,.4,7),yt(Yt(this.tex.stone,{emissive:2759172})));return r.castShadow=!0,n.scale.setScalar(1.25),n.add(r),i.add(n),i}if(e.kind==="fire")return this.fireball(e.r);if(e.kind==="reflect"){let n=this.fireball(e.r*1.25);return e.perfect&&n.add(this.glow(16769658,9)),n}if(e.kind==="water"){let n=this.cubes([12577535,6076671,3112928,2054840],e.r*1.25,11,8);return n.add(this.glow(3116543,4.5)),n}if(e.kind==="stone"){let n=new qe,i=yt(new Vn({map:this.tex.stone,emissive:3810308})),r=rn(e.id);for(let o=0;o<7;o++){let l=o?.9+r()*.6:1.75,c=new ze(tn(l,l,l,.5),i);o&&c.position.set((r()-.5)*1.5,(r()-.5)*1.5,(r()-.5)*1.5),c.rotation.set(r()*3,r()*3,r()*3),c.castShadow=!0,n.add(c)}let a=new qe;a.add(n);for(let o=0;o<6;o++){let l=new ze(new wt(.2,.2,.2),new Ze({color:jt.stone.color}));l.position.set((r()-.5)*2.2,(r()-.5)*2.2,(r()-.5)*2.2),n.add(l)}return a}if(e.kind==="wind"){let i=this.real?new Kn(new cn(2.6,5),new Ze({map:this.tex.soft,transparent:!0,opacity:.4,depthWrite:!1,side:Ht,forceSinglePass:!0}),130):new Kn(new wt(1,1,1),new Vn({emissive:1727034,transparent:!0,opacity:.82}),130);for(let r=0;r<130;r++)i.setColorAt(r,Ds.setHex([10481855,3528314,14221286,5925704,2787928][r%5]));return i.frustumCulled=!1,i}return e.kind==="shard"?this.cubes([11577488,8093556,14721068],.4,3,e.id):new ze(new wt(.16,.16,e.perfect?2.6:1.7),new Ze({color:e.perfect?14264575:9436415}))}pool=new Map;take(e){let t=[e.kind,e.r,!!e.perfect,e.kind==="stone"?e.id%3:0].join(),n=this.pool.get(t)?.pop()??this.shotMesh(e.kind==="stone"?{...e,id:e.id%3+1}:e);return n.userData.pool=t,n}drop(e){let t=e.userData.pool;if(t===void 0)return this.scrap(e);this.scene.remove(e);let n=this.pool.get(t)??[];n.push(e),this.pool.set(t,n)}scrap(e){this.scene.remove(e),e.traverse(t=>{let n=t;(n.isMesh||t.isSprite)&&(n.isMesh&&n.geometry.dispose(),n.material.dispose())})}play(e,t){let n=this.fx,i=t.car;for(let r of e){this.heist?.hear(r.t);let a=ke(r.x,r.z)+1.5,o="el"in r?jt[r.el].color:0;if(r.t==="shoot")this.car.turret.updateWorldMatrix(!0,!0),this.car.muzzle.getWorldPosition(Bt),n.add(Bt.x,Bt.y,Bt.z,12582143,{n:3,speed:3,life:.12,size:.16});else if(r.t==="counter")n.add(i.x,a,i.z,16765514,{n:60,speed:9,up:3,life:.7,size:.18,spread:2}),n.add(i.x,a,i.z,8386303,{n:24,speed:5,up:5,life:.6,size:.14,spread:2});else if(r.t==="ram")this.shake=r.power?1:.7,r.power&&n.add(r.x,a,r.z,16773296,{n:80,speed:20,up:6,g:10,life:.6,size:.26}),n.add(r.x,a,r.z,r.boss?mr:16765514,{n:46,speed:13,up:5,g:14,life:.5,size:.2}),n.add(r.x,a-1,r.z,9075292,{n:34,speed:8,up:4,g:8,life:.8,size:.36,spread:2});else if(r.t==="dash")n.add(r.x,a-1,r.z,9075292,{n:22,speed:5,up:2,life:.6,size:.3,spread:2.5});else if(r.t==="throw")n.add(r.x,a,r.z,r.grade==="perfect"?16769658:16742958,{n:26,speed:8,up:2,life:.4,size:.2}),r.grade==="perfect"&&(this.shake=.25);else if(r.t==="catchFire")n.add(r.x,a,r.z,8386303,{n:18,speed:6,up:2,life:.35});else if(r.t==="smash")n.add(r.x,a,r.z,9277572,{n:46,speed:9,up:7,g:16,life:.9,size:.34,spread:1.4}),this.shake=.35;else if(r.t==="fizzle")n.add(r.x,a,r.z,r.kind==="water"?6076671:r.kind==="stone"?9277572:r.kind==="bullet"?9436415:r.kind==="shard"?11577488:16738850,{n:r.kind==="bullet"||r.kind==="shard"?4:34,speed:r.kind==="bullet"?2:8,up:4,g:10,life:.6,size:r.kind==="bullet"?.1:.26});else if(r.t==="hit")n.add(r.x,a,r.z,o,{n:Math.min(24,3+r.damage*.4),speed:4,up:3,g:8,life:.5});else if(r.t==="kill")n.add(r.x,a,r.z,o,{n:60,speed:5,up:7,g:5,life:1.3,size:.24,spread:1.6}),n.add(r.x,a,r.z,2763320,{n:40,speed:3,up:4,g:3,life:1.4,size:.28,spread:1.6});else if(r.t==="appear")n.add(r.x,a,r.z,o,{n:50,speed:4,up:4,life:.9,size:.3,spread:1.8});else if(r.t==="sneak")this.shake=r.back?.35:.2,n.add(r.x,a+.5,r.z,16765514,{n:r.back?40:18,speed:8,up:3,life:.45,size:.18});else if(r.t==="interrupt")n.add(r.x,a+1.2,r.z,16777215,{n:20,speed:5,up:2,life:.4});else if(r.t==="hurt")this.shake=.45,n.add(r.x,a,r.z,16754222,{n:16,speed:7,up:4,g:12,life:.5});else if(r.t==="overheat")this.shake=.5,n.add(i.x,a+.5,i.z,16734748,{n:50,speed:9,up:5,g:6,life:.8,size:.26});else if(r.t==="pickup")n.add(r.x,a,r.z,16765803,{n:36,speed:4,up:6,g:6,life:.9,size:.16});else if(r.t==="die")this.shake=.8,n.add(r.x,a,r.z,16742958,{n:80,speed:9,up:8,g:9,life:1.4,size:.4}),n.add(r.x,a,r.z,2236962,{n:50,speed:3,up:5,life:2.2,size:.6});else if(r.t==="windOver")this.shake=.35,n.add(r.x,a+1,r.z,10481855,{n:90,speed:14,up:4,life:.8,size:.26,spread:1.5}),n.add(r.x,a+1,r.z,16765514,{n:30,speed:9,up:3,life:.6,size:.2});else if(r.t==="windGrab")this.shake=.15,n.add(r.x,a,r.z,8386303,{n:26,speed:7,up:2,life:.4});else if(r.t==="cloak")n.add(r.x,a+1,r.z,10482943,{n:30,speed:2,up:1.5,life:.5,size:.1,spread:3});else if(r.t==="soakUp")n.add(r.x,a,r.z,9426175,{n:26,speed:4,up:3,g:6,life:.5});else if(r.t==="block"){let l=jt[r.el].color;n.add(r.x,a+1,r.z,l,{n:60,speed:12,up:3,life:.4,size:.22,spread:2}),this.shake=.7;let c=this.nearShield(r.x,r.z,t);c&&(c.userData.hit=1)}else if(r.t==="ward"){let l=this.domes.get(r.id);l&&(l.userData.hit=1),n.add(r.x+(i.x-r.x)*.15,a+.8,r.z+(i.z-r.z)*.15,jt[r.el].color,{n:r.ram?40:5,speed:r.ram?10:5,up:2,life:.35,size:.18,spread:1}),r.ram&&(this.shake=.5)}else if(r.t==="break"){let l=jt[r.el].color;this.shake=Math.max(this.shake,.9),this.shatter(r.x,a+.6,r.z,l),n.add(r.x,a+1,r.z,l,{n:90,speed:15,up:6,g:9,life:.8,size:.26,spread:2.4}),n.add(r.x,a+1,r.z,16777215,{n:40,speed:10,up:4,g:9,life:.6,size:.16,spread:2})}else if(r.t==="raidLoot")n.add(r.x,a+1,r.z,16734770,{n:30,speed:5,up:5,g:8,life:.8,size:.2,spread:1.5});else if(r.t==="raidSaved")n.add(r.x,a+1,r.z,16765514,{n:60,speed:7,up:8,g:7,life:1.2,size:.22,spread:1.5});else if(r.t==="raidEnd"){if(r.outcome!=="fell"){this.shake=.5;for(let[l,c]of[16765514,8386303,16752714,16773296].entries())n.add(Ee.x+(l%2?6:-6),ke(Ee.x,Ee.z)+5,Ee.z+(l<2?-5:5),c,{n:60,speed:9,up:11,g:9,life:1.8,size:.24,spread:1})}}else if(r.t==="home")for(let[l,c]of Zt.entries())for(let h=0;h<Math.min(4,r.got[c]);h++)n.add(r.x,a+2+l*.3,r.z,Ri(c),{n:16,speed:5,up:5,g:6,life:1,size:.18,spread:2});else if(r.t==="charge")if(!r.stored)this.leak=1.3,n.add(i.x,a+1,i.z,16771512,{n:70,speed:11,up:9,g:17,life:.9,size:.24,spread:2.6}),this.shake=Math.max(this.shake,.3);else{this.leak=0;let l=this.onCar(i,.95,3.9,1.2);for(let c=0;c<44;c++){let h=c/44*6.283,d=3+c%4*.8;n.add(l.x+Math.cos(h)*d,l.y-.4-c%3*.4,l.z+Math.sin(h)*d,c%3?11832575:8386303,{vx:-Math.cos(h)*d*2.6,vz:-Math.sin(h)*d*2.6,up:1,life:.38,size:.3})}this.soak=.7}else if(r.t==="rattle")n.add(r.x,a+1.6,r.z,16765803,{n:2+r.n,speed:4,up:3,g:10,life:.35,size:.11,spread:1.6});else if(r.t==="install")n.add(r.x,a+1.6,r.z,16765803,{n:34,speed:5,up:4,g:8,life:.6,size:.14,spread:1.4});else if(r.t==="omen"){let l=Math.atan2(r.x-i.x,r.z-i.z);this.flock={t:0,x:i.x+Math.sin(l)*17,z:i.z+Math.cos(l)*17,a:Math.atan2(-(i.x-r.x),-(i.z-r.z))},this.shake=.2}else if(r.t==="hunterCome")this.shake=.5,n.add(r.x,a+2,r.z,mr,{n:60,speed:9,up:6,life:1.2,size:.3});else if(r.t==="hunterSpot")this.shake=.5,n.add(r.x,a+5,r.z,16734770,{n:40,speed:8,up:3,life:.6,size:.3});else if(r.t==="hunterStun")this.shake=.6,n.add(r.x,a+3,r.z,16765514,{n:70,speed:11,up:6,life:.9,size:.3});else if(r.t==="hunterLeave")n.add(r.x,a+2,r.z,10465472,{n:60,speed:6,up:7,life:1.5,size:.5,spread:2});else if(r.t==="blast")this.shake=Math.max(this.shake,.45),n.add(r.x,a-.6,r.z,16738858,{n:60,speed:11,up:9,g:12,life:.8,size:.4,spread:2}),n.add(r.x,a-.6,r.z,3813416,{n:30,speed:5,up:6,g:5,life:1.3,size:.5,spread:3});else if(r.t==="topple"){let l=(this.cover.get(r.id)?.length??0)>0&&!this.rocks.has(r.id);this.down.add(r.id),this.falling.push({id:r.id,x:r.x,z:r.z,t:0,tree:l,a:Math.atan2(r.x-t.hunter.x,r.z-t.hunter.z)}),this.shake=Math.max(this.shake,.3),n.add(r.x,a-.5,r.z,l?5981232:9277572,{n:40,speed:8,up:6,g:13,life:1,size:.36,spread:2.5})}else if(r.t==="bolt")this.bolt(r.x,r.z,r.x2,r.z2);else if(r.t==="bossHit")n.add(r.x,a+2,r.z,16734762,{n:10,speed:8,up:4,life:.4,size:.2});else if(r.t==="bossDown")this.shake=1.4,n.add(r.x,a+2,r.z,16765514,{n:160,speed:20,up:10,g:9,life:1.4,size:.34,spread:2});else if(r.t==="cannon")this.shake=.9,n.add(r.x+st(i.aim)*3.5,a+.8,r.z+rt(i.aim)*3.5,16769658,{n:50,speed:14,up:3,life:.5,size:.3});else if(r.t==="catchMark")this.shake=.3,n.add(r.x,a,r.z,8386303,{n:40,speed:9,up:5,life:.5,size:.22,spread:3});else if(r.t==="steam")n.add(r.x,a,r.z,15267572,{n:60,speed:12,up:3,life:.9,size:.5});else if(r.t==="decoyPop")n.add(r.x,a,r.z,5234687,{n:60,speed:9,up:4,life:.6,size:.2,spread:2});else if(r.t==="jump")n.add(r.x,a-1,r.z,9075292,{n:30,speed:6,up:3,life:.6,size:.35,spread:1.6});else if(r.t==="knock")n.add(r.x,a+.6,r.z,16765803,{n:3+Math.round(r.loud*9),speed:4+r.loud*4,up:4,g:11,life:.4,size:.12,spread:1}),this.shake=Math.max(this.shake,.06+r.loud*.12);else if(r.t==="rouse"){let l=-Math.sin(r.face),c=-Math.cos(r.face);n.add(r.x,a+1.4,r.z,16757850,{vx:l*3,vz:c*3,n:26,speed:2.5,up:1.5,g:3,life:.7,size:.16,spread:.9}),n.add(r.x,a+.4,r.z,9075302,{vx:l*2,vz:c*2,n:14,speed:2,up:1,g:1,life:.9,size:.3,spread:.8})}else if(r.t==="stolen"||r.t==="regain")n.add(r.x,a+1,r.z,8386303,{n:50,speed:8,up:6,g:6,life:.8,size:.18,spread:1.4}),this.shake=.3;else if(r.t==="pulse")n.add(r.x,a+1.6,r.z,16734756,{n:26,speed:9,up:2,life:.6,size:.16});else if(r.t==="cooled")n.add(r.x,a+1.6,r.z,16761677,{n:40,speed:5,up:4,g:5,life:.9,size:.16,spread:1.4});else if(r.t==="partDrop")n.add(r.x,a+1,r.z,8386303,{n:40,speed:7,up:6,g:9,life:.9,size:.18,spread:1.4});else if(r.t==="fitted"){this.shake=.4;for(let l of[8386303,16765514])n.add(r.x,a+1.5,r.z,l,{n:70,speed:8,up:9,g:7,life:1.3,size:.2,spread:2})}else r.t==="respawn"&&this.focus.set(i.x,ke(i.x,i.z),i.z)}}leak=0;soak=0;nextArc=0;onCar(e,t,n,i){let r=Math.sin(e.yaw),a=Math.cos(e.yaw);return new O(e.x+t*a+i*r,ke(e.x,e.z)+n,e.z-t*r+i*a)}crackle(e,t,n){if(this.soak>0){this.soak-=t;let h=this.onCar(e,.95,3.9,1.2);n(h.x,h.y,h.z,8386303,160*Math.max(0,this.soak))}if(this.leak<=0)return;this.leak-=t;let i=Math.random;if(i()<.6&&n(e.x,ke(e.x,e.z)+5,e.z,13213951,130),(this.nextArc-=t)>0)return;this.nextArc=.05+i()*.07+(1.3-this.leak)*.06;let r=i()<.5?-1:1,a=this.onCar(e,r*i()*1.4,3+i()*1.2,-2.6+i()*5.4),o=this.onCar(e,r*(2.6+i()*1.8),.3+i()*1.4,-3.8+i()*7.6),l=this.pool.get("arc")?.pop()??this.makeArc(),c=a;for(let h=1;h<=5;h++){let d=a.clone().lerp(o,h/5);h<5&&d.add(new O(i()-.5,i()-.5,i()-.5).multiplyScalar(.9));for(let[u,f]of[[0,.11],[1,.5]]){let p=l.children[h*2-2+u];p.scale.set(f,f,c.distanceTo(d)),p.position.copy(c).lerp(d,.5),p.lookAt(d)}c=d}l.children[10].position.copy(o),this.scene.add(l),this.beams.push({o:l,t:.13}),this.fx.add(o.x,o.y,o.z,i()<.5?16767392:14730495,{n:10,speed:6,up:6,g:15,life:.6,size:.2})}makeArc(){let e=new qe,t=new wt(1,1,1),n=new Ze({color:15983359}),i=new Ze({color:11824127,transparent:!0,opacity:.5,blending:Dt,depthWrite:!1});for(let r=0;r<5;r++)e.add(new ze(t,n),new ze(t,i));return e.add(this.glow(11824127,2.6)),e.userData.pool="arc",e}bolt(e,t,n,i){let r=new qe,a=14,o=new Ze({color:15983359}),l=new Ze({color:11824127,transparent:!0,opacity:.5,blending:Dt,depthWrite:!1});for(let h=0;h<2;h++){let d=new O(e,ke(e,t)+2.6,t);for(let u=1;u<=a;u++){let f=u/a,p=u===a?0:.8,x=e+(n-e)*f,m=t+(i-t)*f,g=new O(x+(Math.random()-.5)*p*2,ke(x,m)+2.6-f+(Math.random()-.5)*p*1.6,m+(Math.random()-.5)*p*2);for(let[v,y]of[[.1,o],[.42,l]]){let _=new ze(new wt(v,v,d.distanceTo(g)),y);_.position.copy(d).lerp(g,.5),_.lookAt(g),r.add(_)}d=g}}let c=this.glow(11824127,9);c.position.set(n,ke(n,i)+1.6,i),r.add(c),this.scene.add(r),this.beams.push({o:r,t:.22}),this.shake=Math.max(this.shake,.2),this.fx.add(n,ke(n,i)+1.4,i,14264575,{n:24,speed:8,up:3,life:.4})}cone(e,t,n,i,r,a=1){let o=this.cones.get(t.id);if(!(n&&!this.title)){o&&(o.visible=!1);return}let c=30,h=7;if(!o){let x=new Ot,m=(c+1)*(h+1),g=[];x.setAttribute("position",new Vt(new Float32Array(m*3),3)),x.setAttribute("color",new Vt(new Float32Array(m*3),3));for(let v=0;v<c;v++)for(let y=0;y<h;y++){let _=v*(h+1)+y,S=_+h+1;g.push(_,S,_+1,S,S+1,_+1)}x.setIndex(g),o=new ze(x,new Ze({vertexColors:!0,transparent:!0,blending:Dt,depthWrite:!1,side:Ht,forceSinglePass:!0,fog:!1})),o.frustumCulled=!1,o.renderOrder=4,this.cones.set(t.id,o),this.scene.add(o)}o.visible=!0;let d=o.geometry.attributes.position,u=o.geometry.attributes.color,f=Ds.setHex(t.warm?16751162:12576976).lerp(new Le(16730658),Math.min(1,t.sense)),p=(.13+.2*t.sense)*a;for(let x=0;x<=c;x++){let m=t.yaw+(x/c*2-1)*r,g=t.x+st(m)*i,v=t.z+rt(m)*i,y=i*e.blockAt(t.x,t.z,g,v,e.car.crouch);for(let _=0;_<=h;_++){let S=.8+(y-.8)*_/h,w=t.x+st(m)*S,b=t.z+rt(m)*S,M=x*(h+1)+_,E=p*(_===h?2.4:.35+.65*_/h)*(x===0||x===h?2:1);d.setXYZ(M,w,ke(w,b)+.4,b),u.setXYZ(M,f.r*E,f.g*E,f.b*E)}}d.needsUpdate=u.needsUpdate=!0}draw(e,t,n=!0){let i=e.car,r=performance.now()/1e3,a=this.fx;this.car.update(e,t);let o=ke(i.x,i.z),l=this.title?this.titleYaw+Math.sin(r*.15)*.2:this.yaw,c=this.camera;if(this.title){let A=this.far>1?31:24;c.position.set(i.x+st(l)*A,o+A/3,i.z+rt(l)*A),c.position.y=Math.max(c.position.y,ke(c.position.x,c.position.z)+1.5);let T=this.renderer.domElement.clientWidth>900?3:0;c.lookAt(i.x+Math.cos(l)*T,o+2.7,i.z-Math.sin(l)*T)}else{let A=this.touch?.32:.16,T=this.touch?8:6,I=Hi.clamp((this.aimPoint.x-i.x)*A,-T,T),N=Hi.clamp((this.aimPoint.z-i.z)*A,-T,T);this.focus.lerp(Bt.set(i.x+i.vx*.25+I,o,i.z+i.vz*.25+N),1-Math.exp(-t*5));let X=this.zoom*this.far,K=Math.cos(km)*X,te=this.shake*this.shake*2.2;c.position.set(this.focus.x-st(l)*K+(Math.random()-.5)*te,this.focus.y+Math.sin(km)*X+(Math.random()-.5)*te,this.focus.z-rt(l)*K),c.lookAt(this.focus.x,this.focus.y+1,this.focus.z)}this.shake=Math.max(0,this.shake-t*1.3),c.updateMatrixWorld(),Cm(e,c,o,r,this.title,this.real),this.sun.target.position.set(i.x,0,i.z),this.sun.position.copy(this.sun.target.position).add(Bt.set(-48,58,18)),this.scene.getObjectByName("sky").position.copy(this.camera.position),this.cells.forEach((A,T)=>{A.visible=!this.title&&T<i.cells&&i.disguise<.5;let I=(T-1)*.9;A.position.set(i.x-st(i.yaw)*1.6+rt(i.yaw)*I,this.car.body.position.y+2.6,i.z-rt(i.yaw)*1.6-st(i.yaw)*I),A.scale.setScalar(i.cells>=L.cannon.full?1.6+Math.sin(r*16)*.2:1.1)}),this.heat(this.title?0:i.charged,r,t);let h=st(i.yaw),d=rt(i.yaw),u=this.car.body.position.y;this.lamp.intensity=i.crouch?0:150,this.lamp.position.set(i.x+h*4.4,u+.6,i.z+d*4.4),this.lamp.target.position.set(i.x+h*16,u-2.4,i.z+d*16),this.car.mats.lamp.color.setHex(i.crouch?4867638:16774088);let f=[],p=(A,T,I,N,X)=>f.push({x:A,y:T,z:I,c:N,p:X,d:(A-i.x)**2+(I-i.z)**2}),x=(A,T)=>this.cone(e,{id:A.id,x:A.x,z:A.z,yaw:A.yaw,sense:A.sense,warm:A.state==="search"},T&&(A.state==="patrol"||A.state==="search"),T?e.sightOf(A):0,L.stealth.halfAngle);this.heist?.update(e,t,r,this.title,(A,T)=>Math.atan2(c.position.x-A,c.position.z-T),this.car.body,p),this.drawStalker(e,t,r),e.hunter.here&&p(e.hunter.x,o+6,e.hunter.z,e.hunter.state==="hunt"?16738874:mr,60);for(let A of e.mages){let T=this.mages.get(A.id);if(T||(T=new Zo(A.el,this.tex.glow),this.mages.set(A.id,T),this.scene.add(T.root)),T.root.visible=A.state!=="hidden",A.state==="hidden"||A.state==="dead"&&A.t>1){T.root.visible=!1,x(A,!1);continue}let I=A.cast/L.spells[A.el].windup;T.root.position.set(A.x,ke(A.x,A.z),A.z),T.root.rotation.y=A.yaw,T.pose(A.state,A.point?.35:I,A.moving,r+A.id,A.t,t);let N=A.state==="dead"||this.title||!!A.point||e.spots(A.x,A.z)||!!A.raid&&Math.hypot(A.x-i.x,A.z-i.z)<46;if(T.reveal(N,e.senses(A)),T.daze(A.state==="stun"&&(N||e.senses(A))?A.t:0,r),x(A,N||e.senses(A)),T.halo.material.color.setHex(A.point?16054015:jt[A.el].color),!N&&I<=0&&T.halo.scale.setScalar(1.1+Math.sin(r*2+A.id)*.5),A.state!=="dead"&&(N||I>0)&&(T.gem.getWorldPosition(Bt),p(Bt.x,Bt.y,Bt.z,A.point?16054015:jt[A.el].color,12+I*50),I>0&&Math.random()<.7)){let X=Math.random()*6.28;a.add(Bt.x+Math.cos(X)*1.3,Bt.y+(Math.random()-.5)*1.6,Bt.z+Math.sin(X)*1.3,jt[A.el].color,{vx:-Math.cos(X)*3,vz:-Math.sin(X)*3,life:.4,size:.13})}}for(let[A,T]of this.mages)e.mages.some(I=>I.id===A)||(this.scene.remove(T.root),this.mages.delete(A));let m=e.mages.find(A=>A.el==="bolt"&&A.cast>.25);if(this.warn.visible=!!m,m){let A=m.cast>L.spells.bolt.windup-.35,T=e.blockAt(m.x,m.z,m.x+st(m.castYaw)*40,m.z+rt(m.castYaw)*40,i.crouch)*40;this.warn.position.set(m.x,Math.max(ke(m.x,m.z),o)+.5,m.z),this.warn.rotation.y=m.castYaw,this.warn.scale.set(A?1.6:.35+m.cast*.3,1,T),this.warn.material.opacity=A?.55+Math.sin(r*60)*.3:.32}for(let A of e.shots){let T=this.shots.get(A.id);T||(T=this.take(A),this.shots.set(A.id,T),this.scene.add(T));let I=ke(A.x,A.z);if(A.kind==="wind"){let N=T,X=Math.min(1,A.age*2)*Math.min(1,A.life*3)*(e.gust?.id===A.id?.85-.45*e.gust.held/e.windHold:1);for(let K=0;K<N.count;K++){let te=K/N.count,we=(.35+te*te*2.7)*X,B=K*2.4+r*(13-te*7),ne=.12+K%5*.06+te*.2;N.setMatrixAt(K,gr.compose(Bt.set(A.x+Math.cos(B)*we+Math.sin(r*3+te*4)*te*.7,I+te*7.5*X,A.z+Math.sin(B)*we),this.real?Ns.setFromEuler(Bh.set(0,-B+1.57,0)):Ns.setFromEuler(Bh.set(B,-B,0)),jo.set(ne*2.4,ne*(this.real?1.1:.7),ne)))}N.instanceMatrix.needsUpdate=!0,Math.random()<.6&&a.add(A.x,I+.2,A.z,7035452,{speed:6,up:3,life:.6,size:.2,spread:2}),p(A.x,I+3,A.z,3528314,26);continue}T.position.set(A.x,I+(A.kind==="stone"?1.05:A.kind==="bullet"?2.1:1.7+(A.kind==="water"?Math.sin(Math.min(1,A.age)*Math.PI)*.8:0)),A.z),A.kind==="bullet"?T.rotation.y=Math.atan2(A.vx,A.vz):A.kind==="stone"?(T.rotation.y=Math.atan2(A.vx,A.vz),T.children[0].rotation.x+=Math.hypot(A.vx,A.vz)*t/1.2,Math.random()<.8&&a.add(A.x,I+.2,A.z,7035452,{speed:2,up:2,g:4,life:.7,size:.32,spread:1.2})):(T.rotation.x+=t*7,T.rotation.y+=t*5),(A.kind==="fire"||A.kind==="reflect")&&(a.add(T.position.x,T.position.y,T.position.z,Math.random()<.5?16754222:14232594,{up:.8,life:.45,size:.3,spread:.6}),p(A.x,I+1.7,A.z,16738850,34)),A.kind==="water"&&(p(A.x,I+1.7,A.z,3116543,30),Math.random()<.6&&a.add(T.position.x,T.position.y,T.position.z,9426175,{g:8,life:.5,size:.13,spread:.7}))}for(let[A,T]of this.shots)e.shots.some(I=>I.id===A)||(this.drop(T),this.shots.delete(A));let g;for(let A of e.shots)A.kind==="stone"&&(i.x-A.x)*A.vx+(i.z-A.z)*A.vz>0&&Math.hypot(i.x-A.x,i.z-A.z)<30&&(!g||e.stoneCue(A)<e.stoneCue(g))&&(g=A);if(this.cue.visible=this.lane.visible=!!g&&e.slots>0,g){let A=e.stoneCue(g),T=A<=0,I=ke(g.x,g.z),N=Math.hypot(i.x-g.x,i.z-g.z);this.cue.position.set(g.x,I+1.2,g.z),this.cue.scale.setScalar(T?2+Math.sin(r*40)*.15:2+Math.min(1.2,A)*5);for(let X of this.cue.children)X.material.color.setHex(T?16765514:16742958).multiplyScalar(T?1.3:1);this.lane.position.set(g.x,Math.max(I,o)+.5,g.z),this.lane.rotation.y=Math.atan2(-g.vx,-g.vz),this.lane.scale.set(2.2,1,N),this.lane.material.color.setHex(T?16765514:16742958)}let v=e.gust,y=v&&e.shots.find(A=>A.id===v.id);if(this.grip.visible=!!y,v&&y){let A=v.held/e.windHold;if(this.grip.position.set(y.x,ke(y.x,y.z)+.6,y.z),this.grip.rotation.y+=t*1.5,this.grip.children.forEach((T,I)=>{let N=I/36<A;T.material.color.setHex(N?16765514:2787928).multiplyScalar(N?1.2:1),T.scale.y=N?3:1}),Math.random()<.8){let T=Math.random();a.add(i.x+(y.x-i.x)*T,u+1,i.z+(y.z-i.z)*T,8386303,{speed:1,life:.25,size:.18,spread:.5})}}let _=i.heat/100;if(this.net.visible=i.net,this.net.position.set(i.x,u,i.z),this.net.rotation.y=i.aim,i.net){let A=Ds.setHex(e.slots<=0&&!e.orb?4872806:8386303).lerp(new Le(16726556),_*_);this.net.traverse(T=>{let I=T.material;I&&I.color.copy(A)}),this.net.scale.setScalar(1+Math.sin(r*20)*.01)}let S=e.orbAim();if(this.orb.visible=this.arrow.visible=this.ring.visible=!!S,S){let A=u+.5;this.orb.position.set(S.x,A,S.z),this.orb.scale.setScalar(1+Math.min(2,e.orb.turned/6.28)*.35),this.orb.rotation.x+=t*9,a.add(S.x,A,S.z,16754222,{up:.6,life:.4,size:.26,spread:.4}),p(S.x,A,S.z,16738850,36);let T=S.grade==="perfect",I=T?16765514:16747068;this.arrow.position.set(i.x+st(i.aim)*4.5,A-.2,i.z+rt(i.aim)*4.5),this.arrow.rotation.y=i.aim,this.arrow.scale.setScalar(T?1.15:1);for(let N of this.arrow.children)N.material.color.setHex(I);this.ring.position.set(i.x,A,i.z),this.ring.rotation.y=S.gold;for(let N of this.ring.children)N.userData.gold&&(N.scale.y=T?5:1,N.material.color.setHex(16765514).multiplyScalar(T?2.4:1))}let w=Math.hypot(i.vx,i.vz);w>4&&Math.random()<w*.05&&a.add(i.x-i.vx*.2,o+.2,i.z-i.vz*.2,6245172,{up:1,life:.9,size:.34,spread:4}),(this.smoke+=t*(1+w*.25))>.12&&(this.smoke=0,this.car.stacks[Math.random()<.5?0:1].getWorldPosition(Bt),a.add(Bt.x,Bt.y,Bt.z,3815992,{up:1.6,life:1.4,size:.3})),i.hp<40&&Math.random()<.3&&a.add(i.x,u+1.6,i.z,2763306,{up:2,life:1.3,size:.4,spread:.8}),i.boost>0&&Math.random()<.7&&a.add(i.x,u,i.z,10481855,{life:.5,size:.14,spread:3.4});let b=Zt.flatMap(A=>Array(e.carry[A]).fill(Ri(A))).slice(0,6);for(let A=this.cargo.length;A<b.length;A++){let T=new qe,I=.9,N=new ze(tn(I,I*.7,I,.6),yt(Yt(this.tex.wood))),X=new ze(new ci(I*.42,0),new Ze({color:16777215}));X.position.y=I*.42,N.castShadow=!0,T.add(N,X),this.cargo[A]=T,this.car.body.add(T)}this.cargo.forEach((A,T)=>{if(A.visible=T<b.length&&!this.title,!A.visible)return;A.children[1].material.color.setHex(b[T]);let I=Math.min(1,Math.abs(i.v)/9),N=r*(17+T*3)+T*2;A.position.set((T%2?1:-1)*(1.15+(T>3?-1.1:0)),1.95+Math.abs(Math.sin(N))*.3*I,[1.6,1.6,.2,.2,2.6,2.6][T]),A.rotation.set(Math.sin(N*.7)*.22*I,T*.7+Math.sin(N*.31)*.2*I,.12*I+Math.cos(N*.8)*.25*I)});for(let A of e.mages){let T=this.shields.get(A.id);if(!(A.shield&&!e.warded(A)&&A.state!=="dead"&&A.state!=="hidden"&&!this.title)){T&&(this.scene.remove(T),this.shields.delete(A.id));continue}T||(T=this.ward(jt[A.el].color),this.shields.set(A.id,T),this.scene.add(T));let N=T.userData.hit=Math.max(0,(T.userData.hit??0)-t*3),X=e.spots(A.x,A.z)||e.senses(A);T.visible=X,T.position.set(A.x,ke(A.x,A.z)+1.7,A.z),T.scale.setScalar(1+N*.18),T.children[0].rotation.y=r*.4,T.children[1].rotation.y=r*1.1,T.children[2].rotation.y=-r*.8,T.children[0].material.opacity=.16+N*.6;let K=X&&!!e.crackable(A),te=K?new Le(jt[A.el].color).lerp(new Le(16777215),.55).getHex():jt[A.el].color;if(T.userData.open!==K&&(T.userData.open=K,T.traverse(we=>{we instanceof ze&&we.material.color.setHex(te)})),K){T.children[0].material.opacity=.07+.05*Math.sin(r*14)+N*.6,T.scale.setScalar(1.08+.05*Math.sin(r*14));for(let we of[1,2]){let B=T.children[we];B.rotation.set((Math.random()-.5)*.16,we>1?-r*.8:r*1.1,(Math.random()-.5)*.16),B.scale.setScalar(1.18+Math.random()*.08)}}else for(let we of[1,2])T.children[we].rotation.x=T.children[we].rotation.z=0,T.children[we].scale.setScalar(1);X&&p(A.x,o+2,A.z,te,K?14:26)}for(let[A,T]of this.shields)e.mages.some(I=>I.id===A)||(this.scene.remove(T),this.shields.delete(A));this.drawCalled(e,r,t);for(let A of e.world.pickups){let T=this.picks.get(A);if(A.taken){T&&(this.scene.remove(T),this.picks.delete(A));continue}let I=A.kind==="repair"||A.kind==="cell",N=A.kind==="repair"?16738890:A.kind==="cell"?3523798:Ri(A.kind);if(!T){T=new qe;let X=I?.65:1.15,K=new ze(tn(X,X,X,.6),yt(Yt(I?this.tex.metal:this.tex.wood))),te=new ze(new wt(X*1.04,X*.22,X*1.04),new Ze({color:N}));K.castShadow=!0,K.add(te);let we=new ze(new cn(I?.5:1.3,I?4:13).translate(0,I?2:6.5,0),new Ze({map:this.tex.shaft,color:N,transparent:!0,opacity:I?.25:.5,depthWrite:!1,side:Ht,forceSinglePass:!0,blending:Dt,fog:!1}));we.name="beam",T.add(K,we),T.position.set(A.x,ke(A.x,A.z),A.z),this.picks.set(A,T),this.scene.add(T)}T.children[0].position.y=.9+Math.sin(r*2+A.x)*.15,T.children[0].rotation.y=r,T.children[1].rotation.y=Math.atan2(this.camera.position.x-A.x,this.camera.position.z-A.z),I||p(A.x,2,A.z,N,14)}this.drawRaid(e,r,p);let M=(e.hunter.hot||e.raid.state==="fight")&&!this.title;this.edge.color.setHex(M?r%.6<.35?16726556:5903370:8386303);let E=e.raid.on&&!this.title?16730658:16752714;p(Ee.x-6,6,Ee.z-1,E,40),this.ram.visible&&p(i.x+st(i.yaw)*5.4,o+1.2,i.z+rt(i.yaw)*5.4,16734748,16+Math.random()*5),p(Ee.x+6,6,Ee.z-3,E,34),this.gateGlow.visible=e.gateOpen,e.gateOpen&&p(e.world.gate.x,5,e.world.gate.z,16734754,45),f.sort((A,T)=>A.d-T.d),this.lights.forEach((A,T)=>{let I=f[T];A.intensity=I?I.p:0,I&&(A.position.set(I.x,I.y,I.z),A.color.setHex(I.c))});for(let A of this.beams)(A.t-=t)<=0?this.drop(A.o):A.o.visible=Math.random()<.8;this.beams=this.beams.filter(A=>A.t>0);for(let A of this.shafts){A.rotation.y=Math.atan2(this.camera.position.x-A.position.x,this.camera.position.z-A.position.z)*.6;let T=Math.min(1,Math.max(0,Math.hypot(A.position.x-i.x,A.position.z-i.z)-7)/12);A.material.opacity=A.userData.o*(.25+.75*T)}if(this.fly.forEach((A,T)=>{if(Math.hypot(A.x-i.x,A.z-i.z)>34){let te=Math.random()*6.28,we=6+Math.random()*27;A.x=i.x+Math.cos(te)*we,A.z=i.z+Math.sin(te)*we,this.flies.setColorAt(T,Ih(A.x,A.z,"accent",Ds).lerp(new Le(16762954),.5)),this.flies.instanceColor.needsUpdate=!0}let I=r*.5+A.s,N=.05+.09*Math.max(0,Math.sin(r*1.7+A.s*3)),X=A.x+Math.sin(I)*1.6,K=A.z+Math.cos(I*.8)*1.6;this.flies.setMatrixAt(T,gr.compose(Bt.set(X,ke(X,K)+1.6+Math.sin(I*1.7)*.9,K),Ns.identity(),jo.set(N,N,N)))}),this.flies.instanceMatrix.needsUpdate=!0,this.crackle(i,t,p),a.update(t,this.camera.quaternion),!n)return;let C=this.all||this.every===1,F=this.renderer.shadowMap;F.autoUpdate=C,C||(F.needsUpdate=this.tock++%this.every===0);let G=this.all?this.reveal():null,k=this.renderer,V=k.getDrawingBufferSize(this.pixels),$=this.title?0:i.disguise;if($>.001){this.behind.setSize(Math.ceil(V.x/2),Math.ceil(V.y/2)),this.car.root.visible=!1;let A=k.shadowMap.needsUpdate;k.shadowMap.autoUpdate=k.shadowMap.needsUpdate=!1,k.setRenderTarget(this.behind),k.render(this.scene,this.camera),k.setRenderTarget(null),k.shadowMap.autoUpdate=C,k.shadowMap.needsUpdate=A,this.car.root.visible=!0}Em($,this.behind.texture,V.x,V.y),this.composer.render(),G?.()}point(e){let t=Bt.set(this.cursor.x/this.wide*2-1,1-this.cursor.y/this.high*2,.5).unproject(this.camera).sub(this.camera.position).normalize(),n=this.camera.position,i=5;for(;i<200&&n.y+t.y*i>ke(n.x+t.x*i,n.z+t.z*i)+1;i+=.5);if(this.aimPoint.set(n.x+t.x*i,0,n.z+t.z*i),e.hunter.here){let a=this.project(e.hunter.x,ke(e.hunter.x,e.hunter.z)+4,e.hunter.z);a&&Math.hypot(a.x-this.cursor.x,a.y-this.cursor.y)<70&&this.aimPoint.set(e.hunter.x,0,e.hunter.z)}let r=46;for(let a of e.mages){if(a.state==="dead"||a.state==="hidden"||e.warded(a)||!e.spots(a.x,a.z))continue;let o=this.project(a.x,ke(a.x,a.z)+1.8,a.z),l=o?Math.hypot(o.x-this.cursor.x,o.y-this.cursor.y):99;l<r&&(r=l,this.aimPoint.set(a.x,0,a.z))}return Math.atan2(e.car.x-this.aimPoint.x,e.car.z-this.aimPoint.z)}lookAt(e,t,n){n?this.aimPoint.set(n.x,0,n.z):this.aimPoint.set(e.car.x+st(t)*20,0,e.car.z+rt(t)*20)}project(e,t,n){return Bt.set(e,t,n).project(this.camera),Bt.z>1?null:{x:(Bt.x+1)/2*this.wide,y:(1-Bt.y)/2*this.high}}};var Wt=null,ks,Vh=!1,Gm={};function Gd(){if(Wt){Wt.resume();return}try{Wt=new AudioContext}catch{return}ks=Wt.createGain(),ks.gain.value=Vh?0:.5,ks.connect(Wt.destination);let s=(e,t,n,i=.7)=>{let r=Wt.createBufferSource(),a=Wt.createBiquadFilter(),o=Wt.createGain();r.buffer=Vd(2,!1),r.loop=!0,a.type=n,a.frequency.value=t,a.Q.value=i,o.gain.value=0,r.connect(a).connect(o).connect(ks),r.start(),Gm[e]=o};s("wind",320,"lowpass"),s("engine",95,"lowpass",4),s("net",900,"bandpass",12),s("dread",58,"bandpass",5),s("storm",480,"bandpass",2)}function Vm(s){Vh=s,Wt&&(ks.gain.value=s?0:.5)}function pa(s,e){Wt&&Gm[s].gain.setTargetAtTime(e,Wt.currentTime,.08)}var Fm=new Map;function Vd(s,e=!0){let t=`${s}${e}`,n=Fm.get(t);if(n)return n;let i=Wt.createBuffer(1,Wt.sampleRate*s,Wt.sampleRate),r=i.getChannelData(0);for(let a=0;a<r.length;a++)r[a]=(Math.random()*2-1)*(e?(1-a/r.length)**2:1);return Fm.set(t,i),i}function Ct(s,e,t,n="lowpass"){if(!Wt)return;let i=Wt.createBufferSource(),r=Wt.createBiquadFilter(),a=Wt.createGain();i.buffer=Vd(e),r.type=n,r.frequency.value=s,a.gain.value=t,i.connect(r).connect(a).connect(ks),i.start()}function ve(s,e,t,n,i="square",r=0){if(!Wt)return;let a=Wt.createOscillator(),o=Wt.createGain(),l=Wt.currentTime+r;a.type=i,a.frequency.setValueAtTime(s,l),a.frequency.exponentialRampToValueAtTime(Math.max(20,e),l+t),o.gain.setValueAtTime(1e-4,Wt.currentTime),o.gain.setValueAtTime(n,l),o.gain.exponentialRampToValueAtTime(.001,l+t),a.connect(o).connect(ks),a.start(l),a.stop(l+t)}function Us(s,e,t,n,i,r=0){if(!Wt)return;let a=Wt.createBufferSource(),o=Wt.createBiquadFilter(),l=Wt.createGain(),c=Wt.currentTime+r;a.buffer=Vd(2,!1),o.type="bandpass",o.frequency.value=s,o.Q.value=e,l.gain.setValueAtTime(1e-4,c),l.gain.linearRampToValueAtTime(i,c+t),l.gain.exponentialRampToValueAtTime(5e-4,c+n),a.connect(o).connect(l).connect(ks),a.start(c,Math.random()*1.4,n+.02)}var Bd=1.3,Om=0;function aM(s){if(!Wt||Wt.currentTime<Om)return;let e=Math.random,t=Math.min(1,s/10),n=.95/(1+s*.42),i=Math.min(1,Math.sqrt(n/.42)),r=1-t*.4;Om=Wt.currentTime+n*(.45+e()*1.1),Us(380+e()*420,.8,(.05+e()*.05)*r,(.3+e()*.16)*r,(.16+t*.14)*i*Bd),Us(110+e()*80,1.1,.012,.15*r,(.5+t*.5)*i*Bd,e()*.07),e()<.3+t*.3&&Us(1500+e()*700,1.4,.03,.13,(.05+t*.04)*i*Bd,.08+e()*.12)}var Bm={fire:180,water:320,stone:90,wind:420,bolt:640},Hd=()=>ve(1400,1400,.05,.12,"triangle"),Hm=()=>{ve(62,44,.14,.7,"sine"),ve(56,40,.16,.5,"sine",.2)};function Hh(s){for(let e of s)switch(e.t){case"shoot":ve(900,260,.08,.1);break;case"empty":ve(140,110,.08,.2);break;case"counter":ve(330,660,.3,.22,"sawtooth"),ve(990,1320,.4,.18,"sine",.08);break;case"ram":e.power&&(ve(60,28,.6,1,"triangle"),Ct(900,.5,1.4,"bandpass")),Ct(240,.35,e.boss?1.4:2),ve(105,34,.32,.9,"triangle"),ve(740,520,.12,.3,"square"),e.boss&&ve(196,185,1.4,.35,"sine");break;case"bump":ve(140,90,.12,.3,"triangle");break;case"dash":Ct(700,.35,.7,"bandpass");break;case"catchFire":ve(220,880,.25,.3,"sine"),Ct(1600,.2,.4,"bandpass");break;case"throw":Ct(500,.5,.9),e.grade==="perfect"?(ve(660,660,.14,.25,"triangle"),ve(990,990,.3,.25,"triangle",.09)):ve(300,120,.3,.3,"sawtooth");break;case"smash":Ct(300,.6,1.6),ve(120,40,.35,.6,"triangle");break;case"early":Ct(260,.5,1.4),ve(110,45,.3,.5,"sawtooth");break;case"hear":ve(420,560,.18,.18,"sine"),ve(560,700,.2,.16,"sine",.16);break;case"hurt":Ct(220,.45,1.4),ve(150,50,.3,.4,"sawtooth");break;case"fizzle":e.kind!=="bullet"&&e.kind!=="shard"&&Ct(420,.4,.7);break;case"interrupt":ve(500,90,.3,.3);break;case"sneak":ve(330,330,.1,.25,"triangle"),ve(495,495,.2,.25,"triangle",.08);break;case"kill":Ct(900,.9,.7,"bandpass"),ve(400,60,.8,.35,"sawtooth");break;case"cast":ve(Bm[e.el],Bm[e.el]*2.2,1.1,.13,"sine");break;case"spot":case"appear":ve(700,700,.08,.2),ve(1050,1050,.16,.2,"square",.09);break;case"ward":e.ram?(ve(300,210,.4,.4,"sine"),Ct(700,.2,1)):ve(900,760,.07,.1,"sine");break;case"block":ve(220,140,.5,.5,"sine"),ve(620,590,.6,.16,"sine"),Ct(500,.3,1.4);break;case"break":[880,660,495,370].forEach((t,n)=>ve(t,t*.7,.3,.2,"triangle",n*.04)),Ct(3e3,.5,1.2,"highpass");break;case"home":[330,440,554].forEach((t,n)=>ve(t,t,.5,.16,"triangle",n*.1)),Ct(300,.4,.6);break;case"soakUp":ve(700,240,.22,.35,"sine"),ve(500,180,.22,.3,"sine",.12);break;case"charge":if(e.stored)ve(200,1600,.5,.2,"sine"),Us(900,1.5,.3,.45,.3);else{for(let t=0,n=0;n<1.1;t++,n+=.04+Math.random()*.05+t*.006)Us(2200+Math.random()*2600,1.2,.002,.035,.9*(1-n/1.4),n);ve(110,60,.7,.16,"sawtooth")}break;case"bolt":Ct(3500,.5,1.2,"highpass"),Ct(160,1.1,1.5);break;case"overheat":Ct(1200,.8,1),ve(300,60,.6,.4,"sawtooth");break;case"noDash":ve(110,80,.1,.2);break;case"cloak":ve(1800,2600,.35,.08,"sine"),ve(2400,1200,.5,.06,"triangle",.12);break;case"windGrab":ve(180,520,.25,.35,"triangle"),Ct(900,.4,.6,"bandpass");break;case"windSlip":ve(480,120,.35,.3,"sawtooth");break;case"windOver":Ct(700,.7,1.1,"bandpass"),ve(660,660,.12,.25,"triangle"),ve(990,990,.28,.25,"triangle",.1),ve(440,880,.4,.25,"sine");break;case"pickup":[262,330,392].forEach((t,n)=>ve(t,t,.16,.16,"triangle",n*.08));break;case"gateOpen":case"win":[392,523,659,784].forEach((t,n)=>ve(t,t,.4,.22,"triangle",n*.15));break;case"bossHit":ve(260,130,.12,.25,"sawtooth");break;case"bossDown":ve(220,40,2.6,.7,"sawtooth"),Ct(260,2.4,1.6),[196,247,294,392].forEach((t,n)=>ve(t,t,1.2,.2,"triangle",.8+n*.22));break;case"duel":ve(73,70,2.6,.7,"triangle");break;case"decoy":ve(1200,400,.3,.18,"sine"),ve(1500,500,.3,.12,"sine",.05);break;case"decoyPop":ve(900,200,.25,.2,"triangle");break;case"steam":Ct(2200,1.6,1.3,"highpass"),Ct(600,1.2,.7,"bandpass");break;case"store":ve(300+e.n*160,300+e.n*160,.18,.25,"triangle",.1);break;case"cannon":ve(80,26,.9,1,"triangle"),Ct(420,.7,2),ve(900,200,.3,.3,"sawtooth");break;case"catchMark":ve(180,720,.3,.35,"sine"),Ct(500,.3,.8);break;case"jump":Ct(500,.25,.7,"bandpass"),ve(160,420,.25,.25,"triangle");break;case"rattle":aM(e.n);break;case"install":Ct(2600,.07,.6,"bandpass"),ve(190,120,.12,.4,"square"),Ct(2600,.07,.6,"bandpass"),[523,784].forEach((t,n)=>ve(t,t,.2,.2,"triangle",.15+n*.09));break;case"knock":{let t=.12+e.loud*.55,n=420+Math.random()*160;ve(n,n*.7,.1,t,"square"),ve(n*2.7,n*2.4,.16,t*.35,"sine"),Ct(1800,.05,t*1.6,"bandpass");break}case"workStop":ve(260,170,.12,.2,"triangle");break;case"stolen":Ct(900,.2,1.1,"bandpass"),ve(150,70,.3,.6,"square"),[392,523,784].forEach((t,n)=>ve(t,t,.3,.22,"triangle",.12+n*.08));break;case"regain":ve(150,80,.2,.5,"square"),[392,523].forEach((t,n)=>ve(t,t,.2,.2,"triangle",.1+n*.08));break;case"lit":Ct(2400,.06,.5,"bandpass"),ve(180,180,.5,.22,"sawtooth",.04),ve(1400,1400,.12,.14,"sine",.05),ve(1400,1400,.12,.14,"sine",.24);break;case"bell":for(let t=0;t<7;t++)for(let[n,i]of[[1,.4],[2.02,.2],[2.76,.16],[5.4,.06]])ve(392*n,390*n,1.5/Math.sqrt(n),i,"sine",t*.72);break;case"rouse":Us(170,1,.008,.22,1.1),Us(620,.9,.01,.12,.35),Us(420,1.2,.08,.4,.16,.12);break;case"pulse":ve(1180,1180,.12,.2,"sine"),ve(1180,760,.35,.16,"sine",.14),ve(66,48,.4,.5,"sine");break;case"cooled":[880,659,440].forEach((t,n)=>ve(t,t*.98,.3,.18,"sine",n*.12));break;case"partDrop":ve(140,60,.3,.6,"square"),Ct(700,.25,.9,"bandpass");break;case"fitted":Ct(2600,.07,.6,"bandpass"),ve(190,120,.12,.4,"square"),[262,392,523,659,784].forEach((t,n)=>{ve(t,t,.8,.22,"triangle",.2+n*.12),ve(t/2,t/2,.8,.12,"sawtooth",.2+n*.12)});break;case"raidOmen":for(let[t,n]of[147,147,196].entries())ve(n,n*.98,t===2?1.6:.6,.5,"sawtooth",t*.7),ve(n/2,n/2,t===2?1.6:.6,.5,"triangle",t*.7);break;case"raidNext":ve(147,144,.9,.4,"sawtooth"),ve(73,72,.9,.4,"triangle");break;case"raidGroup":for(let t=0;t<4;t++)ve(t%2?70:92,40,.28,.8,"sine",t*.2);break;case"raidGrab":ve(320,220,.12,.3,"square"),ve(320,220,.12,.3,"square",.18);break;case"raidLoot":ve(520,520,.12,.3,"square"),ve(390,390,.12,.3,"square",.14),ve(520,520,.12,.3,"square",.28);break;case"raidGone":ve(330,120,.8,.35,"sawtooth");break;case"raidSaved":[440,554,659].forEach((t,n)=>ve(t,t,.25,.24,"triangle",n*.08));break;case"raidEnd":e.outcome==="fell"?ve(147,60,1.6,.5,"sawtooth"):([262,330,392,523,659].forEach((t,n)=>{ve(t,t,.9,.24,"triangle",n*.13),ve(t/2,t/2,.9,.14,"sawtooth",n*.13)}),Ct(300,1.2,1.4));break;case"omen":ve(98,92,3.2,.5,"sine"),ve(147,139,3,.25,"sine",.3);for(let t=0;t<9;t++)setTimeout(()=>Ct(1500+t*90,.09,.5,"bandpass"),t*85);break;case"hunterCome":ve(65,60,3,.8,"triangle"),ve(196,185,2.4,.3,"sine",.05),Ct(200,1.6,1.2);break;case"hunterSpot":ve(110,104,1.1,.45,"sawtooth"),ve(156,147,1.1,.35,"sawtooth",.04),ve(233,220,.9,.25,"sawtooth",.08);break;case"hunterLost":ve(220,150,.9,.25,"sine");break;case"hunterStun":ve(880,110,.7,.4,"triangle"),Ct(700,.7,1.2,"bandpass");break;case"escape":[330,415,494].forEach((t,n)=>ve(t,t,.7,.2,"triangle",n*.18));break;case"blast":Ct(170,.9,1.8),ve(90,32,.6,.7,"triangle");break;case"topple":Ct(420,.9,1),ve(130,40,.5,.35,"triangle",.25);break;case"die":Ct(180,1.4,2),ve(200,30,1.2,.5,"sawtooth");break}}var Wm=s=>s.map(([e,t,n,i])=>({name:e,scale:t,ao:n,every:i})),Xm=s=>Wm(s?[["\u6700\u4F4E",.8,!1,4],["\u4F4E",1,!1,3],["\u4E2D",1.35,!1,2],["\u9AD8",1.8,!1,2]]:[["\u6700\u4F4E",.8,!1,3],["\u4F4E",1,!1,2],["\u4E2D",1.25,!0,2],["\u9AD8",1.5,!0,1]]);var Qo=class{constructor(e,t){this.top=e;this.slow=t;this.level=e}top;slow;level;times=[];skip=20;calm=0;need=6;rest=0;fresh=0;trial=null;push(e){if(this.skip>0)return this.skip--,null;if(this.times.push(e),this.times.length<90)return null;let t=this.times.sort((r,a)=>r-a),n=t[45],i=t[Math.floor(90*.8)];if(this.times=[],this.rest=Math.max(0,this.rest-1),this.fresh=Math.max(0,this.fresh-1),this.trial){let{from:r,was:a}=this.trial;return n<a*.88?(this.trial=n>this.slow&&this.level>0?{from:this.level,was:n}:null,this.trial?this.go(this.level-1):null):this.level>0&&r-this.level<2?this.go(this.level-1):(this.trial=null,this.rest=40,this.go(r))}if(n>this.slow)return this.calm=0,this.level===0||this.rest?null:(this.fresh&&(this.need=Math.min(60,this.need*3),this.fresh=0),this.trial={from:this.level,was:n},this.go(this.level-1));if(i<18.5&&this.level<this.top){if(++this.calm>=this.need)return this.calm=0,this.fresh=3,this.go(this.level+1)}else this.calm=0;return null}go(e){return this.level=e,this.skip=20,e}};var qm="spider-forest-log",Wh=3,lM=900,cM=50,$m=s=>`${Math.floor(s/60)}:${String(Math.floor(s%60)).padStart(2,"0")}`,hM=["\u8FD1\u8655","\u4E2D\u6BB5","\u6DF1\u8655"],ma=s=>jt[s].name,Ym={held:"\u5168\u5B88\u4F4F",partly:"\u88AB\u642C\u8D70\u4E00\u4E9B",fell:"\u5B88\u8F38"},Xh=class{lines=[];head="";old=[];sim;saved=0;toll={};pain={};painAt=0;painT=0;vain=0;dull=0;minute=0;span={fight:0,hide:0,still:0,drive:0,frames:0,real:0,slow:0,shots:0};constructor(){try{let e=JSON.parse(localStorage.getItem(qm)||"[]");Array.isArray(e)&&(this.old=e.filter(t=>typeof t=="string").slice(0,Wh))}catch{}}net={down:-1e9,up:-1e9,gap:1e9,held:0,skips:0};press(e){let t=this.net;t.gap=e-t.up,t.down=e,t.gap<cM&&t.skips++}lift(e){let t=this.net;t.up=e,t.held=e-t.down}slip(){let e=this.net,t=Math.round;return this.sim.car.overheated>0?"\u7DB2\u5B50\u904E\u71B1\uFF0C\u9F8D\u6372\u98A8\u6399\u812B":e.down<0?"\u9F8D\u6372\u98A8\u592A\u65E9\u653E\u958B\uFF08\u624B\u6A5F\u6309\u9215\uFF09":`\u9F8D\u6372\u98A8\u592A\u65E9\u653E\u958B\uFF08\u53F3\u9375\u6309\u4E86 ${t(e.held)} \u6BEB\u79D2${e.gap<2e3?`\uFF0C\u6309\u4E0B\u524D\u53EA\u653E\u958B ${t(e.gap)} \u6BEB\u79D2`:""}\uFF09`}start(e,t){this.sim&&this.sim.time>10&&(this.flush(),this.old=[this.page(),...this.old].slice(0,Wh)),this.sim=e,this.head=t,this.lines=[],this.toll={},this.pain={},this.minute=0,this.saved=0,this.vain=this.dull=0,this.clear()}clear(){this.span={fight:0,hide:0,still:0,drive:0,frames:0,real:0,slow:0,shots:0}}note(e,t=this.sim.time){this.lines.length<lM&&this.lines.push(`${$m(t)} ${e}`)}get empty(){return(!this.sim||this.sim.time<1)&&!this.old.length}step(e,t,n){let i=this.sim,r=i.car,a=this.span,o=i.mages.some(l=>l.state==="alert"||l.state==="stun")||i.hunter.state==="hunt";i.phase==="play"&&(o?a.fight+=t:r.crouch?a.hide+=t:Math.abs(r.v)<1?a.still+=t:a.drive+=t),a.frames++,a.real+=n,a.slow=Math.max(a.slow,n);for(let[l,c]of Object.entries(i.toll)){let h=c-(this.toll[l]??0);h>0&&(Object.keys(this.pain).length||(this.painAt=i.time),this.pain[l]=(this.pain[l]??0)+h,this.toll[l]=c,this.painT=i.time)}(e.some(l=>l.t==="die")||i.time-this.painT>3)&&this.flush();for(let l of e)this.event(l,e);i.time>=(this.minute+1)*60&&(this.minute++,this.status()),(i.time-this.saved>5||e.some(l=>l.t==="die"||l.t==="fitted"||l.t==="win"||l.t==="raidEnd"))&&this.save()}flush(){let e=Object.entries(this.pain);e.length&&(this.note(`\u53D7\u50B7 ${Math.round(e.reduce((t,[,n])=>t+n,0))}\uFF08${e.map(([t,n])=>`${t} ${Math.round(n)}`).join("\u3001")}\uFF09\uFF0C\u8ECA\u9AD4\u5269 ${Math.round(this.sim.car.hp)}`,this.painAt),this.pain={})}where(){let e=this.sim,t=Math.round(Math.hypot(e.car.x-Ee.x,e.car.z-Ee.z));return e.inHome?"\u5728\u9818\u5730":`${hM[vs(e.car.x,e.car.z)]}\uFF0C\u96E2\u5BB6 ${t} \u516C\u5C3A`}bag(e){return Zt.filter(t=>e[t]).map(t=>`${Ci[t]}${e[t]}`).join("\u3001")||"\u6C92\u6709"}status(){let e=this.sim,t=this.span,n=Math.round,i=Math.max(1,t.fight+t.hide+t.still+t.drive),r=a=>n(a/i*100);this.note(`\u3010\u6BCF\u5206\u9418\u3011${this.where()}\uFF5C\u8ECA\u9AD4 ${n(e.car.hp)}\u3001\u80FD\u91CF ${n(e.car.energy)}\u3001\u52D5\u975C ${n(e.hunter.stir)}\u3001\u5E36 ${e.load} \u4EFD\uFF5C\u9019\u5206\u9418\uFF1A\u6253\u9B25 ${r(t.fight)}%\u3001\u58D3\u4F4E ${r(t.hide)}%\u3001\u958B\u8ECA\u6C92\u9047\u6575 ${r(t.drive)}%\u3001\u505C\u8457 ${r(t.still)}%\uFF5C\u6BCF\u79D2 ${n(t.frames/Math.max(.01,t.real))} \u683C\uFF0C\u6700\u4E45\u4E00\u683C ${n(t.slow*1e3)} \u6BEB\u79D2${this.net.skips?`\uFF5C\u53F3\u9375\u65B7\u6389\u53C8\u99AC\u4E0A\u63A5\u4E0A ${this.net.skips} \u6B21`:""}`),this.net.skips=0,this.clear()}event(e,t){let n=this.sim,i=a=>this.note(a),r=`\u52D5\u975C ${Math.round(n.hunter.stir)}`;switch(e.t){case"spot":i(`\u88AB${ma(e.el)}\u9B54\u6CD5\u5E2B\u767C\u73FE\uFF08${this.where()}\uFF09`);break;case"lost":i(`\u7529\u958B${ma(e.el)}\u9B54\u6CD5\u5E2B`);break;case"sneak":i(`${e.back?"\u80CC\u5F8C":""}\u5077\u8972${ma(e.el)}\u9B54\u6CD5\u5E2B`);break;case"kill":i(`\u6253\u5012${ma(e.el)}\u9B54\u6CD5\u5E2B\uFF0C${r}${n.called?"\uFF0C\u5927\u5DEB\u5E2B\u4F86\u7684\u6642\u5019":""}`);break;case"counter":i(`\u63A5\u62DB\u6210\u529F\uFF1A${ma(e.el)}`);break;case"throw":i(`\u5C04\u56DE\u706B\u7403${e.grade==="perfect"?"\uFF08\u91D1\u8272\uFF09":""}`);break;case"early":i("\u6253\u77F3\u982D\u6309\u592A\u65E9");break;case"windSlip":i(this.slip());break;case"overheat":i("\u7DB2\u5B50\u904E\u71B1");break;case"empty":++this.span.shots===1&&i("\u80FD\u91CF\u4E0D\u8DB3\uFF0C\u5C04\u4E0D\u51FA\u4F86");break;case"ram":i(e.boss?"\u649E\u5927\u5DEB\u5E2B":e.power?"\u5145\u80FD\u885D\u649E":"\u666E\u901A\u885D\u649E");break;case"block":i("\u649E\u5728\u8B77\u76FE\u4E0A");break;case"break":i(`\u6253\u7834${ma(e.el)}\u9B54\u6CD5\u5E2B\u7684\u8B77\u76FE`);break;case"pickup":i(`\u64BF\u5230${e.kind==="repair"?"\u4FEE\u7406\u5305":e.kind==="cell"?"\u96FB\u6C60":`${Ci[e.kind]} ${e.n}`}\uFF0C\u8EAB\u4E0A ${n.load} \u4EFD`);break;case"home":i(`\u56DE\u9818\u5730\u5378\u8CA8\uFF1A${this.bag(e.got)}\uFF0C\u7576\u6642\u52D5\u975C ${Math.round(n.arrived)}\uFF0C\u5B58\u91CF ${this.bag(n.store)}`);break;case"install":i(`\u88FD\u4F5C\u6216\u4FEE\u597D\u300C${yn(e.kind).name}\u300D\uFF0C\u5171 ${n.modules.size} \u500B\u80FD\u7528`);break;case"resist":++this.vain===1&&i("\u6C92\u6709\u7834\u5492\u6838\u5FC3\uFF0C\u9084\u662F\u958B\u59CB\u6253\u5927\u5DEB\u5E2B");break;case"ward":++this.dull===1&&i(e.ram?"\u649E\u5728\u5927\u5DEB\u5E2B\u7D66\u7684\u9632\u8B77\u7F69\u4E0A":"\u6253\u5728\u5927\u5DEB\u5E2B\u7D66\u7684\u9632\u8B77\u7F69\u4E0A");break;case"omen":this.vain=this.dull=0;{let a=n.mages.filter(o=>o.busy&&(o.state==="alert"||o.state==="stun")).length;i(`\u5927\u5DEB\u5E2B\u8981\u4F86\u4E86\uFF08${this.where()}\uFF09${a?`\uFF0C${a} \u500B\u5C0F\u9B54\u6CD5\u5E2B\u9084\u5728\u8DDF\u4F60\u6253`:""}`)}break;case"hunterCome":i("\u5927\u5DEB\u5E2B\u5230\u5834");break;case"hunterSpot":i("\u88AB\u5927\u5DEB\u5E2B\u76EF\u4E0A");break;case"hunterLost":i("\u5927\u5DEB\u5E2B\u8DDF\u4E1F");break;case"hunterStun":i("\u5927\u5DEB\u5E2B\u505C\u4F4F");break;case"escape":i(`\u7529\u6389\u5927\u5DEB\u5E2B${this.vain?`\uFF0C\u6C92\u6709\u6838\u5FC3\u537B\u6253\u4E2D\u4ED6 ${this.vain} \u4E0B`:""}`);break;case"duel":i(`\u5230\u77F3\u9580\u6C7A\u6230\uFF0C\u5347\u7D1A ${n.modules.size} \u500B`);break;case"gateOpen":i("\u6253\u8D0F\u5927\u5DEB\u5E2B\uFF0C\u77F3\u9580\u958B\u4E86");break;case"raidOmen":i(`\u3010\u4F86\u8972\u3011\u7B2C ${n.raid.wave} \u6CE2\uFF0C\u5171 ${n.raid.size} \u500B\u4EBA\uFF0C\u5B58\u91CF ${this.bag(n.store)}\uFF0C\u5347\u7D1A ${n.modules.size} \u500B`);break;case"raidGroup":i(`\u4E00\u7D44\u4EBA\u5230\u4E86\uFF0C\u9084\u6709 ${n.raid.left} \u500B`);break;case"raidLoot":i(`\u88AB\u625B\u8D70 ${e.n} \u4EFD`);break;case"raidSaved":i(`\u6436\u56DE ${e.n} \u4EFD`);break;case"raidGone":i(`${e.n} \u4EFD\u88AB\u5E36\u8D70`);break;case"raidEnd":i(`\u3010\u4F86\u8972\u7D50\u675F\u3011\u7B2C ${n.raid.wave} \u6CE2\uFF1A${Ym[e.outcome]}\uFF0C\u6253\u5012 ${n.raid.down} \u500B\uFF0C\u640D\u5931 ${this.bag(n.raid.bill)}${n.raid.harmed?`\uFF0C\u300C${yn(n.raid.harmed).name}\u300D\u53D7\u640D`:""}`);break;case"work":i(`\u958B\u59CB\u62C6\u7BB1\u5B50\uFF0C\u7B2C ${n.heist.tries} \u6B21\uFF0C\u5DF2\u7D93\u62C6\u4E86 ${Math.round(n.heist.done*100)}%`);break;case"workStop":i(`\u505C\u624B\uFF0C\u62C6\u4E86 ${Math.round(e.done*100)}%\uFF0C\u9023\u7E8C\u62C6\u4E86 ${n.heist.strain.toFixed(1)} \u79D2`);break;case"stolen":i(`\u3010\u5F97\u624B\u3011\u7BB1\u5B50\u62C6\u4E0B\u4F86\u4E86\uFF0C${r}`);break;case"lit":i(`\u88AB\u5854\u4E0A\u7684\u71C8\u7167\u5230\uFF0C\u7B2C ${n.lampTimes} \u6B21\uFF08${this.where()}\uFF09`);break;case"bell":i("\u6572\u9418\uFF0C\u6751\u88E1\u7684\u4EBA\u90FD\u8DD1\u51FA\u4F86\u4E86");break;case"cooled":i(`\u5C01\u5370\u7184\u4E86\uFF0C\u4E00\u5171\u8DD1\u51FA\u4F86 ${n.heist.rouse.total} \u500B`);break;case"partDrop":i("\u7BB1\u5B50\u6389\u5728\u8DEF\u4E0A");break;case"regain":i("\u64BF\u56DE\u7BB1\u5B50\uFF0C\u5C01\u5370\u53C8\u4EAE\u4E86");break;case"fitted":i(`\u3010\u5E36\u56DE\u9818\u5730\u3011\u88DD\u4E0A\u300C${yn(n.heist.loot).name}\u300D\uFF0C\u88AB\u8FFD\u4E86 ${Math.round(n.heist.chased)} \u79D2`);break;case"die":i(`\u3010\u8ECA\u58DE\u4E86\u3011\u7B2C ${n.deaths} \u6B21\uFF0C${this.where()}\uFF0C${r}\uFF0C\u5927\u5DEB\u5E2B${n.hunter.here?"\u5728\u5834":"\u4E0D\u5728"}${n.hunter.here&&!n.modules.has("core")?`\uFF0C\u9084\u6C92\u6709\u6838\u5FC3\uFF0C\u6253\u4E2D\u4ED6 ${this.vain} \u4E0B`:""}`);break;case"spill":i(`\u6389\u4E86 ${e.n} \u4EFD\u6750\u6599`);break;case"respawn":i("\u5F9E\u9818\u5730\u91CD\u4F86");break;case"win":i("\u3010\u904E\u95DC\u3011");break}}page(){let e=this.sim,t=e.stats,n=Object.entries(e.toll).sort((i,r)=>r[1]-i[1]).map(([i,r])=>`${i} ${Math.round(r)}`).join("\u3001")||"\u6C92\u6709";return[`== \u9B54\u6CD5\u4E16\u754C\u8207\u6A5F\u68B0\u5821\u58D8\u7D00\u9304${e.heist?"\uFF0C\u6751\u838A\u8A66\u73A9":""} ==`,this.head,`${e.heist?e.world.size>1?"\u5927":"\u5C0F":""}${e.chapter.place} ${String(e.world.seed).padStart(4,"0")}\uFF0C\u73A9\u4E86 ${$m(e.time)}\uFF0C${e.phase==="won"||e.heist?.state==="home"?"\u904E\u95DC":e.phase==="dead"?"\u8ECA\u58DE\u4E86":"\u9084\u6C92\u904E\u95DC"}\uFF0C\u8ECA\u58DE ${e.deaths} \u6B21\uFF0C\u6253\u5012 ${t.kill} \u500B\uFF0C\u5E36\u6750\u6599\u56DE\u5BB6 ${e.outings} \u8D9F`,`\u63A5\u62DB ${t.counter}\u3001\u5C04\u56DE ${t.reflect}\uFF08\u91D1\u8272 ${t.perfect}\uFF09\u3001\u885D\u649E ${t.ram}\uFF08\u5145\u80FD ${t.power}\uFF09\u3001\u5077\u8972 ${t.sneak}\u3001\u6253\u65B7 ${t.interrupt}\u3001\u7529\u6389\u5927\u5DEB\u5E2B ${t.escape}`,`\u53D7\u50B7\u4F86\u6E90\uFF1A${n}`,`\u80FD\u7528\u7684\u5347\u7D1A\uFF1A${[...e.modules].map(i=>yn(i).name).join("\u3001")||"\u6C92\u6709"}${e.broken.size?`\uFF1B\u53D7\u640D\uFF1A${[...e.broken].map(i=>yn(i).name).join("\u3001")}`:""}`,L.raid.on?`\u4F86\u8972\uFF1A${e.raid.record.map((i,r)=>`\u7B2C ${r+1} \u6B21${Ym[i.outcome]}\u3001\u5C11 ${i.lost} \u4EFD`).join("\uFF1B")||"\u6C92\u6709"}\uFF08\u5F15\u4F86\u7684\u52D5\u975C\u9580\u6ABB ${L.raid.loud}\uFF09`:"\u4F86\u8972\uFF1A\u9019\u4E00\u7248\u95DC\u9589","--",...this.lines].join(`
`)}text(){return this.sim.time>=1&&this.flush(),[...this.sim.time>=1?[this.page()]:[],...this.old].slice(0,Wh).join(`

`)}save(){if(!(!this.sim||this.sim.time<1)){this.saved=this.sim.time;try{localStorage.setItem(qm,JSON.stringify([this.page(),...this.old].slice(0,Wh)))}catch{}}}};var uM={appear:"\u9B54\u6CD5\u5E2B\u51FA\u73FE",cast:"\u65BD\u6CD5",bolt:"\u9583\u96FB",break:"\u8B77\u76FE\u7834\u4E86",block:"\u649E\u4E0A\u8B77\u76FE",ram:"\u885D\u649E",dash:"\u885D\u523A",kill:"\u6253\u5012\u9B54\u6CD5\u5E2B",pickup:"\u64BF\u6771\u897F",home:"\u56DE\u9818\u5730",omen:"\u5927\u5DEB\u5E2B\u9810\u5146",hunterCome:"\u5927\u5DEB\u5E2B\u5230\u5834",hunterSpot:"\u5927\u5DEB\u5E2B\u767C\u73FE\u4F60",blast:"\u7206\u70B8",topple:"\u63A9\u9AD4\u5012\u4E0B",cloak:"\u8FF7\u5F69",steam:"\u767D\u9727",decoy:"\u6B98\u5F71",die:"\u8ECA\u58DE\u6389",respawn:"\u91CD\u4F86",throw:"\u5C04\u56DE",counter:"\u63A5\u62DB\u6210\u529F",hunterStun:"\u5927\u5DEB\u5E2B\u505C\u4F4F",gateOpen:"\u77F3\u9580\u6253\u958B",raidOmen:"\u4F86\u8972\u9810\u5146",raidGroup:"\u4F86\u8972\u7684\u4EBA\u5230\u5834",raidLoot:"\u6750\u6599\u88AB\u642C",raidEnd:"\u5B88\u5BB6\u7D50\u675F"},qh=class{constructor(e){this.box=e}box;on=!1;times=[];stalls=[];count=0;total=0;worst=0;next=0;prev=null;before=null;show(e){this.on=e,this.box.hidden=!e,this.times=[],this.stalls=[],this.count=this.total=this.worst=0,this.prev=this.before=null}frame(e,t,n){if(!this.on)return;if(!t||e>3e3){this.prev=this.before=null;return}for(this.total+=e,this.times.push(e);this.times.length>300;)this.times.shift();if(e>50&&this.prev&&(this.count++,this.worst=Math.max(this.worst,e),this.stalls.unshift({at:this.total,ms:e,why:this.why(e)}),this.stalls.length=Math.min(5,this.stalls.length)),(this.next-=e)>0)return;this.next=500;let i=this.times.slice(-60),r=1e3*i.length/i.reduce((o,l)=>o+l,0),a=o=>`${Math.floor(o/6e4)}:${String(Math.floor(o/1e3)%60).padStart(2,"0")}`;this.box.textContent=[`\u6BCF\u79D2 ${Math.round(r)} \u683C\uFF0C\u6700\u8FD1\u6700\u4E45\u4E00\u683C ${Math.round(Math.max(...this.times))} \u6BEB\u79D2`,n(),`${a(this.total)} \u5167\u505C\u9813 ${this.count} \u6B21\uFF0C\u6700\u4E45 ${Math.round(this.worst)} \u6BEB\u79D2`,...this.stalls.map(o=>`${a(o.at)} \u505C ${Math.round(o.ms)} \u6BEB\u79D2\uFF1A${o.why}`)].join(`
`)}work(e){this.on&&(this.before=this.prev,this.prev=e)}why(e){let t=this.prev,n=this.before,i=[],r=t.sim+t.draw+t.ui;if(n){let o=t.programs-n.programs,l=t.textures-n.textures,c=t.models-n.models;o>0&&i.push(`\u7DE8\u8B6F\u7279\u6548 ${o} \u500B`),l>0&&i.push(`\u65B0\u8CBC\u5716 ${l} \u5F35`),c>3&&i.push(`\u65B0\u6A21\u578B ${c} \u500B`),n.heap-t.heap>4e6&&i.push(`\u8A18\u61B6\u9AD4\u56DE\u6536 ${Math.round((n.heap-t.heap)/1e6)}MB`)}t.quality&&i.push("\u63DB\u756B\u8CEA"),r>e*.5?i.push(t.sim>=t.draw&&t.sim>=t.ui?"\u898F\u5247\u8A08\u7B97":t.draw>=t.ui?"\u6E96\u5099\u756B\u9762":"\u66F4\u65B0\u4ECB\u9762"):i.push("\u7B49\u986F\u793A\u5361\u6216\u700F\u89BD\u5668"),i.push(`\u7A0B\u5F0F ${Math.round(r)} \u6BEB\u79D2`);let a=[...new Set(t.evs.map(o=>uM[o.t]).filter(Boolean))];return a.length&&i.push(`\u7576\u6642\uFF1A${a.join("\u3001")}`),i.join("\uFF0C")}};var Zm=()=>({back:!1,spin:!1,stuck:0,free:0,mark:null}),Wd=(s,e,t)=>Math.max(e,Math.min(t,s));function Xd(s,e,t,n){let i=s.car;if(!e.on||e.push<.12)return t.back=!1,t.stuck=t.free=0,{x:0,y:0};let r=Lt(e.yaw-i.yaw),a=Math.abs(r);if(t.back=a>(t.back?1.4:1.85),t.free>0)return t.free-=n,{x:r>0?1:-1,y:-1};if(t.back){let o=Lt(r+Math.PI);return{x:Wd(o*2,-1,1),y:-e.push}}return t.stuck=Math.abs(i.v)<1&&e.push>.5&&!i.net&&i.dash<=0?t.stuck+n:0,t.stuck>.9&&(t.stuck=0,t.free=.7),{x:Wd(-r*2.4,-1,1),y:a>1.2?Math.min(e.push,.8):e.push}}function dM(s,e){if(!s.on||s.push<.12)return e.spin=e.back=!1,{x:0,y:0,spin:0};if(e.spin=Math.abs(Math.atan2(s.y,Math.abs(s.x)))<(e.spin?.33:Km.car[2]),e.spin)return{x:0,y:0,spin:Math.sign(s.x)*s.push};e.back=s.y<0;let t=Math.abs(s.x)/s.push;return{x:Math.sign(s.x)*Wd((t-.1)/.8,0,1)**1.2,y:e.back?-s.push:s.push,spin:0}}var Jm=(s,e)=>e?{x:s,y:e,spin:0}:{x:0,y:0,spin:s},Km={car:[Math.PI*5/12,Math.PI*7/12,Math.PI/12],screen:[1.4,1.85]},jm=(s,e,t)=>({on:!!(s||e),x:s,y:e,push:s||e?1:0,yaw:Lt(t+Math.atan2(-s,e))});function Qm(s){let e=s.car,t=[];for(let i of s.mages){if(i.state==="dead"||i.state==="hidden"||s.warded(i))continue;let r=Math.hypot(i.x-e.x,i.z-e.z);r<L.gun.range-4&&s.blockAt(e.x,e.z,i.x,i.z,!1)===1&&(s.spots(i.x,i.z)||s.senses(i)||i.state==="alert"&&r<L.vision.lamp*.88)&&t.push(i)}let n=s.hunter;return n.here&&Math.hypot(n.x-e.x,n.z-e.z)<L.gun.range&&t.push({id:-1,x:n.x,z:n.z}),t}function fM(s,e,t){let n=s.car,i=c=>Nt(c.x-n.x,c.z-n.z),r=c=>Math.hypot(c.x-n.x,c.z-n.z);if(t&&!s.orb){let c=26,h=null;for(let u of s.shots){if(u.kind==="bullet"||u.kind==="reflect"||u.kind==="shard")continue;let f=r(u);f<c&&(n.x-u.x)*u.vx+(n.z-u.z)*u.vz>0&&(c=f,h=i(u))}let d=s.mages.filter(u=>u.el==="bolt"&&u.cast>.3&&s.sees(u)).sort((u,f)=>f.cast-u.cast)[0];if(d&&(h===null||c>12&&d.cast>L.spells.bolt.windup-.6)&&(h=i(d)),h!==null)return{yaw:h,foe:null}}let a=t||s.orb,o=c=>Math.abs(Lt(i(c)-n.yaw))*(a?5:14)+r(c)-(c.id===e.mark?6:0)-(c.id===-1&&s.modules.has("core")||s.raid.on&&s.mages.some(h=>h.id===c.id&&h.raid?.sack.length)?8:0),l=Qm(s).filter(c=>a||s.inArc(i(c))).sort((c,h)=>o(c)-o(h))[0]??null;return e.mark=l?.id??null,{yaw:l?i(l):n.yaw,foe:l}}function pM(s){let e=s.car;return e.charged<=0?void 0:Qm(s).filter(n=>n.id!==-1||s.hunter.weak).map(n=>({yaw:Nt(n.x-e.x,n.z-e.z),d:Math.hypot(n.x-e.x,n.z-e.z)})).filter(n=>n.d<15&&Math.abs(Lt(n.yaw-e.yaw))<.7).sort((n,i)=>n.d-i.d)[0]?.yaw}var mM=[[/重新按一次左鍵/g,"\u91CD\u65B0\u6309\u4E00\u6B21\u300C\u5C04\u64CA\u300D"],[/面向它按住右鍵/g,"\u6309\u4F4F\u300C\u63A5\u62DB\u300D"],[/按住 ?右鍵/g,"\u6309\u4F4F\u300C\u63A5\u62DB\u300D"],[/按住 Shift ?/g,"\u6309\u300C\u58D3\u4F4E\u300D"],[/按空白鍵/g,"\u6309\u300C\u885D\u523A\u300D"],[/按 E /g,"\u6309\u300C\u5DE5\u4F5C\u53F0\u300D"],[/按 ?E 打開工作台/g,"\u6309\u300C\u5DE5\u4F5C\u53F0\u300D"],[/右鍵/g,"\u300C\u63A5\u62DB\u300D"],[/左鍵/g,"\u300C\u5C04\u64CA\u300D"],[/空白鍵/g,"\u300C\u885D\u523A\u300D"],[/Shift/g,"\u300C\u58D3\u4F4E\u300D"],[/飛向準星/g,"\u98DB\u5411\u7784\u6E96\u7684\u6575\u4EBA"],[/射向準星/g,"\u5C04\u5411\u7784\u6E96\u7684\u6575\u4EBA"],[/對準之後/g,""]],e0=s=>mM.reduce((e,[t,n])=>e.replace(t,n),s).replace(/按「工作台」打開工作台/g,"\u6309\u300C\u5DE5\u4F5C\u53F0\u300D"),$h=class{constructor(e,t){this.root=e;this.point=t;let n=c=>e.querySelector("#"+c);this.base=n("stick"),this.knob=n("knob"),this.ring=e.querySelector("#zones");let i=n("stick-zone"),r=52,a=(c,h)=>{h-=i.offsetTop,this.base.style.left=`${c}px`,this.base.style.top=`${h}px`};i.addEventListener("pointerdown",c=>{this.stickId===null&&(c.preventDefault(),this.stickId=c.pointerId,this.grab(i,c),this.at=this.point(c),a(this.at.x,this.at.y),this.base.classList.add("on"))}),i.addEventListener("pointermove",c=>{if(c.pointerId!==this.stickId)return;let h=this.point(c),d=h.x-this.at.x,u=h.y-this.at.y,f=Math.hypot(d,u);f>r*1.5&&(this.at.x+=d*(1-r*1.5/f),this.at.y+=u*(1-r*1.5/f),a(this.at.x,this.at.y));let p=Math.min(1,r/Math.max(f,1));d*=p,u*=p,this.vec={x:d/r,y:u/r},this.knob.style.transform=`translate(${d}px,${u}px)`});let o=c=>{c.pointerId===this.stickId&&this.center()};for(let c of["pointerup","pointercancel","lostpointercapture"])i.addEventListener(c,o);let l=(c,h,d)=>{let u=n(c);u.addEventListener("pointerdown",f=>{f.preventDefault(),this.held.set(c,f.pointerId),this.grab(u,f),u.classList.add("on"),h()});for(let f of["pointerup","pointercancel","lostpointercapture"])u.addEventListener(f,p=>{this.held.get(c)===p.pointerId&&(this.held.delete(c),u.classList.remove("on"),d())})};l("t-fire",()=>{this.fire=!0},()=>{this.fire=!1}),l("t-net",()=>{this.net=!0},()=>{this.net=!1}),l("t-dash",()=>{this.dashed=!0},()=>{}),l("t-low",()=>{this.crouch=!this.crouch},()=>{})}root;point;drive="car";drawn="";ring;fire=!1;net=!1;crouch=!1;dashed=!1;stickId=null;at={x:0,y:0};held=new Map;knob;base;vec={x:0,y:0};grab(e,t){try{e.setPointerCapture(t.pointerId)}catch{}}center(){this.stickId=null,this.vec={x:0,y:0},this.knob.style.transform="",this.base.classList.remove("on"),this.base.style.left=this.base.style.top=""}reset(){this.center(),this.held.clear(),this.fire=this.net=this.dashed=this.crouch=!1,this.root.querySelectorAll(".on").forEach(e=>e.classList.remove("on"))}stick(e){let{x:t,y:n}=this.vec,i=Math.min(1,Math.hypot(t,n));return{on:this.stickId!==null,x:t,y:-n,push:i,yaw:Lt(e+Math.atan2(-t,-n))}}paint(e,t,n,i){let r=this.drive==="screen"?Math.round((n-e.car.yaw)*180/Math.PI):0,a=i?t.spin?this.vec.x<0?"left":"right":t.back?"back":"go":"",o=`${this.drive} ${r} ${a} ${t.back}`;if(o!==this.drawn){if(!this.drawn.startsWith(this.drive+" ")){let[l,c]=Km[this.drive],h=(p,x=62)=>`${(Math.sin(p)*x).toFixed(1)} ${(-Math.cos(p)*x).toFixed(1)}`,d=(p,x)=>`M${h(p)}A62 62 0 ${x-p>Math.PI?1:0} 1 ${h(x)}`,u=(p,x)=>`${d(p,x)}L0 0Z`,f=(p,x)=>`<g class="z-icon" transform="translate(${p} 0) scale(${x} 1)"><path class="z-line" d="M-3.6 -5.4A6.5 6.5 0 1 0 3.6 -5.4"/><path class="z-head" d="M-1 -8.2L5.6 -8.8L1.8 -2.2Z" stroke="none"/></g>`;this.ring.innerHTML=`<path class="z-go" d="${d(-l,l)}"/><path class="z-back" d="${d(c,2*Math.PI-c)}"/><path class="z-side z-right" d="${d(l,c)}"/><path class="z-side z-left" d="${d(-c,-l)}"/>`+(this.drive==="car"?`<path class="z-wedge z-left" d="${u(-c,-l)}"/><path class="z-wedge z-right" d="${u(l,c)}"/>${f(-49,1)}${f(49,-1)}`:"")+'<path class="z-icon" d="M-8 -45L0 -53L8 -45"/><path class="z-icon" d="M-8 45L0 53L8 45"/>'}this.drawn=o,this.ring.style.transform=`rotate(${r}deg)`,this.base.dataset.drive=this.drive,this.base.dataset.now=a,this.base.dataset.gear=t.back?"back":"go"}}read(e,t,n,i){let r=fM(e,t,this.net),a=this.dashed;this.dashed=!1,a&&(this.crouch=!1);let o=this.stick(n),l=this.drive==="car"?dM(o,t):Xd(e,o,t,i);return this.paint(e,t,n,o.on&&o.push>=.12),{...l,aim:r.yaw,fire:this.fire,net:this.net,crouch:this.crouch,dash:a,lead:a?pM(e):void 0,foe:r.foe}}};var fe=s=>document.getElementById(s),i0="spider-forest-4",ot=(()=>{try{return JSON.parse(localStorage.getItem(i0)||"{}")}catch{return{}}})(),Ai=document.body.dataset.chapter==="village"?pl:fl;Ai===pl&&!ot.tips&&Object.assign(ot,{learned:!0,done:["stone","wind"],known:["fire","water","stone","wind","bolt"],tips:["power","mats","raid","scout","stab","stir","rune","ward","rest","cannon"]});var Yh=ot.known??(ot.tips?.includes("power")||ot.learned?["fire","water","stone","wind","bolt"]:[]);!ot.known&&ot.tips?.includes("ward")&&ot.tips.push("cannon","rune");var ri=()=>{try{localStorage.setItem(i0,JSON.stringify(ot))}catch{}},xs=matchMedia("(pointer: coarse)").matches&&navigator.maxTouchPoints>0;Et.lite=xs;var t0=Xm(xs),n0=xs?2:3,gM=matchMedia("(prefers-reduced-motion: reduce)").matches,ga=s=>"#"+s.toString(16).padStart(6,"0");function xM(){let s=!1,e=!1,t=fe("app"),n=P=>s?e0(P):P,i=!1,r=()=>{let P=innerWidth,H=innerHeight,be=s&&H>P;i=be&&!ot.wide,e=be&&!i,t.classList.toggle("turned",e),t.classList.toggle("tall",i),fe("lay").hidden=fe("lay2").hidden=!be,t.style.width=`${e?H:P}px`,t.style.height=`${e?P:H}px`,t.style.left=e?`${P}px`:"0",document.querySelectorAll("[data-lay]").forEach(ue=>ue.setAttribute("aria-pressed",String(ue.dataset.lay==="wide"==!!ot.wide)))},a=()=>{let P=t.clientHeight,H=He=>parseFloat(getComputedStyle(t).getPropertyValue(He))||0;if(!i){p.lift=0,p.far=1;return}let be=Math.max(10,H("--st"))+74,ue=Math.max(14,H("--sb"))+286;p.lift=P/2-(be+Math.max(80,P-ue-be)*.56),p.far=P/393},o=P=>e?{x:P.clientY,y:innerWidth-P.clientX}:{x:P.clientX,y:P.clientY};s=xs,document.body.classList.toggle("touch",s),r();let l=fe("stage"),c=()=>Math.floor(Math.random()*Kh),h=new Ta(Math.random,c(),Ai),d=new yh({canvas:l,antialias:!1,powerPreference:"high-performance"}),u={},f=P=>(Et.real=P,u[P?"real":"pixel"]??=new Gh(d,h)),p=f(ot.real??!xs),x="title",m=0,g=new $h(fe("pad"),o),v=Zm(),y=null,_=new Set,S={l:!1,r:!1},w=!1,b=p.tex.liveries,M=P=>{ot.paint=h.paint=P%b.length,p.car.livery(ot.paint),ri(),document.querySelectorAll("[data-paint]").forEach(H=>H.setAttribute("aria-pressed",String(Number(H.dataset.paint)===ot.paint)))};for(let P of document.querySelectorAll(".paints"))b.forEach((H,be)=>{let ue=document.createElement("button");ue.textContent=H.name,ue.dataset.paint=String(be),ue.addEventListener("click",()=>M(be)),P.append(ue)});M(ot.paint??1);let E=P=>{p.real!==P&&(fe("load").textContent=P?"\u6B63\u5728\u751F\u6210\u5BEB\u5BE6\u7248":"\u6B63\u5728\u751F\u6210\u50CF\u7D20\u7248",fe("load").hidden=!1,setTimeout(()=>{let H=p;p=f(P),p.reset(h),p.yaw=H.yaw,p.zoom=H.zoom,p.title=H.title,p.cursor=H.cursor,xs&&(H.dispose(),delete u[P?"pixel":"real"]),X(),p.car.livery(ot.paint??1),ot.real=P,ri(),C(),fe("load").hidden=!0},60))},C=()=>document.querySelectorAll("[data-real]").forEach(P=>P.setAttribute("aria-pressed",String(P.dataset.real==="1"===p.real)));document.querySelectorAll("[data-real]").forEach(P=>P.addEventListener("click",()=>E(P.dataset.real==="1"))),C();let F=fe("zoom"),G=P=>{p.zoom=Math.max(34,Math.min(78,P)),F.value=String(p.zoom),ot[i?"tall":s?"near":"zoom"]=p.zoom,ri()},k=()=>G((i?ot.tall:s?ot.near:ot.zoom)??(i?66:s?54:56));k(),F.addEventListener("input",()=>G(Number(F.value)));let V={screen:{name:"\u770B\u87A2\u5E55",keys:"\u5F80\u756B\u9762\u4E0A\u4E0B\u5DE6\u53F3\u958B\u3002\u5F80\u8ECA\u5C3E\u90A3\u908A\u662F\u5012\u8ECA\uFF0C\u8ECA\u982D\u4E0D\u6389\u982D\uFF1B\u60F3\u6389\u982D\u5C31\u5148\u5F80\u65C1\u908A\u958B",stick:"\u6309\u4F4F\u5DE6\u534A\u908A\u5C31\u6709\u6416\u687F\uFF1A\u5F80\u756B\u9762\u54EA\u908A\u63A8\uFF0C\u8ECA\u5C31\u5F80\u90A3\u908A\u958B\u3002\u5F80\u8ECA\u5C3E\u90A3\u908A\u62C9\u662F\u5012\u8ECA\uFF0C\u8ECA\u982D\u4E0D\u6389\u982D\uFF1B\u60F3\u6389\u982D\u5C31\u5148\u5F80\u65C1\u908A\u63A8\u3002\u63A8\u4E00\u534A\u662F\u6162\u6162\u958B\uFF0C\u6BD4\u8F03\u5B89\u975C"},car:{name:"\u770B\u8ECA\u982D",keys:"W \u524D\u9032\uFF0CS \u5F8C\u9000\u3002\u53EA\u6309 A \u6216 D \u662F\u539F\u5730\u65CB\u8F49\uFF0C\u52A0\u4E0A W\u3001S \u5C31\u908A\u958B\u908A\u8F49",stick:"\u6309\u4F4F\u5DE6\u534A\u908A\u5C31\u6709\u6416\u687F\uFF1A\u7DA0\u8272\u90A3\u534A\u524D\u9032\uFF0C\u6A58\u8272\u90A3\u534A\u5F8C\u9000\uFF0C\u5DE6\u53F3\u85CD\u8272\u662F\u539F\u5730\u65CB\u8F49\u3002\u63A8\u4E00\u534A\u662F\u6162\u6162\u958B\uFF0C\u6BD4\u8F03\u5B89\u975C"}},$=()=>(s?ot.padWay??"screen":ot.keyWay??"car")==="screen"?"screen":"car",A=()=>{let P=g.drive=$();fe("how-keys").textContent=V[P].keys,fe("how-stick").textContent=V[P].stick,document.querySelectorAll("button[data-drive]").forEach(H=>H.setAttribute("aria-pressed",String(H.dataset.drive===P)))};document.querySelectorAll("button[data-drive]").forEach(P=>P.addEventListener("click",()=>{ot[s?"padWay":"keyWay"]=P.dataset.drive,ri(),A()})),A();let T=new Qo(n0,xs?30:23),I=!1,N=()=>ot.quality??T.level,X=()=>{let P=t0[N()];I=!0,p.quality(P),a(),p.resize(Math.min(devicePixelRatio,P.scale))},K=P=>{ot.quality=P,ri(),P===void 0&&(T=new Qo(n0,xs?30:23)),X(),document.querySelectorAll("[data-q]").forEach(H=>H.setAttribute("aria-pressed",String(H.dataset.q===String(P??"auto"))))};document.querySelectorAll("[data-q]").forEach(P=>P.addEventListener("click",()=>K(P.dataset.q==="auto"?void 0:Number(P.dataset.q)))),K(ot.quality);let te=new qh(fe("meter")),we=P=>{te.show(P),ot.meter=P,ri(),fe("meter-go").textContent=P?"\u95DC\u6389\u6548\u80FD\u986F\u793A":"\u6253\u958B\u6548\u80FD\u986F\u793A"};fe("meter-go").addEventListener("click",()=>we(!te.on)),we(!!ot.meter);let B=P=>{Vm(P),ot.muted=P,ri(),fe("mute").textContent=P?"\u6253\u958B\u8072\u97F3":"\u95DC\u6389\u8072\u97F3"};fe("mute").addEventListener("click",()=>B(!Vh)),B(!!ot.muted);let ne=/Edg\//.test(navigator.userAgent)?"Edge":/Chrome|CriOS/.test(navigator.userAgent)?"Chrome":/Firefox|FxiOS/.test(navigator.userAgent)?"Firefox":"Safari",U=Ai===pl?"\u6751\u838A\u8A66\u73A9\u7B2C\u516D\u7248":"\u7B2C\u56DB\u5341\u4E8C\u7248",Y=new Xh,J=(P="\u4E00\u822C")=>`${U}\uFF0C${new Date().toLocaleString("zh-TW",{hour12:!1})}\uFF0C${P}\u958B\u5C40\uFF0C${xs?"\u624B\u6A5F\u6216\u5E73\u677F":"\u96FB\u8166"}\uFF0C${ne}\uFF0C${p.real?"\u5BEB\u5BE6\u7248":"\u50CF\u7D20\u7248"}\uFF0C\u958B\u8ECA\u65B9\u5F0F\uFF1A${V[$()].name}`,re=(P,H)=>{let be=P.dataset.name??=P.textContent;P.textContent=H?"\u5DF2\u8907\u88FD\uFF0C\u53EF\u4EE5\u8CBC\u4E0A\u4E86":"\u8ACB\u624B\u52D5\u8907\u88FD",setTimeout(()=>{P.textContent=be},2500)},ae=async P=>{let H=Y.text(),be=fe("log-text");be.value=H;let ue=!1;try{await navigator.clipboard.writeText(H),ue=!0}catch{}if(!ue){fe("log").hidden=!1,be.focus(),be.setSelectionRange(0,H.length);try{ue=document.execCommand("copy")}catch{}ue&&(fe("log").hidden=!0)}re(P,ue)};document.querySelectorAll("[data-log]").forEach(P=>P.addEventListener("click",()=>{ae(P)})),fe("log-close").addEventListener("click",()=>{fe("log").hidden=!0}),addEventListener("pagehide",()=>Y.save()),document.addEventListener("visibilitychange",()=>{document.hidden&&Y.save()});let oe=P=>{h.time>1&&P!==x&&(P==="pause"?(Y.note("\u66AB\u505C"),Y.save()):x==="pause"&&P==="play"&&Y.note("\u7E7C\u7E8C")),P==="title"&&(fe("title-log").hidden=Y.empty),x=P,p.title=P==="title";for(let H of["title","pause","dead","won","shop","loot"])fe(H).hidden=H!==P;fe("hud").hidden=fe("tags").hidden=P!=="play",fe("meter").hidden=P!=="play"||!ot.meter,document.body.classList.toggle("playing",P==="play"),P!=="play"&&(_.clear(),S.l=S.r=!1,g.reset())},pe=()=>{Gd(),oe("play"),l.focus()},_e=(P,H,be)=>{let ue=P!==h.world.seed;ue&&(fe("load").textContent=`\u6B63\u5728\u9577\u51FA${Ai.place}`,fe("load").hidden=!1);let He=()=>{h=new Ta(Math.random,P,Ai),m=0,Y.start(h,J(be)),h.paint=ot.paint??1,p.reset(h),Me(),fe("load").hidden=!0,H()};ue?setTimeout(He,60):He()},se=fe("seed"),Me=()=>{let P=String(h.world.seed).padStart(4,"0");se.value=P,fe("town-size").textContent=h.heist?h.world.size>1?"\u9019\u5EA7\u662F\u5927\u6751\u838A\uFF0C\u5169\u5EA7\u5854":"\u9019\u5EA7\u662F\u5C0F\u6751\u838A\uFF0C\u4E00\u5EA7\u5854":"",document.querySelectorAll(".seed-now").forEach(H=>{H.textContent=P})};Me();let Te=()=>{let P=parseInt(se.value,10);return Number.isFinite(P)?Math.abs(P)%Kh:h.world.seed},Ne=()=>{oe("title"),fe("go").focus()};fe("seed-form").addEventListener("submit",P=>{P.preventDefault(),_e(Te(),Ne)}),fe("reroll").addEventListener("click",()=>_e(c(),Ne)),fe("go").addEventListener("click",()=>{Te()===h.world.seed?(h.time<1&&Y.start(h,J()),pe()):_e(Te(),pe)}),fe("resume").addEventListener("click",pe),fe("ride").addEventListener("click",pe),fe("retry").addEventListener("click",()=>{h.respawn(),pe()});for(let P of["again","reset","again2"])fe(P).addEventListener("click",()=>_e(c(),pe));document.querySelectorAll("[data-drill]").forEach(P=>P.addEventListener("click",()=>{let H=Te();_e(x==="title"?H:h.world.seed,()=>{h.raid.drill(Number(P.dataset.drill)),pe()},`\u8A66\u5B88\u7B2C ${P.dataset.drill} \u6CE2`)}));for(let P of["same","same2"])fe(P).addEventListener("click",()=>_e(h.world.seed,pe));let Ce=(P,H,be=!1)=>{let ue=document.createElement("span");ue.className=be?"chip lack":"chip",ue.style.setProperty("--c",ga(Ri(P)));let He=document.createElement("b"),mt=document.createElement("i");return He.textContent=$d(P),mt.textContent=typeof H=="string"?`${Ci[P]}\uFF08${H}\uFF09`:`${Ci[P]} ${H}`,ue.append(He,mt),ue},lt=P=>Zt.filter(H=>P[H]).map(H=>Ce(H,`${h.store[H]}/${P[H]}`,h.store[H]<P[H])),Xe=(P,H,be,ue="")=>{let He=document.createElement(H);return He.textContent=n(be),He.className=ue,P.append(He),He};function pt(P="",H=""){fe("shop-store").replaceChildren(...Zt.map(ue=>{let He=Ce(ue,h.store[ue]);return He.classList.toggle("none",!h.store[ue]),He})),fe("shop-note").textContent=n(P);let be=ue=>{let He=h.status(ue.id),mt=document.createElement("button");mt.className=`node ${He}${ue.id===H?" fresh":""}`,mt.disabled=He!=="ok"&&!(He==="broken"&&h.spare),mt.dataset.id=ue.id,Xe(mt,"b",ue.name),Xe(mt,"span",ue.text);let St=document.createElement("div");if(He==="done")Xe(St,"em","\u5DF2\u88DD\u4E0A");else if(He==="broken"){let qt=h.spare;qt&&St.append(Ce(qt,`${h.store[qt]}/1`)),Xe(St,"em",qt?"\u53D7\u640D\u4E86\uFF0C\u6309\u4E0B\u4FEE\u597D":"\u53D7\u640D\u4E86\uFF0C\u4FEE\u7406\u8981 1 \u4EFD\u666E\u901A\u6750\u6599")}else St.append(...lt(ue.cost)),Xe(St,"em",He==="ok"?"\u6309\u4E0B\u88FD\u4F5C":He==="short"?"\u6750\u6599\u4E0D\u5920":ue===Bs?`\u5148\u628A\u4EFB\u5169\u689D\u5206\u652F\u505A\u5230\u5E95\uFF08${h.branches}\uFF0F${vr}\uFF09`:`\u5148\u505A${nl(ue.id).name}`);return mt.append(St),mt.addEventListener("click",()=>{if(h.build(ue.id)){let qt=h.events;h.events=[],p.play(qt,h),Hh(qt),Y.step(qt,0,0),pt(`${ue.name}${He==="broken"?"\u4FEE\u597D\u4E86":"\u88DD\u597D\u4E86"}\u3002${ue.text}`,ue.id),(fe("shop").querySelector(".ok")??fe("leave")).focus()}}),mt};fe("shop-tree").replaceChildren(...Qn.map(ue=>{let He=document.createElement("section");return Xe(He,"h3",ue.name),Xe(He,"p",ue.note),He.append(...ue.nodes.map(be)),He})),fe("shop-core").replaceChildren(be(Bs))}let Mt=()=>pe(),Ke="",q=()=>{oe("shop"),pt(Ke),Ke="",(fe("shop").querySelector(".ok")??fe("leave")).focus()};fe("leave").addEventListener("click",Mt),addEventListener("keydown",P=>{x==="shop"&&!P.repeat&&(P.code==="Escape"||P.code==="KeyE")&&(P.preventDefault(),P.stopImmediatePropagation(),Mt())}),addEventListener("blur",()=>{x==="play"&&oe("pause")}),document.addEventListener("visibilitychange",()=>{document.hidden&&x==="play"&&oe("pause")});let Xt=["KeyW","KeyA","KeyS","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space","ShiftLeft","ShiftRight","KeyE","KeyT","KeyG","KeyZ","KeyC","KeyP","Escape"],xt=()=>{if(Ai.trade){if(h.safe){h.unload();let P=h.events;h.events=[],p.play(P,h),Hh(P),Y.step(P,0,0),Ye(P),x!=="shop"&&q();return}h.raid.state==="fight"?Je("\u9818\u5730\u6B63\u88AB\u653B\u64CA","\u6253\u9000\u4ED6\u5011\uFF0C\u624D\u80FD\u7528\u5DE5\u4F5C\u53F0"):h.inHome?Je("\u5148\u7529\u6389\u5927\u5DEB\u5E2B"):Je("\u56DE\u5230\u9818\u5730\u624D\u80FD\u7528")}},Ut=P=>{s!==P&&(s=P,A(),document.body.classList.toggle("touch",P),g.reset(),r(),k(),bt="",X())};document.querySelectorAll("[data-lay]").forEach(P=>P.addEventListener("click",()=>{ot.wide=P.dataset.lay==="wide",ri(),g.reset(),r(),k(),X()})),addEventListener("pointerdown",P=>{Ut(P.pointerType==="touch")},!0),addEventListener("pointermove",P=>{P.pointerType==="mouse"&&(P.movementX||P.movementY)&&Ut(!1)}),addEventListener("pointerup",P=>{P.pointerType==="touch"&&Gd()},!0),fe("t-pause").addEventListener("click",()=>oe("pause")),fe("t-shop").addEventListener("click",xt);for(let P of["gesturestart","gesturechange","dblclick"])document.addEventListener(P,H=>H.preventDefault(),{passive:!1});document.addEventListener("contextmenu",P=>{s&&P.target.id!=="log-text"&&P.preventDefault()}),document.addEventListener("touchmove",P=>{(e||x==="play"||!P.target.closest?.(".sheet,#log"))&&(P.target.type!=="range"||e)&&P.preventDefault()},{passive:!1});{let P=null,H=0,be=0;addEventListener("pointerdown",ue=>{P=e?ue.target.closest(".sheet"):null,P&&(H=o(ue).y,be=P.scrollTop)}),addEventListener("pointermove",ue=>{P&&(P.scrollTop=be+H-o(ue).y)});for(let ue of["pointerup","pointercancel"])addEventListener(ue,()=>{P=null})}F.addEventListener("pointerdown",P=>{if(!e)return;P.preventDefault();let H=F.getBoundingClientRect(),be=He=>G(34+(He.clientY-H.top)/H.height*44),ue=()=>{removeEventListener("pointermove",be),removeEventListener("pointerup",ue)};be(P),addEventListener("pointermove",be),addEventListener("pointerup",ue)}),addEventListener("keydown",P=>{if(!fe("log").hidden){P.code==="Escape"&&(fe("log").hidden=!0);return}Xt.includes(P.code)&&x==="play"&&Ut(!1),!(P.metaKey||P.ctrlKey||x!=="play"||!Xt.includes(P.code))&&(P.preventDefault(),!P.repeat&&(_.add(P.code),P.code==="Space"&&(w=!0),P.code==="KeyE"&&xt(),x==="play"&&(P.code==="KeyG"&&E(!p.real),P.code==="KeyT"&&(M((ot.paint??1)+1),Je(`\u5857\u88DD\uFF1A${b[ot.paint].name}`)),(P.code==="KeyP"||P.code==="Escape")&&oe("pause"))))}),addEventListener("keyup",P=>_.delete(P.code)),l.addEventListener("contextmenu",P=>P.preventDefault()),l.addEventListener("mousedown",P=>{x!=="play"||s||(P.button===0&&(S.l=!0),P.button===2&&(S.r=!0,Y.press(P.timeStamp)))}),addEventListener("mouseup",P=>{P.button===0&&(S.l=!1),P.button===2&&(S.r&&Y.lift(P.timeStamp),S.r=!1)}),addEventListener("mousemove",P=>{p.cursor.x=P.clientX,p.cursor.y=P.clientY}),l.addEventListener("wheel",P=>{x==="play"&&(P.preventDefault(),G(p.zoom+Math.sign(P.deltaY)*3))},{passive:!1});function Ie(P){if(p.touch=s,s){let mt=g.read(h,v,p.yaw,P);return y=mt.foe,p.lookAt(h,mt.aim,y),mt}let H=(...mt)=>mt.some(St=>_.has(St))?1:0;p.yaw+=(H("KeyZ")-H("KeyC"))*1.6*P;let be=H("KeyD","ArrowRight")-H("KeyA","ArrowLeft"),ue=H("KeyW","ArrowUp")-H("KeyS","ArrowDown"),He={...ru(p.point(h)),...g.drive==="car"?Jm(be,ue):Xd(h,jm(be,ue,p.yaw),v,P),fire:S.l,net:S.r,crouch:!!H("ShiftLeft","ShiftRight"),dash:w};return w=!1,He}let Jt=0,Je=(P,H="",be=2400)=>{fe("say-main").textContent=n(P),fe("say-sub").textContent=n(H),fe("say").hidden=!1,clearTimeout(Jt),Jt=window.setTimeout(()=>{fe("say").hidden=!0},be)},nt=(P,H,be,ue,He=!1)=>{let mt=p.project(P,ke(P,H)+5,H);if(!mt)return;let St=document.createElement("b");St.textContent=be,St.className=He?"big":"",St.style.cssText=`left:${mt.x}px;top:${mt.y}px;color:${ue}`,fe("floats").append(St),setTimeout(()=>St.remove(),900)};fe("legend").append(...jd.filter(P=>Ai.trade||P[0]!=="gate"&&P[0]!=="mat").map(([P,H,be,ue])=>{let He=document.createElement("span");return He.append(Qd(P,H,be),ue),He}));let D=new Map,R=fe("radar"),Q=R.getContext("2d"),xe=0,de=new Map;for(let P of document.querySelectorAll("[data-raid]"))P.hidden=!L.raid.on;let Pe=()=>"\u96F6\u4E00\u4E8C\u4E09\u56DB\u4E94\u516D\u4E03\u516B\u4E5D"[h.raid.wave],Ue=0,ce="",he=()=>{let P=h.raid.bill;return Zt.filter(H=>P[H]).map(H=>`${Ci[H]} ${P[H]} \u4EFD`).join("\u3001")},De=P=>{let H=P.x-Ee.x,be=P.z-Ee.z,ue=H*Math.cos(p.yaw)-be*Math.sin(p.yaw),He=H*Math.sin(p.yaw)+be*Math.cos(p.yaw);return Math.abs(ue)>Math.abs(He)?ue>0?"\u53F3\u908A":"\u5DE6\u908A":He>0?"\u4E0B\u65B9":"\u4E0A\u65B9"};function Ye(P){for(let H of P){if(H.t==="pickup")H.kind!=="repair"&&H.kind!=="cell"&&nt(H.x,H.z,`${Ci[H.kind]} +${H.n}`,ga(Ri(H.kind)),!0);else if(H.t==="home"){let be=Zt.filter(ue=>H.got[ue]).map(ue=>`${Ci[ue]} ${H.got[ue]}`).join("\u3001");if(!Ai.trade)continue;Ke=be?`\u5E36\u56DE\uFF1A${be}`:"",h.raid.state==="omen"&&(Ke=`\u4F60\u4E00\u8DEF\u592A\u5435\uFF0C\u7B2C${Pe()}\u6CE2\u9B54\u6CD5\u5E2B\u5FAA\u8457\u8072\u97F3\u8DDF\u4F86\u4E86\uFF0C\u96E2\u958B\u5DE5\u4F5C\u53F0\u5F8C ${L.raid.omen} \u79D2\u5C31\u5230\u3002\u4ED6\u5011\u6703\u6436\u5B58\u8457\u7684\u6750\u6599\uFF1B\u8ECA\u88AB\u6253\u58DE\u7684\u8A71\uFF0C\u6700\u5F8C\u505A\u7684\u5347\u7D1A\u6703\u53D7\u640D\u3002${Ke}`),(H.fresh||Ma.some(ue=>h.status(ue.id)==="ok"))&&q()}else if(H.t==="raidOmen")Je(h.raid.wave<2?"\u865F\u89D2\u8072\uFF0C\u6709\u4E00\u968A\u9B54\u6CD5\u5E2B\u627E\u5230\u4F60\u7684\u9818\u5730\u4E86":h.raid.last?"\u865F\u89D2\u8072\uFF0C\u6700\u5F8C\u4E00\u6CE2\uFF0C\u4EBA\u6700\u591A\u4E5F\u6700\u5F37":`\u865F\u89D2\u8072\uFF0C\u7B2C${Pe()}\u6CE2\u4F86\u4E86\uFF0C\u6BD4\u4E0A\u6B21\u66F4\u5F37`,`${De(H)}\u6709\u706B\u5149\u3002\u4ED6\u5011\u8981\u642C\u8D70\u4F60\u5B58\u7684\u6750\u6599\uFF0C\u5B88\u5728\u9EC3\u5708\u65C1\u908A`,6500);else if(H.t==="raidNext")Je(h.raid.final?"\u6700\u5F8C\u4E00\u7D44\u4EBA\u5FEB\u5230\u4E86\uFF0C\u968A\u9577\u5E36\u8457\u8B77\u76FE":"\u7B2C\u4E8C\u7D44\u4EBA\u5FEB\u5230\u4E86",`${De(H)}\u6709\u706B\u5149`,3500);else if(H.t==="raidGrab")nt(H.x,H.z,"\u5728\u642C\u4F60\u7684\u6750\u6599","#ff8a66",!0);else if(H.t==="raidLoot")nt(H.x,H.z,`\u625B\u8D70 ${H.n} \u4EFD`,"#ff8a66",!0),Je("\u6750\u6599\u88AB\u625B\u8D70\u4E86\uFF0C\u5FEB\u8FFD","\u5728\u4ED6\u96E2\u958B\u4E4B\u524D\u6253\u5012\u4ED6\uFF0C\u5C31\u6436\u5F97\u56DE\u4F86\u3002\u5C0F\u5730\u5716\u4E0A\u9583\u767D\u5149\u7684\u5C31\u662F\u4ED6",4e3);else if(H.t==="raidSaved")nt(H.x,H.z,`\u6436\u56DE ${H.n} \u4EFD`,"#ffd24a",!0);else if(H.t==="raidGone")Je(`${H.n} \u4EFD\u6750\u6599\u88AB\u5E36\u8D70\u4E86`,"",2500);else if(H.t==="raidEnd"){let be=h.raid,ue=be.back?`\uFF0C\u6436\u56DE ${be.back} \u4EFD`:"";H.outcome==="fell"?ce=`${be.lost.length?`\u4ED6\u5011\u642C\u8D70\u4E86${he()}\u3002`:""}${be.harmed?`\u300C${yn(be.harmed).name}\u300D\u53D7\u640D\uFF0C\u66AB\u6642\u6C92\u6709\u4F5C\u7528\uFF0C\u5728\u5DE5\u4F5C\u53F0\u82B1 1 \u4EFD\u6750\u6599\u5C31\u80FD\u4FEE\u597D\u3002`:""}`||"\u9019\u6B21\u6C92\u6709\u640D\u5931\u3002":(Ue=performance.now()+1100,Je(H.outcome==="held"?be.last?"\u4E09\u6CE2\u90FD\u904E\u53BB\u4E86\uFF0C\u9818\u5730\u5B88\u4F4F\u4E86":"\u5B88\u4F4F\u9818\u5730\u4E86":"\u4ED6\u5011\u9000\u8D70\u4E86",`${H.outcome==="held"?`\u6253\u5012 ${be.down} \u500B${ue}\uFF0C\u6750\u6599\u4E00\u4EFD\u90FD\u6C92\u5C11`:`\u6253\u5012 ${be.down} \u500B${ue}\uFF0C\u88AB\u642C\u8D70${he()}`}\u3002\u8ECA\u4FEE\u597D\u4E86\uFF0C\u4ED6\u5011\u6389\u7684\u6750\u6599\u64BF\u8D77\u4F86\u5C31\u80FD\u7528${be.last?"\u3002\u4E4B\u5F8C\u4ED6\u5011\u4E0D\u6703\u518D\u4F86\u4E86":""}`,8e3))}else if(H.t==="spot")m++;else if(H.t==="work")Ae("work",!0,"\u62C6\u8D8A\u4E45\u8D8A\u5927\u8072\uFF0C\u58D3\u4F4E\u5C31\u505C\u624B\u8EB2\u597D");else if(H.t==="stolen")nt(H.x,H.z,"\u5230\u624B","#7ff6ff",!0);else if(H.t==="lit")Ae("lamp",!0,"\u71C8\u5149\u7167\u5F97\u7A7F\u8FF7\u5F69\uFF0C\u8EB2\u5230\u623F\u5B50\u6216\u7246\u5F8C\u9762");else if(H.t==="bell")Je("\u9418\u97FF\u4E86\uFF0C\u6574\u500B\u6751\u5B50\u90FD\u9192\u4E86","\u5225\u6200\u6230\uFF0C\u5FEB\u8D70\u3002\u5C01\u5370\u4EAE\u8457\uFF0C\u9818\u5730\u4E5F\u85CF\u4E0D\u4F4F\u4F60",4500);else if(H.t==="cooled")Ae("cooled",!0,"\u5C01\u5370\u7184\u4E86\uFF0C\u7529\u6389\u4ED6\u5C31\u80FD\u56DE\u9818\u5730");else if(H.t==="fitted")setTimeout(()=>{h.heist?.state==="home"&&le()},1500);else if(H.t==="spill")xe=H.n;else if(H.t==="respawn")h.raid.state==="done"&&h.raid.harmed&&Je(`\u300C${yn(h.raid.harmed).name}\u300D\u53D7\u640D\u4E86`,"\u56DE\u5DE5\u4F5C\u53F0\u4FEE");else if(H.t==="throw")(H.grade==="perfect"||h.stats.reflect>=3)&&(ot.learned=!0,ri()),H.grade==="perfect"&&nt(H.x,H.z,"\u91D1\u8272","#ffd24a",!0);else if(H.t==="hit"&&H.damage>=9)nt(H.x,H.z,String(Math.round(H.damage)),"#fff");else if(H.t==="hear")nt(H.x,H.z,"\uFF1F","#ffb45a",!0);else if(H.t==="counter")Yh.includes(H.el)||(Yh.push(H.el),ot.known=Yh,ri());else if(H.t==="block")Ae("ward",!0,"\u6709\u8B77\u76FE\u7684\uFF0C\u5148\u63A5\u4ED6\u4E00\u62DB\u518D\u649E");else if(H.t==="empty")Ae("rest",!0,"\u80FD\u91CF\u4E0D\u8DB3\uFF0C\u63A5\u62DB\u5C31\u80FD\u88DC");else if(H.t==="store")H.n>=L.cannon.full&&Ae("cannon",!0,"\u84C4\u80FD\u7832\u6EFF\u4E86\uFF0C\u91CD\u65B0\u6309\u4E00\u6B21\u5DE6\u9375");else if(H.t==="bossHit")H.damage>=9&&nt(H.x,H.z,String(Math.round(H.damage)),"#ffd24a",!0);else if(H.t==="gateOpen")Je("\u77F3\u9580\u6253\u958B\u4E86","",4e3);else if(H.t==="die")setTimeout(()=>{h.phase==="dead"&&(fe("dead-text").textContent=xe?`${xe} \u4EFD\u6750\u6599\u6389\u5728\u539F\u5730\uFF0C\u958B\u56DE\u53BB\u5C31\u80FD\u64BF`:h.heist?.state==="dropped"?"\u85CD\u5716\u7BB1\u6389\u5728\u539F\u5730\uFF0C\u958B\u56DE\u53BB\u5C31\u80FD\u64BF":"",ce&&(fe("dead-text").textContent=`\u9818\u5730\u6C92\u5B88\u4F4F\u3002${ce}${h.raid.harmed?"\u5176\u4ED6\u5347\u7D1A\u90FD\u9084\u5728\u3002":"\u505A\u597D\u7684\u5347\u7D1A\u90FD\u9084\u5728\u3002"}${xe?`\u8EAB\u4E0A\u7684 ${xe} \u4EFD\u6750\u6599\u6389\u5728\u9818\u5730\u88E1\u3002`:""}`),fe("dead-text").textContent=n(fe("dead-text").textContent),ce="",oe("dead"))},1300);else if(H.t==="win"){let be=h.stats,ue=Math.floor(h.time/60),He=[["\u7528\u6642",`${ue} \u5206 ${Math.floor(h.time%60)} \u79D2`],["\u5C04\u56DE\u706B\u7403",`${be.reflect} \u6B21\uFF0C\u91D1\u8272 ${be.perfect} \u6B21`],["\u6253\u788E\u6EFE\u77F3",`${be.smash} \u6B21`],["\u625B\u904E\u9F8D\u6372\u98A8",`${be.wind} \u6B21`],["\u63A5\u4F4F\u9583\u96FB",`${be.charge} \u6B21`],["\u5077\u8972",`${be.sneak} \u6B21`],["\u885D\u649E",`${be.ram} \u6B21\uFF0C\u5145\u80FD ${be.power} \u6B21`],["\u6253\u5012\u9B54\u6CD5\u5E2B",`${be.kill} \u500B`],["\u6253\u7834\u8B77\u76FE",`${be.broke} \u6B21`],["\u56DE\u9818\u5730",`${be.trips} \u8D9F`],["\u7529\u6389\u5927\u5DEB\u5E2B",`${be.escape} \u6B21`],...L.raid.on?[["\u5B88\u9818\u5730",h.raid.record.length?`${h.raid.record.length} \u6CE2\uFF0C\u5B88\u4F4F ${h.raid.record.filter(mt=>mt.outcome!=="fell").length} \u6CE2\uFF0C\u88AB\u642C\u8D70 ${h.raid.record.reduce((mt,St)=>mt+St.lost,0)} \u4EFD`:"\u6C92\u6709\u9047\u5230"]]:[],["\u505A\u597D\u7684\u5347\u7D1A",`${h.modules.size+h.broken.size} \u500B`],["\u8ECA\u9AD4\u5168\u6BC0",`${h.deaths} \u6B21`]];fe("score").replaceChildren(...He.flatMap(([mt,St])=>{let qt=document.createElement("dt"),ge=document.createElement("dd");return qt.textContent=mt,ge.textContent=St,[qt,ge]})),oe("won")}H.t==="die"&&(xe=P.some(be=>be.t==="spill")?xe:0),H.t==="hurt"&&(fe("hurt").classList.remove("on"),fe("hurt").offsetWidth,fe("hurt").classList.add("on"))}}let W=(P,H)=>fe(P).replaceChildren(...H.flatMap(([be,ue])=>{let He=document.createElement("dt"),mt=document.createElement("dd");return He.textContent=be,mt.textContent=ue,[He,mt]})),le=()=>{let P=h.heist,H=yn(P.loot);fe("loot-name").textContent=`${H.name}\u88DD\u597D\u4E86`,fe("loot-text").textContent=n(H.text),W("loot-score",[["\u7528\u6642",`${Math.floor(h.time/60)} \u5206 ${Math.floor(h.time%60)} \u79D2`],["\u62C6\u7BB1",`\u52D5\u624B ${P.tries} \u6B21`],["\u88AB\u767C\u73FE",`${m} \u6B21`],["\u88AB\u71C8\u7167\u5230",`${h.lampTimes} \u6B21`],["\u88AB\u8FFD",`${Math.round(P.chased)} \u79D2`],["\u8ECA\u9AD4\u5168\u6BC0",`${h.deaths} \u6B21`]]),oe("loot"),fe("ride").focus()},ye=!1,Re=!1,Ae=(P,H,be)=>{ot.tips??=[],!(!H||ot.tips.includes(P)||!fe("say").hidden||!fe("warn").hidden)&&(ot.tips.push(P),ri(),Je(be,"",4500),Fe={id:P,at:performance.now()})},Fe=null,ct=()=>{Fe&&(performance.now()-Fe.at<2e3&&(ot.tips=ot.tips.filter(P=>P!==Fe.id),ri(),fe("say").hidden=!0),Fe=null)};function Se(){if(h.hunter.state!=="away"||h.raid.on||h.heist)return;let P=h.car,H=h.mages.filter(ue=>ue.state==="patrol"||ue.state==="search"),be=ue=>Math.hypot(ue.x-P.x,ue.z-P.z);Ae("power",P.charged>0,"\u8ECA\u982D\u71D2\u7D05\u4E86\uFF0C\u6309\u7A7A\u767D\u9375\u649E\u4ED6"),Ae("mats",H.some(ue=>be(ue)<40),"\u6253\u5012\u9B54\u6CD5\u5E2B\u6703\u6389\u6750\u6599\uFF0C\u5E36\u56DE\u9818\u5730\u63DB\u5347\u7D1A"),Ae("raid",h.raid.armed&&h.load>0&&h.hunter.stir>=L.raid.loud,"\u52D5\u975C\u592A\u5927\uFF0C\u56DE\u5BB6\u6703\u6709\u4EBA\u8DDF\u4F86"),Ae("scout",H.some(ue=>be(ue)<31),"\u6309\u4F4F Shift \u58D3\u4F4E\uFF0C\u770B\u5F97\u5230\u4ED6\u7684\u8996\u7DDA"),Ae("stab",P.crouch&&H.some(ue=>be(ue)<24),"\u7E5E\u5230\u6B63\u5F8C\u65B9\u958B\u69CD\u6700\u75DB"),Ae("stir",h.hunter.stir>45&&h.hunter.state==="away","\u52D5\u975C\u6EFF\u4E86\uFF0C\u5927\u5DEB\u5E2B\u5C31\u6703\u4F86"),Ae("rune",vs(P.x,P.z)===2,"\u6DF1\u8655\u6709\u8B77\u76FE\u7684\uFF0C\u6703\u6389\u53E4\u7B26\u77F3")}let ut=(P,H)=>{fe(P).style.transform=`scaleX(${Math.max(0,Math.min(1,H))})`},et=0;function Ge(){let P=h.raid;if(P.on){let ge=P.next,vt=fe("stir"),hn=P.foes.filter(z=>z.raid.sack.length).length,gn=P.foes.some(z=>z.raid.grab>0);vt.className="raid",fe("boss").hidden=!0,fe("stir-text").textContent=P.state==="omen"?`\u7B2C${Pe()}\u6CE2 ${Math.ceil(ge.t)} \u79D2\u5F8C\u653B\u9032\u4F86\uFF0C${De(ge)}`:hn?`\u5FEB\u8FFD\uFF0C\u6750\u6599\u88AB\u625B\u8D70\u4E86\u3002\u9084\u6709 ${P.left} \u500B`:gn?`\u6709\u4EBA\u5728\u642C\u6750\u6599\u3002\u9084\u6709 ${P.left} \u500B`:`\u7B2C${Pe()}\u6CE2\uFF0C\u9084\u6709 ${P.left} \u500B`,ut("stir-bar",P.state==="omen"?ge.t/L.raid.omen:P.left/P.size);return}let H=h.hunter,be=fe("stir"),ue=H.state==="away",He=P.armed&&h.load>0&&H.stir>=L.raid.loud,mt={away:He?`\u52D5\u975C${H.calming>0?" \u25BC":""} \u73FE\u5728\u56DE\u5BB6\u6703\u6709\u4EBA\u8DDF\u4F86`:H.calming>L.stir.calm?"\u52D5\u975C \u25BC\u25BC \u8FF7\u5F69\u4E2D\uFF0C\u5FEB\u901F\u4E0B\u964D":H.calming>0?"\u52D5\u975C \u25BC \u4E0B\u964D\u4E2D":"\u52D5\u975C",omen:"\u4ED6\u8981\u4F86\u4E86\uFF0C\u5FEB\u96E2\u958B\u8EB2\u597D",search:"\u4ED6\u5728\u627E\u4F60",hunt:"\u88AB\u4ED6\u76EF\u4E0A\u4E86",stun:h.modules.has("core")?"\u4ED6\u505C\u4F4F\u4E86\uFF0C\u5FEB\u6253":"\u4ED6\u505C\u4F4F\u4E86\uFF0C\u5FEB\u8DD1",leave:"\u4ED6\u8D70\u9060\u4E86",dead:"\u68EE\u6797\u5B89\u975C\u4E0B\u4F86\u4E86"}[H.state];fe("stir-text").textContent=mt,be.className=H.state==="hunt"?"hunt":ue?H.calming>0?H.calming>L.stir.calm?"calm fast":"calm":H.stir>60?"loud":"":"near",ut("stir-bar",ue?H.stir/100:H.state==="omen"?1-H.t/(H.duel?L.boss.omen:L.hunter.omen):H.state==="search"?1-H.t/(H.duel?L.boss.guard:L.hunter.patience):H.state==="stun"?H.t/(h.modules.has("core")?L.boss.stun:L.hunter.stun):H.state==="dead"?0:1);let St=H.here?p.project(H.x,ke(H.x,H.z)+9.5,H.z):null,qt=fe("boss");if(qt.hidden=!St,St){let ge=t.clientWidth-(i?St.y<215?170:50:s&&St.y<190?260:60);qt.style.transform=`translate(${Math.max(60,Math.min(ge,St.x))}px,${Math.max(i?178:s?104:130,Math.min(t.clientHeight-20,St.y))}px) translate(-50%,-100%)`,fe("boss-life").hidden=!h.modules.has("core"),ut("boss-hp",H.hp/L.boss.hp),ut("boss-bar",H.state==="stun"?1:H.stagger/100),fe("boss-safe").hidden=h.modules.has("core");{let vt=h.modules.has("core")?L.boss.stun:L.hunter.stun,hn=L.hunter.wake&&H.state==="stun",gn=H.t<1.2,z=fe("wake");z.hidden=!hn,hn&&(z.classList.toggle("soon",gn),z.classList.toggle("side",!!St&&St.y<(i?178:s?104:130)+76),z.style.setProperty("--k",String(Math.max(0,H.t/vt))),fe("wake-n").textContent=String(Math.max(1,Math.ceil(H.t))))}fe("boss-text").textContent=H.state==="search"&&H.sense>.02?`\u5BDF\u89BA ${Math.round(Math.min(1,H.sense)*100)}%`:""}}let bt="";function pn(){let P=[...h.modules,"|",...h.broken,h.car.cells,h.car.steam,"|",...Zt.map(be=>h.carry[be])].join(),H=fe("gear");if(P!==bt){if(bt=P,H.replaceChildren(),h.load){let be=document.createElement("div");be.className="haul",be.append(...Zt.filter(ue=>h.carry[ue]).map(ue=>Ce(ue,h.carry[ue]))),H.append(be)}for(let be of h.broken){let ue=document.createElement("div");ue.className="harm",Xe(ue,"b",yn(be).name),Xe(ue,"span","\u53D7\u640D\uFF0C\u56DE\u5DE5\u4F5C\u53F0\u4FEE"),H.append(ue)}h.modules.size&&Ai.trade&&Xe(H,"p",[...h.modules].map(be=>be==="cannon"&&h.car.cells?`${yn(be).name} ${h.car.cells}\uFF0F${L.cannon.full}`:yn(be).name).join("\u3001"))}}let Yn=()=>Math.round(Math.hypot(h.world.gate.x-h.car.x,h.world.gate.z-h.car.z));function el(){let P=h.car,H=h.threat(),be=!!H?.near&&!P.net&&h.slots>0&&P.overheated<=0,ue=h.orbAim()?.grade==="perfect",He=(mt,St,qt)=>fe(mt).classList.toggle(St,qt);He("t-net","now",be||ue),He("t-net","off",P.overheated>0||h.slots<=0&&!h.orb),He("t-dash","off",P.thrust<1),He("t-dash","now",P.charged>0),He("t-low","held",P.crouch),He("t-fire","off",P.energy<L.gun.energy),He("t-fire","now",P.cells>=L.cannon.full),fe("t-net-text").textContent=h.orb?"\u653E\u958B\u5C04\u56DE":h.gust?"\u6309\u4F4F":"\u63A5\u62DB",fe("t-shop").hidden=!h.safe||!Ai.trade}function xa(){let P=h.car;ut("b-hp",P.hp/L.car.hp),ut("b-en",P.energy/100),ut("b-th",P.thrust/L.car.dashCharges),ut("b-he",P.overheated>0?1:P.heat/100),fe("k-dash").classList.toggle("lit",P.charged>0),fe("b-en").classList.toggle("over",P.overload>0),fe("row-he").classList.toggle("hot",P.heat>65||P.overheated>0),fe("left").textContent=h.heist?h.heist.task:h.raid.on?`\u9818\u5730\u5B58\u8457 ${Zt.reduce((ge,vt)=>ge+h.store[vt],0)} \u4EFD\u6750\u6599`:h.gateOpen?`\u77F3\u9580\u958B\u4E86\uFF0C\u8DDF\u8457\u71C8\u7C60\u8D70\uFF0C${Yn()} \u516C\u5C3A`:h.modules.has("core")?`\u5230\u77F3\u9580\u524D\u6253\u6557\u5927\u5DEB\u5E2B\uFF0C${Yn()} \u516C\u5C3A`:h.branches>=vr?"\u76EE\u6A19\uFF1A\u56DE\u9818\u5730\u505A\u7834\u5492\u6838\u5FC3":`\u76EE\u6A19\uFF1A\u7834\u5492\u6838\u5FC3\uFF0C\u5206\u652F ${h.branches}\uFF0F${vr}`,pn(),Ge();{let ge=h.heist;ge&&ge.state==="set"&&ge.near&&ge.locked&&!P.crouch&&Ae("locked",!0,"\u6709\u4EBA\u5728\u6253\u4F60\uFF0C\u7BB1\u5B50\u9396\u4F4F\u4E86\uFF0C\u5148\u7529\u6389\u4ED6")}fe("k-e").hidden=!h.safe||!Ai.trade,fe("k-dash").classList.toggle("off",P.thrust<1),fe("k-net").classList.toggle("off",P.overheated>0||h.slots<=0&&!h.orb),fe("hide").textContent=h.raid.state==="omen"&&h.safe?"\u4ED6\u5011\u5FEB\u5230\u4E86\u3002\u6309 E \u9084\u80FD\u7528\u5DE5\u4F5C\u53F0\uFF0C\u82B1\u6389\u7684\u6750\u6599\u5C31\u6436\u4E0D\u8D70":h.raid.state==="fight"&&h.inHome?"\u9818\u5730\u6B63\u88AB\u653B\u64CA\uFF0C\u85CF\u4E0D\u4F4F\u4F60\uFF0C\u4E5F\u4E0D\u80FD\u4FEE\u8ECA":"",fe("hide").textContent=n(fe("hide").textContent),fe("hide").hidden=!fe("hide").textContent,s&&el();let H=0,be=h.orbAim(),ue=h.threat(),He=fe("warn"),mt="#ffd24a",St=(ge,vt,hn,gn=!1)=>{He.hidden=!1,He.classList.toggle("now",gn),He.style.setProperty("--c",hn),fe("warn-sign").textContent=ge,fe("warn-text").textContent=n(vt),fe("warn-text").hidden=!vt,He.classList.toggle("busy",h.slots<=0&&!be&&!h.gust||P.overheated>0)},qt=(ge,vt)=>Yh.includes(ge)?"":vt;if(be){let ge=be.grade==="perfect";ge&&!ye&&Hd(),ye=ge,St("\u8F49",ot.learned?"":ge?"\u73FE\u5728\u653E\u958B":"\u7E5E\u5230\u91D1\u8272\u518D\u653E\u958B",ge?mt:"#ff8a3c",ge)}else if(h.gust)ye=!1,H=h.gust.held/h.windHold,St("\u98A8",qt("wind","\u7E7C\u7E8C\u6309\u4F4F"),"#35d67a",!0);else if(ue){let ge=jt[ue.el];ue.el==="stone"&&ue.near&&!Re&&Hd(),Re=ue.el==="stone"&&ue.near,ye=!1,h.slots<=0||P.overheated>0?St(ge.sign,"",ga(ge.color)):ue.near&&!P.net?St(ge.sign,qt(ue.el,ue.el==="fire"||ue.el==="wind"?"\u73FE\u5728\u6309\u4F4F\u53F3\u9375":"\u73FE\u5728\u6309\u53F3\u9375"),mt,!0):St(ge.sign,qt(ue.el,ge.tip),ga(ge.color))}else He.hidden=!0,ye=!1;fe("warn-bar").style.transform=`scaleX(${Math.min(1,H)})`;{let ge=!He.hidden&&!!fe("warn-text").textContent;fe("say").classList.toggle("wait",ge),ge&&ct()}fe("acts").classList.toggle("known",!!ot.learned),Se();for(let ge of h.mages){let vt=D.get(ge.id),hn=Math.hypot(ge.x-P.x,ge.z-P.z),gn=ge.state!=="dead"&&ge.state!=="hidden"&&hn<60&&(h.spots(ge.x,ge.z)||ge.point||ge.raid&&hn<46||h.senses(ge))?p.project(ge.x,ke(ge.x,ge.z)+4.5,ge.z):null;if(!gn){vt&&(vt.hidden=!0);continue}vt||(vt=document.createElement("div"),vt.innerHTML='<span></span><i><u></u></i><em></em><i class="cast"><u></u></i>',vt.style.setProperty("--c",ga(jt[ge.el].color)),vt.children[0].textContent=jt[ge.el].sign,D.set(ge.id,vt),fe("tags").append(vt)),vt.hidden=!1,vt.style.transform=`translate(${gn.x}px,${gn.y>0&&Math.abs(gn.x-t.clientWidth/2)<220?Math.max(s?64:118,gn.y):gn.y}px) translate(-50%,-100%)`,vt.querySelector("u").style.transform=`scaleX(${ge.hp/(ge.raid?.full??(ge.level>1?L.shield.hp:L.mage.hp))})`;let z=ge.raid?.sack.length?`\u625B\u8457 ${ge.raid.sack.length} \u4EFD`:ge.raid?.grab?`\u642C ${Math.round(ge.raid.grab/L.raid.grab*100)}%`:ge.state!=="alert"&&ge.state!=="stun"&&ge.sense>.02?`\u5BDF\u89BA ${Math.round(ge.sense*100)}%`:"";vt.children[2].textContent=z;{let Z=vt.children[3],ie=ge.state==="alert"&&ge.cast>0;if(Z.hidden=!ie,ie){let j=L.spells[ge.el].windup;Z.children[0].style.transform=`scaleX(${Math.min(1,ge.cast/j)})`,Z.classList.toggle("now",ge.el==="bolt"&&ge.cast>j-.5)}}}for(let[ge,vt]of D)h.mages.some(hn=>hn.id===ge)||(vt.remove(),D.delete(ge));for(let ge of h.world.pickups){let vt=de.get(ge),hn=!ge.taken&&Math.hypot(ge.x-P.x,ge.z-P.z)<17,gn=hn?p.project(ge.x,ke(ge.x,ge.z)+2.6,ge.z):null;if(!gn){vt&&(vt.remove(),de.delete(ge));continue}vt||(vt=document.createElement("p"),vt.style.color=ge.kind==="repair"?"#ff9a7a":ge.kind==="cell"?"#9ff4ff":ga(Ri(ge.kind)),de.set(ge,vt),fe("tags").append(vt)),vt.textContent=ge.kind==="repair"?P.hp>=L.car.hp?"\u4FEE\u7406\u5305\uFF0C\u8ECA\u9AD4\u5DF2\u6EFF":"\u4FEE\u7406\u5305":ge.kind==="cell"?P.energy>=L.energy.max?"\u96FB\u6C60\uFF0C\u80FD\u91CF\u5DF2\u6EFF":"\u96FB\u6C60":`${Ci[ge.kind]} ${ge.n??1}`,vt.style.transform=`translate(${gn.x}px,${gn.y}px) translate(-50%,-100%)`}for(let[ge,vt]of de)h.world.pickups.includes(ge)||(vt.remove(),de.delete(ge));{let ge=ef(h);tf(Q,R.width,h,p.yaw,ge,s),fe("goal").textContent=ge?.text??"",ge&&(fe("goal").style.color=ge.color==="#ff5a32"?"#ff8a66":ge.color)}fe("cross").classList.toggle("off",!h.inArc(P.aim)&&!P.net&&!h.orb);{let ge=p.cursor;s&&(ge=y&&p.project(y.x,ke(y.x,y.z)+1.8,y.z)),fe("cross").hidden=!ge,ge&&(fe("cross").style.transform=`translate(${ge.x}px,${ge.y}px)`)}}let ba=performance.now(),xr=0,va=!1,Ji=()=>{if(performance.now()<Ue)return .3;let P=h.car,H=h.stats;ot.done??=[];for(let[ue,He]of[["stone",H.smash],["wind",H.wind]])He>0&&!ot.done.includes(ue)&&(ot.done.push(ue),ri());if(!ot.learned&&h.orb)return .55;if(s&&h.orb)return .75;let be=h.threat();return!be?.near||P.net||h.slots<=0||P.overheated>0?1:be.el==="fire"&&!ot.learned?.12:(be.el==="stone"||be.el==="wind")&&!ot.done.includes(be.el)?.2:1};function br(P,H,be=P){let ue=performance.now();if(x==="play"||H){let hn=H??Ie(P);for(xr+=P*(H?1:Ji());xr>=1/60;xr-=1/60)h.step(1/60,hn),hn.dash=!1}let He=performance.now(),mt=h.events;h.events=[],p.play(mt,h),gM&&(p.shake=0),p.draw(h,P);let St=performance.now();Hh(mt),(x==="play"||mt.length)&&Y.step(mt,x==="play"?P:0,x==="play"?be:0),Ye(mt),x!=="title"&&xa();let qt=h.car,ge=x==="play"?1:0,vt=h.hunter.here?Math.max(0,1-Math.hypot(h.hunter.x-qt.x,h.hunter.z-qt.z)/45):0;if(ge&&vt>0&&(et-=P)<=0&&(et=1.15-vt*.65,Hm()),pa("dread",ge*h.hunter.dread*1.6),pa("wind",.05+.12*h.hunter.dread),pa("engine",ge*(.12+Math.hypot(qt.vx,qt.vz)*.029)),pa("net",ge*(qt.net?.25+qt.heat*.004:0)),pa("storm",ge*(h.shots.some(hn=>hn.kind==="wind")?.5:0)),te.on){let hn=p.renderer.info,gn=performance.memory?.usedJSHeapSize??0;te.work({sim:He-ue,draw:St-He,ui:performance.now()-St,programs:hn.programs?.length??0,textures:hn.memory.textures,models:hn.memory.geometries,heap:gn,evs:mt,quality:I}),I=!1}}function ya(P){if(requestAnimationFrame(ya),va)return;let H=(P-ba)/1e3;ba=P,br(Math.min(.05,H),void 0,H),te.frame(H*1e3,x==="play",()=>`${p.real?"\u5BEB\u5BE6\u7248":"\u50CF\u7D20\u7248"}\uFF0C\u756B\u8CEA${ot.quality===void 0?"\u81EA\u52D5\uFF0C\u73FE\u5728\u662F":"\u56FA\u5B9A"}${t0[N()].name}\uFF0C${p.renderer.domElement.width}\xD7${p.renderer.domElement.height}\uFF0C${ne}`),x==="play"&&ot.quality===void 0&&H<.5&&T.push(H*1e3)!==null&&X()}addEventListener("resize",()=>{let P=i;r(),i!==P&&(g.reset(),k()),X()}),X(),Y.start(h,J()),fe("load").hidden=!0,oe("title"),s||fe("go").focus(),Object.assign(window,{__game:{get sim(){return h},get view(){return p},setStyle:E,tick:br,show:oe,log:Y,pad:g,get touch(){return s},get turned(){return e},get tall(){return i},stop(){va=!0},idle:ru,dirX:st,dirZ:rt,RADIUS:$e}}),requestAnimationFrame(P=>{ba=P,ya(P)})}requestAnimationFrame(()=>setTimeout(()=>{try{xM()}catch(s){fe("load").textContent="\u9019\u500B\u700F\u89BD\u5668\u6253\u4E0D\u958B 3D \u756B\u9762\uFF0C\u8ACB\u63DB\u6700\u65B0\u7248 Chrome \u6216 Safari\uFF0C\u4E26\u78BA\u8A8D\u6709\u958B\u555F\u786C\u9AD4\u52A0\u901F\u3002",console.error(s)}},30));
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
