var{abs:$t,hypot:dr,sin:Li,cos:hr,max:as,min:yi,PI:Gf}=Math,vi=(n,e,t)=>yi(t,as(e,n)),si=Gf/180,kf=()=>({x:0,z:0}),zf=(n,e)=>({x:n?2:-2,y:0,z:e,vy:0,dir:0,g:!0,speed:0,grace:.1,dash:0,cd:0,step:-1,glide:!1,slide:!1,arrived:!1,vent:-1}),Vf=n=>n.x+7*n.y,ku=(n,e)=>n.some(t=>Vf(t)===Vf(e)),ka=(n,e,t)=>$t(n%t-e%t)+$t(Math.floor(n/t)-Math.floor(e/t));function Wf(n,e){let t;for(let i=0;i<1<<e;i++){let s=n.slice(),r=[];for(let o=0;o<s.length;o++)if(o<e?i&1<<o:s[o-e]){r.push(o);for(let a=0;a<s.length;a++)ka(o,a,e)<=1&&(s[a]^=1)}!s.some(Boolean)&&(!t||r.length<t.length)&&(t=r)}return t}function Hf(n){return{v:n.value.slice(0,n.nodes.length),boxes:n.blocks.map(e=>({...e})),towers:[Array.from({length:n.count},(e,t)=>n.count-t),[],[]],last:-1,prev:-1,hold:0,progress:0,lock:n.kind===1?.9+n.count*.87:0,log:[],rev:0}}var zu=n=>{let e=n.b.progress,t=[[0,2,3,1,5][e],[2,3,5,4,0][e]];return n.n>=12&&n.n<24?t.reverse():t},Vu=(n,e)=>{let t=0;for(;t<e.nodes.length-1&&n.v[t]===e.goal[t];)t++;return t},yo=(n,e)=>n.b.last===e?0:((n.time*(e===0?72:-61)*(1+.16*Math.floor(n.n/12))+e*80+n.b.progress*37)%360+360)%360,vo=(n,e)=>yi(yo(n,e),360-yo(n,e))<37-Math.floor(n.n/12)*5,xo=(n,e)=>{let t=e.count-n.lock/.87;return t>=0&&t<e.count&&t%1<.79?e.goal[Math.floor(t)]:-1},Oa=(n,e,t)=>e.v.slice(t*n.cols,(t+1)*n.cols).reduce((i,s,r)=>i+s*n.goal[t*n.cols+r],0),_o=n=>({x:(n.x-3)*1.83,z:(n.y-3)*1.83});function Va(n,e,t){return e.kind===5?_o(n.boxes[t]):e.nodes[t]}function bo(n,e,t){let i=e.kind===5?2.08:e.kind===6?2.15:1.64,s=-1;if(!n.g)return s;for(let r=0;r<e.nodes.length;r++){let o=Va(t,e,r),a=dr(n.x-o.x,n.z-o.z);a<i&&(i=a,s=r)}return s}var za=class{constructor(e,t=0,i=0,s=()=>{}){this.data=e,this.save=s;for(let[r,o]of e.courts.entries()){if(r===36)break;o.traps=[],e.parts.forEach((a,l)=>{if(a.parent!==o.root||!/^(Flail|Sweeper|Teeth |Tripwire)/.test(a.name))return;let c=a.name==="Teeth 3"?o.traps.length:Math.round((a.p.z-11.5)/5);o.traps.push({id:l,i:c,name:a.name,...a.p})})}this.enter(Math.floor(t/2),t%2===1,i)}enter(e,t=!1,i=this.s?.elapsed||0){let s=this.data.courts[e];this.s={n:e,cross:t,time:0,elapsed:i,gate:0,done:!1,drop:[],b:e===36||t?null:Hf(s.board),ps:[0,1].map(r=>zf(r,t?6:-5.35)),message:"",notice:0},t&&this.s.ps.forEach((r,o)=>r.x=o?1.12:-1.12),this.save(this.s)}get c(){return this.data.courts[this.s.n]}get d(){return this.c.board}say(e){this.s.message=e,this.s.notice=2}reset(){this.s.b&&(this.s.b=Hf(this.d),this.s.time=0,this.say("Puzzle reset"))}solve(){let e=this.s;e.cross=!0,e.unlocked=e.elapsed,e.finish=e.b,e.b=null,e.notice=0,this.save(e)}use(e,t){let{s:i,d:s}=this,r=i.b;if(!r||r.lock>0)return;if(t<0||t>=s.nodes.length){s.kind===4&&this.say("Stand on a disc, then use it");return}let{v:o,towers:a,boxes:l}=r,{count:c,goal:u,cols:d}=s,h=o.length;if(!(s.kind===4&&r.tap===t&&r.by!==e&&i.time-r.when<.18))switch(r.rev++,i.notice=0,r.tap=t,r.by=e,r.when=i.time,s.kind){case 1:if(r.progress%2!==e)return this.say("Your partner plays next");if(t!==u[r.progress])return r.progress=0,r.lock=.9+c*.87,this.say("Watch again");++r.progress===c&&this.solve();break;case 2:t<h-1&&(o[t]=(o[t]+1)%4),Vu(r,s)===h-1&&this.solve();break;case 3:if(e!==Math.floor(t/d))return this.say("Use the weights on your own row");o[t]^=1,Oa(s,r,0)===s.red&&Oa(s,r,1)===s.blue&&this.solve();break;case 4:for(let p=0;p<h;p++)ka(t,p,d)<=1&&(o[p]^=1);o.every(p=>!p)&&this.solve();break;case 5:{let p=_o(l[t]),g=p.x-i.ps[e].x,y=p.z-i.ps[e].z;if(dr(g,y)<.3)return this.say("Stand beside the crate");let m={...l[t]};if($t(g)>$t(y)?m.x+=Math.sign(g):m.y+=Math.sign(y),yi(m.x,m.y)<0||as(m.x,m.y)>6||ku(l,m)||ku(s.walls,m))return this.say("Blocked. Push from another side");l[t]=m,l.every(f=>ku(s.docks,f))&&this.solve();break}case 6:if(e!==t||t===r.last)return;if(!vo(i,t))return this.say("Time it with the green arc");if(r.last<0){r.last=t,r.hold=5.4-.46*Math.floor(i.n/12);return}r.last=-1,++r.progress===c&&this.solve();break;case 7:if(o[t]||t===r.last)return;r.last<0?r.last=t:u[t]===u[r.last]?(o[t]=o[r.last]=1,r.last=-1,o.every(Boolean)&&this.solve()):(r.prev=t,r.lock=1.17);break;case 8:o[t]=(o[t]+1)%4,o[(t+1)%h]=(o[(t+1)%h]+3)%4,o.every(p=>!p)&&this.solve();break;case 9:if(r.last===-1){a[t].length&&(r.last=t);return}if(a[t].at(-1)<a[r.last].at(-1))return this.say("Only smaller rings go on top");a[t].push(a[r.last].pop()),r.last=-1,a[2].length===c&&this.solve();break;case 10:if(t===r.last){o[t]=0,r.progress--,r.last=r.progress?o.indexOf(r.progress):-1;return}if(o[t]||(r.progress?ka(t,r.last,4)!==1:t!==u[0]))return this.say("Choose an adjacent unlit tile");if(t===u[1]&&r.progress<h-1)return this.say("Leave the end tile for last");o[t]=++r.progress,r.last=t,r.progress===h&&this.solve();break;case 11:{if(t<c){o[t]=o[t]%4+1;return}let p=o.slice(0,c),g=p.filter((m,f)=>u[f]===m).length,y=0;for(let m=1;m<=4;m++)y+=yi(p.filter(f=>f===m).length,u.slice(0,c).filter(f=>f===m).length);r.log.unshift(p.join("")+"   "+g+" exact   "+(y-g)+" misplaced"),r.log.length=yi(5,r.log.length),g===c&&this.solve()}}}board(e,t){let{s:i,d:s}=this,r=i.b,o=i.ps.map(a=>bo(a,s,r));if(r.lock>0&&(r.lock=as(0,r.lock-e),r.lock||(r.last=r.prev=-1)),s.kind===0){let[a,l]=zu(i);r.hold=o[0]===a&&o[1]===l?r.hold+e:0,r.hold>=1.2&&(r.hold=0,r.rev++,++r.progress===s.count&&this.solve())}else s.kind===6&&r.last>=0&&(r.hold-=e)<=0&&(r.last=-1,this.say("Try the next revolution"));for(let a=0;a<2&&i.b;a++)t[a].u&&this.use(a,o[a])}get tier(){return Math.floor(this.s.n/12)}step(e,t=this.s.time,i=this.s.n){let s=this.data.courts[i].steps[e],{x:r,y:o,z:a}=this.data.parts[s.id].p,l=Math.floor(i/12),c={x:r,y:o,z:a};if(s.mode===2&&(c.x=Li(t*1.23*(1+l*.15)+e*1.41)*(2.18+l*.68)),s.mode===3&&(c.y=4.5*(1+vi(-1.5*hr(t*.79),-1,1))),s.mode===1&&i===this.s.n&&this.s.drop[e]!=null){let u=t-this.s.drop[e]-.93+l*.14;u<2.18&&(c.y-=u<0?.046*Li(t*43):u<1.58?yi(8,14*u*u):4+4*hr((u-1.58)*Gf/.6)),u>=0&&u<2.18&&(c.falling=!0)}return c}trap(e,t=this.s.time,i=this.s.n){let s=t*(1+.15*Math.floor(i/12)),r=e.i;return e.name==="Flail"?{tilt:41*si*Li((s+r*1.51)*1.85)}:e.name==="Sweeper"?{yaw:(s+r*1.6)*79*si}:e.name==="Tripwire"?{hidden:Li((s+r*1.2)*2.44)<=-.23}:{dy:(vi(3*Li((s+r*1.52)*2),-1,1)-1)*.69}}struck(e){for(let t of this.c.traps){let{hidden:i,tilt:s,yaw:r=0,dy:o=0}=this.trap(t),a=e.x-t.x,l=e.y-t.y-o,c=e.z-t.z;if(!i){if(s!=null){if(dr(a-Li(s)*8.45,l+.86+hr(s)*8.45,c)<1.4)return!0}else if(t.name.startsWith("Teeth")){if($t(c)<.71&&$t(a)<(t.name==="Teeth 3"?1.55:2.29)&&l<.91&&l>-.52)return!0}else if($t(Li(r)*a+hr(r)*c)<.31&&$t(hr(r)*a-Li(r)*c)<3.91&&l<.15&&l>-1.6)return!0}}return!1}recall(e){let t=this.s,i=t.ps[e].arrived,s=t.ps[e]=zf(e,i?44:t.cross?6.4:-5.35);!i&&t.cross&&(s.x=e?1.12:-1.12),i&&(s.y=this.c.rise,s.arrived=!0),s.back=.75}move(e,t,i){let{s,c:r}=this,o=s.ps[e],{x:a,z:l,j:c,h:u,q:d,d:h,walk:p}=t;if(d)return this.recall(e);if(o.back>0&&(o.back-=i),o.step>=0&&s.cross){let R=this.step(o.step),I=this.step(o.step,s.time-i);[2,3].includes(r.steps[o.step].mode)&&(o.x+=R.x-I.x,o.y+=R.y-I.y)}o.grace=o.g?.105:as(0,o.grace-i),c&&(o.buf=.14),o.buf>0&&o.grace>0&&(o.vy=9,o.g=!1,o.buf=o.grace=0,o.step=-1),o.buf=as(0,(o.buf||0)-i),o.cd=as(0,o.cd-i),o.dash=as(0,o.dash-i),dr(a,l)>.08&&!o.dash&&(o.dir=Math.atan2(a,l)),h&&!o.cd&&(o.dash=.235,o.cd=.62),o.glide=!!(u&&!o.g&&o.vy<=0&&!o.dash),o.slide=s.cross&&o.step>=0&&r.steps[o.step].mode===5;let g=p?2.2:o.glide?8.5:7.55,y=a*g,m=l*g;o.slide&&(y=a*5,m=11.6),o.dash&&(y=Li(o.dir)*20,m=hr(o.dir)*20),o.speed=dr(y,m),o.x+=y*i,o.z+=m*i,s.n===36&&!s.done&&((s.gate<1||$t(o.x)>5.25)&&(o.z=yi(o.z,8.1)),o.z=yi(o.z,18));let f=o.y;o.vy=o.glide?-2.4:as(-36,o.vy-(o.dash?7:25)*i),o.y+=o.vy*i;let S=-100,M=-1;function b(R,I=-1){o.vy<=0&&R>S&&f>=R-.21&&o.y<=R+(o.slide?.34:.025)&&(S=R,M=I)}if($t(o.x)<=9.12&&$t(o.z)<=9.12&&b(0),s.n===36&&$t(o.x)<=6&&o.z>9&&b(0),s.cross&&($t(o.x)<=9.1&&$t(o.z-48)<=9.1&&b(r.rise),r.steps.forEach((R,I)=>{let D=this.step(I),E=R.mode===5,v=s.n%12===3?30:17;D.falling||$t(D.x-o.x)>R.w/2+.13||$t(D.z-o.z)>(E?v:R.d)/2+.12||b(E?D.y-(o.z-D.z)*(v===30?6:4)/v:D.y,I)})),o.g=S>-99,o.step=M,o.g&&(o.y=S,o.vy=0,o.glide=!1,M>=0)){let R=r.steps[M];R.mode===1&&(s.drop[M]==null||s.time-s.drop[M]>3.1-.14*this.tier)&&(s.drop[M]=s.time),R.mode===4&&M!==o.vent&&o.z>=this.step(M).z-.2&&(o.vent=M,o.vy=s.n%12===5?13.75:15.5,o.g=!1,o.step=-1,o.grace=o.buf=0)}o.z<7&&(o.vent=-1),s.cross?o.arrived?($t(o.z-48)>9.45||$t(o.x)>9.45||o.y<r.rise-3)&&this.recall(e):o.y<yi(0,r.rise)-4.2||$t(o.x)>10||o.z<-9.42||o.z>57.5||this.struck(o)?this.recall(e):o.g&&o.z>=39.1&&$t(o.x)<9&&$t(o.y-r.rise)<.21&&(o.arrived=!0):(o.y<-3.5||$t(o.x)>9.5||o.z<-9.45||o.z>9.45&&s.n!==36)&&this.recall(e)}tick(e,t=[kf(),kf()]){let i=this.s;if(!i.done){i.time+=e,i.elapsed+=e,i.notice-=e,i.finish&&i.elapsed-i.unlocked>1.15&&delete i.finish;for(let s=0;s<2;s++)this.move(s,t[s],e);i.n===36?((i.gate||i.ps.every((s,r)=>dr(s.x-(r?3:-3),s.z-2,s.y)<1.56))&&(i.gate=yi(1,i.gate+e*.44)),i.gate===1&&i.ps.every(s=>s.z>10.4&&$t(s.x)<6&&s.y>-.2)&&(i.done=!0)):i.cross?i.ps.every(s=>s.arrived)&&this.enter(i.n+1):this.board(e,t)}}hint(){let{s:e,d:t}=this,i=e.b;if(e.done)return"Both travelers crossed in "+Math.floor(e.elapsed/60)+"m "+Math.floor(e.elapsed%60)+"s";if(e.notice>0)return e.message;if(e.n===36)return e.gate?"Walk through the Sun Gate together":"Stand on the two matching seals";if(e.cross)return e.finish?"Seal released  \xB7  Follow the gold arrows":this.c.hint;switch(t.kind){case 0:return"Hold both matching plates  \xB7  "+i.progress+"/"+t.count+"  \xB7  "+Math.round(i.hold/1.2*100)+"%";case 1:return i.lock>0?"Watch the sequence  \xB7  "+(xo(i,t)+1||"\u2026"):"Repeat the flashes  \xB7  "+(i.progress%2?"Blue":"Red")+" next  \xB7  "+i.progress+"/"+t.count;case 2:return"Turn the prisms in order to reach the star";case 3:return"Balance your row  \xB7  Red "+Oa(t,i,0)+"/"+t.red+"   Blue "+Oa(t,i,1)+"/"+t.blue;case 4:{let s=i.v.length-i.v.reduce((o,a)=>o+a,0),r=i.tap!=null&&e.time-i.when<1.4?i.v.filter((o,a)=>ka(a,i.tap,t.cols)<=1).length:0;return s+"/"+i.v.length+" lit  \xB7  "+(r?r+" discs flipped  \xB7  Light every sun":"Light every sun  \xB7  Use flips a plus shape")}case 5:return"Push crates onto green rings from the opposite side";case 6:return"Stop both hands in green  \xB7  "+i.progress+"/"+t.count+(i.last>=0?"  \xB7  "+i.hold.toFixed(1)+" s":"");case 7:return"Reveal matching pairs of letters";case 8:return"Point every hand north. Adjacent gears turn backward";case 9:return i.last===-1?"Move the rings to the gold tower. Lift the top ring":"Choose a destination. Small rings go on top";case 10:return"Visit every tile once. Use the tip to undo";case 11:return"Find the code, then use TEST. Digits 1\u20134 can repeat"}}};var _p=0,wh=1,bp=2;var Th=1,Sp=2,Mi=3,Hi=0,In=1,Dn=2,Ki=0,Us=1,Ji=2,Eh=3,Ah=4,Mp=5,ms=100,wp=101,Tp=102,Ep=103,Ap=104,Rp=200,Cp=201,Pp=202,Ip=203,fc=204,pc=205,Dp=206,Lp=207,Up=208,Fp=209,Np=210,Bp=211,Op=212,kp=213,zp=214,Oc=0,kc=1,zc=2,Fs=3,Vc=4,Hc=5,Gc=6,Wc=7,Rh=0,Vp=1,Hp=2,Zi=0,Gp=1,Wp=2,qp=3,Xp=4,Yp=5,$p=6,Kp=7,mh="attached",Jp="detached",Ch=300,Gs=301,Ws=302,qc=303,Xc=304,Jo=306,Pr=1e3,ps=1001,mc=1002,Mn=1003,Zp=1004;var Zo=1005;var zn=1006,Yc=1007;var $n=1008;var hi=1009,Ph=1010,Ih=1011,Vr=1012,$c=1013,Kn=1014,di=1015,Hr=1016,Kc=1017,Jc=1018,Gr=1020,Dh=35902,Lh=35899,Uh=1021,Fh=1022,Hn=1023,Ir=1026,Wr=1027,Nh=1028,Zc=1029,Bh=1030,jc=1031;var Qc=1033,jo=33776,Qo=33777,ea=33778,ta=33779,el=35840,tl=35841,nl=35842,il=35843,sl=36196,rl=37492,ol=37496,al=37808,cl=37809,ll=37810,ul=37811,hl=37812,dl=37813,fl=37814,pl=37815,ml=37816,gl=37817,yl=37818,vl=37819,xl=37820,_l=37821,bl=36492,Sl=36494,Ml=36495,wl=36283,Tl=36284,El=36285,Al=36286;var Co=2300,gc=2301,dc=2302,gh=2400,yh=2401,vh=2402;var jp=3200,Qp=3201;var Oh=0,em=1,ji="",yn="srgb",Ns="srgb-linear",Po="linear",kt="srgb";var Ls=7680;var xh=519,tm=512,nm=513,im=514,kh=515,sm=516,rm=517,om=518,am=519,yc=35044,zh=35048;var Vh="300 es",ci=2e3,Io=2001;var Gi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},_n=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Hu=Math.PI/180,vc=180/Math.PI;function zi(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(_n[n&255]+_n[n>>8&255]+_n[n>>16&255]+_n[n>>24&255]+"-"+_n[e&255]+_n[e>>8&255]+"-"+_n[e>>16&15|64]+_n[e>>24&255]+"-"+_n[t&63|128]+_n[t>>8&255]+"-"+_n[t>>16&255]+_n[t>>24&255]+_n[i&255]+_n[i>>8&255]+_n[i>>16&255]+_n[i>>24&255]).toLowerCase()}function Lt(n,e,t){return Math.max(e,Math.min(t,n))}function nv(n,e){return(n%e+e)%e}function Gu(n,e,t){return(1-t)*n+t*e}function _i(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function zt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var xt=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Lt(this.x,e.x,t.x),this.y=Lt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Lt(this.x,e,t),this.y=Lt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Lt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Lt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Wi=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let l=i[s+0],c=i[s+1],u=i[s+2],d=i[s+3],h=r[o+0],p=r[o+1],g=r[o+2],y=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d;return}if(a===1){e[t+0]=h,e[t+1]=p,e[t+2]=g,e[t+3]=y;return}if(d!==y||l!==h||c!==p||u!==g){let m=1-a,f=l*h+c*p+u*g+d*y,S=f>=0?1:-1,M=1-f*f;if(M>Number.EPSILON){let R=Math.sqrt(M),I=Math.atan2(R,f*S);m=Math.sin(m*I)/R,a=Math.sin(a*I)/R}let b=a*S;if(l=l*m+h*b,c=c*m+p*b,u=u*m+g*b,d=d*m+y*b,m===1-a){let R=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=R,c*=R,u*=R,d*=R}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],u=i[s+3],d=r[o],h=r[o+1],p=r[o+2],g=r[o+3];return e[t]=a*g+u*d+l*p-c*h,e[t+1]=l*g+u*h+c*d-a*p,e[t+2]=c*g+u*p+a*h-l*d,e[t+3]=u*g-a*d-l*h-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(s/2),d=a(r/2),h=l(i/2),p=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=h*u*d+c*p*g,this._y=c*p*d-h*u*g,this._z=c*u*g+h*p*d,this._w=c*u*d-h*p*g;break;case"YXZ":this._x=h*u*d+c*p*g,this._y=c*p*d-h*u*g,this._z=c*u*g-h*p*d,this._w=c*u*d+h*p*g;break;case"ZXY":this._x=h*u*d-c*p*g,this._y=c*p*d+h*u*g,this._z=c*u*g+h*p*d,this._w=c*u*d-h*p*g;break;case"ZYX":this._x=h*u*d-c*p*g,this._y=c*p*d+h*u*g,this._z=c*u*g-h*p*d,this._w=c*u*d+h*p*g;break;case"YZX":this._x=h*u*d+c*p*g,this._y=c*p*d+h*u*g,this._z=c*u*g-h*p*d,this._w=c*u*d-h*p*g;break;case"XZY":this._x=h*u*d-c*p*g,this._y=c*p*d-h*u*g,this._z=c*u*g+h*p*d,this._w=c*u*d+h*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],d=t[10],h=i+a+d;if(h>0){let p=.5/Math.sqrt(h+1);this._w=.25/p,this._x=(u-l)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(i>a&&i>d){let p=2*Math.sqrt(1+i-a-d);this._w=(u-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(a>d){let p=2*Math.sqrt(1+a-i-d);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+u)/p}else{let p=2*Math.sqrt(1+d-i-a);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Lt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-i*c,this._z=r*u+o*c+i*l-s*a,this._w=o*u-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+i*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let p=1-t;return this._w=p*o+t*this._w,this._x=p*i+t*this._x,this._y=p*s+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,a),d=Math.sin((1-t)*u)/c,h=Math.sin(t*u)/c;return this._w=o*d+this._w*h,this._x=i*d+this._x*h,this._y=s*d+this._y*h,this._z=r*d+this._z*h,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},he=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(qf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(qf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*i),u=2*(a*t-r*s),d=2*(r*i-o*t);return this.x=t+l*c+o*d-a*u,this.y=i+l*u+a*c-r*d,this.z=s+l*d+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Lt(this.x,e.x,t.x),this.y=Lt(this.y,e.y,t.y),this.z=Lt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Lt(this.x,e,t),this.y=Lt(this.y,e,t),this.z=Lt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Lt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Wu.copy(this).projectOnVector(e),this.sub(Wu)}reflect(e){return this.sub(Wu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Lt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Wu=new he,qf=new Wi,Mt=class n{constructor(e,t,i,s,r,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c)}set(e,t,i,s,r,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=l,u[6]=i,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],u=i[4],d=i[7],h=i[2],p=i[5],g=i[8],y=s[0],m=s[3],f=s[6],S=s[1],M=s[4],b=s[7],R=s[2],I=s[5],D=s[8];return r[0]=o*y+a*S+l*R,r[3]=o*m+a*M+l*I,r[6]=o*f+a*b+l*D,r[1]=c*y+u*S+d*R,r[4]=c*m+u*M+d*I,r[7]=c*f+u*b+d*D,r[2]=h*y+p*S+g*R,r[5]=h*m+p*M+g*I,r[8]=h*f+p*b+g*D,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-i*r*u+i*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],d=u*o-a*c,h=a*l-u*r,p=c*r-o*l,g=t*d+i*h+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return e[0]=d*y,e[1]=(s*c-u*i)*y,e[2]=(a*i-s*o)*y,e[3]=h*y,e[4]=(u*t-s*l)*y,e[5]=(s*r-a*t)*y,e[6]=p*y,e[7]=(i*l-c*t)*y,e[8]=(o*t-i*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(qu.makeScale(e,t)),this}rotate(e){return this.premultiply(qu.makeRotation(-e)),this}translate(e,t){return this.premultiply(qu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},qu=new Mt;function Hh(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Do(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function cm(){let n=Do("canvas");return n.style.display="block",n}var Xf={};function Dr(n){n in Xf||(Xf[n]=!0,console.warn(n))}function lm(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var Yf=new Mt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),$f=new Mt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function iv(){let n={enabled:!0,workingColorSpace:Ns,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===kt&&(s.r=Vi(s.r),s.g=Vi(s.g),s.b=Vi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===kt&&(s.r=Cr(s.r),s.g=Cr(s.g),s.b=Cr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ji?Po:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Dr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Dr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Ns]:{primaries:e,whitePoint:i,transfer:Po,toXYZ:Yf,fromXYZ:$f,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:yn},outputColorSpaceConfig:{drawingBufferColorSpace:yn}},[yn]:{primaries:e,whitePoint:i,transfer:kt,toXYZ:Yf,fromXYZ:$f,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:yn}}}),n}var Nt=iv();function Vi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Cr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var fr,xc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{fr===void 0&&(fr=Do("canvas")),fr.width=e.width,fr.height=e.height;let s=fr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=fr}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Do("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Vi(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Vi(t[i]/255)*255):t[i]=Vi(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},sv=0,Lr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:sv++}),this.uuid=zi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Xu(s[o].image)):r.push(Xu(s[o]))}else r=Xu(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Xu(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?xc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var rv=0,Yu=new he,Pn=class n extends Gi{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=ps,s=ps,r=zn,o=$n,a=Hn,l=hi,c=n.DEFAULT_ANISOTROPY,u=ji){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:rv++}),this.uuid=zi(),this.name="",this.source=new Lr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new xt(0,0),this.repeat=new xt(1,1),this.center=new xt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Mt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Yu).x}get height(){return this.source.getSize(Yu).y}get depth(){return this.source.getSize(Yu).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ch)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Pr:e.x=e.x-Math.floor(e.x);break;case ps:e.x=e.x<0?0:1;break;case mc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Pr:e.y=e.y-Math.floor(e.y);break;case ps:e.y=e.y<0?0:1;break;case mc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Pn.DEFAULT_IMAGE=null;Pn.DEFAULT_MAPPING=Ch;Pn.DEFAULT_ANISOTROPY=1;var Wt=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],u=l[4],d=l[8],h=l[1],p=l[5],g=l[9],y=l[2],m=l[6],f=l[10];if(Math.abs(u-h)<.01&&Math.abs(d-y)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+y)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(c+1)/2,b=(p+1)/2,R=(f+1)/2,I=(u+h)/4,D=(d+y)/4,E=(g+m)/4;return M>b&&M>R?M<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(M),s=I/i,r=D/i):b>R?b<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),i=I/s,r=E/s):R<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),i=D/r,s=E/r),this.set(i,s,r,t),this}let S=Math.sqrt((m-g)*(m-g)+(d-y)*(d-y)+(h-u)*(h-u));return Math.abs(S)<.001&&(S=1),this.x=(m-g)/S,this.y=(d-y)/S,this.z=(h-u)/S,this.w=Math.acos((c+p+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Lt(this.x,e.x,t.x),this.y=Lt(this.y,e.y,t.y),this.z=Lt(this.z,e.z,t.z),this.w=Lt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Lt(this.x,e,t),this.y=Lt(this.y,e,t),this.z=Lt(this.z,e,t),this.w=Lt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Lt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},_c=class extends Gi{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:zn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Wt(0,0,e,t),this.scissorTest=!1,this.viewport=new Wt(0,0,e,t);let s={width:e,height:t,depth:i.depth},r=new Pn(s);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let t={minFilter:zn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Lr(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Fn=class extends _c{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Lo=class extends Pn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Mn,this.minFilter=Mn,this.wrapR=ps,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var bc=class extends Pn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Mn,this.minFilter=Mn,this.wrapR=ps,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var qi=class{constructor(e=new he(1/0,1/0,1/0),t=new he(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(ri.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(ri.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=ri.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,ri):ri.fromBufferAttribute(r,o),ri.applyMatrix4(e.matrixWorld),this.expandByPoint(ri);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ha.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ha.copy(i.boundingBox)),Ha.applyMatrix4(e.matrixWorld),this.union(Ha)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ri),ri.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(So),Ga.subVectors(this.max,So),pr.subVectors(e.a,So),mr.subVectors(e.b,So),gr.subVectors(e.c,So),cs.subVectors(mr,pr),ls.subVectors(gr,mr),Cs.subVectors(pr,gr);let t=[0,-cs.z,cs.y,0,-ls.z,ls.y,0,-Cs.z,Cs.y,cs.z,0,-cs.x,ls.z,0,-ls.x,Cs.z,0,-Cs.x,-cs.y,cs.x,0,-ls.y,ls.x,0,-Cs.y,Cs.x,0];return!$u(t,pr,mr,gr,Ga)||(t=[1,0,0,0,1,0,0,0,1],!$u(t,pr,mr,gr,Ga))?!1:(Wa.crossVectors(cs,ls),t=[Wa.x,Wa.y,Wa.z],$u(t,pr,mr,gr,Ga))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ri).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ri).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ui[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ui[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ui[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ui[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ui[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ui[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ui[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ui[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ui),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ui=[new he,new he,new he,new he,new he,new he,new he,new he],ri=new he,Ha=new qi,pr=new he,mr=new he,gr=new he,cs=new he,ls=new he,Cs=new he,So=new he,Ga=new he,Wa=new he,Ps=new he;function $u(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Ps.fromArray(n,r);let a=s.x*Math.abs(Ps.x)+s.y*Math.abs(Ps.y)+s.z*Math.abs(Ps.z),l=e.dot(Ps),c=t.dot(Ps),u=i.dot(Ps);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var ov=new qi,Mo=new he,Ku=new he,Xi=class{constructor(e=new he,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):ov.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Mo.subVectors(e,this.center);let t=Mo.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Mo,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ku.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Mo.copy(e.center).add(Ku)),this.expandByPoint(Mo.copy(e.center).sub(Ku))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Fi=new he,Ju=new he,qa=new he,us=new he,Zu=new he,Xa=new he,ju=new he,Ur=class{constructor(e=new he,t=new he(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Fi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Fi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Fi.copy(this.origin).addScaledVector(this.direction,t),Fi.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Ju.copy(e).add(t).multiplyScalar(.5),qa.copy(t).sub(e).normalize(),us.copy(this.origin).sub(Ju);let r=e.distanceTo(t)*.5,o=-this.direction.dot(qa),a=us.dot(this.direction),l=-us.dot(qa),c=us.lengthSq(),u=Math.abs(1-o*o),d,h,p,g;if(u>0)if(d=o*l-a,h=o*a-l,g=r*u,d>=0)if(h>=-g)if(h<=g){let y=1/u;d*=y,h*=y,p=d*(d+o*h+2*a)+h*(o*d+h+2*l)+c}else h=r,d=Math.max(0,-(o*h+a)),p=-d*d+h*(h+2*l)+c;else h=-r,d=Math.max(0,-(o*h+a)),p=-d*d+h*(h+2*l)+c;else h<=-g?(d=Math.max(0,-(-o*r+a)),h=d>0?-r:Math.min(Math.max(-r,-l),r),p=-d*d+h*(h+2*l)+c):h<=g?(d=0,h=Math.min(Math.max(-r,-l),r),p=h*(h+2*l)+c):(d=Math.max(0,-(o*r+a)),h=d>0?r:Math.min(Math.max(-r,-l),r),p=-d*d+h*(h+2*l)+c);else h=o>0?-r:r,d=Math.max(0,-(o*h+a)),p=-d*d+h*(h+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Ju).addScaledVector(qa,h),p}intersectSphere(e,t){Fi.subVectors(e.center,this.origin);let i=Fi.dot(this.direction),s=Fi.dot(Fi)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(i=(e.min.x-h.x)*c,s=(e.max.x-h.x)*c):(i=(e.max.x-h.x)*c,s=(e.min.x-h.x)*c),u>=0?(r=(e.min.y-h.y)*u,o=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,o=(e.min.y-h.y)*u),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(e.min.z-h.z)*d,l=(e.max.z-h.z)*d):(a=(e.max.z-h.z)*d,l=(e.min.z-h.z)*d),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Fi)!==null}intersectTriangle(e,t,i,s,r){Zu.subVectors(t,e),Xa.subVectors(i,e),ju.crossVectors(Zu,Xa);let o=this.direction.dot(ju),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;us.subVectors(this.origin,e);let l=a*this.direction.dot(Xa.crossVectors(us,Xa));if(l<0)return null;let c=a*this.direction.dot(Zu.cross(us));if(c<0||l+c>o)return null;let u=-a*us.dot(ju);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ut=class n{constructor(e,t,i,s,r,o,a,l,c,u,d,h,p,g,y,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c,u,d,h,p,g,y,m)}set(e,t,i,s,r,o,a,l,c,u,d,h,p,g,y,m){let f=this.elements;return f[0]=e,f[4]=t,f[8]=i,f[12]=s,f[1]=r,f[5]=o,f[9]=a,f[13]=l,f[2]=c,f[6]=u,f[10]=d,f[14]=h,f[3]=p,f[7]=g,f[11]=y,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/yr.setFromMatrixColumn(e,0).length(),r=1/yr.setFromMatrixColumn(e,1).length(),o=1/yr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let h=o*u,p=o*d,g=a*u,y=a*d;t[0]=l*u,t[4]=-l*d,t[8]=c,t[1]=p+g*c,t[5]=h-y*c,t[9]=-a*l,t[2]=y-h*c,t[6]=g+p*c,t[10]=o*l}else if(e.order==="YXZ"){let h=l*u,p=l*d,g=c*u,y=c*d;t[0]=h+y*a,t[4]=g*a-p,t[8]=o*c,t[1]=o*d,t[5]=o*u,t[9]=-a,t[2]=p*a-g,t[6]=y+h*a,t[10]=o*l}else if(e.order==="ZXY"){let h=l*u,p=l*d,g=c*u,y=c*d;t[0]=h-y*a,t[4]=-o*d,t[8]=g+p*a,t[1]=p+g*a,t[5]=o*u,t[9]=y-h*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let h=o*u,p=o*d,g=a*u,y=a*d;t[0]=l*u,t[4]=g*c-p,t[8]=h*c+y,t[1]=l*d,t[5]=y*c+h,t[9]=p*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let h=o*l,p=o*c,g=a*l,y=a*c;t[0]=l*u,t[4]=y-h*d,t[8]=g*d+p,t[1]=d,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=p*d+g,t[10]=h-y*d}else if(e.order==="XZY"){let h=o*l,p=o*c,g=a*l,y=a*c;t[0]=l*u,t[4]=-d,t[8]=c*u,t[1]=h*d+y,t[5]=o*u,t[9]=p*d-g,t[2]=g*d-p,t[6]=a*u,t[10]=y*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(av,e,cv)}lookAt(e,t,i){let s=this.elements;return On.subVectors(e,t),On.lengthSq()===0&&(On.z=1),On.normalize(),hs.crossVectors(i,On),hs.lengthSq()===0&&(Math.abs(i.z)===1?On.x+=1e-4:On.z+=1e-4,On.normalize(),hs.crossVectors(i,On)),hs.normalize(),Ya.crossVectors(On,hs),s[0]=hs.x,s[4]=Ya.x,s[8]=On.x,s[1]=hs.y,s[5]=Ya.y,s[9]=On.y,s[2]=hs.z,s[6]=Ya.z,s[10]=On.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],u=i[1],d=i[5],h=i[9],p=i[13],g=i[2],y=i[6],m=i[10],f=i[14],S=i[3],M=i[7],b=i[11],R=i[15],I=s[0],D=s[4],E=s[8],v=s[12],_=s[1],L=s[5],z=s[9],N=s[13],O=s[2],G=s[6],U=s[10],W=s[14],B=s[3],Y=s[7],Q=s[11],Me=s[15];return r[0]=o*I+a*_+l*O+c*B,r[4]=o*D+a*L+l*G+c*Y,r[8]=o*E+a*z+l*U+c*Q,r[12]=o*v+a*N+l*W+c*Me,r[1]=u*I+d*_+h*O+p*B,r[5]=u*D+d*L+h*G+p*Y,r[9]=u*E+d*z+h*U+p*Q,r[13]=u*v+d*N+h*W+p*Me,r[2]=g*I+y*_+m*O+f*B,r[6]=g*D+y*L+m*G+f*Y,r[10]=g*E+y*z+m*U+f*Q,r[14]=g*v+y*N+m*W+f*Me,r[3]=S*I+M*_+b*O+R*B,r[7]=S*D+M*L+b*G+R*Y,r[11]=S*E+M*z+b*U+R*Q,r[15]=S*v+M*N+b*W+R*Me,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],d=e[6],h=e[10],p=e[14],g=e[3],y=e[7],m=e[11],f=e[15];return g*(+r*l*d-s*c*d-r*a*h+i*c*h+s*a*p-i*l*p)+y*(+t*l*p-t*c*h+r*o*h-s*o*p+s*c*u-r*l*u)+m*(+t*c*d-t*a*p-r*o*d+i*o*p+r*a*u-i*c*u)+f*(-s*a*u-t*l*d+t*a*h+s*o*d-i*o*h+i*l*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],d=e[9],h=e[10],p=e[11],g=e[12],y=e[13],m=e[14],f=e[15],S=d*m*c-y*h*c+y*l*p-a*m*p-d*l*f+a*h*f,M=g*h*c-u*m*c-g*l*p+o*m*p+u*l*f-o*h*f,b=u*y*c-g*d*c+g*a*p-o*y*p-u*a*f+o*d*f,R=g*d*l-u*y*l-g*a*h+o*y*h+u*a*m-o*d*m,I=t*S+i*M+s*b+r*R;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let D=1/I;return e[0]=S*D,e[1]=(y*h*r-d*m*r-y*s*p+i*m*p+d*s*f-i*h*f)*D,e[2]=(a*m*r-y*l*r+y*s*c-i*m*c-a*s*f+i*l*f)*D,e[3]=(d*l*r-a*h*r-d*s*c+i*h*c+a*s*p-i*l*p)*D,e[4]=M*D,e[5]=(u*m*r-g*h*r+g*s*p-t*m*p-u*s*f+t*h*f)*D,e[6]=(g*l*r-o*m*r-g*s*c+t*m*c+o*s*f-t*l*f)*D,e[7]=(o*h*r-u*l*r+u*s*c-t*h*c-o*s*p+t*l*p)*D,e[8]=b*D,e[9]=(g*d*r-u*y*r-g*i*p+t*y*p+u*i*f-t*d*f)*D,e[10]=(o*y*r-g*a*r+g*i*c-t*y*c-o*i*f+t*a*f)*D,e[11]=(u*a*r-o*d*r-u*i*c+t*d*c+o*i*p-t*a*p)*D,e[12]=R*D,e[13]=(u*y*s-g*d*s+g*i*h-t*y*h-u*i*m+t*d*m)*D,e[14]=(g*a*s-o*y*s-g*i*l+t*y*l+o*i*m-t*a*m)*D,e[15]=(o*d*s-u*a*s+u*i*l-t*d*l-o*i*h+t*a*h)*D,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,l=e.z,c=r*o,u=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+i,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,u=o+o,d=a+a,h=r*c,p=r*u,g=r*d,y=o*u,m=o*d,f=a*d,S=l*c,M=l*u,b=l*d,R=i.x,I=i.y,D=i.z;return s[0]=(1-(y+f))*R,s[1]=(p+b)*R,s[2]=(g-M)*R,s[3]=0,s[4]=(p-b)*I,s[5]=(1-(h+f))*I,s[6]=(m+S)*I,s[7]=0,s[8]=(g+M)*D,s[9]=(m-S)*D,s[10]=(1-(h+y))*D,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=yr.set(s[0],s[1],s[2]).length(),o=yr.set(s[4],s[5],s[6]).length(),a=yr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],oi.copy(this);let c=1/r,u=1/o,d=1/a;return oi.elements[0]*=c,oi.elements[1]*=c,oi.elements[2]*=c,oi.elements[4]*=u,oi.elements[5]*=u,oi.elements[6]*=u,oi.elements[8]*=d,oi.elements[9]*=d,oi.elements[10]*=d,t.setFromRotationMatrix(oi),i.x=r,i.y=o,i.z=a,this}makePerspective(e,t,i,s,r,o,a=ci,l=!1){let c=this.elements,u=2*r/(t-e),d=2*r/(i-s),h=(t+e)/(t-e),p=(i+s)/(i-s),g,y;if(l)g=r/(o-r),y=o*r/(o-r);else if(a===ci)g=-(o+r)/(o-r),y=-2*o*r/(o-r);else if(a===Io)g=-o/(o-r),y=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=d,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=ci,l=!1){let c=this.elements,u=2/(t-e),d=2/(i-s),h=-(t+e)/(t-e),p=-(i+s)/(i-s),g,y;if(l)g=1/(o-r),y=o/(o-r);else if(a===ci)g=-2/(o-r),y=-(o+r)/(o-r);else if(a===Io)g=-1/(o-r),y=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=d,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=g,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},yr=new he,oi=new Ut,av=new he(0,0,0),cv=new he(1,1,1),hs=new he,Ya=new he,On=new he,Kf=new Ut,Jf=new Wi,li=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],d=s[2],h=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(Lt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Lt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Lt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Lt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Lt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-Lt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Kf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Kf,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Jf.setFromEuler(this),this.setFromQuaternion(Jf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};li.DEFAULT_ORDER="XYZ";var Uo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},lv=0,Zf=new he,vr=new Wi,Ni=new Ut,$a=new he,wo=new he,uv=new he,hv=new Wi,jf=new he(1,0,0),Qf=new he(0,1,0),ep=new he(0,0,1),tp={type:"added"},dv={type:"removed"},xr={type:"childadded",child:null},Qu={type:"childremoved",child:null},un=class n extends Gi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:lv++}),this.uuid=zi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new he,t=new li,i=new Wi,s=new he(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ut},normalMatrix:{value:new Mt}}),this.matrix=new Ut,this.matrixWorld=new Ut,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Uo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return vr.setFromAxisAngle(e,t),this.quaternion.multiply(vr),this}rotateOnWorldAxis(e,t){return vr.setFromAxisAngle(e,t),this.quaternion.premultiply(vr),this}rotateX(e){return this.rotateOnAxis(jf,e)}rotateY(e){return this.rotateOnAxis(Qf,e)}rotateZ(e){return this.rotateOnAxis(ep,e)}translateOnAxis(e,t){return Zf.copy(e).applyQuaternion(this.quaternion),this.position.add(Zf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(jf,e)}translateY(e){return this.translateOnAxis(Qf,e)}translateZ(e){return this.translateOnAxis(ep,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ni.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?$a.copy(e):$a.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),wo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ni.lookAt(wo,$a,this.up):Ni.lookAt($a,wo,this.up),this.quaternion.setFromRotationMatrix(Ni),s&&(Ni.extractRotation(s.matrixWorld),vr.setFromRotationMatrix(Ni),this.quaternion.premultiply(vr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(tp),xr.child=e,this.dispatchEvent(xr),xr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(dv),Qu.child=e,this.dispatchEvent(Qu),Qu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ni.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ni.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ni),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(tp),xr.child=e,this.dispatchEvent(xr),xr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wo,e,uv),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wo,hv,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),d=o(e.shapes),h=o(e.skeletons),p=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),d.length>0&&(i.shapes=d),h.length>0&&(i.skeletons=h),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};un.DEFAULT_UP=new he(0,1,0);un.DEFAULT_MATRIX_AUTO_UPDATE=!0;un.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ai=new he,Bi=new he,eh=new he,Oi=new he,_r=new he,br=new he,np=new he,th=new he,nh=new he,ih=new he,sh=new Wt,rh=new Wt,oh=new Wt,ki=class n{constructor(e=new he,t=new he,i=new he){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),ai.subVectors(e,t),s.cross(ai);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){ai.subVectors(s,t),Bi.subVectors(i,t),eh.subVectors(e,t);let o=ai.dot(ai),a=ai.dot(Bi),l=ai.dot(eh),c=Bi.dot(Bi),u=Bi.dot(eh),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;let h=1/d,p=(c*l-a*u)*h,g=(o*u-a*l)*h;return r.set(1-p-g,g,p)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Oi)===null?!1:Oi.x>=0&&Oi.y>=0&&Oi.x+Oi.y<=1}static getInterpolation(e,t,i,s,r,o,a,l){return this.getBarycoord(e,t,i,s,Oi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Oi.x),l.addScaledVector(o,Oi.y),l.addScaledVector(a,Oi.z),l)}static getInterpolatedAttribute(e,t,i,s,r,o){return sh.setScalar(0),rh.setScalar(0),oh.setScalar(0),sh.fromBufferAttribute(e,t),rh.fromBufferAttribute(e,i),oh.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(sh,r.x),o.addScaledVector(rh,r.y),o.addScaledVector(oh,r.z),o}static isFrontFacing(e,t,i,s){return ai.subVectors(i,t),Bi.subVectors(e,t),ai.cross(Bi).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ai.subVectors(this.c,this.b),Bi.subVectors(this.a,this.b),ai.cross(Bi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;_r.subVectors(s,i),br.subVectors(r,i),th.subVectors(e,i);let l=_r.dot(th),c=br.dot(th);if(l<=0&&c<=0)return t.copy(i);nh.subVectors(e,s);let u=_r.dot(nh),d=br.dot(nh);if(u>=0&&d<=u)return t.copy(s);let h=l*d-u*c;if(h<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(i).addScaledVector(_r,o);ih.subVectors(e,r);let p=_r.dot(ih),g=br.dot(ih);if(g>=0&&p<=g)return t.copy(r);let y=p*c-l*g;if(y<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(i).addScaledVector(br,a);let m=u*g-p*d;if(m<=0&&d-u>=0&&p-g>=0)return np.subVectors(r,s),a=(d-u)/(d-u+(p-g)),t.copy(s).addScaledVector(np,a);let f=1/(m+y+h);return o=y*f,a=h*f,t.copy(i).addScaledVector(_r,o).addScaledVector(br,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},um={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ds={h:0,s:0,l:0},Ka={h:0,s:0,l:0};function ah(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var St=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=yn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Nt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=Nt.workingColorSpace){return this.r=e,this.g=t,this.b=i,Nt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=Nt.workingColorSpace){if(e=nv(e,1),t=Lt(t,0,1),i=Lt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=ah(o,r,e+1/3),this.g=ah(o,r,e),this.b=ah(o,r,e-1/3)}return Nt.colorSpaceToWorking(this,s),this}setStyle(e,t=yn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=yn){let i=um[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Vi(e.r),this.g=Vi(e.g),this.b=Vi(e.b),this}copyLinearToSRGB(e){return this.r=Cr(e.r),this.g=Cr(e.g),this.b=Cr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=yn){return Nt.workingToColorSpace(bn.copy(this),e),Math.round(Lt(bn.r*255,0,255))*65536+Math.round(Lt(bn.g*255,0,255))*256+Math.round(Lt(bn.b*255,0,255))}getHexString(e=yn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Nt.workingColorSpace){Nt.workingToColorSpace(bn.copy(this),t);let i=bn.r,s=bn.g,r=bn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=u<=.5?d/(o+a):d/(2-o-a),o){case i:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-i)/d+2;break;case r:l=(i-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=Nt.workingColorSpace){return Nt.workingToColorSpace(bn.copy(this),t),e.r=bn.r,e.g=bn.g,e.b=bn.b,e}getStyle(e=yn){Nt.workingToColorSpace(bn.copy(this),e);let t=bn.r,i=bn.g,s=bn.b;return e!==yn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(ds),this.setHSL(ds.h+e,ds.s+t,ds.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(ds),e.getHSL(Ka);let i=Gu(ds.h,Ka.h,t),s=Gu(ds.s,Ka.s,t),r=Gu(ds.l,Ka.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},bn=new St;St.NAMES=um;var fv=0,bi=class extends Gi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:fv++}),this.uuid=zi(),this.name="",this.type="Material",this.blending=Us,this.side=Hi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=fc,this.blendDst=pc,this.blendEquation=ms,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new St(0,0,0),this.blendAlpha=0,this.depthFunc=Fs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=xh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ls,this.stencilZFail=Ls,this.stencilZPass=Ls,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Us&&(i.blending=this.blending),this.side!==Hi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==fc&&(i.blendSrc=this.blendSrc),this.blendDst!==pc&&(i.blendDst=this.blendDst),this.blendEquation!==ms&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Fs&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==xh&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ls&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Ls&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Ls&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Bs=class extends bi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new St(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new li,this.combine=Rh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var tn=new he,Ja=new xt,pv=0,Kt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:pv++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=yc,this.updateRanges=[],this.gpuType=di,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Ja.fromBufferAttribute(this,t),Ja.applyMatrix3(e),this.setXY(t,Ja.x,Ja.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)tn.fromBufferAttribute(this,t),tn.applyMatrix3(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)tn.fromBufferAttribute(this,t),tn.applyMatrix4(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)tn.fromBufferAttribute(this,t),tn.applyNormalMatrix(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)tn.fromBufferAttribute(this,t),tn.transformDirection(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=_i(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=zt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=_i(t,this.array)),t}setX(e,t){return this.normalized&&(t=zt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=_i(t,this.array)),t}setY(e,t){return this.normalized&&(t=zt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=_i(t,this.array)),t}setZ(e,t){return this.normalized&&(t=zt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=_i(t,this.array)),t}setW(e,t){return this.normalized&&(t=zt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=zt(t,this.array),i=zt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=zt(t,this.array),i=zt(i,this.array),s=zt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=zt(t,this.array),i=zt(i,this.array),s=zt(s,this.array),r=zt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==yc&&(e.usage=this.usage),e}};var Fo=class extends Kt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var No=class extends Kt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var ln=class extends Kt{constructor(e,t,i){super(new Float32Array(e),t,i)}},mv=0,Yn=new Ut,ch=new un,Sr=new he,kn=new qi,To=new qi,fn=new he,pn=class n extends Gi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:mv++}),this.uuid=zi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Hh(e)?No:Fo)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Mt().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Yn.makeRotationFromQuaternion(e),this.applyMatrix4(Yn),this}rotateX(e){return Yn.makeRotationX(e),this.applyMatrix4(Yn),this}rotateY(e){return Yn.makeRotationY(e),this.applyMatrix4(Yn),this}rotateZ(e){return Yn.makeRotationZ(e),this.applyMatrix4(Yn),this}translate(e,t,i){return Yn.makeTranslation(e,t,i),this.applyMatrix4(Yn),this}scale(e,t,i){return Yn.makeScale(e,t,i),this.applyMatrix4(Yn),this}lookAt(e){return ch.lookAt(e),ch.updateMatrix(),this.applyMatrix4(ch.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Sr).negate(),this.translate(Sr.x,Sr.y,Sr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ln(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new qi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new he(-1/0,-1/0,-1/0),new he(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];kn.setFromBufferAttribute(r),this.morphTargetsRelative?(fn.addVectors(this.boundingBox.min,kn.min),this.boundingBox.expandByPoint(fn),fn.addVectors(this.boundingBox.max,kn.max),this.boundingBox.expandByPoint(fn)):(this.boundingBox.expandByPoint(kn.min),this.boundingBox.expandByPoint(kn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Xi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new he,1/0);return}if(e){let i=this.boundingSphere.center;if(kn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];To.setFromBufferAttribute(a),this.morphTargetsRelative?(fn.addVectors(kn.min,To.min),kn.expandByPoint(fn),fn.addVectors(kn.max,To.max),kn.expandByPoint(fn)):(kn.expandByPoint(To.min),kn.expandByPoint(To.max))}kn.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)fn.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(fn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)fn.fromBufferAttribute(a,c),l&&(Sr.fromBufferAttribute(e,c),fn.add(Sr)),s=Math.max(s,i.distanceToSquared(fn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Kt(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let E=0;E<i.count;E++)a[E]=new he,l[E]=new he;let c=new he,u=new he,d=new he,h=new xt,p=new xt,g=new xt,y=new he,m=new he;function f(E,v,_){c.fromBufferAttribute(i,E),u.fromBufferAttribute(i,v),d.fromBufferAttribute(i,_),h.fromBufferAttribute(r,E),p.fromBufferAttribute(r,v),g.fromBufferAttribute(r,_),u.sub(c),d.sub(c),p.sub(h),g.sub(h);let L=1/(p.x*g.y-g.x*p.y);isFinite(L)&&(y.copy(u).multiplyScalar(g.y).addScaledVector(d,-p.y).multiplyScalar(L),m.copy(d).multiplyScalar(p.x).addScaledVector(u,-g.x).multiplyScalar(L),a[E].add(y),a[v].add(y),a[_].add(y),l[E].add(m),l[v].add(m),l[_].add(m))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let E=0,v=S.length;E<v;++E){let _=S[E],L=_.start,z=_.count;for(let N=L,O=L+z;N<O;N+=3)f(e.getX(N+0),e.getX(N+1),e.getX(N+2))}let M=new he,b=new he,R=new he,I=new he;function D(E){R.fromBufferAttribute(s,E),I.copy(R);let v=a[E];M.copy(v),M.sub(R.multiplyScalar(R.dot(v))).normalize(),b.crossVectors(I,v);let L=b.dot(l[E])<0?-1:1;o.setXYZW(E,M.x,M.y,M.z,L)}for(let E=0,v=S.length;E<v;++E){let _=S[E],L=_.start,z=_.count;for(let N=L,O=L+z;N<O;N+=3)D(e.getX(N+0)),D(e.getX(N+1)),D(e.getX(N+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Kt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let h=0,p=i.count;h<p;h++)i.setXYZ(h,0,0,0);let s=new he,r=new he,o=new he,a=new he,l=new he,c=new he,u=new he,d=new he;if(e)for(let h=0,p=e.count;h<p;h+=3){let g=e.getX(h+0),y=e.getX(h+1),m=e.getX(h+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,y),o.fromBufferAttribute(t,m),u.subVectors(o,r),d.subVectors(s,r),u.cross(d),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,y),c.fromBufferAttribute(i,m),a.add(u),l.add(u),c.add(u),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,p=t.count;h<p;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),u.subVectors(o,r),d.subVectors(s,r),u.cross(d),i.setXYZ(h+0,u.x,u.y,u.z),i.setXYZ(h+1,u.x,u.y,u.z),i.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)fn.fromBufferAttribute(e,t),fn.normalize(),e.setXYZ(t,fn.x,fn.y,fn.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,d=a.normalized,h=new c.constructor(l.length*u),p=0,g=0;for(let y=0,m=l.length;y<m;y++){a.isInterleavedBufferAttribute?p=l[y]*a.data.stride+a.offset:p=l[y]*u;for(let f=0;f<u;f++)h[g++]=c[p++]}return new Kt(h,u,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,i);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,d=c.length;u<d;u++){let h=c[u],p=e(h,i);l.push(p)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let d=0,h=c.length;d<h;d++){let p=c[d];u.push(p.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],d=r[c];for(let h=0,p=d.length;h<p;h++)u.push(d[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},ip=new Ut,Is=new Ur,Za=new Xi,sp=new he,ja=new he,Qa=new he,ec=new he,lh=new he,tc=new he,rp=new he,nc=new he,Jt=class extends un{constructor(e=new pn,t=new Bs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){tc.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=a[l],d=r[l];u!==0&&(lh.fromBufferAttribute(d,e),o?tc.addScaledVector(lh,u):tc.addScaledVector(lh.sub(t),u))}t.add(tc)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Za.copy(i.boundingSphere),Za.applyMatrix4(r),Is.copy(e.ray).recast(e.near),!(Za.containsPoint(Is.origin)===!1&&(Is.intersectSphere(Za,sp)===null||Is.origin.distanceToSquared(sp)>(e.far-e.near)**2))&&(ip.copy(r).invert(),Is.copy(e.ray).applyMatrix4(ip),!(i.boundingBox!==null&&Is.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Is)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,h=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,y=h.length;g<y;g++){let m=h[g],f=o[m.materialIndex],S=Math.max(m.start,p.start),M=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let b=S,R=M;b<R;b+=3){let I=a.getX(b),D=a.getX(b+1),E=a.getX(b+2);s=ic(this,f,e,i,c,u,d,I,D,E),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),y=Math.min(a.count,p.start+p.count);for(let m=g,f=y;m<f;m+=3){let S=a.getX(m),M=a.getX(m+1),b=a.getX(m+2);s=ic(this,o,e,i,c,u,d,S,M,b),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,y=h.length;g<y;g++){let m=h[g],f=o[m.materialIndex],S=Math.max(m.start,p.start),M=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let b=S,R=M;b<R;b+=3){let I=b,D=b+1,E=b+2;s=ic(this,f,e,i,c,u,d,I,D,E),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),y=Math.min(l.count,p.start+p.count);for(let m=g,f=y;m<f;m+=3){let S=m,M=m+1,b=m+2;s=ic(this,o,e,i,c,u,d,S,M,b),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function gv(n,e,t,i,s,r,o,a){let l;if(e.side===In?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,e.side===Hi,a),l===null)return null;nc.copy(a),nc.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(nc);return c<t.near||c>t.far?null:{distance:c,point:nc.clone(),object:n}}function ic(n,e,t,i,s,r,o,a,l,c){n.getVertexPosition(a,ja),n.getVertexPosition(l,Qa),n.getVertexPosition(c,ec);let u=gv(n,e,t,i,ja,Qa,ec,rp);if(u){let d=new he;ki.getBarycoord(rp,ja,Qa,ec,d),s&&(u.uv=ki.getInterpolatedAttribute(s,a,l,c,d,new xt)),r&&(u.uv1=ki.getInterpolatedAttribute(r,a,l,c,d,new xt)),o&&(u.normal=ki.getInterpolatedAttribute(o,a,l,c,d,new he),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let h={a,b:l,c,normal:new he,materialIndex:0};ki.getNormal(ja,Qa,ec,h.normal),u.face=h,u.barycoord=d}return u}var Si=class n extends pn{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],d=[],h=0,p=0;g("z","y","x",-1,-1,i,t,e,o,r,0),g("z","y","x",1,-1,i,t,-e,o,r,1),g("x","z","y",1,1,e,i,t,s,o,2),g("x","z","y",1,-1,e,i,-t,s,o,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new ln(c,3)),this.setAttribute("normal",new ln(u,3)),this.setAttribute("uv",new ln(d,2));function g(y,m,f,S,M,b,R,I,D,E,v){let _=b/D,L=R/E,z=b/2,N=R/2,O=I/2,G=D+1,U=E+1,W=0,B=0,Y=new he;for(let Q=0;Q<U;Q++){let Me=Q*L-N;for(let we=0;we<G;we++){let De=we*_-z;Y[y]=De*S,Y[m]=Me*M,Y[f]=O,c.push(Y.x,Y.y,Y.z),Y[y]=0,Y[m]=0,Y[f]=I>0?1:-1,u.push(Y.x,Y.y,Y.z),d.push(we/D),d.push(1-Q/E),W+=1}}for(let Q=0;Q<E;Q++)for(let Me=0;Me<D;Me++){let we=h+Me+G*Q,De=h+Me+G*(Q+1),_e=h+(Me+1)+G*(Q+1),Be=h+(Me+1)+G*Q;l.push(we,De,Be),l.push(De,_e,Be),B+=6}a.addGroup(p,B,v),p+=B,h+=W}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function qs(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function wn(n){let e={};for(let t=0;t<n.length;t++){let i=qs(n[t]);for(let s in i)e[s]=i[s]}return e}function yv(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Gh(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Nt.workingColorSpace}var hm={clone:qs,merge:wn},vv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,xv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,nn=class extends bi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=vv,this.fragmentShader=xv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=qs(e.uniforms),this.uniformsGroups=yv(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},Os=class extends un{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ut,this.projectionMatrix=new Ut,this.projectionMatrixInverse=new Ut,this.coordinateSystem=ci,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},fs=new he,op=new xt,ap=new xt,Sn=class extends Os{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=vc*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Hu*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return vc*2*Math.atan(Math.tan(Hu*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){fs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(fs.x,fs.y).multiplyScalar(-e/fs.z),fs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(fs.x,fs.y).multiplyScalar(-e/fs.z)}getViewSize(e,t){return this.getViewBounds(e,op,ap),t.subVectors(ap,op)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Hu*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Mr=-90,wr=1,Sc=class extends un{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Sn(Mr,wr,e,t);s.layers=this.layers,this.add(s);let r=new Sn(Mr,wr,e,t);r.layers=this.layers,this.add(r);let o=new Sn(Mr,wr,e,t);o.layers=this.layers,this.add(o);let a=new Sn(Mr,wr,e,t);a.layers=this.layers,this.add(a);let l=new Sn(Mr,wr,e,t);l.layers=this.layers,this.add(l);let c=new Sn(Mr,wr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===ci)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Io)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,d=e.getRenderTarget(),h=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let y=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,o),e.setRenderTarget(i,2,s),e.render(t,a),e.setRenderTarget(i,3,s),e.render(t,l),e.setRenderTarget(i,4,s),e.render(t,c),i.texture.generateMipmaps=y,e.setRenderTarget(i,5,s),e.render(t,u),e.setRenderTarget(d,h,p),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Bo=class extends Pn{constructor(e=[],t=Gs,i,s,r,o,a,l,c,u){super(e,t,i,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Mc=class extends Fn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Bo(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Si(5,5,5),r=new nn({name:"CubemapFromEquirect",uniforms:qs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:In,blending:Ki});r.uniforms.tEquirect.value=t;let o=new Jt(s,r),a=t.minFilter;return t.minFilter===$n&&(t.minFilter=zn),new Sc(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},vn=class extends un{constructor(){super(),this.isGroup=!0,this.type="Group"}},_v={type:"move"},Fr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new vn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new vn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new he,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new he),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new vn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new he,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new he),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let y of e.hand.values()){let m=t.getJointPose(y,i),f=this._getHandJoint(c,y);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}let u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],h=u.position.distanceTo(d.position),p=.02,g=.005;c.inputState.pinching&&h>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(_v)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new vn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Oo=class n{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new St(e),this.density=t}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var ks=class extends un{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new li,this.environmentIntensity=1,this.environmentRotation=new li,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},wc=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=yc,this.updateRanges=[],this.version=0,this.uuid=zi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=zi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=zi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Cn=new he,ko=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Cn.fromBufferAttribute(this,t),Cn.applyMatrix4(e),this.setXYZ(t,Cn.x,Cn.y,Cn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Cn.fromBufferAttribute(this,t),Cn.applyNormalMatrix(e),this.setXYZ(t,Cn.x,Cn.y,Cn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Cn.fromBufferAttribute(this,t),Cn.transformDirection(e),this.setXYZ(t,Cn.x,Cn.y,Cn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=_i(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=zt(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=zt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=zt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=zt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=zt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=_i(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=_i(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=_i(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=_i(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=zt(t,this.array),i=zt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=zt(t,this.array),i=zt(i,this.array),s=zt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=zt(t,this.array),i=zt(i,this.array),s=zt(s,this.array),r=zt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Kt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},gs=class extends bi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new St(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Tr,Eo=new he,Er=new he,Ar=new he,Rr=new xt,Ao=new xt,dm=new Ut,sc=new he,Ro=new he,rc=new he,cp=new xt,uh=new xt,lp=new xt,zs=class extends un{constructor(e=new gs){if(super(),this.isSprite=!0,this.type="Sprite",Tr===void 0){Tr=new pn;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new wc(t,5);Tr.setIndex([0,1,2,0,2,3]),Tr.setAttribute("position",new ko(i,3,0,!1)),Tr.setAttribute("uv",new ko(i,2,3,!1))}this.geometry=Tr,this.material=e,this.center=new xt(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Er.setFromMatrixScale(this.matrixWorld),dm.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ar.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Er.multiplyScalar(-Ar.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;oc(sc.set(-.5,-.5,0),Ar,o,Er,s,r),oc(Ro.set(.5,-.5,0),Ar,o,Er,s,r),oc(rc.set(.5,.5,0),Ar,o,Er,s,r),cp.set(0,0),uh.set(1,0),lp.set(1,1);let a=e.ray.intersectTriangle(sc,Ro,rc,!1,Eo);if(a===null&&(oc(Ro.set(-.5,.5,0),Ar,o,Er,s,r),uh.set(0,1),a=e.ray.intersectTriangle(sc,rc,Ro,!1,Eo),a===null))return;let l=e.ray.origin.distanceTo(Eo);l<e.near||l>e.far||t.push({distance:l,point:Eo.clone(),uv:ki.getInterpolation(Eo,sc,Ro,rc,cp,uh,lp,new xt),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function oc(n,e,t,i,s,r){Rr.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(Ao.x=r*Rr.x-s*Rr.y,Ao.y=s*Rr.x+r*Rr.y):Ao.copy(Rr),n.copy(e),n.x+=Ao.x,n.y+=Ao.y,n.applyMatrix4(dm)}var up=new he,hp=new Wt,dp=new Wt,bv=new he,fp=new Ut,ac=new he,hh=new Xi,pp=new Ut,dh=new Ur,zo=class extends Jt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=mh,this.bindMatrix=new Ut,this.bindMatrixInverse=new Ut,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new qi),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,ac),this.boundingBox.expandByPoint(ac)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Xi),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,ac),this.boundingSphere.expandByPoint(ac)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),hh.copy(this.boundingSphere),hh.applyMatrix4(s),e.ray.intersectsSphere(hh)!==!1&&(pp.copy(s).invert(),dh.copy(e.ray).applyMatrix4(pp),!(this.boundingBox!==null&&dh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,dh)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Wt,t=this.geometry.attributes.skinWeight;for(let i=0,s=t.count;i<s;i++){e.fromBufferAttribute(t,i);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===mh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Jp?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,s=this.geometry;hp.fromBufferAttribute(s.attributes.skinIndex,e),dp.fromBufferAttribute(s.attributes.skinWeight,e),up.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=dp.getComponent(r);if(o!==0){let a=hp.getComponent(r);fp.multiplyMatrices(i.bones[a].matrixWorld,i.boneInverses[a]),t.addScaledVector(bv.copy(up).applyMatrix4(fp),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},Nr=class extends un{constructor(){super(),this.isBone=!0,this.type="Bone"}},Br=class extends Pn{constructor(e=null,t=1,i=1,s,r,o,a,l,c=Mn,u=Mn,d,h){super(null,o,a,l,c,u,s,r,d,h),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},mp=new Ut,Sv=new Ut,Vo=class n{constructor(e=[],t=[]){this.uuid=zi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new Ut)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new Ut;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:Sv;mp.multiplyMatrices(a,t[r]),mp.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new Br(t,e,e,Hn,di);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,s=e.bones.length;i<s;i++){let r=e.bones[i],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Nr),this.bones.push(o),this.boneInverses.push(new Ut().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=i[s];e.boneInverses.push(a.toArray())}return e}};var fh=new he,Mv=new he,wv=new Mt,xi=class{constructor(e=new he(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=fh.subVectors(i,t).cross(Mv.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(fh),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||wv.getNormalMatrix(e),s=this.coplanarPoint(fh).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ds=new Xi,Tv=new xt(.5,.5),cc=new he,Or=class{constructor(e=new xi,t=new xi,i=new xi,s=new xi,r=new xi,o=new xi){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=ci,i=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],d=r[5],h=r[6],p=r[7],g=r[8],y=r[9],m=r[10],f=r[11],S=r[12],M=r[13],b=r[14],R=r[15];if(s[0].setComponents(c-o,p-u,f-g,R-S).normalize(),s[1].setComponents(c+o,p+u,f+g,R+S).normalize(),s[2].setComponents(c+a,p+d,f+y,R+M).normalize(),s[3].setComponents(c-a,p-d,f-y,R-M).normalize(),i)s[4].setComponents(l,h,m,b).normalize(),s[5].setComponents(c-l,p-h,f-m,R-b).normalize();else if(s[4].setComponents(c-l,p-h,f-m,R-b).normalize(),t===ci)s[5].setComponents(c+l,p+h,f+m,R+b).normalize();else if(t===Io)s[5].setComponents(l,h,m,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ds.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ds.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ds)}intersectsSprite(e){Ds.center.set(0,0,0);let t=Tv.distanceTo(e.center);return Ds.radius=.7071067811865476+t,Ds.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ds)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(cc.x=s.normal.x>0?e.max.x:e.min.x,cc.y=s.normal.y>0?e.max.y:e.min.y,cc.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(cc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Tc=class extends bi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new St(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},gp=new Ut,_h=new Ur,lc=new Xi,uc=new he,Ho=class extends un{constructor(e=new pn,t=new Tc){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),lc.copy(i.boundingSphere),lc.applyMatrix4(s),lc.radius+=r,e.ray.intersectsSphere(lc)===!1)return;gp.copy(s).invert(),_h.copy(e.ray).applyMatrix4(gp);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,d=i.attributes.position;if(c!==null){let h=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let g=h,y=p;g<y;g++){let m=c.getX(g);uc.fromBufferAttribute(d,m),yp(uc,m,l,s,e,t,this)}}else{let h=Math.max(0,o.start),p=Math.min(d.count,o.start+o.count);for(let g=h,y=p;g<y;g++)uc.fromBufferAttribute(d,g),yp(uc,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function yp(n,e,t,i,s,r,o){let a=_h.distanceSqToPoint(n);if(a<t){let l=new he;_h.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Vs=class extends Pn{constructor(e,t,i,s,r,o,a,l,c){super(e,t,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Yi=class extends Pn{constructor(e,t,i=Kn,s,r,o,a=Mn,l=Mn,c,u=Ir,d=1){if(u!==Ir&&u!==Wr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:d};super(h,s,r,o,a,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Lr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Go=class extends Pn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Wo=class n extends pn{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],d=[],h=[],p=[],g=0,y=[],m=i/2,f=0;S(),o===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(u),this.setAttribute("position",new ln(d,3)),this.setAttribute("normal",new ln(h,3)),this.setAttribute("uv",new ln(p,2));function S(){let b=new he,R=new he,I=0,D=(t-e)/i;for(let E=0;E<=r;E++){let v=[],_=E/r,L=_*(t-e)+e;for(let z=0;z<=s;z++){let N=z/s,O=N*l+a,G=Math.sin(O),U=Math.cos(O);R.x=L*G,R.y=-_*i+m,R.z=L*U,d.push(R.x,R.y,R.z),b.set(G,D,U).normalize(),h.push(b.x,b.y,b.z),p.push(N,1-_),v.push(g++)}y.push(v)}for(let E=0;E<s;E++)for(let v=0;v<r;v++){let _=y[v][E],L=y[v+1][E],z=y[v+1][E+1],N=y[v][E+1];(e>0||v!==0)&&(u.push(_,L,N),I+=3),(t>0||v!==r-1)&&(u.push(L,z,N),I+=3)}c.addGroup(f,I,0),f+=I}function M(b){let R=g,I=new xt,D=new he,E=0,v=b===!0?e:t,_=b===!0?1:-1;for(let z=1;z<=s;z++)d.push(0,m*_,0),h.push(0,_,0),p.push(.5,.5),g++;let L=g;for(let z=0;z<=s;z++){let O=z/s*l+a,G=Math.cos(O),U=Math.sin(O);D.x=v*U,D.y=m*_,D.z=v*G,d.push(D.x,D.y,D.z),h.push(0,_,0),I.x=G*.5+.5,I.y=U*.5*_+.5,p.push(I.x,I.y),g++}for(let z=0;z<s;z++){let N=R+z,O=L+z;b===!0?u.push(O,O+1,N):u.push(O+1,O,N),E+=3}c.addGroup(f,E,b===!0?1:2),f+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Ec=class n extends pn{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],o=[];a(s),c(i),u(),this.setAttribute("position",new ln(r,3)),this.setAttribute("normal",new ln(r.slice(),3)),this.setAttribute("uv",new ln(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(S){let M=new he,b=new he,R=new he;for(let I=0;I<t.length;I+=3)p(t[I+0],M),p(t[I+1],b),p(t[I+2],R),l(M,b,R,S)}function l(S,M,b,R){let I=R+1,D=[];for(let E=0;E<=I;E++){D[E]=[];let v=S.clone().lerp(b,E/I),_=M.clone().lerp(b,E/I),L=I-E;for(let z=0;z<=L;z++)z===0&&E===I?D[E][z]=v:D[E][z]=v.clone().lerp(_,z/L)}for(let E=0;E<I;E++)for(let v=0;v<2*(I-E)-1;v++){let _=Math.floor(v/2);v%2===0?(h(D[E][_+1]),h(D[E+1][_]),h(D[E][_])):(h(D[E][_+1]),h(D[E+1][_+1]),h(D[E+1][_]))}}function c(S){let M=new he;for(let b=0;b<r.length;b+=3)M.x=r[b+0],M.y=r[b+1],M.z=r[b+2],M.normalize().multiplyScalar(S),r[b+0]=M.x,r[b+1]=M.y,r[b+2]=M.z}function u(){let S=new he;for(let M=0;M<r.length;M+=3){S.x=r[M+0],S.y=r[M+1],S.z=r[M+2];let b=m(S)/2/Math.PI+.5,R=f(S)/Math.PI+.5;o.push(b,1-R)}g(),d()}function d(){for(let S=0;S<o.length;S+=6){let M=o[S+0],b=o[S+2],R=o[S+4],I=Math.max(M,b,R),D=Math.min(M,b,R);I>.9&&D<.1&&(M<.2&&(o[S+0]+=1),b<.2&&(o[S+2]+=1),R<.2&&(o[S+4]+=1))}}function h(S){r.push(S.x,S.y,S.z)}function p(S,M){let b=S*3;M.x=e[b+0],M.y=e[b+1],M.z=e[b+2]}function g(){let S=new he,M=new he,b=new he,R=new he,I=new xt,D=new xt,E=new xt;for(let v=0,_=0;v<r.length;v+=9,_+=6){S.set(r[v+0],r[v+1],r[v+2]),M.set(r[v+3],r[v+4],r[v+5]),b.set(r[v+6],r[v+7],r[v+8]),I.set(o[_+0],o[_+1]),D.set(o[_+2],o[_+3]),E.set(o[_+4],o[_+5]),R.copy(S).add(M).add(b).divideScalar(3);let L=m(R);y(I,_+0,S,L),y(D,_+2,M,L),y(E,_+4,b,L)}}function y(S,M,b,R){R<0&&S.x===1&&(o[M]=S.x-1),b.x===0&&b.z===0&&(o[M]=R/2/Math.PI+.5)}function m(S){return Math.atan2(S.z,-S.x)}function f(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}};var qo=class n extends Ec{constructor(e=1,t=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},ui=class n extends pn{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),l=Math.floor(s),c=a+1,u=l+1,d=e/a,h=t/l,p=[],g=[],y=[],m=[];for(let f=0;f<u;f++){let S=f*h-o;for(let M=0;M<c;M++){let b=M*d-r;g.push(b,-S,0),y.push(0,0,1),m.push(M/a),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let S=0;S<a;S++){let M=S+c*f,b=S+c*(f+1),R=S+1+c*(f+1),I=S+1+c*f;p.push(M,b,I),p.push(b,R,I)}this.setIndex(p),this.setAttribute("position",new ln(g,3)),this.setAttribute("normal",new ln(y,3)),this.setAttribute("uv",new ln(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var Xo=class n extends pn{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],l=[],c=[],u=new he,d=new he,h=new he;for(let p=0;p<=i;p++)for(let g=0;g<=s;g++){let y=g/s*r,m=p/i*Math.PI*2;d.x=(e+t*Math.cos(m))*Math.cos(y),d.y=(e+t*Math.cos(m))*Math.sin(y),d.z=t*Math.sin(m),a.push(d.x,d.y,d.z),u.x=e*Math.cos(y),u.y=e*Math.sin(y),h.subVectors(d,u).normalize(),l.push(h.x,h.y,h.z),c.push(g/s),c.push(p/i)}for(let p=1;p<=i;p++)for(let g=1;g<=s;g++){let y=(s+1)*p+g-1,m=(s+1)*(p-1)+g-1,f=(s+1)*(p-1)+g,S=(s+1)*p+g;o.push(y,m,S),o.push(m,f,S)}this.setIndex(o),this.setAttribute("position",new ln(a,3)),this.setAttribute("normal",new ln(l,3)),this.setAttribute("uv",new ln(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var ys=class extends bi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new St(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new St(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Oh,this.normalScale=new xt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new li,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var kr=class extends bi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=jp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ac=class extends bi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function hc(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Ev(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Hs=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Rc=class extends Hs{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:gh,endingEnd:gh}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case yh:r=e,a=2*t-i;break;case vh:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case yh:o=e,l=2*i-t;break;case vh:o=1,l=i+s[1]-s[0];break;default:o=e-1,l=t}let c=(i-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-i),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,p=this._weightNext,g=(i-t)/(s-t),y=g*g,m=y*g,f=-h*m+2*h*y-h*g,S=(1+h)*m+(-1.5-2*h)*y+(-.5+h)*g+1,M=(-1-p)*m+(1.5+p)*y+.5*g,b=p*m-p*y;for(let R=0;R!==a;++R)r[R]=f*o[u+R]+S*o[c+R]+M*o[l+R]+b*o[d+R];return r}},Cc=class extends Hs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(i-t)/(s-t),d=1-u;for(let h=0;h!==a;++h)r[h]=o[c+h]*d+o[l+h]*u;return r}},Pc=class extends Hs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Vn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=hc(t,this.TimeBufferType),this.values=hc(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:hc(e.times,Array),values:hc(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Pc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Cc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Rc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Co:t=this.InterpolantFactoryMethodDiscrete;break;case gc:t=this.InterpolantFactoryMethodLinear;break;case dc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Co;case this.InterpolantFactoryMethodLinear:return gc;case this.InterpolantFactoryMethodSmooth:return dc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&Ev(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===dc,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(s)l=!0;else{let d=a*i,h=d-i,p=d+i;for(let g=0;g!==i;++g){let y=t[d+g];if(y!==t[h+g]||y!==t[p+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let d=a*i,h=o*i;for(let p=0;p!==i;++p)t[h+p]=t[d+p]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Vn.prototype.ValueTypeName="";Vn.prototype.TimeBufferType=Float32Array;Vn.prototype.ValueBufferType=Float32Array;Vn.prototype.DefaultInterpolation=gc;var vs=class extends Vn{constructor(e,t,i){super(e,t,i)}};vs.prototype.ValueTypeName="bool";vs.prototype.ValueBufferType=Array;vs.prototype.DefaultInterpolation=Co;vs.prototype.InterpolantFactoryMethodLinear=void 0;vs.prototype.InterpolantFactoryMethodSmooth=void 0;var Ic=class extends Vn{constructor(e,t,i,s){super(e,t,i,s)}};Ic.prototype.ValueTypeName="color";var Dc=class extends Vn{constructor(e,t,i,s){super(e,t,i,s)}};Dc.prototype.ValueTypeName="number";var Lc=class extends Hs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(s-t),c=e*a;for(let u=c+a;c!==u;c+=4)Wi.slerpFlat(r,0,o,c-a,o,c,l);return r}},Yo=class extends Vn{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new Lc(this.times,this.values,this.getValueSize(),e)}};Yo.prototype.ValueTypeName="quaternion";Yo.prototype.InterpolantFactoryMethodSmooth=void 0;var xs=class extends Vn{constructor(e,t,i){super(e,t,i)}};xs.prototype.ValueTypeName="string";xs.prototype.ValueBufferType=Array;xs.prototype.DefaultInterpolation=Co;xs.prototype.InterpolantFactoryMethodLinear=void 0;xs.prototype.InterpolantFactoryMethodSmooth=void 0;var Uc=class extends Vn{constructor(e,t,i,s){super(e,t,i,s)}};Uc.prototype.ValueTypeName="vector";var Fc=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){let d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=c.length;d<h;d+=2){let p=c[d],g=c[d+1];if(p.global&&(p.lastIndex=0),p.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},fm=new Fc,Nc=class{constructor(e){this.manager=e!==void 0?e:fm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Nc.DEFAULT_MATERIAL_NAME="__DEFAULT";var $o=class extends un{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new St(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Ko=class extends $o{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(un.DEFAULT_UP),this.updateMatrix(),this.groundColor=new St(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},ph=new Ut,vp=new he,xp=new he,bh=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new xt(512,512),this.mapType=hi,this.map=null,this.mapPass=null,this.matrix=new Ut,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Or,this._frameExtents=new xt(1,1),this._viewportCount=1,this._viewports=[new Wt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;vp.setFromMatrixPosition(e.matrixWorld),t.position.copy(vp),xp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(xp),t.updateMatrixWorld(),ph.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ph,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(ph)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var $i=class extends Os{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Sh=class extends bh{constructor(){super(new $i(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},zr=class extends $o{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(un.DEFAULT_UP),this.updateMatrix(),this.target=new un,this.shadow=new Sh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Bc=class extends Sn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Wh="\\[\\]\\.:\\/",Av=new RegExp("["+Wh+"]","g"),qh="[^"+Wh+"]",Rv="[^"+Wh.replace("\\.","")+"]",Cv=/((?:WC+[\/:])*)/.source.replace("WC",qh),Pv=/(WCOD+)?/.source.replace("WCOD",Rv),Iv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",qh),Dv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",qh),Lv=new RegExp("^"+Cv+Pv+Iv+Dv+"$"),Uv=["material","materials","bones","map"],Mh=class{constructor(e,t,i){let s=i||Xt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Xt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Av,"")}static parseTrackName(e){let t=Lv.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Uv.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=i(a.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Xt.Composite=Mh;Xt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Xt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Xt.prototype.GetterByBindingType=[Xt.prototype._getValue_direct,Xt.prototype._getValue_array,Xt.prototype._getValue_arrayElement,Xt.prototype._getValue_toArray];Xt.prototype.SetterByBindingTypeAndVersioning=[[Xt.prototype._setValue_direct,Xt.prototype._setValue_direct_setNeedsUpdate,Xt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Xt.prototype._setValue_array,Xt.prototype._setValue_array_setNeedsUpdate,Xt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Xt.prototype._setValue_arrayElement,Xt.prototype._setValue_arrayElement_setNeedsUpdate,Xt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Xt.prototype._setValue_fromArray,Xt.prototype._setValue_fromArray_setNeedsUpdate,Xt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var wT=new Float32Array(1);function Xh(n,e,t,i){let s=Fv(i);switch(t){case Uh:return n*e;case Nh:return n*e/s.components*s.byteLength;case Zc:return n*e/s.components*s.byteLength;case Bh:return n*e*2/s.components*s.byteLength;case jc:return n*e*2/s.components*s.byteLength;case Fh:return n*e*3/s.components*s.byteLength;case Hn:return n*e*4/s.components*s.byteLength;case Qc:return n*e*4/s.components*s.byteLength;case jo:case Qo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ea:case ta:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case tl:case il:return Math.max(n,16)*Math.max(e,8)/4;case el:case nl:return Math.max(n,8)*Math.max(e,8)/2;case sl:case rl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ol:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case al:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case cl:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case ll:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case ul:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case hl:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case dl:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case fl:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case pl:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case ml:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case gl:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case yl:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case vl:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case xl:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case _l:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case bl:case Sl:case Ml:return Math.ceil(n/4)*Math.ceil(e/4)*16;case wl:case Tl:return Math.ceil(n/4)*Math.ceil(e/4)*8;case El:case Al:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Fv(n){switch(n){case hi:case Ph:return{byteLength:1,components:1};case Vr:case Ih:case Hr:return{byteLength:2,components:1};case Kc:case Jc:return{byteLength:2,components:4};case Kn:case $c:case di:return{byteLength:4,components:1};case Dh:case Lh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Bm(){let n=null,e=!1,t=null,i=null;function s(r,o){t(r,o),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Bv(n){let e=new WeakMap;function t(a,l){let c=a.array,u=a.usage,d=c.byteLength,h=n.createBuffer();n.bindBuffer(l,h),n.bufferData(l,c,u),a.onUploadCallback();let p;if(c instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=n.SHORT;else if(c instanceof Uint32Array)p=n.UNSIGNED_INT;else if(c instanceof Int32Array)p=n.INT;else if(c instanceof Int8Array)p=n.BYTE;else if(c instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function i(a,l,c){let u=l.array,d=l.updateRanges;if(n.bindBuffer(c,a),d.length===0)n.bufferSubData(c,0,u);else{d.sort((p,g)=>p.start-g.start);let h=0;for(let p=1;p<d.length;p++){let g=d[h],y=d[p];y.start<=g.start+g.count+1?g.count=Math.max(g.count,y.start+y.count-g.start):(++h,d[h]=y)}d.length=h+1;for(let p=0,g=d.length;p<g;p++){let y=d[p];n.bufferSubData(c,y.start*u.BYTES_PER_ELEMENT,u,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Ov=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,kv=`#ifdef USE_ALPHAHASH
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
#endif`,zv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Vv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Hv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Gv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Wv=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,qv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Xv=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Yv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,$v=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Kv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Jv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Zv=`#ifdef USE_IRIDESCENCE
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
#endif`,jv=`#ifdef USE_BUMPMAP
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
#endif`,Qv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ex=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,tx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,nx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ix=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,sx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,rx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,ox=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,ax=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,cx=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,lx=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,ux=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,hx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,dx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,fx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,px="gl_FragColor = linearToOutputTexel( gl_FragColor );",mx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,gx=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,yx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,vx=`#ifdef USE_ENVMAP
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
#endif`,xx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,_x=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,bx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Sx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Mx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,wx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Tx=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Ex=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ax=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Rx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Cx=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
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
#endif`,Px=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Ix=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Dx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Lx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ux=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Fx=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,Nx=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Bx=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Ox=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,kx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,zx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Vx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Hx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Wx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,qx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Xx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Yx=`#if defined( USE_POINTS_UV )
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
#endif`,$x=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Kx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Jx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Zx=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,jx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Qx=`#ifdef USE_MORPHTARGETS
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
#endif`,e_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,t_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,n_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,i_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,s_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,r_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,o_=`#ifdef USE_NORMALMAP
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
#endif`,a_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,c_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,l_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,u_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,h_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,d_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,f_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,p_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,m_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,g_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,y_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,v_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,x_=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,__=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,b_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,S_=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,M_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,w_=`#ifdef USE_SKINNING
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
#endif`,T_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,E_=`#ifdef USE_SKINNING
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
#endif`,A_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,R_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,C_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,P_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,I_=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,D_=`#ifdef USE_TRANSMISSION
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
#endif`,L_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,U_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,F_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,N_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,B_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,O_=`uniform sampler2D t2D;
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
}`,k_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,z_=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,V_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,H_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,G_=`#include <common>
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
}`,W_=`#if DEPTH_PACKING == 3200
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
}`,q_=`#define DISTANCE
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
}`,X_=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Y_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,$_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,K_=`uniform float scale;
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
}`,J_=`uniform vec3 diffuse;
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
}`,Z_=`#include <common>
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
}`,j_=`uniform vec3 diffuse;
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
}`,Q_=`#define LAMBERT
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
}`,eb=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,tb=`#define MATCAP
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
}`,nb=`#define MATCAP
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
}`,ib=`#define NORMAL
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
}`,sb=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,rb=`#define PHONG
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
}`,ob=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,ab=`#define STANDARD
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
}`,cb=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,lb=`#define TOON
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
}`,ub=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,hb=`uniform float size;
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
}`,db=`uniform vec3 diffuse;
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
}`,fb=`#include <common>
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
}`,pb=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,mb=`uniform float rotation;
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
}`,gb=`uniform vec3 diffuse;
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
}`,Tt={alphahash_fragment:Ov,alphahash_pars_fragment:kv,alphamap_fragment:zv,alphamap_pars_fragment:Vv,alphatest_fragment:Hv,alphatest_pars_fragment:Gv,aomap_fragment:Wv,aomap_pars_fragment:qv,batching_pars_vertex:Xv,batching_vertex:Yv,begin_vertex:$v,beginnormal_vertex:Kv,bsdfs:Jv,iridescence_fragment:Zv,bumpmap_pars_fragment:jv,clipping_planes_fragment:Qv,clipping_planes_pars_fragment:ex,clipping_planes_pars_vertex:tx,clipping_planes_vertex:nx,color_fragment:ix,color_pars_fragment:sx,color_pars_vertex:rx,color_vertex:ox,common:ax,cube_uv_reflection_fragment:cx,defaultnormal_vertex:lx,displacementmap_pars_vertex:ux,displacementmap_vertex:hx,emissivemap_fragment:dx,emissivemap_pars_fragment:fx,colorspace_fragment:px,colorspace_pars_fragment:mx,envmap_fragment:gx,envmap_common_pars_fragment:yx,envmap_pars_fragment:vx,envmap_pars_vertex:xx,envmap_physical_pars_fragment:Px,envmap_vertex:_x,fog_vertex:bx,fog_pars_vertex:Sx,fog_fragment:Mx,fog_pars_fragment:wx,gradientmap_pars_fragment:Tx,lightmap_pars_fragment:Ex,lights_lambert_fragment:Ax,lights_lambert_pars_fragment:Rx,lights_pars_begin:Cx,lights_toon_fragment:Ix,lights_toon_pars_fragment:Dx,lights_phong_fragment:Lx,lights_phong_pars_fragment:Ux,lights_physical_fragment:Fx,lights_physical_pars_fragment:Nx,lights_fragment_begin:Bx,lights_fragment_maps:Ox,lights_fragment_end:kx,logdepthbuf_fragment:zx,logdepthbuf_pars_fragment:Vx,logdepthbuf_pars_vertex:Hx,logdepthbuf_vertex:Gx,map_fragment:Wx,map_pars_fragment:qx,map_particle_fragment:Xx,map_particle_pars_fragment:Yx,metalnessmap_fragment:$x,metalnessmap_pars_fragment:Kx,morphinstance_vertex:Jx,morphcolor_vertex:Zx,morphnormal_vertex:jx,morphtarget_pars_vertex:Qx,morphtarget_vertex:e_,normal_fragment_begin:t_,normal_fragment_maps:n_,normal_pars_fragment:i_,normal_pars_vertex:s_,normal_vertex:r_,normalmap_pars_fragment:o_,clearcoat_normal_fragment_begin:a_,clearcoat_normal_fragment_maps:c_,clearcoat_pars_fragment:l_,iridescence_pars_fragment:u_,opaque_fragment:h_,packing:d_,premultiplied_alpha_fragment:f_,project_vertex:p_,dithering_fragment:m_,dithering_pars_fragment:g_,roughnessmap_fragment:y_,roughnessmap_pars_fragment:v_,shadowmap_pars_fragment:x_,shadowmap_pars_vertex:__,shadowmap_vertex:b_,shadowmask_pars_fragment:S_,skinbase_vertex:M_,skinning_pars_vertex:w_,skinning_vertex:T_,skinnormal_vertex:E_,specularmap_fragment:A_,specularmap_pars_fragment:R_,tonemapping_fragment:C_,tonemapping_pars_fragment:P_,transmission_fragment:I_,transmission_pars_fragment:D_,uv_pars_fragment:L_,uv_pars_vertex:U_,uv_vertex:F_,worldpos_vertex:N_,background_vert:B_,background_frag:O_,backgroundCube_vert:k_,backgroundCube_frag:z_,cube_vert:V_,cube_frag:H_,depth_vert:G_,depth_frag:W_,distanceRGBA_vert:q_,distanceRGBA_frag:X_,equirect_vert:Y_,equirect_frag:$_,linedashed_vert:K_,linedashed_frag:J_,meshbasic_vert:Z_,meshbasic_frag:j_,meshlambert_vert:Q_,meshlambert_frag:eb,meshmatcap_vert:tb,meshmatcap_frag:nb,meshnormal_vert:ib,meshnormal_frag:sb,meshphong_vert:rb,meshphong_frag:ob,meshphysical_vert:ab,meshphysical_frag:cb,meshtoon_vert:lb,meshtoon_frag:ub,points_vert:hb,points_frag:db,shadow_vert:fb,shadow_frag:pb,sprite_vert:mb,sprite_frag:gb},et={common:{diffuse:{value:new St(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Mt},alphaMap:{value:null},alphaMapTransform:{value:new Mt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Mt}},envmap:{envMap:{value:null},envMapRotation:{value:new Mt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Mt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Mt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Mt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Mt},normalScale:{value:new xt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Mt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Mt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Mt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Mt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new St(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new St(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Mt},alphaTest:{value:0},uvTransform:{value:new Mt}},sprite:{diffuse:{value:new St(16777215)},opacity:{value:1},center:{value:new xt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Mt},alphaMap:{value:null},alphaMapTransform:{value:new Mt},alphaTest:{value:0}}},wi={basic:{uniforms:wn([et.common,et.specularmap,et.envmap,et.aomap,et.lightmap,et.fog]),vertexShader:Tt.meshbasic_vert,fragmentShader:Tt.meshbasic_frag},lambert:{uniforms:wn([et.common,et.specularmap,et.envmap,et.aomap,et.lightmap,et.emissivemap,et.bumpmap,et.normalmap,et.displacementmap,et.fog,et.lights,{emissive:{value:new St(0)}}]),vertexShader:Tt.meshlambert_vert,fragmentShader:Tt.meshlambert_frag},phong:{uniforms:wn([et.common,et.specularmap,et.envmap,et.aomap,et.lightmap,et.emissivemap,et.bumpmap,et.normalmap,et.displacementmap,et.fog,et.lights,{emissive:{value:new St(0)},specular:{value:new St(1118481)},shininess:{value:30}}]),vertexShader:Tt.meshphong_vert,fragmentShader:Tt.meshphong_frag},standard:{uniforms:wn([et.common,et.envmap,et.aomap,et.lightmap,et.emissivemap,et.bumpmap,et.normalmap,et.displacementmap,et.roughnessmap,et.metalnessmap,et.fog,et.lights,{emissive:{value:new St(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Tt.meshphysical_vert,fragmentShader:Tt.meshphysical_frag},toon:{uniforms:wn([et.common,et.aomap,et.lightmap,et.emissivemap,et.bumpmap,et.normalmap,et.displacementmap,et.gradientmap,et.fog,et.lights,{emissive:{value:new St(0)}}]),vertexShader:Tt.meshtoon_vert,fragmentShader:Tt.meshtoon_frag},matcap:{uniforms:wn([et.common,et.bumpmap,et.normalmap,et.displacementmap,et.fog,{matcap:{value:null}}]),vertexShader:Tt.meshmatcap_vert,fragmentShader:Tt.meshmatcap_frag},points:{uniforms:wn([et.points,et.fog]),vertexShader:Tt.points_vert,fragmentShader:Tt.points_frag},dashed:{uniforms:wn([et.common,et.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Tt.linedashed_vert,fragmentShader:Tt.linedashed_frag},depth:{uniforms:wn([et.common,et.displacementmap]),vertexShader:Tt.depth_vert,fragmentShader:Tt.depth_frag},normal:{uniforms:wn([et.common,et.bumpmap,et.normalmap,et.displacementmap,{opacity:{value:1}}]),vertexShader:Tt.meshnormal_vert,fragmentShader:Tt.meshnormal_frag},sprite:{uniforms:wn([et.sprite,et.fog]),vertexShader:Tt.sprite_vert,fragmentShader:Tt.sprite_frag},background:{uniforms:{uvTransform:{value:new Mt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Tt.background_vert,fragmentShader:Tt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Mt}},vertexShader:Tt.backgroundCube_vert,fragmentShader:Tt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Tt.cube_vert,fragmentShader:Tt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Tt.equirect_vert,fragmentShader:Tt.equirect_frag},distanceRGBA:{uniforms:wn([et.common,et.displacementmap,{referencePosition:{value:new he},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Tt.distanceRGBA_vert,fragmentShader:Tt.distanceRGBA_frag},shadow:{uniforms:wn([et.lights,et.fog,{color:{value:new St(0)},opacity:{value:1}}]),vertexShader:Tt.shadow_vert,fragmentShader:Tt.shadow_frag}};wi.physical={uniforms:wn([wi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Mt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Mt},clearcoatNormalScale:{value:new xt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Mt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Mt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Mt},sheen:{value:0},sheenColor:{value:new St(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Mt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Mt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Mt},transmissionSamplerSize:{value:new xt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Mt},attenuationDistance:{value:0},attenuationColor:{value:new St(0)},specularColor:{value:new St(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Mt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Mt},anisotropyVector:{value:new xt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Mt}}]),vertexShader:Tt.meshphysical_vert,fragmentShader:Tt.meshphysical_frag};var Rl={r:0,b:0,g:0},Xs=new li,yb=new Ut;function vb(n,e,t,i,s,r,o){let a=new St(0),l=r===!0?0:1,c,u,d=null,h=0,p=null;function g(M){let b=M.isScene===!0?M.background:null;return b&&b.isTexture&&(b=(M.backgroundBlurriness>0?t:e).get(b)),b}function y(M){let b=!1,R=g(M);R===null?f(a,l):R&&R.isColor&&(f(R,1),b=!0);let I=n.xr.getEnvironmentBlendMode();I==="additive"?i.buffers.color.setClear(0,0,0,1,o):I==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||b)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(M,b){let R=g(b);R&&(R.isCubeTexture||R.mapping===Jo)?(u===void 0&&(u=new Jt(new Si(1,1,1),new nn({name:"BackgroundCubeMaterial",uniforms:qs(wi.backgroundCube.uniforms),vertexShader:wi.backgroundCube.vertexShader,fragmentShader:wi.backgroundCube.fragmentShader,side:In,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(I,D,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),Xs.copy(b.backgroundRotation),Xs.x*=-1,Xs.y*=-1,Xs.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(Xs.y*=-1,Xs.z*=-1),u.material.uniforms.envMap.value=R,u.material.uniforms.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(yb.makeRotationFromEuler(Xs)),u.material.toneMapped=Nt.getTransfer(R.colorSpace)!==kt,(d!==R||h!==R.version||p!==n.toneMapping)&&(u.material.needsUpdate=!0,d=R,h=R.version,p=n.toneMapping),u.layers.enableAll(),M.unshift(u,u.geometry,u.material,0,0,null)):R&&R.isTexture&&(c===void 0&&(c=new Jt(new ui(2,2),new nn({name:"BackgroundMaterial",uniforms:qs(wi.background.uniforms),vertexShader:wi.background.vertexShader,fragmentShader:wi.background.fragmentShader,side:Hi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=R,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.toneMapped=Nt.getTransfer(R.colorSpace)!==kt,R.matrixAutoUpdate===!0&&R.updateMatrix(),c.material.uniforms.uvTransform.value.copy(R.matrix),(d!==R||h!==R.version||p!==n.toneMapping)&&(c.material.needsUpdate=!0,d=R,h=R.version,p=n.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function f(M,b){M.getRGB(Rl,Gh(n)),i.buffers.color.setClear(Rl.r,Rl.g,Rl.b,b,o)}function S(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,b=1){a.set(M),l=b,f(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,f(a,l)},render:y,addToRenderList:m,dispose:S}}function xb(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=h(null),r=s,o=!1;function a(_,L,z,N,O){let G=!1,U=d(N,z,L);r!==U&&(r=U,c(r.object)),G=p(_,N,z,O),G&&g(_,N,z,O),O!==null&&e.update(O,n.ELEMENT_ARRAY_BUFFER),(G||o)&&(o=!1,b(_,L,z,N),O!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(O).buffer))}function l(){return n.createVertexArray()}function c(_){return n.bindVertexArray(_)}function u(_){return n.deleteVertexArray(_)}function d(_,L,z){let N=z.wireframe===!0,O=i[_.id];O===void 0&&(O={},i[_.id]=O);let G=O[L.id];G===void 0&&(G={},O[L.id]=G);let U=G[N];return U===void 0&&(U=h(l()),G[N]=U),U}function h(_){let L=[],z=[],N=[];for(let O=0;O<t;O++)L[O]=0,z[O]=0,N[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:z,attributeDivisors:N,object:_,attributes:{},index:null}}function p(_,L,z,N){let O=r.attributes,G=L.attributes,U=0,W=z.getAttributes();for(let B in W)if(W[B].location>=0){let Q=O[B],Me=G[B];if(Me===void 0&&(B==="instanceMatrix"&&_.instanceMatrix&&(Me=_.instanceMatrix),B==="instanceColor"&&_.instanceColor&&(Me=_.instanceColor)),Q===void 0||Q.attribute!==Me||Me&&Q.data!==Me.data)return!0;U++}return r.attributesNum!==U||r.index!==N}function g(_,L,z,N){let O={},G=L.attributes,U=0,W=z.getAttributes();for(let B in W)if(W[B].location>=0){let Q=G[B];Q===void 0&&(B==="instanceMatrix"&&_.instanceMatrix&&(Q=_.instanceMatrix),B==="instanceColor"&&_.instanceColor&&(Q=_.instanceColor));let Me={};Me.attribute=Q,Q&&Q.data&&(Me.data=Q.data),O[B]=Me,U++}r.attributes=O,r.attributesNum=U,r.index=N}function y(){let _=r.newAttributes;for(let L=0,z=_.length;L<z;L++)_[L]=0}function m(_){f(_,0)}function f(_,L){let z=r.newAttributes,N=r.enabledAttributes,O=r.attributeDivisors;z[_]=1,N[_]===0&&(n.enableVertexAttribArray(_),N[_]=1),O[_]!==L&&(n.vertexAttribDivisor(_,L),O[_]=L)}function S(){let _=r.newAttributes,L=r.enabledAttributes;for(let z=0,N=L.length;z<N;z++)L[z]!==_[z]&&(n.disableVertexAttribArray(z),L[z]=0)}function M(_,L,z,N,O,G,U){U===!0?n.vertexAttribIPointer(_,L,z,O,G):n.vertexAttribPointer(_,L,z,N,O,G)}function b(_,L,z,N){y();let O=N.attributes,G=z.getAttributes(),U=L.defaultAttributeValues;for(let W in G){let B=G[W];if(B.location>=0){let Y=O[W];if(Y===void 0&&(W==="instanceMatrix"&&_.instanceMatrix&&(Y=_.instanceMatrix),W==="instanceColor"&&_.instanceColor&&(Y=_.instanceColor)),Y!==void 0){let Q=Y.normalized,Me=Y.itemSize,we=e.get(Y);if(we===void 0)continue;let De=we.buffer,_e=we.type,Be=we.bytesPerElement,de=_e===n.INT||_e===n.UNSIGNED_INT||Y.gpuType===$c;if(Y.isInterleavedBufferAttribute){let J=Y.data,Se=J.stride,Le=Y.offset;if(J.isInstancedInterleavedBuffer){for(let q=0;q<B.locationSize;q++)f(B.location+q,J.meshPerAttribute);_.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let q=0;q<B.locationSize;q++)m(B.location+q);n.bindBuffer(n.ARRAY_BUFFER,De);for(let q=0;q<B.locationSize;q++)M(B.location+q,Me/B.locationSize,_e,Q,Se*Be,(Le+Me/B.locationSize*q)*Be,de)}else{if(Y.isInstancedBufferAttribute){for(let J=0;J<B.locationSize;J++)f(B.location+J,Y.meshPerAttribute);_.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let J=0;J<B.locationSize;J++)m(B.location+J);n.bindBuffer(n.ARRAY_BUFFER,De);for(let J=0;J<B.locationSize;J++)M(B.location+J,Me/B.locationSize,_e,Q,Me*Be,Me/B.locationSize*J*Be,de)}}else if(U!==void 0){let Q=U[W];if(Q!==void 0)switch(Q.length){case 2:n.vertexAttrib2fv(B.location,Q);break;case 3:n.vertexAttrib3fv(B.location,Q);break;case 4:n.vertexAttrib4fv(B.location,Q);break;default:n.vertexAttrib1fv(B.location,Q)}}}}S()}function R(){E();for(let _ in i){let L=i[_];for(let z in L){let N=L[z];for(let O in N)u(N[O].object),delete N[O];delete L[z]}delete i[_]}}function I(_){if(i[_.id]===void 0)return;let L=i[_.id];for(let z in L){let N=L[z];for(let O in N)u(N[O].object),delete N[O];delete L[z]}delete i[_.id]}function D(_){for(let L in i){let z=i[L];if(z[_.id]===void 0)continue;let N=z[_.id];for(let O in N)u(N[O].object),delete N[O];delete z[_.id]}}function E(){v(),o=!0,r!==s&&(r=s,c(r.object))}function v(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:E,resetDefaultState:v,dispose:R,releaseStatesOfGeometry:I,releaseStatesOfProgram:D,initAttributes:y,enableAttribute:m,disableUnusedAttributes:S}}function _b(n,e,t){let i;function s(c){i=c}function r(c,u){n.drawArrays(i,c,u),t.update(u,i,1)}function o(c,u,d){d!==0&&(n.drawArraysInstanced(i,c,u,d),t.update(u,i,d))}function a(c,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,u,0,d);let p=0;for(let g=0;g<d;g++)p+=u[g];t.update(p,i,1)}function l(c,u,d,h){if(d===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)o(c[g],u[g],h[g]);else{p.multiDrawArraysInstancedWEBGL(i,c,0,u,0,h,0,d);let g=0;for(let y=0;y<d;y++)g+=u[y]*h[y];t.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function bb(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let D=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(D.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(D){return!(D!==Hn&&i.convert(D)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(D){let E=D===Hr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(D!==hi&&i.convert(D)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&D!==di&&!E)}function l(D){if(D==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";D="mediump"}return D==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let d=t.logarithmicDepthBuffer===!0,h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),f=n.getParameter(n.MAX_VERTEX_ATTRIBS),S=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),M=n.getParameter(n.MAX_VARYING_VECTORS),b=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),R=g>0,I=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:p,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:S,maxVaryings:M,maxFragmentUniforms:b,vertexTextures:R,maxSamples:I}}function Sb(n){let e=this,t=null,i=0,s=!1,r=!1,o=new xi,a=new Mt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let p=d.length!==0||h||i!==0||s;return s=h,i=d.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){t=u(d,h,0)},this.setState=function(d,h,p){let g=d.clippingPlanes,y=d.clipIntersection,m=d.clipShadows,f=n.get(d);if(!s||g===null||g.length===0||r&&!m)r?u(null):c();else{let S=r?0:i,M=S*4,b=f.clippingState||null;l.value=b,b=u(g,h,M,p);for(let R=0;R!==M;++R)b[R]=t[R];f.clippingState=b,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(d,h,p,g){let y=d!==null?d.length:0,m=null;if(y!==0){if(m=l.value,g!==!0||m===null){let f=p+y*4,S=h.matrixWorldInverse;a.getNormalMatrix(S),(m===null||m.length<f)&&(m=new Float32Array(f));for(let M=0,b=p;M!==y;++M,b+=4)o.copy(d[M]).applyMatrix4(S,a),o.normal.toArray(m,b),m[b+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,m}}function Mb(n){let e=new WeakMap;function t(o,a){return a===qc?o.mapping=Gs:a===Xc&&(o.mapping=Ws),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===qc||a===Xc)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Mc(l.height);return c.fromEquirectangularTexture(n,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var Xr=4,pm=[.125,.215,.35,.446,.526,.582],Ks=20,Yh=new $i,mm=new St,$h=null,Kh=0,Jh=0,Zh=!1,$s=(1+Math.sqrt(5))/2,qr=1/$s,gm=[new he(-$s,qr,0),new he($s,qr,0),new he(-qr,0,$s),new he(qr,0,$s),new he(0,$s,-qr),new he(0,$s,qr),new he(-1,1,-1),new he(1,1,-1),new he(-1,1,1),new he(1,1,1)],wb=new he,Il=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100,r={}){let{size:o=256,position:a=wb}=r;$h=this._renderer.getRenderTarget(),Kh=this._renderer.getActiveCubeFace(),Jh=this._renderer.getActiveMipmapLevel(),Zh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,s,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=xm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=vm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget($h,Kh,Jh),this._renderer.xr.enabled=Zh,e.scissorTest=!1,Cl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Gs||e.mapping===Ws?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),$h=this._renderer.getRenderTarget(),Kh=this._renderer.getActiveCubeFace(),Jh=this._renderer.getActiveMipmapLevel(),Zh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:zn,minFilter:zn,generateMipmaps:!1,type:Hr,format:Hn,colorSpace:Ns,depthBuffer:!1},s=ym(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ym(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Tb(r)),this._blurMaterial=Eb(r,e,t)}return s}_compileMaterial(e){let t=new Jt(this._lodPlanes[0],e);this._renderer.compile(t,Yh)}_sceneToCubeUV(e,t,i,s,r){let l=new Sn(90,1,t,i),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],d=this._renderer,h=d.autoClear,p=d.toneMapping;d.getClearColor(mm),d.toneMapping=Zi,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(s),d.clearDepth(),d.setRenderTarget(null));let y=new Bs({name:"PMREM.Background",side:In,depthWrite:!1,depthTest:!1}),m=new Jt(new Si,y),f=!1,S=e.background;S?S.isColor&&(y.color.copy(S),e.background=null,f=!0):(y.color.copy(mm),f=!0);for(let M=0;M<6;M++){let b=M%3;b===0?(l.up.set(0,c[M],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+u[M],r.y,r.z)):b===1?(l.up.set(0,0,c[M]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+u[M],r.z)):(l.up.set(0,c[M],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+u[M]));let R=this._cubeSize;Cl(s,b*R,M>2?R:0,R,R),d.setRenderTarget(s),f&&d.render(m,l),d.render(e,l)}m.geometry.dispose(),m.material.dispose(),d.toneMapping=p,d.autoClear=h,e.background=S}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===Gs||e.mapping===Ws;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=xm()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=vm());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Jt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;Cl(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(o,Yh)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=gm[(s-r-1)%gm.length];this._blur(e,r-1,r,o,a)}t.autoClear=i}_blur(e,t,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,s,"latitudinal",r),this._halfBlur(o,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,d=new Jt(this._lodPlanes[s],c),h=c.uniforms,p=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Ks-1),y=r/g,m=isFinite(r)?1+Math.floor(u*y):Ks;m>Ks&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ks}`);let f=[],S=0;for(let D=0;D<Ks;++D){let E=D/y,v=Math.exp(-E*E/2);f.push(v),D===0?S+=v:D<m&&(S+=2*v)}for(let D=0;D<f.length;D++)f[D]=f[D]/S;h.envMap.value=e.texture,h.samples.value=m,h.weights.value=f,h.latitudinal.value=o==="latitudinal",a&&(h.poleAxis.value=a);let{_lodMax:M}=this;h.dTheta.value=g,h.mipInt.value=M-i;let b=this._sizeLods[s],R=3*b*(s>M-Xr?s-M+Xr:0),I=4*(this._cubeSize-b);Cl(t,R,I,3*b,2*b),l.setRenderTarget(t),l.render(d,Yh)}};function Tb(n){let e=[],t=[],i=[],s=n,r=n-Xr+1+pm.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>n-Xr?l=pm[o-n+Xr-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),u=-c,d=1+c,h=[u,u,d,u,d,d,u,u,d,d,u,d],p=6,g=6,y=3,m=2,f=1,S=new Float32Array(y*g*p),M=new Float32Array(m*g*p),b=new Float32Array(f*g*p);for(let I=0;I<p;I++){let D=I%3*2/3-1,E=I>2?0:-1,v=[D,E,0,D+2/3,E,0,D+2/3,E+1,0,D,E,0,D+2/3,E+1,0,D,E+1,0];S.set(v,y*g*I),M.set(h,m*g*I);let _=[I,I,I,I,I,I];b.set(_,f*g*I)}let R=new pn;R.setAttribute("position",new Kt(S,y)),R.setAttribute("uv",new Kt(M,m)),R.setAttribute("faceIndex",new Kt(b,f)),e.push(R),s>Xr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function ym(n,e,t){let i=new Fn(n,e,t);return i.texture.mapping=Jo,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Cl(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function Eb(n,e,t){let i=new Float32Array(Ks),s=new he(0,1,0);return new nn({name:"SphericalGaussianBlur",defines:{n:Ks,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:ad(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Ki,depthTest:!1,depthWrite:!1})}function vm(){return new nn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ad(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Ki,depthTest:!1,depthWrite:!1})}function xm(){return new nn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ad(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ki,depthTest:!1,depthWrite:!1})}function ad(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Ab(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===qc||l===Xc,u=l===Gs||l===Ws;if(c||u){let d=e.get(a),h=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==h)return t===null&&(t=new Il(n)),d=c?t.fromEquirectangular(a,d):t.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),d.texture;if(d!==void 0)return d.texture;{let p=a.image;return c&&p&&p.height>0||u&&p&&s(p)?(t===null&&(t=new Il(n)),d=c?t.fromEquirectangular(a):t.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),a.addEventListener("dispose",r),d.texture):null}}}return a}function s(a){let l=0,c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function Rb(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Dr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Cb(n,e,t,i){let s={},r=new WeakMap;function o(d){let h=d.target;h.index!==null&&e.remove(h.index);for(let g in h.attributes)e.remove(h.attributes[g]);h.removeEventListener("dispose",o),delete s[h.id];let p=r.get(h);p&&(e.remove(p),r.delete(h)),i.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function a(d,h){return s[h.id]===!0||(h.addEventListener("dispose",o),s[h.id]=!0,t.memory.geometries++),h}function l(d){let h=d.attributes;for(let p in h)e.update(h[p],n.ARRAY_BUFFER)}function c(d){let h=[],p=d.index,g=d.attributes.position,y=0;if(p!==null){let S=p.array;y=p.version;for(let M=0,b=S.length;M<b;M+=3){let R=S[M+0],I=S[M+1],D=S[M+2];h.push(R,I,I,D,D,R)}}else if(g!==void 0){let S=g.array;y=g.version;for(let M=0,b=S.length/3-1;M<b;M+=3){let R=M+0,I=M+1,D=M+2;h.push(R,I,I,D,D,R)}}else return;let m=new(Hh(h)?No:Fo)(h,1);m.version=y;let f=r.get(d);f&&e.remove(f),r.set(d,m)}function u(d){let h=r.get(d);if(h){let p=d.index;p!==null&&h.version<p.version&&c(d)}else c(d);return r.get(d)}return{get:a,update:l,getWireframeAttribute:u}}function Pb(n,e,t){let i;function s(h){i=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function l(h,p){n.drawElements(i,p,r,h*o),t.update(p,i,1)}function c(h,p,g){g!==0&&(n.drawElementsInstanced(i,p,r,h*o,g),t.update(p,i,g))}function u(h,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,r,h,0,g);let m=0;for(let f=0;f<g;f++)m+=p[f];t.update(m,i,1)}function d(h,p,g,y){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<h.length;f++)c(h[f]/o,p[f],y[f]);else{m.multiDrawElementsInstancedWEBGL(i,p,0,r,h,0,y,0,g);let f=0;for(let S=0;S<g;S++)f+=p[S]*y[S];t.update(f,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function Ib(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function Db(n,e,t){let i=new WeakMap,s=new Wt;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=u!==void 0?u.length:0,h=i.get(a);if(h===void 0||h.count!==d){let v=function(){D.dispose(),i.delete(a),a.removeEventListener("dispose",v)};h!==void 0&&h.texture.dispose();let p=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],S=a.morphAttributes.color||[],M=0;p===!0&&(M=1),g===!0&&(M=2),y===!0&&(M=3);let b=a.attributes.position.count*M,R=1;b>e.maxTextureSize&&(R=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let I=new Float32Array(b*R*4*d),D=new Lo(I,b,R,d);D.type=di,D.needsUpdate=!0;let E=M*4;for(let _=0;_<d;_++){let L=m[_],z=f[_],N=S[_],O=b*R*4*_;for(let G=0;G<L.count;G++){let U=G*E;p===!0&&(s.fromBufferAttribute(L,G),I[O+U+0]=s.x,I[O+U+1]=s.y,I[O+U+2]=s.z,I[O+U+3]=0),g===!0&&(s.fromBufferAttribute(z,G),I[O+U+4]=s.x,I[O+U+5]=s.y,I[O+U+6]=s.z,I[O+U+7]=0),y===!0&&(s.fromBufferAttribute(N,G),I[O+U+8]=s.x,I[O+U+9]=s.y,I[O+U+10]=s.z,I[O+U+11]=N.itemSize===4?s.w:1)}}h={count:d,texture:D,size:new xt(b,R)},i.set(a,h),a.addEventListener("dispose",v)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let p=0;for(let y=0;y<c.length;y++)p+=c[y];let g=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:r}}function Lb(n,e,t,i){let s=new WeakMap;function r(l){let c=i.render.frame,u=l.geometry,d=e.get(l,u);if(s.get(d)!==c&&(e.update(d),s.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let h=l.skeleton;s.get(h)!==c&&(h.update(),s.set(h,c))}return d}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var Om=new Pn,_m=new Yi(1,1),km=new Lo,zm=new bc,Vm=new Bo,bm=[],Sm=[],Mm=new Float32Array(16),wm=new Float32Array(9),Tm=new Float32Array(4);function $r(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=bm[s];if(r===void 0&&(r=new Float32Array(s),bm[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function hn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function dn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Ll(n,e){let t=Sm[e];t===void 0&&(t=new Int32Array(e),Sm[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Ub(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Fb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(hn(t,e))return;n.uniform2fv(this.addr,e),dn(t,e)}}function Nb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(hn(t,e))return;n.uniform3fv(this.addr,e),dn(t,e)}}function Bb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(hn(t,e))return;n.uniform4fv(this.addr,e),dn(t,e)}}function Ob(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(hn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),dn(t,e)}else{if(hn(t,i))return;Tm.set(i),n.uniformMatrix2fv(this.addr,!1,Tm),dn(t,i)}}function kb(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(hn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),dn(t,e)}else{if(hn(t,i))return;wm.set(i),n.uniformMatrix3fv(this.addr,!1,wm),dn(t,i)}}function zb(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(hn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),dn(t,e)}else{if(hn(t,i))return;Mm.set(i),n.uniformMatrix4fv(this.addr,!1,Mm),dn(t,i)}}function Vb(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Hb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(hn(t,e))return;n.uniform2iv(this.addr,e),dn(t,e)}}function Gb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(hn(t,e))return;n.uniform3iv(this.addr,e),dn(t,e)}}function Wb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(hn(t,e))return;n.uniform4iv(this.addr,e),dn(t,e)}}function qb(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Xb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(hn(t,e))return;n.uniform2uiv(this.addr,e),dn(t,e)}}function Yb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(hn(t,e))return;n.uniform3uiv(this.addr,e),dn(t,e)}}function $b(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(hn(t,e))return;n.uniform4uiv(this.addr,e),dn(t,e)}}function Kb(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(_m.compareFunction=kh,r=_m):r=Om,t.setTexture2D(e||r,s)}function Jb(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||zm,s)}function Zb(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||Vm,s)}function jb(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||km,s)}function Qb(n){switch(n){case 5126:return Ub;case 35664:return Fb;case 35665:return Nb;case 35666:return Bb;case 35674:return Ob;case 35675:return kb;case 35676:return zb;case 5124:case 35670:return Vb;case 35667:case 35671:return Hb;case 35668:case 35672:return Gb;case 35669:case 35673:return Wb;case 5125:return qb;case 36294:return Xb;case 36295:return Yb;case 36296:return $b;case 35678:case 36198:case 36298:case 36306:case 35682:return Kb;case 35679:case 36299:case 36307:return Jb;case 35680:case 36300:case 36308:case 36293:return Zb;case 36289:case 36303:case 36311:case 36292:return jb}}function eS(n,e){n.uniform1fv(this.addr,e)}function tS(n,e){let t=$r(e,this.size,2);n.uniform2fv(this.addr,t)}function nS(n,e){let t=$r(e,this.size,3);n.uniform3fv(this.addr,t)}function iS(n,e){let t=$r(e,this.size,4);n.uniform4fv(this.addr,t)}function sS(n,e){let t=$r(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function rS(n,e){let t=$r(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function oS(n,e){let t=$r(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function aS(n,e){n.uniform1iv(this.addr,e)}function cS(n,e){n.uniform2iv(this.addr,e)}function lS(n,e){n.uniform3iv(this.addr,e)}function uS(n,e){n.uniform4iv(this.addr,e)}function hS(n,e){n.uniform1uiv(this.addr,e)}function dS(n,e){n.uniform2uiv(this.addr,e)}function fS(n,e){n.uniform3uiv(this.addr,e)}function pS(n,e){n.uniform4uiv(this.addr,e)}function mS(n,e,t){let i=this.cache,s=e.length,r=Ll(t,s);hn(i,r)||(n.uniform1iv(this.addr,r),dn(i,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Om,r[o])}function gS(n,e,t){let i=this.cache,s=e.length,r=Ll(t,s);hn(i,r)||(n.uniform1iv(this.addr,r),dn(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||zm,r[o])}function yS(n,e,t){let i=this.cache,s=e.length,r=Ll(t,s);hn(i,r)||(n.uniform1iv(this.addr,r),dn(i,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Vm,r[o])}function vS(n,e,t){let i=this.cache,s=e.length,r=Ll(t,s);hn(i,r)||(n.uniform1iv(this.addr,r),dn(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||km,r[o])}function xS(n){switch(n){case 5126:return eS;case 35664:return tS;case 35665:return nS;case 35666:return iS;case 35674:return sS;case 35675:return rS;case 35676:return oS;case 5124:case 35670:return aS;case 35667:case 35671:return cS;case 35668:case 35672:return lS;case 35669:case 35673:return uS;case 5125:return hS;case 36294:return dS;case 36295:return fS;case 36296:return pS;case 35678:case 36198:case 36298:case 36306:case 35682:return mS;case 35679:case 36299:case 36307:return gS;case 35680:case 36300:case 36308:case 36293:return yS;case 36289:case 36303:case 36311:case 36292:return vS}}var Qh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Qb(t.type)}},ed=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=xS(t.type)}},td=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},jh=/(\w+)(\])?(\[|\.)?/g;function Em(n,e){n.seq.push(e),n.map[e.id]=e}function _S(n,e,t){let i=n.name,s=i.length;for(jh.lastIndex=0;;){let r=jh.exec(i),o=jh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Em(t,c===void 0?new Qh(a,n,e):new ed(a,n,e));break}else{let d=t.map[a];d===void 0&&(d=new td(a),Em(t,d)),t=d}}}var Yr=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);_S(r,o,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function Am(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var bS=37297,SS=0;function MS(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var Rm=new Mt;function wS(n){Nt._getMatrix(Rm,Nt.workingColorSpace,n);let e=`mat3( ${Rm.elements.map(t=>t.toFixed(4))} )`;switch(Nt.getTransfer(n)){case Po:return[e,"LinearTransferOETF"];case kt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Cm(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+MS(n.getShaderSource(e),a)}else return r}function TS(n,e){let t=wS(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function ES(n,e){let t;switch(e){case Gp:t="Linear";break;case Wp:t="Reinhard";break;case qp:t="Cineon";break;case Xp:t="ACESFilmic";break;case $p:t="AgX";break;case Kp:t="Neutral";break;case Yp:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Pl=new he;function AS(){Nt.getLuminanceCoefficients(Pl);let n=Pl.x.toFixed(4),e=Pl.y.toFixed(4),t=Pl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function RS(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(na).join(`
`)}function CS(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function PS(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function na(n){return n!==""}function Pm(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Im(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var IS=/^[ \t]*#include +<([\w\d./]+)>/gm;function nd(n){return n.replace(IS,LS)}var DS=new Map;function LS(n,e){let t=Tt[e];if(t===void 0){let i=DS.get(e);if(i!==void 0)t=Tt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return nd(t)}var US=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Dm(n){return n.replace(US,FS)}function FS(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Lm(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function NS(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Th?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Sp?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Mi&&(e="SHADOWMAP_TYPE_VSM"),e}function BS(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Gs:case Ws:e="ENVMAP_TYPE_CUBE";break;case Jo:e="ENVMAP_TYPE_CUBE_UV";break}return e}function OS(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Ws:e="ENVMAP_MODE_REFRACTION";break}return e}function kS(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Rh:e="ENVMAP_BLENDING_MULTIPLY";break;case Vp:e="ENVMAP_BLENDING_MIX";break;case Hp:e="ENVMAP_BLENDING_ADD";break}return e}function zS(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function VS(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=NS(t),c=BS(t),u=OS(t),d=kS(t),h=zS(t),p=RS(t),g=CS(r),y=s.createProgram(),m,f,S=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(na).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(na).join(`
`),f.length>0&&(f+=`
`)):(m=[Lm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(na).join(`
`),f=[Lm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Zi?"#define TONE_MAPPING":"",t.toneMapping!==Zi?Tt.tonemapping_pars_fragment:"",t.toneMapping!==Zi?ES("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Tt.colorspace_pars_fragment,TS("linearToOutputTexel",t.outputColorSpace),AS(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(na).join(`
`)),o=nd(o),o=Pm(o,t),o=Im(o,t),a=nd(a),a=Pm(a,t),a=Im(a,t),o=Dm(o),a=Dm(a),t.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",t.glslVersion===Vh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Vh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let M=S+m+o,b=S+f+a,R=Am(s,s.VERTEX_SHADER,M),I=Am(s,s.FRAGMENT_SHADER,b);s.attachShader(y,R),s.attachShader(y,I),t.index0AttributeName!==void 0?s.bindAttribLocation(y,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function D(L){if(n.debug.checkShaderErrors){let z=s.getProgramInfoLog(y)||"",N=s.getShaderInfoLog(R)||"",O=s.getShaderInfoLog(I)||"",G=z.trim(),U=N.trim(),W=O.trim(),B=!0,Y=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(B=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,y,R,I);else{let Q=Cm(s,R,"vertex"),Me=Cm(s,I,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+G+`
`+Q+`
`+Me)}else G!==""?console.warn("THREE.WebGLProgram: Program Info Log:",G):(U===""||W==="")&&(Y=!1);Y&&(L.diagnostics={runnable:B,programLog:G,vertexShader:{log:U,prefix:m},fragmentShader:{log:W,prefix:f}})}s.deleteShader(R),s.deleteShader(I),E=new Yr(s,y),v=PS(s,y)}let E;this.getUniforms=function(){return E===void 0&&D(this),E};let v;this.getAttributes=function(){return v===void 0&&D(this),v};let _=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=s.getProgramParameter(y,bS)),_},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=SS++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=R,this.fragmentShader=I,this}var HS=0,id=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new sd(e),t.set(e,i)),i}},sd=class{constructor(e){this.id=HS++,this.code=e,this.usedTimes=0}};function GS(n,e,t,i,s,r,o){let a=new Uo,l=new id,c=new Set,u=[],d=s.logarithmicDepthBuffer,h=s.vertexTextures,p=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(v){return c.add(v),v===0?"uv":`uv${v}`}function m(v,_,L,z,N){let O=z.fog,G=N.geometry,U=v.isMeshStandardMaterial?z.environment:null,W=(v.isMeshStandardMaterial?t:e).get(v.envMap||U),B=W&&W.mapping===Jo?W.image.height:null,Y=g[v.type];v.precision!==null&&(p=s.getMaxPrecision(v.precision),p!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",p,"instead."));let Q=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,Me=Q!==void 0?Q.length:0,we=0;G.morphAttributes.position!==void 0&&(we=1),G.morphAttributes.normal!==void 0&&(we=2),G.morphAttributes.color!==void 0&&(we=3);let De,_e,Be,de;if(Y){let ht=wi[Y];De=ht.vertexShader,_e=ht.fragmentShader}else De=v.vertexShader,_e=v.fragmentShader,l.update(v),Be=l.getVertexShaderID(v),de=l.getFragmentShaderID(v);let J=n.getRenderTarget(),Se=n.state.buffers.depth.getReversed(),Le=N.isInstancedMesh===!0,q=N.isBatchedMesh===!0,se=!!v.map,ge=!!v.matcap,x=!!W,te=!!v.aoMap,be=!!v.lightMap,V=!!v.bumpMap,K=!!v.normalMap,ae=!!v.displacementMap,ce=!!v.emissiveMap,ke=!!v.metalnessMap,Pe=!!v.roughnessMap,Ue=v.anisotropy>0,F=v.clearcoat>0,w=v.dispersion>0,j=v.iridescence>0,H=v.sheen>0,ie=v.transmission>0,ne=Ue&&!!v.anisotropyMap,P=F&&!!v.clearcoatMap,X=F&&!!v.clearcoatNormalMap,ee=F&&!!v.clearcoatRoughnessMap,fe=j&&!!v.iridescenceMap,le=j&&!!v.iridescenceThicknessMap,ye=H&&!!v.sheenColorMap,Ee=H&&!!v.sheenRoughnessMap,Ce=!!v.specularMap,Ie=!!v.specularColorMap,rt=!!v.specularIntensityMap,$=ie&&!!v.transmissionMap,Fe=ie&&!!v.thicknessMap,Ne=!!v.gradientMap,Xe=!!v.alphaMap,Te=v.alphaTest>0,ve=!!v.alphaHash,We=!!v.extensions,Ze=Zi;v.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(Ze=n.toneMapping);let ut={shaderID:Y,shaderType:v.type,shaderName:v.name,vertexShader:De,fragmentShader:_e,defines:v.defines,customVertexShaderID:Be,customFragmentShaderID:de,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:p,batching:q,batchingColor:q&&N._colorsTexture!==null,instancing:Le,instancingColor:Le&&N.instanceColor!==null,instancingMorph:Le&&N.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:J===null?n.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:Ns,alphaToCoverage:!!v.alphaToCoverage,map:se,matcap:ge,envMap:x,envMapMode:x&&W.mapping,envMapCubeUVHeight:B,aoMap:te,lightMap:be,bumpMap:V,normalMap:K,displacementMap:h&&ae,emissiveMap:ce,normalMapObjectSpace:K&&v.normalMapType===em,normalMapTangentSpace:K&&v.normalMapType===Oh,metalnessMap:ke,roughnessMap:Pe,anisotropy:Ue,anisotropyMap:ne,clearcoat:F,clearcoatMap:P,clearcoatNormalMap:X,clearcoatRoughnessMap:ee,dispersion:w,iridescence:j,iridescenceMap:fe,iridescenceThicknessMap:le,sheen:H,sheenColorMap:ye,sheenRoughnessMap:Ee,specularMap:Ce,specularColorMap:Ie,specularIntensityMap:rt,transmission:ie,transmissionMap:$,thicknessMap:Fe,gradientMap:Ne,opaque:v.transparent===!1&&v.blending===Us&&v.alphaToCoverage===!1,alphaMap:Xe,alphaTest:Te,alphaHash:ve,combine:v.combine,mapUv:se&&y(v.map.channel),aoMapUv:te&&y(v.aoMap.channel),lightMapUv:be&&y(v.lightMap.channel),bumpMapUv:V&&y(v.bumpMap.channel),normalMapUv:K&&y(v.normalMap.channel),displacementMapUv:ae&&y(v.displacementMap.channel),emissiveMapUv:ce&&y(v.emissiveMap.channel),metalnessMapUv:ke&&y(v.metalnessMap.channel),roughnessMapUv:Pe&&y(v.roughnessMap.channel),anisotropyMapUv:ne&&y(v.anisotropyMap.channel),clearcoatMapUv:P&&y(v.clearcoatMap.channel),clearcoatNormalMapUv:X&&y(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ee&&y(v.clearcoatRoughnessMap.channel),iridescenceMapUv:fe&&y(v.iridescenceMap.channel),iridescenceThicknessMapUv:le&&y(v.iridescenceThicknessMap.channel),sheenColorMapUv:ye&&y(v.sheenColorMap.channel),sheenRoughnessMapUv:Ee&&y(v.sheenRoughnessMap.channel),specularMapUv:Ce&&y(v.specularMap.channel),specularColorMapUv:Ie&&y(v.specularColorMap.channel),specularIntensityMapUv:rt&&y(v.specularIntensityMap.channel),transmissionMapUv:$&&y(v.transmissionMap.channel),thicknessMapUv:Fe&&y(v.thicknessMap.channel),alphaMapUv:Xe&&y(v.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(K||Ue),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!G.attributes.uv&&(se||Xe),fog:!!O,useFog:v.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:v.flatShading===!0&&v.wireframe===!1,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Se,skinning:N.isSkinnedMesh===!0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:Me,morphTextureStride:we,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:v.dithering,shadowMapEnabled:n.shadowMap.enabled&&L.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ze,decodeVideoTexture:se&&v.map.isVideoTexture===!0&&Nt.getTransfer(v.map.colorSpace)===kt,decodeVideoTextureEmissive:ce&&v.emissiveMap.isVideoTexture===!0&&Nt.getTransfer(v.emissiveMap.colorSpace)===kt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Dn,flipSided:v.side===In,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:We&&v.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(We&&v.extensions.multiDraw===!0||q)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return ut.vertexUv1s=c.has(1),ut.vertexUv2s=c.has(2),ut.vertexUv3s=c.has(3),c.clear(),ut}function f(v){let _=[];if(v.shaderID?_.push(v.shaderID):(_.push(v.customVertexShaderID),_.push(v.customFragmentShaderID)),v.defines!==void 0)for(let L in v.defines)_.push(L),_.push(v.defines[L]);return v.isRawShaderMaterial===!1&&(S(_,v),M(_,v),_.push(n.outputColorSpace)),_.push(v.customProgramCacheKey),_.join()}function S(v,_){v.push(_.precision),v.push(_.outputColorSpace),v.push(_.envMapMode),v.push(_.envMapCubeUVHeight),v.push(_.mapUv),v.push(_.alphaMapUv),v.push(_.lightMapUv),v.push(_.aoMapUv),v.push(_.bumpMapUv),v.push(_.normalMapUv),v.push(_.displacementMapUv),v.push(_.emissiveMapUv),v.push(_.metalnessMapUv),v.push(_.roughnessMapUv),v.push(_.anisotropyMapUv),v.push(_.clearcoatMapUv),v.push(_.clearcoatNormalMapUv),v.push(_.clearcoatRoughnessMapUv),v.push(_.iridescenceMapUv),v.push(_.iridescenceThicknessMapUv),v.push(_.sheenColorMapUv),v.push(_.sheenRoughnessMapUv),v.push(_.specularMapUv),v.push(_.specularColorMapUv),v.push(_.specularIntensityMapUv),v.push(_.transmissionMapUv),v.push(_.thicknessMapUv),v.push(_.combine),v.push(_.fogExp2),v.push(_.sizeAttenuation),v.push(_.morphTargetsCount),v.push(_.morphAttributeCount),v.push(_.numDirLights),v.push(_.numPointLights),v.push(_.numSpotLights),v.push(_.numSpotLightMaps),v.push(_.numHemiLights),v.push(_.numRectAreaLights),v.push(_.numDirLightShadows),v.push(_.numPointLightShadows),v.push(_.numSpotLightShadows),v.push(_.numSpotLightShadowsWithMaps),v.push(_.numLightProbes),v.push(_.shadowMapType),v.push(_.toneMapping),v.push(_.numClippingPlanes),v.push(_.numClipIntersection),v.push(_.depthPacking)}function M(v,_){a.disableAll(),_.supportsVertexTextures&&a.enable(0),_.instancing&&a.enable(1),_.instancingColor&&a.enable(2),_.instancingMorph&&a.enable(3),_.matcap&&a.enable(4),_.envMap&&a.enable(5),_.normalMapObjectSpace&&a.enable(6),_.normalMapTangentSpace&&a.enable(7),_.clearcoat&&a.enable(8),_.iridescence&&a.enable(9),_.alphaTest&&a.enable(10),_.vertexColors&&a.enable(11),_.vertexAlphas&&a.enable(12),_.vertexUv1s&&a.enable(13),_.vertexUv2s&&a.enable(14),_.vertexUv3s&&a.enable(15),_.vertexTangents&&a.enable(16),_.anisotropy&&a.enable(17),_.alphaHash&&a.enable(18),_.batching&&a.enable(19),_.dispersion&&a.enable(20),_.batchingColor&&a.enable(21),_.gradientMap&&a.enable(22),v.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reversedDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),v.push(a.mask)}function b(v){let _=g[v.type],L;if(_){let z=wi[_];L=hm.clone(z.uniforms)}else L=v.uniforms;return L}function R(v,_){let L;for(let z=0,N=u.length;z<N;z++){let O=u[z];if(O.cacheKey===_){L=O,++L.usedTimes;break}}return L===void 0&&(L=new VS(n,_,v,r),u.push(L)),L}function I(v){if(--v.usedTimes===0){let _=u.indexOf(v);u[_]=u[u.length-1],u.pop(),v.destroy()}}function D(v){l.remove(v)}function E(){l.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:b,acquireProgram:R,releaseProgram:I,releaseShaderCache:D,programs:u,dispose:E}}function WS(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function qS(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Um(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Fm(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(d,h,p,g,y,m){let f=n[e];return f===void 0?(f={id:d.id,object:d,geometry:h,material:p,groupOrder:g,renderOrder:d.renderOrder,z:y,group:m},n[e]=f):(f.id=d.id,f.object=d,f.geometry=h,f.material=p,f.groupOrder=g,f.renderOrder=d.renderOrder,f.z=y,f.group=m),e++,f}function a(d,h,p,g,y,m){let f=o(d,h,p,g,y,m);p.transmission>0?i.push(f):p.transparent===!0?s.push(f):t.push(f)}function l(d,h,p,g,y,m){let f=o(d,h,p,g,y,m);p.transmission>0?i.unshift(f):p.transparent===!0?s.unshift(f):t.unshift(f)}function c(d,h){t.length>1&&t.sort(d||qS),i.length>1&&i.sort(h||Um),s.length>1&&s.sort(h||Um)}function u(){for(let d=e,h=n.length;d<h;d++){let p=n[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:u,sort:c}}function XS(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new Fm,n.set(i,[o])):s>=r.length?(o=new Fm,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function YS(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new he,color:new St};break;case"SpotLight":t={position:new he,direction:new he,color:new St,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new he,color:new St,distance:0,decay:0};break;case"HemisphereLight":t={direction:new he,skyColor:new St,groundColor:new St};break;case"RectAreaLight":t={color:new St,position:new he,halfWidth:new he,halfHeight:new he};break}return n[e.id]=t,t}}}function $S(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var KS=0;function JS(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function ZS(n){let e=new YS,t=$S(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new he);let s=new he,r=new Ut,o=new Ut;function a(c){let u=0,d=0,h=0;for(let v=0;v<9;v++)i.probe[v].set(0,0,0);let p=0,g=0,y=0,m=0,f=0,S=0,M=0,b=0,R=0,I=0,D=0;c.sort(JS);for(let v=0,_=c.length;v<_;v++){let L=c[v],z=L.color,N=L.intensity,O=L.distance,G=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)u+=z.r*N,d+=z.g*N,h+=z.b*N;else if(L.isLightProbe){for(let U=0;U<9;U++)i.probe[U].addScaledVector(L.sh.coefficients[U],N);D++}else if(L.isDirectionalLight){let U=e.get(L);if(U.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let W=L.shadow,B=t.get(L);B.shadowIntensity=W.intensity,B.shadowBias=W.bias,B.shadowNormalBias=W.normalBias,B.shadowRadius=W.radius,B.shadowMapSize=W.mapSize,i.directionalShadow[p]=B,i.directionalShadowMap[p]=G,i.directionalShadowMatrix[p]=L.shadow.matrix,S++}i.directional[p]=U,p++}else if(L.isSpotLight){let U=e.get(L);U.position.setFromMatrixPosition(L.matrixWorld),U.color.copy(z).multiplyScalar(N),U.distance=O,U.coneCos=Math.cos(L.angle),U.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),U.decay=L.decay,i.spot[y]=U;let W=L.shadow;if(L.map&&(i.spotLightMap[R]=L.map,R++,W.updateMatrices(L),L.castShadow&&I++),i.spotLightMatrix[y]=W.matrix,L.castShadow){let B=t.get(L);B.shadowIntensity=W.intensity,B.shadowBias=W.bias,B.shadowNormalBias=W.normalBias,B.shadowRadius=W.radius,B.shadowMapSize=W.mapSize,i.spotShadow[y]=B,i.spotShadowMap[y]=G,b++}y++}else if(L.isRectAreaLight){let U=e.get(L);U.color.copy(z).multiplyScalar(N),U.halfWidth.set(L.width*.5,0,0),U.halfHeight.set(0,L.height*.5,0),i.rectArea[m]=U,m++}else if(L.isPointLight){let U=e.get(L);if(U.color.copy(L.color).multiplyScalar(L.intensity),U.distance=L.distance,U.decay=L.decay,L.castShadow){let W=L.shadow,B=t.get(L);B.shadowIntensity=W.intensity,B.shadowBias=W.bias,B.shadowNormalBias=W.normalBias,B.shadowRadius=W.radius,B.shadowMapSize=W.mapSize,B.shadowCameraNear=W.camera.near,B.shadowCameraFar=W.camera.far,i.pointShadow[g]=B,i.pointShadowMap[g]=G,i.pointShadowMatrix[g]=L.shadow.matrix,M++}i.point[g]=U,g++}else if(L.isHemisphereLight){let U=e.get(L);U.skyColor.copy(L.color).multiplyScalar(N),U.groundColor.copy(L.groundColor).multiplyScalar(N),i.hemi[f]=U,f++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=et.LTC_FLOAT_1,i.rectAreaLTC2=et.LTC_FLOAT_2):(i.rectAreaLTC1=et.LTC_HALF_1,i.rectAreaLTC2=et.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=d,i.ambient[2]=h;let E=i.hash;(E.directionalLength!==p||E.pointLength!==g||E.spotLength!==y||E.rectAreaLength!==m||E.hemiLength!==f||E.numDirectionalShadows!==S||E.numPointShadows!==M||E.numSpotShadows!==b||E.numSpotMaps!==R||E.numLightProbes!==D)&&(i.directional.length=p,i.spot.length=y,i.rectArea.length=m,i.point.length=g,i.hemi.length=f,i.directionalShadow.length=S,i.directionalShadowMap.length=S,i.pointShadow.length=M,i.pointShadowMap.length=M,i.spotShadow.length=b,i.spotShadowMap.length=b,i.directionalShadowMatrix.length=S,i.pointShadowMatrix.length=M,i.spotLightMatrix.length=b+R-I,i.spotLightMap.length=R,i.numSpotLightShadowsWithMaps=I,i.numLightProbes=D,E.directionalLength=p,E.pointLength=g,E.spotLength=y,E.rectAreaLength=m,E.hemiLength=f,E.numDirectionalShadows=S,E.numPointShadows=M,E.numSpotShadows=b,E.numSpotMaps=R,E.numLightProbes=D,i.version=KS++)}function l(c,u){let d=0,h=0,p=0,g=0,y=0,m=u.matrixWorldInverse;for(let f=0,S=c.length;f<S;f++){let M=c[f];if(M.isDirectionalLight){let b=i.directional[d];b.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(m),d++}else if(M.isSpotLight){let b=i.spot[p];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(m),b.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(m),p++}else if(M.isRectAreaLight){let b=i.rectArea[g];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(m),o.identity(),r.copy(M.matrixWorld),r.premultiply(m),o.extractRotation(r),b.halfWidth.set(M.width*.5,0,0),b.halfHeight.set(0,M.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),g++}else if(M.isPointLight){let b=i.point[h];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(m),h++}else if(M.isHemisphereLight){let b=i.hemi[y];b.direction.setFromMatrixPosition(M.matrixWorld),b.direction.transformDirection(m),y++}}}return{setup:a,setupView:l,state:i}}function Nm(n){let e=new ZS(n),t=[],i=[];function s(u){c.camera=u,t.length=0,i.length=0}function r(u){t.push(u)}function o(u){i.push(u)}function a(){e.setup(t)}function l(u){e.setupView(t,u)}let c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function jS(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Nm(n),e.set(s,[a])):r>=o.length?(a=new Nm(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var QS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,eM=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function tM(n,e,t){let i=new Or,s=new xt,r=new xt,o=new Wt,a=new kr({depthPacking:Qp}),l=new Ac,c={},u=t.maxTextureSize,d={[Hi]:In,[In]:Hi,[Dn]:Dn},h=new nn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new xt},radius:{value:4}},vertexShader:QS,fragmentShader:eM}),p=h.clone();p.defines.HORIZONTAL_PASS=1;let g=new pn;g.setAttribute("position",new Kt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Jt(g,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Th;let f=this.type;this.render=function(I,D,E){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||I.length===0)return;let v=n.getRenderTarget(),_=n.getActiveCubeFace(),L=n.getActiveMipmapLevel(),z=n.state;z.setBlending(Ki),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let N=f!==Mi&&this.type===Mi,O=f===Mi&&this.type!==Mi;for(let G=0,U=I.length;G<U;G++){let W=I[G],B=W.shadow;if(B===void 0){console.warn("THREE.WebGLShadowMap:",W,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let Y=B.getFrameExtents();if(s.multiply(Y),r.copy(B.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/Y.x),s.x=r.x*Y.x,B.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/Y.y),s.y=r.y*Y.y,B.mapSize.y=r.y)),B.map===null||N===!0||O===!0){let Me=this.type!==Mi?{minFilter:Mn,magFilter:Mn}:{};B.map!==null&&B.map.dispose(),B.map=new Fn(s.x,s.y,Me),B.map.texture.name=W.name+".shadowMap",B.camera.updateProjectionMatrix()}n.setRenderTarget(B.map),n.clear();let Q=B.getViewportCount();for(let Me=0;Me<Q;Me++){let we=B.getViewport(Me);o.set(r.x*we.x,r.y*we.y,r.x*we.z,r.y*we.w),z.viewport(o),B.updateMatrices(W,Me),i=B.getFrustum(),b(D,E,B.camera,W,this.type)}B.isPointLightShadow!==!0&&this.type===Mi&&S(B,E),B.needsUpdate=!1}f=this.type,m.needsUpdate=!1,n.setRenderTarget(v,_,L)};function S(I,D){let E=e.update(y);h.defines.VSM_SAMPLES!==I.blurSamples&&(h.defines.VSM_SAMPLES=I.blurSamples,p.defines.VSM_SAMPLES=I.blurSamples,h.needsUpdate=!0,p.needsUpdate=!0),I.mapPass===null&&(I.mapPass=new Fn(s.x,s.y)),h.uniforms.shadow_pass.value=I.map.texture,h.uniforms.resolution.value=I.mapSize,h.uniforms.radius.value=I.radius,n.setRenderTarget(I.mapPass),n.clear(),n.renderBufferDirect(D,null,E,h,y,null),p.uniforms.shadow_pass.value=I.mapPass.texture,p.uniforms.resolution.value=I.mapSize,p.uniforms.radius.value=I.radius,n.setRenderTarget(I.map),n.clear(),n.renderBufferDirect(D,null,E,p,y,null)}function M(I,D,E,v){let _=null,L=E.isPointLight===!0?I.customDistanceMaterial:I.customDepthMaterial;if(L!==void 0)_=L;else if(_=E.isPointLight===!0?l:a,n.localClippingEnabled&&D.clipShadows===!0&&Array.isArray(D.clippingPlanes)&&D.clippingPlanes.length!==0||D.displacementMap&&D.displacementScale!==0||D.alphaMap&&D.alphaTest>0||D.map&&D.alphaTest>0||D.alphaToCoverage===!0){let z=_.uuid,N=D.uuid,O=c[z];O===void 0&&(O={},c[z]=O);let G=O[N];G===void 0&&(G=_.clone(),O[N]=G,D.addEventListener("dispose",R)),_=G}if(_.visible=D.visible,_.wireframe=D.wireframe,v===Mi?_.side=D.shadowSide!==null?D.shadowSide:D.side:_.side=D.shadowSide!==null?D.shadowSide:d[D.side],_.alphaMap=D.alphaMap,_.alphaTest=D.alphaToCoverage===!0?.5:D.alphaTest,_.map=D.map,_.clipShadows=D.clipShadows,_.clippingPlanes=D.clippingPlanes,_.clipIntersection=D.clipIntersection,_.displacementMap=D.displacementMap,_.displacementScale=D.displacementScale,_.displacementBias=D.displacementBias,_.wireframeLinewidth=D.wireframeLinewidth,_.linewidth=D.linewidth,E.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let z=n.properties.get(_);z.light=E}return _}function b(I,D,E,v,_){if(I.visible===!1)return;if(I.layers.test(D.layers)&&(I.isMesh||I.isLine||I.isPoints)&&(I.castShadow||I.receiveShadow&&_===Mi)&&(!I.frustumCulled||i.intersectsObject(I))){I.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,I.matrixWorld);let N=e.update(I),O=I.material;if(Array.isArray(O)){let G=N.groups;for(let U=0,W=G.length;U<W;U++){let B=G[U],Y=O[B.materialIndex];if(Y&&Y.visible){let Q=M(I,Y,v,_);I.onBeforeShadow(n,I,D,E,N,Q,B),n.renderBufferDirect(E,null,N,Q,I,B),I.onAfterShadow(n,I,D,E,N,Q,B)}}}else if(O.visible){let G=M(I,O,v,_);I.onBeforeShadow(n,I,D,E,N,G,null),n.renderBufferDirect(E,null,N,G,I,null),I.onAfterShadow(n,I,D,E,N,G,null)}}let z=I.children;for(let N=0,O=z.length;N<O;N++)b(z[N],D,E,v,_)}function R(I){I.target.removeEventListener("dispose",R);for(let E in c){let v=c[E],_=I.target.uuid;_ in v&&(v[_].dispose(),delete v[_])}}}var nM={[Oc]:kc,[zc]:Gc,[Vc]:Wc,[Fs]:Hc,[kc]:Oc,[Gc]:zc,[Wc]:Vc,[Hc]:Fs};function iM(n,e){function t(){let $=!1,Fe=new Wt,Ne=null,Xe=new Wt(0,0,0,0);return{setMask:function(Te){Ne!==Te&&!$&&(n.colorMask(Te,Te,Te,Te),Ne=Te)},setLocked:function(Te){$=Te},setClear:function(Te,ve,We,Ze,ut){ut===!0&&(Te*=Ze,ve*=Ze,We*=Ze),Fe.set(Te,ve,We,Ze),Xe.equals(Fe)===!1&&(n.clearColor(Te,ve,We,Ze),Xe.copy(Fe))},reset:function(){$=!1,Ne=null,Xe.set(-1,0,0,0)}}}function i(){let $=!1,Fe=!1,Ne=null,Xe=null,Te=null;return{setReversed:function(ve){if(Fe!==ve){let We=e.get("EXT_clip_control");ve?We.clipControlEXT(We.LOWER_LEFT_EXT,We.ZERO_TO_ONE_EXT):We.clipControlEXT(We.LOWER_LEFT_EXT,We.NEGATIVE_ONE_TO_ONE_EXT),Fe=ve;let Ze=Te;Te=null,this.setClear(Ze)}},getReversed:function(){return Fe},setTest:function(ve){ve?J(n.DEPTH_TEST):Se(n.DEPTH_TEST)},setMask:function(ve){Ne!==ve&&!$&&(n.depthMask(ve),Ne=ve)},setFunc:function(ve){if(Fe&&(ve=nM[ve]),Xe!==ve){switch(ve){case Oc:n.depthFunc(n.NEVER);break;case kc:n.depthFunc(n.ALWAYS);break;case zc:n.depthFunc(n.LESS);break;case Fs:n.depthFunc(n.LEQUAL);break;case Vc:n.depthFunc(n.EQUAL);break;case Hc:n.depthFunc(n.GEQUAL);break;case Gc:n.depthFunc(n.GREATER);break;case Wc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Xe=ve}},setLocked:function(ve){$=ve},setClear:function(ve){Te!==ve&&(Fe&&(ve=1-ve),n.clearDepth(ve),Te=ve)},reset:function(){$=!1,Ne=null,Xe=null,Te=null,Fe=!1}}}function s(){let $=!1,Fe=null,Ne=null,Xe=null,Te=null,ve=null,We=null,Ze=null,ut=null;return{setTest:function(ht){$||(ht?J(n.STENCIL_TEST):Se(n.STENCIL_TEST))},setMask:function(ht){Fe!==ht&&!$&&(n.stencilMask(ht),Fe=ht)},setFunc:function(ht,Dt,T){(Ne!==ht||Xe!==Dt||Te!==T)&&(n.stencilFunc(ht,Dt,T),Ne=ht,Xe=Dt,Te=T)},setOp:function(ht,Dt,T){(ve!==ht||We!==Dt||Ze!==T)&&(n.stencilOp(ht,Dt,T),ve=ht,We=Dt,Ze=T)},setLocked:function(ht){$=ht},setClear:function(ht){ut!==ht&&(n.clearStencil(ht),ut=ht)},reset:function(){$=!1,Fe=null,Ne=null,Xe=null,Te=null,ve=null,We=null,Ze=null,ut=null}}}let r=new t,o=new i,a=new s,l=new WeakMap,c=new WeakMap,u={},d={},h=new WeakMap,p=[],g=null,y=!1,m=null,f=null,S=null,M=null,b=null,R=null,I=null,D=new St(0,0,0),E=0,v=!1,_=null,L=null,z=null,N=null,O=null,G=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,W=0,B=n.getParameter(n.VERSION);B.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(B)[1]),U=W>=1):B.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),U=W>=2);let Y=null,Q={},Me=n.getParameter(n.SCISSOR_BOX),we=n.getParameter(n.VIEWPORT),De=new Wt().fromArray(Me),_e=new Wt().fromArray(we);function Be($,Fe,Ne,Xe){let Te=new Uint8Array(4),ve=n.createTexture();n.bindTexture($,ve),n.texParameteri($,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri($,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let We=0;We<Ne;We++)$===n.TEXTURE_3D||$===n.TEXTURE_2D_ARRAY?n.texImage3D(Fe,0,n.RGBA,1,1,Xe,0,n.RGBA,n.UNSIGNED_BYTE,Te):n.texImage2D(Fe+We,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Te);return ve}let de={};de[n.TEXTURE_2D]=Be(n.TEXTURE_2D,n.TEXTURE_2D,1),de[n.TEXTURE_CUBE_MAP]=Be(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),de[n.TEXTURE_2D_ARRAY]=Be(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),de[n.TEXTURE_3D]=Be(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),J(n.DEPTH_TEST),o.setFunc(Fs),V(!1),K(wh),J(n.CULL_FACE),te(Ki);function J($){u[$]!==!0&&(n.enable($),u[$]=!0)}function Se($){u[$]!==!1&&(n.disable($),u[$]=!1)}function Le($,Fe){return d[$]!==Fe?(n.bindFramebuffer($,Fe),d[$]=Fe,$===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=Fe),$===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=Fe),!0):!1}function q($,Fe){let Ne=p,Xe=!1;if($){Ne=h.get(Fe),Ne===void 0&&(Ne=[],h.set(Fe,Ne));let Te=$.textures;if(Ne.length!==Te.length||Ne[0]!==n.COLOR_ATTACHMENT0){for(let ve=0,We=Te.length;ve<We;ve++)Ne[ve]=n.COLOR_ATTACHMENT0+ve;Ne.length=Te.length,Xe=!0}}else Ne[0]!==n.BACK&&(Ne[0]=n.BACK,Xe=!0);Xe&&n.drawBuffers(Ne)}function se($){return g!==$?(n.useProgram($),g=$,!0):!1}let ge={[ms]:n.FUNC_ADD,[wp]:n.FUNC_SUBTRACT,[Tp]:n.FUNC_REVERSE_SUBTRACT};ge[Ep]=n.MIN,ge[Ap]=n.MAX;let x={[Rp]:n.ZERO,[Cp]:n.ONE,[Pp]:n.SRC_COLOR,[fc]:n.SRC_ALPHA,[Np]:n.SRC_ALPHA_SATURATE,[Up]:n.DST_COLOR,[Dp]:n.DST_ALPHA,[Ip]:n.ONE_MINUS_SRC_COLOR,[pc]:n.ONE_MINUS_SRC_ALPHA,[Fp]:n.ONE_MINUS_DST_COLOR,[Lp]:n.ONE_MINUS_DST_ALPHA,[Bp]:n.CONSTANT_COLOR,[Op]:n.ONE_MINUS_CONSTANT_COLOR,[kp]:n.CONSTANT_ALPHA,[zp]:n.ONE_MINUS_CONSTANT_ALPHA};function te($,Fe,Ne,Xe,Te,ve,We,Ze,ut,ht){if($===Ki){y===!0&&(Se(n.BLEND),y=!1);return}if(y===!1&&(J(n.BLEND),y=!0),$!==Mp){if($!==m||ht!==v){if((f!==ms||b!==ms)&&(n.blendEquation(n.FUNC_ADD),f=ms,b=ms),ht)switch($){case Us:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ji:n.blendFunc(n.ONE,n.ONE);break;case Eh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Ah:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",$);break}else switch($){case Us:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ji:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Eh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ah:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",$);break}S=null,M=null,R=null,I=null,D.set(0,0,0),E=0,m=$,v=ht}return}Te=Te||Fe,ve=ve||Ne,We=We||Xe,(Fe!==f||Te!==b)&&(n.blendEquationSeparate(ge[Fe],ge[Te]),f=Fe,b=Te),(Ne!==S||Xe!==M||ve!==R||We!==I)&&(n.blendFuncSeparate(x[Ne],x[Xe],x[ve],x[We]),S=Ne,M=Xe,R=ve,I=We),(Ze.equals(D)===!1||ut!==E)&&(n.blendColor(Ze.r,Ze.g,Ze.b,ut),D.copy(Ze),E=ut),m=$,v=!1}function be($,Fe){$.side===Dn?Se(n.CULL_FACE):J(n.CULL_FACE);let Ne=$.side===In;Fe&&(Ne=!Ne),V(Ne),$.blending===Us&&$.transparent===!1?te(Ki):te($.blending,$.blendEquation,$.blendSrc,$.blendDst,$.blendEquationAlpha,$.blendSrcAlpha,$.blendDstAlpha,$.blendColor,$.blendAlpha,$.premultipliedAlpha),o.setFunc($.depthFunc),o.setTest($.depthTest),o.setMask($.depthWrite),r.setMask($.colorWrite);let Xe=$.stencilWrite;a.setTest(Xe),Xe&&(a.setMask($.stencilWriteMask),a.setFunc($.stencilFunc,$.stencilRef,$.stencilFuncMask),a.setOp($.stencilFail,$.stencilZFail,$.stencilZPass)),ce($.polygonOffset,$.polygonOffsetFactor,$.polygonOffsetUnits),$.alphaToCoverage===!0?J(n.SAMPLE_ALPHA_TO_COVERAGE):Se(n.SAMPLE_ALPHA_TO_COVERAGE)}function V($){_!==$&&($?n.frontFace(n.CW):n.frontFace(n.CCW),_=$)}function K($){$!==_p?(J(n.CULL_FACE),$!==L&&($===wh?n.cullFace(n.BACK):$===bp?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Se(n.CULL_FACE),L=$}function ae($){$!==z&&(U&&n.lineWidth($),z=$)}function ce($,Fe,Ne){$?(J(n.POLYGON_OFFSET_FILL),(N!==Fe||O!==Ne)&&(n.polygonOffset(Fe,Ne),N=Fe,O=Ne)):Se(n.POLYGON_OFFSET_FILL)}function ke($){$?J(n.SCISSOR_TEST):Se(n.SCISSOR_TEST)}function Pe($){$===void 0&&($=n.TEXTURE0+G-1),Y!==$&&(n.activeTexture($),Y=$)}function Ue($,Fe,Ne){Ne===void 0&&(Y===null?Ne=n.TEXTURE0+G-1:Ne=Y);let Xe=Q[Ne];Xe===void 0&&(Xe={type:void 0,texture:void 0},Q[Ne]=Xe),(Xe.type!==$||Xe.texture!==Fe)&&(Y!==Ne&&(n.activeTexture(Ne),Y=Ne),n.bindTexture($,Fe||de[$]),Xe.type=$,Xe.texture=Fe)}function F(){let $=Q[Y];$!==void 0&&$.type!==void 0&&(n.bindTexture($.type,null),$.type=void 0,$.texture=void 0)}function w(){try{n.compressedTexImage2D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function j(){try{n.compressedTexImage3D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function H(){try{n.texSubImage2D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function ie(){try{n.texSubImage3D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function ne(){try{n.compressedTexSubImage2D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function P(){try{n.compressedTexSubImage3D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function X(){try{n.texStorage2D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function ee(){try{n.texStorage3D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function fe(){try{n.texImage2D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function le(){try{n.texImage3D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function ye($){De.equals($)===!1&&(n.scissor($.x,$.y,$.z,$.w),De.copy($))}function Ee($){_e.equals($)===!1&&(n.viewport($.x,$.y,$.z,$.w),_e.copy($))}function Ce($,Fe){let Ne=c.get(Fe);Ne===void 0&&(Ne=new WeakMap,c.set(Fe,Ne));let Xe=Ne.get($);Xe===void 0&&(Xe=n.getUniformBlockIndex(Fe,$.name),Ne.set($,Xe))}function Ie($,Fe){let Xe=c.get(Fe).get($);l.get(Fe)!==Xe&&(n.uniformBlockBinding(Fe,Xe,$.__bindingPointIndex),l.set(Fe,Xe))}function rt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},Y=null,Q={},d={},h=new WeakMap,p=[],g=null,y=!1,m=null,f=null,S=null,M=null,b=null,R=null,I=null,D=new St(0,0,0),E=0,v=!1,_=null,L=null,z=null,N=null,O=null,De.set(0,0,n.canvas.width,n.canvas.height),_e.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:J,disable:Se,bindFramebuffer:Le,drawBuffers:q,useProgram:se,setBlending:te,setMaterial:be,setFlipSided:V,setCullFace:K,setLineWidth:ae,setPolygonOffset:ce,setScissorTest:ke,activeTexture:Pe,bindTexture:Ue,unbindTexture:F,compressedTexImage2D:w,compressedTexImage3D:j,texImage2D:fe,texImage3D:le,updateUBOMapping:Ce,uniformBlockBinding:Ie,texStorage2D:X,texStorage3D:ee,texSubImage2D:H,texSubImage3D:ie,compressedTexSubImage2D:ne,compressedTexSubImage3D:P,scissor:ye,viewport:Ee,reset:rt}}function sM(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new xt,u=new WeakMap,d,h=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(F,w){return p?new OffscreenCanvas(F,w):Do("canvas")}function y(F,w,j){let H=1,ie=Ue(F);if((ie.width>j||ie.height>j)&&(H=j/Math.max(ie.width,ie.height)),H<1)if(typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&F instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&F instanceof ImageBitmap||typeof VideoFrame<"u"&&F instanceof VideoFrame){let ne=Math.floor(H*ie.width),P=Math.floor(H*ie.height);d===void 0&&(d=g(ne,P));let X=w?g(ne,P):d;return X.width=ne,X.height=P,X.getContext("2d").drawImage(F,0,0,ne,P),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+ne+"x"+P+")."),X}else return"data"in F&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+")."),F;return F}function m(F){return F.generateMipmaps}function f(F){n.generateMipmap(F)}function S(F){return F.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:F.isWebGL3DRenderTarget?n.TEXTURE_3D:F.isWebGLArrayRenderTarget||F.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(F,w,j,H,ie=!1){if(F!==null){if(n[F]!==void 0)return n[F];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+F+"'")}let ne=w;if(w===n.RED&&(j===n.FLOAT&&(ne=n.R32F),j===n.HALF_FLOAT&&(ne=n.R16F),j===n.UNSIGNED_BYTE&&(ne=n.R8)),w===n.RED_INTEGER&&(j===n.UNSIGNED_BYTE&&(ne=n.R8UI),j===n.UNSIGNED_SHORT&&(ne=n.R16UI),j===n.UNSIGNED_INT&&(ne=n.R32UI),j===n.BYTE&&(ne=n.R8I),j===n.SHORT&&(ne=n.R16I),j===n.INT&&(ne=n.R32I)),w===n.RG&&(j===n.FLOAT&&(ne=n.RG32F),j===n.HALF_FLOAT&&(ne=n.RG16F),j===n.UNSIGNED_BYTE&&(ne=n.RG8)),w===n.RG_INTEGER&&(j===n.UNSIGNED_BYTE&&(ne=n.RG8UI),j===n.UNSIGNED_SHORT&&(ne=n.RG16UI),j===n.UNSIGNED_INT&&(ne=n.RG32UI),j===n.BYTE&&(ne=n.RG8I),j===n.SHORT&&(ne=n.RG16I),j===n.INT&&(ne=n.RG32I)),w===n.RGB_INTEGER&&(j===n.UNSIGNED_BYTE&&(ne=n.RGB8UI),j===n.UNSIGNED_SHORT&&(ne=n.RGB16UI),j===n.UNSIGNED_INT&&(ne=n.RGB32UI),j===n.BYTE&&(ne=n.RGB8I),j===n.SHORT&&(ne=n.RGB16I),j===n.INT&&(ne=n.RGB32I)),w===n.RGBA_INTEGER&&(j===n.UNSIGNED_BYTE&&(ne=n.RGBA8UI),j===n.UNSIGNED_SHORT&&(ne=n.RGBA16UI),j===n.UNSIGNED_INT&&(ne=n.RGBA32UI),j===n.BYTE&&(ne=n.RGBA8I),j===n.SHORT&&(ne=n.RGBA16I),j===n.INT&&(ne=n.RGBA32I)),w===n.RGB&&(j===n.UNSIGNED_INT_5_9_9_9_REV&&(ne=n.RGB9_E5),j===n.UNSIGNED_INT_10F_11F_11F_REV&&(ne=n.R11F_G11F_B10F)),w===n.RGBA){let P=ie?Po:Nt.getTransfer(H);j===n.FLOAT&&(ne=n.RGBA32F),j===n.HALF_FLOAT&&(ne=n.RGBA16F),j===n.UNSIGNED_BYTE&&(ne=P===kt?n.SRGB8_ALPHA8:n.RGBA8),j===n.UNSIGNED_SHORT_4_4_4_4&&(ne=n.RGBA4),j===n.UNSIGNED_SHORT_5_5_5_1&&(ne=n.RGB5_A1)}return(ne===n.R16F||ne===n.R32F||ne===n.RG16F||ne===n.RG32F||ne===n.RGBA16F||ne===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ne}function b(F,w){let j;return F?w===null||w===Kn||w===Gr?j=n.DEPTH24_STENCIL8:w===di?j=n.DEPTH32F_STENCIL8:w===Vr&&(j=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Kn||w===Gr?j=n.DEPTH_COMPONENT24:w===di?j=n.DEPTH_COMPONENT32F:w===Vr&&(j=n.DEPTH_COMPONENT16),j}function R(F,w){return m(F)===!0||F.isFramebufferTexture&&F.minFilter!==Mn&&F.minFilter!==zn?Math.log2(Math.max(w.width,w.height))+1:F.mipmaps!==void 0&&F.mipmaps.length>0?F.mipmaps.length:F.isCompressedTexture&&Array.isArray(F.image)?w.mipmaps.length:1}function I(F){let w=F.target;w.removeEventListener("dispose",I),E(w),w.isVideoTexture&&u.delete(w)}function D(F){let w=F.target;w.removeEventListener("dispose",D),_(w)}function E(F){let w=i.get(F);if(w.__webglInit===void 0)return;let j=F.source,H=h.get(j);if(H){let ie=H[w.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&v(F),Object.keys(H).length===0&&h.delete(j)}i.remove(F)}function v(F){let w=i.get(F);n.deleteTexture(w.__webglTexture);let j=F.source,H=h.get(j);delete H[w.__cacheKey],o.memory.textures--}function _(F){let w=i.get(F);if(F.depthTexture&&(F.depthTexture.dispose(),i.remove(F.depthTexture)),F.isWebGLCubeRenderTarget)for(let H=0;H<6;H++){if(Array.isArray(w.__webglFramebuffer[H]))for(let ie=0;ie<w.__webglFramebuffer[H].length;ie++)n.deleteFramebuffer(w.__webglFramebuffer[H][ie]);else n.deleteFramebuffer(w.__webglFramebuffer[H]);w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer[H])}else{if(Array.isArray(w.__webglFramebuffer))for(let H=0;H<w.__webglFramebuffer.length;H++)n.deleteFramebuffer(w.__webglFramebuffer[H]);else n.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&n.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let H=0;H<w.__webglColorRenderbuffer.length;H++)w.__webglColorRenderbuffer[H]&&n.deleteRenderbuffer(w.__webglColorRenderbuffer[H]);w.__webglDepthRenderbuffer&&n.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let j=F.textures;for(let H=0,ie=j.length;H<ie;H++){let ne=i.get(j[H]);ne.__webglTexture&&(n.deleteTexture(ne.__webglTexture),o.memory.textures--),i.remove(j[H])}i.remove(F)}let L=0;function z(){L=0}function N(){let F=L;return F>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+F+" texture units while this GPU supports only "+s.maxTextures),L+=1,F}function O(F){let w=[];return w.push(F.wrapS),w.push(F.wrapT),w.push(F.wrapR||0),w.push(F.magFilter),w.push(F.minFilter),w.push(F.anisotropy),w.push(F.internalFormat),w.push(F.format),w.push(F.type),w.push(F.generateMipmaps),w.push(F.premultiplyAlpha),w.push(F.flipY),w.push(F.unpackAlignment),w.push(F.colorSpace),w.join()}function G(F,w){let j=i.get(F);if(F.isVideoTexture&&ke(F),F.isRenderTargetTexture===!1&&F.isExternalTexture!==!0&&F.version>0&&j.__version!==F.version){let H=F.image;if(H===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(H.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{de(j,F,w);return}}else F.isExternalTexture&&(j.__webglTexture=F.sourceTexture?F.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,j.__webglTexture,n.TEXTURE0+w)}function U(F,w){let j=i.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&j.__version!==F.version){de(j,F,w);return}t.bindTexture(n.TEXTURE_2D_ARRAY,j.__webglTexture,n.TEXTURE0+w)}function W(F,w){let j=i.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&j.__version!==F.version){de(j,F,w);return}t.bindTexture(n.TEXTURE_3D,j.__webglTexture,n.TEXTURE0+w)}function B(F,w){let j=i.get(F);if(F.version>0&&j.__version!==F.version){J(j,F,w);return}t.bindTexture(n.TEXTURE_CUBE_MAP,j.__webglTexture,n.TEXTURE0+w)}let Y={[Pr]:n.REPEAT,[ps]:n.CLAMP_TO_EDGE,[mc]:n.MIRRORED_REPEAT},Q={[Mn]:n.NEAREST,[Zp]:n.NEAREST_MIPMAP_NEAREST,[Zo]:n.NEAREST_MIPMAP_LINEAR,[zn]:n.LINEAR,[Yc]:n.LINEAR_MIPMAP_NEAREST,[$n]:n.LINEAR_MIPMAP_LINEAR},Me={[tm]:n.NEVER,[am]:n.ALWAYS,[nm]:n.LESS,[kh]:n.LEQUAL,[im]:n.EQUAL,[om]:n.GEQUAL,[sm]:n.GREATER,[rm]:n.NOTEQUAL};function we(F,w){if(w.type===di&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===zn||w.magFilter===Yc||w.magFilter===Zo||w.magFilter===$n||w.minFilter===zn||w.minFilter===Yc||w.minFilter===Zo||w.minFilter===$n)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(F,n.TEXTURE_WRAP_S,Y[w.wrapS]),n.texParameteri(F,n.TEXTURE_WRAP_T,Y[w.wrapT]),(F===n.TEXTURE_3D||F===n.TEXTURE_2D_ARRAY)&&n.texParameteri(F,n.TEXTURE_WRAP_R,Y[w.wrapR]),n.texParameteri(F,n.TEXTURE_MAG_FILTER,Q[w.magFilter]),n.texParameteri(F,n.TEXTURE_MIN_FILTER,Q[w.minFilter]),w.compareFunction&&(n.texParameteri(F,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(F,n.TEXTURE_COMPARE_FUNC,Me[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Mn||w.minFilter!==Zo&&w.minFilter!==$n||w.type===di&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){let j=e.get("EXT_texture_filter_anisotropic");n.texParameterf(F,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function De(F,w){let j=!1;F.__webglInit===void 0&&(F.__webglInit=!0,w.addEventListener("dispose",I));let H=w.source,ie=h.get(H);ie===void 0&&(ie={},h.set(H,ie));let ne=O(w);if(ne!==F.__cacheKey){ie[ne]===void 0&&(ie[ne]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,j=!0),ie[ne].usedTimes++;let P=ie[F.__cacheKey];P!==void 0&&(ie[F.__cacheKey].usedTimes--,P.usedTimes===0&&v(w)),F.__cacheKey=ne,F.__webglTexture=ie[ne].texture}return j}function _e(F,w,j){return Math.floor(Math.floor(F/j)/w)}function Be(F,w,j,H){let ne=F.updateRanges;if(ne.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,w.width,w.height,j,H,w.data);else{ne.sort((le,ye)=>le.start-ye.start);let P=0;for(let le=1;le<ne.length;le++){let ye=ne[P],Ee=ne[le],Ce=ye.start+ye.count,Ie=_e(Ee.start,w.width,4),rt=_e(ye.start,w.width,4);Ee.start<=Ce+1&&Ie===rt&&_e(Ee.start+Ee.count-1,w.width,4)===Ie?ye.count=Math.max(ye.count,Ee.start+Ee.count-ye.start):(++P,ne[P]=Ee)}ne.length=P+1;let X=n.getParameter(n.UNPACK_ROW_LENGTH),ee=n.getParameter(n.UNPACK_SKIP_PIXELS),fe=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,w.width);for(let le=0,ye=ne.length;le<ye;le++){let Ee=ne[le],Ce=Math.floor(Ee.start/4),Ie=Math.ceil(Ee.count/4),rt=Ce%w.width,$=Math.floor(Ce/w.width),Fe=Ie,Ne=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,rt),n.pixelStorei(n.UNPACK_SKIP_ROWS,$),t.texSubImage2D(n.TEXTURE_2D,0,rt,$,Fe,Ne,j,H,w.data)}F.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,X),n.pixelStorei(n.UNPACK_SKIP_PIXELS,ee),n.pixelStorei(n.UNPACK_SKIP_ROWS,fe)}}function de(F,w,j){let H=n.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(H=n.TEXTURE_2D_ARRAY),w.isData3DTexture&&(H=n.TEXTURE_3D);let ie=De(F,w),ne=w.source;t.bindTexture(H,F.__webglTexture,n.TEXTURE0+j);let P=i.get(ne);if(ne.version!==P.__version||ie===!0){t.activeTexture(n.TEXTURE0+j);let X=Nt.getPrimaries(Nt.workingColorSpace),ee=w.colorSpace===ji?null:Nt.getPrimaries(w.colorSpace),fe=w.colorSpace===ji||X===ee?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,fe);let le=y(w.image,!1,s.maxTextureSize);le=Pe(w,le);let ye=r.convert(w.format,w.colorSpace),Ee=r.convert(w.type),Ce=M(w.internalFormat,ye,Ee,w.colorSpace,w.isVideoTexture);we(H,w);let Ie,rt=w.mipmaps,$=w.isVideoTexture!==!0,Fe=P.__version===void 0||ie===!0,Ne=ne.dataReady,Xe=R(w,le);if(w.isDepthTexture)Ce=b(w.format===Wr,w.type),Fe&&($?t.texStorage2D(n.TEXTURE_2D,1,Ce,le.width,le.height):t.texImage2D(n.TEXTURE_2D,0,Ce,le.width,le.height,0,ye,Ee,null));else if(w.isDataTexture)if(rt.length>0){$&&Fe&&t.texStorage2D(n.TEXTURE_2D,Xe,Ce,rt[0].width,rt[0].height);for(let Te=0,ve=rt.length;Te<ve;Te++)Ie=rt[Te],$?Ne&&t.texSubImage2D(n.TEXTURE_2D,Te,0,0,Ie.width,Ie.height,ye,Ee,Ie.data):t.texImage2D(n.TEXTURE_2D,Te,Ce,Ie.width,Ie.height,0,ye,Ee,Ie.data);w.generateMipmaps=!1}else $?(Fe&&t.texStorage2D(n.TEXTURE_2D,Xe,Ce,le.width,le.height),Ne&&Be(w,le,ye,Ee)):t.texImage2D(n.TEXTURE_2D,0,Ce,le.width,le.height,0,ye,Ee,le.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){$&&Fe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Xe,Ce,rt[0].width,rt[0].height,le.depth);for(let Te=0,ve=rt.length;Te<ve;Te++)if(Ie=rt[Te],w.format!==Hn)if(ye!==null)if($){if(Ne)if(w.layerUpdates.size>0){let We=Xh(Ie.width,Ie.height,w.format,w.type);for(let Ze of w.layerUpdates){let ut=Ie.data.subarray(Ze*We/Ie.data.BYTES_PER_ELEMENT,(Ze+1)*We/Ie.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Te,0,0,Ze,Ie.width,Ie.height,1,ye,ut)}w.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Te,0,0,0,Ie.width,Ie.height,le.depth,ye,Ie.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Te,Ce,Ie.width,Ie.height,le.depth,0,Ie.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else $?Ne&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,Te,0,0,0,Ie.width,Ie.height,le.depth,ye,Ee,Ie.data):t.texImage3D(n.TEXTURE_2D_ARRAY,Te,Ce,Ie.width,Ie.height,le.depth,0,ye,Ee,Ie.data)}else{$&&Fe&&t.texStorage2D(n.TEXTURE_2D,Xe,Ce,rt[0].width,rt[0].height);for(let Te=0,ve=rt.length;Te<ve;Te++)Ie=rt[Te],w.format!==Hn?ye!==null?$?Ne&&t.compressedTexSubImage2D(n.TEXTURE_2D,Te,0,0,Ie.width,Ie.height,ye,Ie.data):t.compressedTexImage2D(n.TEXTURE_2D,Te,Ce,Ie.width,Ie.height,0,Ie.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):$?Ne&&t.texSubImage2D(n.TEXTURE_2D,Te,0,0,Ie.width,Ie.height,ye,Ee,Ie.data):t.texImage2D(n.TEXTURE_2D,Te,Ce,Ie.width,Ie.height,0,ye,Ee,Ie.data)}else if(w.isDataArrayTexture)if($){if(Fe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Xe,Ce,le.width,le.height,le.depth),Ne)if(w.layerUpdates.size>0){let Te=Xh(le.width,le.height,w.format,w.type);for(let ve of w.layerUpdates){let We=le.data.subarray(ve*Te/le.data.BYTES_PER_ELEMENT,(ve+1)*Te/le.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ve,le.width,le.height,1,ye,Ee,We)}w.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,le.width,le.height,le.depth,ye,Ee,le.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Ce,le.width,le.height,le.depth,0,ye,Ee,le.data);else if(w.isData3DTexture)$?(Fe&&t.texStorage3D(n.TEXTURE_3D,Xe,Ce,le.width,le.height,le.depth),Ne&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,le.width,le.height,le.depth,ye,Ee,le.data)):t.texImage3D(n.TEXTURE_3D,0,Ce,le.width,le.height,le.depth,0,ye,Ee,le.data);else if(w.isFramebufferTexture){if(Fe)if($)t.texStorage2D(n.TEXTURE_2D,Xe,Ce,le.width,le.height);else{let Te=le.width,ve=le.height;for(let We=0;We<Xe;We++)t.texImage2D(n.TEXTURE_2D,We,Ce,Te,ve,0,ye,Ee,null),Te>>=1,ve>>=1}}else if(rt.length>0){if($&&Fe){let Te=Ue(rt[0]);t.texStorage2D(n.TEXTURE_2D,Xe,Ce,Te.width,Te.height)}for(let Te=0,ve=rt.length;Te<ve;Te++)Ie=rt[Te],$?Ne&&t.texSubImage2D(n.TEXTURE_2D,Te,0,0,ye,Ee,Ie):t.texImage2D(n.TEXTURE_2D,Te,Ce,ye,Ee,Ie);w.generateMipmaps=!1}else if($){if(Fe){let Te=Ue(le);t.texStorage2D(n.TEXTURE_2D,Xe,Ce,Te.width,Te.height)}Ne&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ye,Ee,le)}else t.texImage2D(n.TEXTURE_2D,0,Ce,ye,Ee,le);m(w)&&f(H),P.__version=ne.version,w.onUpdate&&w.onUpdate(w)}F.__version=w.version}function J(F,w,j){if(w.image.length!==6)return;let H=De(F,w),ie=w.source;t.bindTexture(n.TEXTURE_CUBE_MAP,F.__webglTexture,n.TEXTURE0+j);let ne=i.get(ie);if(ie.version!==ne.__version||H===!0){t.activeTexture(n.TEXTURE0+j);let P=Nt.getPrimaries(Nt.workingColorSpace),X=w.colorSpace===ji?null:Nt.getPrimaries(w.colorSpace),ee=w.colorSpace===ji||P===X?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);let fe=w.isCompressedTexture||w.image[0].isCompressedTexture,le=w.image[0]&&w.image[0].isDataTexture,ye=[];for(let ve=0;ve<6;ve++)!fe&&!le?ye[ve]=y(w.image[ve],!0,s.maxCubemapSize):ye[ve]=le?w.image[ve].image:w.image[ve],ye[ve]=Pe(w,ye[ve]);let Ee=ye[0],Ce=r.convert(w.format,w.colorSpace),Ie=r.convert(w.type),rt=M(w.internalFormat,Ce,Ie,w.colorSpace),$=w.isVideoTexture!==!0,Fe=ne.__version===void 0||H===!0,Ne=ie.dataReady,Xe=R(w,Ee);we(n.TEXTURE_CUBE_MAP,w);let Te;if(fe){$&&Fe&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Xe,rt,Ee.width,Ee.height);for(let ve=0;ve<6;ve++){Te=ye[ve].mipmaps;for(let We=0;We<Te.length;We++){let Ze=Te[We];w.format!==Hn?Ce!==null?$?Ne&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,We,0,0,Ze.width,Ze.height,Ce,Ze.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,We,rt,Ze.width,Ze.height,0,Ze.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):$?Ne&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,We,0,0,Ze.width,Ze.height,Ce,Ie,Ze.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,We,rt,Ze.width,Ze.height,0,Ce,Ie,Ze.data)}}}else{if(Te=w.mipmaps,$&&Fe){Te.length>0&&Xe++;let ve=Ue(ye[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Xe,rt,ve.width,ve.height)}for(let ve=0;ve<6;ve++)if(le){$?Ne&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,0,0,ye[ve].width,ye[ve].height,Ce,Ie,ye[ve].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,rt,ye[ve].width,ye[ve].height,0,Ce,Ie,ye[ve].data);for(let We=0;We<Te.length;We++){let ut=Te[We].image[ve].image;$?Ne&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,We+1,0,0,ut.width,ut.height,Ce,Ie,ut.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,We+1,rt,ut.width,ut.height,0,Ce,Ie,ut.data)}}else{$?Ne&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,0,0,Ce,Ie,ye[ve]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,rt,Ce,Ie,ye[ve]);for(let We=0;We<Te.length;We++){let Ze=Te[We];$?Ne&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,We+1,0,0,Ce,Ie,Ze.image[ve]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,We+1,rt,Ce,Ie,Ze.image[ve])}}}m(w)&&f(n.TEXTURE_CUBE_MAP),ne.__version=ie.version,w.onUpdate&&w.onUpdate(w)}F.__version=w.version}function Se(F,w,j,H,ie,ne){let P=r.convert(j.format,j.colorSpace),X=r.convert(j.type),ee=M(j.internalFormat,P,X,j.colorSpace),fe=i.get(w),le=i.get(j);if(le.__renderTarget=w,!fe.__hasExternalTextures){let ye=Math.max(1,w.width>>ne),Ee=Math.max(1,w.height>>ne);ie===n.TEXTURE_3D||ie===n.TEXTURE_2D_ARRAY?t.texImage3D(ie,ne,ee,ye,Ee,w.depth,0,P,X,null):t.texImage2D(ie,ne,ee,ye,Ee,0,P,X,null)}t.bindFramebuffer(n.FRAMEBUFFER,F),ce(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,H,ie,le.__webglTexture,0,ae(w)):(ie===n.TEXTURE_2D||ie>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,H,ie,le.__webglTexture,ne),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Le(F,w,j){if(n.bindRenderbuffer(n.RENDERBUFFER,F),w.depthBuffer){let H=w.depthTexture,ie=H&&H.isDepthTexture?H.type:null,ne=b(w.stencilBuffer,ie),P=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,X=ae(w);ce(w)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,X,ne,w.width,w.height):j?n.renderbufferStorageMultisample(n.RENDERBUFFER,X,ne,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,ne,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,P,n.RENDERBUFFER,F)}else{let H=w.textures;for(let ie=0;ie<H.length;ie++){let ne=H[ie],P=r.convert(ne.format,ne.colorSpace),X=r.convert(ne.type),ee=M(ne.internalFormat,P,X,ne.colorSpace),fe=ae(w);j&&ce(w)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,fe,ee,w.width,w.height):ce(w)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,fe,ee,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,ee,w.width,w.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function q(F,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,F),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let H=i.get(w.depthTexture);H.__renderTarget=w,(!H.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),G(w.depthTexture,0);let ie=H.__webglTexture,ne=ae(w);if(w.depthTexture.format===Ir)ce(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ie,0,ne):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ie,0);else if(w.depthTexture.format===Wr)ce(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ie,0,ne):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ie,0);else throw new Error("Unknown depthTexture format")}function se(F){let w=i.get(F),j=F.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==F.depthTexture){let H=F.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),H){let ie=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,H.removeEventListener("dispose",ie)};H.addEventListener("dispose",ie),w.__depthDisposeCallback=ie}w.__boundDepthTexture=H}if(F.depthTexture&&!w.__autoAllocateDepthBuffer){if(j)throw new Error("target.depthTexture not supported in Cube render targets");let H=F.texture.mipmaps;H&&H.length>0?q(w.__webglFramebuffer[0],F):q(w.__webglFramebuffer,F)}else if(j){w.__webglDepthbuffer=[];for(let H=0;H<6;H++)if(t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[H]),w.__webglDepthbuffer[H]===void 0)w.__webglDepthbuffer[H]=n.createRenderbuffer(),Le(w.__webglDepthbuffer[H],F,!1);else{let ie=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ne=w.__webglDepthbuffer[H];n.bindRenderbuffer(n.RENDERBUFFER,ne),n.framebufferRenderbuffer(n.FRAMEBUFFER,ie,n.RENDERBUFFER,ne)}}else{let H=F.texture.mipmaps;if(H&&H.length>0?t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=n.createRenderbuffer(),Le(w.__webglDepthbuffer,F,!1);else{let ie=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ne=w.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ne),n.framebufferRenderbuffer(n.FRAMEBUFFER,ie,n.RENDERBUFFER,ne)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function ge(F,w,j){let H=i.get(F);w!==void 0&&Se(H.__webglFramebuffer,F,F.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),j!==void 0&&se(F)}function x(F){let w=F.texture,j=i.get(F),H=i.get(w);F.addEventListener("dispose",D);let ie=F.textures,ne=F.isWebGLCubeRenderTarget===!0,P=ie.length>1;if(P||(H.__webglTexture===void 0&&(H.__webglTexture=n.createTexture()),H.__version=w.version,o.memory.textures++),ne){j.__webglFramebuffer=[];for(let X=0;X<6;X++)if(w.mipmaps&&w.mipmaps.length>0){j.__webglFramebuffer[X]=[];for(let ee=0;ee<w.mipmaps.length;ee++)j.__webglFramebuffer[X][ee]=n.createFramebuffer()}else j.__webglFramebuffer[X]=n.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){j.__webglFramebuffer=[];for(let X=0;X<w.mipmaps.length;X++)j.__webglFramebuffer[X]=n.createFramebuffer()}else j.__webglFramebuffer=n.createFramebuffer();if(P)for(let X=0,ee=ie.length;X<ee;X++){let fe=i.get(ie[X]);fe.__webglTexture===void 0&&(fe.__webglTexture=n.createTexture(),o.memory.textures++)}if(F.samples>0&&ce(F)===!1){j.__webglMultisampledFramebuffer=n.createFramebuffer(),j.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,j.__webglMultisampledFramebuffer);for(let X=0;X<ie.length;X++){let ee=ie[X];j.__webglColorRenderbuffer[X]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,j.__webglColorRenderbuffer[X]);let fe=r.convert(ee.format,ee.colorSpace),le=r.convert(ee.type),ye=M(ee.internalFormat,fe,le,ee.colorSpace,F.isXRRenderTarget===!0),Ee=ae(F);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ee,ye,F.width,F.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+X,n.RENDERBUFFER,j.__webglColorRenderbuffer[X])}n.bindRenderbuffer(n.RENDERBUFFER,null),F.depthBuffer&&(j.__webglDepthRenderbuffer=n.createRenderbuffer(),Le(j.__webglDepthRenderbuffer,F,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ne){t.bindTexture(n.TEXTURE_CUBE_MAP,H.__webglTexture),we(n.TEXTURE_CUBE_MAP,w);for(let X=0;X<6;X++)if(w.mipmaps&&w.mipmaps.length>0)for(let ee=0;ee<w.mipmaps.length;ee++)Se(j.__webglFramebuffer[X][ee],F,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+X,ee);else Se(j.__webglFramebuffer[X],F,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+X,0);m(w)&&f(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(P){for(let X=0,ee=ie.length;X<ee;X++){let fe=ie[X],le=i.get(fe),ye=n.TEXTURE_2D;(F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(ye=F.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ye,le.__webglTexture),we(ye,fe),Se(j.__webglFramebuffer,F,fe,n.COLOR_ATTACHMENT0+X,ye,0),m(fe)&&f(ye)}t.unbindTexture()}else{let X=n.TEXTURE_2D;if((F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(X=F.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(X,H.__webglTexture),we(X,w),w.mipmaps&&w.mipmaps.length>0)for(let ee=0;ee<w.mipmaps.length;ee++)Se(j.__webglFramebuffer[ee],F,w,n.COLOR_ATTACHMENT0,X,ee);else Se(j.__webglFramebuffer,F,w,n.COLOR_ATTACHMENT0,X,0);m(w)&&f(X),t.unbindTexture()}F.depthBuffer&&se(F)}function te(F){let w=F.textures;for(let j=0,H=w.length;j<H;j++){let ie=w[j];if(m(ie)){let ne=S(F),P=i.get(ie).__webglTexture;t.bindTexture(ne,P),f(ne),t.unbindTexture()}}}let be=[],V=[];function K(F){if(F.samples>0){if(ce(F)===!1){let w=F.textures,j=F.width,H=F.height,ie=n.COLOR_BUFFER_BIT,ne=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,P=i.get(F),X=w.length>1;if(X)for(let fe=0;fe<w.length;fe++)t.bindFramebuffer(n.FRAMEBUFFER,P.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+fe,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,P.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+fe,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,P.__webglMultisampledFramebuffer);let ee=F.texture.mipmaps;ee&&ee.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,P.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,P.__webglFramebuffer);for(let fe=0;fe<w.length;fe++){if(F.resolveDepthBuffer&&(F.depthBuffer&&(ie|=n.DEPTH_BUFFER_BIT),F.stencilBuffer&&F.resolveStencilBuffer&&(ie|=n.STENCIL_BUFFER_BIT)),X){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,P.__webglColorRenderbuffer[fe]);let le=i.get(w[fe]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,le,0)}n.blitFramebuffer(0,0,j,H,0,0,j,H,ie,n.NEAREST),l===!0&&(be.length=0,V.length=0,be.push(n.COLOR_ATTACHMENT0+fe),F.depthBuffer&&F.resolveDepthBuffer===!1&&(be.push(ne),V.push(ne),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,V)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,be))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),X)for(let fe=0;fe<w.length;fe++){t.bindFramebuffer(n.FRAMEBUFFER,P.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+fe,n.RENDERBUFFER,P.__webglColorRenderbuffer[fe]);let le=i.get(w[fe]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,P.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+fe,n.TEXTURE_2D,le,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,P.__webglMultisampledFramebuffer)}else if(F.depthBuffer&&F.resolveDepthBuffer===!1&&l){let w=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[w])}}}function ae(F){return Math.min(s.maxSamples,F.samples)}function ce(F){let w=i.get(F);return F.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function ke(F){let w=o.render.frame;u.get(F)!==w&&(u.set(F,w),F.update())}function Pe(F,w){let j=F.colorSpace,H=F.format,ie=F.type;return F.isCompressedTexture===!0||F.isVideoTexture===!0||j!==Ns&&j!==ji&&(Nt.getTransfer(j)===kt?(H!==Hn||ie!==hi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",j)),w}function Ue(F){return typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement?(c.width=F.naturalWidth||F.width,c.height=F.naturalHeight||F.height):typeof VideoFrame<"u"&&F instanceof VideoFrame?(c.width=F.displayWidth,c.height=F.displayHeight):(c.width=F.width,c.height=F.height),c}this.allocateTextureUnit=N,this.resetTextureUnits=z,this.setTexture2D=G,this.setTexture2DArray=U,this.setTexture3D=W,this.setTextureCube=B,this.rebindTextures=ge,this.setupRenderTarget=x,this.updateRenderTargetMipmap=te,this.updateMultisampleRenderTarget=K,this.setupDepthRenderbuffer=se,this.setupFrameBufferTexture=Se,this.useMultisampledRTT=ce}function rM(n,e){function t(i,s=ji){let r,o=Nt.getTransfer(s);if(i===hi)return n.UNSIGNED_BYTE;if(i===Kc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Jc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Dh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Lh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Ph)return n.BYTE;if(i===Ih)return n.SHORT;if(i===Vr)return n.UNSIGNED_SHORT;if(i===$c)return n.INT;if(i===Kn)return n.UNSIGNED_INT;if(i===di)return n.FLOAT;if(i===Hr)return n.HALF_FLOAT;if(i===Uh)return n.ALPHA;if(i===Fh)return n.RGB;if(i===Hn)return n.RGBA;if(i===Ir)return n.DEPTH_COMPONENT;if(i===Wr)return n.DEPTH_STENCIL;if(i===Nh)return n.RED;if(i===Zc)return n.RED_INTEGER;if(i===Bh)return n.RG;if(i===jc)return n.RG_INTEGER;if(i===Qc)return n.RGBA_INTEGER;if(i===jo||i===Qo||i===ea||i===ta)if(o===kt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===jo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Qo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ea)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ta)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===jo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Qo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ea)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ta)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===el||i===tl||i===nl||i===il)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===el)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===tl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===nl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===il)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===sl||i===rl||i===ol)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===sl||i===rl)return o===kt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===ol)return o===kt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===al||i===cl||i===ll||i===ul||i===hl||i===dl||i===fl||i===pl||i===ml||i===gl||i===yl||i===vl||i===xl||i===_l)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===al)return o===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===cl)return o===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ll)return o===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ul)return o===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===hl)return o===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===dl)return o===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===fl)return o===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===pl)return o===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===ml)return o===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===gl)return o===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===yl)return o===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===vl)return o===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===xl)return o===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===_l)return o===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===bl||i===Sl||i===Ml)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===bl)return o===kt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Sl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ml)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===wl||i===Tl||i===El||i===Al)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===wl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Tl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===El)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Al)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Gr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var oM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,aM=`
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

}`,rd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Go(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new nn({vertexShader:oM,fragmentShader:aM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Jt(new ui(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},od=class extends Gi{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,d=null,h=null,p=null,g=null,y=typeof XRWebGLBinding<"u",m=new rd,f={},S=t.getContextAttributes(),M=null,b=null,R=[],I=[],D=new xt,E=null,v=new Sn;v.viewport=new Wt;let _=new Sn;_.viewport=new Wt;let L=[v,_],z=new Bc,N=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(de){let J=R[de];return J===void 0&&(J=new Fr,R[de]=J),J.getTargetRaySpace()},this.getControllerGrip=function(de){let J=R[de];return J===void 0&&(J=new Fr,R[de]=J),J.getGripSpace()},this.getHand=function(de){let J=R[de];return J===void 0&&(J=new Fr,R[de]=J),J.getHandSpace()};function G(de){let J=I.indexOf(de.inputSource);if(J===-1)return;let Se=R[J];Se!==void 0&&(Se.update(de.inputSource,de.frame,c||o),Se.dispatchEvent({type:de.type,data:de.inputSource}))}function U(){s.removeEventListener("select",G),s.removeEventListener("selectstart",G),s.removeEventListener("selectend",G),s.removeEventListener("squeeze",G),s.removeEventListener("squeezestart",G),s.removeEventListener("squeezeend",G),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",W);for(let de=0;de<R.length;de++){let J=I[de];J!==null&&(I[de]=null,R[de].disconnect(J))}N=null,O=null,m.reset();for(let de in f)delete f[de];e.setRenderTarget(M),p=null,h=null,d=null,s=null,b=null,Be.stop(),i.isPresenting=!1,e.setPixelRatio(E),e.setSize(D.width,D.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(de){r=de,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(de){a=de,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(de){c=de},this.getBaseLayer=function(){return h!==null?h:p},this.getBinding=function(){return d===null&&y&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(de){if(s=de,s!==null){if(M=e.getRenderTarget(),s.addEventListener("select",G),s.addEventListener("selectstart",G),s.addEventListener("selectend",G),s.addEventListener("squeeze",G),s.addEventListener("squeezestart",G),s.addEventListener("squeezeend",G),s.addEventListener("end",U),s.addEventListener("inputsourceschange",W),S.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(D),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let Se=null,Le=null,q=null;S.depth&&(q=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Se=S.stencil?Wr:Ir,Le=S.stencil?Gr:Kn);let se={colorFormat:t.RGBA8,depthFormat:q,scaleFactor:r};d=this.getBinding(),h=d.createProjectionLayer(se),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),b=new Fn(h.textureWidth,h.textureHeight,{format:Hn,type:hi,depthTexture:new Yi(h.textureWidth,h.textureHeight,Le,void 0,void 0,void 0,void 0,void 0,void 0,Se),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}else{let Se={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,Se),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),b=new Fn(p.framebufferWidth,p.framebufferHeight,{format:Hn,type:hi,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Be.setContext(s),Be.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function W(de){for(let J=0;J<de.removed.length;J++){let Se=de.removed[J],Le=I.indexOf(Se);Le>=0&&(I[Le]=null,R[Le].disconnect(Se))}for(let J=0;J<de.added.length;J++){let Se=de.added[J],Le=I.indexOf(Se);if(Le===-1){for(let se=0;se<R.length;se++)if(se>=I.length){I.push(Se),Le=se;break}else if(I[se]===null){I[se]=Se,Le=se;break}if(Le===-1)break}let q=R[Le];q&&q.connect(Se)}}let B=new he,Y=new he;function Q(de,J,Se){B.setFromMatrixPosition(J.matrixWorld),Y.setFromMatrixPosition(Se.matrixWorld);let Le=B.distanceTo(Y),q=J.projectionMatrix.elements,se=Se.projectionMatrix.elements,ge=q[14]/(q[10]-1),x=q[14]/(q[10]+1),te=(q[9]+1)/q[5],be=(q[9]-1)/q[5],V=(q[8]-1)/q[0],K=(se[8]+1)/se[0],ae=ge*V,ce=ge*K,ke=Le/(-V+K),Pe=ke*-V;if(J.matrixWorld.decompose(de.position,de.quaternion,de.scale),de.translateX(Pe),de.translateZ(ke),de.matrixWorld.compose(de.position,de.quaternion,de.scale),de.matrixWorldInverse.copy(de.matrixWorld).invert(),q[10]===-1)de.projectionMatrix.copy(J.projectionMatrix),de.projectionMatrixInverse.copy(J.projectionMatrixInverse);else{let Ue=ge+ke,F=x+ke,w=ae-Pe,j=ce+(Le-Pe),H=te*x/F*Ue,ie=be*x/F*Ue;de.projectionMatrix.makePerspective(w,j,H,ie,Ue,F),de.projectionMatrixInverse.copy(de.projectionMatrix).invert()}}function Me(de,J){J===null?de.matrixWorld.copy(de.matrix):de.matrixWorld.multiplyMatrices(J.matrixWorld,de.matrix),de.matrixWorldInverse.copy(de.matrixWorld).invert()}this.updateCamera=function(de){if(s===null)return;let J=de.near,Se=de.far;m.texture!==null&&(m.depthNear>0&&(J=m.depthNear),m.depthFar>0&&(Se=m.depthFar)),z.near=_.near=v.near=J,z.far=_.far=v.far=Se,(N!==z.near||O!==z.far)&&(s.updateRenderState({depthNear:z.near,depthFar:z.far}),N=z.near,O=z.far),z.layers.mask=de.layers.mask|6,v.layers.mask=z.layers.mask&3,_.layers.mask=z.layers.mask&5;let Le=de.parent,q=z.cameras;Me(z,Le);for(let se=0;se<q.length;se++)Me(q[se],Le);q.length===2?Q(z,v,_):z.projectionMatrix.copy(v.projectionMatrix),we(de,z,Le)};function we(de,J,Se){Se===null?de.matrix.copy(J.matrixWorld):(de.matrix.copy(Se.matrixWorld),de.matrix.invert(),de.matrix.multiply(J.matrixWorld)),de.matrix.decompose(de.position,de.quaternion,de.scale),de.updateMatrixWorld(!0),de.projectionMatrix.copy(J.projectionMatrix),de.projectionMatrixInverse.copy(J.projectionMatrixInverse),de.isPerspectiveCamera&&(de.fov=vc*2*Math.atan(1/de.projectionMatrix.elements[5]),de.zoom=1)}this.getCamera=function(){return z},this.getFoveation=function(){if(!(h===null&&p===null))return l},this.setFoveation=function(de){l=de,h!==null&&(h.fixedFoveation=de),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=de)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(z)},this.getCameraTexture=function(de){return f[de]};let De=null;function _e(de,J){if(u=J.getViewerPose(c||o),g=J,u!==null){let Se=u.views;p!==null&&(e.setRenderTargetFramebuffer(b,p.framebuffer),e.setRenderTarget(b));let Le=!1;Se.length!==z.cameras.length&&(z.cameras.length=0,Le=!0);for(let x=0;x<Se.length;x++){let te=Se[x],be=null;if(p!==null)be=p.getViewport(te);else{let K=d.getViewSubImage(h,te);be=K.viewport,x===0&&(e.setRenderTargetTextures(b,K.colorTexture,K.depthStencilTexture),e.setRenderTarget(b))}let V=L[x];V===void 0&&(V=new Sn,V.layers.enable(x),V.viewport=new Wt,L[x]=V),V.matrix.fromArray(te.transform.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale),V.projectionMatrix.fromArray(te.projectionMatrix),V.projectionMatrixInverse.copy(V.projectionMatrix).invert(),V.viewport.set(be.x,be.y,be.width,be.height),x===0&&(z.matrix.copy(V.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),Le===!0&&z.cameras.push(V)}let q=s.enabledFeatures;if(q&&q.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){d=i.getBinding();let x=d.getDepthInformation(Se[0]);x&&x.isValid&&x.texture&&m.init(x,s.renderState)}if(q&&q.includes("camera-access")&&y){e.state.unbindTexture(),d=i.getBinding();for(let x=0;x<Se.length;x++){let te=Se[x].camera;if(te){let be=f[te];be||(be=new Go,f[te]=be);let V=d.getCameraImage(te);be.sourceTexture=V}}}}for(let Se=0;Se<R.length;Se++){let Le=I[Se],q=R[Se];Le!==null&&q!==void 0&&q.update(Le,J,c||o)}De&&De(de,J),J.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:J}),g=null}let Be=new Bm;Be.setAnimationLoop(_e),this.setAnimationLoop=function(de){De=de},this.dispose=function(){}}},Ys=new li,cM=new Ut;function lM(n,e){function t(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function i(m,f){f.color.getRGB(m.fogColor.value,Gh(n)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function s(m,f,S,M,b){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(m,f):f.isMeshToonMaterial?(r(m,f),d(m,f)):f.isMeshPhongMaterial?(r(m,f),u(m,f)):f.isMeshStandardMaterial?(r(m,f),h(m,f),f.isMeshPhysicalMaterial&&p(m,f,b)):f.isMeshMatcapMaterial?(r(m,f),g(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),y(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(o(m,f),f.isLineDashedMaterial&&a(m,f)):f.isPointsMaterial?l(m,f,S,M):f.isSpriteMaterial?c(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,t(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===In&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,t(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===In&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,t(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,t(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let S=e.get(f),M=S.envMap,b=S.envMapRotation;M&&(m.envMap.value=M,Ys.copy(b),Ys.x*=-1,Ys.y*=-1,Ys.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Ys.y*=-1,Ys.z*=-1),m.envMapRotation.value.setFromMatrix4(cM.makeRotationFromEuler(Ys)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,m.aoMapTransform))}function o(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform))}function a(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,S,M){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*S,m.scale.value=M*.5,f.map&&(m.map.value=f.map,t(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function u(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function d(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function h(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,S){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===In&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=S.texture,m.transmissionSamplerSize.value.set(S.width,S.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function y(m,f){let S=e.get(f).light;m.referencePosition.value.setFromMatrixPosition(S.matrixWorld),m.nearDistance.value=S.shadow.camera.near,m.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function uM(n,e,t,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(S,M){let b=M.program;i.uniformBlockBinding(S,b)}function c(S,M){let b=s[S.id];b===void 0&&(g(S),b=u(S),s[S.id]=b,S.addEventListener("dispose",m));let R=M.program;i.updateUBOMapping(S,R);let I=e.render.frame;r[S.id]!==I&&(h(S),r[S.id]=I)}function u(S){let M=d();S.__bindingPointIndex=M;let b=n.createBuffer(),R=S.__size,I=S.usage;return n.bindBuffer(n.UNIFORM_BUFFER,b),n.bufferData(n.UNIFORM_BUFFER,R,I),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,M,b),b}function d(){for(let S=0;S<a;S++)if(o.indexOf(S)===-1)return o.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(S){let M=s[S.id],b=S.uniforms,R=S.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let I=0,D=b.length;I<D;I++){let E=Array.isArray(b[I])?b[I]:[b[I]];for(let v=0,_=E.length;v<_;v++){let L=E[v];if(p(L,I,v,R)===!0){let z=L.__offset,N=Array.isArray(L.value)?L.value:[L.value],O=0;for(let G=0;G<N.length;G++){let U=N[G],W=y(U);typeof U=="number"||typeof U=="boolean"?(L.__data[0]=U,n.bufferSubData(n.UNIFORM_BUFFER,z+O,L.__data)):U.isMatrix3?(L.__data[0]=U.elements[0],L.__data[1]=U.elements[1],L.__data[2]=U.elements[2],L.__data[3]=0,L.__data[4]=U.elements[3],L.__data[5]=U.elements[4],L.__data[6]=U.elements[5],L.__data[7]=0,L.__data[8]=U.elements[6],L.__data[9]=U.elements[7],L.__data[10]=U.elements[8],L.__data[11]=0):(U.toArray(L.__data,O),O+=W.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,z,L.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(S,M,b,R){let I=S.value,D=M+"_"+b;if(R[D]===void 0)return typeof I=="number"||typeof I=="boolean"?R[D]=I:R[D]=I.clone(),!0;{let E=R[D];if(typeof I=="number"||typeof I=="boolean"){if(E!==I)return R[D]=I,!0}else if(E.equals(I)===!1)return E.copy(I),!0}return!1}function g(S){let M=S.uniforms,b=0,R=16;for(let D=0,E=M.length;D<E;D++){let v=Array.isArray(M[D])?M[D]:[M[D]];for(let _=0,L=v.length;_<L;_++){let z=v[_],N=Array.isArray(z.value)?z.value:[z.value];for(let O=0,G=N.length;O<G;O++){let U=N[O],W=y(U),B=b%R,Y=B%W.boundary,Q=B+Y;b+=Y,Q!==0&&R-Q<W.storage&&(b+=R-Q),z.__data=new Float32Array(W.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=b,b+=W.storage}}}let I=b%R;return I>0&&(b+=R-I),S.__size=b,S.__cache={},this}function y(S){let M={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(M.boundary=4,M.storage=4):S.isVector2?(M.boundary=8,M.storage=8):S.isVector3||S.isColor?(M.boundary=16,M.storage=12):S.isVector4?(M.boundary=16,M.storage=16):S.isMatrix3?(M.boundary=48,M.storage=48):S.isMatrix4?(M.boundary=64,M.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),M}function m(S){let M=S.target;M.removeEventListener("dispose",m);let b=o.indexOf(M.__bindingPointIndex);o.splice(b,1),n.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function f(){for(let S in s)n.deleteBuffer(s[S]);o=[],s={},r={}}return{bind:l,update:c,dispose:f}}var Dl=class{constructor(e={}){let{canvas:t=cm(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;let g=new Uint32Array(4),y=new Int32Array(4),m=null,f=null,S=[],M=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Zi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let b=this,R=!1;this._outputColorSpace=yn;let I=0,D=0,E=null,v=-1,_=null,L=new Wt,z=new Wt,N=null,O=new St(0),G=0,U=t.width,W=t.height,B=1,Y=null,Q=null,Me=new Wt(0,0,U,W),we=new Wt(0,0,U,W),De=!1,_e=new Or,Be=!1,de=!1,J=new Ut,Se=new he,Le=new Wt,q={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},se=!1;function ge(){return E===null?B:1}let x=i;function te(C,Z){return t.getContext(C,Z)}try{let C={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",Ne,!1),t.addEventListener("webglcontextrestored",Xe,!1),t.addEventListener("webglcontextcreationerror",Te,!1),x===null){let Z="webgl2";if(x=te(Z,C),x===null)throw te(Z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let be,V,K,ae,ce,ke,Pe,Ue,F,w,j,H,ie,ne,P,X,ee,fe,le,ye,Ee,Ce,Ie,rt;function $(){be=new Rb(x),be.init(),Ce=new rM(x,be),V=new bb(x,be,e,Ce),K=new iM(x,be),V.reversedDepthBuffer&&h&&K.buffers.depth.setReversed(!0),ae=new Ib(x),ce=new WS,ke=new sM(x,be,K,ce,V,Ce,ae),Pe=new Mb(b),Ue=new Ab(b),F=new Bv(x),Ie=new xb(x,F),w=new Cb(x,F,ae,Ie),j=new Lb(x,w,F,ae),le=new Db(x,V,ke),X=new Sb(ce),H=new GS(b,Pe,Ue,be,V,Ie,X),ie=new lM(b,ce),ne=new XS,P=new jS(be),fe=new vb(b,Pe,Ue,K,j,p,l),ee=new tM(b,j,V),rt=new uM(x,ae,V,K),ye=new _b(x,be,ae),Ee=new Pb(x,be,ae),ae.programs=H.programs,b.capabilities=V,b.extensions=be,b.properties=ce,b.renderLists=ne,b.shadowMap=ee,b.state=K,b.info=ae}$();let Fe=new od(b,x);this.xr=Fe,this.getContext=function(){return x},this.getContextAttributes=function(){return x.getContextAttributes()},this.forceContextLoss=function(){let C=be.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=be.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return B},this.setPixelRatio=function(C){C!==void 0&&(B=C,this.setSize(U,W,!1))},this.getSize=function(C){return C.set(U,W)},this.setSize=function(C,Z,me=!0){if(Fe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}U=C,W=Z,t.width=Math.floor(C*B),t.height=Math.floor(Z*B),me===!0&&(t.style.width=C+"px",t.style.height=Z+"px"),this.setViewport(0,0,C,Z)},this.getDrawingBufferSize=function(C){return C.set(U*B,W*B).floor()},this.setDrawingBufferSize=function(C,Z,me){U=C,W=Z,B=me,t.width=Math.floor(C*me),t.height=Math.floor(Z*me),this.setViewport(0,0,C,Z)},this.getCurrentViewport=function(C){return C.copy(L)},this.getViewport=function(C){return C.copy(Me)},this.setViewport=function(C,Z,me,xe){C.isVector4?Me.set(C.x,C.y,C.z,C.w):Me.set(C,Z,me,xe),K.viewport(L.copy(Me).multiplyScalar(B).round())},this.getScissor=function(C){return C.copy(we)},this.setScissor=function(C,Z,me,xe){C.isVector4?we.set(C.x,C.y,C.z,C.w):we.set(C,Z,me,xe),K.scissor(z.copy(we).multiplyScalar(B).round())},this.getScissorTest=function(){return De},this.setScissorTest=function(C){K.setScissorTest(De=C)},this.setOpaqueSort=function(C){Y=C},this.setTransparentSort=function(C){Q=C},this.getClearColor=function(C){return C.copy(fe.getClearColor())},this.setClearColor=function(){fe.setClearColor(...arguments)},this.getClearAlpha=function(){return fe.getClearAlpha()},this.setClearAlpha=function(){fe.setClearAlpha(...arguments)},this.clear=function(C=!0,Z=!0,me=!0){let xe=0;if(C){let re=!1;if(E!==null){let ze=E.texture.format;re=ze===Qc||ze===jc||ze===Zc}if(re){let ze=E.texture.type,je=ze===hi||ze===Kn||ze===Vr||ze===Gr||ze===Kc||ze===Jc,st=fe.getClearColor(),tt=fe.getClearAlpha(),mt=st.r,lt=st.g,dt=st.b;je?(g[0]=mt,g[1]=lt,g[2]=dt,g[3]=tt,x.clearBufferuiv(x.COLOR,0,g)):(y[0]=mt,y[1]=lt,y[2]=dt,y[3]=tt,x.clearBufferiv(x.COLOR,0,y))}else xe|=x.COLOR_BUFFER_BIT}Z&&(xe|=x.DEPTH_BUFFER_BIT),me&&(xe|=x.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),x.clear(xe)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Ne,!1),t.removeEventListener("webglcontextrestored",Xe,!1),t.removeEventListener("webglcontextcreationerror",Te,!1),fe.dispose(),ne.dispose(),P.dispose(),ce.dispose(),Pe.dispose(),Ue.dispose(),j.dispose(),Ie.dispose(),rt.dispose(),H.dispose(),Fe.dispose(),Fe.removeEventListener("sessionstart",T),Fe.removeEventListener("sessionend",pe),ue.stop()};function Ne(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function Xe(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;let C=ae.autoReset,Z=ee.enabled,me=ee.autoUpdate,xe=ee.needsUpdate,re=ee.type;$(),ae.autoReset=C,ee.enabled=Z,ee.autoUpdate=me,ee.needsUpdate=xe,ee.type=re}function Te(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function ve(C){let Z=C.target;Z.removeEventListener("dispose",ve),We(Z)}function We(C){Ze(C),ce.remove(C)}function Ze(C){let Z=ce.get(C).programs;Z!==void 0&&(Z.forEach(function(me){H.releaseProgram(me)}),C.isShaderMaterial&&H.releaseShaderCache(C))}this.renderBufferDirect=function(C,Z,me,xe,re,ze){Z===null&&(Z=q);let je=re.isMesh&&re.matrixWorld.determinant()<0,st=it(C,Z,me,xe,re);K.setMaterial(xe,je);let tt=me.index,mt=1;if(xe.wireframe===!0){if(tt=w.getWireframeAttribute(me),tt===void 0)return;mt=2}let lt=me.drawRange,dt=me.attributes.position,wt=lt.start*mt,at=(lt.start+lt.count)*mt;ze!==null&&(wt=Math.max(wt,ze.start*mt),at=Math.min(at,(ze.start+ze.count)*mt)),tt!==null?(wt=Math.max(wt,0),at=Math.min(at,tt.count)):dt!=null&&(wt=Math.max(wt,0),at=Math.min(at,dt.count));let Vt=at-wt;if(Vt<0||Vt===1/0)return;Ie.setup(re,xe,st,me,tt);let It,Rt=ye;if(tt!==null&&(It=F.get(tt),Rt=Ee,Rt.setIndex(It)),re.isMesh)xe.wireframe===!0?(K.setLineWidth(xe.wireframeLinewidth*ge()),Rt.setMode(x.LINES)):Rt.setMode(x.TRIANGLES);else if(re.isLine){let ft=xe.linewidth;ft===void 0&&(ft=1),K.setLineWidth(ft*ge()),re.isLineSegments?Rt.setMode(x.LINES):re.isLineLoop?Rt.setMode(x.LINE_LOOP):Rt.setMode(x.LINE_STRIP)}else re.isPoints?Rt.setMode(x.POINTS):re.isSprite&&Rt.setMode(x.TRIANGLES);if(re.isBatchedMesh)if(re._multiDrawInstances!==null)Dr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Rt.renderMultiDrawInstances(re._multiDrawStarts,re._multiDrawCounts,re._multiDrawCount,re._multiDrawInstances);else if(be.get("WEBGL_multi_draw"))Rt.renderMultiDraw(re._multiDrawStarts,re._multiDrawCounts,re._multiDrawCount);else{let ft=re._multiDrawStarts,Ot=re._multiDrawCounts,Ct=re._multiDrawCount,Qt=tt?F.get(tt).bytesPerElement:1,ii=ce.get(xe).currentProgram.getUniforms();for(let Bt=0;Bt<Ct;Bt++)ii.setValue(x,"_gl_DrawID",Bt),Rt.render(ft[Bt]/Qt,Ot[Bt])}else if(re.isInstancedMesh)Rt.renderInstances(wt,Vt,re.count);else if(me.isInstancedBufferGeometry){let ft=me._maxInstanceCount!==void 0?me._maxInstanceCount:1/0,Ot=Math.min(me.instanceCount,ft);Rt.renderInstances(wt,Vt,Ot)}else Rt.render(wt,Vt)};function ut(C,Z,me){C.transparent===!0&&C.side===Dn&&C.forceSinglePass===!1?(C.side=In,C.needsUpdate=!0,$e(C,Z,me),C.side=Hi,C.needsUpdate=!0,$e(C,Z,me),C.side=Dn):$e(C,Z,me)}this.compile=function(C,Z,me=null){me===null&&(me=C),f=P.get(me),f.init(Z),M.push(f),me.traverseVisible(function(re){re.isLight&&re.layers.test(Z.layers)&&(f.pushLight(re),re.castShadow&&f.pushShadow(re))}),C!==me&&C.traverseVisible(function(re){re.isLight&&re.layers.test(Z.layers)&&(f.pushLight(re),re.castShadow&&f.pushShadow(re))}),f.setupLights();let xe=new Set;return C.traverse(function(re){if(!(re.isMesh||re.isPoints||re.isLine||re.isSprite))return;let ze=re.material;if(ze)if(Array.isArray(ze))for(let je=0;je<ze.length;je++){let st=ze[je];ut(st,me,re),xe.add(st)}else ut(ze,me,re),xe.add(ze)}),f=M.pop(),xe},this.compileAsync=function(C,Z,me=null){let xe=this.compile(C,Z,me);return new Promise(re=>{function ze(){if(xe.forEach(function(je){ce.get(je).currentProgram.isReady()&&xe.delete(je)}),xe.size===0){re(C);return}setTimeout(ze,10)}be.get("KHR_parallel_shader_compile")!==null?ze():setTimeout(ze,10)})};let ht=null;function Dt(C){ht&&ht(C)}function T(){ue.stop()}function pe(){ue.start()}let ue=new Bm;ue.setAnimationLoop(Dt),typeof self<"u"&&ue.setContext(self),this.setAnimationLoop=function(C){ht=C,Fe.setAnimationLoop(C),C===null?ue.stop():ue.start()},Fe.addEventListener("sessionstart",T),Fe.addEventListener("sessionend",pe),this.render=function(C,Z){if(Z!==void 0&&Z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),Z.parent===null&&Z.matrixWorldAutoUpdate===!0&&Z.updateMatrixWorld(),Fe.enabled===!0&&Fe.isPresenting===!0&&(Fe.cameraAutoUpdate===!0&&Fe.updateCamera(Z),Z=Fe.getCamera()),C.isScene===!0&&C.onBeforeRender(b,C,Z,E),f=P.get(C,M.length),f.init(Z),M.push(f),J.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),_e.setFromProjectionMatrix(J,ci,Z.reversedDepth),de=this.localClippingEnabled,Be=X.init(this.clippingPlanes,de),m=ne.get(C,S.length),m.init(),S.push(m),Fe.enabled===!0&&Fe.isPresenting===!0){let ze=b.xr.getDepthSensingMesh();ze!==null&&Ae(ze,Z,-1/0,b.sortObjects)}Ae(C,Z,0,b.sortObjects),m.finish(),b.sortObjects===!0&&m.sort(Y,Q),se=Fe.enabled===!1||Fe.isPresenting===!1||Fe.hasDepthSensing()===!1,se&&fe.addToRenderList(m,C),this.info.render.frame++,Be===!0&&X.beginShadows();let me=f.state.shadowsArray;ee.render(me,C,Z),Be===!0&&X.endShadows(),this.info.autoReset===!0&&this.info.reset();let xe=m.opaque,re=m.transmissive;if(f.setupLights(),Z.isArrayCamera){let ze=Z.cameras;if(re.length>0)for(let je=0,st=ze.length;je<st;je++){let tt=ze[je];He(xe,re,C,tt)}se&&fe.render(C);for(let je=0,st=ze.length;je<st;je++){let tt=ze[je];Re(m,C,tt,tt.viewport)}}else re.length>0&&He(xe,re,C,Z),se&&fe.render(C),Re(m,C,Z);E!==null&&D===0&&(ke.updateMultisampleRenderTarget(E),ke.updateRenderTargetMipmap(E)),C.isScene===!0&&C.onAfterRender(b,C,Z),Ie.resetDefaultState(),v=-1,_=null,M.pop(),M.length>0?(f=M[M.length-1],Be===!0&&X.setGlobalState(b.clippingPlanes,f.state.camera)):f=null,S.pop(),S.length>0?m=S[S.length-1]:m=null};function Ae(C,Z,me,xe){if(C.visible===!1)return;if(C.layers.test(Z.layers)){if(C.isGroup)me=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(Z);else if(C.isLight)f.pushLight(C),C.castShadow&&f.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||_e.intersectsSprite(C)){xe&&Le.setFromMatrixPosition(C.matrixWorld).applyMatrix4(J);let je=j.update(C),st=C.material;st.visible&&m.push(C,je,st,me,Le.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||_e.intersectsObject(C))){let je=j.update(C),st=C.material;if(xe&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Le.copy(C.boundingSphere.center)):(je.boundingSphere===null&&je.computeBoundingSphere(),Le.copy(je.boundingSphere.center)),Le.applyMatrix4(C.matrixWorld).applyMatrix4(J)),Array.isArray(st)){let tt=je.groups;for(let mt=0,lt=tt.length;mt<lt;mt++){let dt=tt[mt],wt=st[dt.materialIndex];wt&&wt.visible&&m.push(C,je,wt,me,Le.z,dt)}}else st.visible&&m.push(C,je,st,me,Le.z,null)}}let ze=C.children;for(let je=0,st=ze.length;je<st;je++)Ae(ze[je],Z,me,xe)}function Re(C,Z,me,xe){let re=C.opaque,ze=C.transmissive,je=C.transparent;f.setupLightsView(me),Be===!0&&X.setGlobalState(b.clippingPlanes,me),xe&&K.viewport(L.copy(xe)),re.length>0&&qe(re,Z,me),ze.length>0&&qe(ze,Z,me),je.length>0&&qe(je,Z,me),K.buffers.depth.setTest(!0),K.buffers.depth.setMask(!0),K.buffers.color.setMask(!0),K.setPolygonOffset(!1)}function He(C,Z,me,xe){if((me.isScene===!0?me.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[xe.id]===void 0&&(f.state.transmissionRenderTarget[xe.id]=new Fn(1,1,{generateMipmaps:!0,type:be.has("EXT_color_buffer_half_float")||be.has("EXT_color_buffer_float")?Hr:hi,minFilter:$n,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Nt.workingColorSpace}));let ze=f.state.transmissionRenderTarget[xe.id],je=xe.viewport||L;ze.setSize(je.z*b.transmissionResolutionScale,je.w*b.transmissionResolutionScale);let st=b.getRenderTarget(),tt=b.getActiveCubeFace(),mt=b.getActiveMipmapLevel();b.setRenderTarget(ze),b.getClearColor(O),G=b.getClearAlpha(),G<1&&b.setClearColor(16777215,.5),b.clear(),se&&fe.render(me);let lt=b.toneMapping;b.toneMapping=Zi;let dt=xe.viewport;if(xe.viewport!==void 0&&(xe.viewport=void 0),f.setupLightsView(xe),Be===!0&&X.setGlobalState(b.clippingPlanes,xe),qe(C,me,xe),ke.updateMultisampleRenderTarget(ze),ke.updateRenderTargetMipmap(ze),be.has("WEBGL_multisampled_render_to_texture")===!1){let wt=!1;for(let at=0,Vt=Z.length;at<Vt;at++){let It=Z[at],Rt=It.object,ft=It.geometry,Ot=It.material,Ct=It.group;if(Ot.side===Dn&&Rt.layers.test(xe.layers)){let Qt=Ot.side;Ot.side=In,Ot.needsUpdate=!0,Je(Rt,me,xe,ft,Ot,Ct),Ot.side=Qt,Ot.needsUpdate=!0,wt=!0}}wt===!0&&(ke.updateMultisampleRenderTarget(ze),ke.updateRenderTargetMipmap(ze))}b.setRenderTarget(st,tt,mt),b.setClearColor(O,G),dt!==void 0&&(xe.viewport=dt),b.toneMapping=lt}function qe(C,Z,me){let xe=Z.isScene===!0?Z.overrideMaterial:null;for(let re=0,ze=C.length;re<ze;re++){let je=C[re],st=je.object,tt=je.geometry,mt=je.group,lt=je.material;lt.allowOverride===!0&&xe!==null&&(lt=xe),st.layers.test(me.layers)&&Je(st,Z,me,tt,lt,mt)}}function Je(C,Z,me,xe,re,ze){C.onBeforeRender(b,Z,me,xe,re,ze),C.modelViewMatrix.multiplyMatrices(me.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),re.onBeforeRender(b,Z,me,xe,C,ze),re.transparent===!0&&re.side===Dn&&re.forceSinglePass===!1?(re.side=In,re.needsUpdate=!0,b.renderBufferDirect(me,Z,xe,re,C,ze),re.side=Hi,re.needsUpdate=!0,b.renderBufferDirect(me,Z,xe,re,C,ze),re.side=Dn):b.renderBufferDirect(me,Z,xe,re,C,ze),C.onAfterRender(b,Z,me,xe,re,ze)}function $e(C,Z,me){Z.isScene!==!0&&(Z=q);let xe=ce.get(C),re=f.state.lights,ze=f.state.shadowsArray,je=re.state.version,st=H.getParameters(C,re.state,ze,Z,me),tt=H.getProgramCacheKey(st),mt=xe.programs;xe.environment=C.isMeshStandardMaterial?Z.environment:null,xe.fog=Z.fog,xe.envMap=(C.isMeshStandardMaterial?Ue:Pe).get(C.envMap||xe.environment),xe.envMapRotation=xe.environment!==null&&C.envMap===null?Z.environmentRotation:C.envMapRotation,mt===void 0&&(C.addEventListener("dispose",ve),mt=new Map,xe.programs=mt);let lt=mt.get(tt);if(lt!==void 0){if(xe.currentProgram===lt&&xe.lightsStateVersion===je)return Ye(C,st),lt}else st.uniforms=H.getUniforms(C),C.onBeforeCompile(st,b),lt=H.acquireProgram(st,tt),mt.set(tt,lt),xe.uniforms=st.uniforms;let dt=xe.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(dt.clippingPlanes=X.uniform),Ye(C,st),xe.needsLights=bt(C),xe.lightsStateVersion=je,xe.needsLights&&(dt.ambientLightColor.value=re.state.ambient,dt.lightProbe.value=re.state.probe,dt.directionalLights.value=re.state.directional,dt.directionalLightShadows.value=re.state.directionalShadow,dt.spotLights.value=re.state.spot,dt.spotLightShadows.value=re.state.spotShadow,dt.rectAreaLights.value=re.state.rectArea,dt.ltc_1.value=re.state.rectAreaLTC1,dt.ltc_2.value=re.state.rectAreaLTC2,dt.pointLights.value=re.state.point,dt.pointLightShadows.value=re.state.pointShadow,dt.hemisphereLights.value=re.state.hemi,dt.directionalShadowMap.value=re.state.directionalShadowMap,dt.directionalShadowMatrix.value=re.state.directionalShadowMatrix,dt.spotShadowMap.value=re.state.spotShadowMap,dt.spotLightMatrix.value=re.state.spotLightMatrix,dt.spotLightMap.value=re.state.spotLightMap,dt.pointShadowMap.value=re.state.pointShadowMap,dt.pointShadowMatrix.value=re.state.pointShadowMatrix),xe.currentProgram=lt,xe.uniformsList=null,lt}function Ke(C){if(C.uniformsList===null){let Z=C.currentProgram.getUniforms();C.uniformsList=Yr.seqWithValue(Z.seq,C.uniforms)}return C.uniformsList}function Ye(C,Z){let me=ce.get(C);me.outputColorSpace=Z.outputColorSpace,me.batching=Z.batching,me.batchingColor=Z.batchingColor,me.instancing=Z.instancing,me.instancingColor=Z.instancingColor,me.instancingMorph=Z.instancingMorph,me.skinning=Z.skinning,me.morphTargets=Z.morphTargets,me.morphNormals=Z.morphNormals,me.morphColors=Z.morphColors,me.morphTargetsCount=Z.morphTargetsCount,me.numClippingPlanes=Z.numClippingPlanes,me.numIntersection=Z.numClipIntersection,me.vertexAlphas=Z.vertexAlphas,me.vertexTangents=Z.vertexTangents,me.toneMapping=Z.toneMapping}function it(C,Z,me,xe,re){Z.isScene!==!0&&(Z=q),ke.resetTextureUnits();let ze=Z.fog,je=xe.isMeshStandardMaterial?Z.environment:null,st=E===null?b.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:Ns,tt=(xe.isMeshStandardMaterial?Ue:Pe).get(xe.envMap||je),mt=xe.vertexColors===!0&&!!me.attributes.color&&me.attributes.color.itemSize===4,lt=!!me.attributes.tangent&&(!!xe.normalMap||xe.anisotropy>0),dt=!!me.morphAttributes.position,wt=!!me.morphAttributes.normal,at=!!me.morphAttributes.color,Vt=Zi;xe.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(Vt=b.toneMapping);let It=me.morphAttributes.position||me.morphAttributes.normal||me.morphAttributes.color,Rt=It!==void 0?It.length:0,ft=ce.get(xe),Ot=f.state.lights;if(Be===!0&&(de===!0||C!==_)){let cn=C===_&&xe.id===v;X.setState(xe,C,cn)}let Ct=!1;xe.version===ft.__version?(ft.needsLights&&ft.lightsStateVersion!==Ot.state.version||ft.outputColorSpace!==st||re.isBatchedMesh&&ft.batching===!1||!re.isBatchedMesh&&ft.batching===!0||re.isBatchedMesh&&ft.batchingColor===!0&&re.colorTexture===null||re.isBatchedMesh&&ft.batchingColor===!1&&re.colorTexture!==null||re.isInstancedMesh&&ft.instancing===!1||!re.isInstancedMesh&&ft.instancing===!0||re.isSkinnedMesh&&ft.skinning===!1||!re.isSkinnedMesh&&ft.skinning===!0||re.isInstancedMesh&&ft.instancingColor===!0&&re.instanceColor===null||re.isInstancedMesh&&ft.instancingColor===!1&&re.instanceColor!==null||re.isInstancedMesh&&ft.instancingMorph===!0&&re.morphTexture===null||re.isInstancedMesh&&ft.instancingMorph===!1&&re.morphTexture!==null||ft.envMap!==tt||xe.fog===!0&&ft.fog!==ze||ft.numClippingPlanes!==void 0&&(ft.numClippingPlanes!==X.numPlanes||ft.numIntersection!==X.numIntersection)||ft.vertexAlphas!==mt||ft.vertexTangents!==lt||ft.morphTargets!==dt||ft.morphNormals!==wt||ft.morphColors!==at||ft.toneMapping!==Vt||ft.morphTargetsCount!==Rt)&&(Ct=!0):(Ct=!0,ft.__version=xe.version);let Qt=ft.currentProgram;Ct===!0&&(Qt=$e(xe,Z,re));let ii=!1,Bt=!1,Ii=!1,Gt=Qt.getUniforms(),an=ft.uniforms;if(K.useProgram(Qt.program)&&(ii=!0,Bt=!0,Ii=!0),xe.id!==v&&(v=xe.id,Bt=!0),ii||_!==C){K.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),Gt.setValue(x,"projectionMatrix",C.projectionMatrix),Gt.setValue(x,"viewMatrix",C.matrixWorldInverse);let gn=Gt.map.cameraPosition;gn!==void 0&&gn.setValue(x,Se.setFromMatrixPosition(C.matrixWorld)),V.logarithmicDepthBuffer&&Gt.setValue(x,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(xe.isMeshPhongMaterial||xe.isMeshToonMaterial||xe.isMeshLambertMaterial||xe.isMeshBasicMaterial||xe.isMeshStandardMaterial||xe.isShaderMaterial)&&Gt.setValue(x,"isOrthographic",C.isOrthographicCamera===!0),_!==C&&(_=C,Bt=!0,Ii=!0)}if(re.isSkinnedMesh){Gt.setOptional(x,re,"bindMatrix"),Gt.setOptional(x,re,"bindMatrixInverse");let cn=re.skeleton;cn&&(cn.boneTexture===null&&cn.computeBoneTexture(),Gt.setValue(x,"boneTexture",cn.boneTexture,ke))}re.isBatchedMesh&&(Gt.setOptional(x,re,"batchingTexture"),Gt.setValue(x,"batchingTexture",re._matricesTexture,ke),Gt.setOptional(x,re,"batchingIdTexture"),Gt.setValue(x,"batchingIdTexture",re._indirectTexture,ke),Gt.setOptional(x,re,"batchingColorTexture"),re._colorsTexture!==null&&Gt.setValue(x,"batchingColorTexture",re._colorsTexture,ke));let xn=me.morphAttributes;if((xn.position!==void 0||xn.normal!==void 0||xn.color!==void 0)&&le.update(re,me,Qt),(Bt||ft.receiveShadow!==re.receiveShadow)&&(ft.receiveShadow=re.receiveShadow,Gt.setValue(x,"receiveShadow",re.receiveShadow)),xe.isMeshGouraudMaterial&&xe.envMap!==null&&(an.envMap.value=tt,an.flipEnvMap.value=tt.isCubeTexture&&tt.isRenderTargetTexture===!1?-1:1),xe.isMeshStandardMaterial&&xe.envMap===null&&Z.environment!==null&&(an.envMapIntensity.value=Z.environmentIntensity),Bt&&(Gt.setValue(x,"toneMappingExposure",b.toneMappingExposure),ft.needsLights&&Ge(an,Ii),ze&&xe.fog===!0&&ie.refreshFogUniforms(an,ze),ie.refreshMaterialUniforms(an,xe,B,W,f.state.transmissionRenderTarget[C.id]),Yr.upload(x,Ke(ft),an,ke)),xe.isShaderMaterial&&xe.uniformsNeedUpdate===!0&&(Yr.upload(x,Ke(ft),an,ke),xe.uniformsNeedUpdate=!1),xe.isSpriteMaterial&&Gt.setValue(x,"center",re.center),Gt.setValue(x,"modelViewMatrix",re.modelViewMatrix),Gt.setValue(x,"normalMatrix",re.normalMatrix),Gt.setValue(x,"modelMatrix",re.matrixWorld),xe.isShaderMaterial||xe.isRawShaderMaterial){let cn=xe.uniformsGroups;for(let gn=0,A=cn.length;gn<A;gn++){let k=cn[gn];rt.update(k,Qt),rt.bind(k,Qt)}}return Qt}function Ge(C,Z){C.ambientLightColor.needsUpdate=Z,C.lightProbe.needsUpdate=Z,C.directionalLights.needsUpdate=Z,C.directionalLightShadows.needsUpdate=Z,C.pointLights.needsUpdate=Z,C.pointLightShadows.needsUpdate=Z,C.spotLights.needsUpdate=Z,C.spotLightShadows.needsUpdate=Z,C.rectAreaLights.needsUpdate=Z,C.hemisphereLights.needsUpdate=Z}function bt(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return I},this.getActiveMipmapLevel=function(){return D},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(C,Z,me){let xe=ce.get(C);xe.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,xe.__autoAllocateDepthBuffer===!1&&(xe.__useRenderToTexture=!1),ce.get(C.texture).__webglTexture=Z,ce.get(C.depthTexture).__webglTexture=xe.__autoAllocateDepthBuffer?void 0:me,xe.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,Z){let me=ce.get(C);me.__webglFramebuffer=Z,me.__useDefaultFramebuffer=Z===void 0};let yt=x.createFramebuffer();this.setRenderTarget=function(C,Z=0,me=0){E=C,I=Z,D=me;let xe=!0,re=null,ze=!1,je=!1;if(C){let tt=ce.get(C);if(tt.__useDefaultFramebuffer!==void 0)K.bindFramebuffer(x.FRAMEBUFFER,null),xe=!1;else if(tt.__webglFramebuffer===void 0)ke.setupRenderTarget(C);else if(tt.__hasExternalTextures)ke.rebindTextures(C,ce.get(C.texture).__webglTexture,ce.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let dt=C.depthTexture;if(tt.__boundDepthTexture!==dt){if(dt!==null&&ce.has(dt)&&(C.width!==dt.image.width||C.height!==dt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ke.setupDepthRenderbuffer(C)}}let mt=C.texture;(mt.isData3DTexture||mt.isDataArrayTexture||mt.isCompressedArrayTexture)&&(je=!0);let lt=ce.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(lt[Z])?re=lt[Z][me]:re=lt[Z],ze=!0):C.samples>0&&ke.useMultisampledRTT(C)===!1?re=ce.get(C).__webglMultisampledFramebuffer:Array.isArray(lt)?re=lt[me]:re=lt,L.copy(C.viewport),z.copy(C.scissor),N=C.scissorTest}else L.copy(Me).multiplyScalar(B).floor(),z.copy(we).multiplyScalar(B).floor(),N=De;if(me!==0&&(re=yt),K.bindFramebuffer(x.FRAMEBUFFER,re)&&xe&&K.drawBuffers(C,re),K.viewport(L),K.scissor(z),K.setScissorTest(N),ze){let tt=ce.get(C.texture);x.framebufferTexture2D(x.FRAMEBUFFER,x.COLOR_ATTACHMENT0,x.TEXTURE_CUBE_MAP_POSITIVE_X+Z,tt.__webglTexture,me)}else if(je){let tt=Z;for(let mt=0;mt<C.textures.length;mt++){let lt=ce.get(C.textures[mt]);x.framebufferTextureLayer(x.FRAMEBUFFER,x.COLOR_ATTACHMENT0+mt,lt.__webglTexture,me,tt)}}else if(C!==null&&me!==0){let tt=ce.get(C.texture);x.framebufferTexture2D(x.FRAMEBUFFER,x.COLOR_ATTACHMENT0,x.TEXTURE_2D,tt.__webglTexture,me)}v=-1},this.readRenderTargetPixels=function(C,Z,me,xe,re,ze,je,st=0){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let tt=ce.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&je!==void 0&&(tt=tt[je]),tt){K.bindFramebuffer(x.FRAMEBUFFER,tt);try{let mt=C.textures[st],lt=mt.format,dt=mt.type;if(!V.textureFormatReadable(lt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!V.textureTypeReadable(dt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Z>=0&&Z<=C.width-xe&&me>=0&&me<=C.height-re&&(C.textures.length>1&&x.readBuffer(x.COLOR_ATTACHMENT0+st),x.readPixels(Z,me,xe,re,Ce.convert(lt),Ce.convert(dt),ze))}finally{let mt=E!==null?ce.get(E).__webglFramebuffer:null;K.bindFramebuffer(x.FRAMEBUFFER,mt)}}},this.readRenderTargetPixelsAsync=async function(C,Z,me,xe,re,ze,je,st=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let tt=ce.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&je!==void 0&&(tt=tt[je]),tt)if(Z>=0&&Z<=C.width-xe&&me>=0&&me<=C.height-re){K.bindFramebuffer(x.FRAMEBUFFER,tt);let mt=C.textures[st],lt=mt.format,dt=mt.type;if(!V.textureFormatReadable(lt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!V.textureTypeReadable(dt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let wt=x.createBuffer();x.bindBuffer(x.PIXEL_PACK_BUFFER,wt),x.bufferData(x.PIXEL_PACK_BUFFER,ze.byteLength,x.STREAM_READ),C.textures.length>1&&x.readBuffer(x.COLOR_ATTACHMENT0+st),x.readPixels(Z,me,xe,re,Ce.convert(lt),Ce.convert(dt),0);let at=E!==null?ce.get(E).__webglFramebuffer:null;K.bindFramebuffer(x.FRAMEBUFFER,at);let Vt=x.fenceSync(x.SYNC_GPU_COMMANDS_COMPLETE,0);return x.flush(),await lm(x,Vt,4),x.bindBuffer(x.PIXEL_PACK_BUFFER,wt),x.getBufferSubData(x.PIXEL_PACK_BUFFER,0,ze),x.deleteBuffer(wt),x.deleteSync(Vt),ze}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,Z=null,me=0){let xe=Math.pow(2,-me),re=Math.floor(C.image.width*xe),ze=Math.floor(C.image.height*xe),je=Z!==null?Z.x:0,st=Z!==null?Z.y:0;ke.setTexture2D(C,0),x.copyTexSubImage2D(x.TEXTURE_2D,me,0,0,je,st,re,ze),K.unbindTexture()};let gt=x.createFramebuffer(),_t=x.createFramebuffer();this.copyTextureToTexture=function(C,Z,me=null,xe=null,re=0,ze=null){ze===null&&(re!==0?(Dr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ze=re,re=0):ze=0);let je,st,tt,mt,lt,dt,wt,at,Vt,It=C.isCompressedTexture?C.mipmaps[ze]:C.image;if(me!==null)je=me.max.x-me.min.x,st=me.max.y-me.min.y,tt=me.isBox3?me.max.z-me.min.z:1,mt=me.min.x,lt=me.min.y,dt=me.isBox3?me.min.z:0;else{let xn=Math.pow(2,-re);je=Math.floor(It.width*xn),st=Math.floor(It.height*xn),C.isDataArrayTexture?tt=It.depth:C.isData3DTexture?tt=Math.floor(It.depth*xn):tt=1,mt=0,lt=0,dt=0}xe!==null?(wt=xe.x,at=xe.y,Vt=xe.z):(wt=0,at=0,Vt=0);let Rt=Ce.convert(Z.format),ft=Ce.convert(Z.type),Ot;Z.isData3DTexture?(ke.setTexture3D(Z,0),Ot=x.TEXTURE_3D):Z.isDataArrayTexture||Z.isCompressedArrayTexture?(ke.setTexture2DArray(Z,0),Ot=x.TEXTURE_2D_ARRAY):(ke.setTexture2D(Z,0),Ot=x.TEXTURE_2D),x.pixelStorei(x.UNPACK_FLIP_Y_WEBGL,Z.flipY),x.pixelStorei(x.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),x.pixelStorei(x.UNPACK_ALIGNMENT,Z.unpackAlignment);let Ct=x.getParameter(x.UNPACK_ROW_LENGTH),Qt=x.getParameter(x.UNPACK_IMAGE_HEIGHT),ii=x.getParameter(x.UNPACK_SKIP_PIXELS),Bt=x.getParameter(x.UNPACK_SKIP_ROWS),Ii=x.getParameter(x.UNPACK_SKIP_IMAGES);x.pixelStorei(x.UNPACK_ROW_LENGTH,It.width),x.pixelStorei(x.UNPACK_IMAGE_HEIGHT,It.height),x.pixelStorei(x.UNPACK_SKIP_PIXELS,mt),x.pixelStorei(x.UNPACK_SKIP_ROWS,lt),x.pixelStorei(x.UNPACK_SKIP_IMAGES,dt);let Gt=C.isDataArrayTexture||C.isData3DTexture,an=Z.isDataArrayTexture||Z.isData3DTexture;if(C.isDepthTexture){let xn=ce.get(C),cn=ce.get(Z),gn=ce.get(xn.__renderTarget),A=ce.get(cn.__renderTarget);K.bindFramebuffer(x.READ_FRAMEBUFFER,gn.__webglFramebuffer),K.bindFramebuffer(x.DRAW_FRAMEBUFFER,A.__webglFramebuffer);for(let k=0;k<tt;k++)Gt&&(x.framebufferTextureLayer(x.READ_FRAMEBUFFER,x.COLOR_ATTACHMENT0,ce.get(C).__webglTexture,re,dt+k),x.framebufferTextureLayer(x.DRAW_FRAMEBUFFER,x.COLOR_ATTACHMENT0,ce.get(Z).__webglTexture,ze,Vt+k)),x.blitFramebuffer(mt,lt,je,st,wt,at,je,st,x.DEPTH_BUFFER_BIT,x.NEAREST);K.bindFramebuffer(x.READ_FRAMEBUFFER,null),K.bindFramebuffer(x.DRAW_FRAMEBUFFER,null)}else if(re!==0||C.isRenderTargetTexture||ce.has(C)){let xn=ce.get(C),cn=ce.get(Z);K.bindFramebuffer(x.READ_FRAMEBUFFER,gt),K.bindFramebuffer(x.DRAW_FRAMEBUFFER,_t);for(let gn=0;gn<tt;gn++)Gt?x.framebufferTextureLayer(x.READ_FRAMEBUFFER,x.COLOR_ATTACHMENT0,xn.__webglTexture,re,dt+gn):x.framebufferTexture2D(x.READ_FRAMEBUFFER,x.COLOR_ATTACHMENT0,x.TEXTURE_2D,xn.__webglTexture,re),an?x.framebufferTextureLayer(x.DRAW_FRAMEBUFFER,x.COLOR_ATTACHMENT0,cn.__webglTexture,ze,Vt+gn):x.framebufferTexture2D(x.DRAW_FRAMEBUFFER,x.COLOR_ATTACHMENT0,x.TEXTURE_2D,cn.__webglTexture,ze),re!==0?x.blitFramebuffer(mt,lt,je,st,wt,at,je,st,x.COLOR_BUFFER_BIT,x.NEAREST):an?x.copyTexSubImage3D(Ot,ze,wt,at,Vt+gn,mt,lt,je,st):x.copyTexSubImage2D(Ot,ze,wt,at,mt,lt,je,st);K.bindFramebuffer(x.READ_FRAMEBUFFER,null),K.bindFramebuffer(x.DRAW_FRAMEBUFFER,null)}else an?C.isDataTexture||C.isData3DTexture?x.texSubImage3D(Ot,ze,wt,at,Vt,je,st,tt,Rt,ft,It.data):Z.isCompressedArrayTexture?x.compressedTexSubImage3D(Ot,ze,wt,at,Vt,je,st,tt,Rt,It.data):x.texSubImage3D(Ot,ze,wt,at,Vt,je,st,tt,Rt,ft,It):C.isDataTexture?x.texSubImage2D(x.TEXTURE_2D,ze,wt,at,je,st,Rt,ft,It.data):C.isCompressedTexture?x.compressedTexSubImage2D(x.TEXTURE_2D,ze,wt,at,It.width,It.height,Rt,It.data):x.texSubImage2D(x.TEXTURE_2D,ze,wt,at,je,st,Rt,ft,It);x.pixelStorei(x.UNPACK_ROW_LENGTH,Ct),x.pixelStorei(x.UNPACK_IMAGE_HEIGHT,Qt),x.pixelStorei(x.UNPACK_SKIP_PIXELS,ii),x.pixelStorei(x.UNPACK_SKIP_ROWS,Bt),x.pixelStorei(x.UNPACK_SKIP_IMAGES,Ii),ze===0&&Z.generateMipmaps&&x.generateMipmap(Ot),K.unbindTexture()},this.initRenderTarget=function(C){ce.get(C).__webglFramebuffer===void 0&&ke.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?ke.setTextureCube(C,0):C.isData3DTexture?ke.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?ke.setTexture2DArray(C,0):ke.setTexture2D(C,0),K.unbindTexture()},this.resetState=function(){I=0,D=0,E=null,K.reset(),Ie.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ci}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Nt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Nt._getUnpackColorSpace()}};var sa=he;function Hm(n,e,t){let i=t?768:1536,s=new Yi(i,i,Kn);s.minFilter=s.magFilter=Mn;let r=new Fn(i,i,{depthTexture:s}),o=new $i(-17,17,17,-17,.15,56);o.layers.set(1);let a=new kr({side:Dn}),l=new sa,c=new sa,u=new Ut,d={sunDepth:{value:s},sunMatrix:{value:u},sunDir:{value:l},pixel:{value:1/i}},h=-5;function p(g,y,m){if(m-h<(t?.049:.026)&&c.distanceToSquared(g)<4)return;h=m,c.copy(g).round(),l.set(.62,.84,-.76).normalize().applyQuaternion(y.quaternion),o.position.copy(c).addScaledVector(l,27),o.lookAt(c),o.updateMatrixWorld(),u.multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse);let f=e.background;e.background=null,e.overrideMaterial=a,n.setScissorTest(!1),n.setRenderTarget(r),n.render(e,o),n.setRenderTarget(null),n.setScissorTest(!0),e.background=f,e.overrideMaterial=null}return{render:p,uniforms:d}}function Gm(n,e){let t=new Br(new Uint8Array(n),512,512);t.wrapS=t.wrapT=Pr,t.minFilter=$n,t.magFilter=zn,t.generateMipmaps=!0,t.needsUpdate=!0;let i={...e.uniforms,relief:{value:t},clock:{value:0},anchor:{value:new sa},feet:{value:[new sa,new sa]}},o={uniforms:i,vertexShader:`
 attribute vec4 pigments;
 attribute vec3 detail;
 varying vec3 pos,n,local;
 varying vec4 hue;
 varying vec3 mask;
 uniform float clock;
 void main(){
   vec3 a=position;
   #ifdef AURA
   if(pigments.w>1.5){
    a.x+=.7*sin(clock*.64+position.z);
    a.y+=.6*cos(clock*.88+position.x);
   }
   #else
   if(pigments.w==2. && a.y<-.1){
     a.z+=min(1.,-a.y*.092)*(.38*sin(clock*1.5+a.x*.87+a.y*.44)+.15*cos(clock*2.4+a.x*2.1));
   }
   if(pigments.w==3.)a.x+=.052*detail.z*sin(2.2*clock+a.z*2.+a.x);
   #endif
   vec4 world=modelMatrix*vec4(a,1.);
   pos=world.xyz;local=a;n=mat3(modelMatrix)*normal;
   hue=pigments;mask=detail;
   gl_Position=projectionMatrix*viewMatrix*world;
 }`,fragmentShader:`
 varying vec3 pos,n,local;
 varying vec4 hue;
 varying vec3 mask;
 uniform float clock,pixel;
 uniform vec3 feet[2],anchor,sunDir;
 uniform sampler2D relief,sunDepth;
 uniform mat4 sunMatrix;
 float shadeAt(vec3 p, float nl){
   vec3 coord=(sunMatrix*vec4(p,1.)).xyz*.5+.5;
   float border=max(abs(coord.x-.5),abs(coord.y-.5));
   if(border>.5||coord.z>=1.||coord.z<=0.)return 1.;
   float z=coord.z-(.00054+.00078*(1.-nl));
   vec2 uv=coord.xy;
   float shade=0.;
   for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++)
     shade+=step(z,textureLod(sunDepth,uv+vec2(float(i),float(j))*pixel*1.27,0.).r);
   return mix(shade/9.,1.,smoothstep(.40,.5,border));
 }
 float satur(float x){return clamp(x,0.,1.);}
 vec3 tone(vec3 c){
   return pow(clamp((c*(2.51*c+.03))/(c*(2.43*c+.59)+.14),0.,1.),vec3(.4545));
 }
 void main(){
   vec3 view=cameraPosition-pos;
   float d=length(view);
   vec3 V=view/max(d,.001);
   vec3 tint=hue.rgb/255.;
   float m=floor(hue.w+.5);
   #ifdef AURA
    vec2 st=mask.yz*2.-1.;
    float w=pow(max(0.,1.-length(st)),2.3);
    if(m>.5&&m<1.5)w=.23*pow(max(0.,1.-abs(st.x)),2.)*pow(mask.z,1.7)*(.88+.12*sin(clock*.7+pos.x*.48));
    if(m>1.5)w*=.45+.35*sin(clock*2.+pos.x*9.);
    gl_FragColor=vec4(tint*tint*w*exp(-d*.018)*smoothstep(.7,3.,d),1.);
   #else
    vec3 N=normalize(n);
    if(dot(N,V)<0.)N=-N;
    vec3 an=abs(N);
    vec2 uv=an.y>.62?local.xz:vec2(an.x>.65?local.z:local.x,local.y);
    bool water=m>5.5;
    uv*=water?vec2(.31,.084):vec2(.212);
    if(water)uv.y+=clock*.74;
    vec4 grain=texture2D(relief,uv);
    vec4 small=texture2D(relief,uv*4.38+.193);
    vec2 edge=min(mask.yz,1.-mask.yz);
    float seam=min(edge.x,edge.y);
    float lip=1.-smoothstep(.001,.024,seam);
    vec3 bevel=vec3((mask.y-.5)*step(edge.x,edge.y),0.,(mask.z-.5)*step(edge.y,edge.x))*lip;
    vec3 bump=vec3(grain.g,small.b,grain.b)-.5;
    vec3 R=normalize(N+bump*(m==1.?.16:.54)+bevel*.31);
    vec3 L=sunDir;
    float diff=satur(dot(R,L)),nv=satur(dot(R,V));
    float direct=shadeAt(pos,diff);
    vec3 q=pos-anchor;
    float stripe=sin(dot(q,vec3(.27,.059,.139))+1.3)+.19*sin(q.z*.91);
    float shaft=.16+.84*smoothstep(-.47,.21,stripe);
    float glow=smoothstep(.2,1.,sin(pos.x*.4+.17*pos.z-pos.y*.14));
    float g=grain.r+.45*(small.r-.5);
    vec3 base=pow(tint,vec3(2.2))*(mask.x/128.);
    bool metal=m>.5&&m<1.5;
    if(metal){
      float patina=1.-smoothstep(.17,.39,g);
      base=mix(base,vec3(.022,.065,.068),.8*patina);
      base*=.62+g*.72;
    }else if(m<.5){
      float vein=1.-smoothstep(.002,.019,abs(grain.r+.08*(small.g-.5)-.43));
      base*=(.49+.96*g)*(.89+.22*small.a)*(1.-.145*vein);
    }else if(m==2.)base*=.56+.66*g;
    vec3 ambient=mix(vec3(.062,.038,.087),vec3(.29,.34,.56),.5+.5*R.y);
    vec3 lamp=vec3(abs(q.x)-8.54,q.y-1.35,abs(q.z)-8.54);
    float heat=1./(.51+dot(lamp,lamp)*.37);
    vec3 fire=vec3(3.8,1.24,.23)*heat*(.94+.06*sin(clock*9.+q.x+q.z));
    vec3 sun=vec3(1.72,.99,.46)*direct*shaft;
    vec3 c=base*(ambient+sun*(.05+diff)+fire+glow*vec3(.085,.031,.009));
    float fres=pow(1.-nv,4.);
    vec3 refl=reflect(-V,R);
    float gloss=satur(dot(normalize(L+V),R));
    if(metal){
     float streak=pow(satur(1.-abs(refl.y-.13)),14.);
     c+=base*(vec3(.24,.3,.47)*(.38+refl.y*.31)+vec3(1.54,1.06,.48)*streak+.26*fres);
     c+=sun*pow(gloss,64.)*(.44+grain.a);
    }else{
     c+=sun*pow(gloss,27.)*(.033+.048*grain.r)+vec3(.12,.116,.2)*fres*.52;
    }
    if(m<1.5){
     c*=1.-lip*.56;
     c+=base*(.14+.38*diff)*satur(1.-abs(seam-.022)*73.)*(.34+grain.a);
    }
    if(m==4.)c=base*(2.65+g*1.6+fres)+.025;
    if(m==5.)c=base*(2.3+g*2.67);
    if(water)c=mix(vec3(.016,.08,.19),vec3(.21,.73,1.2),satur(g*g*1.7))+vec3(.22,.52,.64)*fres;
    vec3 u=pos-feet[0],b=pos-feet[1];
    c*=1.-.59*exp(-min(dot(u,u),dot(b,b))*3.1);
    c=tone(c);
    float mist=1.-exp(-max(d-7.,0.)*.014);
    vec3 haze=mix(vec3(.22,.22,.386),vec3(.58,.55,.81),smoothstep(-9.,22.,q.y));
    float pit=satur((-q.y-3.)*.046);
    haze=mix(haze,vec3(.78,.55,.64),pit);
    float sunward=pow(satur(dot(-V,L)),9.);
    haze+=sunward*vec3(.66,.41,.095);
    mist=max(mist,min(1.,pit*1.17));
    c=mix(c,haze,mist*(m==5.?.72:1.));
    gl_FragColor=sRGBTransferEOTF(vec4(c,1.));
   #endif
 }`,side:Dn},a=new nn(o),l=new nn({...o,defines:{AURA:1},transparent:!0,blending:Ji,depthWrite:!1,forceSinglePass:!0}),c=new nn({transparent:!0,depthWrite:!1,blending:Ji,uniforms:i,vertexShader:`
    varying vec2 st;
    varying float distanceToEye;
    void main(){
     st=uv*2.-1.;
     vec4 p=modelViewMatrix*vec4(position,1.);
     gl_Position=projectionMatrix*p;distanceToEye=-p.z;
    }`,fragmentShader:`
    varying vec2 st;
    varying float distanceToEye;
    uniform float clock;
    void main(){
     float a=atan(st.y,st.x),r=length(st);
     float spokes=.55*pow(abs(cos(a*4.+clock*.021)),16.)+.21*pow(abs(sin(a*12.+clock*.048)),6.);
     float halo=exp(-r*4.6)*(.61+spokes)+.74*exp(-r*17.)+1.42*exp(-r*54.);
     float energy=halo*(1.-smoothstep(.66,1.,r))*exp(-.011*distanceToEye);
     gl_FragColor=vec4(vec3(1.,.48,.128)*energy,1.);
    }`});return{wall:a,light:l,flare:c,uniforms:i}}var hM=he,{sin:Js,cos:dM}=Math;async function Wm(){async function n(a){let l=await fetch("./art/"+a+".pack");if(!l.ok)throw Error("Unable to read "+a);return new Response(l.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}let[e,t,i,s,r]=await Promise.all(["hall.json","hall.bin","red","blue","relief"].map(n));return{data:JSON.parse(new TextDecoder().decode(e)),hall:t,red:i,blue:s,relief:r}}function qm(n,e,t){let{data:i,hall:s}=n,r=new DataView(s),o=Gm(n.relief,t),a=0,l=i.meshes.map(b=>{let R=r.getUint32(a,!0),I=r.getUint32(a+4,!0);a+=8;let D=new pn,E=new Float32Array(R*3),v=new Uint8Array(R*4),_=new Uint8Array(R*3);for(let L=0;L<R;L++,a+=20){for(let z=0;z<3;z++)E[3*L+z]=r.getFloat32(a+4*z,!0),_[3*L+z]=r.getUint8(a+16+z);for(let z=0;z<4;z++)v[4*L+z]=r.getUint8(a+12+z)}return D.setAttribute("position",new Kt(E,3)),D.setAttribute("pigments",new Kt(v,4)),D.setAttribute("detail",new Kt(_,3)),D.setIndex(new Kt(new Uint32Array(s,a,I),1)),a+=I*4,D.computeVertexNormals(),D.computeBoundingSphere(),D}),c=[],u=[],d=[],h=[],p=[],g=[],y=new ui(66,66);i.parts.forEach((b,R)=>{let{p:I,s:D,q:E,parent:v,mesh:_,name:L,light:z}=b,N=_<0?new vn:new Jt(l[_],z?o.light:o.wall);if(N.position.set(I.x,I.y,-I.z),N.quaternion.set(-E.x,-E.y,E.z,E.w),N.scale.set(D.x,D.y,D.z),N.name=L,N.matrixAutoUpdate=!1,N.updateMatrix(),_>=0&&!z&&!/well|Lancets|Silk|pier|arch|Piston foot|Aqueduct|plinth|cascade|Golden sedge|Balcony|creeper|rug|frieze/i.test(L)&&N.layers.enable(1),c.push(N),(v<0?e:c[v]).add(N),L==="Sun wheel"){let O=new Jt(y,o.flare);O.position.z=1.67,N.add(O)}L==="Key"&&d.push(N),L==="Door leaf"&&h.push(N),(L==="Escapement"||L==="Winch")&&u.push(N),(L.startsWith("Sun dial")||L==="Wind rose")&&g.push(N)}),e.updateMatrixWorld(!0);for(let b of c)if(b.isMesh){let R=b.geometry.boundingSphere.clone().applyMatrix4(b.matrixWorld),I=/Golden sedge|Piston|Rug|Car[t]|Dust|Creepers|frieze|Aura|Suspension|Balcony/i.test(b.name);/^(Seal|Flail|Sweeper|Teeth |Tripwire|Key)$/.test(b.name)||p.push([b,R.center,R.radius,I])}let m=-1,f=-1,S;function M(b,R,I,D){let{s:E,c:v}=b;if(o.uniforms.clock.value=D,o.uniforms.anchor.value.set(v.anchor.x,v.anchor.y,-v.anchor.z),m!==E.n){if(m>=0&&m<36)for(let _ of i.courts[m].steps){let{x:L,y:z,z:N}=i.parts[_.id].p;c[_.id].position.set(L,z,-N),c[_.id].updateMatrix()}m=E.n,f=-1,S=E.n<36?c[v.root].children.find(_=>_.name==="Seal"):null}if(D-f>.36){for(let[_,L,z,N]of p){let O=(N?I?34:55:I?83:129)+z;_.visible=L.distanceToSquared(R)<O*O}f=D}if(S){let _=E.cross?E.elapsed-(E.unlocked??-2):0;S.visible=_<.62,S.position.y=-1.32*Math.min(1,_/.62)**2,S.updateMatrix()}for(let[_,L]of u.entries())L.visible&&(L.rotation.z=D*(_%2?.14:-.13),L.updateMatrix());for(let[_,L]of g.entries())L.visible&&(L.rotation.y=D*(L.name==="Wind rose"?1.06:_%2?.46:-.46),L.updateMatrix());d.forEach((_,L)=>_.visible=L<Math.floor((E.n+Number(E.cross))/3)),h.forEach((_,L)=>{_.position.x=(L?1:-1)*(3+5.7*E.gate*E.gate*(3-2*E.gate)),_.updateMatrix()});for(let _=0;_<36;_++){let L=i.courts[_],{x:z,y:N,z:O}=L.anchor;if(_!==E.n&&(z-R.x)**2+(N-R.y)**2+(O+R.z)**2>90**2)continue;let G=_===E.n?E.time:E.elapsed;L.traps.forEach(U=>{let{hidden:W,yaw:B,tilt:Y,dy:Q}=b.trap(U,G,_),Me=c[U.id];Me.visible=!W,Me.rotation.set(0,-(B||0),Y||0),Me.position.y=U.y+(Q||0),Me.updateMatrix()}),L.steps.forEach((U,W)=>{if(U.mode<1||U.mode>3)return;let B=b.step(W,G,_),Y=c[U.id];if(Y.position.set(B.x,B.y,-B.z),U.mode===3)for(let Q of Y.children)Q.name==="Counterweight"&&(Q.rotation.set(-Math.PI/2,0,0),Q.rotateZ(B.y*.35),Q.updateMatrix());Y.updateMatrix()})}}return{sync:M,feet:o.uniforms.feet.value,relief:o.uniforms.relief.value}}function cd(n,e,t){let i=new DataView(n),s=0,r=()=>{let E=i.getInt32(s,!0);return s+=4,E},o=()=>{let E=i.getFloat32(s,!0);return s+=4,E};r();let a=r(),l=r(),c=r(),u=[],d={},h=[],p=new vn;for(let E=0;E<a;E++){let v=i.getUint8(s++),_=new TextDecoder().decode(new Uint8Array(n,s,v));s+=v;let L=r(),z=new Nr,N=new hM(o(),o(),-o());h.push(N),z.name=_,z.position.copy(N),L>=0&&(z.position.sub(h[L]),u[L].add(z)),u.push(z),d[_]=z}let g=new Float32Array(l*3),y=new Float32Array(l*3),m=new Uint16Array(l*4),f=new Float32Array(l*4);for(let E=0;E<l;E++){g.set([o(),o(),-o()],3*E),y.set([o()**2.2,o()**2.2,o()**2.2],3*E),s+=8,m[4*E]=o(),m[4*E+1]=o();let v=o();f[4*E]=1-v,f[4*E+1]=v,s+=12}let S=new Uint16Array(c);for(let E=0;E<c;E++)S[E]=r();let M=new pn;for(let[E,v,_]of[["position",g,3],["color",y,3],["skinIndex",m,4],["skinWeight",f,4]])M.setAttribute(E,new Kt(v,_));M.setIndex(new Kt(S,1)),M.computeVertexNormals();let b=new zo(M,new ys({vertexColors:!0,side:Dn,roughness:.73}));b.frustumCulled=!1,b.layers.enable(1);for(let E of u)E.parent||b.add(E);b.updateMatrixWorld(!0),b.bind(new Vo(u)),p.add(b),e.add(p);let R=0,I=d.Pelvis.position.y;function D(E,v=0,_=0,L=0){let z=d[E];z&&z.rotation.set(-v*si,-_*si,L*si,"YXZ")}return(E,v,_)=>{p.position.set(E.x,E.y,-E.z),p.rotation.y=-E.dir;let L=Math.min(1,E.speed/6),z=!E.g,N=E.slide,O=E.glide;R+=v*L*12;let G=Js(R)*L,U=E.dash?52:O?31:N?-11:z?19:L*17;d.Pelvis.position.y=I+(N?-.31:.017*Js(_*2)-.06*L*Math.abs(G)),D("Spine",U*.7,G*9),D("Chest",U*.3),D("Head",-U*.79+Js(_)*2),D("Mane",L*13+Js(_*2)*3),D("Ends",L*8,0,4*Js(_*2));for(let W of[-1,1]){let B=W>0?"R":"L",Y=W*G,Q=N?-68+14*W:z?-22-W*27:Y*37-13*L,Me=N?62+W*24:z?54:L*(18+Math.max(0,-W*dM(R))*50);D("Thigh"+B,Q),D("Knee"+B,Me),D("Foot"+B,-Q-Me,7*W),D("Arm"+B,5-43*Y,-8*W,(O?69:z?36:10)*W),D("Elbow"+B,-11-37*L);let we=Js(_*(z?6:2))*(z?11:4);D("Wing"+B,-U*.7,W*(8+L*15-we*.6),W*(we+(O?t?33:16:0))),D("Pinion"+B,5,W*we,W*we*.8),D("Skirt"+B,Math.min(0,Q*.62))}for(let W=0;W<8;W++)D("Tail"+W,L*(W<3?10:2),4*Js(_*2-W*.6));return p}}var ra=new he;function Jn(n,e,t,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;ra.copy(e),ra[i]=0,ra.normalize();let c=.5*o/(o+a),u=1-ra.angleTo(n)/l;return Math.sign(ra[t])===1?u*c:a/(o+a)+c+c*(1-u)}var Ul=class n extends Si{constructor(e=1,t=1,i=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,i/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new he,c=new he,u=new he(e,t,i).divideScalar(2).subScalar(r),d=this.attributes.position.array,h=this.attributes.normal.array,p=this.attributes.uv.array,g=d.length/6,y=new he,m=.5/o;for(let f=0,S=0;f<d.length;f+=3,S+=2)switch(l.fromArray(d,f),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),d[f+0]=u.x*Math.sign(l.x)+c.x*r,d[f+1]=u.y*Math.sign(l.y)+c.y*r,d[f+2]=u.z*Math.sign(l.z)+c.z*r,h[f+0]=c.x,h[f+1]=c.y,h[f+2]=c.z,Math.floor(f/g)){case 0:y.set(1,0,0),p[S+0]=Jn(y,c,"z","y",r,i),p[S+1]=1-Jn(y,c,"y","z",r,t);break;case 1:y.set(-1,0,0),p[S+0]=1-Jn(y,c,"z","y",r,i),p[S+1]=1-Jn(y,c,"y","z",r,t);break;case 2:y.set(0,1,0),p[S+0]=1-Jn(y,c,"x","z",r,e),p[S+1]=Jn(y,c,"z","x",r,i);break;case 3:y.set(0,-1,0),p[S+0]=1-Jn(y,c,"x","z",r,e),p[S+1]=1-Jn(y,c,"z","x",r,i);break;case 4:y.set(0,0,1),p[S+0]=1-Jn(y,c,"x","y",r,e),p[S+1]=1-Jn(y,c,"y","x",r,t);break;case 5:y.set(0,0,-1),p[S+0]=Jn(y,c,"x","y",r,e),p[S+1]=1-Jn(y,c,"y","x",r,t);break}}static fromJSON(e){return new n(e.width,e.height,e.depth,e.segments,e.radius)}};var{sin:Zt,cos:Gn,PI:Zs}=Math,Xm=n=>(n=vi(n,0,1),n*n*(3-2*n)),oa=n=>new St(n).convertLinearToSRGB();function fM(n){let e={relief:{value:n},tint:{value:new St},clock:{value:0},pulse:{value:0},power:{value:0},guide:{value:0},focus:{value:0},charge:{value:0}};return new nn({uniforms:e,transparent:!0,depthWrite:!1,vertexShader:`
   varying vec2 st;
   void main(){st=position.xy*2.8;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
  `,fragmentShader:`
   varying vec2 st;
   uniform vec3 tint;
   uniform float clock,power,pulse,guide,focus,charge;
   uniform sampler2D relief;
   float ring(float r,float a,float w,float aa){return 1.-smoothstep(w-aa,w+aa,abs(r-a));}
   void main(){
     float r=length(st),aa=max(.002,fwidth(r)*.56),a=atan(st.y,st.x);
     float sweep=cos(a*2.-clock);
     vec3 gold=vec3(1.,.75,.28);
     float grit=texture2D(relief,st*.71).r;
     float sun=.5+.5*cos(a-.9);
     float shine=pow(abs(cos(a-.95)),8.);
     vec3 brass=mix(vec3(.4,.21,.13),vec3(.98,.73,.4),.25+sun*.56+.4*shine);
     brass*=.68+.48*grit;
     if(r>1.){
       float air=1.-smoothstep(1.,1.39,r);
       float signal=guide*ring(r,1.18+.045*sweep,.039,aa);
       float teeth=step(.70,cos(4.*a+clock*1.7));
       signal+=guide*teeth*ring(r,1.29,.049,aa);
       gl_FragColor=sRGBTransferEOTF(vec4(mix(vec3(.046,.028,.063),gold*1.35,clamp(signal,0.,1.)),.39*air*air+signal));
       return;
     }
     vec3 c=vec3(.072,.057,.103)*(.57+.45*grit);
     c+=brass*(ring(r,.952,.041,aa)+ring(r,.72,.022,aa)+ring(r,.464,.014,aa));
     c+=vec3(.41,.34,.17)*ring(r,.982,.008,aa);
     float mark=smoothstep(.22,.82,cos(48.*a));
     c+=brass*(.54*mark+.16)*ring(r,.812,.06,aa);
     float ribs=smoothstep(.36,.76,cos(12.*a+.85*clock));
     float cut=smoothstep(.5,.98,cos(4.*a));
     float disc=1.-smoothstep(.409-aa,.409+aa,r);
     float moon=disc*smoothstep(.339-aa,.339+aa,length(st-vec2(.143,.102)));
     float star=1.-smoothstep(.275-aa,.275+aa,r*(.71+.65*abs(sin(4.*a-clock*.39))));
     vec3 light=tint*(.92+.09*sin(clock*2.1)+.15*sweep);
     c+=brass*(moon*.66+disc*.085)*(1.-power);
     c+=power*(light*(disc*(1.1-r*1.7)+star*.76+ring(r,.41,.018,aa)+.88*ring(r,.57,.084,aa)*ribs)+vec3(.85)*star);
     c+=light*(.46+.69*power)*(ring(r,.67,.023,aa)+ring(r,.888,.016,aa)+cut*ring(r,.81,.043,aa));
     c+=tint*(.4+.19*sweep)*power*exp(-11.*abs(r-.69));
     c+=vec3(.7,.93,1.)*ring(r,.892,.043,aa)*step(fract(.25-a/6.283185),charge);
     c+=guide*(gold*ring(r,.944,.065,aa)+gold*.22);
     c+=focus*vec3(1.,.9,.64)*ring(r,.98,.023,aa);
     c+=pulse*(.53+light*.47)*(.29+.9*ring(r,.18+.75*pulse,.05,aa));
     gl_FragColor=sRGBTransferEOTF(vec4(c,1.));
   }
  `})}function pM(){let n=document.createElement("canvas");n.width=n.height=128;let e=n.getContext("2d"),t=e.createRadialGradient(64,64,0,64,64,64);for(let[i,s]of[[0,1],[.12,.64],[.35,.26],[.66,.065],[1,0]])t.addColorStop(i,"rgba(255,255,255,"+s+")");return e.fillStyle=t,e.fillRect(0,0,128,128),new Vs(n)}function Ym(n,e,t){let i=new ui,s=pM(),r=[],o=new Map,a=new Map,l=[],c=[],u=0;function d(){o.clear(),r.forEach(O=>O.initial=!0),l.length=0,f.length=0,c.length=0}function h(O,G,U){a.has(G)||a.set(G,new gs({map:s,color:G,blending:Ji,opacity:.72,depthWrite:!1}));let W=new zs(a.get(G));W.scale.set(U/O.scale.x,U/O.scale.y,1),O.add(W)}function p(O,G,U){let W=O.position.y,B=O.position.x*.67+O.position.z;h(O,G,U),l.push(Y=>{O.rotation.y=Y*1.45+B,O.position.y=W+.155*Zt(Y*2.4+B),O.rotation.z=.115*Gn(Y*1.8+B)})}function g(O,G,U=.34,W=0){let B=G.position.clone(),Y=G.rotation.y,Q=o.get(O);Q||(Q={at:B.clone(),yaw:Y},o.set(O,Q));let Me=Q.at.clone(),we=u,De=Q.yaw,_e=Math.atan2(Zt(Y-De),Gn(Y-De));Me.distanceToSquared(B)<1e-5&&Math.abs(_e)<.001||l.push(Be=>{let de=Xm((Be-we)/U);Q.at.lerpVectors(Me,B,de),Q.at.y+=Zt(de*Zs)*W,G.position.copy(Q.at),Q.yaw=De+_e*de,G.rotation.y=Q.yaw})}function y(O,G,U,W,B,Y,Q,Me){let we=r[G];if(!we){let J=new Jt(i,fM(t));J.rotation.x=-Zs/2,J.renderOrder=2,we=r[G]={face:J,initial:!0}}let{face:De}=we,_e=De.material.uniforms;De.position.set(U,.17,-W),De.scale.setScalar(B*2.8),e.add(De);let Be=oa(Y),de=Number(Q);if(we.initial||we.hex!==Y||we.power!==de){let J=Me.tap!=null&&Me.tap!==G?.096:0;we.start=we.initial?-10:u+J,we.from=_e.tint.value.clone(),we.before=_e.power.value,we.initial=!1,we.hex=Y,we.power=de}l.push((J,Se,Le)=>{let q=J-we.start,se=Xm(q/.32),ge=Se.s.b,x=ge?.tap===G?Se.s.time-ge.when:10,te=Zt(Zs*vi(q/.46,0,1)),be=Zt(Zs*vi(x/.39,0,1)),V=.091*Math.max(te*.7,be);O.position.y=.091-V,De.position.y=.17-V,_e.tint.value.lerpColors(we.from,Be,se),_e.power.value=we.before+(de-we.before)*se,_e.clock.value=J+G*.391,_e.pulse.value=Math.max(te,be),_e.guide.value=+(Se.highlight===G),_e.focus.value=Number(Le.includes(G)),_e.charge.value=ge&&Se.d.kind===0&&Q?ge.hold/1.2:0})}let m=620,f=[],S=new pn,M=new Float32Array(m*3),b=new Float32Array(m*3),R=new Float32Array(m);for(let[O,G,U]of[["position",M,3],["hue",b,3],["diameter",R,1]])S.setAttribute(O,new Kt(G,U).setUsage(zh));let I=new Ho(S,new nn({transparent:!0,depthWrite:!1,blending:Ji,vertexShader:`
    attribute vec3 hue;attribute float diameter;varying vec3 col;
    void main(){
     vec4 p=modelViewMatrix*vec4(position,1.);
     gl_Position=projectionMatrix*p;
     col=hue*smoothstep(.45,2.,-p.z);
     gl_PointSize=clamp(diameter*projectionMatrix[1][1]*275./gl_Position.w,1.4,30.);
    }`,fragmentShader:`
    varying vec3 col;
    void main(){float a=max(0.,1.-length(gl_PointCoord*2.-1.));gl_FragColor=vec4(col*(.65*a*a+1.8*pow(a,6.)),1.);}
   `}));I.frustumCulled=!1,I.renderOrder=6,n.add(I);let D=0;function E(O,G,U,W,B,Y){if(D===m)return;let Q=D*3;M[Q]=O,M[Q+1]=G,M[Q+2]=-U,b[Q]=W.r*B,b[Q+1]=W.g*B,b[Q+2]=W.b*B,R[D++]=Y}function v(O,G,U,W,B=1){f.length>7&&f.shift(),f.push({x:O,y:G,z:U,color:oa(W),scale:B,when:u})}let _=oa(16761717),L=oa(5498623),z=oa(16725855);function N(O,G){D=0;let{s:U,c:W}=G;U.ps.forEach((B,Y)=>{if(c[Y]===!1&&B.g&&!(B.back>0)&&v(B.x,B.y+.13,B.z,15123606,.48),c[Y]=B.g,B.dash||B.slide||B.glide){let Q=B.dash?2.74:1.39,Me=B.glide?1.03:.32;for(let we=0;we<26;we++){let De=(O*3.6+.491*we)%1,_e=(we%2?-1:1)*(Me+.16*Zt(21*we));E(B.x+_e*Gn(B.dir)-Q*De*Zt(B.dir),B.y+(B.glide?1.42:.21)+.23*De,B.z-_e*Zt(B.dir)-Q*De*Gn(B.dir),Y?L:z,1-De,.125)}}});for(let B=0;B<140;B++){let Y=B*12.431;E(13*Zt(Y)+.3*Gn(O*.78+Y),5+5*Zt(B*8.812+O*.085),11*Gn(B*6.58)+Zt(O*.44+Y),_,.34+.24*Zt(O*1.5+B),.12)}for(let B=f.length-1;B>=0;B--){let{x:Y,y:Q,z:Me,color:we,scale:De,when:_e}=f[B],Be=(O-_e)/(.65+.135*De);if(Be>1){f.splice(B,1);continue}let de=(1-(1-Be)**3)*De;for(let J=0;J<46;J++){let Se=J*2.4,Le=de*(1.28+.64*Zt(J*9.84)),q=Be*(1-Be)*De*(3.9+3*Zt(2.19*J));E(Y+Le*Zt(Se),Q+q,Me+Le*Gn(Se),J%4?we:_,1.85*(1-Be),.23+.036*De)}for(let J=0;J<68;J++){let Se=J*2*Zs/68,Le=de*2.1;E(Y+Le*Zt(Se),Q+.07,Me+Le*Gn(Se),we,1.41*(1-Be),.19*De)}}if(U.n<36){W.steps.forEach((B,Y)=>{if(B.mode===1&&U.drop[Y]!=null){let De=U.time-U.drop[Y];if(De<1.15){let{x:_e,y:Be,z:de}=G.step(Y);for(let J=0;J<24;J++)E(_e+(J%2?1:-1)*B.w*.49,Be+.13,de+((J>>1)/11-.5)*B.d,z,1.05+.71*Zt(De*21),.29)}}if(B.mode!==4&&B.mode!==5)return;let{x:Q,y:Me,z:we}=G.step(Y);for(let De=0;De<76;De++){let _e=(O*.53+De*.6823)%1,Be=De*24.77+_e*3.8;B.mode===4?E(Q+1.72*Gn(Be),Me+.2+6*_e,we+1.72*Zt(Be),L,1.2*Zt(_e*Zs),.28):E(Q+3.5*Gn(De*73),Me+.23+(.5-_e)*(U.n%12===3?6:4),we+(_e-.5)*(U.n%12===3?30:17),_,Zt(_e*Zs),.19)}});for(let B of W.traps){let{x:Y,y:Q,z:Me,name:we}=B,De=G.trap(B);if(we==="Flail")for(let _e=0;_e<22;_e++){let Be=G.trap(B,U.time-.014*_e).tilt;E(Y+8.45*Zt(Be),Q-8.45*Gn(Be)+.31*Zt(2*_e),Me+.47*Gn(3*_e),_,1-_e/22,.33)}if(we==="Sweeper"||we==="Tripwire"&&!De.hidden)for(let _e=0;_e<15;_e++){let Be=7.7*((O*.83+_e*.064)%1-.5);E(Y+Be*Gn(De.yaw||0),Q+.09,Me-Be*Zt(De.yaw||0),z,1.1,.27)}}}S.setDrawRange(0,D);for(let B of Object.values(S.attributes))B.needsUpdate=!0}return{plate:y,glowAt:h,hover:p,track:g,burst:v,motions:l,reset:d,begin(O){u=O},frame(O,G){for(let U of l)U(u,O,G);N(u,O)}}}function $m(n,e){let t=new Fn(1,1,{colorSpace:yn,minFilter:$n,generateMipmaps:!0,depthTexture:new Yi(1,1,Kn)}),i={sceneColor:{value:t.texture},sceneDepth:{value:t.depthTexture},pixel:{value:new xt},clip:{value:new xt},overhead:{value:!1},full:{value:!0}},s=new ks,r=new Os,o=new nn({uniforms:i,depthWrite:!1,depthTest:!1,vertexShader:`
    varying vec2 sampleAt;
    void main(){sampleAt=uv;gl_Position=vec4(position.xy,0.,1.);}
   `,fragmentShader:`
    varying vec2 sampleAt;
    uniform sampler2D sceneColor,sceneDepth;
    uniform vec2 pixel,clip;
    uniform bool overhead,full;
    float depth(vec2 uv){
      float x=textureLod(sceneDepth,uv,0.).x;
      return overhead?mix(clip.x,clip.y,x):clip.x*clip.y/(clip.y-x*(clip.y-clip.x));
    }
    float occlusion(vec2 uv,float d){
      vec2 slope=clamp(vec2(dFdx(d),dFdy(d)),vec2(-.065),vec2(.065));
      float r=overhead?.026:clamp(.34/d,.002,.076);
      float occ=0.;
      vec2 dir=vec2(1.,0.);
      for(int i=0;i<10;i++){
        vec2 ray=dir*r*(.12+.087*float(i));
        ray.x*=pixel.x/pixel.y;
        float delta=d-depth(uv+ray);
        float bias=clamp(dot(slope,ray/pixel),-.17,.17);
        occ+=smoothstep(.025,.125,delta+bias)*(1.-smoothstep(.28,1.26,abs(delta)));
        dir=mat2(-.737,.676,-.676,-.737)*dir;
      }
      return occ*.088;
    }
    vec3 haze(vec2 uv, float level){
      vec2 o=pixel*exp2(level)*.51;
      vec3 a=textureLod(sceneColor,uv+o,level).rgb+textureLod(sceneColor,uv-o,level).rgb;
      o.x=-o.x;
      a+=textureLod(sceneColor,uv+o,level).rgb+textureLod(sceneColor,uv-o,level).rgb;
      a*=.25;
      return a*smoothstep(.36,.87,max(max(a.r,a.g),a.b));
    }
    void main(){
      vec2 uv=sampleAt;
      vec3 c=textureLod(sceneColor,uv,0.).rgb;
      float d=depth(uv);
      float shade=full?occlusion(uv,d):0.;
      c*=1.-shade*vec3(1.06,1.,.82);
      vec3 glow=haze(uv,2.4)*.26+haze(uv,4.25)*.33;
      vec2 p=uv*2.-1.;
      float vignette=smoothstep(.17,2.,dot(p,p));
      c+=glow*(overhead?.39:1.)*(1.-min(c,vec3(1.)));
      c*=1.-(overhead?.12:.37)*vignette;
      c=pow(max(c,vec3(0.)),vec3(1.075,1.07,1.04));
      c=mix(vec3(dot(c,vec3(.24,.64,.12))),c,1.045);
      gl_FragColor=sRGBTransferOETF(vec4(max(vec3(0.),c),1.));
    }`}),a=new Jt(new ui(2,2),o);return a.frustumCulled=!1,s.add(a),(l,c,u,d,h,p,g)=>{let y=n.getPixelRatio();t.setSize(Math.max(1,Math.round(h*y)),Math.max(1,Math.round(p*y))),i.pixel.value.set(1/t.width,1/t.height),i.clip.value.set(c.near,c.far),i.overhead.value=!!c.isOrthographicCamera,i.full.value=!e&&g>.73,n.setRenderTarget(t),n.render(l,c),n.setRenderTarget(null),n.setViewport(u,d,h,p),n.setScissor(u,d,h,p),n.render(s,r)}}var mM=he,aa=Math.PI,{sin:Fl,cos:ld}=Math,js=16720220,Qs=2023423,sn=5177290,jt=16761948,Nl=3024700;function Km(n,e,t){let i=new Dl({canvas:n,antialias:!1,alpha:!1,powerPreference:"high-performance"});i.setScissorTest(!0);let s=new ks;s.background=new St(6312041),s.fog=new Oo(8804980,.009);let r=new zr(16767144,2.55),o=new zr(16768941,1.05);s.add(new Ko(14738431,11498643,1.4),r,o);let a=matchMedia("(pointer:coarse)").matches,l=Hm(i,s,a),c=$m(i,a),u=qm(e,s,l),d=new vn,h=new vn;s.add(d),d.add(h);let p=Ym(d,h,u.relief),g=new qo(1,0),y=new Ul(1,1,1,2,.057),m=[cd(e.red,d,0),cd(e.blue,d,1)],f=[0,1].map(()=>({chase:new Sn(54,1,.06,260),plan:new $i(-11,11,11,-11,.05,26)})),S=new Wo(1,1,.14,48),M=new Si,b=new Xo(1,.044,5,40),R={},I=[],D=[],E={};function v(De,_e,Be,de,J,Se,Le=Se,q=Se,se=!0){let ge=_e+"_"+se,x=R[ge]??=se?new Bs({color:_e}):new ys({color:_e,roughness:.91,metalness:.24,roughnessMap:u.relief,bumpMap:u.relief,bumpScale:.055}),te=new Jt(De,x);return te.position.set(Be,de,-J),te.scale.set(Se,Le,q),h.add(te),se||te.layers.enable(1),te}function _(De,_e,Be,de,J){let Se=v(b,De,_e,Be,de,J);return Se.rotation.x=aa/2,Se}function L(De,_e,Be,de,J,Se){let Le="gem"+De,q=R[Le]??=new ys({color:De,emissive:De,emissiveIntensity:.47,metalness:.28,roughness:.2,flatShading:!0}),se=new Jt(g,q);return h.add(se),se.position.set(_e,Be,-de),se.scale.set(J,Se,J),p.hover(se,De,J*6.4),se}function z(De,_e,Be,de,J,Se,Le){let q=new vn;if(q.position.set(De,_e,-Be),q.rotation.y=-de,q.add(v(M,Se,0,0,J/2,.118,.098,J),v(M,16775135,0,.049,J/2,.048,.035,J)),h.add(q),Le&&p.motions.push((se,{s:ge})=>q.scale.z=Math.max(.02,Math.min(1,.04+(ge.time-Le)*3.4))),_e>1){let se=v(g,16775641,0,0,0,.086,.086,.29);q.add(se),p.glowAt(se,jt,1.85),p.motions.push(ge=>se.position.z=-J*(ge*.73%1))}return q}function N(De,_e,Be,de,J=16773075){if(!De)return;let Se=De+"-"+J;if(!E[Se]){let q=document.createElement("canvas");q.width=256,q.height=96;let se=q.getContext("2d"),ge=De.length>2?245:111;se.fillStyle="rgba(20,15,33,.93)",se.strokeStyle="#"+J.toString(16).padStart(6,"0"),se.lineWidth=4,se.beginPath(),se.roundRect(128-ge/2,6,ge,82,14),se.fill(),se.stroke(),se.fillStyle=se.strokeStyle,se.font="bold 54px system-ui",se.textAlign="center",se.textBaseline="middle",se.fillText(De,128,50,218);let x=new Vs(q);x.colorSpace=yn,E[Se]=new gs({map:x,depthTest:!1,depthWrite:!1,transparent:!0})}let Le=new zs(E[Se]);return Le.renderOrder=40,Le.position.set(_e,Be,-de),Le.scale.set(2.12,.8,1),h.add(Le),I.push(Le),Le}function O(De,_e,Be,de){let J=new vn;for(let Se of[0,1,-1]){let Le=v(M,16772530,Se*.15,.24,Se?.84:.54,.12,.1,Se?.48:1.05);Le.rotation.y=-Se*.7,J.add(Le)}J.rotation.y=-de*si,J.position.set(De,0,-_e),t.d.kind===6?(D[Be]=J,J.scale.setScalar(1.48)):p.track("pointer"+Be,J),h.add(J)}function G(De){let{s:_e,c:Be,d:de}=t,J=_e.b||_e.finish;if(h.clear(),D.length=0,I.length=0,p.motions.length=0,_e.n===36){_e.gate||(N("P1",-3,1.1,2,js),N("P2",3,1.1,2,Qs));return}if(_e.cross&&!_e.finish){_(sn,0,Be.rise+.08,48,2.6),L(sn,0,Be.rise+2.55,48,.72,1.46),N("NEXT",0,Be.rise+4.5,48,sn);return}let{kind:Se,goal:Le,nodes:q}=de,se=J.v;if(_e.finish)p.burst(0,.3,0,sn,3.7);else if(J.tap!=null&&_e.time-J.when<.14){let ge=Va(J,de,J.tap);p.burst(ge.x,.27,ge.z,_e.notice>0?js:Se===4?sn:jt)}if(Se===1&&!_e.finish){let ge=q[xo(J,de)];ge&&p.burst(ge.x,.28,ge.z,jt,.84)}if(Se===5){for(let ge of de.docks){let{x,z:te}=_o(ge);_(sn,x,.09,te,.85)}for(let ge of de.walls){let{x,z:te}=_o(ge);v(M,Nl,x,.28,te,1.65,.56,1.65,!1),v(M,js,x,.58,te,1.48,.03,.11)}for(let ge=0;ge<=7;ge++){let x=(ge-3.5)*1.83;v(M,jt,x,.052,0,.027,.014,12.81),v(M,jt,0,.052,x,12.81,.014,.027)}}q.forEach((ge,x)=>{let{x:te,z:be}=Va(J,de,x),V=Se===6?2:Se===0||Se===9?1.54:Se===3?.99:1.16,K=9462341,ae="",ce=1.23,ke=16773075;switch(Se){case 0:{let Ue=_e.finish?-1:zu(_e).indexOf(x);Ue>=0&&(K=ke=Ue?Qs:js,ae="P"+(Ue+1),ce=2.38,L(K,te,1.2,be,.38,.65));break}case 1:ae=""+(x+1),x===xo(J,de)&&(K=jt,ce=2.4,L(jt,te,1.11,be,.55,.86));break;case 2:{let Ue=Vu(J,de);if(K=x<Ue?sn:x===Ue?jt:11503451,ae=x===q.length-1?"STAR":String(x+1),ce=2.15,v(S,Nl,te,.51,be,.31,6,.31,!1),L(x<=Ue?jt:Qs,te,1.28,be,.34,.52),x<q.length-1&&(O(te,be,x,se[x]*90),x<=Ue)){let F=q[x+1],w=x===Ue?3:Math.hypot(te-F.x,be-F.z),j=se[x]*aa/2,H=z(te,1.28,be,j,w,jt,J.tap===x?J.when:0);p.track("ray"+x,H)}break}case 3:{ae=String(Le[x]),K=se[x]?sn:x<de.cols?js:Qs;let Ue=se[x]?.1:.44;p.track("weight"+x,v(S,K,te,Ue,be,.49,3.6,.49,!1)),p.track("collar"+x,_(jt,te,Ue+.24,be,.49));break}case 4:if(K=se[x]?8806988:sn,t.highlight===x&&!_e.finish){let Ue=L(16756778,te,1.91,be,.32,.53);Ue.renderOrder=8,ae="USE",ce=2.85,ke=jt}break;case 5:{let Ue=new vn;h.add(Ue),Ue.position.set(te,0,-be),Ue.add(v(y,2657672,0,.7,0,1.48,1.4,1.48,!1));for(let w of[.1,1.36])Ue.add(v(y,16499304,0,w,0,1.55,.16,1.55,!1));for(let w of[-.7,.7])for(let j of[-.7,.7])Ue.add(v(y,13205833,w,.71,j,.15,1.23,.15,!1));for(let w=0;w<4;w++){let j=new vn;j.rotation.y=w*aa/2;let H=v(b,14853720,0,.735,-.749,.44,.44,.75,!1),ie=v(y,14853720,0,.735,-.77,.4,.4,.144,!1);ie.rotation.z=aa/4,j.add(H,ie,v(g,jt,0,.735,-.84,.089,.145,.069)),Ue.add(j)}Ue.add(v(S,Nl,0,1.455,0,.62,.34,.62,!1),_(jt,0,1.484,0,.6));let F=v(y,sn,0,1.485,0,.44,.031,.44);F.rotation.y=aa/4,Ue.add(F),p.track("crate"+x,Ue,.32,.048);return}case 6:K=J.last===x?sn:x?Qs:js,ae=_e.finish?"":J.last===x?"LOCK":vo(_e,x)?"NOW":x?"P2":"P1";for(let Ue=-6;Ue<=6;Ue++){let F=Ue*(37-t.tier*5)*si/6;v(M,sn,te+1.65*Fl(F),.19,be+1.65*ld(F),.2,.05,.42).rotation.y=-F}_e.finish||O(te,be,x,yo(_e,x));break;case 7:K=se[x]?sn:J.last===x||J.prev===x?jt:9659200,ae=K===9659200?"?":String.fromCharCode(Le[x]+65);break;case 8:K=se[x]?jt:sn,ae="NESW"[se[x]],O(te,be,x,se[x]*90);break;case 9:K=J.last===x?sn:x===2?jt:8937795,v(S,jt,te,.92,be,.11,13,.11),J.towers[x].forEach((Ue,F)=>{let w=.3+.234*Ue,j=J.last===x&&F===J.towers[x].length-1?2.29:.3+F*.285,H=v(S,Ue%2?13729853:1677978,te,j,be,w,1.75,w,!1);p.track("wheel"+Ue,H,.55,j<2?1.24:0),p.track("rim"+Ue,_(jt,te,j+.12,be,w*.95),.55,j<2?1.24:0)}),ce=2.73,ae=J.last===x?"LIFT":x===2?"END":"";break;case 10:if(K=J.last===x?jt:se[x]?sn:x===Le[0]?Qs:x===Le[1]?jt:9724740,se[x]>1){let Ue=q[se.indexOf(se[x]-1)],F=te-Ue.x,w=be-Ue.z;z(Ue.x,.14,Ue.z,Math.atan2(F,w),Math.hypot(F,w),sn,J.tap===x?J.when:0)}ae=x===Le[0]?"START":x===Le[1]?"END":se[x]?String(se[x]):"";break;case 11:ae=x===de.count?"TEST":String(se[x]),K=x===de.count?sn:jt}_e.finish&&(K=sn);let Pe=K===sn||K===js||K===Qs||K===jt;if(p.plate(v(S,Nl,te,.091,be,V,1,V,!1),x,te,be,V,K,Pe,J),ae&&!_e.finish){let Ue=N(ae,te,ce,be,ke);[7,11].includes(Se)&&(J.last===x||J.tap===x)&&p.motions.push(F=>Ue.scale.x=2.12*Math.min(1,.08+(F-De)*5))}})}let U="",W="",B=0,Y=0,Q=1,Me=-1;function we(De,_e,Be,de,J){let{s:Se,c:Le,d:q}=t,se=Se.b,ge=Be==="local",x=Be==="menu",te=Be==="join"?1:0,be=n.clientWidth,V=n.clientHeight,K=be+"/"+V+"/"+Q;if(!be||!V)return;W!==K&&(W=K,i.setPixelRatio(Math.min(devicePixelRatio,Math.sqrt((J?72e4:145e4)/(be*V)))*Q),i.setSize(be,V,!1)),!x&&++Y>50&&(B&&_e-B>2.45&&Q>.69&&(Q-=.16),Y=0,B=_e),d.position.set(Le.anchor.x,Le.anchor.y,-Le.anchor.z),d.rotation.y=-Le.yaw*si,d.updateMatrixWorld(),Me!==Se.n&&(p.reset(),Me=Se.n),p.begin(_e);let ae=se?Se.ps.map(w=>bo(w,q,se)):[],ce=[Se.n,Se.cross,!!Se.finish,!!Se.gate,se?.rev,se?.last,se?.prev,se?.progress,t.highlight,q?.kind===1&&se?xo(se,q):"",q?.kind===6&&se?[vo(Se,0),vo(Se,1)]:""].join("/");ce!==U&&(U=ce,G(_e)),h.position.y=Se.finish?-3.6*Math.max(0,(Se.elapsed-Se.unlocked-.63)/.52)**2:0,p.frame(t,ae),I.forEach(w=>w.visible=!x),D.forEach((w,j)=>w.rotation.y=-yo(Se,j)*si),m.forEach((w,j)=>w(Se.ps[j],De,_e).getWorldPosition(u.feet[j]));let ke=ge?u.feet[0].clone().lerp(u.feet[1],.5):u.feet[te];u.sync(t,ke,J,_e),s.updateMatrixWorld(),l.render(ke,d,_e),r.position.copy(l.uniforms.sunDir.value),o.position.set(-.5,.3,1).applyQuaternion(d.quaternion);let Pe=ge&&be<V,Ue=be/(ge&&!Pe?2:1),F=V/(Pe?2:1);for(let w=0;w<(ge?2:1);w++){let X=function(le,ye,Ee){return new mM(le,ye,-Ee).applyMatrix4(d.matrixWorld)},j=ge?w:te,H=Se.ps[j],ie=de[j],ne=Ue/F,P=f[j].chase;if(x)P.aspect=ne,P.fov=56,P.position.copy(X(9+Fl(_e*.14)*1.6,7.9,-13.3)),P.lookAt(X(ne>1?-15:-1,0,8));else if(ie.top&&(se||Se.finish)){P=f[j].plan;let le=Math.max(10,8.5/ne);P.left=-le*ne,P.right=-P.left,P.top=le,P.bottom=-le,P.position.copy(X(0,10.4,-3.5)),P.lookAt(X(0,0,0))}else{let le=6.25*Math.max(1,Math.min(1.55,.82/ne)),ye=ie.pitch,Ee=ie.yaw;P.fov=57+(H.dash?8:0),P.aspect=ne;let Ce=le*ld(ye);P.position.copy(X(H.x-Fl(Ee)*Ce,H.y+1.06+le*Fl(ye),H.z-ld(Ee)*Ce)),P.lookAt(X(H.x,H.y+1.06,H.z))}P.updateProjectionMatrix();let ee=Pe?0:w*Ue,fe=Pe?(1-w)*F:0;c(s,P,ee,fe,Ue,F,Q)}}return{draw:we,invalidate:()=>{U="",p.reset()}}}var ot=n=>document.getElementById(n),Zn=[{},{}];function Qi(n){Object.assign(Zn[n],{yaw:0,pitch:.36,top:!1})}var Bl=[["KeyW","KeyS","KeyA","KeyD","Space","ControlLeft","KeyE","KeyQ","Tab","KeyR","KeyF"],["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","AltRight","ControlRight","Enter","Numpad7","Numpad9","Numpad5","Numpad0"]],Ol=[ot("red"),ot("blue")],Jm=()=>!!(navigator.userAgentData?.mobile||/Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent)||matchMedia("(pointer:coarse)").matches||navigator.maxTouchPoints>1&&/Macintosh/.test(navigator.userAgent));function Zm(n,e,t){let i=new Set,s=[{},{}],r=[{},{}],o=new Map;Qi(0),Qi(1);let a=()=>n()==="join"?1:0,l=(g,y,m)=>{Zn[g].top||(Zn[g].yaw+=y,Zn[g].pitch=vi(Zn[g].pitch+m,.04,1.18))};function c(g,y){if(y==="top"){let m=!Zn[g].top;Qi(g),Zn[g].top=m}else y==="center"?Qi(g):r[g][y]=!0}function u(){i.clear(),o.clear();for(let g=0;g<2;g++)s[g]={},r[g]={};document.querySelectorAll(".pad button").forEach(g=>g.classList.remove("on")),document.querySelectorAll(".stick span").forEach(g=>g.style.transform="")}function d(g){let y=Ol[g];y.innerHTML='<div class="keys"></div><div class="pad"><div class="stick" aria-label="Move"><span></span></div><button class="jump" data-a="j">Jump</button><button class="dash" data-a="d">Dash</button><button class="use" data-a="u">Use</button><button class="view" data-a="top">View</button><button class="recall" data-a="q">Back</button></div>';let m=y.querySelector(".pad"),f=m.querySelector(".stick");function S(M){let b=o.get(M.pointerId);if(b)if(b.stick){let R=f.getBoundingClientRect(),I=M.clientX-R.left-R.width/2,D=R.top+R.height/2-M.clientY,E=Math.max(R.width*.32,Math.hypot(I,D));I/=E,D/=E,s[g].x=I,s[g].z=D,f.firstChild.style.transform="translate("+I*83+"%,"+-D*83+"%)"}else b.a||(l(g,(M.clientX-b.x)*.006,(M.clientY-b.y)*.005),b.x=M.clientX,b.y=M.clientY)}m.onpointerdown=M=>{if(!e())return;M.preventDefault(),m.setPointerCapture(M.pointerId);let b=M.target.closest("button"),R=b?.dataset.a;o.set(M.pointerId,{a:R,b,x:M.clientX,y:M.clientY,stick:M.target===f}),R&&(b.classList.add("on"),c(g,R),R==="j"&&(s[g].h=!0)),S(M)},m.onpointermove=S,m.onpointerup=m.onpointercancel=m.onlostpointercapture=M=>{let b=o.get(M.pointerId);b&&(b.stick&&(s[g].x=s[g].z=0,f.firstChild.style.transform=""),b.a==="j"&&(s[g].h=!1),b.b?.classList.remove("on"),o.delete(M.pointerId))}}d(0),d(1);let h=g=>g==="Numpad1"?"AltRight":g==="NumpadEnter"?"Enter":g;window.addEventListener("keydown",g=>{if(!e())return;let y=h(g.code);if(y==="Escape"||y==="KeyP"){t();return}if(!(!Bl.flat().includes(y)&&!y.startsWith("Numpad"))&&!(g.altKey&&y==="Tab")&&(g.preventDefault(),!(i.has(y)||g.repeat))){i.add(y);for(let m=0;m<2;m++){let f=n()==="local"?m:a(),S=Bl[m].indexOf(y);S>=4&&S<=9&&c(f,["j","d","u","q","top","center"][S-4])}}}),window.addEventListener("keyup",g=>i.delete(h(g.code))),window.addEventListener("blur",u),document.addEventListener("visibilitychange",u),ot("world").onpointerdown=g=>{e()&&g.pointerType==="mouse"&&ot("world").requestPointerLock?.()?.catch(()=>{})},window.addEventListener("mousemove",g=>{e()&&(document.pointerLockElement||g.buttons===1&&g.target===ot("world"))&&l(a(),g.movementX*.0027,g.movementY*.0027)});function p(g,y){let m=n()==="local"?g:0,f=Bl[m],S=n()!=="local",M=N=>+(i.has(f[N])||S&&i.has(Bl[1][N])),b=N=>+i.has("Numpad"+N);(g===1||S)&&l(g,(b(6)-b(4))*y*2,(b(2)-b(8))*y*1.7);let R=s[g],I=(R.x||0)+M(3)-M(2),D=(R.z||0)+M(0)-M(1),E=Math.max(1,Math.hypot(I,D)),{yaw:v}=Zn[g],_=Math.cos(v)/E,L=Math.sin(v)/E,z={x:_*I+L*D,z:_*D-L*I,walk:!!M(10),h:!!(M(4)||R.h),...r[g]};return r[g]={},z}return{read:p,clear:u}}var eg=new TextEncoder,gM=new TextDecoder,jn="Trystero",Qn="trystero",Tn=(n,e)=>`${Qn}:${n}:v${e}`,er=Symbol.for(`${Qn}.socketInitialFailure`),tg=Symbol.for(`${Qn}.slot`),Ve=n=>new Error(`${jn}: ${n}`),vt=n=>{throw Ve(n)},Pt=JSON.stringify,Ln=n=>{try{return JSON.parse(n)}catch{throw Ve(`failed to parse JSON (${n.length} bytes)`)}},Ht=n=>eg.encode(n),ud=(n,e)=>eg.encodeInto(n,e),ca=n=>{let e=0;for(let t=0;t<n.length;t++){let i=n.charCodeAt(t);i<128?e+=1:i<2048?e+=2:i>=55296&&i<=56319&&t+1<n.length&&(n.charCodeAt(t+1)&64512)===56320?(e+=4,t++):e+=3}return e},Ti=n=>gM.decode(n),yM={alphabet:"base64url",omitPadding:!0},vM={alphabet:"base64url"},jm=Uint8Array.prototype.toBase64,Qm=Uint8Array.fromBase64,Un=typeof jm=="function"?n=>jm.call(n,yM):n=>{let e="";for(let t=0;t<n.byteLength;t++)e+=String.fromCharCode(n[t]);return btoa(e).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/g,"")},fi=typeof Qm=="function"?n=>Qm(n,vM):n=>{let e=n.replace(/-/g,"+").replace(/_/g,"/"),t=atob(e+"=".repeat((4-e.length%4)%4)),i=new Uint8Array(t.length);for(let s=0;s<t.length;s++)i[s]=t.charCodeAt(s);return i},kl="0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz",hd=/^[A-Za-z0-9_-]+$/,Kr=n=>{let e=0n;for(let t of n)e=e<<8n|BigInt(t);return e},zl=(n,e)=>{if(n.byteLength!==e.byteLength)return!1;for(let t=0;t<n.byteLength;t++)if(n[t]!==e[t])return!1;return!0},ng=n=>{let e=Ht(n),t=2166136261;for(let i=0;i<e.byteLength;i++)t=Math.imul(t^e[i],16777619);return t^=t>>>16,t=Math.imul(t,2246822507),t^=t>>>13,t=Math.imul(t,3266489909),(t^t>>>16)>>>0},rn=(n=4096)=>{let e=new Map;return{get size(){return e.size},get:t=>{if(!e.has(t))return;let i=e.get(t);return e.delete(t),e.set(t,i),i},has:t=>e.has(t),set:(t,i)=>{if(e.has(t))e.delete(t);else if(e.size>=n){let s=e.keys().next().value;s!==void 0&&e.delete(s)}e.set(t,i)},delete:t=>e.delete(t),clear:()=>e.clear(),keys:()=>[...e.keys()],entries:()=>[...e.entries()]}};var sg=()=>{},ig=(n,e)=>console.error(`${jn} ${n} error:`,e),ei=(n,e)=>{let t=new Set,i=0,s=(r,o)=>{try{let a=r(...o);a&&typeof a.then=="function"&&Promise.resolve(a).catch(l=>ig(n,l))}catch(a){ig(n,a)}};return[(r,o,a)=>{if(typeof r!="function")throw Ve(`${n.endsWith("handler")?n:`${n} handler`} must be a function`);let l=o?.signal;if(l?.aborted)return sg;let c=!!o?.once,u=l?new AbortController:null,d,h=()=>{switch(d.phase){case"closed":return;case"replaying":{let y=d.abortCleanup;d={phase:"closed"},y?.abort();return}case"live":{let{entry:y,abortCleanup:m}=d;d={phase:"closed"},m?.abort(),t.delete(y)&&t.size===0&&e?.(!1);return}default:vt(d)}},p=[(...y)=>{d.phase==="live"&&(c&&h(),s(r,y))},h],g=()=>{switch(d.phase){case"replaying":{if(d.epoch!==i){h();return}let y=t.size===0;d={phase:"live",entry:p,abortCleanup:d.abortCleanup},t.add(p),y&&e?.(!0);return}case"live":case"closed":return;default:vt(d)}};if(d={phase:"replaying",epoch:i,abortCleanup:u},u&&l&&l.addEventListener("abort",h,{once:!0,signal:u.signal}),o?.replay&&a){let y=()=>d;for(let m of a()){let f=y();if(f.phase!=="replaying"||f.epoch!==i){h();break}c&&h(),s(r,m)}}return g(),h},(...r)=>{for(let o of Array.from(t))o[0](...r)},()=>{i++;for(let r of Array.from(t))r[1]()},()=>t.size>0]},Vl=(n,e)=>{let t=null;return[(i,s)=>{if(typeof i!="function")throw Ve(`${n} handler must be a function`);let r=s?.signal;if(r?.aborted)return sg;if(t)throw Ve(`${n} handler already registered; unsubscribe first`);let o=!!s?.once,a=r?new AbortController:null,l=!0,c=()=>{l&&(l=!1,a?.abort(),t?.[1]===c&&(t=null,e?.(null)))},u=((...d)=>{if(l)return o&&c(),i(...d)});return t=[u,c],a&&r&&r.addEventListener("abort",c,{once:!0,signal:a.signal}),e?.(u),c},()=>t?.[0]??null,()=>t?.[1]()]};var es=(n,e)=>{for(let t of e){let i=n[t];Object.defineProperty(n,t,{get:()=>i,set:()=>{throw new TypeError(`${jn}: ${t} is a method; call ${t}(handler), which returns an unsubscribe function`)},enumerable:!0,configurable:!0})}return n},Hl=`__${Qn}Auth`,mi=(n,e)=>n<e?-1:n>e?1:0,Wn=n=>console.warn(`${jn}: ${n}`),rg=n=>Wn(`no peer with id ${n} found`),og=()=>Wn("roles({selfAsAdmin: true}) with an ephemeral identity orphans the room on close; use identity: 'local' or an imported UserIdentity"),ti=(n,e)=>console.error(`${jn} ${n} error:`,e),ag=n=>ti("action handler",n),Ei="peer disconnected",Jr=Ve(Ei),_s="peer banned",qn=Ve(_s),cg=(n,e)=>({code:"banned",message:n?`${_s}: ${n}`:_s,...n!==void 0?{reason:n}:{},...e?{peerId:e}:{}}),lg=Ve("peer left room"),dd=Ve("room left"),Zr="room full",jr=Ve(Zr),la="operation aborted",ts="insufficient authority",fd=Ve("invalid ECDSA P-256 public key"),tr=n=>Ve(`${n} must be a positive safe integer`),ua=n=>Ve(`${n} requires roles() in joinRoom config`),ug=ua("self-certifying room ID"),Gl=n=>Ve(`action type "${n}" cannot be redefined`),ns=n=>`invalid action ${n}`,ha=n=>`no active peer with id ${n}`,Wl=n=>Ve(`${n} is required`),{floor:xM}=Math,ql=(n,e)=>Array(n).fill(void 0).map(e),_M=248,bs=n=>{if(n<=0)return"";let e=new Uint8Array(Math.ceil(n*1.15)+4),t="";for(;t.length<n;){crypto.getRandomValues(e);for(let i=0;i<e.byteLength&&t.length<n;i++){let s=e[i];s<_M&&(t+=kl[s%62])}}return t},Yt=Promise.all.bind(Promise),hg=typeof window<"u",Qr=Object.entries,Xl=Object.fromEntries,Yl=Object.keys,dg=Object.values,Qe=()=>{},$l="candidate",Et=n=>(n!=null&&clearTimeout(n),null),Ft=n=>{n?.unref?.()},An=(n,e)=>n instanceof Error&&n.message?n.message:typeof n=="string"&&n?n:Pt(n??e),Nn=(n,e)=>n instanceof Error?n:Ve(An(n,e)),da=(...n)=>Pt(n),fg=(n,e)=>{let t=[...n],i=(Math.trunc(e)||1)>>>0,s=()=>{i=i+1831565813>>>0;let o=Math.imul(i^i>>>15,1|i);return o=o+Math.imul(o^o>>>7,61|o)^o,((o^o>>>14)>>>0)/4294967296},r=t.length;for(;r;){let o=xM(s()*r--),a=t[r];t[r]=t[o],t[o]=a}return t},pg=(n,e=Number.MAX_SAFE_INTEGER)=>ng(n)%e,bM=new WeakSet,SM=n=>(bM.add(n),n);var Kl=n=>SM(Ve(n)),mg=new RegExp("^[0-9A-Za-z]{22}$"),Jl=new RegExp("^(.+)~([0-9A-Za-z]{22})$"),MM=n=>{let e=Jl.exec(n);return e?.[1]&&e[2]?[e[1],e[2]]:[n,null]},gg=(n,e)=>`${MM(n)[0]}~${e}`,yg=n=>{if(typeof Blob<"u"&&n instanceof Blob)return[2,n];if(n instanceof ArrayBuffer||ArrayBuffer.isView(n))return[2,n instanceof ArrayBuffer?new Uint8Array(n):new Uint8Array(n.buffer,n.byteOffset,n.byteLength)];let e=typeof n=="string";return[e?0:1,Ht(e?n:Pt(n))]},fa=(n,e)=>n.some(({urls:t})=>[t].flat().some(i=>e.test(i))),mn=n=>!!(n&&typeof n=="object"&&!Array.isArray(n)),En=n=>typeof n=="string"&&n.length>0,pi=n=>typeof n=="number"&&Number.isSafeInteger(n)&&n>0,pd=n=>typeof n=="string"&&n.length>=64&&n.length<=128,Zl=n=>mn(n)&&n.v===1&&En(n.certId)&&En(n.issuerPubKey)&&En(n.subUserId)&&En(n.appId)&&En(n.roomId)&&Array.isArray(n.roles)&&n.roles.length>0&&n.roles.every(En)&&pi(n.seq)&&pi(n.iat)&&pd(n.sig),pa=(n,e,t=3e4)=>{let i=rn(n);return[s=>{let r=Date.now(),o=i.get(s);return(!o||r-o[1]>t)&&(o=[0,r],i.set(s,o)),++o[0]>=e},s=>{i.delete(s)},s=>{let r=i.get(s);return!!(r&&Date.now()-r[1]<=t&&r[0]>=e)}]};var wM=2,TM=1500,EM=15e3,AM=32,RM=1e4,md=n=>n===void 0||typeof n=="string"&&n.length<=512,CM=(n,e)=>{let t=(2166136261^e)>>>0;for(let i=0;i<n.length;i++)t^=n.charCodeAt(i),t=Math.imul(t,16777619)>>>0;return t},PM=n=>n.phase==="in-flight"||n.phase==="completed",vg=({fanout:n=wM,pullTimeoutMs:e=TM,periodicIntervalMs:t=EM,maxPages:i=AM,canSync:s=()=>!0,getDirectPeers:r,isPeerSendable:o,sendPull:a})=>{let l=crypto.getRandomValues(new Uint32Array(1))[0],c=new Map,u="active",d=0,h=()=>{let N=0;for(let O of c.values())O.phase==="completed"&&N++;return N},p=()=>{let N=0;for(let O of c.values())PM(O)&&N++;return N},g=()=>{for(let N of c.values())if(N.phase==="in-flight")return!0;return!1},y=N=>{let O=c.get(N);if(O)switch(O.phase){case"in-flight":Et(O.timer),c.delete(N);return;case"completed":case"cooldown":c.delete(N);return;default:vt(O)}},m=(N,O)=>{let G=c.get(N);return G?.phase!=="cooldown"?!1:O>=G.until?(c.delete(N),!1):!0},f=(N=!0)=>{let O=Date.now();return r().filter(G=>o(G)&&(!N||!m(G,O))).map(G=>[G,CM(G,l)]).sort((G,U)=>G[1]-U[1]||mi(G[0],U[0])).map(([G])=>G)},S=(N,O)=>{let G=c.get(N);u==="closed"||G?.phase!=="in-flight"||G.pullId!==O||(Et(G.timer),o(N)?c.set(N,{phase:"cooldown",until:Date.now()+RM}):c.delete(N),h()<n&&R())},M=(N,O)=>{let G=setTimeout(()=>S(N,O),e);return Ft(G),G},b=(N,O,G=0,U=!1)=>{if(u==="closed"||!s()||G>=i||!o(N))return y(N),!1;let W=c.get(N);W?.phase==="in-flight"&&Et(W.timer);let B=Symbol(),Y=M(N,B);return c.set(N,{phase:"in-flight",pullId:B,timer:Y,pages:G+1,staleDigest:U}),Promise.resolve().then(()=>a(N,O)).catch(()=>S(N,B)),!0},R=()=>{if(u==="closed"||!s())return;let N=p();for(let O of f()){if(N>=n)break;!c.has(O)&&b(O)&&N++}},I=(N,O=!1)=>{if(u==="closed"||!s())return;let G=c.get(N);if(!G){b(N);return}switch(G.phase){case"in-flight":O&&!G.staleDigest&&c.set(N,{...G,staleDigest:!0});return;case"completed":O&&b(N);return;case"cooldown":b(N);return;default:vt(G)}},D=(N,O)=>{let G=c.get(N);if(!(u==="closed"||G?.phase!=="in-flight")){if(O&&G.pages<i){b(N,O,G.pages,G.staleDigest);return}if(Et(G.timer),G.staleDigest){c.delete(N),b(N);return}c.set(N,{phase:"completed"})}},E=(N,O=!1)=>{if(u==="closed")return;let G=c.get(N);G?.phase==="in-flight"?G.staleDigest||c.set(N,{...G,staleDigest:!0}):c.delete(N),O&&I(N,!0),R()},v=N=>{y(N),u!=="closed"&&h()<n&&R()},_=()=>{u!=="active"||r().length===0||(u="repull-queued",queueMicrotask(()=>{if(u==="repull-queued"&&(u="active",!!s())){for(let[N,O]of c)switch(O.phase){case"completed":c.delete(N);break;case"in-flight":O.staleDigest||c.set(N,{...O,staleDigest:!0});break;case"cooldown":break;default:vt(O)}R()}}))},L=t>0?setInterval(()=>{if(u==="closed"||!s()||g())return;let N=f();if(N.length===0&&(N=f(!1)),N.length===0)return;let O=N[d++%N.length];b(O)},t):void 0;return Ft(L),{pullPeer:I,onSyncPage:D,onPeerJoined:E,onPeerDisconnected:v,scheduleRepull:_,isPullInFlight:N=>c.get(N)?.phase==="in-flight",destroy:()=>{u="closed",L!==void 0&&clearInterval(L);for(let N of c.values())N.phase==="in-flight"&&Et(N.timer);c.clear()}}};var yd={name:"ECDSA",namedCurve:"P-256"};var bg={name:"ECDSA",hash:"SHA-256"},jl="AES-GCM",ma=12,IM="HMAC",DM=6e5,xg=new Uint8Array(32),LM=Ht(Tn("room-aes",3)),UM=Ht(Tn("room-hmac",3)),_g=rn(4096),gd=rn(64),vd=115792089210356248762697446949407573529996955224135760342422259061068512044369n,Sg=vd>>1n;var eo=n=>{if(n.byteLength!==64)return n;let e=Kr(n.subarray(32,64));if(e<=Sg)return n;let t=n.slice(),i=vd-e;for(let s=63;s>=32;s--)t[s]=Number(i&255n),i>>=8n;return t},xd=n=>{if(n.byteLength!==64)return!1;let e=Kr(n.subarray(0,32)),t=Kr(n.subarray(32,64));return e>0n&&e<vd&&t>0n&&t<=Sg},to=async n=>new Uint8Array(await crypto.subtle.digest("SHA-256",typeof n=="string"?Ht(n):n)),nr=async(n,e)=>eo(new Uint8Array(await crypto.subtle.sign(bg,n,e))),Ql=(n,e,t)=>crypto.subtle.verify(bg,n,e,t),ga=async n=>{let e=_g.get(n);if(e!==void 0)return e;let t=Un(await to(n));return _g.set(n,t),t},FM=(n,e,t)=>{let i=Pt([n,e,t]),s=gd.get(i);if(s)return s;let r=(async()=>{let[o,a]=await Promise.all([crypto.subtle.importKey("raw",Ht(n),"PBKDF2",!1,["deriveBits"]),to(Pt([Tn("pbkdf2-master",3),e,t]))]),l=new Uint8Array(await crypto.subtle.deriveBits({name:"PBKDF2",salt:a,iterations:DM,hash:"SHA-256"},o,256));try{let c=await crypto.subtle.importKey("raw",l,"HKDF",!1,["deriveKey"]),[u,d]=await Promise.all([crypto.subtle.deriveKey({name:"HKDF",hash:"SHA-256",salt:xg,info:LM},c,{name:jl,length:256},!1,["encrypt","decrypt"]),crypto.subtle.deriveKey({name:"HKDF",hash:"SHA-256",salt:xg,info:UM},c,{name:IM,hash:"SHA-256",length:256},!1,["sign","verify"])]);return{aesKey:u,hmacKey:d}}finally{l.fill(0)}})();return r.catch(()=>{gd.delete(i)}),gd.set(i,r),r},Mg=async(n,e,t)=>{if(!n){let i=await to(Pt([Tn("room-aes",3),e,t]));return crypto.subtle.importKey("raw",i,{name:jl},!1,["encrypt","decrypt"])}return(await FM(n,e,t)).aesKey};var wg=(n,e)=>e===void 0?{name:jl,iv:n}:{name:jl,iv:n,additionalData:Ht(e)},Tg=async(n,e,t)=>{let i=crypto.getRandomValues(new Uint8Array(ma)),s=new Uint8Array(await crypto.subtle.encrypt(wg(i,t),await n,Ht(e))),r=new Uint8Array(ma+s.byteLength);return r.set(i,0),r.set(s,ma),Un(r)},Eg=async(n,e,t)=>{if(typeof e!="string"||!hd.test(e))throw Ve("invalid ciphertext");let i=fi(e);if(i.byteLength<28||Un(i)!==e)throw Ve("invalid ciphertext");return Ti(await crypto.subtle.decrypt(wg(i.subarray(0,ma),t),await n,i.subarray(ma)))};var NM=`${Qn}:user_identity:v1:`,BM=`${Qn}_identity_v1`,no="identities",eu=n=>Ve(`IndexedDB ${n} failed`),Ag=Ht(Tn("idb-key-probe",1)),tu=n=>({userId:n.userId,signPubJwk:n.signPubJwk,sign:e=>nr(n.privateKey,e)}),OM=()=>new Promise((n,e)=>{let t=indexedDB.open(BM,1);t.onupgradeneeded=()=>{let i=t.result;i.objectStoreNames.contains(no)||i.createObjectStore(no)},t.onsuccess=()=>n(t.result),t.onerror=()=>e(t.error??eu("open"))}),kM=(n,e)=>new Promise((t,i)=>{let s=n.transaction(no,"readonly").objectStore(no).get(e);s.onsuccess=()=>t(s.result),s.onerror=()=>i(s.error??eu("get"))}),Rg=(n,e,t)=>new Promise((i,s)=>{let r=n.transaction(no,"readwrite"),o,a=c=>{switch(o.phase){case"pending":case"staged":o={phase:"staged",value:c};return;case"done":return;default:vt(o)}},l=c=>{switch(o.phase){case"pending":case"staged":o={phase:"done"},s(c instanceof Error?c:r.error??eu(t));return;case"done":return;default:vt(o)}};o={phase:"pending"},r.oncomplete=()=>{switch(o.phase){case"staged":{let{value:c}=o;o={phase:"done"},i(c);return}case"pending":o={phase:"done"},s(eu(t));return;case"done":return;default:vt(o)}},r.onabort=()=>l(r.error),r.onerror=c=>l(c?.target?.error??r.error);try{e(r.objectStore(no),a)}catch(c){l(c)}}),zM=(n,e,t)=>Rg(n,(i,s)=>{s(t),i.put(t,e)},"put"),VM=(n,e,t)=>Rg(n,(i,s)=>{let r=i.get(e);r.onsuccess=()=>{let o=r.result;if(o!==void 0){s([o,!0]);return}s([t,!1]),i.add(t,e)}},"add"),HM=async(n,e,t)=>{if(!n||typeof n!="object"||!n.userId||!n.signPubJwk||!n.privateKey||!await e(n.userId,n.signPubJwk))return!1;try{return await t(await nr(n.privateKey,Ag),Ag,n.signPubJwk)}catch{return!1}},GM=async(n,e)=>{let t=`${NM}${n}`,i=async()=>{let r=await OM();try{return await e(r)}finally{r.close()}},s=typeof navigator<"u"?navigator.locks:void 0;return typeof s?.request=="function"?s.request(t,i):i()},Cg=(n,e,t,i)=>GM(n,async s=>{let r=async u=>await HM(u,t,i)?u:zM(s,n,await e()),o=await kM(s,n);if(o!==void 0)return tu(await r(o));let a=await e(),[l,c]=await VM(s,n,a);return tu(c?await r(l):l)});var _d=62n,bC=`${Qn}_uk_`,Fg=4096,WM=2097152,qM=8192,Pg=Ht(Tn("identity-self-test",1));var Ng=Ve("invalid custom user identity; userId does not match signPubJwk"),Bg=Ve('invalid custom user identity; use "local", "none", loader, or importUserIdentity()'),XM=Ve("invalid custom user identity signature; sign() must return a valid 64-byte IEEE P1363 ECDSA P-256 SHA-256 signature"),Ig=(n,e)=>{let t=_d**BigInt(e),i=Kr(n)%t,s="";for(let r=0;r<e;r++)s=kl[Number(i%_d)]+s,i/=_d;return s},ou=n=>{let e,t;if(typeof n=="string"){if(n.length!==87||n[43]!==".")return null;e=n.slice(0,43),t=n.slice(44)}else{if(!n||typeof n!="object"||n.d!==void 0||n.kty&&n.kty!=="EC"||n.crv&&n.crv!=="P-256"||typeof n.x!="string"||typeof n.y!="string"||!n.x||!n.y)return null;e=n.x,t=n.y}try{let i=fi(e),s=fi(t);if(i.byteLength!==32||s.byteLength!==32||Un(i)!==e||Un(s)!==t)return null;let r=new Uint8Array(65);return r[0]=4,r.set(i,1),r.set(s,33),r}catch{return null}},Td=(n="",e="",t="P-256",i="EC")=>({crv:t,kty:i,x:n,y:e}),Og=n=>{if(typeof n=="object"&&n!==null){let e=ru.get(n);if(e)return e.compactPub}return ou(n)?typeof n=="string"?n:`${n.x}.${n.y}`:null},io=n=>{let e=Og(n);if(!e)throw fd;return e},va=n=>typeof n=="string"&&ou(n)?Td(n.slice(0,43),n.slice(44)):null,Sd=rn(),ru=new WeakMap,bd=new Map,Ed=n=>{if(typeof n=="object"&&n!==null){let t=ru.get(n);if(t)return t}let e=Og(n);return e?Sd.get(e):void 0},so=(n,e)=>{if(typeof n=="object"&&n!==null){let c=ru.get(n);if(c)return Promise.resolve(c)}let t=ou(n);if(!t)return Promise.resolve(null);let i=typeof n=="string"?n.slice(0,43):n.x,s=typeof n=="string"?n.slice(44):n.y,r=`${i}.${s}`,o=Sd.get(r);if(o)return Promise.resolve(o);let a=bd.get(r);if(a)return a;let l=(async()=>{try{let[c,u,d]=await Promise.all([e?Promise.resolve(e):crypto.subtle.importKey("raw",t,yd,!1,["verify"]),to(`${Tn("pid",1)}:${r}`),to(`${Tn("uid",1)}:${r}`)]),h=Object.freeze(Td(i,s)),p={compactPub:r,cleanJwk:h,verifyKey:c,peerId:Ig(u,20),userId:Ig(d,22)};return ru.set(h,p),Sd.set(r,p),p}catch{return null}finally{bd.delete(r)}})();return bd.set(r,l),l},au=n=>typeof n=="string"&&mg.test(n),YM=()=>{let n=new Map,e=0;return{get:t=>{let i=n.get(t);return i!==void 0&&(n.delete(t),n.set(t,i)),i},set:(t,i)=>{let s=n.get(t);for(s!==void 0&&(e-=s.byteLength,n.delete(t));n.size>=qM||n.size>0&&e+i.byteLength>WM;){let r=n.keys().next().value;if(r===void 0)break;let o=n.get(r);o&&(e-=o.byteLength),n.delete(r)}n.set(t,i),e+=i.byteLength}}},Md=YM(),Ss=new Map,ro=(n,e,t)=>{if(!n||n.byteLength!==64)return!1;let i=Ed(t);if(i&&e.byteLength<=Fg){let s=Md.get(`${i.compactPub}:${Un(n)}`);if(s)return zl(s,e)}return $M(n,e,t,i)},$M=async(n,e,t,i)=>{let s=i??await so(t);if(!s)return!1;if(e.byteLength>Fg){if(!xd(n))return!1;try{return await Ql(s.verifyKey,n,e)}catch{return!1}}let r=`${s.compactPub}:${Un(n)}`,o=Md.get(r);if(o)return zl(o,e);if(!xd(n))return!1;let a=Ss.get(r);if(a&&zl(a[0],e))return a[1];let l=e.slice(),c=Ql(s.verifyKey,n,l).then(u=>u?(Md.set(r,l),Ss.get(r)?.[1]===c&&Ss.delete(r),!0):(Ss.get(r)?.[1]===c&&Ss.delete(r),!1),()=>(Ss.get(r)?.[1]===c&&Ss.delete(r),!1));return Ss.set(r,[l,c]),c},kg=(n,e,t)=>{let i=Ed(e);return i?i[t]===n:so(e).then(s=>!!(s&&s[t]===n))},zg=(n,e)=>!!(n&&typeof n=="string")&&kg(n,e,"peerId"),Ad=(n,e)=>au(n)&&kg(n,e,"userId"),Vg=async n=>{let e=await crypto.subtle.generateKey(yd,n,["sign","verify"]),t=await crypto.subtle.exportKey("jwk",n?e.privateKey:e.publicKey),i=await so(Td(t.x,t.y),e.publicKey);if(!i)throw fd;return[e,t,i]},KM="__default__",JM=8,Hg=n=>n||KM,Dg=new Map,nu=rn(),iu=rn(),Rd=n=>{let e=Dg.get(n);return e||(e={epoch:0,inFlightLoad:null,opTail:Promise.resolve()},Dg.set(n,e)),e},ZM=(n,e)=>{let t=n.opTail.catch(Qe).then(e);return n.opTail=t.catch(Qe),t},jM=0,cu=()=>`c${++jM}`,Gg=(n,e="",t=Rd(n).epoch)=>`${e}\0${t}\0${n}`,QM=()=>Vg(!1).then(([n,,e])=>({peerId:e.peerId,signPrivateKey:n.privateKey,signPublicKey:n.publicKey,signPubJwk:e.cleanJwk,sign:t=>nr(n.privateKey,t)})),Wg=(n,e)=>{let t=Hg(n),i=Gg(t,e),s=nu.get(i);if(s)return s;let r=QM();return r.catch(()=>{nu.get(i)===r&&nu.delete(i)}),nu.set(i,r),r},Lg=new WeakMap,ya=new WeakSet;var qg=async()=>{let[n,,e]=await Vg(!1);return{userId:e.userId,signPubJwk:e.cleanJwk,privateKey:n.privateKey}},ew=()=>qg().then(n=>{let e=tu(n);return ya.add(e),e});var Xg=n=>!!(n&&typeof n=="object"&&typeof n.userId=="string"&&au(n.userId)&&n.signPubJwk&&ou(n.signPubJwk)&&typeof n.sign=="function"),Cd=(n,e,t=n.signPubJwk)=>{let i=ya.has(n),s={userId:n.userId,signPubJwk:t,sign:i?n.sign:async o=>eo(new Uint8Array(await n.sign(o))),persistence:e},r=Lg.get(n);return r!==void 0&&Lg.set(s,r),i&&ya.add(s),s},Ug=async n=>{if(!Xg(n))throw Bg;let e=await so(n.signPubJwk);if(!e||e.userId!==n.userId)throw Ng;if(!ya.has(n)){let t;try{t=new Uint8Array(await n.sign(Pg.slice()))}catch(s){throw Ve(`custom user identity sign() failed startup check: ${s instanceof Error?s.message:String(s)}`)}let i=eo(t);if(i.byteLength!==64||!await Ql(e.verifyKey,i,Pg))throw XM}return Cd(n,n.persistence??"custom",e.cleanJwk)},wd=()=>{try{return typeof globalThis<"u"&&"indexedDB"in globalThis&&!!globalThis.indexedDB}catch{return!1}},Yg=n=>n==="none"||(n===void 0||n==="local")&&!wd(),lu=n=>{let e=n?.identity;if(!(e===void 0||e==="none"||e==="local"||typeof e=="function")){if(Xg(e)){let t=Ed(e.signPubJwk);if(t&&t.userId!==e.userId)throw Ng;return}throw Bg}},su=(n,e="",t=Rd(n).epoch)=>{let i=Gg(n,e,t),s=iu.get(i);if(s)return s;let r=ew().then(o=>Cd(o,"none"));return r.catch(()=>{iu.get(i)===r&&iu.delete(i)}),iu.set(i,r),r},tw=Ve("identity epoch superseded by clearUserIdentity"),nw=(n,e,t)=>{let i=ZM(e,async()=>{if(e.epoch!==t)throw tw;let s=await Cg(n,qg,Ad,ro);return ya.add(s),Cd(s,"local")}).finally(()=>{e.inFlightLoad?.promise===i&&(e.inFlightLoad=null)});return e.inFlightLoad={epoch:t,promise:i},i};var $g=async(n,e,t,i)=>{let s=t?.identity;if(typeof s=="function")return Ug(await s({appId:n,roomId:e}));if(s!==void 0&&s!=="none"&&s!=="local")return Ug(s);let r=Hg(n),o=Rd(r);if((s==="none"||s==="local"?s:wd()?"local":"none")==="none")return su(r,i,o.epoch);if(!wd())return Wn("IndexedDB unavailable; falling back to identity: 'none'"),su(r,i,o.epoch);for(let a=0;a<JM;a++){let l=o.epoch,c=o.inFlightLoad?.epoch===l?o.inFlightLoad.promise:nw(r,o,l);try{let u=await c;if(o.epoch===l)return u}catch{if(o.epoch!==l)continue;return Wn("IndexedDB unavailable; falling back to identity: 'none'"),su(r,i,l)}}return su(r,i,o.epoch)};var Id=[0,0],Dd=6e4,xa=1e4,Pd=5e3,iw=64,Kg=(n,e,t=1)=>Pt([Tn(n,t),...e]),Ld=n=>Array.isArray(n)&&n.length===2&&pi(n[0])&&typeof n[1]=="number"&&Number.isSafeInteger(n[1])&&n[1]>=0,_a=(n,e)=>n[0]-e[0]||n[1]-e[1],Jg=async(n,e)=>{let t=Ht(e),i=typeof n=="function"?eo(await n(t)):await nr(n,t);return Un(i)},Zg=(n,e,t)=>{try{let i=ro(fi(t),Ht(e),n);return typeof i=="boolean"?i:i.catch(()=>!1)}catch{return!1}},ir=(n,e=Number.POSITIVE_INFINITY)=>{let t=new Set,i=(o,a)=>{if(a>iw)return null;if(o===null||typeof o=="boolean")return String(o);if(typeof o=="number")return Number.isFinite(o)?Pt(o):null;if(typeof o=="string")return Pt(o);if(typeof o!="object")return null;let l=o;if(t.has(l))return null;let c=Array.isArray(l);if(!c){let u=Object.getPrototypeOf(l);if(u!==Object.prototype&&u!==null)return null}t.add(l);try{if(c){let p=[];for(let g=0;g<l.length;g++){let y=i(l[g],a+1);if(y===null)return null;p.push(y)}return`[${p.join(",")}]`}let u=l,d=Yl(u).sort(),h=[];for(let p=0;p<d.length;p++){let g=d[p],y=u[g];if(y===void 0)continue;let m=i(y,a+1);if(m===null)return null;h.push(`${Pt(g)}:${m}`)}return`{${h.join(",")}}`}finally{t.delete(l)}},s=i(n,0);if(s===null)return 0;let r=ca(s);return r>e?1:[s,r]},jg=n=>{let e=ir(n);if(!Array.isArray(e))throw Ve("value must be valid finite JSON");return e[0]},Qg=(n=0)=>{let e=n,t=0;return{peek:()=>e,observe:(i,s=Pd)=>{let r=Math.min(i,Date.now()+s);r>e&&(e=r,t=0)},next:(i=0)=>{let s=Date.now(),r=Math.max(s,e+1,i),o=s+Pd;return r<=o?e=r:o>e&&(e=o),t=0,r},nextHlc:(i,s=Id,r=xa)=>{let o=Date.now(),a=Math.max(o,e,s[0]);if(a>o+r)throw Ve(`state clock skew exceeded for "${i}"`);let l=a>e&&a>s[0]?0:Math.max(a===e?t:-1,a===s[0]?s[1]:-1)+1,c=o+Pd;return a<=c?(e=a,t=l):c>e&&(e=c,t=0),[a,l]}}};var ey=(n,e,t=512)=>{let i=rn(t);return{consume:(s,r=1)=>{let o=Date.now(),a=i.get(s);if(!a)return e<r?!1:(i.set(s,[e-r,o]),!0);let l=Math.max(0,o-a[1])/1e3;return l>0&&(a[0]=Math.min(e,a[0]+l*n),a[1]=o),a[0]<r?!1:(a[0]-=r,!0)},delete:s=>{i.delete(s)},clear:()=>{i.clear()}}};var{min:sw}=Math,Ud=3333,rw=6e4,ow=Ve("relay socket closed"),sr=rn(256),aw=n=>n.phase==="connecting"||n.phase==="open",ty=n=>n.phase==="backoff-wait"||n.phase==="parked-offline",uu=new Set,hu=new WeakMap,cw=n=>!!n.isClosed,lw="auto",is=!1,ny=null,Nd=(n,e,t,i=!1)=>n.relayConfig?.urls||(i?fg(e,pg(n.appId)):e).slice(0,n.relayConfig?.redundancy??t),uw=()=>{is=!0,uu.forEach(n=>n[0]())},iy=()=>{is=!1,sr.clear(),uu.forEach(n=>n[1]())},hw=()=>{if(ny||typeof addEventListener!="function")return;let n=new AbortController,{signal:e}=n;addEventListener("online",iy,{signal:e}),addEventListener("offline",uw,{signal:e}),typeof document<"u"&&typeof document.addEventListener=="function"&&document.addEventListener("visibilitychange",()=>{!is&&document.visibilityState==="visible"&&iy()},{signal:e}),ny=()=>n.abort()};var sy=n=>{n.onopen=n.onclose=n.onmessage=null,n.close()},Bd=(n,e,t)=>{let i={url:n,isClosed:!1,send:Qe},s=new Set,r={phase:"parked-offline",didOpen:!1},o=p=>{s.forEach(g=>g(p)),s.clear()},a=()=>{let{promise:p,resolve:g,reject:y}=Promise.withResolvers();return p.catch(Qe),Object.defineProperty(p,er,{value:()=>r.phase==="open"||r.phase==="closed"||is?Promise.resolve(null):r.phase==="backoff-wait"&&r.attemptFailure?Promise.resolve(r.attemptFailure):new Promise(m=>{s.add(m)}),enumerable:!1,configurable:!0}),{promise:p,resolve:g,reject:y}},l=a();i.ready=l.promise;let c=()=>{l=a(),i.ready=l.promise};lw==="auto"&&hw();let u=p=>p.phase==="open"?!0:p.didOpen,d=()=>{switch(r.phase){case"closed":case"connecting":case"open":return;case"backoff-wait":if(clearTimeout(r.timer),is){r={phase:"parked-offline",didOpen:r.didOpen};return}break;case"parked-offline":if(is)return;break;default:vt(r)}let p=r.didOpen,g=new WebSocket(n);i.socket=g,i.url=g.url??n,r={phase:"connecting",socket:g,didOpen:p},g.onclose=()=>{if(!aw(r)||r.socket!==g)return;let y=r.phase==="open",m=u(r);if(i.send=Qe,y&&c(),is){r={phase:"parked-offline",didOpen:m},y||o(null);return}let f=y?null:Ve(`failed to connect to relay ${i.url}`);f&&o(f);let S=sr.get(n)??Ud;sr.set(n,S);let M=setTimeout(d,Math.random()*S);sr.set(n,sw(S*2,rw)),r={phase:"backoff-wait",didOpen:m,timer:M,attemptFailure:f}},g.onmessage=y=>{try{e(String(y.data))}catch{}},g.onopen=()=>{if(r.phase!=="connecting"||r.socket!==g)return;let y=r.didOpen;r={phase:"open",socket:g},o(null),l.resolve(i),sr.set(n,Ud),y&&t?.()},i.send=y=>{g.readyState===1&&g.send(y)}},h=[()=>{switch(r.phase){case"closed":case"parked-offline":return;case"backoff-wait":clearTimeout(r.timer),r={phase:"parked-offline",didOpen:r.didOpen},o(null);return;case"connecting":case"open":{let p=r.phase==="open",g=u(r),y=r.socket;i.send=Qe,r={phase:"parked-offline",didOpen:g},p&&c(),o(null),sy(y);return}default:vt(r)}},()=>{r.phase!=="closed"&&(sr.set(n,Ud),ty(r)&&d())}];return uu.add(h),hu.set(i,()=>{!is&&ty(r)&&h[1]()}),i.close=()=>{if(r.phase==="closed")return;let p=r;switch(i.isClosed=!0,i.send=Qe,r={phase:"closed"},o(null),l.reject(ow),uu.delete(h),hu.delete(i),sr.delete(n),p.phase){case"parked-offline":break;case"backoff-wait":clearTimeout(p.timer);break;case"connecting":case"open":sy(p.socket);break;default:vt(p)}},is||d(),i},Od=()=>{let n=new WeakMap;return{forRelay:e=>{let t=n.get(e);return t||(t=Object.create(null),n.set(e,t)),t}}},Fd=new WeakMap,ry=n=>{if(n&&typeof n=="object"){let e=Fd.get(n);e&&(Fd.delete(n),e())}},kd=(n,e,t)=>{let i=new Map,s=new WeakMap,r=new WeakMap,o=new WeakSet,a=t??cw,l=c=>{let u=s.get(c);u!==void 0&&i.get(u)===c&&i.delete(u)};return{register:(c,u)=>{let d=i.get(c);return d&&a(d)&&(l(d),r.delete(d),d=void 0),d?hu.get(d)?.():(d=u(),i.set(c,d),s.set(d,c)),d},lease:(c,u)=>{hu.get(c)?.(),r.set(c,(r.get(c)??0)+1);let d=Promise.resolve(u).then(g=>g);d.catch(Qe);let h=u[er];typeof h=="function"&&Object.defineProperty(d,er,{value:h,enumerable:!1,configurable:!0});let p=!1;return Fd.set(d,()=>{if(p)return;p=!0;let g=r.get(c);if(!(!g||g<=0)){if(g>1){r.set(c,g-1);return}r.delete(c),l(c),!o.has(c)&&!a(c)&&(o.add(c),e?.(c))}}),d},evict:l,getSockets:()=>Xl([...i.entries()].flatMap(([c,u])=>{let d=a(u)?void 0:n(u);return d?[[c,d]]:[]}))}};var du=0,ba=1,zd=2,Vd=3,Sa=4,fu=5,pw=64,Hd=36,Gd=48,Ms=6,oo=14,oy=16384-oo,ay=65536-oo,mw=256*1024**2,cy=1024**2,gw=1024,yw=64,vw=128,xw=8,_w=32,Wd="payload exceeds receiver size limit",qd=ns("payload"),bw=0,Sw=1,dy=2,pu={pending:{waiting:!0,reserved:!1,active:!1,admitted:!1},deciding:{waiting:!0,reserved:!1,active:!1,admitted:!1},queued:{waiting:!0,reserved:!1,active:!1,admitted:!0},accepted:{waiting:!1,reserved:!0,active:!0,admitted:!0},receiving:{waiting:!1,reserved:!0,active:!0,admitted:!0},buffered:{waiting:!1,reserved:!0,active:!1,admitted:!0},closed:{waiting:!1,reserved:!1,active:!1,admitted:!1}},Mw=n=>n.phase==="failed"||n.phase==="done",Rn=(n,e)=>{let t=Object.assign(Ve(e),{kind:n});return n==="aborted"&&(t.name="AbortError"),t},Ma=n=>{if(n?.aborted)throw Rn("aborted",la)},mu=n=>new DataView(n.buffer,n.byteOffset,n.byteLength),ly=(n,e,t=Ms)=>{let i=new Uint8Array(t);return i[0]=3,i[1]=n,mu(i).setUint32(2,e),i},uy=(n,e,t)=>{let i=()=>{let r=12e4-(Date.now()-n());if(r>0){let o=setTimeout(i,r);Ft(o),t(o)}else e()},s=setTimeout(i,12e4);return Ft(s),s},ww=n=>Ti(n.subarray(2,34)).replaceAll("\0",""),Tw=(n,e)=>{let t;try{t=n()}catch{return e(!1)}return typeof t=="boolean"?e(t):Promise.resolve(t).then(i=>e(i===!0),()=>e(!1))},Xd=(n,e,t)=>e===dy?t?n.slice():n:e===Sw?Ln(Ti(n)):Ti(n),fy=(n,e,t,i)=>{try{n.onProgress(e,t,i)}catch(s){ti("progress handler",s)}},Yd=(n,e,t,i)=>{fy(n,1,t,i);try{n.receiver?.(e,t,i)}catch(s){ag(s)}},py=({resolveTransport:n,getPeerIds:e,canReceiveFromPeer:t,onPeerError:i,broadcastInline:s,checkAborted:r=Ma,onUnknownType:o,maxReceiveBytes:a=mw})=>{if(!Number.isSafeInteger(a)||a<=0)throw tr("maxReceiveBytes");let l=new Map,c=new Map,u=new Map,d=new Map,h=new Map,p=new Map,g=new Set,y=new Map,m=new WeakSet,f=null,S=0,M=0,b=0,R=0,I=!1,D=!1,E=()=>Rn("disconnected",Ei),v=ns("frame"),_=P=>P.state.phase!=="closed",L=P=>Math.min(a,P?.maxPayloadBytes??a),z=()=>{I&&(D=!0)},N=(P,X,ee=!0)=>{let fe=n(P,!0);fe&&!m.has(fe)&&(m.add(fe),Wn(`${X}; disconnecting peer ${P}`),i(P,ee?Kl(X):Ve(X)))},O=(P,X,ee,fe,le="")=>{if(!X||!X.isOpen)return;let ye=Ht(le).subarray(0,200),Ee=ly(fe,ee,Ms+ye.length);Ee.set(ye,Ms);try{if(X.bufferedAmount>cy)throw Ve("control send buffer is full");X.sendFrame(Ee,ee)}catch{N(P,"unable to send action control",!1)}},G=(P,X,ee,fe="")=>{O(P,n(P,!0),X,ee,fe)},U=(P,X,ee,fe)=>{ee?.[3](X),c.get(P.type)?.onReject?.(P.peerId,P.metadata,X),fe!==void 0&&G(P.peerId,fe,Sa,X)},W=P=>{for(let X of Array.from(g))X.message.peerId===P&&(g.delete(X),g.add(X))},B=P=>{b--;let X=(y.get(P)??1)-1;X>0?y.set(P,X):y.delete(P)},Y=(P,X)=>{let ee=pu[P.state.phase],fe=pu[X.phase],{peerId:le,size:ye}=P.message,Ee=h.get(le);ee.reserved!==fe.reserved&&(R+=fe.reserved?ye:-ye,fe.reserved||z()),ee.waiting!==fe.waiting&&(fe.waiting?g.add(P):g.delete(P)),ee.active!==fe.active&&Ee&&(fe.active?Ee.activeBulk=P:Ee.activeBulk===P&&(Ee.activeBulk=null,W(le))),P.state=X,X.phase==="buffered"&&z()},Q=P=>{if(P.state.phase==="closed")return!1;let{peerId:X}=P.message,ee=h.get(X);P.unbindScopeAbort?.(),P.unbindScopeAbort=null,P.timer=Et(P.timer);let fe=P.controller;if(P.controller=null,P.kind==="inline"){P.state={phase:"closed"};let le=ee?.inlineQueues.get(P.queueKey);if(le){let ye=le.indexOf(P);ye>=0&&le.splice(ye,1),le.length||ee.inlineQueues.delete(P.queueKey)}}else ee?.bulkTransfers.delete(P.transferId),Y(P,{phase:"closed"});return ee&&(ee.pendingCount--,M--,ee.pendingCount||h.delete(X)),fe?.abort(),!0},Me=(P,X)=>{Q(P)&&U(P.message,X,P.scope,P.kind==="bulk"?P.transferId:void 0)},we=P=>{if(P.state.phase!=="pending")return null;let{peerId:X}=P.message;if(b>=vw||(y.get(X)??0)>=xw)return Me(P,"too many pending receive decisions"),null;let ee=new AbortController;return P.controller=ee,b++,y.set(X,(y.get(X)??0)+1),P.kind==="inline"?P.state={phase:"deciding",data:P.state.data}:Y(P,{phase:"deciding"}),ee},De=P=>{if(P.kind==="inline")switch(P.state.phase){case"pending":case"deciding":return P.state={phase:"ready",data:P.state.data},!0;case"ready":return!0;case"closed":return!1;default:return vt(P.state)}switch(P.state.phase){case"pending":case"deciding":return Y(P,{phase:"queued"}),!0;case"queued":case"accepted":case"receiving":case"buffered":return!0;case"closed":return!1;default:return vt(P.state)}},_e=P=>{if(P.state.phase!=="queued")return;let X=h.get(P.message.peerId);!X||X.activeBulk!==null||R+P.message.size>a||(P.lastSeenAt=Date.now(),Y(P,{phase:"accepted"}),G(P.message.peerId,P.transferId,Vd))},Be=P=>{switch(P.state.phase){case"receiving":return P.state;case"accepted":{let X=P.message.size;try{let ee={phase:"receiving",data:new Uint8Array(X),seenChunks:new Uint8Array(Math.ceil(Math.ceil(X/P.chunkSize)/8)),offset:0};return Y(P,ee),ee}catch{return Me(P,"unable to allocate receive buffer"),x(),null}}case"pending":case"deciding":case"queued":case"buffered":case"closed":return null;default:return vt(P.state)}},de=P=>{if(P.state.phase!=="receiving")return;let{data:X}=P.state;Y(P,{phase:"buffered",data:X})},J=P=>P.kind==="inline"?P.state.phase==="ready":pu[P.state.phase].admitted,Se=(P,X)=>{if(P.state.phase!=="pending")return J(P);if(P.message.size>L(X))return Me(P,Wd),!1;let ee=P.scope?P.scope[2]:X.receiveGate;if(!ee)return X.receiver?De(P):!1;let fe=we(P);if(!fe)return!1;let{peerId:le}=P.message,ye=!1,Ee=Tw(()=>ee({byteLength:P.message.size,peerId:le,signal:fe.signal,...P.message.metadata===void 0?{}:{metadata:P.message.metadata}}),Ce=>(ye||(ye=!0,B(le)),P.state.phase!=="deciding"?!1:Ce?De(P):(Me(P,"payload rejected by receiver"),!1)));return typeof Ee=="boolean"?Ee:(Ee.then(()=>x()),!1)},Le=(P,X,ee,fe)=>{let le;try{le=Xd(ee,P.message.format,fe)}catch{Q(P),N(P.message.peerId,qd);return}Q(P),Yd(X,le,P.message.peerId,P.message.metadata)},q=P=>{let X=c.get(P.message.type);if(X&&!(P.state.phase==="pending"&&!Se(P,X))&&P.state.phase==="ready"){if(X.receiver)Le(P,X,P.state.data,!0);else if(!P.scope){let{data:ee}=P.state,{lastSeenAt:fe,message:le}=P;Q(P),V(le,ee,!0,!0,fe)}}},se=P=>{let X=c.get(P.message.type);if(X)switch(P.state.phase){case"pending":Se(P,X)&&X.receiver&&_e(P);return;case"queued":X.receiver&&_e(P);return;case"buffered":X.receiver&&Le(P,X,P.state.data,!1);return;case"deciding":case"accepted":case"receiving":case"closed":return;default:vt(P.state)}},ge=(P,X)=>{let ee=h.get(P)?.inlineQueues.get(X);for(;ee?.[0];){let fe=ee[0];if(q(fe),_(fe))break}},x=()=>{if(I){D=!0;return}I=!0;try{do{D=!1;for(let P of g)se(P);for(let[P,X]of h){for(let ee of X.bulkTransfers.values())ee.state.phase==="buffered"&&se(ee);for(let ee of X.inlineQueues.keys())ge(P,ee)}}while(D)}finally{I=!1,D=!1}},te=()=>{f||(f=setTimeout(be,1e4),Ft(f))},be=()=>{f=Et(f);let P=Date.now(),X=!1;for(let[ee,fe]of p){for(let[le,ye]of fe){for(;ye.length>0&&P-ye[0].receivedAt>1e4;)ye.shift();ye.length===0?fe.delete(le):X=!0}fe.size===0&&p.delete(ee)}X&&te()},V=(P,X,ee=!1,fe=!1,le=Date.now())=>{let ye=Date.now(),Ee=p.get(P.peerId);Ee||(Ee=new Map,p.set(P.peerId,Ee));let Ce=Ee.get(P.type);for(Ce||(Ce=[],Ee.set(P.type,Ce));Ce.length>0&&ye-Ce[0].receivedAt>1e4;)Ce.shift();Ce.length>=_w&&Ce.shift(),Ce.push({admitted:ee,message:P,data:fe?X:X.slice(),receivedAt:le}),te()},K=(P,X)=>({message:P,scope:X,unbindScopeAbort:null,controller:null,lastSeenAt:Date.now(),timer:null}),ae=P=>{!_(P)||P.timer||(P.timer=uy(()=>P.lastSeenAt,()=>{Me(P,"action transfer timed out"),x()},X=>{_(P)?P.timer=X:clearTimeout(X)}))},ce=(P,X=!1)=>{let{peerId:ee}=P.message,fe=h.get(ee);if(M>=gw||(fe?.pendingCount??0)>=yw)return U(P.message,"too many pending transfers",P.scope,P.kind==="bulk"?P.transferId:void 0),!1;if(fe||(fe={bulkTransfers:new Map,inlineQueues:new Map,activeBulk:null,pendingCount:0},h.set(ee,fe)),fe.pendingCount++,M++,P.kind==="inline"){let le=fe.inlineQueues.get(P.queueKey)??[];le.push(P),fe.inlineQueues.set(P.queueKey,le)}else fe.bulkTransfers.set(P.transferId,P),Y(P,{phase:"pending"});if(X||ae(P),P.scope){let le=P.scope[1],ye=()=>{Me(P,"receive cancelled"),x()};if(le.aborted)return ye(),!1;let Ee=new AbortController;le.addEventListener("abort",ye,{once:!0,signal:Ee.signal}),P.unbindScopeAbort=()=>Ee.abort()}return!0},ke=(P,X)=>{let ee=()=>!!(X.receiver||X.receiveGate);if(!ee())return;let fe=Date.now();for(let le of Array.from(p.keys())){if(!ee())break;for(;ee();){let ye=p.get(le),Ee=ye?.get(P);if(!Ee||Ee.length===0){ye&&(ye.delete(P),ye.size===0&&p.delete(le));break}if(fe-Ee[0].receivedAt>1e4){Ee.shift();continue}if(Ee[0].admitted&&!X.receiver)break;let Ce=Ee.shift();if(Ee.length===0&&(ye.delete(P),ye.size===0&&p.delete(le)),Ce.message.size>L(X)){U(Ce.message,Wd);continue}if(Ce.admitted||X.receiver&&!X.receiveGate&&!h.get(le)?.inlineQueues.has(P)){let Ie;try{Ie=Xd(Ce.data,Ce.message.format,!1)}catch{ye&&(ye.delete(P),ye.size===0&&p.delete(le)),N(le,qd);break}Yd(X,Ie,le,Ce.message.metadata)}else{let Ie={...K(Ce.message),kind:"inline",queueKey:P,state:{phase:"pending",data:Ce.data}};ce(Ie,!0)&&(ge(le,P),ae(Ie))}}}},Pe=(P,X)=>{let ee=c.get(P.type);if(!ee)return X!==void 0&&G(P.peerId,X,Sa,"unregistered action"),null;let fe=ee.receiveScope?.(P.peerId,P.metadata);return fe===null||fe?.[1].aborted?(X!==void 0&&G(P.peerId,X,Sa,"unexpected response"),null):P.size>L(ee)?(U(P,Wd,fe,X),null):[ee,fe]},Ue=P=>{for(let ee of u.get(P)?.values()??[])ee.fail(E());u.delete(P),d.delete(P),p.delete(P);let X=h.get(P);if(X){for(let ee of Array.from(X.bulkTransfers.values()))Q(ee);for(let ee of Array.from(X.inlineQueues.values()))ee.slice().forEach(fe=>{Q(fe)})}x()},F=(P,X)=>new Promise((ee,fe)=>{let le=()=>{try{r(X)}catch(Ee){fe(Ee)}};if(X.aborted){le();return}let ye=new AbortController;X.addEventListener("abort",le,{once:!0,signal:ye.signal}),P.then(ee,fe).finally(()=>{ye.abort()})}),w=async(P,X,ee,fe,le,ye,Ee,Ce,Ie)=>{ee();let rt=Ee??P.waitForDrain(fe);if(rt!==!0){if(!await rt)throw r(fe),Rn("disconnected","data channel stopped draining");ee()}Ce?.();try{P.sendFrame(X,le,ye)}catch{let $=E();throw Ie?.($),$}},j=async(P,X,ee,fe,le,ye,Ee,Ce,Ie)=>{let{promise:rt,resolve:$,reject:Fe}=Promise.withResolvers();rt.catch(Qe);let Ne=u.get(P)??new Map;if(Ne.has(fe))throw Ve("action transfer id in use");u.set(P,Ne);let Xe=(ut,ht=!1,Dt)=>{if(Mw(Te))return;let T=!0;if(Te.phase==="offering"){T=Te.sent,clearTimeout(Te.timer),Te={phase:"failed",error:ut,fromReceiver:ht,didSendOffer:Dt??T},Fe(ut);return}Te={phase:"failed",error:ut,fromReceiver:ht,didSendOffer:Dt??T}},Te={phase:"offering",sent:!1,timer:uy(()=>Te.phase==="offering"?Te.lastSeen:0,()=>Xe(Rn("timeout","action offer timed out")),ut=>{Te.phase==="offering"?Te.timer=ut:clearTimeout(ut)}),lastSeen:Date.now()},ve=()=>Te,We=()=>{if(Te.phase==="failed")throw Te.error;try{if(r(Ie),!X.isOpen)throw E()}catch(ut){throw Xe(ut),ut}};Ne.set(fe,{accept:()=>Te.phase==="offering"&&Te.sent?(clearTimeout(Te.timer),Te={phase:"streaming"},$(),!0):!1,fail:(ut,ht=!1)=>{Xe(ut,ht)},touch:()=>{Te.phase==="offering"&&(Te.lastSeen=Date.now())}});let Ze=Ie?new AbortController:null;Ze&&Ie&&Ie.addEventListener("abort",()=>{try{r(Ie)}catch(ut){Xe(ut)}},{once:!0,signal:Ze.signal});try{let ut=(X.maxBulkFrameBytes??16384)>=65536,ht=ut?ay:oy,Dt=ee;ut&&(Dt=ee.slice(),Dt[1]=Dt[1]|pw),await w(X,Dt,We,Ie,fe,!0,void 0,()=>{Te.phase==="offering"&&(Te.sent=!0)},T=>{Xe(T,!1,!1)}),await rt;for(let T=0;T<ye;T+=ht){We();let pe=Math.min(ht,ye-T),ue=ly(zd,fe,oo+pe);mu(ue).setFloat64(Ms,T),ue.set(le instanceof Uint8Array?le.subarray(T,T+pe):new Uint8Array(await le.slice(T,T+pe).arrayBuffer()),oo),await w(X,ue,We,Ie,fe),Ne.forEach(Ae=>Ae.touch()),Ce?.((T+pe)/ye,P,Ee)}We(),ve().phase==="streaming"&&(Te={phase:"done"})}catch(ut){Xe(ut);let ht=ve();throw ht.phase==="failed"&&ht.didSendOffer&&!ht.fromReceiver&&X.isOpen&&X.bufferedAmount<=cy&&O(P,X,fe,fu),ht.phase==="failed"?ht.error:ut}finally{let ut=ve();ut.phase==="offering"&&clearTimeout(ut.timer),Ze?.abort(),Ne.delete(fe),!Ne.size&&u.get(P)===Ne&&u.delete(P)}},H=(P,X,ee,fe)=>{if(X.length<Ms||(ee===Vd||ee===fu)&&X.length!==Ms||ee===Sa&&X.length>206){N(P,ns("control"));return}let le=fe.getUint32(2);if(ee===Vd){let ve=u.get(P);ve?.get(le)?.accept()&&ve.forEach(We=>We.touch());return}if(ee===Sa){u.get(P)?.get(le)?.fail(Rn("rejected",Ti(X.subarray(Ms))),!0);return}if(ee===fu){let ve=h.get(P)?.bulkTransfers.get(le);ve&&(Q(ve),ve.scope?.[3]("response cancelled by sender")),x();return}let ye=X.length>=oo?fe.getFloat64(Ms):NaN,Ee=X.subarray(oo),Ce=h.get(P)?.bulkTransfers.get(le);if(!Ce)return;let Ie=Ce.message.size,rt=Ce.chunkSize;if(!pu[Ce.state.phase].active||!Number.isSafeInteger(ye)||ye<0||ye>=Ie||ye%rt!==0||!Ee.length||Ee.length!==Math.min(rt,Ie-ye)){N(P,ns("chunk"));return}let $=Be(Ce);if(!$)return;let Fe=ye/rt,Ne=Fe>>>3,Xe=1<<(Fe&7);if(($.seenChunks[Ne]&Xe)!==0){N(P,ns("chunk"));return}$.seenChunks[Ne]|=Xe,$.data.set(Ee,ye),$.offset+=Ee.length;let Te=Date.now();Ce.lastSeenAt=Te;for(let ve of g)ve.state.phase==="queued"&&c.get(ve.message.type)?.receiver&&(ve.lastSeenAt=Te);if($.offset===Ie){let ve=c.get(Ce.message.type);ve?.receiver?Le(Ce,ve,$.data,!1):de(Ce),x()}else{let ve=c.get(Ce.message.type);ve&&fy(ve,$.offset/Ie,P,Ce.message.metadata)}};return{makeWireAction:(P,X={})=>{let ee=!!X.sendToPending,fe=!!X.receiveWhilePending,{maxPayloadBytes:le,receiveScope:ye}=X,Ee=l.get(P);if(Ee){if(Ee.sendToPending!==ee||Ee.receiveWhilePending!==fe||Ee.maxPayloadBytes!==le||Ee.receiveScope!==ye)throw Gl(P);return Ee.action}let Ce=Ht(P);if(!P||P.includes("\0")||Ce.length>32)throw Ve("action type must be 1\u201332 non-null UTF-8 bytes");let Ie={...le===void 0?{}:{maxPayloadBytes:le},...ye?{receiveScope:ye}:{},receiver:null,receiveGate:null,onReject:null,onProgress:Qe};c.set(P,Ie);let rt={onMessage:$=>{Ie.receiver=$,ke(P,Ie),x()},onReceive:$=>{Ie.receiveGate=$,$&&ke(P,Ie),x()},onReject:$=>{Ie.onReject=$},onProgress:$=>{Ie.onProgress=$},send:async($,Fe,Ne,Xe,Te)=>{if(r(Te),$===void 0)throw Ve("action data cannot be undefined");let[ve,We]=yg($),Ze=We instanceof Uint8Array?We.byteLength:We.size,ut=Ne===void 0?"":Pt(Ne),ht=Ne===void 0?0:ca(ut);if(ht>16384-Gd)throw Ve("action metadata is too large");let Dt=Hd+ht+Ze<=16384,T=Dt?0:S++>>>0,pe=Dt?Hd:Gd,ue=new Uint8Array(pe+ht+(Dt?Ze:0));ue[0]=3,ue[1]=(Dt?du:ba)|ve<<4,ue.set(Ce,2);let Ae=mu(ue);Ae.setUint16(34,ht),Dt||(Ae.setUint32(36,T),Ae.setFloat64(40,Ze)),ht>0&&ud(ut,ue.subarray(pe,pe+ht)),Dt&&ue.set(We instanceof Uint8Array?We:new Uint8Array(await We.arrayBuffer()),pe+ht);let Re=Fe!=null;if(!Re&&Dt&&!ee&&s){let Ye=s(ue,it=>Xe?.(1,it,Ne),Te);if(typeof Ye=="boolean"?Ye:await Ye)return}let He=Re?[Fe].flat():e(ee),qe=[...new Set(He)];if(Re&&qe.length===0)throw Rn("disconnected","target peer list must not be empty");let Je=[];for(let Ye of qe){let it=n(Ye,ee);if(!it||!it.isOpen){if(Re)throw Rn("disconnected",ha(Ye));continue}Je.push([Ye,it])}let $e=[],Ke=Ye=>{Ye.catch(Qe),$e.push(Ye)};for(let[Ye,it]of Je)if(Dt){r(Te);let Ge=d.get(Ye),bt=Ge?void 0:it.waitForDrain(Te);if(bt===!0){try{it.sendFrame(ue)}catch{throw E()}Xe?.(1,Ye,Ne);continue}let yt=(async()=>{await Ge,await w(it,ue,()=>{if(r(Te),!it.isOpen)throw E()},Te,void 0,void 0,bt),Xe?.(1,Ye,Ne)})(),gt=yt.catch(Qe).finally(()=>{d.get(Ye)===gt&&d.delete(Ye)});d.set(Ye,gt),Ke(Ge&&Te?F(yt,Te):yt)}else Ke(j(Ye,it,ue,T,We,Ze,Ne,Xe,Te));$e.length>0&&await Yt($e)}};return l.set(P,{sendToPending:ee,receiveWhilePending:fe,maxPayloadBytes:le,receiveScope:ye,action:rt}),rt},handleData:(P,X)=>{if(X.byteLength<2||X.byteLength>65536){N(P,v);return}let ee=new Uint8Array(X);if(ee[0]!==3){N(P,"incompatible action protocol version");return}let fe=ee[1]&15,le=ee[1]>>>4&3,ye=ee[1]>>>6,Ee=mu(ee);if(fe>fu||le>dy||ye>(fe===ba?1:0)||fe>ba&&le!==bw||fe!==zd&&ee.length>16384){N(P,v);return}if(fe>=zd){H(P,ee,fe,Ee);return}let Ce=fe===du?Hd:Gd;if(ee.length<Ce){N(P,ns("header"));return}let Ie=ww(ee),rt=l.get(Ie);if(!rt&&o&&(o(Ie),rt=l.get(Ie)),!t(P,!!rt?.receiveWhilePending))return;let $=Ee.getUint16(34),Fe=Ce+$,Ne=fe===du?ee.length-Fe:Ee.getFloat64(40),Xe=fe===ba?Ee.getUint32(36):0;if(!Ie||Fe>ee.length||!Number.isSafeInteger(Ne)||Ne<0||fe===ba&&(Ne===0||Fe!==ee.length)){N(P,ns("proposal"));return}let Te;try{$&&(Te=Ln(Ti(ee.subarray(Ce,Fe))))}catch{N(P,ns("metadata"));return}let ve={peerId:P,type:Ie,format:le,size:Ne,metadata:Te};if(fe===du){let ut=ee.subarray(Fe),ht=Pe(ve);if(!ht)return;let[Dt,T]=ht,pe=T?`${Ie}\0${T[0]}`:Ie,ue=!!(T?T[2]:Dt.receiveGate);if(Dt.receiver&&!ue&&!h.get(P)?.inlineQueues.has(pe)){let Re;try{Re=Xd(ut,le,!0)}catch{N(P,qd);return}Yd(Dt,Re,P,Te);return}if(!Dt.receiver&&!ue&&!h.get(P)?.inlineQueues.has(pe)){V(ve,ut);return}let Ae={...K(ve,T),kind:"inline",queueKey:pe,state:{phase:"pending",data:ut.slice()}};ce(Ae,!0)&&(ge(P,pe),ae(Ae));return}if(h.get(P)?.bulkTransfers.has(Xe)){N(P,"duplicate action offer");return}let We=Pe(ve,Xe);if(!We)return;let Ze={...K(ve,We[1]),kind:"bulk",transferId:Xe,chunkSize:ye===1?ay:oy,state:{phase:"closed"}};ce(Ze)&&x()},clearPeer:Ue}};var Ew=1e4,Aw=(n,e,t=Ew)=>e?.aborted?!1:n.readyState!=="open"||n.bufferedAmount<=(n.bufferedAmountLowThreshold??0)?n.readyState==="open":new Promise(i=>{let s=!1,r=null,o=new AbortController,a=()=>u(!0),l=()=>u(!1),c=d=>{n[d]("bufferedamountlow",a),n[d]("close",l),n[d]("error",l)},u=d=>{s||(s=!0,c("removeEventListener"),o.abort(),r=Et(r),i(d))};if(r=setTimeout(()=>u(!1),t),Ft(r),c("addEventListener"),e?.addEventListener("abort",l,{once:!0,signal:o.signal}),n.readyState!=="open"||e?.aborted){u(!1);return}n.bufferedAmount<=(n.bufferedAmountLowThreshold??0)&&u(!0)}),my=(n,e=40,t=150,i)=>{if(n.isDead)return i?.(),Qe;n.setHandlers({connect:Qe,data:Qe,stream:Qe,close:Qe,error:Qe});let s=n.channel;if(!s||s.readyState!=="open")return n.destroy(),i?.(),Qe;let r=typeof s.addEventListener=="function",o,a=()=>{switch(o.phase){case"done":return;case"grace-hold":Et(o.graceTimer),Et(o.capTimer);break;case"draining":Et(o.capTimer);break;default:vt(o)}o={phase:"done"},r&&(s.removeEventListener("bufferedamountlow",c),s.removeEventListener("close",a),s.removeEventListener("error",a)),n.destroy(),i?.()},l=()=>s.readyState!=="open"||typeof s.bufferedAmount!="number"||s.bufferedAmount<=0,c=()=>{o.phase==="draining"&&l()&&a()},u=setTimeout(a,Math.max(e,t));if(Ft(u),e>0){let d=setTimeout(()=>{o.phase==="grace-hold"&&(o={phase:"draining",capTimer:o.capTimer},c())},e);Ft(d),o={phase:"grace-hold",graceTimer:d,capTimer:u}}else o={phase:"draining",capTimer:u};if(r){try{s.bufferedAmountLowThreshold=0}catch{}s.addEventListener("bufferedamountlow",c),s.addEventListener("close",a),s.addEventListener("error",a)}return e<=0&&c(),a},gy=(n,e)=>({get isOpen(){let t=n.channel?.readyState;return(!e||e())&&!n.isDead&&t!=="closing"&&t!=="closed"},get bufferedAmount(){return typeof n.channel?.bufferedAmount=="number"?n.channel.bufferedAmount:0},get maxBulkFrameBytes(){let t=n.connection?.sctp?.maxMessageSize;return typeof t=="number"&&Number.isFinite(t)&&t>=65536?65536:16384},sendFrame:t=>{n.sendData(t)},waitForDrain:t=>t?.aborted||e&&!e()||n.isDead?!1:n.channel?Aw(n.channel,t):!0,close:()=>n.destroy()});var yy=["offer","answer","candidate"],Rw=131072,Cw=64,Pw=65536,Iw=4096,Dw=256;var Lw=6e4,Uw=/^[0-9A-Za-z]{20}$/,Fw=/^[\w.~:!-]{1,64}$/,Sy=(n,e,t)=>`${n}|${e}|${t}`,Nw=(n,e)=>typeof n=="string"&&n.length>0&&n.length<=e&&Fw.test(n),xu=n=>typeof n=="string"&&Uw.test(n),Bw=n=>Nw(n,Cw),Ow=n=>{if(typeof n=="string"){if(n.length>Rw)return null;try{let e=Ln(n);return mn(e)?e:null}catch{return null}}return mn(n)?n:null},wa=(n,e)=>typeof n[e]=="string"&&n[e]?n[e]:void 0,vy=n=>!!(n&&typeof n=="object"&&typeof n.signal=="function"&&typeof n.destroy=="function"&&typeof n.setHandlers=="function"),kw=n=>{let e=Ow(n);if(!e)return null;let t=typeof n=="string",i=yy.some(s=>s in e);return"peerId"in e&&!xu(e.peerId)||(i||e.offerId!==void 0)&&!Bw(e.offerId)||yy.some(s=>{if(!(s in e))return!1;let r=e[s];return typeof r!="string"||r===""||r.length>(s==="candidate"?Iw:Pw)})||"peer"in e&&(t||e.peer!==void 0&&!vy(e.peer))?null:[wa(e,"peerId")??"",wa(e,"offer"),wa(e,"answer"),wa(e,"candidate"),wa(e,"offerId"),vy(e.peer)?e.peer:void 0]},zw=n=>fa([...n.turnConfig??[],...n.rtcConfig?.iceServers??[]],/^turns?:/i),xy=n=>n==="closed"||n==="failed",Zd=n=>{let{connection:e,channel:t}=n;return n.isDead||xy(e.connectionState)||xy(e.iceConnectionState)||t?.readyState==="closing"||t?.readyState==="closed"?"stale":!t||t.readyState!=="open"?"transient":"live"},Vw=23333,Hw=57333,_y=12,Gw=7533,Ww=23333,by=n=>!n||n.phase==="exhausted",qw=n=>n?.phase==="retrying"||n?.phase==="exhausted",Kd=n=>{for(let e=0;e<n.length;e++){let t=n[e];t?.phase==="retrying"&&Et(t.retryTimer),n[e]=void 0}n.length=0},Xw=n=>{for(let e=0;e<n.length;e++){let t=n[e];if(t)switch(t.phase){case"reserved":n[e]=void 0;break;case"retrying":Et(t.retryTimer),n[e]={phase:"exhausted",sendCandidate:t.sendCandidate};break;case"exhausted":break;default:vt(t)}}},Yw=(n,e)=>{let t=n.relaySlots[e];t&&(t.phase==="retrying"&&Et(t.retryTimer),n.relaySlots[e]=void 0)},gu=(n,e)=>{n?.relaySlots[e]?.phase==="reserved"&&(n.relaySlots[e]=void 0)},Ai=(n,e,t)=>(n.outbound.phase==="advertising"||n.outbound.phase==="answered")&&(!e||n.outbound.peer===e)&&(t===void 0||n.outbound.offerId===t),Jd=n=>{switch(n.outbound.phase){case"idle":return n.relaySlots.some(Boolean);case"allocating":case"advertising":case"answered":return!0;default:return vt(n.outbound)}},$w=(n,e)=>{let t=0;for(let[i,s]of n)i===e||s.connection.phase==="connected"||((s.outbound.phase==="allocating"||Ai(s)&&!s.outbound.peer.isDead)&&t++,s.inbound.phase==="answering"&&!s.inbound.peer.isDead&&t++);return t},My=n=>n.connection.phase==="disconnected"&&n.inbound.phase==="idle"&&!Jd(n),ni=n=>{for(let[e,t]of n)My(t)&&n.delete(e)},vu=new WeakMap,ss=n=>{n&&!n.isDead&&n.destroy()},Ea=n=>{vu.delete(n),n.inbound.phase==="answering"&&Et(n.inbound.expiryTimer),n.inbound={phase:"idle"}},yu=(n,e)=>{n.inbound.phase==="answering"&&n.inbound.peer===e&&(Ea(n),n.connectedPeer!==e&&ss(e))},wy=(n,e)=>{n.inbound.phase==="answering"&&n.inbound.peer!==e&&ss(n.inbound.peer),Ea(n),n.connection={phase:"connected",peer:e,unhealthySince:null}},jd=(n,e)=>{n?.connection.phase==="connected"&&n.connection.peer===e&&(n.connection={phase:"disconnected"})},Ta=n=>{if(n.connection.phase!=="connected")return;let{peer:e}=n.connection;n.connection={phase:"disconnected"},ss(e)},Ri=n=>{switch(vu.delete(n),Kd(n.relaySlots),n.outbound.phase){case"idle":case"allocating":break;case"advertising":case"answered":Et(n.outbound.expiryTimer),n.outbound.peer!==n.connectedPeer&&ss(n.outbound.peer);break;default:vt(n.outbound)}n.outbound={phase:"idle"},n.didReportFailure=!1},Kw=()=>({outbound:{phase:"idle"},inbound:{phase:"idle"},connection:{phase:"disconnected"},relaySlots:[],didReportFailure:!1,get offerPeer(){return Ai(this)?this.outbound.peer:null},get answeringPeer(){return this.inbound.phase==="answering"?this.inbound.peer:null},get connectedPeer(){return this.connection.phase==="connected"?this.connection.peer:null}}),ao=(n,e)=>{let t=n.get(e);if(t)return t;if(n.size>=Dw){let s,r;for(let[a,l]of n){if(My(l)){s=a;break}r===void 0&&l.connection.phase==="disconnected"&&(r=a)}let o=s??r;if(o!==void 0){let a=n.get(o);a&&(ss(a.answeringPeer),Ri(a),Ea(a)),n.delete(o)}}let i=Kw();return n.set(e,i),i},Ty=n=>{let{appId:e,getRoomId:t,config:i,peerStates:s,getRootTopicPlaintext:r,rootTopicP:o,selfTopicP:a,toPlain:l,toCipher:c,isLeaving:u,onError:d,checkoutOffers:h,claimLeasedOffer:p,reclaimLeasedOffer:g,encryptOffer:y,initPeer:m,connectPeer:f,disconnectPeer:S,announceIntervals:M,announceIntervalMs:b,getSelfIdNow:R,selfIdP:I,onPeerDiscovered:D,shouldConnectPeer:E}=n,v=[],_=rn(512),L=rn(512),z=new Map,N=()=>I,O=q=>ga(da(r(),q)),G=q=>$w(s,q)>=64,U=(q,se)=>{if(u()||q.connection.phase==="connected"||q.didReportFailure)return;q.didReportFailure=!0;let ge=zw(i);d?.({code:"peer-connect-failed",peerId:se,turnConfigured:ge,message:`could not connect to peer ${se} after exchanging SDP; ${ge?"verify TURN server URLs and credentials":"configure TURN via turnConfig or rtcConfig.iceServers"}`,appId:e,roomId:t()})},W=(q,se,ge)=>{let x=`${q}:${se}`,te=Date.now(),be=_.get(x);be!==void 0&&te-be<Lw||(_.set(x,te),d?.({code:"decrypt-failed",peerId:q,stage:se,message:`failed to decrypt ${se} (incorrect password or corrupted signal)`,appId:e,roomId:t(),cause:ge}))},B=(q,se)=>{let ge=setTimeout(()=>{let x=s.get(q);!x||x.connection.phase==="connected"||x.inbound.phase!=="answering"||x.inbound.peer!==se||(x.inbound.didSendAnswer&&U(x,q),yu(x,se),ni(s))},Ww);return Ft(ge),ge},Y=(q,se,ge=Hw)=>{let x=setTimeout(()=>{let te=s.get(q);!te||te.connection.phase==="connected"||!Ai(te,void 0,se)||(te.outbound.phase==="answered"&&U(te,q),Ri(te),ni(s))},ge);return Ft(x),x},Q=(q,se,ge,x)=>{let te=()=>{q.offerPeer===ge&&q.connection.phase!=="connected"&&(q.outbound.phase==="answered"&&U(q,se),Ri(q)),S(ge,se),ni(s)};ge.setHandlers({connect:()=>{L.delete(se),f(ge,se)},...x?{signal:x}:{},close:te,error:te})},Me=(q,se)=>{switch(q.outbound.phase){case"advertising":return Promise.resolve([q.outbound.peer,q.outbound.offerSdp,q.outbound.offerId]);case"allocating":return q.outbound.promise;case"answered":return Promise.resolve(null);case"idle":break;default:return vt(q.outbound)}if(G(se))return Promise.resolve(null);let ge=()=>u()||q.outbound.phase!=="allocating"||q.outbound.promise!==te,te=(async()=>{let be=R()??await N(),V;try{V=(await h(1,!1,(Ue,F)=>y(Ue,be,F),_y))[0]}catch(Ue){if(ge())return null;throw Ue}if(!V){if(ge())return null;throw Ve("failed to allocate offer peer")}let{peer:K,offer:ae}=V,ce=V.offerId||bs(_y);if(ge())return K.destroy(),null;let ke=[],Pe=Y(se,ce);return q.didReportFailure=!1,q.outbound={phase:"advertising",peer:K,offerId:ce,offerSdp:ae,expiryTimer:Pe,bufferedCandidates:ke},Q(q,se,K,Ue=>{if(q.connection.phase!=="connected"&&Ai(q,K,ce)){q.outbound.bufferedCandidates.push(Ue);for(let F of q.relaySlots)qw(F)&&F.sendCandidate(Ue)}}),[K,ae,ce]})().finally(()=>{q.outbound.phase==="allocating"&&q.outbound.promise===te&&(q.outbound={phase:"idle"})});return q.outbound={phase:"allocating",promise:te},te},we=(q,se,ge,x)=>{let te=[];Ai(q)?(Et(q.outbound.expiryTimer),q.outbound.peer===ge&&q.outbound.offerId===x?(te=q.outbound.bufferedCandidates,Xw(q.relaySlots)):(Kd(q.relaySlots),q.connectedPeer!==q.outbound.peer&&ss(q.outbound.peer))):Kd(q.relaySlots),q.outbound={phase:"answered",peer:ge,offerId:x,expiryTimer:Y(se,x,Vw),bufferedCandidates:te}},De=async(q,se,ge,x=0)=>{let te=s.get(se);if(!te||te.connection.phase==="connected"||te.inbound.phase!=="idle"||te.outbound.phase==="answered"){gu(te,q);return}if(te.relaySlots[q]?.phase!=="reserved")return;let be,V,K;try{[be,V,K]=await Yt([O(se),Me(te,se),N()])}catch(w){throw gu(te,q),ni(s),w}if(!V){gu(te,q);return}if(u()){Ri(te);return}if((w=>w.connection.phase==="connected")(te)||te.inbound.phase!=="idle"||te.outbound.phase!=="advertising"||te.relaySlots[q]?.phase!=="reserved"){gu(te,q);return}let[ce,ke,Pe]=V,Ue=w=>{u()||te.connection.phase==="connected"||!Ai(te,ce,Pe)||w.type!=="candidate"||c(w,K,Pe).then(j=>{!u()&&te.connection.phase!=="connected"&&Ai(te,ce,Pe)&&ge(be,Pt({peerId:K,offerId:Pe,candidate:j.sdp}))}).catch(Qe)},F=setTimeout(()=>{if(x>=2||u()||te.connection.phase==="connected"||te.inbound.phase!=="idle"||te.outbound.phase!=="advertising"||te.outbound.peer!==ce||te.outbound.offerId!==Pe){let w=s.get(se);w&&w.connection.phase!=="connected"&&(x>=2&&Ai(w,ce,Pe)?w.relaySlots[q]={phase:"exhausted",sendCandidate:Ue}:Yw(w,q),ni(s));return}te.relaySlots[q]={phase:"reserved"},De(q,se,ge,x+1).catch(w=>{u()||ti("signal",w)})},x===0&&M[q]===void 0?2e3:(M[q]??b)*.9);Ft(F),ge(be,Pt({peerId:K,offerId:Pe,offer:ke})),te.relaySlots[q]={phase:"retrying",retryTimer:F,sendCandidate:Ue},te.outbound.bufferedCandidates.forEach(Ue)},_e=async(q,se,ge,x,te,be)=>{if(q.inbound.phase!=="answering"||q.inbound.peer.isDead||q.inbound.replay.offer!==x||q.inbound.replay.offerId!==te)return;let{replay:V}=q.inbound,K=V.lastSentAt[se];if(K!==void 0&&Date.now()-K<1e3)return;V.lastSentAt[se]=Date.now();let ae=await O(ge);if(!u()&&q.connection.phase!=="connected"&&q.inbound.phase==="answering"&&q.inbound.replay===V){let ce=ke=>{be(ae,ke)};V.relays[se]=ce,V.messages.forEach(ce)}},Be=(q,se,ge)=>{let x=`${q}|${ge}|${se}`,te=z.get(x);if(te)return te;let be=l({type:"offer",sdp:se},q,ge).catch(V=>(W(q,"offer",V),null)).finally(()=>{z.delete(x)});return z.set(x,be),be},de=async(q,se,ge,x,te)=>{if(!x)return;let be=R()??await N();if(E&&!E(se,"inbound"))return;let V=s.get(se);if(V&&(V.inbound.phase==="answering"||V.outbound.phase==="answered"))return _e(V,q,se,ge,x,te);if(V&&Jd(V)&&be<se||G(se))return;let K=await Be(se,ge,x);if(!K||u())return;let ae=ao(s,se);if(ae.connection.phase==="connected")return;if(ae.inbound.phase==="answering"||ae.outbound.phase==="answered")return _e(ae,q,se,ge,x,te);if(Jd(ae)){if(be<se)return;Ri(ae)}if(G(se)){ni(s);return}let ce=m(!1,i),ke={offer:ge,offerId:x,messages:[],lastSentAt:[],relays:[]};ke.lastSentAt[q]=Date.now();let Pe=B(se,ce),Ue=[];ae.didReportFailure=!1,ae.inbound={phase:"answering",peer:ce,offerId:x,expiryTimer:Pe,didSendAnswer:!1,replay:ke};let F=ne=>!u()&&ne.inbound.phase==="answering"&&ne.inbound.peer===ce&&!ce.isDead,w=()=>{ae.inbound.phase==="answering"&&ae.inbound.peer===ce&&ae.connection.phase!=="connected"&&ae.inbound.didSendAnswer&&U(ae,se),yu(ae,ce),S(ce,se),ni(s)};if(ce.setHandlers({connect:()=>{L.delete(se),f(ce,se)},close:w,error:w}),ce.isDead){yu(ae,ce),ni(s);return}let j=await O(se);if(!F(ae)||ae.inbound.replay!==ke)return;ke.relays[q]=ne=>{te(j,ne)};let H=Promise.resolve(),ie=ne=>{H=H.then(async()=>{let P=await c(ne,be,x);if(!F(ae))return;let X=ne.type==="answer",ee=Pt({peerId:be,offerId:x,...X?{answer:P.sdp}:{candidate:P.sdp}}),fe=Date.now();if(ke.messages.push(ee),ke.relays.forEach((le,ye)=>{le&&(ke.lastSentAt[ye]=fe,le(ee))}),X&&Ue){ae.inbound.didSendAnswer=!0;let le=Ue;Ue=null,le.forEach(ie)}}).catch(Qe)};ce.setHandlers({signal:ne=>{!F(ae)||ne.type!=="answer"&&ne.type!=="candidate"||(ne.type==="candidate"&&Ue?Ue.push(ne):ie(ne))}}),await ce.signal(K)},J=async(q,se,ge,x)=>{if(!ge)return;let te=s.get(q);if(!x&&!te?.offerPeer&&!te?.answeringPeer)return;let be;try{be=await l({type:$l,sdp:se},q,ge)}catch{return}let V=s.get(q),K=x&&!x.isDead?x:V&&Ai(V,void 0,ge)?V.outbound.peer:V?.inbound.phase==="answering"&&V.inbound.offerId===ge?V.inbound.peer:null;K&&!K.isDead&&K.signal(be)},Se=async(q,se,ge,x)=>{if(!ge)return;if(E&&!E(q,x?"outbound":"inbound")){if(x)g(x),ss(x);else{let ae=s.get(q);ae&&Ai(ae,void 0,ge)&&Ri(ae)}return}let te=R()??await N(),be;try{be=await l({type:"answer",sdp:se},q,ge)}catch(ae){x&&(g(x),ss(x)),W(q,"answer",ae);return}if(x){if(!p(x)||x.isDead){ss(x);return}let ae=ao(s,q);if(ae.connection.phase==="connected"||ae.outbound.phase==="answered"||ae.inbound.phase==="answering"&&!ae.inbound.peer.isDead&&te>q){x.destroy();return}ae.inbound.phase==="answering"&&yu(ae,ae.inbound.peer),Ri(ae),we(ae,q,x,ge),Q(ae,q,x),x.signal(be);return}let V=s.get(q);if(!V||V.outbound.phase!=="advertising"||V.outbound.offerId!==ge||V.outbound.peer.isDead)return;let K=V.outbound.peer;we(V,q,K,ge),K.signal(be)},Le=(q,se,ge,x)=>O(q).then(te=>{!u()&&ge.connection.phase!=="connected"&&ge.inbound.phase==="idle"&&ge.outbound.phase!=="answered"&&x(te,Pt({peerId:se}))});return{handleMessage:q=>async(se,ge,x)=>{try{if(u())return;v[q]=x;let te=kw(ge);if(!te)return;let[be,V,K,ae,ce,ke]=te,Pe=R();if(!be||Pe&&be===Pe)return;let[Ue,F,w]=await Yt([o,a,N()]);if(be===w||u()||se!==Ue&&se!==F)return;D?.(be,q,x);let j=s.get(be);if(j?.connection.phase==="connected"){let H=Zd(j.connection.peer);if(H==="live"){j.connection.unhealthySince=null;return}if(H==="stale")Ta(j);else{let ie=Date.now();if(ie-(j.connection.unhealthySince??=ie)<Gw)return;Ta(j)}}if(!V&&!K&&!ae){if(E&&!E(be,"outbound")||!s.has(be)&&G(be))return;let H=ao(s,be);if(H.inbound.phase!=="idle"||H.connection.phase==="connected"||H.outbound.phase==="answered")return;if(w>=be&&!H.offerPeer){let ie=vu.get(H);ie||(ie=[],vu.set(H,ie));let ne=ie[q];if(ne!==void 0&&Date.now()-ne<1e3)return;ie[q]=Date.now(),await Le(be,w,H,x);return}by(H.relaySlots[q])&&(H.relaySlots[q]={phase:"reserved"},await De(q,be,x));return}if(V){await de(q,be,V,ce,x);return}if(ae){await J(be,ae,ce,ke);return}K&&await Se(be,K,ce,ke)}catch(te){u()||ti("signal",te)}},dialPeer:q=>{xu(q)&&N().then(se=>{if(u()||!q||q===se||E&&!E(q,"outbound")||!s.has(q)&&G(q))return;let ge=ao(s,q);if(ge.connection.phase==="connected"||ge.inbound.phase!=="idle"||ge.outbound.phase!=="idle"||!v.some(Boolean))return;let x=Date.now(),te=L.get(q);if(te&&x<te[1])return;let be=(te?.[0]??0)+1;L.set(q,[be,x+Math.min(6e4,2e3*2**(be-1))]),v.forEach((V,K)=>{V&&(se<q?ge.outbound.phase!=="answered"&&by(ge.relaySlots[K])&&(ge.relaySlots[K]={phase:"reserved"},De(K,q,V).catch(ae=>{u()||ti("signal",ae)})):Le(q,se,ge,V).catch(Qe))})}).catch(se=>{u()||ti("signal",se)})}}};var Jw=18e4,Zw=20,Ey=Ve("room left while preparing offer"),Ay=n=>{let e=new WeakMap,t=new Set,i=!1,s=l=>{let c=e.get(l);c?.phase==="leased"&&Et(c.timer),t.delete(l),e.set(l,{phase:"closed"}),l.destroy()},r=l=>{if(i||l.isDead)return!1;let c=e.get(l);if(!c)return!0;switch(c.phase){case"leased":return Et(c.timer),t.delete(l),e.set(l,{phase:"claimed"}),!0;case"claimed":return!0;case"closed":return!1;default:return vt(c)}},o=l=>{e.get(l)?.phase==="leased"&&s(l)},a=(l,c,u,d=Zw)=>{let h=async(p=!1)=>{if(i)throw Ey;let g=n(),y=bs(d);try{let m=await u(g,y);if(i)throw Ey;if(c){let f=setTimeout(()=>{e.get(g)?.phase==="leased"&&s(g)},Jw);return Ft(f),e.set(g,{phase:"leased",timer:f}),t.add(g),{peer:g,offer:m,offerId:y,claim:()=>{r(g)},reclaim:()=>o(g)}}return{peer:g,offer:m,offerId:y}}catch(m){if(g.destroy(),!p&&!i)return h(!0);throw m}};return Yt(ql(l,()=>h()))};return{checkout:a,getOffers:(l,c)=>a(l,!0,c),claimLeased:r,reclaimLeased:o,destroy:()=>{if(!i){i=!0;for(let l of Array.from(t))s(l)}}}};var jw=15e3,Qw=150,e1=5e3,Ry="icecandidate",Cy="icegatheringstatechange",t1="iceconnectionstatechange",_u="offer",n1="answer",i1=/out of range/i,s1=128,r1=8192,Qd=(n,e)=>{let{trickleIce:t,rtcConfig:i,rtcPolyfill:s,turnConfig:r}=e,o=[...i?.iceServers??o1,...r??[]],a=new(s??RTCPeerConnection)({...i,iceServers:o}),l,c,u,d=new Set,h=t!==!1,p=[],g=null,y=new WeakMap,m=(V,K)=>{let ae=y.get(V);ae||(ae=new Set,y.set(V,ae)),ae.add(K)},f={phase:"open"},S={phase:"idle"},M=0,b={phase:"unbound-idle"},R,I=[],D,E=[],v=null,_,L=null,z=n?new Promise(V=>{L=V}):void 0,N=V=>{if(L){let K=L;L=null,_=V,K(V)}},O=()=>{f.phase==="disconnected-grace"&&(Et(f.timer),f={phase:"open"})},G=()=>{f.phase!=="closed"&&(f.phase==="disconnected-grace"&&Et(f.timer),f={phase:"closed"},M+=1,S={phase:"idle"},N(),b.phase==="unbound-buffering"&&(Et(b.deadlineTimer),b.queue.length=0),b={phase:"closed"},R=void 0,I.length=0,D=void 0,E.length=0,p.length=0,d.forEach(V=>V()),c?.())},U=()=>(f.phase!=="closed"&&a.connectionState==="closed"&&G(),f.phase==="closed"),W=V=>{if(!U()){if(V.type===_u){let K=L!==null;if(N(V),K&&!R&&!a.remoteDescription)return}R?R(V):I.push(V)}},B=V=>{if(!U()){if(R){let K=R;R=ae=>{K(ae),V(ae)};return}R=V;for(let K of I.splice(0)){if(U()||!R)break;R(K)}}},Y=V=>({type:V.localDescription?.type??_u,sdp:V.localDescription?.sdp??""}),Q=()=>a.remoteDescription?.sdp?.match(/a=ice-ufrag:(\S+)/)?.[1]??null,Me=V=>{if(!a.remoteDescription)return!1;let K=(a.remoteDescription.sdp?.match(/^m=/gm)??[]).length;if(typeof V.sdpMLineIndex=="number"&&K>0&&V.sdpMLineIndex>=K)return!1;let ae=Q();return!(ae&&V.usernameFragment&&V.usernameFragment!==ae)},we=async V=>{try{return await a.addIceCandidate(V),!0}catch(K){if(K instanceof Error&&i1.test(K.message)&&typeof V.sdpMLineIndex=="number")return!1;throw K}},De=V=>{U()||(p.length>=s1&&p.shift(),p.push(V))},_e=async()=>{if(U()||!a.remoteDescription||g&&(await g,U()||!a.remoteDescription)||!p.length)return;let V=(async()=>{let K=[];try{for(;!U()&&a.remoteDescription&&p.length>0;){let ae=Q();for(let ce of p.splice(0)){if(U())return;ae&&ce.usernameFragment&&ce.usernameFragment!==ae||(!Me(ce)||!await we(ce))&&K.push(ce)}}}finally{if(!U()&&K.length>0){let ae=p.splice(0);for(let ce of[...K,...ae])De(ce)}g=null}})();g=V,await V},Be=async V=>{if(g||!Me(V)){De(V);return}await we(V)||De(V)},de=V=>{V.binaryType="arraybuffer",V.bufferedAmountLowThreshold=65535;let K=()=>{Wn("excessive pre-handler data; disconnecting peer"),V.close(),a.close(),G()};V.onmessage=ae=>{if(v!==V||b.phase==="closed")return;let ce=ae.data,ke=b.phase==="bound"?65536:17408;if(!(ce instanceof ArrayBuffer)&&!ArrayBuffer.isView(ce)||ce.byteLength>ke){K();return}switch(b.phase){case"bound":b.handler(ce);break;case"unbound-idle":{let Pe=setTimeout(K,1e4);Ft(Pe),b={phase:"unbound-buffering",queue:[ce],deadlineTimer:Pe};break}case"unbound-buffering":if(b.queue.length>=64){K();return}b.queue.push(ce);break;default:vt(b)}},V.onopen=()=>{v===V&&!U()&&l?.()},V.onclose=()=>{v===V&&G()},V.onerror=({error:ae})=>{v!==V||U()||ae?.errorDetail==="sctp-failure"&&(ae.sctpCauseCode===12||/^User-Initiated Abort\b/.test(ae.message))||u?.(Nn(ae,"data channel error"))}},J=fa(o,/^turns?:/i),Se=!J&&fa(o,/^stuns?:/i),Le=J?/\btyp relay\b/:Se?/\btyp (?:srflx|relay|prflx)\b/:/\btyp (?:host|srflx|relay|prflx)\b/,q=async V=>(await new Promise(K=>{let ae=!1,ce=null,ke=()=>{ae||(ae=!0,Et(w),Et(ce),V.removeEventListener(Cy,Ue),V.removeEventListener(Ry,F),d.delete(ke),K())},Pe=(j="")=>{if(ae)return;let H=`${V.localDescription?.sdp??""}
${j}`;Le.test(H)&&(Et(ce),ce=setTimeout(ke,Qw),Ft(ce))},Ue=()=>{V.iceGatheringState==="complete"||U()?ke():Pe()},F=j=>{let{candidate:H}=j;H?Pe(H.candidate):ke()},w=setTimeout(ke,jw);Ft(w),d.add(ke),V.addEventListener(Cy,Ue),V.addEventListener(Ry,F),Ue()}),Y(V)),se=()=>h?Y(a):q(a),ge=async V=>{let K=await se();if(!(U()||V!==void 0&&M!==V))return W(K),K};n?(v=a.createDataChannel("data"),de(v)):a.ondatachannel=({channel:V})=>{v&&v!==V&&(v.onopen=v.onclose=v.onmessage=v.onerror=null,v.close()),v=V,de(V)};let x=async()=>{if(U()||S.phase!=="idle"||a.signalingState!=="stable"){U()&&N();return}let V=++M;S={phase:"making-offer",gen:V};try{return await a.setLocalDescription(),U()||M!==V?void 0:await ge(V)}catch(K){if(M!==V)return;N(),u?.(Nn(K,"failed to create local offer"))}finally{S.phase==="making-offer"&&S.gen===V&&(S={phase:"idle"})}};a.onnegotiationneeded=()=>{x()},a.onicecandidate=({candidate:V})=>{if(!h||!V||U())return;let K=typeof V.toJSON=="function"?V.toJSON():{candidate:V.candidate,sdpMid:V.sdpMid,sdpMLineIndex:V.sdpMLineIndex,usernameFragment:V.usernameFragment};W({type:$l,sdp:JSON.stringify(K)})};let te=()=>a.connectionState==="disconnected"||a.iceConnectionState==="disconnected",be=()=>{if(f.phase==="closed")return;let V=a.connectionState,K=a.iceConnectionState;if(V==="failed"||V==="closed"||K==="failed"||K==="closed"){G();return}if(V==="connected"||V==="connecting"||K==="connected"||K==="completed"||K==="checking"){O();return}if(te()&&f.phase==="open"){let ae=setTimeout(()=>{f.phase==="disconnected-grace"&&(f={phase:"open"},te()&&G())},e1);Ft(ae),f={phase:"disconnected-grace",timer:ae}}};return a.onconnectionstatechange=be,a.addEventListener(t1,be),a.ontrack=V=>{let K=V.streams[0];K&&!U()&&(D?D(K):E.push(K))},n&&queueMicrotask(()=>{!U()&&S.phase==="idle"&&a.signalingState==="stable"&&!a.localDescription&&a.onnegotiationneeded?.(new Event("negotiationneeded"))}),{connection:a,get channel(){return v},get isDead(){return U()},getOffer:async()=>{if(n)return L!==null?z:_&&!a.remoteDescription?_:a.localDescription?.type===_u?se():_},async signal(V){if(!U()){if(V.type==="candidate"){if(V.sdp.length>r1)return;try{let K=JSON.parse(V.sdp);K&&typeof K=="object"&&await Be(K)}catch(K){u?.(Nn(K,"failed to parse remote candidate"))}return}if(!(v?.readyState==="open"&&!V.sdp?.includes("a=rtpmap")))try{let K={...V};if(V.type===_u){let ae=S.phase==="making-offer"||a.signalingState!=="stable"&&S.phase!=="applying-remote-answer";return ae&&n?void 0:(M+=1,S.phase==="making-offer"&&(S={phase:"idle"}),ae&&a.signalingState!=="stable"?await Yt([a.setLocalDescription({type:"rollback"}),a.setRemoteDescription(K)]):await a.setRemoteDescription(K),await _e(),await a.setLocalDescription(),await ge())}if(V.type===n1){S={phase:"applying-remote-answer"};try{await a.setRemoteDescription(K),await _e()}finally{S.phase==="applying-remote-answer"&&(S={phase:"idle"})}}}catch(K){U()||u?.(Nn(K,"failed to apply remote signal"))}}},sendData:V=>{if(U()||!v||v.readyState==="closing"||v.readyState==="closed")throw Ve(Ei);v.send(V)},destroy:()=>{O(),N(),v?.close(),a.connectionState!=="closed"&&a.close(),G()},setHandlers:V=>{if("connect"in V&&(l=V.connect),"close"in V&&(c=V.close),"error"in V&&(u=V.error),"data"in V&&b.phase!=="closed"){let K=V.data;if(K){let ae=[];b.phase==="unbound-buffering"&&(Et(b.deadlineTimer),ae=b.queue.splice(0)),b={phase:"bound",handler:K};for(let ce of ae){if(b.phase!=="bound")break;b.handler(ce)}}else b.phase==="unbound-buffering"&&Et(b.deadlineTimer),b={phase:"unbound-idle"}}if(V.signal&&B(V.signal),"stream"in V&&!U()&&(D=V.stream,D))for(let K of E.splice(0)){if(U()||!D)break;D(K)}},addStream:V=>{V.getTracks().forEach(K=>{let ae=a.addTrack(K,V);ae&&m(V,ae)})},removeStream:V=>{let K=y.get(V);if(K){y.delete(V),K.forEach(ce=>a.removeTrack(ce));return}let ae=V.getTracks();a.getSenders().forEach(ce=>{ce.track&&ae.includes(ce.track)&&a.removeTrack(ce)})},addTrack:(V,K)=>{let ae=a.addTrack(V,K);ae&&K&&m(K,ae)},removeTrack:(V,K)=>{let ae=a.getSenders().find(ce=>ce.track===V);ae&&(K&&y.get(K)?.delete(ae),a.removeTrack(ae))},replaceTrack:(V,K)=>{let ae=a.getSenders().find(ce=>ce.track===V);if(ae)return ae.replaceTrack(K)}}},o1=[...ql(3,(n,e)=>`stun:stun${e||""}.l.google.com:19302`),"stun:stun.cloudflare.com:3478"].map(n=>({urls:n}));var a1=64,bu="request failed",Py=n=>mn(n)&&typeof n.r=="string"?n:null,ef=n=>{let e=Py(n);return e?[e.r,Object.hasOwn(e,"m")?e.m:void 0]:null},c1=n=>{let e=Py(n);return e?[e.r,typeof e.e=="string"?e.e:void 0]:null},co=(n,e)=>e===void 0?n:{...n,metadata:e},l1=(n,e)=>n?{[Hl]:n,...e===void 0?{}:{m:e}}:e,tf=n=>{if(mn(n)&&Hl in n){let e=n[Hl];return[Zl(e)?e:void 0,Object.hasOwn(n,"m")?n.m:void 0]}return[void 0,n]},u1=n=>{if(n===void 0)return[];let e=[n].flat().filter(Boolean);if(e.length===0)throw Ve("action roles must contain at least one non-empty role name");return[...new Set(e)].sort()},h1=(n,e)=>n.length===e.length&&n.every((t,i)=>t===e[i]),Iy=n=>{let e=n.getTransport,t=R=>n.getPeerUserId?n.getPeerUserId(R):R,i=R=>n.getPeerRoles?[...n.getPeerRoles(R)]:[],s=R=>!!e(R,!1)?.isOpen,r=Object.create(null),o=new Map,a=new Map,l=new Map,{makeWireAction:c,handleData:u,clearPeer:d}=py({resolveTransport:e,getPeerIds:n.getPeerIds,canReceiveFromPeer:n.canReceiveFromPeer,onPeerError:n.onPeerError,...n.broadcastInline?{broadcastInline:n.broadcastInline}:{},...n.onUnknownType?{onUnknownType:n.onUnknownType}:{},...n.maxReceiveBytes===void 0?{}:{maxReceiveBytes:n.maxReceiveBytes}}),h=(R,I)=>R?(D,E)=>{let v=R(D,co({peerId:E,userId:t(E)},I));v&&typeof v.then=="function"&&Promise.resolve(v).catch(_=>ti("progress handler",_))}:void 0,p=(R,I={})=>{let D=R.startsWith("@_")?R:`@_${R}`,E=!!I.sendToPending,v=c(D,I),_=o.get(D);if(_)return _;let[L,z,,N]=ei("progress handler"),[O,G]=ei("internal action handler",Y=>{v.onMessage(Y?(Q,Me,we)=>{G(Q,co({peerId:Me,userId:t(Me)},we))}:null)}),[U,W]=Vl("onReceive",Y=>{v.onReceive(Y?Q=>Y(co({peerId:Q.peerId,userId:t(Q.peerId),byteLength:Q.byteLength,signal:Q.signal},Q.metadata)):null)});v.onProgress((Y,Q,Me)=>{N()&&z(Y,co({peerId:Q,userId:t(Q)},Me))});let B=es({send:(Y,Q={})=>v.send(Y,n.resolveSendTarget?n.resolveSendTarget(Q.target,E):Q.target,Q.metadata,h(Q.onProgress,Q.metadata),Q.signal),onMessage:(Y,Q)=>O(Y,Q),onReceiveProgress:(Y,Q)=>L(Y,Q),onReceive:(Y,Q)=>U(Y??W(),Q)},["onMessage","onReceive","onReceiveProgress"]);return o.set(D,B),B},g=R=>{let I=R.state;switch(I.phase){case"done":return!1;case"preparing":return R.state={phase:"done"},a.delete(R.requestId),I.controller.abort(),!0;case"active":return R.state={phase:"done"},Et(I.timer),a.delete(R.requestId),I.controller.abort(),!0;default:return vt(I)}},y=R=>R.state.phase==="done",m=(R,I)=>{if(R.state.phase!=="preparing")return!1;let D=null;return I!==void 0&&(D=setTimeout(()=>{R.state.phase==="active"&&R.reject(Rn("timeout","request timed out"))},I),Ft(D)),R.state={phase:"active",controller:R.state.controller,timer:D},!0},f=(R,I)=>{d(R);let D=l.get(R);D&&(l.delete(R),D.forEach(v=>v.abort()));let E=Rn("disconnected",An(I,Ei));for(let v of Array.from(a.values()))if(v.peerId===R)switch(v.state.phase){case"preparing":case"active":v.reject(E);break;case"done":break;default:vt(v.state)}},S=(R,I)=>{let D=c1(I),E=D?a.get(D[0]):void 0;return D&&E&&E.state.phase==="active"&&E.peerId===R?[D,E]:null},M=c("@_response",{receiveScope:(R,I)=>{let D=S(R,I);if(!D)return null;let[E,v]=D;if(v.state.phase!=="active")return null;let _=E[1]===void 0?v.getReceive():null;return[E[0],v.state.controller.signal,_?L=>_({byteLength:L.byteLength,peerId:L.peerId,userId:t(L.peerId),kind:"response",signal:L.signal,roles:i(L.peerId)}):null,L=>{v.reject(Rn("rejected",L))}]}});M.onProgress((R,I,D)=>{let E=S(I,D);E&&E[0][1]===void 0&&E[1].emitReceiveProgress(R,{peerId:I,userId:t(I)})}),M.onMessage((R,I,D)=>{let E=S(I,D);if(!E)return;let[v,_]=E;v[1]!==void 0?_.reject(Rn("rejected",v[1])):_.resolve(R)});let b=(R,I,D)=>{if(!D&&R.startsWith("@_"))throw Ve(`action namespace "${R}" is reserved for internal protocol use`);if(I&&("onMessage"in I||"onRequest"in I||"onReceive"in I||"onReceiveProgress"in I))throw Ve("makeAction config does not accept event handlers; subscribe via action.on*(fn)");let E=I?.kind??"message",v=u1(I?.roles),_=v.length>0,L=r[R];if(L){if(L.kind!==E||L.internal!==D||!h1(L.requiredRoles,v))throw Gl(R);return L.action}_&&n.registerActionAuthority?.(R,v);let z=c(R),[N,O,G,U]=ei("progress handler"),W=x=>tf(E==="request"?ef(x)?.[1]:x),B=x=>(n.resolveRequestTarget?n.resolveRequestTarget(x,!1):x)??x,Y=(x,te)=>co({peerId:x,userId:t(x),roles:i(x)},te),Q=(x,te)=>({...Y(x.peerId,te),byteLength:x.byteLength,signal:x.signal,kind:E}),Me=()=>{if(!De()&&!_){z.onReceive(null);return}z.onReceive(x=>{let[te,be]=W(x.metadata);if(!_){let ae=De();return ae?ae(Q(x,be)):!0}if(!n.authorizePeerAction)return!1;let V=n.authorizePeerAction(x.peerId,v,te),K=ae=>{if(!ae)return!1;let ce=De();return ce?ce(Q(x,be)):!0};return typeof V=="boolean"?K(V):V.then(K,()=>!1)})},[we,De,_e]=Vl("onReceive",()=>Me());Me(),z.onProgress((x,te,be)=>{if(U()){let[,V]=W(be);O(x,co({peerId:te,userId:t(te)},V))}});let Be=async x=>{if(!_)return x;if(!n.getLocalActionCert)throw Ve(`${ts} for action "${R}": requires [${v.join(", ")}]`);let te=await n.getLocalActionCert(v,R);return l1(te,x)};if(E==="message"){let x=(ae,ce,ke)=>{if(_&&(!n.authorizePeerAction||n.authorizePeerAction(ce,v)!==!0))return;let[,Pe]=tf(ke);be(ae,Y(ce,Pe))},[te,be,V]=ei("action handler",ae=>z.onMessage(ae?x:null)),K=es({send:async(ae,ce={})=>{Ma(ce.signal);let ke=_?await Be(ce.metadata):ce.metadata;await z.send(ae,n.resolveSendTarget?n.resolveSendTarget(ce.target,!1):ce.target,ke,h(ce.onProgress,ce.metadata),ce.signal)},onMessage:(ae,ce)=>te(ae,ce),onReceive:(ae,ce)=>we(ae,ce),onReceiveProgress:(ae,ce)=>N(ae,ce)},["onMessage","onReceive","onReceiveProgress"]);return r[R]={kind:E,requiredRoles:v,action:K,internal:D,clear:()=>{V(),_e(),G()}},K}z.onReject((x,te,be)=>{let V=ef(te);V&&M.send(null,x,{r:V[0],e:be}).catch(Qe)});let de=(x,te,be)=>{let V=ef(be);if(!V)return;let K=V[0],ae=l.get(te);if((ae?.size??0)>=a1){M.send(null,te,{r:K,e:"too many concurrent requests"}).catch(Qe);return}let ce=new AbortController;ae||(ae=new Set,l.set(te,ae)),ae.add(ce),(async()=>{if(_&&(!n.authorizePeerAction||await n.authorizePeerAction(te,v)!==!0))throw Ve(`${ts} for request`);let Pe=Se();if(!Pe)throw Ve("no active request handler");let[,Ue]=tf(V[1]),F=await Pe(x,{...Y(te,Ue),signal:ce.signal});if(F===void 0)throw Ve("request handler returned undefined");return F})().then(Pe=>ce.signal.aborted?void 0:M.send(Pe,te,{r:K},void 0,ce.signal),Pe=>ce.signal.aborted?void 0:M.send(null,te,{r:K,e:An(Pe,bu).slice(0,512)},void 0,ce.signal)).catch(Qe).finally(()=>{let Pe=l.get(te);Pe?.delete(ce),Pe&&!Pe.size&&l.delete(te),ce.abort()})},[J,Se,Le]=Vl("onRequest",x=>z.onMessage(x?de:null)),q=async(x,te,be,V)=>{let{metadata:K,onProgress:ae,signal:ce,timeoutMs:ke}=V;if(Ma(ce),!s(te))throw Rn("disconnected",ha(be));let Pe=crypto.randomUUID(),Ue=new AbortController,{promise:F,resolve:w,reject:j}=Promise.withResolvers();F.catch(Qe);let H={requestId:Pe,peerId:te,state:{phase:"preparing",controller:Ue},getReceive:De,emitReceiveProgress:O,resolve:ne=>{g(H)&&w(ne)},reject:ne=>{g(H)&&j(ne)}};if(a.set(Pe,H),ce){let ne=()=>{H.reject(Rn("aborted",la))};ce.aborted?ne():ce.addEventListener("abort",ne,{once:!0,signal:Ue.signal})}if(y(H))return await F;let ie=K;if(_){try{ie=await Be(K)}catch(ne){return H.reject(Nn(ne,bu)),await F}if(y(H))return await F;if(!s(te))return H.reject(Rn("disconnected",ha(be))),await F}if(!m(H,ke))return await F;try{let ne=ce?AbortSignal.any([Ue.signal,ce]):Ue.signal;return z.send(x,te,ie===void 0?{r:Pe}:{r:Pe,m:ie},h(ae,K),ne).catch(P=>{H.reject(Nn(P,bu))}),await F}finally{H.reject(Rn("aborted",la))}},ge=es({request:(x,te)=>{let{target:be,...V}=te;return q(x,B(be),be,V)},requestMany:async(x,te)=>{let{targets:be,onResult:V,...K}=te;return Ma(K.signal),Yt(be.map(async ae=>{let ce=B(ae),ke={peerId:ce,userId:t(ce)||ae},Pe;try{Pe={...ke,status:"fulfilled",value:await q(x,ce,ae,K)}}catch(Ue){let F=Nn(Ue,bu);if(F.kind==="aborted"||!F.kind)throw F;Pe=F.kind==="timeout"||F.kind==="disconnected"?{...ke,status:F.kind}:{...ke,status:"rejected",error:F}}return V?.(Pe),Pe}))},onRequest:(x,te)=>J(x,te),onReceive:(x,te)=>we(x,te),onReceiveProgress:(x,te)=>N(x,te)},["onRequest","onReceive","onReceiveProgress"]);return r[R]={kind:E,requiredRoles:v,action:ge,internal:D,clear:()=>{Le(),_e(),G()}},ge};return{makeAction:((R,I)=>b(R,I,!1)),makeInternalAction:p,makeInternalRequestAction:R=>{let I=R.startsWith("@_")?R:`@_${R}`;return b(I,{kind:"request"},!0)},handleData:u,clearPeer:f,clearListeners:()=>{dg(r).forEach(R=>{R.internal||R.clear()})}}};var rr=Ve("peer identity verification failed"),Su=Ve("peer disconnected during handshake"),Dy=1e4,d1=16,wu=`__${Qn}_id`,f1=Tn("id-hs",2),Ly=n=>{if(!n||typeof n!="string")return[];let e=n.matchAll(/^a=fingerprint:([^\r\n]+)$/gm),t=new Set;for(let i of e){let s=i[1]?.trim().toLowerCase();s&&t.add(s)}return[...t].sort()},p1=async(n,e,t,i,s=[])=>{if(!n||typeof n!="object")throw rr;let r=n;if(r[wu]!==e||typeof r.n!="string"||r.n.length<16||!Array.isArray(r.dtls)||!En(r.uid)||typeof r.pk!="string"||typeof r.uk!="string"||e===2&&(typeof r.ps!="string"||typeof r.us!="string"))throw rr;let o=r.dtls.filter(d=>typeof d=="string");if(i.length>0&&i.join(",")!==o.join(",")||s.length>0&&o.length===0)throw Ve("DTLS fingerprint mismatch");let a=va(r.pk),l=va(r.uk);if(!a||!l)throw rr;let[c,u]=await Yt([zg(t,a),Ad(r.uid,l)]);if(!c||!u)throw rr;return[r.n,o,r.uid,a,l,typeof r.ps=="string"?r.ps:void 0,typeof r.us=="string"?r.us:void 0]},Uy=async(n,e,t,i,s)=>{let[r,o]=await Yt([ro(fi(e),n,i),ro(fi(t),n,s)]);if(!r||!o)throw rr},Ny=n=>{let{endpointIdentityP:e,appId:t,roomId:i,getUserIdentity:s,onVerified:r}=n,o=async(c,u)=>{let d=await e,[h,p]=await Yt([d.sign(c),u.sign(c)]);return{ps:Un(h),us:Un(new Uint8Array(p))}},a=(c,u,d,h,p,g,y,m,f)=>Ht(Pt([f1,t,c,u,d,h,p,g,y,m,f]));return{run:async(c,u,d,h,p)=>{let[g,y,m]=await Yt([i,s(),e]),f=m.peerId,S=p??n.getPeerHandle?.(c),M=Ly(S?.connection?.localDescription?.sdp),b=Ly(S?.connection?.remoteDescription?.sdp);if(S?.connection&&(!M.length||!b.length))throw Ve("DTLS fingerprint missing");let R=(Q,Me,we)=>u({[wu]:Q,n:Me,dtls:M,uid:y.userId,pk:io(m.signPubJwk),uk:io(y.signPubJwk),...we}),I=(Q,Me)=>p1(Q,Me,c,b,M),D=Q=>b.length>0?b:Q,E=(Q,Me,we)=>({userId:Q,peerPubKey:Me,userPubKey:we});if(h){let Q=crypto.randomUUID();await R(1,Q);let{data:Me}=await d(),[we,De,_e,Be,de,J,Se]=await I(Me,2),Le=a(g,f,c,Q,we,M,D(De),y.userId,_e);await Uy(Le,J,Se,Be,de);let q=await o(Le,y),se=()=>u({[wu]:3,...q}),ge=E(_e,Be,de);try{r?.(c,ge,S)}catch(x){throw x===qn&&await se(),x}return await se(),ge}let{data:v}=await d(),[_,L,z,N,O]=await I(v,1),G=crypto.randomUUID(),U=a(g,c,f,_,G,D(L),M,z,y.userId);await R(2,G,await o(U,y));let{data:W}=await d();if(!W||typeof W!="object")throw rr;let B=W;if(B[wu]!==3||typeof B.ps!="string"||typeof B.us!="string")throw rr;await Uy(U,B.ps,B.us,N,O);let Y=E(z,N,O);return r?.(c,Y,S),Y}}},Fy=(n,e)=>{n.messages.length=0;for(let[,t]of n.waiters.splice(0))t(e)},Mu=n=>{"timer"in n&&Et(n.timer)},By=n=>{let{selfIdP:e,onPeerHandshake:t,onHandshakeError:i,deferResponderReady:s,sendHandshakeData:r,sendHandshakeReady:o,onLocalHandshakePassed:a,acquireAdmissionSlot:l,beforeSendHandshakeReady:c,onActivate:u,onFailure:d}=n,h=new Map,p=(S,M)=>{let b=h.get(S);if(!(!b||b.phase==="active"||M&&b.peer!==M))return b},g=(S,M)=>{Mu(M),h.set(S,{phase:"active",peer:M.peer}),u(S,M.peer)},y=(S,M,b)=>{let R=h.get(S);!R||R.peer!==M||(Mu(R),i?.(S,b),d(S,M,b))},m=(S,M,b,R)=>{if(!l(S,M))return;let I=p(S,M);if(!I)return;let D=R||I.phase==="awaiting-remote-ready"||"remoteReady"in I&&I.remoteReady;h.set(S,{phase:"preparing-ready",peer:M,timer:b,remoteReady:D});let E=_=>{let L=h.get(S);if(!L||L.phase!=="preparing-ready"||L.peer!==M)return;let z=L.remoteReady;z?(Mu(L),h.set(S,{phase:"active",peer:M})):h.set(S,{phase:"awaiting-peer-ready",peer:M,timer:L.timer}),o(_||"",S).catch(N=>y(S,M,Ve(`handshake ready send failed: ${An(N,"send failed")}`))),z&&u(S,M)},v;try{v=c(S,M)}catch{v=void 0}if(v){v.then(E,()=>E());return}E()},f=(S,M)=>{let b=h.get(S);b&&(Mu(b),"queue"in b&&Fy(b.queue,M),h.delete(S))};return{addPeer:(S,M)=>{h.has(S)&&f(S,Su),h.set(S,{phase:"added",peer:M,queue:{messages:[],waiters:[]},remoteReady:!1})},clearPeer:f,canReceiveFromPeer:(S,M)=>{let b=h.get(S);return!!(b&&(b.phase==="active"||M))},start:(S,M)=>{let b=h.get(S);if(!b||b.phase!=="added"||b.peer!==M)return;let R=setTimeout(()=>y(S,M,Ve(`handshake timed out after ${Dy}ms`)),Dy);Ft(R),h.set(S,{phase:"running-steps",peer:M,timer:R,role:"resolving",queue:b.queue,remoteReady:b.remoteReady});let I=async(E,v)=>{if(h.get(S)?.peer!==M)throw Su;await r(E,S,v)},D=()=>new Promise((E,v)=>{let _=h.get(S);if(!_||_.peer!==M||_.phase!=="running-steps"){v(Su);return}let L=_.queue.messages.shift();if(L){E(L);return}_.queue.waiters.push([E,v])});e.then(E=>{let v=E<S,_=h.get(S);return _?.phase==="running-steps"&&_.peer===M&&h.set(S,{..._,role:v?"initiator":"responder"}),t(S,I,D,v,M)}).then(()=>{let E=h.get(S);if(!E||E.phase!=="running-steps"||E.peer!==M||(Fy(E.queue,Su),!a(S,M)))return;let v=h.get(S);if(!(!v||v.phase!=="running-steps"||v.peer!==M)){if(s&&v.role==="responder"&&!v.remoteReady){h.set(S,{phase:"awaiting-remote-ready",peer:M,timer:v.timer});return}m(S,M,v.timer,v.remoteReady)}}).catch(E=>y(S,M,Nn(E,"handshake failed")))},receiveData:(S,M,b)=>{let R=h.get(M);if(!R||!("queue"in R))return;let I=b===void 0?{data:S}:{data:S,metadata:b},D=R.queue.waiters.shift();if(D){D[0](I);return}if(R.queue.messages.length>=d1){y(M,R.peer,Ve("too many pending handshake messages"));return}R.queue.messages.push(I)},receiveReady:S=>{let M=h.get(S);if(!(!M||M.phase==="active"))switch(M.phase){case"added":case"running-steps":case"preparing-ready":h.set(S,{...M,remoteReady:!0});return;case"awaiting-remote-ready":m(S,M.peer,M.timer,!0);return;case"awaiting-peer-ready":g(S,M);return;default:vt(M)}},getPeer:S=>h.get(S)?.peer}};var Oy=n=>n?.phase==="waiting"||n?.phase==="active",m1=n=>{if(!mn(n)||typeof n.k!="string")return null;let e=n.t,t=Object.hasOwn(n,"m");return{key:n.k,streamId:typeof n.s=="string"?n.s:void 0,expectedTrackCount:typeof e=="number"&&Number.isInteger(e)&&e>=0?e:void 0,hasMetadata:t,metadata:t?n.m:void 0}},ws=n=>n?.getTracks?.()??[],ky=n=>typeof n.id=="string"?n.id:void 0,nf=(n,e)=>n!==void 0&&n>0&&e.length<n,Aa=(n,e,t,i)=>{typeof n.addEventListener=="function"&&typeof n.removeEventListener=="function"&&(n.addEventListener(e,t),i.push(()=>{n.removeEventListener?.(e,t)}))},zy=()=>{let n=new WeakMap;return e=>{let t=n.get(e);return t||(t=crypto.randomUUID(),n.set(e,t)),t}},g1=()=>{let n=new Map,e=new Map,t=new WeakMap;return{getStreamKey:zy(),rememberRemoteStream:(i,s,r)=>{let o=t.get(s);o!==void 0&&n.get(o)===s&&n.delete(o),t.set(s,i),n.set(i,s),r&&e.set(r,s)},getRemoteStream:(i,s)=>n.get(i)??(s?e.get(s):void 0),hasRemoteMedia:()=>n.size>0,clearRemote:()=>{n.clear(),e.clear()}}},y1=(n,e)=>{for(let[t,i]of n.streams)if(i.phase==="waiting"&&(!e||t.id===e))return t},v1=n=>{let e=0;for(let t of n.streams.values())t.phase==="waiting"&&e++;return e},Vy=({iterate:n,isActive:e,preparePeer:t,getPeerUserId:i,onPeerError:s,onPeerMediaPinChange:r})=>{let o=new Map,a=new Map,[l,c,u]=ei("peer stream handler"),d=zy(),h=new WeakMap,p=new WeakMap,g=new WeakMap,y=0,m=U=>{let W=o.get(U);return W||(W={identityCache:g1(),metaQueue:[],streams:new Map},o.set(U,W)),W},f=U=>{let W=a.get(U);return W||(W={streams:new Map},a.set(U,W)),W},S=U=>{let W=o.get(U);if(!W)return!1;for(let B of W.streams.values())if(B.phase==="active")return!0;return!1},M=U=>!!a.get(U)?.streams.size,b=U=>{r?.(U,S(U)||M(U))},R=async(U,W)=>{let B=W??(t?await t(U):void 0);if(!B)throw Jr;return B},I=U=>{let W=U,B=new Set;for(;!B.has(W);){let Y=g.get(W);if(!Y)break;B.add(W),W=Y}return W},D=U=>{let W=ws(U),B=p.get(U);if(B)for(let Y of W)B.has(Y)||g.delete(Y);return p.set(U,new Set(W)),W.map(I)},E=(U,W)=>{if("active"in U&&U.active===!1)return!1;let B=U.getTracks?.();return B?W&&B.length===0?!1:B.length===0||!B.every(Y=>Y?.readyState==="ended"):!0},v=(U,W,B,Y)=>{W.streams.get(B)===Y&&(Y.cleanup(),W.streams.set(B,{phase:"inactive",key:Y.key}),b(U))},_=U=>{for(let[W,B]of Array.from(U.streams.entries()))switch(B.phase){case"waiting":B.cleanup(),U.streams.delete(W);break;case"active":B.cleanup(),U.streams.set(W,{phase:"inactive",key:B.key});break;case"inactive":break;default:vt(B)}},L=(U,W,B)=>{let Y=i?i(U):U;return W&&B!==void 0?{peerId:U,userId:Y,metadata:B}:{peerId:U,userId:Y}},z=(U,W)=>{if(!U.metaQueue.length)return null;let B=ky(W),Y=B?U.metaQueue.findIndex(Me=>!Me.streamId||Me.streamId===B):0;if(Y<0)return null;let Q=U.metaQueue[Y];return nf(Q.expectedTrackCount,ws(W))?null:(U.metaQueue.splice(Y,1),Q)},N=(U,W)=>{if(!e(U))return!1;let B=o.get(U);if(!B)return!1;let Y=z(B,W);return Y?(G(U,B,Y.key,W,Y.hasMetadata,Y.metadata),!0):!1},O=(U,W,B)=>{let Y=W.streams.get(B);if(Oy(Y)||v1(W)>=64)return;let Q=[];Aa(B,"addtrack",()=>{N(U,B)},Q),W.streams.set(B,{phase:"waiting",cleanup:()=>{for(;Q.length>0;)Q.pop()()}})},G=(U,W,B,Y,Q,Me)=>{if(!e(U))return;W.identityCache.rememberRemoteStream(B,Y,ky(Y));let we=W.streams.get(Y);Oy(we)&&we.cleanup();let De=ws(Y),_e=!!(we?.phase==="active"&&we.hadTracks||De.length>0);if(!E(Y,_e)){W.streams.set(Y,{phase:"inactive",key:B}),we?.phase==="active"&&b(U);return}let Be=Q&&Me!==void 0?`m:${Pt(Me)}`:"",de=we?.phase==="active"?we.emittedSig:void 0,J=[],Se=new Set,q={phase:"active",key:B,hasMetadata:Q,metadata:Me,emittedSig:Be,hadTracks:_e,cleanup:()=>{for(;J.length>0;)J.pop()()}},se=()=>{E(Y,_e)||v(U,W,Y,q)},ge=te=>{!te||Se.has(te)||(Se.add(te),_e||(_e=!0,W.streams.get(Y)===q&&(q={...q,hadTracks:!0},W.streams.set(Y,q))),Aa(te,"ended",se,J))},x=()=>{if(W.streams.get(Y)===q){for(let te of ws(Y))ge(te);N(U,Y)||se()}};Aa(Y,"removetrack",se,J),Aa(Y,"inactive",se,J),Aa(Y,"addtrack",x,J);for(let te of De)ge(te);q={...q,hadTracks:_e},W.streams.set(Y,q),b(U),de!==Be&&c(Y,L(U,Q,Me))};return{addStream:async(U,W,B)=>{let Y=d(U),Q=Object.hasOwn(W,"metadata")?(h.set(U,W.metadata),W.metadata):h.get(U),Me=D(U);await Yt(n(W.target,async(we,De)=>{let _e=++y,Be=f(we),de=Be.streams.get(U);Be.streams.set(U,de?.phase==="synced"?{phase:"synced",syncGen:_e,appliedTracks:de.appliedTracks}:{phase:"syncing-initial",syncGen:_e}),b(we);let J=()=>{let ge=a.get(we),x=ge?.streams.get(U);x?.syncGen===_e&&x.phase==="syncing-initial"&&(ge.streams.delete(U),ge.streams.size||a.delete(we),b(we))},Se;try{Se=await R(we,De)}catch(ge){throw J(),ge}if(a.get(we)?.streams.get(U)?.syncGen!==_e)return;try{await B({k:Y,s:U.id,...Me.length>0?{t:Me.length}:{},...Q===void 0?{}:{m:Q}},{target:we})}catch(ge){throw J(),ge}let Le=a.get(we)?.streams.get(U);if(!Le||Le.syncGen!==_e)return;let q=ws(U),se=q.map(I);switch(Le.phase){case"syncing-initial":a.get(we)?.streams.set(U,{phase:"synced",syncGen:_e,appliedTracks:new Set(se)}),se.length!==q.length||se.some((ge,x)=>ge!==q[x])?se.forEach(ge=>Se.addTrack(ge,U)):Se.addStream(U);return;case"synced":{let ge=new Set(se);for(let x of Le.appliedTracks.difference(ge))Se.removeTrack(x,U),Le.appliedTracks.delete(x);for(let x of ge.difference(Le.appliedTracks))Se.addTrack(x,U),Le.appliedTracks.add(x);return}default:vt(Le)}}))},removeStream:(U,W)=>{W||(h.delete(U),p.delete(U)),n(W,(B,Y)=>{let Q=a.get(B),Me=Q?.streams.get(U);if(Q&&(Q.streams.delete(U),Q.streams.size||a.delete(B)),b(B),!(!Y||Me?.phase==="syncing-initial")&&(Y.removeStream(U),Me?.phase==="synced"))for(let we of Me.appliedTracks.difference(new Set(ws(U))))Y.removeTrack(we,U)})},replaceTrack:async(U,W,B)=>{g.set(U,W),g.delete(W),await Yt(n(B,async(Y,Q)=>{let Me=a.get(Y),we=!1;if(Me)for(let[De,_e]of Me.streams.entries())_e.phase==="synced"&&_e.appliedTracks.has(U)?(_e.appliedTracks.delete(U),_e.appliedTracks.add(W),we=!0):_e.phase==="syncing-initial"&&ws(De).some(Be=>Be===U||I(Be)===W)&&(we=!0);!we&&!Q||await(await R(Y,Q)).replaceTrack(U,W)}))},receiveStreamMeta:(U,W)=>{if(!e(W))return;let B=m1(U);if(!B)return;let Y=m(W),Q=y1(Y,B.streamId),Me=Q??Y.identityCache.getRemoteStream(B.key,B.streamId),we=ws(Me);if(Me&&(Q!==void 0||we.length>0)&&!nf(B.expectedTrackCount,we)){let _e=Y.metaQueue.findIndex(Be=>Be.key===B.key);_e>=0&&Y.metaQueue.splice(_e,1),G(W,Y,B.key,Me,B.hasMetadata,B.metadata);return}Me&&nf(B.expectedTrackCount,we)&&O(W,Y,Me);let De=Y.metaQueue.findIndex(_e=>_e.key===B.key);if(De>=0){Y.metaQueue[De]=B;return}if(Y.metaQueue.length>=64){Wn("too many pending stream metadata messages"),s(W,Ve("too many pending media metadata messages"));return}Y.metaQueue.push(B)},receiveRemoteStream:(U,W)=>{if(!e(U))return;let B=m(U),Y=z(B,W);if(Y){G(U,B,Y.key,W,Y.hasMetadata,Y.metadata);return}O(U,B,W)},clearPeer:U=>{let W=o.get(U);W&&(_(W),o.delete(U)),a.delete(U),r?.(U,!1)},clearListeners:()=>{u();for(let[U,W]of o)_(W),b(U)},onPeerStream:(U,W)=>l(U,W,()=>{let B=[];for(let[Y,Q]of o){if(!e(Y)){_(Q),b(Y);continue}for(let[Me,we]of Array.from(Q.streams.entries()))if(we.phase==="active"){if(!E(Me,we.hadTracks)){v(Y,Q,Me,we);continue}B.push([Me,L(Y,we.hasMetadata,we.metadata)])}}return B})}};var x1=16384,Ru=65536;var sf=65536,Hy=40,_1=60,b1=120,Ra=1024,S1=16,M1=184320,w1=61440,T1=400,Gy=5e3,E1=8,or=32,A1=new Set(["v","k","appId","roomId","ns","hlc","peerId","userId","pub","val","del","cert","sig"]),Yy=(n,e)=>Kg("state",[n.v,n.k,n.appId,n.roomId,n.ns,n.hlc,n.peerId,n.userId,n.pub,n.del===!0?null:e??jg(n.val),n.del===!0?1:0,n.cert?.sig??""]),Wy=(n,e=Number.POSITIVE_INFINITY)=>{if(!mn(n)||Yl(n).some(i=>!A1.has(i))||n.v!==1||n.k!=="s"&&n.k!=="u"||!En(n.appId)||!En(n.roomId)||!En(n.ns)||n.ns.length>256||!Ld(n.hlc)||!xu(n.peerId)||!au(n.userId)||typeof n.pub!="string"||!va(n.pub)||!pd(n.sig)||n.cert!==void 0&&!Zl(n.cert))return null;if(n.del!==void 0)return n.del===!0&&n.k==="u"&&n.val===void 0?{rec:n,bytes:or,canonVal:void 0}:null;if(!("val"in n)||n.val===void 0)return null;let t=ir(n.val,e);return Array.isArray(t)?{rec:n,bytes:t[1],canonVal:t[0]}:null},R1=async(n,e,t,i)=>{let s=typeof t.hlc=="number"?[t.hlc,0]:t.hlc??[Date.now(),0],r={v:1,appId:t.appId,roomId:t.roomId,ns:t.ns,hlc:s,peerId:t.peerId,userId:t.userId,pub:io(e),...t.cert?{cert:t.cert}:{}},o=t.del===!0?{...r,k:"u",del:!0}:{...r,k:t.kind??"s",val:t.val},a=await Jg(n,Yy(o,i));return{...o,sig:a}},Tu=(n,e)=>_a(n.hlc,e.hlc)||mi(n.userId,e.userId)||mi(n.peerId,e.peerId)||mi(n.sig,e.sig),C1=(n,e)=>_a(n,e)>=0?n:e,Eu=(n,e)=>({v:n.v,k:n.k,ns:n.ns,hlc:n.hlc,peerId:n.peerId,userId:n.userId,...e?{pub:n.pub}:{},...n.del===!0?{del:!0}:{val:n.val},...n.cert!==void 0?{cert:n.cert}:{},sig:n.sig}),rf=(n,e,t,i)=>{if(!mn(n)||"appId"in n||"roomId"in n)return null;let s=n.userId,r=n.pub===void 0&&En(s)?i?.[s]:n.pub;return{...n,appId:e,roomId:t,pub:r}},qy=(n,e,t,i,s,r,o,a)=>{if(!En(n)||n.length>256)throw Ve(`${o} requires a non-empty namespace string`);let l=ir(e===void 0?null:e);if(!Array.isArray(l))throw Ve(`state "${n}" initialValue must be valid JSON`);let c=Ln(l[0]);if(t!==void 0&&(!pi(t)||t>Ru))throw Ve(`state "${n}" maxBytes must be a positive integer <= ${Ru}`);if(i!==void 0&&!s)throw ua(a);let u=null;if(s)if(i===void 0)u=r?["admin"]:null;else{let d=[i].flat();if(!d.includes("*")){let h=d.filter(Boolean);if(!h.length)throw Ve(`${a} roles must not be empty; use "*" for open`);u=h}}return[c,t??x1,u]},rs=(n,e)=>{let t=n.entries.get(e);return t&&!t.rec.del?t:void 0},Xy=n=>Ht(Pt(n)).byteLength+120,of=n=>n.sig.slice(0,8),Au=n=>Ve(`state "${n}" exceeds user quota`),$y=({appId:n,getRoomId:e,getSelfId:t,getLocalUserId:i,ensureReady:s,hasRolesPlugin:r,getRolesProvider:o,getScaleProvider:a,isPeerActive:l,isPeerPendingHandshake:c,isDirectPeer:u,getDirectPeerIds:d,isUserOnline:h,getKnownPeerUserId:p,isPeerBanned:g,getPeerRoles:y,makeInternalAction:m,onInvalidRecord:f})=>{let S=new Map,M=ey(_1,b1,512),[b]=pa(512,96),[R]=pa(512,96),I=new Map,D=new Map,E=rn(128),v=new Map,_=new Set,L=new Map,z=Qg(),N=!1,O=()=>N,G=T=>l(T)||!!c?.(T),U=T=>v.get(T)??0,W=T=>{if(!T)return;let pe=U(T)+1;if(!v.has(T)&&v.size>=4096){for(let ue of v.keys())if(!_.has(ue)&&!h(ue)){v.delete(ue);break}}v.set(T,pe)},B=(T,pe)=>{O()||!T||(pe?_.has(T)||(_.add(T),W(T)):_.delete(T)&&W(T))},Y=(T,pe)=>{T.optimistic=pe,T.snapshot=null},Q=T=>{T.optimistic!==null&&(T.optimistic=null,T.snapshot=null)},Me=(T,pe)=>{let{promise:ue,resolve:Ae,reject:Re}=Promise.withResolvers();return T.ops.push({...pe,promise:ue,resolve:Ae,reject:Re}),fe(T),ue},we=()=>!!a?.(),De=(T,pe)=>{let ue=L.get(T);ue&&(L.delete(T),ue.resolve(pe))},_e=T=>{if(!c?.(T))return l(T)?null:!1;let pe=L.get(T);if(!pe){let{promise:ue,resolve:Ae}=Promise.withResolvers();pe={promise:ue,resolve:Ae,count:0},L.set(T,pe)}return pe.count>=8?!1:(pe.count++,pe.promise)},Be=async(T,pe)=>{if(pe&&!await pe)return null;let ue;try{({roomId:ue}=await s())}catch{return null}return O()||!l(T)||g(T)?null:ue},de=(T,pe,ue)=>{let Ae=0,Re=ue;for(let He of S.values()){if(He.kind!=="u"||He===pe)continue;if(He.optimistic&&T===i()){Ae++,Re+=He.optimistic.bytes;continue}let qe=T?He.entries.get(T):void 0;qe&&(Ae++,Re+=qe.bytes)}return Ae<32&&Re<=sf},J=(T,pe,ue,Ae,Re)=>({prev:T,peerId:pe,userId:ue,roles:[...Ae],timestamp:Re}),Se=(T,pe,ue)=>J(pe,T.peerId,T.userId,ue,T.hlc[0]),Le=(T,pe,ue,Ae,Re=T.hlc[0],He=h(T.userId))=>{let qe=i();return{...J(pe,T.peerId,T.userId,ue,Re),self:!!(qe&&T.userId===qe),online:He,removed:Ae}},q=(T,pe)=>{if(g(T.userId))return!1;if(!pe)return!0;let ue=o();if(!ue)return!1;let Ae=ue.getPeerRoles(T.userId);return T.cert?pe.some(Re=>T.cert.roles.includes(Re)&&Ae.includes(Re)):pe.some(Re=>Ae.includes(Re))},se=(T,pe,ue,Ae,Re)=>{T.entries.delete(pe),T.snapshot=null,T.kind==="s"?T.emit(T.initialValue,J(ue.value,t(),ue.rec.userId,Re,Ae)):ue.rec.del||T.emit(void 0,Le(ue.rec,ue.value,Re,!0,Ae,!1))},ge=m?m("state",{receiveWhilePending:!0,maxPayloadBytes:262144}):null,x=(T,pe)=>{ge&&ge.send(T,pe===void 0?void 0:{target:pe}).catch(Qe)},te=T=>{x({t:"rec",r:Eu(T,!0)})},be=async({rec:T,bytes:pe,canonVal:ue},Ae,Re)=>{let He=e();if(T.appId!==n||T.roomId!==He||T.cert&&T.cert.subUserId!==T.userId)return"invalid";let qe=await so(T.pub);if(!qe||qe.userId!==T.userId||!await Zg(T.pub,Yy(T,ue),T.sig))return"invalid";let Je=Date.now(),$e=S.get(`${T.k}:${T.ns}`)?.entries.get(T.k==="s"?"":T.userId)?.rec.hlc[0]??0,Ke=Math.min(Je+Dd,Math.max(Je+xa,T.cert?T.cert.iat+xa:0,$e));if(T.hlc[0]>Ke||T.cert&&T.hlc[0]<T.cert.iat||g(T.userId))return"drop";let Ye=o();if(Ye){let it=await Ye.verifyStateRecordRoles(T,Ae,Re);return it.valid?(z.observe(T.hlc[0]),{rec:T,roles:it.roles,bytes:pe}):"drop"}return Ae&&Ae.length>0?"drop":(z.observe(T.hlc[0]),{rec:T,roles:[],bytes:pe})},V=(T,pe,ue,Ae)=>{if(Ae>T.maxBytes)return;let Re=Date.now(),He=E.get(pe.userId);if(!He)He=new Map,E.set(pe.userId,He);else if(!He.has(T.namespace)&&He.size>=32)return;let qe=He.get(T.namespace);if(qe&&Re-qe.seenAt<Gy&&Tu(pe,qe.rec)<=0)return;let Je=Ae;for(let[$e,Ke]of He)$e!==T.namespace&&(Je+=Ke.bytes);Je>sf||He.set(T.namespace,{slot:T,rec:pe,roles:[...ue],bytes:Ae,seenAt:Re})},K=(T,pe,ue,Ae,Re=!1,He=!1,qe=!1)=>{if(O())return null;let Je=T.kind==="s"?"":pe.userId;if(T.kind==="u"&&!h(Je))return He&&V(T,pe,ue,Ae),null;let $e=T.entries.get(Je);if($e&&Tu(pe,$e.rec)<=0)return null;let Ke=$e&&!$e.rec.del?$e:void 0,Ye=Ke?Ke.value:T.initialValue,it=T.kind==="s"||i()!==""&&pe.userId===i(),Ge=!Re&&it&&T.optimistic!==null&&(T.ops.length>0||T.flushState.phase==="stepping"&&_a(pe.hlc,T.flushState.signingHlc??[T.optimistic.timestamp,0])<=0)&&pe.hlc[0]<=Date.now()+1e4;if(pe.del){if(T.kind!=="u"||!de(Je,T,Ae))return null;let C={rec:pe,value:T.initialValue,prev:Ye,roles:[...ue],bytes:Ae};return T.entries.set(Je,C),Ge?(T.optimistic.prev=T.initialValue,C):(!Re&&it&&Q(T),T.snapshot=null,!qe&&Ke&&T.emit(void 0,Le(pe,Ye,ue,!0)),C)}if(Ae>T.maxBytes||T.kind==="u"&&!de(Je,T,Ae))return null;let bt=pe.val,yt={rec:pe,value:bt,prev:Ye,roles:[...ue],bytes:Ae};if(T.kind==="s"){let C=!Re&&T.optimistic!==null&&!Ge?T.optimistic.value:Ye,Z=Se(pe,Ye,ue);if(!Re&&T.validate){let me=!1;try{me=T.validate(bt,Z)}catch{me=!1}if(!me)return null}return T.entries.set(Je,yt),Ge?(T.optimistic.prev=bt,yt):(Re||Q(T),T.snapshot=null,qe||T.emit(bt,C===Ye?Z:Se(pe,C,ue)),yt)}let gt=!Re&&it&&T.optimistic!==null&&!Ge?T.optimistic.value:Ye,_t=Le(pe,Ye,ue,!1);if(!Re&&T.validate){let C=!1;try{C=T.validate(bt,_t)}catch{C=!1}if(!C)return null}return T.entries.set(Je,yt),Ge?(T.optimistic.prev=bt,yt):(!Re&&it&&Q(T),T.snapshot=null,qe||T.emit(bt,gt===Ye?_t:Le(pe,gt,ue,!1)),yt)},ae=T=>({startedOnline:h(T),startEpoch:U(T)}),ce=async(T,pe,ue=!1,Ae)=>{if(O())return null;let Re=Wy(T,Ru);if(!Re)return f?.(pe),null;if(g(Re.rec.userId))return null;let He=S.get(`${Re.rec.k}:${Re.rec.ns}`);if(!He||!Re.rec.del&&Re.bytes>He.maxBytes)return null;let qe=He.kind==="s"?"":Re.rec.userId,{startedOnline:Je,startEpoch:$e}=He.kind==="u"?Ae??ae(qe):{startedOnline:!0,startEpoch:0};if(He.kind==="s"||Je){let Ye=He.entries.get(qe);if(Ye&&Tu(Re.rec,Ye.rec)<=0||!de(qe,He,Re.bytes)&&He.kind==="u")return null}let Ke=await be(Re,He.requiredRoles,pe);if(O())return null;if(Ke==="invalid")return f?.(pe),null;if(Ke==="drop"||g(Ke.rec.userId))return null;if(He.kind==="u"){let Ye=U(qe);if(Je){if(Ye!==$e)return null}else{let it=h(qe)&&Ye===$e+1;if(Ye!==$e&&!it)return null}}return K(He,Ke.rec,Ke.roles,Ke.bytes,!1,ue&&!Je&&U(qe)===$e)},ke=()=>{let T=[];for(let pe of S.values())for(let[ue,Ae]of pe.entries)pe.kind==="u"&&!h(ue)||q(Ae.rec,pe.requiredRoles)&&T.push([pe.kind==="s"?`s:${pe.namespace}`:`u:${pe.namespace}\0${ue}`,Ae]);return T.sort((pe,ue)=>mi(pe[0],ue[0])),T},Pe=T=>{let pe={},ue=0;for(let[Ae,Re]of ke())if(!(T!==void 0&&mi(Ae,T)<=0)){if(ue>=Ra)break;pe[Ae]=[Re.rec.hlc,of(Re.rec)],ue++}return pe},Ue=(T,pe,ue,Ae=!1)=>{if(!ge||O()||!l(T))return;let Re=(Ke,Ye,it)=>x({t:"sync",p:Ke,r:Ye,...it&&ue?{n:ue}:{},...Ae?{f:1}:{}},T);if(!pe.length){Ae||Re({},[],!0);return}let He=[],qe={},Je=[],$e=0;for(let Ke of pe){let Ye=Eu(Ke,!1),it=Xy(Ye);Je.length>0&&$e+it>M1&&(He.push([qe,Je]),qe={},Je=[],$e=0),qe[Ke.userId]=Ke.pub,Je.push(Ye),$e+=it}Je.length>0&&He.push([qe,Je]),He.forEach(([Ke,Ye],it)=>{Re(Ke,Ye,it===He.length-1)})},F=(T,pe)=>{if(!(!ge||!T.length||!we()))for(let ue of d())ue!==pe&&!g(ue)&&Ue(ue,T,void 0,!0)},w=T=>u(T)&&!g(T),j=vg({maxPages:S1,canSync:()=>!!ge&&S.size>0,getDirectPeers:d,isPeerSendable:w,sendPull:async(T,pe)=>{if(!ge||O()||!w(T))return;let ue={t:"pull",d:Pe(pe),...pe!==void 0?{c:pe}:{}};await ge.send(ue,{target:T})}});if(ge){let T=(pe,ue)=>{let Ae=_e(pe);Ae!==!1&&Be(pe,Ae).then(Re=>Re!==null?ue(Re):void 0).catch(Qe)};ge.onMessage((pe,{peerId:ue})=>{if(O()||g(ue)||!mn(pe))return;let Ae=pe;if(Ae.t==="rec"){if(!M.consume(ue))return;let Re=mn(Ae.r)&&En(Ae.r.userId)?Ae.r.userId:void 0,He=Re?ae(Re):void 0;T(ue,async qe=>{let Je=rf(Ae.r,n,qe);if(!Je){f?.(ue);return}if(u(ue)&&Je.peerId===ue){let $e=p(ue);if($e&&$e!==Je.userId){f?.(ue);return}}await ce(Je,ue,!0,He)});return}if(Ae.t==="pull"){if(b(ue)||!mn(Ae.d))return;if(!md(Ae.c)){f?.(ue);return}let Re=Qr(Ae.d);if(Re.length>Ra){f?.(ue);return}let He=new Map;for(let[Je,$e]of Re){if(!Array.isArray($e)||$e.length!==2||!Ld($e[0])||typeof $e[1]!="string"||$e[1].length>16){f?.(ue);return}He.set(Je,[$e[0],$e[1]])}let qe=Ae.c;T(ue,()=>{let Je=ke().filter(([Ge])=>qe===void 0||mi(Ge,qe)>0),$e=Je.slice(0,Ra),Ke=Je.length>Ra?$e[$e.length-1][0]:void 0,Ye=(Ge,bt,yt,gt)=>{let _t=_a(Ge,yt);return _t>0||_t===0&&bt!==gt},it=[];for(let[Ge,bt]of $e){let yt=bt.rec,gt=He.get(Ge);(!gt||Ye(yt.hlc,of(yt),gt[0],gt[1]))&&it.push(yt)}if(Ue(ue,it,Ke),qe===void 0&&!j.isPullInFlight(ue))for(let[Ge,bt]of He){let yt,gt="";if(Ge.startsWith("s:")){let Z=S.get(Ge);Z?.kind==="s"&&(yt=Z)}else if(Ge.startsWith("u:")){let Z=Ge.indexOf("\0");if(Z>2){let me=Ge.slice(Z+1),xe=S.get(Ge.slice(0,Z));xe?.kind==="u"&&h(me)&&(yt=xe,gt=me)}}if(!yt)continue;let _t=yt.entries.get(gt),C=_t&&q(_t.rec,yt.requiredRoles)?_t.rec:void 0;if(!C||Ye(bt[0],bt[1],C.hlc,of(C))){j.pullPeer(ue,!0);break}}});return}if(Ae.t==="sync"){if(Ae.f&&!we()||(Ae.f?R:b)(ue)||!mn(Ae.p)||!Array.isArray(Ae.r))return;if(Ae.r.length>Ra||!md(Ae.n)){f?.(ue);return}Ae.f||j.onSyncPage(ue,Ae.n);let Re=Ae.p,He=new Map;for(let qe of Ae.r)if(mn(qe)&&qe.k==="u"&&En(qe.userId)){let Je=qe.userId;He.has(Je)||He.set(Je,ae(Je))}T(ue,async qe=>{let Je=[];for(let $e of Ae.r){if(O()||g(ue))return;let Ke=rf($e,n,qe,Re);if(!Ke){f?.(ue);return}let Ye=await ce(Ke,ue,!0,Ke.k==="u"?He.get(Ke.userId):void 0);Ye&&Je.push(Ye.rec)}F(Je,ue)})}})}let H=async(T,pe,ue)=>{let Ae=o();if(Ae){let Re=await Ae.getStateWriteCert(T,pe);return[Re.cert,Re.roles]}if(T&&T.length>0)throw Ve(`${ts} to update state "${pe}": requires [${T.join(", ")}]`);return[null,[...y(ue)]]},ie=T=>{for(let pe of T)pe.resolve()},ne=(T,pe)=>{for(let ue of T)ue.reject(pe)},P=(T,pe)=>{if(!T.optimistic||T.ops.length>0)return;let ue=T.optimistic;Q(T);let Ae=Date.now(),Re=t(),He=pe?[...y(pe)]:[];if(T.kind==="s"){let qe=T.entries.get("")?.value??T.initialValue;qe!==ue.value&&T.emit(qe,J(ue.value,Re,pe,He,Ae))}else{let qe=pe?rs(T,pe):void 0;qe?(ue.del||qe.value!==ue.value)&&T.emit(qe.value,{...J(ue.del?T.initialValue:ue.value,Re,pe,He,Ae),self:!0,online:!0,removed:!1}):ue.del||T.emit(void 0,{...J(ue.value,Re,pe,He,Ae),self:!0,online:!0,removed:!0})}},X=(T,pe,ue,Ae)=>{if(O()){ie(pe);return}P(T,Ae),ne(pe,ue)},ee=(T,pe,ue)=>ue===1&&Array.isArray(ir(pe))?Ve(`state "${T.namespace}" exceeds maxBytes (${T.maxBytes})`):Ve(`state "${T.namespace}" value must contain only finite JSON numbers`),fe=T=>{switch(T.flushState.phase){case"pacing":case"stepping":return T.flushState.flushPromise;case"idle":break;default:return vt(T.flushState)}let{promise:pe,resolve:ue}=Promise.withResolvers();return(async()=>{try{for(;!O()&&T.ops.length>0;){if(!(T.ops.some(qe=>!!qe.urgent)||!Number.isFinite(T.lastBroadcastAt)||O())){let qe=Math.min(Hy,Hy-(performance.now()-T.lastBroadcastAt));qe>0&&await new Promise(Je=>{let $e=!1,Ke=()=>{$e||($e=!0,clearTimeout(Ye),Je())},Ye=setTimeout(Ke,qe);Ft(Ye),T.flushState={phase:"pacing",flushPromise:pe,wake:Ke}})}if(O()||T.ops.length===0)break;let{promise:Ae,resolve:Re}=Promise.withResolvers(),He={phase:"stepping",flushPromise:pe,stepPromise:Ae,signingHlc:null,activeOps:[]};T.flushState=He;try{let qe,Je,$e,Ke,Ye;try{if({selfId:qe,user:Je,roomId:$e}=await s(),O()){ie(T.ops.splice(0));break}[Ke,Ye]=await H(T.requiredRoles,T.namespace,Je.userId)}catch(yt){X(T,T.ops.splice(0),yt,i());continue}if(O()){ie(T.ops.splice(0));break}Ke&&z.observe(Ke.iat);let it=T.ops.splice(0);if(!it.length)continue;He.activeOps.push(...it);let Ge=Je.userId,bt=T.kind==="s"?"":Ge;for(let yt=0;yt<E1&&it.length>0;yt++){if(O()){ie(it),it=[];break}let gt=T.entries.get(bt),_t=gt&&!gt.rec.del?gt:void 0,C=_t?_t.value:T.initialValue,Z=null,me=0,xe,re=[],ze=C1(gt?.rec.hlc??Id,[Ke?.iat??0,0]),je=Math.max(Date.now(),z.peek(),ze[0]);for(let at of it){let Vt=gt?.rec.sig===at.baseSig;if(at.optimisticGen!==void 0&&(Vt||!at.updater)){at.del?(C=T.initialValue,Z="del",me=at.prevalidatedBytes??or,xe=void 0):(C=at.next,Z="set",me=at.prevalidatedBytes??0,xe=at.prevalidatedJson),re.push(at);continue}if(at.del){if(!de(Ge,T,or)){at.reject(Au(T.namespace));continue}C=T.initialValue,Z="del",me=or,xe=void 0,re.push(at);continue}let It=at.updater??at.next,Rt;try{Rt=typeof It=="function"?It(C):It}catch(Qt){at.reject(Qt);continue}let ft=ir(Rt,T.maxBytes);if(typeof ft=="number"){at.reject(ee(T,Rt,ft));continue}let[Ot,Ct]=ft;if(Rt=Ln(Ot),T.kind==="u"&&!de(Ge,T,Ct)){at.reject(Au(T.namespace));continue}if(T.validate){let Qt=J(C,qe,Ge,Ye,je),ii=!1;try{ii=T.kind==="s"?T.validate(Rt,Qt):T.validate(Rt,{...Qt,self:!0,online:!0,removed:!1})}catch(Bt){at.reject(Bt);continue}if(!ii){at.reject(Ve(`state validation failed for "${T.namespace}"`));continue}}C=Rt,Z="set",me=Ct,xe=Ot,re.push(at)}if(!re.length||!Z){it=[];break}let st=Math.min(Dd,Math.max(xa,Ke?Ke.iat-Date.now()+1e3:0,gt?gt.rec.hlc[0]-Date.now()+1e3:0)),tt;try{let at=z.nextHlc(T.namespace,ze,st);He.signingHlc=at,tt=await R1(Je.sign,Je.signPubJwk,{kind:T.kind,appId:n,roomId:$e,ns:T.namespace,hlc:at,peerId:qe,userId:Ge,...Z==="del"?{del:!0}:{val:C},cert:Ke},xe)}catch(at){X(T,re,at,Ge),it=[];break}finally{He.signingHlc=null}if(O()){Q(T),ie(re),it=[];break}if(!q(tt,T.requiredRoles)){P(T,Ge),ne(re,Ve(`${ts} to update state "${T.namespace}"`)),it=[];break}let mt=T.entries.get(bt);if(mt&&Tu(tt,mt.rec)<=0){if(z.observe(mt.rec.hlc[0]),re.some(at=>!!at.updater)){it=re;continue}P(T,Ge),ie(re),it=[];break}let lt=re[re.length-1]?.optimisticGen,dt=lt!==void 0&&T.optimistic?.gen===lt,wt=lt!==void 0&&T.optimistic!==null&&T.optimistic.gen>lt;dt&&Q(T),K(T,tt,Ye,me,!0,!1,dt||wt)&&(T.lastBroadcastAt=performance.now(),te(tt)),ie(re),it=[];break}it.length>0&&X(T,it,Ve(`concurrent state contention exceeded for "${T.namespace}"`),Ge)}finally{He.activeOps.length=0,Re()}}}finally{T.flushState={phase:"idle"},ue()}})(),pe},le=T=>{if(T.optimistic)return T.optimistic.del?T.initialValue:T.optimistic.value;if(T.kind==="s")return T.entries.get("")?.value??T.initialValue;let pe=i();return pe?rs(T,pe)?.value??T.initialValue:T.initialValue},ye=T=>{if(O())return"noop";let pe=i();if(!pe)return"defer";if(g(pe))return Ve(`${ts} to update state "${T.namespace}"`);if(T.requiredRoles===null||T.requiredRoles.length===0)return"sync";let ue=o();if(!ue)return r()?"defer":Ve(`${ts} to update state "${T.namespace}": requires [${T.requiredRoles.join(", ")}]`);if(!ue.isAuthorityResolved())return"defer";let Ae=ue.getPeerRoles(pe);return T.requiredRoles.some(Re=>Ae.includes(Re))?"sync":Ve(`${ts} to update state "${T.namespace}": requires [${T.requiredRoles.join(", ")}]`)},Ee=(T,pe,ue)=>{let Ae=ye(T);if(Ae==="noop")return Promise.resolve();if(Ae instanceof Error)return Promise.reject(Ae);if(Ae==="defer")return Me(T,{del:pe,next:ue});let Re=i(),He=t(),qe=Re?[...y(Re)]:[],Je=le(T),$e=Math.max(Date.now(),z.peek());if(pe){if(!de(Re,T,or))return Promise.reject(Au(T.namespace));let C=T.optimistic?!T.optimistic.del:!!(Re&&rs(T,Re)),Z=++T.optGen;return Y(T,{gen:Z,del:!0,value:T.initialValue,prev:Je,bytes:or,timestamp:$e}),C&&T.kind==="u"&&T.emit(void 0,{...J(Je,He,Re,qe,$e),self:!0,online:!0,removed:!0}),Me(T,{del:!0,next:void 0,optimisticGen:Z,prevalidatedBytes:or})}let Ke;try{Ke=typeof ue=="function"?ue(Je):ue}catch(C){return Promise.reject(C)}let Ye=ir(Ke,T.maxBytes);if(typeof Ye=="number")return Promise.reject(ee(T,Ke,Ye));let[it,Ge]=Ye;if(Ke=Ln(it),T.kind==="u"&&!de(Re,T,Ge))return Promise.reject(Au(T.namespace));let bt=J(Je,He,Re,qe,$e);if(T.validate){let C=!1;try{C=T.kind==="s"?T.validate(Ke,bt):T.validate(Ke,{...bt,self:!0,online:!0,removed:!1})}catch(Z){return Promise.reject(Z)}if(!C)return Promise.reject(Ve(`state validation failed for "${T.namespace}"`))}let yt=++T.optGen;Y(T,{gen:yt,del:!1,value:Ke,prev:Je,bytes:Ge,timestamp:$e}),T.kind==="s"?T.emit(Ke,bt):T.emit(Ke,{...bt,self:!0,online:!0,removed:!1});let gt=T.kind==="s"?"":Re,_t=T.entries.get(gt)?.rec.sig;return Me(T,{del:!1,next:Ke,...typeof ue=="function"?{updater:ue}:{},..._t!==void 0?{baseSig:_t}:{},optimisticGen:yt,prevalidatedJson:it,prevalidatedBytes:Ge})},Ce=(T,pe,ue,Ae,Re)=>({namespace:T,initialValue:pe,requiredRoles:ue,maxBytes:Ae,entries:new Map,optimistic:null,optGen:0,snapshot:null,clearListeners:Re,api:null,ops:[],flushState:{phase:"idle"},lastBroadcastAt:-1/0}),Ie=(T,pe,ue)=>(pe.api=ue,O()||(S.set(T,pe),j.scheduleRepull()),ue),rt=((T,pe,ue)=>{let Ae=`s:${T}`,Re=S.get(Ae);if(Re)return Re.api;let[He,qe,Je]=qy(T,pe,ue?.maxBytes,ue?.roles,r()||!!o(),!0,"makeState","state role gating"),[$e,Ke,Ye]=ei("state handler"),it=ue?.validate,Ge={...Ce(T,He,Je,qe,Ye),kind:"s",...it?{validate:it}:{},emit:Ke},bt=()=>{if(Ge.optimistic){let gt=i();return J(Ge.optimistic.prev,t(),gt,gt?[...y(gt)]:[],Ge.optimistic.timestamp)}let yt=Ge.entries.get("");return yt?Se(yt.rec,yt.prev,yt.roles):null};return Ie(Ae,Ge,es({get:()=>le(Ge),set:yt=>Ee(Ge,!1,yt),getMeta:bt,onChange:(yt,gt)=>$e(yt,gt,()=>{let _t=bt();return _t?[[le(Ge),_t]]:[]})},["onChange"]))}),$=((T,pe,ue)=>{let Ae=`u:${T}`,Re=S.get(Ae);if(Re)return Re.api;let[He,qe,Je]=qy(T,pe,ue?.maxBytes,ue?.roles,r()||!!o(),!1,"makeUserState","user state role gating"),[$e,Ke,Ye]=ei("user state handler"),it=ue?.validate,Ge={...Ce(T,He,Je,qe,Ye),kind:"u",...it?{validate:it}:{},emit:Ke},bt=gt=>{let _t=i();if(gt.length===0)return[!0,_t||void 0];let C=gt[0];if(!C)return[!1,void 0];let Z=t();if(Z!==""&&C===Z||_t!==""&&C===_t)return[!0,_t||void 0];let me=rs(Ge,C)?C:p(C)??C;return[_t!==""&&me===_t,me]},yt=()=>{if(!Ge.optimistic||Ge.optimistic.del)return null;let gt=i();return{...J(Ge.optimistic.prev,t(),gt,gt?[...y(gt)]:[],Ge.optimistic.timestamp),self:!0,online:!0,removed:!1}};return Ie(Ae,Ge,es({get:(...gt)=>{let[_t,C]=bt(gt);return _t&&Ge.optimistic?Ge.optimistic.del?Ge.initialValue:Ge.optimistic.value:C!==void 0?rs(Ge,C)?.value??Ge.initialValue:Ge.initialValue},getAll:()=>{if(!Ge.snapshot){let gt={};for(let[C,Z]of Ge.entries)Z.rec.del||(gt[C]=Z.value);let _t=i();Ge.optimistic&&_t&&(Ge.optimistic.del?delete gt[_t]:gt[_t]=Ge.optimistic.value),Ge.snapshot=Object.freeze(gt)}return Ge.snapshot},has:(...gt)=>{let[_t,C]=bt(gt);return _t&&Ge.optimistic?!Ge.optimistic.del:!!(C!==void 0&&rs(Ge,C))},set:gt=>Ee(Ge,!1,gt),clear:()=>Ee(Ge,!0),getMeta:(...gt)=>{let[_t,C]=bt(gt);if(_t&&Ge.optimistic)return yt();let Z=C?rs(Ge,C):void 0;return Z?Le(Z.rec,Z.prev,Z.roles,!1):null},onChange:(gt,_t)=>$e(gt,_t,()=>{let C=[],Z=i(),me=!1;for(let[xe,re]of Ge.entries){if(Ge.optimistic&&Z&&xe===Z){me=!0;let ze=yt();ze&&C.push([Ge.optimistic.value,ze]);continue}re.rec.del||C.push([re.value,Le(re.rec,re.prev,re.roles,!1)])}if(Ge.optimistic&&!me){let xe=yt();xe&&C.push([Ge.optimistic.value,xe])}return C})},["onChange"]))}),Fe=T=>{if(O()||!G(T)||g(T))return;let pe=i(),ue=!1;for(let Ae of S.values())if(Ae.kind==="u"&&(Ae.flushState.phase!=="idle"||Ae.ops.length>0||pe&&rs(Ae,pe))){ue=!0;break}if(ue)return(async()=>{try{let Ae=[];for(let Ke of S.values()){if(Ke.kind!=="u")continue;let Ye=Ke.ops.length>0;if(Ye)for(let it of Ke.ops)it.urgent=!0,Ae.push(it.promise.then(Qe,Qe));switch(Ke.flushState.phase){case"pacing":Ye&&Ke.flushState.wake();break;case"idle":Ye&&fe(Ke);break;case"stepping":Ye||Ae.push(Ke.flushState.stepPromise);break;default:vt(Ke.flushState)}}if(Ae.length>0){let Ke;await Promise.race([Promise.allSettled(Ae),new Promise(Ye=>{Ke=setTimeout(Ye,T1),Ft(Ke)})]),Ke!==void 0&&clearTimeout(Ke)}let Re=i();if(!Re||O()||!G(T)||g(T))return;let He={},qe=[],Je=new Set,$e=0;for(let Ke of S.values()){if(Ke.kind!=="u")continue;let Ye=rs(Ke,Re);if(!Ye)continue;let it=Eu(Ye.rec,!1),Ge=Xy(it);$e+Ge>w1||(He[Ye.rec.userId]=Ye.rec.pub,qe.push(it),Je.add(Ye.rec.sig),$e+=Ge)}return Je.size>0&&D.set(T,Je),qe.length>0?{ok:!0,p:He,r:qe}:void 0}catch{return}})()},Ne=T=>O()||!G(T)||g(T),Xe=async(T,pe,ue)=>{try{let Ae=!mn(pe.p)||!Array.isArray(pe.r)||pe.r.length>32;if(Ne(T)||Ae){!O()&&Ae&&f?.(T);return}let Re;try{({roomId:Re}=await s())}catch{return}if(Ne(T))return;let He=pe.p,qe=p(T),Je=[],$e=0,Ke=Date.now();for(let Ye of pe.r){if(Ne(T))return;let it=rf(Ye,n,Re,He),Ge=it&&it.k==="u"?Wy(it,Ru):null;if(!Ge||qe&&Ge.rec.userId!==qe){f?.(T);return}let bt=S.get(`u:${Ge.rec.ns}`);if(!bt||bt.kind!=="u"||Ge.bytes>bt.maxBytes)continue;let yt=await be(Ge,bt.requiredRoles,T);if(Ne(T))return;if(yt==="invalid"){f?.(T);return}if(yt!=="drop"){if($e+=yt.bytes,$e>sf)return;Je.push({slot:bt,rec:yt.rec,roles:yt.roles,bytes:yt.bytes,seenAt:Ke})}}!Ne(T)&&Je.length>0&&I.set(T,Je)}finally{ue?.()}},Te=(T,pe)=>{let ue=i();if(!ue||!ge||O())return;let Ae=[];for(let Re of S.values()){let He=Re.entries.get(Re.kind==="s"?"":ue);He&&He.rec.userId===ue&&!pe?.has(He.rec.sig)&&q(He.rec,Re.requiredRoles)&&Ae.push(He.rec)}if(Ae.length!==0)if(we())Ue(T,Ae,void 0,!0);else for(let Re of Ae)x({t:"rec",r:Eu(Re,!0)},T)},ve=(T,pe,ue)=>{if(O())return;let Ae=D.get(T);D.delete(T);let Re=I.get(T);if(Re){I.delete(T);let qe=[];for(let Je of Re)if(Je.rec.userId===pe){let $e=K(Je.slot,Je.rec,Je.roles,Je.bytes);$e&&qe.push($e.rec)}else f?.(T);F(qe,T)}let He=E.get(pe);if(He){E.delete(pe);let qe=Date.now(),Je=[];for(let $e of He.values())if(qe-$e.seenAt<Gy&&S.get(`u:${$e.slot.namespace}`)===$e.slot&&q($e.rec,$e.slot.requiredRoles)){let Ke=K($e.slot,$e.rec,$e.roles,$e.bytes);Ke&&Je.push(Ke.rec)}F(Je,T)}De(T,!0),ue&&ge&&S.size>0&&(Te(T,Ae),j.onPeerJoined(T,we()))},We=T=>{I.delete(T),D.delete(T),M.delete(T),De(T,!1),j.onPeerDisconnected(T)};return{makeState:rt,makeUserState:$,verifyAndApplyStateRecord:async(T,pe)=>!!await ce(T,pe),prepareHandshakeReady:Fe,stageHandshakeUserState:Xe,setUserPresence:B,onPeerJoined:ve,onPeerDisconnected:T=>{We(T)},onUserLeft:T=>{if(O()||h(T))return;E.delete(T);let pe=Date.now();for(let ue of S.values())if(ue.kind==="u"){let Ae=ue.entries.get(T);Ae&&se(ue,T,Ae,pe,[...Ae.roles])}},purgeBannedUser:T=>{if(O())return;B(T,!1),E.delete(T);let pe=i(),ue=Date.now(),Ae=!1;for(let Re of S.values()){pe&&T===pe&&Q(Re);let He=Re.kind==="s"?"":T,qe=Re.entries.get(He);qe&&(Re.kind==="u"||qe.rec.userId===T)&&(se(Re,He,qe,ue,[]),Re.kind==="s"&&(Ae=!0))}Ae&&j.scheduleRepull()},clearPeer:We,destroy:()=>{N||(N=!0,j.destroy(),I.clear(),D.clear(),E.clear(),_.clear(),v.clear(),M.clear(),L.forEach(T=>T.resolve(!1)),L.clear(),S.forEach(T=>{Q(T);let pe=T.ops.splice(0),ue=[];switch(T.flushState.phase){case"pacing":T.flushState.wake(),T.flushState={phase:"idle"};break;case"stepping":ue=T.flushState.activeOps.splice(0);break;case"idle":break;default:vt(T.flushState)}ie(ue),ie(pe),T.clearListeners()}))}}};var P1=50,Ky="beforeunload",Ca=new Set,I1=Object.freeze([]),Jy=()=>Ca.forEach(n=>n()),D1=n=>(Ca.add(n),Ca.size===1&&addEventListener(Ky,Jy),()=>{Ca.delete(n),Ca.size||removeEventListener(Ky,Jy)}),L1=n=>!!(n&&typeof n=="object"&&typeof n.then=="function"),U1=(n,e,t)=>{if(n!==void 0&&!Array.isArray(n))throw Ve("use must be an array of room plugins");let i=null,s=null;for(let r of n??[]){let o=r&&typeof r=="object"?r[tg]:void 0;if(!o)throw Ve("invalid plugin in use[]; expected roles() or scale()");if(o.kind==="roles"){if(i)throw Ve('duplicate plugin "roles" in use[]');i=o}else{if(s)throw Ve('duplicate plugin "scale" in use[]');s=o}}if(!i&&Jl.test(e))throw ug;return i?.selfAsAdmin&&Yg(t)&&og(),[i,s]},Zy=n=>n.phase==="leaving"||n.phase==="left",Cu=n=>n.phase==="direct-pending"||n.phase==="virtual-upgrading",af=n=>n.phase==="virtual-only"||n.phase==="virtual-upgrading",jy=(n,e,t,i={})=>{let{endpointIdentity:s,clientId:r,appId:o="",roomId:a="",password:l="",maxUsers:c,identity:u,maxReceiveBytes:d,onBeforeLeave:h}=i;if(c!==void 0&&!pi(c))throw tr("maxUsers");u!==void 0&&lu({identity:u});let[p,g]=U1(i.use,a,u),y=!!p,m=s&&!L1(s)?s:void 0,f=r??(m?m.peerId:cu()),S=m?m.peerId:"",M="",b={phase:"active"},R=!1,I=a,D=null,E=null,v=null,_=()=>S,L=()=>M,z=()=>Zy(b),N=()=>b.phase==="active",O=()=>{v=null},G=new Set,U=[],W=A=>{let[k,oe,Oe]=ei(A);return U.push(Oe),[k,oe]},[B,Y]=W("onPeerActivated"),[Q,Me]=W("onPeerDeactivated"),[we,De]=W("onRoomIdChanged"),[_e,Be]=W("onLeave"),[de,J]=W("onPeerJoin"),[Se,Le]=W("onPeerLeave"),[q,se]=W("onUserJoin"),[ge,x]=W("onUserLeave"),[te,be]=W("onError"),V=A=>{z()||be({...A,appId:o,roomId:I})},K=A=>{R||b.phase!=="active"||(R=!0,b={phase:"setup-failed"},queueMicrotask(()=>{V(A),xe()}))},ae=(s?Promise.resolve(s):Wg(o,f)).then(A=>(S=A.peerId,A),A=>{throw K({code:"identity-failed",message:An(A,"endpoint identity resolution failed"),cause:A}),A});ae.catch(Qe);let ce=S?Promise.resolve(S):ae.then(A=>A.peerId);ce.catch(Qe);let ke=A=>{A&&A!==I&&(I=A,De(A))},Pe=new Map,Ue=$g(o,a,u===void 0?void 0:{identity:u},f).then(A=>(M=A.userId,z()||Ze?.setUserPresence(M,!0),O(),A),A=>{throw K({code:"identity-failed",message:An(A,"identity resolution failed"),cause:A}),A});Ue.catch(Qe);let F=p?.selfAsAdmin&&!Jl.test(a)?Ue.then(A=>{let k=gg(a,A.userId);return z()||ke(k),k}):void 0;F?.catch(Qe);let w=A=>!!(A&&A.session.phase!=="direct-pending"),j=(A,k)=>k?!!A:w(A),H=A=>A.session.phase==="direct-active"||Cu(A.session)&&A.session.verified,ie=A=>{let k=_();return k&&A===k?L():Pe.get(A)?.userId??E?.getPeerUserId(A)??A},ne=A=>{let k=_();return k&&A===k?L()||void 0:Pe.get(A)?.userId??E?.getPeerUserId(A)},P=(A,k)=>{let oe=0;for(let[Oe,nt]of Pe)Oe!==k&&w(nt)&&ie(Oe)===A&&oe++;return oe},X=(A,k,oe)=>{let Oe=k.emittedUserId;if(!Oe||Oe===oe){k.emittedUserId=oe,!Oe&&!z()&&Ze?.setUserPresence(oe,!0);return}let nt=L(),ct=P(Oe,A)===0,At=P(oe,A)===0;k.emittedUserId=oe,z()||(ct&&(!nt||Oe!==nt)&&(x({userId:Oe,peerId:A}),Ze?.setUserPresence(Oe,!1),Ze?.onUserLeft(Oe)),At&&(!nt||oe!==nt)&&(Ze?.setUserPresence(oe,!0),Ze?.onPeerJoined(A,oe,fe(A)),se({userId:oe,peerId:A,roles:We(A)})))},ee=(A,k)=>{if(!k)return;let oe=Pe.get(A);!oe||H(oe)||oe.userId!==k&&(oe.userId=k,O(),w(oe)&&X(A,oe,k))},fe=A=>Pe.get(A)?.session.phase==="direct-active",le=A=>w(Pe.get(A)),ye=A=>Pe.has(A),Ee=(A,k=!1)=>{let oe=Pe.get(A)?.session;if(!(!oe||oe.phase==="virtual-only"))return oe.phase==="direct-active"||k?oe.peer:void 0},Ce=(A=!1)=>{let k=[];for(let[oe,Oe]of Pe)j(Oe,A)&&k.push(oe);return k},Ie=(A=!0)=>{let k=[];for(let oe of Pe.keys()){let Oe=Ee(oe,!A);Oe&&k.push([oe,Oe])}return k},rt=(A=!0)=>Ie(A).map(k=>k[0]),$=(A,k)=>{switch(delete k.deferredReady,k.session.phase){case"virtual-upgrading":k.session={phase:"virtual-only",virtual:k.session.virtual},O();return;case"direct-pending":case"direct-active":Pe.delete(A),O();return;case"virtual-only":return;default:vt(k.session)}},Fe=(A,k)=>{let oe=[];for(let[Oe,nt]of Pe)j(nt,k)&&ie(Oe)===A&&oe.push(Oe);return oe},Ne=A=>{let k=Fe(A,!1);return k.length?k:Fe(A,!0)},Xe=(A,k=!1)=>{if(!A)return;let oe=[],Oe=new Set,nt=ct=>{Oe.has(ct)||(Oe.add(ct),oe.push(ct))};for(let ct of Array.isArray(A)?A:[A])if(j(Pe.get(ct),k))nt(ct);else{let At=Fe(ct,k);At.length?At.forEach(nt):nt(ct)}return oe},Te=(A,k=!1)=>j(Pe.get(A),k)?A:Fe(A,k).sort((oe,Oe)=>{let nt=fe(oe);return nt!==fe(Oe)?nt?-1:1:mi(oe,Oe)})[0],ve=A=>!!(A&&D?.isPeerBanned(A)),We=(A=_())=>D?.getPeerRoles(A)??I1,Ze=null,ut=(A,k,oe)=>{if(z())return;let Oe=L();oe&&(!Oe||k!==Oe)&&Ze?.setUserPresence(k,!0),Ze?.onPeerJoined(A,k,fe(A));let nt=We(A);J({peerId:A,userId:k,roles:nt}),oe&&(!Oe||k!==Oe)&&se({userId:k,peerId:A,roles:nt})},ht=(A,k,oe,Oe)=>{if(!k)return;let nt=L();Ze?.onPeerDisconnected(A),Me(A),z()||(Le({peerId:A,userId:Oe}),oe&&(!nt||Oe!==nt)&&(x({userId:Oe,peerId:A}),Ze?.setUserPresence(Oe,!1),Ze?.onUserLeft(Oe)))},Dt=Qe,T=(A,k)=>{let oe=Xe(A);return(oe?Array.isArray(oe)?oe:[oe]:Ce(!1)).flatMap(Oe=>le(Oe)?[Promise.resolve(k(Oe,Ee(Oe,!1)))]:(rg(Oe),[]))},pe=A=>{let k=!1,oe=()=>{Oe()},Oe=my(A,40,150,()=>{k=!0,G.delete(oe)});k||G.add(oe)},ue=(A,k,oe)=>{let Oe=Ee(A,!0);Oe&&(!k||Oe===k||oe===qn)&&st.send("",{target:A}).catch(Qe),me(A,k,oe)},Ae=(A,k)=>{k!==qn&&V({code:"peer-error",peerId:A,message:An(k,"peer error"),cause:k})},Re=(A,k)=>{ye(A)&&Ae(A,k),ue(A,void 0,k)},He=Vy({iterate:T,isActive:le,onPeerError:Re,preparePeer:A=>{let k=Ee(A,!1);return k?Promise.resolve(k):E?E.prepareMediaPeer(A):Promise.reject(Jr)},getPeerUserId:ie,onPeerMediaPinChange:(A,k)=>{E?.setPeerMediaPinned(A,k)}}),qe=(A,k)=>{let oe=Pe.get(A)?.session;if(oe)switch(oe.phase){case"direct-active":return oe.transport;case"direct-pending":return k?oe.transport:void 0;case"virtual-upgrading":return k?oe.transport:oe.virtual;case"virtual-only":return oe.virtual;default:return vt(oe)}},{makeAction:Je,makeInternalAction:$e,makeInternalRequestAction:Ke,handleData:Ye,clearPeer:it,clearListeners:Ge}=Iy({getPeerIds:Ce,canReceiveFromPeer:(A,k)=>!ve(A)&&(le(A)||Bt.canReceiveFromPeer(A,k)),onPeerError:Re,getTransport:qe,broadcastInline:(A,k,oe)=>E?E.broadcastInline(A,k,oe):!1,registerActionAuthority:(A,k)=>{if(!D)throw ua("action role gating");E?.registerActionAuthority(A,k)},getLocalActionCert:(A,k)=>D?D.getLocalActionCert(A,k):Promise.resolve(null),authorizePeerAction:(A,k,oe)=>D?D.authorizePeerAction(A,k,oe):!1,getPeerRoles:A=>We(A),getPeerUserId:ie,resolveSendTarget:Xe,resolveRequestTarget:Te,onUnknownType:A=>{A==="@_state"&&!z()&&_t()},...d===void 0?{}:{maxReceiveBytes:d}}),bt=async()=>(await xn,[await Ue,await D?.getAuthorityInfo()]),[yt,gt]=pa(512,8),_t=()=>{if(!Ze){let A=$y({appId:o,getRoomId:()=>I,getSelfId:_,getLocalUserId:L,ensureReady:async()=>{let[k,oe]=await bt();return{selfId:_(),user:k,roomId:oe?.roomId??I}},hasRolesPlugin:()=>y,getRolesProvider:()=>D,getScaleProvider:()=>E,isPeerActive:le,isPeerPendingHandshake:k=>!!(Bt.getPeer(k)&&!fe(k)),isDirectPeer:fe,getDirectPeerIds:()=>rt(!0),isUserOnline:k=>{let oe=L();return!!(oe&&k===oe||P(k)>0)},getKnownPeerUserId:ne,isPeerBanned:k=>!!(k&&ve(k)),getPeerRoles:k=>We(k),makeInternalAction:$e,onInvalidRecord:k=>{let oe=_();!k||k===oe||yt(k)&&(gt(k),Re(k,Kl("excessive invalid state records")))}});if(z())A.destroy();else{M&&A.setUserPresence(M,!0);for(let[k,oe]of Pe)w(oe)&&A.setUserPresence(ie(k),!0)}Ze=A}return Ze},C=A=>{let k=Pe.get(A);if(!k)return[!1,!1,ie(A),void 0];let oe=w(k),Oe=k.emittedUserId??k.userId??E?.getPeerUserId(A)??A,nt=k.session.phase==="virtual-only"?void 0:k.session.peer,ct=af(k.session)?k.session.virtual:null;Pe.delete(A),ct?.close?.();let At=oe&&P(Oe,A)===0;return oe&&O(),[oe,At,Oe,nt]},Z=(A,k)=>{Ze?.clearPeer(A),it(A,k),He.clearPeer(A)},me=(A,k,oe)=>{let Oe=oe===void 0?Jr:Nn(oe,Ei),nt=Oe===qn,ct=Ee(A,!0);if(k){if(ct!==k)if(nt){if(E?.markPeerBanned(A),!ye(A))return}else return}else if(!ye(A)){nt&&E?.markPeerBanned(A);return}let At=Pe.get(A);if(!nt&&ct&&At?.session.phase==="virtual-upgrading"){ft(A,Oe),Ze?.clearPeer(A),$(A,At),ct.destroy(),E?.removeDirectPeer(A,ct,Oe),e(A,!1);return}nt&&E?.markPeerBanned(A),ft(A,Oe),Z(A,Oe);let[en,Di,go,ur]=C(A);ht(A,en,Di,go),ur?((nt||oe===jr)&&!z()?pe(ur):ur.destroy(),E?.removeDirectPeer(A,ur,Oe),e(A,!nt&&oe!==jr)):en&&E?.removeDirectPeer(A,void 0,Oe)},xe=()=>{if(Zy(b))return b.promise;let{promise:A,resolve:k,reject:oe}=Promise.withResolvers();return b={phase:"leaving",promise:A},(async()=>{h?.(),lt.clear();for(let At of Ce(!0))Bt.clearPeer(At,dd);Be();let Oe=E?rt(!1).filter(At=>{let en=Pe.get(At)?.session;return en&&en.phase!=="virtual-only"&&en.transport.isOpen}):void 0,nt=Pe.size>0&&(!Oe||Oe.length>0),ct=new AbortController;nt&&st.send("",{...Oe?{target:Oe}:{},signal:ct.signal}).catch(Qe),E&&await E.announceLeave(),nt&&await new Promise(At=>{setTimeout(At,P1)}),ct.abort();try{E?.destroy();for(let en of G)en();G.clear();let At=Ce(!0);for(let en of At){let Di=Pe.get(en);if(!Di)continue;let go=Di.session.phase==="virtual-only"?null:Di.session.peer,ur=af(Di.session)?Di.session.virtual:null;Pe.delete(en),go?.destroy(),ur?.close?.()}Pe.clear(),O();for(let en of At)Z(en,dd)}finally{b={phase:"left",promise:A};for(let At of[...U,He.clearListeners,Ge,()=>Ze?.destroy()])At();try{Dt()}finally{t()}}})().then(k,oe),A},re=Ke("ping");re.onRequest(()=>"");let ze=$e("signal"),je=$e("stream",{maxPayloadBytes:65536}),st=$e("leave",{sendToPending:!0,receiveWhilePending:!0}),tt=$e("hsdata",{sendToPending:!0,receiveWhilePending:!0,maxPayloadBytes:65536}),mt=$e("hsready",{sendToPending:!0,receiveWhilePending:!0,maxPayloadBytes:131072}),lt=new Map,dt=rn(256),wt=(A=!1,k)=>{let oe=new Set([L()]);for(let[Oe,nt]of Pe)w(nt)&&oe.add(ie(Oe));if(A)for(let[Oe,nt]of lt)Oe!==k&&oe.add(nt);return oe},at=(A,k=!1)=>{if(c===void 0||le(A))return!1;let oe=wt(k,A),Oe=Pe.get(A)?.userId??E?.getPeerUserId(A)??dt.get(A)??A;return!oe.has(Oe)&&oe.size>=c},Vt=A=>{let k=Pe.get(A)?.userId??E?.getPeerUserId(A)??dt.get(A);return!ve(_())&&!ve(A)&&!(k!==void 0&&at(A,!0))},It=(A,k,oe)=>{if(Ee(A,!0)!==k)return;let Oe=oe===_s,nt=Oe?qn:jr;if(Oe)E?.markPeerBanned(A);else{let At=Pe.get(A)?.userId??E?.getPeerUserId(A);At&&dt.set(A,At)}let ct=Oe?D?.getBanReason(ie(A))??D?.getBanReason(A):void 0;Bt.clearPeer(A,nt),Ze?.clearPeer(A),lt.delete(A),mt.send({ok:!1,err:oe,...ct!==void 0?{reason:ct}:{}},{target:A}).catch(Qe).finally(()=>{Ee(A,!0)===k&&me(A,k,nt)})},Rt=(A,k)=>ve(A)?(It(A,k,_s),!1):c===void 0||le(A)?!0:at(A,!0)?(It(A,k,Zr),!1):(lt.set(A,ie(A)),!0),ft=(A,k)=>{Bt.clearPeer(A,k),lt.delete(A)},Ot=(A,k)=>{if(A&&typeof A=="object"&&A.ok===!0){if(Bt.getPeer(k)&&!fe(k)&&!ve(k)&&!at(k)){_t().stageHandshakeUserState(k,A,()=>{!z()&&Bt.getPeer(k)&&cn("",k)});return}cn("",k);return}cn(A,k)},Ct=(A,k,oe)=>{if(oe&&Ee(A,!0)!==oe)return;let Oe=Pe.get(A);if(!Oe||!Cu(Oe.session))return;if(Oe.userId=k.userId,O(),ve(A)||ve(k.userId))throw E?.markPeerBanned(A),qn;let nt=Oe.deferredReady;delete Oe.deferredReady,Oe.session={...Oe.session,verified:!0},E?.setPeerSignPublicKey(A,k.peerPubKey),nt!==void 0&&queueMicrotask(()=>{let ct=Pe.get(A);ct&&H(ct)&&(!oe||Ee(A,!0)===oe)&&Ot(nt,A)})},Qt={get selfId(){return _()},appId:o,initialRoomId:a,password:l,...c===void 0?{}:{maxUsers:c},getRoomId:()=>I,setEffectiveRoomId:ke,getLocalEndpointIdentity:()=>ae,getLocalUserIdentity:()=>Ue,getPeerUserId:ie,getKnownPeerUserId:ne,getUserPeerIds:Ne,setPeerUserId:ee,getActivePeerIds:()=>Ce(!1),getDirectActivePeerIds:()=>rt(!0),getAllPeerIds:()=>Ce(!0),isPeerActive:le,getPeerHandle:Ee,kickPeer:(A,k)=>ue(A,void 0,k),emitError:V,makeInternalAction:$e,deliverRawData:(A,k)=>{ve(A)||Ye(A,k)},getRolesProvider:()=>D,getScaleProvider:()=>E,activateVirtualPeer:(A,k)=>{if(!N()||ve(A)||at(A,!0))return k.close?.(),!1;if(fe(A))return k.close?.(),!0;let oe=Pe.get(A),Oe=w(oe),nt=oe?.userId??E?.getPeerUserId(A)??A,ct=!Oe&&P(nt,A)===0;if(!oe)Pe.set(A,{session:{phase:"virtual-only",virtual:k},userId:nt,emittedUserId:nt});else switch(oe.userId=nt,oe.session.phase){case"virtual-only":oe.session.virtual!==k&&oe.session.virtual.close?.(),oe.session={phase:"virtual-only",virtual:k};break;case"virtual-upgrading":oe.session.virtual!==k&&oe.session.virtual.close?.(),oe.session={...oe.session,virtual:k};break;case"direct-pending":oe.session={phase:"virtual-upgrading",virtual:k,peer:oe.session.peer,transport:oe.session.transport,verified:oe.session.verified},oe.emittedUserId=nt;break;case"direct-active":break;default:vt(oe.session)}return O(),Oe||ut(A,nt,ct),!0},deactivateVirtualPeer:(A,k)=>{if(fe(A))return;let oe=Pe.get(A);if(!oe||!af(oe.session))return;let Oe=Nn(k,Ei),nt=oe.emittedUserId??oe.userId??E?.getPeerUserId(A)??A,ct=oe.session.virtual;oe.session.phase==="virtual-upgrading"?(oe.session={phase:"direct-pending",peer:oe.session.peer,transport:oe.session.transport,verified:oe.session.verified},delete oe.emittedUserId):Pe.delete(A),ct.close?.();let At=P(nt,A)===0;O(),ye(A)||Z(A,Oe),ht(A,!0,At,nt)},purgeBannedUserState:A=>{Ze?.purgeBannedUser(A)},onRolesChanged:O,onPeerActivated:(A,k)=>B(A,k,()=>Ie(!0)),onPeerDeactivated:Q,onRoomIdChanged:we,onLeave:_e},ii=Ny({endpointIdentityP:ae,appId:o,roomId:F??a,getUserIdentity:()=>Ue,onVerified:Ct}),Bt=By({selfIdP:ce,onPeerHandshake:ii.run,onHandshakeError:(A,k)=>{k===qn||ve(A)||V({code:"handshake-failed",peerId:A,message:An(k,"handshake failed"),cause:k})},deferResponderReady:c!==void 0,sendHandshakeData:(A,k,oe)=>tt.send(A,{target:k,...oe===void 0?{}:{metadata:oe}}),sendHandshakeReady:(A,k)=>mt.send(A,{target:k}),onLocalHandshakePassed:(A,k)=>ve(A)?(It(A,k,_s),!1):at(A)?(It(A,k,Zr),!1):!0,acquireAdmissionSlot:(A,k)=>Ee(A,!0)!==k||z()?!1:Rt(A,k),beforeSendHandshakeReady:(A,k)=>Ee(A,!0)===k&&!ve(A)&&Ze?Ze.prepareHandshakeReady(A):void 0,onActivate:(A,k)=>{if(ve(A)){lt.delete(A),ue(A,k,qn);return}if(at(A)){It(A,k,Zr);return}let oe=Pe.get(A);if(lt.delete(A),!oe||!Cu(oe.session)||oe.session.peer!==k)return;let Oe=oe.session.phase==="virtual-upgrading",nt=oe.session.phase==="virtual-upgrading"?oe.session.virtual:null,ct=oe.userId??A;oe.userId=ct,delete oe.deferredReady;let At=!Oe&&P(ct,A)===0;oe.session={phase:"direct-active",peer:k,transport:oe.session.transport},nt?.close?.(),O(),E?.addDirectPeer(A,k),Y(A,k),k.setHandlers({signal:en=>{Ee(A,!1)===k&&ze.send(en,{target:A}).catch(Qe)}}),Oe?(X(A,oe,ct),Ze?.onPeerJoined(A,ct,!0)):(oe.emittedUserId=ct,ut(A,ct,At))},onFailure:(A,k,oe)=>{if(lt.delete(A),oe===qn){It(A,k,_s);return}ue(A,k,oe)}}),Ii,Gt,an=null;if(p)try{let A=p.setup(Qt,F);D=A.provider,Ii=A.api}catch(A){an={error:A},K({code:"plugin-failed",plugin:"roles",message:An(A,"roles setup failed"),cause:A})}if(g&&!an)try{let A=g.setup(Qt);E=A.provider,Gt=A.api}catch(A){an={error:A},K({code:"plugin-failed",plugin:"scale",message:An(A,"scale setup failed"),cause:A})}let xn=an?Promise.reject(an.error):Yt([ae,Ue,...F?[F]:[]]).then(Qe);xn.catch(Qe),E&&!an&&_t();let cn=(A,k)=>{if(!z()){if(A&&typeof A=="object"&&A.ok===!1){if(!Bt.getPeer(k)||fe(k))return;if(A.err==="room full"){Bt.clearPeer(k,jr),V({code:"room-full",peerId:k,message:Zr}),me(k,Ee(k,!0),jr);return}if(A.err==="peer banned"){let oe=typeof A.reason=="string"&&A.reason.length<=512?A.reason:void 0;Bt.clearPeer(k,qn),V(cg(oe,k)),ue(k,Ee(k,!0),qn);return}}Bt.receiveReady(k)}};ze.onMessage((A,{peerId:k})=>{Ee(k,!1)?.signal(A)}),je.onMessage((A,{peerId:k})=>{He.receiveStreamMeta(A,k)}),st.onMessage((A,{peerId:k})=>me(k,void 0,lg)),tt.onMessage((A,{peerId:k,metadata:oe})=>{z()||Bt.receiveData(A,k,oe)}),mt.onMessage((A,{peerId:k})=>{if(z())return;let oe=Pe.get(k);if(!oe||!H(oe)){oe&&Cu(oe.session)&&!oe.session.verified&&Bt.getPeer(k)&&(oe.deferredReady=A);return}Ot(A,k)}),n((A,k)=>{if(!N()){A.destroy();return}if(!Vt(k)){A.destroy();return}let oe=Pe.get(k);if(oe)switch(oe.session.phase){case"virtual-only":Ze?.clearPeer(k);break;case"direct-pending":case"virtual-upgrading":{let ct=oe.session.peer;if(ct===A)return;let At=Ve("peer replaced");ct.destroy(),ft(k,At),Ze?.clearPeer(k);let en=Pe.get(k);en&&Ee(k,!0)===ct&&$(k,en);break}case"direct-active":{let ct=oe.session.peer;if(ct===A)return;let At=Ve("peer replaced");ct.destroy(),ft(k,At);let[en,Di,go]=C(k);Z(k,At),ht(k,en,Di,go),E?.removeDirectPeer(k,ct,At);break}default:vt(oe.session)}let Oe=gy(A,()=>{let ct=Pe.get(k)?.session;return!!(ct&&ct.phase!=="virtual-only"&&ct.transport===Oe)}),nt=Pe.get(k);nt?.session.phase==="virtual-only"?(delete nt.deferredReady,nt.session={phase:"virtual-upgrading",virtual:nt.session.virtual,peer:A,transport:Oe,verified:!1}):Pe.set(k,{session:{phase:"direct-pending",peer:A,transport:Oe,verified:!1}}),Bt.addPeer(k,A),A.setHandlers({data:ct=>{Ee(k,!0)===A&&!ve(k)&&(E?.handleFrame(k,ct)||Ye(k,ct))},stream:ct=>{ve(k)||He.receiveRemoteStream(k,ct)},close:()=>me(k,A,Jr),error:ct=>{ti("peer",ct),Ee(k,!0)===A&&Ae(k,ct),me(k,A,ct)}}),Bt.start(k,A)}),hg&&(Dt=D1(()=>{xe().catch(Qe)}));let gn={ready:xn,makeAction:Je,makeState:((A,k,oe)=>_t().makeState(A,k,oe)),makeUserState:((A,k,oe)=>_t().makeUserState(A,k,oe)),leave:xe,ping:async A=>{let k=Date.now();return await re.request("",{target:A}),Date.now()-k},getSelf:async()=>{let[A,k]=await bt();return{peerId:_(),userId:A.userId,identityPersistence:A.persistence??"none",roomId:k?.roomId??I,baseRoomId:k?.baseRoomId??a,isAdmin:k?.isAdmin??!1,roles:k?.roles??[]}},getPeers:()=>Xl(Ce(!1).map(A=>{let k=Ee(A,!1),oe=!!k;return[A,{userId:ie(A),connection:k?k.connection:null,direct:oe,hops:oe?1:E?.getRoute(A)?.hops??2,roles:[...We(A)]}]})),getUsers:()=>{if(v)return v;let A=L(),k={};for(let Oe of Ce(!1)){let nt=ie(Oe);A&&nt===A||(k[nt]??={peerIds:[],roles:We(nt)}).peerIds.push(Oe)}let oe={};for(let[Oe,nt]of Qr(k))oe[Oe]=Object.freeze({peerIds:Object.freeze(nt.peerIds),roles:Object.isFrozen(nt.roles)?nt.roles:Object.freeze([...nt.roles])});return v=Object.freeze(oe),v},addStream:(A,k={})=>He.addStream(A,k,je.send),removeStream:(A,k={})=>{He.removeStream(A,k.target)},replaceTrack:(A,k,oe={})=>He.replaceTrack(A,k,oe.target),...Ii,...Gt,onPeerJoin:(A,k)=>de(A,k,()=>Ce(!1).map(oe=>[{peerId:oe,userId:ie(oe),roles:[...We(oe)]}])),onPeerLeave:Se,onUserJoin:(A,k)=>q(A,k,()=>{let oe=L(),Oe=[],nt=new Set;for(let ct of Ce(!1)){let At=ie(ct);(!oe||At!==oe)&&!nt.has(At)&&(nt.add(At),Oe.push([{userId:At,peerId:ct,roles:[...We(ct)]}]))}return Oe}),onUserLeave:ge,onPeerStream:He.onPeerStream,onError:te};return es(gn,["onPeerJoin","onPeerLeave","onUserJoin","onUserLeave","onPeerStream","onError",...Ii?["onRoleChange"]:[]]),[gn,{localEndpointP:ae,effectiveRoomIdP:F,hasSetupFailed:()=>R,getScaleProvider:()=>E,setOnScaleTargetsChanged:A=>{E?.setOnTargetsChanged(A)},canConnectPeer:Vt,emitError:A=>{z()||be(A)}}]};var cf=5333,F1=[233,533,1333],N1=(n,e)=>{let t={...n};for(let[i,s]of Qr(e))s!==void 0&&(t[i]=s);return t},lf=(n,e)=>{let t=n.get(e);return t||(t=new Map,n.set(e,t)),t},Qy=({defaultConfig:n,init:e,subscribe:t,announce:i})=>{let s=cu(),r=new Map;return((o,a,...l)=>{if(!o)throw Ve("config map required");if(l.length>0&&l[0]!==void 0)throw Ve("joinRoom takes 2 arguments; register error listeners via room.onError(fn)");let c=n?N1(n,o):o,{appId:u}=c;if(!u)throw Wl("appId");if(!a)throw Wl("roomId");if(c.maxReceiveBytes!==void 0&&!pi(c.maxReceiveBytes))throw tr("maxReceiveBytes");if(c.maxUsers!==void 0&&!pi(c.maxUsers))throw tr("maxUsers");lu(c);let d=r.get(u)?.get(a);if(d?.phase==="occupied")throw Ve(`already joined room "${a}" for appId "${u}"`);d?.phase==="leaving"&&d.finalizeCleanup();let h={phase:"active"},p="unconfirmed",g=a,y,m=Qe,f=Qe,S=Qe,M=()=>h.phase!=="active",b=new Map,R=[],I=N=>da(jn,u,N),D=N=>{let O=r.get(u);if(!O)return;let G=O.get(a);if(G&&N(G)&&O.delete(a),g!==a){let U=O.get(g);U&&N(U)&&O.delete(g)}O.size===0&&r.delete(u)},E=()=>{if(h.phase!=="left"){h={phase:"left",relaysStopped:!1},m=Qe,D(N=>N.phase==="occupied"&&N.room===L||N.phase==="leaving"&&N.finalizeCleanup===E);for(let N of b.values())N.connectedPeer&&!N.connectedPeer.isDead&&N.connectedPeer.destroy(),N.answeringPeer&&!N.answeringPeer.isDead&&N.answeringPeer.destroy(),Ri(N),Ea(N),N.connection={phase:"disconnected"};b.clear(),S()}},v=N=>{for(let O of N)O.announce.phase==="active"&&(O.announce.timer=Et(O.announce.timer))},_=[],[L,z]=jy(N=>{m=N},(N,O=!0)=>{if(h.phase==="left")return;let G=b.get(N);G?.connectedPeer&&jd(G,G.connectedPeer),ni(b),O&&f()},E,{clientId:s,appId:u,roomId:a,...c.password===void 0?{}:{password:c.password},...c.maxUsers===void 0?{}:{maxUsers:c.maxUsers},...c.use===void 0?{}:{use:c.use},...c.identity===void 0?{}:{identity:c.identity},...c.maxReceiveBytes===void 0?{}:{maxReceiveBytes:c.maxReceiveBytes},onBeforeLeave:()=>{h.phase==="active"&&(h={phase:"leaving-flush"}),v(_);let N=lf(r,u),O={phase:"leaving",finalizeCleanup:E},G=N.get(a);if((!G||G.phase!=="occupied"||G.room===L)&&N.set(a,O),g!==a){let U=N.get(g);(!U||U.phase!=="occupied"||U.room===L)&&N.set(g,O)}}});try{let N=z.localEndpointP.then(H=>H.peerId);N.catch(Qe);let O=H=>{h.phase!=="left"&&z.emitError(H)},G={config:c,appId:u,roomId:a,peerId:""},U=z.effectiveRoomIdP?.then(H=>{if(g=H,G.roomId=H,H!==a&&h.phase==="active"){let ie=lf(r,u),ne=ie.get(H);ne?.phase==="leaving"&&ne.finalizeCleanup(),ie.has(H)||ie.set(H,{phase:"occupied",room:L})}return H});U?.catch(Qe);let W=H=>{let ie=U?U.then(H):H(a);return ie.catch(Qe),ie},B=W(H=>ga(I(H))),Y=Yt([U??Promise.resolve(a),N]).then(([H,ie])=>(y=ie,G.peerId=ie,ga(da(I(H),ie))));Y.catch(Qe);let Q=W(H=>Mg(c.password??"",u,H)),Me=H=>async(ie,ne,P)=>({type:ie.type,sdp:await H(Q,ie.sdp,Sy(ie.type,ne,P))}),we=Me(Eg),De=Me(Tg),_e=!1,Be=!1,{checkout:de,getOffers:J,claimLeased:Se,reclaimLeased:Le,destroy:q}=Ay(()=>Qd(!0,c)),se=async(H,ie,ne)=>{let P=await H.getOffer();if(!P||P.type!=="offer")throw Ve("failed to get offer for peer");return(await De(P,ie,ne)).sdp},ge=(H,ie)=>{if(M()){H.destroy();return}let ne=ao(b,ie);if(ne.connectedPeer&&ne.connectedPeer!==H){if(Zd(ne.connectedPeer)!=="stale"){H.destroy();return}Ta(ne)}wy(ne,H),m(H,ie),Ri(ne),H.isDead&&ne.connectedPeer===H&&(jd(ne,H),ni(b))},x=!!c.passive,te=Qe,be=Qe;f=()=>{te(),!(x||!_e||Be)&&(Be=!0,queueMicrotask(()=>{Be=!1,h.phase==="active"&&be()}))};let V=(H,ie)=>{if(h.phase==="left")return;let ne=b.get(ie);ne?.connectedPeer===H&&(Ta(ne),ni(b),f())},{handleMessage:K,dialPeer:ae}=Ty({appId:u,getRoomId:()=>g,config:c,peerStates:b,getRootTopicPlaintext:()=>I(g),rootTopicP:B,selfTopicP:Y,toPlain:we,toCipher:De,isLeaving:M,onError:O,checkoutOffers:de,claimLeasedOffer:Se,reclaimLeasedOffer:Le,encryptOffer:se,initPeer:Qd,connectPeer:ge,disconnectPeer:V,announceIntervals:R,announceIntervalMs:cf,getSelfIdNow:()=>y,selfIdP:N,onPeerDiscovered:H=>{z.canConnectPeer(H)&&z.getScaleProvider()?.notePeerDiscovered(H)&&te()},shouldConnectPeer:(H,ie)=>z.canConnectPeer(H)&&(z.getScaleProvider()?.shouldConnectPeer(H,ie)??!0)});te=()=>{let H=z.getScaleProvider();if(!(M()||x||!H))for(let ie of H.getTargetNeighbors())ae(ie)};let ce=e(c);_=(Array.isArray(ce)?ce:[ce]).map(H=>{let ie=Promise.resolve(H);return ie.catch(Qe),{rawItem:H,relayP:ie,leaseReleased:!1,subscription:{phase:"booting"},announce:{phase:"waiting"},gen:0,intervalMs:cf,attempts:0,errors:0,initial:"pending"}});let ke=H=>{H.leaseReleased||(H.leaseReleased=!0,ry(H.rawItem))};S=()=>{if(!(h.phase==="left"&&h.relaysStopped)){h={phase:"left",relaysStopped:!0},v(_);for(let H of _){let ie=H.subscription;H.subscription={phase:"closed"},H.gen+=1,H.announce={phase:"closed"},ie.phase==="subscribed"&&ie.unsub(),ie.phase!=="subscribing"&&ke(H)}q()}};let Pe=_.length,Ue=H=>{p==="error-reported"||z.hasSetupFailed()||M()||(p="error-reported",queueMicrotask(()=>{!M()&&!z.hasSetupFailed()&&O({code:"relay-failed",message:An(H,"all signaling relays failed"),appId:u,roomId:g,...H!==void 0?{cause:H}:{}})}))},F=H=>{p==="unconfirmed"&&Pe>0&&_.every(ie=>ie.subscription.phase==="boot-failed")&&Ue(H)},w=(H,ie)=>{switch(H.subscription.phase){case"booting":case"subscribing":H.subscription={phase:"boot-failed"},F(ie);return;case"subscribed":case"closed":case"boot-failed":return;default:vt(H.subscription)}};_.forEach(H=>{let ie=H.relayP[er];typeof ie=="function"&&ie().then(ne=>{ne&&w(H,ne)})});let j=_.map(async(H,ie)=>{let ne,P;try{[ne,P]=await Yt([B,Y])}catch{return H.subscription={phase:"closed"},ke(H),Qe}if(M())return H.subscription={phase:"closed"},ke(H),Qe;let X;try{X=await H.relayP}catch(ee){return w(H,ee),ke(H),Qe}if(M())return H.subscription={phase:"closed"},ke(H),Qe;H.subscription={phase:"subscribing"};try{let ee=await t(X,ne,P,K(ie),le=>N.then(ye=>J(le,(Ee,Ce)=>se(Ee,ye,Ce))),G),fe=le=>le.subscription.phase==="closed";return M()||fe(H)?(ee(),H.subscription={phase:"closed"},ke(H),Qe):(H.subscription={phase:"subscribed",unsub:ee},p==="unconfirmed"&&(p="healthy"),ee)}catch(ee){return H.subscription={phase:"boot-failed"},ke(H),F(ee),Qe}});return x||Yt([B,Y]).then(([H,ie])=>{if(M())return;let ne=(X,ee)=>!M()&&X.announce.phase==="active"&&X.gen===ee,P=async(X,ee,fe,le)=>{if(!ne(ee,le))return;let ye,Ee=ee.initial==="pending";try{ye=await i(X,H,ie,G),ee.errors=0,Ee&&(ee.initial="succeeded")}catch(Fe){if(M()||ee.announce.phase==="closed")return;if(ee.errors===0&&c.relayConfig?.warnOnRelayFailure!==!1&&Wn(`announce failed - ${An(Fe,"")}`),ee.errors+=1,Ee){ee.initial="failed";let Ne=_.some(Te=>Te.initial==="succeeded"),Xe=Pe>0&&_.every(Te=>Te.subscription.phase==="boot-failed"||Te.announce.phase!=="waiting"&&Te.initial!=="pending");!Ne&&Xe&&Ue(Fe)}}if(!ne(ee,le))return;if(typeof ye=="number")R[fe]=ye,ee.intervalMs=ye;else if(typeof ye=="object"&&ye!==null){if("stopAnnouncing"in ye){ee.announce={phase:"closed"};return}ee.intervalMs=ye.nextAnnounceMs,_e||=ye.reannounceOnDisconnect===!0}let Ce=ee.attempts++,Ie=F1[Ce]??(Ce===3&&typeof ye=="object"?cf:void 0),rt=typeof Ie=="number"?Math.min(ee.intervalMs,Ie):ee.intervalMs,$=setTimeout(()=>{ee.announce.phase==="active"&&ee.announce.timer===$&&(ee.announce.timer=null),P(X,ee,fe,le)},rt);Ft($),ee.announce.phase==="active"?ee.announce.timer=$:clearTimeout($)};be=()=>{v(_),_.forEach((X,ee)=>{if(X.subscription.phase!=="subscribed"||X.announce.phase==="closed")return;let fe=++X.gen;X.attempts=0,X.announce={phase:"active",timer:null},X.relayP.then(le=>{le&&ne(X,fe)&&P(le,X,ee,fe)},Qe)})},j.forEach((X,ee)=>{let fe=_[ee];fe&&X.then(le=>{if(M()||le===Qe||fe.announce.phase!=="waiting")return;let{gen:ye}=fe;fe.announce={phase:"active",timer:null},fe.relayP.then(Ee=>{Ee&&ne(fe,ye)&&P(Ee,fe,ee,ye)},Qe)},Qe)})},Qe),z.setOnScaleTargetsChanged(H=>{if(!M()&&!x)for(let ie of H)ae(ie)}),lf(r,u).set(a,{phase:"occupied",room:L}),L}catch(N){throw h={phase:"left",relaysStopped:!1},S(),L.leave().catch(Qe),N}})};var B1=6e4,Pu=(n,e,t,i)=>({kind:e,appId:n.appId,roomId:n.roomId,rootTopic:t,selfTopic:i,peerId:n.peerId}),uf=({defaultConfig:n,steadyAnnounceIntervalMs:e=B1,reannounceOnDisconnect:t=!0,init:i,subscribeTopic:s,publishTopic:r})=>Qy({...n===void 0?{}:{defaultConfig:n},init:i,subscribe:async(o,a,l,c,u,d)=>{let h=!1,p=(f,S)=>{if(!h)try{Promise.resolve(r(o,f,S,Pu(d,"signal",a,l))).catch(Qe)}catch{}},g=(f,S)=>{if(!h)return c(f,S,p)},y=await s(o,l,g,Pu(d,"self",a,l)),m;try{m=await s(o,a,g,Pu(d,"root",a,l))}catch(f){throw h=!0,y(),f}return()=>{h||(h=!0,y(),m())}},announce:async(o,a,l,c)=>{let u=await r(o,a,{peerId:c.peerId},Pu(c,"announce",a,l));return typeof u=="number"?u:typeof u=="object"&&u!==null?"stopAnnouncing"in u?u:{nextAnnounceMs:u.nextAnnounceMs??e,reannounceOnDisconnect:u.reannounceOnDisconnect??t}:{nextAnnounceMs:e,reannounceOnDisconnect:t}}});var gf=Object.freeze,Ts=0xfffffffffffffffffffffffffffffffffffffffffffffffffffffffefffffc2fn,Ia=0xfffffffffffffffffffffffffffffffebaaedce6af48a03bbfd25e8cd0364141n,l0=0x79be667ef9dcbbac55a06295ce870b07029bfcdb2dce28d959f2815b16f81798n,u0=0x483ada7726a3c4655da4fbfc0e1108a8fd17b448a68554199c47d08ffb10d4b8n,k1=gf({p:Ts,n:Ia,h:1n,a:0n,b:7n,Gx:l0,Gy:u0}),gi=32,e0=n=>n instanceof Uint8Array||ArrayBuffer.isView(n)&&n.constructor.name==="Uint8Array"&&n.BYTES_PER_ELEMENT===1,Xn=(n,e,t="")=>{if(e0(n)&&(e===void 0||n.length===e))return n;let i=e0(n),s=e!==void 0?` of length ${e}`:"",r=i?`length=${n.length}`:`type=${typeof n}`,o=(t?`"${t}" `:"")+"expected Uint8Array"+s+", got "+r;throw i?new RangeError(o):new TypeError(o)},t0=(n,e)=>{if(typeof n!="boolean")throw new TypeError(`"${e}" expected boolean, got type=${typeof n}`);return n},z1=n=>Uint8Array.from(n),ff=(n,e,t)=>z1(Xn(n,t,e)),h0=(n,e)=>n.toString(16).padStart(e,"0"),V1=Array.from({length:256},(n,e)=>h0(e,2)),d0=n=>{let e=[],t="";for(let i of Xn(n))e.push(V1[i]),e.length===4096&&(t+=e.join(""),e.length=0);return t+e.join("")},f0=n=>{let e="hex invalid";if(typeof n!="string")throw new TypeError(e);if(n.length%2||!/^[\da-f]*$/i.test(n))throw new RangeError(e);let t=new Uint8Array(n.length/2);for(let i=0,s=0;i<t.length;i++,s+=2){let r=n.charCodeAt(s),o=n.charCodeAt(s+1);t[i]=((r&15)+(r>>6)*9)*16+(o&15)+(o>>6)*9}return t},n0=()=>{let n=globalThis?.crypto?.subtle;if(n)return n;throw new Error("crypto.subtle must be defined, consider polyfill")},uo=(...n)=>{let e=0;for(let s of n)e+=Xn(s).length;let t=new Uint8Array(e),i=0;for(let s of n)t.set(s,i),i+=s.length;return t},yf=(n=gi)=>{if(typeof n!="number")throw new TypeError('"len" expected number, got '+typeof n);if(!Number.isSafeInteger(n)||n<0)throw new RangeError('"len" expected non-negative safe integer, got '+n);let e=globalThis?.crypto;if(typeof e?.getRandomValues!="function")throw new Error("crypto.getRandomValues must be defined, consider polyfill");return e.getRandomValues(new Uint8Array(n))},H1=BigInt,Da=(n,e,t,i="bad number: out of range")=>{if(typeof n!="bigint")throw new TypeError("bad number: expected bigint, got "+typeof n);if(e<=n&&n<t)return n;throw new RangeError(i)},pt=(n,e=Ts)=>(n%=e)>=0n?n:e+n,Du=n=>pt(n,Ia),G1=(n,e)=>{if(n===0n)throw new Error("invert: expected non-zero number");if(e<=1n)throw new Error("invert: expected modulus > 1, got "+e);let t=pt(n,e),i=e,s=0n,r=1n;for(;t!==0n;){let a=i/t,l=i-t*a,c=s-r*a;i=t,t=l,s=r,r=c}if(i!==1n)throw new Error("invert: does not exist");return pt(s,e)},p0=n=>{let e=Y1[n];if(typeof e!="function")throw new Error("hashes."+n+" not set");return e},i0=(n,e,t)=>Xn(p0(n)(e,t),gi,"digest"),s0=async(n,e,t)=>Xn(await p0(n)(e,t),gi,"digest");var hf=n=>{if(n instanceof Es)return n;throw new TypeError("Point expected")},df="bad point: not on curve",m0=n=>pt(pt(n*n)*n+7n),r0=n=>Da(n,0n,Ts),Pa=n=>Da(n,1n,Ts),g0=n=>Da(n,1n,Ia),Lu=n=>!(n&1n),W1=n=>Uint8Array.of(Lu(n)?2:3),y0=n=>{let e=m0(Pa(n)),t=1n;for(let i=e,s=(Ts+1n)/4n;s>0n;s>>=1n)s&1n&&(t=t*i%Ts),i=i*i%Ts;if(pt(t*t)!==e)throw new Error("sqrt invalid");return new Es(n,Lu(t)?t:pt(-t),1n)},Es=class n{static BASE;static ZERO;X;Y;Z;constructor(e,t,i){this.X=r0(e),this.Y=Pa(t),this.Z=r0(i),gf(this)}static CURVE(){return k1}static fromAffine(e){let{x:t,y:i}=e;return t===0n&&i===0n?lo:new n(t,i,1n)}static fromBytes(e){Xn(e);let t=e.length,i=e[0],s=Iu(e,1,33);try{if(t===33&&(i===2||i===3)){let r=y0(s);return i===3?r.negate():r}if(t===65&&i===4)return new n(s,Iu(e,33,65),1n).assertValidity()}catch{throw new Error(df)}throw new Error(df)}static fromHex(e){return n.fromBytes(f0(e))}get x(){return this.toAffine().x}get y(){return this.toAffine().y}equals(e){let{X:t,Y:i,Z:s}=this,{X:r,Y:o,Z:a}=hf(e);return pt(t*a)===pt(r*s)&&pt(i*a)===pt(o*s)}is0(){return this.Z===0n}negate(){return new n(this.X,pt(-this.Y),this.Z)}double(){return this.add(this)}add(e){let{X:t,Y:i,Z:s}=this,{X:r,Y:o,Z:a}=hf(e),l=0n,c=7n,u=0n,d=0n,h=0n,p=pt(c*3n),g=pt(t*r),y=pt(i*o),m=pt(s*a),f=pt(t+i),S=pt(r+o);f=pt(f*S),S=pt(g+y),f=pt(f-S),S=pt(t+s);let M=pt(r+a);return S=pt(S*M),M=pt(g+m),S=pt(S-M),M=pt(i+s),u=pt(o+a),M=pt(M*u),u=pt(y+m),M=pt(M-u),h=pt(l*S),u=pt(p*m),h=pt(u+h),u=pt(y-h),h=pt(y+h),d=pt(u*h),y=pt(g+g),y=pt(y+g),m=pt(l*m),S=pt(p*S),y=pt(y+m),m=pt(g-m),m=pt(l*m),S=pt(S+m),g=pt(y*S),d=pt(d+g),g=pt(M*S),u=pt(f*u),u=pt(u-g),g=pt(f*y),h=pt(M*h),h=pt(h+g),new n(u,d,h)}subtract(e){return this.add(hf(e).negate())}multiply(e,t=!0){if(t0(t,"safe"),!t&&e===0n)return lo;if(g0(e),e===1n)return this;if(this.equals(ho))return tT(e).p;let i=lo,s=lo,r=this;for(let o=0;t?o<256:e>0n;o++)e&1n?i=i.add(r):t&&(s=s.add(r)),r=r.double(),e>>=1n;return i}multiplyUnsafe(e){return this.multiply(e,!1)}toAffine(){let{X:e,Y:t,Z:i}=this;if(i===0n)return{x:0n,y:0n};if(i===1n)return{x:e,y:t};let s=G1(i,Ts);if(pt(i*s)!==1n)throw new Error("inverse invalid");return{x:pt(e*s),y:pt(t*s)}}assertValidity(){if(this.is0())throw new RangeError("bad point: ZERO");let{x:e,y:t}=this.toAffine();if(Pa(e),Pa(t),pt(t*t)!==m0(e))throw new RangeError(df);return this}toBytes(e=!0){t0(e,"isCompressed");let{x:t,y:i}=this.assertValidity().toAffine(),s=os(t);return e?uo(W1(i),s):uo(Uint8Array.of(4),s,os(i))}toHex(e){return d0(this.toBytes(e))}},ho=new Es(l0,u0,1n),lo=new Es(0n,1n,0n);Es.BASE=ho;Es.ZERO=lo;var q1=(n,e,t)=>ho.multiply(e,!1).add(n.multiply(t,!1)).assertValidity(),ar=n=>H1("0x"+(d0(n)||"0")),Iu=(n,e,t)=>ar(n.subarray(e,t)),os=n=>f0(h0(Da(n,0n,2n**256n),gi*2)),X1=n=>{let e=ar(Xn(n,gi,"secret key"));return Da(e,1n,Ia,"invalid secret key: outside of range")};var o0="SHA-256",Y1={hmacSha256Async:async(n,e)=>{Xn(n,void 0,"key");let t=n0(),i=ff(e,"message");try{let s={name:"HMAC",hash:o0,length:n.length*8},r=await t.importKey("raw",n,s,!1,["sign"]);return new Uint8Array(await t.sign("HMAC",r,i))}finally{i.fill(0)}},hmacSha256:void 0,sha256Async:async n=>new Uint8Array(await n0().digest(o0,Xn(n,void 0,"message"))),sha256:void 0};var $1=n=>{if(n=n===void 0?yf(48):n,Xn(n),n.length<48||n.length>1024)throw new RangeError("expected 48-1024b");let e=pt(ar(n),Ia-1n);return os(e+1n)},K1=n=>e=>{let t=$1(e);return{secretKey:t,publicKey:n(t)}};var v0=n=>Uint8Array.from("BIP0340/"+n,e=>e.charCodeAt(0)),pf=(n,...e)=>{let t=i0("sha256",v0(n));return i0("sha256",uo(t,t,...e))},mf=(n,...e)=>s0("sha256Async",v0(n)).then(t=>s0("sha256Async",uo(t,t,...e))),vf=n=>{let e=X1(n),t=ho.multiply(e),{x:i,y:s}=t.assertValidity().toAffine(),r=Lu(s)?e:Du(-e),o=os(i);return{d:r,px:o}},xf=n=>Du(ar(n)),x0=(...n)=>xf(pf("challenge",...n)),_0=async(...n)=>xf(await mf("challenge",...n)),b0=n=>vf(n).px,J1=K1(b0),S0=(n,e,t)=>{let i=ff(n,"message"),{px:s,d:r}=vf(e);return{m:i,px:s,d:r,a:ff(t,"auxRand",gi)}},M0=n=>{let e=xf(n);if(e===0n)throw new Error("sign failed: k is zero");let{px:t,d:i}=vf(os(e));return{rx:t,k:i}},w0=(n,e,t,i)=>uo(e,os(Du(n+t*i))),T0="invalid signature produced",Z1=(n,e,t=yf(gi))=>{let{m:i,px:s,d:r,a:o}=S0(n,e,t),a=os(r^ar(pf("aux",o))),{rx:l,k:c}=M0(pf("nonce",a,s,i)),u=w0(c,l,x0(l,s,i),r);if(!A0(u,i,s))throw new Error(T0);return u},j1=async(n,e,t=yf(gi))=>{let{m:i,px:s,d:r,a:o}=S0(n,e,t),a=os(r^ar(await mf("aux",o))),{rx:l,k:c}=M0(await mf("nonce",a,s,i)),u=w0(c,l,await _0(l,s,i),r);if(!await R0(u,i,s))throw new Error(T0);return u},Q1=(n,e)=>n instanceof Promise?n.then(e):e(n),E0=(n,e,t,i)=>{let s=Xn(n,64,"signature"),r=Xn(e,void 0,"message"),o=Xn(t,gi,"publicKey"),a,l,c,u;try{let d=ar(o);a=y0(d),l=Pa(Iu(s,0,gi)),c=g0(Iu(s,gi,64)),u=uo(os(l),o,r)}catch{return!1}return Q1(i(u),d=>{try{let{x:h,y:p}=q1(a,c,Du(-d)).toAffine();return!(!Lu(p)||h!==l)}catch{return!1}})},A0=(n,e,t)=>E0(n,e,t,x0),R0=async(n,e,t)=>E0(n,e,t,_0),_f=gf({keygen:J1,getPublicKey:b0,sign:Z1,verify:A0,signAsync:j1,verifyAsync:R0}),eT=()=>{let n=[],e=ho,t=e;for(let i=0;i<33;i++){t=e,n.push(t);for(let s=1;s<128;s++)t=t.add(e),n.push(t);e=t.double()}return n},a0,c0=(n,e)=>{let t=e.negate();return n?t:e},tT=n=>{let e=a0||(a0=eT()),t=lo,i=ho;for(let s=0;s<33;s++){let r=Number(n&255n);n>>=8n,r>128&&(r-=256,n+=1n);let o=s*128,a=o+Math.abs(r)-1,l=s%2!==0,c=r<0;r===0?i=i.add(c0(l,e[o])):t=t.add(c0(c,e[a]))}if(n!==0n)throw new Error("invalid wnaf");return{p:t,f:i}};var nT="EVENT",iT=60,C0=Uint8Array.prototype.toHex,bf=typeof C0=="function"?n=>C0.call(n):n=>Array.from(n,e=>e.toString(16).padStart(2,"0")).join(""),P0=()=>Math.floor(Date.now()/1e3),I0=()=>Math.max(0,P0()-iT),Sf=()=>{let{secretKey:n,publicKey:e}=_f.keygen();return{secretKey:n,pubkey:bf(e)}},Mf=n=>{let e=2166136261;for(let t=0;t<n.length;t++)e=Math.imul(e^n.charCodeAt(t),16777619);return(e>>>0)%1e4+2e4},D0=async(n,e,t)=>{let i={kind:Mf(n),tags:[["x",n]],created_at:P0(),content:e,pubkey:t.pubkey},s=new Uint8Array(await crypto.subtle.digest("SHA-256",Ht(Pt([0,i.pubkey,i.created_at,i.kind,i.tags,i.content]))));return Pt([nT,{...i,id:bf(s),sig:bf(await _f.signAsync(s,t.secretKey))}])};var sT=n=>{throw Ve(`unreachable: ${String(n)}`)},fo=n=>(n!==null&&clearTimeout(n),null),Uu=kd(n=>n.socket,n=>{Rf(n),n.close?.()}),rT=5,L0=250,po=6e4,U0=9e5,Tf=5333,La=new Map,mo=new WeakMap,Ef=Od(),Bn=new WeakMap,F0=(n,e)=>`${n}\0${e}`,oT=n=>{let e=La.get(n);return e?e.signer??=Sf():Sf()},Ua=n=>{let e=mo.get(n);if(!e)return{phase:"healthy"};if(e.phase==="cooldown"&&Date.now()>=e.untilMs){let t={phase:"probation",lastDelayMs:e.delayMs};return mo.set(n,t),t}return e},aT=n=>{let e=Ua(n);switch(e.phase){case"retired":return U0;case"healthy":{let t=po;return mo.set(n,{phase:"cooldown",delayMs:t,untilMs:Date.now()+t}),t}case"cooldown":case"probation":{let t=e.phase==="cooldown"?e.delayMs:e.lastDelayMs,i=Math.min(Math.max(po,t*2),U0);return mo.set(n,{phase:"cooldown",delayMs:i,untilMs:Date.now()+i}),i}default:return sT(e)}},cT=n=>{Ua(n).phase==="probation"&&mo.set(n,{phase:"healthy"})},B0=n=>{let e=Ua(n);return e.phase==="cooldown"?Math.max(0,e.untilMs-Date.now()):0},wf=n=>({nextAnnounceMs:n}),lT={stopAnnouncing:!0},uT=n=>Ua(n).phase==="retired"?!1:(mo.set(n,{phase:"retired"}),Uu.evict(n),Rf(n),n.close?.(),!0),Af=n=>{n.flushWaiters.forEach(e=>e()),n.flushWaiters.clear()},Rf=n=>{let e=Bn.get(n);e&&(e.flushTimer=fo(e.flushTimer),e.retryTimer=fo(e.retryTimer),e.sync={phase:"unsynced"},Af(e),Bn.delete(n))},hT=(n,e,t)=>{let i=Bn.get(n);i||(i={subIds:[],topics:new Map,flushTimer:null,flushWaiters:new Set,sync:{phase:"unsynced"},retryTimer:null,retryMs:Tf},Bn.set(n,i));let s=i.topics.get(e),r=!s;s||(s=new Set,i.topics.set(e,s)),s.add(t),(r||i.sync.phase==="unsynced")&&O0(n,i)},dT=(n,e,t)=>{let i=Bn.get(n);if(!i)return!1;let s=i.topics.get(e);return!s||!s.delete(t)?!1:s.size>0?!0:(i.topics.delete(e),delete Ef.forRelay(n)[e],i.topics.size===0?(i.subIds.forEach(r=>n.send(Pt(["CLOSE",r]))),Rf(n),!0):(O0(n,i),!0))},O0=(n,e)=>{e.flushTimer===null&&(e.flushTimer=setTimeout(()=>{e.flushTimer=null;try{k0(n)}finally{Af(e)}},0))},fT=n=>{let e=Bn.get(n);return!e||e.flushTimer===null?Promise.resolve():new Promise(t=>{e.flushWaiters.add(t)})},k0=n=>{let e=Bn.get(n);if(!e||e.topics.size===0)return;e.flushTimer=fo(e.flushTimer),e.retryTimer=fo(e.retryTimer);let t=[...e.topics.keys()],i=[],s=I0();for(let a=0;a<t.length;a+=L0)i.push(t.slice(a,a+L0));for(;e.subIds.length>i.length;){let a=e.subIds.pop();a&&n.send(Pt(["CLOSE",a]))}let r=new Set,o=Date.now();i.forEach((a,l)=>{let c=e.subIds[l]??=bs(64);r.add(c),n.send(Pt(["REQ",c,{kinds:[...new Set(a.map(Mf))],since:s,"#x":a}]))}),e.sync={phase:"awaiting-eose",pendingSubIds:r,requestedAt:o},Af(e)},z0=n=>{let e=Bn.get(n);if(e&&e.topics.size>0&&!n.isClosed){if(B0(n)>0){G0(n,!0);return}k0(n),V0(n)}},V0=n=>{Object.entries(Ef.forRelay(n)).forEach(([e,{payload:t,getSigner:i}])=>{H0(n,e,t,!0,i)})},N0=(n,e)=>{let t=Ua(n);if(t.phase==="retired"||n.isClosed)return e?lT:void 0;let i=t.phase==="cooldown"?Math.max(0,t.untilMs-Date.now()):0;return i>0||n.socket?.readyState!==1?e?wf(Math.max(po,i)):void 0:null},H0=async(n,e,t,i,s)=>{let r=N0(n,i);if(r!==null)return r;let o=await D0(e,i?Pt({...Ln(t),nonce:bs(8)}):t,s()),a=N0(n,i);return a!==null?a:i&&!Bn.get(n)?.topics.has(e)?wf(po):(n.send(o),i?wf(po):void 0)},G0=(n,e)=>{let t=Bn.get(n);if(!t||t.topics.size===0||n.isClosed||t.retryTimer!==null&&!e)return;let i=e?B0(n):t.retryMs;t.retryMs=Math.min(t.retryMs*2,po),t.sync.phase==="synced"&&(t.sync={phase:"unsynced"}),t.retryTimer=fo(t.retryTimer),t.retryTimer=setTimeout(()=>{t.retryTimer=null,z0(n)},Math.max(i,Tf)),Ft(t.retryTimer)},W0=uf({init:n=>Nd(n,pT,rT,!0).map(e=>{let t=Uu.register(e,()=>{let i=Bd(e,s=>{let r=Ln(s);if(!Array.isArray(r))return;let[o,a,l,c]=r;if(o!=="EVENT"){if(o==="CLOSED"&&!Bn.get(i)?.subIds.includes(a))return;let u=`${jn}: relay failure from ${i.url} - `,d=o==="CLOSED"&&typeof l=="string"?l:c,h=o==="OK"&&l===!1,p=(h||o==="CLOSED")&&d?.startsWith("rate-limited:"),g=h&&d?.startsWith("duplicate:"),y=d&&/^(blocked|restricted|auth-required|pow):/.test(d);if(o==="OK"&&l===!0&&cT(i),(h||o==="CLOSED")&&y&&!uT(i))return;if(p)aT(i);else if(o==="EOSE"){let m=Bn.get(i);if(m&&m.sync.phase==="awaiting-eose"&&m.sync.pendingSubIds.delete(a)&&m.sync.pendingSubIds.size===0){let{requestedAt:f}=m.sync;m.retryTimer=fo(m.retryTimer),m.retryMs=Tf,m.sync={phase:"synced"},Date.now()-f>=1e3&&V0(i)}}o==="CLOSED"&&!y&&G0(i,!!p),!g&&n.relayConfig?.warnOnRelayFailure!==!1&&(o==="NOTICE"?console.warn(u+a):(h||o==="CLOSED")&&console.warn(u+d));return}if(l&&typeof l=="object"&&"content"in l){let u=Bn.get(i);if(u?.subIds.includes(a)&&l.tags){let d=l.tags.find(h=>Array.isArray(h)&&h[0]==="x");if(d?.[1]){let h=d[1];u.topics.get(h)?.forEach(p=>{p(h,l.content)})}}}},()=>z0(i));return i});return Uu.lease(t,t.ready)}),subscribeTopic:(n,e,t,i)=>{let s=F0(i.rootTopic,i.selfTopic),r=La.get(s);r?r.refs+=1:La.set(s,{refs:1,signer:null});let o=!1,a=(c,u)=>void t(c,u);hT(n,e,a);let l=()=>{if(o)return;o=!0;let c=La.get(s);c&&(c.refs<=1?La.delete(s):c.refs-=1),dT(n,e,a)};return i.kind==="root"?fT(n).then(()=>l):l},publishTopic:(n,e,t,{kind:i,rootTopic:s,selfTopic:r})=>{let o=typeof t=="string"?t:Pt(t),a=F0(s,r),l=()=>oT(a);return i==="announce"&&Bn.get(n)?.topics.has(e)&&(Ef.forRelay(n)[e]={payload:o,getSigner:l}),H0(n,e,o,i==="announce",l)}}),q0=()=>Uu.getSockets(),pT=["wss://bucket.coracle.social","wss://fanfares.nostr1.com","wss://no.str.cr","wss://nostr-01.yakihonne.com","wss://nostr-pub.wellorder.net","wss://nostr.azzamo.net","wss://nostr.chaima.info","wss://nostr.data.haus","wss://nostr.hifish.org","wss://nostr.liberty.fans","wss://nostr.overmind.lol","wss://nostr.sathoarder.com","wss://nostrelay.circum.space","wss://relay.angor.io","wss://relay.ditto.pub","wss://relay.dwadziesciajeden.pl","wss://relay.fundstr.me","wss://relay.guggero.org","wss://relay.masize.com","wss://relay.minibolt.info","wss://relay.mostro.network","wss://relay.nostr.com","wss://relay.nostr.net","wss://relay.nostrhub.fr","wss://relay.notoshi.win","wss://relay.primal.net","wss://relay.snort.social","wss://relay.wavlake.com","wss://soloco.nl","wss://yabu.me"];var X0="ABCDEFGHJKLMNPQRSTUVWXYZ23456789",mT="arc-meridian-v1-",Y0=()=>Array.from(crypto.getRandomValues(new Uint8Array(12)),n=>X0[n%32]).join(""),Cf=n=>n.match(/.{1,4}/g).join("-");function Pf(n){let e=n.split("#room=").at(-1).replace(/[\s-]/g,"").toUpperCase();return e.length===12&&[...e].every(t=>X0.includes(t))?e:""}function gT(n){let e={};for(let i of["h","walk","j","d","u","q"])e[i]=n?.[i]===!0;for(let i of["x","z"])e[i]=Number.isFinite(n?.[i])?vi(n[i],-1,1):0;let t=Math.max(1,Math.hypot(e.x,e.z));return e.x/=t,e.z/=t,e}var Fu=class{constructor(e,t,i){this.host=e,this.code=t,this.cb=i;let s=this.session=W0({appId:"ancient-arc-play-2026-v1",identity:"none",password:t,maxUsers:2,maxReceiveBytes:16384,relayConfig:{urls:["wss://bucket.coracle.social","wss://nostr.hifish.org","wss://nostr.sathoarder.com","wss://relay.primal.net"]}},mT+t),r=this.wire=s.makeAction("pair"),o=a=>r.send(a).catch(()=>{});e?queueMicrotask(()=>{this.dead||this.cb.ready()}):this.timeout=setTimeout(()=>this.fail("No host responded. Check the code or try another network."),36e3),s.onPeerJoin(({peerId:a})=>{!e&&!this.online&&o({type:"join",version:1})}),s.onPeerLeave(({peerId:a})=>{a===this.partner&&this.fail("Partner left the room. The host keeps the last checkpoint.")}),s.onError(a=>{!this.online&&a.code==="relay-failed"&&!this.retry&&(this.cb.status("Reconnecting to matchmaking\u2026"),this.retry=setTimeout(()=>{this.retry=null,!(this.online||this.dead)&&(Object.values(q0()).some(l=>l.readyState===1)?e?this.cb.ready():this.cb.status("Connecting to the host\u2026"):this.fail("Matchmaking is unreachable. Check your network and try again."))},14e3))}),r.onMessage((a,{peerId:l})=>{if(!(this.dead||!a||typeof a!="object"||this.partner&&this.partner!==l)){if(!this.online){if(e?a.type!=="join"||a.version!==1:a.type!=="welcome")return;clearTimeout(this.timeout),clearTimeout(this.retry),this.partner=l,this.online=!0,this.last=performance.now(),e&&o({type:"welcome"}),this.cb.start(),this.timer=setInterval(()=>{performance.now()-this.last>24e3?this.fail("Partner disconnected. The host keeps the last checkpoint."):this.send({type:"alive"})},3e3);return}if(this.last=performance.now(),this.host&&a.type==="input"){let c=this.input||{},u=gT(a.i);for(let d of["j","d","u","q"])u[d]=u[d]||c[d]||!1;this.input=u,this.inputTime=this.last}!this.host&&a.type==="world"&&Number.isInteger(a.s?.n)&&a.s.n>=0&&a.s.n<=36&&a.s.ps?.length===2&&this.cb.state(a.s)}})}send(e){return this.online?(this.wire.send(e,{target:this.partner}).catch(()=>{}),!0):!1}read(){if(!this.input||performance.now()-this.inputTime>450)return{x:0,z:0};let e=this.input;return this.input={...e,j:!1,u:!1,d:!1,q:!1},e}fail(e){this.dead||(this.close(),this.cb.fail(e))}close(){this.dead=!0,this.online=!1,clearTimeout(this.timeout),clearTimeout(this.retry),clearInterval(this.timer),this.session.leave().catch(()=>{})}};var Nf="meridian-browser-v1",qt="menu",Ci=Jm(),Pi,on,Nu,$0=0,Lf=0,Fa=0,Uf="",Ff="",Bu=0,cr=ot("modal"),Bf=()=>qt!=="menu"&&!cr.open,lr=Zm(()=>qt,Bf,Z0),yT=()=>({x:0,z:0}),As=!1,If="",Df="";function K0(){if(!(!Bf()||!on.s.b||on.d.kind!==4)&&(As=!As,As))for(let n=0;n<2;n++)Qi(n),Zn[n].top=!0}ot("hint").onclick=K0;window.addEventListener("keydown",n=>{!n.repeat&&n.code==="KeyH"&&K0()});function J0(){try{let n=JSON.parse(localStorage.getItem(Nf));if(Number.isInteger(n?.slot)&&n.slot>=0&&n.slot<=72&&Number.isFinite(n.elapsed))return n}catch{}return{slot:0,elapsed:0}}function vT(n){if(!(qt!=="local"&&qt!=="host"))try{localStorage.setItem(Nf,JSON.stringify({slot:n.n*2+Number(n.cross),elapsed:n.elapsed}))}catch{}}function Ou(){document.body.classList.toggle("touch",Ci),document.body.classList.toggle("split",qt==="local"),ot("touchBtn").setAttribute("aria-pressed",Ci),document.querySelectorAll("svg").forEach(n=>n.setAttribute("viewBox","0 0 24 24"))}Ou();ot("touchBtn").onclick=()=>{lr.clear(),document.exitPointerLock?.(),Ci=!Ci,Ou()};ot("full").onclick=async()=>{let n=document.documentElement;try{if(document.fullscreenElement||document.webkitFullscreenElement)await(document.exitFullscreen||document.webkitExitFullscreen).call(document);else if(n.requestFullscreen||n.webkitRequestFullscreen)await(n.requestFullscreen||n.webkitRequestFullscreen).call(n);else throw Error("No fullscreen API")}catch{Na("Fullscreen","<p>This browser controls fullscreen. On iPhone, use Share \u2192 Add to Home Screen and launch the game from its icon. On desktop, try F11.</p>")}};function Na(n,e,t=[]){lr.clear(),document.exitPointerLock?.(),ot("body").innerHTML="<h2>"+n+"</h2>"+e;for(let[i,s]of t){let r=document.createElement("button");r.textContent=i,r.onclick=()=>{cr.close(),s()},ot("body").append(r)}cr.open||cr.showModal()}ot("close").onclick=()=>cr.close();cr.onclose=()=>{lr.clear(),Lf=performance.now()};ot("helpBtn").onclick=()=>Na("How to play","<p>Stand together on the red and blue plates. Follow the gold arrows when the path opens. Both players must reach the green crystal.</p><table><tr><th>Action</th><th>Red</th><th>Blue</th></tr><tr><td>Move</td><td>WASD</td><td>Arrows</td></tr><tr><td>Jump</td><td>Space</td><td>Num 1 / R Alt</td></tr><tr><td>Dash</td><td>Left Ctrl</td><td>Right Ctrl</td></tr><tr><td>Use</td><td>E</td><td>Enter</td></tr><tr><td>View</td><td>Tab</td><td>Num 9</td></tr><tr><td>Recall</td><td>Q</td><td>Num 7</td></tr><tr><td>Look</td><td>Mouse</td><td>Num 4/6/8/2</td></tr><tr><td>Recenter</td><td>R</td><td>Num 5</td></tr></table><p>Online, either key set controls your character. Hold jump to glide. On touch, move with the stick and swipe the scene to look. Back returns you to a checkpoint. View toggles the puzzle map. Click the game to capture your mouse. Escape releases it.</p>");ot("menuBtn").onclick=Z0;function Z0(){if(qt==="menu")return;let n=[];qt!=="join"&&on.s.b&&n.push(["Reset this puzzle",()=>on.reset()]),qt==="host"&&n.push(["Copy invite link",Q0]),n.push([qt==="local"?"Return to lobby":"Leave room",Ba]),Na("The Meridian","<p>"+(qt==="local"?"Local split-screen is paused.":"Your partner can keep playing while this menu is open.")+" Progress saves after each puzzle and crossing.</p>",n)}function Ba(){qt="menu",lr.clear(),document.exitPointerLock?.(),Pi?.close(),Pi=null,location.hash&&history.replaceState(null,"",location.pathname+location.search),ot("hud").hidden=ot("menuBtn").hidden=ot("room").hidden=!0,ot("home").hidden=ot("shade").hidden=ot("lobby").hidden=ot("helpBtn").hidden=!1;let n=J0();ot("new").hidden=!n.slot,ot("resume").textContent=n.slot?"Continue  \xB7  "+(n.slot===72?"Sun Gate":"Court "+(Math.floor(n.slot/2)+1)+" of 36"):"Two players  \xB7  36 trials  \xB7  One Sun Gate",on?.enter(0,!1,0),Ou(),Nu?.invalidate()}ot("new").onclick=()=>Na("Restart the climb?","<p>This clears your saved checkpoint on this browser.</p>",[["Clear checkpoint",()=>{try{localStorage.removeItem(Nf)}catch{}Ba()}]]);function j0(n){let e=J0();qt=n,Uf="",Ff="",Fa=0,Bu=performance.now(),n!=="join"&&on.enter(Math.floor(e.slot/2),e.slot%2===1,e.elapsed),ot("hud").hidden=ot("menuBtn").hidden=!1,ot("lobby").hidden=ot("shade").hidden=!0,Ol.forEach((t,i)=>{t.hidden=qt!=="local"&&i!==(qt==="host"?0:1),Qi(i)}),Ou(),lr.clear(),Nu.invalidate()}ot("local").onclick=()=>j0("local");function Rs(n){ot("status").textContent=n}function Of(n,e=""){ot("home").hidden=!0,ot("room").hidden=!1,ot("roomTitle").textContent=n?"Your room":"Join a room",ot("code").readOnly=n,ot("code").value=e?Cf(e):"",ot("connect").textContent=n?"Copy invite link":"Join game",ot("connect").disabled=n,Rs(n?"Opening a room\u2026":"Enter a code or paste an invite link. The host plays red and you play blue."),!n&&!e&&ot("code").focus()}async function Q0(){let n=location.origin+location.pathname+"#room="+Pi.code;try{await navigator.clipboard.writeText(n),Rs("Link copied. Keep this tab open while your partner joins.")}catch{ot("code").select(),Rs("Share the selected code with your partner.")}}function ev(n,e){ot("connect").disabled=!0,Rs(n?"Opening a room\u2026":"Connecting to the host\u2026");let t=i=>{if(Pi?.close(),qt!=="menu"){Ba(),Na("Room closed","<p>"+i+"</p>");return}n&&(ot("connect").textContent="Try again"),Rs(i),ot("connect").disabled=!1};try{Pi=new Fu(n,e,{status:Rs,ready(){ot("connect").disabled=!1,Rs("Waiting for your partner. Share the link or code and leave this tab open.")},start(){j0(n?"host":"join")},state(i){Bu=performance.now();let s=on.s;if(s.n===i.n&&s.cross===i.cross){let r=s.ps[1],o=i.ps[1];Math.hypot(r.x-o.x,r.z-o.z)<2.6&&!o.back&&(o.x+=(r.x-o.x)*.52,o.z+=(r.z-o.z)*.52)}on.s=i},fail:t})}catch{t("This browser could not open WebRTC. Try a recent Chrome, Firefox, Edge or Safari browser.")}}ot("host").onclick=()=>{let n=Y0();Of(!0,n),ev(!0,n)};ot("join").onclick=()=>Of(!1);ot("back").onclick=Ba;ot("room").onsubmit=n=>{if(n.preventDefault(),ot("code").readOnly){Pi&&!Pi.dead?Q0():ot("host").click();return}let e=Pf(ot("code").value.trim());if(!e){Rs("Enter a 12-character room code or an invite link.");return}ot("code").value=Cf(e),ev(!1,e)};var xT=n=>n.n===36?"Sun Gate":String(n.n+1).padStart(2,"0")+" / 36   \xB7   "+(n.cross?"Crossing":on.d.title);function _T(){let{s:n,d:e}=on,t=n.n+"-"+n.cross;if(t!==Uf&&(n.finish||(Qi(0),Qi(1),Uf=t),As=!1,Df=""),ot("hint").hidden=!n.b||e.kind!==4,on.highlight=-1,!ot("hint").hidden){let i=n.b.v.join("");if(i!==Df){let r=Wf(n.b.v,e.cols)?.[0],o=e.rows-Math.floor(r/e.cols),a=r%e.cols+1;If={i:r,text:r===void 0?"Reset this puzzle from the menu":"Use the gold disc  \xB7  Row "+o+" from top, column "+a+" from left"},Df=i}As&&(on.highlight=If.i),ot("hint").textContent=As?"Hide hint":Ci?"Hint":"H  \xB7  Hint",ot("hint").setAttribute("aria-pressed",As)}ot("objective").querySelector("small").textContent=n.done?"Climb complete":xT(n),ot("objective").querySelector("strong").textContent=qt==="join"&&performance.now()-Bu>2700?"Waiting for host\u2026":As&&n.notice<=0?If.text:on.hint(),ot("progress").style.width=100*(n.n+Number(n.cross))/36+"%",ot("record").textContent=n.b?.log.join(`
`)||"",Ol.forEach((i,s)=>{if(i.hidden)return;let r=n.ps[s],o=s&&qt==="local",a=n.b,l=r.back>0?"Back at checkpoint":r.arrived?"Waiting for partner":n.done?"Open the menu to return":n.n===36?"":n.cross?Ci?"":(o?"Num 1":"Space")+"  jump  \xB7  Hold to glide":e.kind===0?Ci?"":"P"+(s+1)+"  \xB7  "+(s?"Blue":"Red"):a&&bo(r,e,a)>=0?Ci?"":(o?"Enter":"E")+"  use":"";!Ci&&a&&(l+=(l?"   /   ":"")+(o?"Num 9":"Tab")+"  view   \xB7   "+(o?"Num 7":"Q")+"  recall"),i.querySelector(".keys").textContent=l,i.querySelector(".view").hidden=!a,i.querySelector(".use").hidden=!a||!e.kind,i.querySelector(".view").textContent=Zn[s].top?"3D":"View"})}function bT(n,e){if(qt==="menu"||cr.open&&qt==="local")return;let t=Bf()?lr.read(qt==="join"?1:0,n):yT();if(qt==="join"){let r=JSON.stringify(t);if((e>=Fa||Ff!==r&&(t.j||t.d||t.u||t.q||!t.x&&!t.z))&&(Pi.send({type:"input",i:t}),Ff=r,Fa=e+33),on.s.done||e-Bu>750)return}else var i=qt==="local"?lr.read(1,n):Pi.read();let s=Math.ceil(n*80);for(let r=0;r<s;r++){qt==="join"?(on.s.time+=n/s,on.move(1,t,n/s)):on.tick(n/s,[t,i]);for(let o of[t,i])o&&(o.j=o.d=o.u=o.q=!1)}qt==="host"&&e>=Fa&&(Pi.send({type:"world",s:on.s}),Fa=e+40)}function tv(n){let e=Math.max(0,Math.min(.12,(n-Lf)/1e3));Lf=n,$0+=e,bT(e,n),qt!=="menu"&&_T(),Nu.draw(e,$0,qt,Zn,Ci),requestAnimationFrame(tv)}async function ST(){let n=Pf(location.hash),e=await Wm();on=new za(e.data,0,0,vT),Nu=Km(ot("world"),e,on),Ba(),ot("load").hidden=!0,n&&Of(!1,n),requestAnimationFrame(tv)}ST().catch(n=>{console.error(n),ot("load").textContent="The hall could not open. Check your connection and enable WebGL 2, then reload."});
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)

@noble/secp256k1/index.js:
  (*! noble-secp256k1 - MIT License (c) 2019 Paul Miller (paulmillr.com) *)
*/
