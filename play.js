var{abs:Jt,hypot:pr,sin:Fi,cos:fr,max:us,min:xi,PI:jf}=Math,$n=(n,e,t)=>xi(t,us(e,n)),Kn=jf/180,wo=9.09,Xa=wo-.44,$f=()=>({x:0,z:0}),Kf=(n,e)=>({x:n?2:-2,y:0,z:e,vy:0,dir:0,g:!0,speed:0,grace:.1,dash:0,cd:0,step:-1,glide:!1,slide:!1,arrived:!1,vent:-1}),Jf=n=>n.x+7*n.y,ju=(n,e)=>n.some(t=>Jf(t)===Jf(e)),$a=(n,e,t)=>Jt(n%t-e%t)+Jt(Math.floor(n/t)-Math.floor(e/t));function Qf(n,e){let t;for(let i=0;i<1<<e;i++){let s=n.slice(),r=[];for(let o=0;o<s.length;o++)if(o<e?i&1<<o:s[o-e]){r.push(o);for(let a=0;a<s.length;a++)$a(o,a,e)<=1&&(s[a]^=1)}!s.some(Boolean)&&(!t||r.length<t.length)&&(t=r)}return t}function Zf(n){return{v:n.value.slice(0,n.nodes.length),boxes:n.blocks.map(e=>({...e})),towers:[Array.from({length:n.count},(e,t)=>n.count-t),[],[]],last:-1,prev:-1,hold:0,progress:0,lock:n.kind===1?.9+n.count*.87:0,log:[],rev:0}}var Qu=n=>{let e=n.b.progress,t=[[0,2,3,1,5][e],[2,3,5,4,0][e]];return n.n>=12&&n.n<24?t.reverse():t},eh=(n,e)=>{let t=0;for(;t<e.nodes.length-1&&n.v[t]===e.goal[t];)t++;return t},Mo=(n,e)=>n.b.last===e?0:((n.time*(e===0?72:-61)*(1+.16*Math.floor(n.n/12))+e*80+n.b.progress*37)%360+360)%360,To=(n,e)=>xi(Mo(n,e),360-Mo(n,e))<37-Math.floor(n.n/12)*5,Eo=(n,e)=>{let t=e.count-n.lock/.87;return t>=0&&t<e.count&&t%1<.79?e.goal[Math.floor(t)]:-1},Ya=(n,e,t)=>e.v.slice(t*n.cols,(t+1)*n.cols).reduce((i,s,r)=>i+s*n.goal[t*n.cols+r],0),Ao=n=>({x:(n.x-3)*1.83,z:(n.y-3)*1.83});function Ja(n,e,t){return e.kind===5?Ao(n.boxes[t]):e.nodes[t]}function Ro(n,e,t){let i=e.kind===5?2.08:e.kind===6?2.15:1.64,s=-1;if(!n.g)return s;for(let r=0;r<e.nodes.length;r++){let o=Ja(t,e,r),a=pr(n.x-o.x,n.z-o.z);a<i&&(i=a,s=r)}return s}var Ka=class{constructor(e,t=0,i=0,s=()=>{}){this.data=e,this.save=s;for(let[r,o]of e.courts.entries()){if(r===36)break;o.traps=[],e.parts.forEach((a,l)=>{if(a.parent!==o.root||!/^(Flail|Sweeper|Teeth |Tripwire)/.test(a.name))return;let c=a.name==="Teeth 3"?o.traps.length:Math.round((a.p.z-11.5)/5);o.traps.push({id:l,i:c,name:a.name,...a.p})})}this.enter(Math.floor(t/2),t%2===1,i)}enter(e,t=!1,i=this.s?.elapsed||0){let s=this.data.courts[e];this.s={n:e,cross:t,time:0,elapsed:i,gate:0,done:!1,drop:[],b:e===36||t?null:Zf(s.board),ps:[0,1].map(r=>Kf(r,t?6:-5.35)),message:"",notice:0},t&&this.s.ps.forEach((r,o)=>r.x=o?1.12:-1.12),this.save(this.s)}get c(){return this.data.courts[this.s.n]}get d(){return this.c.board}say(e){this.s.message=e,this.s.notice=2}reset(){this.s.b&&(this.s.b=Zf(this.d),this.s.time=0,this.say("Puzzle reset"))}solve(){let e=this.s;e.cross=!0,e.unlocked=e.elapsed,e.finish=e.b,e.b=null,e.notice=0,this.save(e)}use(e,t){let{s:i,d:s}=this,r=i.b;if(!r||r.lock>0)return;if(t<0||t>=s.nodes.length){s.kind===4&&this.say("Stand on a disc, then use it");return}let{v:o,towers:a,boxes:l}=r,{count:c,goal:u,cols:d}=s,h=o.length;if(!(s.kind===4&&r.tap===t&&r.by!==e&&i.time-r.when<.18))switch(r.rev++,i.notice=0,r.tap=t,r.by=e,r.when=i.time,s.kind){case 1:if(r.progress%2!==e)return this.say("Your partner plays next");if(t!==u[r.progress])return r.progress=0,r.lock=.9+c*.87,this.say("Watch again");++r.progress===c&&this.solve();break;case 2:t<h-1&&(o[t]=(o[t]+1)%4),eh(r,s)===h-1&&this.solve();break;case 3:if(e!==Math.floor(t/d))return this.say("Use the weights on your own row");o[t]^=1,Ya(s,r,0)===s.red&&Ya(s,r,1)===s.blue&&this.solve();break;case 4:for(let p=0;p<h;p++)$a(t,p,d)<=1&&(o[p]^=1);o.every(p=>!p)&&this.solve();break;case 5:{let p=Ao(l[t]),y=p.x-i.ps[e].x,g=p.z-i.ps[e].z;if(pr(y,g)<.3)return this.say("Stand beside the crate");let m={...l[t]};if(Jt(y)>Jt(g)?m.x+=Math.sign(y):m.y+=Math.sign(g),xi(m.x,m.y)<0||us(m.x,m.y)>6||ju(l,m)||ju(s.walls,m))return this.say("Blocked. Push from another side");l[t]=m,l.every(f=>ju(s.docks,f))&&this.solve();break}case 6:if(e!==t||t===r.last)return;if(!To(i,t))return this.say("Time it with the green arc");if(r.last<0){r.last=t,r.hold=5.4-.46*Math.floor(i.n/12);return}r.last=-1,++r.progress===c&&this.solve();break;case 7:if(o[t]||t===r.last)return;r.last<0?r.last=t:u[t]===u[r.last]?(o[t]=o[r.last]=1,r.last=-1,o.every(Boolean)&&this.solve()):(r.prev=t,r.lock=1.17);break;case 8:o[t]=(o[t]+1)%4,o[(t+1)%h]=(o[(t+1)%h]+3)%4,o.every(p=>!p)&&this.solve();break;case 9:if(r.last===-1){a[t].length&&(r.last=t);return}if(a[t].at(-1)<a[r.last].at(-1))return this.say("Only smaller rings go on top");a[t].push(a[r.last].pop()),r.last=-1,a[2].length===c&&this.solve();break;case 10:if(t===r.last){o[t]=0,r.progress--,r.last=r.progress?o.indexOf(r.progress):-1;return}if(o[t]||(r.progress?$a(t,r.last,4)!==1:t!==u[0]))return this.say("Choose an adjacent unlit tile");if(t===u[1]&&r.progress<h-1)return this.say("Leave the end tile for last");o[t]=++r.progress,r.last=t,r.progress===h&&this.solve();break;case 11:{if(t<c){o[t]=o[t]%4+1;return}let p=o.slice(0,c),y=p.filter((m,f)=>u[f]===m).length,g=0;for(let m=1;m<=4;m++)g+=xi(p.filter(f=>f===m).length,u.slice(0,c).filter(f=>f===m).length);r.log.unshift(p.join("")+"   "+y+" exact   "+(g-y)+" misplaced"),r.log.length=xi(5,r.log.length),y===c&&this.solve()}}}board(e,t){let{s:i,d:s}=this,r=i.b,o=i.ps.map(a=>Ro(a,s,r));if(r.lock>0&&(r.lock=us(0,r.lock-e),r.lock||(r.last=r.prev=-1)),s.kind===0){let[a,l]=Qu(i);r.hold=o[0]===a&&o[1]===l?r.hold+e:0,r.hold>=1.2&&(r.hold=0,r.rev++,++r.progress===s.count&&this.solve())}else s.kind===6&&r.last>=0&&(r.hold-=e)<=0&&(r.last=-1,this.say("Try the next revolution"));for(let a=0;a<2&&i.b;a++)t[a].u&&this.use(a,o[a])}get tier(){return Math.floor(this.s.n/12)}step(e,t=this.s.time,i=this.s.n){let s=this.data.courts[i].steps[e],{x:r,y:o,z:a}=this.data.parts[s.id].p,l=Math.floor(i/12),c={x:r,y:o,z:a};if(s.mode===2&&(c.x=Fi(t*1.23*(1+l*.15)+e*1.41)*(2.18+l*.68)),s.mode===3&&(c.y=4.5*(1+$n(-1.5*fr(t*.79),-1,1))),s.mode===1&&i===this.s.n&&this.s.drop[e]!=null){let u=t-this.s.drop[e]-.93+l*.14;u<2.18&&(c.y-=u<0?.046*Fi(t*43):u<1.58?xi(8,14*u*u):4+4*fr((u-1.58)*jf/.6)),u>=0&&u<2.18&&(c.falling=!0)}return c}trap(e,t=this.s.time,i=this.s.n){let s=t*(1+.15*Math.floor(i/12)),r=e.i;return e.name==="Flail"?{tilt:41*Kn*Fi((s+r*1.51)*1.85)}:e.name==="Sweeper"?{yaw:(s+r*1.6)*79*Kn}:e.name==="Tripwire"?{hidden:Fi((s+r*1.2)*2.44)<=-.23}:{dy:($n(3*Fi((s+r*1.52)*2),-1,1)-1)*.69}}struck(e){for(let t of this.c.traps){let{hidden:i,tilt:s,yaw:r=0,dy:o=0}=this.trap(t),a=e.x-t.x,l=e.y-t.y-o,c=e.z-t.z;if(!i){if(s!=null){if(pr(a-Fi(s)*8.45,l+.86+fr(s)*8.45,c)<1.4)return!0}else if(t.name.startsWith("Teeth")){if(Jt(c)<.71&&Jt(a)<(t.name==="Teeth 3"?1.55:2.29)&&l<.91&&l>-.52)return!0}else if(Jt(Fi(r)*a+fr(r)*c)<.31&&Jt(fr(r)*a-Fi(r)*c)<3.91&&l<.15&&l>-1.6)return!0}}return!1}recall(e){let t=this.s,i=t.ps[e].arrived,s=t.ps[e]=Kf(e,i?44:t.cross?6.4:-5.35);!i&&t.cross&&(s.x=e?1.12:-1.12),i&&(s.y=this.c.rise,s.arrived=!0),s.back=.75}move(e,t,i){let{s,c:r}=this,o=s.ps[e],{x:a,z:l,j:c,h:u,q:d,d:h,walk:p}=t;if(d)return this.recall(e);if(o.back>0&&(o.back-=i),o.step>=0&&s.cross){let R=this.step(o.step),P=this.step(o.step,s.time-i);[2,3].includes(r.steps[o.step].mode)&&(o.x+=R.x-P.x,o.y+=R.y-P.y)}o.grace=o.g?.105:us(0,o.grace-i),c&&(o.buf=.14),o.buf>0&&o.grace>0&&(o.vy=9,o.g=!1,o.buf=o.grace=0,o.step=-1),o.buf=us(0,(o.buf||0)-i),o.cd=us(0,o.cd-i),o.dash=us(0,o.dash-i),pr(a,l)>.08&&!o.dash&&(o.dir=Math.atan2(a,l)),h&&!o.cd&&(o.dash=.235,o.cd=.62),o.glide=!!(u&&!o.g&&o.vy<=0&&!o.dash),o.slide=s.cross&&o.step>=0&&r.steps[o.step].mode===5;let y=p?2.2:o.glide?8.5:7.55,g=a*y,m=l*y;o.slide&&(g=a*5,m=11.6),o.dash&&(g=Fi(o.dir)*20,m=fr(o.dir)*20),o.speed=pr(g,m),o.x+=g*i,o.z+=m*i,(s.b||s.n===36&&s.gate<1)&&(o.x=$n(o.x,-Xa,Xa),o.z=$n(o.z,-Xa,Xa)),s.n===36&&!s.done&&((s.gate<1||Jt(o.x)>5.25)&&(o.z=xi(o.z,8.1)),o.z=xi(o.z,18));let f=o.y;o.vy=o.glide?-2.4:us(-36,o.vy-(o.dash?7:25)*i),o.y+=o.vy*i;let S=-100,T=-1;function _(R,P=-1){o.vy<=0&&R>S&&f>=R-.21&&o.y<=R+(o.slide?.34:.025)&&(S=R,T=P)}if(Jt(o.x)<=9.12&&Jt(o.z)<=9.12&&_(0),s.n===36&&Jt(o.x)<=6&&o.z>9&&_(0),s.cross&&(Jt(o.x)<=9.1&&Jt(o.z-48)<=9.1&&_(r.rise),r.steps.forEach((R,P)=>{let D=this.step(P),A=R.mode===5,v=s.n%12===3?30:17;D.falling||Jt(D.x-o.x)>R.w/2+.13||Jt(D.z-o.z)>(A?v:R.d)/2+.12||_(A?D.y-(o.z-D.z)*(v===30?6:4)/v:D.y,P)})),o.g=S>-99,o.step=T,o.g&&(o.y=S,o.vy=0,o.glide=!1,T>=0)){let R=r.steps[T];R.mode===1&&(s.drop[T]==null||s.time-s.drop[T]>3.1-.14*this.tier)&&(s.drop[T]=s.time),R.mode===4&&T!==o.vent&&o.z>=this.step(T).z-.2&&(o.vent=T,o.vy=s.n%12===5?13.75:15.5,o.g=!1,o.step=-1,o.grace=o.buf=0)}o.z<7&&(o.vent=-1),s.cross?o.arrived?(Jt(o.z-48)>9.45||Jt(o.x)>9.45||o.y<r.rise-3)&&this.recall(e):o.y<xi(0,r.rise)-4.2||Jt(o.x)>10||o.z<-9.42||o.z>57.5||this.struck(o)?this.recall(e):o.g&&o.z>=39.1&&Jt(o.x)<9&&Jt(o.y-r.rise)<.21&&(o.arrived=!0):(o.y<-3.5||Jt(o.x)>9.5||o.z<-9.45||o.z>9.45&&s.n!==36)&&this.recall(e)}tick(e,t=[$f(),$f()]){let i=this.s;if(!i.done){i.time+=e,i.elapsed+=e,i.notice-=e,i.finish&&i.elapsed-i.unlocked>1.15&&delete i.finish;for(let s=0;s<2;s++)this.move(s,t[s],e);i.n===36?((i.gate||i.ps.every((s,r)=>pr(s.x-(r?3:-3),s.z-2,s.y)<1.56))&&(i.gate=xi(1,i.gate+e*.44)),i.gate===1&&i.ps.every(s=>s.z>10.4&&Jt(s.x)<6&&s.y>-.2)&&(i.done=!0)):i.cross?i.ps.every(s=>s.arrived)&&this.enter(i.n+1):this.board(e,t)}}hint(){let{s:e,d:t}=this,i=e.b;if(e.done)return"Both travelers crossed in "+Math.floor(e.elapsed/60)+"m "+Math.floor(e.elapsed%60)+"s";if(e.notice>0)return e.message;if(e.n===36)return e.gate?"Walk through the Sun Gate together":"Stand on the two matching seals";if(e.cross)return e.finish?"Seal released  \xB7  Follow the gold arrows":this.c.hint;switch(t.kind){case 0:return"Hold both matching plates  \xB7  "+i.progress+"/"+t.count+"  \xB7  "+Math.round(i.hold/1.2*100)+"%";case 1:return i.lock>0?"Watch the sequence  \xB7  "+(Eo(i,t)+1||"\u2026"):"Repeat the flashes  \xB7  "+(i.progress%2?"Blue":"Red")+" next  \xB7  "+i.progress+"/"+t.count;case 2:return"Turn the prisms in order to reach the star";case 3:return"Balance your row  \xB7  Red "+Ya(t,i,0)+"/"+t.red+"   Blue "+Ya(t,i,1)+"/"+t.blue;case 4:{let s=i.v.length-i.v.reduce((o,a)=>o+a,0),r=i.tap!=null&&e.time-i.when<1.4?i.v.filter((o,a)=>$a(a,i.tap,t.cols)<=1).length:0;return s+"/"+i.v.length+" lit  \xB7  "+(r?r+" discs flipped  \xB7  Light every sun":"Light every sun  \xB7  Use flips a plus shape")}case 5:return"Push crates onto green rings from the opposite side";case 6:return"Stop both hands in green  \xB7  "+i.progress+"/"+t.count+(i.last>=0?"  \xB7  "+i.hold.toFixed(1)+" s":"");case 7:return"Reveal matching pairs of letters";case 8:return"Point every hand north. Adjacent gears turn backward";case 9:return i.last===-1?"Move the rings to the gold tower. Lift the top ring":"Choose a destination. Small rings go on top";case 10:return"Visit every tile once. Use the tip to undo";case 11:return"Find the code, then use TEST. Digits 1\u20134 can repeat"}}};var Cp=0,Bh=1,Pp=2;var kh=1,Ip=2,wi=3,qi=0,In=1,Dn=2,ji=0,Bs=1,Qi=2,Oh=3,zh=4,Dp=5,vs=100,Lp=101,Up=102,Np=103,Fp=104,Bp=200,kp=201,Op=202,zp=203,Sc=204,Mc=205,Vp=206,Hp=207,Gp=208,Wp=209,qp=210,Xp=211,Yp=212,$p=213,Kp=214,Yc=0,$c=1,Kc=2,ks=3,Jc=4,Zc=5,jc=6,Qc=7,Vh=0,Jp=1,Zp=2,es=0,jp=1,Qp=2,em=3,tm=4,nm=5,im=6,sm=7,Rh="attached",rm="detached",Hh=300,Xs=301,Ys=302,el=303,tl=304,ia=306,Dr=1e3,ys=1001,wc=1002,Mn=1003,om=1004;var sa=1005;var Vn=1006,nl=1007;var Zn=1008;var fi=1009,Gh=1010,Wh=1011,Gr=1012,il=1013,jn=1014,pi=1015,Wr=1016,sl=1017,rl=1018,qr=1020,qh=35902,Xh=35899,Yh=1021,$h=1022,Gn=1023,Lr=1026,Xr=1027,Kh=1028,ol=1029,Jh=1030,al=1031;var cl=1033,ra=33776,oa=33777,aa=33778,ca=33779,ll=35840,ul=35841,hl=35842,dl=35843,fl=36196,pl=37492,ml=37496,gl=37808,yl=37809,vl=37810,xl=37811,_l=37812,bl=37813,Sl=37814,Ml=37815,wl=37816,Tl=37817,El=37818,Al=37819,Rl=37820,Cl=37821,Pl=36492,Il=36494,Dl=36495,Ll=36283,Ul=36284,Nl=36285,Fl=36286;var Fo=2300,Tc=2301,bc=2302,Ch=2400,Ph=2401,Ih=2402;var am=3200,cm=3201;var Zh=0,lm=1,ts="",vn="srgb",Os="srgb-linear",Bo="linear",zt="srgb";var Fs=7680;var Dh=519,um=512,hm=513,dm=514,jh=515,fm=516,pm=517,mm=518,gm=519,Ec=35044,Qh=35048;var ed="300 es",ui=2e3,ko=2001;var Xi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},_n=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var th=Math.PI/180,Ac=180/Math.PI;function Gi(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(_n[n&255]+_n[n>>8&255]+_n[n>>16&255]+_n[n>>24&255]+"-"+_n[e&255]+_n[e>>8&255]+"-"+_n[e>>16&15|64]+_n[e>>24&255]+"-"+_n[t&63|128]+_n[t>>8&255]+"-"+_n[t>>16&255]+_n[t>>24&255]+_n[i&255]+_n[i>>8&255]+_n[i>>16&255]+_n[i>>24&255]).toLowerCase()}function Lt(n,e,t){return Math.max(e,Math.min(t,n))}function bv(n,e){return(n%e+e)%e}function nh(n,e,t){return(1-t)*n+t*e}function bi(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Vt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var xt=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Lt(this.x,e.x,t.x),this.y=Lt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Lt(this.x,e,t),this.y=Lt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Lt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Lt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Yi=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let l=i[s+0],c=i[s+1],u=i[s+2],d=i[s+3],h=r[o+0],p=r[o+1],y=r[o+2],g=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d;return}if(a===1){e[t+0]=h,e[t+1]=p,e[t+2]=y,e[t+3]=g;return}if(d!==g||l!==h||c!==p||u!==y){let m=1-a,f=l*h+c*p+u*y+d*g,S=f>=0?1:-1,T=1-f*f;if(T>Number.EPSILON){let R=Math.sqrt(T),P=Math.atan2(R,f*S);m=Math.sin(m*P)/R,a=Math.sin(a*P)/R}let _=a*S;if(l=l*m+h*_,c=c*m+p*_,u=u*m+y*_,d=d*m+g*_,m===1-a){let R=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=R,c*=R,u*=R,d*=R}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],u=i[s+3],d=r[o],h=r[o+1],p=r[o+2],y=r[o+3];return e[t]=a*y+u*d+l*p-c*h,e[t+1]=l*y+u*h+c*d-a*p,e[t+2]=c*y+u*p+a*h-l*d,e[t+3]=u*y-a*d-l*h-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(s/2),d=a(r/2),h=l(i/2),p=l(s/2),y=l(r/2);switch(o){case"XYZ":this._x=h*u*d+c*p*y,this._y=c*p*d-h*u*y,this._z=c*u*y+h*p*d,this._w=c*u*d-h*p*y;break;case"YXZ":this._x=h*u*d+c*p*y,this._y=c*p*d-h*u*y,this._z=c*u*y-h*p*d,this._w=c*u*d+h*p*y;break;case"ZXY":this._x=h*u*d-c*p*y,this._y=c*p*d+h*u*y,this._z=c*u*y+h*p*d,this._w=c*u*d-h*p*y;break;case"ZYX":this._x=h*u*d-c*p*y,this._y=c*p*d+h*u*y,this._z=c*u*y-h*p*d,this._w=c*u*d+h*p*y;break;case"YZX":this._x=h*u*d+c*p*y,this._y=c*p*d+h*u*y,this._z=c*u*y-h*p*d,this._w=c*u*d-h*p*y;break;case"XZY":this._x=h*u*d-c*p*y,this._y=c*p*d-h*u*y,this._z=c*u*y+h*p*d,this._w=c*u*d+h*p*y;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],d=t[10],h=i+a+d;if(h>0){let p=.5/Math.sqrt(h+1);this._w=.25/p,this._x=(u-l)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(i>a&&i>d){let p=2*Math.sqrt(1+i-a-d);this._w=(u-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(a>d){let p=2*Math.sqrt(1+a-i-d);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+u)/p}else{let p=2*Math.sqrt(1+d-i-a);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Lt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-i*c,this._z=r*u+o*c+i*l-s*a,this._w=o*u-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+i*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let p=1-t;return this._w=p*o+t*this._w,this._x=p*i+t*this._x,this._y=p*s+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,a),d=Math.sin((1-t)*u)/c,h=Math.sin(t*u)/c;return this._w=o*d+this._w*h,this._x=i*d+this._x*h,this._y=s*d+this._y*h,this._z=r*d+this._z*h,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},he=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ep.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ep.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*i),u=2*(a*t-r*s),d=2*(r*i-o*t);return this.x=t+l*c+o*d-a*u,this.y=i+l*u+a*c-r*d,this.z=s+l*d+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Lt(this.x,e.x,t.x),this.y=Lt(this.y,e.y,t.y),this.z=Lt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Lt(this.x,e,t),this.y=Lt(this.y,e,t),this.z=Lt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Lt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return ih.copy(this).projectOnVector(e),this.sub(ih)}reflect(e){return this.sub(ih.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Lt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ih=new he,ep=new Yi,Mt=class n{constructor(e,t,i,s,r,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c)}set(e,t,i,s,r,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=l,u[6]=i,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],u=i[4],d=i[7],h=i[2],p=i[5],y=i[8],g=s[0],m=s[3],f=s[6],S=s[1],T=s[4],_=s[7],R=s[2],P=s[5],D=s[8];return r[0]=o*g+a*S+l*R,r[3]=o*m+a*T+l*P,r[6]=o*f+a*_+l*D,r[1]=c*g+u*S+d*R,r[4]=c*m+u*T+d*P,r[7]=c*f+u*_+d*D,r[2]=h*g+p*S+y*R,r[5]=h*m+p*T+y*P,r[8]=h*f+p*_+y*D,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-i*r*u+i*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],d=u*o-a*c,h=a*l-u*r,p=c*r-o*l,y=t*d+i*h+s*p;if(y===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/y;return e[0]=d*g,e[1]=(s*c-u*i)*g,e[2]=(a*i-s*o)*g,e[3]=h*g,e[4]=(u*t-s*l)*g,e[5]=(s*r-a*t)*g,e[6]=p*g,e[7]=(i*l-c*t)*g,e[8]=(o*t-i*r)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(sh.makeScale(e,t)),this}rotate(e){return this.premultiply(sh.makeRotation(-e)),this}translate(e,t){return this.premultiply(sh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},sh=new Mt;function td(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Oo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function ym(){let n=Oo("canvas");return n.style.display="block",n}var tp={};function Ur(n){n in tp||(tp[n]=!0,console.warn(n))}function vm(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var np=new Mt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ip=new Mt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Sv(){let n={enabled:!0,workingColorSpace:Os,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===zt&&(s.r=Wi(s.r),s.g=Wi(s.g),s.b=Wi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===zt&&(s.r=Ir(s.r),s.g=Ir(s.g),s.b=Ir(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ts?Bo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Ur("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Ur("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Os]:{primaries:e,whitePoint:i,transfer:Bo,toXYZ:np,fromXYZ:ip,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:vn},outputColorSpaceConfig:{drawingBufferColorSpace:vn}},[vn]:{primaries:e,whitePoint:i,transfer:zt,toXYZ:np,fromXYZ:ip,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:vn}}}),n}var Ft=Sv();function Wi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ir(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var mr,Rc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{mr===void 0&&(mr=Oo("canvas")),mr.width=e.width,mr.height=e.height;let s=mr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=mr}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Oo("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Wi(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Wi(t[i]/255)*255):t[i]=Wi(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Mv=0,Nr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Mv++}),this.uuid=Gi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(rh(s[o].image)):r.push(rh(s[o]))}else r=rh(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function rh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Rc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var wv=0,oh=new he,Pn=class n extends Xi{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=ys,s=ys,r=Vn,o=Zn,a=Gn,l=fi,c=n.DEFAULT_ANISOTROPY,u=ts){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:wv++}),this.uuid=Gi(),this.name="",this.source=new Nr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new xt(0,0),this.repeat=new xt(1,1),this.center=new xt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Mt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(oh).x}get height(){return this.source.getSize(oh).y}get depth(){return this.source.getSize(oh).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Hh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Dr:e.x=e.x-Math.floor(e.x);break;case ys:e.x=e.x<0?0:1;break;case wc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Dr:e.y=e.y-Math.floor(e.y);break;case ys:e.y=e.y<0?0:1;break;case wc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Pn.DEFAULT_IMAGE=null;Pn.DEFAULT_MAPPING=Hh;Pn.DEFAULT_ANISOTROPY=1;var qt=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],u=l[4],d=l[8],h=l[1],p=l[5],y=l[9],g=l[2],m=l[6],f=l[10];if(Math.abs(u-h)<.01&&Math.abs(d-g)<.01&&Math.abs(y-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+g)<.1&&Math.abs(y+m)<.1&&Math.abs(c+p+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let T=(c+1)/2,_=(p+1)/2,R=(f+1)/2,P=(u+h)/4,D=(d+g)/4,A=(y+m)/4;return T>_&&T>R?T<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(T),s=P/i,r=D/i):_>R?_<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),i=P/s,r=A/s):R<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),i=D/r,s=A/r),this.set(i,s,r,t),this}let S=Math.sqrt((m-y)*(m-y)+(d-g)*(d-g)+(h-u)*(h-u));return Math.abs(S)<.001&&(S=1),this.x=(m-y)/S,this.y=(d-g)/S,this.z=(h-u)/S,this.w=Math.acos((c+p+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Lt(this.x,e.x,t.x),this.y=Lt(this.y,e.y,t.y),this.z=Lt(this.z,e.z,t.z),this.w=Lt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Lt(this.x,e,t),this.y=Lt(this.y,e,t),this.z=Lt(this.z,e,t),this.w=Lt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Lt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Cc=class extends Xi{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Vn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new qt(0,0,e,t),this.scissorTest=!1,this.viewport=new qt(0,0,e,t);let s={width:e,height:t,depth:i.depth},r=new Pn(s);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let t={minFilter:Vn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Nr(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Nn=class extends Cc{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},zo=class extends Pn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Mn,this.minFilter=Mn,this.wrapR=ys,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Pc=class extends Pn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Mn,this.minFilter=Mn,this.wrapR=ys,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var $i=class{constructor(e=new he(1/0,1/0,1/0),t=new he(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(ai.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(ai.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=ai.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,ai):ai.fromBufferAttribute(r,o),ai.applyMatrix4(e.matrixWorld),this.expandByPoint(ai);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Za.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Za.copy(i.boundingBox)),Za.applyMatrix4(e.matrixWorld),this.union(Za)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ai),ai.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Co),ja.subVectors(this.max,Co),gr.subVectors(e.a,Co),yr.subVectors(e.b,Co),vr.subVectors(e.c,Co),hs.subVectors(yr,gr),ds.subVectors(vr,yr),Ds.subVectors(gr,vr);let t=[0,-hs.z,hs.y,0,-ds.z,ds.y,0,-Ds.z,Ds.y,hs.z,0,-hs.x,ds.z,0,-ds.x,Ds.z,0,-Ds.x,-hs.y,hs.x,0,-ds.y,ds.x,0,-Ds.y,Ds.x,0];return!ah(t,gr,yr,vr,ja)||(t=[1,0,0,0,1,0,0,0,1],!ah(t,gr,yr,vr,ja))?!1:(Qa.crossVectors(hs,ds),t=[Qa.x,Qa.y,Qa.z],ah(t,gr,yr,vr,ja))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ai).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ai).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Bi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Bi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Bi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Bi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Bi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Bi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Bi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Bi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Bi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Bi=[new he,new he,new he,new he,new he,new he,new he,new he],ai=new he,Za=new $i,gr=new he,yr=new he,vr=new he,hs=new he,ds=new he,Ds=new he,Co=new he,ja=new he,Qa=new he,Ls=new he;function ah(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Ls.fromArray(n,r);let a=s.x*Math.abs(Ls.x)+s.y*Math.abs(Ls.y)+s.z*Math.abs(Ls.z),l=e.dot(Ls),c=t.dot(Ls),u=i.dot(Ls);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var Tv=new $i,Po=new he,ch=new he,Ki=class{constructor(e=new he,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Tv.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Po.subVectors(e,this.center);let t=Po.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Po,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ch.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Po.copy(e.center).add(ch)),this.expandByPoint(Po.copy(e.center).sub(ch))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ki=new he,lh=new he,ec=new he,fs=new he,uh=new he,tc=new he,hh=new he,Fr=class{constructor(e=new he,t=new he(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ki)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ki.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ki.copy(this.origin).addScaledVector(this.direction,t),ki.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){lh.copy(e).add(t).multiplyScalar(.5),ec.copy(t).sub(e).normalize(),fs.copy(this.origin).sub(lh);let r=e.distanceTo(t)*.5,o=-this.direction.dot(ec),a=fs.dot(this.direction),l=-fs.dot(ec),c=fs.lengthSq(),u=Math.abs(1-o*o),d,h,p,y;if(u>0)if(d=o*l-a,h=o*a-l,y=r*u,d>=0)if(h>=-y)if(h<=y){let g=1/u;d*=g,h*=g,p=d*(d+o*h+2*a)+h*(o*d+h+2*l)+c}else h=r,d=Math.max(0,-(o*h+a)),p=-d*d+h*(h+2*l)+c;else h=-r,d=Math.max(0,-(o*h+a)),p=-d*d+h*(h+2*l)+c;else h<=-y?(d=Math.max(0,-(-o*r+a)),h=d>0?-r:Math.min(Math.max(-r,-l),r),p=-d*d+h*(h+2*l)+c):h<=y?(d=0,h=Math.min(Math.max(-r,-l),r),p=h*(h+2*l)+c):(d=Math.max(0,-(o*r+a)),h=d>0?r:Math.min(Math.max(-r,-l),r),p=-d*d+h*(h+2*l)+c);else h=o>0?-r:r,d=Math.max(0,-(o*h+a)),p=-d*d+h*(h+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(lh).addScaledVector(ec,h),p}intersectSphere(e,t){ki.subVectors(e.center,this.origin);let i=ki.dot(this.direction),s=ki.dot(ki)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(i=(e.min.x-h.x)*c,s=(e.max.x-h.x)*c):(i=(e.max.x-h.x)*c,s=(e.min.x-h.x)*c),u>=0?(r=(e.min.y-h.y)*u,o=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,o=(e.min.y-h.y)*u),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(e.min.z-h.z)*d,l=(e.max.z-h.z)*d):(a=(e.max.z-h.z)*d,l=(e.min.z-h.z)*d),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,ki)!==null}intersectTriangle(e,t,i,s,r){uh.subVectors(t,e),tc.subVectors(i,e),hh.crossVectors(uh,tc);let o=this.direction.dot(hh),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;fs.subVectors(this.origin,e);let l=a*this.direction.dot(tc.crossVectors(fs,tc));if(l<0)return null;let c=a*this.direction.dot(uh.cross(fs));if(c<0||l+c>o)return null;let u=-a*fs.dot(hh);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ut=class n{constructor(e,t,i,s,r,o,a,l,c,u,d,h,p,y,g,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c,u,d,h,p,y,g,m)}set(e,t,i,s,r,o,a,l,c,u,d,h,p,y,g,m){let f=this.elements;return f[0]=e,f[4]=t,f[8]=i,f[12]=s,f[1]=r,f[5]=o,f[9]=a,f[13]=l,f[2]=c,f[6]=u,f[10]=d,f[14]=h,f[3]=p,f[7]=y,f[11]=g,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/xr.setFromMatrixColumn(e,0).length(),r=1/xr.setFromMatrixColumn(e,1).length(),o=1/xr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let h=o*u,p=o*d,y=a*u,g=a*d;t[0]=l*u,t[4]=-l*d,t[8]=c,t[1]=p+y*c,t[5]=h-g*c,t[9]=-a*l,t[2]=g-h*c,t[6]=y+p*c,t[10]=o*l}else if(e.order==="YXZ"){let h=l*u,p=l*d,y=c*u,g=c*d;t[0]=h+g*a,t[4]=y*a-p,t[8]=o*c,t[1]=o*d,t[5]=o*u,t[9]=-a,t[2]=p*a-y,t[6]=g+h*a,t[10]=o*l}else if(e.order==="ZXY"){let h=l*u,p=l*d,y=c*u,g=c*d;t[0]=h-g*a,t[4]=-o*d,t[8]=y+p*a,t[1]=p+y*a,t[5]=o*u,t[9]=g-h*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let h=o*u,p=o*d,y=a*u,g=a*d;t[0]=l*u,t[4]=y*c-p,t[8]=h*c+g,t[1]=l*d,t[5]=g*c+h,t[9]=p*c-y,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let h=o*l,p=o*c,y=a*l,g=a*c;t[0]=l*u,t[4]=g-h*d,t[8]=y*d+p,t[1]=d,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=p*d+y,t[10]=h-g*d}else if(e.order==="XZY"){let h=o*l,p=o*c,y=a*l,g=a*c;t[0]=l*u,t[4]=-d,t[8]=c*u,t[1]=h*d+g,t[5]=o*u,t[9]=p*d-y,t[2]=y*d-p,t[6]=a*u,t[10]=g*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ev,e,Av)}lookAt(e,t,i){let s=this.elements;return On.subVectors(e,t),On.lengthSq()===0&&(On.z=1),On.normalize(),ps.crossVectors(i,On),ps.lengthSq()===0&&(Math.abs(i.z)===1?On.x+=1e-4:On.z+=1e-4,On.normalize(),ps.crossVectors(i,On)),ps.normalize(),nc.crossVectors(On,ps),s[0]=ps.x,s[4]=nc.x,s[8]=On.x,s[1]=ps.y,s[5]=nc.y,s[9]=On.y,s[2]=ps.z,s[6]=nc.z,s[10]=On.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],u=i[1],d=i[5],h=i[9],p=i[13],y=i[2],g=i[6],m=i[10],f=i[14],S=i[3],T=i[7],_=i[11],R=i[15],P=s[0],D=s[4],A=s[8],v=s[12],b=s[1],B=s[5],G=s[9],L=s[13],F=s[2],z=s[6],U=s[10],W=s[14],k=s[3],X=s[7],Q=s[11],Se=s[15];return r[0]=o*P+a*b+l*F+c*k,r[4]=o*D+a*B+l*z+c*X,r[8]=o*A+a*G+l*U+c*Q,r[12]=o*v+a*L+l*W+c*Se,r[1]=u*P+d*b+h*F+p*k,r[5]=u*D+d*B+h*z+p*X,r[9]=u*A+d*G+h*U+p*Q,r[13]=u*v+d*L+h*W+p*Se,r[2]=y*P+g*b+m*F+f*k,r[6]=y*D+g*B+m*z+f*X,r[10]=y*A+g*G+m*U+f*Q,r[14]=y*v+g*L+m*W+f*Se,r[3]=S*P+T*b+_*F+R*k,r[7]=S*D+T*B+_*z+R*X,r[11]=S*A+T*G+_*U+R*Q,r[15]=S*v+T*L+_*W+R*Se,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],d=e[6],h=e[10],p=e[14],y=e[3],g=e[7],m=e[11],f=e[15];return y*(+r*l*d-s*c*d-r*a*h+i*c*h+s*a*p-i*l*p)+g*(+t*l*p-t*c*h+r*o*h-s*o*p+s*c*u-r*l*u)+m*(+t*c*d-t*a*p-r*o*d+i*o*p+r*a*u-i*c*u)+f*(-s*a*u-t*l*d+t*a*h+s*o*d-i*o*h+i*l*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],d=e[9],h=e[10],p=e[11],y=e[12],g=e[13],m=e[14],f=e[15],S=d*m*c-g*h*c+g*l*p-a*m*p-d*l*f+a*h*f,T=y*h*c-u*m*c-y*l*p+o*m*p+u*l*f-o*h*f,_=u*g*c-y*d*c+y*a*p-o*g*p-u*a*f+o*d*f,R=y*d*l-u*g*l-y*a*h+o*g*h+u*a*m-o*d*m,P=t*S+i*T+s*_+r*R;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let D=1/P;return e[0]=S*D,e[1]=(g*h*r-d*m*r-g*s*p+i*m*p+d*s*f-i*h*f)*D,e[2]=(a*m*r-g*l*r+g*s*c-i*m*c-a*s*f+i*l*f)*D,e[3]=(d*l*r-a*h*r-d*s*c+i*h*c+a*s*p-i*l*p)*D,e[4]=T*D,e[5]=(u*m*r-y*h*r+y*s*p-t*m*p-u*s*f+t*h*f)*D,e[6]=(y*l*r-o*m*r-y*s*c+t*m*c+o*s*f-t*l*f)*D,e[7]=(o*h*r-u*l*r+u*s*c-t*h*c-o*s*p+t*l*p)*D,e[8]=_*D,e[9]=(y*d*r-u*g*r-y*i*p+t*g*p+u*i*f-t*d*f)*D,e[10]=(o*g*r-y*a*r+y*i*c-t*g*c-o*i*f+t*a*f)*D,e[11]=(u*a*r-o*d*r-u*i*c+t*d*c+o*i*p-t*a*p)*D,e[12]=R*D,e[13]=(u*g*s-y*d*s+y*i*h-t*g*h-u*i*m+t*d*m)*D,e[14]=(y*a*s-o*g*s-y*i*l+t*g*l+o*i*m-t*a*m)*D,e[15]=(o*d*s-u*a*s+u*i*l-t*d*l-o*i*h+t*a*h)*D,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,l=e.z,c=r*o,u=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+i,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,u=o+o,d=a+a,h=r*c,p=r*u,y=r*d,g=o*u,m=o*d,f=a*d,S=l*c,T=l*u,_=l*d,R=i.x,P=i.y,D=i.z;return s[0]=(1-(g+f))*R,s[1]=(p+_)*R,s[2]=(y-T)*R,s[3]=0,s[4]=(p-_)*P,s[5]=(1-(h+f))*P,s[6]=(m+S)*P,s[7]=0,s[8]=(y+T)*D,s[9]=(m-S)*D,s[10]=(1-(h+g))*D,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=xr.set(s[0],s[1],s[2]).length(),o=xr.set(s[4],s[5],s[6]).length(),a=xr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],ci.copy(this);let c=1/r,u=1/o,d=1/a;return ci.elements[0]*=c,ci.elements[1]*=c,ci.elements[2]*=c,ci.elements[4]*=u,ci.elements[5]*=u,ci.elements[6]*=u,ci.elements[8]*=d,ci.elements[9]*=d,ci.elements[10]*=d,t.setFromRotationMatrix(ci),i.x=r,i.y=o,i.z=a,this}makePerspective(e,t,i,s,r,o,a=ui,l=!1){let c=this.elements,u=2*r/(t-e),d=2*r/(i-s),h=(t+e)/(t-e),p=(i+s)/(i-s),y,g;if(l)y=r/(o-r),g=o*r/(o-r);else if(a===ui)y=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===ko)y=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=d,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=y,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=ui,l=!1){let c=this.elements,u=2/(t-e),d=2/(i-s),h=-(t+e)/(t-e),p=-(i+s)/(i-s),y,g;if(l)y=1/(o-r),g=o/(o-r);else if(a===ui)y=-2/(o-r),g=-(o+r)/(o-r);else if(a===ko)y=-1/(o-r),g=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=d,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=y,c[14]=g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},xr=new he,ci=new Ut,Ev=new he(0,0,0),Av=new he(1,1,1),ps=new he,nc=new he,On=new he,sp=new Ut,rp=new Yi,hi=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],d=s[2],h=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(Lt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Lt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Lt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Lt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Lt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-Lt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return sp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(sp,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return rp.setFromEuler(this),this.setFromQuaternion(rp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};hi.DEFAULT_ORDER="XYZ";var Vo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Rv=0,op=new he,_r=new Yi,Oi=new Ut,ic=new he,Io=new he,Cv=new he,Pv=new Yi,ap=new he(1,0,0),cp=new he(0,1,0),lp=new he(0,0,1),up={type:"added"},Iv={type:"removed"},br={type:"childadded",child:null},dh={type:"childremoved",child:null},hn=class n extends Xi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Rv++}),this.uuid=Gi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new he,t=new hi,i=new Yi,s=new he(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ut},normalMatrix:{value:new Mt}}),this.matrix=new Ut,this.matrixWorld=new Ut,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Vo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return _r.setFromAxisAngle(e,t),this.quaternion.multiply(_r),this}rotateOnWorldAxis(e,t){return _r.setFromAxisAngle(e,t),this.quaternion.premultiply(_r),this}rotateX(e){return this.rotateOnAxis(ap,e)}rotateY(e){return this.rotateOnAxis(cp,e)}rotateZ(e){return this.rotateOnAxis(lp,e)}translateOnAxis(e,t){return op.copy(e).applyQuaternion(this.quaternion),this.position.add(op.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ap,e)}translateY(e){return this.translateOnAxis(cp,e)}translateZ(e){return this.translateOnAxis(lp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Oi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?ic.copy(e):ic.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Io.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Oi.lookAt(Io,ic,this.up):Oi.lookAt(ic,Io,this.up),this.quaternion.setFromRotationMatrix(Oi),s&&(Oi.extractRotation(s.matrixWorld),_r.setFromRotationMatrix(Oi),this.quaternion.premultiply(_r.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(up),br.child=e,this.dispatchEvent(br),br.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Iv),dh.child=e,this.dispatchEvent(dh),dh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Oi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Oi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Oi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(up),br.child=e,this.dispatchEvent(br),br.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Io,e,Cv),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Io,Pv,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),d=o(e.shapes),h=o(e.skeletons),p=o(e.animations),y=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),d.length>0&&(i.shapes=d),h.length>0&&(i.skeletons=h),p.length>0&&(i.animations=p),y.length>0&&(i.nodes=y)}return i.object=s,i;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};hn.DEFAULT_UP=new he(0,1,0);hn.DEFAULT_MATRIX_AUTO_UPDATE=!0;hn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var li=new he,zi=new he,fh=new he,Vi=new he,Sr=new he,Mr=new he,hp=new he,ph=new he,mh=new he,gh=new he,yh=new qt,vh=new qt,xh=new qt,Hi=class n{constructor(e=new he,t=new he,i=new he){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),li.subVectors(e,t),s.cross(li);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){li.subVectors(s,t),zi.subVectors(i,t),fh.subVectors(e,t);let o=li.dot(li),a=li.dot(zi),l=li.dot(fh),c=zi.dot(zi),u=zi.dot(fh),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;let h=1/d,p=(c*l-a*u)*h,y=(o*u-a*l)*h;return r.set(1-p-y,y,p)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Vi)===null?!1:Vi.x>=0&&Vi.y>=0&&Vi.x+Vi.y<=1}static getInterpolation(e,t,i,s,r,o,a,l){return this.getBarycoord(e,t,i,s,Vi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Vi.x),l.addScaledVector(o,Vi.y),l.addScaledVector(a,Vi.z),l)}static getInterpolatedAttribute(e,t,i,s,r,o){return yh.setScalar(0),vh.setScalar(0),xh.setScalar(0),yh.fromBufferAttribute(e,t),vh.fromBufferAttribute(e,i),xh.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(yh,r.x),o.addScaledVector(vh,r.y),o.addScaledVector(xh,r.z),o}static isFrontFacing(e,t,i,s){return li.subVectors(i,t),zi.subVectors(e,t),li.cross(zi).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return li.subVectors(this.c,this.b),zi.subVectors(this.a,this.b),li.cross(zi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;Sr.subVectors(s,i),Mr.subVectors(r,i),ph.subVectors(e,i);let l=Sr.dot(ph),c=Mr.dot(ph);if(l<=0&&c<=0)return t.copy(i);mh.subVectors(e,s);let u=Sr.dot(mh),d=Mr.dot(mh);if(u>=0&&d<=u)return t.copy(s);let h=l*d-u*c;if(h<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(i).addScaledVector(Sr,o);gh.subVectors(e,r);let p=Sr.dot(gh),y=Mr.dot(gh);if(y>=0&&p<=y)return t.copy(r);let g=p*c-l*y;if(g<=0&&c>=0&&y<=0)return a=c/(c-y),t.copy(i).addScaledVector(Mr,a);let m=u*y-p*d;if(m<=0&&d-u>=0&&p-y>=0)return hp.subVectors(r,s),a=(d-u)/(d-u+(p-y)),t.copy(s).addScaledVector(hp,a);let f=1/(m+g+h);return o=g*f,a=h*f,t.copy(i).addScaledVector(Sr,o).addScaledVector(Mr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},xm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ms={h:0,s:0,l:0},sc={h:0,s:0,l:0};function _h(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var St=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=vn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ft.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=Ft.workingColorSpace){return this.r=e,this.g=t,this.b=i,Ft.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=Ft.workingColorSpace){if(e=bv(e,1),t=Lt(t,0,1),i=Lt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=_h(o,r,e+1/3),this.g=_h(o,r,e),this.b=_h(o,r,e-1/3)}return Ft.colorSpaceToWorking(this,s),this}setStyle(e,t=vn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=vn){let i=xm[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Wi(e.r),this.g=Wi(e.g),this.b=Wi(e.b),this}copyLinearToSRGB(e){return this.r=Ir(e.r),this.g=Ir(e.g),this.b=Ir(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=vn){return Ft.workingToColorSpace(bn.copy(this),e),Math.round(Lt(bn.r*255,0,255))*65536+Math.round(Lt(bn.g*255,0,255))*256+Math.round(Lt(bn.b*255,0,255))}getHexString(e=vn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ft.workingColorSpace){Ft.workingToColorSpace(bn.copy(this),t);let i=bn.r,s=bn.g,r=bn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=u<=.5?d/(o+a):d/(2-o-a),o){case i:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-i)/d+2;break;case r:l=(i-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=Ft.workingColorSpace){return Ft.workingToColorSpace(bn.copy(this),t),e.r=bn.r,e.g=bn.g,e.b=bn.b,e}getStyle(e=vn){Ft.workingToColorSpace(bn.copy(this),e);let t=bn.r,i=bn.g,s=bn.b;return e!==vn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(ms),this.setHSL(ms.h+e,ms.s+t,ms.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(ms),e.getHSL(sc);let i=nh(ms.h,sc.h,t),s=nh(ms.s,sc.s,t),r=nh(ms.l,sc.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},bn=new St;St.NAMES=xm;var Dv=0,Si=class extends Xi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Dv++}),this.uuid=Gi(),this.name="",this.type="Material",this.blending=Bs,this.side=qi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Sc,this.blendDst=Mc,this.blendEquation=vs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new St(0,0,0),this.blendAlpha=0,this.depthFunc=ks,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Dh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Fs,this.stencilZFail=Fs,this.stencilZPass=Fs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Bs&&(i.blending=this.blending),this.side!==qi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Sc&&(i.blendSrc=this.blendSrc),this.blendDst!==Mc&&(i.blendDst=this.blendDst),this.blendEquation!==vs&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==ks&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Dh&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Fs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Fs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Fs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},zs=class extends Si{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new St(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hi,this.combine=Vh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var nn=new he,rc=new xt,Lv=0,Zt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Lv++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Ec,this.updateRanges=[],this.gpuType=pi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)rc.fromBufferAttribute(this,t),rc.applyMatrix3(e),this.setXY(t,rc.x,rc.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)nn.fromBufferAttribute(this,t),nn.applyMatrix3(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)nn.fromBufferAttribute(this,t),nn.applyMatrix4(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)nn.fromBufferAttribute(this,t),nn.applyNormalMatrix(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)nn.fromBufferAttribute(this,t),nn.transformDirection(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=bi(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Vt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=bi(t,this.array)),t}setX(e,t){return this.normalized&&(t=Vt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=bi(t,this.array)),t}setY(e,t){return this.normalized&&(t=Vt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=bi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Vt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=bi(t,this.array)),t}setW(e,t){return this.normalized&&(t=Vt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Vt(t,this.array),i=Vt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=Vt(t,this.array),i=Vt(i,this.array),s=Vt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=Vt(t,this.array),i=Vt(i,this.array),s=Vt(s,this.array),r=Vt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ec&&(e.usage=this.usage),e}};var Ho=class extends Zt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Go=class extends Zt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var un=class extends Zt{constructor(e,t,i){super(new Float32Array(e),t,i)}},Uv=0,Jn=new Ut,bh=new hn,wr=new he,zn=new $i,Do=new $i,pn=new he,mn=class n extends Xi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Uv++}),this.uuid=Gi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(td(e)?Go:Ho)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Mt().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Jn.makeRotationFromQuaternion(e),this.applyMatrix4(Jn),this}rotateX(e){return Jn.makeRotationX(e),this.applyMatrix4(Jn),this}rotateY(e){return Jn.makeRotationY(e),this.applyMatrix4(Jn),this}rotateZ(e){return Jn.makeRotationZ(e),this.applyMatrix4(Jn),this}translate(e,t,i){return Jn.makeTranslation(e,t,i),this.applyMatrix4(Jn),this}scale(e,t,i){return Jn.makeScale(e,t,i),this.applyMatrix4(Jn),this}lookAt(e){return bh.lookAt(e),bh.updateMatrix(),this.applyMatrix4(bh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(wr).negate(),this.translate(wr.x,wr.y,wr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new un(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new $i);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new he(-1/0,-1/0,-1/0),new he(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];zn.setFromBufferAttribute(r),this.morphTargetsRelative?(pn.addVectors(this.boundingBox.min,zn.min),this.boundingBox.expandByPoint(pn),pn.addVectors(this.boundingBox.max,zn.max),this.boundingBox.expandByPoint(pn)):(this.boundingBox.expandByPoint(zn.min),this.boundingBox.expandByPoint(zn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ki);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new he,1/0);return}if(e){let i=this.boundingSphere.center;if(zn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Do.setFromBufferAttribute(a),this.morphTargetsRelative?(pn.addVectors(zn.min,Do.min),zn.expandByPoint(pn),pn.addVectors(zn.max,Do.max),zn.expandByPoint(pn)):(zn.expandByPoint(Do.min),zn.expandByPoint(Do.max))}zn.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)pn.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(pn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)pn.fromBufferAttribute(a,c),l&&(wr.fromBufferAttribute(e,c),pn.add(wr)),s=Math.max(s,i.distanceToSquared(pn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Zt(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let A=0;A<i.count;A++)a[A]=new he,l[A]=new he;let c=new he,u=new he,d=new he,h=new xt,p=new xt,y=new xt,g=new he,m=new he;function f(A,v,b){c.fromBufferAttribute(i,A),u.fromBufferAttribute(i,v),d.fromBufferAttribute(i,b),h.fromBufferAttribute(r,A),p.fromBufferAttribute(r,v),y.fromBufferAttribute(r,b),u.sub(c),d.sub(c),p.sub(h),y.sub(h);let B=1/(p.x*y.y-y.x*p.y);isFinite(B)&&(g.copy(u).multiplyScalar(y.y).addScaledVector(d,-p.y).multiplyScalar(B),m.copy(d).multiplyScalar(p.x).addScaledVector(u,-y.x).multiplyScalar(B),a[A].add(g),a[v].add(g),a[b].add(g),l[A].add(m),l[v].add(m),l[b].add(m))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let A=0,v=S.length;A<v;++A){let b=S[A],B=b.start,G=b.count;for(let L=B,F=B+G;L<F;L+=3)f(e.getX(L+0),e.getX(L+1),e.getX(L+2))}let T=new he,_=new he,R=new he,P=new he;function D(A){R.fromBufferAttribute(s,A),P.copy(R);let v=a[A];T.copy(v),T.sub(R.multiplyScalar(R.dot(v))).normalize(),_.crossVectors(P,v);let B=_.dot(l[A])<0?-1:1;o.setXYZW(A,T.x,T.y,T.z,B)}for(let A=0,v=S.length;A<v;++A){let b=S[A],B=b.start,G=b.count;for(let L=B,F=B+G;L<F;L+=3)D(e.getX(L+0)),D(e.getX(L+1)),D(e.getX(L+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Zt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let h=0,p=i.count;h<p;h++)i.setXYZ(h,0,0,0);let s=new he,r=new he,o=new he,a=new he,l=new he,c=new he,u=new he,d=new he;if(e)for(let h=0,p=e.count;h<p;h+=3){let y=e.getX(h+0),g=e.getX(h+1),m=e.getX(h+2);s.fromBufferAttribute(t,y),r.fromBufferAttribute(t,g),o.fromBufferAttribute(t,m),u.subVectors(o,r),d.subVectors(s,r),u.cross(d),a.fromBufferAttribute(i,y),l.fromBufferAttribute(i,g),c.fromBufferAttribute(i,m),a.add(u),l.add(u),c.add(u),i.setXYZ(y,a.x,a.y,a.z),i.setXYZ(g,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,p=t.count;h<p;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),u.subVectors(o,r),d.subVectors(s,r),u.cross(d),i.setXYZ(h+0,u.x,u.y,u.z),i.setXYZ(h+1,u.x,u.y,u.z),i.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)pn.fromBufferAttribute(e,t),pn.normalize(),e.setXYZ(t,pn.x,pn.y,pn.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,d=a.normalized,h=new c.constructor(l.length*u),p=0,y=0;for(let g=0,m=l.length;g<m;g++){a.isInterleavedBufferAttribute?p=l[g]*a.data.stride+a.offset:p=l[g]*u;for(let f=0;f<u;f++)h[y++]=c[p++]}return new Zt(h,u,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,i);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,d=c.length;u<d;u++){let h=c[u],p=e(h,i);l.push(p)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let d=0,h=c.length;d<h;d++){let p=c[d];u.push(p.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],d=r[c];for(let h=0,p=d.length;h<p;h++)u.push(d[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},dp=new Ut,Us=new Fr,oc=new Ki,fp=new he,ac=new he,cc=new he,lc=new he,Sh=new he,uc=new he,pp=new he,hc=new he,Kt=class extends hn{constructor(e=new mn,t=new zs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){uc.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=a[l],d=r[l];u!==0&&(Sh.fromBufferAttribute(d,e),o?uc.addScaledVector(Sh,u):uc.addScaledVector(Sh.sub(t),u))}t.add(uc)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),oc.copy(i.boundingSphere),oc.applyMatrix4(r),Us.copy(e.ray).recast(e.near),!(oc.containsPoint(Us.origin)===!1&&(Us.intersectSphere(oc,fp)===null||Us.origin.distanceToSquared(fp)>(e.far-e.near)**2))&&(dp.copy(r).invert(),Us.copy(e.ray).applyMatrix4(dp),!(i.boundingBox!==null&&Us.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Us)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,h=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let y=0,g=h.length;y<g;y++){let m=h[y],f=o[m.materialIndex],S=Math.max(m.start,p.start),T=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let _=S,R=T;_<R;_+=3){let P=a.getX(_),D=a.getX(_+1),A=a.getX(_+2);s=dc(this,f,e,i,c,u,d,P,D,A),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let y=Math.max(0,p.start),g=Math.min(a.count,p.start+p.count);for(let m=y,f=g;m<f;m+=3){let S=a.getX(m),T=a.getX(m+1),_=a.getX(m+2);s=dc(this,o,e,i,c,u,d,S,T,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let y=0,g=h.length;y<g;y++){let m=h[y],f=o[m.materialIndex],S=Math.max(m.start,p.start),T=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let _=S,R=T;_<R;_+=3){let P=_,D=_+1,A=_+2;s=dc(this,f,e,i,c,u,d,P,D,A),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let y=Math.max(0,p.start),g=Math.min(l.count,p.start+p.count);for(let m=y,f=g;m<f;m+=3){let S=m,T=m+1,_=m+2;s=dc(this,o,e,i,c,u,d,S,T,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Nv(n,e,t,i,s,r,o,a){let l;if(e.side===In?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,e.side===qi,a),l===null)return null;hc.copy(a),hc.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(hc);return c<t.near||c>t.far?null:{distance:c,point:hc.clone(),object:n}}function dc(n,e,t,i,s,r,o,a,l,c){n.getVertexPosition(a,ac),n.getVertexPosition(l,cc),n.getVertexPosition(c,lc);let u=Nv(n,e,t,i,ac,cc,lc,pp);if(u){let d=new he;Hi.getBarycoord(pp,ac,cc,lc,d),s&&(u.uv=Hi.getInterpolatedAttribute(s,a,l,c,d,new xt)),r&&(u.uv1=Hi.getInterpolatedAttribute(r,a,l,c,d,new xt)),o&&(u.normal=Hi.getInterpolatedAttribute(o,a,l,c,d,new he),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let h={a,b:l,c,normal:new he,materialIndex:0};Hi.getNormal(ac,cc,lc,h.normal),u.face=h,u.barycoord=d}return u}var Mi=class n extends mn{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],d=[],h=0,p=0;y("z","y","x",-1,-1,i,t,e,o,r,0),y("z","y","x",1,-1,i,t,-e,o,r,1),y("x","z","y",1,1,e,i,t,s,o,2),y("x","z","y",1,-1,e,i,-t,s,o,3),y("x","y","z",1,-1,e,t,i,s,r,4),y("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new un(c,3)),this.setAttribute("normal",new un(u,3)),this.setAttribute("uv",new un(d,2));function y(g,m,f,S,T,_,R,P,D,A,v){let b=_/D,B=R/A,G=_/2,L=R/2,F=P/2,z=D+1,U=A+1,W=0,k=0,X=new he;for(let Q=0;Q<U;Q++){let Se=Q*B-L;for(let Me=0;Me<z;Me++){let Re=Me*b-G;X[g]=Re*S,X[m]=Se*T,X[f]=F,c.push(X.x,X.y,X.z),X[g]=0,X[m]=0,X[f]=P>0?1:-1,u.push(X.x,X.y,X.z),d.push(Me/D),d.push(1-Q/A),W+=1}}for(let Q=0;Q<A;Q++)for(let Se=0;Se<D;Se++){let Me=h+Se+z*Q,Re=h+Se+z*(Q+1),ye=h+(Se+1)+z*(Q+1),Be=h+(Se+1)+z*Q;l.push(Me,Re,Be),l.push(Re,ye,Be),k+=6}a.addGroup(p,k,v),p+=k,h+=W}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function $s(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function wn(n){let e={};for(let t=0;t<n.length;t++){let i=$s(n[t]);for(let s in i)e[s]=i[s]}return e}function Fv(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function nd(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ft.workingColorSpace}var _m={clone:$s,merge:wn},Bv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,kv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,rn=class extends Si{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Bv,this.fragmentShader=kv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=$s(e.uniforms),this.uniformsGroups=Fv(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},Vs=class extends hn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ut,this.projectionMatrix=new Ut,this.projectionMatrixInverse=new Ut,this.coordinateSystem=ui,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},gs=new he,mp=new xt,gp=new xt,Sn=class extends Vs{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ac*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(th*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ac*2*Math.atan(Math.tan(th*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){gs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(gs.x,gs.y).multiplyScalar(-e/gs.z),gs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(gs.x,gs.y).multiplyScalar(-e/gs.z)}getViewSize(e,t){return this.getViewBounds(e,mp,gp),t.subVectors(gp,mp)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(th*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Tr=-90,Er=1,Ic=class extends hn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Sn(Tr,Er,e,t);s.layers=this.layers,this.add(s);let r=new Sn(Tr,Er,e,t);r.layers=this.layers,this.add(r);let o=new Sn(Tr,Er,e,t);o.layers=this.layers,this.add(o);let a=new Sn(Tr,Er,e,t);a.layers=this.layers,this.add(a);let l=new Sn(Tr,Er,e,t);l.layers=this.layers,this.add(l);let c=new Sn(Tr,Er,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===ui)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ko)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,d=e.getRenderTarget(),h=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),y=e.xr.enabled;e.xr.enabled=!1;let g=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,o),e.setRenderTarget(i,2,s),e.render(t,a),e.setRenderTarget(i,3,s),e.render(t,l),e.setRenderTarget(i,4,s),e.render(t,c),i.texture.generateMipmaps=g,e.setRenderTarget(i,5,s),e.render(t,u),e.setRenderTarget(d,h,p),e.xr.enabled=y,i.texture.needsPMREMUpdate=!0}},Wo=class extends Pn{constructor(e=[],t=Xs,i,s,r,o,a,l,c,u){super(e,t,i,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Dc=class extends Nn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Wo(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Mi(5,5,5),r=new rn({name:"CubemapFromEquirect",uniforms:$s(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:In,blending:ji});r.uniforms.tEquirect.value=t;let o=new Kt(s,r),a=t.minFilter;return t.minFilter===Zn&&(t.minFilter=Vn),new Ic(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},sn=class extends hn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ov={type:"move"},Br=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new sn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new sn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new he,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new he),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new sn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new he,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new he),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let g of e.hand.values()){let m=t.getJointPose(g,i),f=this._getHandJoint(c,g);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}let u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],h=u.position.distanceTo(d.position),p=.02,y=.005;c.inputState.pinching&&h>p+y?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=p-y&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Ov)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new sn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},qo=class n{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new St(e),this.density=t}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Hs=class extends hn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new hi,this.environmentIntensity=1,this.environmentRotation=new hi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Lc=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Ec,this.updateRanges=[],this.version=0,this.uuid=Gi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Gi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Gi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Cn=new he,Xo=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Cn.fromBufferAttribute(this,t),Cn.applyMatrix4(e),this.setXYZ(t,Cn.x,Cn.y,Cn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Cn.fromBufferAttribute(this,t),Cn.applyNormalMatrix(e),this.setXYZ(t,Cn.x,Cn.y,Cn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Cn.fromBufferAttribute(this,t),Cn.transformDirection(e),this.setXYZ(t,Cn.x,Cn.y,Cn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=bi(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Vt(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=Vt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Vt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Vt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Vt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=bi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=bi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=bi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=bi(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Vt(t,this.array),i=Vt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Vt(t,this.array),i=Vt(i,this.array),s=Vt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Vt(t,this.array),i=Vt(i,this.array),s=Vt(s,this.array),r=Vt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Zt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},xs=class extends Si{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new St(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ar,Lo=new he,Rr=new he,Cr=new he,Pr=new xt,Uo=new xt,bm=new Ut,fc=new he,No=new he,pc=new he,yp=new xt,Mh=new xt,vp=new xt,Gs=class extends hn{constructor(e=new xs){if(super(),this.isSprite=!0,this.type="Sprite",Ar===void 0){Ar=new mn;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Lc(t,5);Ar.setIndex([0,1,2,0,2,3]),Ar.setAttribute("position",new Xo(i,3,0,!1)),Ar.setAttribute("uv",new Xo(i,2,3,!1))}this.geometry=Ar,this.material=e,this.center=new xt(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Rr.setFromMatrixScale(this.matrixWorld),bm.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Cr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Rr.multiplyScalar(-Cr.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;mc(fc.set(-.5,-.5,0),Cr,o,Rr,s,r),mc(No.set(.5,-.5,0),Cr,o,Rr,s,r),mc(pc.set(.5,.5,0),Cr,o,Rr,s,r),yp.set(0,0),Mh.set(1,0),vp.set(1,1);let a=e.ray.intersectTriangle(fc,No,pc,!1,Lo);if(a===null&&(mc(No.set(-.5,.5,0),Cr,o,Rr,s,r),Mh.set(0,1),a=e.ray.intersectTriangle(fc,pc,No,!1,Lo),a===null))return;let l=e.ray.origin.distanceTo(Lo);l<e.near||l>e.far||t.push({distance:l,point:Lo.clone(),uv:Hi.getInterpolation(Lo,fc,No,pc,yp,Mh,vp,new xt),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function mc(n,e,t,i,s,r){Pr.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(Uo.x=r*Pr.x-s*Pr.y,Uo.y=s*Pr.x+r*Pr.y):Uo.copy(Pr),n.copy(e),n.x+=Uo.x,n.y+=Uo.y,n.applyMatrix4(bm)}var xp=new he,_p=new qt,bp=new qt,zv=new he,Sp=new Ut,gc=new he,wh=new Ki,Mp=new Ut,Th=new Fr,Yo=class extends Kt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Rh,this.bindMatrix=new Ut,this.bindMatrixInverse=new Ut,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new $i),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,gc),this.boundingBox.expandByPoint(gc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Ki),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,gc),this.boundingSphere.expandByPoint(gc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),wh.copy(this.boundingSphere),wh.applyMatrix4(s),e.ray.intersectsSphere(wh)!==!1&&(Mp.copy(s).invert(),Th.copy(e.ray).applyMatrix4(Mp),!(this.boundingBox!==null&&Th.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Th)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new qt,t=this.geometry.attributes.skinWeight;for(let i=0,s=t.count;i<s;i++){e.fromBufferAttribute(t,i);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Rh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===rm?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,s=this.geometry;_p.fromBufferAttribute(s.attributes.skinIndex,e),bp.fromBufferAttribute(s.attributes.skinWeight,e),xp.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=bp.getComponent(r);if(o!==0){let a=_p.getComponent(r);Sp.multiplyMatrices(i.bones[a].matrixWorld,i.boneInverses[a]),t.addScaledVector(zv.copy(xp).applyMatrix4(Sp),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},kr=class extends hn{constructor(){super(),this.isBone=!0,this.type="Bone"}},Or=class extends Pn{constructor(e=null,t=1,i=1,s,r,o,a,l,c=Mn,u=Mn,d,h){super(null,o,a,l,c,u,s,r,d,h),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},wp=new Ut,Vv=new Ut,$o=class n{constructor(e=[],t=[]){this.uuid=Gi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new Ut)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new Ut;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:Vv;wp.multiplyMatrices(a,t[r]),wp.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new Or(t,e,e,Gn,pi);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,s=e.bones.length;i<s;i++){let r=e.bones[i],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new kr),this.bones.push(o),this.boneInverses.push(new Ut().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=i[s];e.boneInverses.push(a.toArray())}return e}};var Eh=new he,Hv=new he,Gv=new Mt,_i=class{constructor(e=new he(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Eh.subVectors(i,t).cross(Hv.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Eh),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Gv.getNormalMatrix(e),s=this.coplanarPoint(Eh).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ns=new Ki,Wv=new xt(.5,.5),yc=new he,zr=class{constructor(e=new _i,t=new _i,i=new _i,s=new _i,r=new _i,o=new _i){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=ui,i=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],d=r[5],h=r[6],p=r[7],y=r[8],g=r[9],m=r[10],f=r[11],S=r[12],T=r[13],_=r[14],R=r[15];if(s[0].setComponents(c-o,p-u,f-y,R-S).normalize(),s[1].setComponents(c+o,p+u,f+y,R+S).normalize(),s[2].setComponents(c+a,p+d,f+g,R+T).normalize(),s[3].setComponents(c-a,p-d,f-g,R-T).normalize(),i)s[4].setComponents(l,h,m,_).normalize(),s[5].setComponents(c-l,p-h,f-m,R-_).normalize();else if(s[4].setComponents(c-l,p-h,f-m,R-_).normalize(),t===ui)s[5].setComponents(c+l,p+h,f+m,R+_).normalize();else if(t===ko)s[5].setComponents(l,h,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ns.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ns.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ns)}intersectsSprite(e){Ns.center.set(0,0,0);let t=Wv.distanceTo(e.center);return Ns.radius=.7071067811865476+t,Ns.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ns)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(yc.x=s.normal.x>0?e.max.x:e.min.x,yc.y=s.normal.y>0?e.max.y:e.min.y,yc.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(yc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Uc=class extends Si{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new St(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Tp=new Ut,Lh=new Fr,vc=new Ki,xc=new he,Ko=class extends hn{constructor(e=new mn,t=new Uc){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),vc.copy(i.boundingSphere),vc.applyMatrix4(s),vc.radius+=r,e.ray.intersectsSphere(vc)===!1)return;Tp.copy(s).invert(),Lh.copy(e.ray).applyMatrix4(Tp);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,d=i.attributes.position;if(c!==null){let h=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let y=h,g=p;y<g;y++){let m=c.getX(y);xc.fromBufferAttribute(d,m),Ep(xc,m,l,s,e,t,this)}}else{let h=Math.max(0,o.start),p=Math.min(d.count,o.start+o.count);for(let y=h,g=p;y<g;y++)xc.fromBufferAttribute(d,y),Ep(xc,y,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Ep(n,e,t,i,s,r,o){let a=Lh.distanceSqToPoint(n);if(a<t){let l=new he;Lh.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Ws=class extends Pn{constructor(e,t,i,s,r,o,a,l,c){super(e,t,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ji=class extends Pn{constructor(e,t,i=jn,s,r,o,a=Mn,l=Mn,c,u=Lr,d=1){if(u!==Lr&&u!==Xr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:d};super(h,s,r,o,a,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Nr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Jo=class extends Pn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Zo=class n extends mn{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],d=[],h=[],p=[],y=0,g=[],m=i/2,f=0;S(),o===!1&&(e>0&&T(!0),t>0&&T(!1)),this.setIndex(u),this.setAttribute("position",new un(d,3)),this.setAttribute("normal",new un(h,3)),this.setAttribute("uv",new un(p,2));function S(){let _=new he,R=new he,P=0,D=(t-e)/i;for(let A=0;A<=r;A++){let v=[],b=A/r,B=b*(t-e)+e;for(let G=0;G<=s;G++){let L=G/s,F=L*l+a,z=Math.sin(F),U=Math.cos(F);R.x=B*z,R.y=-b*i+m,R.z=B*U,d.push(R.x,R.y,R.z),_.set(z,D,U).normalize(),h.push(_.x,_.y,_.z),p.push(L,1-b),v.push(y++)}g.push(v)}for(let A=0;A<s;A++)for(let v=0;v<r;v++){let b=g[v][A],B=g[v+1][A],G=g[v+1][A+1],L=g[v][A+1];(e>0||v!==0)&&(u.push(b,B,L),P+=3),(t>0||v!==r-1)&&(u.push(B,G,L),P+=3)}c.addGroup(f,P,0),f+=P}function T(_){let R=y,P=new xt,D=new he,A=0,v=_===!0?e:t,b=_===!0?1:-1;for(let G=1;G<=s;G++)d.push(0,m*b,0),h.push(0,b,0),p.push(.5,.5),y++;let B=y;for(let G=0;G<=s;G++){let F=G/s*l+a,z=Math.cos(F),U=Math.sin(F);D.x=v*U,D.y=m*b,D.z=v*z,d.push(D.x,D.y,D.z),h.push(0,b,0),P.x=z*.5+.5,P.y=U*.5*b+.5,p.push(P.x,P.y),y++}for(let G=0;G<s;G++){let L=R+G,F=B+G;_===!0?u.push(F,F+1,L):u.push(F+1,F,L),A+=3}c.addGroup(f,A,_===!0?1:2),f+=A}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Nc=class n extends mn{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],o=[];a(s),c(i),u(),this.setAttribute("position",new un(r,3)),this.setAttribute("normal",new un(r.slice(),3)),this.setAttribute("uv",new un(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(S){let T=new he,_=new he,R=new he;for(let P=0;P<t.length;P+=3)p(t[P+0],T),p(t[P+1],_),p(t[P+2],R),l(T,_,R,S)}function l(S,T,_,R){let P=R+1,D=[];for(let A=0;A<=P;A++){D[A]=[];let v=S.clone().lerp(_,A/P),b=T.clone().lerp(_,A/P),B=P-A;for(let G=0;G<=B;G++)G===0&&A===P?D[A][G]=v:D[A][G]=v.clone().lerp(b,G/B)}for(let A=0;A<P;A++)for(let v=0;v<2*(P-A)-1;v++){let b=Math.floor(v/2);v%2===0?(h(D[A][b+1]),h(D[A+1][b]),h(D[A][b])):(h(D[A][b+1]),h(D[A+1][b+1]),h(D[A+1][b]))}}function c(S){let T=new he;for(let _=0;_<r.length;_+=3)T.x=r[_+0],T.y=r[_+1],T.z=r[_+2],T.normalize().multiplyScalar(S),r[_+0]=T.x,r[_+1]=T.y,r[_+2]=T.z}function u(){let S=new he;for(let T=0;T<r.length;T+=3){S.x=r[T+0],S.y=r[T+1],S.z=r[T+2];let _=m(S)/2/Math.PI+.5,R=f(S)/Math.PI+.5;o.push(_,1-R)}y(),d()}function d(){for(let S=0;S<o.length;S+=6){let T=o[S+0],_=o[S+2],R=o[S+4],P=Math.max(T,_,R),D=Math.min(T,_,R);P>.9&&D<.1&&(T<.2&&(o[S+0]+=1),_<.2&&(o[S+2]+=1),R<.2&&(o[S+4]+=1))}}function h(S){r.push(S.x,S.y,S.z)}function p(S,T){let _=S*3;T.x=e[_+0],T.y=e[_+1],T.z=e[_+2]}function y(){let S=new he,T=new he,_=new he,R=new he,P=new xt,D=new xt,A=new xt;for(let v=0,b=0;v<r.length;v+=9,b+=6){S.set(r[v+0],r[v+1],r[v+2]),T.set(r[v+3],r[v+4],r[v+5]),_.set(r[v+6],r[v+7],r[v+8]),P.set(o[b+0],o[b+1]),D.set(o[b+2],o[b+3]),A.set(o[b+4],o[b+5]),R.copy(S).add(T).add(_).divideScalar(3);let B=m(R);g(P,b+0,S,B),g(D,b+2,T,B),g(A,b+4,_,B)}}function g(S,T,_,R){R<0&&S.x===1&&(o[T]=S.x-1),_.x===0&&_.z===0&&(o[T]=R/2/Math.PI+.5)}function m(S){return Math.atan2(S.z,-S.x)}function f(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}};var jo=class n extends Nc{constructor(e=1,t=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},di=class n extends mn{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),l=Math.floor(s),c=a+1,u=l+1,d=e/a,h=t/l,p=[],y=[],g=[],m=[];for(let f=0;f<u;f++){let S=f*h-o;for(let T=0;T<c;T++){let _=T*d-r;y.push(_,-S,0),g.push(0,0,1),m.push(T/a),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let S=0;S<a;S++){let T=S+c*f,_=S+c*(f+1),R=S+1+c*(f+1),P=S+1+c*f;p.push(T,_,P),p.push(_,R,P)}this.setIndex(p),this.setAttribute("position",new un(y,3)),this.setAttribute("normal",new un(g,3)),this.setAttribute("uv",new un(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var Qo=class n extends mn{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],l=[],c=[],u=new he,d=new he,h=new he;for(let p=0;p<=i;p++)for(let y=0;y<=s;y++){let g=y/s*r,m=p/i*Math.PI*2;d.x=(e+t*Math.cos(m))*Math.cos(g),d.y=(e+t*Math.cos(m))*Math.sin(g),d.z=t*Math.sin(m),a.push(d.x,d.y,d.z),u.x=e*Math.cos(g),u.y=e*Math.sin(g),h.subVectors(d,u).normalize(),l.push(h.x,h.y,h.z),c.push(y/s),c.push(p/i)}for(let p=1;p<=i;p++)for(let y=1;y<=s;y++){let g=(s+1)*p+y-1,m=(s+1)*(p-1)+y-1,f=(s+1)*(p-1)+y,S=(s+1)*p+y;o.push(g,m,S),o.push(m,f,S)}this.setIndex(o),this.setAttribute("position",new un(a,3)),this.setAttribute("normal",new un(l,3)),this.setAttribute("uv",new un(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var _s=class extends Si{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new St(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new St(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Zh,this.normalScale=new xt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Vr=class extends Si{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=am,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Fc=class extends Si{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function _c(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function qv(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var qs=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Bc=class extends qs{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ch,endingEnd:Ch}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Ph:r=e,a=2*t-i;break;case Ih:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Ph:o=e,l=2*i-t;break;case Ih:o=1,l=i+s[1]-s[0];break;default:o=e-1,l=t}let c=(i-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-i),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,p=this._weightNext,y=(i-t)/(s-t),g=y*y,m=g*y,f=-h*m+2*h*g-h*y,S=(1+h)*m+(-1.5-2*h)*g+(-.5+h)*y+1,T=(-1-p)*m+(1.5+p)*g+.5*y,_=p*m-p*g;for(let R=0;R!==a;++R)r[R]=f*o[u+R]+S*o[c+R]+T*o[l+R]+_*o[d+R];return r}},kc=class extends qs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(i-t)/(s-t),d=1-u;for(let h=0;h!==a;++h)r[h]=o[c+h]*d+o[l+h]*u;return r}},Oc=class extends qs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Hn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=_c(t,this.TimeBufferType),this.values=_c(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:_c(e.times,Array),values:_c(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Oc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new kc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Bc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Fo:t=this.InterpolantFactoryMethodDiscrete;break;case Tc:t=this.InterpolantFactoryMethodLinear;break;case bc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Fo;case this.InterpolantFactoryMethodLinear:return Tc;case this.InterpolantFactoryMethodSmooth:return bc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&qv(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===bc,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(s)l=!0;else{let d=a*i,h=d-i,p=d+i;for(let y=0;y!==i;++y){let g=t[d+y];if(g!==t[h+y]||g!==t[p+y]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let d=a*i,h=o*i;for(let p=0;p!==i;++p)t[h+p]=t[d+p]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Hn.prototype.ValueTypeName="";Hn.prototype.TimeBufferType=Float32Array;Hn.prototype.ValueBufferType=Float32Array;Hn.prototype.DefaultInterpolation=Tc;var bs=class extends Hn{constructor(e,t,i){super(e,t,i)}};bs.prototype.ValueTypeName="bool";bs.prototype.ValueBufferType=Array;bs.prototype.DefaultInterpolation=Fo;bs.prototype.InterpolantFactoryMethodLinear=void 0;bs.prototype.InterpolantFactoryMethodSmooth=void 0;var zc=class extends Hn{constructor(e,t,i,s){super(e,t,i,s)}};zc.prototype.ValueTypeName="color";var Vc=class extends Hn{constructor(e,t,i,s){super(e,t,i,s)}};Vc.prototype.ValueTypeName="number";var Hc=class extends qs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(s-t),c=e*a;for(let u=c+a;c!==u;c+=4)Yi.slerpFlat(r,0,o,c-a,o,c,l);return r}},ea=class extends Hn{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new Hc(this.times,this.values,this.getValueSize(),e)}};ea.prototype.ValueTypeName="quaternion";ea.prototype.InterpolantFactoryMethodSmooth=void 0;var Ss=class extends Hn{constructor(e,t,i){super(e,t,i)}};Ss.prototype.ValueTypeName="string";Ss.prototype.ValueBufferType=Array;Ss.prototype.DefaultInterpolation=Fo;Ss.prototype.InterpolantFactoryMethodLinear=void 0;Ss.prototype.InterpolantFactoryMethodSmooth=void 0;var Gc=class extends Hn{constructor(e,t,i,s){super(e,t,i,s)}};Gc.prototype.ValueTypeName="vector";var Wc=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){let d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=c.length;d<h;d+=2){let p=c[d],y=c[d+1];if(p.global&&(p.lastIndex=0),p.test(u))return y}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Sm=new Wc,qc=class{constructor(e){this.manager=e!==void 0?e:Sm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};qc.DEFAULT_MATERIAL_NAME="__DEFAULT";var ta=class extends hn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new St(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},na=class extends ta{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(hn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new St(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Ah=new Ut,Ap=new he,Rp=new he,Uh=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new xt(512,512),this.mapType=fi,this.map=null,this.mapPass=null,this.matrix=new Ut,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new zr,this._frameExtents=new xt(1,1),this._viewportCount=1,this._viewports=[new qt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;Ap.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ap),Rp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Rp),t.updateMatrixWorld(),Ah.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ah,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Ah)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Zi=class extends Vs{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Nh=class extends Uh{constructor(){super(new Zi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Hr=class extends ta{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(hn.DEFAULT_UP),this.updateMatrix(),this.target=new hn,this.shadow=new Nh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Xc=class extends Sn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var id="\\[\\]\\.:\\/",Xv=new RegExp("["+id+"]","g"),sd="[^"+id+"]",Yv="[^"+id.replace("\\.","")+"]",$v=/((?:WC+[\/:])*)/.source.replace("WC",sd),Kv=/(WCOD+)?/.source.replace("WCOD",Yv),Jv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",sd),Zv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",sd),jv=new RegExp("^"+$v+Kv+Jv+Zv+"$"),Qv=["material","materials","bones","map"],Fh=class{constructor(e,t,i){let s=i||Yt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Yt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Xv,"")}static parseTrackName(e){let t=jv.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Qv.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=i(a.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Yt.Composite=Fh;Yt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Yt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Yt.prototype.GetterByBindingType=[Yt.prototype._getValue_direct,Yt.prototype._getValue_array,Yt.prototype._getValue_arrayElement,Yt.prototype._getValue_toArray];Yt.prototype.SetterByBindingTypeAndVersioning=[[Yt.prototype._setValue_direct,Yt.prototype._setValue_direct_setNeedsUpdate,Yt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Yt.prototype._setValue_array,Yt.prototype._setValue_array_setNeedsUpdate,Yt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Yt.prototype._setValue_arrayElement,Yt.prototype._setValue_arrayElement_setNeedsUpdate,Yt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Yt.prototype._setValue_fromArray,Yt.prototype._setValue_fromArray_setNeedsUpdate,Yt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var YT=new Float32Array(1);function rd(n,e,t,i){let s=ex(i);switch(t){case Yh:return n*e;case Kh:return n*e/s.components*s.byteLength;case ol:return n*e/s.components*s.byteLength;case Jh:return n*e*2/s.components*s.byteLength;case al:return n*e*2/s.components*s.byteLength;case $h:return n*e*3/s.components*s.byteLength;case Gn:return n*e*4/s.components*s.byteLength;case cl:return n*e*4/s.components*s.byteLength;case ra:case oa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case aa:case ca:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ul:case dl:return Math.max(n,16)*Math.max(e,8)/4;case ll:case hl:return Math.max(n,8)*Math.max(e,8)/2;case fl:case pl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ml:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case gl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case yl:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case vl:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case xl:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case _l:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case bl:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Sl:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Ml:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case wl:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Tl:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case El:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Al:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Rl:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Cl:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Pl:case Il:case Dl:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Ll:case Ul:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Nl:case Fl:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function ex(n){switch(n){case fi:case Gh:return{byteLength:1,components:1};case Gr:case Wh:case Wr:return{byteLength:2,components:1};case sl:case rl:return{byteLength:2,components:4};case jn:case il:case pi:return{byteLength:4,components:1};case qh:case Xh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Xm(){let n=null,e=!1,t=null,i=null;function s(r,o){t(r,o),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function nx(n){let e=new WeakMap;function t(a,l){let c=a.array,u=a.usage,d=c.byteLength,h=n.createBuffer();n.bindBuffer(l,h),n.bufferData(l,c,u),a.onUploadCallback();let p;if(c instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=n.SHORT;else if(c instanceof Uint32Array)p=n.UNSIGNED_INT;else if(c instanceof Int32Array)p=n.INT;else if(c instanceof Int8Array)p=n.BYTE;else if(c instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function i(a,l,c){let u=l.array,d=l.updateRanges;if(n.bindBuffer(c,a),d.length===0)n.bufferSubData(c,0,u);else{d.sort((p,y)=>p.start-y.start);let h=0;for(let p=1;p<d.length;p++){let y=d[h],g=d[p];g.start<=y.start+y.count+1?y.count=Math.max(y.count,g.start+g.count-y.start):(++h,d[h]=g)}d.length=h+1;for(let p=0,y=d.length;p<y;p++){let g=d[p];n.bufferSubData(c,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var ix=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,sx=`#ifdef USE_ALPHAHASH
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
#endif`,rx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ox=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ax=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,cx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,lx=`#ifdef USE_AOMAP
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
#endif`,ux=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,hx=`#ifdef USE_BATCHING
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
#endif`,dx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,fx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,px=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,mx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,gx=`#ifdef USE_IRIDESCENCE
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
#endif`,yx=`#ifdef USE_BUMPMAP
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
#endif`,vx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,_x=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,bx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Sx=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Mx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,wx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Tx=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Ex=`#define PI 3.141592653589793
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
} // validated`,Ax=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Rx=`vec3 transformedNormal = objectNormal;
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
#endif`,Cx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Px=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ix=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Dx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Lx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ux=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Nx=`#ifdef USE_ENVMAP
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
#endif`,Fx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Bx=`#ifdef USE_ENVMAP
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
#endif`,kx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ox=`#ifdef USE_ENVMAP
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
#endif`,zx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Vx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Hx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Gx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Wx=`#ifdef USE_GRADIENTMAP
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
}`,qx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Xx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Yx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,$x=`uniform bool receiveShadow;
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
#endif`,Kx=`#ifdef USE_ENVMAP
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
#endif`,Jx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Zx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,jx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Qx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,e_=`PhysicalMaterial material;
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
#endif`,t_=`struct PhysicalMaterial {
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
}`,n_=`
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
#endif`,i_=`#if defined( RE_IndirectDiffuse )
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
#endif`,s_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,r_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,o_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,a_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,c_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,l_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,u_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,h_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,d_=`#if defined( USE_POINTS_UV )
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
#endif`,f_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,p_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,m_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,g_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,y_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,v_=`#ifdef USE_MORPHTARGETS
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
#endif`,x_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,__=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,b_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,S_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,M_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,w_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,T_=`#ifdef USE_NORMALMAP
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
#endif`,E_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,A_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,R_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,C_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,P_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,I_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,D_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,L_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,U_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,N_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,F_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,B_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,k_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,O_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,z_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,V_=`float getShadowMask() {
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
}`,H_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,G_=`#ifdef USE_SKINNING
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
#endif`,W_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,q_=`#ifdef USE_SKINNING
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
#endif`,X_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Y_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,$_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,K_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,J_=`#ifdef USE_TRANSMISSION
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
#endif`,Z_=`#ifdef USE_TRANSMISSION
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
#endif`,j_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Q_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,eb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tb=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,nb=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ib=`uniform sampler2D t2D;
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
}`,sb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,rb=`#ifdef ENVMAP_TYPE_CUBE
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
}`,ob=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ab=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cb=`#include <common>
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
}`,lb=`#if DEPTH_PACKING == 3200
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
}`,ub=`#define DISTANCE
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
}`,hb=`#define DISTANCE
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
}`,db=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,fb=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pb=`uniform float scale;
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
}`,mb=`uniform vec3 diffuse;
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
}`,gb=`#include <common>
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
}`,yb=`uniform vec3 diffuse;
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
}`,vb=`#define LAMBERT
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
}`,xb=`#define LAMBERT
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
}`,_b=`#define MATCAP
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
}`,bb=`#define MATCAP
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
}`,Sb=`#define NORMAL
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
}`,Mb=`#define NORMAL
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
}`,wb=`#define PHONG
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
}`,Tb=`#define PHONG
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
}`,Eb=`#define STANDARD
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
}`,Ab=`#define STANDARD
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
}`,Rb=`#define TOON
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
}`,Cb=`#define TOON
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
}`,Pb=`uniform float size;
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
}`,Ib=`uniform vec3 diffuse;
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
}`,Db=`#include <common>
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
}`,Lb=`uniform vec3 color;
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
}`,Ub=`uniform float rotation;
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
}`,Nb=`uniform vec3 diffuse;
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
}`,Tt={alphahash_fragment:ix,alphahash_pars_fragment:sx,alphamap_fragment:rx,alphamap_pars_fragment:ox,alphatest_fragment:ax,alphatest_pars_fragment:cx,aomap_fragment:lx,aomap_pars_fragment:ux,batching_pars_vertex:hx,batching_vertex:dx,begin_vertex:fx,beginnormal_vertex:px,bsdfs:mx,iridescence_fragment:gx,bumpmap_pars_fragment:yx,clipping_planes_fragment:vx,clipping_planes_pars_fragment:xx,clipping_planes_pars_vertex:_x,clipping_planes_vertex:bx,color_fragment:Sx,color_pars_fragment:Mx,color_pars_vertex:wx,color_vertex:Tx,common:Ex,cube_uv_reflection_fragment:Ax,defaultnormal_vertex:Rx,displacementmap_pars_vertex:Cx,displacementmap_vertex:Px,emissivemap_fragment:Ix,emissivemap_pars_fragment:Dx,colorspace_fragment:Lx,colorspace_pars_fragment:Ux,envmap_fragment:Nx,envmap_common_pars_fragment:Fx,envmap_pars_fragment:Bx,envmap_pars_vertex:kx,envmap_physical_pars_fragment:Kx,envmap_vertex:Ox,fog_vertex:zx,fog_pars_vertex:Vx,fog_fragment:Hx,fog_pars_fragment:Gx,gradientmap_pars_fragment:Wx,lightmap_pars_fragment:qx,lights_lambert_fragment:Xx,lights_lambert_pars_fragment:Yx,lights_pars_begin:$x,lights_toon_fragment:Jx,lights_toon_pars_fragment:Zx,lights_phong_fragment:jx,lights_phong_pars_fragment:Qx,lights_physical_fragment:e_,lights_physical_pars_fragment:t_,lights_fragment_begin:n_,lights_fragment_maps:i_,lights_fragment_end:s_,logdepthbuf_fragment:r_,logdepthbuf_pars_fragment:o_,logdepthbuf_pars_vertex:a_,logdepthbuf_vertex:c_,map_fragment:l_,map_pars_fragment:u_,map_particle_fragment:h_,map_particle_pars_fragment:d_,metalnessmap_fragment:f_,metalnessmap_pars_fragment:p_,morphinstance_vertex:m_,morphcolor_vertex:g_,morphnormal_vertex:y_,morphtarget_pars_vertex:v_,morphtarget_vertex:x_,normal_fragment_begin:__,normal_fragment_maps:b_,normal_pars_fragment:S_,normal_pars_vertex:M_,normal_vertex:w_,normalmap_pars_fragment:T_,clearcoat_normal_fragment_begin:E_,clearcoat_normal_fragment_maps:A_,clearcoat_pars_fragment:R_,iridescence_pars_fragment:C_,opaque_fragment:P_,packing:I_,premultiplied_alpha_fragment:D_,project_vertex:L_,dithering_fragment:U_,dithering_pars_fragment:N_,roughnessmap_fragment:F_,roughnessmap_pars_fragment:B_,shadowmap_pars_fragment:k_,shadowmap_pars_vertex:O_,shadowmap_vertex:z_,shadowmask_pars_fragment:V_,skinbase_vertex:H_,skinning_pars_vertex:G_,skinning_vertex:W_,skinnormal_vertex:q_,specularmap_fragment:X_,specularmap_pars_fragment:Y_,tonemapping_fragment:$_,tonemapping_pars_fragment:K_,transmission_fragment:J_,transmission_pars_fragment:Z_,uv_pars_fragment:j_,uv_pars_vertex:Q_,uv_vertex:eb,worldpos_vertex:tb,background_vert:nb,background_frag:ib,backgroundCube_vert:sb,backgroundCube_frag:rb,cube_vert:ob,cube_frag:ab,depth_vert:cb,depth_frag:lb,distanceRGBA_vert:ub,distanceRGBA_frag:hb,equirect_vert:db,equirect_frag:fb,linedashed_vert:pb,linedashed_frag:mb,meshbasic_vert:gb,meshbasic_frag:yb,meshlambert_vert:vb,meshlambert_frag:xb,meshmatcap_vert:_b,meshmatcap_frag:bb,meshnormal_vert:Sb,meshnormal_frag:Mb,meshphong_vert:wb,meshphong_frag:Tb,meshphysical_vert:Eb,meshphysical_frag:Ab,meshtoon_vert:Rb,meshtoon_frag:Cb,points_vert:Pb,points_frag:Ib,shadow_vert:Db,shadow_frag:Lb,sprite_vert:Ub,sprite_frag:Nb},tt={common:{diffuse:{value:new St(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Mt},alphaMap:{value:null},alphaMapTransform:{value:new Mt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Mt}},envmap:{envMap:{value:null},envMapRotation:{value:new Mt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Mt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Mt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Mt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Mt},normalScale:{value:new xt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Mt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Mt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Mt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Mt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new St(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new St(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Mt},alphaTest:{value:0},uvTransform:{value:new Mt}},sprite:{diffuse:{value:new St(16777215)},opacity:{value:1},center:{value:new xt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Mt},alphaMap:{value:null},alphaMapTransform:{value:new Mt},alphaTest:{value:0}}},Ti={basic:{uniforms:wn([tt.common,tt.specularmap,tt.envmap,tt.aomap,tt.lightmap,tt.fog]),vertexShader:Tt.meshbasic_vert,fragmentShader:Tt.meshbasic_frag},lambert:{uniforms:wn([tt.common,tt.specularmap,tt.envmap,tt.aomap,tt.lightmap,tt.emissivemap,tt.bumpmap,tt.normalmap,tt.displacementmap,tt.fog,tt.lights,{emissive:{value:new St(0)}}]),vertexShader:Tt.meshlambert_vert,fragmentShader:Tt.meshlambert_frag},phong:{uniforms:wn([tt.common,tt.specularmap,tt.envmap,tt.aomap,tt.lightmap,tt.emissivemap,tt.bumpmap,tt.normalmap,tt.displacementmap,tt.fog,tt.lights,{emissive:{value:new St(0)},specular:{value:new St(1118481)},shininess:{value:30}}]),vertexShader:Tt.meshphong_vert,fragmentShader:Tt.meshphong_frag},standard:{uniforms:wn([tt.common,tt.envmap,tt.aomap,tt.lightmap,tt.emissivemap,tt.bumpmap,tt.normalmap,tt.displacementmap,tt.roughnessmap,tt.metalnessmap,tt.fog,tt.lights,{emissive:{value:new St(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Tt.meshphysical_vert,fragmentShader:Tt.meshphysical_frag},toon:{uniforms:wn([tt.common,tt.aomap,tt.lightmap,tt.emissivemap,tt.bumpmap,tt.normalmap,tt.displacementmap,tt.gradientmap,tt.fog,tt.lights,{emissive:{value:new St(0)}}]),vertexShader:Tt.meshtoon_vert,fragmentShader:Tt.meshtoon_frag},matcap:{uniforms:wn([tt.common,tt.bumpmap,tt.normalmap,tt.displacementmap,tt.fog,{matcap:{value:null}}]),vertexShader:Tt.meshmatcap_vert,fragmentShader:Tt.meshmatcap_frag},points:{uniforms:wn([tt.points,tt.fog]),vertexShader:Tt.points_vert,fragmentShader:Tt.points_frag},dashed:{uniforms:wn([tt.common,tt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Tt.linedashed_vert,fragmentShader:Tt.linedashed_frag},depth:{uniforms:wn([tt.common,tt.displacementmap]),vertexShader:Tt.depth_vert,fragmentShader:Tt.depth_frag},normal:{uniforms:wn([tt.common,tt.bumpmap,tt.normalmap,tt.displacementmap,{opacity:{value:1}}]),vertexShader:Tt.meshnormal_vert,fragmentShader:Tt.meshnormal_frag},sprite:{uniforms:wn([tt.sprite,tt.fog]),vertexShader:Tt.sprite_vert,fragmentShader:Tt.sprite_frag},background:{uniforms:{uvTransform:{value:new Mt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Tt.background_vert,fragmentShader:Tt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Mt}},vertexShader:Tt.backgroundCube_vert,fragmentShader:Tt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Tt.cube_vert,fragmentShader:Tt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Tt.equirect_vert,fragmentShader:Tt.equirect_frag},distanceRGBA:{uniforms:wn([tt.common,tt.displacementmap,{referencePosition:{value:new he},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Tt.distanceRGBA_vert,fragmentShader:Tt.distanceRGBA_frag},shadow:{uniforms:wn([tt.lights,tt.fog,{color:{value:new St(0)},opacity:{value:1}}]),vertexShader:Tt.shadow_vert,fragmentShader:Tt.shadow_frag}};Ti.physical={uniforms:wn([Ti.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Mt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Mt},clearcoatNormalScale:{value:new xt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Mt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Mt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Mt},sheen:{value:0},sheenColor:{value:new St(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Mt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Mt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Mt},transmissionSamplerSize:{value:new xt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Mt},attenuationDistance:{value:0},attenuationColor:{value:new St(0)},specularColor:{value:new St(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Mt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Mt},anisotropyVector:{value:new xt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Mt}}]),vertexShader:Tt.meshphysical_vert,fragmentShader:Tt.meshphysical_frag};var Bl={r:0,b:0,g:0},Ks=new hi,Fb=new Ut;function Bb(n,e,t,i,s,r,o){let a=new St(0),l=r===!0?0:1,c,u,d=null,h=0,p=null;function y(T){let _=T.isScene===!0?T.background:null;return _&&_.isTexture&&(_=(T.backgroundBlurriness>0?t:e).get(_)),_}function g(T){let _=!1,R=y(T);R===null?f(a,l):R&&R.isColor&&(f(R,1),_=!0);let P=n.xr.getEnvironmentBlendMode();P==="additive"?i.buffers.color.setClear(0,0,0,1,o):P==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||_)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(T,_){let R=y(_);R&&(R.isCubeTexture||R.mapping===ia)?(u===void 0&&(u=new Kt(new Mi(1,1,1),new rn({name:"BackgroundCubeMaterial",uniforms:$s(Ti.backgroundCube.uniforms),vertexShader:Ti.backgroundCube.vertexShader,fragmentShader:Ti.backgroundCube.fragmentShader,side:In,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(P,D,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),Ks.copy(_.backgroundRotation),Ks.x*=-1,Ks.y*=-1,Ks.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(Ks.y*=-1,Ks.z*=-1),u.material.uniforms.envMap.value=R,u.material.uniforms.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Fb.makeRotationFromEuler(Ks)),u.material.toneMapped=Ft.getTransfer(R.colorSpace)!==zt,(d!==R||h!==R.version||p!==n.toneMapping)&&(u.material.needsUpdate=!0,d=R,h=R.version,p=n.toneMapping),u.layers.enableAll(),T.unshift(u,u.geometry,u.material,0,0,null)):R&&R.isTexture&&(c===void 0&&(c=new Kt(new di(2,2),new rn({name:"BackgroundMaterial",uniforms:$s(Ti.background.uniforms),vertexShader:Ti.background.vertexShader,fragmentShader:Ti.background.fragmentShader,side:qi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=R,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=Ft.getTransfer(R.colorSpace)!==zt,R.matrixAutoUpdate===!0&&R.updateMatrix(),c.material.uniforms.uvTransform.value.copy(R.matrix),(d!==R||h!==R.version||p!==n.toneMapping)&&(c.material.needsUpdate=!0,d=R,h=R.version,p=n.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null))}function f(T,_){T.getRGB(Bl,nd(n)),i.buffers.color.setClear(Bl.r,Bl.g,Bl.b,_,o)}function S(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(T,_=1){a.set(T),l=_,f(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(T){l=T,f(a,l)},render:g,addToRenderList:m,dispose:S}}function kb(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=h(null),r=s,o=!1;function a(b,B,G,L,F){let z=!1,U=d(L,G,B);r!==U&&(r=U,c(r.object)),z=p(b,L,G,F),z&&y(b,L,G,F),F!==null&&e.update(F,n.ELEMENT_ARRAY_BUFFER),(z||o)&&(o=!1,_(b,B,G,L),F!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(F).buffer))}function l(){return n.createVertexArray()}function c(b){return n.bindVertexArray(b)}function u(b){return n.deleteVertexArray(b)}function d(b,B,G){let L=G.wireframe===!0,F=i[b.id];F===void 0&&(F={},i[b.id]=F);let z=F[B.id];z===void 0&&(z={},F[B.id]=z);let U=z[L];return U===void 0&&(U=h(l()),z[L]=U),U}function h(b){let B=[],G=[],L=[];for(let F=0;F<t;F++)B[F]=0,G[F]=0,L[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:G,attributeDivisors:L,object:b,attributes:{},index:null}}function p(b,B,G,L){let F=r.attributes,z=B.attributes,U=0,W=G.getAttributes();for(let k in W)if(W[k].location>=0){let Q=F[k],Se=z[k];if(Se===void 0&&(k==="instanceMatrix"&&b.instanceMatrix&&(Se=b.instanceMatrix),k==="instanceColor"&&b.instanceColor&&(Se=b.instanceColor)),Q===void 0||Q.attribute!==Se||Se&&Q.data!==Se.data)return!0;U++}return r.attributesNum!==U||r.index!==L}function y(b,B,G,L){let F={},z=B.attributes,U=0,W=G.getAttributes();for(let k in W)if(W[k].location>=0){let Q=z[k];Q===void 0&&(k==="instanceMatrix"&&b.instanceMatrix&&(Q=b.instanceMatrix),k==="instanceColor"&&b.instanceColor&&(Q=b.instanceColor));let Se={};Se.attribute=Q,Q&&Q.data&&(Se.data=Q.data),F[k]=Se,U++}r.attributes=F,r.attributesNum=U,r.index=L}function g(){let b=r.newAttributes;for(let B=0,G=b.length;B<G;B++)b[B]=0}function m(b){f(b,0)}function f(b,B){let G=r.newAttributes,L=r.enabledAttributes,F=r.attributeDivisors;G[b]=1,L[b]===0&&(n.enableVertexAttribArray(b),L[b]=1),F[b]!==B&&(n.vertexAttribDivisor(b,B),F[b]=B)}function S(){let b=r.newAttributes,B=r.enabledAttributes;for(let G=0,L=B.length;G<L;G++)B[G]!==b[G]&&(n.disableVertexAttribArray(G),B[G]=0)}function T(b,B,G,L,F,z,U){U===!0?n.vertexAttribIPointer(b,B,G,F,z):n.vertexAttribPointer(b,B,G,L,F,z)}function _(b,B,G,L){g();let F=L.attributes,z=G.getAttributes(),U=B.defaultAttributeValues;for(let W in z){let k=z[W];if(k.location>=0){let X=F[W];if(X===void 0&&(W==="instanceMatrix"&&b.instanceMatrix&&(X=b.instanceMatrix),W==="instanceColor"&&b.instanceColor&&(X=b.instanceColor)),X!==void 0){let Q=X.normalized,Se=X.itemSize,Me=e.get(X);if(Me===void 0)continue;let Re=Me.buffer,ye=Me.type,Be=Me.bytesPerElement,de=ye===n.INT||ye===n.UNSIGNED_INT||X.gpuType===il;if(X.isInterleavedBufferAttribute){let J=X.data,we=J.stride,Le=X.offset;if(J.isInstancedInterleavedBuffer){for(let q=0;q<k.locationSize;q++)f(k.location+q,J.meshPerAttribute);b.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let q=0;q<k.locationSize;q++)m(k.location+q);n.bindBuffer(n.ARRAY_BUFFER,Re);for(let q=0;q<k.locationSize;q++)T(k.location+q,Se/k.locationSize,ye,Q,we*Be,(Le+Se/k.locationSize*q)*Be,de)}else{if(X.isInstancedBufferAttribute){for(let J=0;J<k.locationSize;J++)f(k.location+J,X.meshPerAttribute);b.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let J=0;J<k.locationSize;J++)m(k.location+J);n.bindBuffer(n.ARRAY_BUFFER,Re);for(let J=0;J<k.locationSize;J++)T(k.location+J,Se/k.locationSize,ye,Q,Se*Be,Se/k.locationSize*J*Be,de)}}else if(U!==void 0){let Q=U[W];if(Q!==void 0)switch(Q.length){case 2:n.vertexAttrib2fv(k.location,Q);break;case 3:n.vertexAttrib3fv(k.location,Q);break;case 4:n.vertexAttrib4fv(k.location,Q);break;default:n.vertexAttrib1fv(k.location,Q)}}}}S()}function R(){A();for(let b in i){let B=i[b];for(let G in B){let L=B[G];for(let F in L)u(L[F].object),delete L[F];delete B[G]}delete i[b]}}function P(b){if(i[b.id]===void 0)return;let B=i[b.id];for(let G in B){let L=B[G];for(let F in L)u(L[F].object),delete L[F];delete B[G]}delete i[b.id]}function D(b){for(let B in i){let G=i[B];if(G[b.id]===void 0)continue;let L=G[b.id];for(let F in L)u(L[F].object),delete L[F];delete G[b.id]}}function A(){v(),o=!0,r!==s&&(r=s,c(r.object))}function v(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:A,resetDefaultState:v,dispose:R,releaseStatesOfGeometry:P,releaseStatesOfProgram:D,initAttributes:g,enableAttribute:m,disableUnusedAttributes:S}}function Ob(n,e,t){let i;function s(c){i=c}function r(c,u){n.drawArrays(i,c,u),t.update(u,i,1)}function o(c,u,d){d!==0&&(n.drawArraysInstanced(i,c,u,d),t.update(u,i,d))}function a(c,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,u,0,d);let p=0;for(let y=0;y<d;y++)p+=u[y];t.update(p,i,1)}function l(c,u,d,h){if(d===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let y=0;y<c.length;y++)o(c[y],u[y],h[y]);else{p.multiDrawArraysInstancedWEBGL(i,c,0,u,0,h,0,d);let y=0;for(let g=0;g<d;g++)y+=u[g]*h[g];t.update(y,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function zb(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let D=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(D.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(D){return!(D!==Gn&&i.convert(D)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(D){let A=D===Wr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(D!==fi&&i.convert(D)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&D!==pi&&!A)}function l(D){if(D==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";D="mediump"}return D==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let d=t.logarithmicDepthBuffer===!0,h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),f=n.getParameter(n.MAX_VERTEX_ATTRIBS),S=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),T=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),R=y>0,P=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:p,maxVertexTextures:y,maxTextureSize:g,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:S,maxVaryings:T,maxFragmentUniforms:_,vertexTextures:R,maxSamples:P}}function Vb(n){let e=this,t=null,i=0,s=!1,r=!1,o=new _i,a=new Mt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let p=d.length!==0||h||i!==0||s;return s=h,i=d.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){t=u(d,h,0)},this.setState=function(d,h,p){let y=d.clippingPlanes,g=d.clipIntersection,m=d.clipShadows,f=n.get(d);if(!s||y===null||y.length===0||r&&!m)r?u(null):c();else{let S=r?0:i,T=S*4,_=f.clippingState||null;l.value=_,_=u(y,h,T,p);for(let R=0;R!==T;++R)_[R]=t[R];f.clippingState=_,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(d,h,p,y){let g=d!==null?d.length:0,m=null;if(g!==0){if(m=l.value,y!==!0||m===null){let f=p+g*4,S=h.matrixWorldInverse;a.getNormalMatrix(S),(m===null||m.length<f)&&(m=new Float32Array(f));for(let T=0,_=p;T!==g;++T,_+=4)o.copy(d[T]).applyMatrix4(S,a),o.normal.toArray(m,_),m[_+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,m}}function Hb(n){let e=new WeakMap;function t(o,a){return a===el?o.mapping=Xs:a===tl&&(o.mapping=Ys),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===el||a===tl)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Dc(l.height);return c.fromEquirectangularTexture(n,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var $r=4,Mm=[.125,.215,.35,.446,.526,.582],js=20,od=new Zi,wm=new St,ad=null,cd=0,ld=0,ud=!1,Zs=(1+Math.sqrt(5))/2,Yr=1/Zs,Tm=[new he(-Zs,Yr,0),new he(Zs,Yr,0),new he(-Yr,0,Zs),new he(Yr,0,Zs),new he(0,Zs,-Yr),new he(0,Zs,Yr),new he(-1,1,-1),new he(1,1,-1),new he(-1,1,1),new he(1,1,1)],Gb=new he,zl=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100,r={}){let{size:o=256,position:a=Gb}=r;ad=this._renderer.getRenderTarget(),cd=this._renderer.getActiveCubeFace(),ld=this._renderer.getActiveMipmapLevel(),ud=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,s,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Rm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Am(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(ad,cd,ld),this._renderer.xr.enabled=ud,e.scissorTest=!1,kl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Xs||e.mapping===Ys?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ad=this._renderer.getRenderTarget(),cd=this._renderer.getActiveCubeFace(),ld=this._renderer.getActiveMipmapLevel(),ud=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Vn,minFilter:Vn,generateMipmaps:!1,type:Wr,format:Gn,colorSpace:Os,depthBuffer:!1},s=Em(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Em(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Wb(r)),this._blurMaterial=qb(r,e,t)}return s}_compileMaterial(e){let t=new Kt(this._lodPlanes[0],e);this._renderer.compile(t,od)}_sceneToCubeUV(e,t,i,s,r){let l=new Sn(90,1,t,i),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],d=this._renderer,h=d.autoClear,p=d.toneMapping;d.getClearColor(wm),d.toneMapping=es,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(s),d.clearDepth(),d.setRenderTarget(null));let g=new zs({name:"PMREM.Background",side:In,depthWrite:!1,depthTest:!1}),m=new Kt(new Mi,g),f=!1,S=e.background;S?S.isColor&&(g.color.copy(S),e.background=null,f=!0):(g.color.copy(wm),f=!0);for(let T=0;T<6;T++){let _=T%3;_===0?(l.up.set(0,c[T],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+u[T],r.y,r.z)):_===1?(l.up.set(0,0,c[T]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+u[T],r.z)):(l.up.set(0,c[T],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+u[T]));let R=this._cubeSize;kl(s,_*R,T>2?R:0,R,R),d.setRenderTarget(s),f&&d.render(m,l),d.render(e,l)}m.geometry.dispose(),m.material.dispose(),d.toneMapping=p,d.autoClear=h,e.background=S}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===Xs||e.mapping===Ys;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Rm()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Am());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Kt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;kl(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(o,od)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Tm[(s-r-1)%Tm.length];this._blur(e,r-1,r,o,a)}t.autoClear=i}_blur(e,t,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,s,"latitudinal",r),this._halfBlur(o,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,d=new Kt(this._lodPlanes[s],c),h=c.uniforms,p=this._sizeLods[i]-1,y=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*js-1),g=r/y,m=isFinite(r)?1+Math.floor(u*g):js;m>js&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${js}`);let f=[],S=0;for(let D=0;D<js;++D){let A=D/g,v=Math.exp(-A*A/2);f.push(v),D===0?S+=v:D<m&&(S+=2*v)}for(let D=0;D<f.length;D++)f[D]=f[D]/S;h.envMap.value=e.texture,h.samples.value=m,h.weights.value=f,h.latitudinal.value=o==="latitudinal",a&&(h.poleAxis.value=a);let{_lodMax:T}=this;h.dTheta.value=y,h.mipInt.value=T-i;let _=this._sizeLods[s],R=3*_*(s>T-$r?s-T+$r:0),P=4*(this._cubeSize-_);kl(t,R,P,3*_,2*_),l.setRenderTarget(t),l.render(d,od)}};function Wb(n){let e=[],t=[],i=[],s=n,r=n-$r+1+Mm.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>n-$r?l=Mm[o-n+$r-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),u=-c,d=1+c,h=[u,u,d,u,d,d,u,u,d,d,u,d],p=6,y=6,g=3,m=2,f=1,S=new Float32Array(g*y*p),T=new Float32Array(m*y*p),_=new Float32Array(f*y*p);for(let P=0;P<p;P++){let D=P%3*2/3-1,A=P>2?0:-1,v=[D,A,0,D+2/3,A,0,D+2/3,A+1,0,D,A,0,D+2/3,A+1,0,D,A+1,0];S.set(v,g*y*P),T.set(h,m*y*P);let b=[P,P,P,P,P,P];_.set(b,f*y*P)}let R=new mn;R.setAttribute("position",new Zt(S,g)),R.setAttribute("uv",new Zt(T,m)),R.setAttribute("faceIndex",new Zt(_,f)),e.push(R),s>$r&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Em(n,e,t){let i=new Nn(n,e,t);return i.texture.mapping=ia,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function kl(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function qb(n,e,t){let i=new Float32Array(js),s=new he(0,1,0);return new rn({name:"SphericalGaussianBlur",defines:{n:js,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:_d(),fragmentShader:`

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
		`,blending:ji,depthTest:!1,depthWrite:!1})}function Am(){return new rn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:_d(),fragmentShader:`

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
		`,blending:ji,depthTest:!1,depthWrite:!1})}function Rm(){return new rn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:_d(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ji,depthTest:!1,depthWrite:!1})}function _d(){return`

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
	`}function Xb(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===el||l===tl,u=l===Xs||l===Ys;if(c||u){let d=e.get(a),h=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==h)return t===null&&(t=new zl(n)),d=c?t.fromEquirectangular(a,d):t.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),d.texture;if(d!==void 0)return d.texture;{let p=a.image;return c&&p&&p.height>0||u&&p&&s(p)?(t===null&&(t=new zl(n)),d=c?t.fromEquirectangular(a):t.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),a.addEventListener("dispose",r),d.texture):null}}}return a}function s(a){let l=0,c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function Yb(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Ur("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function $b(n,e,t,i){let s={},r=new WeakMap;function o(d){let h=d.target;h.index!==null&&e.remove(h.index);for(let y in h.attributes)e.remove(h.attributes[y]);h.removeEventListener("dispose",o),delete s[h.id];let p=r.get(h);p&&(e.remove(p),r.delete(h)),i.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function a(d,h){return s[h.id]===!0||(h.addEventListener("dispose",o),s[h.id]=!0,t.memory.geometries++),h}function l(d){let h=d.attributes;for(let p in h)e.update(h[p],n.ARRAY_BUFFER)}function c(d){let h=[],p=d.index,y=d.attributes.position,g=0;if(p!==null){let S=p.array;g=p.version;for(let T=0,_=S.length;T<_;T+=3){let R=S[T+0],P=S[T+1],D=S[T+2];h.push(R,P,P,D,D,R)}}else if(y!==void 0){let S=y.array;g=y.version;for(let T=0,_=S.length/3-1;T<_;T+=3){let R=T+0,P=T+1,D=T+2;h.push(R,P,P,D,D,R)}}else return;let m=new(td(h)?Go:Ho)(h,1);m.version=g;let f=r.get(d);f&&e.remove(f),r.set(d,m)}function u(d){let h=r.get(d);if(h){let p=d.index;p!==null&&h.version<p.version&&c(d)}else c(d);return r.get(d)}return{get:a,update:l,getWireframeAttribute:u}}function Kb(n,e,t){let i;function s(h){i=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function l(h,p){n.drawElements(i,p,r,h*o),t.update(p,i,1)}function c(h,p,y){y!==0&&(n.drawElementsInstanced(i,p,r,h*o,y),t.update(p,i,y))}function u(h,p,y){if(y===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,r,h,0,y);let m=0;for(let f=0;f<y;f++)m+=p[f];t.update(m,i,1)}function d(h,p,y,g){if(y===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<h.length;f++)c(h[f]/o,p[f],g[f]);else{m.multiDrawElementsInstancedWEBGL(i,p,0,r,h,0,g,0,y);let f=0;for(let S=0;S<y;S++)f+=p[S]*g[S];t.update(f,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function Jb(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function Zb(n,e,t){let i=new WeakMap,s=new qt;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=u!==void 0?u.length:0,h=i.get(a);if(h===void 0||h.count!==d){let v=function(){D.dispose(),i.delete(a),a.removeEventListener("dispose",v)};h!==void 0&&h.texture.dispose();let p=a.morphAttributes.position!==void 0,y=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],S=a.morphAttributes.color||[],T=0;p===!0&&(T=1),y===!0&&(T=2),g===!0&&(T=3);let _=a.attributes.position.count*T,R=1;_>e.maxTextureSize&&(R=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let P=new Float32Array(_*R*4*d),D=new zo(P,_,R,d);D.type=pi,D.needsUpdate=!0;let A=T*4;for(let b=0;b<d;b++){let B=m[b],G=f[b],L=S[b],F=_*R*4*b;for(let z=0;z<B.count;z++){let U=z*A;p===!0&&(s.fromBufferAttribute(B,z),P[F+U+0]=s.x,P[F+U+1]=s.y,P[F+U+2]=s.z,P[F+U+3]=0),y===!0&&(s.fromBufferAttribute(G,z),P[F+U+4]=s.x,P[F+U+5]=s.y,P[F+U+6]=s.z,P[F+U+7]=0),g===!0&&(s.fromBufferAttribute(L,z),P[F+U+8]=s.x,P[F+U+9]=s.y,P[F+U+10]=s.z,P[F+U+11]=L.itemSize===4?s.w:1)}}h={count:d,texture:D,size:new xt(_,R)},i.set(a,h),a.addEventListener("dispose",v)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let p=0;for(let g=0;g<c.length;g++)p+=c[g];let y=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",y),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:r}}function jb(n,e,t,i){let s=new WeakMap;function r(l){let c=i.render.frame,u=l.geometry,d=e.get(l,u);if(s.get(d)!==c&&(e.update(d),s.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let h=l.skeleton;s.get(h)!==c&&(h.update(),s.set(h,c))}return d}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var Ym=new Pn,Cm=new Ji(1,1),$m=new zo,Km=new Pc,Jm=new Wo,Pm=[],Im=[],Dm=new Float32Array(16),Lm=new Float32Array(9),Um=new Float32Array(4);function Jr(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Pm[s];if(r===void 0&&(r=new Float32Array(s),Pm[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function dn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function fn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Hl(n,e){let t=Im[e];t===void 0&&(t=new Int32Array(e),Im[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Qb(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function eS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(dn(t,e))return;n.uniform2fv(this.addr,e),fn(t,e)}}function tS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(dn(t,e))return;n.uniform3fv(this.addr,e),fn(t,e)}}function nS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(dn(t,e))return;n.uniform4fv(this.addr,e),fn(t,e)}}function iS(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(dn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),fn(t,e)}else{if(dn(t,i))return;Um.set(i),n.uniformMatrix2fv(this.addr,!1,Um),fn(t,i)}}function sS(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(dn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),fn(t,e)}else{if(dn(t,i))return;Lm.set(i),n.uniformMatrix3fv(this.addr,!1,Lm),fn(t,i)}}function rS(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(dn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),fn(t,e)}else{if(dn(t,i))return;Dm.set(i),n.uniformMatrix4fv(this.addr,!1,Dm),fn(t,i)}}function oS(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function aS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(dn(t,e))return;n.uniform2iv(this.addr,e),fn(t,e)}}function cS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(dn(t,e))return;n.uniform3iv(this.addr,e),fn(t,e)}}function lS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(dn(t,e))return;n.uniform4iv(this.addr,e),fn(t,e)}}function uS(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function hS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(dn(t,e))return;n.uniform2uiv(this.addr,e),fn(t,e)}}function dS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(dn(t,e))return;n.uniform3uiv(this.addr,e),fn(t,e)}}function fS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(dn(t,e))return;n.uniform4uiv(this.addr,e),fn(t,e)}}function pS(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Cm.compareFunction=jh,r=Cm):r=Ym,t.setTexture2D(e||r,s)}function mS(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Km,s)}function gS(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||Jm,s)}function yS(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||$m,s)}function vS(n){switch(n){case 5126:return Qb;case 35664:return eS;case 35665:return tS;case 35666:return nS;case 35674:return iS;case 35675:return sS;case 35676:return rS;case 5124:case 35670:return oS;case 35667:case 35671:return aS;case 35668:case 35672:return cS;case 35669:case 35673:return lS;case 5125:return uS;case 36294:return hS;case 36295:return dS;case 36296:return fS;case 35678:case 36198:case 36298:case 36306:case 35682:return pS;case 35679:case 36299:case 36307:return mS;case 35680:case 36300:case 36308:case 36293:return gS;case 36289:case 36303:case 36311:case 36292:return yS}}function xS(n,e){n.uniform1fv(this.addr,e)}function _S(n,e){let t=Jr(e,this.size,2);n.uniform2fv(this.addr,t)}function bS(n,e){let t=Jr(e,this.size,3);n.uniform3fv(this.addr,t)}function SS(n,e){let t=Jr(e,this.size,4);n.uniform4fv(this.addr,t)}function MS(n,e){let t=Jr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function wS(n,e){let t=Jr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function TS(n,e){let t=Jr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function ES(n,e){n.uniform1iv(this.addr,e)}function AS(n,e){n.uniform2iv(this.addr,e)}function RS(n,e){n.uniform3iv(this.addr,e)}function CS(n,e){n.uniform4iv(this.addr,e)}function PS(n,e){n.uniform1uiv(this.addr,e)}function IS(n,e){n.uniform2uiv(this.addr,e)}function DS(n,e){n.uniform3uiv(this.addr,e)}function LS(n,e){n.uniform4uiv(this.addr,e)}function US(n,e,t){let i=this.cache,s=e.length,r=Hl(t,s);dn(i,r)||(n.uniform1iv(this.addr,r),fn(i,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Ym,r[o])}function NS(n,e,t){let i=this.cache,s=e.length,r=Hl(t,s);dn(i,r)||(n.uniform1iv(this.addr,r),fn(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Km,r[o])}function FS(n,e,t){let i=this.cache,s=e.length,r=Hl(t,s);dn(i,r)||(n.uniform1iv(this.addr,r),fn(i,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Jm,r[o])}function BS(n,e,t){let i=this.cache,s=e.length,r=Hl(t,s);dn(i,r)||(n.uniform1iv(this.addr,r),fn(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||$m,r[o])}function kS(n){switch(n){case 5126:return xS;case 35664:return _S;case 35665:return bS;case 35666:return SS;case 35674:return MS;case 35675:return wS;case 35676:return TS;case 5124:case 35670:return ES;case 35667:case 35671:return AS;case 35668:case 35672:return RS;case 35669:case 35673:return CS;case 5125:return PS;case 36294:return IS;case 36295:return DS;case 36296:return LS;case 35678:case 36198:case 36298:case 36306:case 35682:return US;case 35679:case 36299:case 36307:return NS;case 35680:case 36300:case 36308:case 36293:return FS;case 36289:case 36303:case 36311:case 36292:return BS}}var dd=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=vS(t.type)}},fd=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=kS(t.type)}},pd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},hd=/(\w+)(\])?(\[|\.)?/g;function Nm(n,e){n.seq.push(e),n.map[e.id]=e}function OS(n,e,t){let i=n.name,s=i.length;for(hd.lastIndex=0;;){let r=hd.exec(i),o=hd.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Nm(t,c===void 0?new dd(a,n,e):new fd(a,n,e));break}else{let d=t.map[a];d===void 0&&(d=new pd(a),Nm(t,d)),t=d}}}var Kr=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);OS(r,o,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function Fm(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var zS=37297,VS=0;function HS(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var Bm=new Mt;function GS(n){Ft._getMatrix(Bm,Ft.workingColorSpace,n);let e=`mat3( ${Bm.elements.map(t=>t.toFixed(4))} )`;switch(Ft.getTransfer(n)){case Bo:return[e,"LinearTransferOETF"];case zt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function km(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+HS(n.getShaderSource(e),a)}else return r}function WS(n,e){let t=GS(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function qS(n,e){let t;switch(e){case jp:t="Linear";break;case Qp:t="Reinhard";break;case em:t="Cineon";break;case tm:t="ACESFilmic";break;case im:t="AgX";break;case sm:t="Neutral";break;case nm:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ol=new he;function XS(){Ft.getLuminanceCoefficients(Ol);let n=Ol.x.toFixed(4),e=Ol.y.toFixed(4),t=Ol.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function YS(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(la).join(`
`)}function $S(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function KS(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function la(n){return n!==""}function Om(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function zm(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var JS=/^[ \t]*#include +<([\w\d./]+)>/gm;function md(n){return n.replace(JS,jS)}var ZS=new Map;function jS(n,e){let t=Tt[e];if(t===void 0){let i=ZS.get(e);if(i!==void 0)t=Tt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return md(t)}var QS=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Vm(n){return n.replace(QS,eM)}function eM(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Hm(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function tM(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===kh?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Ip?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===wi&&(e="SHADOWMAP_TYPE_VSM"),e}function nM(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Xs:case Ys:e="ENVMAP_TYPE_CUBE";break;case ia:e="ENVMAP_TYPE_CUBE_UV";break}return e}function iM(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Ys:e="ENVMAP_MODE_REFRACTION";break}return e}function sM(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Vh:e="ENVMAP_BLENDING_MULTIPLY";break;case Jp:e="ENVMAP_BLENDING_MIX";break;case Zp:e="ENVMAP_BLENDING_ADD";break}return e}function rM(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function oM(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=tM(t),c=nM(t),u=iM(t),d=sM(t),h=rM(t),p=YS(t),y=$S(r),g=s.createProgram(),m,f,S=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y].filter(la).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y].filter(la).join(`
`),f.length>0&&(f+=`
`)):(m=[Hm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(la).join(`
`),f=[Hm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==es?"#define TONE_MAPPING":"",t.toneMapping!==es?Tt.tonemapping_pars_fragment:"",t.toneMapping!==es?qS("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Tt.colorspace_pars_fragment,WS("linearToOutputTexel",t.outputColorSpace),XS(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(la).join(`
`)),o=md(o),o=Om(o,t),o=zm(o,t),a=md(a),a=Om(a,t),a=zm(a,t),o=Vm(o),a=Vm(a),t.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",t.glslVersion===ed?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ed?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let T=S+m+o,_=S+f+a,R=Fm(s,s.VERTEX_SHADER,T),P=Fm(s,s.FRAGMENT_SHADER,_);s.attachShader(g,R),s.attachShader(g,P),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function D(B){if(n.debug.checkShaderErrors){let G=s.getProgramInfoLog(g)||"",L=s.getShaderInfoLog(R)||"",F=s.getShaderInfoLog(P)||"",z=G.trim(),U=L.trim(),W=F.trim(),k=!0,X=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(k=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,R,P);else{let Q=km(s,R,"vertex"),Se=km(s,P,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+B.name+`
Material Type: `+B.type+`

Program Info Log: `+z+`
`+Q+`
`+Se)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):(U===""||W==="")&&(X=!1);X&&(B.diagnostics={runnable:k,programLog:z,vertexShader:{log:U,prefix:m},fragmentShader:{log:W,prefix:f}})}s.deleteShader(R),s.deleteShader(P),A=new Kr(s,g),v=KS(s,g)}let A;this.getUniforms=function(){return A===void 0&&D(this),A};let v;this.getAttributes=function(){return v===void 0&&D(this),v};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(g,zS)),b},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=VS++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=R,this.fragmentShader=P,this}var aM=0,gd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new yd(e),t.set(e,i)),i}},yd=class{constructor(e){this.id=aM++,this.code=e,this.usedTimes=0}};function cM(n,e,t,i,s,r,o){let a=new Vo,l=new gd,c=new Set,u=[],d=s.logarithmicDepthBuffer,h=s.vertexTextures,p=s.precision,y={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(v){return c.add(v),v===0?"uv":`uv${v}`}function m(v,b,B,G,L){let F=G.fog,z=L.geometry,U=v.isMeshStandardMaterial?G.environment:null,W=(v.isMeshStandardMaterial?t:e).get(v.envMap||U),k=W&&W.mapping===ia?W.image.height:null,X=y[v.type];v.precision!==null&&(p=s.getMaxPrecision(v.precision),p!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",p,"instead."));let Q=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,Se=Q!==void 0?Q.length:0,Me=0;z.morphAttributes.position!==void 0&&(Me=1),z.morphAttributes.normal!==void 0&&(Me=2),z.morphAttributes.color!==void 0&&(Me=3);let Re,ye,Be,de;if(X){let ht=Ti[X];Re=ht.vertexShader,ye=ht.fragmentShader}else Re=v.vertexShader,ye=v.fragmentShader,l.update(v),Be=l.getVertexShaderID(v),de=l.getFragmentShaderID(v);let J=n.getRenderTarget(),we=n.state.buffers.depth.getReversed(),Le=L.isInstancedMesh===!0,q=L.isBatchedMesh===!0,se=!!v.map,ge=!!v.matcap,x=!!W,te=!!v.aoMap,be=!!v.lightMap,V=!!v.bumpMap,K=!!v.normalMap,ae=!!v.displacementMap,ce=!!v.emissiveMap,Oe=!!v.metalnessMap,Ie=!!v.roughnessMap,Ue=v.anisotropy>0,N=v.clearcoat>0,M=v.dispersion>0,j=v.iridescence>0,H=v.sheen>0,ie=v.transmission>0,ne=Ue&&!!v.anisotropyMap,I=N&&!!v.clearcoatMap,Y=N&&!!v.clearcoatNormalMap,ee=N&&!!v.clearcoatRoughnessMap,fe=j&&!!v.iridescenceMap,le=j&&!!v.iridescenceThicknessMap,ve=H&&!!v.sheenColorMap,Ee=H&&!!v.sheenRoughnessMap,Pe=!!v.specularMap,De=!!v.specularColorMap,ot=!!v.specularIntensityMap,$=ie&&!!v.transmissionMap,Ne=ie&&!!v.thicknessMap,Fe=!!v.gradientMap,Ye=!!v.alphaMap,Te=v.alphaTest>0,xe=!!v.alphaHash,We=!!v.extensions,je=es;v.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(je=n.toneMapping);let ut={shaderID:X,shaderType:v.type,shaderName:v.name,vertexShader:Re,fragmentShader:ye,defines:v.defines,customVertexShaderID:Be,customFragmentShaderID:de,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:p,batching:q,batchingColor:q&&L._colorsTexture!==null,instancing:Le,instancingColor:Le&&L.instanceColor!==null,instancingMorph:Le&&L.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:J===null?n.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:Os,alphaToCoverage:!!v.alphaToCoverage,map:se,matcap:ge,envMap:x,envMapMode:x&&W.mapping,envMapCubeUVHeight:k,aoMap:te,lightMap:be,bumpMap:V,normalMap:K,displacementMap:h&&ae,emissiveMap:ce,normalMapObjectSpace:K&&v.normalMapType===lm,normalMapTangentSpace:K&&v.normalMapType===Zh,metalnessMap:Oe,roughnessMap:Ie,anisotropy:Ue,anisotropyMap:ne,clearcoat:N,clearcoatMap:I,clearcoatNormalMap:Y,clearcoatRoughnessMap:ee,dispersion:M,iridescence:j,iridescenceMap:fe,iridescenceThicknessMap:le,sheen:H,sheenColorMap:ve,sheenRoughnessMap:Ee,specularMap:Pe,specularColorMap:De,specularIntensityMap:ot,transmission:ie,transmissionMap:$,thicknessMap:Ne,gradientMap:Fe,opaque:v.transparent===!1&&v.blending===Bs&&v.alphaToCoverage===!1,alphaMap:Ye,alphaTest:Te,alphaHash:xe,combine:v.combine,mapUv:se&&g(v.map.channel),aoMapUv:te&&g(v.aoMap.channel),lightMapUv:be&&g(v.lightMap.channel),bumpMapUv:V&&g(v.bumpMap.channel),normalMapUv:K&&g(v.normalMap.channel),displacementMapUv:ae&&g(v.displacementMap.channel),emissiveMapUv:ce&&g(v.emissiveMap.channel),metalnessMapUv:Oe&&g(v.metalnessMap.channel),roughnessMapUv:Ie&&g(v.roughnessMap.channel),anisotropyMapUv:ne&&g(v.anisotropyMap.channel),clearcoatMapUv:I&&g(v.clearcoatMap.channel),clearcoatNormalMapUv:Y&&g(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ee&&g(v.clearcoatRoughnessMap.channel),iridescenceMapUv:fe&&g(v.iridescenceMap.channel),iridescenceThicknessMapUv:le&&g(v.iridescenceThicknessMap.channel),sheenColorMapUv:ve&&g(v.sheenColorMap.channel),sheenRoughnessMapUv:Ee&&g(v.sheenRoughnessMap.channel),specularMapUv:Pe&&g(v.specularMap.channel),specularColorMapUv:De&&g(v.specularColorMap.channel),specularIntensityMapUv:ot&&g(v.specularIntensityMap.channel),transmissionMapUv:$&&g(v.transmissionMap.channel),thicknessMapUv:Ne&&g(v.thicknessMap.channel),alphaMapUv:Ye&&g(v.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(K||Ue),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!z.attributes.uv&&(se||Ye),fog:!!F,useFog:v.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:v.flatShading===!0&&v.wireframe===!1,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:we,skinning:L.isSkinnedMesh===!0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:Se,morphTextureStride:Me,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:v.dithering,shadowMapEnabled:n.shadowMap.enabled&&B.length>0,shadowMapType:n.shadowMap.type,toneMapping:je,decodeVideoTexture:se&&v.map.isVideoTexture===!0&&Ft.getTransfer(v.map.colorSpace)===zt,decodeVideoTextureEmissive:ce&&v.emissiveMap.isVideoTexture===!0&&Ft.getTransfer(v.emissiveMap.colorSpace)===zt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Dn,flipSided:v.side===In,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:We&&v.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(We&&v.extensions.multiDraw===!0||q)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return ut.vertexUv1s=c.has(1),ut.vertexUv2s=c.has(2),ut.vertexUv3s=c.has(3),c.clear(),ut}function f(v){let b=[];if(v.shaderID?b.push(v.shaderID):(b.push(v.customVertexShaderID),b.push(v.customFragmentShaderID)),v.defines!==void 0)for(let B in v.defines)b.push(B),b.push(v.defines[B]);return v.isRawShaderMaterial===!1&&(S(b,v),T(b,v),b.push(n.outputColorSpace)),b.push(v.customProgramCacheKey),b.join()}function S(v,b){v.push(b.precision),v.push(b.outputColorSpace),v.push(b.envMapMode),v.push(b.envMapCubeUVHeight),v.push(b.mapUv),v.push(b.alphaMapUv),v.push(b.lightMapUv),v.push(b.aoMapUv),v.push(b.bumpMapUv),v.push(b.normalMapUv),v.push(b.displacementMapUv),v.push(b.emissiveMapUv),v.push(b.metalnessMapUv),v.push(b.roughnessMapUv),v.push(b.anisotropyMapUv),v.push(b.clearcoatMapUv),v.push(b.clearcoatNormalMapUv),v.push(b.clearcoatRoughnessMapUv),v.push(b.iridescenceMapUv),v.push(b.iridescenceThicknessMapUv),v.push(b.sheenColorMapUv),v.push(b.sheenRoughnessMapUv),v.push(b.specularMapUv),v.push(b.specularColorMapUv),v.push(b.specularIntensityMapUv),v.push(b.transmissionMapUv),v.push(b.thicknessMapUv),v.push(b.combine),v.push(b.fogExp2),v.push(b.sizeAttenuation),v.push(b.morphTargetsCount),v.push(b.morphAttributeCount),v.push(b.numDirLights),v.push(b.numPointLights),v.push(b.numSpotLights),v.push(b.numSpotLightMaps),v.push(b.numHemiLights),v.push(b.numRectAreaLights),v.push(b.numDirLightShadows),v.push(b.numPointLightShadows),v.push(b.numSpotLightShadows),v.push(b.numSpotLightShadowsWithMaps),v.push(b.numLightProbes),v.push(b.shadowMapType),v.push(b.toneMapping),v.push(b.numClippingPlanes),v.push(b.numClipIntersection),v.push(b.depthPacking)}function T(v,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),b.gradientMap&&a.enable(22),v.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),v.push(a.mask)}function _(v){let b=y[v.type],B;if(b){let G=Ti[b];B=_m.clone(G.uniforms)}else B=v.uniforms;return B}function R(v,b){let B;for(let G=0,L=u.length;G<L;G++){let F=u[G];if(F.cacheKey===b){B=F,++B.usedTimes;break}}return B===void 0&&(B=new oM(n,b,v,r),u.push(B)),B}function P(v){if(--v.usedTimes===0){let b=u.indexOf(v);u[b]=u[u.length-1],u.pop(),v.destroy()}}function D(v){l.remove(v)}function A(){l.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:_,acquireProgram:R,releaseProgram:P,releaseShaderCache:D,programs:u,dispose:A}}function lM(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function uM(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Gm(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Wm(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(d,h,p,y,g,m){let f=n[e];return f===void 0?(f={id:d.id,object:d,geometry:h,material:p,groupOrder:y,renderOrder:d.renderOrder,z:g,group:m},n[e]=f):(f.id=d.id,f.object=d,f.geometry=h,f.material=p,f.groupOrder=y,f.renderOrder=d.renderOrder,f.z=g,f.group=m),e++,f}function a(d,h,p,y,g,m){let f=o(d,h,p,y,g,m);p.transmission>0?i.push(f):p.transparent===!0?s.push(f):t.push(f)}function l(d,h,p,y,g,m){let f=o(d,h,p,y,g,m);p.transmission>0?i.unshift(f):p.transparent===!0?s.unshift(f):t.unshift(f)}function c(d,h){t.length>1&&t.sort(d||uM),i.length>1&&i.sort(h||Gm),s.length>1&&s.sort(h||Gm)}function u(){for(let d=e,h=n.length;d<h;d++){let p=n[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:u,sort:c}}function hM(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new Wm,n.set(i,[o])):s>=r.length?(o=new Wm,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function dM(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new he,color:new St};break;case"SpotLight":t={position:new he,direction:new he,color:new St,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new he,color:new St,distance:0,decay:0};break;case"HemisphereLight":t={direction:new he,skyColor:new St,groundColor:new St};break;case"RectAreaLight":t={color:new St,position:new he,halfWidth:new he,halfHeight:new he};break}return n[e.id]=t,t}}}function fM(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var pM=0;function mM(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function gM(n){let e=new dM,t=fM(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new he);let s=new he,r=new Ut,o=new Ut;function a(c){let u=0,d=0,h=0;for(let v=0;v<9;v++)i.probe[v].set(0,0,0);let p=0,y=0,g=0,m=0,f=0,S=0,T=0,_=0,R=0,P=0,D=0;c.sort(mM);for(let v=0,b=c.length;v<b;v++){let B=c[v],G=B.color,L=B.intensity,F=B.distance,z=B.shadow&&B.shadow.map?B.shadow.map.texture:null;if(B.isAmbientLight)u+=G.r*L,d+=G.g*L,h+=G.b*L;else if(B.isLightProbe){for(let U=0;U<9;U++)i.probe[U].addScaledVector(B.sh.coefficients[U],L);D++}else if(B.isDirectionalLight){let U=e.get(B);if(U.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){let W=B.shadow,k=t.get(B);k.shadowIntensity=W.intensity,k.shadowBias=W.bias,k.shadowNormalBias=W.normalBias,k.shadowRadius=W.radius,k.shadowMapSize=W.mapSize,i.directionalShadow[p]=k,i.directionalShadowMap[p]=z,i.directionalShadowMatrix[p]=B.shadow.matrix,S++}i.directional[p]=U,p++}else if(B.isSpotLight){let U=e.get(B);U.position.setFromMatrixPosition(B.matrixWorld),U.color.copy(G).multiplyScalar(L),U.distance=F,U.coneCos=Math.cos(B.angle),U.penumbraCos=Math.cos(B.angle*(1-B.penumbra)),U.decay=B.decay,i.spot[g]=U;let W=B.shadow;if(B.map&&(i.spotLightMap[R]=B.map,R++,W.updateMatrices(B),B.castShadow&&P++),i.spotLightMatrix[g]=W.matrix,B.castShadow){let k=t.get(B);k.shadowIntensity=W.intensity,k.shadowBias=W.bias,k.shadowNormalBias=W.normalBias,k.shadowRadius=W.radius,k.shadowMapSize=W.mapSize,i.spotShadow[g]=k,i.spotShadowMap[g]=z,_++}g++}else if(B.isRectAreaLight){let U=e.get(B);U.color.copy(G).multiplyScalar(L),U.halfWidth.set(B.width*.5,0,0),U.halfHeight.set(0,B.height*.5,0),i.rectArea[m]=U,m++}else if(B.isPointLight){let U=e.get(B);if(U.color.copy(B.color).multiplyScalar(B.intensity),U.distance=B.distance,U.decay=B.decay,B.castShadow){let W=B.shadow,k=t.get(B);k.shadowIntensity=W.intensity,k.shadowBias=W.bias,k.shadowNormalBias=W.normalBias,k.shadowRadius=W.radius,k.shadowMapSize=W.mapSize,k.shadowCameraNear=W.camera.near,k.shadowCameraFar=W.camera.far,i.pointShadow[y]=k,i.pointShadowMap[y]=z,i.pointShadowMatrix[y]=B.shadow.matrix,T++}i.point[y]=U,y++}else if(B.isHemisphereLight){let U=e.get(B);U.skyColor.copy(B.color).multiplyScalar(L),U.groundColor.copy(B.groundColor).multiplyScalar(L),i.hemi[f]=U,f++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=tt.LTC_FLOAT_1,i.rectAreaLTC2=tt.LTC_FLOAT_2):(i.rectAreaLTC1=tt.LTC_HALF_1,i.rectAreaLTC2=tt.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=d,i.ambient[2]=h;let A=i.hash;(A.directionalLength!==p||A.pointLength!==y||A.spotLength!==g||A.rectAreaLength!==m||A.hemiLength!==f||A.numDirectionalShadows!==S||A.numPointShadows!==T||A.numSpotShadows!==_||A.numSpotMaps!==R||A.numLightProbes!==D)&&(i.directional.length=p,i.spot.length=g,i.rectArea.length=m,i.point.length=y,i.hemi.length=f,i.directionalShadow.length=S,i.directionalShadowMap.length=S,i.pointShadow.length=T,i.pointShadowMap.length=T,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=S,i.pointShadowMatrix.length=T,i.spotLightMatrix.length=_+R-P,i.spotLightMap.length=R,i.numSpotLightShadowsWithMaps=P,i.numLightProbes=D,A.directionalLength=p,A.pointLength=y,A.spotLength=g,A.rectAreaLength=m,A.hemiLength=f,A.numDirectionalShadows=S,A.numPointShadows=T,A.numSpotShadows=_,A.numSpotMaps=R,A.numLightProbes=D,i.version=pM++)}function l(c,u){let d=0,h=0,p=0,y=0,g=0,m=u.matrixWorldInverse;for(let f=0,S=c.length;f<S;f++){let T=c[f];if(T.isDirectionalLight){let _=i.directional[d];_.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),d++}else if(T.isSpotLight){let _=i.spot[p];_.position.setFromMatrixPosition(T.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),p++}else if(T.isRectAreaLight){let _=i.rectArea[y];_.position.setFromMatrixPosition(T.matrixWorld),_.position.applyMatrix4(m),o.identity(),r.copy(T.matrixWorld),r.premultiply(m),o.extractRotation(r),_.halfWidth.set(T.width*.5,0,0),_.halfHeight.set(0,T.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),y++}else if(T.isPointLight){let _=i.point[h];_.position.setFromMatrixPosition(T.matrixWorld),_.position.applyMatrix4(m),h++}else if(T.isHemisphereLight){let _=i.hemi[g];_.direction.setFromMatrixPosition(T.matrixWorld),_.direction.transformDirection(m),g++}}}return{setup:a,setupView:l,state:i}}function qm(n){let e=new gM(n),t=[],i=[];function s(u){c.camera=u,t.length=0,i.length=0}function r(u){t.push(u)}function o(u){i.push(u)}function a(){e.setup(t)}function l(u){e.setupView(t,u)}let c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function yM(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new qm(n),e.set(s,[a])):r>=o.length?(a=new qm(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var vM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,xM=`uniform sampler2D shadow_pass;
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
}`;function _M(n,e,t){let i=new zr,s=new xt,r=new xt,o=new qt,a=new Vr({depthPacking:cm}),l=new Fc,c={},u=t.maxTextureSize,d={[qi]:In,[In]:qi,[Dn]:Dn},h=new rn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new xt},radius:{value:4}},vertexShader:vM,fragmentShader:xM}),p=h.clone();p.defines.HORIZONTAL_PASS=1;let y=new mn;y.setAttribute("position",new Zt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new Kt(y,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=kh;let f=this.type;this.render=function(P,D,A){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||P.length===0)return;let v=n.getRenderTarget(),b=n.getActiveCubeFace(),B=n.getActiveMipmapLevel(),G=n.state;G.setBlending(ji),G.buffers.depth.getReversed()===!0?G.buffers.color.setClear(0,0,0,0):G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);let L=f!==wi&&this.type===wi,F=f===wi&&this.type!==wi;for(let z=0,U=P.length;z<U;z++){let W=P[z],k=W.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",W,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let X=k.getFrameExtents();if(s.multiply(X),r.copy(k.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/X.x),s.x=r.x*X.x,k.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/X.y),s.y=r.y*X.y,k.mapSize.y=r.y)),k.map===null||L===!0||F===!0){let Se=this.type!==wi?{minFilter:Mn,magFilter:Mn}:{};k.map!==null&&k.map.dispose(),k.map=new Nn(s.x,s.y,Se),k.map.texture.name=W.name+".shadowMap",k.camera.updateProjectionMatrix()}n.setRenderTarget(k.map),n.clear();let Q=k.getViewportCount();for(let Se=0;Se<Q;Se++){let Me=k.getViewport(Se);o.set(r.x*Me.x,r.y*Me.y,r.x*Me.z,r.y*Me.w),G.viewport(o),k.updateMatrices(W,Se),i=k.getFrustum(),_(D,A,k.camera,W,this.type)}k.isPointLightShadow!==!0&&this.type===wi&&S(k,A),k.needsUpdate=!1}f=this.type,m.needsUpdate=!1,n.setRenderTarget(v,b,B)};function S(P,D){let A=e.update(g);h.defines.VSM_SAMPLES!==P.blurSamples&&(h.defines.VSM_SAMPLES=P.blurSamples,p.defines.VSM_SAMPLES=P.blurSamples,h.needsUpdate=!0,p.needsUpdate=!0),P.mapPass===null&&(P.mapPass=new Nn(s.x,s.y)),h.uniforms.shadow_pass.value=P.map.texture,h.uniforms.resolution.value=P.mapSize,h.uniforms.radius.value=P.radius,n.setRenderTarget(P.mapPass),n.clear(),n.renderBufferDirect(D,null,A,h,g,null),p.uniforms.shadow_pass.value=P.mapPass.texture,p.uniforms.resolution.value=P.mapSize,p.uniforms.radius.value=P.radius,n.setRenderTarget(P.map),n.clear(),n.renderBufferDirect(D,null,A,p,g,null)}function T(P,D,A,v){let b=null,B=A.isPointLight===!0?P.customDistanceMaterial:P.customDepthMaterial;if(B!==void 0)b=B;else if(b=A.isPointLight===!0?l:a,n.localClippingEnabled&&D.clipShadows===!0&&Array.isArray(D.clippingPlanes)&&D.clippingPlanes.length!==0||D.displacementMap&&D.displacementScale!==0||D.alphaMap&&D.alphaTest>0||D.map&&D.alphaTest>0||D.alphaToCoverage===!0){let G=b.uuid,L=D.uuid,F=c[G];F===void 0&&(F={},c[G]=F);let z=F[L];z===void 0&&(z=b.clone(),F[L]=z,D.addEventListener("dispose",R)),b=z}if(b.visible=D.visible,b.wireframe=D.wireframe,v===wi?b.side=D.shadowSide!==null?D.shadowSide:D.side:b.side=D.shadowSide!==null?D.shadowSide:d[D.side],b.alphaMap=D.alphaMap,b.alphaTest=D.alphaToCoverage===!0?.5:D.alphaTest,b.map=D.map,b.clipShadows=D.clipShadows,b.clippingPlanes=D.clippingPlanes,b.clipIntersection=D.clipIntersection,b.displacementMap=D.displacementMap,b.displacementScale=D.displacementScale,b.displacementBias=D.displacementBias,b.wireframeLinewidth=D.wireframeLinewidth,b.linewidth=D.linewidth,A.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let G=n.properties.get(b);G.light=A}return b}function _(P,D,A,v,b){if(P.visible===!1)return;if(P.layers.test(D.layers)&&(P.isMesh||P.isLine||P.isPoints)&&(P.castShadow||P.receiveShadow&&b===wi)&&(!P.frustumCulled||i.intersectsObject(P))){P.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,P.matrixWorld);let L=e.update(P),F=P.material;if(Array.isArray(F)){let z=L.groups;for(let U=0,W=z.length;U<W;U++){let k=z[U],X=F[k.materialIndex];if(X&&X.visible){let Q=T(P,X,v,b);P.onBeforeShadow(n,P,D,A,L,Q,k),n.renderBufferDirect(A,null,L,Q,P,k),P.onAfterShadow(n,P,D,A,L,Q,k)}}}else if(F.visible){let z=T(P,F,v,b);P.onBeforeShadow(n,P,D,A,L,z,null),n.renderBufferDirect(A,null,L,z,P,null),P.onAfterShadow(n,P,D,A,L,z,null)}}let G=P.children;for(let L=0,F=G.length;L<F;L++)_(G[L],D,A,v,b)}function R(P){P.target.removeEventListener("dispose",R);for(let A in c){let v=c[A],b=P.target.uuid;b in v&&(v[b].dispose(),delete v[b])}}}var bM={[Yc]:$c,[Kc]:jc,[Jc]:Qc,[ks]:Zc,[$c]:Yc,[jc]:Kc,[Qc]:Jc,[Zc]:ks};function SM(n,e){function t(){let $=!1,Ne=new qt,Fe=null,Ye=new qt(0,0,0,0);return{setMask:function(Te){Fe!==Te&&!$&&(n.colorMask(Te,Te,Te,Te),Fe=Te)},setLocked:function(Te){$=Te},setClear:function(Te,xe,We,je,ut){ut===!0&&(Te*=je,xe*=je,We*=je),Ne.set(Te,xe,We,je),Ye.equals(Ne)===!1&&(n.clearColor(Te,xe,We,je),Ye.copy(Ne))},reset:function(){$=!1,Fe=null,Ye.set(-1,0,0,0)}}}function i(){let $=!1,Ne=!1,Fe=null,Ye=null,Te=null;return{setReversed:function(xe){if(Ne!==xe){let We=e.get("EXT_clip_control");xe?We.clipControlEXT(We.LOWER_LEFT_EXT,We.ZERO_TO_ONE_EXT):We.clipControlEXT(We.LOWER_LEFT_EXT,We.NEGATIVE_ONE_TO_ONE_EXT),Ne=xe;let je=Te;Te=null,this.setClear(je)}},getReversed:function(){return Ne},setTest:function(xe){xe?J(n.DEPTH_TEST):we(n.DEPTH_TEST)},setMask:function(xe){Fe!==xe&&!$&&(n.depthMask(xe),Fe=xe)},setFunc:function(xe){if(Ne&&(xe=bM[xe]),Ye!==xe){switch(xe){case Yc:n.depthFunc(n.NEVER);break;case $c:n.depthFunc(n.ALWAYS);break;case Kc:n.depthFunc(n.LESS);break;case ks:n.depthFunc(n.LEQUAL);break;case Jc:n.depthFunc(n.EQUAL);break;case Zc:n.depthFunc(n.GEQUAL);break;case jc:n.depthFunc(n.GREATER);break;case Qc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Ye=xe}},setLocked:function(xe){$=xe},setClear:function(xe){Te!==xe&&(Ne&&(xe=1-xe),n.clearDepth(xe),Te=xe)},reset:function(){$=!1,Fe=null,Ye=null,Te=null,Ne=!1}}}function s(){let $=!1,Ne=null,Fe=null,Ye=null,Te=null,xe=null,We=null,je=null,ut=null;return{setTest:function(ht){$||(ht?J(n.STENCIL_TEST):we(n.STENCIL_TEST))},setMask:function(ht){Ne!==ht&&!$&&(n.stencilMask(ht),Ne=ht)},setFunc:function(ht,Dt,w){(Fe!==ht||Ye!==Dt||Te!==w)&&(n.stencilFunc(ht,Dt,w),Fe=ht,Ye=Dt,Te=w)},setOp:function(ht,Dt,w){(xe!==ht||We!==Dt||je!==w)&&(n.stencilOp(ht,Dt,w),xe=ht,We=Dt,je=w)},setLocked:function(ht){$=ht},setClear:function(ht){ut!==ht&&(n.clearStencil(ht),ut=ht)},reset:function(){$=!1,Ne=null,Fe=null,Ye=null,Te=null,xe=null,We=null,je=null,ut=null}}}let r=new t,o=new i,a=new s,l=new WeakMap,c=new WeakMap,u={},d={},h=new WeakMap,p=[],y=null,g=!1,m=null,f=null,S=null,T=null,_=null,R=null,P=null,D=new St(0,0,0),A=0,v=!1,b=null,B=null,G=null,L=null,F=null,z=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,W=0,k=n.getParameter(n.VERSION);k.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(k)[1]),U=W>=1):k.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),U=W>=2);let X=null,Q={},Se=n.getParameter(n.SCISSOR_BOX),Me=n.getParameter(n.VIEWPORT),Re=new qt().fromArray(Se),ye=new qt().fromArray(Me);function Be($,Ne,Fe,Ye){let Te=new Uint8Array(4),xe=n.createTexture();n.bindTexture($,xe),n.texParameteri($,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri($,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let We=0;We<Fe;We++)$===n.TEXTURE_3D||$===n.TEXTURE_2D_ARRAY?n.texImage3D(Ne,0,n.RGBA,1,1,Ye,0,n.RGBA,n.UNSIGNED_BYTE,Te):n.texImage2D(Ne+We,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Te);return xe}let de={};de[n.TEXTURE_2D]=Be(n.TEXTURE_2D,n.TEXTURE_2D,1),de[n.TEXTURE_CUBE_MAP]=Be(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),de[n.TEXTURE_2D_ARRAY]=Be(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),de[n.TEXTURE_3D]=Be(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),J(n.DEPTH_TEST),o.setFunc(ks),V(!1),K(Bh),J(n.CULL_FACE),te(ji);function J($){u[$]!==!0&&(n.enable($),u[$]=!0)}function we($){u[$]!==!1&&(n.disable($),u[$]=!1)}function Le($,Ne){return d[$]!==Ne?(n.bindFramebuffer($,Ne),d[$]=Ne,$===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=Ne),$===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=Ne),!0):!1}function q($,Ne){let Fe=p,Ye=!1;if($){Fe=h.get(Ne),Fe===void 0&&(Fe=[],h.set(Ne,Fe));let Te=$.textures;if(Fe.length!==Te.length||Fe[0]!==n.COLOR_ATTACHMENT0){for(let xe=0,We=Te.length;xe<We;xe++)Fe[xe]=n.COLOR_ATTACHMENT0+xe;Fe.length=Te.length,Ye=!0}}else Fe[0]!==n.BACK&&(Fe[0]=n.BACK,Ye=!0);Ye&&n.drawBuffers(Fe)}function se($){return y!==$?(n.useProgram($),y=$,!0):!1}let ge={[vs]:n.FUNC_ADD,[Lp]:n.FUNC_SUBTRACT,[Up]:n.FUNC_REVERSE_SUBTRACT};ge[Np]=n.MIN,ge[Fp]=n.MAX;let x={[Bp]:n.ZERO,[kp]:n.ONE,[Op]:n.SRC_COLOR,[Sc]:n.SRC_ALPHA,[qp]:n.SRC_ALPHA_SATURATE,[Gp]:n.DST_COLOR,[Vp]:n.DST_ALPHA,[zp]:n.ONE_MINUS_SRC_COLOR,[Mc]:n.ONE_MINUS_SRC_ALPHA,[Wp]:n.ONE_MINUS_DST_COLOR,[Hp]:n.ONE_MINUS_DST_ALPHA,[Xp]:n.CONSTANT_COLOR,[Yp]:n.ONE_MINUS_CONSTANT_COLOR,[$p]:n.CONSTANT_ALPHA,[Kp]:n.ONE_MINUS_CONSTANT_ALPHA};function te($,Ne,Fe,Ye,Te,xe,We,je,ut,ht){if($===ji){g===!0&&(we(n.BLEND),g=!1);return}if(g===!1&&(J(n.BLEND),g=!0),$!==Dp){if($!==m||ht!==v){if((f!==vs||_!==vs)&&(n.blendEquation(n.FUNC_ADD),f=vs,_=vs),ht)switch($){case Bs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Qi:n.blendFunc(n.ONE,n.ONE);break;case Oh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case zh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",$);break}else switch($){case Bs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Qi:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Oh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case zh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",$);break}S=null,T=null,R=null,P=null,D.set(0,0,0),A=0,m=$,v=ht}return}Te=Te||Ne,xe=xe||Fe,We=We||Ye,(Ne!==f||Te!==_)&&(n.blendEquationSeparate(ge[Ne],ge[Te]),f=Ne,_=Te),(Fe!==S||Ye!==T||xe!==R||We!==P)&&(n.blendFuncSeparate(x[Fe],x[Ye],x[xe],x[We]),S=Fe,T=Ye,R=xe,P=We),(je.equals(D)===!1||ut!==A)&&(n.blendColor(je.r,je.g,je.b,ut),D.copy(je),A=ut),m=$,v=!1}function be($,Ne){$.side===Dn?we(n.CULL_FACE):J(n.CULL_FACE);let Fe=$.side===In;Ne&&(Fe=!Fe),V(Fe),$.blending===Bs&&$.transparent===!1?te(ji):te($.blending,$.blendEquation,$.blendSrc,$.blendDst,$.blendEquationAlpha,$.blendSrcAlpha,$.blendDstAlpha,$.blendColor,$.blendAlpha,$.premultipliedAlpha),o.setFunc($.depthFunc),o.setTest($.depthTest),o.setMask($.depthWrite),r.setMask($.colorWrite);let Ye=$.stencilWrite;a.setTest(Ye),Ye&&(a.setMask($.stencilWriteMask),a.setFunc($.stencilFunc,$.stencilRef,$.stencilFuncMask),a.setOp($.stencilFail,$.stencilZFail,$.stencilZPass)),ce($.polygonOffset,$.polygonOffsetFactor,$.polygonOffsetUnits),$.alphaToCoverage===!0?J(n.SAMPLE_ALPHA_TO_COVERAGE):we(n.SAMPLE_ALPHA_TO_COVERAGE)}function V($){b!==$&&($?n.frontFace(n.CW):n.frontFace(n.CCW),b=$)}function K($){$!==Cp?(J(n.CULL_FACE),$!==B&&($===Bh?n.cullFace(n.BACK):$===Pp?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):we(n.CULL_FACE),B=$}function ae($){$!==G&&(U&&n.lineWidth($),G=$)}function ce($,Ne,Fe){$?(J(n.POLYGON_OFFSET_FILL),(L!==Ne||F!==Fe)&&(n.polygonOffset(Ne,Fe),L=Ne,F=Fe)):we(n.POLYGON_OFFSET_FILL)}function Oe($){$?J(n.SCISSOR_TEST):we(n.SCISSOR_TEST)}function Ie($){$===void 0&&($=n.TEXTURE0+z-1),X!==$&&(n.activeTexture($),X=$)}function Ue($,Ne,Fe){Fe===void 0&&(X===null?Fe=n.TEXTURE0+z-1:Fe=X);let Ye=Q[Fe];Ye===void 0&&(Ye={type:void 0,texture:void 0},Q[Fe]=Ye),(Ye.type!==$||Ye.texture!==Ne)&&(X!==Fe&&(n.activeTexture(Fe),X=Fe),n.bindTexture($,Ne||de[$]),Ye.type=$,Ye.texture=Ne)}function N(){let $=Q[X];$!==void 0&&$.type!==void 0&&(n.bindTexture($.type,null),$.type=void 0,$.texture=void 0)}function M(){try{n.compressedTexImage2D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function j(){try{n.compressedTexImage3D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function H(){try{n.texSubImage2D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function ie(){try{n.texSubImage3D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function ne(){try{n.compressedTexSubImage2D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function I(){try{n.compressedTexSubImage3D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Y(){try{n.texStorage2D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function ee(){try{n.texStorage3D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function fe(){try{n.texImage2D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function le(){try{n.texImage3D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function ve($){Re.equals($)===!1&&(n.scissor($.x,$.y,$.z,$.w),Re.copy($))}function Ee($){ye.equals($)===!1&&(n.viewport($.x,$.y,$.z,$.w),ye.copy($))}function Pe($,Ne){let Fe=c.get(Ne);Fe===void 0&&(Fe=new WeakMap,c.set(Ne,Fe));let Ye=Fe.get($);Ye===void 0&&(Ye=n.getUniformBlockIndex(Ne,$.name),Fe.set($,Ye))}function De($,Ne){let Ye=c.get(Ne).get($);l.get(Ne)!==Ye&&(n.uniformBlockBinding(Ne,Ye,$.__bindingPointIndex),l.set(Ne,Ye))}function ot(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},X=null,Q={},d={},h=new WeakMap,p=[],y=null,g=!1,m=null,f=null,S=null,T=null,_=null,R=null,P=null,D=new St(0,0,0),A=0,v=!1,b=null,B=null,G=null,L=null,F=null,Re.set(0,0,n.canvas.width,n.canvas.height),ye.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:J,disable:we,bindFramebuffer:Le,drawBuffers:q,useProgram:se,setBlending:te,setMaterial:be,setFlipSided:V,setCullFace:K,setLineWidth:ae,setPolygonOffset:ce,setScissorTest:Oe,activeTexture:Ie,bindTexture:Ue,unbindTexture:N,compressedTexImage2D:M,compressedTexImage3D:j,texImage2D:fe,texImage3D:le,updateUBOMapping:Pe,uniformBlockBinding:De,texStorage2D:Y,texStorage3D:ee,texSubImage2D:H,texSubImage3D:ie,compressedTexSubImage2D:ne,compressedTexSubImage3D:I,scissor:ve,viewport:Ee,reset:ot}}function MM(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new xt,u=new WeakMap,d,h=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function y(N,M){return p?new OffscreenCanvas(N,M):Oo("canvas")}function g(N,M,j){let H=1,ie=Ue(N);if((ie.width>j||ie.height>j)&&(H=j/Math.max(ie.width,ie.height)),H<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let ne=Math.floor(H*ie.width),I=Math.floor(H*ie.height);d===void 0&&(d=y(ne,I));let Y=M?y(ne,I):d;return Y.width=ne,Y.height=I,Y.getContext("2d").drawImage(N,0,0,ne,I),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+ne+"x"+I+")."),Y}else return"data"in N&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+")."),N;return N}function m(N){return N.generateMipmaps}function f(N){n.generateMipmap(N)}function S(N){return N.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?n.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function T(N,M,j,H,ie=!1){if(N!==null){if(n[N]!==void 0)return n[N];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let ne=M;if(M===n.RED&&(j===n.FLOAT&&(ne=n.R32F),j===n.HALF_FLOAT&&(ne=n.R16F),j===n.UNSIGNED_BYTE&&(ne=n.R8)),M===n.RED_INTEGER&&(j===n.UNSIGNED_BYTE&&(ne=n.R8UI),j===n.UNSIGNED_SHORT&&(ne=n.R16UI),j===n.UNSIGNED_INT&&(ne=n.R32UI),j===n.BYTE&&(ne=n.R8I),j===n.SHORT&&(ne=n.R16I),j===n.INT&&(ne=n.R32I)),M===n.RG&&(j===n.FLOAT&&(ne=n.RG32F),j===n.HALF_FLOAT&&(ne=n.RG16F),j===n.UNSIGNED_BYTE&&(ne=n.RG8)),M===n.RG_INTEGER&&(j===n.UNSIGNED_BYTE&&(ne=n.RG8UI),j===n.UNSIGNED_SHORT&&(ne=n.RG16UI),j===n.UNSIGNED_INT&&(ne=n.RG32UI),j===n.BYTE&&(ne=n.RG8I),j===n.SHORT&&(ne=n.RG16I),j===n.INT&&(ne=n.RG32I)),M===n.RGB_INTEGER&&(j===n.UNSIGNED_BYTE&&(ne=n.RGB8UI),j===n.UNSIGNED_SHORT&&(ne=n.RGB16UI),j===n.UNSIGNED_INT&&(ne=n.RGB32UI),j===n.BYTE&&(ne=n.RGB8I),j===n.SHORT&&(ne=n.RGB16I),j===n.INT&&(ne=n.RGB32I)),M===n.RGBA_INTEGER&&(j===n.UNSIGNED_BYTE&&(ne=n.RGBA8UI),j===n.UNSIGNED_SHORT&&(ne=n.RGBA16UI),j===n.UNSIGNED_INT&&(ne=n.RGBA32UI),j===n.BYTE&&(ne=n.RGBA8I),j===n.SHORT&&(ne=n.RGBA16I),j===n.INT&&(ne=n.RGBA32I)),M===n.RGB&&(j===n.UNSIGNED_INT_5_9_9_9_REV&&(ne=n.RGB9_E5),j===n.UNSIGNED_INT_10F_11F_11F_REV&&(ne=n.R11F_G11F_B10F)),M===n.RGBA){let I=ie?Bo:Ft.getTransfer(H);j===n.FLOAT&&(ne=n.RGBA32F),j===n.HALF_FLOAT&&(ne=n.RGBA16F),j===n.UNSIGNED_BYTE&&(ne=I===zt?n.SRGB8_ALPHA8:n.RGBA8),j===n.UNSIGNED_SHORT_4_4_4_4&&(ne=n.RGBA4),j===n.UNSIGNED_SHORT_5_5_5_1&&(ne=n.RGB5_A1)}return(ne===n.R16F||ne===n.R32F||ne===n.RG16F||ne===n.RG32F||ne===n.RGBA16F||ne===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ne}function _(N,M){let j;return N?M===null||M===jn||M===qr?j=n.DEPTH24_STENCIL8:M===pi?j=n.DEPTH32F_STENCIL8:M===Gr&&(j=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===jn||M===qr?j=n.DEPTH_COMPONENT24:M===pi?j=n.DEPTH_COMPONENT32F:M===Gr&&(j=n.DEPTH_COMPONENT16),j}function R(N,M){return m(N)===!0||N.isFramebufferTexture&&N.minFilter!==Mn&&N.minFilter!==Vn?Math.log2(Math.max(M.width,M.height))+1:N.mipmaps!==void 0&&N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?M.mipmaps.length:1}function P(N){let M=N.target;M.removeEventListener("dispose",P),A(M),M.isVideoTexture&&u.delete(M)}function D(N){let M=N.target;M.removeEventListener("dispose",D),b(M)}function A(N){let M=i.get(N);if(M.__webglInit===void 0)return;let j=N.source,H=h.get(j);if(H){let ie=H[M.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&v(N),Object.keys(H).length===0&&h.delete(j)}i.remove(N)}function v(N){let M=i.get(N);n.deleteTexture(M.__webglTexture);let j=N.source,H=h.get(j);delete H[M.__cacheKey],o.memory.textures--}function b(N){let M=i.get(N);if(N.depthTexture&&(N.depthTexture.dispose(),i.remove(N.depthTexture)),N.isWebGLCubeRenderTarget)for(let H=0;H<6;H++){if(Array.isArray(M.__webglFramebuffer[H]))for(let ie=0;ie<M.__webglFramebuffer[H].length;ie++)n.deleteFramebuffer(M.__webglFramebuffer[H][ie]);else n.deleteFramebuffer(M.__webglFramebuffer[H]);M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer[H])}else{if(Array.isArray(M.__webglFramebuffer))for(let H=0;H<M.__webglFramebuffer.length;H++)n.deleteFramebuffer(M.__webglFramebuffer[H]);else n.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&n.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let H=0;H<M.__webglColorRenderbuffer.length;H++)M.__webglColorRenderbuffer[H]&&n.deleteRenderbuffer(M.__webglColorRenderbuffer[H]);M.__webglDepthRenderbuffer&&n.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let j=N.textures;for(let H=0,ie=j.length;H<ie;H++){let ne=i.get(j[H]);ne.__webglTexture&&(n.deleteTexture(ne.__webglTexture),o.memory.textures--),i.remove(j[H])}i.remove(N)}let B=0;function G(){B=0}function L(){let N=B;return N>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+N+" texture units while this GPU supports only "+s.maxTextures),B+=1,N}function F(N){let M=[];return M.push(N.wrapS),M.push(N.wrapT),M.push(N.wrapR||0),M.push(N.magFilter),M.push(N.minFilter),M.push(N.anisotropy),M.push(N.internalFormat),M.push(N.format),M.push(N.type),M.push(N.generateMipmaps),M.push(N.premultiplyAlpha),M.push(N.flipY),M.push(N.unpackAlignment),M.push(N.colorSpace),M.join()}function z(N,M){let j=i.get(N);if(N.isVideoTexture&&Oe(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&j.__version!==N.version){let H=N.image;if(H===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(H.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{de(j,N,M);return}}else N.isExternalTexture&&(j.__webglTexture=N.sourceTexture?N.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,j.__webglTexture,n.TEXTURE0+M)}function U(N,M){let j=i.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&j.__version!==N.version){de(j,N,M);return}t.bindTexture(n.TEXTURE_2D_ARRAY,j.__webglTexture,n.TEXTURE0+M)}function W(N,M){let j=i.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&j.__version!==N.version){de(j,N,M);return}t.bindTexture(n.TEXTURE_3D,j.__webglTexture,n.TEXTURE0+M)}function k(N,M){let j=i.get(N);if(N.version>0&&j.__version!==N.version){J(j,N,M);return}t.bindTexture(n.TEXTURE_CUBE_MAP,j.__webglTexture,n.TEXTURE0+M)}let X={[Dr]:n.REPEAT,[ys]:n.CLAMP_TO_EDGE,[wc]:n.MIRRORED_REPEAT},Q={[Mn]:n.NEAREST,[om]:n.NEAREST_MIPMAP_NEAREST,[sa]:n.NEAREST_MIPMAP_LINEAR,[Vn]:n.LINEAR,[nl]:n.LINEAR_MIPMAP_NEAREST,[Zn]:n.LINEAR_MIPMAP_LINEAR},Se={[um]:n.NEVER,[gm]:n.ALWAYS,[hm]:n.LESS,[jh]:n.LEQUAL,[dm]:n.EQUAL,[mm]:n.GEQUAL,[fm]:n.GREATER,[pm]:n.NOTEQUAL};function Me(N,M){if(M.type===pi&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===Vn||M.magFilter===nl||M.magFilter===sa||M.magFilter===Zn||M.minFilter===Vn||M.minFilter===nl||M.minFilter===sa||M.minFilter===Zn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(N,n.TEXTURE_WRAP_S,X[M.wrapS]),n.texParameteri(N,n.TEXTURE_WRAP_T,X[M.wrapT]),(N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY)&&n.texParameteri(N,n.TEXTURE_WRAP_R,X[M.wrapR]),n.texParameteri(N,n.TEXTURE_MAG_FILTER,Q[M.magFilter]),n.texParameteri(N,n.TEXTURE_MIN_FILTER,Q[M.minFilter]),M.compareFunction&&(n.texParameteri(N,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(N,n.TEXTURE_COMPARE_FUNC,Se[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Mn||M.minFilter!==sa&&M.minFilter!==Zn||M.type===pi&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){let j=e.get("EXT_texture_filter_anisotropic");n.texParameterf(N,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function Re(N,M){let j=!1;N.__webglInit===void 0&&(N.__webglInit=!0,M.addEventListener("dispose",P));let H=M.source,ie=h.get(H);ie===void 0&&(ie={},h.set(H,ie));let ne=F(M);if(ne!==N.__cacheKey){ie[ne]===void 0&&(ie[ne]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,j=!0),ie[ne].usedTimes++;let I=ie[N.__cacheKey];I!==void 0&&(ie[N.__cacheKey].usedTimes--,I.usedTimes===0&&v(M)),N.__cacheKey=ne,N.__webglTexture=ie[ne].texture}return j}function ye(N,M,j){return Math.floor(Math.floor(N/j)/M)}function Be(N,M,j,H){let ne=N.updateRanges;if(ne.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,M.width,M.height,j,H,M.data);else{ne.sort((le,ve)=>le.start-ve.start);let I=0;for(let le=1;le<ne.length;le++){let ve=ne[I],Ee=ne[le],Pe=ve.start+ve.count,De=ye(Ee.start,M.width,4),ot=ye(ve.start,M.width,4);Ee.start<=Pe+1&&De===ot&&ye(Ee.start+Ee.count-1,M.width,4)===De?ve.count=Math.max(ve.count,Ee.start+Ee.count-ve.start):(++I,ne[I]=Ee)}ne.length=I+1;let Y=n.getParameter(n.UNPACK_ROW_LENGTH),ee=n.getParameter(n.UNPACK_SKIP_PIXELS),fe=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,M.width);for(let le=0,ve=ne.length;le<ve;le++){let Ee=ne[le],Pe=Math.floor(Ee.start/4),De=Math.ceil(Ee.count/4),ot=Pe%M.width,$=Math.floor(Pe/M.width),Ne=De,Fe=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,ot),n.pixelStorei(n.UNPACK_SKIP_ROWS,$),t.texSubImage2D(n.TEXTURE_2D,0,ot,$,Ne,Fe,j,H,M.data)}N.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,Y),n.pixelStorei(n.UNPACK_SKIP_PIXELS,ee),n.pixelStorei(n.UNPACK_SKIP_ROWS,fe)}}function de(N,M,j){let H=n.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(H=n.TEXTURE_2D_ARRAY),M.isData3DTexture&&(H=n.TEXTURE_3D);let ie=Re(N,M),ne=M.source;t.bindTexture(H,N.__webglTexture,n.TEXTURE0+j);let I=i.get(ne);if(ne.version!==I.__version||ie===!0){t.activeTexture(n.TEXTURE0+j);let Y=Ft.getPrimaries(Ft.workingColorSpace),ee=M.colorSpace===ts?null:Ft.getPrimaries(M.colorSpace),fe=M.colorSpace===ts||Y===ee?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,fe);let le=g(M.image,!1,s.maxTextureSize);le=Ie(M,le);let ve=r.convert(M.format,M.colorSpace),Ee=r.convert(M.type),Pe=T(M.internalFormat,ve,Ee,M.colorSpace,M.isVideoTexture);Me(H,M);let De,ot=M.mipmaps,$=M.isVideoTexture!==!0,Ne=I.__version===void 0||ie===!0,Fe=ne.dataReady,Ye=R(M,le);if(M.isDepthTexture)Pe=_(M.format===Xr,M.type),Ne&&($?t.texStorage2D(n.TEXTURE_2D,1,Pe,le.width,le.height):t.texImage2D(n.TEXTURE_2D,0,Pe,le.width,le.height,0,ve,Ee,null));else if(M.isDataTexture)if(ot.length>0){$&&Ne&&t.texStorage2D(n.TEXTURE_2D,Ye,Pe,ot[0].width,ot[0].height);for(let Te=0,xe=ot.length;Te<xe;Te++)De=ot[Te],$?Fe&&t.texSubImage2D(n.TEXTURE_2D,Te,0,0,De.width,De.height,ve,Ee,De.data):t.texImage2D(n.TEXTURE_2D,Te,Pe,De.width,De.height,0,ve,Ee,De.data);M.generateMipmaps=!1}else $?(Ne&&t.texStorage2D(n.TEXTURE_2D,Ye,Pe,le.width,le.height),Fe&&Be(M,le,ve,Ee)):t.texImage2D(n.TEXTURE_2D,0,Pe,le.width,le.height,0,ve,Ee,le.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){$&&Ne&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ye,Pe,ot[0].width,ot[0].height,le.depth);for(let Te=0,xe=ot.length;Te<xe;Te++)if(De=ot[Te],M.format!==Gn)if(ve!==null)if($){if(Fe)if(M.layerUpdates.size>0){let We=rd(De.width,De.height,M.format,M.type);for(let je of M.layerUpdates){let ut=De.data.subarray(je*We/De.data.BYTES_PER_ELEMENT,(je+1)*We/De.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Te,0,0,je,De.width,De.height,1,ve,ut)}M.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Te,0,0,0,De.width,De.height,le.depth,ve,De.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Te,Pe,De.width,De.height,le.depth,0,De.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else $?Fe&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,Te,0,0,0,De.width,De.height,le.depth,ve,Ee,De.data):t.texImage3D(n.TEXTURE_2D_ARRAY,Te,Pe,De.width,De.height,le.depth,0,ve,Ee,De.data)}else{$&&Ne&&t.texStorage2D(n.TEXTURE_2D,Ye,Pe,ot[0].width,ot[0].height);for(let Te=0,xe=ot.length;Te<xe;Te++)De=ot[Te],M.format!==Gn?ve!==null?$?Fe&&t.compressedTexSubImage2D(n.TEXTURE_2D,Te,0,0,De.width,De.height,ve,De.data):t.compressedTexImage2D(n.TEXTURE_2D,Te,Pe,De.width,De.height,0,De.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):$?Fe&&t.texSubImage2D(n.TEXTURE_2D,Te,0,0,De.width,De.height,ve,Ee,De.data):t.texImage2D(n.TEXTURE_2D,Te,Pe,De.width,De.height,0,ve,Ee,De.data)}else if(M.isDataArrayTexture)if($){if(Ne&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ye,Pe,le.width,le.height,le.depth),Fe)if(M.layerUpdates.size>0){let Te=rd(le.width,le.height,M.format,M.type);for(let xe of M.layerUpdates){let We=le.data.subarray(xe*Te/le.data.BYTES_PER_ELEMENT,(xe+1)*Te/le.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,xe,le.width,le.height,1,ve,Ee,We)}M.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,le.width,le.height,le.depth,ve,Ee,le.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Pe,le.width,le.height,le.depth,0,ve,Ee,le.data);else if(M.isData3DTexture)$?(Ne&&t.texStorage3D(n.TEXTURE_3D,Ye,Pe,le.width,le.height,le.depth),Fe&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,le.width,le.height,le.depth,ve,Ee,le.data)):t.texImage3D(n.TEXTURE_3D,0,Pe,le.width,le.height,le.depth,0,ve,Ee,le.data);else if(M.isFramebufferTexture){if(Ne)if($)t.texStorage2D(n.TEXTURE_2D,Ye,Pe,le.width,le.height);else{let Te=le.width,xe=le.height;for(let We=0;We<Ye;We++)t.texImage2D(n.TEXTURE_2D,We,Pe,Te,xe,0,ve,Ee,null),Te>>=1,xe>>=1}}else if(ot.length>0){if($&&Ne){let Te=Ue(ot[0]);t.texStorage2D(n.TEXTURE_2D,Ye,Pe,Te.width,Te.height)}for(let Te=0,xe=ot.length;Te<xe;Te++)De=ot[Te],$?Fe&&t.texSubImage2D(n.TEXTURE_2D,Te,0,0,ve,Ee,De):t.texImage2D(n.TEXTURE_2D,Te,Pe,ve,Ee,De);M.generateMipmaps=!1}else if($){if(Ne){let Te=Ue(le);t.texStorage2D(n.TEXTURE_2D,Ye,Pe,Te.width,Te.height)}Fe&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ve,Ee,le)}else t.texImage2D(n.TEXTURE_2D,0,Pe,ve,Ee,le);m(M)&&f(H),I.__version=ne.version,M.onUpdate&&M.onUpdate(M)}N.__version=M.version}function J(N,M,j){if(M.image.length!==6)return;let H=Re(N,M),ie=M.source;t.bindTexture(n.TEXTURE_CUBE_MAP,N.__webglTexture,n.TEXTURE0+j);let ne=i.get(ie);if(ie.version!==ne.__version||H===!0){t.activeTexture(n.TEXTURE0+j);let I=Ft.getPrimaries(Ft.workingColorSpace),Y=M.colorSpace===ts?null:Ft.getPrimaries(M.colorSpace),ee=M.colorSpace===ts||I===Y?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);let fe=M.isCompressedTexture||M.image[0].isCompressedTexture,le=M.image[0]&&M.image[0].isDataTexture,ve=[];for(let xe=0;xe<6;xe++)!fe&&!le?ve[xe]=g(M.image[xe],!0,s.maxCubemapSize):ve[xe]=le?M.image[xe].image:M.image[xe],ve[xe]=Ie(M,ve[xe]);let Ee=ve[0],Pe=r.convert(M.format,M.colorSpace),De=r.convert(M.type),ot=T(M.internalFormat,Pe,De,M.colorSpace),$=M.isVideoTexture!==!0,Ne=ne.__version===void 0||H===!0,Fe=ie.dataReady,Ye=R(M,Ee);Me(n.TEXTURE_CUBE_MAP,M);let Te;if(fe){$&&Ne&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ye,ot,Ee.width,Ee.height);for(let xe=0;xe<6;xe++){Te=ve[xe].mipmaps;for(let We=0;We<Te.length;We++){let je=Te[We];M.format!==Gn?Pe!==null?$?Fe&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,We,0,0,je.width,je.height,Pe,je.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,We,ot,je.width,je.height,0,je.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):$?Fe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,We,0,0,je.width,je.height,Pe,De,je.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,We,ot,je.width,je.height,0,Pe,De,je.data)}}}else{if(Te=M.mipmaps,$&&Ne){Te.length>0&&Ye++;let xe=Ue(ve[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ye,ot,xe.width,xe.height)}for(let xe=0;xe<6;xe++)if(le){$?Fe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,ve[xe].width,ve[xe].height,Pe,De,ve[xe].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,ot,ve[xe].width,ve[xe].height,0,Pe,De,ve[xe].data);for(let We=0;We<Te.length;We++){let ut=Te[We].image[xe].image;$?Fe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,We+1,0,0,ut.width,ut.height,Pe,De,ut.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,We+1,ot,ut.width,ut.height,0,Pe,De,ut.data)}}else{$?Fe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,Pe,De,ve[xe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,ot,Pe,De,ve[xe]);for(let We=0;We<Te.length;We++){let je=Te[We];$?Fe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,We+1,0,0,Pe,De,je.image[xe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,We+1,ot,Pe,De,je.image[xe])}}}m(M)&&f(n.TEXTURE_CUBE_MAP),ne.__version=ie.version,M.onUpdate&&M.onUpdate(M)}N.__version=M.version}function we(N,M,j,H,ie,ne){let I=r.convert(j.format,j.colorSpace),Y=r.convert(j.type),ee=T(j.internalFormat,I,Y,j.colorSpace),fe=i.get(M),le=i.get(j);if(le.__renderTarget=M,!fe.__hasExternalTextures){let ve=Math.max(1,M.width>>ne),Ee=Math.max(1,M.height>>ne);ie===n.TEXTURE_3D||ie===n.TEXTURE_2D_ARRAY?t.texImage3D(ie,ne,ee,ve,Ee,M.depth,0,I,Y,null):t.texImage2D(ie,ne,ee,ve,Ee,0,I,Y,null)}t.bindFramebuffer(n.FRAMEBUFFER,N),ce(M)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,H,ie,le.__webglTexture,0,ae(M)):(ie===n.TEXTURE_2D||ie>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,H,ie,le.__webglTexture,ne),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Le(N,M,j){if(n.bindRenderbuffer(n.RENDERBUFFER,N),M.depthBuffer){let H=M.depthTexture,ie=H&&H.isDepthTexture?H.type:null,ne=_(M.stencilBuffer,ie),I=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Y=ae(M);ce(M)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Y,ne,M.width,M.height):j?n.renderbufferStorageMultisample(n.RENDERBUFFER,Y,ne,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,ne,M.width,M.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,I,n.RENDERBUFFER,N)}else{let H=M.textures;for(let ie=0;ie<H.length;ie++){let ne=H[ie],I=r.convert(ne.format,ne.colorSpace),Y=r.convert(ne.type),ee=T(ne.internalFormat,I,Y,ne.colorSpace),fe=ae(M);j&&ce(M)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,fe,ee,M.width,M.height):ce(M)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,fe,ee,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,ee,M.width,M.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function q(N,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,N),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let H=i.get(M.depthTexture);H.__renderTarget=M,(!H.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),z(M.depthTexture,0);let ie=H.__webglTexture,ne=ae(M);if(M.depthTexture.format===Lr)ce(M)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ie,0,ne):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ie,0);else if(M.depthTexture.format===Xr)ce(M)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ie,0,ne):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ie,0);else throw new Error("Unknown depthTexture format")}function se(N){let M=i.get(N),j=N.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==N.depthTexture){let H=N.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),H){let ie=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,H.removeEventListener("dispose",ie)};H.addEventListener("dispose",ie),M.__depthDisposeCallback=ie}M.__boundDepthTexture=H}if(N.depthTexture&&!M.__autoAllocateDepthBuffer){if(j)throw new Error("target.depthTexture not supported in Cube render targets");let H=N.texture.mipmaps;H&&H.length>0?q(M.__webglFramebuffer[0],N):q(M.__webglFramebuffer,N)}else if(j){M.__webglDepthbuffer=[];for(let H=0;H<6;H++)if(t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[H]),M.__webglDepthbuffer[H]===void 0)M.__webglDepthbuffer[H]=n.createRenderbuffer(),Le(M.__webglDepthbuffer[H],N,!1);else{let ie=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ne=M.__webglDepthbuffer[H];n.bindRenderbuffer(n.RENDERBUFFER,ne),n.framebufferRenderbuffer(n.FRAMEBUFFER,ie,n.RENDERBUFFER,ne)}}else{let H=N.texture.mipmaps;if(H&&H.length>0?t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=n.createRenderbuffer(),Le(M.__webglDepthbuffer,N,!1);else{let ie=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ne=M.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ne),n.framebufferRenderbuffer(n.FRAMEBUFFER,ie,n.RENDERBUFFER,ne)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function ge(N,M,j){let H=i.get(N);M!==void 0&&we(H.__webglFramebuffer,N,N.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),j!==void 0&&se(N)}function x(N){let M=N.texture,j=i.get(N),H=i.get(M);N.addEventListener("dispose",D);let ie=N.textures,ne=N.isWebGLCubeRenderTarget===!0,I=ie.length>1;if(I||(H.__webglTexture===void 0&&(H.__webglTexture=n.createTexture()),H.__version=M.version,o.memory.textures++),ne){j.__webglFramebuffer=[];for(let Y=0;Y<6;Y++)if(M.mipmaps&&M.mipmaps.length>0){j.__webglFramebuffer[Y]=[];for(let ee=0;ee<M.mipmaps.length;ee++)j.__webglFramebuffer[Y][ee]=n.createFramebuffer()}else j.__webglFramebuffer[Y]=n.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){j.__webglFramebuffer=[];for(let Y=0;Y<M.mipmaps.length;Y++)j.__webglFramebuffer[Y]=n.createFramebuffer()}else j.__webglFramebuffer=n.createFramebuffer();if(I)for(let Y=0,ee=ie.length;Y<ee;Y++){let fe=i.get(ie[Y]);fe.__webglTexture===void 0&&(fe.__webglTexture=n.createTexture(),o.memory.textures++)}if(N.samples>0&&ce(N)===!1){j.__webglMultisampledFramebuffer=n.createFramebuffer(),j.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,j.__webglMultisampledFramebuffer);for(let Y=0;Y<ie.length;Y++){let ee=ie[Y];j.__webglColorRenderbuffer[Y]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,j.__webglColorRenderbuffer[Y]);let fe=r.convert(ee.format,ee.colorSpace),le=r.convert(ee.type),ve=T(ee.internalFormat,fe,le,ee.colorSpace,N.isXRRenderTarget===!0),Ee=ae(N);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ee,ve,N.width,N.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Y,n.RENDERBUFFER,j.__webglColorRenderbuffer[Y])}n.bindRenderbuffer(n.RENDERBUFFER,null),N.depthBuffer&&(j.__webglDepthRenderbuffer=n.createRenderbuffer(),Le(j.__webglDepthRenderbuffer,N,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ne){t.bindTexture(n.TEXTURE_CUBE_MAP,H.__webglTexture),Me(n.TEXTURE_CUBE_MAP,M);for(let Y=0;Y<6;Y++)if(M.mipmaps&&M.mipmaps.length>0)for(let ee=0;ee<M.mipmaps.length;ee++)we(j.__webglFramebuffer[Y][ee],N,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,ee);else we(j.__webglFramebuffer[Y],N,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0);m(M)&&f(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(I){for(let Y=0,ee=ie.length;Y<ee;Y++){let fe=ie[Y],le=i.get(fe),ve=n.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(ve=N.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ve,le.__webglTexture),Me(ve,fe),we(j.__webglFramebuffer,N,fe,n.COLOR_ATTACHMENT0+Y,ve,0),m(fe)&&f(ve)}t.unbindTexture()}else{let Y=n.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(Y=N.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Y,H.__webglTexture),Me(Y,M),M.mipmaps&&M.mipmaps.length>0)for(let ee=0;ee<M.mipmaps.length;ee++)we(j.__webglFramebuffer[ee],N,M,n.COLOR_ATTACHMENT0,Y,ee);else we(j.__webglFramebuffer,N,M,n.COLOR_ATTACHMENT0,Y,0);m(M)&&f(Y),t.unbindTexture()}N.depthBuffer&&se(N)}function te(N){let M=N.textures;for(let j=0,H=M.length;j<H;j++){let ie=M[j];if(m(ie)){let ne=S(N),I=i.get(ie).__webglTexture;t.bindTexture(ne,I),f(ne),t.unbindTexture()}}}let be=[],V=[];function K(N){if(N.samples>0){if(ce(N)===!1){let M=N.textures,j=N.width,H=N.height,ie=n.COLOR_BUFFER_BIT,ne=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,I=i.get(N),Y=M.length>1;if(Y)for(let fe=0;fe<M.length;fe++)t.bindFramebuffer(n.FRAMEBUFFER,I.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+fe,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,I.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+fe,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,I.__webglMultisampledFramebuffer);let ee=N.texture.mipmaps;ee&&ee.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,I.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,I.__webglFramebuffer);for(let fe=0;fe<M.length;fe++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(ie|=n.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(ie|=n.STENCIL_BUFFER_BIT)),Y){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,I.__webglColorRenderbuffer[fe]);let le=i.get(M[fe]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,le,0)}n.blitFramebuffer(0,0,j,H,0,0,j,H,ie,n.NEAREST),l===!0&&(be.length=0,V.length=0,be.push(n.COLOR_ATTACHMENT0+fe),N.depthBuffer&&N.resolveDepthBuffer===!1&&(be.push(ne),V.push(ne),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,V)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,be))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Y)for(let fe=0;fe<M.length;fe++){t.bindFramebuffer(n.FRAMEBUFFER,I.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+fe,n.RENDERBUFFER,I.__webglColorRenderbuffer[fe]);let le=i.get(M[fe]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,I.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+fe,n.TEXTURE_2D,le,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,I.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.resolveDepthBuffer===!1&&l){let M=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[M])}}}function ae(N){return Math.min(s.maxSamples,N.samples)}function ce(N){let M=i.get(N);return N.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Oe(N){let M=o.render.frame;u.get(N)!==M&&(u.set(N,M),N.update())}function Ie(N,M){let j=N.colorSpace,H=N.format,ie=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||j!==Os&&j!==ts&&(Ft.getTransfer(j)===zt?(H!==Gn||ie!==fi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",j)),M}function Ue(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(c.width=N.naturalWidth||N.width,c.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(c.width=N.displayWidth,c.height=N.displayHeight):(c.width=N.width,c.height=N.height),c}this.allocateTextureUnit=L,this.resetTextureUnits=G,this.setTexture2D=z,this.setTexture2DArray=U,this.setTexture3D=W,this.setTextureCube=k,this.rebindTextures=ge,this.setupRenderTarget=x,this.updateRenderTargetMipmap=te,this.updateMultisampleRenderTarget=K,this.setupDepthRenderbuffer=se,this.setupFrameBufferTexture=we,this.useMultisampledRTT=ce}function wM(n,e){function t(i,s=ts){let r,o=Ft.getTransfer(s);if(i===fi)return n.UNSIGNED_BYTE;if(i===sl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===rl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===qh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Xh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Gh)return n.BYTE;if(i===Wh)return n.SHORT;if(i===Gr)return n.UNSIGNED_SHORT;if(i===il)return n.INT;if(i===jn)return n.UNSIGNED_INT;if(i===pi)return n.FLOAT;if(i===Wr)return n.HALF_FLOAT;if(i===Yh)return n.ALPHA;if(i===$h)return n.RGB;if(i===Gn)return n.RGBA;if(i===Lr)return n.DEPTH_COMPONENT;if(i===Xr)return n.DEPTH_STENCIL;if(i===Kh)return n.RED;if(i===ol)return n.RED_INTEGER;if(i===Jh)return n.RG;if(i===al)return n.RG_INTEGER;if(i===cl)return n.RGBA_INTEGER;if(i===ra||i===oa||i===aa||i===ca)if(o===zt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ra)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===oa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===aa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ca)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ra)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===oa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===aa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ca)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ll||i===ul||i===hl||i===dl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===ll)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ul)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===hl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===dl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===fl||i===pl||i===ml)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===fl||i===pl)return o===zt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===ml)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===gl||i===yl||i===vl||i===xl||i===_l||i===bl||i===Sl||i===Ml||i===wl||i===Tl||i===El||i===Al||i===Rl||i===Cl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===gl)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===yl)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===vl)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===xl)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===_l)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===bl)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Sl)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ml)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===wl)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Tl)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===El)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Al)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Rl)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Cl)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Pl||i===Il||i===Dl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Pl)return o===zt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Il)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Dl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ll||i===Ul||i===Nl||i===Fl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Ll)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Ul)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Nl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Fl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===qr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var TM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,EM=`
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

}`,vd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Jo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new rn({vertexShader:TM,fragmentShader:EM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Kt(new di(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},xd=class extends Xi{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,d=null,h=null,p=null,y=null,g=typeof XRWebGLBinding<"u",m=new vd,f={},S=t.getContextAttributes(),T=null,_=null,R=[],P=[],D=new xt,A=null,v=new Sn;v.viewport=new qt;let b=new Sn;b.viewport=new qt;let B=[v,b],G=new Xc,L=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(de){let J=R[de];return J===void 0&&(J=new Br,R[de]=J),J.getTargetRaySpace()},this.getControllerGrip=function(de){let J=R[de];return J===void 0&&(J=new Br,R[de]=J),J.getGripSpace()},this.getHand=function(de){let J=R[de];return J===void 0&&(J=new Br,R[de]=J),J.getHandSpace()};function z(de){let J=P.indexOf(de.inputSource);if(J===-1)return;let we=R[J];we!==void 0&&(we.update(de.inputSource,de.frame,c||o),we.dispatchEvent({type:de.type,data:de.inputSource}))}function U(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",W);for(let de=0;de<R.length;de++){let J=P[de];J!==null&&(P[de]=null,R[de].disconnect(J))}L=null,F=null,m.reset();for(let de in f)delete f[de];e.setRenderTarget(T),p=null,h=null,d=null,s=null,_=null,Be.stop(),i.isPresenting=!1,e.setPixelRatio(A),e.setSize(D.width,D.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(de){r=de,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(de){a=de,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(de){c=de},this.getBaseLayer=function(){return h!==null?h:p},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return y},this.getSession=function(){return s},this.setSession=async function(de){if(s=de,s!==null){if(T=e.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",U),s.addEventListener("inputsourceschange",W),S.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(D),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let we=null,Le=null,q=null;S.depth&&(q=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,we=S.stencil?Xr:Lr,Le=S.stencil?qr:jn);let se={colorFormat:t.RGBA8,depthFormat:q,scaleFactor:r};d=this.getBinding(),h=d.createProjectionLayer(se),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),_=new Nn(h.textureWidth,h.textureHeight,{format:Gn,type:fi,depthTexture:new Ji(h.textureWidth,h.textureHeight,Le,void 0,void 0,void 0,void 0,void 0,void 0,we),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}else{let we={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,we),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),_=new Nn(p.framebufferWidth,p.framebufferHeight,{format:Gn,type:fi,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Be.setContext(s),Be.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function W(de){for(let J=0;J<de.removed.length;J++){let we=de.removed[J],Le=P.indexOf(we);Le>=0&&(P[Le]=null,R[Le].disconnect(we))}for(let J=0;J<de.added.length;J++){let we=de.added[J],Le=P.indexOf(we);if(Le===-1){for(let se=0;se<R.length;se++)if(se>=P.length){P.push(we),Le=se;break}else if(P[se]===null){P[se]=we,Le=se;break}if(Le===-1)break}let q=R[Le];q&&q.connect(we)}}let k=new he,X=new he;function Q(de,J,we){k.setFromMatrixPosition(J.matrixWorld),X.setFromMatrixPosition(we.matrixWorld);let Le=k.distanceTo(X),q=J.projectionMatrix.elements,se=we.projectionMatrix.elements,ge=q[14]/(q[10]-1),x=q[14]/(q[10]+1),te=(q[9]+1)/q[5],be=(q[9]-1)/q[5],V=(q[8]-1)/q[0],K=(se[8]+1)/se[0],ae=ge*V,ce=ge*K,Oe=Le/(-V+K),Ie=Oe*-V;if(J.matrixWorld.decompose(de.position,de.quaternion,de.scale),de.translateX(Ie),de.translateZ(Oe),de.matrixWorld.compose(de.position,de.quaternion,de.scale),de.matrixWorldInverse.copy(de.matrixWorld).invert(),q[10]===-1)de.projectionMatrix.copy(J.projectionMatrix),de.projectionMatrixInverse.copy(J.projectionMatrixInverse);else{let Ue=ge+Oe,N=x+Oe,M=ae-Ie,j=ce+(Le-Ie),H=te*x/N*Ue,ie=be*x/N*Ue;de.projectionMatrix.makePerspective(M,j,H,ie,Ue,N),de.projectionMatrixInverse.copy(de.projectionMatrix).invert()}}function Se(de,J){J===null?de.matrixWorld.copy(de.matrix):de.matrixWorld.multiplyMatrices(J.matrixWorld,de.matrix),de.matrixWorldInverse.copy(de.matrixWorld).invert()}this.updateCamera=function(de){if(s===null)return;let J=de.near,we=de.far;m.texture!==null&&(m.depthNear>0&&(J=m.depthNear),m.depthFar>0&&(we=m.depthFar)),G.near=b.near=v.near=J,G.far=b.far=v.far=we,(L!==G.near||F!==G.far)&&(s.updateRenderState({depthNear:G.near,depthFar:G.far}),L=G.near,F=G.far),G.layers.mask=de.layers.mask|6,v.layers.mask=G.layers.mask&3,b.layers.mask=G.layers.mask&5;let Le=de.parent,q=G.cameras;Se(G,Le);for(let se=0;se<q.length;se++)Se(q[se],Le);q.length===2?Q(G,v,b):G.projectionMatrix.copy(v.projectionMatrix),Me(de,G,Le)};function Me(de,J,we){we===null?de.matrix.copy(J.matrixWorld):(de.matrix.copy(we.matrixWorld),de.matrix.invert(),de.matrix.multiply(J.matrixWorld)),de.matrix.decompose(de.position,de.quaternion,de.scale),de.updateMatrixWorld(!0),de.projectionMatrix.copy(J.projectionMatrix),de.projectionMatrixInverse.copy(J.projectionMatrixInverse),de.isPerspectiveCamera&&(de.fov=Ac*2*Math.atan(1/de.projectionMatrix.elements[5]),de.zoom=1)}this.getCamera=function(){return G},this.getFoveation=function(){if(!(h===null&&p===null))return l},this.setFoveation=function(de){l=de,h!==null&&(h.fixedFoveation=de),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=de)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(G)},this.getCameraTexture=function(de){return f[de]};let Re=null;function ye(de,J){if(u=J.getViewerPose(c||o),y=J,u!==null){let we=u.views;p!==null&&(e.setRenderTargetFramebuffer(_,p.framebuffer),e.setRenderTarget(_));let Le=!1;we.length!==G.cameras.length&&(G.cameras.length=0,Le=!0);for(let x=0;x<we.length;x++){let te=we[x],be=null;if(p!==null)be=p.getViewport(te);else{let K=d.getViewSubImage(h,te);be=K.viewport,x===0&&(e.setRenderTargetTextures(_,K.colorTexture,K.depthStencilTexture),e.setRenderTarget(_))}let V=B[x];V===void 0&&(V=new Sn,V.layers.enable(x),V.viewport=new qt,B[x]=V),V.matrix.fromArray(te.transform.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale),V.projectionMatrix.fromArray(te.projectionMatrix),V.projectionMatrixInverse.copy(V.projectionMatrix).invert(),V.viewport.set(be.x,be.y,be.width,be.height),x===0&&(G.matrix.copy(V.matrix),G.matrix.decompose(G.position,G.quaternion,G.scale)),Le===!0&&G.cameras.push(V)}let q=s.enabledFeatures;if(q&&q.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&g){d=i.getBinding();let x=d.getDepthInformation(we[0]);x&&x.isValid&&x.texture&&m.init(x,s.renderState)}if(q&&q.includes("camera-access")&&g){e.state.unbindTexture(),d=i.getBinding();for(let x=0;x<we.length;x++){let te=we[x].camera;if(te){let be=f[te];be||(be=new Jo,f[te]=be);let V=d.getCameraImage(te);be.sourceTexture=V}}}}for(let we=0;we<R.length;we++){let Le=P[we],q=R[we];Le!==null&&q!==void 0&&q.update(Le,J,c||o)}Re&&Re(de,J),J.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:J}),y=null}let Be=new Xm;Be.setAnimationLoop(ye),this.setAnimationLoop=function(de){Re=de},this.dispose=function(){}}},Js=new hi,AM=new Ut;function RM(n,e){function t(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function i(m,f){f.color.getRGB(m.fogColor.value,nd(n)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function s(m,f,S,T,_){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(m,f):f.isMeshToonMaterial?(r(m,f),d(m,f)):f.isMeshPhongMaterial?(r(m,f),u(m,f)):f.isMeshStandardMaterial?(r(m,f),h(m,f),f.isMeshPhysicalMaterial&&p(m,f,_)):f.isMeshMatcapMaterial?(r(m,f),y(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),g(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(o(m,f),f.isLineDashedMaterial&&a(m,f)):f.isPointsMaterial?l(m,f,S,T):f.isSpriteMaterial?c(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,t(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===In&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,t(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===In&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,t(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,t(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let S=e.get(f),T=S.envMap,_=S.envMapRotation;T&&(m.envMap.value=T,Js.copy(_),Js.x*=-1,Js.y*=-1,Js.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(Js.y*=-1,Js.z*=-1),m.envMapRotation.value.setFromMatrix4(AM.makeRotationFromEuler(Js)),m.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,m.aoMapTransform))}function o(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform))}function a(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,S,T){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*S,m.scale.value=T*.5,f.map&&(m.map.value=f.map,t(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function u(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function d(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function h(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,S){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===In&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=S.texture,m.transmissionSamplerSize.value.set(S.width,S.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,m.specularIntensityMapTransform))}function y(m,f){f.matcap&&(m.matcap.value=f.matcap)}function g(m,f){let S=e.get(f).light;m.referencePosition.value.setFromMatrixPosition(S.matrixWorld),m.nearDistance.value=S.shadow.camera.near,m.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function CM(n,e,t,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(S,T){let _=T.program;i.uniformBlockBinding(S,_)}function c(S,T){let _=s[S.id];_===void 0&&(y(S),_=u(S),s[S.id]=_,S.addEventListener("dispose",m));let R=T.program;i.updateUBOMapping(S,R);let P=e.render.frame;r[S.id]!==P&&(h(S),r[S.id]=P)}function u(S){let T=d();S.__bindingPointIndex=T;let _=n.createBuffer(),R=S.__size,P=S.usage;return n.bindBuffer(n.UNIFORM_BUFFER,_),n.bufferData(n.UNIFORM_BUFFER,R,P),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,T,_),_}function d(){for(let S=0;S<a;S++)if(o.indexOf(S)===-1)return o.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(S){let T=s[S.id],_=S.uniforms,R=S.__cache;n.bindBuffer(n.UNIFORM_BUFFER,T);for(let P=0,D=_.length;P<D;P++){let A=Array.isArray(_[P])?_[P]:[_[P]];for(let v=0,b=A.length;v<b;v++){let B=A[v];if(p(B,P,v,R)===!0){let G=B.__offset,L=Array.isArray(B.value)?B.value:[B.value],F=0;for(let z=0;z<L.length;z++){let U=L[z],W=g(U);typeof U=="number"||typeof U=="boolean"?(B.__data[0]=U,n.bufferSubData(n.UNIFORM_BUFFER,G+F,B.__data)):U.isMatrix3?(B.__data[0]=U.elements[0],B.__data[1]=U.elements[1],B.__data[2]=U.elements[2],B.__data[3]=0,B.__data[4]=U.elements[3],B.__data[5]=U.elements[4],B.__data[6]=U.elements[5],B.__data[7]=0,B.__data[8]=U.elements[6],B.__data[9]=U.elements[7],B.__data[10]=U.elements[8],B.__data[11]=0):(U.toArray(B.__data,F),F+=W.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,G,B.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(S,T,_,R){let P=S.value,D=T+"_"+_;if(R[D]===void 0)return typeof P=="number"||typeof P=="boolean"?R[D]=P:R[D]=P.clone(),!0;{let A=R[D];if(typeof P=="number"||typeof P=="boolean"){if(A!==P)return R[D]=P,!0}else if(A.equals(P)===!1)return A.copy(P),!0}return!1}function y(S){let T=S.uniforms,_=0,R=16;for(let D=0,A=T.length;D<A;D++){let v=Array.isArray(T[D])?T[D]:[T[D]];for(let b=0,B=v.length;b<B;b++){let G=v[b],L=Array.isArray(G.value)?G.value:[G.value];for(let F=0,z=L.length;F<z;F++){let U=L[F],W=g(U),k=_%R,X=k%W.boundary,Q=k+X;_+=X,Q!==0&&R-Q<W.storage&&(_+=R-Q),G.__data=new Float32Array(W.storage/Float32Array.BYTES_PER_ELEMENT),G.__offset=_,_+=W.storage}}}let P=_%R;return P>0&&(_+=R-P),S.__size=_,S.__cache={},this}function g(S){let T={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(T.boundary=4,T.storage=4):S.isVector2?(T.boundary=8,T.storage=8):S.isVector3||S.isColor?(T.boundary=16,T.storage=12):S.isVector4?(T.boundary=16,T.storage=16):S.isMatrix3?(T.boundary=48,T.storage=48):S.isMatrix4?(T.boundary=64,T.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),T}function m(S){let T=S.target;T.removeEventListener("dispose",m);let _=o.indexOf(T.__bindingPointIndex);o.splice(_,1),n.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function f(){for(let S in s)n.deleteBuffer(s[S]);o=[],s={},r={}}return{bind:l,update:c,dispose:f}}var Vl=class{constructor(e={}){let{canvas:t=ym(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;let y=new Uint32Array(4),g=new Int32Array(4),m=null,f=null,S=[],T=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=es,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,R=!1;this._outputColorSpace=vn;let P=0,D=0,A=null,v=-1,b=null,B=new qt,G=new qt,L=null,F=new St(0),z=0,U=t.width,W=t.height,k=1,X=null,Q=null,Se=new qt(0,0,U,W),Me=new qt(0,0,U,W),Re=!1,ye=new zr,Be=!1,de=!1,J=new Ut,we=new he,Le=new qt,q={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},se=!1;function ge(){return A===null?k:1}let x=i;function te(C,Z){return t.getContext(C,Z)}try{let C={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",Fe,!1),t.addEventListener("webglcontextrestored",Ye,!1),t.addEventListener("webglcontextcreationerror",Te,!1),x===null){let Z="webgl2";if(x=te(Z,C),x===null)throw te(Z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let be,V,K,ae,ce,Oe,Ie,Ue,N,M,j,H,ie,ne,I,Y,ee,fe,le,ve,Ee,Pe,De,ot;function $(){be=new Yb(x),be.init(),Pe=new wM(x,be),V=new zb(x,be,e,Pe),K=new SM(x,be),V.reversedDepthBuffer&&h&&K.buffers.depth.setReversed(!0),ae=new Jb(x),ce=new lM,Oe=new MM(x,be,K,ce,V,Pe,ae),Ie=new Hb(_),Ue=new Xb(_),N=new nx(x),De=new kb(x,N),M=new $b(x,N,ae,De),j=new jb(x,M,N,ae),le=new Zb(x,V,Oe),Y=new Vb(ce),H=new cM(_,Ie,Ue,be,V,De,Y),ie=new RM(_,ce),ne=new hM,I=new yM(be),fe=new Bb(_,Ie,Ue,K,j,p,l),ee=new _M(_,j,V),ot=new CM(x,ae,V,K),ve=new Ob(x,be,ae),Ee=new Kb(x,be,ae),ae.programs=H.programs,_.capabilities=V,_.extensions=be,_.properties=ce,_.renderLists=ne,_.shadowMap=ee,_.state=K,_.info=ae}$();let Ne=new xd(_,x);this.xr=Ne,this.getContext=function(){return x},this.getContextAttributes=function(){return x.getContextAttributes()},this.forceContextLoss=function(){let C=be.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=be.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(C){C!==void 0&&(k=C,this.setSize(U,W,!1))},this.getSize=function(C){return C.set(U,W)},this.setSize=function(C,Z,me=!0){if(Ne.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}U=C,W=Z,t.width=Math.floor(C*k),t.height=Math.floor(Z*k),me===!0&&(t.style.width=C+"px",t.style.height=Z+"px"),this.setViewport(0,0,C,Z)},this.getDrawingBufferSize=function(C){return C.set(U*k,W*k).floor()},this.setDrawingBufferSize=function(C,Z,me){U=C,W=Z,k=me,t.width=Math.floor(C*me),t.height=Math.floor(Z*me),this.setViewport(0,0,C,Z)},this.getCurrentViewport=function(C){return C.copy(B)},this.getViewport=function(C){return C.copy(Se)},this.setViewport=function(C,Z,me,_e){C.isVector4?Se.set(C.x,C.y,C.z,C.w):Se.set(C,Z,me,_e),K.viewport(B.copy(Se).multiplyScalar(k).round())},this.getScissor=function(C){return C.copy(Me)},this.setScissor=function(C,Z,me,_e){C.isVector4?Me.set(C.x,C.y,C.z,C.w):Me.set(C,Z,me,_e),K.scissor(G.copy(Me).multiplyScalar(k).round())},this.getScissorTest=function(){return Re},this.setScissorTest=function(C){K.setScissorTest(Re=C)},this.setOpaqueSort=function(C){X=C},this.setTransparentSort=function(C){Q=C},this.getClearColor=function(C){return C.copy(fe.getClearColor())},this.setClearColor=function(){fe.setClearColor(...arguments)},this.getClearAlpha=function(){return fe.getClearAlpha()},this.setClearAlpha=function(){fe.setClearAlpha(...arguments)},this.clear=function(C=!0,Z=!0,me=!0){let _e=0;if(C){let re=!1;if(A!==null){let ze=A.texture.format;re=ze===cl||ze===al||ze===ol}if(re){let ze=A.texture.type,Qe=ze===fi||ze===jn||ze===Gr||ze===qr||ze===sl||ze===rl,rt=fe.getClearColor(),nt=fe.getClearAlpha(),mt=rt.r,lt=rt.g,dt=rt.b;Qe?(y[0]=mt,y[1]=lt,y[2]=dt,y[3]=nt,x.clearBufferuiv(x.COLOR,0,y)):(g[0]=mt,g[1]=lt,g[2]=dt,g[3]=nt,x.clearBufferiv(x.COLOR,0,g))}else _e|=x.COLOR_BUFFER_BIT}Z&&(_e|=x.DEPTH_BUFFER_BIT),me&&(_e|=x.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),x.clear(_e)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Fe,!1),t.removeEventListener("webglcontextrestored",Ye,!1),t.removeEventListener("webglcontextcreationerror",Te,!1),fe.dispose(),ne.dispose(),I.dispose(),ce.dispose(),Ie.dispose(),Ue.dispose(),j.dispose(),De.dispose(),ot.dispose(),H.dispose(),Ne.dispose(),Ne.removeEventListener("sessionstart",w),Ne.removeEventListener("sessionend",pe),ue.stop()};function Fe(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function Ye(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;let C=ae.autoReset,Z=ee.enabled,me=ee.autoUpdate,_e=ee.needsUpdate,re=ee.type;$(),ae.autoReset=C,ee.enabled=Z,ee.autoUpdate=me,ee.needsUpdate=_e,ee.type=re}function Te(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function xe(C){let Z=C.target;Z.removeEventListener("dispose",xe),We(Z)}function We(C){je(C),ce.remove(C)}function je(C){let Z=ce.get(C).programs;Z!==void 0&&(Z.forEach(function(me){H.releaseProgram(me)}),C.isShaderMaterial&&H.releaseShaderCache(C))}this.renderBufferDirect=function(C,Z,me,_e,re,ze){Z===null&&(Z=q);let Qe=re.isMesh&&re.matrixWorld.determinant()<0,rt=st(C,Z,me,_e,re);K.setMaterial(_e,Qe);let nt=me.index,mt=1;if(_e.wireframe===!0){if(nt=M.getWireframeAttribute(me),nt===void 0)return;mt=2}let lt=me.drawRange,dt=me.attributes.position,wt=lt.start*mt,at=(lt.start+lt.count)*mt;ze!==null&&(wt=Math.max(wt,ze.start*mt),at=Math.min(at,(ze.start+ze.count)*mt)),nt!==null?(wt=Math.max(wt,0),at=Math.min(at,nt.count)):dt!=null&&(wt=Math.max(wt,0),at=Math.min(at,dt.count));let Ht=at-wt;if(Ht<0||Ht===1/0)return;De.setup(re,_e,rt,me,nt);let It,Rt=ve;if(nt!==null&&(It=N.get(nt),Rt=Ee,Rt.setIndex(It)),re.isMesh)_e.wireframe===!0?(K.setLineWidth(_e.wireframeLinewidth*ge()),Rt.setMode(x.LINES)):Rt.setMode(x.TRIANGLES);else if(re.isLine){let ft=_e.linewidth;ft===void 0&&(ft=1),K.setLineWidth(ft*ge()),re.isLineSegments?Rt.setMode(x.LINES):re.isLineLoop?Rt.setMode(x.LINE_LOOP):Rt.setMode(x.LINE_STRIP)}else re.isPoints?Rt.setMode(x.POINTS):re.isSprite&&Rt.setMode(x.TRIANGLES);if(re.isBatchedMesh)if(re._multiDrawInstances!==null)Ur("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Rt.renderMultiDrawInstances(re._multiDrawStarts,re._multiDrawCounts,re._multiDrawCount,re._multiDrawInstances);else if(be.get("WEBGL_multi_draw"))Rt.renderMultiDraw(re._multiDrawStarts,re._multiDrawCounts,re._multiDrawCount);else{let ft=re._multiDrawStarts,Ot=re._multiDrawCounts,Ct=re._multiDrawCount,en=nt?N.get(nt).bytesPerElement:1,oi=ce.get(_e).currentProgram.getUniforms();for(let Bt=0;Bt<Ct;Bt++)oi.setValue(x,"_gl_DrawID",Bt),Rt.render(ft[Bt]/en,Ot[Bt])}else if(re.isInstancedMesh)Rt.renderInstances(wt,Ht,re.count);else if(me.isInstancedBufferGeometry){let ft=me._maxInstanceCount!==void 0?me._maxInstanceCount:1/0,Ot=Math.min(me.instanceCount,ft);Rt.renderInstances(wt,Ht,Ot)}else Rt.render(wt,Ht)};function ut(C,Z,me){C.transparent===!0&&C.side===Dn&&C.forceSinglePass===!1?(C.side=In,C.needsUpdate=!0,Ke(C,Z,me),C.side=qi,C.needsUpdate=!0,Ke(C,Z,me),C.side=Dn):Ke(C,Z,me)}this.compile=function(C,Z,me=null){me===null&&(me=C),f=I.get(me),f.init(Z),T.push(f),me.traverseVisible(function(re){re.isLight&&re.layers.test(Z.layers)&&(f.pushLight(re),re.castShadow&&f.pushShadow(re))}),C!==me&&C.traverseVisible(function(re){re.isLight&&re.layers.test(Z.layers)&&(f.pushLight(re),re.castShadow&&f.pushShadow(re))}),f.setupLights();let _e=new Set;return C.traverse(function(re){if(!(re.isMesh||re.isPoints||re.isLine||re.isSprite))return;let ze=re.material;if(ze)if(Array.isArray(ze))for(let Qe=0;Qe<ze.length;Qe++){let rt=ze[Qe];ut(rt,me,re),_e.add(rt)}else ut(ze,me,re),_e.add(ze)}),f=T.pop(),_e},this.compileAsync=function(C,Z,me=null){let _e=this.compile(C,Z,me);return new Promise(re=>{function ze(){if(_e.forEach(function(Qe){ce.get(Qe).currentProgram.isReady()&&_e.delete(Qe)}),_e.size===0){re(C);return}setTimeout(ze,10)}be.get("KHR_parallel_shader_compile")!==null?ze():setTimeout(ze,10)})};let ht=null;function Dt(C){ht&&ht(C)}function w(){ue.stop()}function pe(){ue.start()}let ue=new Xm;ue.setAnimationLoop(Dt),typeof self<"u"&&ue.setContext(self),this.setAnimationLoop=function(C){ht=C,Ne.setAnimationLoop(C),C===null?ue.stop():ue.start()},Ne.addEventListener("sessionstart",w),Ne.addEventListener("sessionend",pe),this.render=function(C,Z){if(Z!==void 0&&Z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),Z.parent===null&&Z.matrixWorldAutoUpdate===!0&&Z.updateMatrixWorld(),Ne.enabled===!0&&Ne.isPresenting===!0&&(Ne.cameraAutoUpdate===!0&&Ne.updateCamera(Z),Z=Ne.getCamera()),C.isScene===!0&&C.onBeforeRender(_,C,Z,A),f=I.get(C,T.length),f.init(Z),T.push(f),J.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),ye.setFromProjectionMatrix(J,ui,Z.reversedDepth),de=this.localClippingEnabled,Be=Y.init(this.clippingPlanes,de),m=ne.get(C,S.length),m.init(),S.push(m),Ne.enabled===!0&&Ne.isPresenting===!0){let ze=_.xr.getDepthSensingMesh();ze!==null&&Ae(ze,Z,-1/0,_.sortObjects)}Ae(C,Z,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(X,Q),se=Ne.enabled===!1||Ne.isPresenting===!1||Ne.hasDepthSensing()===!1,se&&fe.addToRenderList(m,C),this.info.render.frame++,Be===!0&&Y.beginShadows();let me=f.state.shadowsArray;ee.render(me,C,Z),Be===!0&&Y.endShadows(),this.info.autoReset===!0&&this.info.reset();let _e=m.opaque,re=m.transmissive;if(f.setupLights(),Z.isArrayCamera){let ze=Z.cameras;if(re.length>0)for(let Qe=0,rt=ze.length;Qe<rt;Qe++){let nt=ze[Qe];He(_e,re,C,nt)}se&&fe.render(C);for(let Qe=0,rt=ze.length;Qe<rt;Qe++){let nt=ze[Qe];Ce(m,C,nt,nt.viewport)}}else re.length>0&&He(_e,re,C,Z),se&&fe.render(C),Ce(m,C,Z);A!==null&&D===0&&(Oe.updateMultisampleRenderTarget(A),Oe.updateRenderTargetMipmap(A)),C.isScene===!0&&C.onAfterRender(_,C,Z),De.resetDefaultState(),v=-1,b=null,T.pop(),T.length>0?(f=T[T.length-1],Be===!0&&Y.setGlobalState(_.clippingPlanes,f.state.camera)):f=null,S.pop(),S.length>0?m=S[S.length-1]:m=null};function Ae(C,Z,me,_e){if(C.visible===!1)return;if(C.layers.test(Z.layers)){if(C.isGroup)me=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(Z);else if(C.isLight)f.pushLight(C),C.castShadow&&f.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||ye.intersectsSprite(C)){_e&&Le.setFromMatrixPosition(C.matrixWorld).applyMatrix4(J);let Qe=j.update(C),rt=C.material;rt.visible&&m.push(C,Qe,rt,me,Le.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||ye.intersectsObject(C))){let Qe=j.update(C),rt=C.material;if(_e&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Le.copy(C.boundingSphere.center)):(Qe.boundingSphere===null&&Qe.computeBoundingSphere(),Le.copy(Qe.boundingSphere.center)),Le.applyMatrix4(C.matrixWorld).applyMatrix4(J)),Array.isArray(rt)){let nt=Qe.groups;for(let mt=0,lt=nt.length;mt<lt;mt++){let dt=nt[mt],wt=rt[dt.materialIndex];wt&&wt.visible&&m.push(C,Qe,wt,me,Le.z,dt)}}else rt.visible&&m.push(C,Qe,rt,me,Le.z,null)}}let ze=C.children;for(let Qe=0,rt=ze.length;Qe<rt;Qe++)Ae(ze[Qe],Z,me,_e)}function Ce(C,Z,me,_e){let re=C.opaque,ze=C.transmissive,Qe=C.transparent;f.setupLightsView(me),Be===!0&&Y.setGlobalState(_.clippingPlanes,me),_e&&K.viewport(B.copy(_e)),re.length>0&&qe(re,Z,me),ze.length>0&&qe(ze,Z,me),Qe.length>0&&qe(Qe,Z,me),K.buffers.depth.setTest(!0),K.buffers.depth.setMask(!0),K.buffers.color.setMask(!0),K.setPolygonOffset(!1)}function He(C,Z,me,_e){if((me.isScene===!0?me.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[_e.id]===void 0&&(f.state.transmissionRenderTarget[_e.id]=new Nn(1,1,{generateMipmaps:!0,type:be.has("EXT_color_buffer_half_float")||be.has("EXT_color_buffer_float")?Wr:fi,minFilter:Zn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ft.workingColorSpace}));let ze=f.state.transmissionRenderTarget[_e.id],Qe=_e.viewport||B;ze.setSize(Qe.z*_.transmissionResolutionScale,Qe.w*_.transmissionResolutionScale);let rt=_.getRenderTarget(),nt=_.getActiveCubeFace(),mt=_.getActiveMipmapLevel();_.setRenderTarget(ze),_.getClearColor(F),z=_.getClearAlpha(),z<1&&_.setClearColor(16777215,.5),_.clear(),se&&fe.render(me);let lt=_.toneMapping;_.toneMapping=es;let dt=_e.viewport;if(_e.viewport!==void 0&&(_e.viewport=void 0),f.setupLightsView(_e),Be===!0&&Y.setGlobalState(_.clippingPlanes,_e),qe(C,me,_e),Oe.updateMultisampleRenderTarget(ze),Oe.updateRenderTargetMipmap(ze),be.has("WEBGL_multisampled_render_to_texture")===!1){let wt=!1;for(let at=0,Ht=Z.length;at<Ht;at++){let It=Z[at],Rt=It.object,ft=It.geometry,Ot=It.material,Ct=It.group;if(Ot.side===Dn&&Rt.layers.test(_e.layers)){let en=Ot.side;Ot.side=In,Ot.needsUpdate=!0,Ze(Rt,me,_e,ft,Ot,Ct),Ot.side=en,Ot.needsUpdate=!0,wt=!0}}wt===!0&&(Oe.updateMultisampleRenderTarget(ze),Oe.updateRenderTargetMipmap(ze))}_.setRenderTarget(rt,nt,mt),_.setClearColor(F,z),dt!==void 0&&(_e.viewport=dt),_.toneMapping=lt}function qe(C,Z,me){let _e=Z.isScene===!0?Z.overrideMaterial:null;for(let re=0,ze=C.length;re<ze;re++){let Qe=C[re],rt=Qe.object,nt=Qe.geometry,mt=Qe.group,lt=Qe.material;lt.allowOverride===!0&&_e!==null&&(lt=_e),rt.layers.test(me.layers)&&Ze(rt,Z,me,nt,lt,mt)}}function Ze(C,Z,me,_e,re,ze){C.onBeforeRender(_,Z,me,_e,re,ze),C.modelViewMatrix.multiplyMatrices(me.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),re.onBeforeRender(_,Z,me,_e,C,ze),re.transparent===!0&&re.side===Dn&&re.forceSinglePass===!1?(re.side=In,re.needsUpdate=!0,_.renderBufferDirect(me,Z,_e,re,C,ze),re.side=qi,re.needsUpdate=!0,_.renderBufferDirect(me,Z,_e,re,C,ze),re.side=Dn):_.renderBufferDirect(me,Z,_e,re,C,ze),C.onAfterRender(_,Z,me,_e,re,ze)}function Ke(C,Z,me){Z.isScene!==!0&&(Z=q);let _e=ce.get(C),re=f.state.lights,ze=f.state.shadowsArray,Qe=re.state.version,rt=H.getParameters(C,re.state,ze,Z,me),nt=H.getProgramCacheKey(rt),mt=_e.programs;_e.environment=C.isMeshStandardMaterial?Z.environment:null,_e.fog=Z.fog,_e.envMap=(C.isMeshStandardMaterial?Ue:Ie).get(C.envMap||_e.environment),_e.envMapRotation=_e.environment!==null&&C.envMap===null?Z.environmentRotation:C.envMapRotation,mt===void 0&&(C.addEventListener("dispose",xe),mt=new Map,_e.programs=mt);let lt=mt.get(nt);if(lt!==void 0){if(_e.currentProgram===lt&&_e.lightsStateVersion===Qe)return $e(C,rt),lt}else rt.uniforms=H.getUniforms(C),C.onBeforeCompile(rt,_),lt=H.acquireProgram(rt,nt),mt.set(nt,lt),_e.uniforms=rt.uniforms;let dt=_e.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(dt.clippingPlanes=Y.uniform),$e(C,rt),_e.needsLights=bt(C),_e.lightsStateVersion=Qe,_e.needsLights&&(dt.ambientLightColor.value=re.state.ambient,dt.lightProbe.value=re.state.probe,dt.directionalLights.value=re.state.directional,dt.directionalLightShadows.value=re.state.directionalShadow,dt.spotLights.value=re.state.spot,dt.spotLightShadows.value=re.state.spotShadow,dt.rectAreaLights.value=re.state.rectArea,dt.ltc_1.value=re.state.rectAreaLTC1,dt.ltc_2.value=re.state.rectAreaLTC2,dt.pointLights.value=re.state.point,dt.pointLightShadows.value=re.state.pointShadow,dt.hemisphereLights.value=re.state.hemi,dt.directionalShadowMap.value=re.state.directionalShadowMap,dt.directionalShadowMatrix.value=re.state.directionalShadowMatrix,dt.spotShadowMap.value=re.state.spotShadowMap,dt.spotLightMatrix.value=re.state.spotLightMatrix,dt.spotLightMap.value=re.state.spotLightMap,dt.pointShadowMap.value=re.state.pointShadowMap,dt.pointShadowMatrix.value=re.state.pointShadowMatrix),_e.currentProgram=lt,_e.uniformsList=null,lt}function Je(C){if(C.uniformsList===null){let Z=C.currentProgram.getUniforms();C.uniformsList=Kr.seqWithValue(Z.seq,C.uniforms)}return C.uniformsList}function $e(C,Z){let me=ce.get(C);me.outputColorSpace=Z.outputColorSpace,me.batching=Z.batching,me.batchingColor=Z.batchingColor,me.instancing=Z.instancing,me.instancingColor=Z.instancingColor,me.instancingMorph=Z.instancingMorph,me.skinning=Z.skinning,me.morphTargets=Z.morphTargets,me.morphNormals=Z.morphNormals,me.morphColors=Z.morphColors,me.morphTargetsCount=Z.morphTargetsCount,me.numClippingPlanes=Z.numClippingPlanes,me.numIntersection=Z.numClipIntersection,me.vertexAlphas=Z.vertexAlphas,me.vertexTangents=Z.vertexTangents,me.toneMapping=Z.toneMapping}function st(C,Z,me,_e,re){Z.isScene!==!0&&(Z=q),Oe.resetTextureUnits();let ze=Z.fog,Qe=_e.isMeshStandardMaterial?Z.environment:null,rt=A===null?_.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Os,nt=(_e.isMeshStandardMaterial?Ue:Ie).get(_e.envMap||Qe),mt=_e.vertexColors===!0&&!!me.attributes.color&&me.attributes.color.itemSize===4,lt=!!me.attributes.tangent&&(!!_e.normalMap||_e.anisotropy>0),dt=!!me.morphAttributes.position,wt=!!me.morphAttributes.normal,at=!!me.morphAttributes.color,Ht=es;_e.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Ht=_.toneMapping);let It=me.morphAttributes.position||me.morphAttributes.normal||me.morphAttributes.color,Rt=It!==void 0?It.length:0,ft=ce.get(_e),Ot=f.state.lights;if(Be===!0&&(de===!0||C!==b)){let ln=C===b&&_e.id===v;Y.setState(_e,C,ln)}let Ct=!1;_e.version===ft.__version?(ft.needsLights&&ft.lightsStateVersion!==Ot.state.version||ft.outputColorSpace!==rt||re.isBatchedMesh&&ft.batching===!1||!re.isBatchedMesh&&ft.batching===!0||re.isBatchedMesh&&ft.batchingColor===!0&&re.colorTexture===null||re.isBatchedMesh&&ft.batchingColor===!1&&re.colorTexture!==null||re.isInstancedMesh&&ft.instancing===!1||!re.isInstancedMesh&&ft.instancing===!0||re.isSkinnedMesh&&ft.skinning===!1||!re.isSkinnedMesh&&ft.skinning===!0||re.isInstancedMesh&&ft.instancingColor===!0&&re.instanceColor===null||re.isInstancedMesh&&ft.instancingColor===!1&&re.instanceColor!==null||re.isInstancedMesh&&ft.instancingMorph===!0&&re.morphTexture===null||re.isInstancedMesh&&ft.instancingMorph===!1&&re.morphTexture!==null||ft.envMap!==nt||_e.fog===!0&&ft.fog!==ze||ft.numClippingPlanes!==void 0&&(ft.numClippingPlanes!==Y.numPlanes||ft.numIntersection!==Y.numIntersection)||ft.vertexAlphas!==mt||ft.vertexTangents!==lt||ft.morphTargets!==dt||ft.morphNormals!==wt||ft.morphColors!==at||ft.toneMapping!==Ht||ft.morphTargetsCount!==Rt)&&(Ct=!0):(Ct=!0,ft.__version=_e.version);let en=ft.currentProgram;Ct===!0&&(en=Ke(_e,Z,re));let oi=!1,Bt=!1,Ui=!1,Wt=en.getUniforms(),cn=ft.uniforms;if(K.useProgram(en.program)&&(oi=!0,Bt=!0,Ui=!0),_e.id!==v&&(v=_e.id,Bt=!0),oi||b!==C){K.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),Wt.setValue(x,"projectionMatrix",C.projectionMatrix),Wt.setValue(x,"viewMatrix",C.matrixWorldInverse);let yn=Wt.map.cameraPosition;yn!==void 0&&yn.setValue(x,we.setFromMatrixPosition(C.matrixWorld)),V.logarithmicDepthBuffer&&Wt.setValue(x,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(_e.isMeshPhongMaterial||_e.isMeshToonMaterial||_e.isMeshLambertMaterial||_e.isMeshBasicMaterial||_e.isMeshStandardMaterial||_e.isShaderMaterial)&&Wt.setValue(x,"isOrthographic",C.isOrthographicCamera===!0),b!==C&&(b=C,Bt=!0,Ui=!0)}if(re.isSkinnedMesh){Wt.setOptional(x,re,"bindMatrix"),Wt.setOptional(x,re,"bindMatrixInverse");let ln=re.skeleton;ln&&(ln.boneTexture===null&&ln.computeBoneTexture(),Wt.setValue(x,"boneTexture",ln.boneTexture,Oe))}re.isBatchedMesh&&(Wt.setOptional(x,re,"batchingTexture"),Wt.setValue(x,"batchingTexture",re._matricesTexture,Oe),Wt.setOptional(x,re,"batchingIdTexture"),Wt.setValue(x,"batchingIdTexture",re._indirectTexture,Oe),Wt.setOptional(x,re,"batchingColorTexture"),re._colorsTexture!==null&&Wt.setValue(x,"batchingColorTexture",re._colorsTexture,Oe));let xn=me.morphAttributes;if((xn.position!==void 0||xn.normal!==void 0||xn.color!==void 0)&&le.update(re,me,en),(Bt||ft.receiveShadow!==re.receiveShadow)&&(ft.receiveShadow=re.receiveShadow,Wt.setValue(x,"receiveShadow",re.receiveShadow)),_e.isMeshGouraudMaterial&&_e.envMap!==null&&(cn.envMap.value=nt,cn.flipEnvMap.value=nt.isCubeTexture&&nt.isRenderTargetTexture===!1?-1:1),_e.isMeshStandardMaterial&&_e.envMap===null&&Z.environment!==null&&(cn.envMapIntensity.value=Z.environmentIntensity),Bt&&(Wt.setValue(x,"toneMappingExposure",_.toneMappingExposure),ft.needsLights&&Ge(cn,Ui),ze&&_e.fog===!0&&ie.refreshFogUniforms(cn,ze),ie.refreshMaterialUniforms(cn,_e,k,W,f.state.transmissionRenderTarget[C.id]),Kr.upload(x,Je(ft),cn,Oe)),_e.isShaderMaterial&&_e.uniformsNeedUpdate===!0&&(Kr.upload(x,Je(ft),cn,Oe),_e.uniformsNeedUpdate=!1),_e.isSpriteMaterial&&Wt.setValue(x,"center",re.center),Wt.setValue(x,"modelViewMatrix",re.modelViewMatrix),Wt.setValue(x,"normalMatrix",re.normalMatrix),Wt.setValue(x,"modelMatrix",re.matrixWorld),_e.isShaderMaterial||_e.isRawShaderMaterial){let ln=_e.uniformsGroups;for(let yn=0,E=ln.length;yn<E;yn++){let O=ln[yn];ot.update(O,en),ot.bind(O,en)}}return en}function Ge(C,Z){C.ambientLightColor.needsUpdate=Z,C.lightProbe.needsUpdate=Z,C.directionalLights.needsUpdate=Z,C.directionalLightShadows.needsUpdate=Z,C.pointLights.needsUpdate=Z,C.pointLightShadows.needsUpdate=Z,C.spotLights.needsUpdate=Z,C.spotLightShadows.needsUpdate=Z,C.rectAreaLights.needsUpdate=Z,C.hemisphereLights.needsUpdate=Z}function bt(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return D},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(C,Z,me){let _e=ce.get(C);_e.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,_e.__autoAllocateDepthBuffer===!1&&(_e.__useRenderToTexture=!1),ce.get(C.texture).__webglTexture=Z,ce.get(C.depthTexture).__webglTexture=_e.__autoAllocateDepthBuffer?void 0:me,_e.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,Z){let me=ce.get(C);me.__webglFramebuffer=Z,me.__useDefaultFramebuffer=Z===void 0};let yt=x.createFramebuffer();this.setRenderTarget=function(C,Z=0,me=0){A=C,P=Z,D=me;let _e=!0,re=null,ze=!1,Qe=!1;if(C){let nt=ce.get(C);if(nt.__useDefaultFramebuffer!==void 0)K.bindFramebuffer(x.FRAMEBUFFER,null),_e=!1;else if(nt.__webglFramebuffer===void 0)Oe.setupRenderTarget(C);else if(nt.__hasExternalTextures)Oe.rebindTextures(C,ce.get(C.texture).__webglTexture,ce.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let dt=C.depthTexture;if(nt.__boundDepthTexture!==dt){if(dt!==null&&ce.has(dt)&&(C.width!==dt.image.width||C.height!==dt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Oe.setupDepthRenderbuffer(C)}}let mt=C.texture;(mt.isData3DTexture||mt.isDataArrayTexture||mt.isCompressedArrayTexture)&&(Qe=!0);let lt=ce.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(lt[Z])?re=lt[Z][me]:re=lt[Z],ze=!0):C.samples>0&&Oe.useMultisampledRTT(C)===!1?re=ce.get(C).__webglMultisampledFramebuffer:Array.isArray(lt)?re=lt[me]:re=lt,B.copy(C.viewport),G.copy(C.scissor),L=C.scissorTest}else B.copy(Se).multiplyScalar(k).floor(),G.copy(Me).multiplyScalar(k).floor(),L=Re;if(me!==0&&(re=yt),K.bindFramebuffer(x.FRAMEBUFFER,re)&&_e&&K.drawBuffers(C,re),K.viewport(B),K.scissor(G),K.setScissorTest(L),ze){let nt=ce.get(C.texture);x.framebufferTexture2D(x.FRAMEBUFFER,x.COLOR_ATTACHMENT0,x.TEXTURE_CUBE_MAP_POSITIVE_X+Z,nt.__webglTexture,me)}else if(Qe){let nt=Z;for(let mt=0;mt<C.textures.length;mt++){let lt=ce.get(C.textures[mt]);x.framebufferTextureLayer(x.FRAMEBUFFER,x.COLOR_ATTACHMENT0+mt,lt.__webglTexture,me,nt)}}else if(C!==null&&me!==0){let nt=ce.get(C.texture);x.framebufferTexture2D(x.FRAMEBUFFER,x.COLOR_ATTACHMENT0,x.TEXTURE_2D,nt.__webglTexture,me)}v=-1},this.readRenderTargetPixels=function(C,Z,me,_e,re,ze,Qe,rt=0){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let nt=ce.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Qe!==void 0&&(nt=nt[Qe]),nt){K.bindFramebuffer(x.FRAMEBUFFER,nt);try{let mt=C.textures[rt],lt=mt.format,dt=mt.type;if(!V.textureFormatReadable(lt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!V.textureTypeReadable(dt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Z>=0&&Z<=C.width-_e&&me>=0&&me<=C.height-re&&(C.textures.length>1&&x.readBuffer(x.COLOR_ATTACHMENT0+rt),x.readPixels(Z,me,_e,re,Pe.convert(lt),Pe.convert(dt),ze))}finally{let mt=A!==null?ce.get(A).__webglFramebuffer:null;K.bindFramebuffer(x.FRAMEBUFFER,mt)}}},this.readRenderTargetPixelsAsync=async function(C,Z,me,_e,re,ze,Qe,rt=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let nt=ce.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Qe!==void 0&&(nt=nt[Qe]),nt)if(Z>=0&&Z<=C.width-_e&&me>=0&&me<=C.height-re){K.bindFramebuffer(x.FRAMEBUFFER,nt);let mt=C.textures[rt],lt=mt.format,dt=mt.type;if(!V.textureFormatReadable(lt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!V.textureTypeReadable(dt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let wt=x.createBuffer();x.bindBuffer(x.PIXEL_PACK_BUFFER,wt),x.bufferData(x.PIXEL_PACK_BUFFER,ze.byteLength,x.STREAM_READ),C.textures.length>1&&x.readBuffer(x.COLOR_ATTACHMENT0+rt),x.readPixels(Z,me,_e,re,Pe.convert(lt),Pe.convert(dt),0);let at=A!==null?ce.get(A).__webglFramebuffer:null;K.bindFramebuffer(x.FRAMEBUFFER,at);let Ht=x.fenceSync(x.SYNC_GPU_COMMANDS_COMPLETE,0);return x.flush(),await vm(x,Ht,4),x.bindBuffer(x.PIXEL_PACK_BUFFER,wt),x.getBufferSubData(x.PIXEL_PACK_BUFFER,0,ze),x.deleteBuffer(wt),x.deleteSync(Ht),ze}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,Z=null,me=0){let _e=Math.pow(2,-me),re=Math.floor(C.image.width*_e),ze=Math.floor(C.image.height*_e),Qe=Z!==null?Z.x:0,rt=Z!==null?Z.y:0;Oe.setTexture2D(C,0),x.copyTexSubImage2D(x.TEXTURE_2D,me,0,0,Qe,rt,re,ze),K.unbindTexture()};let gt=x.createFramebuffer(),_t=x.createFramebuffer();this.copyTextureToTexture=function(C,Z,me=null,_e=null,re=0,ze=null){ze===null&&(re!==0?(Ur("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ze=re,re=0):ze=0);let Qe,rt,nt,mt,lt,dt,wt,at,Ht,It=C.isCompressedTexture?C.mipmaps[ze]:C.image;if(me!==null)Qe=me.max.x-me.min.x,rt=me.max.y-me.min.y,nt=me.isBox3?me.max.z-me.min.z:1,mt=me.min.x,lt=me.min.y,dt=me.isBox3?me.min.z:0;else{let xn=Math.pow(2,-re);Qe=Math.floor(It.width*xn),rt=Math.floor(It.height*xn),C.isDataArrayTexture?nt=It.depth:C.isData3DTexture?nt=Math.floor(It.depth*xn):nt=1,mt=0,lt=0,dt=0}_e!==null?(wt=_e.x,at=_e.y,Ht=_e.z):(wt=0,at=0,Ht=0);let Rt=Pe.convert(Z.format),ft=Pe.convert(Z.type),Ot;Z.isData3DTexture?(Oe.setTexture3D(Z,0),Ot=x.TEXTURE_3D):Z.isDataArrayTexture||Z.isCompressedArrayTexture?(Oe.setTexture2DArray(Z,0),Ot=x.TEXTURE_2D_ARRAY):(Oe.setTexture2D(Z,0),Ot=x.TEXTURE_2D),x.pixelStorei(x.UNPACK_FLIP_Y_WEBGL,Z.flipY),x.pixelStorei(x.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),x.pixelStorei(x.UNPACK_ALIGNMENT,Z.unpackAlignment);let Ct=x.getParameter(x.UNPACK_ROW_LENGTH),en=x.getParameter(x.UNPACK_IMAGE_HEIGHT),oi=x.getParameter(x.UNPACK_SKIP_PIXELS),Bt=x.getParameter(x.UNPACK_SKIP_ROWS),Ui=x.getParameter(x.UNPACK_SKIP_IMAGES);x.pixelStorei(x.UNPACK_ROW_LENGTH,It.width),x.pixelStorei(x.UNPACK_IMAGE_HEIGHT,It.height),x.pixelStorei(x.UNPACK_SKIP_PIXELS,mt),x.pixelStorei(x.UNPACK_SKIP_ROWS,lt),x.pixelStorei(x.UNPACK_SKIP_IMAGES,dt);let Wt=C.isDataArrayTexture||C.isData3DTexture,cn=Z.isDataArrayTexture||Z.isData3DTexture;if(C.isDepthTexture){let xn=ce.get(C),ln=ce.get(Z),yn=ce.get(xn.__renderTarget),E=ce.get(ln.__renderTarget);K.bindFramebuffer(x.READ_FRAMEBUFFER,yn.__webglFramebuffer),K.bindFramebuffer(x.DRAW_FRAMEBUFFER,E.__webglFramebuffer);for(let O=0;O<nt;O++)Wt&&(x.framebufferTextureLayer(x.READ_FRAMEBUFFER,x.COLOR_ATTACHMENT0,ce.get(C).__webglTexture,re,dt+O),x.framebufferTextureLayer(x.DRAW_FRAMEBUFFER,x.COLOR_ATTACHMENT0,ce.get(Z).__webglTexture,ze,Ht+O)),x.blitFramebuffer(mt,lt,Qe,rt,wt,at,Qe,rt,x.DEPTH_BUFFER_BIT,x.NEAREST);K.bindFramebuffer(x.READ_FRAMEBUFFER,null),K.bindFramebuffer(x.DRAW_FRAMEBUFFER,null)}else if(re!==0||C.isRenderTargetTexture||ce.has(C)){let xn=ce.get(C),ln=ce.get(Z);K.bindFramebuffer(x.READ_FRAMEBUFFER,gt),K.bindFramebuffer(x.DRAW_FRAMEBUFFER,_t);for(let yn=0;yn<nt;yn++)Wt?x.framebufferTextureLayer(x.READ_FRAMEBUFFER,x.COLOR_ATTACHMENT0,xn.__webglTexture,re,dt+yn):x.framebufferTexture2D(x.READ_FRAMEBUFFER,x.COLOR_ATTACHMENT0,x.TEXTURE_2D,xn.__webglTexture,re),cn?x.framebufferTextureLayer(x.DRAW_FRAMEBUFFER,x.COLOR_ATTACHMENT0,ln.__webglTexture,ze,Ht+yn):x.framebufferTexture2D(x.DRAW_FRAMEBUFFER,x.COLOR_ATTACHMENT0,x.TEXTURE_2D,ln.__webglTexture,ze),re!==0?x.blitFramebuffer(mt,lt,Qe,rt,wt,at,Qe,rt,x.COLOR_BUFFER_BIT,x.NEAREST):cn?x.copyTexSubImage3D(Ot,ze,wt,at,Ht+yn,mt,lt,Qe,rt):x.copyTexSubImage2D(Ot,ze,wt,at,mt,lt,Qe,rt);K.bindFramebuffer(x.READ_FRAMEBUFFER,null),K.bindFramebuffer(x.DRAW_FRAMEBUFFER,null)}else cn?C.isDataTexture||C.isData3DTexture?x.texSubImage3D(Ot,ze,wt,at,Ht,Qe,rt,nt,Rt,ft,It.data):Z.isCompressedArrayTexture?x.compressedTexSubImage3D(Ot,ze,wt,at,Ht,Qe,rt,nt,Rt,It.data):x.texSubImage3D(Ot,ze,wt,at,Ht,Qe,rt,nt,Rt,ft,It):C.isDataTexture?x.texSubImage2D(x.TEXTURE_2D,ze,wt,at,Qe,rt,Rt,ft,It.data):C.isCompressedTexture?x.compressedTexSubImage2D(x.TEXTURE_2D,ze,wt,at,It.width,It.height,Rt,It.data):x.texSubImage2D(x.TEXTURE_2D,ze,wt,at,Qe,rt,Rt,ft,It);x.pixelStorei(x.UNPACK_ROW_LENGTH,Ct),x.pixelStorei(x.UNPACK_IMAGE_HEIGHT,en),x.pixelStorei(x.UNPACK_SKIP_PIXELS,oi),x.pixelStorei(x.UNPACK_SKIP_ROWS,Bt),x.pixelStorei(x.UNPACK_SKIP_IMAGES,Ui),ze===0&&Z.generateMipmaps&&x.generateMipmap(Ot),K.unbindTexture()},this.initRenderTarget=function(C){ce.get(C).__webglFramebuffer===void 0&&Oe.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?Oe.setTextureCube(C,0):C.isData3DTexture?Oe.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?Oe.setTexture2DArray(C,0):Oe.setTexture2D(C,0),K.unbindTexture()},this.resetState=function(){P=0,D=0,A=null,K.reset(),De.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ui}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ft._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ft._getUnpackColorSpace()}};var ha=he;function Zm(n,e,t){let i=t?768:1536,s=new Ji(i,i,jn);s.minFilter=s.magFilter=Mn;let r=new Nn(i,i,{depthTexture:s}),o=new Zi(-17,17,17,-17,.15,56);o.layers.set(1);let a=new Vr({side:Dn}),l=new ha,c=new ha,u=new Ut,d={sunDepth:{value:s},sunMatrix:{value:u},sunDir:{value:l},pixel:{value:1/i}},h=-5;function p(y,g,m){if(m-h<(t?.049:.026)&&c.distanceToSquared(y)<4)return;h=m,c.copy(y).round(),l.set(.62,.84,-.76).normalize().applyQuaternion(g.quaternion),o.position.copy(c).addScaledVector(l,27),o.lookAt(c),o.updateMatrixWorld(),u.multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse);let f=e.background;e.background=null,e.overrideMaterial=a,n.setScissorTest(!1),n.setRenderTarget(r),n.render(e,o),n.setRenderTarget(null),n.setScissorTest(!0),e.background=f,e.overrideMaterial=null}return{render:p,uniforms:d}}function jm(n,e){let t=new Or(new Uint8Array(n),512,512);t.wrapS=t.wrapT=Dr,t.minFilter=Zn,t.magFilter=Vn,t.generateMipmaps=!0,t.needsUpdate=!0;let i={...e.uniforms,relief:{value:t},clock:{value:0},anchor:{value:new ha},feet:{value:[new ha,new ha]}},o={uniforms:i,vertexShader:`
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
 }`,side:Dn},a=new rn(o),l=new rn({...o,defines:{AURA:1},transparent:!0,blending:Qi,depthWrite:!1,forceSinglePass:!0}),c=new rn({transparent:!0,depthWrite:!1,blending:Qi,uniforms:i,vertexShader:`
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
    }`});return{wall:a,light:l,flare:c,uniforms:i}}var PM=he,{sin:Qs,cos:IM}=Math;async function Qm(){async function n(a){let l=await fetch("./art/"+a+".pack");if(!l.ok)throw Error("Unable to read "+a);return new Response(l.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}let[e,t,i,s,r]=await Promise.all(["hall.json","hall.bin","red","blue","relief"].map(n));return{data:JSON.parse(new TextDecoder().decode(e)),hall:t,red:i,blue:s,relief:r}}function eg(n,e,t){let{data:i,hall:s}=n,r=new DataView(s),o=jm(n.relief,t),a=0,l=i.meshes.map(P=>{let D=r.getUint32(a,!0),A=r.getUint32(a+4,!0);a+=8;let v=new mn,b=new Float32Array(D*3),B=new Uint8Array(D*4),G=new Uint8Array(D*3);for(let L=0;L<D;L++,a+=20){for(let F=0;F<3;F++)b[3*L+F]=r.getFloat32(a+4*F,!0),G[3*L+F]=r.getUint8(a+16+F);for(let F=0;F<4;F++)B[4*L+F]=r.getUint8(a+12+F)}return v.setAttribute("position",new Zt(b,3)),v.setAttribute("pigments",new Zt(B,4)),v.setAttribute("detail",new Zt(G,3)),v.setIndex(new Zt(new Uint32Array(s,a,A),1)),a+=A*4,v.computeVertexNormals(),v.computeBoundingSphere(),v}),c=[],u=[],d=[],h=[],p=[],y=[],g=new di(66,66);i.parts.forEach((P,D)=>{let{p:A,s:v,q:b,parent:B,mesh:G,name:L,light:F}=P,z=G<0?new sn:new Kt(l[G],F?o.light:o.wall);if(z.position.set(A.x,A.y,-A.z),z.quaternion.set(-b.x,-b.y,b.z,b.w),z.scale.set(v.x,v.y,v.z),z.name=L,z.matrixAutoUpdate=!1,z.updateMatrix(),G>=0&&!F&&!/well|Lancets|Silk|pier|arch|Piston foot|Aqueduct|plinth|cascade|Golden sedge|Balcony|creeper|rug|frieze/i.test(L)&&z.layers.enable(1),c.push(z),(B<0?e:c[B]).add(z),L==="Seal"&&(z.visible=!1),L==="Sun wheel"){let U=new Kt(g,o.flare);U.position.z=1.67,z.add(U)}L==="Key"&&d.push(z),L==="Door leaf"&&h.push(z),(L==="Escapement"||L==="Winch")&&u.push(z),(L.startsWith("Sun dial")||L==="Wind rose")&&y.push(z)}),e.updateMatrixWorld(!0);for(let P of c)if(P.isMesh){let D=P.geometry.boundingSphere.clone().applyMatrix4(P.matrixWorld),A=/Golden sedge|Piston|Rug|Car[t]|Dust|Creepers|frieze|Aura|Suspension|Balcony/i.test(P.name);/^(Seal|Flail|Sweeper|Teeth |Tripwire|Key)$/.test(P.name)||p.push([P,D.center,D.radius,A])}let m=new sn,f=new sn;e.add(m),m.add(f);let S=c.find(P=>P.name==="Seal");for(let P=0;P<4;P++){let D=new sn;D.rotation.y=P*Math.PI/2,(P===0?f:m).add(D);for(let v of[-1,1]){let b=new Kt(S.geometry,S.material);b.layers.enable(1),b.scale.x=(wo-.08)/8,b.position.set(v*wo/2,0,-wo),D.add(b)}}let T=-1,_=-1;function R(P,D,A,v){let{s:b,c:B}=P;if(o.uniforms.clock.value=v,o.uniforms.anchor.value.set(B.anchor.x,B.anchor.y,-B.anchor.z),T!==b.n){if(T>=0&&T<36)for(let L of i.courts[T].steps){let{x:F,y:z,z:U}=i.parts[L.id].p;c[L.id].position.set(F,z,-U),c[L.id].updateMatrix()}T=b.n,_=-1,m.rotation.y=-B.yaw*Kn,f.visible=b.n!==36}if(v-_>.36){for(let[L,F,z,U]of p){let W=(U?A?34:55:A?83:129)+z;L.visible=F.distanceToSquared(D)<W*W}_=v}let G=b.n===36?b.gate:b.cross?(b.elapsed-(b.unlocked??-2))/.62:0;m.visible=G<1,m.position.set(B.anchor.x,B.anchor.y-1.32*Math.min(1,G)**2,-B.anchor.z);for(let[L,F]of u.entries())F.visible&&(F.rotation.z=v*(L%2?.14:-.13),F.updateMatrix());for(let[L,F]of y.entries())F.visible&&(F.rotation.y=v*(F.name==="Wind rose"?1.06:L%2?.46:-.46),F.updateMatrix());d.forEach((L,F)=>L.visible=F<Math.floor((b.n+Number(b.cross))/3)),h.forEach((L,F)=>{L.position.x=(F?1:-1)*(3+5.7*b.gate*b.gate*(3-2*b.gate)),L.updateMatrix()});for(let L=0;L<36;L++){let F=i.courts[L],{x:z,y:U,z:W}=F.anchor;if(L!==b.n&&(z-D.x)**2+(U-D.y)**2+(W+D.z)**2>90**2)continue;let k=L===b.n?b.time:b.elapsed;F.traps.forEach(X=>{let{hidden:Q,yaw:Se,tilt:Me,dy:Re}=P.trap(X,k,L),ye=c[X.id];ye.visible=!Q,ye.rotation.set(0,-(Se||0),Me||0),ye.position.y=X.y+(Re||0),ye.updateMatrix()}),F.steps.forEach((X,Q)=>{if(X.mode<1||X.mode>3)return;let Se=P.step(Q,k,L),Me=c[X.id];if(Me.position.set(Se.x,Se.y,-Se.z),X.mode===3)for(let Re of Me.children)Re.name==="Counterweight"&&(Re.rotation.set(-Math.PI/2,0,0),Re.rotateZ(Se.y*.35),Re.updateMatrix());Me.updateMatrix()})}}return{sync:R,feet:o.uniforms.feet.value,relief:o.uniforms.relief.value}}function bd(n,e,t){let i=new DataView(n),s=0,r=()=>{let A=i.getInt32(s,!0);return s+=4,A},o=()=>{let A=i.getFloat32(s,!0);return s+=4,A};r();let a=r(),l=r(),c=r(),u=[],d={},h=[],p=new sn;for(let A=0;A<a;A++){let v=i.getUint8(s++),b=new TextDecoder().decode(new Uint8Array(n,s,v));s+=v;let B=r(),G=new kr,L=new PM(o(),o(),-o());h.push(L),G.name=b,G.position.copy(L),B>=0&&(G.position.sub(h[B]),u[B].add(G)),u.push(G),d[b]=G}let y=new Float32Array(l*3),g=new Float32Array(l*3),m=new Uint16Array(l*4),f=new Float32Array(l*4);for(let A=0;A<l;A++){y.set([o(),o(),-o()],3*A),g.set([o()**2.2,o()**2.2,o()**2.2],3*A),s+=8,m[4*A]=o(),m[4*A+1]=o();let v=o();f[4*A]=1-v,f[4*A+1]=v,s+=12}let S=new Uint16Array(c);for(let A=0;A<c;A++)S[A]=r();let T=new mn;for(let[A,v,b]of[["position",y,3],["color",g,3],["skinIndex",m,4],["skinWeight",f,4]])T.setAttribute(A,new Zt(v,b));T.setIndex(new Zt(S,1)),T.computeVertexNormals();let _=new Yo(T,new _s({vertexColors:!0,side:Dn,roughness:.73}));_.frustumCulled=!1,_.layers.enable(1);for(let A of u)A.parent||_.add(A);_.updateMatrixWorld(!0),_.bind(new $o(u)),p.add(_),e.add(p);let R=0,P=d.Pelvis.position.y;function D(A,v=0,b=0,B=0){let G=d[A];G&&G.rotation.set(-v*Kn,-b*Kn,B*Kn,"YXZ")}return(A,v,b)=>{p.position.set(A.x,A.y,-A.z),p.rotation.y=-A.dir;let B=Math.min(1,A.speed/6),G=!A.g,L=A.slide,F=A.glide;R+=v*B*12;let z=Qs(R)*B,U=A.dash?52:F?31:L?-11:G?19:B*17;d.Pelvis.position.y=P+(L?-.31:.017*Qs(b*2)-.06*B*Math.abs(z)),D("Spine",U*.7,z*9),D("Chest",U*.3),D("Head",-U*.79+Qs(b)*2),D("Mane",B*13+Qs(b*2)*3),D("Ends",B*8,0,4*Qs(b*2));for(let W of[-1,1]){let k=W>0?"R":"L",X=W*z,Q=L?-68+14*W:G?-22-W*27:X*37-13*B,Se=L?62+W*24:G?54:B*(18+Math.max(0,-W*IM(R))*50);D("Thigh"+k,Q),D("Knee"+k,Se),D("Foot"+k,-Q-Se,7*W),D("Arm"+k,5-43*X,-8*W,(F?69:G?36:10)*W),D("Elbow"+k,-11-37*B);let Me=Qs(b*(G?6:2))*(G?11:4);D("Wing"+k,-U*.7,W*(8+B*15-Me*.6),W*(Me+(F?t?33:16:0))),D("Pinion"+k,5,W*Me,W*Me*.8),D("Skirt"+k,Math.min(0,Q*.62))}for(let W=0;W<8;W++)D("Tail"+W,B*(W<3?10:2),4*Qs(b*2-W*.6));return p}}var da=new he;function Qn(n,e,t,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;da.copy(e),da[i]=0,da.normalize();let c=.5*o/(o+a),u=1-da.angleTo(n)/l;return Math.sign(da[t])===1?u*c:a/(o+a)+c+c*(1-u)}var Gl=class n extends Mi{constructor(e=1,t=1,i=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,i/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new he,c=new he,u=new he(e,t,i).divideScalar(2).subScalar(r),d=this.attributes.position.array,h=this.attributes.normal.array,p=this.attributes.uv.array,y=d.length/6,g=new he,m=.5/o;for(let f=0,S=0;f<d.length;f+=3,S+=2)switch(l.fromArray(d,f),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),d[f+0]=u.x*Math.sign(l.x)+c.x*r,d[f+1]=u.y*Math.sign(l.y)+c.y*r,d[f+2]=u.z*Math.sign(l.z)+c.z*r,h[f+0]=c.x,h[f+1]=c.y,h[f+2]=c.z,Math.floor(f/y)){case 0:g.set(1,0,0),p[S+0]=Qn(g,c,"z","y",r,i),p[S+1]=1-Qn(g,c,"y","z",r,t);break;case 1:g.set(-1,0,0),p[S+0]=1-Qn(g,c,"z","y",r,i),p[S+1]=1-Qn(g,c,"y","z",r,t);break;case 2:g.set(0,1,0),p[S+0]=1-Qn(g,c,"x","z",r,e),p[S+1]=Qn(g,c,"z","x",r,i);break;case 3:g.set(0,-1,0),p[S+0]=1-Qn(g,c,"x","z",r,e),p[S+1]=1-Qn(g,c,"z","x",r,i);break;case 4:g.set(0,0,1),p[S+0]=1-Qn(g,c,"x","y",r,e),p[S+1]=1-Qn(g,c,"y","x",r,t);break;case 5:g.set(0,0,-1),p[S+0]=Qn(g,c,"x","y",r,e),p[S+1]=1-Qn(g,c,"y","x",r,t);break}}static fromJSON(e){return new n(e.width,e.height,e.depth,e.segments,e.radius)}};var{sin:jt,cos:Wn,PI:er}=Math,tg=n=>(n=$n(n,0,1),n*n*(3-2*n)),fa=n=>new St(n).convertLinearToSRGB();function DM(n){let e={relief:{value:n},tint:{value:new St},clock:{value:0},pulse:{value:0},power:{value:0},guide:{value:0},focus:{value:0},charge:{value:0}};return new rn({uniforms:e,transparent:!0,depthWrite:!1,vertexShader:`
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
  `})}function LM(){let n=document.createElement("canvas");n.width=n.height=128;let e=n.getContext("2d"),t=e.createRadialGradient(64,64,0,64,64,64);for(let[i,s]of[[0,1],[.12,.64],[.35,.26],[.66,.065],[1,0]])t.addColorStop(i,"rgba(255,255,255,"+s+")");return e.fillStyle=t,e.fillRect(0,0,128,128),new Ws(n)}function ng(n,e,t){let i=new di,s=LM(),r=[],o=new Map,a=new Map,l=[],c=[],u=0;function d(){o.clear(),r.forEach(F=>F.initial=!0),l.length=0,f.length=0,c.length=0}function h(F,z,U){a.has(z)||a.set(z,new xs({map:s,color:z,blending:Qi,opacity:.72,depthWrite:!1}));let W=new Gs(a.get(z));W.scale.set(U/F.scale.x,U/F.scale.y,1),F.add(W)}function p(F,z,U){let W=F.position.y,k=F.position.x*.67+F.position.z;h(F,z,U),l.push(X=>{F.rotation.y=X*1.45+k,F.position.y=W+.155*jt(X*2.4+k),F.rotation.z=.115*Wn(X*1.8+k)})}function y(F,z,U=.34,W=0){let k=z.position.clone(),X=z.rotation.y,Q=o.get(F);Q||(Q={at:k.clone(),yaw:X},o.set(F,Q));let Se=Q.at.clone(),Me=u,Re=Q.yaw,ye=Math.atan2(jt(X-Re),Wn(X-Re));Se.distanceToSquared(k)<1e-5&&Math.abs(ye)<.001||l.push(Be=>{let de=tg((Be-Me)/U);Q.at.lerpVectors(Se,k,de),Q.at.y+=jt(de*er)*W,z.position.copy(Q.at),Q.yaw=Re+ye*de,z.rotation.y=Q.yaw})}function g(F,z,U,W,k,X,Q,Se){let Me=r[z];if(!Me){let J=new Kt(i,DM(t));J.rotation.x=-er/2,J.renderOrder=2,Me=r[z]={face:J,initial:!0}}let{face:Re}=Me,ye=Re.material.uniforms;Re.position.set(U,.17,-W),Re.scale.setScalar(k*2.8),e.add(Re);let Be=fa(X),de=Number(Q);if(Me.initial||Me.hex!==X||Me.power!==de){let J=Se.tap!=null&&Se.tap!==z?.096:0;Me.start=Me.initial?-10:u+J,Me.from=ye.tint.value.clone(),Me.before=ye.power.value,Me.initial=!1,Me.hex=X,Me.power=de}l.push((J,we,Le)=>{let q=J-Me.start,se=tg(q/.32),ge=we.s.b,x=ge?.tap===z?we.s.time-ge.when:10,te=jt(er*$n(q/.46,0,1)),be=jt(er*$n(x/.39,0,1)),V=.091*Math.max(te*.7,be);F.position.y=.091-V,Re.position.y=.17-V,ye.tint.value.lerpColors(Me.from,Be,se),ye.power.value=Me.before+(de-Me.before)*se,ye.clock.value=J+z*.391,ye.pulse.value=Math.max(te,be),ye.guide.value=+(we.highlight===z),ye.focus.value=Number(Le.includes(z)),ye.charge.value=ge&&we.d.kind===0&&Q?ge.hold/1.2:0})}let m=620,f=[],S=new mn,T=new Float32Array(m*3),_=new Float32Array(m*3),R=new Float32Array(m);for(let[F,z,U]of[["position",T,3],["hue",_,3],["diameter",R,1]])S.setAttribute(F,new Zt(z,U).setUsage(Qh));let P=new Ko(S,new rn({transparent:!0,depthWrite:!1,blending:Qi,vertexShader:`
    attribute vec3 hue;attribute float diameter;varying vec3 col;
    void main(){
     vec4 p=modelViewMatrix*vec4(position,1.);
     gl_Position=projectionMatrix*p;
     col=hue*smoothstep(.45,2.,-p.z);
     gl_PointSize=clamp(diameter*projectionMatrix[1][1]*275./gl_Position.w,1.4,30.);
    }`,fragmentShader:`
    varying vec3 col;
    void main(){float a=max(0.,1.-length(gl_PointCoord*2.-1.));gl_FragColor=vec4(col*(.65*a*a+1.8*pow(a,6.)),1.);}
   `}));P.frustumCulled=!1,P.renderOrder=6,n.add(P);let D=0;function A(F,z,U,W,k,X){if(D===m)return;let Q=D*3;T[Q]=F,T[Q+1]=z,T[Q+2]=-U,_[Q]=W.r*k,_[Q+1]=W.g*k,_[Q+2]=W.b*k,R[D++]=X}function v(F,z,U,W,k=1){f.length>7&&f.shift(),f.push({x:F,y:z,z:U,color:fa(W),scale:k,when:u})}let b=fa(16761717),B=fa(5498623),G=fa(16725855);function L(F,z){D=0;let{s:U,c:W}=z;U.ps.forEach((k,X)=>{if(c[X]===!1&&k.g&&!(k.back>0)&&v(k.x,k.y+.13,k.z,15123606,.48),c[X]=k.g,k.dash||k.slide||k.glide){let Q=k.dash?2.74:1.39,Se=k.glide?1.03:.32;for(let Me=0;Me<26;Me++){let Re=(F*3.6+.491*Me)%1,ye=(Me%2?-1:1)*(Se+.16*jt(21*Me));A(k.x+ye*Wn(k.dir)-Q*Re*jt(k.dir),k.y+(k.glide?1.42:.21)+.23*Re,k.z-ye*jt(k.dir)-Q*Re*Wn(k.dir),X?B:G,1-Re,.125)}}});for(let k=0;k<140;k++){let X=k*12.431;A(13*jt(X)+.3*Wn(F*.78+X),5+5*jt(k*8.812+F*.085),11*Wn(k*6.58)+jt(F*.44+X),b,.34+.24*jt(F*1.5+k),.12)}for(let k=f.length-1;k>=0;k--){let{x:X,y:Q,z:Se,color:Me,scale:Re,when:ye}=f[k],Be=(F-ye)/(.65+.135*Re);if(Be>1){f.splice(k,1);continue}let de=(1-(1-Be)**3)*Re;for(let J=0;J<46;J++){let we=J*2.4,Le=de*(1.28+.64*jt(J*9.84)),q=Be*(1-Be)*Re*(3.9+3*jt(2.19*J));A(X+Le*jt(we),Q+q,Se+Le*Wn(we),J%4?Me:b,1.85*(1-Be),.23+.036*Re)}for(let J=0;J<68;J++){let we=J*2*er/68,Le=de*2.1;A(X+Le*jt(we),Q+.07,Se+Le*Wn(we),Me,1.41*(1-Be),.19*Re)}}if(U.n<36){W.steps.forEach((k,X)=>{if(k.mode===1&&U.drop[X]!=null){let Re=U.time-U.drop[X];if(Re<1.15){let{x:ye,y:Be,z:de}=z.step(X);for(let J=0;J<24;J++)A(ye+(J%2?1:-1)*k.w*.49,Be+.13,de+((J>>1)/11-.5)*k.d,G,1.05+.71*jt(Re*21),.29)}}if(k.mode!==4&&k.mode!==5)return;let{x:Q,y:Se,z:Me}=z.step(X);for(let Re=0;Re<76;Re++){let ye=(F*.53+Re*.6823)%1,Be=Re*24.77+ye*3.8;k.mode===4?A(Q+1.72*Wn(Be),Se+.2+6*ye,Me+1.72*jt(Be),B,1.2*jt(ye*er),.28):A(Q+3.5*Wn(Re*73),Se+.23+(.5-ye)*(U.n%12===3?6:4),Me+(ye-.5)*(U.n%12===3?30:17),b,jt(ye*er),.19)}});for(let k of W.traps){let{x:X,y:Q,z:Se,name:Me}=k,Re=z.trap(k);if(Me==="Flail")for(let ye=0;ye<22;ye++){let Be=z.trap(k,U.time-.014*ye).tilt;A(X+8.45*jt(Be),Q-8.45*Wn(Be)+.31*jt(2*ye),Se+.47*Wn(3*ye),b,1-ye/22,.33)}if(Me==="Sweeper"||Me==="Tripwire"&&!Re.hidden)for(let ye=0;ye<15;ye++){let Be=7.7*((F*.83+ye*.064)%1-.5);A(X+Be*Wn(Re.yaw||0),Q+.09,Se-Be*jt(Re.yaw||0),G,1.1,.27)}}}S.setDrawRange(0,D);for(let k of Object.values(S.attributes))k.needsUpdate=!0}return{plate:g,glowAt:h,hover:p,track:y,burst:v,motions:l,reset:d,begin(F){u=F},frame(F,z){for(let U of l)U(u,F,z);L(u,F)}}}function ig(n,e){let t=new Nn(1,1,{colorSpace:vn,minFilter:Zn,generateMipmaps:!0,depthTexture:new Ji(1,1,jn)}),i={sceneColor:{value:t.texture},sceneDepth:{value:t.depthTexture},pixel:{value:new xt},clip:{value:new xt},overhead:{value:!1},full:{value:!0}},s=new Hs,r=new Vs,o=new rn({uniforms:i,depthWrite:!1,depthTest:!1,vertexShader:`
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
    }`}),a=new Kt(new di(2,2),o);return a.frustumCulled=!1,s.add(a),(l,c,u,d,h,p,y)=>{let g=n.getPixelRatio();t.setSize(Math.max(1,Math.round(h*g)),Math.max(1,Math.round(p*g))),i.pixel.value.set(1/t.width,1/t.height),i.clip.value.set(c.near,c.far),i.overhead.value=!!c.isOrthographicCamera,i.full.value=!e&&y>.73,n.setRenderTarget(t),n.render(l,c),n.setRenderTarget(null),n.setViewport(u,d,h,p),n.setScissor(u,d,h,p),n.render(s,r)}}var UM=he,pa=Math.PI,{sin:Wl,cos:Sd}=Math,tr=16720220,nr=2023423,on=5177290,Qt=16761948,ql=3024700;function sg(n,e,t){let i=new Vl({canvas:n,antialias:!1,alpha:!1,powerPreference:"high-performance"});i.setScissorTest(!0);let s=new Hs;s.background=new St(6312041),s.fog=new qo(8804980,.009);let r=new Hr(16767144,2.55),o=new Hr(16768941,1.05);s.add(new na(14738431,11498643,1.4),r,o);let a=matchMedia("(pointer:coarse)").matches,l=Zm(i,s,a),c=ig(i,a),u=eg(e,s,l),d=new sn,h=new sn;s.add(d),d.add(h);let p=ng(d,h,u.relief),y=new jo(1,0),g=new Gl(1,1,1,2,.057),m=[bd(e.red,d,0),bd(e.blue,d,1)],f=[0,1].map(()=>({chase:new Sn(54,1,.06,260),plan:new Zi(-11,11,11,-11,.05,26)})),S=new Zo(1,1,.14,48),T=new Mi,_=new Qo(1,.044,5,40),R={},P=[],D=[],A={};function v(Re,ye,Be,de,J,we,Le=we,q=we,se=!0){let ge=ye+"_"+se,x=R[ge]??=se?new zs({color:ye}):new _s({color:ye,roughness:.91,metalness:.24,roughnessMap:u.relief,bumpMap:u.relief,bumpScale:.055}),te=new Kt(Re,x);return te.position.set(Be,de,-J),te.scale.set(we,Le,q),h.add(te),se||te.layers.enable(1),te}function b(Re,ye,Be,de,J){let we=v(_,Re,ye,Be,de,J);return we.rotation.x=pa/2,we}function B(Re,ye,Be,de,J,we){let Le="gem"+Re,q=R[Le]??=new _s({color:Re,emissive:Re,emissiveIntensity:.47,metalness:.28,roughness:.2,flatShading:!0}),se=new Kt(y,q);return h.add(se),se.position.set(ye,Be,-de),se.scale.set(J,we,J),p.hover(se,Re,J*6.4),se}function G(Re,ye,Be,de,J,we,Le){let q=new sn;if(q.position.set(Re,ye,-Be),q.rotation.y=-de,q.add(v(T,we,0,0,J/2,.118,.098,J),v(T,16775135,0,.049,J/2,.048,.035,J)),h.add(q),Le&&p.motions.push((se,{s:ge})=>q.scale.z=Math.max(.02,Math.min(1,.04+(ge.time-Le)*3.4))),ye>1){let se=v(y,16775641,0,0,0,.086,.086,.29);q.add(se),p.glowAt(se,Qt,1.85),p.motions.push(ge=>se.position.z=-J*(ge*.73%1))}return q}function L(Re,ye,Be,de,J=16773075){if(!Re)return;let we=Re+"-"+J;if(!A[we]){let q=document.createElement("canvas");q.width=256,q.height=96;let se=q.getContext("2d"),ge=Re.length>2?245:111;se.fillStyle="rgba(20,15,33,.93)",se.strokeStyle="#"+J.toString(16).padStart(6,"0"),se.lineWidth=4,se.beginPath(),se.roundRect(128-ge/2,6,ge,82,14),se.fill(),se.stroke(),se.fillStyle=se.strokeStyle,se.font="bold 54px system-ui",se.textAlign="center",se.textBaseline="middle",se.fillText(Re,128,50,218);let x=new Ws(q);x.colorSpace=vn,A[we]=new xs({map:x,depthTest:!1,depthWrite:!1,transparent:!0})}let Le=new Gs(A[we]);return Le.renderOrder=40,Le.position.set(ye,Be,-de),Le.scale.set(2.12,.8,1),h.add(Le),P.push(Le),Le}function F(Re,ye,Be,de){let J=new sn;for(let we of[0,1,-1]){let Le=v(T,16772530,we*.15,.24,we?.84:.54,.12,.1,we?.48:1.05);Le.rotation.y=-we*.7,J.add(Le)}J.rotation.y=-de*Kn,J.position.set(Re,0,-ye),t.d.kind===6?(D[Be]=J,J.scale.setScalar(1.48)):p.track("pointer"+Be,J),h.add(J)}function z(Re){let{s:ye,c:Be,d:de}=t,J=ye.b||ye.finish;if(h.clear(),D.length=0,P.length=0,p.motions.length=0,ye.n===36){ye.gate||(L("P1",-3,1.1,2,tr),L("P2",3,1.1,2,nr));return}if(ye.cross&&!ye.finish){b(on,0,Be.rise+.08,48,2.6),B(on,0,Be.rise+2.55,48,.72,1.46),L("NEXT",0,Be.rise+4.5,48,on);return}let{kind:we,goal:Le,nodes:q}=de,se=J.v;if(ye.finish)p.burst(0,.3,0,on,3.7);else if(J.tap!=null&&ye.time-J.when<.14){let ge=Ja(J,de,J.tap);p.burst(ge.x,.27,ge.z,ye.notice>0?tr:we===4?on:Qt)}if(we===1&&!ye.finish){let ge=q[Eo(J,de)];ge&&p.burst(ge.x,.28,ge.z,Qt,.84)}if(we===5){for(let ge of de.docks){let{x,z:te}=Ao(ge);b(on,x,.09,te,.85)}for(let ge of de.walls){let{x,z:te}=Ao(ge);v(T,ql,x,.28,te,1.65,.56,1.65,!1),v(T,tr,x,.58,te,1.48,.03,.11)}for(let ge=0;ge<=7;ge++){let x=(ge-3.5)*1.83;v(T,Qt,x,.052,0,.027,.014,12.81),v(T,Qt,0,.052,x,12.81,.014,.027)}}q.forEach((ge,x)=>{let{x:te,z:be}=Ja(J,de,x),V=we===6?2:we===0||we===9?1.54:we===3?.99:1.16,K=9462341,ae="",ce=1.23,Oe=16773075;switch(we){case 0:{let Ue=ye.finish?-1:Qu(ye).indexOf(x);Ue>=0&&(K=Oe=Ue?nr:tr,ae="P"+(Ue+1),ce=2.38,B(K,te,1.2,be,.38,.65));break}case 1:ae=""+(x+1),x===Eo(J,de)&&(K=Qt,ce=2.4,B(Qt,te,1.11,be,.55,.86));break;case 2:{let Ue=eh(J,de);if(K=x<Ue?on:x===Ue?Qt:11503451,ae=x===q.length-1?"STAR":String(x+1),ce=2.15,v(S,ql,te,.51,be,.31,6,.31,!1),B(x<=Ue?Qt:nr,te,1.28,be,.34,.52),x<q.length-1&&(F(te,be,x,se[x]*90),x<=Ue)){let N=q[x+1],M=x===Ue?3:Math.hypot(te-N.x,be-N.z),j=se[x]*pa/2,H=G(te,1.28,be,j,M,Qt,J.tap===x?J.when:0);p.track("ray"+x,H)}break}case 3:{ae=String(Le[x]),K=se[x]?on:x<de.cols?tr:nr;let Ue=se[x]?.1:.44;p.track("weight"+x,v(S,K,te,Ue,be,.49,3.6,.49,!1)),p.track("collar"+x,b(Qt,te,Ue+.24,be,.49));break}case 4:if(K=se[x]?8806988:on,t.highlight===x&&!ye.finish){let Ue=B(16756778,te,1.91,be,.32,.53);Ue.renderOrder=8,ae="USE",ce=2.85,Oe=Qt}break;case 5:{let Ue=new sn;h.add(Ue),Ue.position.set(te,0,-be),Ue.add(v(g,2657672,0,.7,0,1.48,1.4,1.48,!1));for(let M of[.1,1.36])Ue.add(v(g,16499304,0,M,0,1.55,.16,1.55,!1));for(let M of[-.7,.7])for(let j of[-.7,.7])Ue.add(v(g,13205833,M,.71,j,.15,1.23,.15,!1));for(let M=0;M<4;M++){let j=new sn;j.rotation.y=M*pa/2;let H=v(_,14853720,0,.735,-.749,.44,.44,.75,!1),ie=v(g,14853720,0,.735,-.77,.4,.4,.144,!1);ie.rotation.z=pa/4,j.add(H,ie,v(y,Qt,0,.735,-.84,.089,.145,.069)),Ue.add(j)}Ue.add(v(S,ql,0,1.455,0,.62,.34,.62,!1),b(Qt,0,1.484,0,.6));let N=v(g,on,0,1.485,0,.44,.031,.44);N.rotation.y=pa/4,Ue.add(N),p.track("crate"+x,Ue,.32,.048);return}case 6:K=J.last===x?on:x?nr:tr,ae=ye.finish?"":J.last===x?"LOCK":To(ye,x)?"NOW":x?"P2":"P1";for(let Ue=-6;Ue<=6;Ue++){let N=Ue*(37-t.tier*5)*Kn/6;v(T,on,te+1.65*Wl(N),.19,be+1.65*Sd(N),.2,.05,.42).rotation.y=-N}ye.finish||F(te,be,x,Mo(ye,x));break;case 7:K=se[x]?on:J.last===x||J.prev===x?Qt:9659200,ae=K===9659200?"?":String.fromCharCode(Le[x]+65);break;case 8:K=se[x]?Qt:on,ae="NESW"[se[x]],F(te,be,x,se[x]*90);break;case 9:K=J.last===x?on:x===2?Qt:8937795,v(S,Qt,te,.92,be,.11,13,.11),J.towers[x].forEach((Ue,N)=>{let M=.3+.234*Ue,j=J.last===x&&N===J.towers[x].length-1?2.29:.3+N*.285,H=v(S,Ue%2?13729853:1677978,te,j,be,M,1.75,M,!1);p.track("wheel"+Ue,H,.55,j<2?1.24:0),p.track("rim"+Ue,b(Qt,te,j+.12,be,M*.95),.55,j<2?1.24:0)}),ce=2.73,ae=J.last===x?"LIFT":x===2?"END":"";break;case 10:if(K=J.last===x?Qt:se[x]?on:x===Le[0]?nr:x===Le[1]?Qt:9724740,se[x]>1){let Ue=q[se.indexOf(se[x]-1)],N=te-Ue.x,M=be-Ue.z;G(Ue.x,.14,Ue.z,Math.atan2(N,M),Math.hypot(N,M),on,J.tap===x?J.when:0)}ae=x===Le[0]?"START":x===Le[1]?"END":se[x]?String(se[x]):"";break;case 11:ae=x===de.count?"TEST":String(se[x]),K=x===de.count?on:Qt}ye.finish&&(K=on);let Ie=K===on||K===tr||K===nr||K===Qt;if(p.plate(v(S,ql,te,.091,be,V,1,V,!1),x,te,be,V,K,Ie,J),ae&&!ye.finish){let Ue=L(ae,te,ce,be,Oe);[7,11].includes(we)&&(J.last===x||J.tap===x)&&p.motions.push(N=>Ue.scale.x=2.12*Math.min(1,.08+(N-Re)*5))}})}let U="",W="",k=0,X=0,Q=1,Se=-1;function Me(Re,ye,Be,de,J){let{s:we,c:Le,d:q}=t,se=we.b,ge=Be==="local",x=Be==="menu",te=Be==="join"?1:0,be=n.clientWidth,V=n.clientHeight,K=be+"/"+V+"/"+Q;if(!be||!V)return;W!==K&&(W=K,i.setPixelRatio(Math.min(devicePixelRatio,Math.sqrt((J?72e4:145e4)/(be*V)))*Q),i.setSize(be,V,!1)),!x&&++X>50&&(k&&ye-k>2.45&&Q>.69&&(Q-=.16),X=0,k=ye),d.position.set(Le.anchor.x,Le.anchor.y,-Le.anchor.z),d.rotation.y=-Le.yaw*Kn,d.updateMatrixWorld(),Se!==we.n&&(p.reset(),Se=we.n),p.begin(ye);let ae=se?we.ps.map(M=>Ro(M,q,se)):[],ce=[we.n,we.cross,!!we.finish,!!we.gate,se?.rev,se?.last,se?.prev,se?.progress,t.highlight,q?.kind===1&&se?Eo(se,q):"",q?.kind===6&&se?[To(we,0),To(we,1)]:""].join("/");ce!==U&&(U=ce,z(ye)),h.position.y=we.finish?-3.6*Math.max(0,(we.elapsed-we.unlocked-.63)/.52)**2:0,p.frame(t,ae),P.forEach(M=>M.visible=!x),D.forEach((M,j)=>M.rotation.y=-Mo(we,j)*Kn),m.forEach((M,j)=>M(we.ps[j],Re,ye).getWorldPosition(u.feet[j]));let Oe=ge?u.feet[0].clone().lerp(u.feet[1],.5):u.feet[te];u.sync(t,Oe,J,ye),s.updateMatrixWorld(),l.render(Oe,d,ye),r.position.copy(l.uniforms.sunDir.value),o.position.set(-.5,.3,1).applyQuaternion(d.quaternion);let Ie=ge&&be<V,Ue=be/(ge&&!Ie?2:1),N=V/(Ie?2:1);for(let M=0;M<(ge?2:1);M++){let Y=function(le,ve,Ee){return new UM(le,ve,-Ee).applyMatrix4(d.matrixWorld)},j=ge?M:te,H=we.ps[j],ie=de[j],ne=Ue/N,I=f[j].chase;if(x)I.aspect=ne,I.fov=56,I.position.copy(Y(9+Wl(ye*.14)*1.6,7.9,-13.3)),I.lookAt(Y(ne>1?-15:-1,0,8));else if(ie.top&&(se||we.finish)){I=f[j].plan;let le=Math.max(10.5,9.9/ne);I.left=-le*ne,I.right=-I.left,I.top=le,I.bottom=-le,I.position.copy(Y(0,10.4,-3.5)),I.lookAt(Y(0,0,0))}else{let le=6.25*Math.max(1,Math.min(1.55,.82/ne)),ve=ie.pitch,Ee=ie.yaw;I.fov=57+(H.dash?8:0),I.aspect=ne;let Pe=le*Sd(ve);I.position.copy(Y(H.x-Wl(Ee)*Pe,H.y+1.06+le*Wl(ve),H.z-Sd(Ee)*Pe)),I.lookAt(Y(H.x,H.y+1.06,H.z))}I.updateProjectionMatrix();let ee=Ie?0:M*Ue,fe=Ie?(1-M)*N:0;c(s,I,ee,fe,Ue,N,Q)}}return{draw:Me,invalidate:()=>{U="",p.reset()}}}var Xe=n=>document.getElementById(n),Fn=[{},{}];function ns(n){Object.assign(Fn[n],{yaw:0,pitch:.36,top:!1})}var Xl=[Xe("red"),Xe("blue")],rg=()=>!!(navigator.userAgentData?.mobile||/Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent)||matchMedia("(pointer:coarse)").matches||navigator.maxTouchPoints>1&&/Macintosh/.test(navigator.userAgent));function og(n,e,t,i){let s=new Map,r=[{},{}],o=[{},{}],a=new Map;ns(0),ns(1);let l=()=>n()==="join"?1:0,c=(g,m,f)=>{Fn[g].top||(Fn[g].yaw+=m,Fn[g].pitch=$n(Fn[g].pitch+f,.04,1.18))};function u(g,m){if(m==="top"){let f=!Fn[g].top;ns(g),Fn[g].top=f}else m==="center"?ns(g):o[g][m]=!0}function d(){s.clear(),a.clear();for(let g=0;g<2;g++)r[g]={},o[g]={};document.querySelectorAll(".pad button").forEach(g=>g.classList.remove("on")),document.querySelectorAll(".stick span").forEach(g=>g.style.transform="")}function h(g){let m=Xl[g];m.innerHTML='<div class="keys"></div><div class="pad"><div class="stick" aria-label="Move"><span></span></div><button class="jump" data-a="j">Jump</button><button class="dash" data-a="d">Dash</button><button class="use" data-a="u">Use</button><button class="view" data-a="top">View</button><button class="recall" data-a="q">Back</button></div>';let f=m.querySelector(".pad"),S=f.querySelector(".stick");function T(_){let R=a.get(_.pointerId);if(R)if(R.stick){let P=S.getBoundingClientRect(),D=_.clientX-P.left-P.width/2,A=P.top+P.height/2-_.clientY,v=Math.max(P.width*.32,Math.hypot(D,A));D/=v,A/=v,r[g].x=D,r[g].z=A,S.firstChild.style.transform="translate("+D*83+"%,"+-A*83+"%)"}else R.a||(c(g,(_.clientX-R.x)*.006,(_.clientY-R.y)*.005),R.x=_.clientX,R.y=_.clientY)}f.onpointerdown=_=>{if(!e())return;_.preventDefault(),f.setPointerCapture(_.pointerId);let R=_.target.closest("button"),P=R?.dataset.a;a.set(_.pointerId,{a:P,b:R,x:_.clientX,y:_.clientY,stick:_.target===S}),P&&(R.classList.add("on"),u(g,P),P==="j"&&(r[g].h=!0)),T(_)},f.onpointermove=T,f.onpointerup=f.onpointercancel=f.onlostpointercapture=_=>{let R=a.get(_.pointerId);R&&(R.stick&&(r[g].x=r[g].z=0,S.firstChild.style.transform=""),R.a==="j"&&(r[g].h=!1),R.b?.classList.remove("on"),a.delete(_.pointerId))}}h(0),h(1);let p={jump:"j",dash:"d",use:"u",recall:"q",view:"top",center:"center"};window.addEventListener("keydown",g=>{if(!e())return;let m=g.code;if(m==="Escape"||m==="KeyP"){g.repeat||t();return}let f=i.lookup(m);if(!f||g.metaKey||g.altKey&&m==="Tab"||(g.preventDefault(),s.has(m)||g.repeat))return;let S=n()==="local"?f.k:l();s.set(m,{slot:S,id:f.id}),p[f.id]&&u(S,p[f.id])}),window.addEventListener("keyup",g=>s.delete(g.code)),window.addEventListener("blur",d),document.addEventListener("visibilitychange",d),Xe("world").onpointerdown=g=>{e()&&g.pointerType==="mouse"&&Xe("world").requestPointerLock?.()?.catch(()=>{})},window.addEventListener("mousemove",g=>{e()&&(document.pointerLockElement||g.buttons===1&&g.target===Xe("world"))&&c(l(),g.movementX*.0027,g.movementY*.0027)});function y(g,m){let f={};for(let{slot:B,id:G}of s.values())B===g&&(f[G]=1);let S=(B,G)=>(f[B]||0)-(f[G]||0);c(g,S("lookRight","lookLeft")*m*2,S("lookDown","lookUp")*m*1.7);let T=r[g],_=(T.x||0)+S("right","left"),R=(T.z||0)+S("forward","back"),P=Math.max(1,Math.hypot(_,R)),{yaw:D}=Fn[g],A=Math.cos(D)/P,v=Math.sin(D)/P,b={x:A*_+v*R,z:A*R-v*_,walk:!!f.walk,h:!!(f.jump||T.h),...o[g]};return o[g]={},b}return{read:y,clear:d}}var ir=[["forward","Move forward","KeyW","ArrowUp"],["back","Move back","KeyS","ArrowDown"],["left","Move left","KeyA","ArrowLeft"],["right","Move right","KeyD","ArrowRight"],["jump","Jump / glide","Space","Numpad1"],["dash","Dash","ControlLeft","ControlRight"],["use","Use","KeyE","Enter"],["view","Puzzle view","Tab","Numpad9"],["recall","Recall","KeyQ","Numpad7"],["walk","Slow walk","KeyF","Numpad0"],["center","Recenter camera","KeyR","Numpad5"],["lookLeft","Look left","","Numpad4"],["lookRight","Look right","","Numpad6"],["lookUp","Look up","","Numpad8"],["lookDown","Look down","","Numpad2"]],ag={Space:"Space",Tab:"Tab",Enter:"Enter",ControlLeft:"L Ctrl",ControlRight:"R Ctrl",ShiftLeft:"L Shift",ShiftRight:"R Shift",AltLeft:"L Alt",AltRight:"R Alt",ArrowUp:"\u2191",ArrowDown:"\u2193",ArrowLeft:"\u2190",ArrowRight:"\u2192",PageUp:"Pg Up",PageDown:"Pg Down",Home:"Home",End:"End",Insert:"Insert",Delete:"Delete",NumpadEnter:"Num \u21B5",NumpadAdd:"Num +",NumpadSubtract:"Num \u2212",NumpadMultiply:"Num \xD7",NumpadDivide:"Num /",NumpadDecimal:"Num .",Backquote:"`",Minus:"\u2212",Equal:"=",BracketLeft:"[",BracketRight:"]",Backslash:"\\",Semicolon:";",Quote:"'",Comma:",",Period:".",Slash:"/"};function ma(n){return/^Key[A-Z]$/.test(n)?n.slice(3):/^Digit[0-9]$/.test(n)?n.slice(5):/^Numpad[0-9]$/.test(n)?"Num "+n.slice(6):Object.hasOwn(ag,n)?ag[n]:""}var $l=(n,e)=>n===0&&e.startsWith("look"),cg=n=>typeof n=="string"&&!!ma(n)&&n!=="KeyP"&&n!=="KeyH",Yl=()=>[0,1].map(n=>Object.fromEntries(ir.map(e=>[e[0],e[n+2]]))),lg="meridian-keyboard-v1";function NM(n){let e=Yl(),t=new Set;try{let i=JSON.parse(n.getItem(lg));for(let s=0;s<2;s++)for(let[r]of ir){let o=i[s][r];if(!(o===""&&$l(s,r))){if(!cg(o)||t.has(o))return Yl();e[s][r]=o,t.add(o)}}}catch{return Yl()}return e}function ug(n){let e=NM(n),t,i;function s(){i=new Map;for(let a=0;a<2;a++)for(let[l,c]of ir){let u=e[a][l];u&&i.set(u,{k:a,id:l,title:c})}for(let[a,l,c]of[["jump","Numpad1","AltRight"],["use","Enter","NumpadEnter"]])if(e[1][a]===l&&!i.has(c)){let u=i.get(l);u.alt=c,i.set(c,u)}}s();function r(a,l){t=e,e=a,s();try{n.setItem(lg,JSON.stringify(e))}catch{return"Applied for this session. Browser storage is unavailable."}return l}function o(a,l,c){if(c==="Backspace"&&$l(a,l))c="";else if(!cg(c))return"Choose another key. P opens the menu, H gives hints and Esc cancels.";let d=e.map(g=>({...g})),h=e[a][l];if(c===h)return"No change.";let p=i.get(c),y="Saved on this device.";if(p&&p.alt!==c){let g="P"+(p.k+1)+" "+p.title.toLowerCase();if(!h)return ma(c)+" is assigned to "+g+". Choose a free key.";d[p.k][p.id]=h,y="Swapped keys. "+g+" now uses "+ma(h)+"."}return d[a][l]=c,r(d,y)}return{assign:o,lookup:a=>i.get(a),label(a,l,c=!1){let u=e[a][l],d=i.get(u)?.alt;return u?ma(u)+(c&&d?" / "+ma(d):""):"Mouse"},changed:(a,l)=>e[a][l]!==ir.find(c=>c[0]===l)[a+2],reset:()=>r(Yl(),"Default controls restored for both players."),canUndo:()=>!!t,undo(){if(!t)return"";let a=r(t,"Last change undone.");return t=null,a}}}var hg=n=>n===0?"P1 Red":"P2 Blue",FM="Select a key and press its replacement. Assigned keys swap. Changes save automatically.";function dg({keys:n,pc:e,clear:t,jump:i,resume:s}){let r=Xe("settings"),o=Xe("puzzleSelect"),a=Xe("keyNote"),l=r.querySelector(".bindingList"),c=[],u=null;function d(p=FM){for(let y of c){let{button:g,k:m,id:f,title:S}=y;g.textContent=u===y?"Press a key\u2026":n.label(m,f,!0),g.setAttribute("aria-pressed",u===y),g.setAttribute("aria-label",hg(m)+" "+S+", "+g.textContent),g.classList.toggle("changed",n.changed(m,f))}Xe("undoKeys").hidden=!e||!n.canUndo(),a.textContent=e?p:"Choose a puzzle to play together on this device."}function h(p){u=null,d(p)}if(e){let g=function(){p.hidden=l.scrollHeight<=l.clientHeight,p.textContent=y()?"Movement keys \u2191":"Camera keys \u2193"};for(let[m,f]of ir){let S=Xe("bindings").insertRow(),T=document.createElement("th");T.scope="row",T.textContent=f,S.append(T);for(let _ of[0,1]){let R=document.createElement("button"),P={button:R,k:_,id:m,title:f};R.dataset.player=_+1,R.dataset.action=m,R.onclick=()=>{if(u===P){h();return}u=P,d(hg(_)+" \xB7 "+f+". Press a key or Esc to cancel."+($l(_,m)?" Backspace restores mouse only.":""))},R.onblur=()=>{u===P&&h()},S.insertCell().append(R),c.push(P)}}r.addEventListener("keydown",m=>{if(!u||(m.preventDefault(),m.stopPropagation(),m.repeat))return;if(m.code==="Escape"){h();return}let{k:f,id:S}=u;h(n.assign(f,S,m.code))});let p=Xe("moreKeys"),y=()=>l.scrollTop+l.clientHeight>=l.scrollHeight-1;p.onclick=()=>{l.scrollTop=y()?0:l.scrollHeight},l.onscroll=g,new ResizeObserver(g).observe(l),Xe("resetKeys").onclick=()=>h(n.reset()),Xe("undoKeys").onclick=()=>h(n.undo())}return r.addEventListener("close",()=>{u=null,t()}),Xe("closeSettings").onclick=Xe("settingsDone").onclick=()=>r.close(),Xe("jumpPuzzle").onclick=()=>{!r.open||Xe("testing").hidden||o.selectedIndex<0||(r.close(),i(Number(o.value)))},Xe("endTest").onclick=()=>{!r.open||Xe("testing").hidden||(r.close(),s())},(p,y,g)=>{if(!(!y&&!e)){if(t(),document.exitPointerLock?.(),Xe("testing").hidden=!y,Xe("keyboardSettings").hidden=!e,o.replaceChildren(),y){for(let[m,f]of p.data.courts.entries())f.board.nodes.length&&o.add(new Option(String(m+1).padStart(2,"0")+" \xB7 "+f.board.title,String(m)));o.value=String(Math.min(p.s.n,o.options.length-1)),Xe("endTest").hidden=!g,Xe("jumpPuzzle").textContent=g?"Jump":"Start test",Xe("testingNote").textContent=g?"End to resume your climb.":"Your climb stays saved."}h(),r.showModal(),r.scrollTop=0,l.scrollTop=0}}}function fg(n,e){let t="<p>Stand together on the red and blue plates. Follow the gold arrows when the path opens. Both players must reach the green crystal. Hold jump to glide.</p>",i="<p>On touch, move with the stick and swipe to look. Back returns you to a checkpoint. View toggles the puzzle map.</p>";if(!e)return t+i;let s=ir.map(([r,o])=>"<tr><th>"+o+"</th><td>"+n.label(0,r,!0)+"</td><td>"+n.label(1,r,!0)+"</td></tr>");return t+"<table><thead><tr><th>Action</th><th>P1 \xB7 Red</th><th>P2 \xB7 Blue</th></tr></thead><tbody>"+s.join("")+"</tbody></table><p>Change keys in Settings. P opens the menu and H shows an Eclipse hint. Online, either key set controls your character. Click the game to look with the mouse. Escape releases it.</p>"+i}var gg=new TextEncoder,BM=new TextDecoder,ei="Trystero",ti="trystero",Tn=(n,e)=>`${ti}:${n}:v${e}`,sr=Symbol.for(`${ti}.socketInitialFailure`),yg=Symbol.for(`${ti}.slot`),Ve=n=>new Error(`${ei}: ${n}`),vt=n=>{throw Ve(n)},Pt=JSON.stringify,Ln=n=>{try{return JSON.parse(n)}catch{throw Ve(`failed to parse JSON (${n.length} bytes)`)}},Gt=n=>gg.encode(n),Md=(n,e)=>gg.encodeInto(n,e),ga=n=>{let e=0;for(let t=0;t<n.length;t++){let i=n.charCodeAt(t);i<128?e+=1:i<2048?e+=2:i>=55296&&i<=56319&&t+1<n.length&&(n.charCodeAt(t+1)&64512)===56320?(e+=4,t++):e+=3}return e},Ei=n=>BM.decode(n),kM={alphabet:"base64url",omitPadding:!0},OM={alphabet:"base64url"},pg=Uint8Array.prototype.toBase64,mg=Uint8Array.fromBase64,Un=typeof pg=="function"?n=>pg.call(n,kM):n=>{let e="";for(let t=0;t<n.byteLength;t++)e+=String.fromCharCode(n[t]);return btoa(e).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/g,"")},mi=typeof mg=="function"?n=>mg(n,OM):n=>{let e=n.replace(/-/g,"+").replace(/_/g,"/"),t=atob(e+"=".repeat((4-e.length%4)%4)),i=new Uint8Array(t.length);for(let s=0;s<t.length;s++)i[s]=t.charCodeAt(s);return i},Kl="0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz",wd=/^[A-Za-z0-9_-]+$/,Zr=n=>{let e=0n;for(let t of n)e=e<<8n|BigInt(t);return e},Jl=(n,e)=>{if(n.byteLength!==e.byteLength)return!1;for(let t=0;t<n.byteLength;t++)if(n[t]!==e[t])return!1;return!0},vg=n=>{let e=Gt(n),t=2166136261;for(let i=0;i<e.byteLength;i++)t=Math.imul(t^e[i],16777619);return t^=t>>>16,t=Math.imul(t,2246822507),t^=t>>>13,t=Math.imul(t,3266489909),(t^t>>>16)>>>0},an=(n=4096)=>{let e=new Map;return{get size(){return e.size},get:t=>{if(!e.has(t))return;let i=e.get(t);return e.delete(t),e.set(t,i),i},has:t=>e.has(t),set:(t,i)=>{if(e.has(t))e.delete(t);else if(e.size>=n){let s=e.keys().next().value;s!==void 0&&e.delete(s)}e.set(t,i)},delete:t=>e.delete(t),clear:()=>e.clear(),keys:()=>[...e.keys()],entries:()=>[...e.entries()]}};var _g=()=>{},xg=(n,e)=>console.error(`${ei} ${n} error:`,e),ni=(n,e)=>{let t=new Set,i=0,s=(r,o)=>{try{let a=r(...o);a&&typeof a.then=="function"&&Promise.resolve(a).catch(l=>xg(n,l))}catch(a){xg(n,a)}};return[(r,o,a)=>{if(typeof r!="function")throw Ve(`${n.endsWith("handler")?n:`${n} handler`} must be a function`);let l=o?.signal;if(l?.aborted)return _g;let c=!!o?.once,u=l?new AbortController:null,d,h=()=>{switch(d.phase){case"closed":return;case"replaying":{let g=d.abortCleanup;d={phase:"closed"},g?.abort();return}case"live":{let{entry:g,abortCleanup:m}=d;d={phase:"closed"},m?.abort(),t.delete(g)&&t.size===0&&e?.(!1);return}default:vt(d)}},p=[(...g)=>{d.phase==="live"&&(c&&h(),s(r,g))},h],y=()=>{switch(d.phase){case"replaying":{if(d.epoch!==i){h();return}let g=t.size===0;d={phase:"live",entry:p,abortCleanup:d.abortCleanup},t.add(p),g&&e?.(!0);return}case"live":case"closed":return;default:vt(d)}};if(d={phase:"replaying",epoch:i,abortCleanup:u},u&&l&&l.addEventListener("abort",h,{once:!0,signal:u.signal}),o?.replay&&a){let g=()=>d;for(let m of a()){let f=g();if(f.phase!=="replaying"||f.epoch!==i){h();break}c&&h(),s(r,m)}}return y(),h},(...r)=>{for(let o of Array.from(t))o[0](...r)},()=>{i++;for(let r of Array.from(t))r[1]()},()=>t.size>0]},Zl=(n,e)=>{let t=null;return[(i,s)=>{if(typeof i!="function")throw Ve(`${n} handler must be a function`);let r=s?.signal;if(r?.aborted)return _g;if(t)throw Ve(`${n} handler already registered; unsubscribe first`);let o=!!s?.once,a=r?new AbortController:null,l=!0,c=()=>{l&&(l=!1,a?.abort(),t?.[1]===c&&(t=null,e?.(null)))},u=((...d)=>{if(l)return o&&c(),i(...d)});return t=[u,c],a&&r&&r.addEventListener("abort",c,{once:!0,signal:a.signal}),e?.(u),c},()=>t?.[0]??null,()=>t?.[1]()]};var is=(n,e)=>{for(let t of e){let i=n[t];Object.defineProperty(n,t,{get:()=>i,set:()=>{throw new TypeError(`${ei}: ${t} is a method; call ${t}(handler), which returns an unsubscribe function`)},enumerable:!0,configurable:!0})}return n},jl=`__${ti}Auth`,yi=(n,e)=>n<e?-1:n>e?1:0,qn=n=>console.warn(`${ei}: ${n}`),bg=n=>qn(`no peer with id ${n} found`),Sg=()=>qn("roles({selfAsAdmin: true}) with an ephemeral identity orphans the room on close; use identity: 'local' or an imported UserIdentity"),ii=(n,e)=>console.error(`${ei} ${n} error:`,e),Mg=n=>ii("action handler",n),Ai="peer disconnected",jr=Ve(Ai),Ms="peer banned",Xn=Ve(Ms),wg=(n,e)=>({code:"banned",message:n?`${Ms}: ${n}`:Ms,...n!==void 0?{reason:n}:{},...e?{peerId:e}:{}}),Tg=Ve("peer left room"),Td=Ve("room left"),Qr="room full",eo=Ve(Qr),ya="operation aborted",ss="insufficient authority",Ed=Ve("invalid ECDSA P-256 public key"),rr=n=>Ve(`${n} must be a positive safe integer`),va=n=>Ve(`${n} requires roles() in joinRoom config`),Eg=va("self-certifying room ID"),Ql=n=>Ve(`action type "${n}" cannot be redefined`),rs=n=>`invalid action ${n}`,xa=n=>`no active peer with id ${n}`,eu=n=>Ve(`${n} is required`),{floor:zM}=Math,tu=(n,e)=>Array(n).fill(void 0).map(e),VM=248,ws=n=>{if(n<=0)return"";let e=new Uint8Array(Math.ceil(n*1.15)+4),t="";for(;t.length<n;){crypto.getRandomValues(e);for(let i=0;i<e.byteLength&&t.length<n;i++){let s=e[i];s<VM&&(t+=Kl[s%62])}}return t},$t=Promise.all.bind(Promise),Ag=typeof window<"u",to=Object.entries,nu=Object.fromEntries,iu=Object.keys,Rg=Object.values,et=()=>{},su="candidate",Et=n=>(n!=null&&clearTimeout(n),null),Nt=n=>{n?.unref?.()},An=(n,e)=>n instanceof Error&&n.message?n.message:typeof n=="string"&&n?n:Pt(n??e),Bn=(n,e)=>n instanceof Error?n:Ve(An(n,e)),_a=(...n)=>Pt(n),Cg=(n,e)=>{let t=[...n],i=(Math.trunc(e)||1)>>>0,s=()=>{i=i+1831565813>>>0;let o=Math.imul(i^i>>>15,1|i);return o=o+Math.imul(o^o>>>7,61|o)^o,((o^o>>>14)>>>0)/4294967296},r=t.length;for(;r;){let o=zM(s()*r--),a=t[r];t[r]=t[o],t[o]=a}return t},Pg=(n,e=Number.MAX_SAFE_INTEGER)=>vg(n)%e,HM=new WeakSet,GM=n=>(HM.add(n),n);var ru=n=>GM(Ve(n)),Ig=new RegExp("^[0-9A-Za-z]{22}$"),ou=new RegExp("^(.+)~([0-9A-Za-z]{22})$"),WM=n=>{let e=ou.exec(n);return e?.[1]&&e[2]?[e[1],e[2]]:[n,null]},Dg=(n,e)=>`${WM(n)[0]}~${e}`,Lg=n=>{if(typeof Blob<"u"&&n instanceof Blob)return[2,n];if(n instanceof ArrayBuffer||ArrayBuffer.isView(n))return[2,n instanceof ArrayBuffer?new Uint8Array(n):new Uint8Array(n.buffer,n.byteOffset,n.byteLength)];let e=typeof n=="string";return[e?0:1,Gt(e?n:Pt(n))]},ba=(n,e)=>n.some(({urls:t})=>[t].flat().some(i=>e.test(i))),gn=n=>!!(n&&typeof n=="object"&&!Array.isArray(n)),En=n=>typeof n=="string"&&n.length>0,gi=n=>typeof n=="number"&&Number.isSafeInteger(n)&&n>0,Ad=n=>typeof n=="string"&&n.length>=64&&n.length<=128,au=n=>gn(n)&&n.v===1&&En(n.certId)&&En(n.issuerPubKey)&&En(n.subUserId)&&En(n.appId)&&En(n.roomId)&&Array.isArray(n.roles)&&n.roles.length>0&&n.roles.every(En)&&gi(n.seq)&&gi(n.iat)&&Ad(n.sig),Sa=(n,e,t=3e4)=>{let i=an(n);return[s=>{let r=Date.now(),o=i.get(s);return(!o||r-o[1]>t)&&(o=[0,r],i.set(s,o)),++o[0]>=e},s=>{i.delete(s)},s=>{let r=i.get(s);return!!(r&&Date.now()-r[1]<=t&&r[0]>=e)}]};var qM=2,XM=1500,YM=15e3,$M=32,KM=1e4,Rd=n=>n===void 0||typeof n=="string"&&n.length<=512,JM=(n,e)=>{let t=(2166136261^e)>>>0;for(let i=0;i<n.length;i++)t^=n.charCodeAt(i),t=Math.imul(t,16777619)>>>0;return t},ZM=n=>n.phase==="in-flight"||n.phase==="completed",Ug=({fanout:n=qM,pullTimeoutMs:e=XM,periodicIntervalMs:t=YM,maxPages:i=$M,canSync:s=()=>!0,getDirectPeers:r,isPeerSendable:o,sendPull:a})=>{let l=crypto.getRandomValues(new Uint32Array(1))[0],c=new Map,u="active",d=0,h=()=>{let L=0;for(let F of c.values())F.phase==="completed"&&L++;return L},p=()=>{let L=0;for(let F of c.values())ZM(F)&&L++;return L},y=()=>{for(let L of c.values())if(L.phase==="in-flight")return!0;return!1},g=L=>{let F=c.get(L);if(F)switch(F.phase){case"in-flight":Et(F.timer),c.delete(L);return;case"completed":case"cooldown":c.delete(L);return;default:vt(F)}},m=(L,F)=>{let z=c.get(L);return z?.phase!=="cooldown"?!1:F>=z.until?(c.delete(L),!1):!0},f=(L=!0)=>{let F=Date.now();return r().filter(z=>o(z)&&(!L||!m(z,F))).map(z=>[z,JM(z,l)]).sort((z,U)=>z[1]-U[1]||yi(z[0],U[0])).map(([z])=>z)},S=(L,F)=>{let z=c.get(L);u==="closed"||z?.phase!=="in-flight"||z.pullId!==F||(Et(z.timer),o(L)?c.set(L,{phase:"cooldown",until:Date.now()+KM}):c.delete(L),h()<n&&R())},T=(L,F)=>{let z=setTimeout(()=>S(L,F),e);return Nt(z),z},_=(L,F,z=0,U=!1)=>{if(u==="closed"||!s()||z>=i||!o(L))return g(L),!1;let W=c.get(L);W?.phase==="in-flight"&&Et(W.timer);let k=Symbol(),X=T(L,k);return c.set(L,{phase:"in-flight",pullId:k,timer:X,pages:z+1,staleDigest:U}),Promise.resolve().then(()=>a(L,F)).catch(()=>S(L,k)),!0},R=()=>{if(u==="closed"||!s())return;let L=p();for(let F of f()){if(L>=n)break;!c.has(F)&&_(F)&&L++}},P=(L,F=!1)=>{if(u==="closed"||!s())return;let z=c.get(L);if(!z){_(L);return}switch(z.phase){case"in-flight":F&&!z.staleDigest&&c.set(L,{...z,staleDigest:!0});return;case"completed":F&&_(L);return;case"cooldown":_(L);return;default:vt(z)}},D=(L,F)=>{let z=c.get(L);if(!(u==="closed"||z?.phase!=="in-flight")){if(F&&z.pages<i){_(L,F,z.pages,z.staleDigest);return}if(Et(z.timer),z.staleDigest){c.delete(L),_(L);return}c.set(L,{phase:"completed"})}},A=(L,F=!1)=>{if(u==="closed")return;let z=c.get(L);z?.phase==="in-flight"?z.staleDigest||c.set(L,{...z,staleDigest:!0}):c.delete(L),F&&P(L,!0),R()},v=L=>{g(L),u!=="closed"&&h()<n&&R()},b=()=>{u!=="active"||r().length===0||(u="repull-queued",queueMicrotask(()=>{if(u==="repull-queued"&&(u="active",!!s())){for(let[L,F]of c)switch(F.phase){case"completed":c.delete(L);break;case"in-flight":F.staleDigest||c.set(L,{...F,staleDigest:!0});break;case"cooldown":break;default:vt(F)}R()}}))},B=t>0?setInterval(()=>{if(u==="closed"||!s()||y())return;let L=f();if(L.length===0&&(L=f(!1)),L.length===0)return;let F=L[d++%L.length];_(F)},t):void 0;return Nt(B),{pullPeer:P,onSyncPage:D,onPeerJoined:A,onPeerDisconnected:v,scheduleRepull:b,isPullInFlight:L=>c.get(L)?.phase==="in-flight",destroy:()=>{u="closed",B!==void 0&&clearInterval(B);for(let L of c.values())L.phase==="in-flight"&&Et(L.timer);c.clear()}}};var Pd={name:"ECDSA",namedCurve:"P-256"};var Bg={name:"ECDSA",hash:"SHA-256"},cu="AES-GCM",Ma=12,jM="HMAC",QM=6e5,Ng=new Uint8Array(32),ew=Gt(Tn("room-aes",3)),tw=Gt(Tn("room-hmac",3)),Fg=an(4096),Cd=an(64),Id=115792089210356248762697446949407573529996955224135760342422259061068512044369n,kg=Id>>1n;var no=n=>{if(n.byteLength!==64)return n;let e=Zr(n.subarray(32,64));if(e<=kg)return n;let t=n.slice(),i=Id-e;for(let s=63;s>=32;s--)t[s]=Number(i&255n),i>>=8n;return t},Dd=n=>{if(n.byteLength!==64)return!1;let e=Zr(n.subarray(0,32)),t=Zr(n.subarray(32,64));return e>0n&&e<Id&&t>0n&&t<=kg},io=async n=>new Uint8Array(await crypto.subtle.digest("SHA-256",typeof n=="string"?Gt(n):n)),or=async(n,e)=>no(new Uint8Array(await crypto.subtle.sign(Bg,n,e))),lu=(n,e,t)=>crypto.subtle.verify(Bg,n,e,t),wa=async n=>{let e=Fg.get(n);if(e!==void 0)return e;let t=Un(await io(n));return Fg.set(n,t),t},nw=(n,e,t)=>{let i=Pt([n,e,t]),s=Cd.get(i);if(s)return s;let r=(async()=>{let[o,a]=await Promise.all([crypto.subtle.importKey("raw",Gt(n),"PBKDF2",!1,["deriveBits"]),io(Pt([Tn("pbkdf2-master",3),e,t]))]),l=new Uint8Array(await crypto.subtle.deriveBits({name:"PBKDF2",salt:a,iterations:QM,hash:"SHA-256"},o,256));try{let c=await crypto.subtle.importKey("raw",l,"HKDF",!1,["deriveKey"]),[u,d]=await Promise.all([crypto.subtle.deriveKey({name:"HKDF",hash:"SHA-256",salt:Ng,info:ew},c,{name:cu,length:256},!1,["encrypt","decrypt"]),crypto.subtle.deriveKey({name:"HKDF",hash:"SHA-256",salt:Ng,info:tw},c,{name:jM,hash:"SHA-256",length:256},!1,["sign","verify"])]);return{aesKey:u,hmacKey:d}}finally{l.fill(0)}})();return r.catch(()=>{Cd.delete(i)}),Cd.set(i,r),r},Og=async(n,e,t)=>{if(!n){let i=await io(Pt([Tn("room-aes",3),e,t]));return crypto.subtle.importKey("raw",i,{name:cu},!1,["encrypt","decrypt"])}return(await nw(n,e,t)).aesKey};var zg=(n,e)=>e===void 0?{name:cu,iv:n}:{name:cu,iv:n,additionalData:Gt(e)},Vg=async(n,e,t)=>{let i=crypto.getRandomValues(new Uint8Array(Ma)),s=new Uint8Array(await crypto.subtle.encrypt(zg(i,t),await n,Gt(e))),r=new Uint8Array(Ma+s.byteLength);return r.set(i,0),r.set(s,Ma),Un(r)},Hg=async(n,e,t)=>{if(typeof e!="string"||!wd.test(e))throw Ve("invalid ciphertext");let i=mi(e);if(i.byteLength<28||Un(i)!==e)throw Ve("invalid ciphertext");return Ei(await crypto.subtle.decrypt(zg(i.subarray(0,Ma),t),await n,i.subarray(Ma)))};var iw=`${ti}:user_identity:v1:`,sw=`${ti}_identity_v1`,so="identities",uu=n=>Ve(`IndexedDB ${n} failed`),Gg=Gt(Tn("idb-key-probe",1)),hu=n=>({userId:n.userId,signPubJwk:n.signPubJwk,sign:e=>or(n.privateKey,e)}),rw=()=>new Promise((n,e)=>{let t=indexedDB.open(sw,1);t.onupgradeneeded=()=>{let i=t.result;i.objectStoreNames.contains(so)||i.createObjectStore(so)},t.onsuccess=()=>n(t.result),t.onerror=()=>e(t.error??uu("open"))}),ow=(n,e)=>new Promise((t,i)=>{let s=n.transaction(so,"readonly").objectStore(so).get(e);s.onsuccess=()=>t(s.result),s.onerror=()=>i(s.error??uu("get"))}),Wg=(n,e,t)=>new Promise((i,s)=>{let r=n.transaction(so,"readwrite"),o,a=c=>{switch(o.phase){case"pending":case"staged":o={phase:"staged",value:c};return;case"done":return;default:vt(o)}},l=c=>{switch(o.phase){case"pending":case"staged":o={phase:"done"},s(c instanceof Error?c:r.error??uu(t));return;case"done":return;default:vt(o)}};o={phase:"pending"},r.oncomplete=()=>{switch(o.phase){case"staged":{let{value:c}=o;o={phase:"done"},i(c);return}case"pending":o={phase:"done"},s(uu(t));return;case"done":return;default:vt(o)}},r.onabort=()=>l(r.error),r.onerror=c=>l(c?.target?.error??r.error);try{e(r.objectStore(so),a)}catch(c){l(c)}}),aw=(n,e,t)=>Wg(n,(i,s)=>{s(t),i.put(t,e)},"put"),cw=(n,e,t)=>Wg(n,(i,s)=>{let r=i.get(e);r.onsuccess=()=>{let o=r.result;if(o!==void 0){s([o,!0]);return}s([t,!1]),i.add(t,e)}},"add"),lw=async(n,e,t)=>{if(!n||typeof n!="object"||!n.userId||!n.signPubJwk||!n.privateKey||!await e(n.userId,n.signPubJwk))return!1;try{return await t(await or(n.privateKey,Gg),Gg,n.signPubJwk)}catch{return!1}},uw=async(n,e)=>{let t=`${iw}${n}`,i=async()=>{let r=await rw();try{return await e(r)}finally{r.close()}},s=typeof navigator<"u"?navigator.locks:void 0;return typeof s?.request=="function"?s.request(t,i):i()},qg=(n,e,t,i)=>uw(n,async s=>{let r=async u=>await lw(u,t,i)?u:aw(s,n,await e()),o=await ow(s,n);if(o!==void 0)return hu(await r(o));let a=await e(),[l,c]=await cw(s,n,a);return hu(c?await r(l):l)});var Ld=62n,$C=`${ti}_uk_`,Zg=4096,hw=2097152,dw=8192,Xg=Gt(Tn("identity-self-test",1));var jg=Ve("invalid custom user identity; userId does not match signPubJwk"),Qg=Ve('invalid custom user identity; use "local", "none", loader, or importUserIdentity()'),fw=Ve("invalid custom user identity signature; sign() must return a valid 64-byte IEEE P1363 ECDSA P-256 SHA-256 signature"),Yg=(n,e)=>{let t=Ld**BigInt(e),i=Zr(n)%t,s="";for(let r=0;r<e;r++)s=Kl[Number(i%Ld)]+s,i/=Ld;return s},gu=n=>{let e,t;if(typeof n=="string"){if(n.length!==87||n[43]!==".")return null;e=n.slice(0,43),t=n.slice(44)}else{if(!n||typeof n!="object"||n.d!==void 0||n.kty&&n.kty!=="EC"||n.crv&&n.crv!=="P-256"||typeof n.x!="string"||typeof n.y!="string"||!n.x||!n.y)return null;e=n.x,t=n.y}try{let i=mi(e),s=mi(t);if(i.byteLength!==32||s.byteLength!==32||Un(i)!==e||Un(s)!==t)return null;let r=new Uint8Array(65);return r[0]=4,r.set(i,1),r.set(s,33),r}catch{return null}},kd=(n="",e="",t="P-256",i="EC")=>({crv:t,kty:i,x:n,y:e}),ey=n=>{if(typeof n=="object"&&n!==null){let e=mu.get(n);if(e)return e.compactPub}return gu(n)?typeof n=="string"?n:`${n.x}.${n.y}`:null},ro=n=>{let e=ey(n);if(!e)throw Ed;return e},Ea=n=>typeof n=="string"&&gu(n)?kd(n.slice(0,43),n.slice(44)):null,Nd=an(),mu=new WeakMap,Ud=new Map,Od=n=>{if(typeof n=="object"&&n!==null){let t=mu.get(n);if(t)return t}let e=ey(n);return e?Nd.get(e):void 0},oo=(n,e)=>{if(typeof n=="object"&&n!==null){let c=mu.get(n);if(c)return Promise.resolve(c)}let t=gu(n);if(!t)return Promise.resolve(null);let i=typeof n=="string"?n.slice(0,43):n.x,s=typeof n=="string"?n.slice(44):n.y,r=`${i}.${s}`,o=Nd.get(r);if(o)return Promise.resolve(o);let a=Ud.get(r);if(a)return a;let l=(async()=>{try{let[c,u,d]=await Promise.all([e?Promise.resolve(e):crypto.subtle.importKey("raw",t,Pd,!1,["verify"]),io(`${Tn("pid",1)}:${r}`),io(`${Tn("uid",1)}:${r}`)]),h=Object.freeze(kd(i,s)),p={compactPub:r,cleanJwk:h,verifyKey:c,peerId:Yg(u,20),userId:Yg(d,22)};return mu.set(h,p),Nd.set(r,p),p}catch{return null}finally{Ud.delete(r)}})();return Ud.set(r,l),l},yu=n=>typeof n=="string"&&Ig.test(n),pw=()=>{let n=new Map,e=0;return{get:t=>{let i=n.get(t);return i!==void 0&&(n.delete(t),n.set(t,i)),i},set:(t,i)=>{let s=n.get(t);for(s!==void 0&&(e-=s.byteLength,n.delete(t));n.size>=dw||n.size>0&&e+i.byteLength>hw;){let r=n.keys().next().value;if(r===void 0)break;let o=n.get(r);o&&(e-=o.byteLength),n.delete(r)}n.set(t,i),e+=i.byteLength}}},Fd=pw(),Ts=new Map,ao=(n,e,t)=>{if(!n||n.byteLength!==64)return!1;let i=Od(t);if(i&&e.byteLength<=Zg){let s=Fd.get(`${i.compactPub}:${Un(n)}`);if(s)return Jl(s,e)}return mw(n,e,t,i)},mw=async(n,e,t,i)=>{let s=i??await oo(t);if(!s)return!1;if(e.byteLength>Zg){if(!Dd(n))return!1;try{return await lu(s.verifyKey,n,e)}catch{return!1}}let r=`${s.compactPub}:${Un(n)}`,o=Fd.get(r);if(o)return Jl(o,e);if(!Dd(n))return!1;let a=Ts.get(r);if(a&&Jl(a[0],e))return a[1];let l=e.slice(),c=lu(s.verifyKey,n,l).then(u=>u?(Fd.set(r,l),Ts.get(r)?.[1]===c&&Ts.delete(r),!0):(Ts.get(r)?.[1]===c&&Ts.delete(r),!1),()=>(Ts.get(r)?.[1]===c&&Ts.delete(r),!1));return Ts.set(r,[l,c]),c},ty=(n,e,t)=>{let i=Od(e);return i?i[t]===n:oo(e).then(s=>!!(s&&s[t]===n))},ny=(n,e)=>!!(n&&typeof n=="string")&&ty(n,e,"peerId"),zd=(n,e)=>yu(n)&&ty(n,e,"userId"),iy=async n=>{let e=await crypto.subtle.generateKey(Pd,n,["sign","verify"]),t=await crypto.subtle.exportKey("jwk",n?e.privateKey:e.publicKey),i=await oo(kd(t.x,t.y),e.publicKey);if(!i)throw Ed;return[e,t,i]},gw="__default__",yw=8,sy=n=>n||gw,$g=new Map,du=an(),fu=an(),Vd=n=>{let e=$g.get(n);return e||(e={epoch:0,inFlightLoad:null,opTail:Promise.resolve()},$g.set(n,e)),e},vw=(n,e)=>{let t=n.opTail.catch(et).then(e);return n.opTail=t.catch(et),t},xw=0,vu=()=>`c${++xw}`,ry=(n,e="",t=Vd(n).epoch)=>`${e}\0${t}\0${n}`,_w=()=>iy(!1).then(([n,,e])=>({peerId:e.peerId,signPrivateKey:n.privateKey,signPublicKey:n.publicKey,signPubJwk:e.cleanJwk,sign:t=>or(n.privateKey,t)})),oy=(n,e)=>{let t=sy(n),i=ry(t,e),s=du.get(i);if(s)return s;let r=_w();return r.catch(()=>{du.get(i)===r&&du.delete(i)}),du.set(i,r),r},Kg=new WeakMap,Ta=new WeakSet;var ay=async()=>{let[n,,e]=await iy(!1);return{userId:e.userId,signPubJwk:e.cleanJwk,privateKey:n.privateKey}},bw=()=>ay().then(n=>{let e=hu(n);return Ta.add(e),e});var cy=n=>!!(n&&typeof n=="object"&&typeof n.userId=="string"&&yu(n.userId)&&n.signPubJwk&&gu(n.signPubJwk)&&typeof n.sign=="function"),Hd=(n,e,t=n.signPubJwk)=>{let i=Ta.has(n),s={userId:n.userId,signPubJwk:t,sign:i?n.sign:async o=>no(new Uint8Array(await n.sign(o))),persistence:e},r=Kg.get(n);return r!==void 0&&Kg.set(s,r),i&&Ta.add(s),s},Jg=async n=>{if(!cy(n))throw Qg;let e=await oo(n.signPubJwk);if(!e||e.userId!==n.userId)throw jg;if(!Ta.has(n)){let t;try{t=new Uint8Array(await n.sign(Xg.slice()))}catch(s){throw Ve(`custom user identity sign() failed startup check: ${s instanceof Error?s.message:String(s)}`)}let i=no(t);if(i.byteLength!==64||!await lu(e.verifyKey,i,Xg))throw fw}return Hd(n,n.persistence??"custom",e.cleanJwk)},Bd=()=>{try{return typeof globalThis<"u"&&"indexedDB"in globalThis&&!!globalThis.indexedDB}catch{return!1}},ly=n=>n==="none"||(n===void 0||n==="local")&&!Bd(),xu=n=>{let e=n?.identity;if(!(e===void 0||e==="none"||e==="local"||typeof e=="function")){if(cy(e)){let t=Od(e.signPubJwk);if(t&&t.userId!==e.userId)throw jg;return}throw Qg}},pu=(n,e="",t=Vd(n).epoch)=>{let i=ry(n,e,t),s=fu.get(i);if(s)return s;let r=bw().then(o=>Hd(o,"none"));return r.catch(()=>{fu.get(i)===r&&fu.delete(i)}),fu.set(i,r),r},Sw=Ve("identity epoch superseded by clearUserIdentity"),Mw=(n,e,t)=>{let i=vw(e,async()=>{if(e.epoch!==t)throw Sw;let s=await qg(n,ay,zd,ao);return Ta.add(s),Hd(s,"local")}).finally(()=>{e.inFlightLoad?.promise===i&&(e.inFlightLoad=null)});return e.inFlightLoad={epoch:t,promise:i},i};var uy=async(n,e,t,i)=>{let s=t?.identity;if(typeof s=="function")return Jg(await s({appId:n,roomId:e}));if(s!==void 0&&s!=="none"&&s!=="local")return Jg(s);let r=sy(n),o=Vd(r);if((s==="none"||s==="local"?s:Bd()?"local":"none")==="none")return pu(r,i,o.epoch);if(!Bd())return qn("IndexedDB unavailable; falling back to identity: 'none'"),pu(r,i,o.epoch);for(let a=0;a<yw;a++){let l=o.epoch,c=o.inFlightLoad?.epoch===l?o.inFlightLoad.promise:Mw(r,o,l);try{let u=await c;if(o.epoch===l)return u}catch{if(o.epoch!==l)continue;return qn("IndexedDB unavailable; falling back to identity: 'none'"),pu(r,i,l)}}return pu(r,i,o.epoch)};var Wd=[0,0],qd=6e4,Aa=1e4,Gd=5e3,ww=64,hy=(n,e,t=1)=>Pt([Tn(n,t),...e]),Xd=n=>Array.isArray(n)&&n.length===2&&gi(n[0])&&typeof n[1]=="number"&&Number.isSafeInteger(n[1])&&n[1]>=0,Ra=(n,e)=>n[0]-e[0]||n[1]-e[1],dy=async(n,e)=>{let t=Gt(e),i=typeof n=="function"?no(await n(t)):await or(n,t);return Un(i)},fy=(n,e,t)=>{try{let i=ao(mi(t),Gt(e),n);return typeof i=="boolean"?i:i.catch(()=>!1)}catch{return!1}},ar=(n,e=Number.POSITIVE_INFINITY)=>{let t=new Set,i=(o,a)=>{if(a>ww)return null;if(o===null||typeof o=="boolean")return String(o);if(typeof o=="number")return Number.isFinite(o)?Pt(o):null;if(typeof o=="string")return Pt(o);if(typeof o!="object")return null;let l=o;if(t.has(l))return null;let c=Array.isArray(l);if(!c){let u=Object.getPrototypeOf(l);if(u!==Object.prototype&&u!==null)return null}t.add(l);try{if(c){let p=[];for(let y=0;y<l.length;y++){let g=i(l[y],a+1);if(g===null)return null;p.push(g)}return`[${p.join(",")}]`}let u=l,d=iu(u).sort(),h=[];for(let p=0;p<d.length;p++){let y=d[p],g=u[y];if(g===void 0)continue;let m=i(g,a+1);if(m===null)return null;h.push(`${Pt(y)}:${m}`)}return`{${h.join(",")}}`}finally{t.delete(l)}},s=i(n,0);if(s===null)return 0;let r=ga(s);return r>e?1:[s,r]},py=n=>{let e=ar(n);if(!Array.isArray(e))throw Ve("value must be valid finite JSON");return e[0]},my=(n=0)=>{let e=n,t=0;return{peek:()=>e,observe:(i,s=Gd)=>{let r=Math.min(i,Date.now()+s);r>e&&(e=r,t=0)},next:(i=0)=>{let s=Date.now(),r=Math.max(s,e+1,i),o=s+Gd;return r<=o?e=r:o>e&&(e=o),t=0,r},nextHlc:(i,s=Wd,r=Aa)=>{let o=Date.now(),a=Math.max(o,e,s[0]);if(a>o+r)throw Ve(`state clock skew exceeded for "${i}"`);let l=a>e&&a>s[0]?0:Math.max(a===e?t:-1,a===s[0]?s[1]:-1)+1,c=o+Gd;return a<=c?(e=a,t=l):c>e&&(e=c,t=0),[a,l]}}};var gy=(n,e,t=512)=>{let i=an(t);return{consume:(s,r=1)=>{let o=Date.now(),a=i.get(s);if(!a)return e<r?!1:(i.set(s,[e-r,o]),!0);let l=Math.max(0,o-a[1])/1e3;return l>0&&(a[0]=Math.min(e,a[0]+l*n),a[1]=o),a[0]<r?!1:(a[0]-=r,!0)},delete:s=>{i.delete(s)},clear:()=>{i.clear()}}};var{min:Tw}=Math,Yd=3333,Ew=6e4,Aw=Ve("relay socket closed"),cr=an(256),Rw=n=>n.phase==="connecting"||n.phase==="open",yy=n=>n.phase==="backoff-wait"||n.phase==="parked-offline",_u=new Set,bu=new WeakMap,Cw=n=>!!n.isClosed,Pw="auto",os=!1,vy=null,Kd=(n,e,t,i=!1)=>n.relayConfig?.urls||(i?Cg(e,Pg(n.appId)):e).slice(0,n.relayConfig?.redundancy??t),Iw=()=>{os=!0,_u.forEach(n=>n[0]())},xy=()=>{os=!1,cr.clear(),_u.forEach(n=>n[1]())},Dw=()=>{if(vy||typeof addEventListener!="function")return;let n=new AbortController,{signal:e}=n;addEventListener("online",xy,{signal:e}),addEventListener("offline",Iw,{signal:e}),typeof document<"u"&&typeof document.addEventListener=="function"&&document.addEventListener("visibilitychange",()=>{!os&&document.visibilityState==="visible"&&xy()},{signal:e}),vy=()=>n.abort()};var _y=n=>{n.onopen=n.onclose=n.onmessage=null,n.close()},Jd=(n,e,t)=>{let i={url:n,isClosed:!1,send:et},s=new Set,r={phase:"parked-offline",didOpen:!1},o=p=>{s.forEach(y=>y(p)),s.clear()},a=()=>{let{promise:p,resolve:y,reject:g}=Promise.withResolvers();return p.catch(et),Object.defineProperty(p,sr,{value:()=>r.phase==="open"||r.phase==="closed"||os?Promise.resolve(null):r.phase==="backoff-wait"&&r.attemptFailure?Promise.resolve(r.attemptFailure):new Promise(m=>{s.add(m)}),enumerable:!1,configurable:!0}),{promise:p,resolve:y,reject:g}},l=a();i.ready=l.promise;let c=()=>{l=a(),i.ready=l.promise};Pw==="auto"&&Dw();let u=p=>p.phase==="open"?!0:p.didOpen,d=()=>{switch(r.phase){case"closed":case"connecting":case"open":return;case"backoff-wait":if(clearTimeout(r.timer),os){r={phase:"parked-offline",didOpen:r.didOpen};return}break;case"parked-offline":if(os)return;break;default:vt(r)}let p=r.didOpen,y=new WebSocket(n);i.socket=y,i.url=y.url??n,r={phase:"connecting",socket:y,didOpen:p},y.onclose=()=>{if(!Rw(r)||r.socket!==y)return;let g=r.phase==="open",m=u(r);if(i.send=et,g&&c(),os){r={phase:"parked-offline",didOpen:m},g||o(null);return}let f=g?null:Ve(`failed to connect to relay ${i.url}`);f&&o(f);let S=cr.get(n)??Yd;cr.set(n,S);let T=setTimeout(d,Math.random()*S);cr.set(n,Tw(S*2,Ew)),r={phase:"backoff-wait",didOpen:m,timer:T,attemptFailure:f}},y.onmessage=g=>{try{e(String(g.data))}catch{}},y.onopen=()=>{if(r.phase!=="connecting"||r.socket!==y)return;let g=r.didOpen;r={phase:"open",socket:y},o(null),l.resolve(i),cr.set(n,Yd),g&&t?.()},i.send=g=>{y.readyState===1&&y.send(g)}},h=[()=>{switch(r.phase){case"closed":case"parked-offline":return;case"backoff-wait":clearTimeout(r.timer),r={phase:"parked-offline",didOpen:r.didOpen},o(null);return;case"connecting":case"open":{let p=r.phase==="open",y=u(r),g=r.socket;i.send=et,r={phase:"parked-offline",didOpen:y},p&&c(),o(null),_y(g);return}default:vt(r)}},()=>{r.phase!=="closed"&&(cr.set(n,Yd),yy(r)&&d())}];return _u.add(h),bu.set(i,()=>{!os&&yy(r)&&h[1]()}),i.close=()=>{if(r.phase==="closed")return;let p=r;switch(i.isClosed=!0,i.send=et,r={phase:"closed"},o(null),l.reject(Aw),_u.delete(h),bu.delete(i),cr.delete(n),p.phase){case"parked-offline":break;case"backoff-wait":clearTimeout(p.timer);break;case"connecting":case"open":_y(p.socket);break;default:vt(p)}},os||d(),i},Zd=()=>{let n=new WeakMap;return{forRelay:e=>{let t=n.get(e);return t||(t=Object.create(null),n.set(e,t)),t}}},$d=new WeakMap,by=n=>{if(n&&typeof n=="object"){let e=$d.get(n);e&&($d.delete(n),e())}},jd=(n,e,t)=>{let i=new Map,s=new WeakMap,r=new WeakMap,o=new WeakSet,a=t??Cw,l=c=>{let u=s.get(c);u!==void 0&&i.get(u)===c&&i.delete(u)};return{register:(c,u)=>{let d=i.get(c);return d&&a(d)&&(l(d),r.delete(d),d=void 0),d?bu.get(d)?.():(d=u(),i.set(c,d),s.set(d,c)),d},lease:(c,u)=>{bu.get(c)?.(),r.set(c,(r.get(c)??0)+1);let d=Promise.resolve(u).then(y=>y);d.catch(et);let h=u[sr];typeof h=="function"&&Object.defineProperty(d,sr,{value:h,enumerable:!1,configurable:!0});let p=!1;return $d.set(d,()=>{if(p)return;p=!0;let y=r.get(c);if(!(!y||y<=0)){if(y>1){r.set(c,y-1);return}r.delete(c),l(c),!o.has(c)&&!a(c)&&(o.add(c),e?.(c))}}),d},evict:l,getSockets:()=>nu([...i.entries()].flatMap(([c,u])=>{let d=a(u)?void 0:n(u);return d?[[c,d]]:[]}))}};var Su=0,Ca=1,Qd=2,ef=3,Pa=4,Mu=5,Nw=64,tf=36,nf=48,Es=6,co=14,Sy=16384-co,My=65536-co,Fw=256*1024**2,wy=1024**2,Bw=1024,kw=64,Ow=128,zw=8,Vw=32,sf="payload exceeds receiver size limit",rf=rs("payload"),Hw=0,Gw=1,Ry=2,wu={pending:{waiting:!0,reserved:!1,active:!1,admitted:!1},deciding:{waiting:!0,reserved:!1,active:!1,admitted:!1},queued:{waiting:!0,reserved:!1,active:!1,admitted:!0},accepted:{waiting:!1,reserved:!0,active:!0,admitted:!0},receiving:{waiting:!1,reserved:!0,active:!0,admitted:!0},buffered:{waiting:!1,reserved:!0,active:!1,admitted:!0},closed:{waiting:!1,reserved:!1,active:!1,admitted:!1}},Ww=n=>n.phase==="failed"||n.phase==="done",Rn=(n,e)=>{let t=Object.assign(Ve(e),{kind:n});return n==="aborted"&&(t.name="AbortError"),t},Ia=n=>{if(n?.aborted)throw Rn("aborted",ya)},Tu=n=>new DataView(n.buffer,n.byteOffset,n.byteLength),Ty=(n,e,t=Es)=>{let i=new Uint8Array(t);return i[0]=3,i[1]=n,Tu(i).setUint32(2,e),i},Ey=(n,e,t)=>{let i=()=>{let r=12e4-(Date.now()-n());if(r>0){let o=setTimeout(i,r);Nt(o),t(o)}else e()},s=setTimeout(i,12e4);return Nt(s),s},qw=n=>Ei(n.subarray(2,34)).replaceAll("\0",""),Xw=(n,e)=>{let t;try{t=n()}catch{return e(!1)}return typeof t=="boolean"?e(t):Promise.resolve(t).then(i=>e(i===!0),()=>e(!1))},of=(n,e,t)=>e===Ry?t?n.slice():n:e===Gw?Ln(Ei(n)):Ei(n),Cy=(n,e,t,i)=>{try{n.onProgress(e,t,i)}catch(s){ii("progress handler",s)}},af=(n,e,t,i)=>{Cy(n,1,t,i);try{n.receiver?.(e,t,i)}catch(s){Mg(s)}},Py=({resolveTransport:n,getPeerIds:e,canReceiveFromPeer:t,onPeerError:i,broadcastInline:s,checkAborted:r=Ia,onUnknownType:o,maxReceiveBytes:a=Fw})=>{if(!Number.isSafeInteger(a)||a<=0)throw rr("maxReceiveBytes");let l=new Map,c=new Map,u=new Map,d=new Map,h=new Map,p=new Map,y=new Set,g=new Map,m=new WeakSet,f=null,S=0,T=0,_=0,R=0,P=!1,D=!1,A=()=>Rn("disconnected",Ai),v=rs("frame"),b=I=>I.state.phase!=="closed",B=I=>Math.min(a,I?.maxPayloadBytes??a),G=()=>{P&&(D=!0)},L=(I,Y,ee=!0)=>{let fe=n(I,!0);fe&&!m.has(fe)&&(m.add(fe),qn(`${Y}; disconnecting peer ${I}`),i(I,ee?ru(Y):Ve(Y)))},F=(I,Y,ee,fe,le="")=>{if(!Y||!Y.isOpen)return;let ve=Gt(le).subarray(0,200),Ee=Ty(fe,ee,Es+ve.length);Ee.set(ve,Es);try{if(Y.bufferedAmount>wy)throw Ve("control send buffer is full");Y.sendFrame(Ee,ee)}catch{L(I,"unable to send action control",!1)}},z=(I,Y,ee,fe="")=>{F(I,n(I,!0),Y,ee,fe)},U=(I,Y,ee,fe)=>{ee?.[3](Y),c.get(I.type)?.onReject?.(I.peerId,I.metadata,Y),fe!==void 0&&z(I.peerId,fe,Pa,Y)},W=I=>{for(let Y of Array.from(y))Y.message.peerId===I&&(y.delete(Y),y.add(Y))},k=I=>{_--;let Y=(g.get(I)??1)-1;Y>0?g.set(I,Y):g.delete(I)},X=(I,Y)=>{let ee=wu[I.state.phase],fe=wu[Y.phase],{peerId:le,size:ve}=I.message,Ee=h.get(le);ee.reserved!==fe.reserved&&(R+=fe.reserved?ve:-ve,fe.reserved||G()),ee.waiting!==fe.waiting&&(fe.waiting?y.add(I):y.delete(I)),ee.active!==fe.active&&Ee&&(fe.active?Ee.activeBulk=I:Ee.activeBulk===I&&(Ee.activeBulk=null,W(le))),I.state=Y,Y.phase==="buffered"&&G()},Q=I=>{if(I.state.phase==="closed")return!1;let{peerId:Y}=I.message,ee=h.get(Y);I.unbindScopeAbort?.(),I.unbindScopeAbort=null,I.timer=Et(I.timer);let fe=I.controller;if(I.controller=null,I.kind==="inline"){I.state={phase:"closed"};let le=ee?.inlineQueues.get(I.queueKey);if(le){let ve=le.indexOf(I);ve>=0&&le.splice(ve,1),le.length||ee.inlineQueues.delete(I.queueKey)}}else ee?.bulkTransfers.delete(I.transferId),X(I,{phase:"closed"});return ee&&(ee.pendingCount--,T--,ee.pendingCount||h.delete(Y)),fe?.abort(),!0},Se=(I,Y)=>{Q(I)&&U(I.message,Y,I.scope,I.kind==="bulk"?I.transferId:void 0)},Me=I=>{if(I.state.phase!=="pending")return null;let{peerId:Y}=I.message;if(_>=Ow||(g.get(Y)??0)>=zw)return Se(I,"too many pending receive decisions"),null;let ee=new AbortController;return I.controller=ee,_++,g.set(Y,(g.get(Y)??0)+1),I.kind==="inline"?I.state={phase:"deciding",data:I.state.data}:X(I,{phase:"deciding"}),ee},Re=I=>{if(I.kind==="inline")switch(I.state.phase){case"pending":case"deciding":return I.state={phase:"ready",data:I.state.data},!0;case"ready":return!0;case"closed":return!1;default:return vt(I.state)}switch(I.state.phase){case"pending":case"deciding":return X(I,{phase:"queued"}),!0;case"queued":case"accepted":case"receiving":case"buffered":return!0;case"closed":return!1;default:return vt(I.state)}},ye=I=>{if(I.state.phase!=="queued")return;let Y=h.get(I.message.peerId);!Y||Y.activeBulk!==null||R+I.message.size>a||(I.lastSeenAt=Date.now(),X(I,{phase:"accepted"}),z(I.message.peerId,I.transferId,ef))},Be=I=>{switch(I.state.phase){case"receiving":return I.state;case"accepted":{let Y=I.message.size;try{let ee={phase:"receiving",data:new Uint8Array(Y),seenChunks:new Uint8Array(Math.ceil(Math.ceil(Y/I.chunkSize)/8)),offset:0};return X(I,ee),ee}catch{return Se(I,"unable to allocate receive buffer"),x(),null}}case"pending":case"deciding":case"queued":case"buffered":case"closed":return null;default:return vt(I.state)}},de=I=>{if(I.state.phase!=="receiving")return;let{data:Y}=I.state;X(I,{phase:"buffered",data:Y})},J=I=>I.kind==="inline"?I.state.phase==="ready":wu[I.state.phase].admitted,we=(I,Y)=>{if(I.state.phase!=="pending")return J(I);if(I.message.size>B(Y))return Se(I,sf),!1;let ee=I.scope?I.scope[2]:Y.receiveGate;if(!ee)return Y.receiver?Re(I):!1;let fe=Me(I);if(!fe)return!1;let{peerId:le}=I.message,ve=!1,Ee=Xw(()=>ee({byteLength:I.message.size,peerId:le,signal:fe.signal,...I.message.metadata===void 0?{}:{metadata:I.message.metadata}}),Pe=>(ve||(ve=!0,k(le)),I.state.phase!=="deciding"?!1:Pe?Re(I):(Se(I,"payload rejected by receiver"),!1)));return typeof Ee=="boolean"?Ee:(Ee.then(()=>x()),!1)},Le=(I,Y,ee,fe)=>{let le;try{le=of(ee,I.message.format,fe)}catch{Q(I),L(I.message.peerId,rf);return}Q(I),af(Y,le,I.message.peerId,I.message.metadata)},q=I=>{let Y=c.get(I.message.type);if(Y&&!(I.state.phase==="pending"&&!we(I,Y))&&I.state.phase==="ready"){if(Y.receiver)Le(I,Y,I.state.data,!0);else if(!I.scope){let{data:ee}=I.state,{lastSeenAt:fe,message:le}=I;Q(I),V(le,ee,!0,!0,fe)}}},se=I=>{let Y=c.get(I.message.type);if(Y)switch(I.state.phase){case"pending":we(I,Y)&&Y.receiver&&ye(I);return;case"queued":Y.receiver&&ye(I);return;case"buffered":Y.receiver&&Le(I,Y,I.state.data,!1);return;case"deciding":case"accepted":case"receiving":case"closed":return;default:vt(I.state)}},ge=(I,Y)=>{let ee=h.get(I)?.inlineQueues.get(Y);for(;ee?.[0];){let fe=ee[0];if(q(fe),b(fe))break}},x=()=>{if(P){D=!0;return}P=!0;try{do{D=!1;for(let I of y)se(I);for(let[I,Y]of h){for(let ee of Y.bulkTransfers.values())ee.state.phase==="buffered"&&se(ee);for(let ee of Y.inlineQueues.keys())ge(I,ee)}}while(D)}finally{P=!1,D=!1}},te=()=>{f||(f=setTimeout(be,1e4),Nt(f))},be=()=>{f=Et(f);let I=Date.now(),Y=!1;for(let[ee,fe]of p){for(let[le,ve]of fe){for(;ve.length>0&&I-ve[0].receivedAt>1e4;)ve.shift();ve.length===0?fe.delete(le):Y=!0}fe.size===0&&p.delete(ee)}Y&&te()},V=(I,Y,ee=!1,fe=!1,le=Date.now())=>{let ve=Date.now(),Ee=p.get(I.peerId);Ee||(Ee=new Map,p.set(I.peerId,Ee));let Pe=Ee.get(I.type);for(Pe||(Pe=[],Ee.set(I.type,Pe));Pe.length>0&&ve-Pe[0].receivedAt>1e4;)Pe.shift();Pe.length>=Vw&&Pe.shift(),Pe.push({admitted:ee,message:I,data:fe?Y:Y.slice(),receivedAt:le}),te()},K=(I,Y)=>({message:I,scope:Y,unbindScopeAbort:null,controller:null,lastSeenAt:Date.now(),timer:null}),ae=I=>{!b(I)||I.timer||(I.timer=Ey(()=>I.lastSeenAt,()=>{Se(I,"action transfer timed out"),x()},Y=>{b(I)?I.timer=Y:clearTimeout(Y)}))},ce=(I,Y=!1)=>{let{peerId:ee}=I.message,fe=h.get(ee);if(T>=Bw||(fe?.pendingCount??0)>=kw)return U(I.message,"too many pending transfers",I.scope,I.kind==="bulk"?I.transferId:void 0),!1;if(fe||(fe={bulkTransfers:new Map,inlineQueues:new Map,activeBulk:null,pendingCount:0},h.set(ee,fe)),fe.pendingCount++,T++,I.kind==="inline"){let le=fe.inlineQueues.get(I.queueKey)??[];le.push(I),fe.inlineQueues.set(I.queueKey,le)}else fe.bulkTransfers.set(I.transferId,I),X(I,{phase:"pending"});if(Y||ae(I),I.scope){let le=I.scope[1],ve=()=>{Se(I,"receive cancelled"),x()};if(le.aborted)return ve(),!1;let Ee=new AbortController;le.addEventListener("abort",ve,{once:!0,signal:Ee.signal}),I.unbindScopeAbort=()=>Ee.abort()}return!0},Oe=(I,Y)=>{let ee=()=>!!(Y.receiver||Y.receiveGate);if(!ee())return;let fe=Date.now();for(let le of Array.from(p.keys())){if(!ee())break;for(;ee();){let ve=p.get(le),Ee=ve?.get(I);if(!Ee||Ee.length===0){ve&&(ve.delete(I),ve.size===0&&p.delete(le));break}if(fe-Ee[0].receivedAt>1e4){Ee.shift();continue}if(Ee[0].admitted&&!Y.receiver)break;let Pe=Ee.shift();if(Ee.length===0&&(ve.delete(I),ve.size===0&&p.delete(le)),Pe.message.size>B(Y)){U(Pe.message,sf);continue}if(Pe.admitted||Y.receiver&&!Y.receiveGate&&!h.get(le)?.inlineQueues.has(I)){let De;try{De=of(Pe.data,Pe.message.format,!1)}catch{ve&&(ve.delete(I),ve.size===0&&p.delete(le)),L(le,rf);break}af(Y,De,le,Pe.message.metadata)}else{let De={...K(Pe.message),kind:"inline",queueKey:I,state:{phase:"pending",data:Pe.data}};ce(De,!0)&&(ge(le,I),ae(De))}}}},Ie=(I,Y)=>{let ee=c.get(I.type);if(!ee)return Y!==void 0&&z(I.peerId,Y,Pa,"unregistered action"),null;let fe=ee.receiveScope?.(I.peerId,I.metadata);return fe===null||fe?.[1].aborted?(Y!==void 0&&z(I.peerId,Y,Pa,"unexpected response"),null):I.size>B(ee)?(U(I,sf,fe,Y),null):[ee,fe]},Ue=I=>{for(let ee of u.get(I)?.values()??[])ee.fail(A());u.delete(I),d.delete(I),p.delete(I);let Y=h.get(I);if(Y){for(let ee of Array.from(Y.bulkTransfers.values()))Q(ee);for(let ee of Array.from(Y.inlineQueues.values()))ee.slice().forEach(fe=>{Q(fe)})}x()},N=(I,Y)=>new Promise((ee,fe)=>{let le=()=>{try{r(Y)}catch(Ee){fe(Ee)}};if(Y.aborted){le();return}let ve=new AbortController;Y.addEventListener("abort",le,{once:!0,signal:ve.signal}),I.then(ee,fe).finally(()=>{ve.abort()})}),M=async(I,Y,ee,fe,le,ve,Ee,Pe,De)=>{ee();let ot=Ee??I.waitForDrain(fe);if(ot!==!0){if(!await ot)throw r(fe),Rn("disconnected","data channel stopped draining");ee()}Pe?.();try{I.sendFrame(Y,le,ve)}catch{let $=A();throw De?.($),$}},j=async(I,Y,ee,fe,le,ve,Ee,Pe,De)=>{let{promise:ot,resolve:$,reject:Ne}=Promise.withResolvers();ot.catch(et);let Fe=u.get(I)??new Map;if(Fe.has(fe))throw Ve("action transfer id in use");u.set(I,Fe);let Ye=(ut,ht=!1,Dt)=>{if(Ww(Te))return;let w=!0;if(Te.phase==="offering"){w=Te.sent,clearTimeout(Te.timer),Te={phase:"failed",error:ut,fromReceiver:ht,didSendOffer:Dt??w},Ne(ut);return}Te={phase:"failed",error:ut,fromReceiver:ht,didSendOffer:Dt??w}},Te={phase:"offering",sent:!1,timer:Ey(()=>Te.phase==="offering"?Te.lastSeen:0,()=>Ye(Rn("timeout","action offer timed out")),ut=>{Te.phase==="offering"?Te.timer=ut:clearTimeout(ut)}),lastSeen:Date.now()},xe=()=>Te,We=()=>{if(Te.phase==="failed")throw Te.error;try{if(r(De),!Y.isOpen)throw A()}catch(ut){throw Ye(ut),ut}};Fe.set(fe,{accept:()=>Te.phase==="offering"&&Te.sent?(clearTimeout(Te.timer),Te={phase:"streaming"},$(),!0):!1,fail:(ut,ht=!1)=>{Ye(ut,ht)},touch:()=>{Te.phase==="offering"&&(Te.lastSeen=Date.now())}});let je=De?new AbortController:null;je&&De&&De.addEventListener("abort",()=>{try{r(De)}catch(ut){Ye(ut)}},{once:!0,signal:je.signal});try{let ut=(Y.maxBulkFrameBytes??16384)>=65536,ht=ut?My:Sy,Dt=ee;ut&&(Dt=ee.slice(),Dt[1]=Dt[1]|Nw),await M(Y,Dt,We,De,fe,!0,void 0,()=>{Te.phase==="offering"&&(Te.sent=!0)},w=>{Ye(w,!1,!1)}),await ot;for(let w=0;w<ve;w+=ht){We();let pe=Math.min(ht,ve-w),ue=Ty(Qd,fe,co+pe);Tu(ue).setFloat64(Es,w),ue.set(le instanceof Uint8Array?le.subarray(w,w+pe):new Uint8Array(await le.slice(w,w+pe).arrayBuffer()),co),await M(Y,ue,We,De,fe),Fe.forEach(Ae=>Ae.touch()),Pe?.((w+pe)/ve,I,Ee)}We(),xe().phase==="streaming"&&(Te={phase:"done"})}catch(ut){Ye(ut);let ht=xe();throw ht.phase==="failed"&&ht.didSendOffer&&!ht.fromReceiver&&Y.isOpen&&Y.bufferedAmount<=wy&&F(I,Y,fe,Mu),ht.phase==="failed"?ht.error:ut}finally{let ut=xe();ut.phase==="offering"&&clearTimeout(ut.timer),je?.abort(),Fe.delete(fe),!Fe.size&&u.get(I)===Fe&&u.delete(I)}},H=(I,Y,ee,fe)=>{if(Y.length<Es||(ee===ef||ee===Mu)&&Y.length!==Es||ee===Pa&&Y.length>206){L(I,rs("control"));return}let le=fe.getUint32(2);if(ee===ef){let xe=u.get(I);xe?.get(le)?.accept()&&xe.forEach(We=>We.touch());return}if(ee===Pa){u.get(I)?.get(le)?.fail(Rn("rejected",Ei(Y.subarray(Es))),!0);return}if(ee===Mu){let xe=h.get(I)?.bulkTransfers.get(le);xe&&(Q(xe),xe.scope?.[3]("response cancelled by sender")),x();return}let ve=Y.length>=co?fe.getFloat64(Es):NaN,Ee=Y.subarray(co),Pe=h.get(I)?.bulkTransfers.get(le);if(!Pe)return;let De=Pe.message.size,ot=Pe.chunkSize;if(!wu[Pe.state.phase].active||!Number.isSafeInteger(ve)||ve<0||ve>=De||ve%ot!==0||!Ee.length||Ee.length!==Math.min(ot,De-ve)){L(I,rs("chunk"));return}let $=Be(Pe);if(!$)return;let Ne=ve/ot,Fe=Ne>>>3,Ye=1<<(Ne&7);if(($.seenChunks[Fe]&Ye)!==0){L(I,rs("chunk"));return}$.seenChunks[Fe]|=Ye,$.data.set(Ee,ve),$.offset+=Ee.length;let Te=Date.now();Pe.lastSeenAt=Te;for(let xe of y)xe.state.phase==="queued"&&c.get(xe.message.type)?.receiver&&(xe.lastSeenAt=Te);if($.offset===De){let xe=c.get(Pe.message.type);xe?.receiver?Le(Pe,xe,$.data,!1):de(Pe),x()}else{let xe=c.get(Pe.message.type);xe&&Cy(xe,$.offset/De,I,Pe.message.metadata)}};return{makeWireAction:(I,Y={})=>{let ee=!!Y.sendToPending,fe=!!Y.receiveWhilePending,{maxPayloadBytes:le,receiveScope:ve}=Y,Ee=l.get(I);if(Ee){if(Ee.sendToPending!==ee||Ee.receiveWhilePending!==fe||Ee.maxPayloadBytes!==le||Ee.receiveScope!==ve)throw Ql(I);return Ee.action}let Pe=Gt(I);if(!I||I.includes("\0")||Pe.length>32)throw Ve("action type must be 1\u201332 non-null UTF-8 bytes");let De={...le===void 0?{}:{maxPayloadBytes:le},...ve?{receiveScope:ve}:{},receiver:null,receiveGate:null,onReject:null,onProgress:et};c.set(I,De);let ot={onMessage:$=>{De.receiver=$,Oe(I,De),x()},onReceive:$=>{De.receiveGate=$,$&&Oe(I,De),x()},onReject:$=>{De.onReject=$},onProgress:$=>{De.onProgress=$},send:async($,Ne,Fe,Ye,Te)=>{if(r(Te),$===void 0)throw Ve("action data cannot be undefined");let[xe,We]=Lg($),je=We instanceof Uint8Array?We.byteLength:We.size,ut=Fe===void 0?"":Pt(Fe),ht=Fe===void 0?0:ga(ut);if(ht>16384-nf)throw Ve("action metadata is too large");let Dt=tf+ht+je<=16384,w=Dt?0:S++>>>0,pe=Dt?tf:nf,ue=new Uint8Array(pe+ht+(Dt?je:0));ue[0]=3,ue[1]=(Dt?Su:Ca)|xe<<4,ue.set(Pe,2);let Ae=Tu(ue);Ae.setUint16(34,ht),Dt||(Ae.setUint32(36,w),Ae.setFloat64(40,je)),ht>0&&Md(ut,ue.subarray(pe,pe+ht)),Dt&&ue.set(We instanceof Uint8Array?We:new Uint8Array(await We.arrayBuffer()),pe+ht);let Ce=Ne!=null;if(!Ce&&Dt&&!ee&&s){let $e=s(ue,st=>Ye?.(1,st,Fe),Te);if(typeof $e=="boolean"?$e:await $e)return}let He=Ce?[Ne].flat():e(ee),qe=[...new Set(He)];if(Ce&&qe.length===0)throw Rn("disconnected","target peer list must not be empty");let Ze=[];for(let $e of qe){let st=n($e,ee);if(!st||!st.isOpen){if(Ce)throw Rn("disconnected",xa($e));continue}Ze.push([$e,st])}let Ke=[],Je=$e=>{$e.catch(et),Ke.push($e)};for(let[$e,st]of Ze)if(Dt){r(Te);let Ge=d.get($e),bt=Ge?void 0:st.waitForDrain(Te);if(bt===!0){try{st.sendFrame(ue)}catch{throw A()}Ye?.(1,$e,Fe);continue}let yt=(async()=>{await Ge,await M(st,ue,()=>{if(r(Te),!st.isOpen)throw A()},Te,void 0,void 0,bt),Ye?.(1,$e,Fe)})(),gt=yt.catch(et).finally(()=>{d.get($e)===gt&&d.delete($e)});d.set($e,gt),Je(Ge&&Te?N(yt,Te):yt)}else Je(j($e,st,ue,w,We,je,Fe,Ye,Te));Ke.length>0&&await $t(Ke)}};return l.set(I,{sendToPending:ee,receiveWhilePending:fe,maxPayloadBytes:le,receiveScope:ve,action:ot}),ot},handleData:(I,Y)=>{if(Y.byteLength<2||Y.byteLength>65536){L(I,v);return}let ee=new Uint8Array(Y);if(ee[0]!==3){L(I,"incompatible action protocol version");return}let fe=ee[1]&15,le=ee[1]>>>4&3,ve=ee[1]>>>6,Ee=Tu(ee);if(fe>Mu||le>Ry||ve>(fe===Ca?1:0)||fe>Ca&&le!==Hw||fe!==Qd&&ee.length>16384){L(I,v);return}if(fe>=Qd){H(I,ee,fe,Ee);return}let Pe=fe===Su?tf:nf;if(ee.length<Pe){L(I,rs("header"));return}let De=qw(ee),ot=l.get(De);if(!ot&&o&&(o(De),ot=l.get(De)),!t(I,!!ot?.receiveWhilePending))return;let $=Ee.getUint16(34),Ne=Pe+$,Fe=fe===Su?ee.length-Ne:Ee.getFloat64(40),Ye=fe===Ca?Ee.getUint32(36):0;if(!De||Ne>ee.length||!Number.isSafeInteger(Fe)||Fe<0||fe===Ca&&(Fe===0||Ne!==ee.length)){L(I,rs("proposal"));return}let Te;try{$&&(Te=Ln(Ei(ee.subarray(Pe,Ne))))}catch{L(I,rs("metadata"));return}let xe={peerId:I,type:De,format:le,size:Fe,metadata:Te};if(fe===Su){let ut=ee.subarray(Ne),ht=Ie(xe);if(!ht)return;let[Dt,w]=ht,pe=w?`${De}\0${w[0]}`:De,ue=!!(w?w[2]:Dt.receiveGate);if(Dt.receiver&&!ue&&!h.get(I)?.inlineQueues.has(pe)){let Ce;try{Ce=of(ut,le,!0)}catch{L(I,rf);return}af(Dt,Ce,I,Te);return}if(!Dt.receiver&&!ue&&!h.get(I)?.inlineQueues.has(pe)){V(xe,ut);return}let Ae={...K(xe,w),kind:"inline",queueKey:pe,state:{phase:"pending",data:ut.slice()}};ce(Ae,!0)&&(ge(I,pe),ae(Ae));return}if(h.get(I)?.bulkTransfers.has(Ye)){L(I,"duplicate action offer");return}let We=Ie(xe,Ye);if(!We)return;let je={...K(xe,We[1]),kind:"bulk",transferId:Ye,chunkSize:ve===1?My:Sy,state:{phase:"closed"}};ce(je)&&x()},clearPeer:Ue}};var Yw=1e4,$w=(n,e,t=Yw)=>e?.aborted?!1:n.readyState!=="open"||n.bufferedAmount<=(n.bufferedAmountLowThreshold??0)?n.readyState==="open":new Promise(i=>{let s=!1,r=null,o=new AbortController,a=()=>u(!0),l=()=>u(!1),c=d=>{n[d]("bufferedamountlow",a),n[d]("close",l),n[d]("error",l)},u=d=>{s||(s=!0,c("removeEventListener"),o.abort(),r=Et(r),i(d))};if(r=setTimeout(()=>u(!1),t),Nt(r),c("addEventListener"),e?.addEventListener("abort",l,{once:!0,signal:o.signal}),n.readyState!=="open"||e?.aborted){u(!1);return}n.bufferedAmount<=(n.bufferedAmountLowThreshold??0)&&u(!0)}),Iy=(n,e=40,t=150,i)=>{if(n.isDead)return i?.(),et;n.setHandlers({connect:et,data:et,stream:et,close:et,error:et});let s=n.channel;if(!s||s.readyState!=="open")return n.destroy(),i?.(),et;let r=typeof s.addEventListener=="function",o,a=()=>{switch(o.phase){case"done":return;case"grace-hold":Et(o.graceTimer),Et(o.capTimer);break;case"draining":Et(o.capTimer);break;default:vt(o)}o={phase:"done"},r&&(s.removeEventListener("bufferedamountlow",c),s.removeEventListener("close",a),s.removeEventListener("error",a)),n.destroy(),i?.()},l=()=>s.readyState!=="open"||typeof s.bufferedAmount!="number"||s.bufferedAmount<=0,c=()=>{o.phase==="draining"&&l()&&a()},u=setTimeout(a,Math.max(e,t));if(Nt(u),e>0){let d=setTimeout(()=>{o.phase==="grace-hold"&&(o={phase:"draining",capTimer:o.capTimer},c())},e);Nt(d),o={phase:"grace-hold",graceTimer:d,capTimer:u}}else o={phase:"draining",capTimer:u};if(r){try{s.bufferedAmountLowThreshold=0}catch{}s.addEventListener("bufferedamountlow",c),s.addEventListener("close",a),s.addEventListener("error",a)}return e<=0&&c(),a},Dy=(n,e)=>({get isOpen(){let t=n.channel?.readyState;return(!e||e())&&!n.isDead&&t!=="closing"&&t!=="closed"},get bufferedAmount(){return typeof n.channel?.bufferedAmount=="number"?n.channel.bufferedAmount:0},get maxBulkFrameBytes(){let t=n.connection?.sctp?.maxMessageSize;return typeof t=="number"&&Number.isFinite(t)&&t>=65536?65536:16384},sendFrame:t=>{n.sendData(t)},waitForDrain:t=>t?.aborted||e&&!e()||n.isDead?!1:n.channel?$w(n.channel,t):!0,close:()=>n.destroy()});var Ly=["offer","answer","candidate"],Kw=131072,Jw=64,Zw=65536,jw=4096,Qw=256;var e1=6e4,t1=/^[0-9A-Za-z]{20}$/,n1=/^[\w.~:!-]{1,64}$/,ky=(n,e,t)=>`${n}|${e}|${t}`,i1=(n,e)=>typeof n=="string"&&n.length>0&&n.length<=e&&n1.test(n),Cu=n=>typeof n=="string"&&t1.test(n),s1=n=>i1(n,Jw),r1=n=>{if(typeof n=="string"){if(n.length>Kw)return null;try{let e=Ln(n);return gn(e)?e:null}catch{return null}}return gn(n)?n:null},Da=(n,e)=>typeof n[e]=="string"&&n[e]?n[e]:void 0,Uy=n=>!!(n&&typeof n=="object"&&typeof n.signal=="function"&&typeof n.destroy=="function"&&typeof n.setHandlers=="function"),o1=n=>{let e=r1(n);if(!e)return null;let t=typeof n=="string",i=Ly.some(s=>s in e);return"peerId"in e&&!Cu(e.peerId)||(i||e.offerId!==void 0)&&!s1(e.offerId)||Ly.some(s=>{if(!(s in e))return!1;let r=e[s];return typeof r!="string"||r===""||r.length>(s==="candidate"?jw:Zw)})||"peer"in e&&(t||e.peer!==void 0&&!Uy(e.peer))?null:[Da(e,"peerId")??"",Da(e,"offer"),Da(e,"answer"),Da(e,"candidate"),Da(e,"offerId"),Uy(e.peer)?e.peer:void 0]},a1=n=>ba([...n.turnConfig??[],...n.rtcConfig?.iceServers??[]],/^turns?:/i),Ny=n=>n==="closed"||n==="failed",hf=n=>{let{connection:e,channel:t}=n;return n.isDead||Ny(e.connectionState)||Ny(e.iceConnectionState)||t?.readyState==="closing"||t?.readyState==="closed"?"stale":!t||t.readyState!=="open"?"transient":"live"},c1=23333,l1=57333,Fy=12,u1=7533,h1=23333,By=n=>!n||n.phase==="exhausted",d1=n=>n?.phase==="retrying"||n?.phase==="exhausted",lf=n=>{for(let e=0;e<n.length;e++){let t=n[e];t?.phase==="retrying"&&Et(t.retryTimer),n[e]=void 0}n.length=0},f1=n=>{for(let e=0;e<n.length;e++){let t=n[e];if(t)switch(t.phase){case"reserved":n[e]=void 0;break;case"retrying":Et(t.retryTimer),n[e]={phase:"exhausted",sendCandidate:t.sendCandidate};break;case"exhausted":break;default:vt(t)}}},p1=(n,e)=>{let t=n.relaySlots[e];t&&(t.phase==="retrying"&&Et(t.retryTimer),n.relaySlots[e]=void 0)},Eu=(n,e)=>{n?.relaySlots[e]?.phase==="reserved"&&(n.relaySlots[e]=void 0)},Ri=(n,e,t)=>(n.outbound.phase==="advertising"||n.outbound.phase==="answered")&&(!e||n.outbound.peer===e)&&(t===void 0||n.outbound.offerId===t),uf=n=>{switch(n.outbound.phase){case"idle":return n.relaySlots.some(Boolean);case"allocating":case"advertising":case"answered":return!0;default:return vt(n.outbound)}},m1=(n,e)=>{let t=0;for(let[i,s]of n)i===e||s.connection.phase==="connected"||((s.outbound.phase==="allocating"||Ri(s)&&!s.outbound.peer.isDead)&&t++,s.inbound.phase==="answering"&&!s.inbound.peer.isDead&&t++);return t},Oy=n=>n.connection.phase==="disconnected"&&n.inbound.phase==="idle"&&!uf(n),si=n=>{for(let[e,t]of n)Oy(t)&&n.delete(e)},Ru=new WeakMap,as=n=>{n&&!n.isDead&&n.destroy()},Ua=n=>{Ru.delete(n),n.inbound.phase==="answering"&&Et(n.inbound.expiryTimer),n.inbound={phase:"idle"}},Au=(n,e)=>{n.inbound.phase==="answering"&&n.inbound.peer===e&&(Ua(n),n.connectedPeer!==e&&as(e))},zy=(n,e)=>{n.inbound.phase==="answering"&&n.inbound.peer!==e&&as(n.inbound.peer),Ua(n),n.connection={phase:"connected",peer:e,unhealthySince:null}},df=(n,e)=>{n?.connection.phase==="connected"&&n.connection.peer===e&&(n.connection={phase:"disconnected"})},La=n=>{if(n.connection.phase!=="connected")return;let{peer:e}=n.connection;n.connection={phase:"disconnected"},as(e)},Ci=n=>{switch(Ru.delete(n),lf(n.relaySlots),n.outbound.phase){case"idle":case"allocating":break;case"advertising":case"answered":Et(n.outbound.expiryTimer),n.outbound.peer!==n.connectedPeer&&as(n.outbound.peer);break;default:vt(n.outbound)}n.outbound={phase:"idle"},n.didReportFailure=!1},g1=()=>({outbound:{phase:"idle"},inbound:{phase:"idle"},connection:{phase:"disconnected"},relaySlots:[],didReportFailure:!1,get offerPeer(){return Ri(this)?this.outbound.peer:null},get answeringPeer(){return this.inbound.phase==="answering"?this.inbound.peer:null},get connectedPeer(){return this.connection.phase==="connected"?this.connection.peer:null}}),lo=(n,e)=>{let t=n.get(e);if(t)return t;if(n.size>=Qw){let s,r;for(let[a,l]of n){if(Oy(l)){s=a;break}r===void 0&&l.connection.phase==="disconnected"&&(r=a)}let o=s??r;if(o!==void 0){let a=n.get(o);a&&(as(a.answeringPeer),Ci(a),Ua(a)),n.delete(o)}}let i=g1();return n.set(e,i),i},Vy=n=>{let{appId:e,getRoomId:t,config:i,peerStates:s,getRootTopicPlaintext:r,rootTopicP:o,selfTopicP:a,toPlain:l,toCipher:c,isLeaving:u,onError:d,checkoutOffers:h,claimLeasedOffer:p,reclaimLeasedOffer:y,encryptOffer:g,initPeer:m,connectPeer:f,disconnectPeer:S,announceIntervals:T,announceIntervalMs:_,getSelfIdNow:R,selfIdP:P,onPeerDiscovered:D,shouldConnectPeer:A}=n,v=[],b=an(512),B=an(512),G=new Map,L=()=>P,F=q=>wa(_a(r(),q)),z=q=>m1(s,q)>=64,U=(q,se)=>{if(u()||q.connection.phase==="connected"||q.didReportFailure)return;q.didReportFailure=!0;let ge=a1(i);d?.({code:"peer-connect-failed",peerId:se,turnConfigured:ge,message:`could not connect to peer ${se} after exchanging SDP; ${ge?"verify TURN server URLs and credentials":"configure TURN via turnConfig or rtcConfig.iceServers"}`,appId:e,roomId:t()})},W=(q,se,ge)=>{let x=`${q}:${se}`,te=Date.now(),be=b.get(x);be!==void 0&&te-be<e1||(b.set(x,te),d?.({code:"decrypt-failed",peerId:q,stage:se,message:`failed to decrypt ${se} (incorrect password or corrupted signal)`,appId:e,roomId:t(),cause:ge}))},k=(q,se)=>{let ge=setTimeout(()=>{let x=s.get(q);!x||x.connection.phase==="connected"||x.inbound.phase!=="answering"||x.inbound.peer!==se||(x.inbound.didSendAnswer&&U(x,q),Au(x,se),si(s))},h1);return Nt(ge),ge},X=(q,se,ge=l1)=>{let x=setTimeout(()=>{let te=s.get(q);!te||te.connection.phase==="connected"||!Ri(te,void 0,se)||(te.outbound.phase==="answered"&&U(te,q),Ci(te),si(s))},ge);return Nt(x),x},Q=(q,se,ge,x)=>{let te=()=>{q.offerPeer===ge&&q.connection.phase!=="connected"&&(q.outbound.phase==="answered"&&U(q,se),Ci(q)),S(ge,se),si(s)};ge.setHandlers({connect:()=>{B.delete(se),f(ge,se)},...x?{signal:x}:{},close:te,error:te})},Se=(q,se)=>{switch(q.outbound.phase){case"advertising":return Promise.resolve([q.outbound.peer,q.outbound.offerSdp,q.outbound.offerId]);case"allocating":return q.outbound.promise;case"answered":return Promise.resolve(null);case"idle":break;default:return vt(q.outbound)}if(z(se))return Promise.resolve(null);let ge=()=>u()||q.outbound.phase!=="allocating"||q.outbound.promise!==te,te=(async()=>{let be=R()??await L(),V;try{V=(await h(1,!1,(Ue,N)=>g(Ue,be,N),Fy))[0]}catch(Ue){if(ge())return null;throw Ue}if(!V){if(ge())return null;throw Ve("failed to allocate offer peer")}let{peer:K,offer:ae}=V,ce=V.offerId||ws(Fy);if(ge())return K.destroy(),null;let Oe=[],Ie=X(se,ce);return q.didReportFailure=!1,q.outbound={phase:"advertising",peer:K,offerId:ce,offerSdp:ae,expiryTimer:Ie,bufferedCandidates:Oe},Q(q,se,K,Ue=>{if(q.connection.phase!=="connected"&&Ri(q,K,ce)){q.outbound.bufferedCandidates.push(Ue);for(let N of q.relaySlots)d1(N)&&N.sendCandidate(Ue)}}),[K,ae,ce]})().finally(()=>{q.outbound.phase==="allocating"&&q.outbound.promise===te&&(q.outbound={phase:"idle"})});return q.outbound={phase:"allocating",promise:te},te},Me=(q,se,ge,x)=>{let te=[];Ri(q)?(Et(q.outbound.expiryTimer),q.outbound.peer===ge&&q.outbound.offerId===x?(te=q.outbound.bufferedCandidates,f1(q.relaySlots)):(lf(q.relaySlots),q.connectedPeer!==q.outbound.peer&&as(q.outbound.peer))):lf(q.relaySlots),q.outbound={phase:"answered",peer:ge,offerId:x,expiryTimer:X(se,x,c1),bufferedCandidates:te}},Re=async(q,se,ge,x=0)=>{let te=s.get(se);if(!te||te.connection.phase==="connected"||te.inbound.phase!=="idle"||te.outbound.phase==="answered"){Eu(te,q);return}if(te.relaySlots[q]?.phase!=="reserved")return;let be,V,K;try{[be,V,K]=await $t([F(se),Se(te,se),L()])}catch(M){throw Eu(te,q),si(s),M}if(!V){Eu(te,q);return}if(u()){Ci(te);return}if((M=>M.connection.phase==="connected")(te)||te.inbound.phase!=="idle"||te.outbound.phase!=="advertising"||te.relaySlots[q]?.phase!=="reserved"){Eu(te,q);return}let[ce,Oe,Ie]=V,Ue=M=>{u()||te.connection.phase==="connected"||!Ri(te,ce,Ie)||M.type!=="candidate"||c(M,K,Ie).then(j=>{!u()&&te.connection.phase!=="connected"&&Ri(te,ce,Ie)&&ge(be,Pt({peerId:K,offerId:Ie,candidate:j.sdp}))}).catch(et)},N=setTimeout(()=>{if(x>=2||u()||te.connection.phase==="connected"||te.inbound.phase!=="idle"||te.outbound.phase!=="advertising"||te.outbound.peer!==ce||te.outbound.offerId!==Ie){let M=s.get(se);M&&M.connection.phase!=="connected"&&(x>=2&&Ri(M,ce,Ie)?M.relaySlots[q]={phase:"exhausted",sendCandidate:Ue}:p1(M,q),si(s));return}te.relaySlots[q]={phase:"reserved"},Re(q,se,ge,x+1).catch(M=>{u()||ii("signal",M)})},x===0&&T[q]===void 0?2e3:(T[q]??_)*.9);Nt(N),ge(be,Pt({peerId:K,offerId:Ie,offer:Oe})),te.relaySlots[q]={phase:"retrying",retryTimer:N,sendCandidate:Ue},te.outbound.bufferedCandidates.forEach(Ue)},ye=async(q,se,ge,x,te,be)=>{if(q.inbound.phase!=="answering"||q.inbound.peer.isDead||q.inbound.replay.offer!==x||q.inbound.replay.offerId!==te)return;let{replay:V}=q.inbound,K=V.lastSentAt[se];if(K!==void 0&&Date.now()-K<1e3)return;V.lastSentAt[se]=Date.now();let ae=await F(ge);if(!u()&&q.connection.phase!=="connected"&&q.inbound.phase==="answering"&&q.inbound.replay===V){let ce=Oe=>{be(ae,Oe)};V.relays[se]=ce,V.messages.forEach(ce)}},Be=(q,se,ge)=>{let x=`${q}|${ge}|${se}`,te=G.get(x);if(te)return te;let be=l({type:"offer",sdp:se},q,ge).catch(V=>(W(q,"offer",V),null)).finally(()=>{G.delete(x)});return G.set(x,be),be},de=async(q,se,ge,x,te)=>{if(!x)return;let be=R()??await L();if(A&&!A(se,"inbound"))return;let V=s.get(se);if(V&&(V.inbound.phase==="answering"||V.outbound.phase==="answered"))return ye(V,q,se,ge,x,te);if(V&&uf(V)&&be<se||z(se))return;let K=await Be(se,ge,x);if(!K||u())return;let ae=lo(s,se);if(ae.connection.phase==="connected")return;if(ae.inbound.phase==="answering"||ae.outbound.phase==="answered")return ye(ae,q,se,ge,x,te);if(uf(ae)){if(be<se)return;Ci(ae)}if(z(se)){si(s);return}let ce=m(!1,i),Oe={offer:ge,offerId:x,messages:[],lastSentAt:[],relays:[]};Oe.lastSentAt[q]=Date.now();let Ie=k(se,ce),Ue=[];ae.didReportFailure=!1,ae.inbound={phase:"answering",peer:ce,offerId:x,expiryTimer:Ie,didSendAnswer:!1,replay:Oe};let N=ne=>!u()&&ne.inbound.phase==="answering"&&ne.inbound.peer===ce&&!ce.isDead,M=()=>{ae.inbound.phase==="answering"&&ae.inbound.peer===ce&&ae.connection.phase!=="connected"&&ae.inbound.didSendAnswer&&U(ae,se),Au(ae,ce),S(ce,se),si(s)};if(ce.setHandlers({connect:()=>{B.delete(se),f(ce,se)},close:M,error:M}),ce.isDead){Au(ae,ce),si(s);return}let j=await F(se);if(!N(ae)||ae.inbound.replay!==Oe)return;Oe.relays[q]=ne=>{te(j,ne)};let H=Promise.resolve(),ie=ne=>{H=H.then(async()=>{let I=await c(ne,be,x);if(!N(ae))return;let Y=ne.type==="answer",ee=Pt({peerId:be,offerId:x,...Y?{answer:I.sdp}:{candidate:I.sdp}}),fe=Date.now();if(Oe.messages.push(ee),Oe.relays.forEach((le,ve)=>{le&&(Oe.lastSentAt[ve]=fe,le(ee))}),Y&&Ue){ae.inbound.didSendAnswer=!0;let le=Ue;Ue=null,le.forEach(ie)}}).catch(et)};ce.setHandlers({signal:ne=>{!N(ae)||ne.type!=="answer"&&ne.type!=="candidate"||(ne.type==="candidate"&&Ue?Ue.push(ne):ie(ne))}}),await ce.signal(K)},J=async(q,se,ge,x)=>{if(!ge)return;let te=s.get(q);if(!x&&!te?.offerPeer&&!te?.answeringPeer)return;let be;try{be=await l({type:su,sdp:se},q,ge)}catch{return}let V=s.get(q),K=x&&!x.isDead?x:V&&Ri(V,void 0,ge)?V.outbound.peer:V?.inbound.phase==="answering"&&V.inbound.offerId===ge?V.inbound.peer:null;K&&!K.isDead&&K.signal(be)},we=async(q,se,ge,x)=>{if(!ge)return;if(A&&!A(q,x?"outbound":"inbound")){if(x)y(x),as(x);else{let ae=s.get(q);ae&&Ri(ae,void 0,ge)&&Ci(ae)}return}let te=R()??await L(),be;try{be=await l({type:"answer",sdp:se},q,ge)}catch(ae){x&&(y(x),as(x)),W(q,"answer",ae);return}if(x){if(!p(x)||x.isDead){as(x);return}let ae=lo(s,q);if(ae.connection.phase==="connected"||ae.outbound.phase==="answered"||ae.inbound.phase==="answering"&&!ae.inbound.peer.isDead&&te>q){x.destroy();return}ae.inbound.phase==="answering"&&Au(ae,ae.inbound.peer),Ci(ae),Me(ae,q,x,ge),Q(ae,q,x),x.signal(be);return}let V=s.get(q);if(!V||V.outbound.phase!=="advertising"||V.outbound.offerId!==ge||V.outbound.peer.isDead)return;let K=V.outbound.peer;Me(V,q,K,ge),K.signal(be)},Le=(q,se,ge,x)=>F(q).then(te=>{!u()&&ge.connection.phase!=="connected"&&ge.inbound.phase==="idle"&&ge.outbound.phase!=="answered"&&x(te,Pt({peerId:se}))});return{handleMessage:q=>async(se,ge,x)=>{try{if(u())return;v[q]=x;let te=o1(ge);if(!te)return;let[be,V,K,ae,ce,Oe]=te,Ie=R();if(!be||Ie&&be===Ie)return;let[Ue,N,M]=await $t([o,a,L()]);if(be===M||u()||se!==Ue&&se!==N)return;D?.(be,q,x);let j=s.get(be);if(j?.connection.phase==="connected"){let H=hf(j.connection.peer);if(H==="live"){j.connection.unhealthySince=null;return}if(H==="stale")La(j);else{let ie=Date.now();if(ie-(j.connection.unhealthySince??=ie)<u1)return;La(j)}}if(!V&&!K&&!ae){if(A&&!A(be,"outbound")||!s.has(be)&&z(be))return;let H=lo(s,be);if(H.inbound.phase!=="idle"||H.connection.phase==="connected"||H.outbound.phase==="answered")return;if(M>=be&&!H.offerPeer){let ie=Ru.get(H);ie||(ie=[],Ru.set(H,ie));let ne=ie[q];if(ne!==void 0&&Date.now()-ne<1e3)return;ie[q]=Date.now(),await Le(be,M,H,x);return}By(H.relaySlots[q])&&(H.relaySlots[q]={phase:"reserved"},await Re(q,be,x));return}if(V){await de(q,be,V,ce,x);return}if(ae){await J(be,ae,ce,Oe);return}K&&await we(be,K,ce,Oe)}catch(te){u()||ii("signal",te)}},dialPeer:q=>{Cu(q)&&L().then(se=>{if(u()||!q||q===se||A&&!A(q,"outbound")||!s.has(q)&&z(q))return;let ge=lo(s,q);if(ge.connection.phase==="connected"||ge.inbound.phase!=="idle"||ge.outbound.phase!=="idle"||!v.some(Boolean))return;let x=Date.now(),te=B.get(q);if(te&&x<te[1])return;let be=(te?.[0]??0)+1;B.set(q,[be,x+Math.min(6e4,2e3*2**(be-1))]),v.forEach((V,K)=>{V&&(se<q?ge.outbound.phase!=="answered"&&By(ge.relaySlots[K])&&(ge.relaySlots[K]={phase:"reserved"},Re(K,q,V).catch(ae=>{u()||ii("signal",ae)})):Le(q,se,ge,V).catch(et))})}).catch(se=>{u()||ii("signal",se)})}}};var y1=18e4,v1=20,Hy=Ve("room left while preparing offer"),Gy=n=>{let e=new WeakMap,t=new Set,i=!1,s=l=>{let c=e.get(l);c?.phase==="leased"&&Et(c.timer),t.delete(l),e.set(l,{phase:"closed"}),l.destroy()},r=l=>{if(i||l.isDead)return!1;let c=e.get(l);if(!c)return!0;switch(c.phase){case"leased":return Et(c.timer),t.delete(l),e.set(l,{phase:"claimed"}),!0;case"claimed":return!0;case"closed":return!1;default:return vt(c)}},o=l=>{e.get(l)?.phase==="leased"&&s(l)},a=(l,c,u,d=v1)=>{let h=async(p=!1)=>{if(i)throw Hy;let y=n(),g=ws(d);try{let m=await u(y,g);if(i)throw Hy;if(c){let f=setTimeout(()=>{e.get(y)?.phase==="leased"&&s(y)},y1);return Nt(f),e.set(y,{phase:"leased",timer:f}),t.add(y),{peer:y,offer:m,offerId:g,claim:()=>{r(y)},reclaim:()=>o(y)}}return{peer:y,offer:m,offerId:g}}catch(m){if(y.destroy(),!p&&!i)return h(!0);throw m}};return $t(tu(l,()=>h()))};return{checkout:a,getOffers:(l,c)=>a(l,!0,c),claimLeased:r,reclaimLeased:o,destroy:()=>{if(!i){i=!0;for(let l of Array.from(t))s(l)}}}};var x1=15e3,_1=150,b1=5e3,Wy="icecandidate",qy="icegatheringstatechange",S1="iceconnectionstatechange",Pu="offer",M1="answer",w1=/out of range/i,T1=128,E1=8192,ff=(n,e)=>{let{trickleIce:t,rtcConfig:i,rtcPolyfill:s,turnConfig:r}=e,o=[...i?.iceServers??A1,...r??[]],a=new(s??RTCPeerConnection)({...i,iceServers:o}),l,c,u,d=new Set,h=t!==!1,p=[],y=null,g=new WeakMap,m=(V,K)=>{let ae=g.get(V);ae||(ae=new Set,g.set(V,ae)),ae.add(K)},f={phase:"open"},S={phase:"idle"},T=0,_={phase:"unbound-idle"},R,P=[],D,A=[],v=null,b,B=null,G=n?new Promise(V=>{B=V}):void 0,L=V=>{if(B){let K=B;B=null,b=V,K(V)}},F=()=>{f.phase==="disconnected-grace"&&(Et(f.timer),f={phase:"open"})},z=()=>{f.phase!=="closed"&&(f.phase==="disconnected-grace"&&Et(f.timer),f={phase:"closed"},T+=1,S={phase:"idle"},L(),_.phase==="unbound-buffering"&&(Et(_.deadlineTimer),_.queue.length=0),_={phase:"closed"},R=void 0,P.length=0,D=void 0,A.length=0,p.length=0,d.forEach(V=>V()),c?.())},U=()=>(f.phase!=="closed"&&a.connectionState==="closed"&&z(),f.phase==="closed"),W=V=>{if(!U()){if(V.type===Pu){let K=B!==null;if(L(V),K&&!R&&!a.remoteDescription)return}R?R(V):P.push(V)}},k=V=>{if(!U()){if(R){let K=R;R=ae=>{K(ae),V(ae)};return}R=V;for(let K of P.splice(0)){if(U()||!R)break;R(K)}}},X=V=>({type:V.localDescription?.type??Pu,sdp:V.localDescription?.sdp??""}),Q=()=>a.remoteDescription?.sdp?.match(/a=ice-ufrag:(\S+)/)?.[1]??null,Se=V=>{if(!a.remoteDescription)return!1;let K=(a.remoteDescription.sdp?.match(/^m=/gm)??[]).length;if(typeof V.sdpMLineIndex=="number"&&K>0&&V.sdpMLineIndex>=K)return!1;let ae=Q();return!(ae&&V.usernameFragment&&V.usernameFragment!==ae)},Me=async V=>{try{return await a.addIceCandidate(V),!0}catch(K){if(K instanceof Error&&w1.test(K.message)&&typeof V.sdpMLineIndex=="number")return!1;throw K}},Re=V=>{U()||(p.length>=T1&&p.shift(),p.push(V))},ye=async()=>{if(U()||!a.remoteDescription||y&&(await y,U()||!a.remoteDescription)||!p.length)return;let V=(async()=>{let K=[];try{for(;!U()&&a.remoteDescription&&p.length>0;){let ae=Q();for(let ce of p.splice(0)){if(U())return;ae&&ce.usernameFragment&&ce.usernameFragment!==ae||(!Se(ce)||!await Me(ce))&&K.push(ce)}}}finally{if(!U()&&K.length>0){let ae=p.splice(0);for(let ce of[...K,...ae])Re(ce)}y=null}})();y=V,await V},Be=async V=>{if(y||!Se(V)){Re(V);return}await Me(V)||Re(V)},de=V=>{V.binaryType="arraybuffer",V.bufferedAmountLowThreshold=65535;let K=()=>{qn("excessive pre-handler data; disconnecting peer"),V.close(),a.close(),z()};V.onmessage=ae=>{if(v!==V||_.phase==="closed")return;let ce=ae.data,Oe=_.phase==="bound"?65536:17408;if(!(ce instanceof ArrayBuffer)&&!ArrayBuffer.isView(ce)||ce.byteLength>Oe){K();return}switch(_.phase){case"bound":_.handler(ce);break;case"unbound-idle":{let Ie=setTimeout(K,1e4);Nt(Ie),_={phase:"unbound-buffering",queue:[ce],deadlineTimer:Ie};break}case"unbound-buffering":if(_.queue.length>=64){K();return}_.queue.push(ce);break;default:vt(_)}},V.onopen=()=>{v===V&&!U()&&l?.()},V.onclose=()=>{v===V&&z()},V.onerror=({error:ae})=>{v!==V||U()||ae?.errorDetail==="sctp-failure"&&(ae.sctpCauseCode===12||/^User-Initiated Abort\b/.test(ae.message))||u?.(Bn(ae,"data channel error"))}},J=ba(o,/^turns?:/i),we=!J&&ba(o,/^stuns?:/i),Le=J?/\btyp relay\b/:we?/\btyp (?:srflx|relay|prflx)\b/:/\btyp (?:host|srflx|relay|prflx)\b/,q=async V=>(await new Promise(K=>{let ae=!1,ce=null,Oe=()=>{ae||(ae=!0,Et(M),Et(ce),V.removeEventListener(qy,Ue),V.removeEventListener(Wy,N),d.delete(Oe),K())},Ie=(j="")=>{if(ae)return;let H=`${V.localDescription?.sdp??""}
${j}`;Le.test(H)&&(Et(ce),ce=setTimeout(Oe,_1),Nt(ce))},Ue=()=>{V.iceGatheringState==="complete"||U()?Oe():Ie()},N=j=>{let{candidate:H}=j;H?Ie(H.candidate):Oe()},M=setTimeout(Oe,x1);Nt(M),d.add(Oe),V.addEventListener(qy,Ue),V.addEventListener(Wy,N),Ue()}),X(V)),se=()=>h?X(a):q(a),ge=async V=>{let K=await se();if(!(U()||V!==void 0&&T!==V))return W(K),K};n?(v=a.createDataChannel("data"),de(v)):a.ondatachannel=({channel:V})=>{v&&v!==V&&(v.onopen=v.onclose=v.onmessage=v.onerror=null,v.close()),v=V,de(V)};let x=async()=>{if(U()||S.phase!=="idle"||a.signalingState!=="stable"){U()&&L();return}let V=++T;S={phase:"making-offer",gen:V};try{return await a.setLocalDescription(),U()||T!==V?void 0:await ge(V)}catch(K){if(T!==V)return;L(),u?.(Bn(K,"failed to create local offer"))}finally{S.phase==="making-offer"&&S.gen===V&&(S={phase:"idle"})}};a.onnegotiationneeded=()=>{x()},a.onicecandidate=({candidate:V})=>{if(!h||!V||U())return;let K=typeof V.toJSON=="function"?V.toJSON():{candidate:V.candidate,sdpMid:V.sdpMid,sdpMLineIndex:V.sdpMLineIndex,usernameFragment:V.usernameFragment};W({type:su,sdp:JSON.stringify(K)})};let te=()=>a.connectionState==="disconnected"||a.iceConnectionState==="disconnected",be=()=>{if(f.phase==="closed")return;let V=a.connectionState,K=a.iceConnectionState;if(V==="failed"||V==="closed"||K==="failed"||K==="closed"){z();return}if(V==="connected"||V==="connecting"||K==="connected"||K==="completed"||K==="checking"){F();return}if(te()&&f.phase==="open"){let ae=setTimeout(()=>{f.phase==="disconnected-grace"&&(f={phase:"open"},te()&&z())},b1);Nt(ae),f={phase:"disconnected-grace",timer:ae}}};return a.onconnectionstatechange=be,a.addEventListener(S1,be),a.ontrack=V=>{let K=V.streams[0];K&&!U()&&(D?D(K):A.push(K))},n&&queueMicrotask(()=>{!U()&&S.phase==="idle"&&a.signalingState==="stable"&&!a.localDescription&&a.onnegotiationneeded?.(new Event("negotiationneeded"))}),{connection:a,get channel(){return v},get isDead(){return U()},getOffer:async()=>{if(n)return B!==null?G:b&&!a.remoteDescription?b:a.localDescription?.type===Pu?se():b},async signal(V){if(!U()){if(V.type==="candidate"){if(V.sdp.length>E1)return;try{let K=JSON.parse(V.sdp);K&&typeof K=="object"&&await Be(K)}catch(K){u?.(Bn(K,"failed to parse remote candidate"))}return}if(!(v?.readyState==="open"&&!V.sdp?.includes("a=rtpmap")))try{let K={...V};if(V.type===Pu){let ae=S.phase==="making-offer"||a.signalingState!=="stable"&&S.phase!=="applying-remote-answer";return ae&&n?void 0:(T+=1,S.phase==="making-offer"&&(S={phase:"idle"}),ae&&a.signalingState!=="stable"?await $t([a.setLocalDescription({type:"rollback"}),a.setRemoteDescription(K)]):await a.setRemoteDescription(K),await ye(),await a.setLocalDescription(),await ge())}if(V.type===M1){S={phase:"applying-remote-answer"};try{await a.setRemoteDescription(K),await ye()}finally{S.phase==="applying-remote-answer"&&(S={phase:"idle"})}}}catch(K){U()||u?.(Bn(K,"failed to apply remote signal"))}}},sendData:V=>{if(U()||!v||v.readyState==="closing"||v.readyState==="closed")throw Ve(Ai);v.send(V)},destroy:()=>{F(),L(),v?.close(),a.connectionState!=="closed"&&a.close(),z()},setHandlers:V=>{if("connect"in V&&(l=V.connect),"close"in V&&(c=V.close),"error"in V&&(u=V.error),"data"in V&&_.phase!=="closed"){let K=V.data;if(K){let ae=[];_.phase==="unbound-buffering"&&(Et(_.deadlineTimer),ae=_.queue.splice(0)),_={phase:"bound",handler:K};for(let ce of ae){if(_.phase!=="bound")break;_.handler(ce)}}else _.phase==="unbound-buffering"&&Et(_.deadlineTimer),_={phase:"unbound-idle"}}if(V.signal&&k(V.signal),"stream"in V&&!U()&&(D=V.stream,D))for(let K of A.splice(0)){if(U()||!D)break;D(K)}},addStream:V=>{V.getTracks().forEach(K=>{let ae=a.addTrack(K,V);ae&&m(V,ae)})},removeStream:V=>{let K=g.get(V);if(K){g.delete(V),K.forEach(ce=>a.removeTrack(ce));return}let ae=V.getTracks();a.getSenders().forEach(ce=>{ce.track&&ae.includes(ce.track)&&a.removeTrack(ce)})},addTrack:(V,K)=>{let ae=a.addTrack(V,K);ae&&K&&m(K,ae)},removeTrack:(V,K)=>{let ae=a.getSenders().find(ce=>ce.track===V);ae&&(K&&g.get(K)?.delete(ae),a.removeTrack(ae))},replaceTrack:(V,K)=>{let ae=a.getSenders().find(ce=>ce.track===V);if(ae)return ae.replaceTrack(K)}}},A1=[...tu(3,(n,e)=>`stun:stun${e||""}.l.google.com:19302`),"stun:stun.cloudflare.com:3478"].map(n=>({urls:n}));var R1=64,Iu="request failed",Xy=n=>gn(n)&&typeof n.r=="string"?n:null,pf=n=>{let e=Xy(n);return e?[e.r,Object.hasOwn(e,"m")?e.m:void 0]:null},C1=n=>{let e=Xy(n);return e?[e.r,typeof e.e=="string"?e.e:void 0]:null},uo=(n,e)=>e===void 0?n:{...n,metadata:e},P1=(n,e)=>n?{[jl]:n,...e===void 0?{}:{m:e}}:e,mf=n=>{if(gn(n)&&jl in n){let e=n[jl];return[au(e)?e:void 0,Object.hasOwn(n,"m")?n.m:void 0]}return[void 0,n]},I1=n=>{if(n===void 0)return[];let e=[n].flat().filter(Boolean);if(e.length===0)throw Ve("action roles must contain at least one non-empty role name");return[...new Set(e)].sort()},D1=(n,e)=>n.length===e.length&&n.every((t,i)=>t===e[i]),Yy=n=>{let e=n.getTransport,t=R=>n.getPeerUserId?n.getPeerUserId(R):R,i=R=>n.getPeerRoles?[...n.getPeerRoles(R)]:[],s=R=>!!e(R,!1)?.isOpen,r=Object.create(null),o=new Map,a=new Map,l=new Map,{makeWireAction:c,handleData:u,clearPeer:d}=Py({resolveTransport:e,getPeerIds:n.getPeerIds,canReceiveFromPeer:n.canReceiveFromPeer,onPeerError:n.onPeerError,...n.broadcastInline?{broadcastInline:n.broadcastInline}:{},...n.onUnknownType?{onUnknownType:n.onUnknownType}:{},...n.maxReceiveBytes===void 0?{}:{maxReceiveBytes:n.maxReceiveBytes}}),h=(R,P)=>R?(D,A)=>{let v=R(D,uo({peerId:A,userId:t(A)},P));v&&typeof v.then=="function"&&Promise.resolve(v).catch(b=>ii("progress handler",b))}:void 0,p=(R,P={})=>{let D=R.startsWith("@_")?R:`@_${R}`,A=!!P.sendToPending,v=c(D,P),b=o.get(D);if(b)return b;let[B,G,,L]=ni("progress handler"),[F,z]=ni("internal action handler",X=>{v.onMessage(X?(Q,Se,Me)=>{z(Q,uo({peerId:Se,userId:t(Se)},Me))}:null)}),[U,W]=Zl("onReceive",X=>{v.onReceive(X?Q=>X(uo({peerId:Q.peerId,userId:t(Q.peerId),byteLength:Q.byteLength,signal:Q.signal},Q.metadata)):null)});v.onProgress((X,Q,Se)=>{L()&&G(X,uo({peerId:Q,userId:t(Q)},Se))});let k=is({send:(X,Q={})=>v.send(X,n.resolveSendTarget?n.resolveSendTarget(Q.target,A):Q.target,Q.metadata,h(Q.onProgress,Q.metadata),Q.signal),onMessage:(X,Q)=>F(X,Q),onReceiveProgress:(X,Q)=>B(X,Q),onReceive:(X,Q)=>U(X??W(),Q)},["onMessage","onReceive","onReceiveProgress"]);return o.set(D,k),k},y=R=>{let P=R.state;switch(P.phase){case"done":return!1;case"preparing":return R.state={phase:"done"},a.delete(R.requestId),P.controller.abort(),!0;case"active":return R.state={phase:"done"},Et(P.timer),a.delete(R.requestId),P.controller.abort(),!0;default:return vt(P)}},g=R=>R.state.phase==="done",m=(R,P)=>{if(R.state.phase!=="preparing")return!1;let D=null;return P!==void 0&&(D=setTimeout(()=>{R.state.phase==="active"&&R.reject(Rn("timeout","request timed out"))},P),Nt(D)),R.state={phase:"active",controller:R.state.controller,timer:D},!0},f=(R,P)=>{d(R);let D=l.get(R);D&&(l.delete(R),D.forEach(v=>v.abort()));let A=Rn("disconnected",An(P,Ai));for(let v of Array.from(a.values()))if(v.peerId===R)switch(v.state.phase){case"preparing":case"active":v.reject(A);break;case"done":break;default:vt(v.state)}},S=(R,P)=>{let D=C1(P),A=D?a.get(D[0]):void 0;return D&&A&&A.state.phase==="active"&&A.peerId===R?[D,A]:null},T=c("@_response",{receiveScope:(R,P)=>{let D=S(R,P);if(!D)return null;let[A,v]=D;if(v.state.phase!=="active")return null;let b=A[1]===void 0?v.getReceive():null;return[A[0],v.state.controller.signal,b?B=>b({byteLength:B.byteLength,peerId:B.peerId,userId:t(B.peerId),kind:"response",signal:B.signal,roles:i(B.peerId)}):null,B=>{v.reject(Rn("rejected",B))}]}});T.onProgress((R,P,D)=>{let A=S(P,D);A&&A[0][1]===void 0&&A[1].emitReceiveProgress(R,{peerId:P,userId:t(P)})}),T.onMessage((R,P,D)=>{let A=S(P,D);if(!A)return;let[v,b]=A;v[1]!==void 0?b.reject(Rn("rejected",v[1])):b.resolve(R)});let _=(R,P,D)=>{if(!D&&R.startsWith("@_"))throw Ve(`action namespace "${R}" is reserved for internal protocol use`);if(P&&("onMessage"in P||"onRequest"in P||"onReceive"in P||"onReceiveProgress"in P))throw Ve("makeAction config does not accept event handlers; subscribe via action.on*(fn)");let A=P?.kind??"message",v=I1(P?.roles),b=v.length>0,B=r[R];if(B){if(B.kind!==A||B.internal!==D||!D1(B.requiredRoles,v))throw Ql(R);return B.action}b&&n.registerActionAuthority?.(R,v);let G=c(R),[L,F,z,U]=ni("progress handler"),W=x=>mf(A==="request"?pf(x)?.[1]:x),k=x=>(n.resolveRequestTarget?n.resolveRequestTarget(x,!1):x)??x,X=(x,te)=>uo({peerId:x,userId:t(x),roles:i(x)},te),Q=(x,te)=>({...X(x.peerId,te),byteLength:x.byteLength,signal:x.signal,kind:A}),Se=()=>{if(!Re()&&!b){G.onReceive(null);return}G.onReceive(x=>{let[te,be]=W(x.metadata);if(!b){let ae=Re();return ae?ae(Q(x,be)):!0}if(!n.authorizePeerAction)return!1;let V=n.authorizePeerAction(x.peerId,v,te),K=ae=>{if(!ae)return!1;let ce=Re();return ce?ce(Q(x,be)):!0};return typeof V=="boolean"?K(V):V.then(K,()=>!1)})},[Me,Re,ye]=Zl("onReceive",()=>Se());Se(),G.onProgress((x,te,be)=>{if(U()){let[,V]=W(be);F(x,uo({peerId:te,userId:t(te)},V))}});let Be=async x=>{if(!b)return x;if(!n.getLocalActionCert)throw Ve(`${ss} for action "${R}": requires [${v.join(", ")}]`);let te=await n.getLocalActionCert(v,R);return P1(te,x)};if(A==="message"){let x=(ae,ce,Oe)=>{if(b&&(!n.authorizePeerAction||n.authorizePeerAction(ce,v)!==!0))return;let[,Ie]=mf(Oe);be(ae,X(ce,Ie))},[te,be,V]=ni("action handler",ae=>G.onMessage(ae?x:null)),K=is({send:async(ae,ce={})=>{Ia(ce.signal);let Oe=b?await Be(ce.metadata):ce.metadata;await G.send(ae,n.resolveSendTarget?n.resolveSendTarget(ce.target,!1):ce.target,Oe,h(ce.onProgress,ce.metadata),ce.signal)},onMessage:(ae,ce)=>te(ae,ce),onReceive:(ae,ce)=>Me(ae,ce),onReceiveProgress:(ae,ce)=>L(ae,ce)},["onMessage","onReceive","onReceiveProgress"]);return r[R]={kind:A,requiredRoles:v,action:K,internal:D,clear:()=>{V(),ye(),z()}},K}G.onReject((x,te,be)=>{let V=pf(te);V&&T.send(null,x,{r:V[0],e:be}).catch(et)});let de=(x,te,be)=>{let V=pf(be);if(!V)return;let K=V[0],ae=l.get(te);if((ae?.size??0)>=R1){T.send(null,te,{r:K,e:"too many concurrent requests"}).catch(et);return}let ce=new AbortController;ae||(ae=new Set,l.set(te,ae)),ae.add(ce),(async()=>{if(b&&(!n.authorizePeerAction||await n.authorizePeerAction(te,v)!==!0))throw Ve(`${ss} for request`);let Ie=we();if(!Ie)throw Ve("no active request handler");let[,Ue]=mf(V[1]),N=await Ie(x,{...X(te,Ue),signal:ce.signal});if(N===void 0)throw Ve("request handler returned undefined");return N})().then(Ie=>ce.signal.aborted?void 0:T.send(Ie,te,{r:K},void 0,ce.signal),Ie=>ce.signal.aborted?void 0:T.send(null,te,{r:K,e:An(Ie,Iu).slice(0,512)},void 0,ce.signal)).catch(et).finally(()=>{let Ie=l.get(te);Ie?.delete(ce),Ie&&!Ie.size&&l.delete(te),ce.abort()})},[J,we,Le]=Zl("onRequest",x=>G.onMessage(x?de:null)),q=async(x,te,be,V)=>{let{metadata:K,onProgress:ae,signal:ce,timeoutMs:Oe}=V;if(Ia(ce),!s(te))throw Rn("disconnected",xa(be));let Ie=crypto.randomUUID(),Ue=new AbortController,{promise:N,resolve:M,reject:j}=Promise.withResolvers();N.catch(et);let H={requestId:Ie,peerId:te,state:{phase:"preparing",controller:Ue},getReceive:Re,emitReceiveProgress:F,resolve:ne=>{y(H)&&M(ne)},reject:ne=>{y(H)&&j(ne)}};if(a.set(Ie,H),ce){let ne=()=>{H.reject(Rn("aborted",ya))};ce.aborted?ne():ce.addEventListener("abort",ne,{once:!0,signal:Ue.signal})}if(g(H))return await N;let ie=K;if(b){try{ie=await Be(K)}catch(ne){return H.reject(Bn(ne,Iu)),await N}if(g(H))return await N;if(!s(te))return H.reject(Rn("disconnected",xa(be))),await N}if(!m(H,Oe))return await N;try{let ne=ce?AbortSignal.any([Ue.signal,ce]):Ue.signal;return G.send(x,te,ie===void 0?{r:Ie}:{r:Ie,m:ie},h(ae,K),ne).catch(I=>{H.reject(Bn(I,Iu))}),await N}finally{H.reject(Rn("aborted",ya))}},ge=is({request:(x,te)=>{let{target:be,...V}=te;return q(x,k(be),be,V)},requestMany:async(x,te)=>{let{targets:be,onResult:V,...K}=te;return Ia(K.signal),$t(be.map(async ae=>{let ce=k(ae),Oe={peerId:ce,userId:t(ce)||ae},Ie;try{Ie={...Oe,status:"fulfilled",value:await q(x,ce,ae,K)}}catch(Ue){let N=Bn(Ue,Iu);if(N.kind==="aborted"||!N.kind)throw N;Ie=N.kind==="timeout"||N.kind==="disconnected"?{...Oe,status:N.kind}:{...Oe,status:"rejected",error:N}}return V?.(Ie),Ie}))},onRequest:(x,te)=>J(x,te),onReceive:(x,te)=>Me(x,te),onReceiveProgress:(x,te)=>L(x,te)},["onRequest","onReceive","onReceiveProgress"]);return r[R]={kind:A,requiredRoles:v,action:ge,internal:D,clear:()=>{Le(),ye(),z()}},ge};return{makeAction:((R,P)=>_(R,P,!1)),makeInternalAction:p,makeInternalRequestAction:R=>{let P=R.startsWith("@_")?R:`@_${R}`;return _(P,{kind:"request"},!0)},handleData:u,clearPeer:f,clearListeners:()=>{Rg(r).forEach(R=>{R.internal||R.clear()})}}};var lr=Ve("peer identity verification failed"),Du=Ve("peer disconnected during handshake"),$y=1e4,L1=16,Uu=`__${ti}_id`,U1=Tn("id-hs",2),Ky=n=>{if(!n||typeof n!="string")return[];let e=n.matchAll(/^a=fingerprint:([^\r\n]+)$/gm),t=new Set;for(let i of e){let s=i[1]?.trim().toLowerCase();s&&t.add(s)}return[...t].sort()},N1=async(n,e,t,i,s=[])=>{if(!n||typeof n!="object")throw lr;let r=n;if(r[Uu]!==e||typeof r.n!="string"||r.n.length<16||!Array.isArray(r.dtls)||!En(r.uid)||typeof r.pk!="string"||typeof r.uk!="string"||e===2&&(typeof r.ps!="string"||typeof r.us!="string"))throw lr;let o=r.dtls.filter(d=>typeof d=="string");if(i.length>0&&i.join(",")!==o.join(",")||s.length>0&&o.length===0)throw Ve("DTLS fingerprint mismatch");let a=Ea(r.pk),l=Ea(r.uk);if(!a||!l)throw lr;let[c,u]=await $t([ny(t,a),zd(r.uid,l)]);if(!c||!u)throw lr;return[r.n,o,r.uid,a,l,typeof r.ps=="string"?r.ps:void 0,typeof r.us=="string"?r.us:void 0]},Jy=async(n,e,t,i,s)=>{let[r,o]=await $t([ao(mi(e),n,i),ao(mi(t),n,s)]);if(!r||!o)throw lr},jy=n=>{let{endpointIdentityP:e,appId:t,roomId:i,getUserIdentity:s,onVerified:r}=n,o=async(c,u)=>{let d=await e,[h,p]=await $t([d.sign(c),u.sign(c)]);return{ps:Un(h),us:Un(new Uint8Array(p))}},a=(c,u,d,h,p,y,g,m,f)=>Gt(Pt([U1,t,c,u,d,h,p,y,g,m,f]));return{run:async(c,u,d,h,p)=>{let[y,g,m]=await $t([i,s(),e]),f=m.peerId,S=p??n.getPeerHandle?.(c),T=Ky(S?.connection?.localDescription?.sdp),_=Ky(S?.connection?.remoteDescription?.sdp);if(S?.connection&&(!T.length||!_.length))throw Ve("DTLS fingerprint missing");let R=(Q,Se,Me)=>u({[Uu]:Q,n:Se,dtls:T,uid:g.userId,pk:ro(m.signPubJwk),uk:ro(g.signPubJwk),...Me}),P=(Q,Se)=>N1(Q,Se,c,_,T),D=Q=>_.length>0?_:Q,A=(Q,Se,Me)=>({userId:Q,peerPubKey:Se,userPubKey:Me});if(h){let Q=crypto.randomUUID();await R(1,Q);let{data:Se}=await d(),[Me,Re,ye,Be,de,J,we]=await P(Se,2),Le=a(y,f,c,Q,Me,T,D(Re),g.userId,ye);await Jy(Le,J,we,Be,de);let q=await o(Le,g),se=()=>u({[Uu]:3,...q}),ge=A(ye,Be,de);try{r?.(c,ge,S)}catch(x){throw x===Xn&&await se(),x}return await se(),ge}let{data:v}=await d(),[b,B,G,L,F]=await P(v,1),z=crypto.randomUUID(),U=a(y,c,f,b,z,D(B),T,G,g.userId);await R(2,z,await o(U,g));let{data:W}=await d();if(!W||typeof W!="object")throw lr;let k=W;if(k[Uu]!==3||typeof k.ps!="string"||typeof k.us!="string")throw lr;await Jy(U,k.ps,k.us,L,F);let X=A(G,L,F);return r?.(c,X,S),X}}},Zy=(n,e)=>{n.messages.length=0;for(let[,t]of n.waiters.splice(0))t(e)},Lu=n=>{"timer"in n&&Et(n.timer)},Qy=n=>{let{selfIdP:e,onPeerHandshake:t,onHandshakeError:i,deferResponderReady:s,sendHandshakeData:r,sendHandshakeReady:o,onLocalHandshakePassed:a,acquireAdmissionSlot:l,beforeSendHandshakeReady:c,onActivate:u,onFailure:d}=n,h=new Map,p=(S,T)=>{let _=h.get(S);if(!(!_||_.phase==="active"||T&&_.peer!==T))return _},y=(S,T)=>{Lu(T),h.set(S,{phase:"active",peer:T.peer}),u(S,T.peer)},g=(S,T,_)=>{let R=h.get(S);!R||R.peer!==T||(Lu(R),i?.(S,_),d(S,T,_))},m=(S,T,_,R)=>{if(!l(S,T))return;let P=p(S,T);if(!P)return;let D=R||P.phase==="awaiting-remote-ready"||"remoteReady"in P&&P.remoteReady;h.set(S,{phase:"preparing-ready",peer:T,timer:_,remoteReady:D});let A=b=>{let B=h.get(S);if(!B||B.phase!=="preparing-ready"||B.peer!==T)return;let G=B.remoteReady;G?(Lu(B),h.set(S,{phase:"active",peer:T})):h.set(S,{phase:"awaiting-peer-ready",peer:T,timer:B.timer}),o(b||"",S).catch(L=>g(S,T,Ve(`handshake ready send failed: ${An(L,"send failed")}`))),G&&u(S,T)},v;try{v=c(S,T)}catch{v=void 0}if(v){v.then(A,()=>A());return}A()},f=(S,T)=>{let _=h.get(S);_&&(Lu(_),"queue"in _&&Zy(_.queue,T),h.delete(S))};return{addPeer:(S,T)=>{h.has(S)&&f(S,Du),h.set(S,{phase:"added",peer:T,queue:{messages:[],waiters:[]},remoteReady:!1})},clearPeer:f,canReceiveFromPeer:(S,T)=>{let _=h.get(S);return!!(_&&(_.phase==="active"||T))},start:(S,T)=>{let _=h.get(S);if(!_||_.phase!=="added"||_.peer!==T)return;let R=setTimeout(()=>g(S,T,Ve(`handshake timed out after ${$y}ms`)),$y);Nt(R),h.set(S,{phase:"running-steps",peer:T,timer:R,role:"resolving",queue:_.queue,remoteReady:_.remoteReady});let P=async(A,v)=>{if(h.get(S)?.peer!==T)throw Du;await r(A,S,v)},D=()=>new Promise((A,v)=>{let b=h.get(S);if(!b||b.peer!==T||b.phase!=="running-steps"){v(Du);return}let B=b.queue.messages.shift();if(B){A(B);return}b.queue.waiters.push([A,v])});e.then(A=>{let v=A<S,b=h.get(S);return b?.phase==="running-steps"&&b.peer===T&&h.set(S,{...b,role:v?"initiator":"responder"}),t(S,P,D,v,T)}).then(()=>{let A=h.get(S);if(!A||A.phase!=="running-steps"||A.peer!==T||(Zy(A.queue,Du),!a(S,T)))return;let v=h.get(S);if(!(!v||v.phase!=="running-steps"||v.peer!==T)){if(s&&v.role==="responder"&&!v.remoteReady){h.set(S,{phase:"awaiting-remote-ready",peer:T,timer:v.timer});return}m(S,T,v.timer,v.remoteReady)}}).catch(A=>g(S,T,Bn(A,"handshake failed")))},receiveData:(S,T,_)=>{let R=h.get(T);if(!R||!("queue"in R))return;let P=_===void 0?{data:S}:{data:S,metadata:_},D=R.queue.waiters.shift();if(D){D[0](P);return}if(R.queue.messages.length>=L1){g(T,R.peer,Ve("too many pending handshake messages"));return}R.queue.messages.push(P)},receiveReady:S=>{let T=h.get(S);if(!(!T||T.phase==="active"))switch(T.phase){case"added":case"running-steps":case"preparing-ready":h.set(S,{...T,remoteReady:!0});return;case"awaiting-remote-ready":m(S,T.peer,T.timer,!0);return;case"awaiting-peer-ready":y(S,T);return;default:vt(T)}},getPeer:S=>h.get(S)?.peer}};var e0=n=>n?.phase==="waiting"||n?.phase==="active",F1=n=>{if(!gn(n)||typeof n.k!="string")return null;let e=n.t,t=Object.hasOwn(n,"m");return{key:n.k,streamId:typeof n.s=="string"?n.s:void 0,expectedTrackCount:typeof e=="number"&&Number.isInteger(e)&&e>=0?e:void 0,hasMetadata:t,metadata:t?n.m:void 0}},As=n=>n?.getTracks?.()??[],t0=n=>typeof n.id=="string"?n.id:void 0,gf=(n,e)=>n!==void 0&&n>0&&e.length<n,Na=(n,e,t,i)=>{typeof n.addEventListener=="function"&&typeof n.removeEventListener=="function"&&(n.addEventListener(e,t),i.push(()=>{n.removeEventListener?.(e,t)}))},n0=()=>{let n=new WeakMap;return e=>{let t=n.get(e);return t||(t=crypto.randomUUID(),n.set(e,t)),t}},B1=()=>{let n=new Map,e=new Map,t=new WeakMap;return{getStreamKey:n0(),rememberRemoteStream:(i,s,r)=>{let o=t.get(s);o!==void 0&&n.get(o)===s&&n.delete(o),t.set(s,i),n.set(i,s),r&&e.set(r,s)},getRemoteStream:(i,s)=>n.get(i)??(s?e.get(s):void 0),hasRemoteMedia:()=>n.size>0,clearRemote:()=>{n.clear(),e.clear()}}},k1=(n,e)=>{for(let[t,i]of n.streams)if(i.phase==="waiting"&&(!e||t.id===e))return t},O1=n=>{let e=0;for(let t of n.streams.values())t.phase==="waiting"&&e++;return e},i0=({iterate:n,isActive:e,preparePeer:t,getPeerUserId:i,onPeerError:s,onPeerMediaPinChange:r})=>{let o=new Map,a=new Map,[l,c,u]=ni("peer stream handler"),d=n0(),h=new WeakMap,p=new WeakMap,y=new WeakMap,g=0,m=U=>{let W=o.get(U);return W||(W={identityCache:B1(),metaQueue:[],streams:new Map},o.set(U,W)),W},f=U=>{let W=a.get(U);return W||(W={streams:new Map},a.set(U,W)),W},S=U=>{let W=o.get(U);if(!W)return!1;for(let k of W.streams.values())if(k.phase==="active")return!0;return!1},T=U=>!!a.get(U)?.streams.size,_=U=>{r?.(U,S(U)||T(U))},R=async(U,W)=>{let k=W??(t?await t(U):void 0);if(!k)throw jr;return k},P=U=>{let W=U,k=new Set;for(;!k.has(W);){let X=y.get(W);if(!X)break;k.add(W),W=X}return W},D=U=>{let W=As(U),k=p.get(U);if(k)for(let X of W)k.has(X)||y.delete(X);return p.set(U,new Set(W)),W.map(P)},A=(U,W)=>{if("active"in U&&U.active===!1)return!1;let k=U.getTracks?.();return k?W&&k.length===0?!1:k.length===0||!k.every(X=>X?.readyState==="ended"):!0},v=(U,W,k,X)=>{W.streams.get(k)===X&&(X.cleanup(),W.streams.set(k,{phase:"inactive",key:X.key}),_(U))},b=U=>{for(let[W,k]of Array.from(U.streams.entries()))switch(k.phase){case"waiting":k.cleanup(),U.streams.delete(W);break;case"active":k.cleanup(),U.streams.set(W,{phase:"inactive",key:k.key});break;case"inactive":break;default:vt(k)}},B=(U,W,k)=>{let X=i?i(U):U;return W&&k!==void 0?{peerId:U,userId:X,metadata:k}:{peerId:U,userId:X}},G=(U,W)=>{if(!U.metaQueue.length)return null;let k=t0(W),X=k?U.metaQueue.findIndex(Se=>!Se.streamId||Se.streamId===k):0;if(X<0)return null;let Q=U.metaQueue[X];return gf(Q.expectedTrackCount,As(W))?null:(U.metaQueue.splice(X,1),Q)},L=(U,W)=>{if(!e(U))return!1;let k=o.get(U);if(!k)return!1;let X=G(k,W);return X?(z(U,k,X.key,W,X.hasMetadata,X.metadata),!0):!1},F=(U,W,k)=>{let X=W.streams.get(k);if(e0(X)||O1(W)>=64)return;let Q=[];Na(k,"addtrack",()=>{L(U,k)},Q),W.streams.set(k,{phase:"waiting",cleanup:()=>{for(;Q.length>0;)Q.pop()()}})},z=(U,W,k,X,Q,Se)=>{if(!e(U))return;W.identityCache.rememberRemoteStream(k,X,t0(X));let Me=W.streams.get(X);e0(Me)&&Me.cleanup();let Re=As(X),ye=!!(Me?.phase==="active"&&Me.hadTracks||Re.length>0);if(!A(X,ye)){W.streams.set(X,{phase:"inactive",key:k}),Me?.phase==="active"&&_(U);return}let Be=Q&&Se!==void 0?`m:${Pt(Se)}`:"",de=Me?.phase==="active"?Me.emittedSig:void 0,J=[],we=new Set,q={phase:"active",key:k,hasMetadata:Q,metadata:Se,emittedSig:Be,hadTracks:ye,cleanup:()=>{for(;J.length>0;)J.pop()()}},se=()=>{A(X,ye)||v(U,W,X,q)},ge=te=>{!te||we.has(te)||(we.add(te),ye||(ye=!0,W.streams.get(X)===q&&(q={...q,hadTracks:!0},W.streams.set(X,q))),Na(te,"ended",se,J))},x=()=>{if(W.streams.get(X)===q){for(let te of As(X))ge(te);L(U,X)||se()}};Na(X,"removetrack",se,J),Na(X,"inactive",se,J),Na(X,"addtrack",x,J);for(let te of Re)ge(te);q={...q,hadTracks:ye},W.streams.set(X,q),_(U),de!==Be&&c(X,B(U,Q,Se))};return{addStream:async(U,W,k)=>{let X=d(U),Q=Object.hasOwn(W,"metadata")?(h.set(U,W.metadata),W.metadata):h.get(U),Se=D(U);await $t(n(W.target,async(Me,Re)=>{let ye=++g,Be=f(Me),de=Be.streams.get(U);Be.streams.set(U,de?.phase==="synced"?{phase:"synced",syncGen:ye,appliedTracks:de.appliedTracks}:{phase:"syncing-initial",syncGen:ye}),_(Me);let J=()=>{let ge=a.get(Me),x=ge?.streams.get(U);x?.syncGen===ye&&x.phase==="syncing-initial"&&(ge.streams.delete(U),ge.streams.size||a.delete(Me),_(Me))},we;try{we=await R(Me,Re)}catch(ge){throw J(),ge}if(a.get(Me)?.streams.get(U)?.syncGen!==ye)return;try{await k({k:X,s:U.id,...Se.length>0?{t:Se.length}:{},...Q===void 0?{}:{m:Q}},{target:Me})}catch(ge){throw J(),ge}let Le=a.get(Me)?.streams.get(U);if(!Le||Le.syncGen!==ye)return;let q=As(U),se=q.map(P);switch(Le.phase){case"syncing-initial":a.get(Me)?.streams.set(U,{phase:"synced",syncGen:ye,appliedTracks:new Set(se)}),se.length!==q.length||se.some((ge,x)=>ge!==q[x])?se.forEach(ge=>we.addTrack(ge,U)):we.addStream(U);return;case"synced":{let ge=new Set(se);for(let x of Le.appliedTracks.difference(ge))we.removeTrack(x,U),Le.appliedTracks.delete(x);for(let x of ge.difference(Le.appliedTracks))we.addTrack(x,U),Le.appliedTracks.add(x);return}default:vt(Le)}}))},removeStream:(U,W)=>{W||(h.delete(U),p.delete(U)),n(W,(k,X)=>{let Q=a.get(k),Se=Q?.streams.get(U);if(Q&&(Q.streams.delete(U),Q.streams.size||a.delete(k)),_(k),!(!X||Se?.phase==="syncing-initial")&&(X.removeStream(U),Se?.phase==="synced"))for(let Me of Se.appliedTracks.difference(new Set(As(U))))X.removeTrack(Me,U)})},replaceTrack:async(U,W,k)=>{y.set(U,W),y.delete(W),await $t(n(k,async(X,Q)=>{let Se=a.get(X),Me=!1;if(Se)for(let[Re,ye]of Se.streams.entries())ye.phase==="synced"&&ye.appliedTracks.has(U)?(ye.appliedTracks.delete(U),ye.appliedTracks.add(W),Me=!0):ye.phase==="syncing-initial"&&As(Re).some(Be=>Be===U||P(Be)===W)&&(Me=!0);!Me&&!Q||await(await R(X,Q)).replaceTrack(U,W)}))},receiveStreamMeta:(U,W)=>{if(!e(W))return;let k=F1(U);if(!k)return;let X=m(W),Q=k1(X,k.streamId),Se=Q??X.identityCache.getRemoteStream(k.key,k.streamId),Me=As(Se);if(Se&&(Q!==void 0||Me.length>0)&&!gf(k.expectedTrackCount,Me)){let ye=X.metaQueue.findIndex(Be=>Be.key===k.key);ye>=0&&X.metaQueue.splice(ye,1),z(W,X,k.key,Se,k.hasMetadata,k.metadata);return}Se&&gf(k.expectedTrackCount,Me)&&F(W,X,Se);let Re=X.metaQueue.findIndex(ye=>ye.key===k.key);if(Re>=0){X.metaQueue[Re]=k;return}if(X.metaQueue.length>=64){qn("too many pending stream metadata messages"),s(W,Ve("too many pending media metadata messages"));return}X.metaQueue.push(k)},receiveRemoteStream:(U,W)=>{if(!e(U))return;let k=m(U),X=G(k,W);if(X){z(U,k,X.key,W,X.hasMetadata,X.metadata);return}F(U,k,W)},clearPeer:U=>{let W=o.get(U);W&&(b(W),o.delete(U)),a.delete(U),r?.(U,!1)},clearListeners:()=>{u();for(let[U,W]of o)b(W),_(U)},onPeerStream:(U,W)=>l(U,W,()=>{let k=[];for(let[X,Q]of o){if(!e(X)){b(Q),_(X);continue}for(let[Se,Me]of Array.from(Q.streams.entries()))if(Me.phase==="active"){if(!A(Se,Me.hadTracks)){v(X,Q,Se,Me);continue}k.push([Se,B(X,Me.hasMetadata,Me.metadata)])}}return k})}};var z1=16384,ku=65536;var yf=65536,s0=40,V1=60,H1=120,Fa=1024,G1=16,W1=184320,q1=61440,X1=400,r0=5e3,Y1=8,ur=32,$1=new Set(["v","k","appId","roomId","ns","hlc","peerId","userId","pub","val","del","cert","sig"]),l0=(n,e)=>hy("state",[n.v,n.k,n.appId,n.roomId,n.ns,n.hlc,n.peerId,n.userId,n.pub,n.del===!0?null:e??py(n.val),n.del===!0?1:0,n.cert?.sig??""]),o0=(n,e=Number.POSITIVE_INFINITY)=>{if(!gn(n)||iu(n).some(i=>!$1.has(i))||n.v!==1||n.k!=="s"&&n.k!=="u"||!En(n.appId)||!En(n.roomId)||!En(n.ns)||n.ns.length>256||!Xd(n.hlc)||!Cu(n.peerId)||!yu(n.userId)||typeof n.pub!="string"||!Ea(n.pub)||!Ad(n.sig)||n.cert!==void 0&&!au(n.cert))return null;if(n.del!==void 0)return n.del===!0&&n.k==="u"&&n.val===void 0?{rec:n,bytes:ur,canonVal:void 0}:null;if(!("val"in n)||n.val===void 0)return null;let t=ar(n.val,e);return Array.isArray(t)?{rec:n,bytes:t[1],canonVal:t[0]}:null},K1=async(n,e,t,i)=>{let s=typeof t.hlc=="number"?[t.hlc,0]:t.hlc??[Date.now(),0],r={v:1,appId:t.appId,roomId:t.roomId,ns:t.ns,hlc:s,peerId:t.peerId,userId:t.userId,pub:ro(e),...t.cert?{cert:t.cert}:{}},o=t.del===!0?{...r,k:"u",del:!0}:{...r,k:t.kind??"s",val:t.val},a=await dy(n,l0(o,i));return{...o,sig:a}},Nu=(n,e)=>Ra(n.hlc,e.hlc)||yi(n.userId,e.userId)||yi(n.peerId,e.peerId)||yi(n.sig,e.sig),J1=(n,e)=>Ra(n,e)>=0?n:e,Fu=(n,e)=>({v:n.v,k:n.k,ns:n.ns,hlc:n.hlc,peerId:n.peerId,userId:n.userId,...e?{pub:n.pub}:{},...n.del===!0?{del:!0}:{val:n.val},...n.cert!==void 0?{cert:n.cert}:{},sig:n.sig}),vf=(n,e,t,i)=>{if(!gn(n)||"appId"in n||"roomId"in n)return null;let s=n.userId,r=n.pub===void 0&&En(s)?i?.[s]:n.pub;return{...n,appId:e,roomId:t,pub:r}},a0=(n,e,t,i,s,r,o,a)=>{if(!En(n)||n.length>256)throw Ve(`${o} requires a non-empty namespace string`);let l=ar(e===void 0?null:e);if(!Array.isArray(l))throw Ve(`state "${n}" initialValue must be valid JSON`);let c=Ln(l[0]);if(t!==void 0&&(!gi(t)||t>ku))throw Ve(`state "${n}" maxBytes must be a positive integer <= ${ku}`);if(i!==void 0&&!s)throw va(a);let u=null;if(s)if(i===void 0)u=r?["admin"]:null;else{let d=[i].flat();if(!d.includes("*")){let h=d.filter(Boolean);if(!h.length)throw Ve(`${a} roles must not be empty; use "*" for open`);u=h}}return[c,t??z1,u]},cs=(n,e)=>{let t=n.entries.get(e);return t&&!t.rec.del?t:void 0},c0=n=>Gt(Pt(n)).byteLength+120,xf=n=>n.sig.slice(0,8),Bu=n=>Ve(`state "${n}" exceeds user quota`),u0=({appId:n,getRoomId:e,getSelfId:t,getLocalUserId:i,ensureReady:s,hasRolesPlugin:r,getRolesProvider:o,getScaleProvider:a,isPeerActive:l,isPeerPendingHandshake:c,isDirectPeer:u,getDirectPeerIds:d,isUserOnline:h,getKnownPeerUserId:p,isPeerBanned:y,getPeerRoles:g,makeInternalAction:m,onInvalidRecord:f})=>{let S=new Map,T=gy(V1,H1,512),[_]=Sa(512,96),[R]=Sa(512,96),P=new Map,D=new Map,A=an(128),v=new Map,b=new Set,B=new Map,G=my(),L=!1,F=()=>L,z=w=>l(w)||!!c?.(w),U=w=>v.get(w)??0,W=w=>{if(!w)return;let pe=U(w)+1;if(!v.has(w)&&v.size>=4096){for(let ue of v.keys())if(!b.has(ue)&&!h(ue)){v.delete(ue);break}}v.set(w,pe)},k=(w,pe)=>{F()||!w||(pe?b.has(w)||(b.add(w),W(w)):b.delete(w)&&W(w))},X=(w,pe)=>{w.optimistic=pe,w.snapshot=null},Q=w=>{w.optimistic!==null&&(w.optimistic=null,w.snapshot=null)},Se=(w,pe)=>{let{promise:ue,resolve:Ae,reject:Ce}=Promise.withResolvers();return w.ops.push({...pe,promise:ue,resolve:Ae,reject:Ce}),fe(w),ue},Me=()=>!!a?.(),Re=(w,pe)=>{let ue=B.get(w);ue&&(B.delete(w),ue.resolve(pe))},ye=w=>{if(!c?.(w))return l(w)?null:!1;let pe=B.get(w);if(!pe){let{promise:ue,resolve:Ae}=Promise.withResolvers();pe={promise:ue,resolve:Ae,count:0},B.set(w,pe)}return pe.count>=8?!1:(pe.count++,pe.promise)},Be=async(w,pe)=>{if(pe&&!await pe)return null;let ue;try{({roomId:ue}=await s())}catch{return null}return F()||!l(w)||y(w)?null:ue},de=(w,pe,ue)=>{let Ae=0,Ce=ue;for(let He of S.values()){if(He.kind!=="u"||He===pe)continue;if(He.optimistic&&w===i()){Ae++,Ce+=He.optimistic.bytes;continue}let qe=w?He.entries.get(w):void 0;qe&&(Ae++,Ce+=qe.bytes)}return Ae<32&&Ce<=yf},J=(w,pe,ue,Ae,Ce)=>({prev:w,peerId:pe,userId:ue,roles:[...Ae],timestamp:Ce}),we=(w,pe,ue)=>J(pe,w.peerId,w.userId,ue,w.hlc[0]),Le=(w,pe,ue,Ae,Ce=w.hlc[0],He=h(w.userId))=>{let qe=i();return{...J(pe,w.peerId,w.userId,ue,Ce),self:!!(qe&&w.userId===qe),online:He,removed:Ae}},q=(w,pe)=>{if(y(w.userId))return!1;if(!pe)return!0;let ue=o();if(!ue)return!1;let Ae=ue.getPeerRoles(w.userId);return w.cert?pe.some(Ce=>w.cert.roles.includes(Ce)&&Ae.includes(Ce)):pe.some(Ce=>Ae.includes(Ce))},se=(w,pe,ue,Ae,Ce)=>{w.entries.delete(pe),w.snapshot=null,w.kind==="s"?w.emit(w.initialValue,J(ue.value,t(),ue.rec.userId,Ce,Ae)):ue.rec.del||w.emit(void 0,Le(ue.rec,ue.value,Ce,!0,Ae,!1))},ge=m?m("state",{receiveWhilePending:!0,maxPayloadBytes:262144}):null,x=(w,pe)=>{ge&&ge.send(w,pe===void 0?void 0:{target:pe}).catch(et)},te=w=>{x({t:"rec",r:Fu(w,!0)})},be=async({rec:w,bytes:pe,canonVal:ue},Ae,Ce)=>{let He=e();if(w.appId!==n||w.roomId!==He||w.cert&&w.cert.subUserId!==w.userId)return"invalid";let qe=await oo(w.pub);if(!qe||qe.userId!==w.userId||!await fy(w.pub,l0(w,ue),w.sig))return"invalid";let Ze=Date.now(),Ke=S.get(`${w.k}:${w.ns}`)?.entries.get(w.k==="s"?"":w.userId)?.rec.hlc[0]??0,Je=Math.min(Ze+qd,Math.max(Ze+Aa,w.cert?w.cert.iat+Aa:0,Ke));if(w.hlc[0]>Je||w.cert&&w.hlc[0]<w.cert.iat||y(w.userId))return"drop";let $e=o();if($e){let st=await $e.verifyStateRecordRoles(w,Ae,Ce);return st.valid?(G.observe(w.hlc[0]),{rec:w,roles:st.roles,bytes:pe}):"drop"}return Ae&&Ae.length>0?"drop":(G.observe(w.hlc[0]),{rec:w,roles:[],bytes:pe})},V=(w,pe,ue,Ae)=>{if(Ae>w.maxBytes)return;let Ce=Date.now(),He=A.get(pe.userId);if(!He)He=new Map,A.set(pe.userId,He);else if(!He.has(w.namespace)&&He.size>=32)return;let qe=He.get(w.namespace);if(qe&&Ce-qe.seenAt<r0&&Nu(pe,qe.rec)<=0)return;let Ze=Ae;for(let[Ke,Je]of He)Ke!==w.namespace&&(Ze+=Je.bytes);Ze>yf||He.set(w.namespace,{slot:w,rec:pe,roles:[...ue],bytes:Ae,seenAt:Ce})},K=(w,pe,ue,Ae,Ce=!1,He=!1,qe=!1)=>{if(F())return null;let Ze=w.kind==="s"?"":pe.userId;if(w.kind==="u"&&!h(Ze))return He&&V(w,pe,ue,Ae),null;let Ke=w.entries.get(Ze);if(Ke&&Nu(pe,Ke.rec)<=0)return null;let Je=Ke&&!Ke.rec.del?Ke:void 0,$e=Je?Je.value:w.initialValue,st=w.kind==="s"||i()!==""&&pe.userId===i(),Ge=!Ce&&st&&w.optimistic!==null&&(w.ops.length>0||w.flushState.phase==="stepping"&&Ra(pe.hlc,w.flushState.signingHlc??[w.optimistic.timestamp,0])<=0)&&pe.hlc[0]<=Date.now()+1e4;if(pe.del){if(w.kind!=="u"||!de(Ze,w,Ae))return null;let C={rec:pe,value:w.initialValue,prev:$e,roles:[...ue],bytes:Ae};return w.entries.set(Ze,C),Ge?(w.optimistic.prev=w.initialValue,C):(!Ce&&st&&Q(w),w.snapshot=null,!qe&&Je&&w.emit(void 0,Le(pe,$e,ue,!0)),C)}if(Ae>w.maxBytes||w.kind==="u"&&!de(Ze,w,Ae))return null;let bt=pe.val,yt={rec:pe,value:bt,prev:$e,roles:[...ue],bytes:Ae};if(w.kind==="s"){let C=!Ce&&w.optimistic!==null&&!Ge?w.optimistic.value:$e,Z=we(pe,$e,ue);if(!Ce&&w.validate){let me=!1;try{me=w.validate(bt,Z)}catch{me=!1}if(!me)return null}return w.entries.set(Ze,yt),Ge?(w.optimistic.prev=bt,yt):(Ce||Q(w),w.snapshot=null,qe||w.emit(bt,C===$e?Z:we(pe,C,ue)),yt)}let gt=!Ce&&st&&w.optimistic!==null&&!Ge?w.optimistic.value:$e,_t=Le(pe,$e,ue,!1);if(!Ce&&w.validate){let C=!1;try{C=w.validate(bt,_t)}catch{C=!1}if(!C)return null}return w.entries.set(Ze,yt),Ge?(w.optimistic.prev=bt,yt):(!Ce&&st&&Q(w),w.snapshot=null,qe||w.emit(bt,gt===$e?_t:Le(pe,gt,ue,!1)),yt)},ae=w=>({startedOnline:h(w),startEpoch:U(w)}),ce=async(w,pe,ue=!1,Ae)=>{if(F())return null;let Ce=o0(w,ku);if(!Ce)return f?.(pe),null;if(y(Ce.rec.userId))return null;let He=S.get(`${Ce.rec.k}:${Ce.rec.ns}`);if(!He||!Ce.rec.del&&Ce.bytes>He.maxBytes)return null;let qe=He.kind==="s"?"":Ce.rec.userId,{startedOnline:Ze,startEpoch:Ke}=He.kind==="u"?Ae??ae(qe):{startedOnline:!0,startEpoch:0};if(He.kind==="s"||Ze){let $e=He.entries.get(qe);if($e&&Nu(Ce.rec,$e.rec)<=0||!de(qe,He,Ce.bytes)&&He.kind==="u")return null}let Je=await be(Ce,He.requiredRoles,pe);if(F())return null;if(Je==="invalid")return f?.(pe),null;if(Je==="drop"||y(Je.rec.userId))return null;if(He.kind==="u"){let $e=U(qe);if(Ze){if($e!==Ke)return null}else{let st=h(qe)&&$e===Ke+1;if($e!==Ke&&!st)return null}}return K(He,Je.rec,Je.roles,Je.bytes,!1,ue&&!Ze&&U(qe)===Ke)},Oe=()=>{let w=[];for(let pe of S.values())for(let[ue,Ae]of pe.entries)pe.kind==="u"&&!h(ue)||q(Ae.rec,pe.requiredRoles)&&w.push([pe.kind==="s"?`s:${pe.namespace}`:`u:${pe.namespace}\0${ue}`,Ae]);return w.sort((pe,ue)=>yi(pe[0],ue[0])),w},Ie=w=>{let pe={},ue=0;for(let[Ae,Ce]of Oe())if(!(w!==void 0&&yi(Ae,w)<=0)){if(ue>=Fa)break;pe[Ae]=[Ce.rec.hlc,xf(Ce.rec)],ue++}return pe},Ue=(w,pe,ue,Ae=!1)=>{if(!ge||F()||!l(w))return;let Ce=(Je,$e,st)=>x({t:"sync",p:Je,r:$e,...st&&ue?{n:ue}:{},...Ae?{f:1}:{}},w);if(!pe.length){Ae||Ce({},[],!0);return}let He=[],qe={},Ze=[],Ke=0;for(let Je of pe){let $e=Fu(Je,!1),st=c0($e);Ze.length>0&&Ke+st>W1&&(He.push([qe,Ze]),qe={},Ze=[],Ke=0),qe[Je.userId]=Je.pub,Ze.push($e),Ke+=st}Ze.length>0&&He.push([qe,Ze]),He.forEach(([Je,$e],st)=>{Ce(Je,$e,st===He.length-1)})},N=(w,pe)=>{if(!(!ge||!w.length||!Me()))for(let ue of d())ue!==pe&&!y(ue)&&Ue(ue,w,void 0,!0)},M=w=>u(w)&&!y(w),j=Ug({maxPages:G1,canSync:()=>!!ge&&S.size>0,getDirectPeers:d,isPeerSendable:M,sendPull:async(w,pe)=>{if(!ge||F()||!M(w))return;let ue={t:"pull",d:Ie(pe),...pe!==void 0?{c:pe}:{}};await ge.send(ue,{target:w})}});if(ge){let w=(pe,ue)=>{let Ae=ye(pe);Ae!==!1&&Be(pe,Ae).then(Ce=>Ce!==null?ue(Ce):void 0).catch(et)};ge.onMessage((pe,{peerId:ue})=>{if(F()||y(ue)||!gn(pe))return;let Ae=pe;if(Ae.t==="rec"){if(!T.consume(ue))return;let Ce=gn(Ae.r)&&En(Ae.r.userId)?Ae.r.userId:void 0,He=Ce?ae(Ce):void 0;w(ue,async qe=>{let Ze=vf(Ae.r,n,qe);if(!Ze){f?.(ue);return}if(u(ue)&&Ze.peerId===ue){let Ke=p(ue);if(Ke&&Ke!==Ze.userId){f?.(ue);return}}await ce(Ze,ue,!0,He)});return}if(Ae.t==="pull"){if(_(ue)||!gn(Ae.d))return;if(!Rd(Ae.c)){f?.(ue);return}let Ce=to(Ae.d);if(Ce.length>Fa){f?.(ue);return}let He=new Map;for(let[Ze,Ke]of Ce){if(!Array.isArray(Ke)||Ke.length!==2||!Xd(Ke[0])||typeof Ke[1]!="string"||Ke[1].length>16){f?.(ue);return}He.set(Ze,[Ke[0],Ke[1]])}let qe=Ae.c;w(ue,()=>{let Ze=Oe().filter(([Ge])=>qe===void 0||yi(Ge,qe)>0),Ke=Ze.slice(0,Fa),Je=Ze.length>Fa?Ke[Ke.length-1][0]:void 0,$e=(Ge,bt,yt,gt)=>{let _t=Ra(Ge,yt);return _t>0||_t===0&&bt!==gt},st=[];for(let[Ge,bt]of Ke){let yt=bt.rec,gt=He.get(Ge);(!gt||$e(yt.hlc,xf(yt),gt[0],gt[1]))&&st.push(yt)}if(Ue(ue,st,Je),qe===void 0&&!j.isPullInFlight(ue))for(let[Ge,bt]of He){let yt,gt="";if(Ge.startsWith("s:")){let Z=S.get(Ge);Z?.kind==="s"&&(yt=Z)}else if(Ge.startsWith("u:")){let Z=Ge.indexOf("\0");if(Z>2){let me=Ge.slice(Z+1),_e=S.get(Ge.slice(0,Z));_e?.kind==="u"&&h(me)&&(yt=_e,gt=me)}}if(!yt)continue;let _t=yt.entries.get(gt),C=_t&&q(_t.rec,yt.requiredRoles)?_t.rec:void 0;if(!C||$e(bt[0],bt[1],C.hlc,xf(C))){j.pullPeer(ue,!0);break}}});return}if(Ae.t==="sync"){if(Ae.f&&!Me()||(Ae.f?R:_)(ue)||!gn(Ae.p)||!Array.isArray(Ae.r))return;if(Ae.r.length>Fa||!Rd(Ae.n)){f?.(ue);return}Ae.f||j.onSyncPage(ue,Ae.n);let Ce=Ae.p,He=new Map;for(let qe of Ae.r)if(gn(qe)&&qe.k==="u"&&En(qe.userId)){let Ze=qe.userId;He.has(Ze)||He.set(Ze,ae(Ze))}w(ue,async qe=>{let Ze=[];for(let Ke of Ae.r){if(F()||y(ue))return;let Je=vf(Ke,n,qe,Ce);if(!Je){f?.(ue);return}let $e=await ce(Je,ue,!0,Je.k==="u"?He.get(Je.userId):void 0);$e&&Ze.push($e.rec)}N(Ze,ue)})}})}let H=async(w,pe,ue)=>{let Ae=o();if(Ae){let Ce=await Ae.getStateWriteCert(w,pe);return[Ce.cert,Ce.roles]}if(w&&w.length>0)throw Ve(`${ss} to update state "${pe}": requires [${w.join(", ")}]`);return[null,[...g(ue)]]},ie=w=>{for(let pe of w)pe.resolve()},ne=(w,pe)=>{for(let ue of w)ue.reject(pe)},I=(w,pe)=>{if(!w.optimistic||w.ops.length>0)return;let ue=w.optimistic;Q(w);let Ae=Date.now(),Ce=t(),He=pe?[...g(pe)]:[];if(w.kind==="s"){let qe=w.entries.get("")?.value??w.initialValue;qe!==ue.value&&w.emit(qe,J(ue.value,Ce,pe,He,Ae))}else{let qe=pe?cs(w,pe):void 0;qe?(ue.del||qe.value!==ue.value)&&w.emit(qe.value,{...J(ue.del?w.initialValue:ue.value,Ce,pe,He,Ae),self:!0,online:!0,removed:!1}):ue.del||w.emit(void 0,{...J(ue.value,Ce,pe,He,Ae),self:!0,online:!0,removed:!0})}},Y=(w,pe,ue,Ae)=>{if(F()){ie(pe);return}I(w,Ae),ne(pe,ue)},ee=(w,pe,ue)=>ue===1&&Array.isArray(ar(pe))?Ve(`state "${w.namespace}" exceeds maxBytes (${w.maxBytes})`):Ve(`state "${w.namespace}" value must contain only finite JSON numbers`),fe=w=>{switch(w.flushState.phase){case"pacing":case"stepping":return w.flushState.flushPromise;case"idle":break;default:return vt(w.flushState)}let{promise:pe,resolve:ue}=Promise.withResolvers();return(async()=>{try{for(;!F()&&w.ops.length>0;){if(!(w.ops.some(qe=>!!qe.urgent)||!Number.isFinite(w.lastBroadcastAt)||F())){let qe=Math.min(s0,s0-(performance.now()-w.lastBroadcastAt));qe>0&&await new Promise(Ze=>{let Ke=!1,Je=()=>{Ke||(Ke=!0,clearTimeout($e),Ze())},$e=setTimeout(Je,qe);Nt($e),w.flushState={phase:"pacing",flushPromise:pe,wake:Je}})}if(F()||w.ops.length===0)break;let{promise:Ae,resolve:Ce}=Promise.withResolvers(),He={phase:"stepping",flushPromise:pe,stepPromise:Ae,signingHlc:null,activeOps:[]};w.flushState=He;try{let qe,Ze,Ke,Je,$e;try{if({selfId:qe,user:Ze,roomId:Ke}=await s(),F()){ie(w.ops.splice(0));break}[Je,$e]=await H(w.requiredRoles,w.namespace,Ze.userId)}catch(yt){Y(w,w.ops.splice(0),yt,i());continue}if(F()){ie(w.ops.splice(0));break}Je&&G.observe(Je.iat);let st=w.ops.splice(0);if(!st.length)continue;He.activeOps.push(...st);let Ge=Ze.userId,bt=w.kind==="s"?"":Ge;for(let yt=0;yt<Y1&&st.length>0;yt++){if(F()){ie(st),st=[];break}let gt=w.entries.get(bt),_t=gt&&!gt.rec.del?gt:void 0,C=_t?_t.value:w.initialValue,Z=null,me=0,_e,re=[],ze=J1(gt?.rec.hlc??Wd,[Je?.iat??0,0]),Qe=Math.max(Date.now(),G.peek(),ze[0]);for(let at of st){let Ht=gt?.rec.sig===at.baseSig;if(at.optimisticGen!==void 0&&(Ht||!at.updater)){at.del?(C=w.initialValue,Z="del",me=at.prevalidatedBytes??ur,_e=void 0):(C=at.next,Z="set",me=at.prevalidatedBytes??0,_e=at.prevalidatedJson),re.push(at);continue}if(at.del){if(!de(Ge,w,ur)){at.reject(Bu(w.namespace));continue}C=w.initialValue,Z="del",me=ur,_e=void 0,re.push(at);continue}let It=at.updater??at.next,Rt;try{Rt=typeof It=="function"?It(C):It}catch(en){at.reject(en);continue}let ft=ar(Rt,w.maxBytes);if(typeof ft=="number"){at.reject(ee(w,Rt,ft));continue}let[Ot,Ct]=ft;if(Rt=Ln(Ot),w.kind==="u"&&!de(Ge,w,Ct)){at.reject(Bu(w.namespace));continue}if(w.validate){let en=J(C,qe,Ge,$e,Qe),oi=!1;try{oi=w.kind==="s"?w.validate(Rt,en):w.validate(Rt,{...en,self:!0,online:!0,removed:!1})}catch(Bt){at.reject(Bt);continue}if(!oi){at.reject(Ve(`state validation failed for "${w.namespace}"`));continue}}C=Rt,Z="set",me=Ct,_e=Ot,re.push(at)}if(!re.length||!Z){st=[];break}let rt=Math.min(qd,Math.max(Aa,Je?Je.iat-Date.now()+1e3:0,gt?gt.rec.hlc[0]-Date.now()+1e3:0)),nt;try{let at=G.nextHlc(w.namespace,ze,rt);He.signingHlc=at,nt=await K1(Ze.sign,Ze.signPubJwk,{kind:w.kind,appId:n,roomId:Ke,ns:w.namespace,hlc:at,peerId:qe,userId:Ge,...Z==="del"?{del:!0}:{val:C},cert:Je},_e)}catch(at){Y(w,re,at,Ge),st=[];break}finally{He.signingHlc=null}if(F()){Q(w),ie(re),st=[];break}if(!q(nt,w.requiredRoles)){I(w,Ge),ne(re,Ve(`${ss} to update state "${w.namespace}"`)),st=[];break}let mt=w.entries.get(bt);if(mt&&Nu(nt,mt.rec)<=0){if(G.observe(mt.rec.hlc[0]),re.some(at=>!!at.updater)){st=re;continue}I(w,Ge),ie(re),st=[];break}let lt=re[re.length-1]?.optimisticGen,dt=lt!==void 0&&w.optimistic?.gen===lt,wt=lt!==void 0&&w.optimistic!==null&&w.optimistic.gen>lt;dt&&Q(w),K(w,nt,$e,me,!0,!1,dt||wt)&&(w.lastBroadcastAt=performance.now(),te(nt)),ie(re),st=[];break}st.length>0&&Y(w,st,Ve(`concurrent state contention exceeded for "${w.namespace}"`),Ge)}finally{He.activeOps.length=0,Ce()}}}finally{w.flushState={phase:"idle"},ue()}})(),pe},le=w=>{if(w.optimistic)return w.optimistic.del?w.initialValue:w.optimistic.value;if(w.kind==="s")return w.entries.get("")?.value??w.initialValue;let pe=i();return pe?cs(w,pe)?.value??w.initialValue:w.initialValue},ve=w=>{if(F())return"noop";let pe=i();if(!pe)return"defer";if(y(pe))return Ve(`${ss} to update state "${w.namespace}"`);if(w.requiredRoles===null||w.requiredRoles.length===0)return"sync";let ue=o();if(!ue)return r()?"defer":Ve(`${ss} to update state "${w.namespace}": requires [${w.requiredRoles.join(", ")}]`);if(!ue.isAuthorityResolved())return"defer";let Ae=ue.getPeerRoles(pe);return w.requiredRoles.some(Ce=>Ae.includes(Ce))?"sync":Ve(`${ss} to update state "${w.namespace}": requires [${w.requiredRoles.join(", ")}]`)},Ee=(w,pe,ue)=>{let Ae=ve(w);if(Ae==="noop")return Promise.resolve();if(Ae instanceof Error)return Promise.reject(Ae);if(Ae==="defer")return Se(w,{del:pe,next:ue});let Ce=i(),He=t(),qe=Ce?[...g(Ce)]:[],Ze=le(w),Ke=Math.max(Date.now(),G.peek());if(pe){if(!de(Ce,w,ur))return Promise.reject(Bu(w.namespace));let C=w.optimistic?!w.optimistic.del:!!(Ce&&cs(w,Ce)),Z=++w.optGen;return X(w,{gen:Z,del:!0,value:w.initialValue,prev:Ze,bytes:ur,timestamp:Ke}),C&&w.kind==="u"&&w.emit(void 0,{...J(Ze,He,Ce,qe,Ke),self:!0,online:!0,removed:!0}),Se(w,{del:!0,next:void 0,optimisticGen:Z,prevalidatedBytes:ur})}let Je;try{Je=typeof ue=="function"?ue(Ze):ue}catch(C){return Promise.reject(C)}let $e=ar(Je,w.maxBytes);if(typeof $e=="number")return Promise.reject(ee(w,Je,$e));let[st,Ge]=$e;if(Je=Ln(st),w.kind==="u"&&!de(Ce,w,Ge))return Promise.reject(Bu(w.namespace));let bt=J(Ze,He,Ce,qe,Ke);if(w.validate){let C=!1;try{C=w.kind==="s"?w.validate(Je,bt):w.validate(Je,{...bt,self:!0,online:!0,removed:!1})}catch(Z){return Promise.reject(Z)}if(!C)return Promise.reject(Ve(`state validation failed for "${w.namespace}"`))}let yt=++w.optGen;X(w,{gen:yt,del:!1,value:Je,prev:Ze,bytes:Ge,timestamp:Ke}),w.kind==="s"?w.emit(Je,bt):w.emit(Je,{...bt,self:!0,online:!0,removed:!1});let gt=w.kind==="s"?"":Ce,_t=w.entries.get(gt)?.rec.sig;return Se(w,{del:!1,next:Je,...typeof ue=="function"?{updater:ue}:{},..._t!==void 0?{baseSig:_t}:{},optimisticGen:yt,prevalidatedJson:st,prevalidatedBytes:Ge})},Pe=(w,pe,ue,Ae,Ce)=>({namespace:w,initialValue:pe,requiredRoles:ue,maxBytes:Ae,entries:new Map,optimistic:null,optGen:0,snapshot:null,clearListeners:Ce,api:null,ops:[],flushState:{phase:"idle"},lastBroadcastAt:-1/0}),De=(w,pe,ue)=>(pe.api=ue,F()||(S.set(w,pe),j.scheduleRepull()),ue),ot=((w,pe,ue)=>{let Ae=`s:${w}`,Ce=S.get(Ae);if(Ce)return Ce.api;let[He,qe,Ze]=a0(w,pe,ue?.maxBytes,ue?.roles,r()||!!o(),!0,"makeState","state role gating"),[Ke,Je,$e]=ni("state handler"),st=ue?.validate,Ge={...Pe(w,He,Ze,qe,$e),kind:"s",...st?{validate:st}:{},emit:Je},bt=()=>{if(Ge.optimistic){let gt=i();return J(Ge.optimistic.prev,t(),gt,gt?[...g(gt)]:[],Ge.optimistic.timestamp)}let yt=Ge.entries.get("");return yt?we(yt.rec,yt.prev,yt.roles):null};return De(Ae,Ge,is({get:()=>le(Ge),set:yt=>Ee(Ge,!1,yt),getMeta:bt,onChange:(yt,gt)=>Ke(yt,gt,()=>{let _t=bt();return _t?[[le(Ge),_t]]:[]})},["onChange"]))}),$=((w,pe,ue)=>{let Ae=`u:${w}`,Ce=S.get(Ae);if(Ce)return Ce.api;let[He,qe,Ze]=a0(w,pe,ue?.maxBytes,ue?.roles,r()||!!o(),!1,"makeUserState","user state role gating"),[Ke,Je,$e]=ni("user state handler"),st=ue?.validate,Ge={...Pe(w,He,Ze,qe,$e),kind:"u",...st?{validate:st}:{},emit:Je},bt=gt=>{let _t=i();if(gt.length===0)return[!0,_t||void 0];let C=gt[0];if(!C)return[!1,void 0];let Z=t();if(Z!==""&&C===Z||_t!==""&&C===_t)return[!0,_t||void 0];let me=cs(Ge,C)?C:p(C)??C;return[_t!==""&&me===_t,me]},yt=()=>{if(!Ge.optimistic||Ge.optimistic.del)return null;let gt=i();return{...J(Ge.optimistic.prev,t(),gt,gt?[...g(gt)]:[],Ge.optimistic.timestamp),self:!0,online:!0,removed:!1}};return De(Ae,Ge,is({get:(...gt)=>{let[_t,C]=bt(gt);return _t&&Ge.optimistic?Ge.optimistic.del?Ge.initialValue:Ge.optimistic.value:C!==void 0?cs(Ge,C)?.value??Ge.initialValue:Ge.initialValue},getAll:()=>{if(!Ge.snapshot){let gt={};for(let[C,Z]of Ge.entries)Z.rec.del||(gt[C]=Z.value);let _t=i();Ge.optimistic&&_t&&(Ge.optimistic.del?delete gt[_t]:gt[_t]=Ge.optimistic.value),Ge.snapshot=Object.freeze(gt)}return Ge.snapshot},has:(...gt)=>{let[_t,C]=bt(gt);return _t&&Ge.optimistic?!Ge.optimistic.del:!!(C!==void 0&&cs(Ge,C))},set:gt=>Ee(Ge,!1,gt),clear:()=>Ee(Ge,!0),getMeta:(...gt)=>{let[_t,C]=bt(gt);if(_t&&Ge.optimistic)return yt();let Z=C?cs(Ge,C):void 0;return Z?Le(Z.rec,Z.prev,Z.roles,!1):null},onChange:(gt,_t)=>Ke(gt,_t,()=>{let C=[],Z=i(),me=!1;for(let[_e,re]of Ge.entries){if(Ge.optimistic&&Z&&_e===Z){me=!0;let ze=yt();ze&&C.push([Ge.optimistic.value,ze]);continue}re.rec.del||C.push([re.value,Le(re.rec,re.prev,re.roles,!1)])}if(Ge.optimistic&&!me){let _e=yt();_e&&C.push([Ge.optimistic.value,_e])}return C})},["onChange"]))}),Ne=w=>{if(F()||!z(w)||y(w))return;let pe=i(),ue=!1;for(let Ae of S.values())if(Ae.kind==="u"&&(Ae.flushState.phase!=="idle"||Ae.ops.length>0||pe&&cs(Ae,pe))){ue=!0;break}if(ue)return(async()=>{try{let Ae=[];for(let Je of S.values()){if(Je.kind!=="u")continue;let $e=Je.ops.length>0;if($e)for(let st of Je.ops)st.urgent=!0,Ae.push(st.promise.then(et,et));switch(Je.flushState.phase){case"pacing":$e&&Je.flushState.wake();break;case"idle":$e&&fe(Je);break;case"stepping":$e||Ae.push(Je.flushState.stepPromise);break;default:vt(Je.flushState)}}if(Ae.length>0){let Je;await Promise.race([Promise.allSettled(Ae),new Promise($e=>{Je=setTimeout($e,X1),Nt(Je)})]),Je!==void 0&&clearTimeout(Je)}let Ce=i();if(!Ce||F()||!z(w)||y(w))return;let He={},qe=[],Ze=new Set,Ke=0;for(let Je of S.values()){if(Je.kind!=="u")continue;let $e=cs(Je,Ce);if(!$e)continue;let st=Fu($e.rec,!1),Ge=c0(st);Ke+Ge>q1||(He[$e.rec.userId]=$e.rec.pub,qe.push(st),Ze.add($e.rec.sig),Ke+=Ge)}return Ze.size>0&&D.set(w,Ze),qe.length>0?{ok:!0,p:He,r:qe}:void 0}catch{return}})()},Fe=w=>F()||!z(w)||y(w),Ye=async(w,pe,ue)=>{try{let Ae=!gn(pe.p)||!Array.isArray(pe.r)||pe.r.length>32;if(Fe(w)||Ae){!F()&&Ae&&f?.(w);return}let Ce;try{({roomId:Ce}=await s())}catch{return}if(Fe(w))return;let He=pe.p,qe=p(w),Ze=[],Ke=0,Je=Date.now();for(let $e of pe.r){if(Fe(w))return;let st=vf($e,n,Ce,He),Ge=st&&st.k==="u"?o0(st,ku):null;if(!Ge||qe&&Ge.rec.userId!==qe){f?.(w);return}let bt=S.get(`u:${Ge.rec.ns}`);if(!bt||bt.kind!=="u"||Ge.bytes>bt.maxBytes)continue;let yt=await be(Ge,bt.requiredRoles,w);if(Fe(w))return;if(yt==="invalid"){f?.(w);return}if(yt!=="drop"){if(Ke+=yt.bytes,Ke>yf)return;Ze.push({slot:bt,rec:yt.rec,roles:yt.roles,bytes:yt.bytes,seenAt:Je})}}!Fe(w)&&Ze.length>0&&P.set(w,Ze)}finally{ue?.()}},Te=(w,pe)=>{let ue=i();if(!ue||!ge||F())return;let Ae=[];for(let Ce of S.values()){let He=Ce.entries.get(Ce.kind==="s"?"":ue);He&&He.rec.userId===ue&&!pe?.has(He.rec.sig)&&q(He.rec,Ce.requiredRoles)&&Ae.push(He.rec)}if(Ae.length!==0)if(Me())Ue(w,Ae,void 0,!0);else for(let Ce of Ae)x({t:"rec",r:Fu(Ce,!0)},w)},xe=(w,pe,ue)=>{if(F())return;let Ae=D.get(w);D.delete(w);let Ce=P.get(w);if(Ce){P.delete(w);let qe=[];for(let Ze of Ce)if(Ze.rec.userId===pe){let Ke=K(Ze.slot,Ze.rec,Ze.roles,Ze.bytes);Ke&&qe.push(Ke.rec)}else f?.(w);N(qe,w)}let He=A.get(pe);if(He){A.delete(pe);let qe=Date.now(),Ze=[];for(let Ke of He.values())if(qe-Ke.seenAt<r0&&S.get(`u:${Ke.slot.namespace}`)===Ke.slot&&q(Ke.rec,Ke.slot.requiredRoles)){let Je=K(Ke.slot,Ke.rec,Ke.roles,Ke.bytes);Je&&Ze.push(Je.rec)}N(Ze,w)}Re(w,!0),ue&&ge&&S.size>0&&(Te(w,Ae),j.onPeerJoined(w,Me()))},We=w=>{P.delete(w),D.delete(w),T.delete(w),Re(w,!1),j.onPeerDisconnected(w)};return{makeState:ot,makeUserState:$,verifyAndApplyStateRecord:async(w,pe)=>!!await ce(w,pe),prepareHandshakeReady:Ne,stageHandshakeUserState:Ye,setUserPresence:k,onPeerJoined:xe,onPeerDisconnected:w=>{We(w)},onUserLeft:w=>{if(F()||h(w))return;A.delete(w);let pe=Date.now();for(let ue of S.values())if(ue.kind==="u"){let Ae=ue.entries.get(w);Ae&&se(ue,w,Ae,pe,[...Ae.roles])}},purgeBannedUser:w=>{if(F())return;k(w,!1),A.delete(w);let pe=i(),ue=Date.now(),Ae=!1;for(let Ce of S.values()){pe&&w===pe&&Q(Ce);let He=Ce.kind==="s"?"":w,qe=Ce.entries.get(He);qe&&(Ce.kind==="u"||qe.rec.userId===w)&&(se(Ce,He,qe,ue,[]),Ce.kind==="s"&&(Ae=!0))}Ae&&j.scheduleRepull()},clearPeer:We,destroy:()=>{L||(L=!0,j.destroy(),P.clear(),D.clear(),A.clear(),b.clear(),v.clear(),T.clear(),B.forEach(w=>w.resolve(!1)),B.clear(),S.forEach(w=>{Q(w);let pe=w.ops.splice(0),ue=[];switch(w.flushState.phase){case"pacing":w.flushState.wake(),w.flushState={phase:"idle"};break;case"stepping":ue=w.flushState.activeOps.splice(0);break;case"idle":break;default:vt(w.flushState)}ie(ue),ie(pe),w.clearListeners()}))}}};var Z1=50,h0="beforeunload",Ba=new Set,j1=Object.freeze([]),d0=()=>Ba.forEach(n=>n()),Q1=n=>(Ba.add(n),Ba.size===1&&addEventListener(h0,d0),()=>{Ba.delete(n),Ba.size||removeEventListener(h0,d0)}),eT=n=>!!(n&&typeof n=="object"&&typeof n.then=="function"),tT=(n,e,t)=>{if(n!==void 0&&!Array.isArray(n))throw Ve("use must be an array of room plugins");let i=null,s=null;for(let r of n??[]){let o=r&&typeof r=="object"?r[yg]:void 0;if(!o)throw Ve("invalid plugin in use[]; expected roles() or scale()");if(o.kind==="roles"){if(i)throw Ve('duplicate plugin "roles" in use[]');i=o}else{if(s)throw Ve('duplicate plugin "scale" in use[]');s=o}}if(!i&&ou.test(e))throw Eg;return i?.selfAsAdmin&&ly(t)&&Sg(),[i,s]},f0=n=>n.phase==="leaving"||n.phase==="left",Ou=n=>n.phase==="direct-pending"||n.phase==="virtual-upgrading",_f=n=>n.phase==="virtual-only"||n.phase==="virtual-upgrading",p0=(n,e,t,i={})=>{let{endpointIdentity:s,clientId:r,appId:o="",roomId:a="",password:l="",maxUsers:c,identity:u,maxReceiveBytes:d,onBeforeLeave:h}=i;if(c!==void 0&&!gi(c))throw rr("maxUsers");u!==void 0&&xu({identity:u});let[p,y]=tT(i.use,a,u),g=!!p,m=s&&!eT(s)?s:void 0,f=r??(m?m.peerId:vu()),S=m?m.peerId:"",T="",_={phase:"active"},R=!1,P=a,D=null,A=null,v=null,b=()=>S,B=()=>T,G=()=>f0(_),L=()=>_.phase==="active",F=()=>{v=null},z=new Set,U=[],W=E=>{let[O,oe,ke]=ni(E);return U.push(ke),[O,oe]},[k,X]=W("onPeerActivated"),[Q,Se]=W("onPeerDeactivated"),[Me,Re]=W("onRoomIdChanged"),[ye,Be]=W("onLeave"),[de,J]=W("onPeerJoin"),[we,Le]=W("onPeerLeave"),[q,se]=W("onUserJoin"),[ge,x]=W("onUserLeave"),[te,be]=W("onError"),V=E=>{G()||be({...E,appId:o,roomId:P})},K=E=>{R||_.phase!=="active"||(R=!0,_={phase:"setup-failed"},queueMicrotask(()=>{V(E),_e()}))},ae=(s?Promise.resolve(s):oy(o,f)).then(E=>(S=E.peerId,E),E=>{throw K({code:"identity-failed",message:An(E,"endpoint identity resolution failed"),cause:E}),E});ae.catch(et);let ce=S?Promise.resolve(S):ae.then(E=>E.peerId);ce.catch(et);let Oe=E=>{E&&E!==P&&(P=E,Re(E))},Ie=new Map,Ue=uy(o,a,u===void 0?void 0:{identity:u},f).then(E=>(T=E.userId,G()||je?.setUserPresence(T,!0),F(),E),E=>{throw K({code:"identity-failed",message:An(E,"identity resolution failed"),cause:E}),E});Ue.catch(et);let N=p?.selfAsAdmin&&!ou.test(a)?Ue.then(E=>{let O=Dg(a,E.userId);return G()||Oe(O),O}):void 0;N?.catch(et);let M=E=>!!(E&&E.session.phase!=="direct-pending"),j=(E,O)=>O?!!E:M(E),H=E=>E.session.phase==="direct-active"||Ou(E.session)&&E.session.verified,ie=E=>{let O=b();return O&&E===O?B():Ie.get(E)?.userId??A?.getPeerUserId(E)??E},ne=E=>{let O=b();return O&&E===O?B()||void 0:Ie.get(E)?.userId??A?.getPeerUserId(E)},I=(E,O)=>{let oe=0;for(let[ke,it]of Ie)ke!==O&&M(it)&&ie(ke)===E&&oe++;return oe},Y=(E,O,oe)=>{let ke=O.emittedUserId;if(!ke||ke===oe){O.emittedUserId=oe,!ke&&!G()&&je?.setUserPresence(oe,!0);return}let it=B(),ct=I(ke,E)===0,At=I(oe,E)===0;O.emittedUserId=oe,G()||(ct&&(!it||ke!==it)&&(x({userId:ke,peerId:E}),je?.setUserPresence(ke,!1),je?.onUserLeft(ke)),At&&(!it||oe!==it)&&(je?.setUserPresence(oe,!0),je?.onPeerJoined(E,oe,fe(E)),se({userId:oe,peerId:E,roles:We(E)})))},ee=(E,O)=>{if(!O)return;let oe=Ie.get(E);!oe||H(oe)||oe.userId!==O&&(oe.userId=O,F(),M(oe)&&Y(E,oe,O))},fe=E=>Ie.get(E)?.session.phase==="direct-active",le=E=>M(Ie.get(E)),ve=E=>Ie.has(E),Ee=(E,O=!1)=>{let oe=Ie.get(E)?.session;if(!(!oe||oe.phase==="virtual-only"))return oe.phase==="direct-active"||O?oe.peer:void 0},Pe=(E=!1)=>{let O=[];for(let[oe,ke]of Ie)j(ke,E)&&O.push(oe);return O},De=(E=!0)=>{let O=[];for(let oe of Ie.keys()){let ke=Ee(oe,!E);ke&&O.push([oe,ke])}return O},ot=(E=!0)=>De(E).map(O=>O[0]),$=(E,O)=>{switch(delete O.deferredReady,O.session.phase){case"virtual-upgrading":O.session={phase:"virtual-only",virtual:O.session.virtual},F();return;case"direct-pending":case"direct-active":Ie.delete(E),F();return;case"virtual-only":return;default:vt(O.session)}},Ne=(E,O)=>{let oe=[];for(let[ke,it]of Ie)j(it,O)&&ie(ke)===E&&oe.push(ke);return oe},Fe=E=>{let O=Ne(E,!1);return O.length?O:Ne(E,!0)},Ye=(E,O=!1)=>{if(!E)return;let oe=[],ke=new Set,it=ct=>{ke.has(ct)||(ke.add(ct),oe.push(ct))};for(let ct of Array.isArray(E)?E:[E])if(j(Ie.get(ct),O))it(ct);else{let At=Ne(ct,O);At.length?At.forEach(it):it(ct)}return oe},Te=(E,O=!1)=>j(Ie.get(E),O)?E:Ne(E,O).sort((oe,ke)=>{let it=fe(oe);return it!==fe(ke)?it?-1:1:yi(oe,ke)})[0],xe=E=>!!(E&&D?.isPeerBanned(E)),We=(E=b())=>D?.getPeerRoles(E)??j1,je=null,ut=(E,O,oe)=>{if(G())return;let ke=B();oe&&(!ke||O!==ke)&&je?.setUserPresence(O,!0),je?.onPeerJoined(E,O,fe(E));let it=We(E);J({peerId:E,userId:O,roles:it}),oe&&(!ke||O!==ke)&&se({userId:O,peerId:E,roles:it})},ht=(E,O,oe,ke)=>{if(!O)return;let it=B();je?.onPeerDisconnected(E),Se(E),G()||(Le({peerId:E,userId:ke}),oe&&(!it||ke!==it)&&(x({userId:ke,peerId:E}),je?.setUserPresence(ke,!1),je?.onUserLeft(ke)))},Dt=et,w=(E,O)=>{let oe=Ye(E);return(oe?Array.isArray(oe)?oe:[oe]:Pe(!1)).flatMap(ke=>le(ke)?[Promise.resolve(O(ke,Ee(ke,!1)))]:(bg(ke),[]))},pe=E=>{let O=!1,oe=()=>{ke()},ke=Iy(E,40,150,()=>{O=!0,z.delete(oe)});O||z.add(oe)},ue=(E,O,oe)=>{let ke=Ee(E,!0);ke&&(!O||ke===O||oe===Xn)&&rt.send("",{target:E}).catch(et),me(E,O,oe)},Ae=(E,O)=>{O!==Xn&&V({code:"peer-error",peerId:E,message:An(O,"peer error"),cause:O})},Ce=(E,O)=>{ve(E)&&Ae(E,O),ue(E,void 0,O)},He=i0({iterate:w,isActive:le,onPeerError:Ce,preparePeer:E=>{let O=Ee(E,!1);return O?Promise.resolve(O):A?A.prepareMediaPeer(E):Promise.reject(jr)},getPeerUserId:ie,onPeerMediaPinChange:(E,O)=>{A?.setPeerMediaPinned(E,O)}}),qe=(E,O)=>{let oe=Ie.get(E)?.session;if(oe)switch(oe.phase){case"direct-active":return oe.transport;case"direct-pending":return O?oe.transport:void 0;case"virtual-upgrading":return O?oe.transport:oe.virtual;case"virtual-only":return oe.virtual;default:return vt(oe)}},{makeAction:Ze,makeInternalAction:Ke,makeInternalRequestAction:Je,handleData:$e,clearPeer:st,clearListeners:Ge}=Yy({getPeerIds:Pe,canReceiveFromPeer:(E,O)=>!xe(E)&&(le(E)||Bt.canReceiveFromPeer(E,O)),onPeerError:Ce,getTransport:qe,broadcastInline:(E,O,oe)=>A?A.broadcastInline(E,O,oe):!1,registerActionAuthority:(E,O)=>{if(!D)throw va("action role gating");A?.registerActionAuthority(E,O)},getLocalActionCert:(E,O)=>D?D.getLocalActionCert(E,O):Promise.resolve(null),authorizePeerAction:(E,O,oe)=>D?D.authorizePeerAction(E,O,oe):!1,getPeerRoles:E=>We(E),getPeerUserId:ie,resolveSendTarget:Ye,resolveRequestTarget:Te,onUnknownType:E=>{E==="@_state"&&!G()&&_t()},...d===void 0?{}:{maxReceiveBytes:d}}),bt=async()=>(await xn,[await Ue,await D?.getAuthorityInfo()]),[yt,gt]=Sa(512,8),_t=()=>{if(!je){let E=u0({appId:o,getRoomId:()=>P,getSelfId:b,getLocalUserId:B,ensureReady:async()=>{let[O,oe]=await bt();return{selfId:b(),user:O,roomId:oe?.roomId??P}},hasRolesPlugin:()=>g,getRolesProvider:()=>D,getScaleProvider:()=>A,isPeerActive:le,isPeerPendingHandshake:O=>!!(Bt.getPeer(O)&&!fe(O)),isDirectPeer:fe,getDirectPeerIds:()=>ot(!0),isUserOnline:O=>{let oe=B();return!!(oe&&O===oe||I(O)>0)},getKnownPeerUserId:ne,isPeerBanned:O=>!!(O&&xe(O)),getPeerRoles:O=>We(O),makeInternalAction:Ke,onInvalidRecord:O=>{let oe=b();!O||O===oe||yt(O)&&(gt(O),Ce(O,ru("excessive invalid state records")))}});if(G())E.destroy();else{T&&E.setUserPresence(T,!0);for(let[O,oe]of Ie)M(oe)&&E.setUserPresence(ie(O),!0)}je=E}return je},C=E=>{let O=Ie.get(E);if(!O)return[!1,!1,ie(E),void 0];let oe=M(O),ke=O.emittedUserId??O.userId??A?.getPeerUserId(E)??E,it=O.session.phase==="virtual-only"?void 0:O.session.peer,ct=_f(O.session)?O.session.virtual:null;Ie.delete(E),ct?.close?.();let At=oe&&I(ke,E)===0;return oe&&F(),[oe,At,ke,it]},Z=(E,O)=>{je?.clearPeer(E),st(E,O),He.clearPeer(E)},me=(E,O,oe)=>{let ke=oe===void 0?jr:Bn(oe,Ai),it=ke===Xn,ct=Ee(E,!0);if(O){if(ct!==O)if(it){if(A?.markPeerBanned(E),!ve(E))return}else return}else if(!ve(E)){it&&A?.markPeerBanned(E);return}let At=Ie.get(E);if(!it&&ct&&At?.session.phase==="virtual-upgrading"){ft(E,ke),je?.clearPeer(E),$(E,At),ct.destroy(),A?.removeDirectPeer(E,ct,ke),e(E,!1);return}it&&A?.markPeerBanned(E),ft(E,ke),Z(E,ke);let[tn,Ni,So,dr]=C(E);ht(E,tn,Ni,So),dr?((it||oe===eo)&&!G()?pe(dr):dr.destroy(),A?.removeDirectPeer(E,dr,ke),e(E,!it&&oe!==eo)):tn&&A?.removeDirectPeer(E,void 0,ke)},_e=()=>{if(f0(_))return _.promise;let{promise:E,resolve:O,reject:oe}=Promise.withResolvers();return _={phase:"leaving",promise:E},(async()=>{h?.(),lt.clear();for(let At of Pe(!0))Bt.clearPeer(At,Td);Be();let ke=A?ot(!1).filter(At=>{let tn=Ie.get(At)?.session;return tn&&tn.phase!=="virtual-only"&&tn.transport.isOpen}):void 0,it=Ie.size>0&&(!ke||ke.length>0),ct=new AbortController;it&&rt.send("",{...ke?{target:ke}:{},signal:ct.signal}).catch(et),A&&await A.announceLeave(),it&&await new Promise(At=>{setTimeout(At,Z1)}),ct.abort();try{A?.destroy();for(let tn of z)tn();z.clear();let At=Pe(!0);for(let tn of At){let Ni=Ie.get(tn);if(!Ni)continue;let So=Ni.session.phase==="virtual-only"?null:Ni.session.peer,dr=_f(Ni.session)?Ni.session.virtual:null;Ie.delete(tn),So?.destroy(),dr?.close?.()}Ie.clear(),F();for(let tn of At)Z(tn,Td)}finally{_={phase:"left",promise:E};for(let At of[...U,He.clearListeners,Ge,()=>je?.destroy()])At();try{Dt()}finally{t()}}})().then(O,oe),E},re=Je("ping");re.onRequest(()=>"");let ze=Ke("signal"),Qe=Ke("stream",{maxPayloadBytes:65536}),rt=Ke("leave",{sendToPending:!0,receiveWhilePending:!0}),nt=Ke("hsdata",{sendToPending:!0,receiveWhilePending:!0,maxPayloadBytes:65536}),mt=Ke("hsready",{sendToPending:!0,receiveWhilePending:!0,maxPayloadBytes:131072}),lt=new Map,dt=an(256),wt=(E=!1,O)=>{let oe=new Set([B()]);for(let[ke,it]of Ie)M(it)&&oe.add(ie(ke));if(E)for(let[ke,it]of lt)ke!==O&&oe.add(it);return oe},at=(E,O=!1)=>{if(c===void 0||le(E))return!1;let oe=wt(O,E),ke=Ie.get(E)?.userId??A?.getPeerUserId(E)??dt.get(E)??E;return!oe.has(ke)&&oe.size>=c},Ht=E=>{let O=Ie.get(E)?.userId??A?.getPeerUserId(E)??dt.get(E);return!xe(b())&&!xe(E)&&!(O!==void 0&&at(E,!0))},It=(E,O,oe)=>{if(Ee(E,!0)!==O)return;let ke=oe===Ms,it=ke?Xn:eo;if(ke)A?.markPeerBanned(E);else{let At=Ie.get(E)?.userId??A?.getPeerUserId(E);At&&dt.set(E,At)}let ct=ke?D?.getBanReason(ie(E))??D?.getBanReason(E):void 0;Bt.clearPeer(E,it),je?.clearPeer(E),lt.delete(E),mt.send({ok:!1,err:oe,...ct!==void 0?{reason:ct}:{}},{target:E}).catch(et).finally(()=>{Ee(E,!0)===O&&me(E,O,it)})},Rt=(E,O)=>xe(E)?(It(E,O,Ms),!1):c===void 0||le(E)?!0:at(E,!0)?(It(E,O,Qr),!1):(lt.set(E,ie(E)),!0),ft=(E,O)=>{Bt.clearPeer(E,O),lt.delete(E)},Ot=(E,O)=>{if(E&&typeof E=="object"&&E.ok===!0){if(Bt.getPeer(O)&&!fe(O)&&!xe(O)&&!at(O)){_t().stageHandshakeUserState(O,E,()=>{!G()&&Bt.getPeer(O)&&ln("",O)});return}ln("",O);return}ln(E,O)},Ct=(E,O,oe)=>{if(oe&&Ee(E,!0)!==oe)return;let ke=Ie.get(E);if(!ke||!Ou(ke.session))return;if(ke.userId=O.userId,F(),xe(E)||xe(O.userId))throw A?.markPeerBanned(E),Xn;let it=ke.deferredReady;delete ke.deferredReady,ke.session={...ke.session,verified:!0},A?.setPeerSignPublicKey(E,O.peerPubKey),it!==void 0&&queueMicrotask(()=>{let ct=Ie.get(E);ct&&H(ct)&&(!oe||Ee(E,!0)===oe)&&Ot(it,E)})},en={get selfId(){return b()},appId:o,initialRoomId:a,password:l,...c===void 0?{}:{maxUsers:c},getRoomId:()=>P,setEffectiveRoomId:Oe,getLocalEndpointIdentity:()=>ae,getLocalUserIdentity:()=>Ue,getPeerUserId:ie,getKnownPeerUserId:ne,getUserPeerIds:Fe,setPeerUserId:ee,getActivePeerIds:()=>Pe(!1),getDirectActivePeerIds:()=>ot(!0),getAllPeerIds:()=>Pe(!0),isPeerActive:le,getPeerHandle:Ee,kickPeer:(E,O)=>ue(E,void 0,O),emitError:V,makeInternalAction:Ke,deliverRawData:(E,O)=>{xe(E)||$e(E,O)},getRolesProvider:()=>D,getScaleProvider:()=>A,activateVirtualPeer:(E,O)=>{if(!L()||xe(E)||at(E,!0))return O.close?.(),!1;if(fe(E))return O.close?.(),!0;let oe=Ie.get(E),ke=M(oe),it=oe?.userId??A?.getPeerUserId(E)??E,ct=!ke&&I(it,E)===0;if(!oe)Ie.set(E,{session:{phase:"virtual-only",virtual:O},userId:it,emittedUserId:it});else switch(oe.userId=it,oe.session.phase){case"virtual-only":oe.session.virtual!==O&&oe.session.virtual.close?.(),oe.session={phase:"virtual-only",virtual:O};break;case"virtual-upgrading":oe.session.virtual!==O&&oe.session.virtual.close?.(),oe.session={...oe.session,virtual:O};break;case"direct-pending":oe.session={phase:"virtual-upgrading",virtual:O,peer:oe.session.peer,transport:oe.session.transport,verified:oe.session.verified},oe.emittedUserId=it;break;case"direct-active":break;default:vt(oe.session)}return F(),ke||ut(E,it,ct),!0},deactivateVirtualPeer:(E,O)=>{if(fe(E))return;let oe=Ie.get(E);if(!oe||!_f(oe.session))return;let ke=Bn(O,Ai),it=oe.emittedUserId??oe.userId??A?.getPeerUserId(E)??E,ct=oe.session.virtual;oe.session.phase==="virtual-upgrading"?(oe.session={phase:"direct-pending",peer:oe.session.peer,transport:oe.session.transport,verified:oe.session.verified},delete oe.emittedUserId):Ie.delete(E),ct.close?.();let At=I(it,E)===0;F(),ve(E)||Z(E,ke),ht(E,!0,At,it)},purgeBannedUserState:E=>{je?.purgeBannedUser(E)},onRolesChanged:F,onPeerActivated:(E,O)=>k(E,O,()=>De(!0)),onPeerDeactivated:Q,onRoomIdChanged:Me,onLeave:ye},oi=jy({endpointIdentityP:ae,appId:o,roomId:N??a,getUserIdentity:()=>Ue,onVerified:Ct}),Bt=Qy({selfIdP:ce,onPeerHandshake:oi.run,onHandshakeError:(E,O)=>{O===Xn||xe(E)||V({code:"handshake-failed",peerId:E,message:An(O,"handshake failed"),cause:O})},deferResponderReady:c!==void 0,sendHandshakeData:(E,O,oe)=>nt.send(E,{target:O,...oe===void 0?{}:{metadata:oe}}),sendHandshakeReady:(E,O)=>mt.send(E,{target:O}),onLocalHandshakePassed:(E,O)=>xe(E)?(It(E,O,Ms),!1):at(E)?(It(E,O,Qr),!1):!0,acquireAdmissionSlot:(E,O)=>Ee(E,!0)!==O||G()?!1:Rt(E,O),beforeSendHandshakeReady:(E,O)=>Ee(E,!0)===O&&!xe(E)&&je?je.prepareHandshakeReady(E):void 0,onActivate:(E,O)=>{if(xe(E)){lt.delete(E),ue(E,O,Xn);return}if(at(E)){It(E,O,Qr);return}let oe=Ie.get(E);if(lt.delete(E),!oe||!Ou(oe.session)||oe.session.peer!==O)return;let ke=oe.session.phase==="virtual-upgrading",it=oe.session.phase==="virtual-upgrading"?oe.session.virtual:null,ct=oe.userId??E;oe.userId=ct,delete oe.deferredReady;let At=!ke&&I(ct,E)===0;oe.session={phase:"direct-active",peer:O,transport:oe.session.transport},it?.close?.(),F(),A?.addDirectPeer(E,O),X(E,O),O.setHandlers({signal:tn=>{Ee(E,!1)===O&&ze.send(tn,{target:E}).catch(et)}}),ke?(Y(E,oe,ct),je?.onPeerJoined(E,ct,!0)):(oe.emittedUserId=ct,ut(E,ct,At))},onFailure:(E,O,oe)=>{if(lt.delete(E),oe===Xn){It(E,O,Ms);return}ue(E,O,oe)}}),Ui,Wt,cn=null;if(p)try{let E=p.setup(en,N);D=E.provider,Ui=E.api}catch(E){cn={error:E},K({code:"plugin-failed",plugin:"roles",message:An(E,"roles setup failed"),cause:E})}if(y&&!cn)try{let E=y.setup(en);A=E.provider,Wt=E.api}catch(E){cn={error:E},K({code:"plugin-failed",plugin:"scale",message:An(E,"scale setup failed"),cause:E})}let xn=cn?Promise.reject(cn.error):$t([ae,Ue,...N?[N]:[]]).then(et);xn.catch(et),A&&!cn&&_t();let ln=(E,O)=>{if(!G()){if(E&&typeof E=="object"&&E.ok===!1){if(!Bt.getPeer(O)||fe(O))return;if(E.err==="room full"){Bt.clearPeer(O,eo),V({code:"room-full",peerId:O,message:Qr}),me(O,Ee(O,!0),eo);return}if(E.err==="peer banned"){let oe=typeof E.reason=="string"&&E.reason.length<=512?E.reason:void 0;Bt.clearPeer(O,Xn),V(wg(oe,O)),ue(O,Ee(O,!0),Xn);return}}Bt.receiveReady(O)}};ze.onMessage((E,{peerId:O})=>{Ee(O,!1)?.signal(E)}),Qe.onMessage((E,{peerId:O})=>{He.receiveStreamMeta(E,O)}),rt.onMessage((E,{peerId:O})=>me(O,void 0,Tg)),nt.onMessage((E,{peerId:O,metadata:oe})=>{G()||Bt.receiveData(E,O,oe)}),mt.onMessage((E,{peerId:O})=>{if(G())return;let oe=Ie.get(O);if(!oe||!H(oe)){oe&&Ou(oe.session)&&!oe.session.verified&&Bt.getPeer(O)&&(oe.deferredReady=E);return}Ot(E,O)}),n((E,O)=>{if(!L()){E.destroy();return}if(!Ht(O)){E.destroy();return}let oe=Ie.get(O);if(oe)switch(oe.session.phase){case"virtual-only":je?.clearPeer(O);break;case"direct-pending":case"virtual-upgrading":{let ct=oe.session.peer;if(ct===E)return;let At=Ve("peer replaced");ct.destroy(),ft(O,At),je?.clearPeer(O);let tn=Ie.get(O);tn&&Ee(O,!0)===ct&&$(O,tn);break}case"direct-active":{let ct=oe.session.peer;if(ct===E)return;let At=Ve("peer replaced");ct.destroy(),ft(O,At);let[tn,Ni,So]=C(O);Z(O,At),ht(O,tn,Ni,So),A?.removeDirectPeer(O,ct,At);break}default:vt(oe.session)}let ke=Dy(E,()=>{let ct=Ie.get(O)?.session;return!!(ct&&ct.phase!=="virtual-only"&&ct.transport===ke)}),it=Ie.get(O);it?.session.phase==="virtual-only"?(delete it.deferredReady,it.session={phase:"virtual-upgrading",virtual:it.session.virtual,peer:E,transport:ke,verified:!1}):Ie.set(O,{session:{phase:"direct-pending",peer:E,transport:ke,verified:!1}}),Bt.addPeer(O,E),E.setHandlers({data:ct=>{Ee(O,!0)===E&&!xe(O)&&(A?.handleFrame(O,ct)||$e(O,ct))},stream:ct=>{xe(O)||He.receiveRemoteStream(O,ct)},close:()=>me(O,E,jr),error:ct=>{ii("peer",ct),Ee(O,!0)===E&&Ae(O,ct),me(O,E,ct)}}),Bt.start(O,E)}),Ag&&(Dt=Q1(()=>{_e().catch(et)}));let yn={ready:xn,makeAction:Ze,makeState:((E,O,oe)=>_t().makeState(E,O,oe)),makeUserState:((E,O,oe)=>_t().makeUserState(E,O,oe)),leave:_e,ping:async E=>{let O=Date.now();return await re.request("",{target:E}),Date.now()-O},getSelf:async()=>{let[E,O]=await bt();return{peerId:b(),userId:E.userId,identityPersistence:E.persistence??"none",roomId:O?.roomId??P,baseRoomId:O?.baseRoomId??a,isAdmin:O?.isAdmin??!1,roles:O?.roles??[]}},getPeers:()=>nu(Pe(!1).map(E=>{let O=Ee(E,!1),oe=!!O;return[E,{userId:ie(E),connection:O?O.connection:null,direct:oe,hops:oe?1:A?.getRoute(E)?.hops??2,roles:[...We(E)]}]})),getUsers:()=>{if(v)return v;let E=B(),O={};for(let ke of Pe(!1)){let it=ie(ke);E&&it===E||(O[it]??={peerIds:[],roles:We(it)}).peerIds.push(ke)}let oe={};for(let[ke,it]of to(O))oe[ke]=Object.freeze({peerIds:Object.freeze(it.peerIds),roles:Object.isFrozen(it.roles)?it.roles:Object.freeze([...it.roles])});return v=Object.freeze(oe),v},addStream:(E,O={})=>He.addStream(E,O,Qe.send),removeStream:(E,O={})=>{He.removeStream(E,O.target)},replaceTrack:(E,O,oe={})=>He.replaceTrack(E,O,oe.target),...Ui,...Wt,onPeerJoin:(E,O)=>de(E,O,()=>Pe(!1).map(oe=>[{peerId:oe,userId:ie(oe),roles:[...We(oe)]}])),onPeerLeave:we,onUserJoin:(E,O)=>q(E,O,()=>{let oe=B(),ke=[],it=new Set;for(let ct of Pe(!1)){let At=ie(ct);(!oe||At!==oe)&&!it.has(At)&&(it.add(At),ke.push([{userId:At,peerId:ct,roles:[...We(ct)]}]))}return ke}),onUserLeave:ge,onPeerStream:He.onPeerStream,onError:te};return is(yn,["onPeerJoin","onPeerLeave","onUserJoin","onUserLeave","onPeerStream","onError",...Ui?["onRoleChange"]:[]]),[yn,{localEndpointP:ae,effectiveRoomIdP:N,hasSetupFailed:()=>R,getScaleProvider:()=>A,setOnScaleTargetsChanged:E=>{A?.setOnTargetsChanged(E)},canConnectPeer:Ht,emitError:E=>{G()||be(E)}}]};var bf=5333,nT=[233,533,1333],iT=(n,e)=>{let t={...n};for(let[i,s]of to(e))s!==void 0&&(t[i]=s);return t},Sf=(n,e)=>{let t=n.get(e);return t||(t=new Map,n.set(e,t)),t},m0=({defaultConfig:n,init:e,subscribe:t,announce:i})=>{let s=vu(),r=new Map;return((o,a,...l)=>{if(!o)throw Ve("config map required");if(l.length>0&&l[0]!==void 0)throw Ve("joinRoom takes 2 arguments; register error listeners via room.onError(fn)");let c=n?iT(n,o):o,{appId:u}=c;if(!u)throw eu("appId");if(!a)throw eu("roomId");if(c.maxReceiveBytes!==void 0&&!gi(c.maxReceiveBytes))throw rr("maxReceiveBytes");if(c.maxUsers!==void 0&&!gi(c.maxUsers))throw rr("maxUsers");xu(c);let d=r.get(u)?.get(a);if(d?.phase==="occupied")throw Ve(`already joined room "${a}" for appId "${u}"`);d?.phase==="leaving"&&d.finalizeCleanup();let h={phase:"active"},p="unconfirmed",y=a,g,m=et,f=et,S=et,T=()=>h.phase!=="active",_=new Map,R=[],P=L=>_a(ei,u,L),D=L=>{let F=r.get(u);if(!F)return;let z=F.get(a);if(z&&L(z)&&F.delete(a),y!==a){let U=F.get(y);U&&L(U)&&F.delete(y)}F.size===0&&r.delete(u)},A=()=>{if(h.phase!=="left"){h={phase:"left",relaysStopped:!1},m=et,D(L=>L.phase==="occupied"&&L.room===B||L.phase==="leaving"&&L.finalizeCleanup===A);for(let L of _.values())L.connectedPeer&&!L.connectedPeer.isDead&&L.connectedPeer.destroy(),L.answeringPeer&&!L.answeringPeer.isDead&&L.answeringPeer.destroy(),Ci(L),Ua(L),L.connection={phase:"disconnected"};_.clear(),S()}},v=L=>{for(let F of L)F.announce.phase==="active"&&(F.announce.timer=Et(F.announce.timer))},b=[],[B,G]=p0(L=>{m=L},(L,F=!0)=>{if(h.phase==="left")return;let z=_.get(L);z?.connectedPeer&&df(z,z.connectedPeer),si(_),F&&f()},A,{clientId:s,appId:u,roomId:a,...c.password===void 0?{}:{password:c.password},...c.maxUsers===void 0?{}:{maxUsers:c.maxUsers},...c.use===void 0?{}:{use:c.use},...c.identity===void 0?{}:{identity:c.identity},...c.maxReceiveBytes===void 0?{}:{maxReceiveBytes:c.maxReceiveBytes},onBeforeLeave:()=>{h.phase==="active"&&(h={phase:"leaving-flush"}),v(b);let L=Sf(r,u),F={phase:"leaving",finalizeCleanup:A},z=L.get(a);if((!z||z.phase!=="occupied"||z.room===B)&&L.set(a,F),y!==a){let U=L.get(y);(!U||U.phase!=="occupied"||U.room===B)&&L.set(y,F)}}});try{let L=G.localEndpointP.then(H=>H.peerId);L.catch(et);let F=H=>{h.phase!=="left"&&G.emitError(H)},z={config:c,appId:u,roomId:a,peerId:""},U=G.effectiveRoomIdP?.then(H=>{if(y=H,z.roomId=H,H!==a&&h.phase==="active"){let ie=Sf(r,u),ne=ie.get(H);ne?.phase==="leaving"&&ne.finalizeCleanup(),ie.has(H)||ie.set(H,{phase:"occupied",room:B})}return H});U?.catch(et);let W=H=>{let ie=U?U.then(H):H(a);return ie.catch(et),ie},k=W(H=>wa(P(H))),X=$t([U??Promise.resolve(a),L]).then(([H,ie])=>(g=ie,z.peerId=ie,wa(_a(P(H),ie))));X.catch(et);let Q=W(H=>Og(c.password??"",u,H)),Se=H=>async(ie,ne,I)=>({type:ie.type,sdp:await H(Q,ie.sdp,ky(ie.type,ne,I))}),Me=Se(Hg),Re=Se(Vg),ye=!1,Be=!1,{checkout:de,getOffers:J,claimLeased:we,reclaimLeased:Le,destroy:q}=Gy(()=>ff(!0,c)),se=async(H,ie,ne)=>{let I=await H.getOffer();if(!I||I.type!=="offer")throw Ve("failed to get offer for peer");return(await Re(I,ie,ne)).sdp},ge=(H,ie)=>{if(T()){H.destroy();return}let ne=lo(_,ie);if(ne.connectedPeer&&ne.connectedPeer!==H){if(hf(ne.connectedPeer)!=="stale"){H.destroy();return}La(ne)}zy(ne,H),m(H,ie),Ci(ne),H.isDead&&ne.connectedPeer===H&&(df(ne,H),si(_))},x=!!c.passive,te=et,be=et;f=()=>{te(),!(x||!ye||Be)&&(Be=!0,queueMicrotask(()=>{Be=!1,h.phase==="active"&&be()}))};let V=(H,ie)=>{if(h.phase==="left")return;let ne=_.get(ie);ne?.connectedPeer===H&&(La(ne),si(_),f())},{handleMessage:K,dialPeer:ae}=Vy({appId:u,getRoomId:()=>y,config:c,peerStates:_,getRootTopicPlaintext:()=>P(y),rootTopicP:k,selfTopicP:X,toPlain:Me,toCipher:Re,isLeaving:T,onError:F,checkoutOffers:de,claimLeasedOffer:we,reclaimLeasedOffer:Le,encryptOffer:se,initPeer:ff,connectPeer:ge,disconnectPeer:V,announceIntervals:R,announceIntervalMs:bf,getSelfIdNow:()=>g,selfIdP:L,onPeerDiscovered:H=>{G.canConnectPeer(H)&&G.getScaleProvider()?.notePeerDiscovered(H)&&te()},shouldConnectPeer:(H,ie)=>G.canConnectPeer(H)&&(G.getScaleProvider()?.shouldConnectPeer(H,ie)??!0)});te=()=>{let H=G.getScaleProvider();if(!(T()||x||!H))for(let ie of H.getTargetNeighbors())ae(ie)};let ce=e(c);b=(Array.isArray(ce)?ce:[ce]).map(H=>{let ie=Promise.resolve(H);return ie.catch(et),{rawItem:H,relayP:ie,leaseReleased:!1,subscription:{phase:"booting"},announce:{phase:"waiting"},gen:0,intervalMs:bf,attempts:0,errors:0,initial:"pending"}});let Oe=H=>{H.leaseReleased||(H.leaseReleased=!0,by(H.rawItem))};S=()=>{if(!(h.phase==="left"&&h.relaysStopped)){h={phase:"left",relaysStopped:!0},v(b);for(let H of b){let ie=H.subscription;H.subscription={phase:"closed"},H.gen+=1,H.announce={phase:"closed"},ie.phase==="subscribed"&&ie.unsub(),ie.phase!=="subscribing"&&Oe(H)}q()}};let Ie=b.length,Ue=H=>{p==="error-reported"||G.hasSetupFailed()||T()||(p="error-reported",queueMicrotask(()=>{!T()&&!G.hasSetupFailed()&&F({code:"relay-failed",message:An(H,"all signaling relays failed"),appId:u,roomId:y,...H!==void 0?{cause:H}:{}})}))},N=H=>{p==="unconfirmed"&&Ie>0&&b.every(ie=>ie.subscription.phase==="boot-failed")&&Ue(H)},M=(H,ie)=>{switch(H.subscription.phase){case"booting":case"subscribing":H.subscription={phase:"boot-failed"},N(ie);return;case"subscribed":case"closed":case"boot-failed":return;default:vt(H.subscription)}};b.forEach(H=>{let ie=H.relayP[sr];typeof ie=="function"&&ie().then(ne=>{ne&&M(H,ne)})});let j=b.map(async(H,ie)=>{let ne,I;try{[ne,I]=await $t([k,X])}catch{return H.subscription={phase:"closed"},Oe(H),et}if(T())return H.subscription={phase:"closed"},Oe(H),et;let Y;try{Y=await H.relayP}catch(ee){return M(H,ee),Oe(H),et}if(T())return H.subscription={phase:"closed"},Oe(H),et;H.subscription={phase:"subscribing"};try{let ee=await t(Y,ne,I,K(ie),le=>L.then(ve=>J(le,(Ee,Pe)=>se(Ee,ve,Pe))),z),fe=le=>le.subscription.phase==="closed";return T()||fe(H)?(ee(),H.subscription={phase:"closed"},Oe(H),et):(H.subscription={phase:"subscribed",unsub:ee},p==="unconfirmed"&&(p="healthy"),ee)}catch(ee){return H.subscription={phase:"boot-failed"},Oe(H),N(ee),et}});return x||$t([k,X]).then(([H,ie])=>{if(T())return;let ne=(Y,ee)=>!T()&&Y.announce.phase==="active"&&Y.gen===ee,I=async(Y,ee,fe,le)=>{if(!ne(ee,le))return;let ve,Ee=ee.initial==="pending";try{ve=await i(Y,H,ie,z),ee.errors=0,Ee&&(ee.initial="succeeded")}catch(Ne){if(T()||ee.announce.phase==="closed")return;if(ee.errors===0&&c.relayConfig?.warnOnRelayFailure!==!1&&qn(`announce failed - ${An(Ne,"")}`),ee.errors+=1,Ee){ee.initial="failed";let Fe=b.some(Te=>Te.initial==="succeeded"),Ye=Ie>0&&b.every(Te=>Te.subscription.phase==="boot-failed"||Te.announce.phase!=="waiting"&&Te.initial!=="pending");!Fe&&Ye&&Ue(Ne)}}if(!ne(ee,le))return;if(typeof ve=="number")R[fe]=ve,ee.intervalMs=ve;else if(typeof ve=="object"&&ve!==null){if("stopAnnouncing"in ve){ee.announce={phase:"closed"};return}ee.intervalMs=ve.nextAnnounceMs,ye||=ve.reannounceOnDisconnect===!0}let Pe=ee.attempts++,De=nT[Pe]??(Pe===3&&typeof ve=="object"?bf:void 0),ot=typeof De=="number"?Math.min(ee.intervalMs,De):ee.intervalMs,$=setTimeout(()=>{ee.announce.phase==="active"&&ee.announce.timer===$&&(ee.announce.timer=null),I(Y,ee,fe,le)},ot);Nt($),ee.announce.phase==="active"?ee.announce.timer=$:clearTimeout($)};be=()=>{v(b),b.forEach((Y,ee)=>{if(Y.subscription.phase!=="subscribed"||Y.announce.phase==="closed")return;let fe=++Y.gen;Y.attempts=0,Y.announce={phase:"active",timer:null},Y.relayP.then(le=>{le&&ne(Y,fe)&&I(le,Y,ee,fe)},et)})},j.forEach((Y,ee)=>{let fe=b[ee];fe&&Y.then(le=>{if(T()||le===et||fe.announce.phase!=="waiting")return;let{gen:ve}=fe;fe.announce={phase:"active",timer:null},fe.relayP.then(Ee=>{Ee&&ne(fe,ve)&&I(Ee,fe,ee,ve)},et)},et)})},et),G.setOnScaleTargetsChanged(H=>{if(!T()&&!x)for(let ie of H)ae(ie)}),Sf(r,u).set(a,{phase:"occupied",room:B}),B}catch(L){throw h={phase:"left",relaysStopped:!1},S(),B.leave().catch(et),L}})};var sT=6e4,zu=(n,e,t,i)=>({kind:e,appId:n.appId,roomId:n.roomId,rootTopic:t,selfTopic:i,peerId:n.peerId}),Mf=({defaultConfig:n,steadyAnnounceIntervalMs:e=sT,reannounceOnDisconnect:t=!0,init:i,subscribeTopic:s,publishTopic:r})=>m0({...n===void 0?{}:{defaultConfig:n},init:i,subscribe:async(o,a,l,c,u,d)=>{let h=!1,p=(f,S)=>{if(!h)try{Promise.resolve(r(o,f,S,zu(d,"signal",a,l))).catch(et)}catch{}},y=(f,S)=>{if(!h)return c(f,S,p)},g=await s(o,l,y,zu(d,"self",a,l)),m;try{m=await s(o,a,y,zu(d,"root",a,l))}catch(f){throw h=!0,g(),f}return()=>{h||(h=!0,g(),m())}},announce:async(o,a,l,c)=>{let u=await r(o,a,{peerId:c.peerId},zu(c,"announce",a,l));return typeof u=="number"?u:typeof u=="object"&&u!==null?"stopAnnouncing"in u?u:{nextAnnounceMs:u.nextAnnounceMs??e,reannounceOnDisconnect:u.reannounceOnDisconnect??t}:{nextAnnounceMs:e,reannounceOnDisconnect:t}}});var Cf=Object.freeze,Rs=0xfffffffffffffffffffffffffffffffffffffffffffffffffffffffefffffc2fn,Oa=0xfffffffffffffffffffffffffffffffebaaedce6af48a03bbfd25e8cd0364141n,T0=0x79be667ef9dcbbac55a06295ce870b07029bfcdb2dce28d959f2815b16f81798n,E0=0x483ada7726a3c4655da4fbfc0e1108a8fd17b448a68554199c47d08ffb10d4b8n,oT=Cf({p:Rs,n:Oa,h:1n,a:0n,b:7n,Gx:T0,Gy:E0}),vi=32,g0=n=>n instanceof Uint8Array||ArrayBuffer.isView(n)&&n.constructor.name==="Uint8Array"&&n.BYTES_PER_ELEMENT===1,Yn=(n,e,t="")=>{if(g0(n)&&(e===void 0||n.length===e))return n;let i=g0(n),s=e!==void 0?` of length ${e}`:"",r=i?`length=${n.length}`:`type=${typeof n}`,o=(t?`"${t}" `:"")+"expected Uint8Array"+s+", got "+r;throw i?new RangeError(o):new TypeError(o)},y0=(n,e)=>{if(typeof n!="boolean")throw new TypeError(`"${e}" expected boolean, got type=${typeof n}`);return n},aT=n=>Uint8Array.from(n),Ef=(n,e,t)=>aT(Yn(n,t,e)),A0=(n,e)=>n.toString(16).padStart(e,"0"),cT=Array.from({length:256},(n,e)=>A0(e,2)),R0=n=>{let e=[],t="";for(let i of Yn(n))e.push(cT[i]),e.length===4096&&(t+=e.join(""),e.length=0);return t+e.join("")},C0=n=>{let e="hex invalid";if(typeof n!="string")throw new TypeError(e);if(n.length%2||!/^[\da-f]*$/i.test(n))throw new RangeError(e);let t=new Uint8Array(n.length/2);for(let i=0,s=0;i<t.length;i++,s+=2){let r=n.charCodeAt(s),o=n.charCodeAt(s+1);t[i]=((r&15)+(r>>6)*9)*16+(o&15)+(o>>6)*9}return t},v0=()=>{let n=globalThis?.crypto?.subtle;if(n)return n;throw new Error("crypto.subtle must be defined, consider polyfill")},fo=(...n)=>{let e=0;for(let s of n)e+=Yn(s).length;let t=new Uint8Array(e),i=0;for(let s of n)t.set(s,i),i+=s.length;return t},Pf=(n=vi)=>{if(typeof n!="number")throw new TypeError('"len" expected number, got '+typeof n);if(!Number.isSafeInteger(n)||n<0)throw new RangeError('"len" expected non-negative safe integer, got '+n);let e=globalThis?.crypto;if(typeof e?.getRandomValues!="function")throw new Error("crypto.getRandomValues must be defined, consider polyfill");return e.getRandomValues(new Uint8Array(n))},lT=BigInt,za=(n,e,t,i="bad number: out of range")=>{if(typeof n!="bigint")throw new TypeError("bad number: expected bigint, got "+typeof n);if(e<=n&&n<t)return n;throw new RangeError(i)},pt=(n,e=Rs)=>(n%=e)>=0n?n:e+n,Hu=n=>pt(n,Oa),uT=(n,e)=>{if(n===0n)throw new Error("invert: expected non-zero number");if(e<=1n)throw new Error("invert: expected modulus > 1, got "+e);let t=pt(n,e),i=e,s=0n,r=1n;for(;t!==0n;){let a=i/t,l=i-t*a,c=s-r*a;i=t,t=l,s=r,r=c}if(i!==1n)throw new Error("invert: does not exist");return pt(s,e)},P0=n=>{let e=pT[n];if(typeof e!="function")throw new Error("hashes."+n+" not set");return e},x0=(n,e,t)=>Yn(P0(n)(e,t),vi,"digest"),_0=async(n,e,t)=>Yn(await P0(n)(e,t),vi,"digest");var wf=n=>{if(n instanceof Cs)return n;throw new TypeError("Point expected")},Tf="bad point: not on curve",I0=n=>pt(pt(n*n)*n+7n),b0=n=>za(n,0n,Rs),ka=n=>za(n,1n,Rs),D0=n=>za(n,1n,Oa),Gu=n=>!(n&1n),hT=n=>Uint8Array.of(Gu(n)?2:3),L0=n=>{let e=I0(ka(n)),t=1n;for(let i=e,s=(Rs+1n)/4n;s>0n;s>>=1n)s&1n&&(t=t*i%Rs),i=i*i%Rs;if(pt(t*t)!==e)throw new Error("sqrt invalid");return new Cs(n,Gu(t)?t:pt(-t),1n)},Cs=class n{static BASE;static ZERO;X;Y;Z;constructor(e,t,i){this.X=b0(e),this.Y=ka(t),this.Z=b0(i),Cf(this)}static CURVE(){return oT}static fromAffine(e){let{x:t,y:i}=e;return t===0n&&i===0n?ho:new n(t,i,1n)}static fromBytes(e){Yn(e);let t=e.length,i=e[0],s=Vu(e,1,33);try{if(t===33&&(i===2||i===3)){let r=L0(s);return i===3?r.negate():r}if(t===65&&i===4)return new n(s,Vu(e,33,65),1n).assertValidity()}catch{throw new Error(Tf)}throw new Error(Tf)}static fromHex(e){return n.fromBytes(C0(e))}get x(){return this.toAffine().x}get y(){return this.toAffine().y}equals(e){let{X:t,Y:i,Z:s}=this,{X:r,Y:o,Z:a}=wf(e);return pt(t*a)===pt(r*s)&&pt(i*a)===pt(o*s)}is0(){return this.Z===0n}negate(){return new n(this.X,pt(-this.Y),this.Z)}double(){return this.add(this)}add(e){let{X:t,Y:i,Z:s}=this,{X:r,Y:o,Z:a}=wf(e),l=0n,c=7n,u=0n,d=0n,h=0n,p=pt(c*3n),y=pt(t*r),g=pt(i*o),m=pt(s*a),f=pt(t+i),S=pt(r+o);f=pt(f*S),S=pt(y+g),f=pt(f-S),S=pt(t+s);let T=pt(r+a);return S=pt(S*T),T=pt(y+m),S=pt(S-T),T=pt(i+s),u=pt(o+a),T=pt(T*u),u=pt(g+m),T=pt(T-u),h=pt(l*S),u=pt(p*m),h=pt(u+h),u=pt(g-h),h=pt(g+h),d=pt(u*h),g=pt(y+y),g=pt(g+y),m=pt(l*m),S=pt(p*S),g=pt(g+m),m=pt(y-m),m=pt(l*m),S=pt(S+m),y=pt(g*S),d=pt(d+y),y=pt(T*S),u=pt(f*u),u=pt(u-y),y=pt(f*g),h=pt(T*h),h=pt(h+y),new n(u,d,h)}subtract(e){return this.add(wf(e).negate())}multiply(e,t=!0){if(y0(t,"safe"),!t&&e===0n)return ho;if(D0(e),e===1n)return this;if(this.equals(po))return ST(e).p;let i=ho,s=ho,r=this;for(let o=0;t?o<256:e>0n;o++)e&1n?i=i.add(r):t&&(s=s.add(r)),r=r.double(),e>>=1n;return i}multiplyUnsafe(e){return this.multiply(e,!1)}toAffine(){let{X:e,Y:t,Z:i}=this;if(i===0n)return{x:0n,y:0n};if(i===1n)return{x:e,y:t};let s=uT(i,Rs);if(pt(i*s)!==1n)throw new Error("inverse invalid");return{x:pt(e*s),y:pt(t*s)}}assertValidity(){if(this.is0())throw new RangeError("bad point: ZERO");let{x:e,y:t}=this.toAffine();if(ka(e),ka(t),pt(t*t)!==I0(e))throw new RangeError(Tf);return this}toBytes(e=!0){y0(e,"isCompressed");let{x:t,y:i}=this.assertValidity().toAffine(),s=ls(t);return e?fo(hT(i),s):fo(Uint8Array.of(4),s,ls(i))}toHex(e){return R0(this.toBytes(e))}},po=new Cs(T0,E0,1n),ho=new Cs(0n,1n,0n);Cs.BASE=po;Cs.ZERO=ho;var dT=(n,e,t)=>po.multiply(e,!1).add(n.multiply(t,!1)).assertValidity(),hr=n=>lT("0x"+(R0(n)||"0")),Vu=(n,e,t)=>hr(n.subarray(e,t)),ls=n=>C0(A0(za(n,0n,2n**256n),vi*2)),fT=n=>{let e=hr(Yn(n,vi,"secret key"));return za(e,1n,Oa,"invalid secret key: outside of range")};var S0="SHA-256",pT={hmacSha256Async:async(n,e)=>{Yn(n,void 0,"key");let t=v0(),i=Ef(e,"message");try{let s={name:"HMAC",hash:S0,length:n.length*8},r=await t.importKey("raw",n,s,!1,["sign"]);return new Uint8Array(await t.sign("HMAC",r,i))}finally{i.fill(0)}},hmacSha256:void 0,sha256Async:async n=>new Uint8Array(await v0().digest(S0,Yn(n,void 0,"message"))),sha256:void 0};var mT=n=>{if(n=n===void 0?Pf(48):n,Yn(n),n.length<48||n.length>1024)throw new RangeError("expected 48-1024b");let e=pt(hr(n),Oa-1n);return ls(e+1n)},gT=n=>e=>{let t=mT(e);return{secretKey:t,publicKey:n(t)}};var U0=n=>Uint8Array.from("BIP0340/"+n,e=>e.charCodeAt(0)),Af=(n,...e)=>{let t=x0("sha256",U0(n));return x0("sha256",fo(t,t,...e))},Rf=(n,...e)=>_0("sha256Async",U0(n)).then(t=>_0("sha256Async",fo(t,t,...e))),If=n=>{let e=fT(n),t=po.multiply(e),{x:i,y:s}=t.assertValidity().toAffine(),r=Gu(s)?e:Hu(-e),o=ls(i);return{d:r,px:o}},Df=n=>Hu(hr(n)),N0=(...n)=>Df(Af("challenge",...n)),F0=async(...n)=>Df(await Rf("challenge",...n)),B0=n=>If(n).px,yT=gT(B0),k0=(n,e,t)=>{let i=Ef(n,"message"),{px:s,d:r}=If(e);return{m:i,px:s,d:r,a:Ef(t,"auxRand",vi)}},O0=n=>{let e=Df(n);if(e===0n)throw new Error("sign failed: k is zero");let{px:t,d:i}=If(ls(e));return{rx:t,k:i}},z0=(n,e,t,i)=>fo(e,ls(Hu(n+t*i))),V0="invalid signature produced",vT=(n,e,t=Pf(vi))=>{let{m:i,px:s,d:r,a:o}=k0(n,e,t),a=ls(r^hr(Af("aux",o))),{rx:l,k:c}=O0(Af("nonce",a,s,i)),u=z0(c,l,N0(l,s,i),r);if(!G0(u,i,s))throw new Error(V0);return u},xT=async(n,e,t=Pf(vi))=>{let{m:i,px:s,d:r,a:o}=k0(n,e,t),a=ls(r^hr(await Rf("aux",o))),{rx:l,k:c}=O0(await Rf("nonce",a,s,i)),u=z0(c,l,await F0(l,s,i),r);if(!await W0(u,i,s))throw new Error(V0);return u},_T=(n,e)=>n instanceof Promise?n.then(e):e(n),H0=(n,e,t,i)=>{let s=Yn(n,64,"signature"),r=Yn(e,void 0,"message"),o=Yn(t,vi,"publicKey"),a,l,c,u;try{let d=hr(o);a=L0(d),l=ka(Vu(s,0,vi)),c=D0(Vu(s,vi,64)),u=fo(ls(l),o,r)}catch{return!1}return _T(i(u),d=>{try{let{x:h,y:p}=dT(a,c,Hu(-d)).toAffine();return!(!Gu(p)||h!==l)}catch{return!1}})},G0=(n,e,t)=>H0(n,e,t,N0),W0=async(n,e,t)=>H0(n,e,t,F0),Lf=Cf({keygen:yT,getPublicKey:B0,sign:vT,verify:G0,signAsync:xT,verifyAsync:W0}),bT=()=>{let n=[],e=po,t=e;for(let i=0;i<33;i++){t=e,n.push(t);for(let s=1;s<128;s++)t=t.add(e),n.push(t);e=t.double()}return n},M0,w0=(n,e)=>{let t=e.negate();return n?t:e},ST=n=>{let e=M0||(M0=bT()),t=ho,i=po;for(let s=0;s<33;s++){let r=Number(n&255n);n>>=8n,r>128&&(r-=256,n+=1n);let o=s*128,a=o+Math.abs(r)-1,l=s%2!==0,c=r<0;r===0?i=i.add(w0(l,e[o])):t=t.add(w0(c,e[a]))}if(n!==0n)throw new Error("invalid wnaf");return{p:t,f:i}};var MT="EVENT",wT=60,q0=Uint8Array.prototype.toHex,Uf=typeof q0=="function"?n=>q0.call(n):n=>Array.from(n,e=>e.toString(16).padStart(2,"0")).join(""),X0=()=>Math.floor(Date.now()/1e3),Y0=()=>Math.max(0,X0()-wT),Nf=()=>{let{secretKey:n,publicKey:e}=Lf.keygen();return{secretKey:n,pubkey:Uf(e)}},Ff=n=>{let e=2166136261;for(let t=0;t<n.length;t++)e=Math.imul(e^n.charCodeAt(t),16777619);return(e>>>0)%1e4+2e4},$0=async(n,e,t)=>{let i={kind:Ff(n),tags:[["x",n]],created_at:X0(),content:e,pubkey:t.pubkey},s=new Uint8Array(await crypto.subtle.digest("SHA-256",Gt(Pt([0,i.pubkey,i.created_at,i.kind,i.tags,i.content]))));return Pt([MT,{...i,id:Uf(s),sig:Uf(await Lf.signAsync(s,t.secretKey))}])};var TT=n=>{throw Ve(`unreachable: ${String(n)}`)},mo=n=>(n!==null&&clearTimeout(n),null),Wu=jd(n=>n.socket,n=>{Vf(n),n.close?.()}),ET=5,K0=250,go=6e4,J0=9e5,kf=5333,Va=new Map,yo=new WeakMap,Of=Zd(),kn=new WeakMap,Z0=(n,e)=>`${n}\0${e}`,AT=n=>{let e=Va.get(n);return e?e.signer??=Nf():Nf()},Ha=n=>{let e=yo.get(n);if(!e)return{phase:"healthy"};if(e.phase==="cooldown"&&Date.now()>=e.untilMs){let t={phase:"probation",lastDelayMs:e.delayMs};return yo.set(n,t),t}return e},RT=n=>{let e=Ha(n);switch(e.phase){case"retired":return J0;case"healthy":{let t=go;return yo.set(n,{phase:"cooldown",delayMs:t,untilMs:Date.now()+t}),t}case"cooldown":case"probation":{let t=e.phase==="cooldown"?e.delayMs:e.lastDelayMs,i=Math.min(Math.max(go,t*2),J0);return yo.set(n,{phase:"cooldown",delayMs:i,untilMs:Date.now()+i}),i}default:return TT(e)}},CT=n=>{Ha(n).phase==="probation"&&yo.set(n,{phase:"healthy"})},Q0=n=>{let e=Ha(n);return e.phase==="cooldown"?Math.max(0,e.untilMs-Date.now()):0},Bf=n=>({nextAnnounceMs:n}),PT={stopAnnouncing:!0},IT=n=>Ha(n).phase==="retired"?!1:(yo.set(n,{phase:"retired"}),Wu.evict(n),Vf(n),n.close?.(),!0),zf=n=>{n.flushWaiters.forEach(e=>e()),n.flushWaiters.clear()},Vf=n=>{let e=kn.get(n);e&&(e.flushTimer=mo(e.flushTimer),e.retryTimer=mo(e.retryTimer),e.sync={phase:"unsynced"},zf(e),kn.delete(n))},DT=(n,e,t)=>{let i=kn.get(n);i||(i={subIds:[],topics:new Map,flushTimer:null,flushWaiters:new Set,sync:{phase:"unsynced"},retryTimer:null,retryMs:kf},kn.set(n,i));let s=i.topics.get(e),r=!s;s||(s=new Set,i.topics.set(e,s)),s.add(t),(r||i.sync.phase==="unsynced")&&ev(n,i)},LT=(n,e,t)=>{let i=kn.get(n);if(!i)return!1;let s=i.topics.get(e);return!s||!s.delete(t)?!1:s.size>0?!0:(i.topics.delete(e),delete Of.forRelay(n)[e],i.topics.size===0?(i.subIds.forEach(r=>n.send(Pt(["CLOSE",r]))),Vf(n),!0):(ev(n,i),!0))},ev=(n,e)=>{e.flushTimer===null&&(e.flushTimer=setTimeout(()=>{e.flushTimer=null;try{tv(n)}finally{zf(e)}},0))},UT=n=>{let e=kn.get(n);return!e||e.flushTimer===null?Promise.resolve():new Promise(t=>{e.flushWaiters.add(t)})},tv=n=>{let e=kn.get(n);if(!e||e.topics.size===0)return;e.flushTimer=mo(e.flushTimer),e.retryTimer=mo(e.retryTimer);let t=[...e.topics.keys()],i=[],s=Y0();for(let a=0;a<t.length;a+=K0)i.push(t.slice(a,a+K0));for(;e.subIds.length>i.length;){let a=e.subIds.pop();a&&n.send(Pt(["CLOSE",a]))}let r=new Set,o=Date.now();i.forEach((a,l)=>{let c=e.subIds[l]??=ws(64);r.add(c),n.send(Pt(["REQ",c,{kinds:[...new Set(a.map(Ff))],since:s,"#x":a}]))}),e.sync={phase:"awaiting-eose",pendingSubIds:r,requestedAt:o},zf(e)},nv=n=>{let e=kn.get(n);if(e&&e.topics.size>0&&!n.isClosed){if(Q0(n)>0){rv(n,!0);return}tv(n),iv(n)}},iv=n=>{Object.entries(Of.forRelay(n)).forEach(([e,{payload:t,getSigner:i}])=>{sv(n,e,t,!0,i)})},j0=(n,e)=>{let t=Ha(n);if(t.phase==="retired"||n.isClosed)return e?PT:void 0;let i=t.phase==="cooldown"?Math.max(0,t.untilMs-Date.now()):0;return i>0||n.socket?.readyState!==1?e?Bf(Math.max(go,i)):void 0:null},sv=async(n,e,t,i,s)=>{let r=j0(n,i);if(r!==null)return r;let o=await $0(e,i?Pt({...Ln(t),nonce:ws(8)}):t,s()),a=j0(n,i);return a!==null?a:i&&!kn.get(n)?.topics.has(e)?Bf(go):(n.send(o),i?Bf(go):void 0)},rv=(n,e)=>{let t=kn.get(n);if(!t||t.topics.size===0||n.isClosed||t.retryTimer!==null&&!e)return;let i=e?Q0(n):t.retryMs;t.retryMs=Math.min(t.retryMs*2,go),t.sync.phase==="synced"&&(t.sync={phase:"unsynced"}),t.retryTimer=mo(t.retryTimer),t.retryTimer=setTimeout(()=>{t.retryTimer=null,nv(n)},Math.max(i,kf)),Nt(t.retryTimer)},ov=Mf({init:n=>Kd(n,NT,ET,!0).map(e=>{let t=Wu.register(e,()=>{let i=Jd(e,s=>{let r=Ln(s);if(!Array.isArray(r))return;let[o,a,l,c]=r;if(o!=="EVENT"){if(o==="CLOSED"&&!kn.get(i)?.subIds.includes(a))return;let u=`${ei}: relay failure from ${i.url} - `,d=o==="CLOSED"&&typeof l=="string"?l:c,h=o==="OK"&&l===!1,p=(h||o==="CLOSED")&&d?.startsWith("rate-limited:"),y=h&&d?.startsWith("duplicate:"),g=d&&/^(blocked|restricted|auth-required|pow):/.test(d);if(o==="OK"&&l===!0&&CT(i),(h||o==="CLOSED")&&g&&!IT(i))return;if(p)RT(i);else if(o==="EOSE"){let m=kn.get(i);if(m&&m.sync.phase==="awaiting-eose"&&m.sync.pendingSubIds.delete(a)&&m.sync.pendingSubIds.size===0){let{requestedAt:f}=m.sync;m.retryTimer=mo(m.retryTimer),m.retryMs=kf,m.sync={phase:"synced"},Date.now()-f>=1e3&&iv(i)}}o==="CLOSED"&&!g&&rv(i,!!p),!y&&n.relayConfig?.warnOnRelayFailure!==!1&&(o==="NOTICE"?console.warn(u+a):(h||o==="CLOSED")&&console.warn(u+d));return}if(l&&typeof l=="object"&&"content"in l){let u=kn.get(i);if(u?.subIds.includes(a)&&l.tags){let d=l.tags.find(h=>Array.isArray(h)&&h[0]==="x");if(d?.[1]){let h=d[1];u.topics.get(h)?.forEach(p=>{p(h,l.content)})}}}},()=>nv(i));return i});return Wu.lease(t,t.ready)}),subscribeTopic:(n,e,t,i)=>{let s=Z0(i.rootTopic,i.selfTopic),r=Va.get(s);r?r.refs+=1:Va.set(s,{refs:1,signer:null});let o=!1,a=(c,u)=>void t(c,u);DT(n,e,a);let l=()=>{if(o)return;o=!0;let c=Va.get(s);c&&(c.refs<=1?Va.delete(s):c.refs-=1),LT(n,e,a)};return i.kind==="root"?UT(n).then(()=>l):l},publishTopic:(n,e,t,{kind:i,rootTopic:s,selfTopic:r})=>{let o=typeof t=="string"?t:Pt(t),a=Z0(s,r),l=()=>AT(a);return i==="announce"&&kn.get(n)?.topics.has(e)&&(Of.forRelay(n)[e]={payload:o,getSigner:l}),sv(n,e,o,i==="announce",l)}}),av=()=>Wu.getSockets(),NT=["wss://bucket.coracle.social","wss://fanfares.nostr1.com","wss://no.str.cr","wss://nostr-01.yakihonne.com","wss://nostr-pub.wellorder.net","wss://nostr.azzamo.net","wss://nostr.chaima.info","wss://nostr.data.haus","wss://nostr.hifish.org","wss://nostr.liberty.fans","wss://nostr.overmind.lol","wss://nostr.sathoarder.com","wss://nostrelay.circum.space","wss://relay.angor.io","wss://relay.ditto.pub","wss://relay.dwadziesciajeden.pl","wss://relay.fundstr.me","wss://relay.guggero.org","wss://relay.masize.com","wss://relay.minibolt.info","wss://relay.mostro.network","wss://relay.nostr.com","wss://relay.nostr.net","wss://relay.nostrhub.fr","wss://relay.notoshi.win","wss://relay.primal.net","wss://relay.snort.social","wss://relay.wavlake.com","wss://soloco.nl","wss://yabu.me"];var cv="ABCDEFGHJKLMNPQRSTUVWXYZ23456789",FT="arc-meridian-v1-",lv=()=>Array.from(crypto.getRandomValues(new Uint8Array(12)),n=>cv[n%32]).join(""),Hf=n=>n.match(/.{1,4}/g).join("-");function Gf(n){let e=n.split("#room=").at(-1).replace(/[\s-]/g,"").toUpperCase();return e.length===12&&[...e].every(t=>cv.includes(t))?e:""}function BT(n){let e={};for(let i of["h","walk","j","d","u","q"])e[i]=n?.[i]===!0;for(let i of["x","z"])e[i]=Number.isFinite(n?.[i])?$n(n[i],-1,1):0;let t=Math.max(1,Math.hypot(e.x,e.z));return e.x/=t,e.z/=t,e}var qu=class{constructor(e,t,i){this.host=e,this.code=t,this.cb=i;let s=this.session=ov({appId:"ancient-arc-play-2026-v1",identity:"none",password:t,maxUsers:2,maxReceiveBytes:16384,relayConfig:{urls:["wss://bucket.coracle.social","wss://nostr.hifish.org","wss://nostr.sathoarder.com","wss://relay.primal.net"]}},FT+t),r=this.wire=s.makeAction("pair"),o=a=>r.send(a).catch(()=>{});e?queueMicrotask(()=>{this.dead||this.cb.ready()}):this.timeout=setTimeout(()=>this.fail("No host responded. Check the code or try another network."),36e3),s.onPeerJoin(({peerId:a})=>{!e&&!this.online&&o({type:"join",version:1})}),s.onPeerLeave(({peerId:a})=>{a===this.partner&&this.fail("Partner left the room. The host keeps the last checkpoint.")}),s.onError(a=>{!this.online&&a.code==="relay-failed"&&!this.retry&&(this.cb.status("Reconnecting to matchmaking\u2026"),this.retry=setTimeout(()=>{this.retry=null,!(this.online||this.dead)&&(Object.values(av()).some(l=>l.readyState===1)?e?this.cb.ready():this.cb.status("Connecting to the host\u2026"):this.fail("Matchmaking is unreachable. Check your network and try again."))},14e3))}),r.onMessage((a,{peerId:l})=>{if(!(this.dead||!a||typeof a!="object"||this.partner&&this.partner!==l)){if(!this.online){if(e?a.type!=="join"||a.version!==1:a.type!=="welcome")return;clearTimeout(this.timeout),clearTimeout(this.retry),this.partner=l,this.online=!0,this.last=performance.now(),e&&o({type:"welcome"}),this.cb.start(),this.timer=setInterval(()=>{performance.now()-this.last>24e3?this.fail("Partner disconnected. The host keeps the last checkpoint."):this.send({type:"alive"})},3e3);return}if(this.last=performance.now(),this.host&&a.type==="input"){let c=this.input||{},u=BT(a.i);for(let d of["j","d","u","q"])u[d]=u[d]||c[d]||!1;this.input=u,this.inputTime=this.last}!this.host&&a.type==="world"&&Number.isInteger(a.s?.n)&&a.s.n>=0&&a.s.n<=36&&a.s.ps?.length===2&&this.cb.state(a.s)}})}send(e){return this.online?(this.wire.send(e,{target:this.partner}).catch(()=>{}),!0):!1}read(){if(!this.input||performance.now()-this.inputTime>450)return{x:0,z:0};let e=this.input;return this.input={...e,j:!1,u:!1,d:!1,q:!1},e}fail(e){this.dead||(this.close(),this.cb.fail(e))}close(){this.dead=!0,this.online=!1,clearTimeout(this.timeout),clearTimeout(this.retry),clearInterval(this.timer),this.session.leave().catch(()=>{})}};var Xf="meridian-browser-v1",_o=!rg(),kt="menu",Pi=!_o,Di,Xt,bo,uv=0,Yu=0,Ga=0,xo="",qf="",Ku=0,vo=Xe("modal"),Is=Xe("settings"),$u=()=>kt!=="menu"&&!vo.open&&!Is.open,hv;try{_o&&(hv=localStorage)}catch{}var Ju=ug(hv),Li=og(()=>kt,$u,gv,Ju),kT=dg({keys:Ju,pc:_o,clear:Li.clear,jump:VT,resume:mv}),ri=null,OT=()=>({x:0,z:0}),Ii=!1,Wf="",Xu="";function dv(){if(!(!$u()||!Xt.s.b||Xt.d.kind!==4)&&(Ii=!Ii,Ii))for(let n=0;n<2;n++)ns(n),Fn[n].top=!0}Xe("hint").onclick=dv;window.addEventListener("keydown",n=>{!n.repeat&&n.code==="KeyH"&&dv()});function fv(){try{let n=JSON.parse(localStorage.getItem(Xf));if(Number.isInteger(n?.slot)&&n.slot>=0&&n.slot<=72&&Number.isFinite(n.elapsed))return n}catch{}return{slot:0,elapsed:0}}function zT(n){if(!(ri||kt!=="local"&&kt!=="host"))try{localStorage.setItem(Xf,JSON.stringify({slot:n.n*2+Number(n.cross),elapsed:n.elapsed}))}catch{}}function Zu(){document.body.classList.toggle("touch",Pi),document.body.classList.toggle("split",kt==="local"),Xe("touchBtn").setAttribute("aria-pressed",Pi),document.querySelectorAll("svg").forEach(n=>n.setAttribute("viewBox","0 0 24 24"))}Zu();Xe("touchBtn").onclick=()=>{Li.clear(),document.exitPointerLock?.(),Pi=!Pi,Zu()};Xe("full").onclick=async()=>{let n=document.documentElement;try{if(document.fullscreenElement||document.webkitFullscreenElement)await(document.exitFullscreen||document.webkitExitFullscreen).call(document);else if(n.requestFullscreen||n.webkitRequestFullscreen)await(n.requestFullscreen||n.webkitRequestFullscreen).call(n);else throw Error("No fullscreen API")}catch{Wa("Fullscreen","<p>This browser controls fullscreen. On iPhone, use Share \u2192 Add to Home Screen and launch the game from its icon. On desktop, try F11.</p>")}};function Wa(n,e,t=[]){Is.open&&Is.close(),Li.clear(),document.exitPointerLock?.(),Xe("body").innerHTML="<h2>"+n+"</h2>"+e;for(let[i,s]of t){let r=document.createElement("button");r.textContent=i,r.onclick=()=>{vo.close(),s()},Xe("body").append(r)}vo.open||vo.showModal()}Xe("close").onclick=()=>vo.close();vo.onclose=()=>{Li.clear(),Yu=performance.now()};Is.addEventListener("close",()=>{Yu=performance.now()});Xe("helpBtn").onclick=()=>Wa("How to play",fg(Ju,_o));function pv(){Xt&&kT(Xt,kt==="local",!!ri)}Xe("settingsBtn").onclick=pv;Xe("settingsBtn").hidden=!_o;function VT(n){kt!=="local"||!Number.isInteger(n)||!Xt.data.courts[n]?.board.nodes.length||(ri??={state:Xt.s,views:Fn.map(e=>({...e})),guiding:Ii,old:xo},Xt.enter(n,!1,0),Xe("hud").classList.add("testing"),xo="",Li.clear(),bo.invalidate())}function mv(){kt!=="local"||!ri||(Xt.s=ri.state,ri.views.forEach((n,e)=>Object.assign(Fn[e],n)),xo=ri.old,Ii=ri.guiding,Xu="",ri=null,Xe("hud").classList.remove("testing"),Li.clear(),bo.invalidate())}Xe("menuBtn").onclick=gv;function gv(){if(kt==="menu")return;let n=[];(_o||kt==="local")&&n.push(["Settings",pv]),ri&&n.push(["End test and resume climb",mv]),kt!=="join"&&Xt.s.b&&n.push(["Reset this puzzle",()=>Xt.reset()]),kt==="host"&&n.push(["Copy invite link",vv]),n.push([kt==="local"?"Return to lobby":"Leave room",qa]);let e=ri?"Testing is paused. Your saved climb is unchanged.":(kt==="local"?"Local split-screen is paused.":"Your partner can keep playing while this menu is open.")+" Progress saves after each puzzle and crossing.";Wa("The Meridian","<p>"+e+"</p>",n)}function qa(){ri=null,Xe("hud").classList.remove("testing"),Is.open&&Is.close(),kt="menu",Li.clear(),document.exitPointerLock?.(),Di?.close(),Di=null,location.hash&&history.replaceState(null,"",location.pathname+location.search),Xe("hud").hidden=Xe("menuBtn").hidden=Xe("room").hidden=!0,Xe("home").hidden=Xe("shade").hidden=Xe("lobby").hidden=Xe("helpBtn").hidden=!1;let n=fv();Xe("new").hidden=!n.slot,Xe("resume").textContent=n.slot?"Continue  \xB7  "+(n.slot===72?"Sun Gate":"Court "+(Math.floor(n.slot/2)+1)+" of 36"):"Two players  \xB7  36 trials  \xB7  One Sun Gate",Xt?.enter(0,!1,0),Zu(),bo?.invalidate()}Xe("new").onclick=()=>Wa("Restart the climb?","<p>This clears your saved checkpoint on this browser.</p>",[["Clear checkpoint",()=>{try{localStorage.removeItem(Xf)}catch{}qa()}]]);function yv(n){Is.open&&Is.close();let e=fv();kt=n,xo="",qf="",Ga=0,Ku=performance.now(),n!=="join"&&Xt.enter(Math.floor(e.slot/2),e.slot%2===1,e.elapsed),Xe("hud").hidden=Xe("menuBtn").hidden=!1,Xe("lobby").hidden=Xe("shade").hidden=!0,Xl.forEach((t,i)=>{t.hidden=kt!=="local"&&i!==(kt==="host"?0:1),ns(i)}),Zu(),Li.clear(),bo.invalidate()}Xe("local").onclick=()=>yv("local");function Ps(n){Xe("status").textContent=n}function Yf(n,e=""){Xe("home").hidden=!0,Xe("room").hidden=!1,Xe("roomTitle").textContent=n?"Your room":"Join a room",Xe("code").readOnly=n,Xe("code").value=e?Hf(e):"",Xe("connect").textContent=n?"Copy invite link":"Join game",Xe("connect").disabled=n,Ps(n?"Opening a room\u2026":"Enter a code or paste an invite link. The host plays red and you play blue."),!n&&!e&&Xe("code").focus()}async function vv(){let n=location.origin+location.pathname+"#room="+Di.code;try{await navigator.clipboard.writeText(n),Ps("Link copied. Keep this tab open while your partner joins.")}catch{Xe("code").select(),Ps("Share the selected code with your partner.")}}function xv(n,e){Xe("connect").disabled=!0,Ps(n?"Opening a room\u2026":"Connecting to the host\u2026");let t=i=>{if(Di?.close(),kt!=="menu"){qa(),Wa("Room closed","<p>"+i+"</p>");return}n&&(Xe("connect").textContent="Try again"),Ps(i),Xe("connect").disabled=!1};try{Di=new qu(n,e,{status:Ps,ready(){Xe("connect").disabled=!1,Ps("Waiting for your partner. Share the link or code and leave this tab open.")},start(){yv(n?"host":"join")},state(i){Ku=performance.now();let s=Xt.s;if(s.n===i.n&&s.cross===i.cross){let r=s.ps[1],o=i.ps[1];Math.hypot(r.x-o.x,r.z-o.z)<2.6&&!o.back&&(o.x+=(r.x-o.x)*.52,o.z+=(r.z-o.z)*.52)}Xt.s=i},fail:t})}catch{t("This browser could not open WebRTC. Try a recent Chrome, Firefox, Edge or Safari browser.")}}Xe("host").onclick=()=>{let n=lv();Yf(!0,n),xv(!0,n)};Xe("join").onclick=()=>Yf(!1);Xe("back").onclick=qa;Xe("room").onsubmit=n=>{if(n.preventDefault(),Xe("code").readOnly){Di&&!Di.dead?vv():Xe("host").click();return}let e=Gf(Xe("code").value.trim());if(!e){Ps("Enter a 12-character room code or an invite link.");return}Xe("code").value=Hf(e),xv(!1,e)};var HT=n=>n.n===36?"Sun Gate":String(n.n+1).padStart(2,"0")+" / 36   \xB7   "+(n.cross?"Crossing":Xt.d.title);function GT(){let{s:n,d:e}=Xt,t=n.n+"-"+n.cross;if(t!==xo&&(n.finish||(ns(0),ns(1),xo=t),Ii=!1,Xu=""),Xe("hint").hidden=!n.b||e.kind!==4,Xt.highlight=-1,!Xe("hint").hidden){let i=n.b.v.join("");if(i!==Xu){let r=Qf(n.b.v,e.cols)?.[0],o=e.rows-Math.floor(r/e.cols),a=r%e.cols+1;Wf={i:r,text:r===void 0?"Reset this puzzle from the menu":"Use the gold disc  \xB7  Row "+o+" from top, column "+a+" from left"},Xu=i}Ii&&(Xt.highlight=Wf.i),Xe("hint").textContent=Ii?"Hide hint":Pi?"Hint":"H  \xB7  Hint",Xe("hint").setAttribute("aria-pressed",Ii)}Xe("objective").querySelector("small").textContent=n.done?"Climb complete":HT(n),Xe("objective").querySelector("strong").textContent=kt==="join"&&performance.now()-Ku>2700?"Waiting for host\u2026":Ii&&n.notice<=0?Wf.text:Xt.hint(),Xe("progress").style.width=100*(n.n+Number(n.cross))/36+"%",Xe("record").textContent=n.b?.log.join(`
`)||"",Xl.forEach((i,s)=>{if(i.hidden)return;let r=n.ps[s],o=n.b,a=c=>Ju.label(kt==="local"?s:0,c),l=r.back>0?"Back at checkpoint":r.arrived?"Waiting for partner":n.done?"Open the menu to return":n.n===36?"":n.cross?Pi?"":a("jump")+"  jump  \xB7  Hold to glide":e.kind===0?Pi?"":"P"+(s+1)+"  \xB7  "+(s?"Blue":"Red"):o&&Ro(r,e,o)>=0?Pi?"":a("use")+"  use":"";!Pi&&o&&(l+=(l?"   /   ":"")+a("view")+"  view   \xB7   "+a("recall")+"  recall"),i.querySelector(".keys").textContent=l,i.querySelector(".view").hidden=!o,i.querySelector(".use").hidden=!o||!e.kind,i.querySelector(".view").textContent=Fn[s].top?"3D":"View"})}function WT(n,e){if(kt==="menu"||kt==="local"&&!$u())return;let t=$u()?Li.read(kt==="join"?1:0,n):OT();if(kt==="join"){let r=JSON.stringify(t);if((e>=Ga||qf!==r&&(t.j||t.d||t.u||t.q||!t.x&&!t.z))&&(Di.send({type:"input",i:t}),qf=r,Ga=e+33),Xt.s.done||e-Ku>750)return}else var i=kt==="local"?Li.read(1,n):Di.read();let s=Math.ceil(n*80);for(let r=0;r<s;r++){kt==="join"?(Xt.s.time+=n/s,Xt.move(1,t,n/s)):Xt.tick(n/s,[t,i]);for(let o of[t,i])o&&(o.j=o.d=o.u=o.q=!1)}kt==="host"&&e>=Ga&&(Di.send({type:"world",s:Xt.s}),Ga=e+40)}function _v(n){let e=Math.max(0,Math.min(.12,(n-Yu)/1e3));Yu=n,uv+=e,WT(e,n),kt!=="menu"&&GT(),bo.draw(e,uv,kt,Fn,Pi),requestAnimationFrame(_v)}async function qT(){let n=Gf(location.hash),e=await Qm();Xt=new Ka(e.data,0,0,zT),bo=sg(Xe("world"),e,Xt),qa(),Xe("load").hidden=!0,n&&Yf(!1,n),requestAnimationFrame(_v)}qT().catch(n=>{console.error(n),Xe("load").textContent="The hall could not open. Check your connection and enable WebGL 2, then reload."});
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
