var N={car:{hp:100,radius:1.7,speed:12.6,reverse:7.2,crouchSpeed:5.4,boostSpeed:18,accel:2.6,brake:5,turn:2.3,steer:7,slope:.75,dashSpeed:37.2,dashTime:.28,dashCooldown:.34,dashCharges:3,dashRefill:3},gun:{arc:Math.PI/3,damage:4,rate:7,speed:60,range:38,energy:3.5,overloadTime:5,overloadMult:2.2},noise:{gun:24,dash:17,drive:.958,quiet:6.85},energy:{max:100,trickle:3,trickleCap:40,batteryTrickle:7,batteryCap:65,delay:1.2,lightning:90,cell:25,hide:17,hideBattery:26,hideDelay:.6},net:{range:7,halfAngle:1,drive:.5,busy:.9,timing:.45,heatOpen:9,heatFire:21,cool:26,overheatTime:3,orbitRadius:5,spin:3.7,gold:.55,assist:.35,homing:2.4,damage:45,perTurn:25,maxTurns:2,perfectMult:1.5,throwSpeed:30},counter:{energy:{fire:30,water:30,stone:35,wind:40,bolt:50},time:12,damage:80,stun:1.6,stir:6},stone:{heat:32,early:.6},hammer:{active:.3,shards:7,shardDamage:14},wind:{reach:7,pin:5,hold:1.2,drive:.3,armorHold:.6,boostTime:5,keep:1},stealth:{sight:27,halfAngle:1,near:5,crouch:.5,fern:.15,loseAfter:4,searchTime:11,ambushRange:18,ambushDamage:25,backstab:70,back:Math.PI*.75,backStun:1.8,ambushStun:.6,alarm:16,scan:30},disguise:{time:1.2,sight:.4,spot:6},paint:[.8,1,.9],vision:{around:19,lamp:34,halfAngle:.5,crouch:13},stir:{shot:1,dash:3,spotted:9,kill:7,quietKill:2,loot:6,delay:3,calm:1.35,calmHidden:3.4},ram:{reach:2.5,damage:40,stun:.8,push:17,self:8,stir:30,keep:.12,bossSelf:14,bossReach:3.4},carry:{max:10,rattle:.2,noise:.06,dash:.12,gap:.75,dense:.4,spot:.3,sight:.02},home:{dock:.5},raid:{on:!1,loud:50,omen:12,far:38,gap:16,warn:4,rest:2,trip:30,waves:[{hp:40,chief:90,every:!1,groups:[["fight","fight","loot"],["fight","fight","loot"],["chief","loot"]]},{hp:50,chief:110,every:!0,groups:[["fight","fight","loot"],["chief","fight","loot"],["chief","fight","loot","loot"]]},{hp:50,chief:120,every:!0,groups:[["chief","fight","loot","loot"],["chief","fight","fight","loot"],["chief","chief","fight","loot","loot"]]}],march:4.8,haul:3.84,flee:6,grab:6,share:.25,most:3,cap:.5,fall:.3,sight:30,give:.9},shield:{hp:130,stun:2.4,through:.75,stir:10,rest:.8,drop:2},veil:{spot:1.6},decoy:{time:7,wait:14,touch:4},steam:{radius:10,time:9,near:3.5},cannon:{full:3,damage:130,radius:1.3,speed:42},twin:{reach:6,heat:25},silent:{stir:.1,noise:.3},jump:{extra:.4,high:4.2},boss:{hp:460,gate:17,omen:4,stun:4,half:.7,guard:60},hunter:{omen:9,enter:46,walk:6.6,run:8.64,sight:30,halfAngle:.95,near:8,spot:4.5,ears:2,patience:24,hunch:.3,keep:9,rest:3,fuse:1.25,blast:4.2,blastDamage:20,wreck:12,shoveRange:5,shoveDamage:18,gunPower:4.5,reflectPower:70,perfectPower:100,stun:3,immune:6,fight:!0,point:!0,ward:!0,wake:!0,aside:17,lane:.9,grace:25},mage:{hp:100,walk:1.8,run:4.32,keepMin:11,keepMax:19,interrupt:40,stun:1.5,mercy:35},chase:{run:9.36,cast:27,cut:1.1,flank:9,guess:1,miss:.5,sight:56,fooled:1.2,search:4.32,roam:14,leash:62,back:4.08},spells:{fire:{windup:1.2,rest:2.2,speed:13,radius:.6,damage:18},water:{windup:1.1,rest:2,speed:12,radius:.7,damage:9},stone:{windup:1.5,rest:2.8,speed:11,radius:1.25,damage:28},wind:{windup:1.7,rest:5,speed:5.5,radius:2.4,damage:13},bolt:{windup:1.6,rest:2.6,speed:0,radius:1.5,damage:22}}},Jt={fire:{sign:"\u706B",name:"\u706B\u7403",color:16726556,tip:"\u6309\u4F4F\u53F3\u9375\u63A5\u4F4F\uFF0C\u7E5E\u5230\u91D1\u8272\u90A3\u6BB5\u6642\u653E\u958B"},water:{sign:"\u6C34",name:"\u6C34\u7403",color:3116543,tip:"\u6309\u4F4F\u53F3\u9375\u5438\u8D70"},stone:{sign:"\u77F3",name:"\u6EFE\u77F3",color:14721068,tip:"\u7B49\u5708\u5708\u7E2E\u5230\u77F3\u982D\u4E0A\uFF0C\u8B8A\u91D1\u8272\u518D\u6309\u53F3\u9375"},wind:{sign:"\u98A8",name:"\u9F8D\u6372\u98A8",color:3528314,tip:"\u9760\u8FD1\u6642\u6309\u4F4F\u53F3\u9375\u6293\u4F4F\uFF0C\u6490\u5230\u6253\u6563"},bolt:{sign:"\u96F7",name:"\u9583\u96FB",color:11824127,tip:"\u9762\u5411\u5B83\u6309\u4F4F\u53F3\u9375\u63A5\u4E0B"}};var bm=["fire","water","stone","wind","bolt"],qt=[...bm,"rune"],Wi={fire:"\u706B\u6676",water:"\u51DD\u6C34\u73E0",stone:"\u5CA9\u6838",wind:"\u98A8\u7FBD",bolt:"\u96F7\u7DDA\u5708",rune:"\u53E4\u7B26\u77F3"},Ti=s=>s==="rune"?15983536:Jt[s].color,xd=s=>s==="rune"?"\u7B26":Jt[s].sign,di=[{name:"\u96B1\u853D",note:"\u8EB2\u5F97\u66F4\u4E45\u3001\u66F4\u4E3B\u52D5",nodes:[{id:"radar",name:"\u5075\u6E2C\u96F7\u9054",brief:"\u5C0F\u5730\u5716\u6A19\u51FA\u6240\u6709\u9B54\u6CD5\u5E2B",text:"\u5C0F\u5730\u5716\u6A19\u51FA\u5168\u90E8\u7684\u9B54\u6CD5\u5E2B\uFF0C\u8EB2\u5728\u6697\u8655\u7684\u4E5F\u770B\u5F97\u5230\u3002\u9060\u7684\u5728\u908A\u7DE3\u6709\u5C0F\u9EDE\uFF0C\u5148\u770B\u6E05\u695A\u518D\u6C7A\u5B9A\u7E5E\u6216\u6253",cost:{bolt:1}},{id:"veil",name:"\u884C\u9032\u8FF7\u5F69",brief:"\u58D3\u4F4E\u6162\u6162\u958B\uFF0C\u8FF7\u5F69\u4E0D\u6703\u95DC",text:"\u58D3\u4F4E\u6162\u6162\u958B\uFF0C\u8FF7\u5F69\u4E5F\u4E0D\u6703\u95DC\uFF0C\u53EF\u4EE5\u96B1\u5F62\u7E5E\u5230\u80CC\u5F8C",cost:{water:2}},{id:"decoy",name:"\u6B98\u5F71\u8A98\u990C",brief:"\u88AB\u8FFD\u6642\u885D\u523A\u6703\u7559\u4E0B\u5047\u8ECA",text:"\u88AB\u8FFD\u7684\u6642\u5019\u885D\u523A\uFF0C\u539F\u5730\u6703\u7559\u4E0B\u4E00\u53F0\u6B98\u5F71\u5047\u8ECA\uFF0C\u5927\u5DEB\u5E2B\u548C\u9B54\u6CD5\u5E2B\u90FD\u5148\u53BB\u6253\u5B83",cost:{water:1,fire:1,rune:1}}]},{name:"\u63A5\u62DB",note:"\u628A\u9B54\u6CD5\u8B8A\u6210\u4F60\u7684\u6B66\u5668",nodes:[{id:"hammer",name:"\u788E\u77F3\u939A",brief:"\u6253\u788E\u6EFE\u77F3\u6703\u53CD\u64CA",text:"\u7528\u53F3\u9375\u6253\u788E\u6EFE\u77F3\u6642\uFF0C\u788E\u7247\u6703\u5C04\u5411\u6E96\u661F\uFF0C\u7DB2\u5B50\u4E5F\u4E0D\u6703\u8B8A\u71B1",cost:{stone:1}},{id:"boiler",name:"\u84B8\u6C23\u934B\u7210",brief:"\u63A5\u5230\u6C34\u7403\uFF0C\u653E\u958B\u53F3\u9375\u5674\u9727",text:"\u63A5\u4F4F\u6C34\u7403\u716E\u6210\u84B8\u6C23\uFF0C\u653E\u958B\u53F3\u9375\u5674\u51FA\u4E00\u5927\u7247\u767D\u9727\uFF0C\u5DEB\u5E2B\u770B\u4E0D\u5230\u4F60\uFF0C\u9023\u5927\u5DEB\u5E2B\u4E5F\u6703\u8DDF\u4E1F",cost:{water:1,fire:1}},{id:"twin",name:"\u96D9\u91CD\u7DB2",brief:"\u4E00\u6B21\u63A5\u5169\u62DB",text:"\u4E00\u6B21\u63A5\u5169\u62DB\uFF0C\u9023\u5927\u5DEB\u5E2B\u7684\u7D05\u5708\u4E5F\u63A5\u5F97\u4F4F",cost:{stone:1,wind:1,rune:1}}]},{name:"\u706B\u529B",note:"\u66F4\u5FEB\u6253\u5012\uFF0C\u4F46\u6BD4\u8F03\u5435",nodes:[{id:"battery",name:"\u84C4\u96FB\u7D44",brief:"\u80FD\u91CF\u81EA\u5DF1\u6062\u5FA9\u66F4\u591A",text:"\u80FD\u91CF\u81EA\u5DF1\u6062\u5FA9\u5F97\u66F4\u5FEB\uFF0C\u4E5F\u80FD\u6062\u5FA9\u5230\u66F4\u9AD8",cost:{fire:1}},{id:"coil",name:"\u96C6\u96FB\u5854",brief:"\u63A5\u9583\u96FB\u80FD\u91CF\u88DC\u6EFF",text:"\u7528\u53F3\u9375\u63A5\u4E0B\u9583\u96FB\u6642\u4E0D\u53D7\u50B7\uFF0C\u80FD\u91CF\u5E7E\u4E4E\u88DC\u6EFF\uFF0C\u6A5F\u69CD\u77ED\u66AB\u8D85\u8F09",cost:{bolt:2}},{id:"cannon",name:"\u84C4\u80FD\u7832",brief:"\u63A5\u6EFF\u4E09\u62DB\uFF0C\u5DE6\u9375\u5C04\u91CD\u7832",text:"\u6BCF\u63A5\u4E00\u62DB\u5B58\u4E00\u683C\uFF0C\u5B58\u6EFF\u4E09\u683C\uFF0C\u4E0B\u4E00\u6B21\u6309\u5DE6\u9375\u5C31\u662F\u4E00\u767C\u91CD\u7832\u3002\u6253\u5F97\u7834\u8B77\u76FE\uFF0C\u4E00\u767C\u5C31\u8B93\u5927\u5DEB\u5E2B\u505C\u4F4F",cost:{fire:1,bolt:1,rune:1}}]},{name:"\u6A5F\u52D5",note:"\u9003\u5F97\u6389\uFF0C\u4E5F\u7E5E\u5F97\u904E\u53BB",nodes:[{id:"armor",name:"\u5F37\u5316\u88DD\u7532",brief:"\u9F8D\u6372\u98A8\u4E00\u534A\u6642\u9593\u6253\u6563",text:"\u53F3\u9375\u6293\u4F4F\u9F8D\u6372\u98A8\u5F8C\uFF0C\u4E00\u534A\u6642\u9593\u5C31\u80FD\u6253\u6563\uFF0C\u9084\u6709\u4E00\u9663\u9806\u98A8\u52A0\u901F",cost:{wind:1}},{id:"silent",name:"\u975C\u97F3\u63A8\u9032",brief:"\u885D\u523A\u5E7E\u4E4E\u6C92\u6709\u52D5\u975C",text:"\u885D\u523A\u5E7E\u4E4E\u4E0D\u589E\u52A0\u52D5\u975C\uFF0C\u9760\u8FD1\u6642\u4E5F\u6562\u7528",cost:{wind:1,water:1}},{id:"jump",name:"\u8DF3\u8E8D\u817F",brief:"\u885D\u523A\u80FD\u8DF3\u904E\u5927\u77F3\u548C\u6A39",text:"\u885D\u523A\u6642\u80FD\u8DF3\u904E\u5927\u77F3\u3001\u8001\u6A39\u548C\u65B7\u7246\uFF0C\u76F4\u7DDA\u7529\u958B\u8FFD\u5175",cost:{wind:1,stone:1,rune:1}}]}],Ds={id:"core",name:"\u7834\u5492\u6838\u5FC3",brief:"\u5927\u5DEB\u5E2B\u66AB\u505C\u6642\u6253\u5F97\u50B7\u4ED6",text:"\u6C92\u6709\u5B83\uFF0C\u5927\u5DEB\u5E2B\u6253\u4E0D\u6B7B\u3002\u505A\u597D\u4E4B\u5F8C\u958B\u5230\u77F3\u9580\u524D\uFF0C\u4ED6\u6703\u89AA\u81EA\u5B88\u9580\u3002\u5148\u6253\u5230\u4ED6\u505C\u4F4F\uFF0C\u518D\u8D81\u4ED6\u505C\u4F4F\u6642\u6253\uFF0C\u624D\u6703\u6263\u8840",cost:{fire:1,water:1,stone:1,wind:1,bolt:1,rune:1}},hr=2,la=[...di.flatMap(s=>s.nodes),Ds],qn=s=>la.find(e=>e.id===s),Ho=s=>{let e=di.find(n=>n.nodes.some(i=>i.id===s))?.nodes??[],t=e.findIndex(n=>n.id===s);return t>0?e[t-1]:null},Ns=()=>({fire:0,water:0,stone:0,wind:0,bolt:0,rune:0});function fn(s){return()=>{s=s+1831565813|0;let e=Math.imul(s^s>>>15,1|s);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var Wo=(s,e)=>{let t=Math.imul(s,374761393)+Math.imul(e,668265263);return t=Math.imul(t^t>>>13,1274126177),((t^t>>>16)>>>0)/4294967296};function It(s,e){let t=Math.floor(s),n=Math.floor(e),i=s-t,r=e-n,a=i*i*(3-2*i),o=r*r*(3-2*r),l=Wo(t,n),c=Wo(t+1,n),h=Wo(t,n+1),f=Wo(t+1,n+1);return l+(c-l)*a+(h-l)*o+(l-c-h+f)*a*o}var Th={x:0,z:0},We=(s,e)=>{s+=Th.x,e+=Th.z;let t=It(s*.03+9,e*.03)*5;return 1.9*Math.sin(s*.115+e*.06+t)+1.25*Math.sin(e*.19-s*.09+t*.7)+.42*Math.sin(s*.36+e*.27+t)+.13*Math.sin(e*.85+s*.35)+It(s*.4,e*.4)*.35},$e=114,Ne={x:0,z:96,r:7.5},Xi={x:0,z:98},ps=(s,e)=>{let t=Math.hypot(s-Ne.x,e-Ne.z);return t<78?0:t<133?1:2},bd=1.7,ym=(s,e,t,n)=>{let i=n[0]-t[0],r=n[1]-t[1],a=Math.max(0,Math.min(1,((s-t[0])*i+(e-t[1])*r)/(i*i+r*r||1)));return Math.hypot(s-t[0]-i*a,e-t[1]-r*a)},yd=(s,e,t)=>{let n=1e9;for(let i of s)for(let r=1;r<i.length;r++)n=Math.min(n,ym(e,t,i[r-1],i[r]));return n},qo=s=>s.kind!=="low"&&s.kind!=="log";function _m(s){let e=$e*2+1,t=new Uint8Array(e*e),n=new Uint8Array(e*e),i=(a,o)=>(o+$e)*e+a+$e;for(let a of s)if(qo(a)){let o=a.r+bd;for(let l=Math.ceil(a.z-o);l<=a.z+o;l++)for(let c=Math.ceil(a.x-o);c<=a.x+o;c++)Math.abs(c)<=$e&&Math.abs(l)<=$e&&Math.hypot(c-a.x,l-a.z)<o&&(t[i(c,l)]=1)}let r=[[Xi.x,Xi.z]];for(n[i(Xi.x,Xi.z)]=1;r.length;){let[a,o]=r.pop();for(let[l,c]of[[1,0],[-1,0],[0,1],[0,-1]]){let h=a+l,f=o+c;Math.hypot(h,f)>$e-2||n[i(h,f)]||t[i(h,f)]||(n[i(h,f)]=1,r.push([h,f]))}}return(a,o)=>{for(let l=-2;l<=2;l++)for(let c=-2;c<=2;c++){let h=Math.round(a)+c,f=Math.round(o)+l;if(Math.abs(h)<=$e&&Math.abs(f)<=$e&&n[i(h,f)])return!0}return!1}}function vd(s){let e=S=>S[Math.floor(s()*S.length)],t=S=>{for(let L=S.length-1;L>0;L--){let D=Math.floor(s()*(L+1));[S[L],S[D]]=[S[D],S[L]]}return S},n=[],i=[],r=[],a=[],o=[],l=(s()-.5)*1.7,c={x:Math.sin(l)*($e-2),z:-Math.cos(l)*($e-2)};for(let[S,L,D,W,j]of[[0,3,34,72,9],[1,4,84,128,11],[2,3,138,184,13]])for(let te=0,_e=0;te<L&&_e<900;_e++){let Y=(s()-.5)*Math.PI,pe=D+s()*(W-D),O=Ne.x+Math.sin(Y)*pe,Z=Ne.z-Math.cos(Y)*pe;Math.hypot(O,Z)<$e-21&&a.every(J=>Math.hypot(J.x-O,J.z-Z)>37)&&Math.hypot(O-c.x,Z-c.z)>26&&(a.push({x:O,z:Z,r:j,band:S}),te++)}let h=[{x:Ne.x,z:Ne.z-12},...a],f=(S,L)=>{let D=L.x-S.x,W=L.z-S.z,j=Math.hypot(D,W),te=Math.max(3,Math.round(j/9)),_e=(s()-.5)*.36*j,Y=(s()-.5)*7,pe=[];for(let O=0;O<=te;O++){let Z=O/te,J=Math.sin(Z*Math.PI)*_e+Math.sin(Z*Math.PI*2)*Y,ie=S.x+D*Z-W/j*J,ce=S.z+W*Z+D/j*J,ue=Math.hypot(ie,ce),ye=Math.max($e-11,O===te?999:0);ue>ye&&(ie*=ye/ue,ce*=ye/ue),pe.push([ie,ce])}return o.push(pe),pe};o.push([[Ne.x,Ne.z],[Ne.x,Ne.z-12]]);let u=(S,L)=>Math.hypot(h[S].x-h[L].x,h[S].z-h[L].z),d=new Set,p=(S,L)=>(d.add(`${Math.min(S,L)},${Math.max(S,L)}`),f(h[S],h[L])),x=[];for(let S=1;S<h.length;S++){let L=0;for(let D=1;D<S;D++)u(S,D)<u(S,L)&&(L=D);x.push({p:p(L,S),band:a[S-1].band})}let m=[];for(let S=0;S<h.length;S++)for(let L=S+1;L<h.length;L++)!d.has(`${S},${L}`)&&u(S,L)<75&&m.push([S,L]);m.sort((S,L)=>u(...S)-u(...L));for(let[S,L]of m.slice(0,4))p(S,L);let g=a.reduce((S,L)=>Math.hypot(L.x-c.x,L.z-c.z)<Math.hypot(S.x-c.x,S.z-c.z)?L:S);f(g,c).push([c.x*1.13,c.z*1.13]);let b=(S,L)=>yd(o,S,L),M=["fire","stone","water","wind","bolt"],_=[t(["fire","stone","water",e(M.slice(0,3))]),t([...M,"wind","bolt"]),t([...M,e(M),e(M)])],T=[t([[1],[1],[1,1]]),t([[2],[1,1],[2,1],[1,1]]),t([[2,1],[2,1,1],[2,2]])];a.forEach((S,L)=>{let D=a.findIndex(_e=>_e.band===S.band),W=T[S.band][L-D]??[1],j=s()*6.28,te=S.band>0&&W.length>1&&W[1]===1&&s()<.4;W.forEach((_e,Y)=>{let pe=j+Y/W.length*6.28,O=S.r*(.3+s()*.25);r.push({el:_[S.band].pop(),x:S.x+Math.cos(pe)*O,z:S.z+Math.sin(pe)*O,face:s()*6.28,group:L+1,level:_e,...te&&Y===1?{ambush:13}:{}})})});let w=(S,L,D,W,j,te=s()*6.28)=>{n.push({kind:S,x:L,z:D,r:W,h:j,rot:te,id:n.length})},v=Math.round($e*1.66);for(let S=0;S<v;S++){let L=S/v*Math.PI*2,D=$e+1+s()*2.5,W=Math.cos(L)*D,j=Math.sin(L)*D;Math.hypot(W-c.x*1.05,j-c.z*1.05)>7&&w("cliff",W,j,3+s()*.9,7+s()*7)}let y=(S,L,D)=>a.every(W=>Math.hypot(S-W.x,L-W.z)>W.r+D)&&Math.hypot(S-Ne.x,L-Ne.z)>Ne.r+7+D,C=x.filter(S=>S.band===1).sort((S,L)=>L.p.length-S.p.length)[0]?.p??[];for(let S=1;S<C.length;S++)for(let L of[0,1/3,2/3])for(let D of[-1,1]){let[W,j]=C[S-1],[te,_e]=C[S],Y=Math.hypot(te-W,_e-j),pe=D*(8+s()),O=2.5+s()*.5,Z=W+(te-W)*L-(_e-j)/Y*pe,J=j+(_e-j)*L+(te-W)/Y*pe;b(Z,J)>O+4.4&&y(Z,J,O)&&Math.hypot(Z,J)<$e-6&&w("cliff",Z,J,O,6+s()*4)}let I=(S,L,D)=>w("rock",S,L,D*1.35,D*1.35*1.75),U=(S,L,D=1.1)=>w("low",S,L,D,1.15),G=(S,L,D)=>{for(let W=-2;W<=2;W++)w("log",S+Math.cos(D)*W*1.2,L-Math.sin(D)*W*1.2,.75,1.1,D)},k=(S,L,D,W)=>{for(let j=0;j<W;j++){let te=j-(W-1)/2;w("wall",S+Math.cos(D)*te*1.3,L-Math.sin(D)*te*1.3,.85,2.6+s()*1.8,D)}},X=(S,L,D,W=3.4,j=5)=>Math.hypot(S,L)<$e-6-D&&b(S,L)>D+W&&r.every(te=>Math.hypot(S-te.x,L-te.z)>D+3)&&n.every(te=>Math.hypot(S-te.x,L-te.z)>te.r+D+j);for(let S of a){let L=(D,W,j)=>{for(let te=0,_e=0;te<D&&_e<80;_e++){let Y=s()*6.28,pe=S.r*(.55+s()*.55),O=S.x+Math.cos(Y)*pe,Z=S.z+Math.sin(Y)*pe;X(O,Z,W)&&(j(O,Z,Y),te++)}};L(2,2.8,(D,W)=>I(D,W,1.7+s()*.4)),S.band>0&&L(1,3.2,(D,W,j)=>k(D,W,-j+Math.PI/2,4+Math.floor(s()*2))),L(1,2.6,(D,W,j)=>G(D,W,-j+1.2+s()*.7)),L(2,1.5,(D,W)=>U(D,W,1.2+s()*.4));for(let D=0,W=0;D<2&&W<60;W++){let j=s()*6.28,te=S.r*(.8+s()*.5),_e=S.x+Math.cos(j)*te,Y=S.z+Math.sin(j)*te;Math.hypot(_e,Y)<$e-6&&i.every(pe=>Math.hypot(pe.x-_e,pe.z-Y)>8)&&n.every(pe=>!qo(pe)||Math.hypot(pe.x-_e,pe.z-Y)>pe.r+2)&&(i.push({x:_e,z:Y,r:3.2}),D++)}}let $=[];for(let S=0,L=0;S<6&&L<400;L++){let D=e(e(o)),W=D[0]+(s()-.5)*5,j=D[1]+(s()-.5)*5;Math.hypot(W,j)<$e-8&&Math.hypot(W-Ne.x,j-Ne.z)>90&&$.every(te=>Math.hypot(te.x-W,te.z-j)>28)&&r.every(te=>Math.hypot(te.x-W,te.z-j)>9)&&n.every(te=>Math.hypot(te.x-W,te.z-j)>te.r+2.5)&&($.push({kind:S%2?"cell":"repair",x:W,z:j}),S++)}let A=(S,L,D)=>{for(let W=0,j=0;W<S&&j<S*40;j++){let te=(s()*2-1)*$e,_e=(s()*2-1)*$e;Math.hypot(te,_e)<$e-2&&y(te,_e,D*.4-1)&&n.every(Y=>Math.hypot(te-Y.x,_e-Y.z)>Y.r+D+7.5)&&$.every(Y=>Math.hypot(te-Y.x,_e-Y.z)>D+3)&&i.every(Y=>Math.hypot(te-Y.x,_e-Y.z)>Y.r)&&b(te,_e)>D+4.6&&(L(te,_e),W++)}};A(10,(S,L)=>i.push({x:S,z:L,r:3.2}),3),A(56,(S,L)=>w("moss",S,L,1.75,12),2),A(40,(S,L)=>I(S,L,1.7+s()*.9),2.8),A(18,(S,L)=>U(S,L,1.2+s()*.5),1.2),A(90,(S,L)=>w("pine",S,L,.95+s()*.4,17+s()*8),1.2);for(let[S,L,D]of[[-8.6,-1,1.9],[-8.6,2.4,1.9],[9.2,-2.4,1.9]])w("base",Ne.x+S,Ne.z+L,D,3,0);return{obstacles:n,ferns:i,pickups:$.map(S=>({...S,taken:!1})),spawns:r,camps:a,clearings:[{...Ne,r:7},...a],paths:o,gate:c}}function Mm(s){let e=[],t=_m(s.obstacles);s.camps.length<10&&e.push("\u906D\u9047\u9EDE\u653E\u4E0D\u4E0B"),s.pickups.length<6&&e.push("\u88DC\u7D66\u653E\u4E0D\u4E0B");for(let n of[...s.spawns,...s.camps,...s.pickups])t(n.x,n.z)||e.push("\u6709\u5730\u65B9\u958B\u4E0D\u5230");t(s.gate.x,s.gate.z)||e.push("\u77F3\u9580\u958B\u4E0D\u5230");for(let n of s.camps)s.obstacles.filter(i=>qo(i)&&i.r>.8&&Math.hypot(i.x-n.x,i.z-n.z)<n.r+6).length<2&&e.push("\u906D\u9047\u9EDE\u6C92\u6709\u63A9\u9AD4");for(let n of["fire","stone","water","wind","bolt"])s.spawns.some(i=>i.el===n)||e.push("\u5C11\u4E00\u7A2E\u6750\u6599");return s.spawns.some(n=>ps(n.x,n.z)===0&&n.level>1)&&e.push("\u9818\u5730\u9644\u8FD1\u592A\u5F37"),e}function $o(s,e,t){let n=$e*2+1,i=(c,h)=>(h+$e)*n+c+$e,r=new Uint8Array(n*n),a=new Int32Array(n*n).fill(1e9),o=[[1,0,1,0],[-1,0,1,0],[0,1,1,0],[0,-1,1,0],[1,1,0,1],[1,-1,0,1],[-1,1,0,1],[-1,-1,0,1]];for(let c=-$e;c<=$e;c++)for(let h=-$e;h<=$e;h++)Math.hypot(h,c)<$e-1&&(r[i(h,c)]=t(h,c)<3?5:11);for(let c of e)if(qo(c)){let h=c.r+bd;for(let f=Math.ceil(c.z-h);f<=c.z+h;f++)for(let u=Math.ceil(c.x-h);u<=c.x+h;u++)Math.abs(u)<=$e&&Math.abs(f)<=$e&&Math.hypot(u-c.x,f-c.z)<h&&(r[i(u,f)]=0)}let l=[];for(let c=-3;c<=3;c++)for(let h=-3;h<=3;h++){let f=Math.round(s.x)+h,u=Math.round(s.z)+c;Math.abs(f)<=$e&&Math.abs(u)<=$e&&r[i(f,u)]&&(a[i(f,u)]=0,(l[0]??=[]).push(i(f,u)))}for(let c=0;c<l.length;c++)for(let h of l[c]??[]){if(a[h]!==c)continue;let f=h%n-$e,u=Math.floor(h/n)-$e;for(let[d,p,,x]of o){let m=f+d,g=u+p;if(Math.abs(m)>$e||Math.abs(g)>$e)continue;let b=i(m,g),M=r[b];if(!M)continue;let _=c+(x?Math.round(M*1.41):M);_<a[b]&&(a[b]=_,(l[_]??=[]).push(b))}}return(c,h)=>{let f=Math.round(c),u=Math.round(h),d=1e9;for(let m=0;m<6&&d===1e9;m++)for(let g=-m;g<=m;g++)for(let b=-m;b<=m;b++){let M=Math.round(c)+b,_=Math.round(h)+g;Math.abs(M)<=$e&&Math.abs(_)<=$e&&a[i(M,_)]<d&&(d=a[i(M,_)],f=M,u=_)}let p=[],x=0;for(;d>0&&d<1e9&&p.length<900;){p.push({x:f,z:u});let m=f,g=u;for(let[b,M]of o){let _=f+b,T=u+M;Math.abs(_)<=$e&&Math.abs(T)<=$e&&a[i(_,T)]<d&&(d=a[i(_,T)],m=_,g=T)}if(m===f&&g===u)break;x+=Math.hypot(m-f,g-u),f=m,u=g}return{steps:p,length:x}}}var Xo=new Map;function _d(s=7){Th={x:s*137.31%900,z:s*71.77%900};let e=Xo.get(s);if(!e){let r=fn(s),a=1,o=vd(r);for(;Mm(o).length&&a<40;)o=vd(r),a++;e={map:o,tries:a},Xo.size>40&&Xo.clear(),Xo.set(s,e)}let t=e.map,n=null,i=(r,a)=>yd(t.paths,r,a);return{...t,seed:s,tries:e.tries,toGate:(r,a)=>(n??=$o(t.gate,t.obstacles,i))(r,a),obstacles:t.obstacles.map(r=>({...r})),pickups:t.pickups.map(r=>({...r})),roadDist:i}}var Ah=1e4;var Md=s=>typeof s=="string"?s:`#${s.toString(16).padStart(6,"0")}`,Yo="#0b1311",Ch="#ffc34d",Zo="#ff5a32";function Eh(s,e,t,n=!1){s.lineJoin="round",s.beginPath(),e==="mage"||e==="boss"?(s.moveTo(1,-13),s.lineTo(7,4),s.lineTo(13,6),s.lineTo(13,10),s.lineTo(-13,10),s.lineTo(-13,6),s.lineTo(-7,4),s.closePath()):e==="mat"?(s.moveTo(0,-12),s.lineTo(9,0),s.lineTo(0,12),s.lineTo(-9,0),s.closePath()):e==="fix"?(s.rect(-3.5,-10,7,20),s.rect(-10,-3.5,20,7)):e==="cell"?(s.rect(-6,-8,12,18),s.rect(-3,-11,6,3)):e==="home"?(s.moveTo(0,-14),s.lineTo(14,0),s.lineTo(9,0),s.lineTo(9,12),s.lineTo(-9,12),s.lineTo(-9,0),s.lineTo(-14,0),s.closePath()):e==="gate"?(s.rect(-13,-11,26,6),s.rect(-10,-5,5,16),s.rect(5,-5,5,16)):(s.moveTo(0,-13),s.lineTo(9,10),s.lineTo(0,5),s.lineTo(-9,10),s.closePath()),s.strokeStyle=Yo,s.lineWidth=6,s.stroke(),n?(s.fillStyle=Yo,s.fill(),s.strokeStyle=t,s.lineWidth=3,s.stroke()):(s.fillStyle=t,s.fill()),e==="boss"&&(s.fillStyle=Yo,s.fillRect(-5,0,4,4),s.fillRect(2,0,4,4))}var Sd=[["mage","#ffffff",!0,"\u9B54\u6CD5\u5E2B\uFF0C\u9084\u6C92\u767C\u73FE\u4F60"],["mage","#ffffff",!1,"\u9B54\u6CD5\u5E2B\uFF0C\u6B63\u5728\u6253\u4F60"],["boss",Zo,!1,"\u5927\u5DEB\u5E2B"],["mat","#ffffff",!1,"\u6750\u6599"],["fix","#ff7a5a",!1,"\u4FEE\u7406\u5305\uFF0C\u8ECA\u53D7\u50B7\u624D\u51FA\u73FE"],["cell","#7ff6ff",!1,"\u96FB\u6C60\uFF0C\u80FD\u91CF\u5C11\u624D\u51FA\u73FE"],["home",Ch,!1,"\u9818\u5730"],["gate","#aebbb4",!1,"\u77F3\u9580"]];function wd(s,e,t){let n=document.createElement("canvas"),i=n.getContext("2d");return n.width=n.height=40,i.translate(20,20),i.scale(1.15,1.15),Eh(i,s,e,t),n}function Td(s){let e=s.car,t=o=>Math.hypot(o.x-e.x,o.z-e.z),n=o=>o.sort((l,c)=>t(l)-t(c))[0];if(s.raid.on){let o=n(s.raid.foes.filter(h=>h.raid.sack.length));if(o)return{x:o.x,z:o.z,text:"\u6436\u56DE\u6750\u6599",color:"#ffffff"};let l=s.raid.next;if(l)return{x:l.x,z:l.z,text:"\u4ED6\u5011\u5F9E\u9019\u88E1\u4F86",color:"#ff8a3c"};let c=n([...s.raid.foes]);return c?{x:c.x,z:c.z,text:"\u6253\u9000\u4ED6\u5011",color:"#ff8a3c"}:null}let i=s.world.gate;if(s.gateOpen)return{x:i.x,z:i.z,text:"\u958B\u9032\u77F3\u9580",color:"#ffd24a",spot:!0};if(s.hunter.state==="hunt"||s.hunter.state==="stun")return null;let r=n(s.world.pickups.filter(o=>!o.taken&&o.lost&&o.kind!=="repair"&&o.kind!=="cell"));if(r)return{x:r.x,z:r.z,text:"\u64BF\u56DE\u6389\u843D\u7684\u6750\u6599",color:"#ffffff"};if(s.modules.has("core"))return{x:i.x,z:i.z,text:"\u627E\u5927\u5DEB\u5E2B\u6C7A\u6230",color:Zo,spot:!0};if(s.inHome)return null;let a=la.find(o=>s.status(o.id)==="short"&&qt.every(l=>s.store[l]+s.carry[l]>=(o.cost[l]??0)));return a?{x:Ne.x,z:Ne.z,text:`\u56DE\u53BB\u505A${a.name}`,color:Ch,spot:!0}:null}function Ad(s,e,t,n,i,r){let a=e/2,o=a/42,l=t.car,c=Math.cos(n),h=Math.sin(n),f=performance.now(),u=r?1.3:1;s.clearRect(0,0,e,e),s.fillStyle="#0d1614cc",s.beginPath(),s.arc(a,a,a,0,7),s.fill();let d=(g,b,M=20)=>{let _=g-l.x,T=b-l.z,w=(_*c-T*h)*o,v=(_*h+T*c)*o,y=Math.hypot(w,v),C=a-M,I=y>C;return I&&(w*=C/y,v*=C/y),{x:a+w,y:a+v,out:I,a:Math.atan2(v,w)}},p=(g,b,M,_=1,T=!1)=>{s.save(),s.translate(g.x,g.y),s.scale(_*u,_*u),Eh(s,b,M,T),s.restore()};s.fillStyle="#48554d";for(let g of t.world.obstacles)if(g.kind==="cliff"){let b=d(g.x,g.z,4);b.out||(s.beginPath(),s.arc(b.x,b.y,Math.max(4,g.r*o),0,7),s.fill())}for(let g of t.world.pickups)if(!g.taken){let b=d(g.x,g.z,12);if(b.out)continue;g.kind==="repair"?l.hp<N.car.hp*.7&&p(b,"fix","#ff7a5a",.75):g.kind==="cell"?l.energy<40&&p(b,"cell","#7ff6ff",.75):p(b,"mat",Md(Ti(g.kind)),.95)}let x=t.modules.has("radar");t.mages.filter(g=>g.state!=="dead"&&(!!g.raid||!t.raid.on)&&(x||g.state!=="hidden")).sort((g,b)=>Math.hypot(b.x-l.x,b.z-l.z)-Math.hypot(g.x-l.x,g.z-l.z)).forEach(g=>{let b=g.state==="alert"||g.state==="stun"||!!g.raid;if(!x&&!b&&!t.spots(g.x,g.z)&&!t.senses(g)&&g.cast<=0)return;let M=d(g.x,g.z,14),_=Md(Jt[g.el].color);M.out&&!b?(s.fillStyle=_,s.beginPath(),s.arc(M.x+(M.x-a)*.05,M.y+(M.y-a)*.05,4*u,0,7),s.fill()):p(M,"mage",_,M.out?.7:.95,!b)});{let g=d(t.world.gate.x,t.world.gate.z);p(g,"gate",t.gateOpen?"#ffd24a":t.modules.has("core")?Zo:"#8d9a93",g.out?.8:1)}if(t.inHome||p(d(Ne.x,Ne.z),"home",t.hunter.hot?"#8a4a3a":Ch,.9),t.hunter.here&&p(d(t.hunter.x,t.hunter.z),"boss",t.hunter.state==="hunt"?Zo:"#fff6e0",1.4+(t.hunter.state==="hunt"?Math.sin(f/110)*.15:0)),i){let g=d(i.x,i.z,20);f%700<460&&(s.save(),s.translate(g.x,g.y),s.strokeStyle=s.fillStyle=i.color,s.lineWidth=4,g.out&&!i.spot?(s.rotate(g.a),s.beginPath(),s.moveTo(19,0),s.lineTo(2,-17*u),s.lineTo(2,17*u),s.closePath(),s.strokeStyle=Yo,s.stroke(),s.fill()):(s.beginPath(),s.arc(0,0,18*u,0,7),s.stroke()),s.restore())}s.save(),s.translate(a,a),s.rotate(n-l.yaw),s.scale(.9*u,.9*u),Eh(s,"car","#fff"),s.restore()}var Rh=s=>s.kind==="cliff"||s.kind==="base",ca=class{constructor(e,t){this.sim=e;this.rnd=t}sim;rnd;static ID=-1;state="away";stir=0;dread=0;x=0;z=0;yaw=0;t=0;sense=0;stagger=0;hp=N.boss.hp;duel=!1;hot=!1;marks=[];charge=0;goal={x:0,z:0};lead={x:0,z:0};pause=0;lost=0;rest=0;turnNo=0;immune=0;shove=0;alarm=0;quiet=9;grace=0;volley=0;volleyT=0;get here(){return this.state==="search"||this.state==="hunt"||this.state==="stun"}get calming(){let e=N.stir;return this.state!=="away"||this.quiet<=e.delay||this.stir<=0?0:this.sim.car.disguise>=1?e.calmHidden:e.calm}add(e){this.sim.raid.on||this.state==="away"&&(this.stir=Math.min(100,this.stir+e*(this.grace>0?.4:1)),this.quiet=0)}hush(){this.state==="away"&&(this.stir=0)}hear(e,t,n){this.sim.raid.on||(this.state==="omen"&&n>30&&(this.lead={x:e,z:t}),!(this.state!=="search"||Math.hypot(e-this.x,t-this.z)>n)&&(this.lead={x:e,z:t},this.goal={x:e,z:t},this.pause=0,this.alarm<=0&&(this.alarm=3,this.t=Math.max(0,this.t-1.5))))}summon(e=this.sim.car.x,t=this.sim.car.z,n=!1){if(this.state!=="away")return;this.duel=n;let i=this.sim.car;this.state="omen",this.t=0,this.stir=100,this.lead={x:e,z:t},this.place();for(let r of this.sim.mages)r.busy=N.hunter.fight&&(r.state==="alert"||r.state==="stun");this.sim.events.push({t:"omen",x:this.x,z:this.z})}place(){let e=this.sim.car,t=-1;for(let n=0;n<12;n++){let i=this.rnd()*Math.PI*2,r=e.x+Math.cos(i)*N.hunter.enter,a=e.z+Math.sin(i)*N.hunter.enter,o=$e-4-Math.hypot(r,a),l=Math.min(o,0)+this.rnd()*.5;(n===0||l>t)&&(t=l,this.x=r,this.z=a)}}dismiss(){this.state!=="dead"&&(this.state="away",this.hot=!1,this.hp=N.boss.hp,this.duel=!1,this.stir=0,this.marks=[],this.grace=N.hunter.grace,this.sense=this.stagger=this.charge=this.volley=0)}sight(){let e=this.sim.car,t=N.hunter;return e.disguise>=1?(t.spot+this.sim.clatter*N.carry.spot)*this.sim.veiled:t.sight*(e.crouch?e.inFern?.3:.55:1)}sees(){let e=this.sim.car,t=N.hunter,n=Math.hypot(e.x-this.x,e.z-this.z);return!this.here||this.sim.safe||this.sim.fooled(this.x,this.z)||n>this.sight()?!1:(n<t.near*(e.crouch?.6:1)||Math.abs(Nt(Dt(e.x-this.x,e.z-this.z)-this.yaw))<t.halfAngle)&&this.sim.blockAt(this.x,this.z,e.x,e.z,e.crouch)===1}get weak(){return this.state==="stun"&&this.sim.modules.has("core")}hit(e,t=0,n=!1){if(this.weak){this.hp-=t,this.sim.events.push({t:"bossHit",x:this.x,z:this.z,damage:t}),this.hp<=0&&(this.hp=0,this.state="dead",this.t=0,this.marks=[],this.charge=this.volley=this.stir=0,this.sim.events.push({t:"bossDown",x:this.x,z:this.z}));return}this.here&&!this.sim.modules.has("core")&&this.sim.events.push({t:"resist",x:this.x,z:this.z}),!(!this.here||this.state==="stun"||this.immune>0&&!n)&&((this.stagger+=e)>=100?(this.stagger=0,this.immune=N.hunter.immune,this.state="stun",this.t=this.sim.modules.has("core")?N.boss.stun:N.hunter.stun,this.charge=this.volley=0,this.sim.events.push({t:"hunterStun",x:this.x,z:this.z})):this.state==="search"&&this.spot())}bumped(){this.shove=2.5,this.state==="search"&&this.spot()}spot(){this.hot=!0,this.state="hunt",this.sense=1,this.lost=0,this.rest=1.1,this.sim.events.push({t:"hunterSpot",x:this.x,z:this.z})}step(e){let t=N.hunter,n=this.sim.car,i=this.sim.events;this.quiet+=e,this.alarm-=e,this.grace=Math.max(0,this.grace-e),this.immune=Math.max(0,this.immune-e),this.shove=Math.max(0,this.shove-e);let r=this.state==="omen"?Math.min(1,this.t/(this.duel?N.boss.omen:t.omen)):this.here?1:0;if(this.dread+=Math.max(-e*.35,Math.min(e*.6,r-this.dread)),this.stepMarks(e),this.state==="away"){this.stir=Math.max(0,this.stir-this.calming*e),this.stir>=100&&this.summon();return}if(this.state==="dead"){this.t+=e;return}if(this.state==="omen"){(this.t+=e)>=(this.duel?N.boss.omen:t.omen)&&(Math.hypot(this.x-n.x,this.z-n.z)<32&&this.place(),this.state="search",this.t=0,this.sense=0,this.goal={...this.lead},this.yaw=Dt(this.goal.x-this.x,this.goal.z-this.z),i.push({t:"hunterCome",x:this.x,z:this.z}));return}if(this.state==="leave"){(this.t+=e)>2.5&&(this.dismiss(),i.push({t:"escape",x:n.x,z:n.z}),this.sim.stats.escape++);return}if(this.state==="stun"){(this.t-=e)<=0&&(this.state="hunt",this.lost=0,this.rest=.8);return}let a=this.sees(),o=n.x-this.x,l=n.z-this.z,c=Math.hypot(o,l);if(this.stagger=Math.max(0,this.stagger-3*e),this.state==="search"){if(this.t+=e,a){this.sense+=e*(.7+2.2*(1-c/t.sight)),this.yaw=this.turn(Dt(o,l),e*1.5),this.sense>=1&&this.spot();return}this.sense=Math.max(0,this.sense-e*.4),this.pause>0?(this.pause-=e,this.yaw+=Math.sin(this.t*1.7)*1.7*e,this.pause<=0&&this.next()):this.walk(this.goal.x,this.goal.z,t.walk,e)&&(this.pause=1.8,this.wreck()),this.t>(this.duel?N.boss.guard:t.patience)&&(this.state="leave",this.t=0,i.push({t:"hunterLeave",x:this.x,z:this.z}));return}let h=this.sim.decoy;if(h){this.charge=this.volley=0,this.yaw=this.turn(Dt(h.x-this.x,h.z-this.z),e*3),(Math.hypot(h.x-this.x,h.z-this.z)<N.decoy.touch||this.walk(h.x,h.z,t.run,e))&&(this.sim.popDecoy(),this.marks.push({x:this.x,z:this.z,t:t.fuse}),this.state="search",this.t=0,this.sense=0,this.pause=1.8,this.lead={x:this.x,z:this.z},i.push({t:"hunterLost",x:this.x,z:this.z}));return}if(a)this.lost=0,this.lead={x:n.x+n.vx*.8,z:n.z+n.vz*.8},this.yaw=this.turn(Dt(o,l),e*3),c>t.keep&&this.walk(n.x,n.z,t.run,e);else if(this.lost+=e,this.walk(this.lead.x,this.lead.z,t.run,e)&&this.lost>1.2||this.lost>4){this.state="search",this.t=0,this.sense=.3,this.pause=1.8,this.charge=this.volley=0,i.push({t:"hunterLost",x:this.x,z:this.z}),this.wreck();return}if(c<t.shoveRange&&this.shove<=0&&n.dash<=0){this.shove=2.5;let f=Dt(o,l);n.kx=st(f)*22,n.kz=rt(f)*22,n.v*=.3,this.sim.hurt(t.shoveDamage,"\u5927\u5DEB\u5E2B\u9707\u958B"),i.push({t:"blast",x:this.x,z:this.z,r:t.shoveRange},{t:"hurt",x:n.x,z:n.z})}if(this.volley>0&&(this.volleyT-=e)<=0){this.volley--,this.volleyT=.42;let f=N.spells.fire,u=c/f.speed*.5,d=Dt(o+n.vx*u,l+n.vz*u);this.sim.shoot("fire",this.x+st(d)*2.5,this.z+rt(d)*2.5,d,f.speed*1.15,f.radius,4.5,f.damage)}if(this.volley<=0&&(this.charge=Math.max(0,this.charge-e)),(this.rest-=e)<=0&&a)if(this.rest=t.rest*(this.hp<N.boss.hp/2?N.boss.half:1),this.charge=1.1,this.turnNo++%2)this.volley=3,this.volleyT=.5;else for(let f=0;f<3;f++){let u=.35+f*.55;this.marks.push({x:n.x+n.vx*u+(this.rnd()-.5)*3,z:n.z+n.vz*u+(this.rnd()-.5)*3,t:t.fuse+f*.28})}}stepMarks(e){let t=N.hunter,n=this.sim.car;for(let i of this.marks)if((i.t-=e)<=0){this.sim.events.push({t:"blast",x:i.x,z:i.z,r:t.blast});for(let r of[...this.sim.world.obstacles])!Rh(r)&&Math.hypot(r.x-i.x,r.z-i.z)<t.blast+r.r*.5&&this.sim.topple(r);if(this.sim.catchMark(i))continue;Math.hypot(n.x-i.x,n.z-i.z)<t.blast+.6&&n.dash<=0&&(this.sim.hurt(t.blastDamage,"\u7D05\u5708\u7206\u70B8"),this.sim.events.push({t:"hurt",x:n.x,z:n.z}))}this.marks=this.marks.filter(i=>i.t>0)}next(){let e=this.sim.car,t=this.rnd()<N.hunter.hunch,n=this.rnd()*Math.PI*2,i=5+this.rnd()*13,r=t?e:this.lead;this.goal={x:r.x+Math.cos(n)*i,z:r.z+Math.sin(n)*i};let a=Math.hypot(this.goal.x,this.goal.z),o=$e-4;a>o&&(this.goal.x*=o/a,this.goal.z*=o/a)}wreck(){let e=N.hunter.wreck,t=null;for(let n of this.sim.world.obstacles){if(Rh(n)||n.kind==="log"||n.kind==="low")continue;let i=Math.hypot(n.x-this.x,n.z-this.z);i<e&&(e=i,t=n)}t&&(this.marks.push({x:t.x,z:t.z,t:N.hunter.fuse}),this.charge=1)}turn(e,t){return Nt(this.yaw+Math.max(-t,Math.min(t,Nt(e-this.yaw))))}walk(e,t,n,i){let r=Dt(e-this.x,t-this.z);if(Math.hypot(e-this.x,t-this.z)<2.5)return!0;this.x+=st(r)*n*i,this.z+=rt(r)*n*i,this.state==="search"&&(this.yaw=this.turn(r,i*2.2));let a=this.x-Ne.x,o=this.z-Ne.z,l=Math.hypot(a,o)||1,c=Ne.r+5;l<c&&!this.hot&&(this.x=Ne.x+a/l*c,this.z=Ne.z+o/l*c);for(let h of[...this.sim.world.obstacles])!Rh(h)&&Math.hypot(h.x-this.x,h.z-this.z)<h.r+1.4&&this.sim.topple(h);return!1}};var Us={x:Ne.x+5.2,z:Ne.z-2.2},Jo=class{constructor(e,t){this.sim=e;this.rnd=t}sim;rnd;state="quiet";t=0;lost=[];back=0;down=0;outcome=null;wave=0;record=[];harmed=null;due=0;gates=[];sent=0;soon=-1;since=0;told=!1;had=0;inn=null;out=[];get on(){return this.state==="omen"||this.state==="fight"}get room(){return Math.max(0,Math.ceil(this.had*N.raid.cap)-this.lost.length-this.foes.reduce((e,t)=>e+t.raid.sack.length,0))}get total(){return qt.reduce((e,t)=>e+this.sim.store[t],0)}get plan(){return N.raid.waves[Math.max(1,this.wave)-1]}get last(){return this.wave>=N.raid.waves.length}get final(){return this.sent>=this.plan.groups.length-1}get armed(){return N.raid.on&&this.state==="quiet"&&!this.last&&this.sim.outings+(this.sim.roamed?1:0)>=this.due}get size(){return this.plan.groups.reduce((e,t)=>e+t.length,0)}get foes(){return this.sim.mages.filter(e=>e.raid&&e.state!=="dead")}get left(){return this.foes.length+this.plan.groups.slice(this.sent).reduce((e,t)=>e+t.length,0)}get next(){return this.state==="omen"?{...this.gates[0],t:N.raid.omen-this.t}:this.state==="fight"&&this.soon>0?{...this.gates[this.sent],t:this.soon}:null}hear(e){this.armed&&this.sim.hunter.state==="away"&&!this.sim.gateOpen&&e>=N.raid.loud&&this.call()}call(){let e=this.sim;this.sweep(!0),this.wave++,this.state="omen",this.t=this.sent=this.since=this.back=this.down=this.had=0,this.soon=-1,this.told=!1,this.lost=[],this.outcome=this.harmed=null,this.inn=$o(Us,e.world.obstacles,()=>99),this.gates=this.entries(this.inn),this.out=this.gates.map(t=>$o(t,e.world.obstacles,()=>99))}drill(e=1){let t=this.sim;this.wave=e-1;for(let n of[...di.map(i=>i.nodes[0].id),...di.slice(1,3).map(i=>i.nodes[1].id),di[0].nodes[1].id,di[3].nodes[1].id].slice(0,2+e*2))t.fit(n);for(let n of qt)n!=="rune"&&(t.store[n]=1+e);this.call()}entries(e){let t=N.raid;return[-1,0,1].sort(()=>this.rnd()-.5).map(i=>{let r={x:Ne.x,z:Ne.z-t.far},a=1e9;for(let o=0;o<14;o++){let l=i*1.05+(this.rnd()-.5)*.5,c=Ne.x+Math.sin(l)*t.far,h=Ne.z-Math.cos(l)*t.far,f=Math.hypot(c,h),u=$e-6;f>u&&(c*=u/f,h*=u/f);let d=e(c,h);if(!d.steps.length)continue;let p=Math.abs(d.length-t.far);p<a&&(a=p,r={x:d.steps[0].x,z:d.steps[0].z})}return r})}step(e){if(!this.on){this.state==="done"&&(this.t+=e)>3&&(this.sweep(!0),this.last||(this.state="quiet"));return}let t=this.sim,n=N.raid;if(this.t+=e,this.state==="omen"){if(!this.told&&this.t>.2&&(this.told=!0,t.events.push({t:"raidOmen",...this.gates[0]})),this.t<n.omen)return;this.state="fight",this.had=this.total,this.send();return}this.sweep(!1),this.since+=e,this.sent<this.plan.groups.length?this.soon>0?(this.soon-=e)<=0&&this.send():(this.since>n.gap||this.since>3&&this.foes.length<=1)&&(this.soon=n.warn,t.events.push({t:"raidNext",...this.gates[this.sent]})):this.foes.length||this.end(this.lost.length?"partly":"held")}send(){let e=this.sim,t=N.raid,n=this.gates[this.sent],i=this.plan;this.soon=-1,this.since=0,this.plan.groups[this.sent].forEach((r,a,o)=>{let l=r==="chief",c=l?["wind","bolt"]:i.every?["fire","water","stone","fire","water","stone","wind","bolt"]:["fire","water","stone"],h=c[Math.floor(this.rnd()*c.length)],f=(a-(o.length-1)/2)*2.2,u=Math.atan2(-(Ne.x-n.x),-(Ne.z-n.z)),d=e.recruit(h,90+this.sent,{x:n.x+Math.cos(u)*f,z:n.z-Math.sin(u)*f,face:u},l?2:1),p=l?i.chief:i.hp;Object.assign(d,{hp:p,state:"alert",sense:1,unseen:99,rest:.6+this.rnd(),seen:{x:Ne.x,z:Ne.z}}),d.raid={fighter:r!=="loot",full:p,grab:0,sack:[],leaving:!1,gate:this.sent,path:[],redo:0},e.mages.push(d)}),this.sent++,e.events.push({t:"raidGroup",...n})}think(e,t,n){let i=e.raid,r=this.sim,a=N.raid;if(i.fighter&&!i.leaving&&(t||e.unseen<a.give||e.cast>0))return i.grab=0,i.path=[],!1;if(e.cast=0,e.unseen+=n,i.leaving)return this.go(e,this.out[i.gate],this.gates[i.gate],i.sack.length?a.haul:a.flee,n)&&(this.lost.push(...i.sack),i.sack.length&&r.events.push({t:"raidGone",x:e.x,z:e.z,n:i.sack.length}),e.state="dead",e.t=99),!0;if(!this.go(e,this.inn,Us,a.march,n))return i.grab=0,!0;let o=Math.min(this.total,this.room);return o?(i.grab===0&&r.events.push({t:"raidGrab",x:e.x,z:e.z}),e.yaw=Math.atan2(-(Ne.x+9.2-e.x),-(Ne.z-2.4-e.z)),(i.grab+=n)<a.grab||(i.sack=this.take(Math.min(a.most,o,Math.ceil(this.had*a.share))),i.leaving=!0,i.grab=0,i.path=[],r.events.push({t:"raidLoot",x:e.x,z:e.z,n:i.sack.length})),!0):(i.leaving=!0,i.path=[],!0)}take(e){let t=this.sim,n=[];for(;e>0;e--){let i=[...qt].sort((r,a)=>+(r==="rune")-+(a==="rune")||t.store[a]-t.store[r]).find(r=>t.store[r]>0);if(!i)break;t.store[i]--,n.push(i)}return n}go(e,t,n,i,r){let a=e.raid,o=Math.hypot(n.x-e.x,n.z-e.z);if(o<1.6)return!0;if(o<5||o<9&&a.path.length===1&&Math.hypot(a.path[0].x-e.x,a.path[0].z-e.z)<1.6)return this.sim.walk(e,n.x,n.z,i,r),!1;for((!a.path.length||(a.redo-=r)<=0)&&(a.path=t(e.x,e.z).steps,a.redo=1.2);a.path.length>1&&Math.hypot(a.path[0].x-e.x,a.path[0].z-e.z)<1.6;)a.path.shift();let l=a.path[0]??n;return this.sim.walk(e,l.x,l.z,i,r),!1}fallen(e){let t=e.raid,n=t.sack.length;if(this.down++,!!n){for(let i of t.sack)this.sim.store[i]++;t.sack=[],this.back+=n,this.sim.events.push({t:"raidSaved",x:e.x,z:e.z,n})}}fall(){if(!this.on)return;this.state==="omen"&&(this.had=this.total);let e=Math.min(this.room,Math.ceil(this.total*N.raid.fall));for(let t of this.foes)this.lost.push(...t.raid.sack),t.raid.sack=[];this.lost.push(...this.take(e)),this.harmed=this.sim.harm(),this.end("fell")}end(e){let t=this.sim,n=t.car;this.state="done",this.t=0,this.outcome=e,this.record.push({outcome:e,lost:this.lost.length}),this.due=t.outings+N.raid.rest,e!=="fell"&&(t.docked=!0,Object.assign(n,{hp:N.car.hp,energy:N.energy.max,heat:0,thrust:N.car.dashCharges})),t.events.push({t:"raidEnd",x:n.x,z:n.z,outcome:e})}sweep(e){let t=this.sim;t.mages.some(n=>n.raid)&&(t.mages=t.mages.filter(n=>!n.raid||!e&&!(n.state==="dead"&&n.t>3)))}get bill(){let e=Ns();for(let t of this.lost)e[t]++;return e}};var Ih=(s=0)=>({x:0,y:0,aim:s,fire:!1,net:!1,crouch:!1,dash:!1}),ms=Math.PI*2,Nt=s=>(s=(s+Math.PI)%ms,(s<0?s+ms:s)-Math.PI),st=s=>-Math.sin(s),rt=s=>-Math.cos(s),Dt=(s,e)=>Math.atan2(-s,-e),Ko=s=>(s=Math.max(0,Math.min(1,s)),s*s*(3-2*s)),qi=(s,e,t)=>Math.max(e,Math.min(t,s)),ha=class s{world;car={x:Xi.x,z:Xi.z,vx:0,vz:0,yaw:0,aim:0,hp:N.car.hp,energy:70,heat:0,dash:0,dashCd:0,dashDir:1,v:0,steer:0,kx:0,kz:0,gunCd:0,sinceShot:9,overheated:0,swing:0,boost:0,soaked:0,overload:0,charged:0,crouch:!1,brace:!1,net:!1,inFern:!1,spinning:0,netAge:9,busy:0,busy2:0,cells:0,steam:!1,lift:0,leap:0,hidden:!0,disguise:0,thrust:N.car.dashCharges};orb=null;gust=null;decoy=null;decoyWait=0;fogs=[];trigger=!1;modules=new Set;broken=new Set;made=[];toll={};arrived=0;outings=0;roamed=!1;carry=Ns();store=Ns();docked=!0;parked=0;clank=0;lead=null;mages=[];shots=[];events=[];phase="play";paint=1;rumble=0;watched=!1;dim=0;time=0;gateOpen=!1;deaths=0;stats={reflect:0,perfect:0,smash:0,wind:0,charge:0,interrupt:0,sneak:0,kill:0,escape:0,ram:0,counter:0,power:0,trips:0,broke:0};hunter;raid;cover;nextId=1;rnd;constructor(e=Math.random,t=0){this.world=_d(t),this.rnd=e,this.cover=[...this.world.obstacles],this.hunter=new ca(this,e),this.raid=new Jo(this,e),this.mages=this.world.spawns.map(n=>this.freshMage(n.el,n.group,n.ambush??0,{x:n.x,z:n.z,face:n.face},n.level))}freshMage(e,t,n,i,r){return{id:this.nextId++,el:e,group:t,ambush:n,home:i,level:r,shield:r>1,x:i.x,z:i.z,yaw:i.face,hp:r>1?N.shield.hp:N.mage.hp,state:n?"hidden":"patrol",sense:0,t:0,wander:{x:i.x,z:i.z},cast:0,rest:1,poke:0,caught:!1,push:{x:0,z:0},castYaw:0,seen:{x:0,z:0},unseen:0,trail:{x:0,z:0},look:0,dodge:0,side:this.rnd()<.5?-1:1,moving:!1}}recruit(e,t,n,i){return this.freshMage(e,t,0,n,i)}get branches(){return di.filter(e=>e.nodes.every(t=>this.owns(t.id))).length}owns(e){return this.modules.has(e)||this.broken.has(e)}fit(e){this.modules.add(e),this.broken.delete(e),this.made.includes(e)||this.made.push(e)}harm(){let e=[...this.made].reverse().find(t=>t!==Ds.id&&this.modules.has(t))??null;return e&&(this.modules.delete(e),this.broken.add(e)),e}get spare(){return qt.filter(e=>e!=="rune"&&this.store[e]>0).sort((e,t)=>this.store[t]-this.store[e])[0]??null}get veiled(){return Math.abs(this.car.v)>.6?N.veil.spot:1}fooled(e,t){let n=this.car,i=Math.hypot(n.x-e,n.z-t),r=N.steam;return i<r.near?!1:this.decoy?!0:this.fogs.some(a=>Math.hypot(a.x-n.x,a.z-n.z)<r.radius)}get load(){return qt.reduce((e,t)=>e+this.carry[t],0)}get clatter(){return Math.min(this.load,N.carry.max)}get inHome(){return Math.hypot(this.car.x-Ne.x,this.car.z-Ne.z)<Ne.r}get safe(){return this.inHome&&!this.hunter.hot&&this.raid.state!=="fight"}get left(){return this.mages.filter(e=>e.state!=="dead").length}covers(e,t){return e.kind!=="low"&&e.kind!=="log"||t}blockAt(e,t,n,i,r){let a=n-e,o=i-t,l=a*a+o*o||1,c=1;for(let h of this.world.obstacles){if(!this.covers(h,r))continue;let f=((h.x-e)*a+(h.z-t)*o)/l;if(f<=0||f>=c)continue;let u=h.r*.9;(e+a*f-h.x)**2+(t+o*f-h.z)**2<u*u&&(c=f)}return c}hill(e){let t=this.car,n=We(e.x,e.z)+2.8,i=We(t.x,t.z)+(t.crouch?1.3:3.2),r=Math.ceil(Math.hypot(e.x-t.x,e.z-t.z)/2);for(let a=1;a<r;a++){let o=a/r;if(We(e.x+(t.x-e.x)*o,e.z+(t.z-e.z)*o)>n+(i-n)*o)return!0}return!1}sees(e){return!this.safe&&!this.fooled(e.x,e.z)&&this.blockAt(e.x,e.z,this.car.x,this.car.z,this.car.crouch)===1&&!this.hill(e)}get haze(){return 1-.22*this.hunter.dread}topple(e){let t=this.world.obstacles.indexOf(e);t<0||(this.world.obstacles.splice(t,1),this.events.push({t:"topple",x:e.x,z:e.z,id:e.id}))}get called(){return this.hunter.here||this.hunter.state==="omen"}warded(e){return N.hunter.ward&&this.called&&!e.busy&&!e.raid&&e.state!=="dead"&&e.state!=="hidden"}foes(){let e=this.mages.filter(t=>t.state!=="dead"&&t.state!=="hidden"&&!this.warded(t));return this.hunter.here&&e.push({id:ca.ID,x:this.hunter.x,z:this.hunter.z}),e}sightOf(e){let t=this.car,n=N.stealth,i=N.paint[this.paint]??1;return n.sight*(e.state==="search"?1.15:1)*i*(t.crouch?t.inFern?n.fern:n.crouch:1)*(1+(Math.min(1,N.disguise.sight+this.clatter*N.carry.sight)-1)*t.disguise)}senses(e){return this.car.crouch&&e.state!=="dead"&&e.state!=="hidden"&&Math.hypot(e.x-this.car.x,e.z-this.car.z)<N.stealth.scan}noise(e){let t=this.car;if(!this.raid.on){this.hunter.hear(t.x,t.z,e*N.hunter.ears);for(let n of this.mages)(n.state==="patrol"||n.state==="search")&&Math.hypot(n.x-t.x,n.z-t.z)<e&&(n.state==="patrol"&&this.events.push({t:"hear",x:n.x,z:n.z,el:n.el}),n.state="search",n.t=N.stealth.searchTime,n.look=0,n.seen={x:t.x,z:t.z})}}spots(e,t){let n=this.car,i=N.vision,r=e-n.x,a=t-n.z,o=Math.abs(Nt(Dt(r,a)-n.aim)),l=Ko(this.dim),c=i.lamp+(i.around-i.lamp)*Ko((o/i.halfAngle-.75)/.6),h=(c+(i.crouch-c)*l)*this.haze;return Math.hypot(r,a)<h*.88&&this.blockAt(n.x,n.z,e,t,!1)===1}static hop(e){return e.kind==="rock"||e.kind==="moss"||e.kind==="wall"||e.kind==="low"||e.kind==="log"}over(e){let t=this.car;return this.world.obstacles.some(n=>s.hop(n)&&n.kind!=="low"&&n.kind!=="log"&&Math.hypot(n.x-t.x,n.z-t.z)<n.r+N.car.radius+e)}ghost(){let e=this.car;!this.modules.has("decoy")||this.decoyWait>0||!(this.watched||this.hunter.state==="hunt")||(this.decoy={x:e.x,z:e.z,yaw:e.yaw,t:N.decoy.time},this.decoyWait=N.decoy.wait,this.events.push({t:"decoy",x:e.x,z:e.z}))}popDecoy(){this.decoy&&this.events.push({t:"decoyPop",x:this.decoy.x,z:this.decoy.z}),this.decoy=null}catchMark(e){let t=this.car;return!this.modules.has("twin")||!this.free()||Math.hypot(e.x-t.x,e.z-t.z)>N.twin.reach?!1:(this.occupy(),t.heat=Math.min(95,t.heat+N.twin.heat),this.events.push({t:"catchMark",x:e.x,z:e.z}),this.countered("fire"),!0)}collide(e,t,n,i=!1){for(let o of this.world.obstacles){if(n&&(o.kind==="low"||o.kind==="log")||i&&s.hop(o))continue;let l=e.x-o.x,c=e.z-o.z,h=t+o.r,f=l*l+c*c;if(f<h*h&&f>1e-6){let u=Math.sqrt(f);e.x=o.x+l/u*h,e.z=o.z+c/u*h}}let r=Math.hypot(e.x,e.z),a=$e-2;r>a&&!(this.gateOpen&&Math.hypot(e.x-this.world.gate.x,e.z-this.world.gate.z)<9)&&(e.x*=a/r,e.z*=a/r)}step(e,t){if(this.phase!=="play")return;this.time+=e;let n=this.mages.filter(o=>o.state==="alert"||o.state==="search"),i=this.hunter.sees();this.car.hidden=!i&&!n.some(o=>this.sees(o)),this.watched=i&&this.hunter.state==="hunt"||n.some(o=>o.state==="alert"&&this.sees(o)&&!this.blends(o)),this.stepCar(e,t),this.stepRam(),this.stepTools(e,t),this.stepPickups(),this.stepHome(e),this.raid.step(e);for(let o of this.mages)this.stepMage(o,e);this.hunter.step(e),this.stepShots(e);let r=this.hunter,a=this.world.gate;if(this.modules.has("core")&&r.state==="away"&&!this.raid.on&&Math.hypot(this.car.x-a.x,this.car.z-a.z)<N.boss.gate&&(r.summon(this.car.x,this.car.z,!0),this.events.push({t:"duel",x:a.x,z:a.z})),!this.gateOpen&&r.state==="dead"){this.gateOpen=!0,this.shots=[];for(let o of this.mages)o.state!=="dead"&&(o.state="dead",o.t=0);this.events.push({t:"gateOpen",x:a.x,z:a.z})}this.gateOpen&&Math.hypot(this.car.x-this.world.gate.x,this.car.z-this.world.gate.z)<5&&(this.phase="won",this.events.push({t:"win",x:this.world.gate.x,z:this.world.gate.z}))}stepRam(){let e=this.car,t=N.ram,n=this.hunter;if(e.dash>0&&n.here&&Math.hypot(n.x-e.x,n.z-e.z)<t.bossReach){let r=Dt(e.x-n.x,e.z-n.z);if(e.dash=0,e.v=0,e.kx=st(r)*14,e.kz=rt(r)*14,n.weak){let a=e.charged>0;e.charged=0,this.stats.ram++,this.events.push({t:"ram",x:n.x,z:n.z,boss:!1,power:a}),n.hit(0,a?N.counter.damage:t.damage);return}n.bumped(),this.events.push({t:"ram",x:n.x,z:n.z,boss:!0,power:!1},{t:"hurt",x:e.x,z:e.z}),this.hurt(t.bossSelf,"\u649E\u5927\u5DEB\u5E2B");return}for(let r of this.mages){if(r.state==="dead"||r.state==="hidden")continue;let a=Math.hypot(r.x-e.x,r.z-e.z);if(a>=t.reach)continue;let o=a>.05?Dt(r.x-e.x,r.z-e.z):e.yaw;if(e.dash>0){if(this.warded(r)){e.dash=0,e.v=0,e.kx=-st(o)*9,e.kz=-rt(o)*9,this.events.push({t:"ward",x:r.x,z:r.z,el:r.el,id:r.id,ram:!0}),r.state!=="alert"&&r.state!=="stun"&&this.alarm(r);return}if(r.shield&&e.charged<=0){e.dash=0,e.v=0,e.kx=-st(o)*15,e.kz=-rt(o)*15,this.stats.ram++,this.hunter.add(N.shield.stir),this.events.push({t:"block",x:r.x,z:r.z,el:r.el,id:r.id},{t:"hurt",x:e.x,z:e.z}),this.alarm(r),this.hurt(t.self,"\u81EA\u5DF1\u885D\u649E");return}let l=e.charged>0,c=N.counter;e.charged=0,l&&this.stats.power++,e.dash=0,e.v*=t.keep,r.caught=!1,r.push={x:st(o)*t.push,z:rt(o)*t.push},this.stats.ram++,this.hunter.add(l?c.stir:t.stir),this.events.push({t:"ram",x:r.x,z:r.z,boss:!1,power:l}),l||this.events.push({t:"hurt",x:e.x,z:e.z});let h=r.shield;if(h?(r.shield=!1,this.stats.broke++,this.events.push({t:"break",x:r.x,z:r.z,el:r.el}),r.state!=="alert"&&this.alarm(r)):this.damage(r,l?c.damage:t.damage,!1,0),r.hp>0&&(r.state="stun",r.t=h?N.shield.stun:l?c.stun:t.stun,r.cast=0,r.poke=0),l||this.hurt(t.self,"\u81EA\u5DF1\u885D\u649E"),this.phase!=="play")return;continue}r.x=e.x+st(o)*t.reach,r.z=e.z+rt(o)*t.reach,this.collide(r,.6,!1),Math.abs(e.v)>1&&(r.state==="patrol"||r.state==="search")&&(this.events.push({t:"bump",x:r.x,z:r.z}),this.alarm(r))}}countered(e,t=N.counter.energy[e]){let n=this.car;n.energy=Math.min(N.energy.max,n.energy+t),n.charged=N.counter.time,this.stats.counter++,this.events.push({t:"counter",x:n.x,z:n.z,el:e,energy:t}),this.modules.has("cannon")&&n.cells<N.cannon.full&&(n.cells++,this.events.push({t:"store",x:n.x,z:n.z,n:n.cells}))}stepCar(e,t){let n=this.car,i=N.car;for(let b of["dash","dashCd","gunCd","overheated","swing","busy","busy2","boost","soaked","overload","charged","spinning"])n[b]=Math.max(0,n[b]-e);n.sinceShot+=e,n.aim=t.aim,n.crouch=t.crouch&&n.dash<=0,this.dim=qi(this.dim+(n.crouch?3:-3)*e,0,1),n.brace=!!this.gust,n.thrust=Math.min(i.dashCharges,n.thrust+e/i.dashRefill),n.inFern=this.world.ferns.some(b=>Math.hypot(n.x-b.x,n.z-b.z)<b.r);let r=n.crouch?i.crouchSpeed:n.boost>0?i.boostSpeed:i.speed,a=t.y>=0?t.y*r:t.y*Math.min(r,i.reverse);n.brace?a*=N.wind.drive:n.net&&(a*=N.net.drive),n.soaked>0&&(a*=.6),n.spinning>0&&(a*=.25);let o=st(n.yaw),l=rt(n.yaw),c=(We(n.x+o*2.5,n.z+l*2.5)-We(n.x-o*2.5,n.z-l*2.5))/5;if(a*=1-qi(c*Math.sign(a)*i.slope,-.25,.45),t.dash&&n.dashCd<=0&&n.thrust<1)this.events.push({t:"noDash",x:n.x,z:n.z});else if(t.dash&&n.dashCd<=0){n.thrust-=1;let b=this.modules.has("silent");this.noise(N.noise.dash*(b?N.silent.noise:1)),this.hunter.add(N.stir.dash*(1+this.clatter*N.carry.dash)*(b?N.silent.stir:1)),this.ghost(),n.leap=0,n.dash=i.dashTime,n.dashCd=i.dashCooldown,n.dashDir=t.y<0?-1:1,this.events.push({t:"dash",x:n.x,z:n.z})}t.dash&&n.dash>0&&(this.lead=t.lead??null),this.lead!==null&&(n.dash<=0?this.lead=null:n.yaw=this.turn(n.yaw,this.lead,7*e));let h=this.modules.has("jump"),f=h&&n.v!==0&&this.over(1.2);if(h&&n.dash<=0&&n.leap>=0&&n.leap<N.jump.extra&&Math.abs(n.v)>i.dashSpeed*.8&&this.over(0)&&(n.dash=e,n.leap+=e),f&&n.dash>0&&n.lift<.1&&this.events.push({t:"jump",x:n.x,z:n.z}),n.lift+=((f&&n.dash>0?N.jump.high:0)-n.lift)*(1-Math.exp(-(n.dash>0?16:9)*e)),n.dash>0)n.v=n.dashDir*i.dashSpeed;else{let b=a*n.v<0||Math.abs(a)<Math.abs(n.v);n.v+=(a-n.v)*(1-Math.exp(-(b?i.brake:i.accel)*e))}n.steer+=(qi(t.x,-1,1)-n.steer)*(1-Math.exp(-i.steer*e)),n.yaw=Nt(n.yaw-n.steer*i.turn*qi(n.v/4,-1,1)*(n.dash>0?1.7:1)*e);let u=Math.exp(-4*e);n.kx*=u,n.kz*=u,n.vx=st(n.yaw)*n.v+n.kx,n.vz=rt(n.yaw)*n.v+n.kz;let d=n.x+n.vx*e,p=n.z+n.vz*e;n.x=d,n.z=p,this.collide(n,i.radius,!0,h&&n.dash>0);let x=Math.hypot(n.x-d,n.z-p);if(x>.001){let b=(n.x-d)/x,M=(n.z-p)/x,_=Math.sign(n.v)||1,T=Dt(st(n.yaw)*_,rt(n.yaw)*_),w=-(b*st(T)+M*rt(T));if(w>0){let v=Nt(T-Dt(-b,-M))>=0?1:-1;n.yaw=Nt(n.yaw+v*w*2.6*Math.min(1,Math.abs(t.y)+.2)*e),n.v*=1-Math.max(0,w-.55)*5*e}}n.spinning>0&&(n.yaw=Nt(n.yaw+7*e)),(this.rumble+=e)>.5&&(this.rumble=0,Math.abs(n.v)>N.noise.quiet&&this.noise(Math.abs(n.v)*N.noise.drive*(1+this.clatter*N.carry.noise))),this.stepClatter(e);let m=n.crouch&&(Math.abs(n.v)<.6||this.modules.has("veil")&&Math.abs(n.v)<=i.crouchSpeed*1.3)&&!t.net&&n.sinceShot>.8&&!this.watched,g=n.disguise;n.disguise=qi(n.disguise+(m?e/N.disguise.time:-4*e),0,1),g<1&&n.disguise>=1&&this.events.push({t:"cloak",x:n.x,z:n.z})}stepTools(e,t){let n=this.car,i=N.net,r=N.energy,a=this.modules.has("battery"),o=a?r.batteryCap:r.trickleCap,l=n.hidden&&(n.crouch||Math.abs(n.v)<1);n.energy>=o||(l&&n.sinceShot>r.hideDelay?n.energy=Math.min(o,n.energy+(a?r.hideBattery:r.hide)*e):n.sinceShot>r.delay&&(n.energy=Math.min(o,n.energy+(a?r.batteryTrickle:r.trickle)*e)));let c=n.net;n.net=t.net&&n.overheated<=0,n.netAge=n.net?c?n.netAge+e:0:9,n.net?n.heat+=(this.orb?i.heatFire:i.heatOpen)*e:n.heat=Math.max(0,n.heat-i.cool*e),this.orb&&(this.orb.angle+=i.spin*e,this.orb.turned+=i.spin*e,c&&!n.net&&this.throwOrb()),n.steam&&!n.net&&(n.steam=!1,this.fogs.push({x:n.x,z:n.z,t:N.steam.time}),this.events.push({t:"steam",x:n.x,z:n.z}));for(let f of this.fogs)f.t-=e;this.fogs=this.fogs.filter(f=>f.t>0),this.decoyWait-=e,this.decoy&&(this.decoy.t-=e)<=0&&this.popDecoy(),n.heat>=100&&(n.overheated=i.overheatTime,n.heat=99,n.net=!1,this.events.push({t:"overheat",x:n.x,z:n.z}),this.orb&&(this.orb=null,this.hurt(15,"\u7DB2\u5B50\u904E\u71B1")));let h=t.fire&&!this.trigger;if(this.trigger=t.fire,h&&n.cells>=N.cannon.full&&!this.orb&&!n.brace&&!n.net){let f=N.cannon,u=this.gunAim(t.aim,.2);n.cells=0,n.sinceShot=0,n.gunCd=.5,this.shoot("reflect",n.x+st(u)*3,n.z+rt(u)*3,u,f.speed,f.radius,1.4,f.damage,!0),this.shots[this.shots.length-1].heavy=!0,n.kx-=st(u)*7,n.kz-=rt(u)*7,this.events.push({t:"cannon",x:n.x,z:n.z}),this.noise(N.noise.gun),this.hunter.add(N.stir.dash)}if(t.fire&&!this.orb&&!n.brace&&!n.net&&n.gunCd<=0)if(n.energy>=N.gun.energy){let f=n.overload>0;n.gunCd=1/N.gun.rate,n.energy-=f?0:N.gun.energy,n.sinceShot=0;let u=this.gunAim(t.aim,.07)+(this.rnd()-.5)*.02;this.shoot("bullet",n.x+st(u)*2,n.z+rt(u)*2,u,N.gun.speed,.15,N.gun.range/N.gun.speed,N.gun.damage*(f?N.gun.overloadMult:1),f),this.events.push({t:"shoot",x:n.x,z:n.z}),this.noise(N.noise.gun),this.hunter.add(N.stir.shot)}else n.gunCd=.4,this.events.push({t:"empty",x:n.x,z:n.z})}get slots(){let e=this.car;return(this.modules.has("twin")?2:1)-+!!this.orb-+!!this.orb?.twin-+!!this.gust-+(e.busy>0)-+(e.busy2>0)}free(){return this.car.net&&this.slots>0}occupy(e=N.net.busy){let t=this.car;t.busy>0?t.busy2=e:t.busy=e}inCone(e,t,n,i){let r=e-this.car.x,a=t-this.car.z;return Math.hypot(r,a)<n&&Math.abs(Nt(Dt(r,a)-this.car.aim))<i}blends(e){return this.car.disguise>=1&&Math.hypot(e.x-this.car.x,e.z-this.car.z)>N.disguise.spot+this.clatter*N.carry.spot}inArc(e){return Math.abs(Nt(e-this.car.yaw))<=N.gun.arc}gunAim(e,t=0){let n=this.car.yaw,i=r=>Nt(n+qi(Nt(r-n),-N.gun.arc,N.gun.arc));return i(this.assist(i(e),t))}assist(e,t){let n=t,i=e;for(let r of this.foes()){if(!this.spots(r.x,r.z))continue;let a=Dt(r.x-this.car.x,r.z-this.car.z),o=Math.abs(Nt(a-e));o<n&&Math.hypot(r.x-this.car.x,r.z-this.car.z)<46&&(n=o,i=a)}return i}orbAim(){if(!this.orb)return null;let e=this.car,t=N.net,n=e.aim-Math.PI/2;return{x:e.x+st(this.orb.angle)*t.orbitRadius,z:e.z+rt(this.orb.angle)*t.orbitRadius,heading:e.aim,gold:n,grade:Math.abs(Nt(this.orb.angle-n))<t.gold&&this.orb.turned>.4?"perfect":"good"}}throwOrb(){let e=N.net,t=this.orbAim(),n=Math.min(e.maxTurns,Math.floor(this.orb.turned/ms)),i=this.car,r=t.grade==="perfect",a=!!this.orb.twin;this.orb=null;let o=null,l=e.assist;for(let f of this.foes()){if(Math.hypot(f.x-i.x,f.z-i.z)>40||!this.spots(f.x,f.z))continue;let u=Math.abs(Nt(Dt(f.x-i.x,f.z-i.z)-i.aim));u<l&&(l=u,o=f)}let c=o?o.x:i.x+st(i.aim)*24,h=o?o.z:i.z+rt(i.aim)*24;this.stats.reflect++,r&&this.stats.perfect++,this.countered("fire"),this.shoot("reflect",t.x,t.z,Dt(c-t.x,h-t.z),e.throwSpeed,.8,2,(e.damage+n*e.perTurn)*(r?e.perfectMult:1),r),o&&(this.shots[this.shots.length-1].target=o.id),a&&(this.shoot("reflect",2*i.x-t.x,2*i.z-t.z,Dt(c-2*i.x+t.x,h-2*i.z+t.z),e.throwSpeed,.8,2,e.damage+n*e.perTurn),o&&(this.shots[this.shots.length-1].target=o.id)),this.events.push({t:"throw",x:t.x,z:t.z,grade:t.grade,turns:n})}shoot(e,t,n,i,r,a,o,l,c=!1){this.shots.push({id:this.nextId++,kind:e,x:t,z:n,y:1.5,vx:st(i)*r,vz:rt(i)*r,r:a,life:o,age:0,damage:l,perfect:c,grip:0})}hurt(e,t="\u5176\u4ED6"){let n=this.car;this.phase==="play"&&(this.toll[t]=(this.toll[t]??0)+Math.min(e,n.hp),n.hp-=e,n.hp<=0&&(n.hp=0,this.phase="dead",this.deaths++,this.orb=null,this.events.push({t:"die",x:n.x,z:n.z}),this.spill(),this.raid.fall()))}spill(){let e=this.load,t=this.car;if(!e)return;let n=this.opening(t.x,t.z);qt.filter(i=>this.carry[i]).forEach((i,r)=>this.world.pickups.push({kind:i,x:n.x+Math.cos(r*1.26)*1.4,z:n.z+Math.sin(r*1.26)*1.4,taken:!1,n:this.carry[i],lost:!0})),this.carry=Ns(),this.events.push({t:"spill",...n,n:e})}damage(e,t,n,i=t,r=!1){if(e.state==="dead"||e.state==="hidden")return;if(this.warded(e)){this.events.push({t:"ward",x:e.x,z:e.z,el:e.el,id:e.id,ram:!1}),e.state!=="alert"&&e.state!=="stun"&&this.alarm(e);return}let a=e.shield&&r;if(a&&(e.shield=!1,this.stats.broke++,this.events.push({t:"break",x:e.x,z:e.z,el:e.el})),e.state==="patrol"||e.state==="search"){let o=this.car,l=N.stealth,c=Math.hypot(e.x-o.x,e.z-o.z)<l.ambushRange,h=n&&c,f=Math.abs(Nt(Dt(o.x-e.x,o.z-e.z)-e.yaw))>l.back;this.alarm(e,h),h&&(e.caught=!0,t+=f?l.backstab:l.ambushDamage,this.stats.sneak++,this.events.push({t:"sneak",x:e.x,z:e.z,el:e.el,back:f}),e.state="stun",e.t=f?l.backStun:l.ambushStun)}if(a&&(t*=N.shield.through,e.state="stun",e.t=N.shield.stun,e.cast=0,e.poke=0),e.hp-=t,t>1&&this.events.push({t:"hit",x:e.x,z:e.z,damage:t,el:e.el}),e.hp<=0){if(e.state="dead",e.t=0,e.cast=0,this.stats.kill++,e.raid&&this.raid.fallen(e),this.hunter.add(e.caught?N.stir.quietKill:N.stir.kill),this.events.push({t:"kill",x:e.x,z:e.z,el:e.el}),this.car.hp<N.mage.mercy&&this.world.pickups.push({kind:"repair",x:e.x,z:e.z,taken:!1,lost:!0}),this.world.pickups.push({kind:e.el,...this.opening(e.x,e.z),taken:!1,n:e.level>1?N.shield.drop:1}),e.level>1&&ps(e.home.x,e.home.z)===2){let o=this.opening(e.x+2.4,e.z);this.world.pickups.push({kind:"rune",...o,taken:!1,n:1})}return}e.cast>0&&(e.poke+=i)>=N.mage.interrupt&&(e.cast=0,e.poke=0,e.state="stun",e.t=N.mage.stun,e.rest=1,this.stats.interrupt++,this.events.push({t:"interrupt",x:e.x,z:e.z,el:e.el}))}crackable(e){return e.shield&&!this.warded(e)&&this.car.charged>0&&Math.hypot(e.x-this.car.x,e.z-this.car.z)<34}opening(e,t){for(let n=0;n<14;n++)for(let i=0;i<12;i++){let r=e+Math.cos(i/12*ms)*n,a=t+Math.sin(i/12*ms)*n;if(Math.hypot(r,a)<$e-4&&this.world.obstacles.every(o=>o.kind==="low"||o.kind==="log"||Math.hypot(o.x-r,o.z-a)>o.r+N.car.radius))return{x:r,z:a}}return{x:e,z:t}}alarm(e,t=!1){e.state!=="alert"&&!t&&this.hunter.add(N.stir.spotted),e.state!=="alert"&&this.events.push({t:"spot",x:e.x,z:e.z,el:e.el});for(let n of this.mages)(n===e||!t)&&n.group===e.group&&Math.hypot(n.x-e.x,n.z-e.z)<N.stealth.alarm&&(n===e||n.state==="patrol"||n.state==="search")&&(n.state="alert",n.sense=1,n.unseen=0,n.seen={x:this.car.x,z:this.car.z},n.rest=Math.max(n.rest,.5+this.rnd()))}stepMage(e,t){let n=this.car,i=N.stealth,r=n.x-e.x,a=n.z-e.z,o=Math.hypot(r,a),l=Dt(r,a);if(e.moving=e.point=!1,e.state==="dead"){e.t+=t;return}if(e.push.x||e.push.z){e.x+=e.push.x*t,e.z+=e.push.z*t;let C=Math.exp(-5*t);e.push.x*=C,e.push.z*=C,Math.hypot(e.push.x,e.push.z)<.4&&(e.push={x:0,z:0}),this.collide(e,.6,!1)}if(e.state==="hidden"){o<e.ambush&&(e.state="alert",e.rest=1.6+this.rnd()*1.5,e.sense=1,e.yaw=l,e.seen={x:n.x,z:n.z},this.events.push({t:"appear",x:e.x,z:e.z,el:e.el}));return}if(e.state==="stun"){(e.t-=t)<=0&&(e.state="alert",e.caught=!1,e.unseen=0,e.seen={x:n.x,z:n.z});return}let c=this.sees(e)&&(e.state!=="alert"||o<(e.raid?N.raid.sight:N.chase.sight)*(n.crouch?.5:1))&&!this.blends(e);if(e.raid&&this.raid.think(e,c,t))return;if(e.state==="patrol"||e.state==="search"){let C=this.sightOf(e),I=c&&o<C&&Math.abs(Nt(l-e.yaw))<i.halfAngle,U=c&&o<i.near*(n.crouch?.6:1)*(1-.4*n.disguise);if(I||U){if(e.sense+=t*(.45+1.8*(1-o/i.sight)),e.sense>=1)return e.state="patrol",this.alarm(e);e.yaw=this.turn(e.yaw,l,t*.6)}else e.sense=Math.max(0,e.sense-t*.35);if(e.t-=t,e.state==="search"){let G=N.chase;if(Math.hypot(e.x-e.home.x,e.z-e.home.z)>G.leash&&(e.t=0),Math.hypot(e.seen.x-e.x,e.seen.z-e.z)>2&&e.look<=0)this.walk(e,e.seen.x,e.seen.z,G.search,t);else if(e.look<=0)e.look=1.4;else if(e.yaw+=Math.sin(this.time*2.6+e.id)*t*2.4,(e.look-=t)<=0){let k=this.rnd()*ms,X=4+this.rnd()*G.roam;e.seen={x:e.seen.x+Math.cos(k)*X,z:e.seen.z+Math.sin(k)*X};let $=Math.hypot(e.seen.x,e.seen.z);$>$e-6&&(e.seen.x*=($e-6)/$,e.seen.z*=($e-6)/$)}e.t<=0&&(e.state="patrol",e.busy=!1,e.wander={...e.home},e.t=4)}else if(Math.hypot(e.wander.x-e.x,e.wander.z-e.z)>.6&&e.t>0)this.walk(e,e.wander.x,e.wander.z,Math.hypot(e.x-e.home.x,e.z-e.home.z)>9?N.chase.back:N.mage.walk,t);else if(e.t<-2.5){let G=this.rnd()*ms;e.wander={x:e.home.x+Math.cos(G)*5,z:e.home.z+Math.sin(G)*5},e.t=5}return}if(c)e.unseen=0,e.seen={x:n.x,z:n.z},e.trail={x:n.vx,z:n.vz};else if(e.unseen===0){let C=this.rnd()*ms,I=(.4+this.rnd()*.6)*N.chase.miss*o;e.seen.x+=Math.cos(C)*I,e.seen.z+=Math.sin(C)*I}else e.unseen<N.chase.guess&&(e.seen.x+=e.trail.x*t,e.seen.z+=e.trail.z*t);if(!c){if((e.unseen+=t)>(this.fooled(e.x,e.z)?N.chase.fooled:i.loseAfter)&&e.cast<=0){e.state="search",e.t=i.searchTime,e.look=0,e.sense=.4,this.events.push({t:"lost",x:e.x,z:e.z,el:e.el});return}}if(this.called&&c&&this.hunter.hear(n.x,n.z,999),this.called&&!e.busy){e.cast=0,e.rest=Math.max(e.rest,2),e.yaw=this.turn(e.yaw,l,t*4),c&&N.hunter.point&&this.aside(e,o,t);return}let h=N.spells[e.el];if(e.cast>0){if(e.cast+=t,e.el!=="bolt"||e.cast<h.windup-.35){let C=e.el==="bolt"?0:o/Math.max(h.speed,1)*.55;c&&(e.castYaw=Dt(r+n.vx*C,a+n.vz*C))}e.yaw=this.turn(e.yaw,e.castYaw,t*3),e.cast>=h.windup&&(e.cast=0,e.poke=0,e.rest=h.rest*(e.level>1?N.shield.rest:1)*(.85+this.rnd()*.4),this.release(e));return}e.yaw=this.turn(e.yaw,l,t*2),e.rest-=t;let f=c?o<N.mage.keepMin?-1:o>N.mage.keepMax?1:0:1,u=Math.cos(l)*e.side,d=-Math.sin(l)*e.side,p=c?e.x+st(l)*f*4+u*3:e.seen.x,x=c?e.z+rt(l)*f*4+d*3:e.seen.z,m=N.chase,g=!c||o>N.mage.keepMax,b=this.mages.filter(C=>C.group===e.group&&C.state==="alert"),M=b.length>1?(b.indexOf(e)-(b.length-1)/2)*m.flank:0,_=g&&c?n.x+n.vx*m.cut+Math.cos(l)*M:p,T=g&&c?n.z+n.vz*m.cut-Math.sin(l)*M:x,w=e.x,v=e.z;e.dodge>0&&(e.dodge-=t);let y=g&&e.dodge>0;this.walk(e,y?e.x+u*4+st(l)*1.5:_,y?e.z+d*4+rt(l)*1.5:T,g?c||e.unseen<1.2?m.run:m.search:f?N.mage.run:N.mage.run*.5,t,!1),Math.hypot(e.x-w,e.z-v)<(g?m.search*.35:N.mage.run*.2)*t&&(e.side*=-1,g&&(e.dodge=.7)),e.rest<=0&&c&&o<N.chase.cast&&(e.cast=.001,e.poke=0,e.castYaw=l,this.rnd()<.4&&(e.side*=-1),this.events.push({t:"cast",x:e.x,z:e.z,el:e.el}))}aside(e,t,n){let i=this.car,r=this.hunter,a=N.hunter;if(e.point=!0,t>a.aside*2)return;let o=Dt(r.x-i.x,r.z-i.z),l=Nt(Dt(e.x-i.x,e.z-i.z)-o),c=Math.abs(l)<a.lane,h=Math.abs(l)<.1?e.side:Math.sign(l),f=this.mages.some(p=>p.id<e.id&&p.point&&Math.hypot(p.x-e.x,p.z-e.z)<5);if(t>=a.aside&&!c&&!f)return;let u=c?o+h*(a.lane+.3):o+l+(f?h*.35:0),d=Math.max(t,a.aside+1);this.walk(e,i.x+st(u)*d,i.z+rt(u)*d,N.mage.run,n,!1)}turn(e,t,n){return Nt(e+qi(Nt(t-e),-n,n))}walk(e,t,n,i,r,a=!0){let o=Dt(t-e.x,n-e.z);if(this.fogs.some(u=>{let d=Math.hypot(e.x-u.x,e.z-u.z);return d<N.steam.radius&&Math.hypot(e.x+st(o)-u.x,e.z+rt(o)-u.z)<d})){e.yaw=this.turn(e.yaw,o,r*3);return}e.x+=st(o)*i*r,e.z+=rt(o)*i*r,e.moving=!0,this.collide(e,.6,!1);let l=e.x-Ne.x,c=e.z-Ne.z,h=Math.hypot(l,c)||1,f=Ne.r+4;h<f&&!e.raid&&(e.x=Ne.x+l/h*f,e.z=Ne.z+c/h*f);for(let u of this.mages)if(u!==e&&u.state!=="dead"&&u.state!=="hidden"){let d=Math.hypot(e.x-u.x,e.z-u.z);d<3&&d>.01&&(e.x+=(e.x-u.x)/d*r*2,e.z+=(e.z-u.z)/d*r*2)}a&&(e.yaw=this.turn(e.yaw,o,r*3))}release(e){let t=N.spells[e.el],n=e.castYaw,i=e.x+st(n)*1.4,r=e.z+rt(n)*1.4;if(e.el!=="bolt")return this.shoot(e.el,i,r,n,t.speed,t.radius,e.el==="wind"?8:4.5,t.damage);let a=this.car,o=40,l=i+st(n)*o,c=r+rt(n)*o,h=this.blockAt(i,r,l,c,a.crouch)*o,f=(a.x-i)*st(n)+(a.z-r)*rt(n),u=Math.abs((a.x-i)*rt(n)-(a.z-r)*st(n));if(f>0&&f<h&&u<t.radius)if(h=f,this.free()&&this.inCone(e.x,e.z,99,N.net.halfAngle)){this.occupy();let d=this.modules.has("coil");d?(a.overload=N.gun.overloadTime,this.stats.charge++):(a.heat=Math.min(95,a.heat+40),this.hurt(t.damage*.3,"\u63A5\u4E0B\u7684\u9583\u96FB")),this.events.push({t:"charge",x:a.x,z:a.z,stored:d}),this.phase==="play"&&this.countered("bolt",d?N.energy.lightning:void 0)}else a.dash<=0&&(this.hurt(t.damage,"\u9583\u96FB"),this.events.push({t:"hurt",x:a.x,z:a.z}));this.events.push({t:"bolt",x:i,z:r,x2:i+st(n)*h,z2:r+rt(n)*h})}stepShots(e){let t=this.car;for(let n of this.shots){if(n.age+=e,n.life-=e,n.life<=0)continue;let i=n.x,r=n.z,a=t.x-n.x,o=t.z-n.z,l=Math.hypot(a,o);if(n.kind==="wind"){let f=Dt(a,o),u=N.spells.wind.speed;n.vx+=(st(f)*u-n.vx)*e*1.4,n.vz+=(rt(f)*u-n.vz)*e*1.4}let c=n.target?this.foes().find(f=>f.id===n.target):null;if(c){let f=Math.hypot(n.vx,n.vz),u=this.turn(Dt(n.vx,n.vz),Dt(c.x-n.x,c.z-n.z),N.net.homing*e);n.vx=st(u)*f,n.vz=rt(u)*f}n.kind==="stone"&&(n.vx*=1+.25*e,n.vz*=1+.25*e),n.x+=n.vx*e,n.z+=n.vz*e;let h=n.kind==="bullet"||n.kind==="reflect"||n.kind==="shard";if(n.kind!=="wind"&&(this.blockAt(i,r,n.x,n.z,!h&&(t.crouch||n.kind==="stone"))<1||this.world.obstacles.some(u=>u.kind!=="low"&&u.kind!=="log"&&Math.hypot(u.x-n.x,u.z-n.z)<u.r+(n.kind==="stone"?.6:0)))){n.life=0,this.events.push({t:"fizzle",x:n.x,z:n.z,kind:n.kind});continue}if(h){let f=this.hunter;if(f.here){let u=n.x-i,d=n.z-r,p=qi(((f.x-i)*u+(f.z-r)*d)/(u*u+d*d||1),0,1);if(Math.hypot(i+u*p-f.x,r+d*p-f.z)<n.r+1.7){n.life=0,f.hit(n.kind==="reflect"?n.perfect?N.hunter.perfectPower:N.hunter.reflectPower:N.hunter.gunPower,n.damage,!!n.heavy),this.events.push({t:"fizzle",x:n.x,z:n.z,kind:n.kind});continue}}for(let u of this.mages){if(u.state==="dead"||u.state==="hidden")continue;let d=n.x-i,p=n.z-r,x=qi(((u.x-i)*d+(u.z-r)*p)/(d*d+p*p||1),0,1);if(Math.hypot(i+d*x-u.x,r+p*x-u.z)<n.r+.65){n.life=0,this.damage(u,n.damage,!0,n.kind==="bullet"?n.damage:99,n.kind==="reflect"),n.kind==="reflect"&&this.events.push({t:"fizzle",x:u.x,z:u.z,kind:"reflect"});break}}continue}if(n.kind==="wind"){this.stepWind(n,l,e);continue}if(n.kind==="stone"){if(this.free()&&l<N.net.range){if(n.life=0,this.occupy(),t.netAge>N.net.timing){t.heat=Math.min(95,t.heat+N.stone.heat*1.4),this.hurt(n.damage*N.stone.early,"\u77F3\u982D\u6309\u592A\u65E9"),this.events.push({t:"early",x:n.x,z:n.z},{t:"hurt",x:t.x,z:t.z},{t:"fizzle",x:n.x,z:n.z,kind:"stone"});continue}if(t.swing=N.hammer.active,this.stats.smash++,this.events.push({t:"smash",x:n.x,z:n.z}),this.countered("stone"),this.modules.has("hammer")){let f=this.assist(t.aim,.3);for(let u=0;u<N.hammer.shards;u++)this.shoot("shard",n.x,n.z,f+(u-(N.hammer.shards-1)/2)*.05,26,.3,.9,N.hammer.shardDamage)}else t.heat=Math.min(95,t.heat+N.stone.heat);continue}}else if(this.free()&&this.inCone(n.x,n.z,N.net.range,N.net.halfAngle)){n.life=0,n.kind==="fire"&&this.orb?(this.orb.twin=!0,this.events.push({t:"catchFire",x:n.x,z:n.z})):n.kind==="fire"?(this.orb={angle:Dt(n.x-t.x,n.z-t.z),turned:0},this.events.push({t:"catchFire",x:n.x,z:n.z})):(this.occupy(),this.modules.has("boiler")&&(t.steam=!0),t.heat=Math.max(0,t.heat-20),this.events.push({t:"soakUp",x:n.x,z:n.z}),this.countered("water"));continue}if(l<N.car.radius+n.r*.5&&t.dash<=0&&(n.life=0,this.hurt(n.damage,n.kind==="fire"?"\u706B\u7403":n.kind==="water"?"\u6C34\u7403":"\u6EFE\u77F3"),this.events.push({t:"hurt",x:t.x,z:t.z},{t:"fizzle",x:n.x,z:n.z,kind:n.kind}),n.kind==="water"&&(t.soaked=3,this.events.push({t:"soak",x:t.x,z:t.z})),n.kind==="stone"&&!t.brace)){let f=Math.hypot(n.vx,n.vz);t.kx=n.vx/f*14,t.kz=n.vz/f*14,t.v*=.4}}this.shots=this.shots.filter(n=>n.life>0)}stepWind(e,t,n){let i=this.car,r=N.wind,a=this.gust;if(a&&a.id===e.id){if(!i.net){this.gust=null,e.grip=0,e.kept={held:a.held,until:e.age+r.keep},this.events.push({t:"windSlip",x:e.x,z:e.z});return}a.held+=n,e.life=Math.max(e.life,1),e.vx=e.vz=0;let o=1-Math.exp(-8*n);e.x+=(i.x+st(i.aim)*r.pin-e.x)*o,e.z+=(i.z+rt(i.aim)*r.pin-e.z)*o,a.held>=this.windHold&&(this.gust=null,e.life=0,this.occupy(N.net.busy*.5),this.stats.wind++,this.modules.has("armor")&&(i.boost=r.boostTime),this.events.push({t:"windOver",x:e.x,z:e.z}),this.countered("wind"));return}if(!a&&this.free()&&t<r.reach){this.gust={id:e.id,held:e.kept&&e.age<e.kept.until?e.kept.held:0},this.events.push({t:"windGrab",x:e.x,z:e.z});return}t>e.r+1||i.dash>0||(e.grip===0&&this.events.push({t:"hurt",x:i.x,z:i.z}),e.grip+=n,e.vx*=1-5*n,e.vz*=1-5*n,this.hurt(e.damage*n,"\u9F8D\u6372\u98A8"),i.spinning=.15,i.x+=(e.x-i.x)*n*2,i.z+=(e.z-i.z)*n*2,e.grip>1.8&&(e.life=0))}get windHold(){return this.modules.has("armor")?N.wind.armorHold:N.wind.hold}stoneCue(e){let t=Math.hypot(e.vx,e.vz)||1;return(Math.hypot(this.car.x-e.x,this.car.z-e.z)-N.net.range)/t-N.net.timing+.08}stepClatter(e){let t=this.car,n=this.clatter;!n||Math.abs(t.v)<=N.noise.quiet||(this.hunter.add(n*N.carry.rattle*e),(this.clank-=e)<=0&&(this.clank=N.carry.gap/(1+n*N.carry.dense)*(.7+this.rnd()*.6),this.events.push({t:"rattle",x:t.x,z:t.z,n})))}stepHome(e){let t=this.car,n=Math.hypot(t.x-Ne.x,t.z-Ne.z);n>Ne.r+2&&(this.docked=!1),n>N.raid.trip&&!this.raid.on&&(this.roamed=!0),this.inHome&&(!this.safe||this.load>0)&&(this.docked=!1),this.parked=this.safe&&Math.abs(t.v)<1?this.parked+e:0,!this.docked&&this.parked>=N.home.dock&&this.unload()}unload(){let e=this.car;if(!this.safe||this.docked&&!this.load)return;this.docked=!0;let t=this.carry,n=this.load>0;this.carry=Ns();for(let i of qt)this.store[i]+=t[i];if(Object.assign(e,{hp:N.car.hp,energy:N.energy.max,heat:0,overheated:0,thrust:N.car.dashCharges}),this.arrived=this.hunter.stir,n&&(this.roamed&&this.outings++,this.roamed=!1,this.raid.hear(this.hunter.stir)),this.hunter.hush(),n){this.stats.trips++,this.mages=this.mages.map(i=>i.state==="dead"&&ps(i.home.x,i.home.z)>0?this.freshMage(i.el,i.group,i.ambush,i.home,i.level):i);for(let i of this.world.pickups)!i.lost&&(i.kind==="repair"||i.kind==="cell")&&(i.taken=!1)}this.events.push({t:"home",x:e.x,z:e.z,got:t,fresh:n})}status(e){let t=qn(e),n=Ho(e);return this.modules.has(e)?"done":this.broken.has(e)?"broken":e===Ds.id&&this.branches<hr||n&&!this.owns(n.id)?"locked":qt.every(i=>this.store[i]>=(t.cost[i]??0))?"ok":"short"}build(e){if(this.safe&&this.status(e)==="broken"){let n=this.spare;return n?(this.store[n]--,this.fit(e),this.events.push({t:"install",x:this.car.x,z:this.car.z,kind:e}),!0):!1}if(!this.safe||this.status(e)!=="ok")return!1;let t=qn(e).cost;for(let n of qt)this.store[n]-=t[n]??0;return this.fit(e),this.events.push({t:"install",x:this.car.x,z:this.car.z,kind:e}),!0}stepPickups(){let e=this.car;for(let t of this.world.pickups)if(!(t.taken||Math.hypot(t.x-e.x,t.z-e.z)>3.4)){if(t.kind==="repair"){if(e.hp>=N.car.hp)continue;e.hp=Math.min(N.car.hp,e.hp+35)}else if(t.kind==="cell"){if(e.energy>=N.energy.max)continue;e.energy=Math.min(N.energy.max,e.energy+N.energy.cell)}else this.carry[t.kind]+=t.n??1;t.kind!=="repair"&&t.kind!=="cell"&&this.hunter.add(N.stir.loot),t.taken=!0,this.events.push({t:"pickup",x:t.x,z:t.z,kind:t.kind,n:t.n??1})}}respawn(){let e=this.car;Object.assign(e,{x:Xi.x,z:Xi.z,yaw:0,disguise:0,vx:0,vz:0,v:0,steer:0,kx:0,kz:0,hp:N.car.hp,energy:Math.max(60,e.energy),heat:0,overheated:0,soaked:0,boost:0,charged:0,spinning:0,net:!1,thrust:N.car.dashCharges}),this.hunter.dismiss(),this.shots=[],this.fogs=[],this.decoy=null,this.orb=this.gust=null,Object.assign(e,{cells:0,steam:!1,lift:0,busy:0,busy2:0}),this.phase="play",this.docked=!0,this.mages=this.mages.filter(t=>!t.raid).map(t=>t.state==="dead"?t:this.freshMage(t.el,t.group,t.ambush,t.home,t.level)),this.events.push({t:"respawn",x:e.x,z:e.z})}threat(){let e=this.car,t=1e9,n=null,i=!1;for(let a of this.shots){if(a.kind==="bullet"||a.kind==="reflect"||a.kind==="shard")continue;let o=e.x-a.x,l=e.z-a.z,c=Math.hypot(o,l);c<26&&o*a.vx+l*a.vz>0&&c<t&&(t=c,n=a.kind,i=a.kind==="stone"?this.stoneCue(a)<=0:c<(a.kind==="wind"?N.wind.reach+1:N.net.range+.5))}if(n)return{el:n,near:i};let r=this.mages.find(a=>a.el==="bolt"&&a.cast>.3&&this.sees(a));return r?{el:"bolt",near:r.cast>N.spells.bolt.windup-.5}:null}};var df=0,mu=1,ff=2;var Qs=1,pf=2,Xr=3,As=0,vn=1,Yt=2,is=0,qr=1,Xt=2,gu=3,xu=4,mf=5;var er=100,gf=101,xf=102,vf=103,bf=104,yf=200,_f=201,Mf=202,Sf=203,vu=204,bu=205,wf=206,Tf=207,Af=208,Ef=209,Cf=210,Rf=211,If=212,Pf=213,zf=214,Pl=0,zl=1,Ll=2,Ir=3,Dl=4,Nl=5,Ul=6,Fl=7,cc=0,Lf=1,Df=2,Ni=0,io=1,so=2,ro=3,tr=4,ao=5,oo=6,lo=7;var yu=300,ss=301,Es=302,co=303,ho=304,Ri=1e3,ri=1001,kl=1002,tn=1003,hc=1004;var uo=1005;var An=1006,Nf=1007;var rs=1008;var Dn=1009,_u=1010,Mu=1011,$r=1012,uc=1013,bi=1014,Cn=1015,mn=1016,dc=1017,fc=1018,nr=1020,Su=35902,wu=35899,Tu=1021,Au=1022,yi=1023,Ii=1026,Ui=1027,Yr=1028,pc=1029,Cs=1030,mc=1031;var gc=1033,fo=33776,po=33777,mo=33778,go=33779,xc=35840,vc=35841,bc=35842,yc=35843,_c=36196,Mc=37492,Sc=37496,wc=37488,Tc=37489,xo=37490,Ac=37491,Ec=37808,Cc=37809,Rc=37810,Ic=37811,Pc=37812,zc=37813,Lc=37814,Dc=37815,Nc=37816,Uc=37817,Fc=37818,kc=37819,Oc=37820,Bc=37821,Gc=36492,Vc=36494,Hc=36495,Wc=36283,Xc=36284,vo=36285,qc=36286;var Ta=2300,Ol=2301,Rl=2302,iu=2303,su=2400,ru=2401,au=2402;var Uf=3200;var bo=0,Ff=1,_i="",wn="srgb",Aa="srgb-linear",Ea="linear",Ft="srgb";var Il=7680;var kf=519,Of=512,Bf=513,Gf=514,Eu=515,Vf=516,Hf=517,Cu=518,Ru=519,Iu=35044;var Pu="300 es",ai=2e3,Pr=2001;function Sm(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}var wm={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(wm.Float16Array=Float16Array);function Tm(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Ca(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Wf(){let s=Ca("canvas");return s.style.display="block",s}var Ed={},zr=null;function Ra(...s){let e="THREE."+s.shift();zr?zr("log",e,...s):console.log(e,...s)}function Xf(s){let e=s[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=s[1];t&&t.isStackTrace?s[0]+=" "+t.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function ct(...s){s=Xf(s);let e="THREE."+s.shift();if(zr)zr("warn",e,...s);else{let t=s[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...s)}}function lt(...s){s=Xf(s);let e="THREE."+s.shift();if(zr)zr("error",e,...s);else{let t=s[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...s)}}function Ci(...s){let e=s.join(" ");e in Ed||(Ed[e]=!0,ct(...s))}function qf(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var $f={[Pl]:Pl,[Ll]:Ul,[Dl]:Dl,[Ir]:Nl,[zl]:zl,[Ul]:Ll,[Fl]:Fl,[Nl]:Ir},Pi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,e);e.target=null}}},zn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Cd=1234567,_a=Math.PI/180,Hs=180/Math.PI;function as(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(zn[s&255]+zn[s>>8&255]+zn[s>>16&255]+zn[s>>24&255]+"-"+zn[e&255]+zn[e>>8&255]+"-"+zn[e>>16&15|64]+zn[e>>24&255]+"-"+zn[t&63|128]+zn[t>>8&255]+"-"+zn[t>>16&255]+zn[t>>24&255]+zn[n&255]+zn[n>>8&255]+zn[n>>16&255]+zn[n>>24&255]).toLowerCase()}function Tt(s,e,t){return Math.max(e,Math.min(t,s))}function zu(s,e){return(s%e+e)%e}function Am(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function Em(s,e,t){return s!==e?(t-s)/(e-s):0}function Ma(s,e,t){return(1-t)*s+t*e}function Cm(s,e,t,n){return Ma(s,e,1-Math.exp(-t*n))}function Rm(s,e=1){return e-Math.abs(zu(s,e*2)-e)}function Im(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function Pm(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function zm(s,e){return s+Math.floor(Math.random()*(e-s+1))}function Lm(s,e){return s+Math.random()*(e-s)}function Dm(s){return s*(.5-Math.random())}function Nm(s){s!==void 0&&(Cd=s);let e=Cd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Um(s){return s*_a}function Fm(s){return s*Hs}function km(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function Om(s){return Math.pow(2,Math.ceil(Math.log2(s)))}function yo(s){return Math.pow(2,Math.floor(Math.log2(s)))}function Bm(s,e,t,n,i){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),h=a((e+n)/2),f=r((e-n)/2),u=a((e-n)/2),d=r((n-e)/2),p=a((n-e)/2);switch(i){case"XYX":s.set(o*h,l*f,l*u,o*c);break;case"YZY":s.set(l*u,o*h,l*f,o*c);break;case"ZXZ":s.set(l*f,l*u,o*h,o*c);break;case"XZX":s.set(o*h,l*p,l*d,o*c);break;case"YXY":s.set(l*d,o*h,l*p,o*c);break;case"ZYZ":s.set(l*p,l*d,o*h,o*c);break;default:ct("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function $c(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Lu(s,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return s;let t=$c(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/t,-1)}function Du(s,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return s;let t=$c(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*t)}var Fi={DEG2RAD:_a,RAD2DEG:Hs,generateUUID:as,clamp:Tt,euclideanModulo:zu,mapLinear:Am,inverseLerp:Em,lerp:Ma,damp:Cm,pingpong:Rm,smoothstep:Im,smootherstep:Pm,randInt:zm,randFloat:Lm,randFloatSpread:Dm,seededRandom:Nm,degToRad:Um,radToDeg:Fm,isPowerOfTwo:km,ceilPowerOfTwo:Om,floorPowerOfTwo:yo,setQuaternionFromProperEuler:Bm,normalize:Du,denormalize:Lu},de=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Tt(this.x,e.x,t.x),this.y=Tt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Tt(this.x,e,t),this.y=Tt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Tt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*i+e.x,this.y=r*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},$n=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],f=n[i+3],u=r[a+0],d=r[a+1],p=r[a+2],x=r[a+3];if(f!==x||l!==u||c!==d||h!==p){let m=l*u+c*d+h*p+f*x;m<0&&(u=-u,d=-d,p=-p,x=-x,m=-m);let g=1-o;if(m<.9995){let b=Math.acos(m),M=Math.sin(b);g=Math.sin(g*b)/M,o=Math.sin(o*b)/M,l=l*g+u*o,c=c*g+d*o,h=h*g+p*o,f=f*g+x*o}else{l=l*g+u*o,c=c*g+d*o,h=h*g+p*o,f=f*g+x*o;let b=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=b,c*=b,h*=b,f*=b}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,i,r,a){let o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],f=r[a],u=r[a+1],d=r[a+2],p=r[a+3];return e[t]=o*p+h*f+l*d-c*u,e[t+1]=l*p+h*u+c*f-o*d,e[t+2]=c*p+h*d+o*u-l*f,e[t+3]=h*p-o*f-l*u-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),f=o(r/2),u=l(n/2),d=l(i/2),p=l(r/2);switch(a){case"XYZ":this._x=u*h*f+c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f-u*d*p;break;case"YXZ":this._x=u*h*f+c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f+u*d*p;break;case"ZXY":this._x=u*h*f-c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f-u*d*p;break;case"ZYX":this._x=u*h*f-c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f+u*d*p;break;case"YZX":this._x=u*h*f+c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f-u*d*p;break;case"XZY":this._x=u*h*f-c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f+u*d*p;break;default:ct("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],f=t[10],u=n+o+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-i)*d}else if(n>o&&n>f){let d=2*Math.sqrt(1+n-o-f);this._w=(h-l)/d,this._x=.25*d,this._y=(i+a)/d,this._z=(r+c)/d}else if(o>f){let d=2*Math.sqrt(1+o-n-f);this._w=(r-c)/d,this._x=(i+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+f-n-o);this._w=(a-i)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Tt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+i*c-r*l,this._y=i*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,i=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,i=-i,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Rd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Rd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*i-o*n),h=2*(o*t-r*i),f=2*(r*n-a*t);return this.x=t+l*c+a*f-o*h,this.y=n+l*h+o*c-r*f,this.z=i+l*f+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Tt(this.x,e.x,t.x),this.y=Tt(this.y,e.y,t.y),this.z=Tt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Tt(this.x,e,t),this.y=Tt(this.y,e,t),this.z=Tt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ph.copy(this).projectOnVector(e),this.sub(Ph)}reflect(e){return this.sub(Ph.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Tt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ph=new F,Rd=new $n,mt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,i,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,l,c)}set(e,t,n,i,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=i,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],f=n[7],u=n[2],d=n[5],p=n[8],x=i[0],m=i[3],g=i[6],b=i[1],M=i[4],_=i[7],T=i[2],w=i[5],v=i[8];return r[0]=a*x+o*b+l*T,r[3]=a*m+o*M+l*w,r[6]=a*g+o*_+l*v,r[1]=c*x+h*b+f*T,r[4]=c*m+h*M+f*w,r[7]=c*g+h*_+f*v,r[2]=u*x+d*b+p*T,r[5]=u*m+d*M+p*w,r[8]=u*g+d*_+p*v,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+i*r*c-i*a*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],f=h*a-o*c,u=o*l-h*r,d=c*r-a*l,p=t*f+n*u+i*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return e[0]=f*x,e[1]=(i*c-h*n)*x,e[2]=(o*n-i*a)*x,e[3]=u*x,e[4]=(h*t-i*l)*x,e[5]=(i*r-o*t)*x,e[6]=d*x,e[7]=(n*l-c*t)*x,e[8]=(a*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-i*c,i*l,-i*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Ci("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(zh.makeScale(e,t)),this}rotate(e){return Ci("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(zh.makeRotation(-e)),this}translate(e,t){return Ci("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(zh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},zh=new mt,Id=new mt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Pd=new mt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Gm(){let s={enabled:!0,workingColorSpace:Aa,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ft&&(i.r=ji(i.r),i.g=ji(i.g),i.b=ji(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ft&&(i.r=Rr(i.r),i.g=Rr(i.g),i.b=Rr(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===_i?Ea:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Aa]:{primaries:e,whitePoint:n,transfer:Ea,toXYZ:Id,fromXYZ:Pd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:wn},outputColorSpaceConfig:{drawingBufferColorSpace:wn}},[wn]:{primaries:e,whitePoint:n,transfer:Ft,toXYZ:Id,fromXYZ:Pd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:wn}}}),s}var Ct=Gm();function ji(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Rr(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var ur,Bl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ur===void 0&&(ur=Ca("canvas")),ur.width=e.width,ur.height=e.height;let i=ur.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=ur}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ca("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=ji(r[a]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ji(t[n]/255)*255):t[n]=ji(t[n]);return{data:t,width:e.width,height:e.height}}else return ct("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Vm=0,Lr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Vm++}),this.uuid=as(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(Lh(i[a].image)):r.push(Lh(i[a]))}else r=Lh(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function Lh(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Bl.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(ct("Texture: Unable to serialize Texture."),{})}var Hm=0,Dh=new F,En=class s extends Pi{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=ri,i=ri,r=An,a=rs,o=yi,l=Dn,c=s.DEFAULT_ANISOTROPY,h=_i){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Hm++}),this.uuid=as(),this.name="",this.source=new Lr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new de(0,0),this.repeat=new de(1,1),this.center=new de(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new mt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Dh).x}get height(){return this.source.getSize(Dh).y}get depth(){return this.source.getSize(Dh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){ct(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){ct(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==yu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ri:e.x=e.x-Math.floor(e.x);break;case ri:e.x=e.x<0?0:1;break;case kl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ri:e.y=e.y-Math.floor(e.y);break;case ri:e.y=e.y<0?0:1;break;case kl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};En.DEFAULT_IMAGE=null;En.DEFAULT_MAPPING=yu;En.DEFAULT_ANISOTROPY=1;var Bt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Tt(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,l=e.elements,c=l[0],h=l[4],f=l[8],u=l[1],d=l[5],p=l[9],x=l[2],m=l[6],g=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+x)<.1&&Math.abs(p+m)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(c+1)/2,_=(d+1)/2,T=(g+1)/2,w=(h+u)/4,v=(f+x)/4,y=(p+m)/4;return M>_&&M>T?M<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(M),i=w/n,r=v/n):_>T?_<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(_),n=w/i,r=y/i):T<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(T),n=v/r,i=y/r),this.set(n,i,r,t),this}let b=Math.sqrt((m-p)*(m-p)+(f-x)*(f-x)+(u-h)*(u-h));return Math.abs(b)<.001&&(b=1),this.x=(m-p)/b,this.y=(f-x)/b,this.z=(u-h)/b,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Tt(this.x,e.x,t.x),this.y=Tt(this.y,e.y,t.y),this.z=Tt(this.z,e.z,t.z),this.w=Tt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Tt(this.x,e,t),this.y=Tt(this.y,e,t),this.z=Tt(this.z,e,t),this.w=Tt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Gl=class extends Pi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:An,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Bt(0,0,e,t),this.scissorTest=!1,this.viewport=new Bt(0,0,e,t),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new En({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:An,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let i=this._depthTexture;this.textures.length===0&&i!==null&&i.renderTarget===this&&(i.image.width=e,i.image.height=t,i.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new Lr(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},an=class extends Gl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ia=class extends En{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=tn,this.minFilter=tn,this.wrapR=ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Vl=class extends En{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=tn,this.minFilter=tn,this.wrapR=ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Mt=class s{static{this.prototype.isMatrix4=!0}constructor(e,t,n,i,r,a,o,l,c,h,f,u,d,p,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,l,c,h,f,u,d,p,x,m)}set(e,t,n,i,r,a,o,l,c,h,f,u,d,p,x,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=i,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=f,g[14]=u,g[3]=d,g[7]=p,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,i=1/dr.setFromMatrixColumn(e,0).length(),r=1/dr.setFromMatrixColumn(e,1).length(),a=1/dr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let u=a*h,d=a*f,p=o*h,x=o*f;t[0]=l*h,t[4]=-l*f,t[8]=c,t[1]=d+p*c,t[5]=u-x*c,t[9]=-o*l,t[2]=x-u*c,t[6]=p+d*c,t[10]=a*l}else if(e.order==="YXZ"){let u=l*h,d=l*f,p=c*h,x=c*f;t[0]=u+x*o,t[4]=p*o-d,t[8]=a*c,t[1]=a*f,t[5]=a*h,t[9]=-o,t[2]=d*o-p,t[6]=x+u*o,t[10]=a*l}else if(e.order==="ZXY"){let u=l*h,d=l*f,p=c*h,x=c*f;t[0]=u-x*o,t[4]=-a*f,t[8]=p+d*o,t[1]=d+p*o,t[5]=a*h,t[9]=x-u*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let u=a*h,d=a*f,p=o*h,x=o*f;t[0]=l*h,t[4]=p*c-d,t[8]=u*c+x,t[1]=l*f,t[5]=x*c+u,t[9]=d*c-p,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let u=a*l,d=a*c,p=o*l,x=o*c;t[0]=l*h,t[4]=x-u*f,t[8]=p*f+d,t[1]=f,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=d*f+p,t[10]=u-x*f}else if(e.order==="XZY"){let u=a*l,d=a*c,p=o*l,x=o*c;t[0]=l*h,t[4]=-f,t[8]=c*h,t[1]=u*f+x,t[5]=a*h,t[9]=d*f-p,t[2]=p*f-d,t[6]=o*h,t[10]=x*f+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Wm,e,Xm)}lookAt(e,t,n){let i=this.elements;return jn.subVectors(e,t),jn.lengthSq()===0&&(jn.z=1),jn.normalize(),gs.crossVectors(n,jn),gs.lengthSq()===0&&(Math.abs(n.z)===1?jn.x+=1e-4:jn.z+=1e-4,jn.normalize(),gs.crossVectors(n,jn)),gs.normalize(),jo.crossVectors(jn,gs),i[0]=gs.x,i[4]=jo.x,i[8]=jn.x,i[1]=gs.y,i[5]=jo.y,i[9]=jn.y,i[2]=gs.z,i[6]=jo.z,i[10]=jn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],f=n[5],u=n[9],d=n[13],p=n[2],x=n[6],m=n[10],g=n[14],b=n[3],M=n[7],_=n[11],T=n[15],w=i[0],v=i[4],y=i[8],C=i[12],I=i[1],U=i[5],G=i[9],k=i[13],X=i[2],$=i[6],A=i[10],S=i[14],L=i[3],D=i[7],W=i[11],j=i[15];return r[0]=a*w+o*I+l*X+c*L,r[4]=a*v+o*U+l*$+c*D,r[8]=a*y+o*G+l*A+c*W,r[12]=a*C+o*k+l*S+c*j,r[1]=h*w+f*I+u*X+d*L,r[5]=h*v+f*U+u*$+d*D,r[9]=h*y+f*G+u*A+d*W,r[13]=h*C+f*k+u*S+d*j,r[2]=p*w+x*I+m*X+g*L,r[6]=p*v+x*U+m*$+g*D,r[10]=p*y+x*G+m*A+g*W,r[14]=p*C+x*k+m*S+g*j,r[3]=b*w+M*I+_*X+T*L,r[7]=b*v+M*U+_*$+T*D,r[11]=b*y+M*G+_*A+T*W,r[15]=b*C+M*k+_*S+T*j,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],f=e[6],u=e[10],d=e[14],p=e[3],x=e[7],m=e[11],g=e[15],b=l*d-c*u,M=o*d-c*f,_=o*u-l*f,T=a*d-c*h,w=a*u-l*h,v=a*f-o*h;return t*(x*b-m*M+g*_)-n*(p*b-m*T+g*w)+i*(p*M-x*T+g*v)-r*(p*_-x*w+m*v)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-n*(r*h-o*l)+i*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],f=e[9],u=e[10],d=e[11],p=e[12],x=e[13],m=e[14],g=e[15],b=t*o-n*a,M=t*l-i*a,_=t*c-r*a,T=n*l-i*o,w=n*c-r*o,v=i*c-r*l,y=h*x-f*p,C=h*m-u*p,I=h*g-d*p,U=f*m-u*x,G=f*g-d*x,k=u*g-d*m,X=b*k-M*G+_*U+T*I-w*C+v*y;if(X===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let $=1/X;return e[0]=(o*k-l*G+c*U)*$,e[1]=(i*G-n*k-r*U)*$,e[2]=(x*v-m*w+g*T)*$,e[3]=(u*w-f*v-d*T)*$,e[4]=(l*I-a*k-c*C)*$,e[5]=(t*k-i*I+r*C)*$,e[6]=(m*_-p*v-g*M)*$,e[7]=(h*v-u*_+d*M)*$,e[8]=(a*G-o*I+c*y)*$,e[9]=(n*I-t*G-r*y)*$,e[10]=(p*w-x*_+g*b)*$,e[11]=(f*_-h*w-d*b)*$,e[12]=(o*C-a*U-l*y)*$,e[13]=(t*U-n*C+i*y)*$,e[14]=(x*M-p*T-m*b)*$,e[15]=(h*T-f*M+u*b)*$,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,a){return this.set(1,n,r,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,f=o+o,u=r*c,d=r*h,p=r*f,x=a*h,m=a*f,g=o*f,b=l*c,M=l*h,_=l*f,T=n.x,w=n.y,v=n.z;return i[0]=(1-(x+g))*T,i[1]=(d+_)*T,i[2]=(p-M)*T,i[3]=0,i[4]=(d-_)*w,i[5]=(1-(u+g))*w,i[6]=(m+b)*w,i[7]=0,i[8]=(p+M)*v,i[9]=(m-b)*v,i[10]=(1-(u+x))*v,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=dr.set(i[0],i[1],i[2]).length(),o=dr.set(i[4],i[5],i[6]).length(),l=dr.set(i[8],i[9],i[10]).length();r<0&&(a=-a),fi.copy(this);let c=1/a,h=1/o,f=1/l;return fi.elements[0]*=c,fi.elements[1]*=c,fi.elements[2]*=c,fi.elements[4]*=h,fi.elements[5]*=h,fi.elements[6]*=h,fi.elements[8]*=f,fi.elements[9]*=f,fi.elements[10]*=f,t.setFromRotationMatrix(fi),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,i,r,a,o=ai,l=!1){let c=this.elements,h=2*r/(t-e),f=2*r/(n-i),u=(t+e)/(t-e),d=(n+i)/(n-i),p,x;if(l)p=r/(a-r),x=a*r/(a-r);else if(o===ai)p=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Pr)p=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,r,a,o=ai,l=!1){let c=this.elements,h=2/(t-e),f=2/(n-i),u=-(t+e)/(t-e),d=-(n+i)/(n-i),p,x;if(l)p=1/(a-r),x=a/(a-r);else if(o===ai)p=-2/(a-r),x=-(a+r)/(a-r);else if(o===Pr)p=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},dr=new F,fi=new Mt,Wm=new F(0,0,0),Xm=new F(1,1,1),gs=new F,jo=new F,jn=new F,zd=new Mt,Ld=new $n,Yn=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],f=i[2],u=i[6],d=i[10];switch(t){case"XYZ":this._y=Math.asin(Tt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Tt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Tt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Tt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Tt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Tt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:ct("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return zd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(zd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ld.setFromEuler(this),this.setFromQuaternion(Ld,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Yn.DEFAULT_ORDER="XYZ";var Pa=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},qm=0,Dd=new F,fr=new $n,$i=new Mt,Qo=new F,ua=new F,$m=new F,Ym=new $n,Nd=new F(1,0,0),Ud=new F(0,1,0),Fd=new F(0,0,1),kd={type:"added"},Zm={type:"removed"},pr={type:"childadded",child:null},Nh={type:"childremoved",child:null},Uh=!0,Fh=!0,nn=class s extends Pi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:qm++}),this.uuid=as(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new F,t=new Yn,n=new $n,i=new F(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Mt},normalMatrix:{value:new mt}}),this.matrix=new Mt,this.matrixWorld=new Mt,this.matrixAutoUpdate=Uh,this.matrixWorldAutoUpdate=Fh,this.matrixWorldNeedsUpdate=!1,this.layers=new Pa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return fr.setFromAxisAngle(e,t),this.quaternion.multiply(fr),this}rotateOnWorldAxis(e,t){return fr.setFromAxisAngle(e,t),this.quaternion.premultiply(fr),this}rotateX(e){return this.rotateOnAxis(Nd,e)}rotateY(e){return this.rotateOnAxis(Ud,e)}rotateZ(e){return this.rotateOnAxis(Fd,e)}translateOnAxis(e,t){return Dd.copy(e).applyQuaternion(this.quaternion),this.position.add(Dd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Nd,e)}translateY(e){return this.translateOnAxis(Ud,e)}translateZ(e){return this.translateOnAxis(Fd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4($i.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Qo.copy(e):Qo.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),ua.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?$i.lookAt(ua,Qo,this.up):$i.lookAt(Qo,ua,this.up),this.quaternion.setFromRotationMatrix($i),i&&($i.extractRotation(i.matrixWorld),fr.setFromRotationMatrix($i),this.quaternion.premultiply(fr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(lt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(kd),pr.child=e,this.dispatchEvent(pr),pr.child=null):lt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Zm),Nh.child=e,this.dispatchEvent(Nh),Nh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),$i.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),$i.multiply(e.parent.matrixWorld)),e.applyMatrix4($i),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(kd),pr.child=e,this.dispatchEvent(pr),pr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ua,e,$m),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ua,Ym,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,i=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*i,r[13]+=n-r[1]*t-r[5]*n-r[9]*i,r[14]+=i-r[2]*t-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(i.count=this.count),this.isInstancedMesh&&(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(i.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));i.material=o}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),f=a(e.shapes),u=a(e.skeletons),d=a(e.animations),p=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=i,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Ci('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Uh}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Ci('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Uh=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Ci('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Fh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Ci('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Fh=e}};nn.DEFAULT_UP=new F(0,1,0);var Ke=class extends nn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Jm={type:"move"},Dr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ke,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ke,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ke,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),g=this._getHandJoint(c,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,p=.005;c.inputState.pinching&&u>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Jm)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ke;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Yf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},pi={h:0,s:0,l:0},Fs={h:0,s:0,l:0};function kh(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var Le=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=wn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ct.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=Ct.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ct.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=Ct.workingColorSpace){if(e=zu(e,1),t=Tt(t,0,1),n=Tt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=kh(a,r,e+1/3),this.g=kh(a,r,e),this.b=kh(a,r,e-1/3)}return Ct.colorSpaceToWorking(this,i),this}setStyle(e,t=wn){function n(r){r!==void 0&&parseFloat(r)<1&&ct("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:ct("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);ct("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=wn){let n=Yf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):ct("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ji(e.r),this.g=ji(e.g),this.b=ji(e.b),this}copyLinearToSRGB(e){return this.r=Rr(e.r),this.g=Rr(e.g),this.b=Rr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=wn){return Ct.workingToColorSpace(Ln.copy(this),e),Math.round(Tt(Ln.r*255,0,255))*65536+Math.round(Tt(Ln.g*255,0,255))*256+Math.round(Tt(Ln.b*255,0,255))}getHexString(e=wn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ct.workingColorSpace){Ct.workingToColorSpace(Ln.copy(this),t);let n=Ln.r,i=Ln.g,r=Ln.b,a=Math.max(n,i,r),o=Math.min(n,i,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case n:l=(i-r)/f+(i<r?6:0);break;case i:l=(r-n)/f+2;break;case r:l=(n-i)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Ct.workingColorSpace){return Ct.workingToColorSpace(Ln.copy(this),t),e.r=Ln.r,e.g=Ln.g,e.b=Ln.b,e}getStyle(e=wn){Ct.workingToColorSpace(Ln.copy(this),e);let t=Ln.r,n=Ln.g,i=Ln.b;return e!==wn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(pi),this.setHSL(pi.h+e,pi.s+t,pi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(pi),e.getHSL(Fs),pi.s===0&&(pi.h=Fs.h),Fs.s===0&&(Fs.h=pi.h);let n=Ma(pi.h,Fs.h,t),i=Ma(pi.s,Fs.s,t),r=Ma(pi.l,Fs.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ln=new Le;Le.NAMES=Yf;var za=class s{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Le(e),this.density=t}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Ws=class extends nn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Yn,this.environmentIntensity=1,this.environmentRotation=new Yn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},mi=new F,Yi=new F,Oh=new F,Zi=new F,mr=new F,gr=new F,Od=new F,Bh=new F,Gh=new F,Vh=new F,Hh=new Bt,Wh=new Bt,Xh=new Bt,Nr=class s{constructor(e=new F,t=new F,n=new F){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),mi.subVectors(e,t),i.cross(mi);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){mi.subVectors(i,t),Yi.subVectors(n,t),Oh.subVectors(e,t);let a=mi.dot(mi),o=mi.dot(Yi),l=mi.dot(Oh),c=Yi.dot(Yi),h=Yi.dot(Oh),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(c*l-o*h)*u,p=(a*h-o*l)*u;return r.set(1-d-p,p,d)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Zi)===null?!1:Zi.x>=0&&Zi.y>=0&&Zi.x+Zi.y<=1}static getInterpolation(e,t,n,i,r,a,o,l){return this.getBarycoord(e,t,n,i,Zi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Zi.x),l.addScaledVector(a,Zi.y),l.addScaledVector(o,Zi.z),l)}static getInterpolatedAttribute(e,t,n,i,r,a){return Hh.setScalar(0),Wh.setScalar(0),Xh.setScalar(0),Hh.fromBufferAttribute(e,t),Wh.fromBufferAttribute(e,n),Xh.fromBufferAttribute(e,i),a.setScalar(0),a.addScaledVector(Hh,r.x),a.addScaledVector(Wh,r.y),a.addScaledVector(Xh,r.z),a}static isFrontFacing(e,t,n,i){return mi.subVectors(n,t),Yi.subVectors(e,t),mi.cross(Yi).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return mi.subVectors(this.c,this.b),Yi.subVectors(this.a,this.b),mi.cross(Yi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,a,o;mr.subVectors(i,n),gr.subVectors(r,n),Bh.subVectors(e,n);let l=mr.dot(Bh),c=gr.dot(Bh);if(l<=0&&c<=0)return t.copy(n);Gh.subVectors(e,i);let h=mr.dot(Gh),f=gr.dot(Gh);if(h>=0&&f<=h)return t.copy(i);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(n).addScaledVector(mr,a);Vh.subVectors(e,r);let d=mr.dot(Vh),p=gr.dot(Vh);if(p>=0&&d<=p)return t.copy(r);let x=d*c-l*p;if(x<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(gr,o);let m=h*p-d*f;if(m<=0&&f-h>=0&&d-p>=0)return Od.subVectors(r,i),o=(f-h)/(f-h+(d-p)),t.copy(i).addScaledVector(Od,o);let g=1/(m+x+u);return a=x*g,o=u*g,t.copy(n).addScaledVector(mr,a).addScaledVector(gr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},zi=class{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(gi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(gi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=gi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,gi):gi.fromBufferAttribute(r,a),gi.applyMatrix4(e.matrixWorld),this.expandByPoint(gi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),el.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),el.copy(n.boundingBox)),el.applyMatrix4(e.matrixWorld),this.union(el)}let i=e.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,gi),gi.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(da),tl.subVectors(this.max,da),xr.subVectors(e.a,da),vr.subVectors(e.b,da),br.subVectors(e.c,da),!qh(Km,xr,vr,br,tl)))return!1;xs.subVectors(vr,xr),vs.subVectors(br,vr),ks.subVectors(xr,br);let t=[0,-xs.z,xs.y,0,-vs.z,vs.y,0,-ks.z,ks.y,xs.z,0,-xs.x,vs.z,0,-vs.x,ks.z,0,-ks.x,-xs.y,xs.x,0,-vs.y,vs.x,0,-ks.y,ks.x,0];return qh(t,xr,vr,br,tl)?(nl.crossVectors(xs,vs),t=[nl.x,nl.y,nl.z],qh(t,xr,vr,br,tl)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,gi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(gi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ji[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ji[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ji[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ji[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ji[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ji[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ji[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ji[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ji),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ji=[new F,new F,new F,new F,new F,new F,new F,new F],gi=new F,el=new zi,xr=new F,vr=new F,br=new F,xs=new F,vs=new F,ks=new F,da=new F,tl=new F,nl=new F,Os=new F,Km=[1,0,0,0,1,0,0,0,1];function qh(s,e,t,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){Os.fromArray(s,r);let o=i.x*Math.abs(Os.x)+i.y*Math.abs(Os.y)+i.z*Math.abs(Os.z),l=e.dot(Os),c=t.dot(Os),h=n.dot(Os);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var pn=new F,il=new de,jm=0,$t=class extends Pi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:jm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Iu,this.updateRanges=[],this.gpuType=Cn,this.version=0,this._normalizationScale=e!==void 0?$c(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)il.fromBufferAttribute(this,t),il.applyMatrix3(e),this.setXY(t,il.x,il.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)pn.fromBufferAttribute(this,t),pn.applyMatrix3(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)pn.fromBufferAttribute(this,t),pn.applyMatrix4(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)pn.fromBufferAttribute(this,t),pn.applyNormalMatrix(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)pn.fromBufferAttribute(this,t),pn.transformDirection(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Lu(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Du(e,this.array)}};var Xs=class extends $t{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var qs=class extends $t{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var ht=class extends $t{constructor(e,t,n){super(new Float32Array(e),t,n)}},Qm=new zi,fa=new F,$h=new F,ys=class{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Qm.setFromPoints(e).getCenter(n);let i=0;for(let r=0,a=e.length;r<a;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;fa.subVectors(e,this.center);let t=fa.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(fa,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):($h.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(fa.copy(e.center).add($h)),this.expandByPoint(fa.copy(e.center).sub($h))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},e0=0,si=new Mt,Yh=new nn,yr=new F,Qn=new zi,pa=new zi,Ai=new F,sl=new F,rl=new F,Wt=class s extends Pi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:e0++}),this.uuid=as(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Sm(e)?qs:Xs)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new mt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return si.makeRotationFromQuaternion(e),this.applyMatrix4(si),this}rotateX(e){return si.makeRotationX(e),this.applyMatrix4(si),this}rotateY(e){return si.makeRotationY(e),this.applyMatrix4(si),this}rotateZ(e){return si.makeRotationZ(e),this.applyMatrix4(si),this}translate(e,t,n){return si.makeTranslation(e,t,n),this.applyMatrix4(si),this}scale(e,t,n){return si.makeScale(e,t,n),this.applyMatrix4(si),this}lookAt(e){return Yh.lookAt(e),Yh.updateMatrix(),this.applyMatrix4(Yh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(yr).negate(),this.translate(yr.x,yr.y,yr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let a=e[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ht(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&ct("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new zi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){lt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];Qn.setFromBufferAttribute(r),this.morphTargetsRelative?(sl.addVectors(this.boundingBox.min,Qn.min),rl.addVectors(this.boundingBox.max,Qn.max),this.boundingBox.expandByPoint(sl),this.boundingBox.expandByPoint(rl)):(this.boundingBox.expandByPoint(Qn.min),this.boundingBox.expandByPoint(Qn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&lt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ys);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){lt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){let n=this.boundingSphere.center;if(Qn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];pa.setFromBufferAttribute(o),this.morphTargetsRelative?(sl.addVectors(Qn.min,pa.min),rl.addVectors(Qn.max,pa.max),Qn.expandByPoint(sl),Qn.expandByPoint(rl)):(Qn.expandByPoint(pa.min),Qn.expandByPoint(pa.max))}Qn.getCenter(n);let i=0;for(let r=0,a=e.count;r<a;r++)Ai.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(Ai));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Ai.fromBufferAttribute(o,c),l&&(yr.fromBufferAttribute(e,c),Ai.add(yr)),i=Math.max(i,n.distanceToSquared(Ai))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&lt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){lt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new $t(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let C=0;C<n.count;C++)o[C]=new F,l[C]=new F;let h=new F,f=new F,u=new F,d=new de,p=new de,x=new de,m=new F,g=new F;function b(C,I,U){c[C]=c[I]=c[U]=1,h.fromBufferAttribute(n,C),f.fromBufferAttribute(n,I),u.fromBufferAttribute(n,U),d.fromBufferAttribute(r,C),p.fromBufferAttribute(r,I),x.fromBufferAttribute(r,U),f.sub(h),u.sub(h),p.sub(d),x.sub(d);let G=1/(p.x*x.y-x.x*p.y);isFinite(G)&&(m.copy(f).multiplyScalar(x.y).addScaledVector(u,-p.y).multiplyScalar(G),g.copy(u).multiplyScalar(p.x).addScaledVector(f,-x.x).multiplyScalar(G),o[C].add(m),o[I].add(m),o[U].add(m),l[C].add(g),l[I].add(g),l[U].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let C=0,I=M.length;C<I;++C){let U=M[C],G=U.start,k=U.count;for(let X=G,$=Math.min(e.count,G+k);X<$;X+=3)b(e.getX(X+0),e.getX(X+1),e.getX(X+2))}let _=new F,T=new F,w=new F,v=new F;function y(C){w.fromBufferAttribute(i,C),v.copy(w);let I=o[C];_.copy(I),_.sub(w.multiplyScalar(w.dot(I))).normalize(),_.lengthSq()===0&&(Math.abs(v.x)<.9?_.set(1,0,0):_.set(0,1,0),_.crossVectors(v,_).normalize()),T.crossVectors(v,I);let G=T.dot(l[C])<0?-1:1;a.setXYZW(C,_.x,_.y,_.z,G)}for(let C=0,I=n.count;C<I;++C)c[C]&&y(C);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new $t(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let i=new F,r=new F,a=new F,o=new F,l=new F,c=new F,h=new F,f=new F;if(e)for(let u=0,d=e.count;u<d;u+=3){let p=e.getX(u+0),x=e.getX(u+1),m=e.getX(u+2);i.fromBufferAttribute(t,p),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,m),h.subVectors(a,r),f.subVectors(i,r),h.cross(f),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,d=t.count;u<d;u+=3)i.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,r),f.subVectors(i,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ai.fromBufferAttribute(e,t),Ai.normalize(),e.setXYZ(t,Ai.x,Ai.y,Ai.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,f=o.normalized,u=new c.constructor(l.length*h),d=0,p=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?d=l[x]*o.data.stride+o.offset:d=l[x]*h;for(let g=0;g<h;g++)u[p++]=c[d++]}return new $t(u,h,f)}if(this.index===null)return ct("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let o in i){let l=i[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){let u=c[h],d=e(u,n);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let d=c[f];h.push(d.toJSON(e.data))}h.length>0&&(i[l]=h,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},La=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Iu,this.updateRanges=[],this.version=0,this.uuid=as()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Bd(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Bd(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Bd(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=as()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}var Fn=new F,Ur=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i,this._normalizationScale=e!==void 0?$c(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Fn.fromBufferAttribute(this,t),Fn.applyMatrix4(e),this.setXYZ(t,Fn.x,Fn.y,Fn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Fn.fromBufferAttribute(this,t),Fn.applyNormalMatrix(e),this.setXYZ(t,Fn.x,Fn.y,Fn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Fn.fromBufferAttribute(this,t),Fn.transformDirection(e),this.setXYZ(t,Fn.x,Fn.y,Fn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Ra("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new $t(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Ra("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Lu(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Du(e,this.data.array)}},Zh=new F,t0=new F,n0=new mt,xi=class{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Zh.subVectors(n,t).cross(t0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let i=e.delta(Zh),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(i,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||n0.getNormalMatrix(e),i=this.coplanarPoint(Zh).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},i0=0,Li=class extends Pi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:i0++}),this.uuid=as(),this.name="",this.type="Material",this.blending=qr,this.side=As,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=vu,this.blendDst=bu,this.blendEquation=er,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Le(0,0,0),this.blendAlpha=0,this.depthFunc=Ir,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=kf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Il,this.stencilZFail=Il,this.stencilZPass=Il,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){ct(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){ct(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=i(e.textures),a=i(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Le().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new xi().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new de().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new de().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Qi=class extends Li{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Le(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},_r,ma=new F,Mr=new F,Sr=new F,wr=new de,ga=new de,Zf=new Mt,al=new F,xa=new F,ol=new F,Gd=new de,Jh=new de,Vd=new de,es=class extends nn{constructor(e=new Qi){if(super(),this.isSprite=!0,this.type="Sprite",_r===void 0){_r=new Wt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new La(t,5);_r.setIndex([0,1,2,0,2,3]),_r.setAttribute("position",new Ur(n,3,0,!1)),_r.setAttribute("uv",new Ur(n,2,3,!1))}this.geometry=_r,this.material=e,this.center=new de(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&lt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Mr.setFromMatrixScale(this.matrixWorld),Zf.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Sr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Mr.multiplyScalar(-Sr.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let a=this.center;ll(al.set(-.5,-.5,0),Sr,a,Mr,i,r),ll(xa.set(.5,-.5,0),Sr,a,Mr,i,r),ll(ol.set(.5,.5,0),Sr,a,Mr,i,r),Gd.set(0,0),Jh.set(1,0),Vd.set(1,1);let o=e.ray.intersectTriangle(al,xa,ol,!1,ma);if(o===null&&(ll(xa.set(-.5,.5,0),Sr,a,Mr,i,r),Jh.set(0,1),o=e.ray.intersectTriangle(al,ol,xa,!1,ma),o===null))return;let l=e.ray.origin.distanceTo(ma);l<e.near||l>e.far||t.push({distance:l,point:ma.clone(),uv:Nr.getInterpolation(ma,al,xa,ol,Gd,Jh,Vd,new de),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function ll(s,e,t,n,i,r){wr.subVectors(s,t).addScalar(.5).multiply(n),i!==void 0?(ga.x=r*wr.x-i*wr.y,ga.y=i*wr.x+r*wr.y):ga.copy(wr),s.copy(e),s.x+=ga.x,s.y+=ga.y,s.applyMatrix4(Zf)}var Ki=new F,Kh=new F,cl=new F,hl=new F,Hl=class{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ki)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ki.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ki.copy(this.origin).addScaledVector(this.direction,t),Ki.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Kh.copy(e).add(t).multiplyScalar(.5),cl.copy(t).sub(e).normalize(),hl.copy(this.origin).sub(Kh);let r=e.distanceTo(t)*.5,a=-this.direction.dot(cl),o=hl.dot(this.direction),l=-hl.dot(cl),c=hl.lengthSq(),h=Math.abs(1-a*a),f,u,d,p;if(h>0)if(f=a*l-o,u=a*o-l,p=r*h,f>=0)if(u>=-p)if(u<=p){let x=1/h;f*=x,u*=x,d=f*(f+a*u+2*o)+u*(a*f+u+2*l)+c}else u=r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;else u<=-p?(f=Math.max(0,-(-a*r+o)),u=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c):u<=p?(f=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(f=Math.max(0,-(a*r+o)),u=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c);else u=a>0?-r:r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),i&&i.copy(Kh).addScaledVector(cl,u),d}intersectSphere(e,t){if(e.radius<0)return null;Ki.subVectors(e.center,this.origin);let n=Ki.dot(this.direction),i=Ki.dot(Ki)-n*n,r=e.radius*e.radius;if(i>r)return null;let a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,i=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,i=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),f>=0?(o=(e.min.z-u.z)*f,l=(e.max.z-u.z)*f):(o=(e.max.z-u.z)*f,l=(e.min.z-u.z)*f),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Ki)!==null}intersectTriangle(e,t,n,i,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,f=e.x-a.x,u=e.y-a.y,d=e.z-a.z,p=t.x-a.x,x=t.y-a.y,m=t.z-a.z,g=n.x-a.x,b=n.y-a.y,M=n.z-a.z,_=Math.abs(l),T=Math.abs(c),w=Math.abs(h),v,y,C,I,U,G,k,X,$,A,S,L;if(_>=T&&_>=w?(C=l,G=f,$=p,L=g,l>=0?(v=c,y=h,I=u,U=d,k=x,X=m,A=b,S=M):(v=h,y=c,I=d,U=u,k=m,X=x,A=M,S=b)):T>=w?(C=c,G=u,$=x,L=b,c>=0?(v=h,y=l,I=d,U=f,k=m,X=p,A=M,S=g):(v=l,y=h,I=f,U=d,k=p,X=m,A=g,S=M)):(C=h,G=d,$=m,L=M,h>=0?(v=l,y=c,I=f,U=u,k=p,X=x,A=g,S=b):(v=c,y=l,I=u,U=f,k=x,X=p,A=b,S=g)),C===0)return null;let D=v/C,W=y/C,j=1/C,te=I-D*G,_e=U-W*G,Y=k-D*$,pe=X-W*$,O=A-D*L,Z=S-W*L,J=O*pe-Z*Y,ie=te*Z-_e*O,ce=Y*_e-pe*te;if(i){if(J<0||ie<0||ce<0)return null}else if((J<0||ie<0||ce<0)&&(J>0||ie>0||ce>0))return null;let ue=J+ie+ce;if(ue===0)return null;let ye=j*(J*G+ie*$+ce*L);return(ue>0?ye<0:ye>0)?null:this.at(ye/ue,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},et=class extends Li{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Le(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yn,this.combine=cc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Hd=new Mt,Bs=new Hl,ul=new ys,Wd=new F,dl=new F,fl=new F,pl=new F,Xd=new F,qd=new F,$d=new F,ml=new de,gl=new de,xl=new de,jh=new Bt,vl=new Bt,Yd=new F,bl=new F,ke=class extends nn{constructor(e=new Wt,t=new et){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let i=this.geometry,r=i.attributes[e],a=i.morphAttributes[e],o=i.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){vl.setScalar(0);for(let c=0,h=a.length;c<h;c++){let f=l[c];f!==0&&(jh.fromBufferAttribute(a[c],t),o?vl.addScaledVector(jh,f):vl.addScaledVector(jh.sub(n),f))}n.add(vl)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ul.copy(n.boundingSphere),ul.applyMatrix4(r),Bs.copy(e.ray).recast(e.near),!(ul.containsPoint(Bs.origin)===!1&&(Bs.intersectSphere(ul,Wd)===null||Bs.origin.distanceToSquared(Wd)>(e.far-e.near)**2))&&(Hd.copy(r).invert(),Bs.copy(e.ray).applyMatrix4(Hd),!(n.boundingBox!==null&&Bs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Bs)))}_computeIntersections(e,t,n){let i,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,x=u.length;p<x;p++){let m=u[p],g=a[m.materialIndex],b=Math.max(m.start,d.start),M=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let _=b,T=M;_<T;_+=3){let w=o.getX(_),v=o.getX(_+1),y=o.getX(_+2);i=yl(this,g,e,n,c,h,f,w,v,y),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let p=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let m=p,g=x;m<g;m+=3){let b=o.getX(m),M=o.getX(m+1),_=o.getX(m+2);i=yl(this,a,e,n,c,h,f,b,M,_),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,x=u.length;p<x;p++){let m=u[p],g=a[m.materialIndex],b=Math.max(m.start,d.start),M=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let _=b,T=M;_<T;_+=3){let w=_,v=_+1,y=_+2;i=yl(this,g,e,n,c,h,f,w,v,y),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let p=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let m=p,g=x;m<g;m+=3){let b=m,M=m+1,_=m+2;i=yl(this,a,e,n,c,h,f,b,M,_),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}};function s0(s,e,t,n,i,r,a,o){let l;if(e.side===vn?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,e.side===As,o),l===null)return null;bl.copy(o),bl.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(bl);return c<t.near||c>t.far?null:{distance:c,point:bl.clone(),object:s}}function yl(s,e,t,n,i,r,a,o,l,c){s.getVertexAttribute("position",o,dl),s.getVertexAttribute("position",l,fl),s.getVertexAttribute("position",c,pl);let h=s0(s,e,t,n,dl,fl,pl,Yd);if(h){let f=new F;Nr.getBarycoord(Yd,dl,fl,pl,f),i&&(s.getVertexAttribute("uv",o,ml),s.getVertexAttribute("uv",l,gl),s.getVertexAttribute("uv",c,xl),h.uv=new de().addScaledVector(ml,f.x).addScaledVector(gl,f.y).addScaledVector(xl,f.z)),r&&(s.getVertexAttribute("uv1",o,ml),s.getVertexAttribute("uv1",l,gl),s.getVertexAttribute("uv1",c,xl),h.uv1=new de().addScaledVector(ml,f.x).addScaledVector(gl,f.y).addScaledVector(xl,f.z)),a&&(s.getVertexAttribute("normal",o,Xd),s.getVertexAttribute("normal",l,qd),s.getVertexAttribute("normal",c,$d),h.normal=new F().addScaledVector(Xd,f.x).addScaledVector(qd,f.y).addScaledVector($d,f.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new F,materialIndex:0};Nr.getNormal(dl,fl,pl,u.normal),h.face=u,h.barycoord=f}return h}var $s=class extends En{constructor(e=null,t=1,n=1,i,r,a,o,l,c=tn,h=tn,f,u){super(null,a,o,l,c,h,i,r,f,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Fr=class extends $t{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Tr=new Mt,Zd=new Mt,_l=[],Jd=new zi,r0=new Mt,va=new ke,ba=new ys,Zn=class extends ke{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Fr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,r0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new zi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Tr),Jd.copy(e.boundingBox).applyMatrix4(Tr),this.boundingBox.union(Jd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ys),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Tr),ba.copy(e.boundingSphere).applyMatrix4(Tr),this.boundingSphere.union(ba)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(va.geometry=this.geometry,va.material=this.material,va.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ba.copy(this.boundingSphere),ba.applyMatrix4(n),e.ray.intersectsSphere(ba)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Tr),Zd.multiplyMatrices(n,Tr),va.matrixWorld=Zd,va.raycast(e,_l);for(let a=0,o=_l.length;a<o;a++){let l=_l[a];l.instanceId=r,l.object=this,t.push(l)}_l.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Fr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new $s(new Float32Array(i*this.count),i,this.count,Yr,Cn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=i*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Gs=new ys,a0=new de(.5,.5),Ml=new F,_s=class{constructor(e=new xi,t=new xi,n=new xi,i=new xi,r=new xi,a=new xi){this.planes=[e,t,n,i,r,a]}set(e,t,n,i,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ai,n=!1){let i=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],d=r[7],p=r[8],x=r[9],m=r[10],g=r[11],b=r[12],M=r[13],_=r[14],T=r[15];if(i[0].setComponents(c-a,d-h,g-p,T-b).normalize(),i[1].setComponents(c+a,d+h,g+p,T+b).normalize(),i[2].setComponents(c+o,d+f,g+x,T+M).normalize(),i[3].setComponents(c-o,d-f,g-x,T-M).normalize(),n)i[4].setComponents(l,u,m,_).normalize(),i[5].setComponents(c-l,d-u,g-m,T-_).normalize();else if(i[4].setComponents(c-l,d-u,g-m,T-_).normalize(),t===ai)i[5].setComponents(c+l,d+u,g+m,T+_).normalize();else if(t===Pr)i[5].setComponents(l,u,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Gs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Gs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Gs)}intersectsSprite(e){Gs.center.set(0,0,0);let t=a0.distanceTo(e.center);return Gs.radius=.7071067811865476+t,Gs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Gs)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Ml.x=i.normal.x>0?e.max.x:e.min.x,Ml.y=i.normal.y>0?e.max.y:e.min.y,Ml.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Ml)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Kd=new Mt,Wl=class s{constructor(){this.coordinateSystem=ai,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){let r=t[i];Kd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new _s),n[i].setFromProjectionMatrix(Kd,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++)t[i]===void 0&&(t[i]=new _s),t[i].copy(n[i]);return this._count=e._count,this}clone(){return new s().copy(this)}};var Da=class extends En{constructor(e=[],t=ss,n,i,r,a,o,l,c,h){super(e,t,n,i,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ys=class extends En{constructor(e,t,n,i,r,a,o,l,c){super(e,t,n,i,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var vi=class extends En{constructor(e,t,n=bi,i,r,a,o=tn,l=tn,c,h=Ii,f=1){if(h!==Ii&&h!==Ui)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:f};super(u,i,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Lr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Na=class extends vi{constructor(e,t=bi,n=ss,i,r,a=tn,o=tn,l,c=Ii){let h={width:e,height:e,depth:1},f=[h,h,h,h,h,h];super(e,e,t,n,i,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Ua=class extends En{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Rt=class s extends Wt{constructor(e=1,t=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],f=[],u=0,d=0;p("z","y","x",-1,-1,n,t,e,a,r,0),p("z","y","x",1,-1,n,t,-e,a,r,1),p("x","z","y",1,1,e,n,t,i,a,2),p("x","z","y",1,-1,e,n,-t,i,a,3),p("x","y","z",1,-1,e,t,n,i,r,4),p("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new ht(c,3)),this.setAttribute("normal",new ht(h,3)),this.setAttribute("uv",new ht(f,2));function p(x,m,g,b,M,_,T,w,v,y,C){let I=_/v,U=T/y,G=_/2,k=T/2,X=w/2,$=v+1,A=y+1,S=0,L=0,D=new F;for(let W=0;W<A;W++){let j=W*U-k;for(let te=0;te<$;te++){let _e=te*I-G;D[x]=_e*b,D[m]=j*M,D[g]=X,c.push(D.x,D.y,D.z),D[x]=0,D[m]=0,D[g]=w>0?1:-1,h.push(D.x,D.y,D.z),f.push(te/v),f.push(1-W/y),S+=1}}for(let W=0;W<y;W++)for(let j=0;j<v;j++){let te=u+j+$*W,_e=u+j+$*(W+1),Y=u+(j+1)+$*(W+1),pe=u+(j+1)+$*W;l.push(te,_e,pe),l.push(_e,Y,pe),L+=6}o.addGroup(d,L,C),d+=L,u+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},Fa=class s extends Wt{constructor(e=1,t=1,n=4,i=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:i,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=t/2,f=Math.PI/2*e,u=t,d=2*f+u,p=n*2+r,x=i+1,m=new F,g=new F;for(let b=0;b<=p;b++){let M=0,_=0,T=0,w=0;if(b<=n){let C=b/n,I=C*Math.PI/2;_=-h-e*Math.cos(I),T=e*Math.sin(I),w=-e*Math.cos(I),M=C*f}else if(b<=n+r){let C=(b-n)/r;_=-h+C*t,T=e,w=0,M=f+C*u}else{let C=(b-n-r)/n,I=C*Math.PI/2;_=h+e*Math.sin(I),T=e*Math.cos(I),w=e*Math.sin(I),M=f+u+C*f}let v=Math.max(0,Math.min(1,M/d)),y=0;b===0?y=-.5/i:b===p&&(y=.5/i);for(let C=0;C<=i;C++){let I=C/i,U=I*Math.PI*2,G=Math.sin(U),k=Math.cos(U);g.x=-T*k,g.y=_,g.z=T*G,o.push(g.x,g.y,g.z),m.set(-T*k,w,T*G),m.normalize(),l.push(m.x,m.y,m.z),c.push(I+y,v)}if(b>0){let C=(b-1)*x;for(let I=0;I<i;I++){let U=C+I,G=C+I+1,k=b*x+I,X=b*x+I+1;a.push(U,G,k),a.push(G,X,k)}}}this.setIndex(a),this.setAttribute("position",new ht(o,3)),this.setAttribute("normal",new ht(l,3)),this.setAttribute("uv",new ht(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},kr=class s extends Wt{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new F,h=new de;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let f=0,u=3;f<=t;f++,u+=3){let d=n+f/t*i;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/e+1)/2,h.y=(a[u+1]/e+1)/2,l.push(h.x,h.y)}for(let f=1;f<=t;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new ht(a,3)),this.setAttribute("normal",new ht(o,3)),this.setAttribute("uv",new ht(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.segments,e.thetaStart,e.thetaLength)}},xn=class s extends Wt{constructor(e=1,t=1,n=1,i=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let h=[],f=[],u=[],d=[],p=0,x=[],m=n/2,g=0;b(),a===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new ht(f,3)),this.setAttribute("normal",new ht(u,3)),this.setAttribute("uv",new ht(d,2));function b(){let _=new F,T=new F,w=0,v=(t-e)/n;for(let y=0;y<=r;y++){let C=[],I=y/r,U=I*(t-e)+e;for(let G=0;G<=i;G++){let k=G/i,X=k*l+o,$=Math.sin(X),A=Math.cos(X);T.x=U*$,T.y=-I*n+m,T.z=U*A,f.push(T.x,T.y,T.z),_.set($,v,A).normalize(),u.push(_.x,_.y,_.z),d.push(k,1-I),C.push(p++)}x.push(C)}for(let y=0;y<i;y++)for(let C=0;C<r;C++){let I=x[C][y],U=x[C+1][y],G=x[C+1][y+1],k=x[C][y+1];(e>0||C!==0)&&(h.push(I,U,k),w+=3),(t>0||C!==r-1)&&(h.push(U,G,k),w+=3)}c.addGroup(g,w,0),g+=w}function M(_){let T=p,w=new de,v=new F,y=0,C=_===!0?e:t,I=_===!0?1:-1;for(let G=1;G<=i;G++)f.push(0,m*I,0),u.push(0,I,0),d.push(.5,.5),p++;let U=p;for(let G=0;G<=i;G++){let X=G/i*l+o,$=Math.cos(X),A=Math.sin(X);v.x=C*A,v.y=m*I,v.z=C*$,f.push(v.x,v.y,v.z),u.push(0,I,0),w.x=$*.5+.5,w.y=A*.5*I+.5,d.push(w.x,w.y),p++}for(let G=0;G<i;G++){let k=T+G,X=U+G;_===!0?h.push(X,X+1,k):h.push(X+1,X,k),y+=3}c.addGroup(g,y,_===!0?1:2),g+=y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ka=class s extends xn{constructor(e=1,t=1,n=32,i=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,i,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new s(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Oa=class s extends Wt{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let r=[],a=[];o(i),c(n),h(),this.setAttribute("position",new ht(r,3)),this.setAttribute("normal",new ht(r.slice(),3)),this.setAttribute("uv",new ht(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(b){let M=new F,_=new F,T=new F;for(let w=0;w<t.length;w+=3)d(t[w+0],M),d(t[w+1],_),d(t[w+2],T),l(M,_,T,b)}function l(b,M,_,T){let w=T+1,v=[];for(let y=0;y<=w;y++){v[y]=[];let C=b.clone().lerp(_,y/w),I=M.clone().lerp(_,y/w),U=w-y;for(let G=0;G<=U;G++)G===0&&y===w?v[y][G]=C:v[y][G]=C.clone().lerp(I,G/U)}for(let y=0;y<w;y++)for(let C=0;C<2*(w-y)-1;C++){let I=Math.floor(C/2);C%2===0?(u(v[y][I+1]),u(v[y+1][I]),u(v[y][I])):(u(v[y][I+1]),u(v[y+1][I+1]),u(v[y+1][I]))}}function c(b){let M=new F;for(let _=0;_<r.length;_+=3)M.x=r[_+0],M.y=r[_+1],M.z=r[_+2],M.normalize().multiplyScalar(b),r[_+0]=M.x,r[_+1]=M.y,r[_+2]=M.z}function h(){let b=new F;for(let M=0;M<r.length;M+=3){b.x=r[M+0],b.y=r[M+1],b.z=r[M+2];let _=m(b)/2/Math.PI+.5,T=g(b)/Math.PI+.5;a.push(_,1-T)}p(),f()}function f(){for(let b=0;b<a.length;b+=6){let M=a[b+0],_=a[b+2],T=a[b+4],w=Math.max(M,_,T),v=Math.min(M,_,T);w>.9&&v<.1&&(M<.2&&(a[b+0]+=1),_<.2&&(a[b+2]+=1),T<.2&&(a[b+4]+=1))}}function u(b){r.push(b.x,b.y,b.z)}function d(b,M){let _=b*3;M.x=e[_+0],M.y=e[_+1],M.z=e[_+2]}function p(){let b=new F,M=new F,_=new F,T=new F,w=new de,v=new de,y=new de;for(let C=0,I=0;C<r.length;C+=9,I+=6){b.set(r[C+0],r[C+1],r[C+2]),M.set(r[C+3],r[C+4],r[C+5]),_.set(r[C+6],r[C+7],r[C+8]),w.set(a[I+0],a[I+1]),v.set(a[I+2],a[I+3]),y.set(a[I+4],a[I+5]),T.copy(b).add(M).add(_).divideScalar(3);let U=m(T);x(w,I+0,b,U),x(v,I+2,M,U),x(y,I+4,_,U)}}function x(b,M,_,T){T<0&&b.x===1&&(a[M]=b.x-1),_.x===0&&_.z===0&&(a[M]=T/2/Math.PI+.5)}function m(b){return Math.atan2(b.z,-b.x)}function g(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.vertices,e.indices,e.radius,e.detail)}};var ei=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ct("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),c=n[i]-a,c<0)o=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===a)return i/(r-1);let h=n[i],u=n[i+1]-h,d=(a-h)/u;return(i+d)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let a=this.getPoint(i),o=this.getPoint(r),l=t||(a.isVector2?new de:new F);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new F,i=[],r=[],a=[],o=new F,l=new Mt;for(let d=0;d<=e;d++){let p=d/e;i[d]=this.getTangentAt(p,new F)}r[0]=new F,a[0]=new F;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),f=Math.abs(i[0].y),u=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(i[d-1],i[d]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(Tt(i[d-1].dot(i[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,p))}a[d].crossVectors(i[d],r[d])}if(t===!0){let d=Math.acos(Tt(r[0].dot(r[e]),-1,1));d/=e,i[0].dot(o.crossVectors(r[0],r[e]))>0&&(d=-d);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(i[p],d*p)),a[p].crossVectors(i[p],r[p])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Or=class extends ei{constructor(e=0,t=0,n=1,i=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new de){let n=t,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(a?r=0:r=i),this.aClockwise===!0&&!a&&(r===i?r=-i:r=r-i);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,d=c-this.aY;l=u*h-d*f+this.aX,c=u*f+d*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Xl=class extends Or{constructor(e,t,n,i,r,a){super(e,t,n,n,i,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Nu(){let s=0,e=0,t=0,n=0;function i(r,a,o,l){s=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){i(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,f){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+f)+(l-o)/f;u*=h,d*=h,i(a,o,u,d)},calc:function(r){let a=r*r,o=a*r;return s+e*r+t*a+n*o}}}var jd=new F,Qd=new F,Qh=new Nu,eu=new Nu,tu=new Nu,Di=class extends ei{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new F){let n=t,i=this.points,r=i.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=i[(o-1)%r]:(Qd.subVectors(i[0],i[1]).add(i[0]),c=Qd);let f=i[o%r],u=i[(o+1)%r];if(this.closed||o+2<r?h=i[(o+2)%r]:(jd.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=jd),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(f),d),x=Math.pow(f.distanceToSquared(u),d),m=Math.pow(u.distanceToSquared(h),d);x<1e-4&&(x=1),p<1e-4&&(p=x),m<1e-4&&(m=x),Qh.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,p,x,m),eu.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,p,x,m),tu.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,p,x,m)}else this.curveType==="catmullrom"&&(Qh.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),eu.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),tu.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return n.set(Qh.calc(l),eu.calc(l),tu.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new F().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function ef(s,e,t,n,i){let r=(n-e)*.5,a=(i-t)*.5,o=s*s,l=s*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*s+t}function o0(s,e){let t=1-s;return t*t*e}function l0(s,e){return 2*(1-s)*s*e}function c0(s,e){return s*s*e}function Sa(s,e,t,n){return o0(s,e)+l0(s,t)+c0(s,n)}function h0(s,e){let t=1-s;return t*t*t*e}function u0(s,e){let t=1-s;return 3*t*t*s*e}function d0(s,e){return 3*(1-s)*s*s*e}function f0(s,e){return s*s*s*e}function wa(s,e,t,n,i){return h0(s,e)+u0(s,t)+d0(s,n)+f0(s,i)}var Ba=class extends ei{constructor(e=new de,t=new de,n=new de,i=new de){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new de){let n=t,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(wa(e,i.x,r.x,a.x,o.x),wa(e,i.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ql=class extends ei{constructor(e=new F,t=new F,n=new F,i=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new F){let n=t,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(wa(e,i.x,r.x,a.x,o.x),wa(e,i.y,r.y,a.y,o.y),wa(e,i.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ga=class extends ei{constructor(e=new de,t=new de){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new de){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new de){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},$l=class extends ei{constructor(e=new F,t=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new F){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new F){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Va=class extends ei{constructor(e=new de,t=new de,n=new de){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new de){let n=t,i=this.v0,r=this.v1,a=this.v2;return n.set(Sa(e,i.x,r.x,a.x),Sa(e,i.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ha=class extends ei{constructor(e=new F,t=new F,n=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new F){let n=t,i=this.v0,r=this.v1,a=this.v2;return n.set(Sa(e,i.x,r.x,a.x),Sa(e,i.y,r.y,a.y),Sa(e,i.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Wa=class extends ei{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new de){let n=t,i=this.points,r=(i.length-1)*e,a=Math.floor(r),o=r-a,l=i[a===0?a:a-1],c=i[a],h=i[a>i.length-2?i.length-1:a+1],f=i[a>i.length-3?i.length-1:a+2];return n.set(ef(o,l.x,c.x,h.x,f.x),ef(o,l.y,c.y,h.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new de().fromArray(i))}return this}},Yl=Object.freeze({__proto__:null,ArcCurve:Xl,CatmullRomCurve3:Di,CubicBezierCurve:Ba,CubicBezierCurve3:ql,EllipseCurve:Or,LineCurve:Ga,LineCurve3:$l,QuadraticBezierCurve:Va,QuadraticBezierCurve3:Ha,SplineCurve:Wa}),Zl=class extends ei{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Yl[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let a=i[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,r=this.curves;i<r.length;i++){let a=r[i],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new Yl[i.type]().fromJSON(i))}return this.cacheLengths=null,this}},Xa=class extends Zl{constructor(e){super(),this.type="Path",this.currentPoint=new de,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Ga(this.currentPoint.clone(),new de(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let r=new Va(this.currentPoint.clone(),new de(e,t),new de(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,a){let o=new Ba(this.currentPoint.clone(),new de(e,t),new de(n,i),new de(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Wa(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,i,r,a),this}absarc(e,t,n,i,r,a){return this.absellipse(e,t,n,n,i,r,a),this}ellipse(e,t,n,i,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,i,r,a,o,l),this}absellipse(e,t,n,i,r,a,o,l){let c=new Or(e,t,n,i,r,a,o,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Br=class extends Xa{constructor(e){super(e),this.uuid=as(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new Xa().fromJSON(i))}return this}};function p0(s,e,t=2){let n=e&&e.length,i=n?e[0]*t:s.length,r=Jf(s,0,i,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=b0(s,e,r,t)),s.length>80*t){o=s[0],l=s[1];let h=o,f=l;for(let u=t;u<i;u+=t){let d=s[u],p=s[u+1];d<o&&(o=d),p<l&&(l=p),d>h&&(h=d),p>f&&(f=p)}c=Math.max(h-o,f-l),c=c!==0?32767/c:0}return qa(r,a,t,o,l,c,0),a}function Jf(s,e,t,n,i){let r;if(i===I0(s,e,t,n)>0)for(let a=e;a<t;a+=n)r=tf(a/n|0,s[a],s[a+1],r);else for(let a=t-n;a>=e;a-=n)r=tf(a/n|0,s[a],s[a+1],r);return r&&Gr(r,r.next)&&(Ya(r),r=r.next),r}function Zs(s,e){if(!s)return s;e||(e=s);let t=s,n;do if(n=!1,!t.steiner&&(Gr(t,t.next)||ln(t.prev,t,t.next)===0)){if(Ya(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function qa(s,e,t,n,i,r,a){if(!s)return;!a&&r&&w0(s,n,i,r);let o=s;for(;s.prev!==s.next;){let l=s.prev,c=s.next;if(r?g0(s,n,i,r):m0(s)){e.push(l.i,s.i,c.i),Ya(s),s=c.next,o=c.next;continue}if(s=c,s===o){a?a===1?(s=x0(Zs(s),e),qa(s,e,t,n,i,r,2)):a===2&&v0(s,e,t,n,i,r):qa(Zs(s),e,t,n,i,r,1);break}}}function m0(s){let e=s.prev,t=s,n=s.next;if(ln(e,t,n)>=0)return!1;let i=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=Math.min(i,r,a),f=Math.min(o,l,c),u=Math.max(i,r,a),d=Math.max(o,l,c),p=n.next;for(;p!==e;){if(p.x>=h&&p.x<=u&&p.y>=f&&p.y<=d&&ya(i,o,r,l,a,c,p.x,p.y)&&ln(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function g0(s,e,t,n){let i=s.prev,r=s,a=s.next;if(ln(i,r,a)>=0)return!1;let o=i.x,l=r.x,c=a.x,h=i.y,f=r.y,u=a.y,d=Math.min(o,l,c),p=Math.min(h,f,u),x=Math.max(o,l,c),m=Math.max(h,f,u),g=ou(d,p,e,t,n),b=ou(x,m,e,t,n),M=s.prevZ,_=s.nextZ;for(;M&&M.z>=g&&_&&_.z<=b;){if(M.x>=d&&M.x<=x&&M.y>=p&&M.y<=m&&M!==i&&M!==a&&ya(o,h,l,f,c,u,M.x,M.y)&&ln(M.prev,M,M.next)>=0||(M=M.prevZ,_.x>=d&&_.x<=x&&_.y>=p&&_.y<=m&&_!==i&&_!==a&&ya(o,h,l,f,c,u,_.x,_.y)&&ln(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;M&&M.z>=g;){if(M.x>=d&&M.x<=x&&M.y>=p&&M.y<=m&&M!==i&&M!==a&&ya(o,h,l,f,c,u,M.x,M.y)&&ln(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;_&&_.z<=b;){if(_.x>=d&&_.x<=x&&_.y>=p&&_.y<=m&&_!==i&&_!==a&&ya(o,h,l,f,c,u,_.x,_.y)&&ln(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function x0(s,e){let t=s;do{let n=t.prev,i=t.next.next;!Gr(n,i)&&jf(n,t,t.next,i)&&$a(n,i)&&$a(i,n)&&(e.push(n.i,t.i,i.i),Ya(t),Ya(t.next),t=s=i),t=t.next}while(t!==s);return Zs(t)}function v0(s,e,t,n,i,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&E0(a,o)){let l=Qf(a,o);a=Zs(a,a.next),l=Zs(l,l.next),qa(a,e,t,n,i,r,0),qa(l,e,t,n,i,r,0);return}o=o.next}a=a.next}while(a!==s)}function b0(s,e,t,n){let i=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,l=r<a-1?e[r+1]*n:s.length,c=Jf(s,o,l,n,!1);c===c.next&&(c.steiner=!0),i.push(A0(c))}i.sort(y0);for(let r=0;r<i.length;r++)t=_0(i[r],t);return t}function y0(s,e){let t=s.x-e.x;if(t===0&&(t=s.y-e.y,t===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),i=(e.next.y-e.y)/(e.next.x-e.x);t=n-i}return t}function _0(s,e){let t=M0(s,e);if(!t)return e;let n=Qf(t,s);return Zs(n,n.next),Zs(t,t.next)}function M0(s,e){let t=e,n=s.x,i=s.y,r=-1/0,a;if(Gr(s,t))return t;do{if(Gr(s,t.next))return t.next;if(i<=t.y&&i>=t.next.y&&t.next.y!==t.y){let f=t.x+(i-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=n&&f>r&&(r=f,a=t.x<t.next.x?t:t.next,f===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Kf(i<c?n:r,i,l,c,i<c?r:n,i,t.x,t.y)){let f=Math.abs(i-t.y)/(n-t.x);$a(t,s)&&(f<h||f===h&&(t.x>a.x||t.x===a.x&&S0(a,t)))&&(a=t,h=f)}t=t.next}while(t!==o);return a}function S0(s,e){return ln(s.prev,s,e.prev)<0&&ln(e.next,s,s.next)<0}function w0(s,e,t,n){let i=s;do i.z===0&&(i.z=ou(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,T0(i)}function T0(s){let e,t=1;do{let n=s,i;s=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(i=n,n=n.nextZ,o--):(i=a,a=a.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=a}r.nextZ=null,t*=2}while(e>1);return s}function ou(s,e,t,n,i){return s=(s-t)*i|0,e=(e-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function A0(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function Kf(s,e,t,n,i,r,a,o){return(i-a)*(e-o)>=(s-a)*(r-o)&&(s-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(i-a)*(n-o)}function ya(s,e,t,n,i,r,a,o){return!(s===a&&e===o)&&Kf(s,e,t,n,i,r,a,o)}function E0(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!C0(s,e)&&($a(s,e)&&$a(e,s)&&R0(s,e)&&(ln(s.prev,s,e.prev)||ln(s,e.prev,e))||Gr(s,e)&&ln(s.prev,s,s.next)>0&&ln(e.prev,e,e.next)>0)}function ln(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function Gr(s,e){return s.x===e.x&&s.y===e.y}function jf(s,e,t,n){let i=wl(ln(s,e,t)),r=wl(ln(s,e,n)),a=wl(ln(t,n,s)),o=wl(ln(t,n,e));return!!(i!==r&&a!==o||i===0&&Sl(s,t,e)||r===0&&Sl(s,n,e)||a===0&&Sl(t,s,n)||o===0&&Sl(t,e,n))}function Sl(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function wl(s){return s>0?1:s<0?-1:0}function C0(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&jf(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function $a(s,e){return ln(s.prev,s,s.next)<0?ln(s,e,s.next)>=0&&ln(s,s.prev,e)>=0:ln(s,e,s.prev)<0||ln(s,s.next,e)<0}function R0(s,e){let t=s,n=!1,i=(s.x+e.x)/2,r=(s.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&i<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function Qf(s,e){let t=lu(s.i,s.x,s.y),n=lu(e.i,e.x,e.y),i=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function tf(s,e,t,n){let i=lu(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Ya(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function lu(s,e,t){return{i:s,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function I0(s,e,t,n){let i=0;for(let r=e,a=t-n;r<t;r+=n)i+=(s[a]-s[r])*(s[r+1]+s[a+1]),a=r;return i}var cu=class{static triangulate(e,t,n=2){return p0(e,t,n)}},Vs=class s{static area(e){let t=e.length,n=0;for(let i=t-1,r=0;r<t;i=r++)n+=e[i].x*e[r].y-e[r].x*e[i].y;return n*.5}static isClockWise(e){return s.area(e)<0}static triangulateShape(e,t){let n=[],i=[],r=[];nf(e),sf(n,e);let a=e.length;t.forEach(nf);for(let l=0;l<t.length;l++)i.push(a),a+=t[l].length,sf(n,t[l]);let o=cu.triangulate(n,i);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function nf(s){let e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function sf(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}var Za=class s extends Wt{constructor(e=new Br([new de(.5,.5),new de(-.5,.5),new de(-.5,-.5),new de(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new ht(i,3)),this.setAttribute("uv",new ht(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1,u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:d-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,b=t.UVGenerator!==void 0?t.UVGenerator:P0,M,_=!1,T,w,v,y;if(g){M=g.getSpacedPoints(h),_=!0,u=!1;let se=g.isCatmullRomCurve3?g.closed:!1;T=g.computeFrenetFrames(h,se),w=new F,v=new F,y=new F}u||(m=0,d=0,p=0,x=0);let C=o.extractPoints(c),I=C.shape,U=C.holes;!Vs.isClockWise(I)&&(I=I.reverse());for(let se=0,Me=U.length;se<Me;se++){let we=U[se];Vs.isClockWise(we)&&(U[se]=we.reverse())}function k(se){let we=10000000000000001e-36,Ae=se[0];for(let Ce=1;Ce<=se.length;Ce++){let tt=Ce%se.length,qe=se[tt],pt=qe.x-Ae.x,yt=qe.y-Ae.y,je=pt*pt+yt*yt,V=Math.max(Math.abs(qe.x),Math.abs(qe.y),Math.abs(Ae.x),Math.abs(Ae.y)),Gt=we*V*V;if(je<=Gt){se.splice(tt,1),Ce--;continue}Ae=qe}}k(I),U.forEach(k);let X=U.length,$=I;for(let se=0;se<X;se++){let Me=U[se];I=I.concat(Me)}function A(se,Me,we){return Me||lt("ExtrudeGeometry: vec does not exist"),se.clone().addScaledVector(Me,we)}let S=I.length;function L(se,Me,we){let Ae,Ce,tt,qe=se.x-Me.x,pt=se.y-Me.y,yt=we.x-se.x,je=we.y-se.y,V=qe*qe+pt*pt,Gt=qe*je-pt*yt;if(Math.abs(Gt)>Number.EPSILON){let gt=Math.sqrt(V),St=Math.sqrt(yt*yt+je*je),Te=Me.x-pt/gt,Vt=Me.y+qe/gt,nt=we.x-je/St,ut=we.y+yt/St,z=((nt-Te)*je-(ut-Vt)*yt)/(qe*je-pt*yt);Ae=Te+qe*z-se.x,Ce=Vt+pt*z-se.y;let E=Ae*Ae+Ce*Ce;if(E<=2)return new de(Ae,Ce);tt=Math.sqrt(E/2)}else{let gt=!1;qe>Number.EPSILON?yt>Number.EPSILON&&(gt=!0):qe<-Number.EPSILON?yt<-Number.EPSILON&&(gt=!0):Math.sign(pt)===Math.sign(je)&&(gt=!0),gt?(Ae=-pt,Ce=qe,tt=Math.sqrt(V)):(Ae=qe,Ce=pt,tt=Math.sqrt(V/2))}return new de(Ae/tt,Ce/tt)}let D=[];for(let se=0,Me=$.length,we=Me-1,Ae=se+1;se<Me;se++,we++,Ae++)we===Me&&(we=0),Ae===Me&&(Ae=0),D[se]=L($[se],$[we],$[Ae]);let W=[],j,te=D.concat();for(let se=0,Me=X;se<Me;se++){let we=U[se];j=[];for(let Ae=0,Ce=we.length,tt=Ce-1,qe=Ae+1;Ae<Ce;Ae++,tt++,qe++)tt===Ce&&(tt=0),qe===Ce&&(qe=0),j[Ae]=L(we[Ae],we[tt],we[qe]);W.push(j),te=te.concat(j)}let _e;if(m===0)_e=Vs.triangulateShape($,U);else{let se=[],Me=[];for(let we=0;we<m;we++){let Ae=we/m,Ce=d*Math.cos(Ae*Math.PI/2),tt=p*Math.sin(Ae*Math.PI/2)+x;for(let qe=0,pt=$.length;qe<pt;qe++){let yt=A($[qe],D[qe],tt);ie(yt.x,yt.y,-Ce),Ae===0&&se.push(yt)}for(let qe=0,pt=X;qe<pt;qe++){let yt=U[qe];j=W[qe];let je=[];for(let V=0,Gt=yt.length;V<Gt;V++){let gt=A(yt[V],j[V],tt);ie(gt.x,gt.y,-Ce),Ae===0&&je.push(gt)}Ae===0&&Me.push(je)}}_e=Vs.triangulateShape(se,Me)}let Y=_e.length,pe=p+x;for(let se=0;se<S;se++){let Me=u?A(I[se],te[se],pe):I[se];_?(v.copy(T.normals[0]).multiplyScalar(Me.x),w.copy(T.binormals[0]).multiplyScalar(Me.y),y.copy(M[0]).add(v).add(w),ie(y.x,y.y,y.z)):ie(Me.x,Me.y,0)}for(let se=1;se<=h;se++)for(let Me=0;Me<S;Me++){let we=u?A(I[Me],te[Me],pe):I[Me];_?(v.copy(T.normals[se]).multiplyScalar(we.x),w.copy(T.binormals[se]).multiplyScalar(we.y),y.copy(M[se]).add(v).add(w),ie(y.x,y.y,y.z)):ie(we.x,we.y,f/h*se)}for(let se=m-1;se>=0;se--){let Me=se/m,we=d*Math.cos(Me*Math.PI/2),Ae=p*Math.sin(Me*Math.PI/2)+x;for(let Ce=0,tt=$.length;Ce<tt;Ce++){let qe=A($[Ce],D[Ce],Ae);ie(qe.x,qe.y,f+we)}for(let Ce=0,tt=U.length;Ce<tt;Ce++){let qe=U[Ce];j=W[Ce];for(let pt=0,yt=qe.length;pt<yt;pt++){let je=A(qe[pt],j[pt],Ae);_?ie(je.x,je.y+M[h-1].y,M[h-1].x+we):ie(je.x,je.y,f+we)}}}O(),Z();function O(){let se=i.length/3;if(u){let Me=0,we=S*Me;for(let Ae=0;Ae<Y;Ae++){let Ce=_e[Ae];ce(Ce[2]+we,Ce[1]+we,Ce[0]+we)}Me=h+m*2,we=S*Me;for(let Ae=0;Ae<Y;Ae++){let Ce=_e[Ae];ce(Ce[0]+we,Ce[1]+we,Ce[2]+we)}}else{for(let Me=0;Me<Y;Me++){let we=_e[Me];ce(we[2],we[1],we[0])}for(let Me=0;Me<Y;Me++){let we=_e[Me];ce(we[0]+S*h,we[1]+S*h,we[2]+S*h)}}n.addGroup(se,i.length/3-se,0)}function Z(){let se=i.length/3,Me=0;J($,Me),Me+=$.length;for(let we=0,Ae=U.length;we<Ae;we++){let Ce=U[we];J(Ce,Me),Me+=Ce.length}n.addGroup(se,i.length/3-se,1)}function J(se,Me){let we=se.length;for(;--we>=0;){let Ae=we,Ce=we-1;Ce<0&&(Ce=se.length-1);for(let tt=0,qe=h+m*2;tt<qe;tt++){let pt=S*tt,yt=S*(tt+1),je=Me+Ae+pt,V=Me+Ce+pt,Gt=Me+Ce+yt,gt=Me+Ae+yt;ue(je,V,Gt,gt)}}}function ie(se,Me,we){l.push(se),l.push(Me),l.push(we)}function ce(se,Me,we){ye(se),ye(Me),ye(we);let Ae=i.length/3,Ce=b.generateTopUV(n,i,Ae-3,Ae-2,Ae-1);Re(Ce[0]),Re(Ce[1]),Re(Ce[2])}function ue(se,Me,we,Ae){ye(se),ye(Me),ye(Ae),ye(Me),ye(we),ye(Ae);let Ce=i.length/3,tt=b.generateSideWallUV(n,i,Ce-6,Ce-3,Ce-2,Ce-1);Re(tt[0]),Re(tt[1]),Re(tt[3]),Re(tt[1]),Re(tt[2]),Re(tt[3])}function ye(se){i.push(l[se*3+0]),i.push(l[se*3+1]),i.push(l[se*3+2])}function Re(se){r.push(se.x),r.push(se.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return z0(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new Yl[i.type]().fromJSON(i)),new s(n,e.options)}},P0={generateTopUV:function(s,e,t,n,i){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[i*3],h=e[i*3+1];return[new de(r,a),new de(o,l),new de(c,h)]},generateSideWallUV:function(s,e,t,n,i,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],f=e[n*3+2],u=e[i*3],d=e[i*3+1],p=e[i*3+2],x=e[r*3],m=e[r*3+1],g=e[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new de(a,1-l),new de(c,1-f),new de(u,1-p),new de(x,1-g)]:[new de(o,1-l),new de(h,1-f),new de(d,1-p),new de(m,1-g)]}};function z0(s,e,t){if(t.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];t.shapes.push(r.uuid)}else t.shapes.push(s.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var oi=class s extends Oa{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}};var Ja=class s extends Oa{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},cn=class s extends Wt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,f=e/o,u=t/l,d=[],p=[],x=[],m=[];for(let g=0;g<h;g++){let b=g*u-a;for(let M=0;M<c;M++){let _=M*f-r;p.push(_,-b,0),x.push(0,0,1),m.push(M/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let b=0;b<o;b++){let M=b+c*g,_=b+c*(g+1),T=b+1+c*(g+1),w=b+1+c*g;d.push(M,_,w),d.push(_,T,w)}this.setIndex(d),this.setAttribute("position",new ht(p,3)),this.setAttribute("normal",new ht(x,3)),this.setAttribute("uv",new ht(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}},Ms=class s extends Wt{constructor(e=.5,t=1,n=32,i=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);let o=[],l=[],c=[],h=[],f=e,u=(t-e)/i,d=new F,p=new de;for(let x=0;x<=i;x++){for(let m=0;m<=n;m++){let g=r+m/n*a;d.x=f*Math.cos(g),d.y=f*Math.sin(g),l.push(d.x,d.y,d.z),c.push(0,0,1),p.x=(d.x/t+1)/2,p.y=(d.y/t+1)/2,h.push(p.x,p.y)}f+=u}for(let x=0;x<i;x++){let m=x*(n+1);for(let g=0;g<n;g++){let b=g+m,M=b,_=b+n+1,T=b+n+2,w=b+1;o.push(M,_,w),o.push(_,T,w)}}this.setIndex(o),this.setAttribute("position",new ht(l,3)),this.setAttribute("normal",new ht(c,3)),this.setAttribute("uv",new ht(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var kn=class s extends Wt{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],f=new F,u=new F,d=[],p=[],x=[],m=[];for(let g=0;g<=n;g++){let b=[],M=g/n,_=a+M*o,T=e*Math.cos(_),w=Math.sqrt(e*e-T*T),v=0;g===0&&a===0?v=.5/t:g===n&&l===Math.PI&&(v=-.5/t);for(let y=0;y<=t;y++){let C=y/t,I=i+C*r;f.x=-w*Math.cos(I),f.y=T,f.z=w*Math.sin(I),p.push(f.x,f.y,f.z),u.copy(f).normalize(),x.push(u.x,u.y,u.z),m.push(C+v,1-M),b.push(c++)}h.push(b)}for(let g=0;g<n;g++)for(let b=0;b<t;b++){let M=h[g][b+1],_=h[g][b],T=h[g+1][b],w=h[g+1][b+1];(g!==0||a>0)&&d.push(M,_,w),(g!==n-1||l<Math.PI)&&d.push(_,T,w)}this.setIndex(d),this.setAttribute("position",new ht(p,3)),this.setAttribute("normal",new ht(x,3)),this.setAttribute("uv",new ht(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Js=class s extends Wt{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),i=Math.floor(i);let l=[],c=[],h=[],f=[],u=new F,d=new F,p=new F;for(let x=0;x<=n;x++){let m=a+x/n*o;for(let g=0;g<=i;g++){let b=g/i*r;d.x=(e+t*Math.cos(m))*Math.cos(b),d.y=(e+t*Math.cos(m))*Math.sin(b),d.z=t*Math.sin(m),c.push(d.x,d.y,d.z),u.x=e*Math.cos(b),u.y=e*Math.sin(b),p.subVectors(d,u).normalize(),h.push(p.x,p.y,p.z),f.push(g/i),f.push(x/n)}}for(let x=1;x<=n;x++)for(let m=1;m<=i;m++){let g=(i+1)*x+m-1,b=(i+1)*(x-1)+m-1,M=(i+1)*(x-1)+m,_=(i+1)*x+m;l.push(g,b,_),l.push(b,M,_)}this.setIndex(l),this.setAttribute("position",new ht(c,3)),this.setAttribute("normal",new ht(h,3)),this.setAttribute("uv",new ht(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var ts=class s extends Wt{constructor(e=new Ha(new F(-1,-1,0),new F(-1,1,0),new F(1,1,0)),t=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new F,l=new F,c=new de,h=new F,f=[],u=[],d=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new ht(f,3)),this.setAttribute("normal",new ht(u,3)),this.setAttribute("uv",new ht(d,2));function x(){for(let M=0;M<t;M++)m(M);m(r===!1?t:0),b(),g()}function m(M){h=e.getPointAt(M/t,h);let _=a.normals[M],T=a.binormals[M];for(let w=0;w<=i;w++){let v=w/i*Math.PI*2,y=Math.sin(v),C=-Math.cos(v);l.x=C*_.x+y*T.x,l.y=C*_.y+y*T.y,l.z=C*_.z+y*T.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,f.push(o.x,o.y,o.z)}}function g(){for(let M=1;M<=t;M++)for(let _=1;_<=i;_++){let T=(i+1)*(M-1)+(_-1),w=(i+1)*M+(_-1),v=(i+1)*M+_,y=(i+1)*(M-1)+_;p.push(T,w,y),p.push(w,v,y)}}function b(){for(let M=0;M<=t;M++)for(let _=0;_<=i;_++)c.x=M/t,c.y=_/i,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new s(new Yl[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function ir(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];if(rf(i))i.isRenderTargetTexture?(ct("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone();else if(Array.isArray(i))if(rf(i[0])){let r=[];for(let a=0,o=i.length;a<o;a++)r[a]=i[a].clone();e[t][n]=r}else e[t][n]=i.slice();else e[t][n]=i}}return e}function Nn(s){let e={};for(let t=0;t<s.length;t++){let n=ir(s[t]);for(let i in n)e[i]=n[i]}return e}function rf(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function L0(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Uu(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ct.workingColorSpace}var os={clone:ir,merge:Nn},D0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,N0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,on=class extends Li{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=D0,this.fragmentShader=N0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ir(e.uniforms),this.uniformsGroups=L0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?t.uniforms[i]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[i]={type:"m4",value:a.toArray()}:t.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new Le().setHex(i.value);break;case"v2":this.uniforms[n].value=new de().fromArray(i.value);break;case"v3":this.uniforms[n].value=new F().fromArray(i.value);break;case"v4":this.uniforms[n].value=new Bt().fromArray(i.value);break;case"m3":this.uniforms[n].value=new mt().fromArray(i.value);break;case"m4":this.uniforms[n].value=new Mt().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Vr=class extends on{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Jn=class extends Li{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Le(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Le(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=bo,this.normalScale=new de(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var ti=class extends Li{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Le(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Le(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=bo,this.normalScale=new de(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yn,this.combine=cc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Jl=class extends Li{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Uf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Kl=class extends Li{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ar(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function Tl(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var Ss=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=t[++n],e<i)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let a=0;a!==i;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},jl=class extends Ss{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:su,endingEnd:su}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,a=e+1,o=i[r],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case ru:r=e,o=2*t-n;break;case au:r=i.length-2,o=t+i[r]-i[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case ru:a=e,l=2*n-t;break;case au:a=1,l=n+i[1]-i[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,p=(n-t)/(i-t),x=p*p,m=x*p,g=-u*m+2*u*x-u*p,b=(1+u)*m+(-1.5-2*u)*x+(-.5+u)*p+1,M=(-1-d)*m+(1.5+d)*x+.5*p,_=d*m-d*x;for(let T=0;T!==o;++T)r[T]=g*a[h+T]+b*a[c+T]+M*a[l+T]+_*a[f+T];return r}},Ql=class extends Ss{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(i-t),f=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*f+a[l+u]*h;return r}},ec=class extends Ss{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},tc=class extends Ss{interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,f=this.outTangents;if(!h||!f){let p=(n-t)/(i-t),x=1-p;for(let m=0;m!==o;++m)r[m]=a[c+m]*x+a[l+m]*p;return r}let u=o*2,d=e-1;for(let p=0;p!==o;++p){let x=a[c+p],m=a[l+p],g=d*u+p*2,b=f[g],M=f[g+1],_=e*u+p*2,T=h[_],w=h[_+1],v=F0(n,t,b,T,i);r[p]=ep(v,x,M,w,m)}return r}};function ep(s,e,t,n,i){let r=1-s;return r*r*r*e+3*r*r*s*t+3*r*s*s*n+s*s*s*i}function U0(s,e,t,n,i){let r=1-s;return 3*r*r*(t-e)+6*r*s*(n-t)+3*s*s*(i-n)}function F0(s,e,t,n,i){let r=(s-e)/(i-e);for(let a=0;a<8;a++){let o=ep(r,e,t,n,i)-s;if(Math.abs(o)<1e-10)break;let l=U0(r,e,t,n,i);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var ni=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ar(t,this.TimeBufferType),this.values=Ar(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ar(e.times,Array),values:Ar(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i),Tl(e.settings)&&(n.settings={inTangents:Ar(e.settings.inTangents,Array),outTangents:Ar(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ec(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ql(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new jl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new tc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ta:t=this.InterpolantFactoryMethodDiscrete;break;case Ol:t=this.InterpolantFactoryMethodLinear;break;case Rl:t=this.InterpolantFactoryMethodSmooth;break;case iu:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ct("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ta;case this.InterpolantFactoryMethodLinear:return Ol;case this.InterpolantFactoryMethodSmooth:return Rl;case this.InterpolantFactoryMethodBezier:return iu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e;Tl(this.settings)&&(af(this.settings.inTangents,e),af(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;Tl(this.settings)&&(of(this.settings.inTangents,e),of(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(lt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(lt("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){lt("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){lt("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(i!==void 0&&Tm(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){lt("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Rl,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(i)l=!0;else{let f=o*n,u=f-n,d=f+n;for(let p=0;p!==n;++p){let x=t[f+p];if(x!==t[u+p]||x!==t[d+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let f=o*n,u=a*n;for(let d=0;d!==n;++d)t[u+d]=t[f+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,Tl(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function af(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]+=e}function of(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]*=e}ni.prototype.ValueTypeName="";ni.prototype.TimeBufferType=Float32Array;ni.prototype.ValueBufferType=Float32Array;ni.prototype.DefaultInterpolation=Ol;var ws=class extends ni{constructor(e,t,n){super(e,t,n)}};ws.prototype.ValueTypeName="bool";ws.prototype.ValueBufferType=Array;ws.prototype.DefaultInterpolation=Ta;ws.prototype.InterpolantFactoryMethodLinear=void 0;ws.prototype.InterpolantFactoryMethodSmooth=void 0;var nc=class extends ni{constructor(e,t,n,i){super(e,t,n,i)}};nc.prototype.ValueTypeName="color";var ic=class extends ni{constructor(e,t,n,i){super(e,t,n,i)}};ic.prototype.ValueTypeName="number";var sc=class extends Ss{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(i-t),c=e*o;for(let h=c+o;c!==h;c+=4)$n.slerpFlat(r,0,a,c-o,a,c,l);return r}},Ka=class extends ni{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new sc(this.times,this.values,this.getValueSize(),e)}};Ka.prototype.ValueTypeName="quaternion";Ka.prototype.InterpolantFactoryMethodSmooth=void 0;var Ts=class extends ni{constructor(e,t,n){super(e,t,n)}};Ts.prototype.ValueTypeName="string";Ts.prototype.ValueBufferType=Array;Ts.prototype.DefaultInterpolation=Ta;Ts.prototype.InterpolantFactoryMethodLinear=void 0;Ts.prototype.InterpolantFactoryMethodSmooth=void 0;var rc=class extends ni{constructor(e,t,n,i){super(e,t,n,i)}};rc.prototype.ValueTypeName="vector";var ac=class{constructor(e,t,n){let i=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&i.onStart!==void 0&&i.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let d=c[f],p=c[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},tp=new ac,oc=class{constructor(e){this.manager=e!==void 0?e:tp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};oc.DEFAULT_MATERIAL_NAME="__DEFAULT";var ns=class extends nn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Le(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},ja=class extends ns{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(nn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Le(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},nu=new Mt,lf=new F,cf=new F,Hr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new de(512,512),this.mapType=Dn,this.map=null,this.mapPass=null,this.matrix=new Mt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new _s,this._frameExtents=new de(1,1),this._viewportCount=1,this._viewports=[new Bt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;lf.setFromMatrixPosition(e.matrixWorld),t.position.copy(lf),cf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(cf),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,i){nu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(nu,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=i?i.z/r.x:1,o=i?i.w/r.y:1,l=i?i.x/r.x:0,c=i?i.y/r.y:0;e.coordinateSystem===Pr||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(nu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Al=new F,El=new $n,Ei=new F,Qa=class extends nn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Mt,this.projectionMatrix=new Mt,this.projectionMatrixInverse=new Mt,this.coordinateSystem=ai,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Al,El,Ei),Ei.x===1&&Ei.y===1&&Ei.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Al,El,Ei.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let i=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Al,El,Ei),Ei.x===1&&Ei.y===1&&Ei.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Al,El,Ei.set(1,1,1)).invert(),i}clone(){return new this.constructor().copy(this)}},bs=new F,hf=new de,uf=new de,Tn=class extends Qa{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Hs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(_a*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Hs*2*Math.atan(Math.tan(_a*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){bs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(bs.x,bs.y).multiplyScalar(-e/bs.z),bs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(bs.x,bs.y).multiplyScalar(-e/bs.z)}getViewSize(e,t){return this.getViewBounds(e,hf,uf),t.subVectors(uf,hf)}setViewOffset(e,t,n,i,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(_a*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/l,t-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},hu=class extends Hr{constructor(){super(new Tn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Hs*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},eo=class extends ns{constructor(e,t,n=0,i=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(nn.DEFAULT_UP),this.updateMatrix(),this.target=new nn,this.distance=n,this.angle=i,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new hu}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},uu=class extends Hr{constructor(){super(new Tn(90,1,.5,500)),this.isPointLightShadow=!0}},Ks=class extends ns{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new uu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},js=class extends Qa{constructor(e=-1,t=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,a=n+e,o=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},du=class extends Hr{constructor(){super(new js(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},to=class extends ns{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(nn.DEFAULT_UP),this.updateMatrix(),this.target=new nn,this.shadow=new du}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Er=-90,Cr=1,Wr=class extends nn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Tn(Er,Cr,e,t);i.layers=this.layers,this.add(i);let r=new Tn(Er,Cr,e,t);r.layers=this.layers,this.add(r);let a=new Tn(Er,Cr,e,t);a.layers=this.layers,this.add(a);let o=new Tn(Er,Cr,e,t);o.layers=this.layers,this.add(o);let l=new Tn(Er,Cr,e,t);l.layers=this.layers,this.add(l);let c=new Tn(Er,Cr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===ai)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Pr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,f=e.getRenderTarget(),u=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=x,e.setRenderTarget(n,5,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(f,u,d),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},lc=class extends Tn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},no=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=k0.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function k0(){this._document.hidden===!1&&this.reset()}var Fu="\\[\\]\\.:\\/",O0=new RegExp("["+Fu+"]","g"),ku="[^"+Fu+"]",B0="[^"+Fu.replace("\\.","")+"]",G0=/((?:WC+[\/:])*)/.source.replace("WC",ku),V0=/(WCOD+)?/.source.replace("WCOD",B0),H0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ku),W0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ku),X0=new RegExp("^"+G0+V0+H0+W0+"$"),q0=["material","materials","bones","map"],Cl=["__proto__","constructor","prototype"],fu=class{constructor(e,t,n){let i=n||en.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},en=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(O0,"")}static parseTrackName(e){let t=X0.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);q0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){ct("PropertyBinding: No target node found for track: "+this.path+".");return}if(Cl.includes(n)||Cl.includes(t.objectIndex)||Cl.includes(i)||Cl.includes(r)){lt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){lt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){lt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){lt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){lt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){lt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){lt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){lt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[i];if(a===void 0){let c=t.nodeName;lt("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){lt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){lt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){lt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};en.Composite=fu;en.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};en.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};en.prototype.GetterByBindingType=[en.prototype._getValue_direct,en.prototype._getValue_array,en.prototype._getValue_arrayElement,en.prototype._getValue_toArray];en.prototype.SetterByBindingTypeAndVersioning=[[en.prototype._setValue_direct,en.prototype._setValue_direct_setNeedsUpdate,en.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[en.prototype._setValue_array,en.prototype._setValue_array_setNeedsUpdate,en.prototype._setValue_array_setMatrixWorldNeedsUpdate],[en.prototype._setValue_arrayElement,en.prototype._setValue_arrayElement_setNeedsUpdate,en.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[en.prototype._setValue_fromArray,en.prototype._setValue_fromArray_setNeedsUpdate,en.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var N_=new Float32Array(1);var pu=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,i){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=i,this}};function Ou(s,e,t,n){let i=$0(n);switch(t){case Tu:return s*e;case Yr:return s*e/i.components*i.byteLength;case pc:return s*e/i.components*i.byteLength;case Cs:return s*e*2/i.components*i.byteLength;case mc:return s*e*2/i.components*i.byteLength;case Au:return s*e*3/i.components*i.byteLength;case yi:return s*e*4/i.components*i.byteLength;case gc:return s*e*4/i.components*i.byteLength;case fo:case po:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case mo:case go:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case vc:case yc:return Math.max(s,16)*Math.max(e,8)/4;case xc:case bc:return Math.max(s,8)*Math.max(e,8)/2;case _c:case Mc:case wc:case Tc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Sc:case xo:case Ac:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Ec:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Cc:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Rc:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Ic:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Pc:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case zc:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Lc:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Dc:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Nc:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Uc:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Fc:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case kc:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Oc:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Bc:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Gc:case Vc:case Hc:return Math.ceil(s/4)*Math.ceil(e/4)*16;case Wc:case Xc:return Math.ceil(s/4)*Math.ceil(e/4)*8;case vo:case qc:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function $0(s){switch(s){case Dn:case _u:return{byteLength:1,components:1};case $r:case Mu:case mn:return{byteLength:2,components:1};case dc:case fc:return{byteLength:2,components:4};case bi:case uc:case Cn:return{byteLength:4,components:1};case Su:case wu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ct("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Sp(){let s=null,e=!1,t=null,n=null;function i(r,a){n=s.requestAnimationFrame(i),t(r,a)}return{start:function(){e!==!0&&t!==null&&s!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function j0(s){let e=new WeakMap;function t(l,c){let h=l.array,f=l.usage,u=h.byteLength,d=s.createBuffer();s.bindBuffer(c,d),s.bufferData(c,h,f),l.onUploadCallback();let p;if(h instanceof Float32Array)p=s.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=s.HALF_FLOAT;else if(h instanceof Uint16Array)p=s.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=s.SHORT;else if(h instanceof Uint32Array)p=s.UNSIGNED_INT;else if(h instanceof Int32Array)p=s.INT;else if(h instanceof Int8Array)p=s.BYTE;else if(h instanceof Uint8Array)p=s.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){let f=c.array,u=c.updateRanges;if(s.bindBuffer(h,l),u.length===0)s.bufferSubData(h,0,f);else{u.sort(i);let d=0;for(let p=1;p<u.length;p++){let x=u[d],m=u[p];m.start<=x.start+x.count+1?x.count=Math.max(x.count,m.start+m.count-x.start):(++d,u[d]=m)}u.length=d+1;for(let p=0,x=u.length;p<x;p++){let m=u[p];s.bufferSubData(h,m.start*f.BYTES_PER_ELEMENT,f,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(s.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=e.get(l);(!f||f.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var Q0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,eg=`#ifdef USE_ALPHAHASH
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
#endif`,tg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ng=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ig=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,sg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,rg=`#ifdef USE_AOMAP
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
#endif`,ag=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,og=`#ifdef USE_BATCHING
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
#endif`,lg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,cg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,hg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ug=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,dg=`#ifdef USE_IRIDESCENCE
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
#endif`,fg=`#ifdef USE_BUMPMAP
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
#endif`,pg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,mg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,gg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,xg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,vg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,bg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,yg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,_g=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Mg=`#define PI 3.141592653589793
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
} // validated`,Sg=`vec3 transformedNormal = objectNormal;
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
#endif`,wg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Tg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ag=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Eg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Cg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Rg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ig=`#ifdef USE_ENVMAP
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
#endif`,Pg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,zg=`#ifdef USE_ENVMAP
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
#endif`,Lg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Dg=`#ifdef USE_ENVMAP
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
#endif`,Ng=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ug=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Fg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,kg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Og=`#ifdef USE_GRADIENTMAP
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
}`,Bg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Gg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Vg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Hg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Wg=`#ifdef USE_ANISOTROPY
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
#endif`,Xg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,qg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,$g=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Yg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Zg=`PhysicalMaterial material;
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
#endif`,Jg=`uniform sampler2D dfgLUT;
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
}`,Kg=`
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
#endif`,jg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Qg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ex=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,tx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,nx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ix=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,rx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ax=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ox=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,lx=`#if defined( USE_POINTS_UV )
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
#endif`,cx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,hx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ux=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,dx=`#if defined( USE_MORPHCOLORS )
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
#endif`,fx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,px=`#ifdef USE_MORPHTARGETS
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
#endif`,mx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,xx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,vx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,bx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,yx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,_x=`#ifdef USE_NORMALMAP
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
#endif`,Mx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Sx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,wx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Tx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ax=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ex=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Cx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Rx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ix=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Px=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,zx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Lx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Dx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Nx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ux=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Fx=`float getShadowMask() {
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
}`,kx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ox=`#ifdef USE_SKINNING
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
#endif`,Bx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Gx=`#ifdef USE_SKINNING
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
#endif`,Vx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Hx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Wx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Xx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,qx=`#ifdef USE_TRANSMISSION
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
#endif`,$x=`#ifdef USE_TRANSMISSION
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
#endif`,Yx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Kx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,jx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Qx=`uniform sampler2D t2D;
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
}`,ev=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,tv=`uniform float backgroundBlurriness;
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
}`,nv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,iv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sv=`#include <common>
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
}`,rv=`#if DEPTH_PACKING == 3200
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
}`,av=`#define DISTANCE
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
}`,ov=`#define DISTANCE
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
}`,lv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,cv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hv=`uniform float scale;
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
}`,uv=`uniform vec3 diffuse;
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
}`,dv=`#include <common>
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
}`,fv=`uniform vec3 diffuse;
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
}`,pv=`#define LAMBERT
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
}`,mv=`#define LAMBERT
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
}`,gv=`#define MATCAP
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
}`,xv=`#define MATCAP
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
}`,vv=`#define NORMAL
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
}`,bv=`#define NORMAL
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
}`,yv=`#define PHONG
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
}`,_v=`#define PHONG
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
}`,Mv=`#define STANDARD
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
}`,Sv=`#define STANDARD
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
}`,wv=`#define TOON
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
}`,Tv=`#define TOON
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
}`,Av=`uniform float size;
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
}`,Ev=`uniform vec3 diffuse;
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
}`,Cv=`#include <common>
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
}`,Rv=`uniform vec3 color;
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
}`,Pv=`uniform vec3 diffuse;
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
}`,wt={alphahash_fragment:Q0,alphahash_pars_fragment:eg,alphamap_fragment:tg,alphamap_pars_fragment:ng,alphatest_fragment:ig,alphatest_pars_fragment:sg,aomap_fragment:rg,aomap_pars_fragment:ag,batching_pars_vertex:og,batching_vertex:lg,begin_vertex:cg,beginnormal_vertex:hg,bsdfs:ug,iridescence_fragment:dg,bumpmap_pars_fragment:fg,clipping_planes_fragment:pg,clipping_planes_pars_fragment:mg,clipping_planes_pars_vertex:gg,clipping_planes_vertex:xg,color_fragment:vg,color_pars_fragment:bg,color_pars_vertex:yg,color_vertex:_g,common:Mg,defaultnormal_vertex:Sg,displacementmap_pars_vertex:wg,displacementmap_vertex:Tg,emissivemap_fragment:Ag,emissivemap_pars_fragment:Eg,colorspace_fragment:Cg,colorspace_pars_fragment:Rg,envmap_fragment:Ig,envmap_common_pars_fragment:Pg,envmap_pars_fragment:zg,envmap_pars_vertex:Lg,envmap_physical_pars_fragment:Wg,envmap_vertex:Dg,fog_vertex:Ng,fog_pars_vertex:Ug,fog_fragment:Fg,fog_pars_fragment:kg,gradientmap_pars_fragment:Og,lightmap_pars_fragment:Bg,lights_lambert_fragment:Gg,lights_lambert_pars_fragment:Vg,lights_pars_begin:Hg,lights_toon_fragment:Xg,lights_toon_pars_fragment:qg,lights_phong_fragment:$g,lights_phong_pars_fragment:Yg,lights_physical_fragment:Zg,lights_physical_pars_fragment:Jg,lights_fragment_begin:Kg,lights_fragment_maps:jg,lights_fragment_end:Qg,lightprobes_pars_fragment:ex,logdepthbuf_fragment:tx,logdepthbuf_pars_fragment:nx,logdepthbuf_pars_vertex:ix,logdepthbuf_vertex:sx,map_fragment:rx,map_pars_fragment:ax,map_particle_fragment:ox,map_particle_pars_fragment:lx,metalnessmap_fragment:cx,metalnessmap_pars_fragment:hx,morphinstance_vertex:ux,morphcolor_vertex:dx,morphnormal_vertex:fx,morphtarget_pars_vertex:px,morphtarget_vertex:mx,normal_fragment_begin:gx,normal_fragment_maps:xx,normal_pars_fragment:vx,normal_pars_vertex:bx,normal_vertex:yx,normalmap_pars_fragment:_x,clearcoat_normal_fragment_begin:Mx,clearcoat_normal_fragment_maps:Sx,clearcoat_pars_fragment:wx,iridescence_pars_fragment:Tx,opaque_fragment:Ax,packing:Ex,premultiplied_alpha_fragment:Cx,project_vertex:Rx,dithering_fragment:Ix,dithering_pars_fragment:Px,roughnessmap_fragment:zx,roughnessmap_pars_fragment:Lx,shadowmap_pars_fragment:Dx,shadowmap_pars_vertex:Nx,shadowmap_vertex:Ux,shadowmask_pars_fragment:Fx,skinbase_vertex:kx,skinning_pars_vertex:Ox,skinning_vertex:Bx,skinnormal_vertex:Gx,specularmap_fragment:Vx,specularmap_pars_fragment:Hx,tonemapping_fragment:Wx,tonemapping_pars_fragment:Xx,transmission_fragment:qx,transmission_pars_fragment:$x,uv_pars_fragment:Yx,uv_pars_vertex:Zx,uv_vertex:Jx,worldpos_vertex:Kx,background_vert:jx,background_frag:Qx,backgroundCube_vert:ev,backgroundCube_frag:tv,cube_vert:nv,cube_frag:iv,depth_vert:sv,depth_frag:rv,distance_vert:av,distance_frag:ov,equirect_vert:lv,equirect_frag:cv,linedashed_vert:hv,linedashed_frag:uv,meshbasic_vert:dv,meshbasic_frag:fv,meshlambert_vert:pv,meshlambert_frag:mv,meshmatcap_vert:gv,meshmatcap_frag:xv,meshnormal_vert:vv,meshnormal_frag:bv,meshphong_vert:yv,meshphong_frag:_v,meshphysical_vert:Mv,meshphysical_frag:Sv,meshtoon_vert:wv,meshtoon_frag:Tv,points_vert:Av,points_frag:Ev,shadow_vert:Cv,shadow_frag:Rv,sprite_vert:Iv,sprite_frag:Pv},So=class extends an{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Da(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Rt(5,5,5),r=new on({name:"CubemapFromEquirect",uniforms:ir(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:vn,blending:is});r.uniforms.tEquirect.value=t;let a=new ke(i,r),o=t.minFilter;return t.minFilter===rs&&(t.minFilter=An),new Wr(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(r)}},Jc=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Wr(1,10,null),this._boxMesh=new ke(new Rt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===ss||e.mapping===Es?(this._cubemapMaterial===null&&(this._cubemapMaterial=ip(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=np(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ip(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=np(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Kc(s,e,t){return new So(s,{minFilter:rs,generateMipmaps:e,type:mn,colorSpace:Aa,depthBuffer:t})}function Kr(s,e,t){return new on({name:s,uniforms:e,vertexShader:wt.cube_vert,fragmentShader:t,side:vn,blending:is,depthTest:!1,depthWrite:!1})}function np(s){return Kr(s+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function ip(s){return Kr(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var zv=256,sp=256,Lv=512,Vu=class{constructor(e){this._cubeMapGenerator=new Jc(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let i=t*9-1,r=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,a=Math.min(Math.max(yo(6/r),16),zv),o=Math.min(2*a,sp),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Kc(a,!1,!1),n.texture.minFilter=An);let f=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Dv());let u=this._blurMaterial.uniforms;return u.envMap.value=f.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(f.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,i=e.mapping===ss||e.mapping===Es?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(yo(i),sp),Lv);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Kc(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Dv(){return Kr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ve={common:{diffuse:{value:new Le(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new mt},alphaMap:{value:null},alphaMapTransform:{value:new mt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new mt}},envmap:{envMap:{value:null},envMapRotation:{value:new mt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new mt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new mt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new mt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new mt},normalScale:{value:new de(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new mt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new mt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new mt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new mt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Le(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Le(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new mt},alphaTest:{value:0},uvTransform:{value:new mt}},sprite:{diffuse:{value:new Le(16777215)},opacity:{value:1},center:{value:new de(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new mt},alphaMap:{value:null},alphaMapTransform:{value:new mt},alphaTest:{value:0}}},Oi={basic:{uniforms:Nn([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.fog]),vertexShader:wt.meshbasic_vert,fragmentShader:wt.meshbasic_frag},lambert:{uniforms:Nn([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,Ve.lights,{emissive:{value:new Le(0)},envMapIntensity:{value:1}}]),vertexShader:wt.meshlambert_vert,fragmentShader:wt.meshlambert_frag},phong:{uniforms:Nn([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,Ve.lights,{emissive:{value:new Le(0)},specular:{value:new Le(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:wt.meshphong_vert,fragmentShader:wt.meshphong_frag},standard:{uniforms:Nn([Ve.common,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.roughnessmap,Ve.metalnessmap,Ve.fog,Ve.lights,{emissive:{value:new Le(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:wt.meshphysical_vert,fragmentShader:wt.meshphysical_frag},toon:{uniforms:Nn([Ve.common,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.gradientmap,Ve.fog,Ve.lights,{emissive:{value:new Le(0)}}]),vertexShader:wt.meshtoon_vert,fragmentShader:wt.meshtoon_frag},matcap:{uniforms:Nn([Ve.common,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,{matcap:{value:null}}]),vertexShader:wt.meshmatcap_vert,fragmentShader:wt.meshmatcap_frag},points:{uniforms:Nn([Ve.points,Ve.fog]),vertexShader:wt.points_vert,fragmentShader:wt.points_frag},dashed:{uniforms:Nn([Ve.common,Ve.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:wt.linedashed_vert,fragmentShader:wt.linedashed_frag},depth:{uniforms:Nn([Ve.common,Ve.displacementmap]),vertexShader:wt.depth_vert,fragmentShader:wt.depth_frag},normal:{uniforms:Nn([Ve.common,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,{opacity:{value:1}}]),vertexShader:wt.meshnormal_vert,fragmentShader:wt.meshnormal_frag},sprite:{uniforms:Nn([Ve.sprite,Ve.fog]),vertexShader:wt.sprite_vert,fragmentShader:wt.sprite_frag},background:{uniforms:{uvTransform:{value:new mt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:wt.background_vert,fragmentShader:wt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new mt}},vertexShader:wt.backgroundCube_vert,fragmentShader:wt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:wt.cube_vert,fragmentShader:wt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:wt.equirect_vert,fragmentShader:wt.equirect_frag},distance:{uniforms:Nn([Ve.common,Ve.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:wt.distance_vert,fragmentShader:wt.distance_frag},shadow:{uniforms:Nn([Ve.lights,Ve.fog,{color:{value:new Le(0)},opacity:{value:1}}]),vertexShader:wt.shadow_vert,fragmentShader:wt.shadow_frag}};Oi.physical={uniforms:Nn([Oi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new mt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new mt},clearcoatNormalScale:{value:new de(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new mt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new mt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new mt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new mt},sheen:{value:0},sheenColor:{value:new Le(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new mt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new mt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new mt},transmissionSamplerSize:{value:new de},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new mt},attenuationDistance:{value:0},attenuationColor:{value:new Le(0)},specularColor:{value:new Le(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new mt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new mt},anisotropyVector:{value:new de},anisotropyMap:{value:null},anisotropyMapTransform:{value:new mt}}]),vertexShader:wt.meshphysical_vert,fragmentShader:wt.meshphysical_frag};var Yc={r:0,b:0,g:0},Nv=new Mt,wp=new mt;wp.set(-1,0,0,0,1,0,0,0,1);function Uv(s,e,t,n,i,r){let a=new Le(0),o=i===!0?0:1,l,c,h=null,f=0,u=null,d=new WeakMap,p=null;function x(T){let w=T.isScene===!0?T.background:null;if(w&&w.isTexture){let v=w.mapping;(v===ss||v===Es||v===co||v===ho)&&T.backgroundBlurriness>0&&w.isPMREMTexture===!1?w=m(T):w=e.get(w)}return w}function m(T){let w=T.background,v=d.get(T);v===void 0&&(v={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){v.texture.removeEventListener("dispose",v.onTextureDispose),v.texture=null,v.renderTarget.dispose(),v.renderTarget=null}},d.set(T,v));let y=T.backgroundBlurriness;if(v.texture!==w||v.version!==w.pmremVersion||v.blurriness!==y){let C=w.image;if(!(C&&(w.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;p===null&&(p=new Vu(s)),v.renderTarget=p.fromTexture(w,y,v.renderTarget),v.texture!==w&&(v.texture!==null&&v.texture.removeEventListener("dispose",v.onTextureDispose),w.addEventListener("dispose",v.onTextureDispose),v.texture=w),v.version=w.pmremVersion,v.blurriness=y}return v.renderTarget.texture}function g(T){let w=!1,v=x(T);v===null?M(a,o):v&&v.isColor&&(M(v,1),w=!0);let y=s.xr.getEnvironmentBlendMode();y==="additive"?t.buffers.color.setClear(0,0,0,1,r):y==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(s.autoClear||w)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function b(T,w){let v=x(w);v&&v.isCubeTexture?(c===void 0&&(c=new ke(new Rt(1,1,1),new on({name:"BackgroundCubeMaterial",uniforms:ir(Oi.backgroundCube.uniforms),vertexShader:Oi.backgroundCube.vertexShader,fragmentShader:Oi.backgroundCube.fragmentShader,side:vn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(y,C,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Nv.makeRotationFromEuler(w.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(wp),c.material.toneMapped=Ct.getTransfer(v.colorSpace)!==Ft,(h!==v||f!==v.version||u!==s.toneMapping)&&(c.material.needsUpdate=!0,h=v,f=v.version,u=s.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new ke(new cn(2,2),new on({name:"BackgroundMaterial",uniforms:ir(Oi.background.uniforms),vertexShader:Oi.background.vertexShader,fragmentShader:Oi.background.fragmentShader,side:As,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=Ct.getTransfer(v.colorSpace)!==Ft,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||f!==v.version||u!==s.toneMapping)&&(l.material.needsUpdate=!0,h=v,f=v.version,u=s.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function M(T,w){T.getRGB(Yc,Uu(s)),t.buffers.color.setClear(Yc.r,Yc.g,Yc.b,w,r)}function _(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(T,w=1){a.set(T),o=w,M(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(T){o=T,M(a,o)},render:g,addToRenderList:b,dispose:_}}function Fv(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=u(null),r=i,a=!1;function o(U,G,k,X,$){let A=!1,S=f(U,X,k,G);r!==S&&(r=S,c(r.object)),A=d(U,X,k,$),A&&p(U,X,k,$),$!==null&&e.update($,s.ELEMENT_ARRAY_BUFFER),(A||a)&&(a=!1,_(U,G,k,X),$!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get($).buffer))}function l(){return s.createVertexArray()}function c(U){return s.bindVertexArray(U)}function h(U){return s.deleteVertexArray(U)}function f(U,G,k,X){let $=X.wireframe===!0,A=n[G.id];A===void 0&&(A={},n[G.id]=A);let S=U.isInstancedMesh===!0?U.id:0,L=A[S];L===void 0&&(L={},A[S]=L);let D=L[k.id];D===void 0&&(D={},L[k.id]=D);let W=D[$];return W===void 0&&(W=u(l()),D[$]=W),W}function u(U){let G=[],k=[],X=[];for(let $=0;$<t;$++)G[$]=0,k[$]=0,X[$]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:G,enabledAttributes:k,attributeDivisors:X,object:U,attributes:{},index:null}}function d(U,G,k,X){let $=r.attributes,A=G.attributes,S=0,L=k.getAttributes();for(let D in L)if(L[D].location>=0){let j=$[D],te=A[D];if(te===void 0&&(D==="instanceMatrix"&&U.instanceMatrix&&(te=U.instanceMatrix),D==="instanceColor"&&U.instanceColor&&(te=U.instanceColor)),j===void 0||j.attribute!==te||te&&j.data!==te.data)return!0;S++}return r.attributesNum!==S||r.index!==X}function p(U,G,k,X){let $={},A=G.attributes,S=0,L=k.getAttributes();for(let D in L)if(L[D].location>=0){let j=A[D];j===void 0&&(D==="instanceMatrix"&&U.instanceMatrix&&(j=U.instanceMatrix),D==="instanceColor"&&U.instanceColor&&(j=U.instanceColor));let te={};te.attribute=j,j&&j.data&&(te.data=j.data),$[D]=te,S++}r.attributes=$,r.attributesNum=S,r.index=X}function x(){let U=r.newAttributes;for(let G=0,k=U.length;G<k;G++)U[G]=0}function m(U){g(U,0)}function g(U,G){let k=r.newAttributes,X=r.enabledAttributes,$=r.attributeDivisors;k[U]=1,X[U]===0&&(s.enableVertexAttribArray(U),X[U]=1),$[U]!==G&&(s.vertexAttribDivisor(U,G),$[U]=G)}function b(){let U=r.newAttributes,G=r.enabledAttributes;for(let k=0,X=G.length;k<X;k++)G[k]!==U[k]&&(s.disableVertexAttribArray(k),G[k]=0)}function M(U,G,k,X,$,A,S){S===!0?s.vertexAttribIPointer(U,G,k,$,A):s.vertexAttribPointer(U,G,k,X,$,A)}function _(U,G,k,X){x();let $=X.attributes,A=k.getAttributes(),S=G.defaultAttributeValues;for(let L in A){let D=A[L];if(D.location>=0){let W=$[L];if(W===void 0&&(L==="instanceMatrix"&&U.instanceMatrix&&(W=U.instanceMatrix),L==="instanceColor"&&U.instanceColor&&(W=U.instanceColor)),W!==void 0){let j=W.normalized,te=W.itemSize,_e=e.get(W);if(_e===void 0)continue;let Y=_e.buffer,pe=_e.type,O=_e.bytesPerElement,Z=pe===s.INT||pe===s.UNSIGNED_INT||W.gpuType===uc;if(W.isInterleavedBufferAttribute){let J=W.data,ie=J.isInterleavedBuffer===!0?J.stride:J.itemSize,ce=W.offset;if(J.isInstancedInterleavedBuffer||J.isInstancedBufferAttribute){for(let ue=0;ue<D.locationSize;ue++)g(D.location+ue,J.meshPerAttribute);U.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let ue=0;ue<D.locationSize;ue++)m(D.location+ue);s.bindBuffer(s.ARRAY_BUFFER,Y);for(let ue=0;ue<D.locationSize;ue++)M(D.location+ue,te/D.locationSize,pe,j,ie*O,(ce+te/D.locationSize*ue)*O,Z)}else{if(W.isInstancedBufferAttribute){for(let J=0;J<D.locationSize;J++)g(D.location+J,W.meshPerAttribute);U.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let J=0;J<D.locationSize;J++)m(D.location+J);s.bindBuffer(s.ARRAY_BUFFER,Y);for(let J=0;J<D.locationSize;J++)M(D.location+J,te/D.locationSize,pe,j,te*O,te/D.locationSize*J*O,Z)}}else if(S!==void 0){let j=S[L];if(j!==void 0)switch(j.length){case 2:s.vertexAttrib2fv(D.location,j);break;case 3:s.vertexAttrib3fv(D.location,j);break;case 4:s.vertexAttrib4fv(D.location,j);break;default:s.vertexAttrib1fv(D.location,j)}}}}b()}function T(){C();for(let U in n){let G=n[U];for(let k in G){let X=G[k];for(let $ in X){let A=X[$];for(let S in A)h(A[S].object),delete A[S];delete X[$]}}delete n[U]}}function w(U){if(n[U.id]===void 0)return;let G=n[U.id];for(let k in G){let X=G[k];for(let $ in X){let A=X[$];for(let S in A)h(A[S].object),delete A[S];delete X[$]}}delete n[U.id]}function v(U){for(let G in n){let k=n[G];for(let X in k){let $=k[X];if($[U.id]===void 0)continue;let A=$[U.id];for(let S in A)h(A[S].object),delete A[S];delete $[U.id]}}}function y(U){for(let G in n){let k=n[G],X=U.isInstancedMesh===!0?U.id:0,$=k[X];if($!==void 0){for(let A in $){let S=$[A];for(let L in S)h(S[L].object),delete S[L];delete $[A]}delete k[X],Object.keys(k).length===0&&delete n[G]}}}function C(){I(),a=!0,r!==i&&(r=i,c(r.object))}function I(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:C,resetDefaultState:I,dispose:T,releaseStatesOfGeometry:w,releaseStatesOfObject:y,releaseStatesOfProgram:v,initAttributes:x,enableAttribute:m,disableUnusedAttributes:b}}function kv(s,e,t){let n;function i(l){n=l}function r(l,c){s.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,h){h!==0&&(s.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let d=0;d<h;d++)u+=c[d];t.update(u,n,1)}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Ov(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let v=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(v){return!(v!==yi&&n.convert(v)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){let y=v===mn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==Dn&&v!==Cn&&!y&&n.convert(v)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(ct("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&ct("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&ct("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),g=s.getParameter(s.MAX_VERTEX_ATTRIBS),b=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),M=s.getParameter(s.MAX_VARYING_VECTORS),_=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),T=s.getParameter(s.MAX_SAMPLES),w=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:b,maxVaryings:M,maxFragmentUniforms:_,maxSamples:T,samples:w}}function Bv(s){let e=this,t=null,n=0,i=!1,r=!1,a=new xi,o=new mt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||n!==0||i;return i=u,n=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){t=h(f,u,0)},this.setState=function(f,u,d){let p=f.clippingPlanes,x=f.clipIntersection,m=f.clipShadows,g=s.get(f);if(!i||p===null||p.length===0||r&&!m)r?h(null):c();else{let b=r?0:n,M=b*4,_=g.clippingState||null;l.value=_,_=h(p,u,M,d);for(let T=0;T!==M;++T)_[T]=t[T];g.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(f,u,d,p){let x=f!==null?f.length:0,m=null;if(x!==0){if(m=l.value,p!==!0||m===null){let g=d+x*4,b=u.matrixWorldInverse;o.getNormalMatrix(b),(m===null||m.length<g)&&(m=new Float32Array(g));for(let M=0,_=d;M!==x;++M,_+=4)a.copy(f[M]).applyMatrix4(b,o),a.normal.toArray(m,_),m[_+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}var rp=256,Gv=3,Vv=20,Tp=256,Ap=16,Hv=3,Wv=new F,Xv=new Le,Jr=class s{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Jc(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,i=100,r={}){let{size:a=256,position:o=Wv}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,u=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(Xv));let m=new Wr(n,i,h);return m.position.copy(o),m.update(l,e),l.autoClear=f,l.autoClearColor=u,l.autoClearDepth=d,l.autoClearStencil=p,e.background=x,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(rp,yo(e))}_fromTexture(e,t){e.mapping===ss||e.mapping===Es?this._setSize(e.image.length===0?rp:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Kc(e,!1,!1),n=Math.log2(e)-Gv;for(let i=0;i<=n;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Kc(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=qv(),this._integrationMaterial=$v());let t=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Ap);for(let a=0;a<=n;a++){let o=s.lodToRoughness(a,n);if(a>n-Hv)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(Tp*Math.pow(o,4)))+.5:0;i.roughness.value=o,i.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Yv());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),i.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function qv(){return Kr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Tp}u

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
	`)}function $v(){return Kr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ap}},`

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
	`)}function Yv(){return Kr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Vv}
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
	`)}function Zv(s){let e=new WeakMap,t=new WeakMap,n=null;function i(u,d=!1){return u==null?null:d?a(u):r(u)}function r(u){if(u&&u.isTexture){let d=u.mapping;if(d===co||d===ho)if(e.has(u)){let p=e.get(u).texture;return o(p,u.mapping)}else{let p=u.image;if(p&&p.height>0){let x=new So(p.height);return x.fromEquirectangularTexture(s,u),e.set(u,x),u.addEventListener("dispose",c),o(x.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let d=u.mapping,p=d===co||d===ho,x=d===ss||d===Es;if(p||x){let m=t.get(u),g=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return n===null&&(n=new Jr(s)),m=p?n.fromEquirectangular(u,m):n.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),m.texture;if(m!==void 0)return m.texture;{let b=u.image;return p&&b&&b.height>0||x&&b&&l(b)?(n===null&&(n=new Jr(s)),m=p?n.fromEquirectangular(u):n.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function o(u,d){return d===co?u.mapping=ss:d===ho&&(u.mapping=Es),u}function l(u){let d=0,p=6;for(let x=0;x<p;x++)u[x]!==void 0&&d++;return d===p}function c(u){let d=u.target;d.removeEventListener("dispose",c);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function h(u){let d=u.target;d.removeEventListener("dispose",h);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function f(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:f}}function Jv(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i=s.getExtension(n);return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&Ci("WebGLRenderer: "+n+" extension not supported."),i}}}function Kv(s,e,t,n){let i={},r=new WeakMap,a=new FinalizationRegistry(p=>delete i[p]);function o(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete i[p.id],a.unregister(p);let x=r.get(p);x&&(e.remove(x),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,x){return i[x.id]!==void 0||(x.addEventListener("dispose",o),i[x.id]=new WeakRef(x),a.register(x,x.id,x),t.memory.geometries++),x}function h(p){let x=p.attributes;for(let m in x)e.update(x[m],s.ARRAY_BUFFER)}function f(p){let x=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let b=x!==null?x.count:m.count-1,M=m.count>=65535?qs:Xs,_=new M(Math.ceil(b/3)*6,1),T=_.array;if(x!==null){let v=x.array;g=x.version;for(let y=0,C=0;y<b;y+=3){let I=v[y+0],U=v[y+1],G=v[y+2];T[C++]=I,T[C++]=U,T[C++]=U,T[C++]=G,T[C++]=G,T[C++]=I}}else{g=m.version;for(let v=0,y=0;v<b;v+=3){let C=v+0,I=v+1,U=v+2;T[y++]=C,T[y++]=I,T[y++]=I,T[y++]=U,T[y++]=U,T[y++]=C}}_.version=g;let w=r.get(p);w&&e.remove(w),r.set(p,_)}function u(p){let x=r.get(p);if(x){let m=p.index;m!==null&&x.version<m.version&&f(p)}else f(p);return r.get(p)}function d(){for(let p in i){let x=i[p].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:u,dispose:d}}function jv(s,e,t){let n;function i(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,u){s.drawElements(n,u,r,f*a),t.update(u,n,1)}function c(f,u,d){d!==0&&(s.drawElementsInstanced(n,u,r,f*a,d),t.update(u,n,d))}function h(f,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,d);let x=0;for(let m=0;m<d;m++)x+=u[m];t.update(x,n,1)}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Qv(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case s.TRIANGLES:t.triangles+=o*(r/3);break;case s.LINES:t.lines+=o*(r/2);break;case s.LINE_STRIP:t.lines+=o*(r-1);break;case s.LINE_LOOP:t.lines+=o*r;break;case s.POINTS:t.points+=o*r;break;default:lt("WebGLInfo: Unknown draw mode:",a);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function eb(s,e,t){let n=new WeakMap,i=new Bt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==f){let C=function(){v.dispose(),n.delete(o),o.removeEventListener("dispose",C)};u!==void 0&&u.texture.dispose();let d=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],b=o.morphAttributes.color||[],M=0;d===!0&&(M=1),p===!0&&(M=2),x===!0&&(M=3);let _=o.attributes.position.count*M,T=1;_>e.maxTextureSize&&(T=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let w=new Float32Array(_*T*4*f),v=new Ia(w,_,T,f);v.type=Cn,v.needsUpdate=!0;let y=M*4;for(let I=0;I<f;I++){let U=m[I],G=g[I],k=b[I],X=_*T*4*I;for(let $=0;$<U.count;$++){let A=$*y;d===!0&&(i.fromBufferAttribute(U,$),w[X+A+0]=i.x,w[X+A+1]=i.y,w[X+A+2]=i.z,w[X+A+3]=0),p===!0&&(i.fromBufferAttribute(G,$),w[X+A+4]=i.x,w[X+A+5]=i.y,w[X+A+6]=i.z,w[X+A+7]=0),x===!0&&(i.fromBufferAttribute(k,$),w[X+A+8]=i.x,w[X+A+9]=i.y,w[X+A+10]=i.z,w[X+A+11]=k.itemSize===4?i.w:1)}}u={count:f,texture:v,size:new de(_,T)},n.set(o,u),o.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,t);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let p=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(s,"morphTargetBaseInfluence",p),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",u.size)}return{update:r}}function tb(s,e,t,n,i){let r=new WeakMap;function a(c){let h=i.render.frame,f=c.geometry,u=e.get(c,f);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var nb={[io]:"LINEAR_TONE_MAPPING",[so]:"REINHARD_TONE_MAPPING",[ro]:"CINEON_TONE_MAPPING",[tr]:"ACES_FILMIC_TONE_MAPPING",[oo]:"AGX_TONE_MAPPING",[lo]:"NEUTRAL_TONE_MAPPING",[ao]:"CUSTOM_TONE_MAPPING"};function ib(s,e,t,n,i,r){let a=new an(e,t,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Wt;h.setAttribute("position",new ht([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ht([0,2,0,0,2,0],2));let f=new Vr({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new ke(h,f),d=new js(-1,1,1,-1,0,1),p=null,x=null,m=!1,g,b=null,M=[],_=!1,T=performance.now();this.setSize=function(w,v){a.setSize(w,v),o!==null&&o.setSize(w,v),l!==null&&l.setSize(w,v);for(let y=0;y<M.length;y++){let C=M[y];C.setSize&&C.setSize(w,v)}},this.setEffects=function(w){M=w,_=M.length>0&&M[0].isRenderPass===!0;let v=a.width,y=a.height;M.length>0&&o===null&&(o=new an(v,y,{type:mn,depthBuffer:!1,stencilBuffer:!1}),l=new an(v,y,{type:mn,depthBuffer:!1,stencilBuffer:!1}));let C=i===!0&&M.some(I=>I.needsDepthTexture===!0);C!==(a.depthTexture!==null)&&(C===!0&&c===null&&(c=new vi(v,y),r===!0&&(c.format=Ui,c.type=nr)),a.dispose(),a.depthTexture=C?c:null,a.resolveDepthBuffer=C,a.storeMultisampledDepthBuffer=C);for(let I=0;I<M.length;I++){let U=M[I];U.setSize&&U.setSize(v,y),C&&U.needsDepthTexture===!0&&U.setDepthTexture&&U.setDepthTexture(c)}},this.begin=function(w,v){if(m||w.toneMapping===Ni&&M.length===0)return!1;if(b=v,v!==null){let y=v.width,C=v.height;(a.width!==y||a.height!==C)&&this.setSize(y,C)}return _===!1&&w.setRenderTarget(a),g=w.toneMapping,w.toneMapping=Ni,!0},this.hasRenderPass=function(){return _},this.end=function(w){w.toneMapping=g,m=!0;let v=performance.now(),y=(v-T)/1e3;T=v;let C=a,I=o;for(let U=0;U<M.length;U++){let G=M[U];G.enabled!==!1&&(G.render(w,I,C,y),G.needsSwap!==!1&&(C=I,I=I===o?l:o))}if(p!==w.outputColorSpace||x!==w.toneMapping){p=w.outputColorSpace,x=w.toneMapping,f.defines={},Ct.getTransfer(p)===Ft&&(f.defines.SRGB_TRANSFER="");let U=nb[x];U&&(f.defines[U]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=C.texture,w.setRenderTarget(b),w.render(u,d),b=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}var Ep=new En,Cp=new vi(1,1),Rp=new Na(1),Ip=new Ia,Pp=new Vl,zp=new Da,ap=[],op=[],lp=new Float32Array(16),cp=new Float32Array(9),hp=new Float32Array(4);function jr(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=ap[i];if(r===void 0&&(r=new Float32Array(i),ap[i]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,s[a].toArray(r,o)}return r}function bn(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function yn(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function Qc(s,e){let t=op[e];t===void 0&&(t=new Int32Array(e),op[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function sb(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function rb(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(bn(t,e))return;s.uniform2fv(this.addr,e),yn(t,e)}}function ab(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(bn(t,e))return;s.uniform3fv(this.addr,e),yn(t,e)}}function ob(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(bn(t,e))return;s.uniform4fv(this.addr,e),yn(t,e)}}function lb(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(bn(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),yn(t,e)}else{if(bn(t,n))return;hp.set(n),s.uniformMatrix2fv(this.addr,!1,hp),yn(t,n)}}function cb(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(bn(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),yn(t,e)}else{if(bn(t,n))return;cp.set(n),s.uniformMatrix3fv(this.addr,!1,cp),yn(t,n)}}function hb(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(bn(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),yn(t,e)}else{if(bn(t,n))return;lp.set(n),s.uniformMatrix4fv(this.addr,!1,lp),yn(t,n)}}function ub(s,e){let t=this.cache;e=Number(e),t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function db(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(bn(t,e))return;s.uniform2iv(this.addr,e),yn(t,e)}}function fb(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(bn(t,e))return;s.uniform3iv(this.addr,e),yn(t,e)}}function pb(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(bn(t,e))return;s.uniform4iv(this.addr,e),yn(t,e)}}function mb(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function gb(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(bn(t,e))return;s.uniform2uiv(this.addr,e),yn(t,e)}}function xb(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(bn(t,e))return;s.uniform3uiv(this.addr,e),yn(t,e)}}function vb(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(bn(t,e))return;s.uniform4uiv(this.addr,e),yn(t,e)}}function eh(s){return s.version===0&&(s.compareFunction=Ru,s.needsUpdate=!0),s}function bb(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=eh(Cp):r=Ep,t.setTexture2D(e||r,i)}function yb(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Pp,i)}function _b(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=eh(Rp):r=zp,t.setTextureCube(e||r,i)}function Mb(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Ip,i)}function Sb(s){switch(s){case 5126:return sb;case 35664:return rb;case 35665:return ab;case 35666:return ob;case 35674:return lb;case 35675:return cb;case 35676:return hb;case 5124:case 35670:return ub;case 35667:case 35671:return db;case 35668:case 35672:return fb;case 35669:case 35673:return pb;case 5125:return mb;case 36294:return gb;case 36295:return xb;case 36296:return vb;case 35678:case 36198:case 36298:case 36306:case 35682:return bb;case 35679:case 36299:case 36307:return yb;case 35680:case 36300:case 36308:case 36293:return _b;case 36289:case 36303:case 36311:case 36292:return Mb}}function wb(s,e){s.uniform1fv(this.addr,e)}function Tb(s,e){let t=jr(e,this.size,2);s.uniform2fv(this.addr,t)}function Ab(s,e){let t=jr(e,this.size,3);s.uniform3fv(this.addr,t)}function Eb(s,e){let t=jr(e,this.size,4);s.uniform4fv(this.addr,t)}function Cb(s,e){let t=jr(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function Rb(s,e){let t=jr(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function Ib(s,e){let t=jr(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function Pb(s,e){s.uniform1iv(this.addr,e)}function zb(s,e){s.uniform2iv(this.addr,e)}function Lb(s,e){s.uniform3iv(this.addr,e)}function Db(s,e){s.uniform4iv(this.addr,e)}function Nb(s,e){s.uniform1uiv(this.addr,e)}function Ub(s,e){s.uniform2uiv(this.addr,e)}function Fb(s,e){s.uniform3uiv(this.addr,e)}function kb(s,e){s.uniform4uiv(this.addr,e)}function Ob(s,e,t){let n=this.cache,i=e.length,r=Qc(t,i);bn(n,r)||(s.uniform1iv(this.addr,r),yn(n,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=eh(Cp):a=Ep;for(let o=0;o!==i;++o)t.setTexture2D(e[o]||a,r[o])}function Bb(s,e,t){let n=this.cache,i=e.length,r=Qc(t,i);bn(n,r)||(s.uniform1iv(this.addr,r),yn(n,r));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||Pp,r[a])}function Gb(s,e,t){let n=this.cache,i=e.length,r=Qc(t,i);bn(n,r)||(s.uniform1iv(this.addr,r),yn(n,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=eh(Rp):a=zp;for(let o=0;o!==i;++o)t.setTextureCube(e[o]||a,r[o])}function Vb(s,e,t){let n=this.cache,i=e.length,r=Qc(t,i);bn(n,r)||(s.uniform1iv(this.addr,r),yn(n,r));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||Ip,r[a])}function Hb(s){switch(s){case 5126:return wb;case 35664:return Tb;case 35665:return Ab;case 35666:return Eb;case 35674:return Cb;case 35675:return Rb;case 35676:return Ib;case 5124:case 35670:return Pb;case 35667:case 35671:return zb;case 35668:case 35672:return Lb;case 35669:case 35673:return Db;case 5125:return Nb;case 36294:return Ub;case 36295:return Fb;case 36296:return kb;case 35678:case 36198:case 36298:case 36306:case 35682:return Ob;case 35679:case 36299:case 36307:return Bb;case 35680:case 36300:case 36308:case 36293:return Gb;case 36289:case 36303:case 36311:case 36292:return Vb}}var Hu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Sb(t.type)}},Wu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Hb(t.type)}},Xu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let o=i[r];o.setValue(e,t[o.id],n)}}},Bu=/(\w+)(\])?(\[|\.)?/g;function up(s,e){s.seq.push(e),s.map[e.id]=e}function Wb(s,e,t){let n=s.name,i=n.length;for(Bu.lastIndex=0;;){let r=Bu.exec(n),a=Bu.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){up(t,c===void 0?new Hu(o,s,e):new Wu(o,s,e));break}else{let f=t.map[o];f===void 0&&(f=new Xu(o),up(t,f)),t=f}}}var Zr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);Wb(o,l,this)}let i=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?i.push(a):r.push(a);i.length>0&&(this.seq=i.concat(r))}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let a=e[i];a.id in t&&n.push(a)}return n}};function dp(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var Xb=37297,qb=0;function $b(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=i;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var fp=new mt;function Yb(s){Ct._getMatrix(fp,Ct.workingColorSpace,s);let e=`mat3( ${fp.elements.map(t=>t.toFixed(4))} )`;switch(Ct.getTransfer(s)){case Ea:return[e,"LinearTransferOETF"];case Ft:return[e,"sRGBTransferOETF"];default:return ct("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function pp(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+$b(s.getShaderSource(e),o)}else return r}function Zb(s,e){let t=Yb(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Jb={[io]:"Linear",[so]:"Reinhard",[ro]:"Cineon",[tr]:"ACESFilmic",[oo]:"AgX",[lo]:"Neutral",[ao]:"Custom"};function Kb(s,e){let t=Jb[e];return t===void 0?(ct("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Zc=new F;function jb(){Ct.getLuminanceCoefficients(Zc);let s=Zc.x.toFixed(4),e=Zc.y.toFixed(4),t=Zc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Qb(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Mo).join(`
`)}function ey(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function ty(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:s.getAttribLocation(e,a),locationSize:o}}return t}function Mo(s){return s!==""}function mp(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function gp(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var ny=/^[ \t]*#include +<([\w\d./]+)>/gm;function qu(s){return s.replace(ny,iy)}function iy(s,e){let t=wt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return qu(t)}var sy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function xp(s){return s.replace(sy,ry)}function ry(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function vp(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}var ay={[Qs]:"SHADOWMAP_TYPE_PCF",[Xr]:"SHADOWMAP_TYPE_VSM"};function oy(s){return ay[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var ly={[Es]:"ENVMAP_MODE_REFRACTION"};function cy(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":ly[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var hy={[cc]:"ENVMAP_BLENDING_MULTIPLY",[Lf]:"ENVMAP_BLENDING_MIX",[Df]:"ENVMAP_BLENDING_ADD"};function uy(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":hy[s.combine]||"ENVMAP_BLENDING_NONE"}function dy(s,e,t,n){let i=s.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=oy(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=cy(t),f=uy(t),u=Qb(t),d=ey(r),p=i.createProgram(),x,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Mo).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Mo).join(`
`),m.length>0&&(m+=`
`)):(x=[vp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Mo).join(`
`),m=[vp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ni?"#define TONE_MAPPING":"",t.toneMapping!==Ni?wt.tonemapping_pars_fragment:"",t.toneMapping!==Ni?Kb("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",wt.colorspace_pars_fragment,Zb("linearToOutputTexel",t.outputColorSpace),jb(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Mo).join(`
`)),a=qu(a),a=mp(a,t),a=gp(a,t),o=qu(o),o=mp(o,t),o=gp(o,t),a=xp(a),o=xp(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",t.glslVersion===Pu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Pu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let b=g+x+a,M=g+m+o,_=dp(i,i.VERTEX_SHADER,b),T=dp(i,i.FRAGMENT_SHADER,M);i.attachShader(p,_),i.attachShader(p,T),t.index0AttributeName!==void 0?i.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&i.bindAttribLocation(p,0,"position"),i.linkProgram(p);function w(I){if(s.debug.checkShaderErrors){let U=i.getProgramInfoLog(p)||"",G=i.getShaderInfoLog(_)||"",k=i.getShaderInfoLog(T)||"",X=U.trim(),$=G.trim(),A=k.trim(),S=!0,L=!0;if(i.getProgramParameter(p,i.LINK_STATUS)===!1)if(S=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,p,_,T);else{let D=pp(i,_,"vertex"),W=pp(i,T,"fragment");lt("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(p,i.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+X+`
`+D+`
`+W)}else X!==""?ct("WebGLProgram: Program Info Log:",X):($===""||A==="")&&(L=!1);L&&(I.diagnostics={runnable:S,programLog:X,vertexShader:{log:$,prefix:x},fragmentShader:{log:A,prefix:m}})}i.deleteShader(_),i.deleteShader(T),v=new Zr(i,p),y=ty(i,p)}let v;this.getUniforms=function(){return v===void 0&&w(this),v};let y;this.getAttributes=function(){return y===void 0&&w(this),y};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=i.getProgramParameter(p,Xb)),C},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=qb++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=_,this.fragmentShader=T,this}var fy=0,$u=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let i=this._getShaderCacheForMaterial(e);return i.has(t)===!1&&(i.add(t),t.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Yu(e),t.set(e,n)),n}},Yu=class{constructor(e){this.id=fy++,this.code=e,this.usedTimes=0}};function py(s){return s===Cs||s===xo||s===vo}function my(s,e,t,n,i,r){let a=new Pa,o=new $u,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(v){return l.add(v),v===0?"uv":`uv${v}`}function p(v,y,C,I,U,G){let k=I.fog,X=U.geometry,$=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?I.environment:null,A=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,S=e.get(v.envMap||$,A),L=u[v.type],D=n.precision;v.precision!==null&&(D=n.getMaxPrecision(v.precision),D!==v.precision&&ct("WebGLProgram.getParameters:",v.precision,"not supported, using",D,"instead."));let W=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,j=W!==void 0?W.length:0,te=0;X.morphAttributes.position!==void 0&&(te=1),X.morphAttributes.normal!==void 0&&(te=2),X.morphAttributes.color!==void 0&&(te=3);let _e,Y,pe,O;if(L){let Be=Oi[L];_e=Be.vertexShader,Y=Be.fragmentShader}else{_e=v.vertexShader,Y=v.fragmentShader;let Be=o.getVertexShaderStage(v),vt=o.getFragmentShaderStage(v);o.update(v,Be,vt),pe=Be.id,O=vt.id}let Z=s.getRenderTarget(),J=s.state.buffers.depth.getReversed(),ie=U.isInstancedMesh===!0,ce=U.isBatchedMesh===!0,ue=!!v.map,ye=!!v.matcap,Re=!!S,se=Re&&S.isPMREMTexture===!0,Me=!!v.aoMap,we=!!v.lightMap,Ae=!!v.bumpMap&&v.wireframe===!1,Ce=!!v.normalMap,tt=!!v.displacementMap,qe=!!v.emissiveMap,pt=!!v.metalnessMap,yt=!!v.roughnessMap,je=v.anisotropy>0,V=v.clearcoat>0,Gt=v.diffuseRoughness>0,gt=v.dispersion>0,St=v.retroreflectivity>0,Te=v.iridescence>0,Vt=v.sheen>0,nt=v.transmission>0,ut=je&&!!v.anisotropyMap,z=V&&!!v.clearcoatMap,E=V&&!!v.clearcoatNormalMap,K=V&&!!v.clearcoatRoughnessMap,xe=Gt&&!!v.diffuseRoughnessMap,he=Te&&!!v.iridescenceMap,Ie=Te&&!!v.iridescenceThicknessMap,ze=Vt&&!!v.sheenColorMap,oe=Vt&&!!v.sheenRoughnessMap,ae=!!v.specularMap,Pe=!!v.specularColorMap,Ge=!!v.specularIntensityMap,B=nt&&!!v.transmissionMap,re=nt&&!!v.thicknessMap,ve=!!v.gradientMap,Se=!!v.alphaMap,De=v.alphaTest>0,Oe=!!v.alphaHash,at=!!v.extensions,be=Ni;v.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(be=s.toneMapping);let xt=se?S.isCompressedCubeTexture?S.image[0].mipmaps:S.mipmaps:null,Je={shaderID:L,shaderType:v.type,shaderName:v.name,vertexShader:_e,fragmentShader:Y,defines:v.defines,customVertexShaderID:pe,customFragmentShaderID:O,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:D,batching:ce,batchingColor:ce&&U._colorsTexture!==null,instancing:ie,instancingColor:ie&&U.instanceColor!==null,instancingMorph:ie&&U.morphTexture!==null,outputColorSpace:Z===null?s.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:Ct.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:ue,matcap:ye,envMap:Re,envMapMode:Re&&S.mapping,envMapPMREM:se,envMapMaxLod:se?xt.length-1:null,envMapSize:se?xt[0].width:null,aoMap:Me,lightMap:we,bumpMap:Ae,normalMap:Ce,displacementMap:tt,emissiveMap:qe,normalMapObjectSpace:Ce&&v.normalMapType===Ff,normalMapTangentSpace:Ce&&v.normalMapType===bo,packedNormalMap:Ce&&v.normalMapType===bo&&py(v.normalMap.format),metalnessMap:pt,roughnessMap:yt,anisotropy:je,anisotropyMap:ut,clearcoat:V,clearcoatMap:z,clearcoatNormalMap:E,clearcoatRoughnessMap:K,diffuseRoughness:Gt,diffuseRoughnessMap:xe,dispersion:gt,retroreflection:St,iridescence:Te,iridescenceMap:he,iridescenceThicknessMap:Ie,sheen:Vt,sheenColorMap:ze,sheenRoughnessMap:oe,specularMap:ae,specularColorMap:Pe,specularIntensityMap:Ge,transmission:nt,transmissionMap:B,thicknessMap:re,gradientMap:ve,opaque:v.transparent===!1&&v.blending===qr&&v.alphaToCoverage===!1,alphaMap:Se,alphaTest:De,alphaHash:Oe,combine:v.combine,mapUv:ue&&d(v.map.channel),aoMapUv:Me&&d(v.aoMap.channel),lightMapUv:we&&d(v.lightMap.channel),bumpMapUv:Ae&&d(v.bumpMap.channel),normalMapUv:Ce&&d(v.normalMap.channel),displacementMapUv:tt&&d(v.displacementMap.channel),emissiveMapUv:qe&&d(v.emissiveMap.channel),metalnessMapUv:pt&&d(v.metalnessMap.channel),roughnessMapUv:yt&&d(v.roughnessMap.channel),anisotropyMapUv:ut&&d(v.anisotropyMap.channel),clearcoatMapUv:z&&d(v.clearcoatMap.channel),clearcoatNormalMapUv:E&&d(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:K&&d(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:xe&&d(v.diffuseRoughnessMap.channel),iridescenceMapUv:he&&d(v.iridescenceMap.channel),iridescenceThicknessMapUv:Ie&&d(v.iridescenceThicknessMap.channel),sheenColorMapUv:ze&&d(v.sheenColorMap.channel),sheenRoughnessMapUv:oe&&d(v.sheenRoughnessMap.channel),specularMapUv:ae&&d(v.specularMap.channel),specularColorMapUv:Pe&&d(v.specularColorMap.channel),specularIntensityMapUv:Ge&&d(v.specularIntensityMap.channel),transmissionMapUv:B&&d(v.transmissionMap.channel),thicknessMapUv:re&&d(v.thicknessMap.channel),alphaMapUv:Se&&d(v.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(Ce||je),vertexNormals:!!X.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!X.attributes.uv&&(ue||Se),fog:!!k,useFog:v.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||X.attributes.normal===void 0&&Ce===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:J,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:X.attributes.position!==void 0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:j,morphTextureStride:te,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbeGrids:G.filter(Be=>Be.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:s.shadowMap.enabled&&C.length>0,shadowMapType:s.shadowMap.type,toneMapping:be,decodeVideoTexture:ue&&v.map.isVideoTexture===!0&&Ct.getTransfer(v.map.colorSpace)===Ft,decodeVideoTextureEmissive:qe&&v.emissiveMap.isVideoTexture===!0&&Ct.getTransfer(v.emissiveMap.colorSpace)===Ft,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Yt,flipSided:v.side===vn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:at&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(at&&v.extensions.multiDraw===!0||ce)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Je.vertexUv1s=l.has(1),Je.vertexUv2s=l.has(2),Je.vertexUv3s=l.has(3),l.clear(),Je}function x(v){let y=[];if(v.shaderID?y.push(v.shaderID):(y.push(v.customVertexShaderID),y.push(v.customFragmentShaderID)),v.defines!==void 0)for(let C in v.defines)y.push(C),y.push(v.defines[C]);return v.isRawShaderMaterial===!1&&(m(y,v),g(y,v)),y.push(v.customProgramCacheKey),y.join()}function m(v,y){v.push(y.precision),v.push(y.outputColorSpace),v.push(y.envMapMode),v.push(y.envMapPMREM),v.push(y.envMapMaxLod),v.push(y.envMapSize),v.push(y.mapUv),v.push(y.alphaMapUv),v.push(y.lightMapUv),v.push(y.aoMapUv),v.push(y.bumpMapUv),v.push(y.normalMapUv),v.push(y.displacementMapUv),v.push(y.emissiveMapUv),v.push(y.metalnessMapUv),v.push(y.roughnessMapUv),v.push(y.anisotropyMapUv),v.push(y.clearcoatMapUv),v.push(y.clearcoatNormalMapUv),v.push(y.clearcoatRoughnessMapUv),v.push(y.diffuseRoughnessMapUv),v.push(y.iridescenceMapUv),v.push(y.iridescenceThicknessMapUv),v.push(y.sheenColorMapUv),v.push(y.sheenRoughnessMapUv),v.push(y.specularMapUv),v.push(y.specularColorMapUv),v.push(y.specularIntensityMapUv),v.push(y.transmissionMapUv),v.push(y.thicknessMapUv),v.push(y.combine),v.push(y.fogExp2),v.push(y.sizeAttenuation),v.push(y.morphTargetsCount),v.push(y.numSunLights),v.push(y.numDirLights),v.push(y.numPointLights),v.push(y.numSpotLights),v.push(y.numSpotLightMaps),v.push(y.numHemiLights),v.push(y.numRectAreaLights),v.push(y.numSunLightShadows),v.push(y.numDirLightShadows),v.push(y.numPointLightShadows),v.push(y.numSpotLightShadows),v.push(y.numSpotLightShadowsWithMaps),v.push(y.numLightProbeGrids),v.push(y.shadowMapType),v.push(y.toneMapping),v.push(y.numClippingPlanes),v.push(y.numClipIntersection),v.push(y.depthPacking)}function g(v,y){a.disableAll(),y.instancing&&a.enable(0),y.instancingColor&&a.enable(1),y.instancingMorph&&a.enable(2),y.matcap&&a.enable(3),y.envMap&&a.enable(4),y.normalMapObjectSpace&&a.enable(5),y.normalMapTangentSpace&&a.enable(6),y.clearcoat&&a.enable(7),y.iridescence&&a.enable(8),y.alphaTest&&a.enable(9),y.vertexColors&&a.enable(10),y.vertexAlphas&&a.enable(11),y.vertexUv1s&&a.enable(12),y.vertexUv2s&&a.enable(13),y.vertexUv3s&&a.enable(14),y.vertexTangents&&a.enable(15),y.anisotropy&&a.enable(16),y.alphaHash&&a.enable(17),y.batching&&a.enable(18),y.dispersion&&a.enable(19),y.retroreflection&&a.enable(24),y.diffuseRoughness&&a.enable(25),y.batchingColor&&a.enable(20),y.gradientMap&&a.enable(21),y.packedNormalMap&&a.enable(22),y.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),y.numLightProbeGrids>0&&a.enable(22),y.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function b(v){let y=u[v.type],C;if(y){let I=Oi[y];C=os.clone(I.uniforms)}else C=v.uniforms;return C}function M(v,y){let C=h.get(y);return C!==void 0?++C.usedTimes:(C=new dy(s,y,v,i),c.push(C),h.set(y,C)),C}function _(v){if(--v.usedTimes===0){let y=c.indexOf(v);c[y]=c[c.length-1],c.pop(),h.delete(v.cacheKey),v.destroy()}}function T(v){o.remove(v)}function w(){o.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:b,acquireProgram:M,releaseProgram:_,releaseShaderCache:T,programs:c,dispose:w}}function gy(){let s=new WeakMap;function e(a){return s.has(a)}function t(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function xy(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.materialVariant!==e.materialVariant?s.materialVariant-e.materialVariant:s.z!==e.z?s.z-e.z:s.id-e.id}function bp(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function yp(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function a(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function o(u,d,p,x,m,g){let b=s[e];return b===void 0?(b={id:u.id,object:u,geometry:d,material:p,materialVariant:a(u),groupOrder:x,renderOrder:u.renderOrder,z:m,group:g},s[e]=b):(b.id=u.id,b.object=u,b.geometry=d,b.material=p,b.materialVariant=a(u),b.groupOrder=x,b.renderOrder=u.renderOrder,b.z=m,b.group=g),e++,b}function l(u,d,p,x,m,g,b){b.reversedDepth===!0&&(m=-m);let M=o(u,d,p,x,m,g);p.transmission>0?n.push(M):p.transparent===!0?i.push(M):t.push(M)}function c(u,d,p,x,m,g){let b=o(u,d,p,x,m,g);p.transmission>0?n.unshift(b):p.transparent===!0?i.unshift(b):t.unshift(b)}function h(u,d){t.length>1&&t.sort(u||xy),n.length>1&&n.sort(d||bp),i.length>1&&i.sort(d||bp)}function f(){for(let u=e,d=s.length;u<d;u++){let p=s[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:l,unshift:c,finish:f,sort:h}}function vy(){let s=new WeakMap;function e(n,i){let r=s.get(n),a;return r===void 0?(a=new yp,s.set(n,[a])):i>=r.length?(a=new yp,r.push(a)):a=r[i],a}function t(){s=new WeakMap}return{get:e,dispose:t}}function by(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new F,color:new Le};break;case"SpotLight":t={position:new F,direction:new F,color:new Le,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new Le,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new Le,groundColor:new Le};break;case"RectAreaLight":t={color:new Le,position:new F,halfWidth:new F,halfHeight:new F};break}return s[e.id]=t,t}}}function yy(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var _y=0;function My(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function Sy(s){let e=new by,t=yy(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new F,r=new Mt,a=new Mt;function o(c){let h=0,f=0,u=0,d=0,p=0,x=0,m=0,g=0,b=0,M=0,_=0,T=0,w=0,v=0,y=0,C=0;c.sort(My);for(let U=0,G=c.length;U<G;U++){let k=c[U],X=k.color,$=k.intensity,A=k.distance,S=null;if(k.shadow&&k.shadow.map&&(k.shadow.map.texture.format===Cs?S=k.shadow.map.texture:S=k.shadow.map.depthTexture||k.shadow.map.texture),k.isAmbientLight)h+=X.r*$,f+=X.g*$,u+=X.b*$;else if(k.isSunLight){let L=e.get(k);if(L.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){let D=k.shadow,W=t.get(k);W.shadowIntensity=D.intensity,W.shadowBias=D.bias,W.shadowNormalBias=D.normalBias,W.shadowRadius=D.radius,W.shadowMapSize.copy(D.mapSize).multiply(D.getFrameExtents()),n.sunShadow[p]=W,n.sunShadowMap[p]=S;let j=D.getViewportCount();for(let te=0;te<j;te++)n.sunShadowMatrix[x+te]=D.getMatrix(te),n.sunShadowCascade[x+te]=D._cascadeData[te];x+=j,p++}n.sun[d]=L,d++}else if(k.isDirectionalLight){let L=e.get(k);if(L.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){let D=k.shadow,W=t.get(k);W.shadowIntensity=D.intensity,W.shadowBias=D.bias,W.shadowNormalBias=D.normalBias,W.shadowRadius=D.radius,W.shadowMapSize=D.mapSize,n.directionalShadow[m]=W,n.directionalShadowMap[m]=S,n.directionalShadowMatrix[m]=k.shadow.matrix,T++}n.directional[m]=L,m++}else if(k.isSpotLight){let L=e.get(k);L.position.setFromMatrixPosition(k.matrixWorld),L.color.copy(X).multiplyScalar($),L.distance=A,L.coneCos=Math.cos(k.angle),L.penumbraCos=Math.cos(k.angle*(1-k.penumbra)),L.decay=k.decay,n.spot[b]=L;let D=k.shadow;if(k.map&&(n.spotLightMap[y]=k.map,y++,D.updateMatrices(k),k.castShadow&&C++),n.spotLightMatrix[b]=D.matrix,k.castShadow){let W=t.get(k);W.shadowIntensity=D.intensity,W.shadowBias=D.bias,W.shadowNormalBias=D.normalBias,W.shadowRadius=D.radius,W.shadowMapSize=D.mapSize,n.spotShadow[b]=W,n.spotShadowMap[b]=S,v++}b++}else if(k.isRectAreaLight){let L=e.get(k);L.color.copy(X).multiplyScalar($),L.halfWidth.set(k.width*.5,0,0),L.halfHeight.set(0,k.height*.5,0),n.rectArea[M]=L,M++}else if(k.isPointLight){let L=e.get(k);if(L.color.copy(k.color).multiplyScalar(k.intensity),L.distance=k.distance,L.decay=k.decay,k.castShadow){let D=k.shadow,W=t.get(k);W.shadowIntensity=D.intensity,W.shadowBias=D.bias,W.shadowNormalBias=D.normalBias,W.shadowRadius=D.radius,W.shadowMapSize=D.mapSize,W.shadowCameraNear=D.camera.near,W.shadowCameraFar=D.camera.far,n.pointShadow[g]=W,n.pointShadowMap[g]=S,n.pointShadowMatrix[g]=k.shadow.matrix,w++}n.point[g]=L,g++}else if(k.isHemisphereLight){let L=e.get(k);L.skyColor.copy(k.color).multiplyScalar($),L.groundColor.copy(k.groundColor).multiplyScalar($),n.hemi[_]=L,_++}}M>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ve.LTC_FLOAT_1,n.rectAreaLTC2=Ve.LTC_FLOAT_2):(n.rectAreaLTC1=Ve.LTC_HALF_1,n.rectAreaLTC2=Ve.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let I=n.hash;(I.sunLength!==d||I.directionalLength!==m||I.pointLength!==g||I.spotLength!==b||I.rectAreaLength!==M||I.hemiLength!==_||I.numSunShadows!==p||I.numDirectionalShadows!==T||I.numPointShadows!==w||I.numSpotShadows!==v||I.numSpotMaps!==y)&&(n.sun.length=d,n.directional.length=m,n.spot.length=b,n.rectArea.length=M,n.point.length=g,n.hemi.length=_,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+y-C,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=C,I.sunLength=d,I.directionalLength=m,I.pointLength=g,I.spotLength=b,I.rectAreaLength=M,I.hemiLength=_,I.numSunShadows=p,I.numDirectionalShadows=T,I.numPointShadows=w,I.numSpotShadows=v,I.numSpotMaps=y,n.version=_y++)}function l(c,h){let f=0,u=0,d=0,p=0,x=0,m=0,g=h.matrixWorldInverse;for(let b=0,M=c.length;b<M;b++){let _=c[b];if(_.isSunLight){let T=n.sun[f];T.direction.setFromMatrixPosition(_.matrixWorld),T.direction.transformDirection(g),f++}else if(_.isDirectionalLight){let T=n.directional[u];T.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),T.direction.sub(i),T.direction.transformDirection(g),u++}else if(_.isSpotLight){let T=n.spot[p];T.position.setFromMatrixPosition(_.matrixWorld),T.position.applyMatrix4(g),T.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),T.direction.sub(i),T.direction.transformDirection(g),p++}else if(_.isRectAreaLight){let T=n.rectArea[x];T.position.setFromMatrixPosition(_.matrixWorld),T.position.applyMatrix4(g),a.identity(),r.copy(_.matrixWorld),r.premultiply(g),a.extractRotation(r),T.halfWidth.set(_.width*.5,0,0),T.halfHeight.set(0,_.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),x++}else if(_.isPointLight){let T=n.point[d];T.position.setFromMatrixPosition(_.matrixWorld),T.position.applyMatrix4(g),d++}else if(_.isHemisphereLight){let T=n.hemi[m];T.direction.setFromMatrixPosition(_.matrixWorld),T.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:n}}function _p(s){let e=new Sy(s),t=[],n=[],i=[];function r(f){h.camera=f,t.length=0,n.length=0,i.length=0}function a(f){f.isLightProbeGrid?i.push(f):t.push(f)}function o(f){n.push(f)}function l(){e.setup(t),i.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){e.setupView(t,f)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function wy(s){let e=new WeakMap;function t(i,r=0){let a=e.get(i),o;return a===void 0?(o=new _p(s),e.set(i,[o])):r>=a.length?(o=new _p(s),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var Ty=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ay=`uniform sampler2D shadow_pass;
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
}`,Ey=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],Cy=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],Mp=new Mt,_o=new F,Gu=new F;function Ry(s,e,t){let n=new _s,i=new de,r=new de,a=new Bt,o=new Jl,l=new Kl,c={},h=t.maxTextureSize,f={[As]:vn,[vn]:As,[Yt]:Yt},u=new on({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new de},radius:{value:4}},vertexShader:Ty,fragmentShader:Ay}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let p=new Wt;p.setAttribute("position",new $t(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ke(p,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Qs;let g=this.type;this.render=function(w,v,y){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;this.type===pf&&(ct("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Qs);let C=s.getRenderTarget(),I=s.getActiveCubeFace(),U=s.getActiveMipmapLevel(),G=s.state;G.setBlending(is),G.buffers.depth.getReversed()===!0?G.buffers.color.setClear(0,0,0,0):G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);let k=g!==this.type;k&&v.traverse(function(X){X.material&&(Array.isArray(X.material)?X.material.forEach($=>$.needsUpdate=!0):X.material.needsUpdate=!0)});for(let X=0,$=w.length;X<$;X++){let A=w[X],S=A.shadow;if(S===void 0){ct("WebGLShadowMap:",A,"has no shadow.");continue}if(S.autoUpdate===!1&&S.needsUpdate===!1)continue;i.copy(S.mapSize);let L=S.getFrameExtents();i.multiply(L),r.copy(S.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/L.x),i.x=r.x*L.x,S.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/L.y),i.y=r.y*L.y,S.mapSize.y=r.y));let D=s.state.buffers.depth.getReversed();if(S.camera._reversedDepth=D,S.map===null||k===!0){if(S.map!==null&&(S.map.depthTexture!==null&&(S.map.depthTexture.dispose(),S.map.depthTexture=null),S.map.dispose()),this.type===Xr){if(A.isPointLight){ct("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}S.map=new an(i.x,i.y,{format:Cs,type:mn,minFilter:An,magFilter:An,generateMipmaps:!1}),S.map.texture.name=A.name+".shadowMap",S.map.depthTexture=new vi(i.x,i.y,Cn),S.map.depthTexture.name=A.name+".shadowMapDepth",S.map.depthTexture.format=Ii,S.map.depthTexture.compareFunction=null,S.map.depthTexture.minFilter=tn,S.map.depthTexture.magFilter=tn}else A.isPointLight?(S.map=new So(i.x),S.map.depthTexture=new Na(i.x,bi)):(S.map=new an(i.x,i.y),S.map.depthTexture=new vi(i.x,i.y,bi)),S.map.depthTexture.name=A.name+".shadowMap",S.map.depthTexture.format=Ii,this.type===Qs?(S.map.depthTexture.compareFunction=D?Cu:Eu,S.map.depthTexture.minFilter=An,S.map.depthTexture.magFilter=An):(S.map.depthTexture.compareFunction=null,S.map.depthTexture.minFilter=tn,S.map.depthTexture.magFilter=tn);S.camera.updateProjectionMatrix()}S.map.isWebGLCubeRenderTarget!==!0&&(S.map.width!==i.x||S.map.height!==i.y)&&S.map.setSize(i.x,i.y);let W=S.map.isWebGLCubeRenderTarget?6:S.getViewportCount();A.isPointLight!==!0&&S.updateMatrices(A,y);let j=(S.camera.layers.mask&4294967294)!==0?S.camera.layers:y.layers;for(let te=0;te<W;te++){let _e=S.getCamera(te);if(A.isPointLight){let Y=S.camera,pe=S.matrix,O=A.distance||Y.far;O!==Y.far&&(Y.far=O,Y.updateProjectionMatrix()),_o.setFromMatrixPosition(A.matrixWorld),Y.position.copy(_o),Gu.copy(Y.position),Gu.add(Ey[te]),Y.up.copy(Cy[te]),Y.lookAt(Gu),Y.updateMatrixWorld(),pe.makeTranslation(-_o.x,-_o.y,-_o.z),Mp.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),S._frustum.setFromProjectionMatrix(Mp,Y.coordinateSystem,Y.reversedDepth)}if(S.map.isWebGLCubeRenderTarget)s.setRenderTarget(S.map,te),s.clear();else{te===0&&(s.setRenderTarget(S.map),s.clear());let Y=S.getViewport(te);a.set(r.x*Y.x,r.y*Y.y,r.x*Y.z,r.y*Y.w),G.viewport(a)}n=S.getFrustum(te),_(v,y,_e,A,j,this.type)}S.isPointLightShadow!==!0&&this.type===Xr&&b(S,y),S.needsUpdate=!1}g=this.type,m.needsUpdate=!1,s.setRenderTarget(C,I,U)};function b(w,v){let y=e.update(x);u.defines.VSM_SAMPLES!==w.blurSamples&&(u.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null?w.mapPass=new an(i.x,i.y,{format:Cs,type:mn}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),u.uniforms.shadow_pass.value=w.map.depthTexture,u.uniforms.resolution.value.set(w.map.width,w.map.height),u.uniforms.radius.value=w.radius,s.setRenderTarget(w.mapPass),s.clear(),s.renderBufferDirect(v,null,y,u,x,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,s.setRenderTarget(w.map),s.clear(),s.renderBufferDirect(v,null,y,d,x,null)}function M(w,v,y,C){let I=null,U=y.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(U!==void 0)I=U;else if(I=y.isPointLight===!0?l:o,s.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let G=I.uuid,k=v.uuid,X=c[G];X===void 0&&(X={},c[G]=X);let $=X[k];$===void 0&&($=I.clone(),X[k]=$,v.addEventListener("dispose",T)),I=$}if(I.visible=v.visible,I.wireframe=v.wireframe,C===Xr?I.side=v.shadowSide!==null?v.shadowSide:v.side:I.side=v.shadowSide!==null?v.shadowSide:f[v.side],I.alphaMap=v.alphaMap,I.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,I.map=v.map,I.clipShadows=v.clipShadows,I.clippingPlanes=v.clippingPlanes,I.clipIntersection=v.clipIntersection,I.displacementMap=v.displacementMap,I.displacementScale=v.displacementScale,I.displacementBias=v.displacementBias,I.wireframeLinewidth=v.wireframeLinewidth,I.linewidth=v.linewidth,y.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let G=s.properties.get(I);G.light=y}return I}function _(w,v,y,C,I,U){if(w.visible===!1)return;if(w.layers.test(I)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&U===Xr)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,w.matrixWorld);let X=e.update(w),$=w.material;if(Array.isArray($)){let A=X.groups;for(let S=0,L=A.length;S<L;S++){let D=A[S],W=$[D.materialIndex];if(W&&W.visible){let j=M(w,W,C,U);w.onBeforeShadow(s,w,v,y,X,j,D),s.renderBufferDirect(y,null,X,j,w,D),w.onAfterShadow(s,w,v,y,X,j,D)}}}else if($.visible){let A=M(w,$,C,U);w.onBeforeShadow(s,w,v,y,X,A,null),s.renderBufferDirect(y,null,X,A,w,null),w.onAfterShadow(s,w,v,y,X,A,null)}}let k=w.children;for(let X=0,$=k.length;X<$;X++)_(k[X],v,y,C,I,U)}function T(w){w.target.removeEventListener("dispose",T);for(let y in c){let C=c[y],I=w.target.uuid;I in C&&(C[I].dispose(),delete C[I])}}}function Iy(s,e){function t(){let B=!1,re=new Bt,ve=null,Se=new Bt(0,0,0,0);return{setMask:function(De){ve!==De&&!B&&(s.colorMask(De,De,De,De),ve=De)},setLocked:function(De){B=De},setClear:function(De,Oe,at,be,xt){xt===!0&&(De*=be,Oe*=be,at*=be),re.set(De,Oe,at,be),Se.equals(re)===!1&&(s.clearColor(De,Oe,at,be),Se.copy(re))},reset:function(){B=!1,ve=null,Se.set(-1,0,0,0)}}}function n(){let B=!1,re=!1,ve=null,Se=null,De=null;return{setReversed:function(Oe){if(re!==Oe){let at=e.get("EXT_clip_control");Oe?at.clipControlEXT(at.LOWER_LEFT_EXT,at.ZERO_TO_ONE_EXT):at.clipControlEXT(at.LOWER_LEFT_EXT,at.NEGATIVE_ONE_TO_ONE_EXT),re=Oe;let be=De;De=null,this.setClear(be)}},getReversed:function(){return re},setTest:function(Oe){Oe?J(s.DEPTH_TEST):ie(s.DEPTH_TEST)},setMask:function(Oe){ve!==Oe&&!B&&(s.depthMask(Oe),ve=Oe)},setFunc:function(Oe){if(re&&(Oe=$f[Oe]),Se!==Oe){switch(Oe){case Pl:s.depthFunc(s.NEVER);break;case zl:s.depthFunc(s.ALWAYS);break;case Ll:s.depthFunc(s.LESS);break;case Ir:s.depthFunc(s.LEQUAL);break;case Dl:s.depthFunc(s.EQUAL);break;case Nl:s.depthFunc(s.GEQUAL);break;case Ul:s.depthFunc(s.GREATER);break;case Fl:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Se=Oe}},setLocked:function(Oe){B=Oe},setClear:function(Oe){De!==Oe&&(De=Oe,re&&(Oe=1-Oe),s.clearDepth(Oe))},reset:function(){B=!1,ve=null,Se=null,De=null,re=!1}}}function i(){let B=!1,re=null,ve=null,Se=null,De=null,Oe=null,at=null,be=null,xt=null;return{setTest:function(Je){B||(Je?J(s.STENCIL_TEST):ie(s.STENCIL_TEST))},setMask:function(Je){re!==Je&&!B&&(s.stencilMask(Je),re=Je)},setFunc:function(Je,Be,vt){(ve!==Je||Se!==Be||De!==vt)&&(s.stencilFunc(Je,Be,vt),ve=Je,Se=Be,De=vt)},setOp:function(Je,Be,vt){(Oe!==Je||at!==Be||be!==vt)&&(s.stencilOp(Je,Be,vt),Oe=Je,at=Be,be=vt)},setLocked:function(Je){B=Je},setClear:function(Je){xt!==Je&&(s.clearStencil(Je),xt=Je)},reset:function(){B=!1,re=null,ve=null,Se=null,De=null,Oe=null,at=null,be=null,xt=null}}}let r=new t,a=new n,o=new i,l={},c=new WeakMap,h={},f={},u={},d=new WeakMap,p=[],x=null,m=!1,g=null,b=null,M=null,_=null,T=null,w=null,v=null,y=new Le(0,0,0),C=0,I=!1,U=null,G=null,k=null,X=null,$=null,A=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),S=!1,L=0,D=s.getParameter(s.VERSION);D.indexOf("WebGL")!==-1?(L=parseFloat(/^WebGL (\d)/.exec(D)[1]),S=L>=1):D.indexOf("OpenGL ES")!==-1&&(L=parseFloat(/^OpenGL ES (\d)/.exec(D)[1]),S=L>=2);let W=null,j={},te=s.getParameter(s.SCISSOR_BOX),_e=s.getParameter(s.VIEWPORT),Y=new Bt().fromArray(te),pe=new Bt().fromArray(_e);function O(B,re,ve,Se){let De=new Uint8Array(4),Oe=s.createTexture();s.bindTexture(B,Oe),s.texParameteri(B,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(B,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let at=0;at<ve;at++)B===s.TEXTURE_3D||B===s.TEXTURE_2D_ARRAY?s.texImage3D(re,0,s.RGBA,1,1,Se,0,s.RGBA,s.UNSIGNED_BYTE,De):s.texImage2D(re+at,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,De);return Oe}let Z={};Z[s.TEXTURE_2D]=O(s.TEXTURE_2D,s.TEXTURE_2D,1),Z[s.TEXTURE_CUBE_MAP]=O(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Z[s.TEXTURE_2D_ARRAY]=O(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Z[s.TEXTURE_3D]=O(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),J(s.DEPTH_TEST),a.setFunc(Ir),Ce(!1),tt(mu),J(s.CULL_FACE),we(is);function J(B){h[B]!==!0&&(s.enable(B),h[B]=!0)}function ie(B){h[B]!==!1&&(s.disable(B),h[B]=!1)}function ce(B,re){return B===s.FRAMEBUFFER?u[s.DRAW_FRAMEBUFFER]===re&&u[s.READ_FRAMEBUFFER]===re?!1:(s.bindFramebuffer(s.FRAMEBUFFER,re),u[s.DRAW_FRAMEBUFFER]=re,u[s.READ_FRAMEBUFFER]=re,!0):u[B]===re?!1:(s.bindFramebuffer(B,re),u[B]=re,!0)}function ue(B){return B===s.FRAMEBUFFER&&(B=s.DRAW_FRAMEBUFFER),u[B]||null}function ye(B,re){let ve=p,Se=!1;if(B){ve=d.get(re),ve===void 0&&(ve=[],d.set(re,ve));let De=B.textures;if(ve.length!==De.length||ve[0]!==s.COLOR_ATTACHMENT0){for(let Oe=0,at=De.length;Oe<at;Oe++)ve[Oe]=s.COLOR_ATTACHMENT0+Oe;ve.length=De.length,Se=!0}}else ve[0]!==s.BACK&&(ve[0]=s.BACK,Se=!0);Se&&s.drawBuffers(ve)}function Re(B){return x!==B?(s.useProgram(B),x=B,!0):!1}let se={[er]:s.FUNC_ADD,[gf]:s.FUNC_SUBTRACT,[xf]:s.FUNC_REVERSE_SUBTRACT};se[vf]=s.MIN,se[bf]=s.MAX;let Me={[yf]:s.ZERO,[_f]:s.ONE,[Mf]:s.SRC_COLOR,[vu]:s.SRC_ALPHA,[Cf]:s.SRC_ALPHA_SATURATE,[Af]:s.DST_COLOR,[wf]:s.DST_ALPHA,[Sf]:s.ONE_MINUS_SRC_COLOR,[bu]:s.ONE_MINUS_SRC_ALPHA,[Ef]:s.ONE_MINUS_DST_COLOR,[Tf]:s.ONE_MINUS_DST_ALPHA,[Rf]:s.CONSTANT_COLOR,[If]:s.ONE_MINUS_CONSTANT_COLOR,[Pf]:s.CONSTANT_ALPHA,[zf]:s.ONE_MINUS_CONSTANT_ALPHA};function we(B,re,ve,Se,De,Oe,at,be,xt,Je){if(B===is){m===!0&&(ie(s.BLEND),m=!1);return}if(m===!1&&(J(s.BLEND),m=!0),B!==mf){if(B!==g||Je!==I){if((b!==er||T!==er)&&(s.blendEquation(s.FUNC_ADD),b=er,T=er),Je)switch(B){case qr:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Xt:s.blendFunc(s.ONE,s.ONE);break;case gu:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case xu:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:lt("WebGLState: Invalid blending: ",B);break}else switch(B){case qr:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Xt:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case gu:lt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case xu:lt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:lt("WebGLState: Invalid blending: ",B);break}M=null,_=null,w=null,v=null,y.set(0,0,0),C=0,g=B,I=Je}return}De=De||re,Oe=Oe||ve,at=at||Se,(re!==b||De!==T)&&(s.blendEquationSeparate(se[re],se[De]),b=re,T=De),(ve!==M||Se!==_||Oe!==w||at!==v)&&(s.blendFuncSeparate(Me[ve],Me[Se],Me[Oe],Me[at]),M=ve,_=Se,w=Oe,v=at),(be.equals(y)===!1||xt!==C)&&(s.blendColor(be.r,be.g,be.b,xt),y.copy(be),C=xt),g=B,I=!1}function Ae(B,re){B.side===Yt?ie(s.CULL_FACE):J(s.CULL_FACE);let ve=B.side===vn;re&&(ve=!ve),Ce(ve),B.blending===qr&&B.transparent===!1?we(is):we(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),a.setFunc(B.depthFunc),a.setTest(B.depthTest),a.setMask(B.depthWrite),r.setMask(B.colorWrite);let Se=B.stencilWrite;o.setTest(Se),Se&&(o.setMask(B.stencilWriteMask),o.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),o.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),pt(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?J(s.SAMPLE_ALPHA_TO_COVERAGE):ie(s.SAMPLE_ALPHA_TO_COVERAGE)}function Ce(B){U!==B&&(B?s.frontFace(s.CW):s.frontFace(s.CCW),U=B)}function tt(B){B!==df?(J(s.CULL_FACE),B!==G&&(B===mu?s.cullFace(s.BACK):B===ff?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):ie(s.CULL_FACE),G=B}function qe(B){B!==k&&(S&&s.lineWidth(B),k=B)}function pt(B,re,ve){B?(J(s.POLYGON_OFFSET_FILL),(X!==re||$!==ve)&&(X=re,$=ve,a.getReversed()&&(re=-re,ve=-ve),s.polygonOffset(re,ve))):ie(s.POLYGON_OFFSET_FILL)}function yt(B){B?J(s.SCISSOR_TEST):ie(s.SCISSOR_TEST)}function je(B){B===void 0&&(B=s.TEXTURE0+A-1),W!==B&&(s.activeTexture(B),W=B)}function V(B,re,ve){ve===void 0&&(W===null?ve=s.TEXTURE0+A-1:ve=W);let Se=j[ve];Se===void 0&&(Se={type:void 0,texture:void 0},j[ve]=Se),(Se.type!==B||Se.texture!==re)&&(W!==ve&&(s.activeTexture(ve),W=ve),s.bindTexture(B,re||Z[B]),Se.type=B,Se.texture=re)}function Gt(){let B=j[W];B!==void 0&&B.type!==void 0&&(s.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function gt(){try{s.compressedTexImage2D(...arguments)}catch(B){lt("WebGLState:",B)}}function St(){try{s.compressedTexImage3D(...arguments)}catch(B){lt("WebGLState:",B)}}function Te(){try{s.texSubImage2D(...arguments)}catch(B){lt("WebGLState:",B)}}function Vt(){try{s.texSubImage3D(...arguments)}catch(B){lt("WebGLState:",B)}}function nt(){try{s.compressedTexSubImage2D(...arguments)}catch(B){lt("WebGLState:",B)}}function ut(){try{s.compressedTexSubImage3D(...arguments)}catch(B){lt("WebGLState:",B)}}function z(){try{s.texStorage2D(...arguments)}catch(B){lt("WebGLState:",B)}}function E(){try{s.texStorage3D(...arguments)}catch(B){lt("WebGLState:",B)}}function K(){try{s.texImage2D(...arguments)}catch(B){lt("WebGLState:",B)}}function xe(){try{s.texImage3D(...arguments)}catch(B){lt("WebGLState:",B)}}function he(B){return f[B]!==void 0?f[B]:s.getParameter(B)}function Ie(B,re){f[B]!==re&&(s.pixelStorei(B,re),f[B]=re)}function ze(B){Y.equals(B)===!1&&(s.scissor(B.x,B.y,B.z,B.w),Y.copy(B))}function oe(B){pe.equals(B)===!1&&(s.viewport(B.x,B.y,B.z,B.w),pe.copy(B))}function ae(B,re){let ve=c.get(re);ve===void 0&&(ve=new WeakMap,c.set(re,ve));let Se=ve.get(B);Se===void 0&&(Se=s.getUniformBlockIndex(re,B.name),s.uniformBlockBinding(re,Se,Se),ve.set(B,Se))}function Pe(B,re,ve){let De=c.get(re).get(B);l[De]!==ve&&(s.bindBufferBase(s.UNIFORM_BUFFER,De,ve),l[De]=ve)}function Ge(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},f={},W=null,j={},u={},l={},d=new WeakMap,p=[],x=null,m=!1,g=null,b=null,M=null,_=null,T=null,w=null,v=null,y=new Le(0,0,0),C=0,I=!1,U=null,G=null,k=null,X=null,$=null,Y.set(0,0,s.canvas.width,s.canvas.height),pe.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:J,disable:ie,bindFramebuffer:ce,getBoundFramebuffer:ue,drawBuffers:ye,useProgram:Re,setBlending:we,setMaterial:Ae,setFlipSided:Ce,setCullFace:tt,setLineWidth:qe,setPolygonOffset:pt,setScissorTest:yt,activeTexture:je,bindTexture:V,unbindTexture:Gt,compressedTexImage2D:gt,compressedTexImage3D:St,texImage2D:K,texImage3D:xe,pixelStorei:Ie,getParameter:he,updateUBOMapping:ae,uniformBlockBinding:Pe,texStorage2D:z,texStorage3D:E,texSubImage2D:Te,texSubImage3D:Vt,compressedTexSubImage2D:nt,compressedTexSubImage3D:ut,scissor:ze,viewport:oe,reset:Ge}}function Py(s,e,t,n,i,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new de,h=new WeakMap,f=new Set,u,d=new WeakMap,p=new Set,x=new FinalizationRegistry(z=>p.delete(z)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(z,E){return m?new OffscreenCanvas(z,E):Ca("canvas")}function b(z,E,K){let xe=1,he=ut(z);if((he.width>K||he.height>K)&&(xe=K/Math.max(he.width,he.height)),xe<1)if(typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&z instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&z instanceof ImageBitmap||typeof VideoFrame<"u"&&z instanceof VideoFrame){let Ie=Math.floor(xe*he.width),ze=Math.floor(xe*he.height);u===void 0&&(u=g(Ie,ze));let oe=E?g(Ie,ze):u;return oe.width=Ie,oe.height=ze,oe.getContext("2d").drawImage(z,0,0,Ie,ze),ct("WebGLRenderer: Texture has been resized from ("+he.width+"x"+he.height+") to ("+Ie+"x"+ze+")."),oe}else return"data"in z&&ct("WebGLRenderer: Image in DataTexture is too big ("+he.width+"x"+he.height+")."),z;return z}function M(z){return z.type===Cn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:z.generateMipmaps}function _(z){s.generateMipmap(z)}function T(z){return z.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:z.isWebGL3DRenderTarget?s.TEXTURE_3D:z.isWebGLArrayRenderTarget||z.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function w(z,E,K,xe,he,Ie=!1){if(z!==null){if(s[z]!==void 0)return s[z];ct("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+z+"'")}let ze;xe&&(ze=e.get("EXT_texture_norm16"),ze||ct("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let oe=E;if(E===s.RED&&(K===s.FLOAT&&(oe=s.R32F),K===s.HALF_FLOAT&&(oe=s.R16F),K===s.UNSIGNED_BYTE&&(oe=s.R8),K===s.UNSIGNED_SHORT&&ze&&(oe=ze.R16_EXT),K===s.SHORT&&ze&&(oe=ze.R16_SNORM_EXT)),E===s.RED_INTEGER&&(K===s.UNSIGNED_BYTE&&(oe=s.R8UI),K===s.UNSIGNED_SHORT&&(oe=s.R16UI),K===s.UNSIGNED_INT&&(oe=s.R32UI),K===s.BYTE&&(oe=s.R8I),K===s.SHORT&&(oe=s.R16I),K===s.INT&&(oe=s.R32I)),E===s.RG&&(K===s.FLOAT&&(oe=s.RG32F),K===s.HALF_FLOAT&&(oe=s.RG16F),K===s.UNSIGNED_BYTE&&(oe=s.RG8),K===s.UNSIGNED_SHORT&&ze&&(oe=ze.RG16_EXT),K===s.SHORT&&ze&&(oe=ze.RG16_SNORM_EXT)),E===s.RG_INTEGER&&(K===s.UNSIGNED_BYTE&&(oe=s.RG8UI),K===s.UNSIGNED_SHORT&&(oe=s.RG16UI),K===s.UNSIGNED_INT&&(oe=s.RG32UI),K===s.BYTE&&(oe=s.RG8I),K===s.SHORT&&(oe=s.RG16I),K===s.INT&&(oe=s.RG32I)),E===s.RGB_INTEGER&&(K===s.UNSIGNED_BYTE&&(oe=s.RGB8UI),K===s.UNSIGNED_SHORT&&(oe=s.RGB16UI),K===s.UNSIGNED_INT&&(oe=s.RGB32UI),K===s.BYTE&&(oe=s.RGB8I),K===s.SHORT&&(oe=s.RGB16I),K===s.INT&&(oe=s.RGB32I)),E===s.RGBA_INTEGER&&(K===s.UNSIGNED_BYTE&&(oe=s.RGBA8UI),K===s.UNSIGNED_SHORT&&(oe=s.RGBA16UI),K===s.UNSIGNED_INT&&(oe=s.RGBA32UI),K===s.BYTE&&(oe=s.RGBA8I),K===s.SHORT&&(oe=s.RGBA16I),K===s.INT&&(oe=s.RGBA32I)),E===s.RGB&&(K===s.UNSIGNED_SHORT&&ze&&(oe=ze.RGB16_EXT),K===s.SHORT&&ze&&(oe=ze.RGB16_SNORM_EXT),K===s.UNSIGNED_INT_5_9_9_9_REV&&(oe=s.RGB9_E5),K===s.UNSIGNED_INT_10F_11F_11F_REV&&(oe=s.R11F_G11F_B10F)),E===s.RGBA){let ae=Ie?Ea:Ct.getTransfer(he);K===s.FLOAT&&(oe=s.RGBA32F),K===s.HALF_FLOAT&&(oe=s.RGBA16F),K===s.UNSIGNED_BYTE&&(oe=ae===Ft?s.SRGB8_ALPHA8:s.RGBA8),K===s.UNSIGNED_SHORT&&ze&&(oe=ze.RGBA16_EXT),K===s.SHORT&&ze&&(oe=ze.RGBA16_SNORM_EXT),K===s.UNSIGNED_SHORT_4_4_4_4&&(oe=s.RGBA4),K===s.UNSIGNED_SHORT_5_5_5_1&&(oe=s.RGB5_A1)}return(oe===s.R16F||oe===s.R32F||oe===s.RG16F||oe===s.RG32F||oe===s.RGBA16F||oe===s.RGBA32F)&&e.get("EXT_color_buffer_float"),oe}function v(z,E){let K;return z?E===null||E===bi||E===nr?K=s.DEPTH24_STENCIL8:E===Cn?K=s.DEPTH32F_STENCIL8:E===$r&&(K=s.DEPTH24_STENCIL8,ct("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===bi||E===nr?K=s.DEPTH_COMPONENT24:E===Cn?K=s.DEPTH_COMPONENT32F:E===$r&&(K=s.DEPTH_COMPONENT16),K}function y(z,E){return M(z)===!0||z.isFramebufferTexture&&z.minFilter!==tn&&z.minFilter!==An?Math.log2(Math.max(E.width,E.height))+1:z.mipmaps.length>0?z.mipmaps.length:z.isCompressedTexture&&Array.isArray(z.image)?E.mipmaps.length:1}function C(z){let E=new WeakRef(z);n.get(z).__ref=E,p.add(E),x.register(z,E,E)}function I(z){let E=n.get(z).__ref;E!==void 0&&(p.delete(E),x.unregister(E))}function U(z){k(z.target)}function G(z){X(z.target)}function k(z){z.removeEventListener("dispose",U),I(z),A(z),z.isVideoTexture&&h.delete(z),z.isHTMLTexture&&f.delete(z)}function X(z){z.removeEventListener("dispose",G),I(z),L(z)}function $(){for(let z of p){let E=z.deref();E!==void 0&&(E.isRenderTarget===!0?X(E):k(E))}p.clear(),f.clear()}function A(z){let E=n.get(z);if(E.__webglInit===void 0)return;let K=z.source,xe=d.get(K);if(xe){let he=xe[E.__cacheKey];he.usedTimes--,he.usedTimes===0&&S(z),Object.keys(xe).length===0&&d.delete(K)}n.remove(z)}function S(z){let E=n.get(z);s.deleteTexture(E.__webglTexture);let K=z.source,xe=d.get(K);delete xe[E.__cacheKey],a.memory.textures--}function L(z){let E=n.get(z);E.__depthDisposeCallback&&E.__depthDisposeCallback();let K=z.depthTexture;if(K&&K.renderTarget===z&&k(K),z.isWebGLCubeRenderTarget)for(let he=0;he<6;he++){if(Array.isArray(E.__webglFramebuffer[he]))for(let Ie=0;Ie<E.__webglFramebuffer[he].length;Ie++)s.deleteFramebuffer(E.__webglFramebuffer[he][Ie]);else s.deleteFramebuffer(E.__webglFramebuffer[he]);E.__webglDepthbuffer&&s.deleteRenderbuffer(E.__webglDepthbuffer[he])}else{if(Array.isArray(E.__webglFramebuffer))for(let he=0;he<E.__webglFramebuffer.length;he++)s.deleteFramebuffer(E.__webglFramebuffer[he]);else s.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&s.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&s.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let he=0;he<E.__webglColorRenderbuffer.length;he++)E.__webglColorRenderbuffer[he]&&s.deleteRenderbuffer(E.__webglColorRenderbuffer[he]);E.__webglDepthRenderbuffer&&s.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let xe=z.textures;for(let he=0,Ie=xe.length;he<Ie;he++){let ze=n.get(xe[he]);ze.__webglTexture&&(s.deleteTexture(ze.__webglTexture),a.memory.textures--),n.remove(xe[he])}n.remove(z)}let D=0;function W(){D=0}function j(){return D}function te(z){D=z}function _e(){let z=D;return z>=i.maxTextures&&ct("WebGLTextures: Trying to use "+(z+1)+" texture units while this GPU supports only "+i.maxTextures),D+=1,z}function Y(z){let E=[];return E.push(z.wrapS),E.push(z.wrapT),E.push(z.wrapR||0),E.push(z.magFilter),E.push(z.minFilter),E.push(z.anisotropy),E.push(z.internalFormat),E.push(z.format),E.push(z.type),E.push(z.generateMipmaps),E.push(z.mipmapsAutoUpdate),E.push(z.premultiplyAlpha),E.push(z.flipY),E.push(z.unpackAlignment),E.push(z.colorSpace),E.join()}function pe(z,E){let K=n.get(z);if(z.isVideoTexture&&Vt(z),z.isRenderTargetTexture===!1&&z.isExternalTexture!==!0&&z.version>0&&K.__version!==z.version){let xe=z.image;if(xe===null)ct("WebGLRenderer: Texture marked for update but no image data found.");else if(xe.complete===!1)ct("WebGLRenderer: Texture marked for update but image is incomplete");else{we(K,z,E);return}}else z.isExternalTexture&&(K.__webglTexture=z.sourceTexture?z.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,K.__webglTexture,s.TEXTURE0+E)}function O(z,E){let K=n.get(z);if(z.isRenderTargetTexture===!1&&z.version>0&&K.__version!==z.version){we(K,z,E);return}else z.isExternalTexture&&(K.__webglTexture=z.sourceTexture?z.sourceTexture:null);t.bindTexture(s.TEXTURE_2D_ARRAY,K.__webglTexture,s.TEXTURE0+E)}function Z(z,E){let K=n.get(z);if(z.isRenderTargetTexture===!1&&z.version>0&&K.__version!==z.version){we(K,z,E);return}t.bindTexture(s.TEXTURE_3D,K.__webglTexture,s.TEXTURE0+E)}function J(z,E){let K=n.get(z);if(z.version>0&&K.__version!==z.version){Ae(K,z,E);return}t.bindTexture(s.TEXTURE_CUBE_MAP,K.__webglTexture,s.TEXTURE0+E)}let ie={[Ri]:s.REPEAT,[ri]:s.CLAMP_TO_EDGE,[kl]:s.MIRRORED_REPEAT},ce={[tn]:s.NEAREST,[hc]:s.NEAREST_MIPMAP_NEAREST,[uo]:s.NEAREST_MIPMAP_LINEAR,[An]:s.LINEAR,[Nf]:s.LINEAR_MIPMAP_NEAREST,[rs]:s.LINEAR_MIPMAP_LINEAR},ue={[Of]:s.NEVER,[Ru]:s.ALWAYS,[Bf]:s.LESS,[Eu]:s.LEQUAL,[Gf]:s.EQUAL,[Cu]:s.GEQUAL,[Vf]:s.GREATER,[Hf]:s.NOTEQUAL};function ye(z,E){let K=E.magFilter,xe=E.minFilter;if(E.type===Cn&&E.format!==Ii&&E.format!==Ui&&e.has("OES_texture_float_linear")===!1&&((K!==tn||xe!==tn&&xe!==hc)&&Ci("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),K=tn,xe=xe!==tn&&xe!==An&&E.mipmaps.length>0?hc:tn),s.texParameteri(z,s.TEXTURE_WRAP_S,ie[E.wrapS]),s.texParameteri(z,s.TEXTURE_WRAP_T,ie[E.wrapT]),(z===s.TEXTURE_3D||z===s.TEXTURE_2D_ARRAY)&&s.texParameteri(z,s.TEXTURE_WRAP_R,ie[E.wrapR]),s.texParameteri(z,s.TEXTURE_MAG_FILTER,ce[K]),s.texParameteri(z,s.TEXTURE_MIN_FILTER,ce[xe]),E.compareFunction&&(s.texParameteri(z,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(z,s.TEXTURE_COMPARE_FUNC,ue[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===tn||E.minFilter!==uo&&E.minFilter!==rs||E.type===Cn&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let he=e.get("EXT_texture_filter_anisotropic");s.texParameterf(z,he.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,i.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function Re(z,E){let K=!1;z.__webglInit===void 0&&(z.__webglInit=!0,E.addEventListener("dispose",U),C(E));let xe=E.source,he=d.get(xe);he===void 0&&(he={},d.set(xe,he));let Ie=Y(E);if(Ie!==z.__cacheKey){he[Ie]===void 0&&(he[Ie]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,K=!0),he[Ie].usedTimes++;let ze=he[z.__cacheKey];ze!==void 0&&(he[z.__cacheKey].usedTimes--,ze.usedTimes===0&&S(E)),z.__cacheKey=Ie,z.__webglTexture=he[Ie].texture}return K}function se(z,E,K){return Math.floor(Math.floor(z/K)/E)}function Me(z,E,K,xe){let Ie=z.updateRanges;if(Ie.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,E.width,E.height,K,xe,E.data);else{Ie.sort((Ge,B)=>Ge.start-B.start);let ze=0;for(let Ge=1;Ge<Ie.length;Ge++){let B=Ie[ze],re=Ie[Ge],ve=B.start+B.count,Se=se(re.start,E.width,4),De=se(B.start,E.width,4);re.start<=ve+1&&Se===De&&se(re.start+re.count-1,E.width,4)===Se?B.count=Math.max(B.count,re.start+re.count-B.start):(++ze,Ie[ze]=re)}Ie.length=ze+1;let oe=t.getParameter(s.UNPACK_ROW_LENGTH),ae=t.getParameter(s.UNPACK_SKIP_PIXELS),Pe=t.getParameter(s.UNPACK_SKIP_ROWS);t.pixelStorei(s.UNPACK_ROW_LENGTH,E.width);for(let Ge=0,B=Ie.length;Ge<B;Ge++){let re=Ie[Ge],ve=Math.floor(re.start/4),Se=Math.ceil(re.count/4),De=ve%E.width,Oe=Math.floor(ve/E.width),at=Se,be=1;t.pixelStorei(s.UNPACK_SKIP_PIXELS,De),t.pixelStorei(s.UNPACK_SKIP_ROWS,Oe),t.texSubImage2D(s.TEXTURE_2D,0,De,Oe,at,be,K,xe,E.data)}z.clearUpdateRanges(),t.pixelStorei(s.UNPACK_ROW_LENGTH,oe),t.pixelStorei(s.UNPACK_SKIP_PIXELS,ae),t.pixelStorei(s.UNPACK_SKIP_ROWS,Pe)}}function we(z,E,K){let xe=s.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(xe=s.TEXTURE_2D_ARRAY),E.isData3DTexture&&(xe=s.TEXTURE_3D);let he=Re(z,E),Ie=E.source;t.bindTexture(xe,z.__webglTexture,s.TEXTURE0+K);let ze=n.get(Ie);if(Ie.version!==ze.__version||he===!0){if(t.activeTexture(s.TEXTURE0+K),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let be=Ct.getPrimaries(Ct.workingColorSpace),xt=E.colorSpace===_i?null:Ct.getPrimaries(E.colorSpace),Je=E.colorSpace===_i||be===xt?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Je)}t.pixelStorei(s.UNPACK_ALIGNMENT,E.unpackAlignment);let ae=b(E.image,!1,i.maxTextureSize);ae=nt(E,ae);let Pe=r.convert(E.format,E.colorSpace),Ge=r.convert(E.type),B=w(E.internalFormat,Pe,Ge,E.normalized,E.colorSpace,E.isVideoTexture);ye(xe,E);let re,ve=E.mipmaps,Se=E.isVideoTexture!==!0,De=ze.__version===void 0||he===!0,Oe=Ie.dataReady,at=y(E,ae);if(E.isDepthTexture)B=v(E.format===Ui,E.type),De&&(Se?t.texStorage2D(s.TEXTURE_2D,1,B,ae.width,ae.height):t.texImage2D(s.TEXTURE_2D,0,B,ae.width,ae.height,0,Pe,Ge,null));else if(E.isDataTexture)if(ve.length>0){Se&&De&&t.texStorage2D(s.TEXTURE_2D,at,B,ve[0].width,ve[0].height);for(let be=0,xt=ve.length;be<xt;be++)re=ve[be],Se?Oe&&t.texSubImage2D(s.TEXTURE_2D,be,0,0,re.width,re.height,Pe,Ge,re.data):t.texImage2D(s.TEXTURE_2D,be,B,re.width,re.height,0,Pe,Ge,re.data);E.generateMipmaps=!1}else Se?(De&&t.texStorage2D(s.TEXTURE_2D,at,B,ae.width,ae.height),Oe&&Me(E,ae,Pe,Ge)):t.texImage2D(s.TEXTURE_2D,0,B,ae.width,ae.height,0,Pe,Ge,ae.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){Se&&De&&t.texStorage3D(s.TEXTURE_2D_ARRAY,at,B,ve[0].width,ve[0].height,ae.depth);for(let be=0,xt=ve.length;be<xt;be++)if(re=ve[be],E.format!==yi)if(Pe!==null)if(Se){if(Oe)if(E.layerUpdates.size>0){let Je=Ou(re.width,re.height,E.format,E.type);for(let Be of E.layerUpdates){let vt=re.data.subarray(Be*Je/re.data.BYTES_PER_ELEMENT,(Be+1)*Je/re.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,be,0,0,Be,re.width,re.height,1,Pe,vt)}}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,be,0,0,0,re.width,re.height,ae.depth,Pe,re.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,be,B,re.width,re.height,ae.depth,0,re.data,0,0);else ct("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Se?Oe&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,be,0,0,0,re.width,re.height,ae.depth,Pe,Ge,re.data):t.texImage3D(s.TEXTURE_2D_ARRAY,be,B,re.width,re.height,ae.depth,0,Pe,Ge,re.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{Se&&De&&t.texStorage2D(s.TEXTURE_2D,at,B,ve[0].width,ve[0].height);for(let be=0,xt=ve.length;be<xt;be++)re=ve[be],E.format!==yi?Pe!==null?Se?Oe&&t.compressedTexSubImage2D(s.TEXTURE_2D,be,0,0,re.width,re.height,Pe,re.data):t.compressedTexImage2D(s.TEXTURE_2D,be,B,re.width,re.height,0,re.data):ct("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Se?Oe&&t.texSubImage2D(s.TEXTURE_2D,be,0,0,re.width,re.height,Pe,Ge,re.data):t.texImage2D(s.TEXTURE_2D,be,B,re.width,re.height,0,Pe,Ge,re.data)}else if(E.isDataArrayTexture)if(Se){if(De&&t.texStorage3D(s.TEXTURE_2D_ARRAY,at,B,ae.width,ae.height,ae.depth),Oe)if(E.layerUpdates.size>0){let be=Ou(ae.width,ae.height,E.format,E.type);for(let xt of E.layerUpdates){let Je=ae.data.subarray(xt*be/ae.data.BYTES_PER_ELEMENT,(xt+1)*be/ae.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,xt,ae.width,ae.height,1,Pe,Ge,Je)}E.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ae.width,ae.height,ae.depth,Pe,Ge,ae.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,B,ae.width,ae.height,ae.depth,0,Pe,Ge,ae.data);else if(E.isData3DTexture)Se?(De&&t.texStorage3D(s.TEXTURE_3D,at,B,ae.width,ae.height,ae.depth),Oe&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ae.width,ae.height,ae.depth,Pe,Ge,ae.data)):t.texImage3D(s.TEXTURE_3D,0,B,ae.width,ae.height,ae.depth,0,Pe,Ge,ae.data);else if(E.isFramebufferTexture){if(De)if(Se)t.texStorage2D(s.TEXTURE_2D,at,B,ae.width,ae.height);else{let be=ae.width,xt=ae.height;for(let Je=0;Je<at;Je++)t.texImage2D(s.TEXTURE_2D,Je,B,be,xt,0,Pe,Ge,null),be>>=1,xt>>=1}}else if(E.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){let be=s.canvas;if(be.getAttribute("content")!=="drawable"&&be.setAttribute("content","drawable"),ae.hasAttribute("drawable")||ae.setAttribute("drawable",""),ae.parentNode!==be){be.appendChild(ae),f.add(E),be.onpaint=vt=>{let sn=vt.changedElements;for(let Xn of f)sn.includes(Xn.image)&&(Xn.needsUpdate=!0)},be.requestPaint();return}let xt;try{xt=be.getElementImageDefaultSize(ae)}catch(vt){if(vt.name!=="InvalidStateError")throw vt;be.requestPaint();return}let Je=Math.ceil(xt.width),Be=Math.ceil(xt.height);if(Je===0||Be===0)return;(De||z.__width!==Je||z.__height!==Be)&&(t.texImage2D(s.TEXTURE_2D,0,s.RGBA8,Je,Be,0,s.RGBA,s.UNSIGNED_BYTE,null),z.__width=Je,z.__height=Be),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,ae,{width:Je,height:Be}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(ve.length>0){if(Se&&De){let be=ut(ve[0]);t.texStorage2D(s.TEXTURE_2D,at,B,be.width,be.height)}for(let be=0,xt=ve.length;be<xt;be++)re=ve[be],Se?Oe&&t.texSubImage2D(s.TEXTURE_2D,be,0,0,Pe,Ge,re):t.texImage2D(s.TEXTURE_2D,be,B,Pe,Ge,re);E.generateMipmaps=!1}else if(Se){if(De){let be=ut(ae);t.texStorage2D(s.TEXTURE_2D,at,B,be.width,be.height)}Oe&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Pe,Ge,ae)}else t.texImage2D(s.TEXTURE_2D,0,B,Pe,Ge,ae);M(E)&&E.mipmapsAutoUpdate===!0&&_(xe),ze.__version=Ie.version,E.onUpdate&&E.onUpdate(E)}z.__version=E.version}function Ae(z,E,K){if(E.image.length!==6)return;let xe=Re(z,E),he=E.source;t.bindTexture(s.TEXTURE_CUBE_MAP,z.__webglTexture,s.TEXTURE0+K);let Ie=n.get(he);if(he.version!==Ie.__version||xe===!0){t.activeTexture(s.TEXTURE0+K);let ze=Ct.getPrimaries(Ct.workingColorSpace),oe=E.colorSpace===_i?null:Ct.getPrimaries(E.colorSpace),ae=E.colorSpace===_i||ze===oe?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(s.UNPACK_ALIGNMENT,E.unpackAlignment),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ae);let Pe=E.isCompressedTexture||E.image[0].isCompressedTexture,Ge=E.image[0]&&E.image[0].isDataTexture,B=[];for(let Be=0;Be<6;Be++)!Pe&&!Ge?B[Be]=b(E.image[Be],!0,i.maxCubemapSize):B[Be]=Ge?E.image[Be].image:E.image[Be],B[Be]=nt(E,B[Be]);let re=B[0],ve=r.convert(E.format,E.colorSpace),Se=r.convert(E.type),De=w(E.internalFormat,ve,Se,E.normalized,E.colorSpace),Oe=E.isVideoTexture!==!0,at=Ie.__version===void 0||xe===!0,be=he.dataReady,xt=y(E,re);ye(s.TEXTURE_CUBE_MAP,E);let Je;if(E.isDepthTexture){if(De=v(E.format===Ui,E.type),at)if(Oe)t.texStorage2D(s.TEXTURE_CUBE_MAP,1,De,re.width,re.height);else for(let Be=0;Be<6;Be++)t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,De,re.width,re.height,0,ve,Se,null)}else if(Pe){Oe&&at&&t.texStorage2D(s.TEXTURE_CUBE_MAP,xt,De,re.width,re.height);for(let Be=0;Be<6;Be++){Je=B[Be].mipmaps;for(let vt=0;vt<Je.length;vt++){let sn=Je[vt];E.format!==yi?ve!==null?Oe?be&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Be,vt,0,0,sn.width,sn.height,ve,sn.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Be,vt,De,sn.width,sn.height,0,sn.data):ct("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Oe?be&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Be,vt,0,0,sn.width,sn.height,ve,Se,sn.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Be,vt,De,sn.width,sn.height,0,ve,Se,sn.data)}}}else{if(Je=E.mipmaps,Oe&&at){Je.length>0&&xt++;let Be=ut(B[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,xt,De,Be.width,Be.height)}for(let Be=0;Be<6;Be++)if(Ge){Oe?be&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,0,0,B[Be].width,B[Be].height,ve,Se,B[Be].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,De,B[Be].width,B[Be].height,0,ve,Se,B[Be].data);for(let vt=0;vt<Je.length;vt++){let Xn=Je[vt].image[Be].image;Oe?be&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Be,vt+1,0,0,Xn.width,Xn.height,ve,Se,Xn.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Be,vt+1,De,Xn.width,Xn.height,0,ve,Se,Xn.data)}}else{Oe?be&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,0,0,ve,Se,B[Be]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,De,ve,Se,B[Be]);for(let vt=0;vt<Je.length;vt++){let sn=Je[vt];Oe?be&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Be,vt+1,0,0,ve,Se,sn.image[Be]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Be,vt+1,De,ve,Se,sn.image[Be])}}}M(E)&&E.mipmapsAutoUpdate===!0&&_(s.TEXTURE_CUBE_MAP),Ie.__version=he.version,E.onUpdate&&E.onUpdate(E)}z.__version=E.version}function Ce(z,E,K,xe,he,Ie){let ze=r.convert(K.format,K.colorSpace),oe=r.convert(K.type),ae=w(K.internalFormat,ze,oe,K.normalized,K.colorSpace),Pe=n.get(E),Ge=n.get(K);if(Ge.__renderTarget=E,!Pe.__hasExternalTextures){let B=Math.max(1,E.width>>Ie),re=Math.max(1,E.height>>Ie);he===s.TEXTURE_3D||he===s.TEXTURE_2D_ARRAY?t.texImage3D(he,Ie,ae,B,re,E.depth,0,ze,oe,null):t.texImage2D(he,Ie,ae,B,re,0,ze,oe,null)}t.bindFramebuffer(s.FRAMEBUFFER,z),Te(E)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,xe,he,Ge.__webglTexture,0,St(E)):(he===s.TEXTURE_2D||he>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&he<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,xe,he,Ge.__webglTexture,Ie),t.bindFramebuffer(s.FRAMEBUFFER,null)}function tt(z,E,K){if(s.bindRenderbuffer(s.RENDERBUFFER,z),E.depthBuffer){let xe=E.depthTexture,he=xe&&xe.isDepthTexture?xe.type:null,Ie=v(E.stencilBuffer,he),ze=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;Te(E)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,St(E),Ie,E.width,E.height):K?s.renderbufferStorageMultisample(s.RENDERBUFFER,St(E),Ie,E.width,E.height):s.renderbufferStorage(s.RENDERBUFFER,Ie,E.width,E.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,ze,s.RENDERBUFFER,z)}else{let xe=E.textures;for(let he=0;he<xe.length;he++){let Ie=xe[he],ze=r.convert(Ie.format,Ie.colorSpace),oe=r.convert(Ie.type),ae=w(Ie.internalFormat,ze,oe,Ie.normalized,Ie.colorSpace);Te(E)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,St(E),ae,E.width,E.height):K?s.renderbufferStorageMultisample(s.RENDERBUFFER,St(E),ae,E.width,E.height):s.renderbufferStorage(s.RENDERBUFFER,ae,E.width,E.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function qe(z,E,K){let xe=E.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(s.FRAMEBUFFER,z),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let he=n.get(E.depthTexture);he.__renderTarget=E;let Ie=xe?E.depthTexture.image[0]:E.depthTexture.image;(!he.__webglTexture||Ie.width!==E.width||Ie.height!==E.height)&&(Ie.width=E.width,Ie.height=E.height,E.depthTexture.needsUpdate=!0),xe?J(E.depthTexture,0):pe(E.depthTexture,0);let ze=he.__webglTexture,oe=St(E),ae=xe?s.TEXTURE_CUBE_MAP_POSITIVE_X+K:s.TEXTURE_2D,Pe=E.depthTexture.format===Ui?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(E.depthTexture.format===Ii)Te(E)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Pe,ae,ze,0,oe):s.framebufferTexture2D(s.FRAMEBUFFER,Pe,ae,ze,0);else if(E.depthTexture.format===Ui)Te(E)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Pe,ae,ze,0,oe):s.framebufferTexture2D(s.FRAMEBUFFER,Pe,ae,ze,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function pt(z){let E=n.get(z),K=z.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==z.depthTexture){let xe=z.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),xe){let he=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,xe.removeEventListener("dispose",he)};xe.addEventListener("dispose",he),E.__depthDisposeCallback=he}E.__boundDepthTexture=xe}if(z.depthTexture&&!E.__autoAllocateDepthBuffer)if(K)for(let xe=0;xe<6;xe++)qe(E.__webglFramebuffer[xe],z,xe);else z.texture.mipmaps.length>0?qe(E.__webglFramebuffer[0],z,0):qe(E.__webglFramebuffer,z,0);else if(K){E.__webglDepthbuffer=[];for(let xe=0;xe<6;xe++)if(t.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer[xe]),E.__webglDepthbuffer[xe]===void 0)E.__webglDepthbuffer[xe]=s.createRenderbuffer(),tt(E.__webglDepthbuffer[xe],z,!1);else{let he=z.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ie=E.__webglDepthbuffer[xe];s.bindRenderbuffer(s.RENDERBUFFER,Ie),s.framebufferRenderbuffer(s.FRAMEBUFFER,he,s.RENDERBUFFER,Ie)}}else if(z.texture.mipmaps.length>0?t.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=s.createRenderbuffer(),tt(E.__webglDepthbuffer,z,!1);else{let he=z.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ie=E.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,Ie),s.framebufferRenderbuffer(s.FRAMEBUFFER,he,s.RENDERBUFFER,Ie)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function yt(z,E,K){let xe=n.get(z);E!==void 0&&Ce(xe.__webglFramebuffer,z,z.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),K!==void 0&&pt(z)}function je(z){let E=z.texture,K=n.get(z),xe=n.get(E);z.addEventListener("dispose",G),C(z);let he=z.textures,Ie=z.isWebGLCubeRenderTarget===!0,ze=he.length>1;if(ze||(xe.__webglTexture===void 0&&(xe.__webglTexture=s.createTexture()),xe.__version=E.version,a.memory.textures++),Ie){K.__webglFramebuffer=[];for(let oe=0;oe<6;oe++)if(E.mipmaps.length>0){K.__webglFramebuffer[oe]=[];for(let ae=0;ae<E.mipmaps.length;ae++)K.__webglFramebuffer[oe][ae]=s.createFramebuffer()}else K.__webglFramebuffer[oe]=s.createFramebuffer()}else{if(E.mipmaps.length>0){K.__webglFramebuffer=[];for(let oe=0;oe<E.mipmaps.length;oe++)K.__webglFramebuffer[oe]=s.createFramebuffer()}else K.__webglFramebuffer=s.createFramebuffer();if(ze)for(let oe=0,ae=he.length;oe<ae;oe++){let Pe=n.get(he[oe]);Pe.__webglTexture===void 0&&(Pe.__webglTexture=s.createTexture(),a.memory.textures++)}if(z.samples>0&&Te(z)===!1){K.__webglMultisampledFramebuffer=s.createFramebuffer(),K.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let oe=0;oe<he.length;oe++){let ae=he[oe];K.__webglColorRenderbuffer[oe]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,K.__webglColorRenderbuffer[oe]);let Pe=r.convert(ae.format,ae.colorSpace),Ge=r.convert(ae.type),B=w(ae.internalFormat,Pe,Ge,ae.normalized,ae.colorSpace,z.isXRRenderTarget===!0),re=St(z);s.renderbufferStorageMultisample(s.RENDERBUFFER,re,B,z.width,z.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+oe,s.RENDERBUFFER,K.__webglColorRenderbuffer[oe])}s.bindRenderbuffer(s.RENDERBUFFER,null),z.depthBuffer&&(K.__webglDepthRenderbuffer=s.createRenderbuffer(),tt(K.__webglDepthRenderbuffer,z,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(Ie){t.bindTexture(s.TEXTURE_CUBE_MAP,xe.__webglTexture),ye(s.TEXTURE_CUBE_MAP,E);for(let oe=0;oe<6;oe++)if(E.mipmaps.length>0)for(let ae=0;ae<E.mipmaps.length;ae++)Ce(K.__webglFramebuffer[oe][ae],z,E,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+oe,ae);else Ce(K.__webglFramebuffer[oe],z,E,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0);M(E)?_(s.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}else if(ze){for(let oe=0,ae=he.length;oe<ae;oe++){let Pe=he[oe],Ge=n.get(Pe),B=s.TEXTURE_2D;(z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(B=z.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(B,Ge.__webglTexture),ye(B,Pe),Ce(K.__webglFramebuffer,z,Pe,s.COLOR_ATTACHMENT0+oe,B,0),M(Pe)&&_(B)}t.unbindTexture()}else{let oe=s.TEXTURE_2D;if((z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(oe=z.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(oe,xe.__webglTexture),ye(oe,E),E.mipmaps.length>0)for(let ae=0;ae<E.mipmaps.length;ae++)Ce(K.__webglFramebuffer[ae],z,E,s.COLOR_ATTACHMENT0,oe,ae);else Ce(K.__webglFramebuffer,z,E,s.COLOR_ATTACHMENT0,oe,0);M(E)?_(oe):E.mipmaps.length>0&&s.texParameteri(oe,s.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}z.depthBuffer&&pt(z)}function V(z){let E=z.textures;for(let K=0,xe=E.length;K<xe;K++){let he=E[K];if(M(he)&&he.mipmapsAutoUpdate===!0){let Ie=T(z),ze=n.get(he).__webglTexture;t.bindTexture(Ie,ze),_(Ie),t.unbindTexture()}}}let Gt=[];function gt(z){if(z.samples>0){if(Te(z)===!1){let E=z.textures,K=z.width,xe=z.height,he=s.COLOR_BUFFER_BIT,Ie=z.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ze=n.get(z),oe=E.length>1;if(oe)for(let Pe=0;Pe<E.length;Pe++)t.bindFramebuffer(s.FRAMEBUFFER,ze.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Pe,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,ze.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Pe,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,ze.__webglMultisampledFramebuffer),z.texture.mipmaps.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ze.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ze.__webglFramebuffer);for(let Pe=0;Pe<E.length;Pe++){if(z.resolveDepthBuffer&&(z.depthBuffer&&(he|=s.DEPTH_BUFFER_BIT),z.stencilBuffer&&z.resolveStencilBuffer&&(he|=s.STENCIL_BUFFER_BIT)),oe){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,ze.__webglColorRenderbuffer[Pe]);let Ge=n.get(E[Pe]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Ge,0)}s.blitFramebuffer(0,0,K,xe,0,0,K,xe,he,s.NEAREST),l===!0&&(Gt.length=0,Gt.push(s.COLOR_ATTACHMENT0+Pe),z.depthBuffer&&z.storeMultisampledDepthBuffer===!1&&Gt.push(Ie),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Gt))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),oe)for(let Pe=0;Pe<E.length;Pe++){t.bindFramebuffer(s.FRAMEBUFFER,ze.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Pe,s.RENDERBUFFER,ze.__webglColorRenderbuffer[Pe]);let Ge=n.get(E[Pe]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,ze.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Pe,s.TEXTURE_2D,Ge,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ze.__webglMultisampledFramebuffer)}else if(z.depthBuffer&&z.storeMultisampledDepthBuffer===!1&&l){let E=z.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[E])}}}function St(z){return Math.min(i.maxSamples,z.samples)}function Te(z){let E=n.get(z);return z.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Vt(z){let E=a.render.frame;h.get(z)!==E&&(h.set(z,E),z.update())}function nt(z,E){let K=z.colorSpace,xe=z.format,he=z.type;return z.isCompressedTexture===!0||z.isVideoTexture===!0||K!==Aa&&K!==_i&&(Ct.getTransfer(K)===Ft?(xe!==yi||he!==Dn)&&ct("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):lt("WebGLTextures: Unsupported texture color space:",K)),E}function ut(z){return typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement?(c.width=z.naturalWidth||z.width,c.height=z.naturalHeight||z.height):typeof VideoFrame<"u"&&z instanceof VideoFrame?(c.width=z.displayWidth,c.height=z.displayHeight):(c.width=z.width,c.height=z.height),c}this.allocateTextureUnit=_e,this.resetTextureUnits=W,this.getTextureUnits=j,this.setTextureUnits=te,this.setTexture2D=pe,this.setTexture2DArray=O,this.setTexture3D=Z,this.setTextureCube=J,this.rebindTextures=yt,this.setupRenderTarget=je,this.updateRenderTargetMipmap=V,this.updateMultisampleRenderTarget=gt,this.setupDepthRenderbuffer=pt,this.setupFrameBufferTexture=Ce,this.useMultisampledRTT=Te,this.dispose=$}function zy(s,e){function t(n,i=_i){let r,a=Ct.getTransfer(i);if(n===Dn)return s.UNSIGNED_BYTE;if(n===dc)return s.UNSIGNED_SHORT_4_4_4_4;if(n===fc)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Su)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===wu)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===_u)return s.BYTE;if(n===Mu)return s.SHORT;if(n===$r)return s.UNSIGNED_SHORT;if(n===uc)return s.INT;if(n===bi)return s.UNSIGNED_INT;if(n===Cn)return s.FLOAT;if(n===mn)return s.HALF_FLOAT;if(n===Tu)return s.ALPHA;if(n===Au)return s.RGB;if(n===yi)return s.RGBA;if(n===Ii)return s.DEPTH_COMPONENT;if(n===Ui)return s.DEPTH_STENCIL;if(n===Yr)return s.RED;if(n===pc)return s.RED_INTEGER;if(n===Cs)return s.RG;if(n===mc)return s.RG_INTEGER;if(n===gc)return s.RGBA_INTEGER;if(n===fo||n===po||n===mo||n===go)if(a===Ft)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===fo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===po)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===mo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===go)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===fo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===po)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===mo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===go)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===xc||n===vc||n===bc||n===yc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===xc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===vc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===bc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===yc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===_c||n===Mc||n===Sc||n===wc||n===Tc||n===xo||n===Ac)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===_c||n===Mc)return a===Ft?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Sc)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===wc)return r.COMPRESSED_R11_EAC;if(n===Tc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===xo)return r.COMPRESSED_RG11_EAC;if(n===Ac)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ec||n===Cc||n===Rc||n===Ic||n===Pc||n===zc||n===Lc||n===Dc||n===Nc||n===Uc||n===Fc||n===kc||n===Oc||n===Bc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ec)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Cc)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Rc)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ic)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Pc)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===zc)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Lc)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Dc)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Nc)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Uc)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Fc)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===kc)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Oc)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Bc)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Gc||n===Vc||n===Hc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Gc)return a===Ft?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Vc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Hc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Wc||n===Xc||n===vo||n===qc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Wc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Xc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===vo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===qc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===nr?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}var Ly=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Dy=`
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

}`,Zu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ua(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new on({vertexShader:Ly,fragmentShader:Dy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ke(new cn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ju=class extends Pi{constructor(e,t){super();let n=this,i=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,u=null,d=null,p=null,x=typeof XRWebGLBinding<"u",m=new Zu,g={},b=t.getContextAttributes(),M=null,_=null,T=[],w=[],v=new de,y=null,C=null,I=new Tn;I.viewport=new Bt;let U=new Tn;U.viewport=new Bt;let G=[I,U],k=new lc,X=null,$=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let pe=T[Y];return pe===void 0&&(pe=new Dr,T[Y]=pe),pe.getTargetRaySpace()},this.getControllerGrip=function(Y){let pe=T[Y];return pe===void 0&&(pe=new Dr,T[Y]=pe),pe.getGripSpace()},this.getHand=function(Y){let pe=T[Y];return pe===void 0&&(pe=new Dr,T[Y]=pe),pe.getHandSpace()};function A(Y){let pe=w.indexOf(Y.inputSource);if(pe===-1)return;let O=T[pe];O!==void 0&&(O.update(Y.inputSource,Y.frame,c||a),O.dispatchEvent({type:Y.type,data:Y.inputSource}))}function S(){i.removeEventListener("select",A),i.removeEventListener("selectstart",A),i.removeEventListener("selectend",A),i.removeEventListener("squeeze",A),i.removeEventListener("squeezestart",A),i.removeEventListener("squeezeend",A),i.removeEventListener("end",S),i.removeEventListener("inputsourceschange",L);for(let Y=0;Y<T.length;Y++){let pe=w[Y];pe!==null&&(w[Y]=null,T[Y].disconnect(pe))}X=null,$=null,m.reset();for(let Y in g)delete g[Y];if(e.setRenderTarget(M),d=null,u=null,f=null,i=null,_=null,_e.stop(),n.isPresenting=!1,e.setPixelRatio(y),e.setSize(v.width,v.height,!1),C!==null){let Y=C.camera;Y.fov=C.fov,Y.zoom=C.zoom,Y.updateProjectionMatrix(),C=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&ct("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,n.isPresenting===!0&&ct("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(i,t)),f},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(Y){if(i=Y,i!==null){if(M=e.getRenderTarget(),i.addEventListener("select",A),i.addEventListener("selectstart",A),i.addEventListener("selectend",A),i.addEventListener("squeeze",A),i.addEventListener("squeezestart",A),i.addEventListener("squeezeend",A),i.addEventListener("end",S),i.addEventListener("inputsourceschange",L),b.xrCompatible!==!0&&await t.makeXRCompatible(),y=e.getPixelRatio(),e.getSize(v),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let O=null,Z=null,J=null;b.depth&&(J=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,O=b.stencil?Ui:Ii,Z=b.stencil?nr:bi);let ie={colorFormat:t.RGBA8,depthFormat:J,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(ie),i.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),_=new an(u.textureWidth,u.textureHeight,{format:yi,type:Dn,depthTexture:new vi(u.textureWidth,u.textureHeight,Z,void 0,void 0,void 0,void 0,void 0,void 0,O),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let O={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(i,t,O),i.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new an(d.framebufferWidth,d.framebufferHeight,{format:yi,type:Dn,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),_e.setContext(i),_e.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function L(Y){for(let pe=0;pe<Y.removed.length;pe++){let O=Y.removed[pe],Z=w.indexOf(O);Z>=0&&(w[Z]=null,T[Z].disconnect(O))}for(let pe=0;pe<Y.added.length;pe++){let O=Y.added[pe],Z=w.indexOf(O);if(Z===-1){for(let ie=0;ie<T.length;ie++)if(ie>=w.length){w.push(O),Z=ie;break}else if(w[ie]===null){w[ie]=O,Z=ie;break}if(Z===-1)break}let J=T[Z];J&&J.connect(O)}}function D(Y,pe){pe===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(pe.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(i===null)return;let pe=Y.near,O=Y.far;m.texture!==null&&(m.depthNear>0&&(pe=m.depthNear),m.depthFar>0&&(O=m.depthFar)),k.near=U.near=I.near=pe,k.far=U.far=I.far=O,(X!==k.near||$!==k.far)&&(i.updateRenderState({depthNear:k.near,depthFar:k.far}),X=k.near,$=k.far),k.layers.mask=Y.layers.mask|6,I.layers.mask=k.layers.mask&-5,U.layers.mask=k.layers.mask&-3;let Z=Y.parent,J=k.cameras;D(k,Z);for(let ie=0;ie<J.length;ie++)D(J[ie],Z);k.projectionMatrix.copy(I.projectionMatrix),k.projectionMatrixInverse.copy(I.projectionMatrixInverse),C===null&&Y.isPerspectiveCamera&&(C={camera:Y,fov:Y.fov,zoom:Y.zoom}),W(Y,k,Z)};function W(Y,pe,O){O===null?Y.matrix.copy(pe.matrixWorld):(Y.matrix.copy(O.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(pe.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(pe.projectionMatrix),Y.projectionMatrixInverse.copy(pe.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Hs*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(Y){l=Y,u!==null&&(u.fixedFoveation=Y),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Y)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(k)},this.getCameraTexture=function(Y){return g[Y]};let j=null;function te(Y,pe){if(h=pe.getViewerPose(c||a),p=pe,h!==null){let O=h.views;d!==null&&(e.setRenderTargetFramebuffer(_,d.framebuffer),e.setRenderTarget(_));let Z=!1;O.length!==k.cameras.length&&(k.cameras.length=0,Z=!0);for(let ue=0;ue<O.length;ue++){let ye=O[ue],Re=null;if(d!==null)Re=d.getViewport(ye);else{let Me=f.getViewSubImage(u,ye);Re=Me.viewport,ue===0&&(e.setRenderTargetTextures(_,Me.colorTexture,Me.depthStencilTexture),e.setRenderTarget(_))}let se=G[ue];se===void 0&&(se=new Tn,se.layers.enable(ue),se.viewport=new Bt,G[ue]=se),se.matrix.fromArray(ye.transform.matrix),se.matrix.decompose(se.position,se.quaternion,se.scale),se.projectionMatrix.fromArray(ye.projectionMatrix),se.projectionMatrixInverse.copy(se.projectionMatrix).invert(),se.viewport.set(Re.x,Re.y,Re.width,Re.height),ue===0&&(k.matrix.copy(se.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),Z===!0&&k.cameras.push(se)}let J=i.enabledFeatures;if(J&&J.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){f=n.getBinding();let ue=f.getDepthInformation(O[0]);ue&&ue.isValid&&ue.texture&&m.init(ue,i.renderState)}if(J&&J.includes("camera-access")&&x){e.state.unbindTexture(),f=n.getBinding();for(let ue=0;ue<O.length;ue++){let ye=O[ue].camera;if(ye){let Re=g[ye];Re||(Re=new Ua,g[ye]=Re);let se=f.getCameraImage(ye);Re.sourceTexture=se}}}}for(let O=0;O<T.length;O++){let Z=w[O],J=T[O];Z!==null&&J!==void 0&&J.update(Z,pe,c||a)}j&&j(Y,pe),pe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:pe}),p=null}let _e=new Sp;_e.setAnimationLoop(te),this.setAnimationLoop=function(Y){j=Y},this.dispose=function(){}}},Ny=new Mt,Lp=new mt;Lp.set(-1,0,0,0,1,0,0,0,1);function Uy(s,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Uu(s)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function i(m,g,b,M,_){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),f(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),u(m,g),g.isMeshPhysicalMaterial&&d(m,g,_)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),x(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,b,M):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===vn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===vn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let b=e.get(g),M=b.envMap,_=b.envMapRotation;M&&(m.envMap.value=M,m.envMapRotation.value.setFromMatrix4(Ny.makeRotationFromEuler(_)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Lp),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,b,M){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*b,m.scale.value=M*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function f(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function u(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,b){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===vn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let b=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Fy(s,e,t,n){let i={},r={};function a(b,M){let _=M.program;n.uniformBlockBinding(b,_,i[b.id])}function o(b,M){let _=i[b.id];_===void 0&&(p(b),_=l(b),i[b.id]=_,b.addEventListener("dispose",m));let T=M.program;n.updateUBOMapping(b,T);let w=e.render.frame;r[b.id]!==w&&(c(b),r[b.id]=w)}function l(b){let M=s.createBuffer(),_=b.__size,T=b.usage;return s.bindBuffer(s.UNIFORM_BUFFER,M),s.bufferData(s.UNIFORM_BUFFER,_,T),s.bindBuffer(s.UNIFORM_BUFFER,null),M}function c(b){let M=i[b.id],_=b.uniforms,T=b.__cache;s.bindBuffer(s.UNIFORM_BUFFER,M);for(let w=0,v=_.length;w<v;w++){let y=_[w];if(Array.isArray(y))for(let C=0,I=y.length;C<I;C++)h(y[C],w,C,T);else h(y,w,0,T)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(b,M,_,T){if(u(b,M,_,T)===!0){let w=b.__offset,v=b.value;if(Array.isArray(v)){let y=0;for(let C=0;C<v.length;C++){let I=v[C],U=x(I,!0);f(I,b.__data,y),y+=U.storage/Float32Array.BYTES_PER_ELEMENT}}else f(v,b.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,w,b.__data)}}function f(b,M,_){typeof b=="number"||typeof b=="boolean"?M[_]=b:b.isMatrix3?(M[_]=b.elements[0],M[_+1]=b.elements[1],M[_+2]=b.elements[2],M[_+3]=0,M[_+4]=b.elements[3],M[_+5]=b.elements[4],M[_+6]=b.elements[5],M[_+7]=0,M[_+8]=b.elements[6],M[_+9]=b.elements[7],M[_+10]=b.elements[8],M[_+11]=0):ArrayBuffer.isView(b)?M.set(b.subarray(0,M.length-_),_):b.toArray(M,_)}function u(b,M,_,T){let w=b.value,v=M+"_"+_;if(Array.isArray(w)){T[v]===void 0&&(T[v]=[]);let y=T[v],C=!1;for(let I=0;I<w.length;I++)d(w[I],y,I)===!0&&(C=!0);return C}return d(w,T,v)}function d(b,M,_){if(M[_]===void 0)return typeof b=="number"||typeof b=="boolean"?M[_]=b:ArrayBuffer.isView(b)?M[_]=b.slice():M[_]=b.clone(),!0;{let T=M[_];if(typeof b=="number"||typeof b=="boolean"){if(T!==b)return M[_]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(T.equals(b)===!1)return T.copy(b),!0}}return!1}function p(b){let M=b.uniforms,_=0,T=16;for(let v=0,y=M.length;v<y;v++){let C=Array.isArray(M[v])?M[v]:[M[v]];for(let I=0,U=C.length;I<U;I++){let G=C[I],k=Array.isArray(G.value)?G.value:[G.value],X=Array.isArray(M[v])||Array.isArray(G.value),$=_;for(let S=0,L=k.length;S<L;S++){let D=k[S],W=x(D,X),j=_%T,te=j%W.boundary,_e=j+te;_+=te,_e!==0&&T-_e<W.storage&&(_+=T-_e),S===0&&($=_),_+=W.storage}let A=G.type==="int"?Int32Array:G.type==="uint"?Uint32Array:Float32Array;G.__data=new A((_-$)/Float32Array.BYTES_PER_ELEMENT),G.__offset=$}}let w=_%T;return w>0&&(_+=T-w),b.__size=_,b.__cache={},this}function x(b,M){let _={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(_.boundary=4,_.storage=4):b.isVector2?(_.boundary=8,_.storage=8):b.isVector3||b.isColor?(_.boundary=16,_.storage=12):b.isVector4?(_.boundary=16,_.storage=16):b.isMatrix3?(_.boundary=16,_.storage=48):b.isMatrix4?(_.boundary=16,_.storage=64):b.isTexture?ct("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(_.boundary=16,_.storage=b.byteLength):ct("WebGLRenderer: Unsupported uniform value type.",b),M===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function m(b){let M=b.target;M.removeEventListener("dispose",m),s.deleteBuffer(i[M.id]),delete i[M.id],delete r[M.id]}function g(){for(let b in i)s.deleteBuffer(i[b]);i={},r={}}return{bind:a,update:o,dispose:g}}var ky=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ki=null;function Oy(){return ki===null&&(ki=new $s(ky,16,16,Cs,mn),ki.name="DFG_LUT",ki.minFilter=An,ki.magFilter=An,ki.wrapS=ri,ki.wrapT=ri,ki.generateMipmaps=!1,ki.needsUpdate=!0),ki}var jc=class{constructor(e={}){let{canvas:t=Wf(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:d=Dn}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let x=d,m=new Set([gc,mc,pc]),g=new Set([Dn,bi,$r,nr,dc,fc]),b=new Uint32Array(4),M=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,w=null,v=[],y=[],C=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ni,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,U=!1,G=null,k=null,X=null,$=null;this._outputColorSpace=wn;let A=0,S=0,L=null,D=-1,W=null,j=new Bt,te=new Bt,_e=null,Y=new Le(0),pe=0,O=t.width,Z=t.height,J=1,ie=null,ce=null,ue=new Bt(0,0,O,Z),ye=new Bt(0,0,O,Z),Re=!1,se=new _s,Me=new Wl,we=!1,Ae=!1,Ce=new Mt,tt=new F,qe=new Bt,pt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},yt=!1;function je(){return L===null?J:1}let V=n;function Gt(R,q){return t.getContext(R,q)}let gt,St,Te,Vt,nt,ut,z,E,K,xe,he,Ie,ze,oe,ae,Pe,Ge,B,re,ve,Se,De,Oe;try{let R={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",xt,!1),t.addEventListener("webglcontextrestored",Je,!1),t.addEventListener("webglcontextcreationerror",Be,!1),V===null){let q="webgl2";if(V=Gt(q,R),V===null)throw Gt(q)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}at()}catch(R){throw t.removeEventListener("webglcontextlost",xt,!1),t.removeEventListener("webglcontextrestored",Je,!1),t.removeEventListener("webglcontextcreationerror",Be,!1),lt("WebGLRenderer: "+R.message),R}function at(){gt=new Jv(V),gt.init(),Se=new zy(V,gt),St=new Ov(V,gt,e,Se),Te=new Iy(V,gt),St.reversedDepthBuffer&&u&&Te.buffers.depth.setReversed(!0),k=V.createFramebuffer(),X=V.createFramebuffer(),$=V.createFramebuffer(),Vt=new Qv(V),nt=new gy,ut=new Py(V,gt,Te,nt,St,Se,Vt),z=new Zv(I),E=new j0(V),De=new Fv(V,E),K=new Kv(V,E,Vt,De),xe=new tb(V,K,E,De,Vt),B=new eb(V,St,ut),ae=new Bv(nt),he=new my(I,z,gt,St,De,ae),Ie=new Uy(I,nt),ze=new vy,oe=new wy(gt),Ge=new Uv(I,z,Te,xe,p,l),Pe=new Ry(I,xe,St),Oe=new Fy(V,Vt,St,Te),re=new kv(V,gt,Vt),ve=new jv(V,gt,Vt),Vt.programs=he.programs,I.capabilities=St,I.extensions=gt,I.properties=nt,I.renderLists=ze,I.shadowMap=Pe,I.state=Te,I.info=Vt}x!==Dn&&(C=new ib(x,t.width,t.height,o,i,r));let be=new Ju(I,V);this.xr=be,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let R=gt.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=gt.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return J},this.setPixelRatio=function(R){R===void 0||R===J||(J=R,this.setSize(O,Z,!1))},this.getSize=function(R){return R.set(O,Z)},this.setSize=function(R,q,ne=!0){if(be.isPresenting){ct("WebGLRenderer: Can't change size while VR device is presenting.");return}O=R,Z=q,t.width=Math.floor(R*J),t.height=Math.floor(q*J),ne===!0&&(t.style.width=R+"px",t.style.height=q+"px"),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,R,q)},this.getDrawingBufferSize=function(R){return R.set(O*J,Z*J).floor()},this.setDrawingBufferSize=function(R,q,ne){O=R,Z=q,J=ne,t.width=Math.floor(R*ne),t.height=Math.floor(q*ne),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,R,q)},this.setEffects=function(R){if(x===Dn){lt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let q=0;q<R.length;q++)if(R[q].isOutputPass===!0){ct("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(j)},this.getViewport=function(R){return R.copy(ue)},this.setViewport=function(R,q,ne,Q){R.isVector4?ue.set(R.x,R.y,R.z,R.w):ue.set(R,q,ne,Q),Te.viewport(j.copy(ue).multiplyScalar(je()).round())},this.getScissor=function(R){return R.copy(ye)},this.setScissor=function(R,q,ne,Q){R.isVector4?ye.set(R.x,R.y,R.z,R.w):ye.set(R,q,ne,Q),Te.scissor(te.copy(ye).multiplyScalar(je()).round())},this.getScissorTest=function(){return Re},this.setScissorTest=function(R){Te.setScissorTest(Re=R)},this.setOpaqueSort=function(R){ie=R},this.setTransparentSort=function(R){ce=R},this.getClearColor=function(R){return R.copy(Ge.getClearColor())},this.setClearColor=function(){Ge.setClearColor(...arguments)},this.getClearAlpha=function(){return Ge.getClearAlpha()},this.setClearAlpha=function(){Ge.setClearAlpha(...arguments)},this.clear=function(R=!0,q=!0,ne=!0){let Q=0;if(R){let ee=!1;if(L!==null){let Ue=L.texture.format;ee=m.has(Ue)}if(ee){let Ue=L.texture.type,Ye=g.has(Ue),Fe=Ge.getClearColor(),He=Ge.getClearAlpha(),it=Fe.r,ft=Fe.g,Pt=Fe.b;Ye?(b[0]=it,b[1]=ft,b[2]=Pt,b[3]=He,V.clearBufferuiv(V.COLOR,0,b)):(M[0]=it,M[1]=ft,M[2]=Pt,M[3]=He,V.clearBufferiv(V.COLOR,0,M))}else Q|=V.COLOR_BUFFER_BIT}q&&(Q|=V.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ne&&(Q|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Q!==0&&V.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),G=R},this.dispose=function(){t.removeEventListener("webglcontextlost",xt,!1),t.removeEventListener("webglcontextrestored",Je,!1),t.removeEventListener("webglcontextcreationerror",Be,!1),C!==null&&C.dispose(),Ge.dispose(),ze.dispose(),oe.dispose(),ut.dispose(),nt.dispose(),z.dispose(),xe.dispose(),K.dispose(),De.dispose(),Oe.dispose(),he.dispose(),be.dispose(),be.removeEventListener("sessionstart",P),be.removeEventListener("sessionend",H),me.stop()};function xt(R){R.preventDefault(),Ra("WebGLRenderer: Context Lost."),U=!0}function Je(){Ra("WebGLRenderer: Context Restored."),U=!1;let R=Vt.autoReset,q=Pe.enabled,ne=Pe.autoUpdate,Q=Pe.needsUpdate,ee=Pe.type;at(),Vt.autoReset=R,Pe.enabled=q,Pe.autoUpdate=ne,Pe.needsUpdate=Q,Pe.type=ee}function Be(R){lt("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function vt(R){let q=R.target;q.removeEventListener("dispose",vt),sn(q)}function sn(R){Xn(R),nt.remove(R)}function Xn(R){let q=nt.get(R).programs;q!==void 0&&(q.forEach(function(ne){he.releaseProgram(ne)}),(R.isShaderMaterial||R.isNodeMaterial)&&he.releaseShaderCache(R))}this.renderBufferDirect=function(R,q,ne,Q,ee,Ue){q===null&&(q=pt);let Ye=ee.isMesh&&ee.matrixWorld.determinantAffine()<0,Fe=oa(R,q,ne,Q,ee);Te.setMaterial(Q,Ye);let He=ne.index,it=1;if(Q.wireframe===!0){if(He=K.getWireframeAttribute(ne),He===void 0)return;it=2}let ft=ne.drawRange,Pt=ne.attributes.position,Qe=ft.start*it,Et=(ft.start+ft.count)*it;Ue!==null&&(Qe=Math.max(Qe,Ue.start*it),Et=Math.min(Et,(Ue.start+Ue.count)*it)),He!==null?(Qe=Math.max(Qe,0),Et=Math.min(Et,He.count)):Pt!=null&&(Qe=Math.max(Qe,0),Et=Math.min(Et,Pt.count));let un=Et-Qe;if(un<0||un===1/0)return;De.setup(ee,Q,Fe,ne,He);let jt,Zt=re;if(He!==null&&(jt=E.get(He),Zt=ve,Zt.setIndex(jt)),ee.isMesh)Q.wireframe===!0?(Te.setLineWidth(Q.wireframeLinewidth*je()),Zt.setMode(V.LINES)):Zt.setMode(V.TRIANGLES);else if(ee.isLine){let In=Q.linewidth;In===void 0&&(In=1),Te.setLineWidth(In*je()),ee.isLineSegments?Zt.setMode(V.LINES):ee.isLineLoop?Zt.setMode(V.LINE_LOOP):Zt.setMode(V.LINE_STRIP)}else ee.isPoints?Zt.setMode(V.POINTS):ee.isSprite&&Zt.setMode(V.TRIANGLES);if(ee.isBatchedMesh)if(gt.get("WEBGL_multi_draw"))Zt.renderMultiDraw(ee._multiDrawStarts,ee._multiDrawCounts,ee._multiDrawCount);else{let In=ee._multiDrawStarts,Ze=ee._multiDrawCounts,Un=ee._multiDrawCount,Ot=He?E.get(He).bytesPerElement:1,zs=nt.get(Q).currentProgram.getUniforms();for(let Pn=0;Pn<Un;Pn++)zs.setValue(V,"_gl_DrawID",Pn),Zt.render(In[Pn]/Ot,Ze[Pn])}else if(ee.isInstancedMesh)Zt.renderInstances(Qe,un,ee.count);else if(ne.isInstancedBufferGeometry){let In=ne._maxInstanceCount!==void 0?ne._maxInstanceCount:1/0,Ze=Math.min(ne.instanceCount,In);Zt.renderInstances(Qe,un,Ze)}else Zt.render(Qe,un)};function ko(R,q,ne,Q){G!==null&&R.isNodeMaterial&&G.setObject(Q,R),we===!0&&ae.setState(R,ne,!1),R.transparent===!0&&R.side===Yt&&R.forceSinglePass===!1?(R.side=vn,R.needsUpdate=!0,dt(R,q,Q),R.side=As,R.needsUpdate=!0,dt(R,q,Q),R.side=Yt):dt(R,q,Q)}this.compile=function(R,q,ne=null){ne===null&&(ne=R),G!==null&&G.renderStart(R,q,ne),w=oe.get(ne),w.init(q),y.push(w),ne.traverseVisible(function(ee){ee.isLight&&ee.layers.test(q.layers)&&(w.pushLight(ee),ee.castShadow&&w.pushShadow(ee))}),R!==ne&&R.traverseVisible(function(ee){ee.isLight&&ee.layers.test(q.layers)&&(w.pushLight(ee),ee.castShadow&&w.pushShadow(ee))}),w.setupLights(),G!==null&&G.updateLights(w.state.lightsArray),Ae=this.localClippingEnabled,we=ae.init(this.clippingPlanes,Ae),we===!0&&ae.setGlobalState(this.clippingPlanes,q),G!==null&&Pe.render(w.state.shadowsArray,ne,q);let Q=new Set;return R.traverse(function(ee){if(!(ee.isMesh||ee.isPoints||ee.isLine||ee.isSprite))return;let Ue=ee.material;if(Ue)if(Array.isArray(Ue))for(let Ye=0;Ye<Ue.length;Ye++){let Fe=Ue[Ye];ko(Fe,ne,q,ee),Q.add(Fe)}else ko(Ue,ne,q,ee),Q.add(Ue)}),w=y.pop(),G!==null&&G.renderEnd(),Q},this.compileAsync=function(R,q,ne=null){let Q=this.compile(R,q,ne);return new Promise(ee=>{function Ue(){if(Q.forEach(function(Ye){let He=nt.get(Ye).currentProgram;(He===void 0||He.isReady())&&Q.delete(Ye)}),Q.size===0){ee(R);return}setTimeout(Ue,10)}gt.get("KHR_parallel_shader_compile")!==null?Ue():setTimeout(Ue,10)})};let cr=null;function Oo(R){cr&&cr(R)}function P(){me.stop()}function H(){me.start()}let me=new Sp;me.setAnimationLoop(Oo),typeof self<"u"&&me.setContext(self),this.setAnimationLoop=function(R){cr=R,be.setAnimationLoop(R),R===null?me.stop():me.start()},be.addEventListener("sessionstart",P),be.addEventListener("sessionend",H),this.render=function(R,q){if(q!==void 0&&q.isCamera!==!0){lt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;G!==null&&G.renderStart(R,q);let ne=be.enabled===!0&&be.isPresenting===!0,Q=C!==null&&(L===null||ne)&&C.begin(I,L);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),be.enabled===!0&&be.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(be.cameraAutoUpdate===!0&&be.updateCamera(q),q=be.getCamera()),R.isScene===!0&&R.onBeforeRender(I,R,q,L),w=oe.get(R,y.length),w.init(q),w.state.textureUnits=ut.getTextureUnits(),y.push(w),Ce.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),q.isArrayCamera?Me.setFromArrayCamera(q):se.setFromProjectionMatrix(Ce,ai,q.reversedDepth),Ae=this.localClippingEnabled,we=ae.init(this.clippingPlanes,Ae),T=ze.get(R,v.length),T.init(),v.push(T),this.info.render.frame++,be.enabled===!0&&be.isPresenting===!0){let Ye=I.xr.getDepthSensingMesh();Ye!==null&&le(Ye,q,-1/0,I.sortObjects)}le(R,q,0,I.sortObjects),T.finish(),G!==null&&G.updateLights(w.state.lightsArray),I.sortObjects===!0&&T.sort(ie,ce),yt=be.enabled===!1||be.isPresenting===!1||be.hasDepthSensing()===!1,yt&&Ge.addToRenderList(T,R),this.info.autoReset===!0&&this.info.reset(),we===!0&&ae.beginShadows();let ee=w.state.shadowsArray;if(Pe.render(ee,R,q),we===!0&&ae.endShadows(),(Q&&C.hasRenderPass())===!1){let Ye=T.opaque,Fe=T.transmissive;if(w.setupLights(),q.isArrayCamera){let He=q.cameras;if(Fe.length>0)for(let it=0,ft=He.length;it<ft;it++){let Pt=He[it];bt(Ye,Fe,R,Pt)}yt&&Ge.render(R);for(let it=0,ft=He.length;it<ft;it++){let Pt=He[it];Xe(T,R,Pt,Pt.viewport)}}else Fe.length>0&&bt(Ye,Fe,R,q),yt&&Ge.render(R),Xe(T,R,q)}L!==null&&S===0&&(ut.updateMultisampleRenderTarget(L),ut.updateRenderTargetMipmap(L)),Q&&C.end(I),R.isScene===!0&&R.onAfterRender(I,R,q),De.resetDefaultState(),D=-1,W=null,y.pop(),y.length>0?(w=y[y.length-1],ut.setTextureUnits(w.state.textureUnits),we===!0&&ae.setGlobalState(I.clippingPlanes,w.state.camera)):w=null,v.pop(),v.length>0?T=v[v.length-1]:T=null,G!==null&&G.renderEnd()};function le(R,q,ne,Q){if(R.visible===!1)return;if(R.layers.test(q.layers)){if(R.isGroup)ne=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(q);else if(R.isLight)w.pushLight(R),R.castShadow&&w.pushShadow(R);else if(R.isSprite){let Ye=q.isArrayCamera?Me:se;if(!R.frustumCulled||R.intersectsFrustum(Ye)){Q&&qe.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Ce);let Fe=xe.update(R),He=R.material;He.visible&&T.push(R,Fe,He,ne,qe.z,null,q)}}else if(R.isMesh||R.isLine||R.isPoints){let Ye=q.isArrayCamera?Me:se;if(!R.frustumCulled||R.intersectsFrustum(Ye)){let Fe=xe.update(R),He=R.material;if(Q&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),qe.copy(R.boundingSphere.center)):(Fe.boundingSphere===null&&Fe.computeBoundingSphere(),qe.copy(Fe.boundingSphere.center)),qe.applyMatrix4(R.matrixWorld).applyMatrix4(Ce)),Array.isArray(He)){let it=Fe.groups;for(let ft=0,Pt=it.length;ft<Pt;ft++){let Qe=it[ft],Et=He[Qe.materialIndex];Et&&Et.visible&&T.push(R,Fe,Et,ne,qe.z,Qe,q)}}else He.visible&&T.push(R,Fe,He,ne,qe.z,null,q)}}}let Ue=R.children;for(let Ye=0,Fe=Ue.length;Ye<Fe;Ye++)le(Ue[Ye],q,ne,Q)}function Xe(R,q,ne,Q){let{opaque:ee,transmissive:Ue,transparent:Ye}=R;w.setupLightsView(ne),we===!0&&ae.setGlobalState(I.clippingPlanes,ne),Q&&Te.viewport(j.copy(Q)),ee.length>0&&_t(ee,q,ne),Ue.length>0&&_t(Ue,q,ne),Ye.length>0&&_t(Ye,q,ne),Te.buffers.depth.setTest(!0),Te.buffers.depth.setMask(!0),Te.buffers.color.setMask(!0),Te.setPolygonOffset(!1)}function bt(R,q,ne,Q){if((ne.isScene===!0?ne.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[Q.id]===void 0){let Qe=gt.has("EXT_color_buffer_half_float")||gt.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[Q.id]=new an(1,1,{generateMipmaps:!0,type:Qe?mn:Dn,minFilter:rs,samples:Math.max(4,St.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ct.workingColorSpace})}let Ue=w.state.transmissionRenderTarget[Q.id],Ye=Q.viewport||j;Ue.setSize(Ye.z*I.transmissionResolutionScale,Ye.w*I.transmissionResolutionScale);let Fe=I.getRenderTarget(),He=I.getActiveCubeFace(),it=I.getActiveMipmapLevel();I.setRenderTarget(Ue),I.getClearColor(Y),pe=I.getClearAlpha(),pe<1&&I.setClearColor(16777215,.5),I.clear(),yt&&Ge.render(ne);let ft=I.toneMapping;I.toneMapping=Ni;let Pt=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),w.setupLightsView(Q),we===!0&&ae.setGlobalState(I.clippingPlanes,Q),_t(R,ne,Q),ut.updateMultisampleRenderTarget(Ue),ut.updateRenderTargetMipmap(Ue),gt.has("WEBGL_multisampled_render_to_texture")===!1){let Qe=!1;for(let Et=0,un=q.length;Et<un;Et++){let jt=q[Et],{object:Zt,geometry:In,material:Ze,group:Un}=jt;if(Ze.side===Yt&&Zt.layers.test(Q.layers)){let Ot=Ze.side;Ze.side=vn,Ze.needsUpdate=!0,Ht(Zt,ne,Q,In,Ze,Un),Ze.side=Ot,Ze.needsUpdate=!0,Qe=!0}}Qe===!0&&(ut.updateMultisampleRenderTarget(Ue),ut.updateRenderTargetMipmap(Ue))}I.setRenderTarget(Fe,He,it),I.setClearColor(Y,pe),Pt!==void 0&&(Q.viewport=Pt),I.toneMapping=ft}function _t(R,q,ne){let Q=q.isScene===!0?q.overrideMaterial:null;for(let ee=0,Ue=R.length;ee<Ue;ee++){let Ye=R[ee],{object:Fe,geometry:He,group:it}=Ye,ft=Ye.material;ft.allowOverride===!0&&Q!==null&&(ft=Q),Fe.layers.test(ne.layers)&&Ht(Fe,q,ne,He,ft,it)}}function Ht(R,q,ne,Q,ee,Ue){G!==null&&ee.isNodeMaterial&&G.setObject(R,ee),R.onBeforeRender(I,q,ne,Q,ee,Ue),R.modelViewMatrix.multiplyMatrices(ne.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),ee.onBeforeRender(I,q,ne,Q,R,Ue),ee.transparent===!0&&ee.side===Yt&&ee.forceSinglePass===!1?(ee.side=vn,ee.needsUpdate=!0,I.renderBufferDirect(ne,q,Q,ee,R,Ue),ee.side=As,ee.needsUpdate=!0,I.renderBufferDirect(ne,q,Q,ee,R,Ue),ee.side=Yt):I.renderBufferDirect(ne,q,Q,ee,R,Ue),R.onAfterRender(I,q,ne,Q,ee,Ue)}function ge(R){let q=0;for(let ne of R)ne.texture!==null&&q++;return q}function dt(R,q,ne){q.isScene!==!0&&(q=pt);let Q=nt.get(R),ee=w.state.lights,Ue=w.state.shadowsArray,Ye=ee.state.version,Fe=he.getParameters(R,ee.state,Ue,q,ne,w.state.lightProbeGridArray),He=he.getProgramCacheKey(Fe),it=Q.programs;Q.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?q.environment:null,Q.fog=q.fog;let ft=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;Q.envMap=z.get(R.envMap||Q.environment,ft),Q.envMapRotation=Q.environment!==null&&R.envMap===null?q.environmentRotation:R.envMapRotation,it===void 0&&(R.addEventListener("dispose",vt),it=new Map,Q.programs=it,Q.programVariants=new Map);let Pt=it.get(He);if(Pt!==void 0){if(Q.currentProgram===Pt&&Q.lightsStateVersion===Ye)return Kn(R,Fe),Pt}else Fe.uniforms=he.getUniforms(R),G!==null&&R.isNodeMaterial&&G.build(R,ne,Fe),R.onBeforeCompile(Fe,I),Pt=he.acquireProgram(Fe,He),it.set(He,Pt),Q.uniforms=Fe.uniforms;let Qe=Q.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Qe.clippingPlanes=ae.uniform),Kn(R,Fe),Q.needsLights=Go(R),Q.lightsStateVersion=Ye,Q.needsLights&&(Qe.ambientLightColor.value=ee.state.ambient,Qe.sunLights.value=ee.state.sun,Qe.sunLightShadows.value=ee.state.sunShadow,Qe.directionalLights.value=ee.state.directional,Qe.directionalLightShadows.value=ee.state.directionalShadow,Qe.spotLights.value=ee.state.spot,Qe.spotLightShadows.value=ee.state.spotShadow,Qe.rectAreaLights.value=ee.state.rectArea,Qe.ltc_1.value=ee.state.rectAreaLTC1,Qe.ltc_2.value=ee.state.rectAreaLTC2,Qe.pointLights.value=ee.state.point,Qe.pointLightShadows.value=ee.state.pointShadow,Qe.hemisphereLights.value=ee.state.hemi,Qe.sunShadowMatrix.value=ee.state.sunShadowMatrix,Qe.sunShadowCascade.value=ee.state.sunShadowCascade,Qe.directionalShadowMatrix.value=ee.state.directionalShadowMatrix,Qe.spotLightMatrix.value=ee.state.spotLightMatrix,Qe.spotLightMap.value=ee.state.spotLightMap,Qe.pointShadowMatrix.value=ee.state.pointShadowMatrix),Q.numLightProbeGrids=ge(w.state.lightProbeGridArray),Q.currentProgram=Pt,Q.uniformsList=null,Pt}function rn(R,q,ne,Q,ee){let Ue=nt.get(R),Ye=Ue.currentProgram.id+","+Q+","+ee,Fe=Ue.programVariants.get(Ye);return Fe===void 0?(Fe=dt(R,q,ne),Ue.programVariants.set(Ye,Fe)):(Ue.currentProgram=Fe,Ue.uniformsList=null,Ue.outputColorSpace=Q,Ue.toneMapping=ee),Fe}function dn(R){if(R.uniformsList===null){let q=R.currentProgram.getUniforms();R.uniformsList=Zr.seqWithValue(q.seq,R.uniforms)}return R.uniformsList}function Kn(R,q){let ne=nt.get(R);ne.outputColorSpace=q.outputColorSpace,ne.batching=q.batching,ne.batchingColor=q.batchingColor,ne.instancing=q.instancing,ne.instancingColor=q.instancingColor,ne.instancingMorph=q.instancingMorph,ne.skinning=q.skinning,ne.morphTargets=q.morphTargets,ne.morphNormals=q.morphNormals,ne.morphColors=q.morphColors,ne.morphTargetsCount=q.morphTargetsCount,ne.numClippingPlanes=q.numClippingPlanes,ne.numIntersection=q.numClipIntersection,ne.vertexAlphas=q.vertexAlphas,ne.vertexTangents=q.vertexTangents,ne.toneMapping=q.toneMapping}function oa(R,q,ne,Q,ee){q.isScene!==!0&&(q=pt),ut.resetTextureUnits();let Ue=q.fog,Ye=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial?q.environment:null,Fe=L===null?I.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:Ct.workingColorSpace,He=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial&&!Q.envMap||Q.isMeshPhongMaterial&&!Q.envMap,it=z.get(Q.envMap||Ye,He),ft=Q.vertexColors===!0&&!!ne.attributes.color&&ne.attributes.color.itemSize===4,Pt=!!ne.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),Qe=!!ne.morphAttributes.position,Et=!!ne.morphAttributes.normal,un=!!ne.morphAttributes.color,jt=Ni;Q.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(jt=I.toneMapping);let Zt=ne.morphAttributes.position||ne.morphAttributes.normal||ne.morphAttributes.color,In=Zt!==void 0?Zt.length:0,Ze=nt.get(Q),Un=w.state.lights;if(we===!0&&(Ae===!0||R!==W)){let Qt=R===W&&Q.id===D;ae.setState(Q,R,Qt)}let Ot=!1,zs=!1;Q.version===Ze.__version?Ze.needsLights&&Ze.lightsStateVersion!==Un.state.version||ee.isBatchedMesh&&Ze.batching===!1||!ee.isBatchedMesh&&Ze.batching===!0||ee.isBatchedMesh&&Ze.batchingColor===!0&&ee._colorsTexture===null||ee.isBatchedMesh&&Ze.batchingColor===!1&&ee._colorsTexture!==null||ee.isInstancedMesh&&Ze.instancing===!1||!ee.isInstancedMesh&&Ze.instancing===!0||ee.isSkinnedMesh&&Ze.skinning===!1||!ee.isSkinnedMesh&&Ze.skinning===!0||ee.isInstancedMesh&&Ze.instancingColor===!0&&ee.instanceColor===null||ee.isInstancedMesh&&Ze.instancingColor===!1&&ee.instanceColor!==null||ee.isInstancedMesh&&Ze.instancingMorph===!0&&ee.morphTexture===null||ee.isInstancedMesh&&Ze.instancingMorph===!1&&ee.morphTexture!==null||Ze.envMap!==it||Q.fog===!0&&Ze.fog!==Ue||Ze.numClippingPlanes!==void 0&&(Ze.numClippingPlanes!==ae.numPlanes||Ze.numIntersection!==ae.numIntersection)||Ze.vertexAlphas!==ft||Ze.vertexTangents!==Pt||Ze.morphTargets!==Qe||Ze.morphNormals!==Et||Ze.morphColors!==un||Ze.morphTargetsCount!==In||Ze.numLightProbeGrids!==ge(w.state.lightProbeGridArray)?Ot=!0:(Ze.outputColorSpace!==Fe||Ze.toneMapping!==jt)&&(zs=!0):(Ot=!0,Ze.__version=Q.version);let Pn=Ze.currentProgram;(Ot===!0||zs===!0)&&(Pn=zs===!0?rn(Q,q,ee,Fe,jt):dt(Q,q,ee),G&&Q.isNodeMaterial&&G.onUpdateProgram(Q,Pn,Ze));let Vo=!1,fs=!1,Ls=!1,Lt=Pn.getUniforms(),_n=Ze.uniforms;if(Te.useProgram(Pn.program)&&(Vo=!0,fs=!0,Ls=!0),Q.id!==D&&(D=Q.id,fs=!0),Vo||W!==R){Te.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),Lt.setValue(V,"projectionMatrix",R.projectionMatrix),Lt.setValue(V,"viewMatrix",R.matrixWorldInverse);let gn=Lt.map.cameraPosition;gn!==void 0&&gn.setValue(V,tt.setFromMatrixPosition(R.matrixWorld)),St.logarithmicDepthBuffer&&Lt.setValue(V,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&Lt.setValue(V,"isOrthographic",R.isOrthographicCamera===!0),W!==R&&(W=R,fs=!0,Ls=!0)}if(Ze.needsLights&&(Un.state.sunShadowMap.length>0&&Lt.setValue(V,"sunShadowMap",Un.state.sunShadowMap,ut),Un.state.directionalShadowMap.length>0&&Lt.setValue(V,"directionalShadowMap",Un.state.directionalShadowMap,ut),Un.state.spotShadowMap.length>0&&Lt.setValue(V,"spotShadowMap",Un.state.spotShadowMap,ut),Un.state.pointShadowMap.length>0&&Lt.setValue(V,"pointShadowMap",Un.state.pointShadowMap,ut)),ee.isSkinnedMesh){Lt.setOptional(V,ee,"bindMatrix"),Lt.setOptional(V,ee,"bindMatrixInverse");let Qt=ee.skeleton;Qt&&(Qt.boneTexture===null&&Qt.computeBoneTexture(),Lt.setValue(V,"boneTexture",Qt.boneTexture,ut))}ee.isBatchedMesh&&(Lt.setOptional(V,ee,"batchingTexture"),Lt.setValue(V,"batchingTexture",ee._matricesTexture,ut),Lt.setOptional(V,ee,"batchingIdTexture"),Lt.setValue(V,"batchingIdTexture",ee._indirectTexture,ut),Lt.setOptional(V,ee,"batchingColorTexture"),ee._colorsTexture!==null&&Lt.setValue(V,"batchingColorTexture",ee._colorsTexture,ut));let ui=ne.morphAttributes;if((ui.position!==void 0||ui.normal!==void 0||ui.color!==void 0)&&B.update(ee,ne,Pn),(fs||Ze.receiveShadow!==ee.receiveShadow)&&(Ze.receiveShadow=ee.receiveShadow,Lt.setValue(V,"receiveShadow",ee.receiveShadow)),(Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial)&&Q.envMap===null&&q.environment!==null&&(_n.envMapIntensity.value=q.environmentIntensity),_n.dfgLUT!==void 0&&(_n.dfgLUT.value=Oy()),fs){if(Lt.setValue(V,"toneMappingExposure",I.toneMappingExposure),Ze.needsLights&&Bo(_n,Ls),Ue&&Q.fog===!0&&Ie.refreshFogUniforms(_n,Ue),Ie.refreshMaterialUniforms(_n,Q,J,Z,w.state.transmissionRenderTarget[R.id]),Ze.needsLights&&Ze.numLightProbeGrids>0){let Qt=_,gn=0;for(let wi of w.state.lightProbeGridArray)wi.texture!==null&&(Qt.textures[gn]=wi.texture,Qt.min[gn]=wi.boundingBox.min,Qt.max[gn]=wi.boundingBox.max,Qt.resolution[gn]=wi.resolution,Qt.intensity[gn]=wi.intensity,gn++);for(let wi in Qt)Qt[wi].length=gn;_n.probesSH.value=Qt.textures,_n.probesMin.value=Qt.min,_n.probesMax.value=Qt.max,_n.probesResolution.value=Qt.resolution,_n.probesIntensity.value=Qt.intensity}Zr.upload(V,dn(Ze),_n,ut)}if(Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(Zr.upload(V,dn(Ze),_n,ut),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&Lt.setValue(V,"center",ee.center),Lt.setValue(V,"modelViewMatrix",ee.modelViewMatrix),Lt.setValue(V,"normalMatrix",ee.normalMatrix),Lt.setValue(V,"modelMatrix",ee.matrixWorld),Q.uniformsGroups!==void 0){let Qt=Q.uniformsGroups;for(let gn=0,wi=Qt.length;gn<wi;gn++){let gd=Qt[gn];Oe.update(gd,Pn),Oe.bind(gd,Pn)}}return Pn}function Bo(R,q){R.ambientLightColor.needsUpdate=q,R.sunLights.needsUpdate=q,R.sunLightShadows.needsUpdate=q,R.directionalLights.needsUpdate=q,R.directionalLightShadows.needsUpdate=q,R.pointLights.needsUpdate=q,R.pointLightShadows.needsUpdate=q,R.spotLights.needsUpdate=q,R.spotLightShadows.needsUpdate=q,R.rectAreaLights.needsUpdate=q,R.hemisphereLights.needsUpdate=q}function Go(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(R,q,ne){let Q=nt.get(R);Q.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,Q.__autoAllocateDepthBuffer===!1&&(Q.__useRenderToTexture=!1),nt.get(R.texture).__webglTexture=q,nt.get(R.depthTexture).__webglTexture=Q.__autoAllocateDepthBuffer?void 0:ne,Q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,q){let ne=nt.get(R);ne.__webglFramebuffer=q,ne.__useDefaultFramebuffer=q===void 0},this.setRenderTarget=function(R,q=0,ne=0){L=R,A=q,S=ne;let Q=null,ee=!1,Ue=!1;if(R){let Fe=nt.get(R);if(Fe.__useDefaultFramebuffer!==void 0){Te.bindFramebuffer(V.FRAMEBUFFER,Fe.__webglFramebuffer),j.copy(R.viewport),te.copy(R.scissor),_e=R.scissorTest,Te.viewport(j),Te.scissor(te),Te.setScissorTest(_e),D=-1;return}else if(Fe.__webglFramebuffer===void 0)ut.setupRenderTarget(R);else if(Fe.__hasExternalTextures)ut.rebindTextures(R,nt.get(R.texture).__webglTexture,nt.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let ft=R.depthTexture;if(Fe.__boundDepthTexture!==ft){if(ft!==null&&nt.has(ft)&&(R.width!==ft.image.width||R.height!==ft.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ut.setupDepthRenderbuffer(R)}}let He=R.texture;(He.isData3DTexture||He.isDataArrayTexture||He.isCompressedArrayTexture)&&(Ue=!0);let it=nt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(it[q])?Q=it[q][ne]:Q=it[q],ee=!0):R.samples>0&&ut.useMultisampledRTT(R)===!1?Q=nt.get(R).__webglMultisampledFramebuffer:Array.isArray(it)?Q=it[ne]:Q=it,j.copy(R.viewport),te.copy(R.scissor),_e=R.scissorTest}else j.copy(ue).multiplyScalar(J).round(),te.copy(ye).multiplyScalar(J).round(),_e=Re;if(ne!==0&&(Q=k),Te.bindFramebuffer(V.FRAMEBUFFER,Q)&&Te.drawBuffers(R,Q),Te.viewport(j),Te.scissor(te),Te.setScissorTest(_e),ee){let Fe=nt.get(R.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+q,Fe.__webglTexture,ne)}else if(Ue){let Fe=q;for(let He=0;He<R.textures.length;He++){let it=nt.get(R.textures[He]);V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+He,it.__webglTexture,ne,Fe)}}else if(R!==null&&ne!==0){let Fe=nt.get(R.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Fe.__webglTexture,ne)}D=-1};function md(R){let q=nt.get(R);return(q.__readFormat!==R.format||q.__readType!==R.type)&&(q.__readFormat=R.format,q.__readType=R.type,q.__formatReadable=St.textureFormatReadable(R.format),q.__typeReadable=St.textureTypeReadable(R.type)),q}this.readRenderTargetPixels=function(R,q,ne,Q,ee,Ue,Ye,Fe=0){if(!(R&&R.isWebGLRenderTarget)){lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let He=nt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ye!==void 0&&(He=He[Ye]),Array.isArray(He)&&(He=He[0]),He){let it=Te.getBoundFramebuffer(V.READ_FRAMEBUFFER);Te.bindFramebuffer(V.READ_FRAMEBUFFER,He);try{let ft=R.textures[Fe],Pt=ft.format,Qe=ft.type;R.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+Fe);let Et=md(ft);if(Et.__formatReadable===!1){lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Et.__typeReadable===!1){lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=R.width-Q&&ne>=0&&ne<=R.height-ee&&V.readPixels(q,ne,Q,ee,Se.convert(Pt),Se.convert(Qe),Ue)}finally{Te.bindFramebuffer(V.READ_FRAMEBUFFER,it)}}},this.readRenderTargetPixelsAsync=async function(R,q,ne,Q,ee,Ue,Ye,Fe=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let He=nt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ye!==void 0&&(He=He[Ye]),Array.isArray(He)&&(He=He[0]),He)if(q>=0&&q<=R.width-Q&&ne>=0&&ne<=R.height-ee){let it=Te.getBoundFramebuffer(V.READ_FRAMEBUFFER);Te.bindFramebuffer(V.READ_FRAMEBUFFER,He);let ft=R.textures[Fe],Pt=ft.format,Qe=ft.type;R.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+Fe);let Et=md(ft);if(Et.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Et.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let un=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,un),V.bufferData(V.PIXEL_PACK_BUFFER,Ue.byteLength,V.STREAM_READ),V.readPixels(q,ne,Q,ee,Se.convert(Pt),Se.convert(Qe),0),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),Te.bindFramebuffer(V.READ_FRAMEBUFFER,it);let jt=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await qf(V,jt,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,un),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,Ue),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),V.deleteBuffer(un),V.deleteSync(jt),Ue}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,q=null,ne=0){let Q=Math.pow(2,-ne),ee=Math.floor(R.image.width*Q),Ue=Math.floor(R.image.height*Q),Ye=q!==null?q.x:0,Fe=q!==null?q.y:0;ut.setTexture2D(R,0),Te.activeTexture(V.TEXTURE0),V.copyTexSubImage2D(V.TEXTURE_2D,ne,0,0,Ye,Fe,ee,Ue),Te.unbindTexture()},this.copyTextureToTexture=function(R,q,ne=null,Q=null,ee=0,Ue=0){let Ye,Fe,He,it,ft,Pt,Qe,Et,un,jt=R.isCompressedTexture?R.mipmaps[Ue]:R.image;if(ne!==null)Ye=ne.max.x-ne.min.x,Fe=ne.max.y-ne.min.y,He=ne.isBox3?ne.max.z-ne.min.z:1,it=ne.min.x,ft=ne.min.y,Pt=ne.isBox3?ne.min.z:0;else{let Lt=Math.pow(2,-ee);Ye=Math.floor(R.width*Lt),Fe=Math.floor(R.height*Lt),R.isDataArrayTexture?He=jt.depth:R.isData3DTexture?He=Math.floor(jt.depth*Lt):He=1,it=0,ft=0,Pt=0}Q!==null?(Qe=Q.x,Et=Q.y,un=Q.z):(Qe=0,Et=0,un=0);let Zt=Se.convert(q.format),In=Se.convert(q.type),Ze;q.isData3DTexture?(ut.setTexture3D(q,0),Ze=V.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(ut.setTexture2DArray(q,0),Ze=V.TEXTURE_2D_ARRAY):(ut.setTexture2D(q,0),Ze=V.TEXTURE_2D),Te.activeTexture(V.TEXTURE0),Te.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,q.flipY),Te.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),Te.pixelStorei(V.UNPACK_ALIGNMENT,q.unpackAlignment);let Un=Te.getParameter(V.UNPACK_ROW_LENGTH),Ot=Te.getParameter(V.UNPACK_IMAGE_HEIGHT),zs=Te.getParameter(V.UNPACK_SKIP_PIXELS),Pn=Te.getParameter(V.UNPACK_SKIP_ROWS),Vo=Te.getParameter(V.UNPACK_SKIP_IMAGES);Te.pixelStorei(V.UNPACK_ROW_LENGTH,jt.width),Te.pixelStorei(V.UNPACK_IMAGE_HEIGHT,jt.height),Te.pixelStorei(V.UNPACK_SKIP_PIXELS,it),Te.pixelStorei(V.UNPACK_SKIP_ROWS,ft),Te.pixelStorei(V.UNPACK_SKIP_IMAGES,Pt);let fs=R.isDataArrayTexture||R.isData3DTexture,Ls=q.isDataArrayTexture||q.isData3DTexture;if(R.isDepthTexture){let Lt=nt.get(R),_n=nt.get(q),ui=nt.get(Lt.__renderTarget),Qt=nt.get(_n.__renderTarget);Te.bindFramebuffer(V.READ_FRAMEBUFFER,ui.__webglFramebuffer),Te.bindFramebuffer(V.DRAW_FRAMEBUFFER,Qt.__webglFramebuffer);for(let gn=0;gn<He;gn++)fs&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,nt.get(R).__webglTexture,ee,Pt+gn),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,nt.get(q).__webglTexture,Ue,un+gn)),V.blitFramebuffer(it,ft,it+Ye,ft+Fe,Qe,Et,Qe+Ye,Et+Fe,V.DEPTH_BUFFER_BIT,V.NEAREST);Te.bindFramebuffer(V.READ_FRAMEBUFFER,null),Te.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(ee!==0||R.isRenderTargetTexture||nt.has(R)){let Lt=nt.get(R),_n=nt.get(q);Te.bindFramebuffer(V.READ_FRAMEBUFFER,X),Te.bindFramebuffer(V.DRAW_FRAMEBUFFER,$);for(let ui=0;ui<He;ui++)fs?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Lt.__webglTexture,ee,Pt+ui):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Lt.__webglTexture,ee),Ls?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,_n.__webglTexture,Ue,un+ui):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,_n.__webglTexture,Ue),ee!==0?V.blitFramebuffer(it,ft,it+Ye,ft+Fe,Qe,Et,Qe+Ye,Et+Fe,V.COLOR_BUFFER_BIT,V.NEAREST):Ls?V.copyTexSubImage3D(Ze,Ue,Qe,Et,un+ui,it,ft,Ye,Fe):V.copyTexSubImage2D(Ze,Ue,Qe,Et,it,ft,Ye,Fe);Te.bindFramebuffer(V.READ_FRAMEBUFFER,null),Te.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else Ls?R.isDataTexture||R.isData3DTexture?V.texSubImage3D(Ze,Ue,Qe,Et,un,Ye,Fe,He,Zt,In,jt.data):q.isCompressedArrayTexture?V.compressedTexSubImage3D(Ze,Ue,Qe,Et,un,jt.width,jt.height,He,Zt,jt.data):V.texSubImage3D(Ze,Ue,Qe,Et,un,Ye,Fe,He,Zt,In,jt):R.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,Ue,Qe,Et,Ye,Fe,Zt,In,jt.data):R.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,Ue,Qe,Et,jt.width,jt.height,Zt,jt.data):V.texSubImage2D(V.TEXTURE_2D,Ue,Qe,Et,Ye,Fe,Zt,In,jt);Te.pixelStorei(V.UNPACK_ROW_LENGTH,Un),Te.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Ot),Te.pixelStorei(V.UNPACK_SKIP_PIXELS,zs),Te.pixelStorei(V.UNPACK_SKIP_ROWS,Pn),Te.pixelStorei(V.UNPACK_SKIP_IMAGES,Vo),Ue===0&&q.generateMipmaps===!0&&q.mipmapsAutoUpdate===!0&&V.generateMipmap(Ze),Te.unbindTexture()},this.initRenderTarget=function(R){nt.get(R).__webglFramebuffer===void 0&&ut.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?ut.setTextureCube(R,0):R.isData3DTexture?ut.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?ut.setTexture2DArray(R,0):ut.setTexture2D(R,0),Te.unbindTexture()},this.resetState=function(){A=0,S=0,L=null,Te.reset(),De.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ai}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ct._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ct._getUnpackColorSpace()}};var wo=new F;function li(s,e,t,n,i,r){let a=2*Math.PI*i/4,o=Math.max(r-2*i,0),l=Math.PI/4;wo.copy(e),wo[n]=0,wo.normalize();let c=.5*a/(a+o),h=1-wo.angleTo(s)/l;return Math.sign(wo[t])===1?h*c:o/(a+o)+c+c*(1-h)}var th=class s extends Rt{constructor(e=1,t=1,n=1,i=2,r=.1){let a=i*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:i,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new F,c=new F,h=new F(e,t,n).divideScalar(2).subScalar(r),f=this.attributes.position.array,u=this.attributes.normal.array,d=this.attributes.uv.array,p=f.length/6,x=new F,m=.5/a;for(let g=0,b=0;g<f.length;g+=3,b+=2)switch(l.fromArray(f,g),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),f[g+0]=h.x*Math.sign(l.x)+c.x*r,f[g+1]=h.y*Math.sign(l.y)+c.y*r,f[g+2]=h.z*Math.sign(l.z)+c.z*r,u[g+0]=c.x,u[g+1]=c.y,u[g+2]=c.z,Math.floor(g/p)){case 0:x.set(1,0,0),d[b+0]=li(x,c,"z","y",r,n),d[b+1]=1-li(x,c,"y","z",r,t);break;case 1:x.set(-1,0,0),d[b+0]=1-li(x,c,"z","y",r,n),d[b+1]=1-li(x,c,"y","z",r,t);break;case 2:x.set(0,1,0),d[b+0]=1-li(x,c,"x","z",r,e),d[b+1]=li(x,c,"z","x",r,n);break;case 3:x.set(0,-1,0),d[b+0]=1-li(x,c,"x","z",r,e),d[b+1]=1-li(x,c,"z","x",r,n);break;case 4:x.set(0,0,1),d[b+0]=1-li(x,c,"x","y",r,e),d[b+1]=1-li(x,c,"y","x",r,t);break;case 5:x.set(0,0,-1),d[b+0]=li(x,c,"x","y",r,e),d[b+1]=1-li(x,c,"y","x",r,t);break}}static fromJSON(e){return new s(e.width,e.height,e.depth,e.segments,e.radius)}};function Bi(s,e=!1){let t=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},a={},o=s[0].morphTargetsRelative,l=new Wt;l.morphTargetsRelative=o;let c=0;for(let h=0;h<s.length;++h){let f=s[h],u=0,d=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in f.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(f.attributes[p]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in f.morphAttributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[p].length!==s[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(f.morphAttributes[p]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let p;if(t)p=f.index.count;else if(f.attributes.position!==void 0)p=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(t){let h=0,f=[];for(let u=0;u<s.length;++u){let d=s[u].index;for(let p=0;p<d.count;++p)f.push(d.getX(p)+h);h+=s[u].attributes.position.count}l.setIndex(f)}for(let h in r){let f=Dp(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,f)}for(let h in a){let f=a[h][0].length;if(f!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<f;++u){let d=[];for(let x=0;x<a[h].length;++x)d.push(a[h][x][u]);let p=Dp(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function Dp(s){let e,t,n,i=-1,r=0;for(let c=0;c<s.length;++c){let h=s[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let f=h.isInterleavedBufferAttribute?Cn:h.gpuType;if(i===-1&&(i=f),i!==f)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let a=new e(r),o=new $t(a,t,n),l=0;for(let c=0;c<s.length;++c){let h=s[c];if(h.isInterleavedBufferAttribute){let f=l/t;for(let u=0,d=h.count;u<d;u++)for(let p=0;p<t;p++){let x=h.getComponent(u,p);o.setComponent(u+f,p,x)}}else a.set(h.array,l);l+=h.count*t}return i!==void 0&&(o.gpuType=i),o}var Fp=new Float64Array(1),Np=new Int32Array(Fp.buffer);function kp(s,e=1e-4){e=Math.max(e,Number.EPSILON);let t=s.getIndex(),n=Object.values(s.attributes),i=0;for(let w of n)i+=w.itemSize;let r=n.length>0?n[0].count:0,a=t?t.count:r,o=e*.5,l=Math.pow(10,Math.log10(1/e)),c=o*l,h=new Float64Array(r*i),f=0;for(let w of n){let v=w.itemSize;for(let y=0;y<r;y++)for(let C=0;C<v;C++){let I=Math.trunc(w.getComponent(y,C)*l+c)+0;h[y*i+f+C]=I===I?I:.5}f+=v}let u=1;for(;u<r*2;)u<<=1;let d=u-1,p=new Uint32Array(u).fill(4294967295),x=new Uint32Array(r).fill(4294967295),m=new Uint32Array(r),g=new Uint32Array(a),b=0;for(let w=0;w<a;w++){let v=t?t.getX(w):w,y=x[v];if(y===4294967295){let C=v*i,I=-2128831035;for(let G=0;G<i;G++)Fp[0]=h[C+G],I^=Np[0]^Np[1],I=Math.imul(I,2654435761),I^=I>>>16;I=Math.imul(I,2246822507),I^=I>>>13,I=Math.imul(I,3266489909),I^=I>>>16;let U=I&d;for(;;){let G=p[U];if(G===4294967295){m[b]=v,y=b++,p[U]=v;break}let k=G*i,X=!0;for(let $=0;$<i;$++)if(h[k+$]!==h[C+$]){X=!1;break}if(X){y=x[G];break}U=U+1&d}x[v]=y}g[w]=y}let M=m.subarray(0,b),_=new Map,T=s.clone();for(let w in s.attributes)T.setAttribute(w,Up(s.attributes[w],M,_));for(let w in s.morphAttributes)T.morphAttributes[w]=s.morphAttributes[w].map(v=>Up(v,M,_));return T.setIndex(b>65535?new qs(g.buffer,1):new Xs(g,1)),T}function Up(s,e,t=new Map){let n=s.isInterleavedBufferAttribute,i=n?s.data:s,r=n?i.stride:s.itemSize,a=n?t.get(i):void 0;if(a===void 0){let l=new i.array.constructor(e.length*r);for(let c=0;c<e.length;c++)for(let h=0;h<r;h++)l[c*r+h]=i.array[e[c]*r+h];a=n?new i.constructor(l,r,i.meshPerAttribute):new s.constructor(l,s.itemSize,s.normalized,s.meshPerAttribute),a.setUsage(i.usage),n&&t.set(i,a)}let o=n?new s.constructor(a,s.itemSize,s.offset,s.normalized):a;return o.name=s.name,n||(o.gpuType=s.gpuType),o}var At={real:!1,lite:!1},Rs=new WeakMap;function Mn(s,e={}){let t=At.lite&&!((Rs.get(s)?.metalness??0)>.2||Rs.get(s)?.varied);if(!At.real||t){let{roughness:r,metalness:a,...o}=e;return new ti({map:s,...o})}let n=Rs.get(s),i=n?.bump&&n.varied?{roughness:1,metalness:1,roughnessMap:n.bump,metalnessMap:n.bump}:{roughness:n?.roughness??.85,metalness:n?.metalness??0};return new Jn({map:s,...i,...n?.bump&&!At.lite?{bumpMap:n.bump,bumpScale:n.bumpScale??1}:{},...e})}function nh(s,e,t=0){let n=s.attributes.position,i=new Float32Array(n.count*2),r=new F,a=new F,o=new F;for(let l=0;l<n.count;l+=3){r.fromBufferAttribute(n,l),a.fromBufferAttribute(n,l+1).sub(r),o.fromBufferAttribute(n,l+2).sub(r),a.cross(o);let c=Math.abs(a.x),h=Math.abs(a.y),f=Math.abs(a.z);for(let u=l;u<l+3;u++){let d=n.getX(u),p=n.getY(u),x=n.getZ(u);i[u*2]=(c>h&&c>f?x:d)*e+t,i[u*2+1]=(h>c&&h>f?x:p)*e+t*.7}}return s.setAttribute("uv",new $t(i,2)),s}function Op(s,e,t,n,i){let r=Math.min(s,e,t),a=new th(s,e,t,r>.3&&Math.max(s,e,t)>.9?2:1,Math.min(.07,r*.3));return a.clearGroups(),nh(a.index?a.toNonIndexed():a,n,i)}var To=(s,e,t,n)=>(It(s*n+31,e*n+t*n*.7+17)+It(t*n+57,e*n-s*n*.6+91))/2-.5;function Ao(s,e,t,n,i=9){let r=kp(new oi(1,i).deleteAttribute("uv").deleteAttribute("normal")),a=r.attributes.position,o=new F,l=fn(s),c=l()*50;for(let h=0;h<a.count;h++){o.fromBufferAttribute(a,h);let f=1-e,u=Math.max(Math.abs(o.x),Math.abs(o.y),Math.abs(o.z));o.multiplyScalar(f+e/u*.85);let d=t*(It(Math.floor(o.y*7+To(o.x,o.y,o.z,1.5)*3)*3.7+c,5)-.5),p=1+To(o.x+c,o.y,o.z,1.3)*.6+To(o.x,o.y+c,o.z,3.5)*.24+To(o.x,o.y,o.z+c,9)*.09;o.x*=p+d,o.z*=p+d,o.y*=1+To(o.x+c,3,o.z,1.6)*.4,a.setXYZ(h,o.x,o.y,o.z)}return r.computeVertexNormals(),nh(r.toNonIndexed(),n,l())}function Ku(s,e,t,n){let i=s.attributes.position,r=s.attributes.normal,a=new F;for(let o=0;o<i.count;o++)a.set(i.getX(o)-e,i.getY(o)-t,i.getZ(o)-n).normalize(),a.y+=.5,a.normalize(),r.setXYZ(o,a.x,a.y,a.z);return s}var Qr={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var On=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},By=new js(-1,1,1,-1,0,1),ju=class extends Wt{constructor(){super(),this.setAttribute("position",new ht([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ht([0,2,0,0,2,0],2))}},Gy=new ju,Gi=class{constructor(e){this._mesh=new ke(Gy,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,By)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var ea=class extends On{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof on?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=os.clone(e.uniforms),this.material=new on({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Gi(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Eo=class extends On{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let i=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),r.buffers.stencil.setFunc(i.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(i.EQUAL,1,4294967295),r.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),r.buffers.stencil.setLocked(!0)}},ih=class extends On{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var sh=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new de);this._width=n.width,this._height=n.height,t=new an(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:mn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new ea(Qr),this.copyPass.material.blending=is,this.timer=new no}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let i=0,r=this.passes.length;i<r;i++){let a=this.passes[i];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Eo!==void 0&&(a instanceof Eo?n=!0:a instanceof ih&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new de);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,i)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var rh=class extends On{constructor(e,t,n=null,i=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Le}render(e,t,n){let i=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=i}};var Bp={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Le(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var ta=class s extends On{constructor(e,t=1,n,i){super(),this.strength=t,this.radius=n,this.threshold=i,this.resolution=e!==void 0?new de(e.x,e.y):new de(256,256),this.clearColor=new Le(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new an(r,a,{type:mn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let f=new an(r,a,{type:mn,depthBuffer:!1});f.texture.name="UnrealBloomPass.h"+h,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);let u=new an(r,a,{type:mn,depthBuffer:!1});u.texture.name="UnrealBloomPass.v"+h,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),r=Math.round(r/2),a=Math.round(a/2)}let o=Bp;this.highPassUniforms=os.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new on({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new de(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new F(1,1,1),new F(1,1,1),new F(1,1,1),new F(1,1,1),new F(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=os.clone(Qr.uniforms),this.blendMaterial=new on({uniforms:this.copyUniforms,vertexShader:Qr.vertexShader,fragmentShader:Qr.fragmentShader,premultipliedAlpha:!0,blending:Xt,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Le,this._oldClearAlpha=1,this._basic=new et,this._fsQuad=new Gi(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),i=Math.round(t/2);this.renderTargetBright.setSize(n,i);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,i),this.renderTargetsVertical[r].setSize(n,i),this.separableBlurMaterials[r].uniforms.invSize.value=new de(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(e,t,n,i,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=s.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=s.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let a=0;a<e;a++)t.push(.39894*Math.exp(-.5*a*a/(n*n))/n);let i=[],r=[];for(let a=1;a<e;a+=2){let o=t[a],l=a+1<e?t[a+1]:0,c=o+l;i.push((a*o+(a+1)*l)/c),r.push(c)}return new on({defines:{KERNEL_PAIRS:i.length},uniforms:{colorTexture:{value:null},invSize:{value:new de(.5,.5)},direction:{value:new de(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:i},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new on({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};ta.BlurDirectionX=new de(1,0);ta.BlurDirectionY=new de(0,1);var Co={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var ah=class extends On{constructor(){super(),this.isOutputPass=!0,this.uniforms=os.clone(Co.uniforms),this.material=new Vr({name:Co.name,uniforms:this.uniforms,vertexShader:Co.vertexShader,fragmentShader:Co.fragmentShader}),this._fsQuad=new Gi(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Ct.getTransfer(this._outputColorSpace)===Ft&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===io?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===so?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===ro?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===tr?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===oo?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===lo?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===ao&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var hs=(s,e,t)=>{let n=Math.imul(s+t*131,374761393)+Math.imul(e,668265263);return n=Math.imul(n^n>>>13,1274126177),((n^n>>>16)>>>0)/4294967296},Gp=(s,e,t,n,i)=>{let r=s*t,a=e*n,o=Math.floor(r),l=Math.floor(a),c=r-o,h=a-l,f=c*c*(3-2*c),u=h*h*(3-2*h),d=(o%t+t)%t,p=(l%n+n)%n,x=(d+1)%t,m=(p+1)%n,g=hs(d,p,i),b=hs(x,p,i),M=hs(d,m,i),_=hs(x,m,i);return g+(b-g)*f+(M-g)*u+(g-b-M+_)*f*u},Kt=(s,e,t,n,i,r=4)=>{let a=0,o=.5,l=0;for(let c=0;c<r;c++)a+=Gp(s,e,t<<c,n<<c,i+c)*o,l+=o,o*=.5;return a/l},Bn=(s,e,t)=>{let n=Math.max(0,Math.min(1,(t-s)/(e-s)));return n*n*(3-2*n)},Gn=s=>[s>>16&255,s>>8&255,s&255],ci=(s,e,t)=>[s[0]+(e[0]-s[0])*t,s[1]+(e[1]-s[1])*t,s[2]+(e[2]-s[2])*t],hi=(s,e)=>[s[0]*e,s[1]*e,s[2]*e],cs=(s,e)=>{let t=Math.max(0,Math.min(.9999,e))*(s.length-1),n=Math.floor(t);return ci(s[n],s[n+1],t-n)};function oh(s,e=!0){let t=new Ys(s);return t.wrapS=t.wrapT=Ri,t.anisotropy=At.lite?2:8,e&&(t.colorSpace=wn),t}var lh=s=>{let e=document.createElement("canvas");return e.width=e.height=s,e};function Mi(s,e,t){At.lite&&s>128&&(s/=2);let n=lh(s),i=lh(s),r=n.getContext("2d"),a=i.getContext("2d"),o=r.createImageData(s,s),l=a.createImageData(s,s),c=!1;for(let f=0;f<s;f++)for(let u=0;u<s;u++){let d=e(u/s,f/s),p=(f*s+u)*4;o.data.set([d.c[0],d.c[1],d.c[2],d.a??255],p),d.r!==void 0&&(c=!0),l.data.set([(d.h??0)*255,(d.r??t.roughness)*255,(d.m??t.metalness??0)*255,255],p)}r.putImageData(o,0,0),a.putImageData(l,0,0);let h=oh(n);return Rs.set(h,{roughness:t.roughness,metalness:t.metalness??0,bump:t.bump?oh(i,!1):void 0,bumpScale:t.bump,varied:c}),h}function Ro(s,e,t,n=1){let i=lh(s),r=i.getContext("2d");t(r,fn(n));let a=r.getImageData(0,0,s,s),o=Gn(e);for(let c=0;c<a.data.length;c+=4){let h=a.data[c+3]/255;if(h<.98)for(let f=0;f<3;f++)a.data[c+f]=a.data[c+f]*h+o[f]*(1-h)}r.putImageData(a,0,0);let l=oh(i);return Rs.set(l,{roughness:.75,metalness:0}),l}var Io=(s,e=1)=>`rgb(${s.map(t=>Math.min(255,t*e)|0).join()})`;function Vp(){let s=(d,p,x,m=.35,g=.52)=>Mi(512,(b,M)=>{let _=b*2%1,T=M*3%1,w=Math.min(_,1-_)/2,v=Math.min(T,1-T)/3,y=1-Bn(.0015,.004,Math.min(w,v)),C=Math.abs(b*12%1-.5)/12,I=Math.abs(v-.014),U=1-Bn(.003,.0055,Math.hypot(C,I)),G=Kt(b,M,48,48,x+5,2),k=Kt(b,M,40,4,x+9,3),X=Kt(b,M,5,5,x+20,5),$=Bn(.66-p*.3,.8-p*.3,X*.72+k*.28+(y||U?.07:0)),A=Bn(.71,.74,Kt(b,M,22,22,x+33,3)),S=hi(d(b,M),.84+G*.18+k*.12);return S=ci(S,[112,104,94],A*.7),S=ci(S,cs([[52,28,17],[104,54,27],[138,78,40]],G*.6+k*.4),$),S=hi(S,(1-y*.6+U*.15)*(.62+.38*Bn(.3,.62,Kt(b,M,7,7,x+50,4)))),{c:S,h:.6-y*.6+U*.4-$*.16*G-A*.08,r:Math.min(1,Math.max($*.95,g-.12+G*.22+k*.12-A*.12)),m:Math.max(m,A*.85)*(1-$)}},{roughness:g,metalness:m,bump:1.6}),e=(d,p,x)=>{let m=Gn(d),g=Gn(p);return(b,M)=>ci(m,g,Bn(.42,.58,Kt(b,M,3,3,x,3)))},t=d=>{let p=[12032620,8217152,13678732,5916464].map(Gn);return(x,m)=>{let g=Kt(x,m,3,3,d,3),b=Kt(x,m,4,4,d+40,3),M=Kt(x,m,5,5,d+80,3);return b>.57?p[1]:M>.6?p[3]:g>.55?p[2]:p[0]}},n=d=>{let p=[10631714,5917242,7304303,12610090,3955304,9208434,6957600,11569722].map(Gn);return(x,m)=>{let g=9,b=0;for(let M=-1;M<=1;M++)for(let _=-1;_<=1;_++){let T=Math.floor(x*6)+_,w=Math.floor(m*8)+M,v=(T+6)%6,y=(w+8)%8,C=Math.max(Math.abs(x*6-T-.2-hs(v,y,d)*.6),Math.abs(m*8-w-.2-hs(v,y,d+1)*.6));C<g&&(g=C,b=hs(v,y,d+2)*8|0)}return hi(p[b],g>.52?.5:1)}},i=(d,p,x)=>{let m=d.map(Gn),g=[2899222,5006372,7637560].map(Gn);return Mi(512,(b,M)=>{let _=Kt(b,M,4,4,x+3,3)*.16,T=Math.abs(Kt(b+_,M,14,3,x,4)-.5)*3.4,w=Kt(b,M,40,20,x+7,3),v=Math.min(1,T*.8+w*.25),y=Bn(1-p-.08,1-p+.08,Kt(b,M,4,4,x+13,5)+(1-v)*.08);return{c:ci(hi(cs(m,v),.8+w*.35),hi(cs(g,w),.75+v*.4),y),h:v*(1-y*.4)+y*w*.5}},{roughness:.95,bump:4})},r=Mi(512,(d,p)=>{let x=Kt(d,p,4,4,41,6),m=1-Bn(0,.035,Math.abs(Kt(d+x*.1,p,5,5,47,4)-.5)),g=Kt(d,p,60,60,49,2),b=Bn(.6,.66,Kt(d,p,9,9,53,4)),M=hi(cs([3421231,5921362,8420720].map(Gn),x*1.4-.2),.78+g*.4);return M=ci(M,[136,140,104],b*.3),{c:hi(M,1-m*.16),h:x*.8+g*.2-m*.12}},{roughness:.92,bump:4}),a=(d,p,x)=>Ro(256,d,(m,g)=>{let b=Gn(d),M=Gn(p);m.lineCap="round",m.strokeStyle="#3a2a1c",m.lineWidth=4,m.beginPath(),m.moveTo(128,0),m.lineTo(128,235),m.stroke();for(let _=4;_<236;_+=7)for(let T of[-1,1]){let w=(1-Math.abs(_/236-.35)*1.05)*112*(.8+g()*.3);for(let v=0;v<w;v+=3.2){let y=128+T*v,C=_+v*.55;m.strokeStyle=Io(ci(b,M,g()*.7+v/w*.3)),m.lineWidth=1.5;for(let I of[-1,1])m.beginPath(),m.moveTo(y,C),m.lineTo(y+T*(4+g()*5),C+I*5+5+g()*4),m.stroke()}}},x),o=Ro(256,3820060,(d,p)=>{for(let x=0;x<330;x++){let m=p()*6.28,g=Math.sqrt(p())*112,b=128+Math.cos(m)*g,M=128+Math.sin(m)*g;d.save(),d.translate(b,M),d.rotate(p()*6.28),d.fillStyle=Io(cs([2504719,4875296,8361528].map(Gn),p())),d.beginPath(),d.ellipse(0,0,9+p()*5,4+p()*2,0,0,7),d.fill(),d.strokeStyle="#a0b46055",d.beginPath(),d.moveTo(-9,0),d.lineTo(9,0),d.stroke(),d.restore()}},5),l=Ro(256,3491868,(d,p)=>{for(let x=0;x<62;x++){let m=30+p()*196,g=90+p()*150,b=(p()-.5)*90,M=3+p()*4,_=d.createLinearGradient(0,256,0,256-g);_.addColorStop(0,"#1e2a10"),_.addColorStop(1,Io(cs([5929516,9083974,11577440].map(Gn),p()))),d.fillStyle=_,d.beginPath(),d.moveTo(m-M,256),d.quadraticCurveTo(m,256-g*.6,m+b,256-g),d.quadraticCurveTo(m+M,256-g*.55,m+M,256),d.fill()}},7),c=Ro(256,2901016,(d,p)=>{d.strokeStyle="#5c5a2a",d.lineWidth=3,d.beginPath(),d.moveTo(128,256),d.lineTo(128,8),d.stroke();for(let x=238;x>8;x-=8){let m=1-x/256,g=116*Math.sin(Math.min(1,m*1.15+.12)*Math.PI)**.8;if(g>0)for(let b of[-1,1]){d.fillStyle=Io(cs([1847312,3955746,7112248].map(Gn),m*.6+p()*.4),.6+m*.7);for(let M=0;M<g;M+=6){let _=5.5*(1-M/g)+1.5;d.beginPath(),d.ellipse(128+b*M,x-M*.32,4.4,_,b*.5,0,7),d.fill()}}}},9),h=d=>{let p=lh(128),x=p.getContext("2d"),m=x.createImageData(128,128);for(let g=0;g<128;g++)for(let b=0;b<128;b++)m.data.set([255,255,255,d(b/127,g/127)*255],(g*128+b)*4);return x.putImageData(m,0,0),oh(p)},f=d=>h((p,x)=>Math.max(0,1-Math.hypot(p-.5,x-.5)*2)**d),u=Mi(512,(d,p)=>{let x=Math.floor(p*8),m=Math.min(p*8%1,1-p*8%1),g=Kt(d+hs(x,1,3),p,5,90,61,3),b=1-Bn(.02,.06,m);return{c:hi(cs([4862496,8018490,10254928].map(Gn),g*.8+hs(x,2,3)*.3),1-b*.7),h:.7+g*.3-b*.7}},{roughness:.85,bump:2});return{liveries:[{name:"\u6C99\u6F20\u8FF7\u5F69",a:s(t(2),.1,2),b:s(t(9),.12,5),leg:s(t(14),.2,7)},{name:"\u7D05\u6A58\u93FD\u7532",a:s(e(9056028,10503206,3),.42,3),b:s(e(5461562,4672050,6),.4,6),leg:s(e(9451807,8138267,8),.5,8)},{name:"\u5783\u573E\u62FC\u88DD",a:s(n(3),.32,13),b:s(n(11),.36,15),leg:s(n(19),.4,17)}],metal:s(e(5000267,5920594,12),.3,12,.7,.48),dark:Mi(128,(d,p)=>({c:hi([34,34,37],.8+Kt(d,p,16,16,3,3)*.5)}),{roughness:.6,metalness:.5}),brass:s(e(11041848,9201200,14),.08,14,.8,.36),tyre:Mi(256,(d,p)=>{let x=Kt(d,p,30,30,6,3),m=Bn(.5,.7,Kt(d,p,5,5,8,4));return{c:ci(hi([30,29,28],.8+x*.5),[84,70,52],m*.55),h:x}},{roughness:.95,bump:1.5}),hub:Mi(256,(d,p)=>{let x=d-.5,m=p-.5,g=Math.hypot(x,m)*2,b=Math.atan2(m,x),M=Math.cos(b*8),_=Kt(d,p,20,20,7,3),T=g>.36&&g<.7&&M<.1,w=Math.abs(g-.27)<.035&&Math.cos(b*10)>.6,v=g>.84?[34,33,32]:g>.74?[132,126,116]:T?[18,17,16]:w?[150,144,132]:[96,92,86];return v=ci(v,[92,58,34],Bn(.5,.75,_)*.5),{c:hi(v,.8+_*.4),h:T?0:g>.84?.5:w?1:.75}},{roughness:.55,metalness:.4,bump:2}),wood:u,glass:Mi(64,(d,p)=>({c:ci([44,66,76],[92,122,130],Bn(.4,.6,d+p-.5))}),{roughness:.08,metalness:.6}),solar:Mi(256,(d,p)=>{let x=d*6%1,m=p*6%1,g=Math.min(x,1-x,m,1-m)<.03,b=Math.abs(d*60%1-.5)>.44;return{c:g?[150,158,170]:ci(b?[38,62,118]:[16,34,82],[44,78,150],Kt(d,p,6,6,4,2)*.6)}},{roughness:.62,metalness:.25}),hazard:Mi(256,(d,p)=>{let x=(d+p)*4%1,m=Kt(d,p,12,12,15,4),g=Bn(.56,.66,m);return{c:ci(x<.5?[196,146,38]:[34,32,29],[100,70,48],g),h:1-g}},{roughness:.6,metalness:.3,bump:.8}),pine:i([1840400,4864042,8021072],.3,21),moss:i([1972752,4208682,6182208],.62,25),leafA:a(1454110,4879428,31),leafB:o,stone:r,brick:r,grass:l,fern:c,glow:f(2.4),soft:f(2),shaft:h((d,p)=>Math.sin(d*Math.PI)**1.6*(.55+.45*Gp(d,.5,9,1,4))*Math.min(1,p*4)*Math.min(1,(1-p)*2.6))}}var Hp=()=>Ro(256,5913116,(s,e)=>{for(let t=0;t<26;t++){s.save(),s.translate(20+e()*216,20+e()*216),s.rotate(e()*6.28);let n=8+e()*8,i=4+e()*4;s.fillStyle=Io(cs([3810324,8014370,11041338,6969908].map(Gn),e())),s.beginPath(),s.moveTo(-n,0),s.quadraticCurveTo(0,-i*1.5,n,0),s.quadraticCurveTo(0,i*1.5,-n,0),s.fill(),s.strokeStyle="#2a1a0c88",s.beginPath(),s.moveTo(-n,0),s.lineTo(n,0),s.stroke(),s.restore()}},21),Wp=()=>{let s=Mi(512,(e,t)=>{let n=Kt(e,t,8,8,71,6),i=Kt(e,t,40,40,77,3),r=Bn(.6,.64,Kt(e,t,26,18,79,2)),a=.5+(n-.5)*.9+(i-.5)*.7+r*.16;return{c:hi([255,250,240],Math.max(.08,Math.min(1,a)))}},{roughness:1});return s.colorSpace=_i,s};var Po=[{x:0,z:82,mist:5221980,accent:16727962},{x:-40,z:2,mist:2069408,accent:6287615},{x:-24,z:-36,mist:3498208,accent:9422079},{x:8,z:-13,mist:7622876,accent:16743128},{x:38,z:12,mist:13666868,accent:16765018},{x:32,z:-52,mist:14177836,accent:16753978}];function ed(s){let e=[{x:Ne.x,z:Ne.z-14},s.gate];for(;e.length<6;){let i=r=>Math.min(...e.map(a=>Math.hypot(a.x-r.x,a.z-r.z)));e.push(s.camps.reduce((r,a)=>i(a)>i(r)?a:r))}let t=fn(s.seed+5),n=e.slice(2).map(i=>({q:i,k:t()})).sort((i,r)=>i.k-r.k).map(i=>i.q);[e[0],...n,e[1]].forEach((i,r)=>{Po[r].x=i.x,Po[r].z=i.z,Vn.uZone.value[r].set(i.x,i.z)})}function hh(s,e,t,n=new Le){let i=0,r=new Le;n.setRGB(0,0,0);for(let a of Po){let o=1/((s-a.x)**2+(e-a.z)**2+130)**2;i+=o,r.setHex(a[t]),n.r+=r.r*o,n.g+=r.g*o,n.b+=r.b*o}return n.multiplyScalar(1/i)}var Xp=s=>Po.map(e=>{let t=new Le(e.mist);if(s){let n=t.r*.25+t.g*.6+t.b*.15;t.lerp(new Le(n*.9,n,n*1.02),.42)}return t}),Qu={pixel:Xp(!1),real:Xp(!0)},sr=720,ch=new Float32Array(sr),td=new $s(ch,sr,1,Yr,Cn);td.wrapS=Ri;var Vn={uCamW:{value:new Mt},uCar:{value:new Bt},uSight:{value:new Bt},uClear:{value:0},uTime:{value:0},uBlock:{value:td},uBehind:{value:null},uRes:{value:new de(1,1)},uCloak:{value:0},uDread:{value:0},uZone:{value:Po.map(s=>new de(s.x,s.z))},uMist:{value:Qu.pixel}},Vy=null;function $p(s,e,t,n){Vn.uCloak.value=s,Vn.uBehind.value=e,Vn.uRes.value.set(t,n)}function nd(s){return s.onBeforeCompile=e=>{e.uniforms.uDread=Vn.uDread,e.vertexShader=`uniform float uDread;
`+e.vertexShader.replace("#include <color_vertex>",`#include <color_vertex>
  { float ph = fract(sin(dot(floor(instanceMatrix[3].xz / 3.), vec2(12.99, 78.23))) * 43758.5) * .75; vColor *= 1. - .96 * smoothstep(ph, ph + .2, uDread); }`)},s}var Hy=`
        if (uCloak > .001) {
          vec3 cn = normalize(normal); float px = uRes.y / 120.; vec2 cell = floor(gl_FragCoord.xy / px); float id = h2(cell), blink = h2(cell + floor(uTime * 5. + id * 7.) * 3.1);
          vec2 bend = cn.xy * .045 + (vec2(h2(floor(cell / 3.)), h2(floor(cell / 3.) + 9.)) - .5) * .03; // \u6BCF\u584A\u65B9\u683C\u6298\u5C04\u7684\u65B9\u5411\u5DEE\u4E00\u9EDE\uFF0C\u50CF\u62FC\u8D77\u4F86\u7684\u93E1\u9762
          vec3 seen = texture2D(uBehind, clamp(gl_FragCoord.xy / uRes + bend, .002, .998)).rgb; seen *= .8 + .4 * step(.5, h2(floor(cell / 2.) + 4.));
          float edge = pow(1. - abs(dot(cn, normalize(vViewPosition))), 2.2), across = vWp.y * .5 + (vWp.x - vWp.z) * .22;
          float sweep = pow(fract(across * .55 - uTime * .42), 22.) + .6 * pow(fract(across * .9 + uTime * .23 + .4), 40.), lines = step(.82, fract(vWp.y * 7. - uTime * .8));
          vec3 mirror = seen * (1. + edge * .9) + vec3(.35, .85, 1.) * (edge * .1 + sweep * (.6 + .7 * lines) + step(.985, blink) * .45);
          outgoingLight = mix(outgoingLight, mirror, smoothstep(id * .8, id * .8 + .2, uCloak)); // \u4E00\u683C\u4E00\u683C\u7FFB\u904E\u53BB
          outgoingLight += vec3(.4, .95, 1.) * (1. - abs(uCloak * 2. - 1.)) * step(.9, blink) * .8;
        }`,qp=`varying vec3 vWp; varying vec3 vMist; varying float vUp;
`;function Ut(s,e={}){let t=At.real,n=t&&e.ground&&!e.flat,i=t&&e.mud;s.onBeforeCompile=a=>{Object.assign(a.uniforms,Vn),n&&(a.uniforms.uDetail={value:Vy??=Wp()}),a.vertexShader=qp+`uniform mat4 uCamW; uniform vec2 uZone[6]; uniform vec3 uMist[6];
`+a.vertexShader.replace("#include <fog_vertex>",`
      vWp = (uCamW * mvPosition).xyz; vUp = 0.;
      #ifdef USE_INSTANCING
        vUp = vWp.y - instanceMatrix[3].y;
      #endif
      vec3 zc = vec3(0.); float zs = 0.; for (int i = 0; i < 6; i++) { vec2 d = vWp.xz - uZone[i]; float w = 1. / pow(dot(d, d) + 130., 2.); zc += uMist[i] * w; zs += w; } vMist = zc / zs;`),a.fragmentShader=qp+(n?`uniform sampler2D uDetail;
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
        outgoingLight = mix(outgoingLight, vec3(.62, .8, 1.) * (dot(outgoingLight, vec3(.3, .55, .15)) * .8 + .012), uDread * .72); // \u5927\u5DEB\u5E2B\u4F86\u4E86\uFF1A\u984F\u8272\u892A\u6389\u3001\u8B8A\u51B7${e.mud?Hy:""}
        #include <opaque_fragment>`).replace("#include <fog_fragment>","")};let r="lit"+JSON.stringify(e)+t;return s.customProgramCacheKey=()=>r,s}function Yp(s,e,t,n,i,r){Vn.uMist.value=r?Qu.real:Qu.pixel;let a=s.car,o=N.vision;ch.fill(999);for(let c of s.world.obstacles){if(c.kind==="low"||c.kind==="log")continue;let h=c.x-a.x,f=c.z-a.z,u=Math.hypot(h,f);if(u>o.lamp+4||u<c.r)continue;let d=Math.atan2(-h,-f),p=Math.asin(Math.min(1,c.r/u)),x=Math.ceil(p/(Math.PI*2)*sr),m=Math.round(d/(Math.PI*2)*sr);for(let g=-x;g<=x;g++){let b=((m+g)%sr+sr)%sr;ch[b]=Math.min(ch[b],u+c.r*.9)}}td.needsUpdate=!0,Vn.uCamW.value.copy(e.matrixWorld),Vn.uCar.value.set(a.x,t,a.z,a.aim),Vn.uTime.value=n,Vn.uClear.value=i?0:1;let l=Ko(s.dim);Vn.uSight.value.set(i?40:o.around+(o.crouch-o.around)*l,i?40:o.lamp+(o.crouch-o.lamp)*l,o.halfAngle,0),i||(Vn.uSight.value.x*=s.haze,Vn.uSight.value.y*=s.haze),Vn.uDread.value=i?0:s.hunter.dread}var uh=class extends Ws{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new Rt;e.deleteAttribute("uv");let t=new Jn({side:vn}),n=new Jn,i=new Ks(16777215,900,28,2);i.position.set(.418,16.199,.3),this.add(i);let r=new ke(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new Zn(e,n,6),o=new nn;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let l=new ke(e,na(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new ke(e,na(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new ke(e,na(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let f=new ke(e,na(43));f.position.set(-.462,8.89,14.52),f.scale.set(4.38,5.441,.088),this.add(f);let u=new ke(e,na(20));u.position.set(3.235,11.486,-12.541),u.scale.set(2.5,2,.1),this.add(u);let d=new ke(e,na(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){super.dispose();let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function na(s){return new ti({color:0,emissive:16777215,emissiveIntensity:s})}var Zp="varying vec2 u; void main() { u = uv; gl_Position = vec4(position.xy, 0., 1.); }",dh=class extends On{constructor(t){super();this.camera=t}camera;half=new an(1,1,{type:Dn,depthBuffer:!1});find=new on({uniforms:{tDepth:{value:null},uInv:{value:new Mt},uProj:{value:new Mt},uSize:{value:new de}},vertexShader:Zp,depthTest:!1,depthWrite:!1,fragmentShader:`varying vec2 u; uniform sampler2D tDepth; uniform mat4 uInv, uProj; uniform vec2 uSize;
      vec3 at(vec2 p) { vec4 q = uInv * vec4(vec3(p, texture2D(tDepth, p).r) * 2. - 1., 1.); return q.xyz / q.w; }
      void main() {
        vec3 p = at(u); vec2 e = 1. / uSize; vec3 r = at(u + vec2(e.x, 0.)) - p, l = p - at(u - vec2(e.x, 0.)), t = at(u + vec2(0., e.y)) - p, b = p - at(u - vec2(0., e.y));
        vec3 n = normalize(cross(abs(r.z) < abs(l.z) ? r : l, abs(t.z) < abs(b.z) ? t : b)); // \u53D6\u6BD4\u8F03\u5E73\u9806\u7684\u90A3\u4E00\u5074\uFF0C\u908A\u7DE3\u624D\u4E0D\u6703\u7B97\u932F
        float turn = fract(52.9829 * fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715)))) * 6.2832, dark = 0.;
        vec2 span = vec2(uProj[0][0], uProj[1][1]) * .5 / -p.z;
        for (int i = 0; i < 12; i++) { float k = (float(i) + .5) / 12., a = turn + float(i) * 2.39996, far = i < 6 ? .9 : 2.4; vec3 v = at(u + vec2(cos(a), sin(a)) * sqrt(k) * far * span) - p; float d = length(v); dark += max(0., dot(n, v) / (d + .001) - .12) * smoothstep(far * 1.6, far * .4, d); }
        gl_FragColor = vec4(vec3(clamp(1. - dark / 12. * 2.6, 0., 1.)), 1.);
      }`});blend=new on({uniforms:{tDiffuse:{value:null},tAo:{value:this.half.texture},uSize:{value:new de}},vertexShader:Zp,depthTest:!1,depthWrite:!1,fragmentShader:`varying vec2 u; uniform sampler2D tDiffuse, tAo; uniform vec2 uSize;
      void main() { float a = 0.; for (int x = 0; x < 4; x++) for (int y = 0; y < 4; y++) a += texture2D(tAo, u + (vec2(float(x), float(y)) - 1.5) / uSize).r; vec4 c = texture2D(tDiffuse, u);
        float lum = dot(c.rgb, vec3(.3, .6, .1)); gl_FragColor = vec4(c.rgb * mix(1., a / 16., .92 - .7 * smoothstep(.7, 1.6, lum)), c.a); } // \u767C\u5149\u7684\u6771\u897F\u4E0D\u58D3\u6697`});quad=new Gi;dispose(){this.half.dispose(),this.find.dispose(),this.blend.dispose(),this.quad.dispose()}setSize(t,n){let i=Math.ceil(t/2),r=Math.ceil(n/2);this.half.setSize(i,r),this.find.uniforms.uSize.value.set(i,r),this.blend.uniforms.uSize.value.set(i,r)}render(t,n,i){this.find.uniforms.tDepth.value=i.depthTexture,this.find.uniforms.uInv.value.copy(this.camera.projectionMatrixInverse),this.find.uniforms.uProj.value.copy(this.camera.projectionMatrix),this.quad.material=this.find,t.setRenderTarget(this.half),this.quad.render(t),this.blend.uniforms.tDiffuse.value=i.texture,this.quad.material=this.blend,t.setRenderTarget(this.renderToScreen?null:n),this.quad.render(t)}};var zo=s=>[s>>16&255,s>>8&255,s&255];function Sn(s,e,t=1){let n=document.createElement("canvas");n.width=n.height=s;let i=n.getContext("2d"),r=i.createImageData(s,s),a=fn(t);for(let o=0;o<s;o++)for(let l=0;l<s;l++){let c=e(l,o,a),h=typeof c=="number"?zo(c):c,f=(o*s+l)*4;r.data[f]=h[0],r.data[f+1]=h[1],r.data[f+2]=h[2],r.data[f+3]=h[3]??255}return i.putImageData(r,0,0),Kp(n)}function Kp(s){let e=new Ys(s);return e.magFilter=tn,e.minFilter=uo,e.wrapS=e.wrapT=Ri,e.colorSpace=wn,e.anisotropy=4,e}var Rn=(s,e)=>{let[t,n,i]=zo(s);return[t*e,n*e,i*e]},Vi=(s,e)=>s[Math.min(s.length-1,Math.floor(e*s.length))],rr=(s,e,t,n=9)=>Sn(64,(i,r,a)=>{let o=It(i/n+t*9,r/n+t*5)*.8+It(i/4,r/4+t)*.2,l=Vi(s,Math.max(0,Math.min(.999,(o-.2)*1.6))),c=.86+a()*.2,h=i%32,f=r%16;return h===0||f===0?c*=.55:(h===1||f===1)&&(c*=1.2),(h===3||h===29)&&(f===3||f===13)&&(c*=1.45),It(i/5+t*31,r/3+7)>.93-e*.4&&(l=a()<.5?6043426:7620138),Rn(l,c)},t),id=s=>Sn(64,(e,t,n)=>{let i=Math.floor(t/4),r=5+Math.floor(It(i*3.1,s)*8),a=Math.floor((e+i*3)/r),o=It(a*7.3+s,i*5.7),l=It(a*3.3,i*9.1+s*3),c=l>.86?4030371:l>.78?14065978:l<.14?13616820:Vi([3947071,12075818,5916216,13653295,7037520,9058856,8090752],o),h=(e+i*3)%r===0||t%4===0?.62:1;return Rn(c,h*(.85+n()*.25))},s),Jp=s=>rr([7231033,9072457,12097898,13480324,12097898,9072457],.1,s,11),jp=()=>At.real?Vp():Wy();function Wy(){let s=(t,n,i)=>Sn(64,(r,a,o)=>{let l=It(r/3.2+i,a/17);return It(r/9+i*3,a/11)>1-n?Rn(Vi([4151842,5600043,7178805,4678442],It(r/2,a/2+i)),.8+o()*.35):Rn(Vi(t,l),(l<.3?.55:.9)+o()*.2)},i),e=(t,n)=>Sn(64,(i,r,a)=>{let o=Math.floor(i/4),l=.62+It(o*3.7+n,1)*.38,c=1-r/64,h=It(i/2.2+n,r/5)<.24&&r>14;return 1-c>l||h?[0,0,0,0]:[...Rn(Vi(t,It(i/3,r/6+n)*.8+c*.2),.7+a()*.3+c*.15),255]},n);return{liveries:[{name:"\u6C99\u6F20\u8FF7\u5F69",a:Jp(2),b:Jp(5),leg:rr([9072457,12097898,13480324],.15,4)},{name:"\u7D05\u6A58\u93FD\u7532",a:rr([9319200,12075306,13586992,12732972,5921332],.35,3),b:rr([4869168,6119226,7170628,5657140],.35,6),leg:rr([10828838,13586992,6119226],.4,8)},{name:"\u5783\u573E\u62FC\u88DD",a:id(3),b:id(11),leg:id(17)}],metal:rr([3815996,4868164,5722956],.3,12),dark:Sn(32,(t,n,i)=>Rn(2302758,.8+i()*.5),5),brass:rr([8018474,10713656,12884556],.1,14),tyre:Sn(32,(t,n,i)=>Rn((t+(n%8<4?2:0))%8<3?1315862:3420975,.85+i()*.35),6),hub:Sn(32,(t,n,i)=>{let r=Math.hypot(t-15.5,n-15.5),a=Math.atan2(n-15.5,t-15.5);return Rn(r>14?2236962:r>12?7828330:r<4?9209722:Math.cos(a*8)>.3?6117971:2828840,.85+i()*.25)},7),hazard:Sn(32,(t,n,i)=>Rn((t+n)%16<8?13212206:2499615,.75+i()*.35),15),wood:Sn(64,(t,n,i)=>Rn(Vi([5914664,7229492,8215868],It(t/14,Math.floor(n/8)*3.3)),(n%8===0?.5:.85)+i()*.2),8),glass:Sn(16,(t,n,i)=>Rn(t+n<11?7050144:3098964,.9+i()*.15),9),solar:Sn(32,(t,n,i)=>Rn(t%8===0||n%8===0?10135224:2572410,.85+i()*.3),10),pine:s([2760729,4009250,5521455,3812386],.24,21),moss:s([2894362,4471334,3815968],.68,25),leafA:e([1321504,2047787,2970932,4156220],31),leafB:e([2506780,4022052,5930032,8165952],37),stone:Sn(64,(t,n,i)=>{let r=It(t/7,n/5+9)*.7+It(t/2.5,n/2.5)*.3;return Rn(Vi([5001548,6646370,8093556,9277572],r),(It(t/13+3,n/3)<.2?.6:.88)+i()*.18)},41),brick:Sn(64,(t,n,i)=>{let r=Math.floor(n/8),a=(t+r%2*8)%16;if(n%8===0||a===0)return Rn(2829608,.9+i()*.2);let o=It(Math.floor((t+r%2*8)/16)*5.1,r*3.3);return Rn(o>.72?6124342:Vi([6251098,7632491,8750458],o),.85+i()*.25)},43),grass:Sn(32,(t,n,i)=>{let r=Math.floor(t/2),a=4+It(r*5.1,3)*22,o=Math.floor((32-n)/11);return n>a&&(r+o)%2===0?[...Rn(Vi([3099170,4810795,7046198,9214538],(32-n)/32*.9+i()*.1),.9),255]:[0,0,0,0]},45),fern:Sn(32,(t,n,i)=>{let r=Math.abs(t-15.5),a=31-n,o=Math.max(0,13*Math.sin(Math.min(1,a/31)*Math.PI)*(a%4<2?1:.35));return r<o||r<1?[...Rn(Vi([3498026,4948020,7250242],a/32*.8+i()*.2),.95),255]:[0,0,0,0]},47),glow:Sn(32,(n,i)=>{let r=Math.hypot(n-15.5,i-15.5)/15.5,a=Math.max(0,1-r);return[255,255,255,Math.floor(a*a*8)/8*255]}),soft:Sn(32,(t,n)=>{let i=Math.max(0,1-Math.hypot(t-15.5,n-15.5)/15.5);return[255,255,255,i*i*255]}),shaft:Sn(32,(t,n)=>[255,255,255,Math.sin(t/31*Math.PI)*(.35+.65*It(t/3,1))*Math.min(1,n/8)*Math.min(1,(31-n)/12)*255])}}function Qp(s,e=At.lite?1024:At.real?1536:2048){let t=document.createElement("canvas");t.width=t.height=e;let n=t.getContext("2d"),i=n.createImageData(e,e),r=fn(99),a=($e+14)*2,o=200,l=new Float32Array((o+1)**2);for(let d=0;d<=o;d++)for(let p=0;p<=o;p++){let x=p/o*a-a/2,m=d/o*a-a/2;l[d*(o+1)+p]=Math.min(s.roadDist(x,m),...s.clearings.map(g=>Math.max(0,Math.hypot(x-g.x,m-g.z)-g.r*.45)))}let c=[3943197,5060645,6244144,7296313].map(zo),h=[2240538,3097120,4281897,5663537].map(zo),f=[5913120,7358506,8739119].map(zo);for(let d=0;d<e;d++)for(let p=0;p<e;p++){let x=p/e*o,m=d/e*o,g=x|0,b=m|0,M=x-g,_=m-b,T=b*(o+1)+g,w=(l[T]*(1-M)+l[T+1]*M)*(1-_)+(l[T+o+1]*(1-M)+l[T+o+2]*M)*_,v=p/e*a,y=d/e*a,C=It(v*.9,y*.9),I=It(v*3.1+50,y*3.1),U=r();if(At.real){let A=Math.max(0,Math.min(1,(w+(C-.5)*3+(I-.5)*1.2-1.2)/1.6)),S=It(v*.22+9,y*.22),L=[92,70,48],D=S>.5?[72,88,38]:[56,76,36],W=(d*e+p)*4,j=.8+C*.3+I*.15;for(let te=0;te<3;te++)i.data[W+te]=(L[te]+(D[te]-L[te])*A)*j;i.data[W+3]=255;continue}let G=w+(C-.5)*3.2<1.9?c:I>.72&&U<.6?f:h,k=G[Math.min(G.length-1,Math.floor((C*.5+I*.5)*G.length*.9+U*.8))],X=.85+U*.25,$=(d*e+p)*4;i.data[$]=k[0]*X,i.data[$+1]=k[1]*X,i.data[$+2]=k[2]*X,i.data[$+3]=255}n.putImageData(i,0,0);let u=Kp(t);return At.real&&(u.magFilter=An,u.minFilter=rs),u.wrapS=u.wrapT=ri,{tex:u,span:a}}var Xy=22/64,rd=0;function Hn(s,e,t,n=Xy){if(At.real)return Math.min(s,e,t)<.055?qy(s,e,t,n):Op(s,e,t,n,(rd+=.37)%1);let i=new Rt(s,e,t),r=i.attributes.uv,a=[[t,e],[t,e],[s,t],[s,t],[s,e],[s,e]],o=(rd+=.37)%1;for(let l=0;l<6;l++)for(let c=0;c<4;c++){let h=l*4+c;r.setXY(h,r.getX(h)*a[l][0]*n+o,r.getY(h)*a[l][1]*n+o*.7)}return i}var qy=(s,e,t,n)=>nh(new Rt(s,e,t).toNonIndexed(),n),ad=class{parts=new Map;add(e,t,n=0,i=0,r=0,a=0,o=0,l=0){return t.applyMatrix4(new Mt().compose(new F(n,i,r),new $n().setFromEuler(new Yn(a,o,l)),new F(1,1,1))),this.parts.set(e,[...this.parts.get(e)??[],t.index?t.toNonIndexed():t]),this}box(e,t,n,i,r,a,o,l=0,c=0,h=0){return this.add(e,Hn(t,n,i),r,a,o,l,c,h)}pair(e,t,n,i,r,a,o,l=0,c=0,h=0){return this.box(e,t,n,i,r,a,o,l,c,h).box(e,t,n,i,-r,a,o,l,-c,-h)}cyl(e,t,n,i,r,a,o=0,l=0,c=8,h=t){return this.add(e,new xn(h,t,n,At.real?Math.max(c,20):c),i,r,a,o,0,l)}rail(e,t,n,i,r){for(let a of[-1,1]){this.box("metal",.05,.05,r,e+a*i/2,t+.32,n).box("metal",i,.05,.05,e,t+.32,n+a*r/2);for(let o=0;o<=3;o++)this.box("metal",.05,.34,.05,e+a*i/2,t+.16,n-r/2+r*o/3)}return this}door(e,t,n,i){return this.box("metal",.06,.95,.55,e*t,n,i).box("b",.08,.82,.42,e*t,n,i).box("warm",.1,.16,.24,e*t,n+.22,i)}window(e,t,n,i,r=.5){return this.box("dark",.07,.4,r+.12,e*t,n,i).box("glass",.1,.27,r,e*t,n,i).box("metal",.16,.05,r+.2,e*(t+.05),n+.23,i)}vent(e,t,n,i,r=.5){this.box("dark",.06,.4,r,e*t,n,i);for(let a=0;a<4;a++)this.box("metal",.12,.04,r,e*t,n-.14+a*.1,i,0,0,e*.5);return this}ladder(e,t,n,i,r=!1){for(let a of[-1,1])this.box("metal",.05,i,.05,e+(r?0:a*.2),t+i/2,n+(r?a*.2:0));for(let a=.12;a<i;a+=.24)this.box("metal",r?.05:.4,.05,r?.4:.05,e,t+a,n);return this}build(e){let t=new Ke;for(let[n,i]of this.parts){for(let a of i){let o=a.attributes.position,l=new Float32Array(o.count*3),c=.86+(rd+=.618)%1*.28;for(let h=0;h<o.count;h++)l.fill(c*(.62+.4*Math.min(1,Math.max(0,(o.getY(h)+.4)/2.2))),h*3,h*3+3);a.setAttribute("color",new $t(l,3))}let r=new ke(Bi(i),e[n]);r.castShadow=!["lamp","cyan","warm","red"].includes(n),r.receiveShadow=!0,t.add(r)}return t}},us=1.6,Hi=1.95,ia=.8,sd=[-2.75,-.95,.95,2.75],fh=class{constructor(e,t){this.tex=e;this.world=t;let n=(y,C={})=>Ut(Mn(y,{vertexColors:!0,...C}),{mud:!0}),i=(y,C)=>new et({color:new Le(y).multiplyScalar(C)});this.mats={a:n(e.liveries[0].a),b:n(e.liveries[0].b),metal:n(e.metal),dark:n(e.dark),brass:n(e.brass),wood:n(e.wood),glass:n(e.glass,{emissive:2241594}),solar:n(e.solar,{emissive:660520}),lamp:i(16774088,3),warm:i(16757575,2),cyan:i(5232870,1.8),red:i(16726562,2.2),tyre:n(e.tyre),hazard:n(e.hazard)},this.legMat=n(e.liveries[0].leg);let r=()=>new ad,a=this.mats,o=[-1,1],l=y=>y.build(a),c=r().box("metal",1.7,.42,6.6,0,0,0).pair("dark",.34,.34,6,.92,-.08,0).box("dark",1.2,.34,3.8,0,-.34,.3).pair("metal",.18,.18,6.2,.6,-.42,0);for(let y of sd)c.pair("metal",.5,.52,.66,.98,.04,y).pair("brass",.2,.3,.3,1.2,.04,y);c.box("a",2.3,.72,1.7,0,.58,-3.3).box("a",2.12,.3,1.5,0,1.02,-3.2,-.1).box("a",2,.62,1.15,0,1.35,-2.75).box("glass",1.72,.32,.1,0,1.4,-3.34,.22).pair("metal",.07,.42,.14,.45,1.42,-3.36,.22).box("a",2.14,.12,1.35,0,1.7,-2.75).box("metal",1.9,.08,.16,0,1.64,-3.46).box("dark",1.05,.46,.1,0,.52,-4.16);for(let y=0;y<6;y++)c.box("metal",.06,.46,.06,-.42+y*.17,.52,-4.22);c.pair("dark",.46,.36,.12,.84,.6,-4.16).pair("lamp",.17,.18,.08,.95,.62,-4.23).pair("lamp",.17,.18,.08,.73,.62,-4.23).pair("warm",.12,.08,.06,.84,.36,-4.18).box("metal",2.6,.18,.2,0,.12,-4.36).box("metal",2.1,.1,.1,0,.86,-4.34).pair("metal",.12,.86,.12,.5,.45,-4.36).pair("metal",.12,.8,.12,1.02,.45,-4.32).box("hazard",1.6,.16,.06,0,.12,-4.48).pair("metal",.1,.1,.4,.6,.02,-4.5);for(let y of o)c.vent(y,1.16,.66,-3.3,.6).window(y,1.02,1.38,-2.75,.55).box("metal",.3,.06,.06,y*1.2,1.5,-3.2).box("dark",.08,.34,.22,y*1.36,1.44,-3.2);for(let y=0;y<4;y++)c.box(y%2?"metal":"a",y%2?2:2.34,y%2?1.1:1.34,.2,0,.88,-2.08+y*.2);c.box("b",2.5,.3,4.9,0,.34,1.15).box("b",2.36,1.5,4.7,0,1.1,1.15).pair("metal",.08,.1,4.9,1.22,.5,1.15).pair("metal",.08,.1,4.9,1.22,1.72,1.15);for(let y of[-1.2,.35,1.9,3.45])c.pair("metal",.1,1.4,.12,1.21,1.1,y);for(let y of o)c.door(y,1.2,1.02,y>0?-.4:1.1).window(y,1.19,1.25,y>0?.85:-.45,.6).window(y,1.19,1.25,y>0?1.45:2.45,.42).vent(y,1.2,.95,2.95,.6).box("a",.06,.6,.9,y*1.2,.92,y>0?2.35:.25).box("hazard",.07,.12,1.2,y*1.23,.58,-.4).cyl("brass",.06,2.6,y*1.28,.72,1.9,Math.PI/2).box("wood",.3,.4,.6,y*1.4,.62,3).box("metal",.36,.05,.8,y*1.4,.4,3);c.box("metal",2.3,.14,.5,0,.3,3.75).cyl("tyre",.5,.3,.55,1.05,3.68,Math.PI/2,0,12).cyl("metal",.22,.34,.55,1.05,3.68,Math.PI/2,0,8).ladder(-.55,.3,3.58,1.75).pair("red",.16,.14,.05,1.04,.55,3.54).pair("b",.2,.42,.3,.98,.6,3.82).box("hazard",2.2,.14,.05,0,.28,4.02),c.box("metal",3,.12,5.1,0,1.92,1.1).rail(0,1.98,1.1,2.94,5.04).pair("solar",1.15,.06,1.35,1.95,1.72,.1,0,0,-.42).pair("solar",1.15,.06,1.35,1.95,1.72,1.6,0,0,-.42);for(let y of[-.55,.85,2.25])c.pair("metal",1.2,.07,.07,1.93,1.67,y,0,0,-.42).pair("metal",.95,.05,.05,1.65,1.38,y,0,0,.42);c.box("a",1.75,.95,1.7,.1,2.44,.35).box("metal",1.85,.08,1.8,.1,2.06,.35).box("dark",1.5,.34,.08,.1,2.62,-.52).box("glass",1.4,.24,.1,.1,2.62,-.54).box("metal",.06,.3,.14,.1,2.62,-.55).box("hazard",1.75,.1,.05,.1,2.2,-.52);for(let y of o)c.box("dark",.06,.34,1.2,.1+y*.89,2.62,.25).box("glass",.08,.24,1.1,.1+y*.89,2.62,.25);c.box("metal",2.05,.1,2,.1,2.96,.35).rail(.1,3,.35,1.98,1.94).box("a",1.1,.55,.95,.15,3.28,.4).box("warm",.7,.16,.04,.15,3.34,-.09).box("b",1.3,.1,1.12,.15,3.6,.4).box("metal",.5,.2,.4,.4,3.75,.6).box("metal",.6,.45,.6,1,2.2,-.95).box("wood",.5,.4,.5,-1.1,2.18,-.7).box("wood",.42,.34,.6,-1.12,2.14,.1).box("b",.3,.42,.22,1.2,2.2,1.75).box("b",.3,.42,.22,1.2,2.2,2.05).ladder(.75,1.95,1.28,1.05),c.box("b",.95,1.7,.95,-.72,2.8,2.35).box("metal",1,.08,1,-.72,3.2,2.35).ladder(-1.22,1.98,2.35,1.7,!0).box("metal",1.4,.1,1.4,-.72,3.68,2.35).rail(-.72,3.72,2.35,1.34,1.34).box("b",.9,.72,.9,-.72,4.05,2.35).box("glass",.95,.26,.95,-.72,4.16,2.35).box("a",1.35,.12,1.35,-.72,4.46,2.35).box("a",.8,.12,.8,-.72,4.57,2.35).box("red",.12,.14,.12,-.72,4.7,2.35).box("dark",.05,1.7,.05,-1.2,5.3,2.8).box("dark",.05,1.3,.05,-.3,5.1,2.85).box("red",.09,.09,.09,-1.2,6.15,2.8),[[1.05,2.75,1.5],[.72,3.05,1.75],[.4,2.75,1.5]].forEach(([y,C,I])=>c.cyl("metal",.2,.3,y,2.1,C).cyl("brass",.13,I,y,2+I/2,C).cyl("a",.17,.35,y,2.35+I*.3,C).cyl("dark",.18,.22,y,2+I,C)),this.stacks[0].position.set(1.05,3.7,2.75),this.stacks[1].position.set(.72,3.9,3.05),this.body.add(c.build(a),...this.stacks),this.turret.add(r().cyl("metal",.6,.18,0,0,0,0,0,10).box("b",.95,.44,1.05,0,.3,.1).box("a",.8,.12,.8,0,.56,.1).box("dark",.7,.24,.1,0,.32,-.46).pair("metal",.13,.13,1.5,.2,.32,-1.1).pair("dark",.19,.19,.34,.2,.32,-1.8).pair("cyan",.17,.17,.2,.2,.32,-.75).pair("brass",.2,.3,.5,.56,.3,.15).cyl("metal",.14,.2,-.2,.68,.2).build(a)),this.turret.position.set(0,1.98,-.95),this.muzzle.position.set(0,.32,-2),this.turret2.add(r().cyl("metal",.4,.14,0,0,0).box("b",.56,.34,.66,0,.23,0).box("dark",.1,.1,1.1,0,.26,-.75).box("metal",.18,.18,.4,0,.26,-.4).box("brass",.2,.26,.36,.34,.2,.05).build(a)),this.turret2.position.set(0,1.78,-2.7),this.turret.add(this.muzzle),this.body.add(this.turret,this.turret2);let h=r().cyl("metal",.07,.5,0,0,0).cyl("brass",.1,.18,0,.42,-.08,1,0,9,.55).box("red",.08,.08,.08,0,.66,-.36).build(a);h.position.set(-.05,3.85,.45),this.dish=h,this.body.add(h),this.hammer.add(r().pair("metal",.2,.2,1.3,.8,0,-.5).pair("brass",.12,.12,1.1,.8,.2,-.45).box("brass",2.7,.8,.6,0,0,-1.3).pair("dark",.34,.94,.72,.95,0,-1.3).box("hazard",2,.24,.66,0,.3,-1.31).box("metal",2.2,.6,.18,0,0,-1.68).build(a)),this.hammer.position.set(0,.2,-4),this.hammerArm.add(this.hammer);let f=r().cyl("dark",.16,1.7,.95,2.8,1.2).cyl("metal",.36,.25,.95,2.08,1.2);for(let y=0;y<5;y++)f.cyl("brass",.44-y*.05,.11,.95,2.4+y*.27,1.2,0,0,10);f.box("cyan",.32,.32,.32,.95,3.85,1.2,.6,.78,0);let u=r();for(let y=0;y<3;y++)u.box("metal",.46,.5,.36,-1.12,2.24,.75+y*.44).box("cyan",.48,.08,.26,-1.12,2.4,.75+y*.44).box("hazard",.48,.07,.37,-1.12,2.08,.75+y*.44);u.box("brass",.08,.08,1.6,-.9,2.5,1.2);let d=r().box("metal",1.5,.06,.06,0,.75,0).box("metal",1.5,.06,.06,0,.1,0).cyl("metal",.07,.5,0,-.1,.05).box("cyan",.12,.12,.12,0,.42,-.25);for(let y=0;y<7;y++)d.box("brass",.05,.65,.05,-.72+y*.24,.42,.02);for(let y=0;y<2;y++)d.box("brass",1.5,.04,.04,0,.3+y*.22,.02);let p=d.build(a);p.position.set(.5,4.1,.6),this.grid=p;let x=new Ke;x.add(p),this.mods={hammer:this.hammerArm,armor:l(r().pair("a",.16,.8,1.5,1.42,.95,-.1,0,0,-.1).pair("a",.16,.8,1.5,1.42,.95,1.55,0,0,-.1).pair("hazard",.18,.12,1.5,1.46,.62,-.1,0,0,-.1).pair("a",.14,.8,1.5,1.28,.72,-3.3,0,.05,-.12).box("b",1.9,.16,1.1,0,1.24,-3.75,-.14).pair("brass",.1,.12,3.1,1.5,1.3,.7)),coil:l(f),battery:l(u),radar:x};for(let y of Object.values(this.mods))y.visible=!1,this.body.add(y);this.shield=new ke(new oi(4.9,1),new et({color:9109432,wireframe:!0,transparent:!0,opacity:.35,depthWrite:!1})),this.shield.visible=!1,this.root.add(this.shield);let m=y=>{let C=y.index?y.toNonIndexed():y;return C.setAttribute("color",new $t(new Float32Array(C.attributes.position.count*3).fill(1),3)),C},g=new xn(ia*.94,ia*.94,.6,At.real?32:16).rotateZ(Math.PI/2),b=g.attributes.uv;for(let y=0;y<(At.real?66:34);y++)b.setXY(y,b.getX(y)*6,b.getY(y));let M=[];for(let y=0;y<16;y++)for(let C of o)M.push(m(Hn(.3,.12,.17).translate(C*.16,ia*.95,0).rotateX((y+(C>0?.5:0))/16*Math.PI*2)));let _=Bi(M),T=m(new xn(.26,.34,.74,8).rotateZ(Math.PI/2)),w=Ut(Mn(e.hub),{mud:!0}),v=Ut(Mn(e.tyre),{mud:!0});for(let y=0;y<4;y++)for(let C of o){let I=(D,W)=>{let j=new ke(Array.isArray(W)||D.attributes.color?D:m(D),W);return j.castShadow=j.receiveShadow=!0,j},U=(D,W,j,te,_e,Y,pe)=>{let O=I(Hn(W,j,te),D);return O.position.set(_e,Y,pe),O},G=new Ke,k=new Ke,X=new Ke,$=new Ke,A=new Ke,S=new Ke,L=new Ke;G.add(U(a.metal,.22,.22,us,0,0,0),U(this.legMat,.46,.4,us*.62,0,.04,.06),U(a.brass,.5,.1,.12,0,.18,-.3),U(a.dark,.08,.08,us*.9,.2,.24,0)),k.add(U(a.metal,.24,.24,Hi,0,0,0),U(this.legMat,.5,.42,Hi*.4,0,0,-Hi*.2),U(a.metal,.36,.34,.2,0,0,Hi*.12),U(a.hazard,.52,.1,.16,0,.18,-Hi*.36)),X.add(U(a.metal,.5,.42,.42,0,0,0),U(a.brass,.6,.22,.22,0,0,0)),A.add(I(g,[v,w,w]),I(_,a.tyre),I(T,a.metal)),$.add(A),S.add(U(a.dark,.2,.2,.7,0,0,.35));for(let D=0;D<4;D++)S.add(U(a.brass,.28,.28,.06,0,0,.12+D*.16));L.add(U(a.metal,.1,.1,1,0,0,.5)),this.root.add(G,k,X,$,S,L),this.legs.push({side:C,row:y,hip:new F(C*1.1,.08,sd[y]),foot:new F,upper:G,lower:k,joint:X,wheel:$,spin:A,tube:S,rod:L})}this.root.add(this.body)}tex;world;root=new Ke;body=new Ke;turret=new Ke;turret2=new Ke;hammerArm=new Ke;hammer=new Ke;mods;shield;muzzle=new nn;stacks=[new nn,new nn];mats;legMat;legs=[];y=0;vy=0;pitch=0;roll=0;lastV=0;ready=!1;wide=2.5;tall=2;dish;grid;livery(e){let t=this.tex.liveries[e];this.mats.a.map=t.a,this.mats.b.map=t.b,this.legMat.map=t.leg}footY(e,t){let n=We(e,t);for(let i of this.world.obstacles)if(i.kind==="low"||i.kind==="log"){let r=Math.hypot(e-i.x,t-i.z),a=i.r+.7;r<a&&(n=Math.max(n,We(i.x,i.z)+i.h*Math.sqrt(1-(r/a)**2)))}return n}v=new F;w=new F;k=new F;q=new F;update(e,t){let n=e.car,i=Math.cos(n.yaw),r=Math.sin(n.yaw),a=x=>1-Math.exp(-x*t),o=0,l=0,c=0,h=0,f=0,u=-99;this.wide+=((n.brace?3.2:n.crouch?3.05:2.65)-this.wide)*a(9),this.tall+=((n.brace?1.15:n.crouch?1-n.disguise*.25:2.05)-this.tall)*a(9);for(let x of this.legs){let m=x.side*this.wide,g=sd[x.row]*1.06,b=n.x+m*i+g*r,M=n.z-m*r+g*i,_=this.footY(b,M)+ia+n.lift*.8;x.foot.set(b,this.ready?x.foot.y+(_-x.foot.y)*a(28):_,M),x.spin.rotation.x-=(n.v-n.steer*x.side*2.2*Math.min(1,Math.abs(n.v)/4))*t/ia;let T=x.foot.y-ia;o+=T/8,u=Math.max(u,T),x.side<0?l+=T/4:c+=T/4,x.row<2?h+=T/4:f+=T/4}let d=Math.max(o,u-.95)+this.tall+n.lift*.2;this.ready||(this.y=d,this.ready=!0);for(let x=0,m=Math.min(t,.1)/4;x<4;x++)this.vy+=((d-this.y)*95-this.vy*9)*m,this.y+=this.vy*m;this.y=Fi.clamp(this.y,d-.55,d+.55);let p=Fi.clamp((n.v-this.lastV)/Math.max(t,.001)*.006,-.11,.11);this.lastV=n.v,this.pitch+=(Math.atan2(h-f,3.8)*.75+p-this.pitch)*a(6),this.roll+=(Math.atan2(c-l,this.wide*2)*.7+n.steer*n.v*.009-this.roll)*a(6),this.body.position.set(n.x,this.y,n.z),this.body.rotation.set(this.pitch,n.yaw,this.roll,"YXZ"),this.body.updateMatrixWorld(),this.turret.rotation.y=this.turret2.rotation.y=Math.max(-N.gun.arc,Math.min(N.gun.arc,Nt(n.aim-n.yaw))),this.shield.position.copy(this.body.position),this.shield.rotation.y+=t,this.shield.visible=!1;for(let x of["lamp","warm","cyan","red"])this.mats[x].visible=n.disguise<.5;this.hammerArm.rotation.y=n.swing>0?n.aim-n.yaw:0,this.hammer.position.z=-4-(n.swing>0?Math.sin(n.swing/.3*Math.PI)*2:0),this.dish.rotation.y+=t*1.2,this.grid.rotation.y-=t*2;for(let x of Object.keys(this.mods))this.mods[x].visible=e.modules.has(x);for(let x of this.legs){let m=this.v.copy(x.hip).applyMatrix4(this.body.matrixWorld),g=us+Hi-.08,b=Math.hypot(x.foot.x-m.x,x.foot.z-m.z),M=m.y-Math.sqrt(Math.max(0,g*g-b*b));x.foot.y<M&&(x.foot.y=M);let _=this.w.copy(x.foot).sub(m),T=Math.min(_.length(),us+Hi-.02);_.normalize();let w=(us*us-Hi*Hi+T*T)/(2*T),v=Math.sqrt(Math.max(0,us*us-w*w)),y=this.k.set(0,1,0).addScaledVector(_,-_.y).normalize(),C=this.q.copy(m).addScaledVector(_,w).addScaledVector(y,v);x.upper.position.copy(m).lerp(C,.5),x.upper.lookAt(C),x.lower.position.copy(x.foot).lerp(C,.5),x.lower.lookAt(x.foot),x.lower.scale.z=x.foot.distanceTo(C)/Hi,x.joint.position.copy(C),x.joint.rotation.y=n.yaw,x.wheel.position.copy(x.foot),x.wheel.rotation.y=n.yaw-n.steer*(x.row===0?.5:x.row===1?.22:x.row===2?-.22:-.5);let I=this.k.copy(C).lerp(x.foot,.55);m.y-=.15,x.tube.position.copy(m),x.tube.lookAt(I),x.rod.position.copy(m),x.rod.lookAt(I),x.rod.scale.z=m.distanceTo(I)}}};var ar=15919314,ph=s=>s==="hunter"?ar:Jt[s].color,Si=.082,Wn=(s,e,t,n,i)=>s.set(`${e},${t},${n}`,i),$y=[[[1,0,0],[[1,0,1],[1,0,0],[1,1,0],[1,1,1]]],[[-1,0,0],[[0,0,0],[0,0,1],[0,1,1],[0,1,0]]],[[0,1,0],[[0,1,1],[1,1,1],[1,1,0],[0,1,0]]],[[0,-1,0],[[0,0,0],[1,0,0],[1,0,1],[0,0,1]]],[[0,0,1],[[0,0,1],[1,0,1],[1,1,1],[0,1,1]]],[[0,0,-1],[[1,0,0],[0,0,0],[0,1,0],[1,1,0]]]];function Lo(s,e){let t=[],n=[],i=[],r=[],a=fn(e),o=new Le;for(let[c,h]of s){let[f,u,d]=c.split(",").map(Number),p=.82+a()*.36;for(let[x,m]of $y){if(s.has(`${f+x[0]},${u+x[1]},${d+x[2]}`))continue;let g=t.length/3;o.setHex(h).multiplyScalar(p);for(let b of m)t.push((f+b[0]-.5)*Si,(u+b[1])*Si,(d+b[2]-.5)*Si),n.push(o.r,o.g,o.b),i.push(...x);r.push(g,g+1,g+2,g,g+2,g+3)}}let l=new Wt;return l.setAttribute("position",new ht(t,3)),l.setAttribute("color",new ht(n,3)),l.setAttribute("normal",new ht(i,3)),l.setIndex(r),l}var Yy=[2763320,3289663,3816008,2368560],od=[4863268,5980976],Zy=Ut(new ti({vertexColors:!0})),em=new et({vertexColors:!0,color:new Le(2.2,2.2,2.2)}),Jy=Ut(new Jn({vertexColors:!0,roughness:.88,side:Yt,forceSinglePass:!0})),ld=new Map;function Ky(s){let e=ld.get(s+At.real);if(e)return e;if(At.real){let m=jy(s);return ld.set(s+!0,m),m}let t=fn(s.length*31+s.charCodeAt(0)),n=ph(s),i=m=>new Le(n).multiplyScalar(m).getHex(),r=i(.8),a=i(.45),o=()=>Yy[Math.floor(t()*4)],l=new Map,c=new Map,h=new Map,f=new Map,u=new Map;for(let m of[-1,1])for(let g=0;g<5;g++)for(let b=1;b<=3;b++)for(let M=-2;M<=1;M++)Wn(l,m*b,g,M,g===4?7031344:4008478);let d=(m,g,b,M)=>{for(let _=-Math.ceil(g);_<=g;_++)for(let T=-Math.ceil(b);T<=b;T++)if((_/(g+.4))**2+(T/(b+.4))**2<=1){let w=M(_,T,Math.atan2(T,_));w!==null&&Wn(l,_,m,T,w)}};for(let m=3;m<=21;m++){let g=(m-3)/18,b=6.6-g*2.6,M=4.6-g*1.6;d(m,b,M,(_,T,w)=>{let v=3+((Math.sin(w*7)+Math.sin(w*13+1))*.9+1.2);return m<v?null:m<v+3.2?m<v+1?a:r:m===13||m===14?Math.abs(_)<=1&&T<0?12104872:r:T<0&&Math.abs(_)>=1&&Math.abs(_)<=2&&T<=-M+1.6?r:o()})}for(let m=2;m<=22;m++){let g=8.5-(m-2)*.2,b=Math.round(5.6-m*.12);for(let M=-Math.floor(g);M<=g;M++){if(m<3+Math.abs(Math.sin(M*1.7))*3)continue;let _=Math.abs(M)>g-2.2||m<8+Math.sin(M*2.1)*2;Wn(l,M,m,b,_?t()<.7?r:a:o()),Wn(l,M,m,b-1,_?r:a)}}for(let m=20;m<=24;m++)d(m,5.2-(m-20)*.5,3.8-(m-20)*.2,()=>m===21?r:o());for(let m=25;m<=28;m++)d(m,3,2.7,()=>1052694);for(let m of[-1,1])Wn(f,m*2,26,-4,n),Wn(f,m,26,-4,n),Wn(f,m*2,27,-4,n);d(29,9,8,(m,g)=>Math.hypot(m,g)>7.2?r:o()),d(30,5.6,5.2,o);for(let m=31;m<=45;m++){let g=(m-31)/14,b=4.6*(1-g)+.5,M=Math.round(g*g*g*5);for(let _=-Math.ceil(b);_<=b;_++)for(let T=-Math.ceil(b);T<=b;T++)_*_+T*T<=b*b+.6&&Wn(l,_+M,m,T+Math.round(g*1.5),m<=33?r:o())}for(let m=5;m<=8;m++)Wn(l,m,45-(m-5),1,m===8?r:o());let p=m=>{for(let g=-10;g<=1;g++){let b=g<-6?2:1;for(let M=-b;M<=b;M++)for(let _=-b;_<=b;_++)Wn(m,M,g,_,g<=-8?r:g===-7?a:o())}for(let g=-1;g<=1;g++)for(let b=-1;b<=1;b++)Wn(m,g,-11,b,1381660)};p(c),p(h);for(let m=-21;m<=14;m++){let g=Math.round(Math.sin(m*.5)*.6);Wn(h,g,m,-2,od[m&1]),Wn(h,g+1,m,-2,od[m+1&1])}for(let[m,g]of[[-2,15],[-2,16],[3,15],[3,16],[-3,17],[4,17]])Wn(h,m,g,-2,od[0]);for(let m=15;m<=22;m++){let g=2.2-Math.abs(m-18.5)*.55;for(let b=-2;b<=3;b++)for(let M=-4;M<=0;M++)Math.abs(b-.5)+Math.abs(M+2)<=g+.5&&Wn(u,b,m,M,t()<.35?i(1)|4210752:n)}let x={body:Lo(l,1),left:Lo(c,2),right:Lo(h,3),eyes:Lo(f,4),gem:Lo(u,5)};return ld.set(s+!1,x),x}function jy(s){let e=new Le(ph(s)),t=e.clone().offsetHSL(0,.15,0).multiplyScalar(.36),n=e.clone().multiplyScalar(.16),i=new Le(2105388),r=new Le(657933),a=new Le(4863010),o=new Le(10130826),l=(y,C)=>{let I=y.index?y.toNonIndexed():y,U=I.attributes.position,G=I.attributes.uv,k=new Float32Array(U.count*3);for(let X=0;X<U.count;X++){let $=U.getX(X),A=U.getY(X),S=U.getZ(X),L=C instanceof Le?C:C($,A,S,G.getX(X),G.getY(X)),D=.8+It($*14+40,A*9+S*11+40)*.4;k.set([L.r*D,L.g*D,L.b*D],X*3)}I.setAttribute("color",new $t(k,3));for(let X of Object.keys(I.attributes))["position","normal","color"].includes(X)||I.deleteAttribute(X);return I},c=(y,C,I,U,G)=>{let k=new cn(1,1,I,U),X=k.attributes.position,$=k.attributes.uv;for(let A=0;A<X.count;A++){let S=y+(C-y)*$.getX(A),L=$.getY(A),[D,W,j]=G(S,L);X.setXYZ(A,Math.sin(S)*D,W,-Math.cos(S)*D*j)}return k.computeVertexNormals(),k},h=y=>(It(Math.sin(y)*6+20,Math.cos(y)*6+20)-.3)*.34,f=l(c(0,Math.PI*2,72,26,(y,C)=>[(.6-.3*C**.8+(C>.55&&C<.62?-.02:0))*(1+(1-C)*(.07*Math.sin(y*9)+.05*Math.sin(y*14+2))),.2+h(y)*(1-C)**2+C*1.6,.75]),(y,C,I,U,G)=>{let k=Math.min(U,1-U);return G<.05?n:G<.2?t:G>.53&&G<.6?k<.03?o:t:k>.035&&k<.06&&I<0?t:i}),u=l(c(.95,Math.PI*2-.95,60,24,(y,C)=>{let I=Math.sin((y-.95)/(Math.PI*2-1.9)*Math.PI);return[(.8-.42*C)*(1+(1-C)*(.08*Math.sin(y*8+1)+.05*Math.sin(y*15)))+I*(1-C)*.14,.14+h(y+2)*(1-C)+C*1.72,.9]}),(y,C,I,U,G)=>Math.min(U,1-U)<.09||G<.24+It(U*30,3)*.12?G<.06?n:t:i),d=l(c(0,Math.PI*2,48,4,(y,C)=>[.3+(1-C)*.46,2.36+(1-C)**2*(.05*Math.sin(y*2+1)-.07),.95]),(y,C,I,U,G)=>G<.28?t:i),p=c(0,Math.PI*2,36,28,(y,C)=>[.36*(1-C)**.9*(1+.05*Math.sin(C*22))+.012,2.34+C*1.3,1]),x=p.attributes.position;for(let y=0;y<x.count;y++){let C=(x.getY(y)-2.34)/1.3;x.setX(y,x.getX(y)+C**3*.55),x.setZ(y,x.getZ(y)+C*C*.18),x.setY(y,x.getY(y)-Math.max(0,C-.7)**2*3.2)}p.computeVertexNormals();let m=[-1,1].map(y=>l(new Fa(.11,.22,4,10).rotateX(.15).translate(y*.17,.2,-.05),a)),g=[0,1].map(y=>l(new Js(.27-y*.03,.1,10,28).rotateX(Math.PI/2+(y?.14:-.1)).translate(0,1.82+y*.13,0),y?i:t)),b=Bi([f,u,d,l(p,(y,C,I,U,G)=>G>.03&&G<.2?t:i),...g,...m,l(new kn(.25,18,14).translate(0,2.18,0),r)]),M=()=>Bi([l(new xn(.1,.21,.92,18,6,!0).translate(0,-.38,0),(y,C)=>C<-.68?t:C<-.62?n:i),l(new kn(.14,14,10).translate(0,.06,0),i),l(new kn(.085,12,10).translate(0,-.88,0),r)]),_=new Di([-1.75,-1,-.3,.4,.95,1.22].map((y,C)=>new F(Math.sin(C*1.9)*.035,y,-.16))),T=(y,C)=>l(new ts(new Di([new F(0,1.15,-.16),new F(y*.2,1.32,-.16+C),new F(y*.23,1.55,-.16+C),new F(y*.1,1.78,-.16+C*.5)]),14,.028,7),a),w=[-1,1].map(y=>l(new kn(.05,10,8).scale(1.3,.62,.6).translate(y*.1,2.2,-.24),e)),v=l(new Ja(.17,0).scale(1,1.75,1).translate(.04,1.56,-.16),e);return{body:b,left:M(),right:Bi([M(),l(new ts(_,40,.042,9),a),T(1,0),T(-1,.02),T(.1,.18),T(-.1,-.18)]),eyes:Bi(w),gem:v}}var Qy=(()=>{let s=new Br;for(let e=0;e<10;e++){let t=e/10*Math.PI*2+Math.PI/2,n=e%2?.15:.36;s[e?"lineTo":"moveTo"](Math.cos(t)*n,Math.sin(t)*n)}return s.closePath(),new Za(s,{depth:.1,bevelEnabled:!1}).translate(0,0,-.05).rotateX(-.7)})(),e_=new et({color:16761370}),Do=class{root=new Ke;inner=new Ke;left;right;gem=new nn;halo;walk=0;ghost;solid=new Map;reveal(e,t=!1){for(let[n,i]of this.solid)n.visible=e||t,n.material=e?i:this.ghost,n.renderOrder=e?0:5}stars=new Ke;constructor(e,t){let n=At.real?Jy:Zy,i=Ky(e),r=(a,o)=>{let l=new ke(a,o);return l.castShadow=o===n,l.receiveShadow=o===n,l};this.left=new Ke,this.left.position.set(-5.4*Si,21*Si,0),this.left.add(r(i.left,n)),this.right=new Ke,this.right.position.set(5.4*Si,21*Si,0),this.right.add(r(i.right,n),r(i.gem,em)),this.gem.position.set(.5*Si,19*Si,-2*Si),this.right.add(this.gem),this.halo=new es(new Qi({map:t,color:ph(e),blending:Xt,depthWrite:!1,transparent:!0})),this.gem.add(this.halo),this.inner.add(r(i.body,n),r(i.eyes,em),this.left,this.right),this.root.add(this.inner),this.ghost=new et({color:ph(e),transparent:!0,opacity:.32,depthTest:!1,depthWrite:!1,blending:Xt}),this.root.traverse(a=>{let o=a;o.isMesh&&this.solid.set(o,o.material)});for(let a=0;a<5;a++){let o=new ke(Qy,e_),l=a/5*Math.PI*2;o.position.set(Math.cos(l)*1.3,0,Math.sin(l)*1.3),o.scale.setScalar(a%2?1.15:1.5),this.stars.add(o)}this.stars.position.y=3.3,this.stars.visible=!1,this.root.add(this.stars)}daze(e,t){if(this.stars.visible=e>0,!(e<=0)){this.stars.scale.setScalar(Math.min(1,.25+e*1.6)),this.stars.rotation.set(Math.sin(t*3)*.16,t*4.5,Math.cos(t*3)*.16);for(let[n,i]of this.stars.children.entries())i.rotation.y=t*3+n,i.position.y=Math.sin(t*7+n*2.5)*.12}}pose(e,t,n,i,r,a){this.walk+=n?a*9:0;let o=n?Math.sin(this.walk)*.35:Math.sin(i*1.6)*.05,l=Math.min(1,a*10),c=t>0?1.1+Math.sin(i*30)*.03*t:0;if(this.right.rotation.x+=((t>0?.9:.12)-this.right.rotation.x)*l,this.right.position.y+=(21*Si+(t>0?.35:0)-this.right.position.y)*l,this.left.rotation.x+=((c?1.5:o)-this.left.rotation.x)*l,this.left.rotation.z=c?-.4:-.12,this.inner.position.y=n?Math.abs(Math.sin(this.walk))*.08:0,this.inner.rotation.z=e==="stun"?Math.sin(i*14)*.12:0,this.inner.rotation.x=e==="stun"?.3:t>0?.08:0,this.halo.scale.setScalar(1+t*2.6+Math.sin(i*5)*.12),e==="dead"){let h=Math.min(1,r/.7);this.inner.scale.set(1-h*.4,1-h,1-h*.4),this.root.visible=r<.7}}},mh=class{root=new Ke;body;halo=new Ke;orbit=new Ke;bone;constructor(e){this.body=new Do("hunter",e),this.body.root.scale.setScalar(2.2),this.root.add(this.body.root);let t=this.bone=new et({color:new Le(ar).multiplyScalar(1.5)}),n=Ut(new Jn({color:12101768,roughness:.8})),i=Ut(new Jn({color:2368556,roughness:.5})),r=(a,o,l,c,h,f,u,d,p=0)=>{let x=new ke(new Rt(l,c,h),o);return x.position.set(f,u,d),x.rotation.z=p,x.castShadow=o!==t,a.add(x),x};for(let a=0;a<24;a++){if([3,4,11,17,18].includes(a))continue;let o=a/24*Math.PI*2;r(this.halo,t,.42,a%3?.12:.5,.1,Math.cos(o)*1.75,Math.sin(o)*1.75,0,o+Math.PI/2)}this.halo.position.set(0,6.1,1.1),this.halo.rotation.x=-.35,this.root.add(this.halo);for(let a of[-1,1])for(let[o,l,c,h,f]of[[.9,5.9,1.5,1.05,.2],[1.75,6.75,1.4,.35,.16],[1.3,6.7,.9,-.1,.12],[2.35,7.2,.9,1,.11]])r(this.root,n,f,c,f,a*o,l,.1,-a*h);for(let a=0;a<6;a++){let o=new Ke,l=a/6*Math.PI*2;r(o,i,.5,.1,.5,0,.45,0),r(o,i,.5,.1,.5,0,-.35,0),r(o,t,.26,.5,.26,0,.05,0),o.position.set(Math.cos(l)*2.6,2.4+a%2*.9,Math.sin(l)*2.6),this.orbit.add(o)}this.root.add(this.orbit)}pose(e,t,n,i,r){this.body.reveal(!0),this.body.pose(e==="stun"?"stun":"alert",t,!1,i,0,r),this.body.root.rotation.x=n?.16:0,this.root.children[0].position.y=.9+Math.sin(i*1.3)*.22,this.halo.rotation.z+=r*(e==="hunt"?1.6:.3),this.orbit.rotation.y+=r*(e==="stun"?.1:.7),this.bone.color.setHex(e==="hunt"?16734770:ar).multiplyScalar(e==="stun"?.4:1.5)}};var cd=1454126,tm=.8,or=new Mt,Ps=new $n,kt=new F,No=new F,gh=new Yn,Is=new Le,hd=class{constructor(e=900,t){this.max=e;this.mesh=new Zn(t?new cn(2.3,2.3):new Rt(1,1,1),t?new et({map:t,transparent:!0,depthWrite:!1}):new et,e),this.mesh.frustumCulled=!1,this.mesh.setColorAt(0,Is.set(1,1,1))}max;clear(){this.list=[],this.mesh.count=0}mesh;list=[];real=At.real;add(e,t,n,i,r={}){for(let a=0;a<(r.n??1);a++){this.list.length>=this.max&&this.list.shift();let o=Math.random()*6.28,l=(r.speed??0)*Math.random(),c=r.spread??0,h=(r.life??.6)*(.6+Math.random()*.6);this.list.push({x:e+(Math.random()-.5)*c,y:t+(Math.random()-.5)*c,z:n+(Math.random()-.5)*c,vx:Math.cos(o)*l+(r.vx??0),vy:(r.up??0)*(.4+Math.random()),vz:Math.sin(o)*l+(r.vz??0),g:r.g??0,size:(r.size??.15)*(.6+Math.random()*.8),life:h,max:h,c:new Le(i).multiplyScalar(.75+Math.random()*.5)})}}update(e,t){this.list=this.list.filter(i=>(i.life-=e)>0);let n=0;this.real?Ps.copy(t):Ps.identity();for(let i of this.list){i.vy-=i.g*e,i.x+=i.vx*e,i.y+=i.vy*e,i.z+=i.vz*e;let r=i.size*Math.min(1,i.life/i.max*1.6);this.mesh.setMatrixAt(n,or.compose(kt.set(i.x,i.y,i.z),Ps,No.set(r,r,r))),this.mesh.setColorAt(n++,i.c)}this.mesh.count=n,this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.instanceColor&&(this.mesh.instanceColor.needsUpdate=!0)}},xh=class{renderer;scene=new Ws;camera=new Tn(32,1,.5,320);tex=jp();car;fx=new hd(900,At.real?this.tex.soft:void 0);real=At.real;yaw=0;zoom=56;shake=0;title=!0;cursor={x:0,y:0};aimPoint=new F;sky=new ja(11061464,3949624,1.35);hunter;marks=[];birds;flock={t:99,x:0,z:0,a:0};sun=new to(14674144,2.4);lamp=new eo(16769704,150,40,.5,.7,1.2);lights=[];cells=[];mages=new Map;shots=new Map;picks=new Map;net;orb;arrow;smoke=0;beams=[];warn;ring;behind=new an(1,1,{type:mn});pixels=new de;cue;lane;grip;cones=new Map;cargo=[];shields=new Map;domes=new Map;rays=new Map;camp=new Ke;gateGlow;focus=new F(0,0,60);shafts=[];flies;fly=[];composer;bloom;constructor(e,t){let n=this.renderer=e;n.shadowMap.enabled=!0,n.shadowMap.type=Qs,n.toneMapping=tr,n.toneMappingExposure=1.25;let i=this.scene;if(i.fog=new za(cd,.0075),i.background=new Le(cd),this.real){let a=new Jr(n);i.environment=a.fromScene(new uh,.04).texture,i.environmentIntensity=.42,a.dispose()}i.add(this.sky,this.sun,this.sun.target,this.lamp,this.lamp.target,this.fx.mesh),this.sun.castShadow=!0,this.sun.shadow.mapSize.set(At.lite?1024:2048,At.lite?1024:2048),Object.assign(this.sun.shadow.camera,{left:-46,right:46,top:46,bottom:-46,near:1,far:160}),this.sun.shadow.bias=-6e-4,this.sun.shadow.normalBias=.05;for(let a=0;a<3;a++){let o=this.glow(16742954,2.4);o.visible=!1,o.material.fog=!1,this.cells.push(o),i.add(o)}for(let a=0;a<(At.lite?3:5);a++){let o=new Ks(16777215,0,13,1.6);this.lights.push(o),i.add(o)}this.grow(t),this.car=new fh(this.tex,t.world),i.add(this.car.root),this.buildRam(),this.warn=new ke(new cn(1,1).rotateX(-Math.PI/2).translate(0,0,-.5),new et({color:Jt.bolt.color,transparent:!0,opacity:.4,depthTest:!1,blending:Xt})),this.warn.visible=!1,i.add(this.warn),this.tools(),this.fireflies(),this.stalker();let r=new an(1,1,{type:mn,samples:At.lite?2:4});this.real&&!At.lite&&(r.depthTexture=new vi(1,1)),this.composer=new sh(n,r),this.composer.addPass(new rh(i,this.camera)),this.real&&!At.lite&&this.composer.addPass(this.ao=new dh(this.camera)),this.bloom=new ta(new de(1,1),.62,.75,.75),this.composer.addPass(this.bloom),this.composer.addPass(new ea({uniforms:{tDiffuse:{value:null}},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`const float REAL=${this.real?"1.":"0."};varying vec2 u;uniform sampler2D tDiffuse;void main(){vec4 c=texture2D(tDiffuse,u);vec2 d=(u-.5)*vec2(1.15,1.);c.rgb*=mix(1.,.16,smoothstep(.36,.78,length(d)));float l=dot(c.rgb,vec3(.2126,.7152,.0722));c.rgb=mix(c.rgb,vec3(l),.16*REAL);c.rgb*=mix(1.,.72+.5*smoothstep(0.,.5,l),REAL);c.rgb*=1.+(fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)-.5)*.07*REAL;gl_FragColor=c;}`})),this.composer.addPass(new ah),this.pickTitleYaw(t.world.obstacles,t.car.x,t.car.z),this.resize(),this.warm(t)}titleYaw=.75;pickTitleYaw(e,t,n){let i=1e9;for(let r=0;r<48;r++){let a=r/48*Math.PI*2-Math.PI,o=Math.abs(Math.abs(a)-.75)*4;for(let l of e)for(let c of[8,13,18,24])for(let h of[-.2,0,.2]){let f=Math.hypot(t+st(a+h)*c-l.x,n+rt(a+h)*c-l.z),u=l.kind==="moss"?9:l.kind==="pine"?4.5:l.r+1.5;o+=Math.max(0,u-f)}o<i&&(i=o,this.titleYaw=a)}}land=new Ke;seed=-1;grow(e){let t=this.land;this.land=new Ke,this.seed=e.world.seed,this.cover.clear(),this.rocks.clear(),this.down.clear(),this.falling=[],this.shafts=[],this.camp=new Ke;for(let n of e.cover)n.kind!=="pine"&&n.kind!=="moss"&&this.rocks.add(n.id);ed(e.world),this.terrain(e.world),this.nature(e.cover,e),this.gateway(e.world.gate),this.homestead(),this.scene.remove(t),this.scene.add(this.land),t.traverse(n=>{if(n instanceof ke){n.geometry.dispose();for(let i of[n.material].flat())i.userData.own&&i.map?.dispose(),i.dispose();n instanceof Zn&&n.dispose()}})}reset(e){let t=e.world.seed!==this.seed;t?(this.grow(e),this.pickTitleYaw(e.world.obstacles,e.car.x,e.car.z)):ed(e.world),this.car.world=e.world;for(let n of this.mages.values())this.scene.remove(n.root);for(let n of this.shots.values())this.drop(n);for(let n of this.picks.values())this.scene.remove(n);for(let n of this.cones.values())n.visible=!1;for(let n of this.shields.values())this.scene.remove(n);this.shields.clear();for(let n of[this.domes,this.rays]){for(let i of n.values())this.scene.remove(i);n.clear()}this.mages.clear(),this.shots.clear(),this.picks.clear(),this.syncCover(e),this.flock.t=99,this.yaw=0,this.focus.set(e.car.x,We(e.car.x,e.car.z),e.car.z),t&&this.warm(e)}all=!1;kept=new WeakSet;warm(e){let{x:t,z:n}=e.car,i={title:this.title,touch:this.touch},r=u=>({x:t+(u%5-2)*3,z:n-6-Math.floor(u/5)*3}),a=N.spells&&["fire","water","stone","wind","bolt"].map((u,d)=>({...e.mages.find(p=>p.el===u)??e.mages[0],id:9e3+d,el:u,...r(d),state:"alert",cast:.6,castYaw:0,shield:d%2===0,level:2,t:0})),o=["fire","water","stone","wind","reflect","shard","bullet"],l=(u,d,p=!1)=>({id:9100+d,kind:u,...r(d+5),y:1,vx:0,vz:5,r:.6,life:2,age:.6,damage:1,grip:0,perfect:p}),c=Object.assign(Object.create(e),{world:Object.assign(Object.create(e.world),{obstacles:[],pickups:[...qt,"repair","cell"].map((u,d)=>({...r(d),kind:u,taken:!1,n:1}))}),mages:a,shots:[...o.map((u,d)=>l(u,d)),l("reflect",7,!0),l("bullet",8,!0)],car:{...e.car,net:!0,charged:9,cells:3,disguise:.5,hp:20},orb:{angle:0,turned:1},gust:{id:9103,held:.3},decoy:{x:t,z:n,yaw:0,t:5},fogs:[{x:t,z:n,t:5}],carry:Object.fromEntries(qt.map(u=>[u,1])),modules:new Set([...e.modules,"core"]),gateOpen:!0,hunter:Object.assign(Object.create(e.hunter),{state:"hunt",x:t+6,z:n-12,marks:[{x:t,z:n,t:.5}],charge:1,dread:.5})});this.title=!1,a.forEach((u,d)=>{let p=u;d%2?p.point=!0:p.raid={sack:[]}}),this.draw(c,1/60,!1),this.play([{t:"break",x:t,z:n,el:"fire"},{t:"bolt",x:t,z:n,x2:t+5,z2:n},{t:"blast",x:t,z:n,r:3}],c);for(let u of a)Object.assign(u,{state:"stun",t:1});this.draw(c,1/60,!1);for(let u of a)u.state="patrol";c.car.crouch=!0;let h=this.composer.readBuffer,f=this.renderer;this.draw(c,1/60,!1),f.setRenderTarget(h),f.compile(this.scene,this.camera),f.setRenderTarget(null),this.all=!0,this.draw(c,1/60),this.all=!1;for(let u of f.info.programs??[])this.kept.has(u)||(this.kept.add(u),u.usedTimes++);for(let u of this.shards)this.scene.remove(u.o),u.o.material.dispose();this.shards=[];for(let u of this.beams)this.drop(u.o);this.beams=[],this.fx.clear(),this.shake=0,Object.assign(this,i),this.reset(e),this.draw(e,1/60,!1)}reveal(){let e=[];return this.scene.traverse(t=>{t.isLight||(e.push([t,t.visible,t.frustumCulled]),t.visible=!0,t.frustumCulled=!1)}),()=>{for(let[t,n,i]of e)t.visible=n,t.frustumCulled=i}}dispose(){this.scene.traverse(e=>{let t=e;if(t.geometry&&t.geometry.dispose(),t.material)for(let n of[t.material].flat())n.userData.own&&n.map?.dispose(),n.dispose();e instanceof Zn&&e.dispose()});for(let e of this.pool.values())for(let t of e)this.scrap(t);this.pool.clear();for(let e of Object.values(this.tex).flat())for(let t of e instanceof En?[e]:[e.a,e.b,e.leg])Rs.get(t)?.bump?.dispose(),t.dispose();this.scene.environment?.dispose(),this.litter?.dispose(),this.sun.shadow.dispose(),this.behind.dispose(),this.ao?.dispose(),this.bloom.dispose(),this.composer.dispose()}quality(e){this.ao&&(this.ao.enabled=e.ao),this.every=e.every}every=1;ao;touch=!1;tock=0;wide=1;high=1;lift=0;far=1;resize(e=Math.min(devicePixelRatio,1.5)){let t=this.renderer.domElement,n=this.wide=t.clientWidth||innerWidth,i=this.high=t.clientHeight||innerHeight;this.renderer.setPixelRatio(e),this.renderer.setSize(n,i,!1),this.composer.setPixelRatio(e),this.composer.setSize(n,i),this.bloom.setSize(n*e/2,i*e/2),this.camera.aspect=n/i,this.lift?this.camera.setViewOffset(n,i,0,this.lift,n,i):this.camera.clearViewOffset(),this.camera.updateProjectionMatrix(),this.scene.fog.density=.0075/this.far}terrain(e){let{tex:t,span:n}=Qp(e),i=8,r=50,a=i*r,o=n/a,l=a+3,c=new Float32Array(l*l);for(let u=0;u<l;u++)for(let d=0;d<l;d++)c[u*l+d]=We((d-1)*o-n/2,(u-1)*o-n/2);let h=Ut(Mn(t,{vertexColors:!0,roughness:.95}),{ground:!0});h.userData.own=!0;for(let u=0;u<i;u++)for(let d=0;d<i;d++){let p=new cn(1,1,r,r),{position:x,normal:m,uv:g}=p.attributes,b=new Float32Array(x.count*3);for(let _=0;_<=r;_++)for(let T=0;T<=r;T++){let w=_*(r+1)+T,v=d*r+T,y=u*r+_,C=(y+1)*l+v+1,I=c[C],U=c[C-1]-c[C+1],G=c[C-l]-c[C+l],k=Math.hypot(U,o*2,G);x.setXYZ(w,v*o-n/2,I,y*o-n/2),m.setXYZ(w,U/k,o*2/k,G/k),g.setXY(w,v/a,1-y/a);let X=Fi.clamp(.98+I*.13,.5,1.5);b.set([X,X,X*.94],w*3)}p.setAttribute("color",new $t(b,3));let M=new ke(p,h);M.receiveShadow=!0,this.land.add(M)}let f=new ke(new kn(200,16,12),new on({side:vn,depthWrite:!1,fog:!1,vertexShader:"varying vec3 v;void main(){v=normalize(position);gl_Position=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.);}",fragmentShader:`varying vec3 v;void main(){float h=clamp(floor((v.y+.02)*22.)/22.,0.,1.);vec3 a=vec3(${new Le(cd).toArray().map(u=>u.toFixed(4))}),b=vec3(.10,.26,.24);gl_FragColor=vec4(mix(a,b,smoothstep(0.,.5,h)),1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}));f.name="sky",f.frustumCulled=!1,this.land.add(f)}instanced(e,t,n,i=!0){let r=new Map;for(let a of n){let o=Math.floor(a.x/48)*100+Math.floor(a.z/48),l=r.get(o);l?l.push(a):r.set(o,[a])}for(let a of r.values()){let o=new Zn(e,t,a.length);a.forEach((l,c)=>{if(o.setMatrixAt(c,or.compose(kt.set(l.x,l.y,l.z),Ps.setFromEuler(gh.set(0,l.ry,0)),No.set(...l.s))),l.c!==void 0&&o.setColorAt(c,Is.setHex(l.c)),l.id!==void 0&&l.id>=0){let h=this.cover.get(l.id)??[];h.push({m:o,i:c,o:new Mt().copy(or)}),this.cover.set(l.id,h)}}),o.castShadow=i,o.receiveShadow=!0,o.computeBoundingSphere(),this.land.add(o)}}cover=new Map;falling=[];down=new Set;rocks=new Set;pose(e,t,n,i,r,a,o=1){let l=We(t,n),c=new Mt().makeTranslation(t,l-a,n).multiply(new Mt().makeRotationAxis(new F(Math.cos(i),0,-Math.sin(i)),r)).multiply(new Mt().makeScale(o,o,o)).multiply(new Mt().makeTranslation(-t,-l,-n));for(let h of this.cover.get(e)??[])h.m.setMatrixAt(h.i,or.multiplyMatrices(c,h.o)),h.m.instanceMatrix.needsUpdate=!0}fall(e){for(let t of this.falling){t.t+=e;let n=Math.min(1,t.t/1.1),i=Math.max(0,t.t-1.6)*2.2;t.tree?this.pose(t.id,t.x,t.z,t.a,n*n*1.5,i,t.t>3?0:1):this.pose(t.id,t.x,t.z,t.a,0,0,Math.max(0,1-t.t*5))}this.falling=this.falling.filter(t=>t.t<3.1)}ghost=null;clouds=new Map;shell=new et({color:3121092,transparent:!0,opacity:.45,fog:!1});illusions(e,t){e.decoy&&!this.ghost&&(this.ghost=this.car.root.clone(!0),this.ghost.traverse(n=>{n instanceof ke?(n.material=this.shell,n.castShadow=n.receiveShadow=!1):(n instanceof es||n instanceof ns)&&(n.visible=!1)}),this.scene.add(this.ghost)),!e.decoy&&this.ghost&&(this.scene.remove(this.ghost),this.ghost=null),this.shell.opacity=.42+Math.sin(t*23)*.07+(Math.sin(t*5.3)>.94?.3:0);for(let n of e.fogs)if(!this.clouds.has(n)){let i=[];for(let r=0;r<26;r++){let a=r*2.4,o=N.steam.radius*(.35+.65*Math.sqrt(r/26)),l=n.x+Math.cos(a)*o,c=n.z+Math.sin(a)*o,h=new es(new Qi({map:this.tex.soft,color:14478312,transparent:!0,opacity:0,depthWrite:!1,rotation:r}));h.position.set(l,We(l,c)+1.8+r%3*.7,c),i.push(h),this.scene.add(h)}this.clouds.set(n,i)}for(let[n,i]of this.clouds){let r=n.t,a=e.fogs.includes(n),o=N.steam.time-r;if(!a){for(let l of i)this.scene.remove(l),l.material.dispose();this.clouds.delete(n);continue}i.forEach((l,c)=>{l.material.opacity=.42*Math.min(1,o*2.2)*Math.min(1,r/1.8),l.scale.setScalar((7.5+c%4)*Math.min(1,.4+o*1.4)),l.material.rotation=c+t*.12*(c%2?1:-1)})}}syncCover(e){this.falling=[];let t=new Set(e.world.obstacles.map(n=>n.id));for(let n of this.cover.keys())t.has(n)!==!this.down.has(n)&&(this.pose(n,0,0,0,0,0,t.has(n)?1:0),t.has(n)?this.down.delete(n):this.down.add(n))}litter;nature(e,t){let n=this.tex,i=fn(t.world.seed+5),r=O=>e.filter(Z=>Z.kind===O),a=Mn,o=this.real,l=Ut(a(n.pine,{side:Yt,forceSinglePass:!0}),{keep:3.6,edge:!0}),c=Ut(a(n.moss,{side:Yt,forceSinglePass:!0}),{keep:3,edge:!0}),h=Ut(a(n.leafA,{alphaTest:.5,side:Yt,forceSinglePass:!0}),{leaf:!0}),f=Ut(a(n.leafB,{alphaTest:.5,side:Yt,forceSinglePass:!0}),{leaf:!0}),u=(O,Z,J)=>{let ie=O.attributes.uv;for(let ce=0;ce<ie.count;ce++)ie.setXY(ce,ie.getX(ce)*Z,ie.getY(ce)*J);return O},p=o?[((O,Z)=>{let J=O.attributes.position;for(let ie=0;ie<J.count;ie++){let ce=J.getX(ie),ue=J.getY(ie),ye=J.getZ(ie),Re=Math.atan2(ye,ce),se=1+Z*(Math.sin(Re*5+ue*.7)*.5+Math.sin(Re*9-ue*1.1)*.35)+Math.max(0,1.6-ue)*.2*Math.max(0,Math.sin(Re*4));J.setX(ie,ce*se),J.setZ(ie,ye*se)}return O.computeVertexNormals(),O})(u(new xn(.3,1.1,18,20,24,!0),2,5).translate(0,9,0),.07)]:[u(new xn(.35,1,18,8,1),2,5).translate(0,9,0),u(new xn(1,1.7,.9,8,1),2,.4).translate(0,.3,0)];for(let O=0;O<7;O++)p.push(Hn(.12,.12,1.6).rotateX(-.35).translate(0,0,1.2).rotateY(O*2.4).translate(0,2.4+O*.75,0));let x=[];if(o)for(let O=0;O<13;O++){let Z=O/12,J=4.4*(1-Z)**.85+.7,ie=5.6+O*1.02,ce=Math.round(9-Z*3);for(let ue=0;ue<ce;ue++){let ye=J*(.8+i()*.35);x.push(Ku(new cn(ye*.85,ye,1,2).translate(0,-ye/2,0).rotateX(Math.PI/2-.42-i()*.3-(1-Z)*.12).rotateZ((i()-.5)*.3).rotateY(ue/ce*6.283+O*1.7+i()*.4).translate(0,ie+i()*.5,0),0,ie-2.2,0))}}else for(let O=0;O<8;O++){let Z=O/7,J=4.6*(1-Z)+.7;x.push(u(new xn(J*.12,J,3.4-Z,9,1,!0),Math.max(2,Math.round(5-Z*3)),1).rotateY(O*1.3).rotateX((i()-.5)*.12).translate(0,6.6+O*1.75,0))}let m=O=>Bi(O.map(Z=>Z.index?Z.toNonIndexed():Z)),g=m(p),b=m(x),M=(O,Z)=>({x:O.x,y:We(O.x,O.z)-.5,z:O.z,ry:O.rot,s:[O.r,Z,O.r],id:O.id}),_=[];for(let O=0;O<250;O++){let Z=i()*6.28,J=$e+6+i()*7,ie=Math.cos(Z)*J,ce=Math.sin(Z)*J;Math.hypot(ie-t.world.gate.x*1.08,ce-t.world.gate.z*1.08)>15&&_.push({kind:"pine",x:ie,z:ce,r:.8+i()*.5,h:18+i()*9,rot:i()*6,id:-1})}let T=[...r("pine"),..._],w=()=>[16777215,14215376,11849664,15130808][Math.floor(i()*4)];this.instanced(g,l,T.map(O=>M(O,O.h/18))),this.instanced(b,h,T.map(O=>({...M(O,O.h/18),s:[.6+O.r*.25,O.h/18,.6+O.r*.25],c:w()})));for(let O=0;O<2;O++){let Z=fn(60+O),J=[],ie=[],ce=(ye,Re,se,Me,we)=>{let Ae=[ye.clone()],Ce=ye.clone(),tt=Re.clone();for(let je=0;je<5;je++)tt.add(new F((Z()-.5)*.8,(Z()-.35)*.5,(Z()-.5)*.8)).normalize(),Ce.addScaledVector(tt,se/5),Ae.push(Ce.clone());let qe=new ts(new Di(Ae),o?16:8,1,o?12:6),pt=qe.attributes.position,yt=qe.attributes.normal;for(let je=0;je<pt.count;je++){let V=Math.floor(je/(o?13:7))/(o?16:8),Gt=Me*(1-V*.7)*(o?.88+It(je*.37,se*9)*.3:1);pt.setXYZ(je,pt.getX(je)-yt.getX(je)*(1-Gt),pt.getY(je)-yt.getY(je)*(1-Gt),pt.getZ(je)-yt.getZ(je)*(1-Gt))}if(J.push(u(qe,se/3,Me*2.2+.3)),we>0)for(let je=0;je<3;je++){let V=Ae[2+je];ce(V,new F(Math.cos(je*2.2+O*2+Z()),.35+Z()*.4,Math.sin(je*2.2+O*2+Z())).normalize(),se*.62,Me*.45,we-1)}else for(let je=0;je<2;je++){let V=Ae[3+je*2]??Ae[5];if(o)for(let Gt=0;Gt<9;Gt++){let gt=1.3+Z()*1.1,St=V.x+(Z()-.5)*2.2,Te=V.y+(Z()-.4)*1.3,Vt=V.z+(Z()-.5)*2.2;ie.push(Ku(new cn(gt,gt).rotateX(-.5-Z()*1.6).rotateY(Z()*6.28).translate(St,Te,Vt),V.x,V.y-.9,V.z))}else ie.push(new ka(1.5+Z()*.8,1.7,7,1,!0).rotateY(Z()*6).translate(V.x,V.y-.2,V.z))}};ce(new F(0,-.4,0),new F((O-.5)*.3,1,.1).normalize(),7.5,1.05,2);for(let ye=0;ye<6;ye++){let Re=ye*1.05+Z()*.4;J.push(u(new ts(new Di([new F(0,1.1,0),new F(Math.cos(Re)*1.2,.45,Math.sin(Re)*1.2),new F(Math.cos(Re+.3)*2.6,.05,Math.sin(Re+.3)*2.6),new F(Math.cos(Re)*3.6,-.5,Math.sin(Re)*3.6)]),o?12:6,.3,o?9:5),1.4,.7))}let ue=r("moss").filter((ye,Re)=>Re%2===O).map(ye=>M(ye,1));ue.forEach(ye=>{let Re=ye.s[0]/1.25;ye.s=[Re,Re,Re],ye.y+=.2}),this.instanced(m(J),c,ue),this.instanced(m(ie),f,ue.map(ye=>({...ye,c:w()})))}let v=Ut(Mn(n.stone,{vertexColors:!0}),{keep:4.5}),y=Ut(Mn(n.brick,{vertexColors:!0}),{keep:3.8}),C=O=>{let Z=O.attributes.normal,J=O.attributes.position,ie=new Float32Array(Z.count*3);for(let ce=0;ce<Z.count;ce++){let ue=Z.getY(ce),ye=o?Fi.smoothstep(ue+(It(J.getX(ce)*5+30,J.getZ(ce)*5+30)-.5)*.7,.35,.85):+(ue>.55),Re=[.9-.28*ye,.93+.02*ye,.88-.48*ye],se=.55+Math.min(.45,Math.max(0,J.getY(ce)+.2)*.5);ie.set(Re.map(Me=>Me*se),ce*3)}return O.setAttribute("color",new $t(ie,3)),O},I=(O,Z=1)=>{let J=fn(O),ie=[];for(let ce=0;ce<6;ce++){let ue=ce?.45+J()*.5:1.15,ye=ce*1.26+J(),Re=ce?.62:0,se=ce?ue*(.9+J()*.5):1.75;ie.push(Hn(ue*1.25,se,ue*1.15,U*Z).rotateX((J()-.5)*.35).rotateZ((J()-.5)*.35).rotateY(J()*3).translate(Math.cos(ye)*Re,se*.38,Math.sin(ye)*Re))}return C(m(ie))},U=.3;for(let O=0;O<3;O++){let Z=o?C(Ao(80+O,.35,.1,.34,10).scale(1.05,1.02,1.05).translate(0,.42,0)):I(80+O,1.8),J=(ce,ue)=>({x:ce.x,y:We(ce.x,ce.z)-.4,z:ce.z,ry:ce.rot,s:[ce.r,ue,ce.r],id:ce.id});this.instanced(Z,v,e.filter((ce,ue)=>(ce.kind==="rock"||ce.kind==="low")&&ue%3===O).map(ce=>J(ce,(ce.h+.3)/1.45)));let ie=[];for(let ce=0;ce<290;ce++){let ue=(i()*2-1)*$e,ye=(i()*2-1)*$e,Re=.12+i()*.3;ie.push({x:ue,y:We(ue,ye),z:ye,ry:i()*6,s:[Re,Re,Re]})}this.instanced(o?C(Ao(70+O,.35,0,.34,3)):Z,v,ie,!1)}for(let O=0;O<2;O++){let Z=fn(90+O),J=[];for(let ie=0;ie<6;ie++){let ce=1.9-ie*.12;J.push(Hn(ce+Z()*.3,.24,ce+Z()*.3,.7).rotateY(Z()*.7).scale(1,.95,1).translate((Z()-.5)*.35,.08+ie*.19,(Z()-.5)*.35))}this.instanced(C(o?Ao(95+O,.8,.26,.42,10).scale(.98,.56,.98).translate(0,.55,0):m(J)),v,r("cliff").filter((ie,ce)=>ce%2===O).map(ie=>({x:ie.x,y:We(ie.x,ie.z)-2,z:ie.z,ry:ie.rot,s:[ie.r,ie.h+1.4,ie.r]})))}let G=[];if(o)for(let O=0;O<6;O++)for(let Z=-1;Z<=1;Z++)G.push(Hn(.62+i()*.08,.165,.74+i()*.16,.45).rotateY((i()-.5)*.1).translate(Z*.46+(O%2-.5)*.2,.083+O*.166,(i()-.5)*.08));this.instanced(C(o?m(G):Hn(1.36,1,.8,.55).translate(0,.5,0)),y,r("wall").map(O=>({x:O.x,y:We(O.x,O.z)-1.2,z:O.z,ry:O.rot,s:[1,O.h+.9,1],id:O.id}))),this.instanced(u(new xn(.62,.62,1.3,o?24:9),2,.5).rotateZ(Math.PI/2),c,r("log").map(O=>({x:O.x,y:We(O.x,O.z)+.4,z:O.z,ry:O.rot,s:[1.15,1,1],id:O.id})));let k=(O,Z,J,ie=0)=>{let ce=[];for(let Re=0;Re<J;Re++)ce.push(new cn(O,Z).translate(0,Z/2,0).rotateX(ie).rotateY(Re/J*(ie?6.283:Math.PI)));let ue=m(ce),ye=ue.attributes.normal;for(let Re=0;Re<ye.count;Re++)ye.setXYZ(Re,0,1,0);return ue},X={alphaTest:.5,side:Yt,forceSinglePass:!0},$=[],A=[];for(let O=0;O<(o?At.lite?16e3:33e3:At.lite?14e3:2e4);O++){let Z=(i()*2-1)*$e,J=(i()*2-1)*$e;if(Math.hypot(Z,J)>$e)continue;let ie=t.world.roadDist(Z,J),ce=It(Z*.16,J*.16);if(ie<1.8+ce*2||ce<.35||t.world.clearings.some(ye=>Math.hypot(Z-ye.x,J-ye.z)<ye.r*.6)&&i()<.75)continue;let ue=.6+i()*.7;(i()<.13?A:$).push({x:Z,y:We(Z,J)-.05,z:J,ry:i()*6,s:[ue,ue*(.7+i()*.5),ue],c:w()})}for(let O of t.world.ferns)for(let Z=0;Z<34;Z++){let J=i()*6.28,ie=Math.sqrt(i())*O.r,ce=O.x+Math.cos(J)*ie,ue=O.z+Math.sin(J)*ie,ye=1.5+i()*.7;A.push({x:ce,y:We(ce,ue)-.05,z:ue,ry:i()*6,s:[ye,ye*1.1,ye],c:o?new Le().setHSL(.24+i()*.06,.32,.36+i()*.16).getHex():10272904})}this.instanced(k(.9,.75,2),Ut(a(n.grass,X),{ground:!0,flat:!0}),$,!1);let S=()=>{let O=[];for(let Z=0;Z<9;Z++){let J=new cn(.46,1.15,2,5).translate(0,.575,0),ie=J.attributes.position;for(let ue=0;ue<ie.count;ue++){let ye=ie.getY(ue)/1.15,Re=.35+ye*1.25,se=ye*1.05;ie.setXYZ(ue,ie.getX(ue),Math.cos(Re*.75)*se-Math.abs(ie.getX(ue))*.35,Math.sin(Re*.75)*se)}J.computeVertexNormals();let ce=J.attributes.normal;for(let ue=0;ue<ce.count;ue++){let ye=ce.getX(ue)*.6,Re=ce.getZ(ue)*.6;ce.setXYZ(ue,ye,1,Re)}J.normalizeNormals(),O.push(J.scale(1,.85+Z%3*.15,1).rotateY(Z/9*6.283+Z%2*.2))}return m(O)};if(this.instanced(o?S():k(.7,1.1,6,.75),Ut(a(n.fern,X),{ground:!0,flat:!0}),A,!1),o){let O=[],Z=[];for(let J=0;J<(At.lite?5e3:11500);J++){let ie=(i()*2-1)*$e,ce=(i()*2-1)*$e;if(Math.hypot(ie,ce)>$e||t.world.roadDist(ie,ce)<2.2&&i()<.7)continue;let ue=1.3+i()*1.2;i()<.8?O.push({x:ie,y:We(ie,ce)+.06,z:ce,ry:i()*6,s:[ue,1,ue],c:w()}):Z.push({x:ie,y:We(ie,ce)+.05,z:ce,ry:i()*6,s:[.5+i(),.6+i()*.8,.6+i()*.8]})}this.instanced(new cn(1,1).rotateX(-Math.PI/2+.12),Ut(a(this.litter??=Hp(),X),{ground:!0,flat:!0}),O,!1),this.instanced(new xn(.03,.05,1.3,5).rotateZ(Math.PI/2),Ut(a(n.pine),{ground:!0}),Z,!1)}let L=[];for(let O of e)if(O.kind==="rock"||O.kind==="pine"||O.kind==="moss"){let Z=Math.round(6+O.r*5);for(let J=0;J<Z;J++){let ie=J/Z*6.28+i()*.3,ce=O.r*(O.kind==="rock"?1.1:1.25)+.25,ue=O.x+Math.cos(ie)*ce,ye=O.z+Math.sin(ie)*ce,Re=.75+i()*.5;L.push({x:ue,y:We(ue,ye)-.05,z:ye,ry:i()*6,s:[Re,Re,Re],c:15269824,id:O.id})}}this.instanced(k(.9,.75,2),Ut(a(n.grass,{...X,emissiveMap:n.grass,emissive:6978128}),{ground:!0,flat:!0}),L,!1);let D=[],W=[],j=[],te=new Le,_e=(O,Z)=>hh(O,Z,"accent",te).getHex(),Y=(O,Z,J)=>{let ie=3+Math.floor(i()*4),ce=We(O,Z),ue=_e(O,Z);for(let ye=0;ye<ie;ye++){let Re=i()*6.28,se=i()*1.1*J,Me=O+Math.cos(Re)*se,we=Z+Math.sin(Re)*se,Ae=(.13+i()*.2)*J,Ce=Ae*(1.5+i()*2.5),tt=We(Me,we);D.push({x:Me,y:tt+Ce,z:we,ry:Re,s:[Ae*1.7,Ae*.9,Ae*1.7],c:ue},{x:Me,y:tt+Ce+Ae*.6,z:we,ry:Re,s:[Ae,Ae*.7,Ae],c:ue}),W.push({x:Me,y:tt+Ce/2,z:we,ry:Re,s:[Ae*.4,Ce,Ae*.4]})}j.push({x:O,y:ce+.9,z:Z,ry:0,s:[5.5*J,1,5.5*J],c:ue})};for(let O of e)if(O.kind==="moss"&&i()<.8||O.kind==="log"&&i()<.12||O.kind==="rock"&&i()<.45||O.kind==="pine"&&i()<.16){let Z=i()*6.28,J=O.r+.9;Y(O.x+Math.cos(Z)*J,O.z+Math.sin(Z)*J,.8+i()*.5)}for(let O of t.world.ferns)Y(O.x,O.z,1);this.instanced(o?new kn(.55,16,8,0,6.2832,0,1.75):new Rt(1,1,1),nd(new et({color:new Le(2.4,2.4,2.4).multiplyScalar(o?.7:1)})),o?D.filter((O,Z)=>Z%2===0):D,!1),this.instanced(o?new xn(.4,.6,1,10):new Rt(1,1,1),Ut(new ti({color:10135696})),W,!1),this.instanced(new cn(1,1).rotateX(-Math.PI/2),nd(new et({map:n.soft,transparent:!0,opacity:.42,depthWrite:!1,blending:Xt})),j,!1);let pe=(O,Z,J,ie)=>{let ce=new ke(new cn(J,30),new et({map:n.shaft,color:hh(O,Z,"mist").lerp(new Le(16773832),.45),transparent:!0,opacity:ie,depthWrite:!1,side:Yt,forceSinglePass:!0,blending:Xt,fog:!1}));ce.position.set(O,We(O,Z)+12,Z),ce.rotation.z=.5,ce.userData.o=ie,this.shafts.push(ce),this.land.add(ce)};for(let O of t.world.clearings)for(let Z=0;Z<4;Z++)pe(O.x+(i()-.5)*O.r*2,O.z+(i()-.5)*O.r*2,2.5+i()*4,.2);for(let O=0;O<100;O++){let Z=i()*6.28,J=Math.sqrt(i())*$e*.92;pe(Math.cos(Z)*J,Math.sin(Z)*J,1.5+i()*3.5,.15)}}stalker(){this.hunter=new mh(this.tex.glow),this.hunter.root.visible=!1,this.scene.add(this.hunter.root);let e=(n,i,r)=>{let a=new ke(n.rotateX(-Math.PI/2),new et({color:i,transparent:!0,opacity:r,depthTest:!1,depthWrite:!1,blending:Xt,fog:!1}));return a.renderOrder=6,a};for(let n=0;n<8;n++){let i=new Ke;i.add(e(new Ms(.94,1,this.real?64:16),16730658,.95),e(new kr(.94,this.real?64:16),16726556,.3)),i.visible=!1,this.marks.push(i),this.scene.add(i)}let t=new Wt;t.setAttribute("position",new ht([0,0,-.3,0,0,.35,-1,.45,.1,0,0,-.3,1,.45,.1,0,0,.35],3)),this.birds=new Zn(t,new et({color:329738,side:Yt,forceSinglePass:!0}),26),this.birds.frustumCulled=!1,this.birds.visible=!1,this.scene.add(this.birds)}drawStalker(e,t,n){let i=e.hunter,r=this.hunter,a=We(i.x,i.z),o=i.state==="dead",l=i.state==="leave"?i.t*5:0;r.root.visible=!this.title&&(i.here||i.state==="leave"&&i.t<2||o&&i.t<3),r.root.scale.setScalar(o?Math.max(.01,1-i.t/3):1),o&&i.t<3&&this.fx.add(i.x,a+3,i.z,Math.random()<.5?16765514:16734762,{n:4,speed:7,up:5,life:1,size:.3,spread:1.6}),r.root.position.set(i.x,a+l,i.z),r.root.rotation.y=i.yaw,r.root.visible&&(r.pose(i.state,Math.min(1,i.charge),i.state==="hunt"||i.state==="search",n,t),Math.random()<.7&&this.fx.add(i.x,a+.4+l,i.z,10465472,{speed:1.5,up:.8,life:1.3,size:.4,spread:2.4})),this.cone(e,{id:-1,x:i.x,z:i.z,yaw:i.yaw,sense:i.state==="hunt"?1:i.sense,warm:!1},!this.title&&(i.state==="search"||i.state==="hunt"),i.sight(),N.hunter.halfAngle,i.state==="hunt"?.4:1.2),this.marks.forEach((h,f)=>{let u=i.marks[f];if(h.visible=!!u,!u)return;let d=1-Math.min(1,u.t/N.hunter.fuse);h.position.set(u.x,We(u.x,u.z)+.5,u.z),h.scale.setScalar(N.hunter.blast),h.children[1].scale.set(d,1,d)}),this.fall(t),this.illusions(e,n),this.flyShards(t),this.guide(e,t,n),this.gunArc(e),this.sky.intensity=1.35*(1-.4*(this.title?0:i.dread)),this.sun.intensity=2.4*(1-.45*(this.title?0:i.dread));let c=this.flock;if(this.birds.visible=(c.t+=t)<6,this.birds.visible){for(let h=0;h<26;h++){let f=Math.max(0,c.t-h*.04)*(9+h%5),u=c.a+Math.sin(h*7)*.5,d=c.x+Math.sin(h*12.9)*9+st(u)*f,p=c.z+Math.cos(h*4.7)*9+rt(u)*f,x=Math.sin(n*22+h*2),m=.5+h%4*.1;this.birds.setMatrixAt(h,or.compose(kt.set(d,We(d,p)+6+f*.32,p),Ps.setFromEuler(gh.set(0,u,0)),No.set(m,m*x*1.8,m)))}this.birds.instanceMatrix.needsUpdate=!0}}fireflies(){this.flies=new Zn(this.real?new oi(.5,1):new Rt(1,1,1),new et({color:new Le(3,3,3)}),130),this.flies.frustumCulled=!1;for(let t=0;t<130;t++)this.fly.push({x:999,z:999,y:0,s:Math.random()*100}),this.flies.setColorAt(t,Is.setHex(16762954));this.scene.add(this.flies)}gateway(e){let t=Math.atan2(-e.x,-e.z),n=new Ke,i=Ut(Mn(this.tex.brick)),r=(m,g,b,M,_,T,w=i)=>{let v=new ke(Hn(m,g,b,.55),w);return v.position.set(M,_,T),v.castShadow=!0,n.add(v),v};r(1.8,7,1.8,-4.6,3,0),r(1.8,7,1.8,4.6,3,0),r(12,1.2,1.6,0,6.9,0),r(9,.9,1.3,0,7.9,0,Ut(Mn(this.tex.wood)));let a=new et({color:16730658}),o=new et({color:16761677}),l=(m,g,b,M,_)=>{for(let[w,v]of[[.7,.75],[.95,.45]]){let y=new ke(this.real?new kn(.5,18,12).scale(1.05*_,.85*_,1.05*_):new Rt(w*_,v*_,w*_),a);y.position.set(g,b,M),m.add(y)}let T=new ke(new Rt(.3*_,.2*_,.3*_),o);T.position.set(g,b-.5*_,M),m.add(T)};this.gateGlow=new Ke;for(let m=0;m<5;m++)l(this.gateGlow,-3+m*1.5,5.6-Math.sin((m+.5)/5*Math.PI)*.4,0,.9);n.add(this.gateGlow),this.beacon=new ke(new cn(9,60).translate(0,26,0),new et({map:this.tex.shaft,transparent:!0,depthWrite:!1,side:Yt,forceSinglePass:!0,blending:Xt,fog:!1})),this.beacon.position.set(e.x,We(e.x,e.z),e.z),this.land.add(this.beacon),n.position.set(e.x,We(e.x,e.z)-.5,e.z),n.rotation.y=t,this.land.add(n);let c=new Ke,h=fn(12),f=m=>new et({color:m,fog:!1}),u=[3425087,4143670,4861740,3099204].map(f),d=[5908e3,2575173,3487802].map(f),p=f(14256700),x=f(13187612);for(let m=0;m<46;m++){let g=Math.floor(m/8),b=(h()-.5)*(30-g*4),M=3+h()*3.5,_=3+h()*2.5,T=g*4+h()*1.5,w=-g*1.6+h()*2,v=(y,C,I,U,G,k,X)=>{let $=new ke(new Rt(y,C,I),X);$.position.set(U,G,k),$.rotation.z=(h()-.5)*.07,c.add($)};v(M,_,4,b,T+_/2,w,u[m%4]),v(M+1.1,.7,5,b,T+_+.2,w,d[m%3]),v(.6,.9,.1,b-M*.22,T+_*.55,w+2.05,p),m%2&&v(.6,.9,.1,b+M*.2,T+_*.5,w+2.05,p),m%3===0&&v(.7,.7,.7,b+M*.5,T+_*.7,w+2.4,x),m%5===0&&v(.6,2.4,.15,b-M*.52,T+_*.5,w+2.3,d[0])}c.position.set(e.x*1.5,2,e.z*1.5),c.rotation.y=t,this.land.add(c)}edge=new et({color:8386303});homeLamp=new et({color:new Le(16757850).multiplyScalar(1.4)});lampGlow=[];torches=[];sacks=[];pile;drawRaid(e,t,n){if(!this.pile){this.pile=new ke(new Ms(1.7,2,40).rotateX(-Math.PI/2),new et({color:16761677,transparent:!0,opacity:.8,depthWrite:!1,fog:!1})),this.scene.add(this.pile);for(let u=0;u<4;u++){let d=this.glow(16742954,3);d.material.fog=!1,this.scene.add(d),this.torches.push(d)}for(let u=0;u<13;u++){let d=new Ke,p=new ke(Hn(.95,.8,.8,.6),Ut(Mn(this.tex.wood))),x=new ke(new Rt(.98,.2,.84),new et({color:16765514}));p.castShadow=!0,d.add(p,x),this.scene.add(d),this.sacks.push(d)}}let i=e.raid,r=i.on&&!this.title,a=t%.9<.5,o=r?a?16726556:9051148:16757850;this.homeLamp.color.setHex(o).multiplyScalar(1.4);for(let u of this.lampGlow)u.material.color.setHex(r?o:16752714);let l=r?i.next:null,c=l?Math.min(1,l.t/(i.state==="omen"?N.raid.omen:N.raid.warn)):0;this.torches.forEach((u,d)=>{if(u.visible=!!l,!l)return;let p=Math.atan2(l.x-Ne.x,l.z-Ne.z),x=c*9,m=l.x+Math.sin(p)*x+Math.cos(p)*(d-1.5)*1.7,g=l.z+Math.cos(p)*x-Math.sin(p)*(d-1.5)*1.7;u.position.set(m,We(m,g)+2.6+Math.sin(t*5+d*2)*.25,g),u.scale.setScalar(2.6+Math.random()*.8)}),l&&n(l.x,4,l.z,16738850,40);let h=i.foes.some(u=>u.raid.grab>0);this.pile.visible=r,this.pile.position.set(Us.x,We(Us.x,Us.z)+.3,Us.z),this.pile.scale.setScalar(h?1+Math.sin(t*12)*.12:1),this.pile.material.color.setHex(h?16726556:16761677);let f=i.foes.filter(u=>u.raid.sack.length);this.sacks.forEach((u,d)=>{let p=f[d];u.visible=!!p,p&&(u.position.set(p.x-st(p.yaw)*.7,We(p.x,p.z)+1.9+Math.sin(t*9+d)*.08,p.z-rt(p.yaw)*.7),u.rotation.y=p.yaw,n(p.x,3,p.z,16765514,18))})}homestead(){this.lampGlow=[];let e=this.camp,t=Ut(Mn(this.tex.wood)),n=Ut(Mn(this.tex.metal)),i=Ut(Mn(this.tex.dark)),r=this.homeLamp,a=new et({color:8386303}),o=(l,c,h,f,u,d,p,x=0,m=0)=>{let g=Ne.x+u,b=Ne.z+p,M=new ke(Hn(c,h,f,.6),l);return M.position.set(g,We(g,b)+d,b),M.rotation.set(0,x,m),M.castShadow=M.receiveShadow=!0,e.add(M),M};for(let l of[-2.6,3.6])o(t,.3,3.6,.3,-7.2,1.6,l),o(t,.3,4.4,.3,-10.4,2,l);o(n,4.4,.14,7.4,-8.8,3.9,.5,0,-.22),o(t,.2,3,6.4,-10.4,1.7,.5),o(i,1.3,.2,4.6,-9.3,1.2,.6);for(let l of[-1.4,2.6])o(n,1,1.2,.3,-9.3,.5,l);for(let l=0;l<6;l++)o(l%2?r:a,.08,.5,.3,-10.25,2.4+l%3*.35,-1.6+l*.85);for(let l=0;l<4;l++)o([n,i,r,n][l],.5,.35,.5,-9.3,1.5,-1+l*1.1,l*.7);o(t,1.6,1.2,1.6,9.2,.5,-2.6,.3),o(t,1.2,1,1.2,9.5,1.6,-2.8,.8),o(n,1.4,1,1.4,10.6,.4,-1.4,1.1);for(let l=0;l<3;l++){let c=new ke(new Js(.75,.32,10,20),i);c.rotation.x=Math.PI/2,c.position.set(Ne.x+8.2,We(Ne.x+8.2,Ne.z-.6)+.35+l*.6,Ne.z-.6),c.castShadow=!0,e.add(c)}o(n,.4,5.4,.4,10.8,2.4,-3.4),o(n,4.2,.3,.3,9,5,-3.4);for(let[l,c]of[[-6.2,-5.4],[6.2,-5.4],[-6.2,6],[6.2,6]]){o(t,.22,4.4,.22,l,2,c);let h=o(r,.55,.65,.55,l,4.4,c);h.castShadow=!1;let f=this.glow(16752714,5);f.position.copy(h.position),e.add(f),this.lampGlow.push(f)}for(let l=0;l<44;l++){let c=l/44*Math.PI*2,h=o(l%4?this.edge:r,.5,.07,.12,Math.cos(c)*Ne.r,.12,Math.sin(c)*Ne.r,-c+Math.PI/2);h.castShadow=!1}this.land.add(e)}tools(){let e=(n,i=.8)=>new et({color:n,transparent:!0,opacity:i,blending:Xt,depthWrite:!1});this.net=new Ke;let t=new ke(new kn(N.net.range*.85,10,6,0,Math.PI,.5,1.5),new et({color:8386303,wireframe:!0,transparent:!0,opacity:.34,blending:Xt,depthWrite:!1}));t.rotation.y=Math.PI,this.net.add(t);for(let n=0;n<26;n++){let i=(n/25-.5)*N.net.halfAngle*2,r=new ke(new Rt(.3,.06,.08),e(8386303));r.position.set(st(i)*N.net.range*.86,.1,rt(i)*N.net.range*.86),r.rotation.y=i,this.net.add(r)}this.scene.add(this.net),this.orb=this.fireball(.62),this.scene.add(this.orb),this.ring=new Ke;for(let n=0;n<72;n++){let i=n/72*Math.PI*2-Math.PI,r=Math.abs(i)<N.net.gold,a=new ke(new Rt(.4,r?.14:.05,r?.5:.07),e(r?16765514:8386303,r?.95:.35));a.position.set(st(i)*N.net.orbitRadius,0,rt(i)*N.net.orbitRadius),a.rotation.y=i,a.userData.gold=r,this.ring.add(a)}this.scene.add(this.ring),this.cue=new Ke;for(let n=0;n<40;n++){let i=n/40*Math.PI*2,r=new ke(new Rt(.17,.12,.1),e(16777215));r.position.set(Math.cos(i),0,Math.sin(i)),r.rotation.y=-i+Math.PI/2,this.cue.add(r)}this.scene.add(this.cue),this.lane=new ke(new cn(1,1).rotateX(-Math.PI/2).translate(0,0,-.5),new et({color:16754222,transparent:!0,opacity:.2,depthTest:!1,depthWrite:!1,blending:Xt})),this.scene.add(this.lane),this.grip=new Ke;for(let n=0;n<36;n++){let i=n/36*Math.PI*2,r=new ke(new Rt(.5,.22,.3),e(16777215));r.position.set(Math.cos(i)*3.4,0,Math.sin(i)*3.4),r.rotation.y=-i+Math.PI/2,this.grip.add(r)}this.scene.add(this.grip),this.arrow=new Ke;for(let n=0;n<9;n++){let i=new ke(new Rt(.22-n*.012,.05,.7),e(16777215,.9-n*.08));i.position.z=-1.2-n*1.15,this.arrow.add(i)}for(let n of[-1,1]){let i=new ke(new Rt(.2,.05,1.1),e(16777215));i.position.set(n*.35,0,-11.2),i.rotation.y=n*.75,this.arrow.add(i)}this.scene.add(this.arrow)}domeGeo=new kn(2.5,28,18);hoopGeo=new Ms(2.45,2.75,48).rotateX(-Math.PI/2);dome(e){let t=new Ke,n=new on({transparent:!0,depthWrite:!1,blending:Xt,uniforms:{tint:{value:new Le(e)},hit:{value:0},time:{value:0}},vertexShader:"varying vec3 n; varying vec3 e; varying float h; void main() { vec4 p = modelViewMatrix * vec4(position, 1.0); n = normalize(normalMatrix * normal); e = normalize(-p.xyz); h = position.y; gl_Position = projectionMatrix * p; }",fragmentShader:"uniform vec3 tint; uniform float hit; uniform float time; varying vec3 n; varying vec3 e; varying float h; void main() { float f = pow(1.0 - abs(dot(normalize(n), normalize(e))), 2.2), w = smoothstep(0.86, 1.0, sin(h * 5.0 - time * 2.5)); vec3 c = mix(tint, vec3(1.0), f * 0.35 + hit * 0.5); gl_FragColor = vec4(c, 0.16 + f * 1.1 + w * 0.12 + hit * 0.5); }"});return t.add(new ke(this.domeGeo,n),new ke(this.hoopGeo,new et({color:e,transparent:!0,opacity:.7,depthWrite:!1,blending:Xt}))),t.children[1].position.y=-1.45,t}rayGeo=(()=>{let e=new xn(1,.1,1,20,1,!0).translate(0,.5,0).rotateX(Math.PI/2),t=e.attributes.position,n=[];for(let i=0;i<t.count;i++){let r=1-.72*t.getZ(i);n.push(r,r,r)}return e.setAttribute("color",new ht(n,3)),e})();ray(){let e=new Ke;for(let[t,n]of[[.16,2.5],[.14,1.5]]){let i=new ke(this.rayGeo,new et({color:16054015,vertexColors:!0,transparent:!0,opacity:t,depthWrite:!1,blending:Xt,fog:!1}));i.userData.w=n,i.frustumCulled=!1,e.add(i)}return e}pool0;drawCalled(e,t,n){let i=e.car,r=!this.title,a=this.car.body.position.y+.6,o=0;this.pool0||(this.pool0=new ke(new cn(13,13).rotateX(-Math.PI/2),new et({map:this.tex.glow,color:16054015,transparent:!0,opacity:0,depthWrite:!1,blending:Xt,fog:!1})),this.scene.add(this.pool0));for(let l of e.mages){let c=this.domes.get(l.id);if(!r||!e.warded(l))c&&(this.scene.remove(c),this.domes.delete(l.id));else{c||(c=this.dome(Jt[l.el].color),this.domes.set(l.id,c),this.scene.add(c));let d=c.userData.hit=Math.max(0,(c.userData.hit??0)-n*4),p=c.userData.grow=Math.min(1,(c.userData.grow??0)+n*3),x=c.children[0].material.uniforms;c.visible=e.spots(l.x,l.z)||e.senses(l)||!!l.point,c.position.set(l.x,We(l.x,l.z)+1.7,l.z),c.scale.setScalar(p*(1+d*.12)),x.hit.value=d,x.time.value=t}let h=this.rays.get(l.id);if(!r||!l.point){h&&(this.scene.remove(h),this.rays.delete(l.id));continue}h||(h=this.ray(),this.rays.set(l.id,h),this.scene.add(h)),this.mages.get(l.id).gem.getWorldPosition(kt);let f=Math.hypot(i.x-kt.x,a-kt.y,i.z-kt.z),u=h.userData.k=Math.min(1,(h.userData.k??0)+n*2.5);h.position.copy(kt),h.lookAt(i.x,a,i.z);for(let d of h.children)d.scale.set(d.userData.w,d.userData.w,f*u);o+=u}this.pool0.visible=o>0,this.pool0.position.set(i.x,We(i.x,i.z)+.7,i.z),this.pool0.material.opacity=Math.min(.5,.26+o*.06)*Math.min(1,o);for(let l of[this.domes,this.rays])for(let[c,h]of l)e.mages.some(f=>f.id===c)||(this.scene.remove(h),l.delete(c))}ward(e){let t=new Ke,n=(i,r=!1)=>new et({color:e,transparent:!0,opacity:i,wireframe:r,depthWrite:!1,side:Yt,forceSinglePass:!0,blending:Xt});t.add(new ke(new oi(2.3,2),n(.16,!1)));for(let[i,r,a]of[[2.7,16,-.9],[2.4,11,.7]]){let o=new Ke;for(let l=0;l<r;l++){let c=l/r*Math.PI*2,h=l%3===0,f=new ke(new Rt(h?.16:.5,h?.8:.14,.08),n(.95));f.position.set(Math.cos(c)*i,a+l%2*.12,Math.sin(c)*i),f.rotation.y=-c+Math.PI/2,o.add(f)}t.add(o)}return t}arc=[];gunArc(e){let t=e.car,n=!this.title&&!e.safe&&N.gun.arc<3,i=Nt(t.aim-t.yaw),r=16,a=5,o=19;if(!this.arc.length)for(let l=0;l<2;l++){let c=new Wt,h=[],f=[];for(let d=0;d<=r;d++){let p=Math.sin(Math.min(1,d/3)*1.57)*(1-d/r);f.push(p,p,p,p,p,p),d<r&&h.push(d*2,d*2+1,d*2+2,d*2+1,d*2+3,d*2+2)}c.setAttribute("position",new $t(new Float32Array((r+1)*6),3)),c.setAttribute("color",new ht(f,3)),c.setIndex(h);let u=new ke(c,new et({color:16769704,vertexColors:!0,transparent:!0,depthWrite:!1,side:Yt,forceSinglePass:!0,blending:Xt,fog:!1}));u.frustumCulled=!1,this.arc.push(u),this.scene.add(u)}this.arc.forEach((l,c)=>{let h=c?1:-1,f=Math.abs(i)>N.gun.arc;if(l.visible=n,!n)return;l.material.opacity=f?Math.sign(i)===h?1:.35:.26;let u=t.yaw+h*N.gun.arc,d=f&&Math.sign(i)===h?.24:.09,p=l.geometry.attributes.position;for(let x=0;x<=r;x++){let m=a+(o-a)*x/r,g=t.x+st(u)*m,b=t.z+rt(u)*m;for(let M of[0,1]){let _=g+rt(u)*(M*2-1)*d,T=b-st(u)*(M*2-1)*d;p.setXYZ(x*2+M,_,We(_,T)+.25,T)}}p.needsUpdate=!0})}ram=new Ke;hot=new et({color:16734748});arcs=[];arcT=0;buildRam(){let e=(i,r,a,o,l)=>{let c=new ke(new Rt(i,r,.24),this.hot);c.position.set(a,o,l),this.ram.add(c)};e(2.66,.24,0,.12,-4.42),e(2.16,.14,0,.86,-4.38);for(let i of[-1.02,-.5,.5,1.02])e(.15,.84,i,.47,-4.38);for(let i of[-1.1,1.1])for(let r=0;r<6;r++)e(.2,.12,i,1.16+r*.02,-4.02+r*.32);e(2.2,.12,0,1.12,-4.1);let t=new et({color:13626111,side:Yt,forceSinglePass:!0,transparent:!0,depthWrite:!1,blending:Xt});for(let i=0;i<3;i++){let r=new Wt;r.setAttribute("position",new $t(new Float32Array(48),3));let a=[];for(let l=0;l<7;l++)a.push(l*2,l*2+1,l*2+2,l*2+1,l*2+3,l*2+2);r.setIndex(a);let o=new ke(r,t);o.frustumCulled=!1,this.arcs.push(o),this.ram.add(o)}let n=this.glow(16734748,4.2);n.position.set(0,.5,-4.7),n.material.opacity=.45,this.ram.add(n),this.ram.visible=!1,this.car.body.add(this.ram)}heat(e,t,n){if(this.ram.visible=e>0,e<=0)return;let i=Math.min(1,e/5);this.hot.color.setHex(5903880).lerp(Is.setHex(16732688),i).multiplyScalar(1+(1.5+.35*Math.sin(t*9))*i),!((this.arcT-=n)>0)&&(this.arcT=.05,this.arcs.forEach((r,a)=>{if(r.visible=Math.random()<.25+.6*i,!r.visible)return;let o=r.geometry.attributes.position,l=-1.25+Math.random()*.9,c=.35+Math.random()*.9,h=a%2?1.2:.5,f=.4+Math.random()*1.1;for(let u=0;u<8;u++){let d=u/7,p=u===0||u===7,x=l+(c-l)*d+(p?0:(Math.random()-.5)*.22),m=h+(p?0:(Math.random()-.3)*.35),g=-4.52-Math.sin(d*Math.PI)*f+(p?0:(Math.random()-.5)*.3);o.setXYZ(u*2,x,m,g-.1),o.setXYZ(u*2+1,x,m+.06,g+.1)}o.needsUpdate=!0}))}shards=[];shardGeo=new kr(.75,3);waveGeo=new Ms(.86,1,48).rotateX(-Math.PI/2);shatter(e,t,n,i){let r=(a,o,l,c)=>{let h=new ke(a,new et({color:o,transparent:!0,opacity:l,side:Yt,forceSinglePass:!0,depthWrite:!1,fog:!1}));return h.position.set(e,t,n),this.scene.add(h),this.shards.push({o:h,v:c,t:0}),h};for(let a=0;a<30;a++){let o=a*2.4,l=1-2*(a+.5)/30,c=Math.sqrt(1-l*l),h=new F(Math.cos(o)*c,l,Math.sin(o)*c),f=r(this.shardGeo,a%3?i:16777215,.9,h.clone().multiplyScalar(9+a%5*1.6).add(new F(0,4,0)));f.position.addScaledVector(h,2.3),f.lookAt(e,t,n),f.scale.setScalar(.7+a%4*.2)}r(this.waveGeo,15267071,1,new F).name="wave"}flyShards(e){for(let t of this.shards){t.t+=e;let n=t.t/.95;if(t.o.material.opacity=Math.max(0,1-n*n),t.o.name==="wave"){t.o.scale.setScalar(2+t.t*14);continue}t.v.y-=16*e,t.o.position.addScaledVector(t.v,e),t.o.rotation.x+=e*9,t.o.rotation.z+=e*6}this.shards=this.shards.filter(t=>t.t<.95?!0:(this.scene.remove(t.o),t.o.material.dispose(),!1))}guides=[];guideT=0;beacon;guide(e,t,n){let i=!this.title&&(e.gateOpen||e.modules.has("core")&&!e.hunter.here),r=e.gateOpen?16765514:16734762,a=e.car;if(!this.guides.length)for(let l=0;l<9;l++){let c=this.glow(16777215,3);c.material.fog=!1,c.material.depthTest=!1,this.scene.add(c),this.guides.push(c)}if((this.guideT-=t)<=0){this.guideT=.3;let l=[];if(i){let{steps:c,length:h}=e.world.toGate(a.x,a.z),f=h,u=0;for(let d=1;d<c.length&&l.length<9;d++){let p=Math.hypot(c[d].x-c[d-1].x,c[d].z-c[d-1].z),x=f;f-=p,u+=p,u>5&&Math.floor(x/5)!==Math.floor(f/5)&&l.push(c[d])}}this.guides.forEach((c,h)=>{c.userData.on=h<l.length,l[h]&&c.position.set(l[h].x,We(l[h].x,l[h].z)+1.5,l[h].z)})}this.guides.forEach((l,c)=>{l.visible=i&&l.userData.on,l.material.color.setHex(r),l.scale.setScalar(2.5+1.2*Math.max(0,Math.sin(n*5-c*.8)))});let o=!this.title&&(e.gateOpen||e.modules.has("core"));if(this.beacon.visible=o,o){let l=this.beacon,c=l.material;c.color.setHex(r),c.opacity=(e.gateOpen?.75:.4)+Math.sin(n*2)*.08,l.rotation.y=Math.atan2(this.camera.position.x-l.position.x,this.camera.position.z-l.position.z)}}nearShield(e,t,n){let i=n.mages.find(r=>r.shield&&Math.hypot(r.x-e,r.z-t)<.5);return i&&this.shields.get(i.id)}glow(e,t){let n=new es(new Qi({map:this.tex.glow,color:e,blending:Xt,depthWrite:!1,transparent:!0}));return n.scale.setScalar(t),n}cubes(e,t,n,i){let r=new Ke,a=fn(i);if(this.real){let o=new Le(e[0]),l=o.b>o.r,c=new oi(t*.95,8),h=c.attributes.position,f=new F;for(let u=0;u<h.count;u++){f.fromBufferAttribute(h,u).normalize();let d=t*.95*(1+.13*Math.sin(f.x*4+i)*Math.cos(f.y*5)+.07*Math.sin(f.z*9+f.x*6));h.setXYZ(u,f.x*d,f.y*d,f.z*d),c.attributes.normal.setXYZ(u,f.x,f.y,f.z)}if(r.add(new ke(c,l?new Jn({color:e[0],emissive:e[0],emissiveIntensity:.35,roughness:.05,metalness:.2,transparent:!0,opacity:.78}):new et({color:e[0]}))),!l)for(let u=1;u<4;u++){let d=new ke(new kn(t*(.95+u*.22),18,12),new et({color:e[u%e.length],transparent:!0,opacity:.24,depthWrite:!1,blending:Xt}));r.add(d)}return r}for(let o=0;o<n;o++){let l=t*(.55+a()*.5),c=new ke(new Rt(l,l,l),new et({color:e[o%e.length]}));c.position.set((a()-.5)*t*1.2,(a()-.5)*t*1.2,(a()-.5)*t*1.2),c.rotation.set(a(),a(),a()),r.add(c)}return r}fireball(e){let t=this.cubes([16760906,16747042,15880218,13183504,16738844],e*.95,22,3);return t.add(this.glow(16734748,e*8)),t}shotMesh(e){if(this.real&&e.kind==="stone"){let n=new Ke,i=new Ke,r=new ke(Ao(e.id,.2,0,.4,7),Ut(Mn(this.tex.stone,{emissive:2759172})));return r.castShadow=!0,n.scale.setScalar(1.25),n.add(r),i.add(n),i}if(e.kind==="fire")return this.fireball(e.r);if(e.kind==="reflect"){let n=this.fireball(e.r*1.25);return e.perfect&&n.add(this.glow(16769658,9)),n}if(e.kind==="water"){let n=this.cubes([12577535,6076671,3112928,2054840],e.r*1.25,11,8);return n.add(this.glow(3116543,4.5)),n}if(e.kind==="stone"){let n=new Ke,i=Ut(new ti({map:this.tex.stone,emissive:3810308})),r=fn(e.id);for(let o=0;o<7;o++){let l=o?.9+r()*.6:1.75,c=new ke(Hn(l,l,l,.5),i);o&&c.position.set((r()-.5)*1.5,(r()-.5)*1.5,(r()-.5)*1.5),c.rotation.set(r()*3,r()*3,r()*3),c.castShadow=!0,n.add(c)}let a=new Ke;a.add(n);for(let o=0;o<6;o++){let l=new ke(new Rt(.2,.2,.2),new et({color:Jt.stone.color}));l.position.set((r()-.5)*2.2,(r()-.5)*2.2,(r()-.5)*2.2),n.add(l)}return a}if(e.kind==="wind"){let i=this.real?new Zn(new cn(2.6,5),new et({map:this.tex.soft,transparent:!0,opacity:.4,depthWrite:!1,side:Yt,forceSinglePass:!0}),130):new Zn(new Rt(1,1,1),new ti({emissive:1727034,transparent:!0,opacity:.82}),130);for(let r=0;r<130;r++)i.setColorAt(r,Is.setHex([10481855,3528314,14221286,5925704,2787928][r%5]));return i.frustumCulled=!1,i}return e.kind==="shard"?this.cubes([11577488,8093556,14721068],.4,3,e.id):new ke(new Rt(.16,.16,e.perfect?2.6:1.7),new et({color:e.perfect?14264575:9436415}))}pool=new Map;take(e){let t=[e.kind,e.r,!!e.perfect,e.kind==="stone"?e.id%3:0].join(),n=this.pool.get(t)?.pop()??this.shotMesh(e.kind==="stone"?{...e,id:e.id%3+1}:e);return n.userData.pool=t,n}drop(e){let t=e.userData.pool;if(t===void 0)return this.scrap(e);this.scene.remove(e);let n=this.pool.get(t)??[];n.push(e),this.pool.set(t,n)}scrap(e){this.scene.remove(e),e.traverse(t=>{let n=t;(n.isMesh||t.isSprite)&&(n.isMesh&&n.geometry.dispose(),n.material.dispose())})}play(e,t){let n=this.fx,i=t.car;for(let r of e){let a=We(r.x,r.z)+1.5,o="el"in r?Jt[r.el].color:0;if(r.t==="shoot")this.car.turret.updateWorldMatrix(!0,!0),this.car.muzzle.getWorldPosition(kt),n.add(kt.x,kt.y,kt.z,12582143,{n:3,speed:3,life:.12,size:.16});else if(r.t==="counter")n.add(i.x,a,i.z,16765514,{n:60,speed:9,up:3,life:.7,size:.18,spread:2}),n.add(i.x,a,i.z,8386303,{n:24,speed:5,up:5,life:.6,size:.14,spread:2});else if(r.t==="ram")this.shake=r.power?1:.7,r.power&&n.add(r.x,a,r.z,16773296,{n:80,speed:20,up:6,g:10,life:.6,size:.26}),n.add(r.x,a,r.z,r.boss?ar:16765514,{n:46,speed:13,up:5,g:14,life:.5,size:.2}),n.add(r.x,a-1,r.z,9075292,{n:34,speed:8,up:4,g:8,life:.8,size:.36,spread:2});else if(r.t==="dash")n.add(r.x,a-1,r.z,9075292,{n:22,speed:5,up:2,life:.6,size:.3,spread:2.5});else if(r.t==="throw")n.add(r.x,a,r.z,r.grade==="perfect"?16769658:16742958,{n:26,speed:8,up:2,life:.4,size:.2}),r.grade==="perfect"&&(this.shake=.25);else if(r.t==="catchFire")n.add(r.x,a,r.z,8386303,{n:18,speed:6,up:2,life:.35});else if(r.t==="smash")n.add(r.x,a,r.z,9277572,{n:46,speed:9,up:7,g:16,life:.9,size:.34,spread:1.4}),this.shake=.35;else if(r.t==="fizzle")n.add(r.x,a,r.z,r.kind==="water"?6076671:r.kind==="stone"?9277572:r.kind==="bullet"?9436415:r.kind==="shard"?11577488:16738850,{n:r.kind==="bullet"||r.kind==="shard"?4:34,speed:r.kind==="bullet"?2:8,up:4,g:10,life:.6,size:r.kind==="bullet"?.1:.26});else if(r.t==="hit")n.add(r.x,a,r.z,o,{n:Math.min(24,3+r.damage*.4),speed:4,up:3,g:8,life:.5});else if(r.t==="kill")n.add(r.x,a,r.z,o,{n:60,speed:5,up:7,g:5,life:1.3,size:.24,spread:1.6}),n.add(r.x,a,r.z,2763320,{n:40,speed:3,up:4,g:3,life:1.4,size:.28,spread:1.6});else if(r.t==="appear")n.add(r.x,a,r.z,o,{n:50,speed:4,up:4,life:.9,size:.3,spread:1.8});else if(r.t==="sneak")this.shake=r.back?.35:.2,n.add(r.x,a+.5,r.z,16765514,{n:r.back?40:18,speed:8,up:3,life:.45,size:.18});else if(r.t==="interrupt")n.add(r.x,a+1.2,r.z,16777215,{n:20,speed:5,up:2,life:.4});else if(r.t==="hurt")this.shake=.45,n.add(r.x,a,r.z,16754222,{n:16,speed:7,up:4,g:12,life:.5});else if(r.t==="overheat")this.shake=.5,n.add(i.x,a+.5,i.z,16734748,{n:50,speed:9,up:5,g:6,life:.8,size:.26});else if(r.t==="pickup")n.add(r.x,a,r.z,16765803,{n:36,speed:4,up:6,g:6,life:.9,size:.16});else if(r.t==="die")this.shake=.8,n.add(r.x,a,r.z,16742958,{n:80,speed:9,up:8,g:9,life:1.4,size:.4}),n.add(r.x,a,r.z,2236962,{n:50,speed:3,up:5,life:2.2,size:.6});else if(r.t==="windOver")this.shake=.35,n.add(r.x,a+1,r.z,10481855,{n:90,speed:14,up:4,life:.8,size:.26,spread:1.5}),n.add(r.x,a+1,r.z,16765514,{n:30,speed:9,up:3,life:.6,size:.2});else if(r.t==="windGrab")this.shake=.15,n.add(r.x,a,r.z,8386303,{n:26,speed:7,up:2,life:.4});else if(r.t==="cloak")n.add(r.x,a+1,r.z,10482943,{n:30,speed:2,up:1.5,life:.5,size:.1,spread:3});else if(r.t==="soakUp")n.add(r.x,a,r.z,9426175,{n:26,speed:4,up:3,g:6,life:.5});else if(r.t==="block"){let l=Jt[r.el].color;n.add(r.x,a+1,r.z,l,{n:60,speed:12,up:3,life:.4,size:.22,spread:2}),this.shake=.7;let c=this.nearShield(r.x,r.z,t);c&&(c.userData.hit=1)}else if(r.t==="ward"){let l=this.domes.get(r.id);l&&(l.userData.hit=1),n.add(r.x+(i.x-r.x)*.15,a+.8,r.z+(i.z-r.z)*.15,Jt[r.el].color,{n:r.ram?40:5,speed:r.ram?10:5,up:2,life:.35,size:.18,spread:1}),r.ram&&(this.shake=.5)}else if(r.t==="break"){let l=Jt[r.el].color;this.shake=Math.max(this.shake,.9),this.shatter(r.x,a+.6,r.z,l),n.add(r.x,a+1,r.z,l,{n:90,speed:15,up:6,g:9,life:.8,size:.26,spread:2.4}),n.add(r.x,a+1,r.z,16777215,{n:40,speed:10,up:4,g:9,life:.6,size:.16,spread:2})}else if(r.t==="raidLoot")n.add(r.x,a+1,r.z,16734770,{n:30,speed:5,up:5,g:8,life:.8,size:.2,spread:1.5});else if(r.t==="raidSaved")n.add(r.x,a+1,r.z,16765514,{n:60,speed:7,up:8,g:7,life:1.2,size:.22,spread:1.5});else if(r.t==="raidEnd"){if(r.outcome!=="fell"){this.shake=.5;for(let[l,c]of[16765514,8386303,16752714,16773296].entries())n.add(Ne.x+(l%2?6:-6),We(Ne.x,Ne.z)+5,Ne.z+(l<2?-5:5),c,{n:60,speed:9,up:11,g:9,life:1.8,size:.24,spread:1})}}else if(r.t==="home")for(let[l,c]of qt.entries())for(let h=0;h<Math.min(4,r.got[c]);h++)n.add(r.x,a+2+l*.3,r.z,Ti(c),{n:16,speed:5,up:5,g:6,life:1,size:.18,spread:2});else if(r.t==="charge")n.add(i.x,a+1,i.z,14264575,{n:40,speed:7,up:4,life:.5,size:.14});else if(r.t==="rattle")n.add(r.x,a+1.6,r.z,16765803,{n:2+r.n,speed:4,up:3,g:10,life:.35,size:.11,spread:1.6});else if(r.t==="install")n.add(r.x,a+1.6,r.z,16765803,{n:34,speed:5,up:4,g:8,life:.6,size:.14,spread:1.4});else if(r.t==="omen"){let l=Math.atan2(r.x-i.x,r.z-i.z);this.flock={t:0,x:i.x+Math.sin(l)*17,z:i.z+Math.cos(l)*17,a:Math.atan2(-(i.x-r.x),-(i.z-r.z))},this.shake=.2}else if(r.t==="hunterCome")this.shake=.5,n.add(r.x,a+2,r.z,ar,{n:60,speed:9,up:6,life:1.2,size:.3});else if(r.t==="hunterSpot")this.shake=.5,n.add(r.x,a+5,r.z,16734770,{n:40,speed:8,up:3,life:.6,size:.3});else if(r.t==="hunterStun")this.shake=.6,n.add(r.x,a+3,r.z,16765514,{n:70,speed:11,up:6,life:.9,size:.3});else if(r.t==="hunterLeave")n.add(r.x,a+2,r.z,10465472,{n:60,speed:6,up:7,life:1.5,size:.5,spread:2});else if(r.t==="blast")this.shake=Math.max(this.shake,.45),n.add(r.x,a-.6,r.z,16738858,{n:60,speed:11,up:9,g:12,life:.8,size:.4,spread:2}),n.add(r.x,a-.6,r.z,3813416,{n:30,speed:5,up:6,g:5,life:1.3,size:.5,spread:3});else if(r.t==="topple"){let l=(this.cover.get(r.id)?.length??0)>0&&!this.rocks.has(r.id);this.down.add(r.id),this.falling.push({id:r.id,x:r.x,z:r.z,t:0,tree:l,a:Math.atan2(r.x-t.hunter.x,r.z-t.hunter.z)}),this.shake=Math.max(this.shake,.3),n.add(r.x,a-.5,r.z,l?5981232:9277572,{n:40,speed:8,up:6,g:13,life:1,size:.36,spread:2.5})}else r.t==="bolt"?this.bolt(r.x,r.z,r.x2,r.z2):r.t==="bossHit"?n.add(r.x,a+2,r.z,16734762,{n:10,speed:8,up:4,life:.4,size:.2}):r.t==="bossDown"?(this.shake=1.4,n.add(r.x,a+2,r.z,16765514,{n:160,speed:20,up:10,g:9,life:1.4,size:.34,spread:2})):r.t==="cannon"?(this.shake=.9,n.add(r.x+st(i.aim)*3.5,a+.8,r.z+rt(i.aim)*3.5,16769658,{n:50,speed:14,up:3,life:.5,size:.3})):r.t==="catchMark"?(this.shake=.3,n.add(r.x,a,r.z,8386303,{n:40,speed:9,up:5,life:.5,size:.22,spread:3})):r.t==="steam"?n.add(r.x,a,r.z,15267572,{n:60,speed:12,up:3,life:.9,size:.5}):r.t==="decoyPop"?n.add(r.x,a,r.z,5234687,{n:60,speed:9,up:4,life:.6,size:.2,spread:2}):r.t==="jump"?n.add(r.x,a-1,r.z,9075292,{n:30,speed:6,up:3,life:.6,size:.35,spread:1.6}):r.t==="respawn"&&this.focus.set(i.x,We(i.x,i.z),i.z)}}bolt(e,t,n,i){let r=new Ke,a=14,o=new et({color:15983359}),l=new et({color:11824127,transparent:!0,opacity:.5,blending:Xt,depthWrite:!1});for(let h=0;h<2;h++){let f=new F(e,We(e,t)+2.6,t);for(let u=1;u<=a;u++){let d=u/a,p=u===a?0:.8,x=e+(n-e)*d,m=t+(i-t)*d,g=new F(x+(Math.random()-.5)*p*2,We(x,m)+2.6-d+(Math.random()-.5)*p*1.6,m+(Math.random()-.5)*p*2);for(let[b,M]of[[.1,o],[.42,l]]){let _=new ke(new Rt(b,b,f.distanceTo(g)),M);_.position.copy(f).lerp(g,.5),_.lookAt(g),r.add(_)}f=g}}let c=this.glow(11824127,9);c.position.set(n,We(n,i)+1.6,i),r.add(c),this.scene.add(r),this.beams.push({o:r,t:.22}),this.shake=Math.max(this.shake,.2),this.fx.add(n,We(n,i)+1.4,i,14264575,{n:24,speed:8,up:3,life:.4})}cone(e,t,n,i,r,a=1){let o=this.cones.get(t.id);if(!(n&&!this.title)){o&&(o.visible=!1);return}let c=30,h=7;if(!o){let x=new Wt,m=(c+1)*(h+1),g=[];x.setAttribute("position",new $t(new Float32Array(m*3),3)),x.setAttribute("color",new $t(new Float32Array(m*3),3));for(let b=0;b<c;b++)for(let M=0;M<h;M++){let _=b*(h+1)+M,T=_+h+1;g.push(_,T,_+1,T,T+1,_+1)}x.setIndex(g),o=new ke(x,new et({vertexColors:!0,transparent:!0,blending:Xt,depthWrite:!1,side:Yt,forceSinglePass:!0,fog:!1})),o.frustumCulled=!1,o.renderOrder=4,this.cones.set(t.id,o),this.scene.add(o)}o.visible=!0;let f=o.geometry.attributes.position,u=o.geometry.attributes.color,d=Is.setHex(t.warm?16751162:12576976).lerp(new Le(16730658),Math.min(1,t.sense)),p=(.13+.2*t.sense)*a;for(let x=0;x<=c;x++){let m=t.yaw+(x/c*2-1)*r,g=t.x+st(m)*i,b=t.z+rt(m)*i,M=i*e.blockAt(t.x,t.z,g,b,e.car.crouch);for(let _=0;_<=h;_++){let T=.8+(M-.8)*_/h,w=t.x+st(m)*T,v=t.z+rt(m)*T,y=x*(h+1)+_,C=p*(_===h?2.4:.35+.65*_/h)*(x===0||x===h?2:1);f.setXYZ(y,w,We(w,v)+.4,v),u.setXYZ(y,d.r*C,d.g*C,d.b*C)}}f.needsUpdate=u.needsUpdate=!0}draw(e,t,n=!0){let i=e.car,r=performance.now()/1e3,a=this.fx;this.car.update(e,t);let o=We(i.x,i.z),l=this.title?this.titleYaw+Math.sin(r*.15)*.2:this.yaw,c=this.camera;if(this.title){let A=this.far>1?31:24;c.position.set(i.x+st(l)*A,o+A/3,i.z+rt(l)*A),c.position.y=Math.max(c.position.y,We(c.position.x,c.position.z)+1.5);let S=this.renderer.domElement.clientWidth>900?3:0;c.lookAt(i.x+Math.cos(l)*S,o+2.7,i.z-Math.sin(l)*S)}else{let A=this.touch?.32:.16,S=this.touch?8:6,L=Fi.clamp((this.aimPoint.x-i.x)*A,-S,S),D=Fi.clamp((this.aimPoint.z-i.z)*A,-S,S);this.focus.lerp(kt.set(i.x+i.vx*.25+L,o,i.z+i.vz*.25+D),1-Math.exp(-t*5));let W=this.zoom*this.far,j=Math.cos(tm)*W,te=this.shake*this.shake*2.2;c.position.set(this.focus.x-st(l)*j+(Math.random()-.5)*te,this.focus.y+Math.sin(tm)*W+(Math.random()-.5)*te,this.focus.z-rt(l)*j),c.lookAt(this.focus.x,this.focus.y+1,this.focus.z)}this.shake=Math.max(0,this.shake-t*1.3),c.updateMatrixWorld(),Yp(e,c,o,r,this.title,this.real),this.sun.target.position.set(i.x,0,i.z),this.sun.position.copy(this.sun.target.position).add(kt.set(-48,58,18)),this.scene.getObjectByName("sky").position.copy(this.camera.position),this.cells.forEach((A,S)=>{A.visible=!this.title&&S<i.cells&&i.disguise<.5;let L=(S-1)*.9;A.position.set(i.x-st(i.yaw)*1.6+rt(i.yaw)*L,this.car.body.position.y+2.6,i.z-rt(i.yaw)*1.6-st(i.yaw)*L),A.scale.setScalar(i.cells>=N.cannon.full?1.6+Math.sin(r*16)*.2:1.1)}),this.heat(this.title?0:i.charged,r,t);let h=st(i.yaw),f=rt(i.yaw),u=this.car.body.position.y;this.lamp.intensity=i.crouch?0:150,this.lamp.position.set(i.x+h*4.4,u+.6,i.z+f*4.4),this.lamp.target.position.set(i.x+h*16,u-2.4,i.z+f*16),this.car.mats.lamp.color.setHex(i.crouch?4867638:16774088);let d=[],p=(A,S,L,D,W)=>d.push({x:A,y:S,z:L,c:D,p:W,d:(A-i.x)**2+(L-i.z)**2}),x=(A,S)=>this.cone(e,{id:A.id,x:A.x,z:A.z,yaw:A.yaw,sense:A.sense,warm:A.state==="search"},S&&(A.state==="patrol"||A.state==="search"),S?e.sightOf(A):0,N.stealth.halfAngle);this.drawStalker(e,t,r),e.hunter.here&&p(e.hunter.x,o+6,e.hunter.z,e.hunter.state==="hunt"?16738874:ar,60);for(let A of e.mages){let S=this.mages.get(A.id);if(S||(S=new Do(A.el,this.tex.glow),this.mages.set(A.id,S),this.scene.add(S.root)),S.root.visible=A.state!=="hidden",A.state==="hidden"||A.state==="dead"&&A.t>1){S.root.visible=!1,x(A,!1);continue}let L=A.cast/N.spells[A.el].windup;S.root.position.set(A.x,We(A.x,A.z),A.z),S.root.rotation.y=A.yaw,S.pose(A.state,A.point?.35:L,A.moving,r+A.id,A.t,t);let D=A.state==="dead"||this.title||!!A.point||e.spots(A.x,A.z)||!!A.raid&&Math.hypot(A.x-i.x,A.z-i.z)<46;if(S.reveal(D,e.senses(A)),S.daze(A.state==="stun"&&(D||e.senses(A))?A.t:0,r),x(A,D||e.senses(A)),S.halo.material.color.setHex(A.point?16054015:Jt[A.el].color),!D&&L<=0&&S.halo.scale.setScalar(1.1+Math.sin(r*2+A.id)*.5),A.state!=="dead"&&(D||L>0)&&(S.gem.getWorldPosition(kt),p(kt.x,kt.y,kt.z,A.point?16054015:Jt[A.el].color,12+L*50),L>0&&Math.random()<.7)){let W=Math.random()*6.28;a.add(kt.x+Math.cos(W)*1.3,kt.y+(Math.random()-.5)*1.6,kt.z+Math.sin(W)*1.3,Jt[A.el].color,{vx:-Math.cos(W)*3,vz:-Math.sin(W)*3,life:.4,size:.13})}}for(let[A,S]of this.mages)e.mages.some(L=>L.id===A)||(this.scene.remove(S.root),this.mages.delete(A));let m=e.mages.find(A=>A.el==="bolt"&&A.cast>.25);if(this.warn.visible=!!m,m){let A=m.cast>N.spells.bolt.windup-.35,S=e.blockAt(m.x,m.z,m.x+st(m.castYaw)*40,m.z+rt(m.castYaw)*40,i.crouch)*40;this.warn.position.set(m.x,Math.max(We(m.x,m.z),o)+.5,m.z),this.warn.rotation.y=m.castYaw,this.warn.scale.set(A?1.6:.35+m.cast*.3,1,S),this.warn.material.opacity=A?.55+Math.sin(r*60)*.3:.32}for(let A of e.shots){let S=this.shots.get(A.id);S||(S=this.take(A),this.shots.set(A.id,S),this.scene.add(S));let L=We(A.x,A.z);if(A.kind==="wind"){let D=S,W=Math.min(1,A.age*2)*Math.min(1,A.life*3)*(e.gust?.id===A.id?.85-.45*e.gust.held/e.windHold:1);for(let j=0;j<D.count;j++){let te=j/D.count,_e=(.35+te*te*2.7)*W,Y=j*2.4+r*(13-te*7),pe=.12+j%5*.06+te*.2;D.setMatrixAt(j,or.compose(kt.set(A.x+Math.cos(Y)*_e+Math.sin(r*3+te*4)*te*.7,L+te*7.5*W,A.z+Math.sin(Y)*_e),this.real?Ps.setFromEuler(gh.set(0,-Y+1.57,0)):Ps.setFromEuler(gh.set(Y,-Y,0)),No.set(pe*2.4,pe*(this.real?1.1:.7),pe)))}D.instanceMatrix.needsUpdate=!0,Math.random()<.6&&a.add(A.x,L+.2,A.z,7035452,{speed:6,up:3,life:.6,size:.2,spread:2}),p(A.x,L+3,A.z,3528314,26);continue}S.position.set(A.x,L+(A.kind==="stone"?1.05:A.kind==="bullet"?2.1:1.7+(A.kind==="water"?Math.sin(Math.min(1,A.age)*Math.PI)*.8:0)),A.z),A.kind==="bullet"?S.rotation.y=Math.atan2(A.vx,A.vz):A.kind==="stone"?(S.rotation.y=Math.atan2(A.vx,A.vz),S.children[0].rotation.x+=Math.hypot(A.vx,A.vz)*t/1.2,Math.random()<.8&&a.add(A.x,L+.2,A.z,7035452,{speed:2,up:2,g:4,life:.7,size:.32,spread:1.2})):(S.rotation.x+=t*7,S.rotation.y+=t*5),(A.kind==="fire"||A.kind==="reflect")&&(a.add(S.position.x,S.position.y,S.position.z,Math.random()<.5?16754222:14232594,{up:.8,life:.45,size:.3,spread:.6}),p(A.x,L+1.7,A.z,16738850,34)),A.kind==="water"&&(p(A.x,L+1.7,A.z,3116543,30),Math.random()<.6&&a.add(S.position.x,S.position.y,S.position.z,9426175,{g:8,life:.5,size:.13,spread:.7}))}for(let[A,S]of this.shots)e.shots.some(L=>L.id===A)||(this.drop(S),this.shots.delete(A));let g;for(let A of e.shots)A.kind==="stone"&&(i.x-A.x)*A.vx+(i.z-A.z)*A.vz>0&&Math.hypot(i.x-A.x,i.z-A.z)<30&&(!g||e.stoneCue(A)<e.stoneCue(g))&&(g=A);if(this.cue.visible=this.lane.visible=!!g&&e.slots>0,g){let A=e.stoneCue(g),S=A<=0,L=We(g.x,g.z),D=Math.hypot(i.x-g.x,i.z-g.z);this.cue.position.set(g.x,L+1.2,g.z),this.cue.scale.setScalar(S?2+Math.sin(r*40)*.15:2+Math.min(1.2,A)*5);for(let W of this.cue.children)W.material.color.setHex(S?16765514:16742958).multiplyScalar(S?1.3:1);this.lane.position.set(g.x,Math.max(L,o)+.5,g.z),this.lane.rotation.y=Math.atan2(-g.vx,-g.vz),this.lane.scale.set(2.2,1,D),this.lane.material.color.setHex(S?16765514:16742958)}let b=e.gust,M=b&&e.shots.find(A=>A.id===b.id);if(this.grip.visible=!!M,b&&M){let A=b.held/e.windHold;if(this.grip.position.set(M.x,We(M.x,M.z)+.6,M.z),this.grip.rotation.y+=t*1.5,this.grip.children.forEach((S,L)=>{let D=L/36<A;S.material.color.setHex(D?16765514:2787928).multiplyScalar(D?1.2:1),S.scale.y=D?3:1}),Math.random()<.8){let S=Math.random();a.add(i.x+(M.x-i.x)*S,u+1,i.z+(M.z-i.z)*S,8386303,{speed:1,life:.25,size:.18,spread:.5})}}let _=i.heat/100;if(this.net.visible=i.net,this.net.position.set(i.x,u,i.z),this.net.rotation.y=i.aim,i.net){let A=Is.setHex(e.slots<=0&&!e.orb?4872806:8386303).lerp(new Le(16726556),_*_);this.net.traverse(S=>{let L=S.material;L&&L.color.copy(A)}),this.net.scale.setScalar(1+Math.sin(r*20)*.01)}let T=e.orbAim();if(this.orb.visible=this.arrow.visible=this.ring.visible=!!T,T){let A=u+.5;this.orb.position.set(T.x,A,T.z),this.orb.scale.setScalar(1+Math.min(2,e.orb.turned/6.28)*.35),this.orb.rotation.x+=t*9,a.add(T.x,A,T.z,16754222,{up:.6,life:.4,size:.26,spread:.4}),p(T.x,A,T.z,16738850,36);let S=T.grade==="perfect",L=S?16765514:16747068;this.arrow.position.set(i.x+st(i.aim)*4.5,A-.2,i.z+rt(i.aim)*4.5),this.arrow.rotation.y=i.aim,this.arrow.scale.setScalar(S?1.15:1);for(let D of this.arrow.children)D.material.color.setHex(L);this.ring.position.set(i.x,A,i.z),this.ring.rotation.y=T.gold;for(let D of this.ring.children)D.userData.gold&&(D.scale.y=S?5:1,D.material.color.setHex(16765514).multiplyScalar(S?2.4:1))}let w=Math.hypot(i.vx,i.vz);w>4&&Math.random()<w*.05&&a.add(i.x-i.vx*.2,o+.2,i.z-i.vz*.2,6245172,{up:1,life:.9,size:.34,spread:4}),(this.smoke+=t*(1+w*.25))>.12&&(this.smoke=0,this.car.stacks[Math.random()<.5?0:1].getWorldPosition(kt),a.add(kt.x,kt.y,kt.z,3815992,{up:1.6,life:1.4,size:.3})),i.hp<40&&Math.random()<.3&&a.add(i.x,u+1.6,i.z,2763306,{up:2,life:1.3,size:.4,spread:.8}),i.boost>0&&Math.random()<.7&&a.add(i.x,u,i.z,10481855,{life:.5,size:.14,spread:3.4});let v=qt.flatMap(A=>Array(e.carry[A]).fill(Ti(A))).slice(0,6);for(let A=this.cargo.length;A<v.length;A++){let S=new Ke,L=.9,D=new ke(Hn(L,L*.7,L,.6),Ut(Mn(this.tex.wood))),W=new ke(new oi(L*.42,0),new et({color:16777215}));W.position.y=L*.42,D.castShadow=!0,S.add(D,W),this.cargo[A]=S,this.car.body.add(S)}this.cargo.forEach((A,S)=>{if(A.visible=S<v.length&&!this.title,!A.visible)return;A.children[1].material.color.setHex(v[S]);let L=Math.min(1,Math.abs(i.v)/9),D=r*(17+S*3)+S*2;A.position.set((S%2?1:-1)*(1.15+(S>3?-1.1:0)),1.95+Math.abs(Math.sin(D))*.3*L,[1.6,1.6,.2,.2,2.6,2.6][S]),A.rotation.set(Math.sin(D*.7)*.22*L,S*.7+Math.sin(D*.31)*.2*L,.12*L+Math.cos(D*.8)*.25*L)});for(let A of e.mages){let S=this.shields.get(A.id);if(!(A.shield&&!e.warded(A)&&A.state!=="dead"&&A.state!=="hidden"&&!this.title)){S&&(this.scene.remove(S),this.shields.delete(A.id));continue}S||(S=this.ward(Jt[A.el].color),this.shields.set(A.id,S),this.scene.add(S));let D=S.userData.hit=Math.max(0,(S.userData.hit??0)-t*3),W=e.spots(A.x,A.z)||e.senses(A);S.visible=W,S.position.set(A.x,We(A.x,A.z)+1.7,A.z),S.scale.setScalar(1+D*.18),S.children[0].rotation.y=r*.4,S.children[1].rotation.y=r*1.1,S.children[2].rotation.y=-r*.8,S.children[0].material.opacity=.16+D*.6;let j=W&&!!e.crackable(A),te=j?new Le(Jt[A.el].color).lerp(new Le(16777215),.55).getHex():Jt[A.el].color;if(S.userData.open!==j&&(S.userData.open=j,S.traverse(_e=>{_e instanceof ke&&_e.material.color.setHex(te)})),j){S.children[0].material.opacity=.07+.05*Math.sin(r*14)+D*.6,S.scale.setScalar(1.08+.05*Math.sin(r*14));for(let _e of[1,2]){let Y=S.children[_e];Y.rotation.set((Math.random()-.5)*.16,_e>1?-r*.8:r*1.1,(Math.random()-.5)*.16),Y.scale.setScalar(1.18+Math.random()*.08)}}else for(let _e of[1,2])S.children[_e].rotation.x=S.children[_e].rotation.z=0,S.children[_e].scale.setScalar(1);W&&p(A.x,o+2,A.z,te,j?14:26)}for(let[A,S]of this.shields)e.mages.some(L=>L.id===A)||(this.scene.remove(S),this.shields.delete(A));this.drawCalled(e,r,t);for(let A of e.world.pickups){let S=this.picks.get(A);if(A.taken){S&&(this.scene.remove(S),this.picks.delete(A));continue}let L=A.kind==="repair"||A.kind==="cell",D=A.kind==="repair"?16738890:A.kind==="cell"?3523798:Ti(A.kind);if(!S){S=new Ke;let W=L?.65:1.15,j=new ke(Hn(W,W,W,.6),Ut(Mn(L?this.tex.metal:this.tex.wood))),te=new ke(new Rt(W*1.04,W*.22,W*1.04),new et({color:D}));j.castShadow=!0,j.add(te);let _e=new ke(new cn(L?.5:1.3,L?4:13).translate(0,L?2:6.5,0),new et({map:this.tex.shaft,color:D,transparent:!0,opacity:L?.25:.5,depthWrite:!1,side:Yt,forceSinglePass:!0,blending:Xt,fog:!1}));_e.name="beam",S.add(j,_e),S.position.set(A.x,We(A.x,A.z),A.z),this.picks.set(A,S),this.scene.add(S)}S.children[0].position.y=.9+Math.sin(r*2+A.x)*.15,S.children[0].rotation.y=r,S.children[1].rotation.y=Math.atan2(this.camera.position.x-A.x,this.camera.position.z-A.z),L||p(A.x,2,A.z,D,14)}this.drawRaid(e,r,p);let y=(e.hunter.hot||e.raid.state==="fight")&&!this.title;this.edge.color.setHex(y?r%.6<.35?16726556:5903370:8386303);let C=e.raid.on&&!this.title?16730658:16752714;p(Ne.x-6,6,Ne.z-1,C,40),this.ram.visible&&p(i.x+st(i.yaw)*5.4,o+1.2,i.z+rt(i.yaw)*5.4,16734748,16+Math.random()*5),p(Ne.x+6,6,Ne.z-3,C,34),this.gateGlow.visible=e.gateOpen,e.gateOpen&&p(e.world.gate.x,5,e.world.gate.z,16734754,45),d.sort((A,S)=>A.d-S.d),this.lights.forEach((A,S)=>{let L=d[S];A.intensity=L?L.p:0,L&&(A.position.set(L.x,L.y,L.z),A.color.setHex(L.c))});for(let A of this.beams)(A.t-=t)<=0?this.drop(A.o):A.o.visible=Math.random()<.8;this.beams=this.beams.filter(A=>A.t>0);for(let A of this.shafts){A.rotation.y=Math.atan2(this.camera.position.x-A.position.x,this.camera.position.z-A.position.z)*.6;let S=Math.min(1,Math.max(0,Math.hypot(A.position.x-i.x,A.position.z-i.z)-7)/12);A.material.opacity=A.userData.o*(.25+.75*S)}if(this.fly.forEach((A,S)=>{if(Math.hypot(A.x-i.x,A.z-i.z)>34){let te=Math.random()*6.28,_e=6+Math.random()*27;A.x=i.x+Math.cos(te)*_e,A.z=i.z+Math.sin(te)*_e,this.flies.setColorAt(S,hh(A.x,A.z,"accent",Is).lerp(new Le(16762954),.5)),this.flies.instanceColor.needsUpdate=!0}let L=r*.5+A.s,D=.05+.09*Math.max(0,Math.sin(r*1.7+A.s*3)),W=A.x+Math.sin(L)*1.6,j=A.z+Math.cos(L*.8)*1.6;this.flies.setMatrixAt(S,or.compose(kt.set(W,We(W,j)+1.6+Math.sin(L*1.7)*.9,j),Ps.identity(),No.set(D,D,D)))}),this.flies.instanceMatrix.needsUpdate=!0,a.update(t,this.camera.quaternion),!n)return;let I=this.all||this.every===1,U=this.renderer.shadowMap;U.autoUpdate=I,I||(U.needsUpdate=this.tock++%this.every===0);let G=this.all?this.reveal():null,k=this.renderer,X=k.getDrawingBufferSize(this.pixels),$=this.title?0:i.disguise;if($>.001){this.behind.setSize(Math.ceil(X.x/2),Math.ceil(X.y/2)),this.car.root.visible=!1;let A=k.shadowMap.needsUpdate;k.shadowMap.autoUpdate=k.shadowMap.needsUpdate=!1,k.setRenderTarget(this.behind),k.render(this.scene,this.camera),k.setRenderTarget(null),k.shadowMap.autoUpdate=I,k.shadowMap.needsUpdate=A,this.car.root.visible=!0}$p($,this.behind.texture,X.x,X.y),this.composer.render(),G?.()}point(e){let t=kt.set(this.cursor.x/this.wide*2-1,1-this.cursor.y/this.high*2,.5).unproject(this.camera).sub(this.camera.position).normalize(),n=this.camera.position,i=5;for(;i<200&&n.y+t.y*i>We(n.x+t.x*i,n.z+t.z*i)+1;i+=.5);if(this.aimPoint.set(n.x+t.x*i,0,n.z+t.z*i),e.hunter.here){let a=this.project(e.hunter.x,We(e.hunter.x,e.hunter.z)+4,e.hunter.z);a&&Math.hypot(a.x-this.cursor.x,a.y-this.cursor.y)<70&&this.aimPoint.set(e.hunter.x,0,e.hunter.z)}let r=46;for(let a of e.mages){if(a.state==="dead"||a.state==="hidden"||e.warded(a)||!e.spots(a.x,a.z))continue;let o=this.project(a.x,We(a.x,a.z)+1.8,a.z),l=o?Math.hypot(o.x-this.cursor.x,o.y-this.cursor.y):99;l<r&&(r=l,this.aimPoint.set(a.x,0,a.z))}return Math.atan2(e.car.x-this.aimPoint.x,e.car.z-this.aimPoint.z)}lookAt(e,t,n){n?this.aimPoint.set(n.x,0,n.z):this.aimPoint.set(e.car.x+st(t)*20,0,e.car.z+rt(t)*20)}project(e,t,n){return kt.set(e,t,n).project(this.camera),kt.z>1?null:{x:(kt.x+1)/2*this.wide,y:(1-kt.y)/2*this.high}}};var hn=null,lr,vh=!1,sm={};function ud(){if(hn){hn.resume();return}try{hn=new AudioContext}catch{return}lr=hn.createGain(),lr.gain.value=vh?0:.5,lr.connect(hn.destination);let s=(e,t,n,i=.7)=>{let r=hn.createBufferSource(),a=hn.createBiquadFilter(),o=hn.createGain();r.buffer=am(2,!1),r.loop=!0,a.type=n,a.frequency.value=t,a.Q.value=i,o.gain.value=0,r.connect(a).connect(o).connect(lr),r.start(),sm[e]=o};s("wind",320,"lowpass"),s("engine",95,"lowpass",4),s("net",900,"bandpass",12),s("dread",58,"bandpass",5),s("storm",480,"bandpass",2)}function rm(s){vh=s,hn&&(lr.gain.value=s?0:.5)}function sa(s,e){hn&&sm[s].gain.setTargetAtTime(e,hn.currentTime,.08)}var nm=new Map;function am(s,e=!0){let t=`${s}${e}`,n=nm.get(t);if(n)return n;let i=hn.createBuffer(1,hn.sampleRate*s,hn.sampleRate),r=i.getChannelData(0);for(let a=0;a<r.length;a++)r[a]=(Math.random()*2-1)*(e?(1-a/r.length)**2:1);return nm.set(t,i),i}function zt(s,e,t,n="lowpass"){if(!hn)return;let i=hn.createBufferSource(),r=hn.createBiquadFilter(),a=hn.createGain();i.buffer=am(e),r.type=n,r.frequency.value=s,a.gain.value=t,i.connect(r).connect(a).connect(lr),i.start()}function Ee(s,e,t,n,i="square",r=0){if(!hn)return;let a=hn.createOscillator(),o=hn.createGain(),l=hn.currentTime+r;a.type=i,a.frequency.setValueAtTime(s,l),a.frequency.exponentialRampToValueAtTime(Math.max(20,e),l+t),o.gain.setValueAtTime(1e-4,hn.currentTime),o.gain.setValueAtTime(n,l),o.gain.exponentialRampToValueAtTime(.001,l+t),a.connect(o).connect(lr),a.start(l),a.stop(l+t)}var im={fire:180,water:320,stone:90,wind:420,bolt:640},dd=()=>Ee(1400,1400,.05,.12,"triangle"),om=()=>{Ee(62,44,.14,.7,"sine"),Ee(56,40,.16,.5,"sine",.2)};function bh(s){for(let e of s)switch(e.t){case"shoot":Ee(900,260,.08,.1);break;case"empty":Ee(140,110,.08,.2);break;case"counter":Ee(330,660,.3,.22,"sawtooth"),Ee(990,1320,.4,.18,"sine",.08);break;case"ram":e.power&&(Ee(60,28,.6,1,"triangle"),zt(900,.5,1.4,"bandpass")),zt(240,.35,e.boss?1.4:2),Ee(105,34,.32,.9,"triangle"),Ee(740,520,.12,.3,"square"),e.boss&&Ee(196,185,1.4,.35,"sine");break;case"bump":Ee(140,90,.12,.3,"triangle");break;case"dash":zt(700,.35,.7,"bandpass");break;case"catchFire":Ee(220,880,.25,.3,"sine"),zt(1600,.2,.4,"bandpass");break;case"throw":zt(500,.5,.9),e.grade==="perfect"?(Ee(660,660,.14,.25,"triangle"),Ee(990,990,.3,.25,"triangle",.09)):Ee(300,120,.3,.3,"sawtooth");break;case"smash":zt(300,.6,1.6),Ee(120,40,.35,.6,"triangle");break;case"early":zt(260,.5,1.4),Ee(110,45,.3,.5,"sawtooth");break;case"hear":Ee(420,560,.18,.18,"sine"),Ee(560,700,.2,.16,"sine",.16);break;case"hurt":zt(220,.45,1.4),Ee(150,50,.3,.4,"sawtooth");break;case"fizzle":e.kind!=="bullet"&&e.kind!=="shard"&&zt(420,.4,.7);break;case"interrupt":Ee(500,90,.3,.3);break;case"sneak":Ee(330,330,.1,.25,"triangle"),Ee(495,495,.2,.25,"triangle",.08);break;case"kill":zt(900,.9,.7,"bandpass"),Ee(400,60,.8,.35,"sawtooth");break;case"cast":Ee(im[e.el],im[e.el]*2.2,1.1,.13,"sine");break;case"spot":case"appear":Ee(700,700,.08,.2),Ee(1050,1050,.16,.2,"square",.09);break;case"ward":e.ram?(Ee(300,210,.4,.4,"sine"),zt(700,.2,1)):Ee(900,760,.07,.1,"sine");break;case"block":Ee(220,140,.5,.5,"sine"),Ee(620,590,.6,.16,"sine"),zt(500,.3,1.4);break;case"break":[880,660,495,370].forEach((t,n)=>Ee(t,t*.7,.3,.2,"triangle",n*.04)),zt(3e3,.5,1.2,"highpass");break;case"home":[330,440,554].forEach((t,n)=>Ee(t,t,.5,.16,"triangle",n*.1)),zt(300,.4,.6);break;case"soakUp":Ee(700,240,.22,.35,"sine"),Ee(500,180,.22,.3,"sine",.12);break;case"charge":Ee(200,1600,.5,.25,"sawtooth");break;case"bolt":zt(3500,.5,1.2,"highpass"),zt(160,1.1,1.5);break;case"overheat":zt(1200,.8,1),Ee(300,60,.6,.4,"sawtooth");break;case"noDash":Ee(110,80,.1,.2);break;case"cloak":Ee(1800,2600,.35,.08,"sine"),Ee(2400,1200,.5,.06,"triangle",.12);break;case"windGrab":Ee(180,520,.25,.35,"triangle"),zt(900,.4,.6,"bandpass");break;case"windSlip":Ee(480,120,.35,.3,"sawtooth");break;case"windOver":zt(700,.7,1.1,"bandpass"),Ee(660,660,.12,.25,"triangle"),Ee(990,990,.28,.25,"triangle",.1),Ee(440,880,.4,.25,"sine");break;case"pickup":[262,330,392].forEach((t,n)=>Ee(t,t,.16,.16,"triangle",n*.08));break;case"gateOpen":case"win":[392,523,659,784].forEach((t,n)=>Ee(t,t,.4,.22,"triangle",n*.15));break;case"bossHit":Ee(260,130,.12,.25,"sawtooth");break;case"bossDown":Ee(220,40,2.6,.7,"sawtooth"),zt(260,2.4,1.6),[196,247,294,392].forEach((t,n)=>Ee(t,t,1.2,.2,"triangle",.8+n*.22));break;case"duel":Ee(73,70,2.6,.7,"triangle");break;case"decoy":Ee(1200,400,.3,.18,"sine"),Ee(1500,500,.3,.12,"sine",.05);break;case"decoyPop":Ee(900,200,.25,.2,"triangle");break;case"steam":zt(2200,1.6,1.3,"highpass"),zt(600,1.2,.7,"bandpass");break;case"store":Ee(300+e.n*160,300+e.n*160,.18,.25,"triangle",.1);break;case"cannon":Ee(80,26,.9,1,"triangle"),zt(420,.7,2),Ee(900,200,.3,.3,"sawtooth");break;case"catchMark":Ee(180,720,.3,.35,"sine"),zt(500,.3,.8);break;case"jump":zt(500,.25,.7,"bandpass"),Ee(160,420,.25,.25,"triangle");break;case"rattle":{let t=300+Math.random()*220,n=.15;Ee(t,t*.8,.13,n,"triangle"),Ee(t*1.9,t*1.6,.06,n*.4,"sine"),zt(1e3,.05,n*1.6,"bandpass");break}case"install":zt(2600,.07,.6,"bandpass"),Ee(190,120,.12,.4,"square"),zt(2600,.07,.6,"bandpass"),[523,784].forEach((t,n)=>Ee(t,t,.2,.2,"triangle",.15+n*.09));break;case"raidOmen":for(let[t,n]of[147,147,196].entries())Ee(n,n*.98,t===2?1.6:.6,.5,"sawtooth",t*.7),Ee(n/2,n/2,t===2?1.6:.6,.5,"triangle",t*.7);break;case"raidNext":Ee(147,144,.9,.4,"sawtooth"),Ee(73,72,.9,.4,"triangle");break;case"raidGroup":for(let t=0;t<4;t++)Ee(t%2?70:92,40,.28,.8,"sine",t*.2);break;case"raidGrab":Ee(320,220,.12,.3,"square"),Ee(320,220,.12,.3,"square",.18);break;case"raidLoot":Ee(520,520,.12,.3,"square"),Ee(390,390,.12,.3,"square",.14),Ee(520,520,.12,.3,"square",.28);break;case"raidGone":Ee(330,120,.8,.35,"sawtooth");break;case"raidSaved":[440,554,659].forEach((t,n)=>Ee(t,t,.25,.24,"triangle",n*.08));break;case"raidEnd":e.outcome==="fell"?Ee(147,60,1.6,.5,"sawtooth"):([262,330,392,523,659].forEach((t,n)=>{Ee(t,t,.9,.24,"triangle",n*.13),Ee(t/2,t/2,.9,.14,"sawtooth",n*.13)}),zt(300,1.2,1.4));break;case"omen":Ee(98,92,3.2,.5,"sine"),Ee(147,139,3,.25,"sine",.3);for(let t=0;t<9;t++)setTimeout(()=>zt(1500+t*90,.09,.5,"bandpass"),t*85);break;case"hunterCome":Ee(65,60,3,.8,"triangle"),Ee(196,185,2.4,.3,"sine",.05),zt(200,1.6,1.2);break;case"hunterSpot":Ee(110,104,1.1,.45,"sawtooth"),Ee(156,147,1.1,.35,"sawtooth",.04),Ee(233,220,.9,.25,"sawtooth",.08);break;case"hunterLost":Ee(220,150,.9,.25,"sine");break;case"hunterStun":Ee(880,110,.7,.4,"triangle"),zt(700,.7,1.2,"bandpass");break;case"escape":[330,415,494].forEach((t,n)=>Ee(t,t,.7,.2,"triangle",n*.18));break;case"blast":zt(170,.9,1.8),Ee(90,32,.6,.7,"triangle");break;case"topple":zt(420,.9,1),Ee(130,40,.5,.35,"triangle",.25);break;case"die":zt(180,1.4,2),Ee(200,30,1.2,.5,"sawtooth");break}}var lm=s=>s.map(([e,t,n,i])=>({name:e,scale:t,ao:n,every:i})),cm=s=>lm(s?[["\u6700\u4F4E",.8,!1,4],["\u4F4E",1,!1,3],["\u4E2D",1.35,!1,2],["\u9AD8",1.8,!1,2]]:[["\u6700\u4F4E",.8,!1,3],["\u4F4E",1,!1,2],["\u4E2D",1.25,!0,2],["\u9AD8",1.5,!0,1]]);var Uo=class{constructor(e,t){this.top=e;this.slow=t;this.level=e}top;slow;level;times=[];skip=20;calm=0;need=6;rest=0;fresh=0;trial=null;push(e){if(this.skip>0)return this.skip--,null;if(this.times.push(e),this.times.length<90)return null;let t=this.times.sort((r,a)=>r-a),n=t[45],i=t[Math.floor(90*.8)];if(this.times=[],this.rest=Math.max(0,this.rest-1),this.fresh=Math.max(0,this.fresh-1),this.trial){let{from:r,was:a}=this.trial;return n<a*.88?(this.trial=n>this.slow&&this.level>0?{from:this.level,was:n}:null,this.trial?this.go(this.level-1):null):this.level>0&&r-this.level<2?this.go(this.level-1):(this.trial=null,this.rest=40,this.go(r))}if(n>this.slow)return this.calm=0,this.level===0||this.rest?null:(this.fresh&&(this.need=Math.min(60,this.need*3),this.fresh=0),this.trial={from:this.level,was:n},this.go(this.level-1));if(i<18.5&&this.level<this.top){if(++this.calm>=this.need)return this.calm=0,this.fresh=3,this.go(this.level+1)}else this.calm=0;return null}go(e){return this.level=e,this.skip=20,e}};var hm="spider-forest-log",yh=3,n_=900,i_=50,um=s=>`${Math.floor(s/60)}:${String(Math.floor(s%60)).padStart(2,"0")}`,s_=["\u8FD1\u8655","\u4E2D\u6BB5","\u6DF1\u8655"],ra=s=>Jt[s].name,dm={held:"\u5168\u5B88\u4F4F",partly:"\u88AB\u642C\u8D70\u4E00\u4E9B",fell:"\u5B88\u8F38"},_h=class{lines=[];head="";old=[];sim;saved=0;toll={};pain={};painAt=0;painT=0;vain=0;dull=0;minute=0;span={fight:0,hide:0,still:0,drive:0,frames:0,real:0,slow:0,shots:0};constructor(){try{let e=JSON.parse(localStorage.getItem(hm)||"[]");Array.isArray(e)&&(this.old=e.filter(t=>typeof t=="string").slice(0,yh))}catch{}}net={down:-1e9,up:-1e9,gap:1e9,held:0,skips:0};press(e){let t=this.net;t.gap=e-t.up,t.down=e,t.gap<i_&&t.skips++}lift(e){let t=this.net;t.up=e,t.held=e-t.down}slip(){let e=this.net,t=Math.round;return this.sim.car.overheated>0?"\u7DB2\u5B50\u904E\u71B1\uFF0C\u9F8D\u6372\u98A8\u6399\u812B":e.down<0?"\u9F8D\u6372\u98A8\u592A\u65E9\u653E\u958B\uFF08\u624B\u6A5F\u6309\u9215\uFF09":`\u9F8D\u6372\u98A8\u592A\u65E9\u653E\u958B\uFF08\u53F3\u9375\u6309\u4E86 ${t(e.held)} \u6BEB\u79D2${e.gap<2e3?`\uFF0C\u6309\u4E0B\u524D\u53EA\u653E\u958B ${t(e.gap)} \u6BEB\u79D2`:""}\uFF09`}start(e,t){this.sim&&this.sim.time>10&&(this.flush(),this.old=[this.page(),...this.old].slice(0,yh)),this.sim=e,this.head=t,this.lines=[],this.toll={},this.pain={},this.minute=0,this.saved=0,this.vain=this.dull=0,this.clear()}clear(){this.span={fight:0,hide:0,still:0,drive:0,frames:0,real:0,slow:0,shots:0}}note(e,t=this.sim.time){this.lines.length<n_&&this.lines.push(`${um(t)} ${e}`)}get empty(){return(!this.sim||this.sim.time<1)&&!this.old.length}step(e,t,n){let i=this.sim,r=i.car,a=this.span,o=i.mages.some(l=>l.state==="alert"||l.state==="stun")||i.hunter.state==="hunt";i.phase==="play"&&(o?a.fight+=t:r.crouch?a.hide+=t:Math.abs(r.v)<1?a.still+=t:a.drive+=t),a.frames++,a.real+=n,a.slow=Math.max(a.slow,n);for(let[l,c]of Object.entries(i.toll)){let h=c-(this.toll[l]??0);h>0&&(Object.keys(this.pain).length||(this.painAt=i.time),this.pain[l]=(this.pain[l]??0)+h,this.toll[l]=c,this.painT=i.time)}(e.some(l=>l.t==="die")||i.time-this.painT>3)&&this.flush();for(let l of e)this.event(l,e);i.time>=(this.minute+1)*60&&(this.minute++,this.status()),(i.time-this.saved>5||e.some(l=>l.t==="die"||l.t==="win"||l.t==="raidEnd"))&&this.save()}flush(){let e=Object.entries(this.pain);e.length&&(this.note(`\u53D7\u50B7 ${Math.round(e.reduce((t,[,n])=>t+n,0))}\uFF08${e.map(([t,n])=>`${t} ${Math.round(n)}`).join("\u3001")}\uFF09\uFF0C\u8ECA\u9AD4\u5269 ${Math.round(this.sim.car.hp)}`,this.painAt),this.pain={})}where(){let e=this.sim,t=Math.round(Math.hypot(e.car.x-Ne.x,e.car.z-Ne.z));return e.inHome?"\u5728\u9818\u5730":`${s_[ps(e.car.x,e.car.z)]}\uFF0C\u96E2\u5BB6 ${t} \u516C\u5C3A`}bag(e){return qt.filter(t=>e[t]).map(t=>`${Wi[t]}${e[t]}`).join("\u3001")||"\u6C92\u6709"}status(){let e=this.sim,t=this.span,n=Math.round,i=Math.max(1,t.fight+t.hide+t.still+t.drive),r=a=>n(a/i*100);this.note(`\u3010\u6BCF\u5206\u9418\u3011${this.where()}\uFF5C\u8ECA\u9AD4 ${n(e.car.hp)}\u3001\u80FD\u91CF ${n(e.car.energy)}\u3001\u52D5\u975C ${n(e.hunter.stir)}\u3001\u5E36 ${e.load} \u4EFD\uFF5C\u9019\u5206\u9418\uFF1A\u6253\u9B25 ${r(t.fight)}%\u3001\u58D3\u4F4E ${r(t.hide)}%\u3001\u958B\u8ECA\u6C92\u9047\u6575 ${r(t.drive)}%\u3001\u505C\u8457 ${r(t.still)}%\uFF5C\u6BCF\u79D2 ${n(t.frames/Math.max(.01,t.real))} \u683C\uFF0C\u6700\u4E45\u4E00\u683C ${n(t.slow*1e3)} \u6BEB\u79D2${this.net.skips?`\uFF5C\u53F3\u9375\u65B7\u6389\u53C8\u99AC\u4E0A\u63A5\u4E0A ${this.net.skips} \u6B21`:""}`),this.net.skips=0,this.clear()}event(e,t){let n=this.sim,i=a=>this.note(a),r=`\u52D5\u975C ${Math.round(n.hunter.stir)}`;switch(e.t){case"spot":i(`\u88AB${ra(e.el)}\u9B54\u6CD5\u5E2B\u767C\u73FE\uFF08${this.where()}\uFF09`);break;case"lost":i(`\u7529\u958B${ra(e.el)}\u9B54\u6CD5\u5E2B`);break;case"sneak":i(`${e.back?"\u80CC\u5F8C":""}\u5077\u8972${ra(e.el)}\u9B54\u6CD5\u5E2B`);break;case"kill":i(`\u6253\u5012${ra(e.el)}\u9B54\u6CD5\u5E2B\uFF0C${r}${n.called?"\uFF0C\u5927\u5DEB\u5E2B\u4F86\u7684\u6642\u5019":""}`);break;case"counter":i(`\u63A5\u62DB\u6210\u529F\uFF1A${ra(e.el)}`);break;case"throw":i(`\u5C04\u56DE\u706B\u7403${e.grade==="perfect"?"\uFF08\u91D1\u8272\uFF09":""}`);break;case"early":i("\u6253\u77F3\u982D\u6309\u592A\u65E9");break;case"windSlip":i(this.slip());break;case"overheat":i("\u7DB2\u5B50\u904E\u71B1");break;case"empty":++this.span.shots===1&&i("\u80FD\u91CF\u4E0D\u8DB3\uFF0C\u5C04\u4E0D\u51FA\u4F86");break;case"ram":i(e.boss?"\u649E\u5927\u5DEB\u5E2B":e.power?"\u5145\u80FD\u885D\u649E":"\u666E\u901A\u885D\u649E");break;case"block":i("\u649E\u5728\u8B77\u76FE\u4E0A");break;case"break":i(`\u6253\u7834${ra(e.el)}\u9B54\u6CD5\u5E2B\u7684\u8B77\u76FE`);break;case"pickup":i(`\u64BF\u5230${e.kind==="repair"?"\u4FEE\u7406\u5305":e.kind==="cell"?"\u96FB\u6C60":`${Wi[e.kind]} ${e.n}`}\uFF0C\u8EAB\u4E0A ${n.load} \u4EFD`);break;case"home":i(`\u56DE\u9818\u5730\u5378\u8CA8\uFF1A${this.bag(e.got)}\uFF0C\u7576\u6642\u52D5\u975C ${Math.round(n.arrived)}\uFF0C\u5B58\u91CF ${this.bag(n.store)}`);break;case"install":i(`\u88FD\u4F5C\u6216\u4FEE\u597D\u300C${qn(e.kind).name}\u300D\uFF0C\u5171 ${n.modules.size} \u500B\u80FD\u7528`);break;case"resist":++this.vain===1&&i("\u6C92\u6709\u7834\u5492\u6838\u5FC3\uFF0C\u9084\u662F\u958B\u59CB\u6253\u5927\u5DEB\u5E2B");break;case"ward":++this.dull===1&&i(e.ram?"\u649E\u5728\u5927\u5DEB\u5E2B\u7D66\u7684\u9632\u8B77\u7F69\u4E0A":"\u6253\u5728\u5927\u5DEB\u5E2B\u7D66\u7684\u9632\u8B77\u7F69\u4E0A");break;case"omen":this.vain=this.dull=0;{let a=n.mages.filter(o=>o.busy&&(o.state==="alert"||o.state==="stun")).length;i(`\u5927\u5DEB\u5E2B\u8981\u4F86\u4E86\uFF08${this.where()}\uFF09${a?`\uFF0C${a} \u500B\u5C0F\u9B54\u6CD5\u5E2B\u9084\u5728\u8DDF\u4F60\u6253`:""}`)}break;case"hunterCome":i("\u5927\u5DEB\u5E2B\u5230\u5834");break;case"hunterSpot":i("\u88AB\u5927\u5DEB\u5E2B\u76EF\u4E0A");break;case"hunterLost":i("\u5927\u5DEB\u5E2B\u8DDF\u4E1F");break;case"hunterStun":i("\u5927\u5DEB\u5E2B\u505C\u4F4F");break;case"escape":i(`\u7529\u6389\u5927\u5DEB\u5E2B${this.vain?`\uFF0C\u6C92\u6709\u6838\u5FC3\u537B\u6253\u4E2D\u4ED6 ${this.vain} \u4E0B`:""}`);break;case"duel":i(`\u5230\u77F3\u9580\u6C7A\u6230\uFF0C\u5347\u7D1A ${n.modules.size} \u500B`);break;case"gateOpen":i("\u6253\u8D0F\u5927\u5DEB\u5E2B\uFF0C\u77F3\u9580\u958B\u4E86");break;case"raidOmen":i(`\u3010\u4F86\u8972\u3011\u7B2C ${n.raid.wave} \u6CE2\uFF0C\u5171 ${n.raid.size} \u500B\u4EBA\uFF0C\u5B58\u91CF ${this.bag(n.store)}\uFF0C\u5347\u7D1A ${n.modules.size} \u500B`);break;case"raidGroup":i(`\u4E00\u7D44\u4EBA\u5230\u4E86\uFF0C\u9084\u6709 ${n.raid.left} \u500B`);break;case"raidLoot":i(`\u88AB\u625B\u8D70 ${e.n} \u4EFD`);break;case"raidSaved":i(`\u6436\u56DE ${e.n} \u4EFD`);break;case"raidGone":i(`${e.n} \u4EFD\u88AB\u5E36\u8D70`);break;case"raidEnd":i(`\u3010\u4F86\u8972\u7D50\u675F\u3011\u7B2C ${n.raid.wave} \u6CE2\uFF1A${dm[e.outcome]}\uFF0C\u6253\u5012 ${n.raid.down} \u500B\uFF0C\u640D\u5931 ${this.bag(n.raid.bill)}${n.raid.harmed?`\uFF0C\u300C${qn(n.raid.harmed).name}\u300D\u53D7\u640D`:""}`);break;case"die":i(`\u3010\u8ECA\u58DE\u4E86\u3011\u7B2C ${n.deaths} \u6B21\uFF0C${this.where()}\uFF0C${r}\uFF0C\u5927\u5DEB\u5E2B${n.hunter.here?"\u5728\u5834":"\u4E0D\u5728"}${n.hunter.here&&!n.modules.has("core")?`\uFF0C\u9084\u6C92\u6709\u6838\u5FC3\uFF0C\u6253\u4E2D\u4ED6 ${this.vain} \u4E0B`:""}`);break;case"spill":i(`\u6389\u4E86 ${e.n} \u4EFD\u6750\u6599`);break;case"respawn":i("\u5F9E\u9818\u5730\u91CD\u4F86");break;case"win":i("\u3010\u904E\u95DC\u3011");break}}page(){let e=this.sim,t=e.stats,n=Object.entries(e.toll).sort((i,r)=>r[1]-i[1]).map(([i,r])=>`${i} ${Math.round(r)}`).join("\u3001")||"\u6C92\u6709";return["== \u8718\u86DB\u8ECA\u68EE\u6797\u7D00\u9304 ==",this.head,`\u68EE\u6797 ${String(e.world.seed).padStart(4,"0")}\uFF0C\u73A9\u4E86 ${um(e.time)}\uFF0C${e.phase==="won"?"\u904E\u95DC":e.phase==="dead"?"\u8ECA\u58DE\u4E86":"\u9084\u6C92\u904E\u95DC"}\uFF0C\u8ECA\u58DE ${e.deaths} \u6B21\uFF0C\u6253\u5012 ${t.kill} \u500B\uFF0C\u5E36\u6750\u6599\u56DE\u5BB6 ${e.outings} \u8D9F`,`\u63A5\u62DB ${t.counter}\u3001\u5C04\u56DE ${t.reflect}\uFF08\u91D1\u8272 ${t.perfect}\uFF09\u3001\u885D\u649E ${t.ram}\uFF08\u5145\u80FD ${t.power}\uFF09\u3001\u5077\u8972 ${t.sneak}\u3001\u6253\u65B7 ${t.interrupt}\u3001\u7529\u6389\u5927\u5DEB\u5E2B ${t.escape}`,`\u53D7\u50B7\u4F86\u6E90\uFF1A${n}`,`\u80FD\u7528\u7684\u5347\u7D1A\uFF1A${[...e.modules].map(i=>qn(i).name).join("\u3001")||"\u6C92\u6709"}${e.broken.size?`\uFF1B\u53D7\u640D\uFF1A${[...e.broken].map(i=>qn(i).name).join("\u3001")}`:""}`,N.raid.on?`\u4F86\u8972\uFF1A${e.raid.record.map((i,r)=>`\u7B2C ${r+1} \u6B21${dm[i.outcome]}\u3001\u5C11 ${i.lost} \u4EFD`).join("\uFF1B")||"\u6C92\u6709"}\uFF08\u5F15\u4F86\u7684\u52D5\u975C\u9580\u6ABB ${N.raid.loud}\uFF09`:"\u4F86\u8972\uFF1A\u9019\u4E00\u7248\u95DC\u9589","--",...this.lines].join(`
`)}text(){return this.sim.time>=1&&this.flush(),[...this.sim.time>=1?[this.page()]:[],...this.old].slice(0,yh).join(`

`)}save(){if(!(!this.sim||this.sim.time<1)){this.saved=this.sim.time;try{localStorage.setItem(hm,JSON.stringify([this.page(),...this.old].slice(0,yh)))}catch{}}}};var r_={appear:"\u9B54\u6CD5\u5E2B\u51FA\u73FE",cast:"\u65BD\u6CD5",bolt:"\u9583\u96FB",break:"\u8B77\u76FE\u7834\u4E86",block:"\u649E\u4E0A\u8B77\u76FE",ram:"\u885D\u649E",dash:"\u885D\u523A",kill:"\u6253\u5012\u9B54\u6CD5\u5E2B",pickup:"\u64BF\u6771\u897F",home:"\u56DE\u9818\u5730",omen:"\u5927\u5DEB\u5E2B\u9810\u5146",hunterCome:"\u5927\u5DEB\u5E2B\u5230\u5834",hunterSpot:"\u5927\u5DEB\u5E2B\u767C\u73FE\u4F60",blast:"\u7206\u70B8",topple:"\u63A9\u9AD4\u5012\u4E0B",cloak:"\u8FF7\u5F69",steam:"\u767D\u9727",decoy:"\u6B98\u5F71",die:"\u8ECA\u58DE\u6389",respawn:"\u91CD\u4F86",throw:"\u5C04\u56DE",counter:"\u63A5\u62DB\u6210\u529F",hunterStun:"\u5927\u5DEB\u5E2B\u505C\u4F4F",gateOpen:"\u77F3\u9580\u6253\u958B",raidOmen:"\u4F86\u8972\u9810\u5146",raidGroup:"\u4F86\u8972\u7684\u4EBA\u5230\u5834",raidLoot:"\u6750\u6599\u88AB\u642C",raidEnd:"\u5B88\u5BB6\u7D50\u675F"},Mh=class{constructor(e){this.box=e}box;on=!1;times=[];stalls=[];count=0;total=0;worst=0;next=0;prev=null;before=null;show(e){this.on=e,this.box.hidden=!e,this.times=[],this.stalls=[],this.count=this.total=this.worst=0,this.prev=this.before=null}frame(e,t,n){if(!this.on)return;if(!t||e>3e3){this.prev=this.before=null;return}for(this.total+=e,this.times.push(e);this.times.length>300;)this.times.shift();if(e>50&&this.prev&&(this.count++,this.worst=Math.max(this.worst,e),this.stalls.unshift({at:this.total,ms:e,why:this.why(e)}),this.stalls.length=Math.min(5,this.stalls.length)),(this.next-=e)>0)return;this.next=500;let i=this.times.slice(-60),r=1e3*i.length/i.reduce((o,l)=>o+l,0),a=o=>`${Math.floor(o/6e4)}:${String(Math.floor(o/1e3)%60).padStart(2,"0")}`;this.box.textContent=[`\u6BCF\u79D2 ${Math.round(r)} \u683C\uFF0C\u6700\u8FD1\u6700\u4E45\u4E00\u683C ${Math.round(Math.max(...this.times))} \u6BEB\u79D2`,n(),`${a(this.total)} \u5167\u505C\u9813 ${this.count} \u6B21\uFF0C\u6700\u4E45 ${Math.round(this.worst)} \u6BEB\u79D2`,...this.stalls.map(o=>`${a(o.at)} \u505C ${Math.round(o.ms)} \u6BEB\u79D2\uFF1A${o.why}`)].join(`
`)}work(e){this.on&&(this.before=this.prev,this.prev=e)}why(e){let t=this.prev,n=this.before,i=[],r=t.sim+t.draw+t.ui;if(n){let o=t.programs-n.programs,l=t.textures-n.textures,c=t.models-n.models;o>0&&i.push(`\u7DE8\u8B6F\u7279\u6548 ${o} \u500B`),l>0&&i.push(`\u65B0\u8CBC\u5716 ${l} \u5F35`),c>3&&i.push(`\u65B0\u6A21\u578B ${c} \u500B`),n.heap-t.heap>4e6&&i.push(`\u8A18\u61B6\u9AD4\u56DE\u6536 ${Math.round((n.heap-t.heap)/1e6)}MB`)}t.quality&&i.push("\u63DB\u756B\u8CEA"),r>e*.5?i.push(t.sim>=t.draw&&t.sim>=t.ui?"\u898F\u5247\u8A08\u7B97":t.draw>=t.ui?"\u6E96\u5099\u756B\u9762":"\u66F4\u65B0\u4ECB\u9762"):i.push("\u7B49\u986F\u793A\u5361\u6216\u700F\u89BD\u5668"),i.push(`\u7A0B\u5F0F ${Math.round(r)} \u6BEB\u79D2`);let a=[...new Set(t.evs.map(o=>r_[o.t]).filter(Boolean))];return a.length&&i.push(`\u7576\u6642\uFF1A${a.join("\u3001")}`),i.join("\uFF0C")}};var fm=()=>({back:!1,stuck:0,free:0,mark:null}),Fo=(s,e,t)=>Math.max(e,Math.min(t,s));function a_(s,e,t){if(!e.on||e.push<.12)return t.back=!1,{x:0,y:0};let n=e.y/e.push,i=Math.abs(e.x);Math.abs(n)>.25&&(t.back=n<0);let r=Math.sign(e.x)*Fo((i-.14)/.7,0,1)**1.3,a=(t.back?-1:1)*e.push*Fo(Math.abs(n)*1.5,.45,1);if(t.back){let o=o_(s);o!==null&&(r+=Fo(o*1.8,-.8,.8)*(1-Math.abs(r)))}return{x:r,y:a}}function o_(s){let e=s.car;return pd(s).filter(n=>n.id===-1||s.mages.some(i=>i.id===n.id&&(i.state==="alert"||i.state==="stun"))).map(n=>({off:Nt(Dt(n.x-e.x,n.z-e.z)-e.yaw),d:n.id===-1&&s.modules.has("core")?0:Math.hypot(n.x-e.x,n.z-e.z)})).filter(n=>Math.abs(n.off)<1.9).sort((n,i)=>n.d-i.d)[0]?.off??null}function fd(s,e,t,n){let i=s.car;if(!e.on||e.push<.12)return t.back=!1,t.stuck=t.free=0,{x:0,y:0};let r=Nt(e.yaw-i.yaw),a=Math.abs(r);if(t.back=a>(t.back?1.4:1.85),t.free>0)return t.free-=n,{x:r>0?1:-1,y:-1};if(t.back){let o=Nt(r+Math.PI);return{x:Fo(o*2,-1,1),y:-e.push}}return t.stuck=Math.abs(i.v)<1&&e.push>.5&&!i.net&&i.dash<=0?t.stuck+n:0,t.stuck>.9&&(t.stuck=0,t.free=.7),{x:Fo(-r*2.4,-1,1),y:a>1.2?Math.min(e.push,.8):e.push}}var pm=(s,e,t)=>({on:!!(s||e),x:s,y:e,push:s||e?1:0,yaw:Nt(t+Math.atan2(-s,e))});function pd(s){let e=s.car,t=[];for(let i of s.mages){if(i.state==="dead"||i.state==="hidden"||s.warded(i))continue;let r=Math.hypot(i.x-e.x,i.z-e.z);r<N.gun.range-4&&s.blockAt(e.x,e.z,i.x,i.z,!1)===1&&(s.spots(i.x,i.z)||s.senses(i)||i.state==="alert"&&r<N.vision.lamp*.88)&&t.push(i)}let n=s.hunter;return n.here&&Math.hypot(n.x-e.x,n.z-e.z)<N.gun.range&&t.push({id:-1,x:n.x,z:n.z}),t}function l_(s,e,t){let n=s.car,i=c=>Dt(c.x-n.x,c.z-n.z),r=c=>Math.hypot(c.x-n.x,c.z-n.z);if(t&&!s.orb){let c=26,h=null;for(let u of s.shots){if(u.kind==="bullet"||u.kind==="reflect"||u.kind==="shard")continue;let d=r(u);d<c&&(n.x-u.x)*u.vx+(n.z-u.z)*u.vz>0&&(c=d,h=i(u))}let f=s.mages.filter(u=>u.el==="bolt"&&u.cast>.3&&s.sees(u)).sort((u,d)=>d.cast-u.cast)[0];if(f&&(h===null||c>12&&f.cast>N.spells.bolt.windup-.6)&&(h=i(f)),h!==null)return{yaw:h,foe:null}}let a=t||s.orb,o=c=>Math.abs(Nt(i(c)-n.yaw))*(a?5:14)+r(c)-(c.id===e.mark?6:0)-(c.id===-1&&s.modules.has("core")||s.raid.on&&s.mages.some(h=>h.id===c.id&&h.raid?.sack.length)?8:0),l=pd(s).filter(c=>a||s.inArc(i(c))).sort((c,h)=>o(c)-o(h))[0]??null;return e.mark=l?.id??null,{yaw:l?i(l):n.yaw,foe:l}}function c_(s){let e=s.car;return e.charged<=0?void 0:pd(s).filter(n=>n.id!==-1||s.hunter.weak).map(n=>({yaw:Dt(n.x-e.x,n.z-e.z),d:Math.hypot(n.x-e.x,n.z-e.z)})).filter(n=>n.d<15&&Math.abs(Nt(n.yaw-e.yaw))<.7).sort((n,i)=>n.d-i.d)[0]?.yaw}var h_=[[/重新按一次左鍵/g,"\u91CD\u65B0\u6309\u4E00\u6B21\u300C\u5C04\u64CA\u300D"],[/面向它按住右鍵/g,"\u6309\u4F4F\u300C\u63A5\u62DB\u300D"],[/按住 ?右鍵/g,"\u6309\u4F4F\u300C\u63A5\u62DB\u300D"],[/按住 Shift ?/g,"\u6309\u300C\u58D3\u4F4E\u300D"],[/按空白鍵/g,"\u6309\u300C\u885D\u523A\u300D"],[/按 E /g,"\u6309\u300C\u5DE5\u4F5C\u53F0\u300D"],[/按 ?E 打開工作台/g,"\u6309\u300C\u5DE5\u4F5C\u53F0\u300D"],[/右鍵/g,"\u300C\u63A5\u62DB\u300D"],[/左鍵/g,"\u300C\u5C04\u64CA\u300D"],[/空白鍵/g,"\u300C\u885D\u523A\u300D"],[/Shift/g,"\u300C\u58D3\u4F4E\u300D"],[/飛向準星/g,"\u98DB\u5411\u7784\u6E96\u7684\u6575\u4EBA"],[/射向準星/g,"\u5C04\u5411\u7784\u6E96\u7684\u6575\u4EBA"],[/對準之後/g,""]],mm=s=>h_.reduce((e,[t,n])=>e.replace(t,n),s).replace(/按「工作台」打開工作台/g,"\u6309\u300C\u5DE5\u4F5C\u53F0\u300D"),Sh=class{constructor(e,t){this.root=e;this.point=t;let n=c=>e.querySelector("#"+c);this.base=n("stick"),this.knob=n("knob");let i=n("stick-zone"),r=52,a=(c,h)=>{h-=i.offsetTop,this.base.style.left=`${c}px`,this.base.style.top=`${h}px`};i.addEventListener("pointerdown",c=>{this.stickId===null&&(c.preventDefault(),this.stickId=c.pointerId,this.grab(i,c),this.at=this.point(c),a(this.at.x,this.at.y),this.base.classList.add("on"))}),i.addEventListener("pointermove",c=>{if(c.pointerId!==this.stickId)return;let h=this.point(c),f=h.x-this.at.x,u=h.y-this.at.y,d=Math.hypot(f,u);d>r*1.5&&(this.at.x+=f*(1-r*1.5/d),this.at.y+=u*(1-r*1.5/d),a(this.at.x,this.at.y));let p=Math.min(1,r/Math.max(d,1));f*=p,u*=p,this.vec={x:f/r,y:u/r},this.knob.style.transform=`translate(${f}px,${u}px)`});let o=c=>{c.pointerId===this.stickId&&this.center()};for(let c of["pointerup","pointercancel","lostpointercapture"])i.addEventListener(c,o);let l=(c,h,f)=>{let u=n(c);u.addEventListener("pointerdown",d=>{d.preventDefault(),this.held.set(c,d.pointerId),this.grab(u,d),u.classList.add("on"),h()});for(let d of["pointerup","pointercancel","lostpointercapture"])u.addEventListener(d,p=>{this.held.get(c)===p.pointerId&&(this.held.delete(c),u.classList.remove("on"),f())})};l("t-fire",()=>{this.fire=!0},()=>{this.fire=!1}),l("t-net",()=>{this.net=!0},()=>{this.net=!1}),l("t-dash",()=>{this.dashed=!0},()=>{}),l("t-low",()=>{this.crouch=!this.crouch},()=>{})}root;point;wheel=!0;fire=!1;net=!1;crouch=!1;dashed=!1;stickId=null;at={x:0,y:0};held=new Map;knob;base;vec={x:0,y:0};grab(e,t){try{e.setPointerCapture(t.pointerId)}catch{}}center(){this.stickId=null,this.vec={x:0,y:0},this.knob.style.transform="",this.base.classList.remove("on"),this.base.style.left=this.base.style.top=""}reset(){this.center(),this.held.clear(),this.fire=this.net=this.dashed=this.crouch=!1,this.root.querySelectorAll(".on").forEach(e=>e.classList.remove("on"))}stick(e){let{x:t,y:n}=this.vec,i=Math.min(1,Math.hypot(t,n));return{on:this.stickId!==null,x:t,y:-n,push:i,yaw:Nt(e+Math.atan2(-t,-n))}}read(e,t,n,i){let r=l_(e,t,this.net),a=this.dashed;this.dashed=!1,a&&(this.crouch=!1);let o=this.stick(n);return{...this.wheel?a_(e,o,t):fd(e,o,t,i),aim:r.yaw,fire:this.fire,net:this.net,crouch:this.crouch,dash:a,lead:a?c_(e):void 0,foe:r.foe}}};var fe=s=>document.getElementById(s),vm="spider-forest-4",ot=(()=>{try{return JSON.parse(localStorage.getItem(vm)||"{}")}catch{return{}}})(),wh=ot.known??(ot.tips?.includes("power")||ot.learned?["fire","water","stone","wind","bolt"]:[]);!ot.known&&ot.tips?.includes("ward")&&ot.tips.push("cannon","rune");var ii=()=>{try{localStorage.setItem(vm,JSON.stringify(ot))}catch{}},ds=matchMedia("(pointer: coarse)").matches&&navigator.maxTouchPoints>0;At.lite=ds;var gm=cm(ds),xm=ds?2:3,u_=matchMedia("(prefers-reduced-motion: reduce)").matches,aa=s=>"#"+s.toString(16).padStart(6,"0");function d_(){let s=!1,e=!1,t=fe("app"),n=P=>s?mm(P):P,i=!1,r=()=>{let P=innerWidth,H=innerHeight,me=s&&H>P;i=me&&!ot.wide,e=me&&!i,t.classList.toggle("turned",e),t.classList.toggle("tall",i),fe("lay").hidden=fe("lay2").hidden=!me,t.style.width=`${e?H:P}px`,t.style.height=`${e?P:H}px`,t.style.left=e?`${P}px`:"0",document.querySelectorAll("[data-lay]").forEach(le=>le.setAttribute("aria-pressed",String(le.dataset.lay==="wide"==!!ot.wide)))},a=()=>{let P=t.clientHeight,H=Xe=>parseFloat(getComputedStyle(t).getPropertyValue(Xe))||0;if(!i){p.lift=0,p.far=1;return}let me=Math.max(10,H("--st"))+74,le=Math.max(14,H("--sb"))+286;p.lift=P/2-(me+Math.max(80,P-le-me)*.56),p.far=P/393},o=P=>e?{x:P.clientY,y:innerWidth-P.clientX}:{x:P.clientX,y:P.clientY};s=ds,document.body.classList.toggle("touch",s),r();let l=fe("stage"),c=()=>Math.floor(Math.random()*Ah),h=new ha(Math.random,c()),f=new jc({canvas:l,antialias:!1,powerPreference:"high-performance"}),u={},d=P=>(At.real=P,u[P?"real":"pixel"]??=new xh(f,h)),p=d(ot.real??!ds),x="title",m=new Sh(fe("pad"),o),g=fm(),b=null,M=new Set,_={l:!1,r:!1},T=!1,w=p.tex.liveries,v=P=>{ot.paint=h.paint=P%w.length,p.car.livery(ot.paint),ii(),document.querySelectorAll("[data-paint]").forEach(H=>H.setAttribute("aria-pressed",String(Number(H.dataset.paint)===ot.paint)))};for(let P of document.querySelectorAll(".paints"))w.forEach((H,me)=>{let le=document.createElement("button");le.textContent=H.name,le.dataset.paint=String(me),le.addEventListener("click",()=>v(me)),P.append(le)});v(ot.paint??1);let y=P=>{p.real!==P&&(fe("load").textContent=P?"\u6B63\u5728\u751F\u6210\u5BEB\u5BE6\u7248":"\u6B63\u5728\u751F\u6210\u50CF\u7D20\u7248",fe("load").hidden=!1,setTimeout(()=>{let H=p;p=d(P),p.reset(h),p.yaw=H.yaw,p.zoom=H.zoom,p.title=H.title,p.cursor=H.cursor,ds&&(H.dispose(),delete u[P?"pixel":"real"]),S(),p.car.livery(ot.paint??1),ot.real=P,ii(),C(),fe("load").hidden=!0},60))},C=()=>document.querySelectorAll("[data-real]").forEach(P=>P.setAttribute("aria-pressed",String(P.dataset.real==="1"===p.real)));document.querySelectorAll("[data-real]").forEach(P=>P.addEventListener("click",()=>y(P.dataset.real==="1"))),C();let I=fe("zoom"),U=P=>{p.zoom=Math.max(34,Math.min(78,P)),I.value=String(p.zoom),ot[i?"tall":s?"near":"zoom"]=p.zoom,ii()},G=()=>U((i?ot.tall:s?ot.near:ot.zoom)??(i?66:s?54:56));G(),I.addEventListener("input",()=>U(Number(I.value)));let k=P=>{m.wheel=!P,ot.push=P,ii(),fe("how-keys").textContent=P?"\u5F80\u756B\u9762\u4E0A\u4E0B\u5DE6\u53F3\u958B\u3002\u5F80\u8ECA\u5C3E\u90A3\u908A\u662F\u5012\u8ECA\uFF0C\u8ECA\u982D\u4E0D\u6389\u982D\uFF1B\u60F3\u6389\u982D\u5C31\u5148\u5F80\u65C1\u908A\u958B":"\u524D\u9032\u3001\u715E\u8ECA\u548C\u5012\u8ECA\uFF0CA\u3001D \u662F\u65B9\u5411\u76E4\uFF0C\u8ECA\u6709\u5728\u52D5\u624D\u6703\u8F49",fe("how-stick").textContent=P?"\u6309\u4F4F\u5DE6\u534A\u908A\u5C31\u6709\u6416\u687F\uFF1A\u5F80\u756B\u9762\u54EA\u908A\u63A8\uFF0C\u8ECA\u5C31\u5F80\u90A3\u908A\u958B\u3002\u5F80\u8ECA\u5C3E\u90A3\u908A\u62C9\u662F\u5012\u8ECA\uFF0C\u8ECA\u982D\u4E0D\u6389\u982D\uFF1B\u60F3\u6389\u982D\u5C31\u5148\u5F80\u65C1\u908A\u63A8\u3002\u63A8\u4E00\u534A\u662F\u6162\u6162\u958B\uFF0C\u6BD4\u8F03\u5B89\u975C":"\u6309\u4F4F\u5DE6\u534A\u908A\u5C31\u6709\u6416\u687F\uFF1A\u4E0A\u662F\u524D\u9032\uFF0C\u4E0B\u662F\u5012\u8ECA\uFF0C\u5DE6\u53F3\u662F\u65B9\u5411\u76E4\uFF0C\u90FD\u4EE5\u8ECA\u982D\u70BA\u6E96\u3002\u63A8\u4E00\u534A\u662F\u6162\u6162\u958B\uFF0C\u6BD4\u8F03\u5B89\u975C",document.querySelectorAll("[data-push]").forEach(H=>H.setAttribute("aria-pressed",String(H.dataset.push==="1"===P)))};document.querySelectorAll("[data-push]").forEach(P=>P.addEventListener("click",()=>k(P.dataset.push==="1"))),k(!!ot.push);let X=new Uo(xm,ds?30:23),$=!1,A=()=>ot.quality??X.level,S=()=>{let P=gm[A()];$=!0,p.quality(P),a(),p.resize(Math.min(devicePixelRatio,P.scale))},L=P=>{ot.quality=P,ii(),P===void 0&&(X=new Uo(xm,ds?30:23)),S(),document.querySelectorAll("[data-q]").forEach(H=>H.setAttribute("aria-pressed",String(H.dataset.q===String(P??"auto"))))};document.querySelectorAll("[data-q]").forEach(P=>P.addEventListener("click",()=>L(P.dataset.q==="auto"?void 0:Number(P.dataset.q)))),L(ot.quality);let D=new Mh(fe("meter")),W=P=>{D.show(P),ot.meter=P,ii(),fe("meter-go").textContent=P?"\u95DC\u6389\u6548\u80FD\u986F\u793A":"\u6253\u958B\u6548\u80FD\u986F\u793A"};fe("meter-go").addEventListener("click",()=>W(!D.on)),W(!!ot.meter);let j=P=>{rm(P),ot.muted=P,ii(),fe("mute").textContent=P?"\u6253\u958B\u8072\u97F3":"\u95DC\u6389\u8072\u97F3"};fe("mute").addEventListener("click",()=>j(!vh)),j(!!ot.muted);let te=/Edg\//.test(navigator.userAgent)?"Edge":/Chrome|CriOS/.test(navigator.userAgent)?"Chrome":/Firefox|FxiOS/.test(navigator.userAgent)?"Firefox":"Safari",_e="\u7B2C\u4E09\u5341\u4E09\u7248",Y=new _h,pe=(P="\u4E00\u822C")=>`${_e}\uFF0C${new Date().toLocaleString("zh-TW",{hour12:!1})}\uFF0C${P}\u958B\u5C40\uFF0C${ds?"\u624B\u6A5F\u6216\u5E73\u677F":"\u96FB\u8166"}\uFF0C${te}\uFF0C${p.real?"\u5BEB\u5BE6\u7248":"\u50CF\u7D20\u7248"}\uFF0C\u65B9\u5411\u770B${ot.push?"\u87A2\u5E55":"\u8ECA\u982D"}`,O=(P,H)=>{let me=P.dataset.name??=P.textContent;P.textContent=H?"\u5DF2\u8907\u88FD\uFF0C\u53EF\u4EE5\u8CBC\u4E0A\u4E86":"\u8ACB\u624B\u52D5\u8907\u88FD",setTimeout(()=>{P.textContent=me},2500)},Z=async P=>{let H=Y.text(),me=fe("log-text");me.value=H;let le=!1;try{await navigator.clipboard.writeText(H),le=!0}catch{}if(!le){fe("log").hidden=!1,me.focus(),me.setSelectionRange(0,H.length);try{le=document.execCommand("copy")}catch{}le&&(fe("log").hidden=!0)}O(P,le)};document.querySelectorAll("[data-log]").forEach(P=>P.addEventListener("click",()=>{Z(P)})),fe("log-close").addEventListener("click",()=>{fe("log").hidden=!0}),addEventListener("pagehide",()=>Y.save()),document.addEventListener("visibilitychange",()=>{document.hidden&&Y.save()});let J=P=>{h.time>1&&P!==x&&(P==="pause"?(Y.note("\u66AB\u505C"),Y.save()):x==="pause"&&P==="play"&&Y.note("\u7E7C\u7E8C")),P==="title"&&(fe("title-log").hidden=Y.empty),x=P,p.title=P==="title";for(let H of["title","pause","dead","won","shop"])fe(H).hidden=H!==P;fe("hud").hidden=fe("tags").hidden=P!=="play",fe("meter").hidden=P!=="play"||!ot.meter,document.body.classList.toggle("playing",P==="play"),P!=="play"&&(M.clear(),_.l=_.r=!1,m.reset())},ie=()=>{ud(),J("play"),l.focus()},ce=(P,H,me)=>{let le=P!==h.world.seed;le&&(fe("load").textContent="\u6B63\u5728\u9577\u51FA\u68EE\u6797",fe("load").hidden=!1);let Xe=()=>{h=new ha(Math.random,P),Y.start(h,pe(me)),h.paint=ot.paint??1,p.reset(h),ye(),fe("load").hidden=!0,H()};le?setTimeout(Xe,60):Xe()},ue=fe("seed"),ye=()=>{let P=String(h.world.seed).padStart(4,"0");ue.value=P,document.querySelectorAll(".seed-now").forEach(H=>{H.textContent=P})};ye();let Re=()=>{let P=parseInt(ue.value,10);return Number.isFinite(P)?Math.abs(P)%Ah:h.world.seed},se=()=>{J("title"),fe("go").focus()};fe("seed-form").addEventListener("submit",P=>{P.preventDefault(),ce(Re(),se)}),fe("reroll").addEventListener("click",()=>ce(c(),se)),fe("go").addEventListener("click",()=>{Re()===h.world.seed?(h.time<1&&Y.start(h,pe()),ie()):ce(Re(),ie)}),fe("resume").addEventListener("click",ie),fe("retry").addEventListener("click",()=>{h.respawn(),ie()});for(let P of["again","reset"])fe(P).addEventListener("click",()=>ce(c(),ie));document.querySelectorAll("[data-drill]").forEach(P=>P.addEventListener("click",()=>{let H=Re();ce(x==="title"?H:h.world.seed,()=>{h.raid.drill(Number(P.dataset.drill)),ie()},`\u8A66\u5B88\u7B2C ${P.dataset.drill} \u6CE2`)}));for(let P of["same","same2"])fe(P).addEventListener("click",()=>ce(h.world.seed,ie));let Me=(P,H,me=!1)=>{let le=document.createElement("span");le.className=me?"chip lack":"chip",le.style.setProperty("--c",aa(Ti(P)));let Xe=document.createElement("b"),bt=document.createElement("i");return Xe.textContent=xd(P),bt.textContent=`${Wi[P]} ${H}`,le.append(Xe,bt),le},we=P=>qt.filter(H=>P[H]).map(H=>Me(H,P[H],h.store[H]<P[H])),Ae=(P,H,me,le="")=>{let Xe=document.createElement(H);return Xe.textContent=n(me),Xe.className=le,P.append(Xe),Xe};function Ce(P="",H=""){fe("shop-store").replaceChildren(...qt.map(le=>{let Xe=Me(le,h.store[le]);return Xe.classList.toggle("none",!h.store[le]),Xe})),fe("shop-note").textContent=n(P);let me=le=>{let Xe=h.status(le.id),bt=document.createElement("button");bt.className=`node ${Xe}${le.id===H?" fresh":""}`,bt.disabled=Xe!=="ok"&&!(Xe==="broken"&&h.spare),bt.dataset.id=le.id,Ae(bt,"b",le.name),Ae(bt,"span",le.text);let _t=document.createElement("div");if(Xe==="done")Ae(_t,"em","\u5DF2\u88DD\u4E0A");else if(Xe==="broken"){let Ht=h.spare;Ht&&_t.append(Me(Ht,1)),Ae(_t,"em",Ht?"\u53D7\u640D\u4E86\uFF0C\u6309\u4E0B\u4FEE\u597D":"\u53D7\u640D\u4E86\uFF0C\u4FEE\u7406\u8981 1 \u4EFD\u666E\u901A\u6750\u6599")}else _t.append(...we(le.cost)),Ae(_t,"em",Xe==="ok"?"\u6309\u4E0B\u88FD\u4F5C":Xe==="short"?"\u6750\u6599\u4E0D\u5920":le===Ds?`\u5148\u628A\u4EFB\u5169\u689D\u5206\u652F\u505A\u5230\u5E95\uFF08${h.branches}\uFF0F${hr}\uFF09`:`\u5148\u505A${Ho(le.id).name}`);return bt.append(_t),bt.addEventListener("click",()=>{if(h.build(le.id)){let Ht=h.events;h.events=[],p.play(Ht,h),bh(Ht),Y.step(Ht,0,0),Ce(`${le.name}${Xe==="broken"?"\u4FEE\u597D\u4E86":"\u88DD\u597D\u4E86"}\u3002${le.text}`,le.id),(fe("shop").querySelector(".ok")??fe("leave")).focus()}}),bt};fe("shop-tree").replaceChildren(...di.map(le=>{let Xe=document.createElement("section");return Ae(Xe,"h3",le.name),Ae(Xe,"p",le.note),Xe.append(...le.nodes.map(me)),Xe})),fe("shop-core").replaceChildren(me(Ds))}let tt=()=>ie(),qe="",pt=()=>{J("shop"),Ce(qe),qe="",(fe("shop").querySelector(".ok")??fe("leave")).focus()};fe("leave").addEventListener("click",tt),addEventListener("keydown",P=>{x==="shop"&&!P.repeat&&(P.code==="Escape"||P.code==="KeyE")&&(P.preventDefault(),P.stopImmediatePropagation(),tt())}),addEventListener("blur",()=>{x==="play"&&J("pause")}),document.addEventListener("visibilitychange",()=>{document.hidden&&x==="play"&&J("pause")});let yt=["KeyW","KeyA","KeyS","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space","ShiftLeft","ShiftRight","KeyE","KeyT","KeyG","KeyZ","KeyC","KeyP","Escape"],je=()=>{if(h.safe){h.unload();let P=h.events;h.events=[],p.play(P,h),bh(P),Y.step(P,0,0),oe(P),x!=="shop"&&pt();return}h.raid.state==="fight"?St("\u9818\u5730\u6B63\u88AB\u653B\u64CA","\u6253\u9000\u4ED6\u5011\uFF0C\u624D\u80FD\u7528\u5DE5\u4F5C\u53F0"):h.inHome?St("\u5148\u7529\u6389\u5927\u5DEB\u5E2B"):St("\u56DE\u5230\u9818\u5730\u624D\u80FD\u7528")},V=P=>{s!==P&&(s=P,document.body.classList.toggle("touch",P),m.reset(),r(),G(),at="",S())};document.querySelectorAll("[data-lay]").forEach(P=>P.addEventListener("click",()=>{ot.wide=P.dataset.lay==="wide",ii(),m.reset(),r(),G(),S()})),addEventListener("pointerdown",P=>{V(P.pointerType==="touch")},!0),addEventListener("pointermove",P=>{P.pointerType==="mouse"&&(P.movementX||P.movementY)&&V(!1)}),addEventListener("pointerup",P=>{P.pointerType==="touch"&&ud()},!0),fe("t-pause").addEventListener("click",()=>J("pause")),fe("t-shop").addEventListener("click",je);for(let P of["gesturestart","gesturechange","dblclick"])document.addEventListener(P,H=>H.preventDefault(),{passive:!1});document.addEventListener("contextmenu",P=>{s&&P.target.id!=="log-text"&&P.preventDefault()}),document.addEventListener("touchmove",P=>{(e||x==="play"||!P.target.closest?.(".sheet,#log"))&&(P.target.type!=="range"||e)&&P.preventDefault()},{passive:!1});{let P=null,H=0,me=0;addEventListener("pointerdown",le=>{P=e?le.target.closest(".sheet"):null,P&&(H=o(le).y,me=P.scrollTop)}),addEventListener("pointermove",le=>{P&&(P.scrollTop=me+H-o(le).y)});for(let le of["pointerup","pointercancel"])addEventListener(le,()=>{P=null})}I.addEventListener("pointerdown",P=>{if(!e)return;P.preventDefault();let H=I.getBoundingClientRect(),me=Xe=>U(34+(Xe.clientY-H.top)/H.height*44),le=()=>{removeEventListener("pointermove",me),removeEventListener("pointerup",le)};me(P),addEventListener("pointermove",me),addEventListener("pointerup",le)}),addEventListener("keydown",P=>{if(!fe("log").hidden){P.code==="Escape"&&(fe("log").hidden=!0);return}yt.includes(P.code)&&x==="play"&&V(!1),!(P.metaKey||P.ctrlKey||x!=="play"||!yt.includes(P.code))&&(P.preventDefault(),!P.repeat&&(M.add(P.code),P.code==="Space"&&(T=!0),P.code==="KeyE"&&je(),x==="play"&&(P.code==="KeyG"&&y(!p.real),P.code==="KeyT"&&(v((ot.paint??1)+1),St(`\u5857\u88DD\uFF1A${w[ot.paint].name}`)),(P.code==="KeyP"||P.code==="Escape")&&J("pause"))))}),addEventListener("keyup",P=>M.delete(P.code)),l.addEventListener("contextmenu",P=>P.preventDefault()),l.addEventListener("mousedown",P=>{x!=="play"||s||(P.button===0&&(_.l=!0),P.button===2&&(_.r=!0,Y.press(P.timeStamp)))}),addEventListener("mouseup",P=>{P.button===0&&(_.l=!1),P.button===2&&(_.r&&Y.lift(P.timeStamp),_.r=!1)}),addEventListener("mousemove",P=>{p.cursor.x=P.clientX,p.cursor.y=P.clientY}),l.addEventListener("wheel",P=>{x==="play"&&(P.preventDefault(),U(p.zoom+Math.sign(P.deltaY)*3))},{passive:!1});function Gt(P){if(p.touch=s,s){let bt=m.read(h,g,p.yaw,P);return b=bt.foe,p.lookAt(h,bt.aim,b),bt}let H=(...bt)=>bt.some(_t=>M.has(_t))?1:0;p.yaw+=(H("KeyZ")-H("KeyC"))*1.6*P;let me=H("KeyD","ArrowRight")-H("KeyA","ArrowLeft"),le=H("KeyW","ArrowUp")-H("KeyS","ArrowDown"),Xe={...Ih(p.point(h)),...ot.push?fd(h,pm(me,le,p.yaw),g,P):{x:me,y:le},fire:_.l,net:_.r,crouch:!!H("ShiftLeft","ShiftRight"),dash:T};return T=!1,Xe}let gt=0,St=(P,H="",me=2400)=>{fe("say-main").textContent=n(P),fe("say-sub").textContent=n(H),fe("say").hidden=!1,clearTimeout(gt),gt=window.setTimeout(()=>{fe("say").hidden=!0},me)},Te=(P,H,me,le,Xe=!1)=>{let bt=p.project(P,We(P,H)+5,H);if(!bt)return;let _t=document.createElement("b");_t.textContent=me,_t.className=Xe?"big":"",_t.style.cssText=`left:${bt.x}px;top:${bt.y}px;color:${le}`,fe("floats").append(_t),setTimeout(()=>_t.remove(),900)};fe("legend").append(...Sd.map(([P,H,me,le])=>{let Xe=document.createElement("span");return Xe.append(wd(P,H,me),le),Xe}));let Vt=new Map,nt=fe("radar"),ut=nt.getContext("2d"),z=0,E=new Map;for(let P of document.querySelectorAll("[data-raid]"))P.hidden=!N.raid.on;let K=()=>"\u96F6\u4E00\u4E8C\u4E09\u56DB\u4E94\u516D\u4E03\u516B\u4E5D"[h.raid.wave],xe=0,he="",Ie=()=>{let P=h.raid.bill;return qt.filter(H=>P[H]).map(H=>`${Wi[H]} ${P[H]} \u4EFD`).join("\u3001")},ze=P=>{let H=P.x-Ne.x,me=P.z-Ne.z,le=H*Math.cos(p.yaw)-me*Math.sin(p.yaw),Xe=H*Math.sin(p.yaw)+me*Math.cos(p.yaw);return Math.abs(le)>Math.abs(Xe)?le>0?"\u53F3\u908A":"\u5DE6\u908A":Xe>0?"\u4E0B\u65B9":"\u4E0A\u65B9"};function oe(P){for(let H of P){if(H.t==="pickup")H.kind!=="repair"&&H.kind!=="cell"&&Te(H.x,H.z,`${Wi[H.kind]} +${H.n}`,aa(Ti(H.kind)),!0);else if(H.t==="home"){let me=qt.filter(le=>H.got[le]).map(le=>`${Wi[le]} ${H.got[le]}`).join("\u3001");qe=me?`\u5E36\u56DE\uFF1A${me}`:"",h.raid.state==="omen"&&(qe=`\u4F60\u4E00\u8DEF\u592A\u5435\uFF0C\u7B2C${K()}\u6CE2\u9B54\u6CD5\u5E2B\u5FAA\u8457\u8072\u97F3\u8DDF\u4F86\u4E86\uFF0C\u96E2\u958B\u5DE5\u4F5C\u53F0\u5F8C ${N.raid.omen} \u79D2\u5C31\u5230\u3002\u4ED6\u5011\u6703\u6436\u5B58\u8457\u7684\u6750\u6599\uFF1B\u8ECA\u88AB\u6253\u58DE\u7684\u8A71\uFF0C\u6700\u5F8C\u505A\u7684\u5347\u7D1A\u6703\u53D7\u640D\u3002${qe}`),(H.fresh||la.some(le=>h.status(le.id)==="ok"))&&pt()}else if(H.t==="raidOmen")St(h.raid.wave<2?"\u865F\u89D2\u8072\uFF0C\u6709\u4E00\u968A\u9B54\u6CD5\u5E2B\u627E\u5230\u4F60\u7684\u9818\u5730\u4E86":h.raid.last?"\u865F\u89D2\u8072\uFF0C\u6700\u5F8C\u4E00\u6CE2\uFF0C\u4EBA\u6700\u591A\u4E5F\u6700\u5F37":`\u865F\u89D2\u8072\uFF0C\u7B2C${K()}\u6CE2\u4F86\u4E86\uFF0C\u6BD4\u4E0A\u6B21\u66F4\u5F37`,`${ze(H)}\u6709\u706B\u5149\u3002\u4ED6\u5011\u8981\u642C\u8D70\u4F60\u5B58\u7684\u6750\u6599\uFF0C\u5B88\u5728\u9EC3\u5708\u65C1\u908A`,6500);else if(H.t==="raidNext")St(h.raid.final?"\u6700\u5F8C\u4E00\u7D44\u4EBA\u5FEB\u5230\u4E86\uFF0C\u968A\u9577\u5E36\u8457\u8B77\u76FE":"\u7B2C\u4E8C\u7D44\u4EBA\u5FEB\u5230\u4E86",`${ze(H)}\u6709\u706B\u5149`,3500);else if(H.t==="raidGrab")Te(H.x,H.z,"\u5728\u642C\u4F60\u7684\u6750\u6599","#ff8a66",!0);else if(H.t==="raidLoot")Te(H.x,H.z,`\u625B\u8D70 ${H.n} \u4EFD`,"#ff8a66",!0),St("\u6750\u6599\u88AB\u625B\u8D70\u4E86\uFF0C\u5FEB\u8FFD","\u5728\u4ED6\u96E2\u958B\u4E4B\u524D\u6253\u5012\u4ED6\uFF0C\u5C31\u6436\u5F97\u56DE\u4F86\u3002\u5C0F\u5730\u5716\u4E0A\u9583\u767D\u5149\u7684\u5C31\u662F\u4ED6",4e3);else if(H.t==="raidSaved")Te(H.x,H.z,`\u6436\u56DE ${H.n} \u4EFD`,"#ffd24a",!0);else if(H.t==="raidGone")St(`${H.n} \u4EFD\u6750\u6599\u88AB\u5E36\u8D70\u4E86`,"",2500);else if(H.t==="raidEnd"){let me=h.raid,le=me.back?`\uFF0C\u6436\u56DE ${me.back} \u4EFD`:"";H.outcome==="fell"?he=`${me.lost.length?`\u4ED6\u5011\u642C\u8D70\u4E86${Ie()}\u3002`:""}${me.harmed?`\u300C${qn(me.harmed).name}\u300D\u53D7\u640D\uFF0C\u66AB\u6642\u6C92\u6709\u4F5C\u7528\uFF0C\u5728\u5DE5\u4F5C\u53F0\u82B1 1 \u4EFD\u6750\u6599\u5C31\u80FD\u4FEE\u597D\u3002`:""}`||"\u9019\u6B21\u6C92\u6709\u640D\u5931\u3002":(xe=performance.now()+1100,St(H.outcome==="held"?me.last?"\u4E09\u6CE2\u90FD\u904E\u53BB\u4E86\uFF0C\u9818\u5730\u5B88\u4F4F\u4E86":"\u5B88\u4F4F\u9818\u5730\u4E86":"\u4ED6\u5011\u9000\u8D70\u4E86",`${H.outcome==="held"?`\u6253\u5012 ${me.down} \u500B${le}\uFF0C\u6750\u6599\u4E00\u4EFD\u90FD\u6C92\u5C11`:`\u6253\u5012 ${me.down} \u500B${le}\uFF0C\u88AB\u642C\u8D70${Ie()}`}\u3002\u8ECA\u4FEE\u597D\u4E86\uFF0C\u4ED6\u5011\u6389\u7684\u6750\u6599\u64BF\u8D77\u4F86\u5C31\u80FD\u7528${me.last?"\u3002\u4E4B\u5F8C\u4ED6\u5011\u4E0D\u6703\u518D\u4F86\u4E86":""}`,8e3))}else if(H.t==="spill")z=H.n;else if(H.t==="respawn")h.raid.state==="done"&&h.raid.harmed&&St(`\u300C${qn(h.raid.harmed).name}\u300D\u53D7\u640D\u4E86`,"\u56DE\u5DE5\u4F5C\u53F0\u4FEE");else if(H.t==="throw")(H.grade==="perfect"||h.stats.reflect>=3)&&(ot.learned=!0,ii()),H.grade==="perfect"&&Te(H.x,H.z,"\u91D1\u8272","#ffd24a",!0);else if(H.t==="hit"&&H.damage>=9)Te(H.x,H.z,String(Math.round(H.damage)),"#fff");else if(H.t==="hear")Te(H.x,H.z,"\uFF1F","#ffb45a",!0);else if(H.t==="counter")wh.includes(H.el)||(wh.push(H.el),ot.known=wh,ii());else if(H.t==="block")Ge("ward",!0,"\u6709\u8B77\u76FE\u7684\uFF0C\u5148\u63A5\u4ED6\u4E00\u62DB\u518D\u649E");else if(H.t==="empty")Ge("rest",!0,"\u80FD\u91CF\u4E0D\u8DB3\uFF0C\u63A5\u62DB\u5C31\u80FD\u88DC");else if(H.t==="store")H.n>=N.cannon.full&&Ge("cannon",!0,"\u84C4\u80FD\u7832\u6EFF\u4E86\uFF0C\u91CD\u65B0\u6309\u4E00\u6B21\u5DE6\u9375");else if(H.t==="bossHit")H.damage>=9&&Te(H.x,H.z,String(Math.round(H.damage)),"#ffd24a",!0);else if(H.t==="gateOpen")St("\u77F3\u9580\u6253\u958B\u4E86","",4e3);else if(H.t==="die")setTimeout(()=>{h.phase==="dead"&&(fe("dead-text").textContent=z?`${z} \u4EFD\u6750\u6599\u6389\u5728\u539F\u5730\uFF0C\u958B\u56DE\u53BB\u5C31\u80FD\u64BF`:"",he&&(fe("dead-text").textContent=`\u9818\u5730\u6C92\u5B88\u4F4F\u3002${he}${h.raid.harmed?"\u5176\u4ED6\u5347\u7D1A\u90FD\u9084\u5728\u3002":"\u505A\u597D\u7684\u5347\u7D1A\u90FD\u9084\u5728\u3002"}${z?`\u8EAB\u4E0A\u7684 ${z} \u4EFD\u6750\u6599\u6389\u5728\u9818\u5730\u88E1\u3002`:""}`),fe("dead-text").textContent=n(fe("dead-text").textContent),he="",J("dead"))},1300);else if(H.t==="win"){let me=h.stats,le=Math.floor(h.time/60),Xe=[["\u7528\u6642",`${le} \u5206 ${Math.floor(h.time%60)} \u79D2`],["\u5C04\u56DE\u706B\u7403",`${me.reflect} \u6B21\uFF0C\u91D1\u8272 ${me.perfect} \u6B21`],["\u6253\u788E\u6EFE\u77F3",`${me.smash} \u6B21`],["\u625B\u904E\u9F8D\u6372\u98A8",`${me.wind} \u6B21`],["\u63A5\u4F4F\u9583\u96FB",`${me.charge} \u6B21`],["\u5077\u8972",`${me.sneak} \u6B21`],["\u885D\u649E",`${me.ram} \u6B21\uFF0C\u5145\u80FD ${me.power} \u6B21`],["\u6253\u5012\u9B54\u6CD5\u5E2B",`${me.kill} \u500B`],["\u6253\u7834\u8B77\u76FE",`${me.broke} \u6B21`],["\u56DE\u9818\u5730",`${me.trips} \u8D9F`],["\u7529\u6389\u5927\u5DEB\u5E2B",`${me.escape} \u6B21`],...N.raid.on?[["\u5B88\u9818\u5730",h.raid.record.length?`${h.raid.record.length} \u6CE2\uFF0C\u5B88\u4F4F ${h.raid.record.filter(bt=>bt.outcome!=="fell").length} \u6CE2\uFF0C\u88AB\u642C\u8D70 ${h.raid.record.reduce((bt,_t)=>bt+_t.lost,0)} \u4EFD`:"\u6C92\u6709\u9047\u5230"]]:[],["\u505A\u597D\u7684\u5347\u7D1A",`${h.modules.size+h.broken.size} \u500B`],["\u8ECA\u9AD4\u5168\u6BC0",`${h.deaths} \u6B21`]];fe("score").replaceChildren(...Xe.flatMap(([bt,_t])=>{let Ht=document.createElement("dt"),ge=document.createElement("dd");return Ht.textContent=bt,ge.textContent=_t,[Ht,ge]})),J("won")}H.t==="die"&&(z=P.some(me=>me.t==="spill")?z:0),H.t==="hurt"&&(fe("hurt").classList.remove("on"),fe("hurt").offsetWidth,fe("hurt").classList.add("on"))}}let ae=!1,Pe=!1,Ge=(P,H,me)=>{ot.tips??=[],!(!H||ot.tips.includes(P)||!fe("say").hidden||!fe("warn").hidden)&&(ot.tips.push(P),ii(),St(me,"",4500),B={id:P,at:performance.now()})},B=null,re=()=>{B&&(performance.now()-B.at<2e3&&(ot.tips=ot.tips.filter(P=>P!==B.id),ii(),fe("say").hidden=!0),B=null)};function ve(){if(h.hunter.state!=="away"||h.raid.on)return;let P=h.car,H=h.mages.filter(le=>le.state==="patrol"||le.state==="search"),me=le=>Math.hypot(le.x-P.x,le.z-P.z);Ge("power",P.charged>0,"\u8ECA\u982D\u71D2\u7D05\u4E86\uFF0C\u6309\u7A7A\u767D\u9375\u649E\u4ED6"),Ge("mats",H.some(le=>me(le)<40),"\u6253\u5012\u9B54\u6CD5\u5E2B\u6703\u6389\u6750\u6599\uFF0C\u5E36\u56DE\u9818\u5730\u63DB\u5347\u7D1A"),Ge("raid",h.raid.armed&&h.load>0&&h.hunter.stir>=N.raid.loud,"\u52D5\u975C\u592A\u5927\uFF0C\u56DE\u5BB6\u6703\u6709\u4EBA\u8DDF\u4F86"),Ge("scout",H.some(le=>me(le)<31),"\u6309\u4F4F Shift \u58D3\u4F4E\uFF0C\u770B\u5F97\u5230\u4ED6\u7684\u8996\u7DDA"),Ge("stab",P.crouch&&H.some(le=>me(le)<24),"\u7E5E\u5230\u6B63\u5F8C\u65B9\u958B\u69CD\u6700\u75DB"),Ge("stir",h.hunter.stir>45&&h.hunter.state==="away","\u52D5\u975C\u6EFF\u4E86\uFF0C\u5927\u5DEB\u5E2B\u5C31\u6703\u4F86"),Ge("rune",ps(P.x,P.z)===2,"\u6DF1\u8655\u6709\u8B77\u76FE\u7684\uFF0C\u6703\u6389\u53E4\u7B26\u77F3")}let Se=(P,H)=>{fe(P).style.transform=`scaleX(${Math.max(0,Math.min(1,H))})`},De=0;function Oe(){let P=h.raid;if(P.on){let ge=P.next,dt=fe("stir"),rn=P.foes.filter(Kn=>Kn.raid.sack.length).length,dn=P.foes.some(Kn=>Kn.raid.grab>0);dt.className="raid",fe("boss").hidden=!0,fe("stir-text").textContent=P.state==="omen"?`\u7B2C${K()}\u6CE2 ${Math.ceil(ge.t)} \u79D2\u5F8C\u653B\u9032\u4F86\uFF0C${ze(ge)}`:rn?`\u5FEB\u8FFD\uFF0C\u6750\u6599\u88AB\u625B\u8D70\u4E86\u3002\u9084\u6709 ${P.left} \u500B`:dn?`\u6709\u4EBA\u5728\u642C\u6750\u6599\u3002\u9084\u6709 ${P.left} \u500B`:`\u7B2C${K()}\u6CE2\uFF0C\u9084\u6709 ${P.left} \u500B`,Se("stir-bar",P.state==="omen"?ge.t/N.raid.omen:P.left/P.size);return}let H=h.hunter,me=fe("stir"),le=H.state==="away",Xe=P.armed&&h.load>0&&H.stir>=N.raid.loud,bt={away:Xe?`\u52D5\u975C${H.calming>0?" \u25BC":""} \u73FE\u5728\u56DE\u5BB6\u6703\u6709\u4EBA\u8DDF\u4F86`:H.calming>N.stir.calm?"\u52D5\u975C \u25BC\u25BC \u8FF7\u5F69\u4E2D\uFF0C\u5FEB\u901F\u4E0B\u964D":H.calming>0?"\u52D5\u975C \u25BC \u4E0B\u964D\u4E2D":"\u52D5\u975C",omen:"\u4ED6\u8981\u4F86\u4E86\uFF0C\u5FEB\u96E2\u958B\u8EB2\u597D",search:"\u4ED6\u5728\u627E\u4F60",hunt:"\u88AB\u4ED6\u76EF\u4E0A\u4E86",stun:h.modules.has("core")?"\u4ED6\u505C\u4F4F\u4E86\uFF0C\u5FEB\u6253":"\u4ED6\u505C\u4F4F\u4E86\uFF0C\u5FEB\u8DD1",leave:"\u4ED6\u8D70\u9060\u4E86",dead:"\u68EE\u6797\u5B89\u975C\u4E0B\u4F86\u4E86"}[H.state];fe("stir-text").textContent=bt,me.className=H.state==="hunt"?"hunt":le?H.calming>0?H.calming>N.stir.calm?"calm fast":"calm":H.stir>60?"loud":"":"near",Se("stir-bar",le?H.stir/100:H.state==="omen"?1-H.t/(H.duel?N.boss.omen:N.hunter.omen):H.state==="search"?1-H.t/(H.duel?N.boss.guard:N.hunter.patience):H.state==="stun"?H.t/(h.modules.has("core")?N.boss.stun:N.hunter.stun):H.state==="dead"?0:1);let _t=H.here?p.project(H.x,We(H.x,H.z)+9.5,H.z):null,Ht=fe("boss");if(Ht.hidden=!_t,_t){let ge=t.clientWidth-(i?_t.y<215?170:50:s&&_t.y<190?260:60);Ht.style.transform=`translate(${Math.max(60,Math.min(ge,_t.x))}px,${Math.max(i?178:s?104:130,Math.min(t.clientHeight-20,_t.y))}px) translate(-50%,-100%)`,fe("boss-life").hidden=!h.modules.has("core"),Se("boss-hp",H.hp/N.boss.hp),Se("boss-bar",H.state==="stun"?1:H.stagger/100),fe("boss-safe").hidden=h.modules.has("core");{let dt=h.modules.has("core")?N.boss.stun:N.hunter.stun,rn=N.hunter.wake&&H.state==="stun",dn=H.t<1.2,Kn=fe("wake");Kn.hidden=!rn,rn&&(Kn.classList.toggle("soon",dn),Kn.classList.toggle("side",!!_t&&_t.y<(i?178:s?104:130)+76),Kn.style.setProperty("--k",String(Math.max(0,H.t/dt))),fe("wake-n").textContent=String(Math.max(1,Math.ceil(H.t))))}fe("boss-text").textContent=H.state==="search"&&H.sense>.02?`\u5BDF\u89BA ${Math.round(Math.min(1,H.sense)*100)}%`:""}}let at="";function be(){let P=[...h.modules,"|",...h.broken,h.car.cells,h.car.steam,"|",...qt.map(me=>h.carry[me])].join(),H=fe("gear");if(P!==at){if(at=P,H.replaceChildren(),h.load){let me=document.createElement("div");me.className="haul",me.append(...qt.filter(le=>h.carry[le]).map(le=>Me(le,h.carry[le]))),H.append(me)}for(let me of h.broken){let le=document.createElement("div");le.className="harm",Ae(le,"b",qn(me).name),Ae(le,"span","\u53D7\u640D\uFF0C\u56DE\u5DE5\u4F5C\u53F0\u4FEE"),H.append(le)}h.modules.size&&Ae(H,"p",[...h.modules].map(me=>me==="cannon"&&h.car.cells?`${qn(me).name} ${h.car.cells}\uFF0F${N.cannon.full}`:qn(me).name).join("\u3001"))}}let xt=()=>Math.round(Math.hypot(h.world.gate.x-h.car.x,h.world.gate.z-h.car.z));function Je(){let P=h.car,H=h.threat(),me=!!H?.near&&!P.net&&h.slots>0&&P.overheated<=0,le=h.orbAim()?.grade==="perfect",Xe=(bt,_t,Ht)=>fe(bt).classList.toggle(_t,Ht);Xe("t-net","now",me||le),Xe("t-net","off",P.overheated>0||h.slots<=0&&!h.orb),Xe("t-dash","off",P.thrust<1),Xe("t-dash","now",P.charged>0),Xe("t-low","held",P.crouch),Xe("t-fire","off",P.energy<N.gun.energy),Xe("t-fire","now",P.cells>=N.cannon.full),fe("t-net-text").textContent=h.orb?"\u653E\u958B\u5C04\u56DE":h.gust?"\u6309\u4F4F":"\u63A5\u62DB",fe("t-shop").hidden=!h.safe}function Be(){let P=h.car;Se("b-hp",P.hp/N.car.hp),Se("b-en",P.energy/100),Se("b-th",P.thrust/N.car.dashCharges),Se("b-he",P.overheated>0?1:P.heat/100),fe("k-dash").classList.toggle("lit",P.charged>0),fe("b-en").classList.toggle("over",P.overload>0),fe("row-he").classList.toggle("hot",P.heat>65||P.overheated>0),fe("left").textContent=h.raid.on?`\u9818\u5730\u5B58\u8457 ${qt.reduce((ge,dt)=>ge+h.store[dt],0)} \u4EFD\u6750\u6599`:h.gateOpen?`\u77F3\u9580\u958B\u4E86\uFF0C\u8DDF\u8457\u71C8\u7C60\u8D70\uFF0C${xt()} \u516C\u5C3A`:h.modules.has("core")?`\u5230\u77F3\u9580\u524D\u6253\u6557\u5927\u5DEB\u5E2B\uFF0C${xt()} \u516C\u5C3A`:h.branches>=hr?"\u76EE\u6A19\uFF1A\u56DE\u9818\u5730\u505A\u7834\u5492\u6838\u5FC3":`\u76EE\u6A19\uFF1A\u7834\u5492\u6838\u5FC3\uFF0C\u5206\u652F ${h.branches}\uFF0F${hr}`,be(),Oe(),fe("k-e").hidden=!h.safe,fe("k-dash").classList.toggle("off",P.thrust<1),fe("k-net").classList.toggle("off",P.overheated>0||h.slots<=0&&!h.orb),fe("hide").textContent=h.raid.state==="omen"&&h.safe?"\u4ED6\u5011\u5FEB\u5230\u4E86\u3002\u6309 E \u9084\u80FD\u7528\u5DE5\u4F5C\u53F0\uFF0C\u82B1\u6389\u7684\u6750\u6599\u5C31\u6436\u4E0D\u8D70":h.raid.state==="fight"&&h.inHome?"\u9818\u5730\u6B63\u88AB\u653B\u64CA\uFF0C\u85CF\u4E0D\u4F4F\u4F60\uFF0C\u4E5F\u4E0D\u80FD\u4FEE\u8ECA":"",fe("hide").textContent=n(fe("hide").textContent),fe("hide").hidden=!fe("hide").textContent,s&&Je();let H=0,me=h.orbAim(),le=h.threat(),Xe=fe("warn"),bt="#ffd24a",_t=(ge,dt,rn,dn=!1)=>{Xe.hidden=!1,Xe.classList.toggle("now",dn),Xe.style.setProperty("--c",rn),fe("warn-sign").textContent=ge,fe("warn-text").textContent=n(dt),fe("warn-text").hidden=!dt,Xe.classList.toggle("busy",h.slots<=0&&!me&&!h.gust||P.overheated>0)},Ht=(ge,dt)=>wh.includes(ge)?"":dt;if(me){let ge=me.grade==="perfect";ge&&!ae&&dd(),ae=ge,_t("\u8F49",ot.learned?"":ge?"\u73FE\u5728\u653E\u958B":"\u7E5E\u5230\u91D1\u8272\u518D\u653E\u958B",ge?bt:"#ff8a3c",ge)}else if(h.gust)ae=!1,H=h.gust.held/h.windHold,_t("\u98A8",Ht("wind","\u7E7C\u7E8C\u6309\u4F4F"),"#35d67a",!0);else if(le){let ge=Jt[le.el];le.el==="stone"&&le.near&&!Pe&&dd(),Pe=le.el==="stone"&&le.near,ae=!1,h.slots<=0||P.overheated>0?_t(ge.sign,"",aa(ge.color)):le.near&&!P.net?_t(ge.sign,Ht(le.el,le.el==="fire"||le.el==="wind"?"\u73FE\u5728\u6309\u4F4F\u53F3\u9375":"\u73FE\u5728\u6309\u53F3\u9375"),bt,!0):_t(ge.sign,Ht(le.el,ge.tip),aa(ge.color))}else Xe.hidden=!0,ae=!1;fe("warn-bar").style.transform=`scaleX(${Math.min(1,H)})`;{let ge=!Xe.hidden&&!!fe("warn-text").textContent;fe("say").classList.toggle("wait",ge),ge&&re()}fe("acts").classList.toggle("known",!!ot.learned),ve();for(let ge of h.mages){let dt=Vt.get(ge.id),rn=Math.hypot(ge.x-P.x,ge.z-P.z),dn=ge.state!=="dead"&&ge.state!=="hidden"&&rn<60&&(h.spots(ge.x,ge.z)||ge.point||ge.raid&&rn<46||h.senses(ge))?p.project(ge.x,We(ge.x,ge.z)+4.5,ge.z):null;if(!dn){dt&&(dt.hidden=!0);continue}dt||(dt=document.createElement("div"),dt.innerHTML='<span></span><i><u></u></i><em></em><i class="cast"><u></u></i>',dt.style.setProperty("--c",aa(Jt[ge.el].color)),dt.children[0].textContent=Jt[ge.el].sign,Vt.set(ge.id,dt),fe("tags").append(dt)),dt.hidden=!1,dt.style.transform=`translate(${dn.x}px,${dn.y>0&&Math.abs(dn.x-t.clientWidth/2)<220?Math.max(s?64:118,dn.y):dn.y}px) translate(-50%,-100%)`,dt.querySelector("u").style.transform=`scaleX(${ge.hp/(ge.raid?.full??(ge.level>1?N.shield.hp:N.mage.hp))})`;let Kn=ge.raid?.sack.length?`\u625B\u8457 ${ge.raid.sack.length} \u4EFD`:ge.raid?.grab?`\u642C ${Math.round(ge.raid.grab/N.raid.grab*100)}%`:ge.state!=="alert"&&ge.state!=="stun"&&ge.sense>.02?`\u5BDF\u89BA ${Math.round(ge.sense*100)}%`:"";dt.children[2].textContent=Kn;{let oa=dt.children[3],Bo=ge.state==="alert"&&ge.cast>0;if(oa.hidden=!Bo,Bo){let Go=N.spells[ge.el].windup;oa.children[0].style.transform=`scaleX(${Math.min(1,ge.cast/Go)})`,oa.classList.toggle("now",ge.el==="bolt"&&ge.cast>Go-.5)}}}for(let[ge,dt]of Vt)h.mages.some(rn=>rn.id===ge)||(dt.remove(),Vt.delete(ge));for(let ge of h.world.pickups){let dt=E.get(ge),rn=!ge.taken&&Math.hypot(ge.x-P.x,ge.z-P.z)<17,dn=rn?p.project(ge.x,We(ge.x,ge.z)+2.6,ge.z):null;if(!dn){dt&&(dt.remove(),E.delete(ge));continue}dt||(dt=document.createElement("p"),dt.style.color=ge.kind==="repair"?"#ff9a7a":ge.kind==="cell"?"#9ff4ff":aa(Ti(ge.kind)),E.set(ge,dt),fe("tags").append(dt)),dt.textContent=ge.kind==="repair"?P.hp>=N.car.hp?"\u4FEE\u7406\u5305\uFF0C\u8ECA\u9AD4\u5DF2\u6EFF":"\u4FEE\u7406\u5305":ge.kind==="cell"?P.energy>=N.energy.max?"\u96FB\u6C60\uFF0C\u80FD\u91CF\u5DF2\u6EFF":"\u96FB\u6C60":`${Wi[ge.kind]} ${ge.n??1}`,dt.style.transform=`translate(${dn.x}px,${dn.y}px) translate(-50%,-100%)`}for(let[ge,dt]of E)h.world.pickups.includes(ge)||(dt.remove(),E.delete(ge));{let ge=Td(h);Ad(ut,nt.width,h,p.yaw,ge,s),fe("goal").textContent=ge?.text??"",ge&&(fe("goal").style.color=ge.color==="#ff5a32"?"#ff8a66":ge.color)}fe("cross").classList.toggle("off",!h.inArc(P.aim)&&!P.net&&!h.orb);{let ge=p.cursor;s&&(ge=b&&p.project(b.x,We(b.x,b.z)+1.8,b.z)),fe("cross").hidden=!ge,ge&&(fe("cross").style.transform=`translate(${ge.x}px,${ge.y}px)`)}}let vt=performance.now(),sn=0,Xn=!1,ko=()=>{if(performance.now()<xe)return .3;let P=h.car,H=h.stats;ot.done??=[];for(let[le,Xe]of[["stone",H.smash],["wind",H.wind]])Xe>0&&!ot.done.includes(le)&&(ot.done.push(le),ii());if(!ot.learned&&h.orb)return .55;if(s&&h.orb)return .75;let me=h.threat();return!me?.near||P.net||h.slots<=0||P.overheated>0?1:me.el==="fire"&&!ot.learned?.12:(me.el==="stone"||me.el==="wind")&&!ot.done.includes(me.el)?.2:1};function cr(P,H,me=P){let le=performance.now();if(x==="play"||H){let rn=H??Gt(P);for(sn+=P*(H?1:ko());sn>=1/60;sn-=1/60)h.step(1/60,rn),rn.dash=!1}let Xe=performance.now(),bt=h.events;h.events=[],p.play(bt,h),u_&&(p.shake=0),p.draw(h,P);let _t=performance.now();bh(bt),(x==="play"||bt.length)&&Y.step(bt,x==="play"?P:0,x==="play"?me:0),oe(bt),x!=="title"&&Be();let Ht=h.car,ge=x==="play"?1:0,dt=h.hunter.here?Math.max(0,1-Math.hypot(h.hunter.x-Ht.x,h.hunter.z-Ht.z)/45):0;if(ge&&dt>0&&(De-=P)<=0&&(De=1.15-dt*.65,om()),sa("dread",ge*h.hunter.dread*1.6),sa("wind",.05+.12*h.hunter.dread),sa("engine",ge*(.12+Math.hypot(Ht.vx,Ht.vz)*.029)),sa("net",ge*(Ht.net?.25+Ht.heat*.004:0)),sa("storm",ge*(h.shots.some(rn=>rn.kind==="wind")?.5:0)),D.on){let rn=p.renderer.info,dn=performance.memory?.usedJSHeapSize??0;D.work({sim:Xe-le,draw:_t-Xe,ui:performance.now()-_t,programs:rn.programs?.length??0,textures:rn.memory.textures,models:rn.memory.geometries,heap:dn,evs:bt,quality:$}),$=!1}}function Oo(P){if(requestAnimationFrame(Oo),Xn)return;let H=(P-vt)/1e3;vt=P,cr(Math.min(.05,H),void 0,H),D.frame(H*1e3,x==="play",()=>`${p.real?"\u5BEB\u5BE6\u7248":"\u50CF\u7D20\u7248"}\uFF0C\u756B\u8CEA${ot.quality===void 0?"\u81EA\u52D5\uFF0C\u73FE\u5728\u662F":"\u56FA\u5B9A"}${gm[A()].name}\uFF0C${p.renderer.domElement.width}\xD7${p.renderer.domElement.height}\uFF0C${te}`),x==="play"&&ot.quality===void 0&&H<.5&&X.push(H*1e3)!==null&&S()}addEventListener("resize",()=>{let P=i;r(),i!==P&&(m.reset(),G()),S()}),S(),Y.start(h,pe()),fe("load").hidden=!0,J("title"),s||fe("go").focus(),Object.assign(window,{__game:{get sim(){return h},get view(){return p},setStyle:y,tick:cr,show:J,log:Y,pad:m,get touch(){return s},get turned(){return e},get tall(){return i},stop(){Xn=!0},idle:Ih,dirX:st,dirZ:rt,RADIUS:$e}}),requestAnimationFrame(P=>{vt=P,Oo(P)})}requestAnimationFrame(()=>setTimeout(()=>{try{d_()}catch(s){fe("load").textContent="\u9019\u500B\u700F\u89BD\u5668\u6253\u4E0D\u958B 3D \u756B\u9762\uFF0C\u8ACB\u63DB\u6700\u65B0\u7248 Chrome \u6216 Safari\uFF0C\u4E26\u78BA\u8A8D\u6709\u958B\u555F\u786C\u9AD4\u52A0\u901F\u3002",console.error(s)}},30));
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
