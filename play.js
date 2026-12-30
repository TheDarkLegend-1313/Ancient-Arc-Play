var{abs:Zt,hypot:Ls,sin:Ni,cos:mr,max:hs,min:xi,PI:rp}=Math,Kn=(n,e,t)=>xi(t,hs(e,n)),Bi=rp/180,Ao=9.09,Ja=Ao-.44,tp=()=>({x:0,z:0}),np=(n,e)=>({x:n?2:-2,y:0,z:e,vy:0,dir:0,g:!0,speed:0,grace:.1,dash:0,cd:0,step:-1,glide:!1,slide:!1,arrived:!1,vent:-1}),ip=n=>n.x+7*n.y,ih=(n,e)=>n.some(t=>ip(t)===ip(e)),ja=(n,e,t)=>Zt(n%t-e%t)+Zt(Math.floor(n/t)-Math.floor(e/t));function op(n,e){let t;for(let i=0;i<1<<e;i++){let s=n.slice(),r=[];for(let o=0;o<s.length;o++)if(o<e?i&1<<o:s[o-e]){r.push(o);for(let a=0;a<s.length;a++)ja(o,a,e)<=1&&(s[a]^=1)}!s.some(Boolean)&&(!t||r.length<t.length)&&(t=r)}return t}function sp(n){return{v:n.value.slice(0,n.nodes.length),boxes:n.blocks.map(e=>({...e})),towers:[Array.from({length:n.count},(e,t)=>n.count-t),[],[]],last:-1,prev:-1,hold:0,progress:0,lock:n.kind===1?.9+n.count*.87:0,log:[],rev:0}}var sh=n=>{let e=n.b.progress,t=[[0,2,3,1,5][e],[2,3,5,4,0][e]];return n.n>=12&&n.n<24?t.reverse():t},rh=(n,e)=>{let t=0;for(;t<e.nodes.length-1&&n.v[t]===e.goal[t];)t++;return t},Eo=(n,e)=>n.b.last===e?0:((n.time*(e===0?72:-61)*(1+.16*Math.floor(n.n/12))+e*80+n.b.progress*37)%360+360)%360,Ro=(n,e)=>xi(Eo(n,e),360-Eo(n,e))<37-Math.floor(n.n/12)*5,Co=(n,e)=>{let t=e.count-n.lock/.87;return t>=0&&t<e.count&&t%1<.79?e.goal[Math.floor(t)]:-1},Za=(n,e,t)=>e.v.slice(t*n.cols,(t+1)*n.cols).reduce((i,s,r)=>i+s*n.goal[t*n.cols+r],0),Po=n=>({x:(n.x-3)*1.83,z:(n.y-3)*1.83});function ec(n,e,t){return e.kind===5?Po(n.boxes[t]):e.nodes[t]}function Io(n,e,t){let i=e.kind===5?2.08:e.kind===6?2.15:1.64,s=-1;if(!n.g)return s;for(let r=0;r<e.nodes.length;r++){let o=ec(t,e,r),a=Ls(n.x-o.x,n.z-o.z);a<i&&(i=a,s=r)}return s}var Qa=class{constructor(e,t=0,i=0,s=()=>{}){this.data=e,this.save=s;for(let[r,o]of e.courts.entries()){if(r===36)break;o.traps=[],e.parts.forEach((a,l)=>{if(a.parent!==o.root||!/^(Flail|Sweeper|Teeth |Tripwire)/.test(a.name))return;let c=a.name==="Teeth 3"?o.traps.length:Math.round((a.p.z-11.5)/5);o.traps.push({id:l,i:c,name:a.name,...a.p})})}this.enter(Math.floor(t/2),t%2===1,i)}enter(e,t=!1,i=this.s?.elapsed||0){let s=this.data.courts[e];this.s={n:e,cross:t,time:0,elapsed:i,gate:0,done:!1,drop:[],b:e===36||t?null:sp(s.board),ps:[0,1].map(r=>np(r,t?6:-5.35)),message:"",notice:0},t&&this.s.ps.forEach((r,o)=>r.x=o?1.12:-1.12),this.save(this.s)}get c(){return this.data.courts[this.s.n]}get d(){return this.c.board}say(e){this.s.message=e,this.s.notice=2}reset(){this.s.b&&(this.s.b=sp(this.d),this.s.time=0,this.say("Puzzle reset"))}solve(){let e=this.s;e.cross=!0,e.unlocked=e.elapsed,e.finish=e.b,e.b=null,e.notice=0,this.save(e)}use(e,t){let{s:i,d:s}=this,r=i.b;if(!r||r.lock>0)return;if(t<0||t>=s.nodes.length){s.kind===4&&this.say("Stand on a disc, then use it");return}let{v:o,towers:a,boxes:l}=r,{count:c,goal:u,cols:d}=s,h=o.length;if(!(s.kind===4&&r.tap===t&&r.by!==e&&i.time-r.when<.18))switch(r.rev++,i.notice=0,r.tap=t,r.by=e,r.when=i.time,s.kind){case 1:if(r.progress%2!==e)return this.say("Your partner plays next");if(t!==u[r.progress])return r.progress=0,r.lock=.9+c*.87,this.say("Watch again");++r.progress===c&&this.solve();break;case 2:t<h-1&&(o[t]=(o[t]+1)%4),rh(r,s)===h-1&&this.solve();break;case 3:if(e!==Math.floor(t/d))return this.say("Use the weights on your own row");o[t]^=1,Za(s,r,0)===s.red&&Za(s,r,1)===s.blue&&this.solve();break;case 4:for(let p=0;p<h;p++)ja(t,p,d)<=1&&(o[p]^=1);o.every(p=>!p)&&this.solve();break;case 5:{let p=Po(l[t]),y=p.x-i.ps[e].x,g=p.z-i.ps[e].z;if(Ls(y,g)<.3)return this.say("Stand beside the crate");let m={...l[t]};if(Zt(y)>Zt(g)?m.x+=Math.sign(y):m.y+=Math.sign(g),xi(m.x,m.y)<0||hs(m.x,m.y)>6||ih(l,m)||ih(s.walls,m))return this.say("Blocked. Push from another side");l[t]=m,l.every(f=>ih(s.docks,f))&&this.solve();break}case 6:if(e!==t||t===r.last)return;if(!Ro(i,t))return this.say("Time it with the green arc");if(r.last<0){r.last=t,r.hold=5.4-.46*Math.floor(i.n/12);return}r.last=-1,++r.progress===c&&this.solve();break;case 7:if(o[t]||t===r.last)return;r.last<0?r.last=t:u[t]===u[r.last]?(o[t]=o[r.last]=1,r.last=-1,o.every(Boolean)&&this.solve()):(r.prev=t,r.lock=1.17);break;case 8:o[t]=(o[t]+1)%4,o[(t+1)%h]=(o[(t+1)%h]+3)%4,o.every(p=>!p)&&this.solve();break;case 9:if(r.last===-1){a[t].length&&(r.last=t);return}if(a[t].at(-1)<a[r.last].at(-1))return this.say("Only smaller rings go on top");a[t].push(a[r.last].pop()),r.last=-1,a[2].length===c&&this.solve();break;case 10:if(t===r.last){o[t]=0,r.progress--,r.last=r.progress?o.indexOf(r.progress):-1;return}if(o[t]||(r.progress?ja(t,r.last,4)!==1:t!==u[0]))return this.say("Choose an adjacent unlit tile");if(t===u[1]&&r.progress<h-1)return this.say("Leave the end tile for last");o[t]=++r.progress,r.last=t,r.progress===h&&this.solve();break;case 11:{if(t<c){o[t]=o[t]%4+1;return}let p=o.slice(0,c),y=p.filter((m,f)=>u[f]===m).length,g=0;for(let m=1;m<=4;m++)g+=xi(p.filter(f=>f===m).length,u.slice(0,c).filter(f=>f===m).length);r.log.unshift(p.join("")+"   "+y+" exact   "+(g-y)+" misplaced"),r.log.length=xi(5,r.log.length),y===c&&this.solve()}}}board(e,t){let{s:i,d:s}=this,r=i.b,o=i.ps.map(a=>Io(a,s,r));if(r.lock>0&&(r.lock=hs(0,r.lock-e),r.lock||(r.last=r.prev=-1)),s.kind===0){let[a,l]=sh(i);r.hold=o[0]===a&&o[1]===l?r.hold+e:0,r.hold>=1.2&&(r.hold=0,r.rev++,++r.progress===s.count&&this.solve())}else s.kind===6&&r.last>=0&&(r.hold-=e)<=0&&(r.last=-1,this.say("Try the next revolution"));for(let a=0;a<2&&i.b;a++)t[a].u&&this.use(a,o[a])}get tier(){return Math.floor(this.s.n/12)}step(e,t=this.s.time,i=this.s.n){let s=this.data.courts[i].steps[e],{x:r,y:o,z:a}=this.data.parts[s.id].p,l=Math.floor(i/12),c={x:r,y:o,z:a};if(s.mode===2&&(c.x=Ni(t*1.23*(1+l*.15)+e*1.41)*(2.18+l*.68)),s.mode===3&&(c.y=4.5*(1+Kn(-1.5*mr(t*.79),-1,1))),s.mode===1&&i===this.s.n&&this.s.drop[e]!=null){let u=t-this.s.drop[e]-.93+l*.14;u<2.18&&(c.y-=u<0?.046*Ni(t*43):u<1.58?xi(8,14*u*u):4+4*mr((u-1.58)*rp/.6)),u>=0&&u<2.18&&(c.falling=!0)}return c}trap(e,t=this.s.time,i=this.s.n){let s=t*(1+.15*Math.floor(i/12)),r=e.i;return e.name==="Flail"?{tilt:41*Bi*Ni((s+r*1.51)*1.85)}:e.name==="Sweeper"?{yaw:(s+r*1.6)*79*Bi}:e.name==="Tripwire"?{hidden:Ni((s+r*1.2)*2.44)<=-.23}:{dy:(Kn(3*Ni((s+r*1.52)*2),-1,1)-1)*.69}}struck(e){for(let t of this.c.traps){let{hidden:i,tilt:s,yaw:r=0,dy:o=0}=this.trap(t),a=e.x-t.x,l=e.y-t.y-o,c=e.z-t.z;if(!i){if(s!=null){if(Ls(a-Ni(s)*8.45,l+.86+mr(s)*8.45,c)<1.4)return!0}else if(t.name.startsWith("Teeth")){if(Zt(c)<.71&&Zt(a)<(t.name==="Teeth 3"?1.55:2.29)&&l<.91&&l>-.52)return!0}else if(Zt(Ni(r)*a+mr(r)*c)<.31&&Zt(mr(r)*a-Ni(r)*c)<3.91&&l<.15&&l>-1.6)return!0}}return!1}recall(e){let t=this.s,i=t.ps[e].arrived,s=t.ps[e]=np(e,i?44:t.cross?6.4:-5.35);!i&&t.cross&&(s.x=e?1.12:-1.12),i&&(s.y=this.c.rise,s.arrived=!0),s.back=.75}move(e,t,i){let{s,c:r}=this,o=s.ps[e],{x:a,z:l,j:c,h:u,q:d,d:h,walk:p}=t;if(d)return this.recall(e);if(o.back>0&&(o.back-=i),o.step>=0&&s.cross){let D=this.step(o.step),P=this.step(o.step,s.time-i);[2,3].includes(r.steps[o.step].mode)&&(o.x+=D.x-P.x,o.y+=D.y-P.y)}o.grace=o.g?.105:hs(0,o.grace-i),c&&(o.buf=.14),o.buf>0&&o.grace>0&&(o.vy=9,o.g=!1,o.buf=o.grace=0,o.step=-1),o.buf=hs(0,(o.buf||0)-i),o.cd=hs(0,o.cd-i),o.dash=hs(0,o.dash-i),Ls(a,l)>.08&&!o.dash&&(o.dir=Math.atan2(a,l)),h&&!o.cd&&(o.dash=.235,o.cd=.62),o.glide=!!(u&&!o.g&&o.vy<=0&&!o.dash),o.slide=s.cross&&o.step>=0&&r.steps[o.step].mode===5;let y=p?2.2:o.glide?8.5:7.55,g=a*y,m=l*y;o.slide&&(g=a*5,m=11.6),o.dash&&(g=Ni(o.dir)*20,m=mr(o.dir)*20);let f=o.x,_=o.z;o.speed=Ls(g,m),o.x+=g*i,o.z+=m*i,(s.b||s.n===36&&s.gate<1)&&(o.x=Kn(o.x,-Ja,Ja),o.z=Kn(o.z,-Ja,Ja)),s.n===36&&!s.done&&((s.gate<1||Zt(o.x)>5.25)&&(o.z=xi(o.z,8.1)),o.z=xi(o.z,18)),o.gaitSpeed=i>0?Ls(o.x-f,o.z-_)/i:0;let T=o.y;o.vy=o.glide?-2.4:hs(-36,o.vy-(o.dash?7:25)*i),o.y+=o.vy*i;let b=-100,A=-1;function C(D,P=-1){o.vy<=0&&D>b&&T>=D-.21&&o.y<=D+(o.slide?.34:.025)&&(b=D,A=P)}if(Zt(o.x)<=9.12&&Zt(o.z)<=9.12&&C(0),s.n===36&&Zt(o.x)<=6&&o.z>9&&C(0),s.cross&&(Zt(o.x)<=9.1&&Zt(o.z-48)<=9.1&&C(r.rise),r.steps.forEach((D,P)=>{let v=this.step(P),S=D.mode===5,L=s.n%12===3?30:17;v.falling||Zt(v.x-o.x)>D.w/2+.13||Zt(v.z-o.z)>(S?L:D.d)/2+.12||C(S?v.y-(o.z-v.z)*(L===30?6:4)/L:v.y,P)})),o.g=b>-99,o.step=A,o.g&&(o.y=b,o.vy=0,o.glide=!1,A>=0)){let D=r.steps[A];D.mode===1&&(s.drop[A]==null||s.time-s.drop[A]>3.1-.14*this.tier)&&(s.drop[A]=s.time),D.mode===4&&A!==o.vent&&o.z>=this.step(A).z-.2&&(o.vent=A,o.vy=s.n%12===5?13.75:15.5,o.g=!1,o.step=-1,o.grace=o.buf=0)}o.z<7&&(o.vent=-1),s.cross?o.arrived?(Zt(o.z-48)>9.45||Zt(o.x)>9.45||o.y<r.rise-3)&&this.recall(e):o.y<xi(0,r.rise)-4.2||Zt(o.x)>10||o.z<-9.42||o.z>57.5||this.struck(o)?this.recall(e):o.g&&o.z>=39.1&&Zt(o.x)<9&&Zt(o.y-r.rise)<.21&&(o.arrived=!0):(o.y<-3.5||Zt(o.x)>9.5||o.z<-9.45||o.z>9.45&&s.n!==36)&&this.recall(e)}tick(e,t=[tp(),tp()]){let i=this.s;if(!i.done){i.time+=e,i.elapsed+=e,i.notice-=e,i.finish&&i.elapsed-i.unlocked>1.15&&delete i.finish;for(let s=0;s<2;s++)this.move(s,t[s],e);i.n===36?((i.gate||i.ps.every((s,r)=>Ls(s.x-(r?3:-3),s.z-2,s.y)<1.56))&&(i.gate=xi(1,i.gate+e*.44)),i.gate===1&&i.ps.every(s=>s.z>10.4&&Zt(s.x)<6&&s.y>-.2)&&(i.done=!0)):i.cross?i.ps.every(s=>s.arrived)&&this.enter(i.n+1):this.board(e,t)}}hint(){let{s:e,d:t}=this,i=e.b;if(e.done)return"Both travelers crossed in "+Math.floor(e.elapsed/60)+"m "+Math.floor(e.elapsed%60)+"s";if(e.notice>0)return e.message;if(e.n===36)return e.gate?"Walk through the Sun Gate together":"Stand on the two matching seals";if(e.cross)return e.finish?"Seal released  \xB7  Follow the gold arrows":this.c.hint;switch(t.kind){case 0:return"Hold both matching plates  \xB7  "+i.progress+"/"+t.count+"  \xB7  "+Math.round(i.hold/1.2*100)+"%";case 1:return i.lock>0?"Watch the sequence  \xB7  "+(Co(i,t)+1||"\u2026"):"Repeat the flashes  \xB7  "+(i.progress%2?"Blue":"Red")+" next  \xB7  "+i.progress+"/"+t.count;case 2:return"Turn the prisms in order to reach the star";case 3:return"Balance your row  \xB7  Red "+Za(t,i,0)+"/"+t.red+"   Blue "+Za(t,i,1)+"/"+t.blue;case 4:{let s=i.v.length-i.v.reduce((o,a)=>o+a,0),r=i.tap!=null&&e.time-i.when<1.4?i.v.filter((o,a)=>ja(a,i.tap,t.cols)<=1).length:0;return s+"/"+i.v.length+" lit  \xB7  "+(r?r+" discs flipped  \xB7  Light every sun":"Light every sun  \xB7  Use flips a plus shape")}case 5:return"Push crates onto green rings from the opposite side";case 6:return"Stop both hands in green  \xB7  "+i.progress+"/"+t.count+(i.last>=0?"  \xB7  "+i.hold.toFixed(1)+" s":"");case 7:return"Reveal matching pairs of letters";case 8:return"Point every hand north. Adjacent gears turn backward";case 9:return i.last===-1?"Move the rings to the gold tower. Lift the top ring":"Choose a destination. Small rings go on top";case 10:return"Visit every tile once. Use the tip to undo";case 11:return"Find the code, then use TEST. Digits 1\u20134 can repeat"}}};var Np=0,Hh=1,Bp=2;var Gh=1,kp=2,wi=3,Xi=0,Dn=1,Gn=2,ji=0,Os=1,Qi=2,Wh=3,qh=4,Op=5,xs=100,zp=101,Vp=102,Hp=103,Gp=104,Wp=200,qp=201,Xp=202,Yp=203,Ec=204,Ac=205,$p=206,Kp=207,Jp=208,Zp=209,jp=210,Qp=211,em=212,tm=213,nm=214,Zc=0,jc=1,Qc=2,zs=3,el=4,tl=5,nl=6,il=7,Xh=0,im=1,sm=2,es=0,rm=1,om=2,am=3,cm=4,lm=5,um=6,hm=7,Lh="attached",dm="detached",Yh=300,$s=301,Ks=302,sl=303,rl=304,oa=306,Lr=1e3,vs=1001,Rc=1002,Mn=1003,fm=1004;var aa=1005;var Vn=1006,ol=1007;var Zn=1008;var fi=1009,$h=1010,Kh=1011,qr=1012,al=1013,jn=1014,pi=1015,Xr=1016,cl=1017,ll=1018,Yr=1020,Jh=35902,Zh=35899,jh=1021,Qh=1022,Wn=1023,Ur=1026,$r=1027,ed=1028,ul=1029,td=1030,hl=1031;var dl=1033,ca=33776,la=33777,ua=33778,ha=33779,fl=35840,pl=35841,ml=35842,gl=35843,yl=36196,vl=37492,xl=37496,_l=37808,bl=37809,Sl=37810,Ml=37811,wl=37812,Tl=37813,El=37814,Al=37815,Rl=37816,Cl=37817,Pl=37818,Il=37819,Dl=37820,Ll=37821,Ul=36492,Fl=36494,Nl=36495,Bl=36283,kl=36284,Ol=36285,zl=36286;var Oo=2300,Cc=2301,Tc=2302,Uh=2400,Fh=2401,Nh=2402;var pm=3200,mm=3201;var nd=0,gm=1,ts="",vn="srgb",Vs="srgb-linear",zo="linear",zt="srgb";var ks=7680;var Bh=519,ym=512,vm=513,xm=514,id=515,_m=516,bm=517,Sm=518,Mm=519,Pc=35044,sd=35048;var rd="300 es",ui=2e3,Vo=2001;var Yi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},_n=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var oh=Math.PI/180,Ic=180/Math.PI;function Wi(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(_n[n&255]+_n[n>>8&255]+_n[n>>16&255]+_n[n>>24&255]+"-"+_n[e&255]+_n[e>>8&255]+"-"+_n[e>>16&15|64]+_n[e>>24&255]+"-"+_n[t&63|128]+_n[t>>8&255]+"-"+_n[t>>16&255]+_n[t>>24&255]+_n[i&255]+_n[i>>8&255]+_n[i>>16&255]+_n[i>>24&255]).toLowerCase()}function Lt(n,e,t){return Math.max(e,Math.min(t,n))}function Pv(n,e){return(n%e+e)%e}function ah(n,e,t){return(1-t)*n+t*e}function bi(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Vt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var xt=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Lt(this.x,e.x,t.x),this.y=Lt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Lt(this.x,e,t),this.y=Lt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Lt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Lt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Pn=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let l=i[s+0],c=i[s+1],u=i[s+2],d=i[s+3],h=r[o+0],p=r[o+1],y=r[o+2],g=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d;return}if(a===1){e[t+0]=h,e[t+1]=p,e[t+2]=y,e[t+3]=g;return}if(d!==g||l!==h||c!==p||u!==y){let m=1-a,f=l*h+c*p+u*y+d*g,_=f>=0?1:-1,T=1-f*f;if(T>Number.EPSILON){let A=Math.sqrt(T),C=Math.atan2(A,f*_);m=Math.sin(m*C)/A,a=Math.sin(a*C)/A}let b=a*_;if(l=l*m+h*b,c=c*m+p*b,u=u*m+y*b,d=d*m+g*b,m===1-a){let A=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=A,c*=A,u*=A,d*=A}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],u=i[s+3],d=r[o],h=r[o+1],p=r[o+2],y=r[o+3];return e[t]=a*y+u*d+l*p-c*h,e[t+1]=l*y+u*h+c*d-a*p,e[t+2]=c*y+u*p+a*h-l*d,e[t+3]=u*y-a*d-l*h-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(s/2),d=a(r/2),h=l(i/2),p=l(s/2),y=l(r/2);switch(o){case"XYZ":this._x=h*u*d+c*p*y,this._y=c*p*d-h*u*y,this._z=c*u*y+h*p*d,this._w=c*u*d-h*p*y;break;case"YXZ":this._x=h*u*d+c*p*y,this._y=c*p*d-h*u*y,this._z=c*u*y-h*p*d,this._w=c*u*d+h*p*y;break;case"ZXY":this._x=h*u*d-c*p*y,this._y=c*p*d+h*u*y,this._z=c*u*y+h*p*d,this._w=c*u*d-h*p*y;break;case"ZYX":this._x=h*u*d-c*p*y,this._y=c*p*d+h*u*y,this._z=c*u*y-h*p*d,this._w=c*u*d+h*p*y;break;case"YZX":this._x=h*u*d+c*p*y,this._y=c*p*d+h*u*y,this._z=c*u*y-h*p*d,this._w=c*u*d-h*p*y;break;case"XZY":this._x=h*u*d-c*p*y,this._y=c*p*d-h*u*y,this._z=c*u*y+h*p*d,this._w=c*u*d+h*p*y;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],d=t[10],h=i+a+d;if(h>0){let p=.5/Math.sqrt(h+1);this._w=.25/p,this._x=(u-l)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(i>a&&i>d){let p=2*Math.sqrt(1+i-a-d);this._w=(u-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(a>d){let p=2*Math.sqrt(1+a-i-d);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+u)/p}else{let p=2*Math.sqrt(1+d-i-a);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Lt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-i*c,this._z=r*u+o*c+i*l-s*a,this._w=o*u-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+i*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let p=1-t;return this._w=p*o+t*this._w,this._x=p*i+t*this._x,this._y=p*s+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,a),d=Math.sin((1-t)*u)/c,h=Math.sin(t*u)/c;return this._w=o*d+this._w*h,this._x=i*d+this._x*h,this._y=s*d+this._y*h,this._z=r*d+this._z*h,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},he=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ap.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ap.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*i),u=2*(a*t-r*s),d=2*(r*i-o*t);return this.x=t+l*c+o*d-a*u,this.y=i+l*u+a*c-r*d,this.z=s+l*d+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Lt(this.x,e.x,t.x),this.y=Lt(this.y,e.y,t.y),this.z=Lt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Lt(this.x,e,t),this.y=Lt(this.y,e,t),this.z=Lt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Lt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return ch.copy(this).projectOnVector(e),this.sub(ch)}reflect(e){return this.sub(ch.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Lt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ch=new he,ap=new Pn,Mt=class n{constructor(e,t,i,s,r,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c)}set(e,t,i,s,r,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=l,u[6]=i,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],u=i[4],d=i[7],h=i[2],p=i[5],y=i[8],g=s[0],m=s[3],f=s[6],_=s[1],T=s[4],b=s[7],A=s[2],C=s[5],D=s[8];return r[0]=o*g+a*_+l*A,r[3]=o*m+a*T+l*C,r[6]=o*f+a*b+l*D,r[1]=c*g+u*_+d*A,r[4]=c*m+u*T+d*C,r[7]=c*f+u*b+d*D,r[2]=h*g+p*_+y*A,r[5]=h*m+p*T+y*C,r[8]=h*f+p*b+y*D,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-i*r*u+i*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],d=u*o-a*c,h=a*l-u*r,p=c*r-o*l,y=t*d+i*h+s*p;if(y===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/y;return e[0]=d*g,e[1]=(s*c-u*i)*g,e[2]=(a*i-s*o)*g,e[3]=h*g,e[4]=(u*t-s*l)*g,e[5]=(s*r-a*t)*g,e[6]=p*g,e[7]=(i*l-c*t)*g,e[8]=(o*t-i*r)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(lh.makeScale(e,t)),this}rotate(e){return this.premultiply(lh.makeRotation(-e)),this}translate(e,t){return this.premultiply(lh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},lh=new Mt;function od(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Ho(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function wm(){let n=Ho("canvas");return n.style.display="block",n}var cp={};function Fr(n){n in cp||(cp[n]=!0,console.warn(n))}function Tm(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var lp=new Mt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),up=new Mt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Iv(){let n={enabled:!0,workingColorSpace:Vs,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===zt&&(s.r=qi(s.r),s.g=qi(s.g),s.b=qi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===zt&&(s.r=Dr(s.r),s.g=Dr(s.g),s.b=Dr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ts?zo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Fr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Fr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Vs]:{primaries:e,whitePoint:i,transfer:zo,toXYZ:lp,fromXYZ:up,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:vn},outputColorSpaceConfig:{drawingBufferColorSpace:vn}},[vn]:{primaries:e,whitePoint:i,transfer:zt,toXYZ:lp,fromXYZ:up,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:vn}}}),n}var Nt=Iv();function qi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Dr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var gr,Dc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{gr===void 0&&(gr=Ho("canvas")),gr.width=e.width,gr.height=e.height;let s=gr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=gr}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ho("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=qi(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(qi(t[i]/255)*255):t[i]=qi(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Dv=0,Nr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Dv++}),this.uuid=Wi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(uh(s[o].image)):r.push(uh(s[o]))}else r=uh(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function uh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Dc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Lv=0,hh=new he,In=class n extends Yi{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=vs,s=vs,r=Vn,o=Zn,a=Wn,l=fi,c=n.DEFAULT_ANISOTROPY,u=ts){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Lv++}),this.uuid=Wi(),this.name="",this.source=new Nr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new xt(0,0),this.repeat=new xt(1,1),this.center=new xt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Mt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(hh).x}get height(){return this.source.getSize(hh).y}get depth(){return this.source.getSize(hh).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Yh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Lr:e.x=e.x-Math.floor(e.x);break;case vs:e.x=e.x<0?0:1;break;case Rc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Lr:e.y=e.y-Math.floor(e.y);break;case vs:e.y=e.y<0?0:1;break;case Rc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};In.DEFAULT_IMAGE=null;In.DEFAULT_MAPPING=Yh;In.DEFAULT_ANISOTROPY=1;var qt=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],u=l[4],d=l[8],h=l[1],p=l[5],y=l[9],g=l[2],m=l[6],f=l[10];if(Math.abs(u-h)<.01&&Math.abs(d-g)<.01&&Math.abs(y-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+g)<.1&&Math.abs(y+m)<.1&&Math.abs(c+p+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let T=(c+1)/2,b=(p+1)/2,A=(f+1)/2,C=(u+h)/4,D=(d+g)/4,P=(y+m)/4;return T>b&&T>A?T<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(T),s=C/i,r=D/i):b>A?b<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),i=C/s,r=P/s):A<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),i=D/r,s=P/r),this.set(i,s,r,t),this}let _=Math.sqrt((m-y)*(m-y)+(d-g)*(d-g)+(h-u)*(h-u));return Math.abs(_)<.001&&(_=1),this.x=(m-y)/_,this.y=(d-g)/_,this.z=(h-u)/_,this.w=Math.acos((c+p+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Lt(this.x,e.x,t.x),this.y=Lt(this.y,e.y,t.y),this.z=Lt(this.z,e.z,t.z),this.w=Lt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Lt(this.x,e,t),this.y=Lt(this.y,e,t),this.z=Lt(this.z,e,t),this.w=Lt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Lt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Lc=class extends Yi{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Vn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new qt(0,0,e,t),this.scissorTest=!1,this.viewport=new qt(0,0,e,t);let s={width:e,height:t,depth:i.depth},r=new In(s);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let t={minFilter:Vn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Nr(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Fn=class extends Lc{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Go=class extends In{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Mn,this.minFilter=Mn,this.wrapR=vs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Uc=class extends In{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Mn,this.minFilter=Mn,this.wrapR=vs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var $i=class{constructor(e=new he(1/0,1/0,1/0),t=new he(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(ai.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(ai.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=ai.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,ai):ai.fromBufferAttribute(r,o),ai.applyMatrix4(e.matrixWorld),this.expandByPoint(ai);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),tc.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),tc.copy(i.boundingBox)),tc.applyMatrix4(e.matrixWorld),this.union(tc)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ai),ai.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Do),nc.subVectors(this.max,Do),yr.subVectors(e.a,Do),vr.subVectors(e.b,Do),xr.subVectors(e.c,Do),ds.subVectors(vr,yr),fs.subVectors(xr,vr),Us.subVectors(yr,xr);let t=[0,-ds.z,ds.y,0,-fs.z,fs.y,0,-Us.z,Us.y,ds.z,0,-ds.x,fs.z,0,-fs.x,Us.z,0,-Us.x,-ds.y,ds.x,0,-fs.y,fs.x,0,-Us.y,Us.x,0];return!dh(t,yr,vr,xr,nc)||(t=[1,0,0,0,1,0,0,0,1],!dh(t,yr,vr,xr,nc))?!1:(ic.crossVectors(ds,fs),t=[ic.x,ic.y,ic.z],dh(t,yr,vr,xr,nc))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ai).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ai).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ki[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ki[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ki[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ki[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ki[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ki[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ki[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ki[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ki),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ki=[new he,new he,new he,new he,new he,new he,new he,new he],ai=new he,tc=new $i,yr=new he,vr=new he,xr=new he,ds=new he,fs=new he,Us=new he,Do=new he,nc=new he,ic=new he,Fs=new he;function dh(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Fs.fromArray(n,r);let a=s.x*Math.abs(Fs.x)+s.y*Math.abs(Fs.y)+s.z*Math.abs(Fs.z),l=e.dot(Fs),c=t.dot(Fs),u=i.dot(Fs);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var Uv=new $i,Lo=new he,fh=new he,Ki=class{constructor(e=new he,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Uv.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Lo.subVectors(e,this.center);let t=Lo.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Lo,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(fh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Lo.copy(e.center).add(fh)),this.expandByPoint(Lo.copy(e.center).sub(fh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Oi=new he,ph=new he,sc=new he,ps=new he,mh=new he,rc=new he,gh=new he,Br=class{constructor(e=new he,t=new he(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Oi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Oi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Oi.copy(this.origin).addScaledVector(this.direction,t),Oi.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){ph.copy(e).add(t).multiplyScalar(.5),sc.copy(t).sub(e).normalize(),ps.copy(this.origin).sub(ph);let r=e.distanceTo(t)*.5,o=-this.direction.dot(sc),a=ps.dot(this.direction),l=-ps.dot(sc),c=ps.lengthSq(),u=Math.abs(1-o*o),d,h,p,y;if(u>0)if(d=o*l-a,h=o*a-l,y=r*u,d>=0)if(h>=-y)if(h<=y){let g=1/u;d*=g,h*=g,p=d*(d+o*h+2*a)+h*(o*d+h+2*l)+c}else h=r,d=Math.max(0,-(o*h+a)),p=-d*d+h*(h+2*l)+c;else h=-r,d=Math.max(0,-(o*h+a)),p=-d*d+h*(h+2*l)+c;else h<=-y?(d=Math.max(0,-(-o*r+a)),h=d>0?-r:Math.min(Math.max(-r,-l),r),p=-d*d+h*(h+2*l)+c):h<=y?(d=0,h=Math.min(Math.max(-r,-l),r),p=h*(h+2*l)+c):(d=Math.max(0,-(o*r+a)),h=d>0?r:Math.min(Math.max(-r,-l),r),p=-d*d+h*(h+2*l)+c);else h=o>0?-r:r,d=Math.max(0,-(o*h+a)),p=-d*d+h*(h+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(ph).addScaledVector(sc,h),p}intersectSphere(e,t){Oi.subVectors(e.center,this.origin);let i=Oi.dot(this.direction),s=Oi.dot(Oi)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(i=(e.min.x-h.x)*c,s=(e.max.x-h.x)*c):(i=(e.max.x-h.x)*c,s=(e.min.x-h.x)*c),u>=0?(r=(e.min.y-h.y)*u,o=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,o=(e.min.y-h.y)*u),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(e.min.z-h.z)*d,l=(e.max.z-h.z)*d):(a=(e.max.z-h.z)*d,l=(e.min.z-h.z)*d),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Oi)!==null}intersectTriangle(e,t,i,s,r){mh.subVectors(t,e),rc.subVectors(i,e),gh.crossVectors(mh,rc);let o=this.direction.dot(gh),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ps.subVectors(this.origin,e);let l=a*this.direction.dot(rc.crossVectors(ps,rc));if(l<0)return null;let c=a*this.direction.dot(mh.cross(ps));if(c<0||l+c>o)return null;let u=-a*ps.dot(gh);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ut=class n{constructor(e,t,i,s,r,o,a,l,c,u,d,h,p,y,g,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c,u,d,h,p,y,g,m)}set(e,t,i,s,r,o,a,l,c,u,d,h,p,y,g,m){let f=this.elements;return f[0]=e,f[4]=t,f[8]=i,f[12]=s,f[1]=r,f[5]=o,f[9]=a,f[13]=l,f[2]=c,f[6]=u,f[10]=d,f[14]=h,f[3]=p,f[7]=y,f[11]=g,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/_r.setFromMatrixColumn(e,0).length(),r=1/_r.setFromMatrixColumn(e,1).length(),o=1/_r.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let h=o*u,p=o*d,y=a*u,g=a*d;t[0]=l*u,t[4]=-l*d,t[8]=c,t[1]=p+y*c,t[5]=h-g*c,t[9]=-a*l,t[2]=g-h*c,t[6]=y+p*c,t[10]=o*l}else if(e.order==="YXZ"){let h=l*u,p=l*d,y=c*u,g=c*d;t[0]=h+g*a,t[4]=y*a-p,t[8]=o*c,t[1]=o*d,t[5]=o*u,t[9]=-a,t[2]=p*a-y,t[6]=g+h*a,t[10]=o*l}else if(e.order==="ZXY"){let h=l*u,p=l*d,y=c*u,g=c*d;t[0]=h-g*a,t[4]=-o*d,t[8]=y+p*a,t[1]=p+y*a,t[5]=o*u,t[9]=g-h*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let h=o*u,p=o*d,y=a*u,g=a*d;t[0]=l*u,t[4]=y*c-p,t[8]=h*c+g,t[1]=l*d,t[5]=g*c+h,t[9]=p*c-y,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let h=o*l,p=o*c,y=a*l,g=a*c;t[0]=l*u,t[4]=g-h*d,t[8]=y*d+p,t[1]=d,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=p*d+y,t[10]=h-g*d}else if(e.order==="XZY"){let h=o*l,p=o*c,y=a*l,g=a*c;t[0]=l*u,t[4]=-d,t[8]=c*u,t[1]=h*d+g,t[5]=o*u,t[9]=p*d-y,t[2]=y*d-p,t[6]=a*u,t[10]=g*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Fv,e,Nv)}lookAt(e,t,i){let s=this.elements;return On.subVectors(e,t),On.lengthSq()===0&&(On.z=1),On.normalize(),ms.crossVectors(i,On),ms.lengthSq()===0&&(Math.abs(i.z)===1?On.x+=1e-4:On.z+=1e-4,On.normalize(),ms.crossVectors(i,On)),ms.normalize(),oc.crossVectors(On,ms),s[0]=ms.x,s[4]=oc.x,s[8]=On.x,s[1]=ms.y,s[5]=oc.y,s[9]=On.y,s[2]=ms.z,s[6]=oc.z,s[10]=On.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],u=i[1],d=i[5],h=i[9],p=i[13],y=i[2],g=i[6],m=i[10],f=i[14],_=i[3],T=i[7],b=i[11],A=i[15],C=s[0],D=s[4],P=s[8],v=s[12],S=s[1],L=s[5],G=s[9],U=s[13],N=s[2],z=s[6],F=s[10],Y=s[14],k=s[3],q=s[7],Q=s[11],Me=s[15];return r[0]=o*C+a*S+l*N+c*k,r[4]=o*D+a*L+l*z+c*q,r[8]=o*P+a*G+l*F+c*Q,r[12]=o*v+a*U+l*Y+c*Me,r[1]=u*C+d*S+h*N+p*k,r[5]=u*D+d*L+h*z+p*q,r[9]=u*P+d*G+h*F+p*Q,r[13]=u*v+d*U+h*Y+p*Me,r[2]=y*C+g*S+m*N+f*k,r[6]=y*D+g*L+m*z+f*q,r[10]=y*P+g*G+m*F+f*Q,r[14]=y*v+g*U+m*Y+f*Me,r[3]=_*C+T*S+b*N+A*k,r[7]=_*D+T*L+b*z+A*q,r[11]=_*P+T*G+b*F+A*Q,r[15]=_*v+T*U+b*Y+A*Me,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],d=e[6],h=e[10],p=e[14],y=e[3],g=e[7],m=e[11],f=e[15];return y*(+r*l*d-s*c*d-r*a*h+i*c*h+s*a*p-i*l*p)+g*(+t*l*p-t*c*h+r*o*h-s*o*p+s*c*u-r*l*u)+m*(+t*c*d-t*a*p-r*o*d+i*o*p+r*a*u-i*c*u)+f*(-s*a*u-t*l*d+t*a*h+s*o*d-i*o*h+i*l*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],d=e[9],h=e[10],p=e[11],y=e[12],g=e[13],m=e[14],f=e[15],_=d*m*c-g*h*c+g*l*p-a*m*p-d*l*f+a*h*f,T=y*h*c-u*m*c-y*l*p+o*m*p+u*l*f-o*h*f,b=u*g*c-y*d*c+y*a*p-o*g*p-u*a*f+o*d*f,A=y*d*l-u*g*l-y*a*h+o*g*h+u*a*m-o*d*m,C=t*_+i*T+s*b+r*A;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let D=1/C;return e[0]=_*D,e[1]=(g*h*r-d*m*r-g*s*p+i*m*p+d*s*f-i*h*f)*D,e[2]=(a*m*r-g*l*r+g*s*c-i*m*c-a*s*f+i*l*f)*D,e[3]=(d*l*r-a*h*r-d*s*c+i*h*c+a*s*p-i*l*p)*D,e[4]=T*D,e[5]=(u*m*r-y*h*r+y*s*p-t*m*p-u*s*f+t*h*f)*D,e[6]=(y*l*r-o*m*r-y*s*c+t*m*c+o*s*f-t*l*f)*D,e[7]=(o*h*r-u*l*r+u*s*c-t*h*c-o*s*p+t*l*p)*D,e[8]=b*D,e[9]=(y*d*r-u*g*r-y*i*p+t*g*p+u*i*f-t*d*f)*D,e[10]=(o*g*r-y*a*r+y*i*c-t*g*c-o*i*f+t*a*f)*D,e[11]=(u*a*r-o*d*r-u*i*c+t*d*c+o*i*p-t*a*p)*D,e[12]=A*D,e[13]=(u*g*s-y*d*s+y*i*h-t*g*h-u*i*m+t*d*m)*D,e[14]=(y*a*s-o*g*s-y*i*l+t*g*l+o*i*m-t*a*m)*D,e[15]=(o*d*s-u*a*s+u*i*l-t*d*l-o*i*h+t*a*h)*D,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,l=e.z,c=r*o,u=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+i,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,u=o+o,d=a+a,h=r*c,p=r*u,y=r*d,g=o*u,m=o*d,f=a*d,_=l*c,T=l*u,b=l*d,A=i.x,C=i.y,D=i.z;return s[0]=(1-(g+f))*A,s[1]=(p+b)*A,s[2]=(y-T)*A,s[3]=0,s[4]=(p-b)*C,s[5]=(1-(h+f))*C,s[6]=(m+_)*C,s[7]=0,s[8]=(y+T)*D,s[9]=(m-_)*D,s[10]=(1-(h+g))*D,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=_r.set(s[0],s[1],s[2]).length(),o=_r.set(s[4],s[5],s[6]).length(),a=_r.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],ci.copy(this);let c=1/r,u=1/o,d=1/a;return ci.elements[0]*=c,ci.elements[1]*=c,ci.elements[2]*=c,ci.elements[4]*=u,ci.elements[5]*=u,ci.elements[6]*=u,ci.elements[8]*=d,ci.elements[9]*=d,ci.elements[10]*=d,t.setFromRotationMatrix(ci),i.x=r,i.y=o,i.z=a,this}makePerspective(e,t,i,s,r,o,a=ui,l=!1){let c=this.elements,u=2*r/(t-e),d=2*r/(i-s),h=(t+e)/(t-e),p=(i+s)/(i-s),y,g;if(l)y=r/(o-r),g=o*r/(o-r);else if(a===ui)y=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Vo)y=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=d,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=y,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=ui,l=!1){let c=this.elements,u=2/(t-e),d=2/(i-s),h=-(t+e)/(t-e),p=-(i+s)/(i-s),y,g;if(l)y=1/(o-r),g=o/(o-r);else if(a===ui)y=-2/(o-r),g=-(o+r)/(o-r);else if(a===Vo)y=-1/(o-r),g=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=d,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=y,c[14]=g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},_r=new he,ci=new Ut,Fv=new he(0,0,0),Nv=new he(1,1,1),ms=new he,oc=new he,On=new he,hp=new Ut,dp=new Pn,hi=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],d=s[2],h=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(Lt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Lt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Lt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Lt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Lt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-Lt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return hp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(hp,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return dp.setFromEuler(this),this.setFromQuaternion(dp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};hi.DEFAULT_ORDER="XYZ";var Wo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Bv=0,fp=new he,br=new Pn,zi=new Ut,ac=new he,Uo=new he,kv=new he,Ov=new Pn,pp=new he(1,0,0),mp=new he(0,1,0),gp=new he(0,0,1),yp={type:"added"},zv={type:"removed"},Sr={type:"childadded",child:null},yh={type:"childremoved",child:null},hn=class n extends Yi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Bv++}),this.uuid=Wi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new he,t=new hi,i=new Pn,s=new he(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ut},normalMatrix:{value:new Mt}}),this.matrix=new Ut,this.matrixWorld=new Ut,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Wo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return br.setFromAxisAngle(e,t),this.quaternion.multiply(br),this}rotateOnWorldAxis(e,t){return br.setFromAxisAngle(e,t),this.quaternion.premultiply(br),this}rotateX(e){return this.rotateOnAxis(pp,e)}rotateY(e){return this.rotateOnAxis(mp,e)}rotateZ(e){return this.rotateOnAxis(gp,e)}translateOnAxis(e,t){return fp.copy(e).applyQuaternion(this.quaternion),this.position.add(fp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(pp,e)}translateY(e){return this.translateOnAxis(mp,e)}translateZ(e){return this.translateOnAxis(gp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(zi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?ac.copy(e):ac.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Uo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?zi.lookAt(Uo,ac,this.up):zi.lookAt(ac,Uo,this.up),this.quaternion.setFromRotationMatrix(zi),s&&(zi.extractRotation(s.matrixWorld),br.setFromRotationMatrix(zi),this.quaternion.premultiply(br.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(yp),Sr.child=e,this.dispatchEvent(Sr),Sr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(zv),yh.child=e,this.dispatchEvent(yh),yh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),zi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),zi.multiply(e.parent.matrixWorld)),e.applyMatrix4(zi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(yp),Sr.child=e,this.dispatchEvent(Sr),Sr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Uo,e,kv),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Uo,Ov,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),d=o(e.shapes),h=o(e.skeletons),p=o(e.animations),y=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),d.length>0&&(i.shapes=d),h.length>0&&(i.skeletons=h),p.length>0&&(i.animations=p),y.length>0&&(i.nodes=y)}return i.object=s,i;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};hn.DEFAULT_UP=new he(0,1,0);hn.DEFAULT_MATRIX_AUTO_UPDATE=!0;hn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var li=new he,Vi=new he,vh=new he,Hi=new he,Mr=new he,wr=new he,vp=new he,xh=new he,_h=new he,bh=new he,Sh=new qt,Mh=new qt,wh=new qt,Gi=class n{constructor(e=new he,t=new he,i=new he){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),li.subVectors(e,t),s.cross(li);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){li.subVectors(s,t),Vi.subVectors(i,t),vh.subVectors(e,t);let o=li.dot(li),a=li.dot(Vi),l=li.dot(vh),c=Vi.dot(Vi),u=Vi.dot(vh),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;let h=1/d,p=(c*l-a*u)*h,y=(o*u-a*l)*h;return r.set(1-p-y,y,p)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Hi)===null?!1:Hi.x>=0&&Hi.y>=0&&Hi.x+Hi.y<=1}static getInterpolation(e,t,i,s,r,o,a,l){return this.getBarycoord(e,t,i,s,Hi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Hi.x),l.addScaledVector(o,Hi.y),l.addScaledVector(a,Hi.z),l)}static getInterpolatedAttribute(e,t,i,s,r,o){return Sh.setScalar(0),Mh.setScalar(0),wh.setScalar(0),Sh.fromBufferAttribute(e,t),Mh.fromBufferAttribute(e,i),wh.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Sh,r.x),o.addScaledVector(Mh,r.y),o.addScaledVector(wh,r.z),o}static isFrontFacing(e,t,i,s){return li.subVectors(i,t),Vi.subVectors(e,t),li.cross(Vi).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return li.subVectors(this.c,this.b),Vi.subVectors(this.a,this.b),li.cross(Vi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;Mr.subVectors(s,i),wr.subVectors(r,i),xh.subVectors(e,i);let l=Mr.dot(xh),c=wr.dot(xh);if(l<=0&&c<=0)return t.copy(i);_h.subVectors(e,s);let u=Mr.dot(_h),d=wr.dot(_h);if(u>=0&&d<=u)return t.copy(s);let h=l*d-u*c;if(h<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(i).addScaledVector(Mr,o);bh.subVectors(e,r);let p=Mr.dot(bh),y=wr.dot(bh);if(y>=0&&p<=y)return t.copy(r);let g=p*c-l*y;if(g<=0&&c>=0&&y<=0)return a=c/(c-y),t.copy(i).addScaledVector(wr,a);let m=u*y-p*d;if(m<=0&&d-u>=0&&p-y>=0)return vp.subVectors(r,s),a=(d-u)/(d-u+(p-y)),t.copy(s).addScaledVector(vp,a);let f=1/(m+g+h);return o=g*f,a=h*f,t.copy(i).addScaledVector(Mr,o).addScaledVector(wr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Em={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},gs={h:0,s:0,l:0},cc={h:0,s:0,l:0};function Th(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var bt=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=vn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Nt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=Nt.workingColorSpace){return this.r=e,this.g=t,this.b=i,Nt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=Nt.workingColorSpace){if(e=Pv(e,1),t=Lt(t,0,1),i=Lt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=Th(o,r,e+1/3),this.g=Th(o,r,e),this.b=Th(o,r,e-1/3)}return Nt.colorSpaceToWorking(this,s),this}setStyle(e,t=vn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=vn){let i=Em[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=qi(e.r),this.g=qi(e.g),this.b=qi(e.b),this}copyLinearToSRGB(e){return this.r=Dr(e.r),this.g=Dr(e.g),this.b=Dr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=vn){return Nt.workingToColorSpace(bn.copy(this),e),Math.round(Lt(bn.r*255,0,255))*65536+Math.round(Lt(bn.g*255,0,255))*256+Math.round(Lt(bn.b*255,0,255))}getHexString(e=vn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Nt.workingColorSpace){Nt.workingToColorSpace(bn.copy(this),t);let i=bn.r,s=bn.g,r=bn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=u<=.5?d/(o+a):d/(2-o-a),o){case i:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-i)/d+2;break;case r:l=(i-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=Nt.workingColorSpace){return Nt.workingToColorSpace(bn.copy(this),t),e.r=bn.r,e.g=bn.g,e.b=bn.b,e}getStyle(e=vn){Nt.workingToColorSpace(bn.copy(this),e);let t=bn.r,i=bn.g,s=bn.b;return e!==vn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(gs),this.setHSL(gs.h+e,gs.s+t,gs.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(gs),e.getHSL(cc);let i=ah(gs.h,cc.h,t),s=ah(gs.s,cc.s,t),r=ah(gs.l,cc.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},bn=new bt;bt.NAMES=Em;var Vv=0,Si=class extends Yi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Vv++}),this.uuid=Wi(),this.name="",this.type="Material",this.blending=Os,this.side=Xi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ec,this.blendDst=Ac,this.blendEquation=xs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new bt(0,0,0),this.blendAlpha=0,this.depthFunc=zs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Bh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ks,this.stencilZFail=ks,this.stencilZPass=ks,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Os&&(i.blending=this.blending),this.side!==Xi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Ec&&(i.blendSrc=this.blendSrc),this.blendDst!==Ac&&(i.blendDst=this.blendDst),this.blendEquation!==xs&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==zs&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Bh&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ks&&(i.stencilFail=this.stencilFail),this.stencilZFail!==ks&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==ks&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Hs=class extends Si{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hi,this.combine=Xh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var sn=new he,lc=new xt,Hv=0,Kt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Hv++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Pc,this.updateRanges=[],this.gpuType=pi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)lc.fromBufferAttribute(this,t),lc.applyMatrix3(e),this.setXY(t,lc.x,lc.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)sn.fromBufferAttribute(this,t),sn.applyMatrix3(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)sn.fromBufferAttribute(this,t),sn.applyMatrix4(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)sn.fromBufferAttribute(this,t),sn.applyNormalMatrix(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)sn.fromBufferAttribute(this,t),sn.transformDirection(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=bi(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Vt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=bi(t,this.array)),t}setX(e,t){return this.normalized&&(t=Vt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=bi(t,this.array)),t}setY(e,t){return this.normalized&&(t=Vt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=bi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Vt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=bi(t,this.array)),t}setW(e,t){return this.normalized&&(t=Vt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Vt(t,this.array),i=Vt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=Vt(t,this.array),i=Vt(i,this.array),s=Vt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=Vt(t,this.array),i=Vt(i,this.array),s=Vt(s,this.array),r=Vt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Pc&&(e.usage=this.usage),e}};var qo=class extends Kt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Xo=class extends Kt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var un=class extends Kt{constructor(e,t,i){super(new Float32Array(e),t,i)}},Gv=0,Jn=new Ut,Eh=new hn,Tr=new he,zn=new $i,Fo=new $i,pn=new he,mn=class n extends Yi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Gv++}),this.uuid=Wi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(od(e)?Xo:qo)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Mt().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Jn.makeRotationFromQuaternion(e),this.applyMatrix4(Jn),this}rotateX(e){return Jn.makeRotationX(e),this.applyMatrix4(Jn),this}rotateY(e){return Jn.makeRotationY(e),this.applyMatrix4(Jn),this}rotateZ(e){return Jn.makeRotationZ(e),this.applyMatrix4(Jn),this}translate(e,t,i){return Jn.makeTranslation(e,t,i),this.applyMatrix4(Jn),this}scale(e,t,i){return Jn.makeScale(e,t,i),this.applyMatrix4(Jn),this}lookAt(e){return Eh.lookAt(e),Eh.updateMatrix(),this.applyMatrix4(Eh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Tr).negate(),this.translate(Tr.x,Tr.y,Tr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new un(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new $i);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new he(-1/0,-1/0,-1/0),new he(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];zn.setFromBufferAttribute(r),this.morphTargetsRelative?(pn.addVectors(this.boundingBox.min,zn.min),this.boundingBox.expandByPoint(pn),pn.addVectors(this.boundingBox.max,zn.max),this.boundingBox.expandByPoint(pn)):(this.boundingBox.expandByPoint(zn.min),this.boundingBox.expandByPoint(zn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ki);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new he,1/0);return}if(e){let i=this.boundingSphere.center;if(zn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Fo.setFromBufferAttribute(a),this.morphTargetsRelative?(pn.addVectors(zn.min,Fo.min),zn.expandByPoint(pn),pn.addVectors(zn.max,Fo.max),zn.expandByPoint(pn)):(zn.expandByPoint(Fo.min),zn.expandByPoint(Fo.max))}zn.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)pn.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(pn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)pn.fromBufferAttribute(a,c),l&&(Tr.fromBufferAttribute(e,c),pn.add(Tr)),s=Math.max(s,i.distanceToSquared(pn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Kt(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let P=0;P<i.count;P++)a[P]=new he,l[P]=new he;let c=new he,u=new he,d=new he,h=new xt,p=new xt,y=new xt,g=new he,m=new he;function f(P,v,S){c.fromBufferAttribute(i,P),u.fromBufferAttribute(i,v),d.fromBufferAttribute(i,S),h.fromBufferAttribute(r,P),p.fromBufferAttribute(r,v),y.fromBufferAttribute(r,S),u.sub(c),d.sub(c),p.sub(h),y.sub(h);let L=1/(p.x*y.y-y.x*p.y);isFinite(L)&&(g.copy(u).multiplyScalar(y.y).addScaledVector(d,-p.y).multiplyScalar(L),m.copy(d).multiplyScalar(p.x).addScaledVector(u,-y.x).multiplyScalar(L),a[P].add(g),a[v].add(g),a[S].add(g),l[P].add(m),l[v].add(m),l[S].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let P=0,v=_.length;P<v;++P){let S=_[P],L=S.start,G=S.count;for(let U=L,N=L+G;U<N;U+=3)f(e.getX(U+0),e.getX(U+1),e.getX(U+2))}let T=new he,b=new he,A=new he,C=new he;function D(P){A.fromBufferAttribute(s,P),C.copy(A);let v=a[P];T.copy(v),T.sub(A.multiplyScalar(A.dot(v))).normalize(),b.crossVectors(C,v);let L=b.dot(l[P])<0?-1:1;o.setXYZW(P,T.x,T.y,T.z,L)}for(let P=0,v=_.length;P<v;++P){let S=_[P],L=S.start,G=S.count;for(let U=L,N=L+G;U<N;U+=3)D(e.getX(U+0)),D(e.getX(U+1)),D(e.getX(U+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Kt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let h=0,p=i.count;h<p;h++)i.setXYZ(h,0,0,0);let s=new he,r=new he,o=new he,a=new he,l=new he,c=new he,u=new he,d=new he;if(e)for(let h=0,p=e.count;h<p;h+=3){let y=e.getX(h+0),g=e.getX(h+1),m=e.getX(h+2);s.fromBufferAttribute(t,y),r.fromBufferAttribute(t,g),o.fromBufferAttribute(t,m),u.subVectors(o,r),d.subVectors(s,r),u.cross(d),a.fromBufferAttribute(i,y),l.fromBufferAttribute(i,g),c.fromBufferAttribute(i,m),a.add(u),l.add(u),c.add(u),i.setXYZ(y,a.x,a.y,a.z),i.setXYZ(g,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,p=t.count;h<p;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),u.subVectors(o,r),d.subVectors(s,r),u.cross(d),i.setXYZ(h+0,u.x,u.y,u.z),i.setXYZ(h+1,u.x,u.y,u.z),i.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)pn.fromBufferAttribute(e,t),pn.normalize(),e.setXYZ(t,pn.x,pn.y,pn.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,d=a.normalized,h=new c.constructor(l.length*u),p=0,y=0;for(let g=0,m=l.length;g<m;g++){a.isInterleavedBufferAttribute?p=l[g]*a.data.stride+a.offset:p=l[g]*u;for(let f=0;f<u;f++)h[y++]=c[p++]}return new Kt(h,u,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,i);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,d=c.length;u<d;u++){let h=c[u],p=e(h,i);l.push(p)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let d=0,h=c.length;d<h;d++){let p=c[d];u.push(p.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],d=r[c];for(let h=0,p=d.length;h<p;h++)u.push(d[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},xp=new Ut,Ns=new Br,uc=new Ki,_p=new he,hc=new he,dc=new he,fc=new he,Ah=new he,pc=new he,bp=new he,mc=new he,Jt=class extends hn{constructor(e=new mn,t=new Hs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){pc.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=a[l],d=r[l];u!==0&&(Ah.fromBufferAttribute(d,e),o?pc.addScaledVector(Ah,u):pc.addScaledVector(Ah.sub(t),u))}t.add(pc)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),uc.copy(i.boundingSphere),uc.applyMatrix4(r),Ns.copy(e.ray).recast(e.near),!(uc.containsPoint(Ns.origin)===!1&&(Ns.intersectSphere(uc,_p)===null||Ns.origin.distanceToSquared(_p)>(e.far-e.near)**2))&&(xp.copy(r).invert(),Ns.copy(e.ray).applyMatrix4(xp),!(i.boundingBox!==null&&Ns.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Ns)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,h=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let y=0,g=h.length;y<g;y++){let m=h[y],f=o[m.materialIndex],_=Math.max(m.start,p.start),T=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let b=_,A=T;b<A;b+=3){let C=a.getX(b),D=a.getX(b+1),P=a.getX(b+2);s=gc(this,f,e,i,c,u,d,C,D,P),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let y=Math.max(0,p.start),g=Math.min(a.count,p.start+p.count);for(let m=y,f=g;m<f;m+=3){let _=a.getX(m),T=a.getX(m+1),b=a.getX(m+2);s=gc(this,o,e,i,c,u,d,_,T,b),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let y=0,g=h.length;y<g;y++){let m=h[y],f=o[m.materialIndex],_=Math.max(m.start,p.start),T=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let b=_,A=T;b<A;b+=3){let C=b,D=b+1,P=b+2;s=gc(this,f,e,i,c,u,d,C,D,P),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let y=Math.max(0,p.start),g=Math.min(l.count,p.start+p.count);for(let m=y,f=g;m<f;m+=3){let _=m,T=m+1,b=m+2;s=gc(this,o,e,i,c,u,d,_,T,b),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Wv(n,e,t,i,s,r,o,a){let l;if(e.side===Dn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,e.side===Xi,a),l===null)return null;mc.copy(a),mc.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(mc);return c<t.near||c>t.far?null:{distance:c,point:mc.clone(),object:n}}function gc(n,e,t,i,s,r,o,a,l,c){n.getVertexPosition(a,hc),n.getVertexPosition(l,dc),n.getVertexPosition(c,fc);let u=Wv(n,e,t,i,hc,dc,fc,bp);if(u){let d=new he;Gi.getBarycoord(bp,hc,dc,fc,d),s&&(u.uv=Gi.getInterpolatedAttribute(s,a,l,c,d,new xt)),r&&(u.uv1=Gi.getInterpolatedAttribute(r,a,l,c,d,new xt)),o&&(u.normal=Gi.getInterpolatedAttribute(o,a,l,c,d,new he),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let h={a,b:l,c,normal:new he,materialIndex:0};Gi.getNormal(hc,dc,fc,h.normal),u.face=h,u.barycoord=d}return u}var Mi=class n extends mn{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],d=[],h=0,p=0;y("z","y","x",-1,-1,i,t,e,o,r,0),y("z","y","x",1,-1,i,t,-e,o,r,1),y("x","z","y",1,1,e,i,t,s,o,2),y("x","z","y",1,-1,e,i,-t,s,o,3),y("x","y","z",1,-1,e,t,i,s,r,4),y("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new un(c,3)),this.setAttribute("normal",new un(u,3)),this.setAttribute("uv",new un(d,2));function y(g,m,f,_,T,b,A,C,D,P,v){let S=b/D,L=A/P,G=b/2,U=A/2,N=C/2,z=D+1,F=P+1,Y=0,k=0,q=new he;for(let Q=0;Q<F;Q++){let Me=Q*L-U;for(let we=0;we<z;we++){let Ce=we*S-G;q[g]=Ce*_,q[m]=Me*T,q[f]=N,c.push(q.x,q.y,q.z),q[g]=0,q[m]=0,q[f]=C>0?1:-1,u.push(q.x,q.y,q.z),d.push(we/D),d.push(1-Q/P),Y+=1}}for(let Q=0;Q<P;Q++)for(let Me=0;Me<D;Me++){let we=h+Me+z*Q,Ce=h+Me+z*(Q+1),ye=h+(Me+1)+z*(Q+1),Te=h+(Me+1)+z*Q;l.push(we,Ce,Te),l.push(Ce,ye,Te),k+=6}a.addGroup(p,k,v),p+=k,h+=Y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Js(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function wn(n){let e={};for(let t=0;t<n.length;t++){let i=Js(n[t]);for(let s in i)e[s]=i[s]}return e}function qv(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function ad(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Nt.workingColorSpace}var Am={clone:Js,merge:wn},Xv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Yv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,en=class extends Si{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Xv,this.fragmentShader=Yv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Js(e.uniforms),this.uniformsGroups=qv(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},Gs=class extends hn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ut,this.projectionMatrix=new Ut,this.projectionMatrixInverse=new Ut,this.coordinateSystem=ui,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ys=new he,Sp=new xt,Mp=new xt,Sn=class extends Gs{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ic*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(oh*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ic*2*Math.atan(Math.tan(oh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){ys.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ys.x,ys.y).multiplyScalar(-e/ys.z),ys.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ys.x,ys.y).multiplyScalar(-e/ys.z)}getViewSize(e,t){return this.getViewBounds(e,Sp,Mp),t.subVectors(Mp,Sp)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(oh*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Er=-90,Ar=1,Fc=class extends hn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Sn(Er,Ar,e,t);s.layers=this.layers,this.add(s);let r=new Sn(Er,Ar,e,t);r.layers=this.layers,this.add(r);let o=new Sn(Er,Ar,e,t);o.layers=this.layers,this.add(o);let a=new Sn(Er,Ar,e,t);a.layers=this.layers,this.add(a);let l=new Sn(Er,Ar,e,t);l.layers=this.layers,this.add(l);let c=new Sn(Er,Ar,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===ui)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Vo)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,d=e.getRenderTarget(),h=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),y=e.xr.enabled;e.xr.enabled=!1;let g=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,o),e.setRenderTarget(i,2,s),e.render(t,a),e.setRenderTarget(i,3,s),e.render(t,l),e.setRenderTarget(i,4,s),e.render(t,c),i.texture.generateMipmaps=g,e.setRenderTarget(i,5,s),e.render(t,u),e.setRenderTarget(d,h,p),e.xr.enabled=y,i.texture.needsPMREMUpdate=!0}},Yo=class extends In{constructor(e=[],t=$s,i,s,r,o,a,l,c,u){super(e,t,i,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Nc=class extends Fn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Yo(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Mi(5,5,5),r=new en({name:"CubemapFromEquirect",uniforms:Js(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Dn,blending:ji});r.uniforms.tEquirect.value=t;let o=new Jt(s,r),a=t.minFilter;return t.minFilter===Zn&&(t.minFilter=Vn),new Fc(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},rn=class extends hn{constructor(){super(),this.isGroup=!0,this.type="Group"}},$v={type:"move"},kr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new rn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new rn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new he,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new he),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new rn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new he,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new he),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let g of e.hand.values()){let m=t.getJointPose(g,i),f=this._getHandJoint(c,g);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}let u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],h=u.position.distanceTo(d.position),p=.02,y=.005;c.inputState.pinching&&h>p+y?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=p-y&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent($v)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new rn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},$o=class n{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new bt(e),this.density=t}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Ws=class extends hn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new hi,this.environmentIntensity=1,this.environmentRotation=new hi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Bc=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Pc,this.updateRanges=[],this.version=0,this.uuid=Wi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Wi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Wi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Cn=new he,Ko=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Cn.fromBufferAttribute(this,t),Cn.applyMatrix4(e),this.setXYZ(t,Cn.x,Cn.y,Cn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Cn.fromBufferAttribute(this,t),Cn.applyNormalMatrix(e),this.setXYZ(t,Cn.x,Cn.y,Cn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Cn.fromBufferAttribute(this,t),Cn.transformDirection(e),this.setXYZ(t,Cn.x,Cn.y,Cn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=bi(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Vt(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=Vt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Vt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Vt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Vt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=bi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=bi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=bi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=bi(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Vt(t,this.array),i=Vt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Vt(t,this.array),i=Vt(i,this.array),s=Vt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Vt(t,this.array),i=Vt(i,this.array),s=Vt(s,this.array),r=Vt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Kt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},_s=class extends Si{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new bt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Rr,No=new he,Cr=new he,Pr=new he,Ir=new xt,Bo=new xt,Rm=new Ut,yc=new he,ko=new he,vc=new he,wp=new xt,Rh=new xt,Tp=new xt,qs=class extends hn{constructor(e=new _s){if(super(),this.isSprite=!0,this.type="Sprite",Rr===void 0){Rr=new mn;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Bc(t,5);Rr.setIndex([0,1,2,0,2,3]),Rr.setAttribute("position",new Ko(i,3,0,!1)),Rr.setAttribute("uv",new Ko(i,2,3,!1))}this.geometry=Rr,this.material=e,this.center=new xt(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Cr.setFromMatrixScale(this.matrixWorld),Rm.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Pr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Cr.multiplyScalar(-Pr.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;xc(yc.set(-.5,-.5,0),Pr,o,Cr,s,r),xc(ko.set(.5,-.5,0),Pr,o,Cr,s,r),xc(vc.set(.5,.5,0),Pr,o,Cr,s,r),wp.set(0,0),Rh.set(1,0),Tp.set(1,1);let a=e.ray.intersectTriangle(yc,ko,vc,!1,No);if(a===null&&(xc(ko.set(-.5,.5,0),Pr,o,Cr,s,r),Rh.set(0,1),a=e.ray.intersectTriangle(yc,vc,ko,!1,No),a===null))return;let l=e.ray.origin.distanceTo(No);l<e.near||l>e.far||t.push({distance:l,point:No.clone(),uv:Gi.getInterpolation(No,yc,ko,vc,wp,Rh,Tp,new xt),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function xc(n,e,t,i,s,r){Ir.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(Bo.x=r*Ir.x-s*Ir.y,Bo.y=s*Ir.x+r*Ir.y):Bo.copy(Ir),n.copy(e),n.x+=Bo.x,n.y+=Bo.y,n.applyMatrix4(Rm)}var Ep=new he,Ap=new qt,Rp=new qt,Kv=new he,Cp=new Ut,_c=new he,Ch=new Ki,Pp=new Ut,Ph=new Br,Jo=class extends Jt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Lh,this.bindMatrix=new Ut,this.bindMatrixInverse=new Ut,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new $i),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,_c),this.boundingBox.expandByPoint(_c)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Ki),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,_c),this.boundingSphere.expandByPoint(_c)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ch.copy(this.boundingSphere),Ch.applyMatrix4(s),e.ray.intersectsSphere(Ch)!==!1&&(Pp.copy(s).invert(),Ph.copy(e.ray).applyMatrix4(Pp),!(this.boundingBox!==null&&Ph.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Ph)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new qt,t=this.geometry.attributes.skinWeight;for(let i=0,s=t.count;i<s;i++){e.fromBufferAttribute(t,i);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Lh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===dm?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,s=this.geometry;Ap.fromBufferAttribute(s.attributes.skinIndex,e),Rp.fromBufferAttribute(s.attributes.skinWeight,e),Ep.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=Rp.getComponent(r);if(o!==0){let a=Ap.getComponent(r);Cp.multiplyMatrices(i.bones[a].matrixWorld,i.boneInverses[a]),t.addScaledVector(Kv.copy(Ep).applyMatrix4(Cp),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},Or=class extends hn{constructor(){super(),this.isBone=!0,this.type="Bone"}},zr=class extends In{constructor(e=null,t=1,i=1,s,r,o,a,l,c=Mn,u=Mn,d,h){super(null,o,a,l,c,u,s,r,d,h),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Ip=new Ut,Jv=new Ut,Zo=class n{constructor(e=[],t=[]){this.uuid=Wi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new Ut)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new Ut;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:Jv;Ip.multiplyMatrices(a,t[r]),Ip.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new zr(t,e,e,Wn,pi);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,s=e.bones.length;i<s;i++){let r=e.bones[i],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Or),this.bones.push(o),this.boneInverses.push(new Ut().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=i[s];e.boneInverses.push(a.toArray())}return e}};var Ih=new he,Zv=new he,jv=new Mt,_i=class{constructor(e=new he(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Ih.subVectors(i,t).cross(Zv.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Ih),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||jv.getNormalMatrix(e),s=this.coplanarPoint(Ih).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Bs=new Ki,Qv=new xt(.5,.5),bc=new he,Vr=class{constructor(e=new _i,t=new _i,i=new _i,s=new _i,r=new _i,o=new _i){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=ui,i=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],d=r[5],h=r[6],p=r[7],y=r[8],g=r[9],m=r[10],f=r[11],_=r[12],T=r[13],b=r[14],A=r[15];if(s[0].setComponents(c-o,p-u,f-y,A-_).normalize(),s[1].setComponents(c+o,p+u,f+y,A+_).normalize(),s[2].setComponents(c+a,p+d,f+g,A+T).normalize(),s[3].setComponents(c-a,p-d,f-g,A-T).normalize(),i)s[4].setComponents(l,h,m,b).normalize(),s[5].setComponents(c-l,p-h,f-m,A-b).normalize();else if(s[4].setComponents(c-l,p-h,f-m,A-b).normalize(),t===ui)s[5].setComponents(c+l,p+h,f+m,A+b).normalize();else if(t===Vo)s[5].setComponents(l,h,m,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Bs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Bs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Bs)}intersectsSprite(e){Bs.center.set(0,0,0);let t=Qv.distanceTo(e.center);return Bs.radius=.7071067811865476+t,Bs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Bs)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(bc.x=s.normal.x>0?e.max.x:e.min.x,bc.y=s.normal.y>0?e.max.y:e.min.y,bc.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(bc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var kc=class extends Si{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new bt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Dp=new Ut,kh=new Br,Sc=new Ki,Mc=new he,jo=class extends hn{constructor(e=new mn,t=new kc){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Sc.copy(i.boundingSphere),Sc.applyMatrix4(s),Sc.radius+=r,e.ray.intersectsSphere(Sc)===!1)return;Dp.copy(s).invert(),kh.copy(e.ray).applyMatrix4(Dp);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,d=i.attributes.position;if(c!==null){let h=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let y=h,g=p;y<g;y++){let m=c.getX(y);Mc.fromBufferAttribute(d,m),Lp(Mc,m,l,s,e,t,this)}}else{let h=Math.max(0,o.start),p=Math.min(d.count,o.start+o.count);for(let y=h,g=p;y<g;y++)Mc.fromBufferAttribute(d,y),Lp(Mc,y,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Lp(n,e,t,i,s,r,o){let a=kh.distanceSqToPoint(n);if(a<t){let l=new he;kh.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Xs=class extends In{constructor(e,t,i,s,r,o,a,l,c){super(e,t,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ji=class extends In{constructor(e,t,i=jn,s,r,o,a=Mn,l=Mn,c,u=Ur,d=1){if(u!==Ur&&u!==$r)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:d};super(h,s,r,o,a,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Nr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Qo=class extends In{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var ea=class n extends mn{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],d=[],h=[],p=[],y=0,g=[],m=i/2,f=0;_(),o===!1&&(e>0&&T(!0),t>0&&T(!1)),this.setIndex(u),this.setAttribute("position",new un(d,3)),this.setAttribute("normal",new un(h,3)),this.setAttribute("uv",new un(p,2));function _(){let b=new he,A=new he,C=0,D=(t-e)/i;for(let P=0;P<=r;P++){let v=[],S=P/r,L=S*(t-e)+e;for(let G=0;G<=s;G++){let U=G/s,N=U*l+a,z=Math.sin(N),F=Math.cos(N);A.x=L*z,A.y=-S*i+m,A.z=L*F,d.push(A.x,A.y,A.z),b.set(z,D,F).normalize(),h.push(b.x,b.y,b.z),p.push(U,1-S),v.push(y++)}g.push(v)}for(let P=0;P<s;P++)for(let v=0;v<r;v++){let S=g[v][P],L=g[v+1][P],G=g[v+1][P+1],U=g[v][P+1];(e>0||v!==0)&&(u.push(S,L,U),C+=3),(t>0||v!==r-1)&&(u.push(L,G,U),C+=3)}c.addGroup(f,C,0),f+=C}function T(b){let A=y,C=new xt,D=new he,P=0,v=b===!0?e:t,S=b===!0?1:-1;for(let G=1;G<=s;G++)d.push(0,m*S,0),h.push(0,S,0),p.push(.5,.5),y++;let L=y;for(let G=0;G<=s;G++){let N=G/s*l+a,z=Math.cos(N),F=Math.sin(N);D.x=v*F,D.y=m*S,D.z=v*z,d.push(D.x,D.y,D.z),h.push(0,S,0),C.x=z*.5+.5,C.y=F*.5*S+.5,p.push(C.x,C.y),y++}for(let G=0;G<s;G++){let U=A+G,N=L+G;b===!0?u.push(N,N+1,U):u.push(N+1,N,U),P+=3}c.addGroup(f,P,b===!0?1:2),f+=P}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Oc=class n extends mn{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],o=[];a(s),c(i),u(),this.setAttribute("position",new un(r,3)),this.setAttribute("normal",new un(r.slice(),3)),this.setAttribute("uv",new un(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let T=new he,b=new he,A=new he;for(let C=0;C<t.length;C+=3)p(t[C+0],T),p(t[C+1],b),p(t[C+2],A),l(T,b,A,_)}function l(_,T,b,A){let C=A+1,D=[];for(let P=0;P<=C;P++){D[P]=[];let v=_.clone().lerp(b,P/C),S=T.clone().lerp(b,P/C),L=C-P;for(let G=0;G<=L;G++)G===0&&P===C?D[P][G]=v:D[P][G]=v.clone().lerp(S,G/L)}for(let P=0;P<C;P++)for(let v=0;v<2*(C-P)-1;v++){let S=Math.floor(v/2);v%2===0?(h(D[P][S+1]),h(D[P+1][S]),h(D[P][S])):(h(D[P][S+1]),h(D[P+1][S+1]),h(D[P+1][S]))}}function c(_){let T=new he;for(let b=0;b<r.length;b+=3)T.x=r[b+0],T.y=r[b+1],T.z=r[b+2],T.normalize().multiplyScalar(_),r[b+0]=T.x,r[b+1]=T.y,r[b+2]=T.z}function u(){let _=new he;for(let T=0;T<r.length;T+=3){_.x=r[T+0],_.y=r[T+1],_.z=r[T+2];let b=m(_)/2/Math.PI+.5,A=f(_)/Math.PI+.5;o.push(b,1-A)}y(),d()}function d(){for(let _=0;_<o.length;_+=6){let T=o[_+0],b=o[_+2],A=o[_+4],C=Math.max(T,b,A),D=Math.min(T,b,A);C>.9&&D<.1&&(T<.2&&(o[_+0]+=1),b<.2&&(o[_+2]+=1),A<.2&&(o[_+4]+=1))}}function h(_){r.push(_.x,_.y,_.z)}function p(_,T){let b=_*3;T.x=e[b+0],T.y=e[b+1],T.z=e[b+2]}function y(){let _=new he,T=new he,b=new he,A=new he,C=new xt,D=new xt,P=new xt;for(let v=0,S=0;v<r.length;v+=9,S+=6){_.set(r[v+0],r[v+1],r[v+2]),T.set(r[v+3],r[v+4],r[v+5]),b.set(r[v+6],r[v+7],r[v+8]),C.set(o[S+0],o[S+1]),D.set(o[S+2],o[S+3]),P.set(o[S+4],o[S+5]),A.copy(_).add(T).add(b).divideScalar(3);let L=m(A);g(C,S+0,_,L),g(D,S+2,T,L),g(P,S+4,b,L)}}function g(_,T,b,A){A<0&&_.x===1&&(o[T]=_.x-1),b.x===0&&b.z===0&&(o[T]=A/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function f(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}};var ta=class n extends Oc{constructor(e=1,t=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},di=class n extends mn{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),l=Math.floor(s),c=a+1,u=l+1,d=e/a,h=t/l,p=[],y=[],g=[],m=[];for(let f=0;f<u;f++){let _=f*h-o;for(let T=0;T<c;T++){let b=T*d-r;y.push(b,-_,0),g.push(0,0,1),m.push(T/a),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let _=0;_<a;_++){let T=_+c*f,b=_+c*(f+1),A=_+1+c*(f+1),C=_+1+c*f;p.push(T,b,C),p.push(b,A,C)}this.setIndex(p),this.setAttribute("position",new un(y,3)),this.setAttribute("normal",new un(g,3)),this.setAttribute("uv",new un(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var na=class n extends mn{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],l=[],c=[],u=new he,d=new he,h=new he;for(let p=0;p<=i;p++)for(let y=0;y<=s;y++){let g=y/s*r,m=p/i*Math.PI*2;d.x=(e+t*Math.cos(m))*Math.cos(g),d.y=(e+t*Math.cos(m))*Math.sin(g),d.z=t*Math.sin(m),a.push(d.x,d.y,d.z),u.x=e*Math.cos(g),u.y=e*Math.sin(g),h.subVectors(d,u).normalize(),l.push(h.x,h.y,h.z),c.push(y/s),c.push(p/i)}for(let p=1;p<=i;p++)for(let y=1;y<=s;y++){let g=(s+1)*p+y-1,m=(s+1)*(p-1)+y-1,f=(s+1)*(p-1)+y,_=(s+1)*p+y;o.push(g,m,_),o.push(m,f,_)}this.setIndex(o),this.setAttribute("position",new un(a,3)),this.setAttribute("normal",new un(l,3)),this.setAttribute("uv",new un(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Hr=class extends Si{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new bt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=nd,this.normalScale=new xt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Gr=class extends Si{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=pm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},zc=class extends Si{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function wc(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function ex(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Ys=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Vc=class extends Ys{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Uh,endingEnd:Uh}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Fh:r=e,a=2*t-i;break;case Nh:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Fh:o=e,l=2*i-t;break;case Nh:o=1,l=i+s[1]-s[0];break;default:o=e-1,l=t}let c=(i-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-i),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,p=this._weightNext,y=(i-t)/(s-t),g=y*y,m=g*y,f=-h*m+2*h*g-h*y,_=(1+h)*m+(-1.5-2*h)*g+(-.5+h)*y+1,T=(-1-p)*m+(1.5+p)*g+.5*y,b=p*m-p*g;for(let A=0;A!==a;++A)r[A]=f*o[u+A]+_*o[c+A]+T*o[l+A]+b*o[d+A];return r}},Hc=class extends Ys{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(i-t)/(s-t),d=1-u;for(let h=0;h!==a;++h)r[h]=o[c+h]*d+o[l+h]*u;return r}},Gc=class extends Ys{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Hn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=wc(t,this.TimeBufferType),this.values=wc(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:wc(e.times,Array),values:wc(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Gc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Hc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Vc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Oo:t=this.InterpolantFactoryMethodDiscrete;break;case Cc:t=this.InterpolantFactoryMethodLinear;break;case Tc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Oo;case this.InterpolantFactoryMethodLinear:return Cc;case this.InterpolantFactoryMethodSmooth:return Tc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&ex(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Tc,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(s)l=!0;else{let d=a*i,h=d-i,p=d+i;for(let y=0;y!==i;++y){let g=t[d+y];if(g!==t[h+y]||g!==t[p+y]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let d=a*i,h=o*i;for(let p=0;p!==i;++p)t[h+p]=t[d+p]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Hn.prototype.ValueTypeName="";Hn.prototype.TimeBufferType=Float32Array;Hn.prototype.ValueBufferType=Float32Array;Hn.prototype.DefaultInterpolation=Cc;var bs=class extends Hn{constructor(e,t,i){super(e,t,i)}};bs.prototype.ValueTypeName="bool";bs.prototype.ValueBufferType=Array;bs.prototype.DefaultInterpolation=Oo;bs.prototype.InterpolantFactoryMethodLinear=void 0;bs.prototype.InterpolantFactoryMethodSmooth=void 0;var Wc=class extends Hn{constructor(e,t,i,s){super(e,t,i,s)}};Wc.prototype.ValueTypeName="color";var qc=class extends Hn{constructor(e,t,i,s){super(e,t,i,s)}};qc.prototype.ValueTypeName="number";var Xc=class extends Ys{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(s-t),c=e*a;for(let u=c+a;c!==u;c+=4)Pn.slerpFlat(r,0,o,c-a,o,c,l);return r}},ia=class extends Hn{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new Xc(this.times,this.values,this.getValueSize(),e)}};ia.prototype.ValueTypeName="quaternion";ia.prototype.InterpolantFactoryMethodSmooth=void 0;var Ss=class extends Hn{constructor(e,t,i){super(e,t,i)}};Ss.prototype.ValueTypeName="string";Ss.prototype.ValueBufferType=Array;Ss.prototype.DefaultInterpolation=Oo;Ss.prototype.InterpolantFactoryMethodLinear=void 0;Ss.prototype.InterpolantFactoryMethodSmooth=void 0;var Yc=class extends Hn{constructor(e,t,i,s){super(e,t,i,s)}};Yc.prototype.ValueTypeName="vector";var $c=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){let d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=c.length;d<h;d+=2){let p=c[d],y=c[d+1];if(p.global&&(p.lastIndex=0),p.test(u))return y}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Cm=new $c,Kc=class{constructor(e){this.manager=e!==void 0?e:Cm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Kc.DEFAULT_MATERIAL_NAME="__DEFAULT";var sa=class extends hn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new bt(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},ra=class extends sa{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(hn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new bt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Dh=new Ut,Up=new he,Fp=new he,Oh=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new xt(512,512),this.mapType=fi,this.map=null,this.mapPass=null,this.matrix=new Ut,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Vr,this._frameExtents=new xt(1,1),this._viewportCount=1,this._viewports=[new qt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;Up.setFromMatrixPosition(e.matrixWorld),t.position.copy(Up),Fp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Fp),t.updateMatrixWorld(),Dh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Dh,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Dh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Zi=class extends Gs{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},zh=class extends Oh{constructor(){super(new Zi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Wr=class extends sa{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(hn.DEFAULT_UP),this.updateMatrix(),this.target=new hn,this.shadow=new zh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Jc=class extends Sn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var cd="\\[\\]\\.:\\/",tx=new RegExp("["+cd+"]","g"),ld="[^"+cd+"]",nx="[^"+cd.replace("\\.","")+"]",ix=/((?:WC+[\/:])*)/.source.replace("WC",ld),sx=/(WCOD+)?/.source.replace("WCOD",nx),rx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ld),ox=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ld),ax=new RegExp("^"+ix+sx+rx+ox+"$"),cx=["material","materials","bones","map"],Vh=class{constructor(e,t,i){let s=i||Yt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Yt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(tx,"")}static parseTrackName(e){let t=ax.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);cx.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=i(a.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Yt.Composite=Vh;Yt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Yt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Yt.prototype.GetterByBindingType=[Yt.prototype._getValue_direct,Yt.prototype._getValue_array,Yt.prototype._getValue_arrayElement,Yt.prototype._getValue_toArray];Yt.prototype.SetterByBindingTypeAndVersioning=[[Yt.prototype._setValue_direct,Yt.prototype._setValue_direct_setNeedsUpdate,Yt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Yt.prototype._setValue_array,Yt.prototype._setValue_array_setNeedsUpdate,Yt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Yt.prototype._setValue_arrayElement,Yt.prototype._setValue_arrayElement_setNeedsUpdate,Yt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Yt.prototype._setValue_fromArray,Yt.prototype._setValue_fromArray_setNeedsUpdate,Yt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var sE=new Float32Array(1);function ud(n,e,t,i){let s=lx(i);switch(t){case jh:return n*e;case ed:return n*e/s.components*s.byteLength;case ul:return n*e/s.components*s.byteLength;case td:return n*e*2/s.components*s.byteLength;case hl:return n*e*2/s.components*s.byteLength;case Qh:return n*e*3/s.components*s.byteLength;case Wn:return n*e*4/s.components*s.byteLength;case dl:return n*e*4/s.components*s.byteLength;case ca:case la:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ua:case ha:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case pl:case gl:return Math.max(n,16)*Math.max(e,8)/4;case fl:case ml:return Math.max(n,8)*Math.max(e,8)/2;case yl:case vl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case xl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case _l:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case bl:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Sl:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Ml:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case wl:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Tl:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case El:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Al:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Rl:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Cl:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Pl:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Il:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Dl:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Ll:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Ul:case Fl:case Nl:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Bl:case kl:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Ol:case zl:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function lx(n){switch(n){case fi:case $h:return{byteLength:1,components:1};case qr:case Kh:case Xr:return{byteLength:2,components:1};case cl:case ll:return{byteLength:2,components:4};case jn:case al:case pi:return{byteLength:4,components:1};case Jh:case Zh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Qm(){let n=null,e=!1,t=null,i=null;function s(r,o){t(r,o),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function hx(n){let e=new WeakMap;function t(a,l){let c=a.array,u=a.usage,d=c.byteLength,h=n.createBuffer();n.bindBuffer(l,h),n.bufferData(l,c,u),a.onUploadCallback();let p;if(c instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=n.SHORT;else if(c instanceof Uint32Array)p=n.UNSIGNED_INT;else if(c instanceof Int32Array)p=n.INT;else if(c instanceof Int8Array)p=n.BYTE;else if(c instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function i(a,l,c){let u=l.array,d=l.updateRanges;if(n.bindBuffer(c,a),d.length===0)n.bufferSubData(c,0,u);else{d.sort((p,y)=>p.start-y.start);let h=0;for(let p=1;p<d.length;p++){let y=d[h],g=d[p];g.start<=y.start+y.count+1?y.count=Math.max(y.count,g.start+g.count-y.start):(++h,d[h]=g)}d.length=h+1;for(let p=0,y=d.length;p<y;p++){let g=d[p];n.bufferSubData(c,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var dx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,fx=`#ifdef USE_ALPHAHASH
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
#endif`,px=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,mx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,gx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,yx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,vx=`#ifdef USE_AOMAP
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
#endif`,xx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,_x=`#ifdef USE_BATCHING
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
#endif`,bx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Sx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Mx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,wx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Tx=`#ifdef USE_IRIDESCENCE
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
#endif`,Ex=`#ifdef USE_BUMPMAP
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
#endif`,Ax=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Rx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Cx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Px=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ix=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Dx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Lx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Ux=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Fx=`#define PI 3.141592653589793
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
} // validated`,Nx=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Bx=`vec3 transformedNormal = objectNormal;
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
#endif`,kx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ox=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,zx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Vx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Hx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Gx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Wx=`#ifdef USE_ENVMAP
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
#endif`,qx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Xx=`#ifdef USE_ENVMAP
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
#endif`,Yx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,$x=`#ifdef USE_ENVMAP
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
#endif`,Kx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Jx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Zx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,jx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Qx=`#ifdef USE_GRADIENTMAP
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
}`,e_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,t_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,n_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,i_=`uniform bool receiveShadow;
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
#endif`,s_=`#ifdef USE_ENVMAP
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
#endif`,r_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,o_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,a_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,c_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,l_=`PhysicalMaterial material;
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
#endif`,u_=`struct PhysicalMaterial {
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
}`,h_=`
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
#endif`,d_=`#if defined( RE_IndirectDiffuse )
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
#endif`,f_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,p_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,m_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,g_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,y_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,v_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,x_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,__=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,b_=`#if defined( USE_POINTS_UV )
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
#endif`,S_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,M_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,w_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,T_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,E_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,A_=`#ifdef USE_MORPHTARGETS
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
#endif`,R_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,C_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,P_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,I_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,D_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,L_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,U_=`#ifdef USE_NORMALMAP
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
#endif`,F_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,N_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,B_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,k_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,O_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,z_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,V_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,H_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,G_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,W_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,q_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,X_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Y_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,K_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,J_=`float getShadowMask() {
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
}`,Z_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,j_=`#ifdef USE_SKINNING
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
#endif`,Q_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,eb=`#ifdef USE_SKINNING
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
#endif`,tb=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,nb=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ib=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,sb=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,rb=`#ifdef USE_TRANSMISSION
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
#endif`,ob=`#ifdef USE_TRANSMISSION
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
#endif`,ab=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ub=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,hb=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,db=`uniform sampler2D t2D;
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
}`,fb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,pb=`#ifdef ENVMAP_TYPE_CUBE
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
}`,mb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gb=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yb=`#include <common>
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
}`,vb=`#if DEPTH_PACKING == 3200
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
}`,xb=`#define DISTANCE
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
}`,_b=`#define DISTANCE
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
}`,bb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Sb=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Mb=`uniform float scale;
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
}`,wb=`uniform vec3 diffuse;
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
}`,Tb=`#include <common>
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
}`,Eb=`uniform vec3 diffuse;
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
}`,Ab=`#define LAMBERT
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
}`,Rb=`#define LAMBERT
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
}`,Cb=`#define MATCAP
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
}`,Pb=`#define MATCAP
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
}`,Ib=`#define NORMAL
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
}`,Db=`#define NORMAL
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
}`,Lb=`#define PHONG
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
}`,Ub=`#define PHONG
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
}`,Fb=`#define STANDARD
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
}`,Nb=`#define STANDARD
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
}`,Bb=`#define TOON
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
}`,kb=`#define TOON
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
}`,Ob=`uniform float size;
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
}`,zb=`uniform vec3 diffuse;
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
}`,Vb=`#include <common>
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
}`,Hb=`uniform vec3 color;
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
}`,Gb=`uniform float rotation;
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
}`,Wb=`uniform vec3 diffuse;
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
}`,Tt={alphahash_fragment:dx,alphahash_pars_fragment:fx,alphamap_fragment:px,alphamap_pars_fragment:mx,alphatest_fragment:gx,alphatest_pars_fragment:yx,aomap_fragment:vx,aomap_pars_fragment:xx,batching_pars_vertex:_x,batching_vertex:bx,begin_vertex:Sx,beginnormal_vertex:Mx,bsdfs:wx,iridescence_fragment:Tx,bumpmap_pars_fragment:Ex,clipping_planes_fragment:Ax,clipping_planes_pars_fragment:Rx,clipping_planes_pars_vertex:Cx,clipping_planes_vertex:Px,color_fragment:Ix,color_pars_fragment:Dx,color_pars_vertex:Lx,color_vertex:Ux,common:Fx,cube_uv_reflection_fragment:Nx,defaultnormal_vertex:Bx,displacementmap_pars_vertex:kx,displacementmap_vertex:Ox,emissivemap_fragment:zx,emissivemap_pars_fragment:Vx,colorspace_fragment:Hx,colorspace_pars_fragment:Gx,envmap_fragment:Wx,envmap_common_pars_fragment:qx,envmap_pars_fragment:Xx,envmap_pars_vertex:Yx,envmap_physical_pars_fragment:s_,envmap_vertex:$x,fog_vertex:Kx,fog_pars_vertex:Jx,fog_fragment:Zx,fog_pars_fragment:jx,gradientmap_pars_fragment:Qx,lightmap_pars_fragment:e_,lights_lambert_fragment:t_,lights_lambert_pars_fragment:n_,lights_pars_begin:i_,lights_toon_fragment:r_,lights_toon_pars_fragment:o_,lights_phong_fragment:a_,lights_phong_pars_fragment:c_,lights_physical_fragment:l_,lights_physical_pars_fragment:u_,lights_fragment_begin:h_,lights_fragment_maps:d_,lights_fragment_end:f_,logdepthbuf_fragment:p_,logdepthbuf_pars_fragment:m_,logdepthbuf_pars_vertex:g_,logdepthbuf_vertex:y_,map_fragment:v_,map_pars_fragment:x_,map_particle_fragment:__,map_particle_pars_fragment:b_,metalnessmap_fragment:S_,metalnessmap_pars_fragment:M_,morphinstance_vertex:w_,morphcolor_vertex:T_,morphnormal_vertex:E_,morphtarget_pars_vertex:A_,morphtarget_vertex:R_,normal_fragment_begin:C_,normal_fragment_maps:P_,normal_pars_fragment:I_,normal_pars_vertex:D_,normal_vertex:L_,normalmap_pars_fragment:U_,clearcoat_normal_fragment_begin:F_,clearcoat_normal_fragment_maps:N_,clearcoat_pars_fragment:B_,iridescence_pars_fragment:k_,opaque_fragment:O_,packing:z_,premultiplied_alpha_fragment:V_,project_vertex:H_,dithering_fragment:G_,dithering_pars_fragment:W_,roughnessmap_fragment:q_,roughnessmap_pars_fragment:X_,shadowmap_pars_fragment:Y_,shadowmap_pars_vertex:$_,shadowmap_vertex:K_,shadowmask_pars_fragment:J_,skinbase_vertex:Z_,skinning_pars_vertex:j_,skinning_vertex:Q_,skinnormal_vertex:eb,specularmap_fragment:tb,specularmap_pars_fragment:nb,tonemapping_fragment:ib,tonemapping_pars_fragment:sb,transmission_fragment:rb,transmission_pars_fragment:ob,uv_pars_fragment:ab,uv_pars_vertex:cb,uv_vertex:lb,worldpos_vertex:ub,background_vert:hb,background_frag:db,backgroundCube_vert:fb,backgroundCube_frag:pb,cube_vert:mb,cube_frag:gb,depth_vert:yb,depth_frag:vb,distanceRGBA_vert:xb,distanceRGBA_frag:_b,equirect_vert:bb,equirect_frag:Sb,linedashed_vert:Mb,linedashed_frag:wb,meshbasic_vert:Tb,meshbasic_frag:Eb,meshlambert_vert:Ab,meshlambert_frag:Rb,meshmatcap_vert:Cb,meshmatcap_frag:Pb,meshnormal_vert:Ib,meshnormal_frag:Db,meshphong_vert:Lb,meshphong_frag:Ub,meshphysical_vert:Fb,meshphysical_frag:Nb,meshtoon_vert:Bb,meshtoon_frag:kb,points_vert:Ob,points_frag:zb,shadow_vert:Vb,shadow_frag:Hb,sprite_vert:Gb,sprite_frag:Wb},tt={common:{diffuse:{value:new bt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Mt},alphaMap:{value:null},alphaMapTransform:{value:new Mt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Mt}},envmap:{envMap:{value:null},envMapRotation:{value:new Mt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Mt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Mt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Mt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Mt},normalScale:{value:new xt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Mt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Mt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Mt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Mt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new bt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new bt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Mt},alphaTest:{value:0},uvTransform:{value:new Mt}},sprite:{diffuse:{value:new bt(16777215)},opacity:{value:1},center:{value:new xt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Mt},alphaMap:{value:null},alphaMapTransform:{value:new Mt},alphaTest:{value:0}}},Ti={basic:{uniforms:wn([tt.common,tt.specularmap,tt.envmap,tt.aomap,tt.lightmap,tt.fog]),vertexShader:Tt.meshbasic_vert,fragmentShader:Tt.meshbasic_frag},lambert:{uniforms:wn([tt.common,tt.specularmap,tt.envmap,tt.aomap,tt.lightmap,tt.emissivemap,tt.bumpmap,tt.normalmap,tt.displacementmap,tt.fog,tt.lights,{emissive:{value:new bt(0)}}]),vertexShader:Tt.meshlambert_vert,fragmentShader:Tt.meshlambert_frag},phong:{uniforms:wn([tt.common,tt.specularmap,tt.envmap,tt.aomap,tt.lightmap,tt.emissivemap,tt.bumpmap,tt.normalmap,tt.displacementmap,tt.fog,tt.lights,{emissive:{value:new bt(0)},specular:{value:new bt(1118481)},shininess:{value:30}}]),vertexShader:Tt.meshphong_vert,fragmentShader:Tt.meshphong_frag},standard:{uniforms:wn([tt.common,tt.envmap,tt.aomap,tt.lightmap,tt.emissivemap,tt.bumpmap,tt.normalmap,tt.displacementmap,tt.roughnessmap,tt.metalnessmap,tt.fog,tt.lights,{emissive:{value:new bt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Tt.meshphysical_vert,fragmentShader:Tt.meshphysical_frag},toon:{uniforms:wn([tt.common,tt.aomap,tt.lightmap,tt.emissivemap,tt.bumpmap,tt.normalmap,tt.displacementmap,tt.gradientmap,tt.fog,tt.lights,{emissive:{value:new bt(0)}}]),vertexShader:Tt.meshtoon_vert,fragmentShader:Tt.meshtoon_frag},matcap:{uniforms:wn([tt.common,tt.bumpmap,tt.normalmap,tt.displacementmap,tt.fog,{matcap:{value:null}}]),vertexShader:Tt.meshmatcap_vert,fragmentShader:Tt.meshmatcap_frag},points:{uniforms:wn([tt.points,tt.fog]),vertexShader:Tt.points_vert,fragmentShader:Tt.points_frag},dashed:{uniforms:wn([tt.common,tt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Tt.linedashed_vert,fragmentShader:Tt.linedashed_frag},depth:{uniforms:wn([tt.common,tt.displacementmap]),vertexShader:Tt.depth_vert,fragmentShader:Tt.depth_frag},normal:{uniforms:wn([tt.common,tt.bumpmap,tt.normalmap,tt.displacementmap,{opacity:{value:1}}]),vertexShader:Tt.meshnormal_vert,fragmentShader:Tt.meshnormal_frag},sprite:{uniforms:wn([tt.sprite,tt.fog]),vertexShader:Tt.sprite_vert,fragmentShader:Tt.sprite_frag},background:{uniforms:{uvTransform:{value:new Mt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Tt.background_vert,fragmentShader:Tt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Mt}},vertexShader:Tt.backgroundCube_vert,fragmentShader:Tt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Tt.cube_vert,fragmentShader:Tt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Tt.equirect_vert,fragmentShader:Tt.equirect_frag},distanceRGBA:{uniforms:wn([tt.common,tt.displacementmap,{referencePosition:{value:new he},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Tt.distanceRGBA_vert,fragmentShader:Tt.distanceRGBA_frag},shadow:{uniforms:wn([tt.lights,tt.fog,{color:{value:new bt(0)},opacity:{value:1}}]),vertexShader:Tt.shadow_vert,fragmentShader:Tt.shadow_frag}};Ti.physical={uniforms:wn([Ti.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Mt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Mt},clearcoatNormalScale:{value:new xt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Mt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Mt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Mt},sheen:{value:0},sheenColor:{value:new bt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Mt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Mt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Mt},transmissionSamplerSize:{value:new xt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Mt},attenuationDistance:{value:0},attenuationColor:{value:new bt(0)},specularColor:{value:new bt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Mt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Mt},anisotropyVector:{value:new xt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Mt}}]),vertexShader:Tt.meshphysical_vert,fragmentShader:Tt.meshphysical_frag};var Vl={r:0,b:0,g:0},Zs=new hi,qb=new Ut;function Xb(n,e,t,i,s,r,o){let a=new bt(0),l=r===!0?0:1,c,u,d=null,h=0,p=null;function y(T){let b=T.isScene===!0?T.background:null;return b&&b.isTexture&&(b=(T.backgroundBlurriness>0?t:e).get(b)),b}function g(T){let b=!1,A=y(T);A===null?f(a,l):A&&A.isColor&&(f(A,1),b=!0);let C=n.xr.getEnvironmentBlendMode();C==="additive"?i.buffers.color.setClear(0,0,0,1,o):C==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||b)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(T,b){let A=y(b);A&&(A.isCubeTexture||A.mapping===oa)?(u===void 0&&(u=new Jt(new Mi(1,1,1),new en({name:"BackgroundCubeMaterial",uniforms:Js(Ti.backgroundCube.uniforms),vertexShader:Ti.backgroundCube.vertexShader,fragmentShader:Ti.backgroundCube.fragmentShader,side:Dn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(C,D,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),Zs.copy(b.backgroundRotation),Zs.x*=-1,Zs.y*=-1,Zs.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(Zs.y*=-1,Zs.z*=-1),u.material.uniforms.envMap.value=A,u.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(qb.makeRotationFromEuler(Zs)),u.material.toneMapped=Nt.getTransfer(A.colorSpace)!==zt,(d!==A||h!==A.version||p!==n.toneMapping)&&(u.material.needsUpdate=!0,d=A,h=A.version,p=n.toneMapping),u.layers.enableAll(),T.unshift(u,u.geometry,u.material,0,0,null)):A&&A.isTexture&&(c===void 0&&(c=new Jt(new di(2,2),new en({name:"BackgroundMaterial",uniforms:Js(Ti.background.uniforms),vertexShader:Ti.background.vertexShader,fragmentShader:Ti.background.fragmentShader,side:Xi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=A,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.toneMapped=Nt.getTransfer(A.colorSpace)!==zt,A.matrixAutoUpdate===!0&&A.updateMatrix(),c.material.uniforms.uvTransform.value.copy(A.matrix),(d!==A||h!==A.version||p!==n.toneMapping)&&(c.material.needsUpdate=!0,d=A,h=A.version,p=n.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null))}function f(T,b){T.getRGB(Vl,ad(n)),i.buffers.color.setClear(Vl.r,Vl.g,Vl.b,b,o)}function _(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(T,b=1){a.set(T),l=b,f(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(T){l=T,f(a,l)},render:g,addToRenderList:m,dispose:_}}function Yb(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=h(null),r=s,o=!1;function a(S,L,G,U,N){let z=!1,F=d(U,G,L);r!==F&&(r=F,c(r.object)),z=p(S,U,G,N),z&&y(S,U,G,N),N!==null&&e.update(N,n.ELEMENT_ARRAY_BUFFER),(z||o)&&(o=!1,b(S,L,G,U),N!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(N).buffer))}function l(){return n.createVertexArray()}function c(S){return n.bindVertexArray(S)}function u(S){return n.deleteVertexArray(S)}function d(S,L,G){let U=G.wireframe===!0,N=i[S.id];N===void 0&&(N={},i[S.id]=N);let z=N[L.id];z===void 0&&(z={},N[L.id]=z);let F=z[U];return F===void 0&&(F=h(l()),z[U]=F),F}function h(S){let L=[],G=[],U=[];for(let N=0;N<t;N++)L[N]=0,G[N]=0,U[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:G,attributeDivisors:U,object:S,attributes:{},index:null}}function p(S,L,G,U){let N=r.attributes,z=L.attributes,F=0,Y=G.getAttributes();for(let k in Y)if(Y[k].location>=0){let Q=N[k],Me=z[k];if(Me===void 0&&(k==="instanceMatrix"&&S.instanceMatrix&&(Me=S.instanceMatrix),k==="instanceColor"&&S.instanceColor&&(Me=S.instanceColor)),Q===void 0||Q.attribute!==Me||Me&&Q.data!==Me.data)return!0;F++}return r.attributesNum!==F||r.index!==U}function y(S,L,G,U){let N={},z=L.attributes,F=0,Y=G.getAttributes();for(let k in Y)if(Y[k].location>=0){let Q=z[k];Q===void 0&&(k==="instanceMatrix"&&S.instanceMatrix&&(Q=S.instanceMatrix),k==="instanceColor"&&S.instanceColor&&(Q=S.instanceColor));let Me={};Me.attribute=Q,Q&&Q.data&&(Me.data=Q.data),N[k]=Me,F++}r.attributes=N,r.attributesNum=F,r.index=U}function g(){let S=r.newAttributes;for(let L=0,G=S.length;L<G;L++)S[L]=0}function m(S){f(S,0)}function f(S,L){let G=r.newAttributes,U=r.enabledAttributes,N=r.attributeDivisors;G[S]=1,U[S]===0&&(n.enableVertexAttribArray(S),U[S]=1),N[S]!==L&&(n.vertexAttribDivisor(S,L),N[S]=L)}function _(){let S=r.newAttributes,L=r.enabledAttributes;for(let G=0,U=L.length;G<U;G++)L[G]!==S[G]&&(n.disableVertexAttribArray(G),L[G]=0)}function T(S,L,G,U,N,z,F){F===!0?n.vertexAttribIPointer(S,L,G,N,z):n.vertexAttribPointer(S,L,G,U,N,z)}function b(S,L,G,U){g();let N=U.attributes,z=G.getAttributes(),F=L.defaultAttributeValues;for(let Y in z){let k=z[Y];if(k.location>=0){let q=N[Y];if(q===void 0&&(Y==="instanceMatrix"&&S.instanceMatrix&&(q=S.instanceMatrix),Y==="instanceColor"&&S.instanceColor&&(q=S.instanceColor)),q!==void 0){let Q=q.normalized,Me=q.itemSize,we=e.get(q);if(we===void 0)continue;let Ce=we.buffer,ye=we.type,Te=we.bytesPerElement,ee=ye===n.INT||ye===n.UNSIGNED_INT||q.gpuType===al;if(q.isInterleavedBufferAttribute){let K=q.data,ve=K.stride,Pe=q.offset;if(K.isInstancedInterleavedBuffer){for(let W=0;W<k.locationSize;W++)f(k.location+W,K.meshPerAttribute);S.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let W=0;W<k.locationSize;W++)m(k.location+W);n.bindBuffer(n.ARRAY_BUFFER,Ce);for(let W=0;W<k.locationSize;W++)T(k.location+W,Me/k.locationSize,ye,Q,ve*Te,(Pe+Me/k.locationSize*W)*Te,ee)}else{if(q.isInstancedBufferAttribute){for(let K=0;K<k.locationSize;K++)f(k.location+K,q.meshPerAttribute);S.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let K=0;K<k.locationSize;K++)m(k.location+K);n.bindBuffer(n.ARRAY_BUFFER,Ce);for(let K=0;K<k.locationSize;K++)T(k.location+K,Me/k.locationSize,ye,Q,Me*Te,Me/k.locationSize*K*Te,ee)}}else if(F!==void 0){let Q=F[Y];if(Q!==void 0)switch(Q.length){case 2:n.vertexAttrib2fv(k.location,Q);break;case 3:n.vertexAttrib3fv(k.location,Q);break;case 4:n.vertexAttrib4fv(k.location,Q);break;default:n.vertexAttrib1fv(k.location,Q)}}}}_()}function A(){P();for(let S in i){let L=i[S];for(let G in L){let U=L[G];for(let N in U)u(U[N].object),delete U[N];delete L[G]}delete i[S]}}function C(S){if(i[S.id]===void 0)return;let L=i[S.id];for(let G in L){let U=L[G];for(let N in U)u(U[N].object),delete U[N];delete L[G]}delete i[S.id]}function D(S){for(let L in i){let G=i[L];if(G[S.id]===void 0)continue;let U=G[S.id];for(let N in U)u(U[N].object),delete U[N];delete G[S.id]}}function P(){v(),o=!0,r!==s&&(r=s,c(r.object))}function v(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:v,dispose:A,releaseStatesOfGeometry:C,releaseStatesOfProgram:D,initAttributes:g,enableAttribute:m,disableUnusedAttributes:_}}function $b(n,e,t){let i;function s(c){i=c}function r(c,u){n.drawArrays(i,c,u),t.update(u,i,1)}function o(c,u,d){d!==0&&(n.drawArraysInstanced(i,c,u,d),t.update(u,i,d))}function a(c,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,u,0,d);let p=0;for(let y=0;y<d;y++)p+=u[y];t.update(p,i,1)}function l(c,u,d,h){if(d===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let y=0;y<c.length;y++)o(c[y],u[y],h[y]);else{p.multiDrawArraysInstancedWEBGL(i,c,0,u,0,h,0,d);let y=0;for(let g=0;g<d;g++)y+=u[g]*h[g];t.update(y,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Kb(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let D=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(D.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(D){return!(D!==Wn&&i.convert(D)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(D){let P=D===Xr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(D!==fi&&i.convert(D)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&D!==pi&&!P)}function l(D){if(D==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";D="mediump"}return D==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let d=t.logarithmicDepthBuffer===!0,h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),f=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),T=n.getParameter(n.MAX_VARYING_VECTORS),b=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),A=y>0,C=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:p,maxVertexTextures:y,maxTextureSize:g,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:_,maxVaryings:T,maxFragmentUniforms:b,vertexTextures:A,maxSamples:C}}function Jb(n){let e=this,t=null,i=0,s=!1,r=!1,o=new _i,a=new Mt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let p=d.length!==0||h||i!==0||s;return s=h,i=d.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){t=u(d,h,0)},this.setState=function(d,h,p){let y=d.clippingPlanes,g=d.clipIntersection,m=d.clipShadows,f=n.get(d);if(!s||y===null||y.length===0||r&&!m)r?u(null):c();else{let _=r?0:i,T=_*4,b=f.clippingState||null;l.value=b,b=u(y,h,T,p);for(let A=0;A!==T;++A)b[A]=t[A];f.clippingState=b,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(d,h,p,y){let g=d!==null?d.length:0,m=null;if(g!==0){if(m=l.value,y!==!0||m===null){let f=p+g*4,_=h.matrixWorldInverse;a.getNormalMatrix(_),(m===null||m.length<f)&&(m=new Float32Array(f));for(let T=0,b=p;T!==g;++T,b+=4)o.copy(d[T]).applyMatrix4(_,a),o.normal.toArray(m,b),m[b+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,m}}function Zb(n){let e=new WeakMap;function t(o,a){return a===sl?o.mapping=$s:a===rl&&(o.mapping=Ks),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===sl||a===rl)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Nc(l.height);return c.fromEquirectangularTexture(n,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var Jr=4,Pm=[.125,.215,.35,.446,.526,.582],er=20,hd=new Zi,Im=new bt,dd=null,fd=0,pd=0,md=!1,Qs=(1+Math.sqrt(5))/2,Kr=1/Qs,Dm=[new he(-Qs,Kr,0),new he(Qs,Kr,0),new he(-Kr,0,Qs),new he(Kr,0,Qs),new he(0,Qs,-Kr),new he(0,Qs,Kr),new he(-1,1,-1),new he(1,1,-1),new he(-1,1,1),new he(1,1,1)],jb=new he,Wl=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100,r={}){let{size:o=256,position:a=jb}=r;dd=this._renderer.getRenderTarget(),fd=this._renderer.getActiveCubeFace(),pd=this._renderer.getActiveMipmapLevel(),md=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,s,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Fm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Um(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(dd,fd,pd),this._renderer.xr.enabled=md,e.scissorTest=!1,Hl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===$s||e.mapping===Ks?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),dd=this._renderer.getRenderTarget(),fd=this._renderer.getActiveCubeFace(),pd=this._renderer.getActiveMipmapLevel(),md=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Vn,minFilter:Vn,generateMipmaps:!1,type:Xr,format:Wn,colorSpace:Vs,depthBuffer:!1},s=Lm(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Lm(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Qb(r)),this._blurMaterial=eS(r,e,t)}return s}_compileMaterial(e){let t=new Jt(this._lodPlanes[0],e);this._renderer.compile(t,hd)}_sceneToCubeUV(e,t,i,s,r){let l=new Sn(90,1,t,i),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],d=this._renderer,h=d.autoClear,p=d.toneMapping;d.getClearColor(Im),d.toneMapping=es,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(s),d.clearDepth(),d.setRenderTarget(null));let g=new Hs({name:"PMREM.Background",side:Dn,depthWrite:!1,depthTest:!1}),m=new Jt(new Mi,g),f=!1,_=e.background;_?_.isColor&&(g.color.copy(_),e.background=null,f=!0):(g.color.copy(Im),f=!0);for(let T=0;T<6;T++){let b=T%3;b===0?(l.up.set(0,c[T],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+u[T],r.y,r.z)):b===1?(l.up.set(0,0,c[T]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+u[T],r.z)):(l.up.set(0,c[T],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+u[T]));let A=this._cubeSize;Hl(s,b*A,T>2?A:0,A,A),d.setRenderTarget(s),f&&d.render(m,l),d.render(e,l)}m.geometry.dispose(),m.material.dispose(),d.toneMapping=p,d.autoClear=h,e.background=_}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===$s||e.mapping===Ks;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Fm()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Um());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Jt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;Hl(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(o,hd)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Dm[(s-r-1)%Dm.length];this._blur(e,r-1,r,o,a)}t.autoClear=i}_blur(e,t,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,s,"latitudinal",r),this._halfBlur(o,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,d=new Jt(this._lodPlanes[s],c),h=c.uniforms,p=this._sizeLods[i]-1,y=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*er-1),g=r/y,m=isFinite(r)?1+Math.floor(u*g):er;m>er&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${er}`);let f=[],_=0;for(let D=0;D<er;++D){let P=D/g,v=Math.exp(-P*P/2);f.push(v),D===0?_+=v:D<m&&(_+=2*v)}for(let D=0;D<f.length;D++)f[D]=f[D]/_;h.envMap.value=e.texture,h.samples.value=m,h.weights.value=f,h.latitudinal.value=o==="latitudinal",a&&(h.poleAxis.value=a);let{_lodMax:T}=this;h.dTheta.value=y,h.mipInt.value=T-i;let b=this._sizeLods[s],A=3*b*(s>T-Jr?s-T+Jr:0),C=4*(this._cubeSize-b);Hl(t,A,C,3*b,2*b),l.setRenderTarget(t),l.render(d,hd)}};function Qb(n){let e=[],t=[],i=[],s=n,r=n-Jr+1+Pm.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>n-Jr?l=Pm[o-n+Jr-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),u=-c,d=1+c,h=[u,u,d,u,d,d,u,u,d,d,u,d],p=6,y=6,g=3,m=2,f=1,_=new Float32Array(g*y*p),T=new Float32Array(m*y*p),b=new Float32Array(f*y*p);for(let C=0;C<p;C++){let D=C%3*2/3-1,P=C>2?0:-1,v=[D,P,0,D+2/3,P,0,D+2/3,P+1,0,D,P,0,D+2/3,P+1,0,D,P+1,0];_.set(v,g*y*C),T.set(h,m*y*C);let S=[C,C,C,C,C,C];b.set(S,f*y*C)}let A=new mn;A.setAttribute("position",new Kt(_,g)),A.setAttribute("uv",new Kt(T,m)),A.setAttribute("faceIndex",new Kt(b,f)),e.push(A),s>Jr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Lm(n,e,t){let i=new Fn(n,e,t);return i.texture.mapping=oa,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Hl(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function eS(n,e,t){let i=new Float32Array(er),s=new he(0,1,0);return new en({name:"SphericalGaussianBlur",defines:{n:er,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Td(),fragmentShader:`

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
		`,blending:ji,depthTest:!1,depthWrite:!1})}function Um(){return new en({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Td(),fragmentShader:`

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
		`,blending:ji,depthTest:!1,depthWrite:!1})}function Fm(){return new en({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Td(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ji,depthTest:!1,depthWrite:!1})}function Td(){return`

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
	`}function tS(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===sl||l===rl,u=l===$s||l===Ks;if(c||u){let d=e.get(a),h=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==h)return t===null&&(t=new Wl(n)),d=c?t.fromEquirectangular(a,d):t.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),d.texture;if(d!==void 0)return d.texture;{let p=a.image;return c&&p&&p.height>0||u&&p&&s(p)?(t===null&&(t=new Wl(n)),d=c?t.fromEquirectangular(a):t.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),a.addEventListener("dispose",r),d.texture):null}}}return a}function s(a){let l=0,c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function nS(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Fr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function iS(n,e,t,i){let s={},r=new WeakMap;function o(d){let h=d.target;h.index!==null&&e.remove(h.index);for(let y in h.attributes)e.remove(h.attributes[y]);h.removeEventListener("dispose",o),delete s[h.id];let p=r.get(h);p&&(e.remove(p),r.delete(h)),i.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function a(d,h){return s[h.id]===!0||(h.addEventListener("dispose",o),s[h.id]=!0,t.memory.geometries++),h}function l(d){let h=d.attributes;for(let p in h)e.update(h[p],n.ARRAY_BUFFER)}function c(d){let h=[],p=d.index,y=d.attributes.position,g=0;if(p!==null){let _=p.array;g=p.version;for(let T=0,b=_.length;T<b;T+=3){let A=_[T+0],C=_[T+1],D=_[T+2];h.push(A,C,C,D,D,A)}}else if(y!==void 0){let _=y.array;g=y.version;for(let T=0,b=_.length/3-1;T<b;T+=3){let A=T+0,C=T+1,D=T+2;h.push(A,C,C,D,D,A)}}else return;let m=new(od(h)?Xo:qo)(h,1);m.version=g;let f=r.get(d);f&&e.remove(f),r.set(d,m)}function u(d){let h=r.get(d);if(h){let p=d.index;p!==null&&h.version<p.version&&c(d)}else c(d);return r.get(d)}return{get:a,update:l,getWireframeAttribute:u}}function sS(n,e,t){let i;function s(h){i=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function l(h,p){n.drawElements(i,p,r,h*o),t.update(p,i,1)}function c(h,p,y){y!==0&&(n.drawElementsInstanced(i,p,r,h*o,y),t.update(p,i,y))}function u(h,p,y){if(y===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,r,h,0,y);let m=0;for(let f=0;f<y;f++)m+=p[f];t.update(m,i,1)}function d(h,p,y,g){if(y===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<h.length;f++)c(h[f]/o,p[f],g[f]);else{m.multiDrawElementsInstancedWEBGL(i,p,0,r,h,0,g,0,y);let f=0;for(let _=0;_<y;_++)f+=p[_]*g[_];t.update(f,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function rS(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function oS(n,e,t){let i=new WeakMap,s=new qt;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=u!==void 0?u.length:0,h=i.get(a);if(h===void 0||h.count!==d){let v=function(){D.dispose(),i.delete(a),a.removeEventListener("dispose",v)};h!==void 0&&h.texture.dispose();let p=a.morphAttributes.position!==void 0,y=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],T=0;p===!0&&(T=1),y===!0&&(T=2),g===!0&&(T=3);let b=a.attributes.position.count*T,A=1;b>e.maxTextureSize&&(A=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let C=new Float32Array(b*A*4*d),D=new Go(C,b,A,d);D.type=pi,D.needsUpdate=!0;let P=T*4;for(let S=0;S<d;S++){let L=m[S],G=f[S],U=_[S],N=b*A*4*S;for(let z=0;z<L.count;z++){let F=z*P;p===!0&&(s.fromBufferAttribute(L,z),C[N+F+0]=s.x,C[N+F+1]=s.y,C[N+F+2]=s.z,C[N+F+3]=0),y===!0&&(s.fromBufferAttribute(G,z),C[N+F+4]=s.x,C[N+F+5]=s.y,C[N+F+6]=s.z,C[N+F+7]=0),g===!0&&(s.fromBufferAttribute(U,z),C[N+F+8]=s.x,C[N+F+9]=s.y,C[N+F+10]=s.z,C[N+F+11]=U.itemSize===4?s.w:1)}}h={count:d,texture:D,size:new xt(b,A)},i.set(a,h),a.addEventListener("dispose",v)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let p=0;for(let g=0;g<c.length;g++)p+=c[g];let y=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",y),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:r}}function aS(n,e,t,i){let s=new WeakMap;function r(l){let c=i.render.frame,u=l.geometry,d=e.get(l,u);if(s.get(d)!==c&&(e.update(d),s.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let h=l.skeleton;s.get(h)!==c&&(h.update(),s.set(h,c))}return d}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var eg=new In,Nm=new Ji(1,1),tg=new Go,ng=new Uc,ig=new Yo,Bm=[],km=[],Om=new Float32Array(16),zm=new Float32Array(9),Vm=new Float32Array(4);function jr(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Bm[s];if(r===void 0&&(r=new Float32Array(s),Bm[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function dn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function fn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Xl(n,e){let t=km[e];t===void 0&&(t=new Int32Array(e),km[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function cS(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function lS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(dn(t,e))return;n.uniform2fv(this.addr,e),fn(t,e)}}function uS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(dn(t,e))return;n.uniform3fv(this.addr,e),fn(t,e)}}function hS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(dn(t,e))return;n.uniform4fv(this.addr,e),fn(t,e)}}function dS(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(dn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),fn(t,e)}else{if(dn(t,i))return;Vm.set(i),n.uniformMatrix2fv(this.addr,!1,Vm),fn(t,i)}}function fS(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(dn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),fn(t,e)}else{if(dn(t,i))return;zm.set(i),n.uniformMatrix3fv(this.addr,!1,zm),fn(t,i)}}function pS(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(dn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),fn(t,e)}else{if(dn(t,i))return;Om.set(i),n.uniformMatrix4fv(this.addr,!1,Om),fn(t,i)}}function mS(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function gS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(dn(t,e))return;n.uniform2iv(this.addr,e),fn(t,e)}}function yS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(dn(t,e))return;n.uniform3iv(this.addr,e),fn(t,e)}}function vS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(dn(t,e))return;n.uniform4iv(this.addr,e),fn(t,e)}}function xS(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function _S(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(dn(t,e))return;n.uniform2uiv(this.addr,e),fn(t,e)}}function bS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(dn(t,e))return;n.uniform3uiv(this.addr,e),fn(t,e)}}function SS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(dn(t,e))return;n.uniform4uiv(this.addr,e),fn(t,e)}}function MS(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Nm.compareFunction=id,r=Nm):r=eg,t.setTexture2D(e||r,s)}function wS(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||ng,s)}function TS(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||ig,s)}function ES(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||tg,s)}function AS(n){switch(n){case 5126:return cS;case 35664:return lS;case 35665:return uS;case 35666:return hS;case 35674:return dS;case 35675:return fS;case 35676:return pS;case 5124:case 35670:return mS;case 35667:case 35671:return gS;case 35668:case 35672:return yS;case 35669:case 35673:return vS;case 5125:return xS;case 36294:return _S;case 36295:return bS;case 36296:return SS;case 35678:case 36198:case 36298:case 36306:case 35682:return MS;case 35679:case 36299:case 36307:return wS;case 35680:case 36300:case 36308:case 36293:return TS;case 36289:case 36303:case 36311:case 36292:return ES}}function RS(n,e){n.uniform1fv(this.addr,e)}function CS(n,e){let t=jr(e,this.size,2);n.uniform2fv(this.addr,t)}function PS(n,e){let t=jr(e,this.size,3);n.uniform3fv(this.addr,t)}function IS(n,e){let t=jr(e,this.size,4);n.uniform4fv(this.addr,t)}function DS(n,e){let t=jr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function LS(n,e){let t=jr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function US(n,e){let t=jr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function FS(n,e){n.uniform1iv(this.addr,e)}function NS(n,e){n.uniform2iv(this.addr,e)}function BS(n,e){n.uniform3iv(this.addr,e)}function kS(n,e){n.uniform4iv(this.addr,e)}function OS(n,e){n.uniform1uiv(this.addr,e)}function zS(n,e){n.uniform2uiv(this.addr,e)}function VS(n,e){n.uniform3uiv(this.addr,e)}function HS(n,e){n.uniform4uiv(this.addr,e)}function GS(n,e,t){let i=this.cache,s=e.length,r=Xl(t,s);dn(i,r)||(n.uniform1iv(this.addr,r),fn(i,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||eg,r[o])}function WS(n,e,t){let i=this.cache,s=e.length,r=Xl(t,s);dn(i,r)||(n.uniform1iv(this.addr,r),fn(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||ng,r[o])}function qS(n,e,t){let i=this.cache,s=e.length,r=Xl(t,s);dn(i,r)||(n.uniform1iv(this.addr,r),fn(i,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||ig,r[o])}function XS(n,e,t){let i=this.cache,s=e.length,r=Xl(t,s);dn(i,r)||(n.uniform1iv(this.addr,r),fn(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||tg,r[o])}function YS(n){switch(n){case 5126:return RS;case 35664:return CS;case 35665:return PS;case 35666:return IS;case 35674:return DS;case 35675:return LS;case 35676:return US;case 5124:case 35670:return FS;case 35667:case 35671:return NS;case 35668:case 35672:return BS;case 35669:case 35673:return kS;case 5125:return OS;case 36294:return zS;case 36295:return VS;case 36296:return HS;case 35678:case 36198:case 36298:case 36306:case 35682:return GS;case 35679:case 36299:case 36307:return WS;case 35680:case 36300:case 36308:case 36293:return qS;case 36289:case 36303:case 36311:case 36292:return XS}}var yd=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=AS(t.type)}},vd=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=YS(t.type)}},xd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},gd=/(\w+)(\])?(\[|\.)?/g;function Hm(n,e){n.seq.push(e),n.map[e.id]=e}function $S(n,e,t){let i=n.name,s=i.length;for(gd.lastIndex=0;;){let r=gd.exec(i),o=gd.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Hm(t,c===void 0?new yd(a,n,e):new vd(a,n,e));break}else{let d=t.map[a];d===void 0&&(d=new xd(a),Hm(t,d)),t=d}}}var Zr=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);$S(r,o,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function Gm(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var KS=37297,JS=0;function ZS(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var Wm=new Mt;function jS(n){Nt._getMatrix(Wm,Nt.workingColorSpace,n);let e=`mat3( ${Wm.elements.map(t=>t.toFixed(4))} )`;switch(Nt.getTransfer(n)){case zo:return[e,"LinearTransferOETF"];case zt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function qm(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+ZS(n.getShaderSource(e),a)}else return r}function QS(n,e){let t=jS(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function eM(n,e){let t;switch(e){case rm:t="Linear";break;case om:t="Reinhard";break;case am:t="Cineon";break;case cm:t="ACESFilmic";break;case um:t="AgX";break;case hm:t="Neutral";break;case lm:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Gl=new he;function tM(){Nt.getLuminanceCoefficients(Gl);let n=Gl.x.toFixed(4),e=Gl.y.toFixed(4),t=Gl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function nM(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(da).join(`
`)}function iM(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function sM(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function da(n){return n!==""}function Xm(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Ym(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var rM=/^[ \t]*#include +<([\w\d./]+)>/gm;function _d(n){return n.replace(rM,aM)}var oM=new Map;function aM(n,e){let t=Tt[e];if(t===void 0){let i=oM.get(e);if(i!==void 0)t=Tt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return _d(t)}var cM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function $m(n){return n.replace(cM,lM)}function lM(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Km(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function uM(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Gh?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===kp?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===wi&&(e="SHADOWMAP_TYPE_VSM"),e}function hM(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case $s:case Ks:e="ENVMAP_TYPE_CUBE";break;case oa:e="ENVMAP_TYPE_CUBE_UV";break}return e}function dM(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Ks:e="ENVMAP_MODE_REFRACTION";break}return e}function fM(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Xh:e="ENVMAP_BLENDING_MULTIPLY";break;case im:e="ENVMAP_BLENDING_MIX";break;case sm:e="ENVMAP_BLENDING_ADD";break}return e}function pM(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function mM(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=uM(t),c=hM(t),u=dM(t),d=fM(t),h=pM(t),p=nM(t),y=iM(r),g=s.createProgram(),m,f,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y].filter(da).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y].filter(da).join(`
`),f.length>0&&(f+=`
`)):(m=[Km(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(da).join(`
`),f=[Km(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==es?"#define TONE_MAPPING":"",t.toneMapping!==es?Tt.tonemapping_pars_fragment:"",t.toneMapping!==es?eM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Tt.colorspace_pars_fragment,QS("linearToOutputTexel",t.outputColorSpace),tM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(da).join(`
`)),o=_d(o),o=Xm(o,t),o=Ym(o,t),a=_d(a),a=Xm(a,t),a=Ym(a,t),o=$m(o),a=$m(a),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",t.glslVersion===rd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===rd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let T=_+m+o,b=_+f+a,A=Gm(s,s.VERTEX_SHADER,T),C=Gm(s,s.FRAGMENT_SHADER,b);s.attachShader(g,A),s.attachShader(g,C),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function D(L){if(n.debug.checkShaderErrors){let G=s.getProgramInfoLog(g)||"",U=s.getShaderInfoLog(A)||"",N=s.getShaderInfoLog(C)||"",z=G.trim(),F=U.trim(),Y=N.trim(),k=!0,q=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(k=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,A,C);else{let Q=qm(s,A,"vertex"),Me=qm(s,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+z+`
`+Q+`
`+Me)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):(F===""||Y==="")&&(q=!1);q&&(L.diagnostics={runnable:k,programLog:z,vertexShader:{log:F,prefix:m},fragmentShader:{log:Y,prefix:f}})}s.deleteShader(A),s.deleteShader(C),P=new Zr(s,g),v=sM(s,g)}let P;this.getUniforms=function(){return P===void 0&&D(this),P};let v;this.getAttributes=function(){return v===void 0&&D(this),v};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(g,KS)),S},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=JS++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=A,this.fragmentShader=C,this}var gM=0,bd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Sd(e),t.set(e,i)),i}},Sd=class{constructor(e){this.id=gM++,this.code=e,this.usedTimes=0}};function yM(n,e,t,i,s,r,o){let a=new Wo,l=new bd,c=new Set,u=[],d=s.logarithmicDepthBuffer,h=s.vertexTextures,p=s.precision,y={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(v){return c.add(v),v===0?"uv":`uv${v}`}function m(v,S,L,G,U){let N=G.fog,z=U.geometry,F=v.isMeshStandardMaterial?G.environment:null,Y=(v.isMeshStandardMaterial?t:e).get(v.envMap||F),k=Y&&Y.mapping===oa?Y.image.height:null,q=y[v.type];v.precision!==null&&(p=s.getMaxPrecision(v.precision),p!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",p,"instead."));let Q=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,Me=Q!==void 0?Q.length:0,we=0;z.morphAttributes.position!==void 0&&(we=1),z.morphAttributes.normal!==void 0&&(we=2),z.morphAttributes.color!==void 0&&(we=3);let Ce,ye,Te,ee;if(q){let ht=Ti[q];Ce=ht.vertexShader,ye=ht.fragmentShader}else Ce=v.vertexShader,ye=v.fragmentShader,l.update(v),Te=l.getVertexShaderID(v),ee=l.getFragmentShaderID(v);let K=n.getRenderTarget(),ve=n.state.buffers.depth.getReversed(),Pe=U.isInstancedMesh===!0,W=U.isBatchedMesh===!0,ie=!!v.map,me=!!v.matcap,x=!!Y,te=!!v.aoMap,Se=!!v.lightMap,V=!!v.bumpMap,J=!!v.normalMap,ce=!!v.displacementMap,le=!!v.emissiveMap,Oe=!!v.metalnessMap,Le=!!v.roughnessMap,Fe=v.anisotropy>0,B=v.clearcoat>0,M=v.dispersion>0,j=v.iridescence>0,H=v.sheen>0,re=v.transmission>0,se=Fe&&!!v.anisotropyMap,I=B&&!!v.clearcoatMap,X=B&&!!v.clearcoatNormalMap,ne=B&&!!v.clearcoatRoughnessMap,fe=j&&!!v.iridescenceMap,ue=j&&!!v.iridescenceThicknessMap,xe=H&&!!v.sheenColorMap,Ae=H&&!!v.sheenRoughnessMap,De=!!v.specularMap,Ue=!!v.specularColorMap,ot=!!v.specularIntensityMap,$=re&&!!v.transmissionMap,Ne=re&&!!v.thicknessMap,Be=!!v.gradientMap,Ye=!!v.alphaMap,Ee=v.alphaTest>0,_e=!!v.alphaHash,We=!!v.extensions,je=es;v.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(je=n.toneMapping);let ut={shaderID:q,shaderType:v.type,shaderName:v.name,vertexShader:Ce,fragmentShader:ye,defines:v.defines,customVertexShaderID:Te,customFragmentShaderID:ee,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:p,batching:W,batchingColor:W&&U._colorsTexture!==null,instancing:Pe,instancingColor:Pe&&U.instanceColor!==null,instancingMorph:Pe&&U.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:K===null?n.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:Vs,alphaToCoverage:!!v.alphaToCoverage,map:ie,matcap:me,envMap:x,envMapMode:x&&Y.mapping,envMapCubeUVHeight:k,aoMap:te,lightMap:Se,bumpMap:V,normalMap:J,displacementMap:h&&ce,emissiveMap:le,normalMapObjectSpace:J&&v.normalMapType===gm,normalMapTangentSpace:J&&v.normalMapType===nd,metalnessMap:Oe,roughnessMap:Le,anisotropy:Fe,anisotropyMap:se,clearcoat:B,clearcoatMap:I,clearcoatNormalMap:X,clearcoatRoughnessMap:ne,dispersion:M,iridescence:j,iridescenceMap:fe,iridescenceThicknessMap:ue,sheen:H,sheenColorMap:xe,sheenRoughnessMap:Ae,specularMap:De,specularColorMap:Ue,specularIntensityMap:ot,transmission:re,transmissionMap:$,thicknessMap:Ne,gradientMap:Be,opaque:v.transparent===!1&&v.blending===Os&&v.alphaToCoverage===!1,alphaMap:Ye,alphaTest:Ee,alphaHash:_e,combine:v.combine,mapUv:ie&&g(v.map.channel),aoMapUv:te&&g(v.aoMap.channel),lightMapUv:Se&&g(v.lightMap.channel),bumpMapUv:V&&g(v.bumpMap.channel),normalMapUv:J&&g(v.normalMap.channel),displacementMapUv:ce&&g(v.displacementMap.channel),emissiveMapUv:le&&g(v.emissiveMap.channel),metalnessMapUv:Oe&&g(v.metalnessMap.channel),roughnessMapUv:Le&&g(v.roughnessMap.channel),anisotropyMapUv:se&&g(v.anisotropyMap.channel),clearcoatMapUv:I&&g(v.clearcoatMap.channel),clearcoatNormalMapUv:X&&g(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ne&&g(v.clearcoatRoughnessMap.channel),iridescenceMapUv:fe&&g(v.iridescenceMap.channel),iridescenceThicknessMapUv:ue&&g(v.iridescenceThicknessMap.channel),sheenColorMapUv:xe&&g(v.sheenColorMap.channel),sheenRoughnessMapUv:Ae&&g(v.sheenRoughnessMap.channel),specularMapUv:De&&g(v.specularMap.channel),specularColorMapUv:Ue&&g(v.specularColorMap.channel),specularIntensityMapUv:ot&&g(v.specularIntensityMap.channel),transmissionMapUv:$&&g(v.transmissionMap.channel),thicknessMapUv:Ne&&g(v.thicknessMap.channel),alphaMapUv:Ye&&g(v.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(J||Fe),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!z.attributes.uv&&(ie||Ye),fog:!!N,useFog:v.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:v.flatShading===!0&&v.wireframe===!1,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ve,skinning:U.isSkinnedMesh===!0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:Me,morphTextureStride:we,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:v.dithering,shadowMapEnabled:n.shadowMap.enabled&&L.length>0,shadowMapType:n.shadowMap.type,toneMapping:je,decodeVideoTexture:ie&&v.map.isVideoTexture===!0&&Nt.getTransfer(v.map.colorSpace)===zt,decodeVideoTextureEmissive:le&&v.emissiveMap.isVideoTexture===!0&&Nt.getTransfer(v.emissiveMap.colorSpace)===zt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Gn,flipSided:v.side===Dn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:We&&v.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(We&&v.extensions.multiDraw===!0||W)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return ut.vertexUv1s=c.has(1),ut.vertexUv2s=c.has(2),ut.vertexUv3s=c.has(3),c.clear(),ut}function f(v){let S=[];if(v.shaderID?S.push(v.shaderID):(S.push(v.customVertexShaderID),S.push(v.customFragmentShaderID)),v.defines!==void 0)for(let L in v.defines)S.push(L),S.push(v.defines[L]);return v.isRawShaderMaterial===!1&&(_(S,v),T(S,v),S.push(n.outputColorSpace)),S.push(v.customProgramCacheKey),S.join()}function _(v,S){v.push(S.precision),v.push(S.outputColorSpace),v.push(S.envMapMode),v.push(S.envMapCubeUVHeight),v.push(S.mapUv),v.push(S.alphaMapUv),v.push(S.lightMapUv),v.push(S.aoMapUv),v.push(S.bumpMapUv),v.push(S.normalMapUv),v.push(S.displacementMapUv),v.push(S.emissiveMapUv),v.push(S.metalnessMapUv),v.push(S.roughnessMapUv),v.push(S.anisotropyMapUv),v.push(S.clearcoatMapUv),v.push(S.clearcoatNormalMapUv),v.push(S.clearcoatRoughnessMapUv),v.push(S.iridescenceMapUv),v.push(S.iridescenceThicknessMapUv),v.push(S.sheenColorMapUv),v.push(S.sheenRoughnessMapUv),v.push(S.specularMapUv),v.push(S.specularColorMapUv),v.push(S.specularIntensityMapUv),v.push(S.transmissionMapUv),v.push(S.thicknessMapUv),v.push(S.combine),v.push(S.fogExp2),v.push(S.sizeAttenuation),v.push(S.morphTargetsCount),v.push(S.morphAttributeCount),v.push(S.numDirLights),v.push(S.numPointLights),v.push(S.numSpotLights),v.push(S.numSpotLightMaps),v.push(S.numHemiLights),v.push(S.numRectAreaLights),v.push(S.numDirLightShadows),v.push(S.numPointLightShadows),v.push(S.numSpotLightShadows),v.push(S.numSpotLightShadowsWithMaps),v.push(S.numLightProbes),v.push(S.shadowMapType),v.push(S.toneMapping),v.push(S.numClippingPlanes),v.push(S.numClipIntersection),v.push(S.depthPacking)}function T(v,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),S.gradientMap&&a.enable(22),v.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),v.push(a.mask)}function b(v){let S=y[v.type],L;if(S){let G=Ti[S];L=Am.clone(G.uniforms)}else L=v.uniforms;return L}function A(v,S){let L;for(let G=0,U=u.length;G<U;G++){let N=u[G];if(N.cacheKey===S){L=N,++L.usedTimes;break}}return L===void 0&&(L=new mM(n,S,v,r),u.push(L)),L}function C(v){if(--v.usedTimes===0){let S=u.indexOf(v);u[S]=u[u.length-1],u.pop(),v.destroy()}}function D(v){l.remove(v)}function P(){l.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:b,acquireProgram:A,releaseProgram:C,releaseShaderCache:D,programs:u,dispose:P}}function vM(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function xM(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Jm(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Zm(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(d,h,p,y,g,m){let f=n[e];return f===void 0?(f={id:d.id,object:d,geometry:h,material:p,groupOrder:y,renderOrder:d.renderOrder,z:g,group:m},n[e]=f):(f.id=d.id,f.object=d,f.geometry=h,f.material=p,f.groupOrder=y,f.renderOrder=d.renderOrder,f.z=g,f.group=m),e++,f}function a(d,h,p,y,g,m){let f=o(d,h,p,y,g,m);p.transmission>0?i.push(f):p.transparent===!0?s.push(f):t.push(f)}function l(d,h,p,y,g,m){let f=o(d,h,p,y,g,m);p.transmission>0?i.unshift(f):p.transparent===!0?s.unshift(f):t.unshift(f)}function c(d,h){t.length>1&&t.sort(d||xM),i.length>1&&i.sort(h||Jm),s.length>1&&s.sort(h||Jm)}function u(){for(let d=e,h=n.length;d<h;d++){let p=n[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:u,sort:c}}function _M(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new Zm,n.set(i,[o])):s>=r.length?(o=new Zm,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function bM(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new he,color:new bt};break;case"SpotLight":t={position:new he,direction:new he,color:new bt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new he,color:new bt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new he,skyColor:new bt,groundColor:new bt};break;case"RectAreaLight":t={color:new bt,position:new he,halfWidth:new he,halfHeight:new he};break}return n[e.id]=t,t}}}function SM(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var MM=0;function wM(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function TM(n){let e=new bM,t=SM(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new he);let s=new he,r=new Ut,o=new Ut;function a(c){let u=0,d=0,h=0;for(let v=0;v<9;v++)i.probe[v].set(0,0,0);let p=0,y=0,g=0,m=0,f=0,_=0,T=0,b=0,A=0,C=0,D=0;c.sort(wM);for(let v=0,S=c.length;v<S;v++){let L=c[v],G=L.color,U=L.intensity,N=L.distance,z=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)u+=G.r*U,d+=G.g*U,h+=G.b*U;else if(L.isLightProbe){for(let F=0;F<9;F++)i.probe[F].addScaledVector(L.sh.coefficients[F],U);D++}else if(L.isDirectionalLight){let F=e.get(L);if(F.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let Y=L.shadow,k=t.get(L);k.shadowIntensity=Y.intensity,k.shadowBias=Y.bias,k.shadowNormalBias=Y.normalBias,k.shadowRadius=Y.radius,k.shadowMapSize=Y.mapSize,i.directionalShadow[p]=k,i.directionalShadowMap[p]=z,i.directionalShadowMatrix[p]=L.shadow.matrix,_++}i.directional[p]=F,p++}else if(L.isSpotLight){let F=e.get(L);F.position.setFromMatrixPosition(L.matrixWorld),F.color.copy(G).multiplyScalar(U),F.distance=N,F.coneCos=Math.cos(L.angle),F.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),F.decay=L.decay,i.spot[g]=F;let Y=L.shadow;if(L.map&&(i.spotLightMap[A]=L.map,A++,Y.updateMatrices(L),L.castShadow&&C++),i.spotLightMatrix[g]=Y.matrix,L.castShadow){let k=t.get(L);k.shadowIntensity=Y.intensity,k.shadowBias=Y.bias,k.shadowNormalBias=Y.normalBias,k.shadowRadius=Y.radius,k.shadowMapSize=Y.mapSize,i.spotShadow[g]=k,i.spotShadowMap[g]=z,b++}g++}else if(L.isRectAreaLight){let F=e.get(L);F.color.copy(G).multiplyScalar(U),F.halfWidth.set(L.width*.5,0,0),F.halfHeight.set(0,L.height*.5,0),i.rectArea[m]=F,m++}else if(L.isPointLight){let F=e.get(L);if(F.color.copy(L.color).multiplyScalar(L.intensity),F.distance=L.distance,F.decay=L.decay,L.castShadow){let Y=L.shadow,k=t.get(L);k.shadowIntensity=Y.intensity,k.shadowBias=Y.bias,k.shadowNormalBias=Y.normalBias,k.shadowRadius=Y.radius,k.shadowMapSize=Y.mapSize,k.shadowCameraNear=Y.camera.near,k.shadowCameraFar=Y.camera.far,i.pointShadow[y]=k,i.pointShadowMap[y]=z,i.pointShadowMatrix[y]=L.shadow.matrix,T++}i.point[y]=F,y++}else if(L.isHemisphereLight){let F=e.get(L);F.skyColor.copy(L.color).multiplyScalar(U),F.groundColor.copy(L.groundColor).multiplyScalar(U),i.hemi[f]=F,f++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=tt.LTC_FLOAT_1,i.rectAreaLTC2=tt.LTC_FLOAT_2):(i.rectAreaLTC1=tt.LTC_HALF_1,i.rectAreaLTC2=tt.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=d,i.ambient[2]=h;let P=i.hash;(P.directionalLength!==p||P.pointLength!==y||P.spotLength!==g||P.rectAreaLength!==m||P.hemiLength!==f||P.numDirectionalShadows!==_||P.numPointShadows!==T||P.numSpotShadows!==b||P.numSpotMaps!==A||P.numLightProbes!==D)&&(i.directional.length=p,i.spot.length=g,i.rectArea.length=m,i.point.length=y,i.hemi.length=f,i.directionalShadow.length=_,i.directionalShadowMap.length=_,i.pointShadow.length=T,i.pointShadowMap.length=T,i.spotShadow.length=b,i.spotShadowMap.length=b,i.directionalShadowMatrix.length=_,i.pointShadowMatrix.length=T,i.spotLightMatrix.length=b+A-C,i.spotLightMap.length=A,i.numSpotLightShadowsWithMaps=C,i.numLightProbes=D,P.directionalLength=p,P.pointLength=y,P.spotLength=g,P.rectAreaLength=m,P.hemiLength=f,P.numDirectionalShadows=_,P.numPointShadows=T,P.numSpotShadows=b,P.numSpotMaps=A,P.numLightProbes=D,i.version=MM++)}function l(c,u){let d=0,h=0,p=0,y=0,g=0,m=u.matrixWorldInverse;for(let f=0,_=c.length;f<_;f++){let T=c[f];if(T.isDirectionalLight){let b=i.directional[d];b.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(m),d++}else if(T.isSpotLight){let b=i.spot[p];b.position.setFromMatrixPosition(T.matrixWorld),b.position.applyMatrix4(m),b.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(m),p++}else if(T.isRectAreaLight){let b=i.rectArea[y];b.position.setFromMatrixPosition(T.matrixWorld),b.position.applyMatrix4(m),o.identity(),r.copy(T.matrixWorld),r.premultiply(m),o.extractRotation(r),b.halfWidth.set(T.width*.5,0,0),b.halfHeight.set(0,T.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),y++}else if(T.isPointLight){let b=i.point[h];b.position.setFromMatrixPosition(T.matrixWorld),b.position.applyMatrix4(m),h++}else if(T.isHemisphereLight){let b=i.hemi[g];b.direction.setFromMatrixPosition(T.matrixWorld),b.direction.transformDirection(m),g++}}}return{setup:a,setupView:l,state:i}}function jm(n){let e=new TM(n),t=[],i=[];function s(u){c.camera=u,t.length=0,i.length=0}function r(u){t.push(u)}function o(u){i.push(u)}function a(){e.setup(t)}function l(u){e.setupView(t,u)}let c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function EM(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new jm(n),e.set(s,[a])):r>=o.length?(a=new jm(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var AM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,RM=`uniform sampler2D shadow_pass;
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
}`;function CM(n,e,t){let i=new Vr,s=new xt,r=new xt,o=new qt,a=new Gr({depthPacking:mm}),l=new zc,c={},u=t.maxTextureSize,d={[Xi]:Dn,[Dn]:Xi,[Gn]:Gn},h=new en({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new xt},radius:{value:4}},vertexShader:AM,fragmentShader:RM}),p=h.clone();p.defines.HORIZONTAL_PASS=1;let y=new mn;y.setAttribute("position",new Kt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new Jt(y,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Gh;let f=this.type;this.render=function(C,D,P){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||C.length===0)return;let v=n.getRenderTarget(),S=n.getActiveCubeFace(),L=n.getActiveMipmapLevel(),G=n.state;G.setBlending(ji),G.buffers.depth.getReversed()===!0?G.buffers.color.setClear(0,0,0,0):G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);let U=f!==wi&&this.type===wi,N=f===wi&&this.type!==wi;for(let z=0,F=C.length;z<F;z++){let Y=C[z],k=Y.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",Y,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let q=k.getFrameExtents();if(s.multiply(q),r.copy(k.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/q.x),s.x=r.x*q.x,k.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/q.y),s.y=r.y*q.y,k.mapSize.y=r.y)),k.map===null||U===!0||N===!0){let Me=this.type!==wi?{minFilter:Mn,magFilter:Mn}:{};k.map!==null&&k.map.dispose(),k.map=new Fn(s.x,s.y,Me),k.map.texture.name=Y.name+".shadowMap",k.camera.updateProjectionMatrix()}n.setRenderTarget(k.map),n.clear();let Q=k.getViewportCount();for(let Me=0;Me<Q;Me++){let we=k.getViewport(Me);o.set(r.x*we.x,r.y*we.y,r.x*we.z,r.y*we.w),G.viewport(o),k.updateMatrices(Y,Me),i=k.getFrustum(),b(D,P,k.camera,Y,this.type)}k.isPointLightShadow!==!0&&this.type===wi&&_(k,P),k.needsUpdate=!1}f=this.type,m.needsUpdate=!1,n.setRenderTarget(v,S,L)};function _(C,D){let P=e.update(g);h.defines.VSM_SAMPLES!==C.blurSamples&&(h.defines.VSM_SAMPLES=C.blurSamples,p.defines.VSM_SAMPLES=C.blurSamples,h.needsUpdate=!0,p.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new Fn(s.x,s.y)),h.uniforms.shadow_pass.value=C.map.texture,h.uniforms.resolution.value=C.mapSize,h.uniforms.radius.value=C.radius,n.setRenderTarget(C.mapPass),n.clear(),n.renderBufferDirect(D,null,P,h,g,null),p.uniforms.shadow_pass.value=C.mapPass.texture,p.uniforms.resolution.value=C.mapSize,p.uniforms.radius.value=C.radius,n.setRenderTarget(C.map),n.clear(),n.renderBufferDirect(D,null,P,p,g,null)}function T(C,D,P,v){let S=null,L=P.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(L!==void 0)S=L;else if(S=P.isPointLight===!0?l:a,n.localClippingEnabled&&D.clipShadows===!0&&Array.isArray(D.clippingPlanes)&&D.clippingPlanes.length!==0||D.displacementMap&&D.displacementScale!==0||D.alphaMap&&D.alphaTest>0||D.map&&D.alphaTest>0||D.alphaToCoverage===!0){let G=S.uuid,U=D.uuid,N=c[G];N===void 0&&(N={},c[G]=N);let z=N[U];z===void 0&&(z=S.clone(),N[U]=z,D.addEventListener("dispose",A)),S=z}if(S.visible=D.visible,S.wireframe=D.wireframe,v===wi?S.side=D.shadowSide!==null?D.shadowSide:D.side:S.side=D.shadowSide!==null?D.shadowSide:d[D.side],S.alphaMap=D.alphaMap,S.alphaTest=D.alphaToCoverage===!0?.5:D.alphaTest,S.map=D.map,S.clipShadows=D.clipShadows,S.clippingPlanes=D.clippingPlanes,S.clipIntersection=D.clipIntersection,S.displacementMap=D.displacementMap,S.displacementScale=D.displacementScale,S.displacementBias=D.displacementBias,S.wireframeLinewidth=D.wireframeLinewidth,S.linewidth=D.linewidth,P.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let G=n.properties.get(S);G.light=P}return S}function b(C,D,P,v,S){if(C.visible===!1)return;if(C.layers.test(D.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&S===wi)&&(!C.frustumCulled||i.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,C.matrixWorld);let U=e.update(C),N=C.material;if(Array.isArray(N)){let z=U.groups;for(let F=0,Y=z.length;F<Y;F++){let k=z[F],q=N[k.materialIndex];if(q&&q.visible){let Q=T(C,q,v,S);C.onBeforeShadow(n,C,D,P,U,Q,k),n.renderBufferDirect(P,null,U,Q,C,k),C.onAfterShadow(n,C,D,P,U,Q,k)}}}else if(N.visible){let z=T(C,N,v,S);C.onBeforeShadow(n,C,D,P,U,z,null),n.renderBufferDirect(P,null,U,z,C,null),C.onAfterShadow(n,C,D,P,U,z,null)}}let G=C.children;for(let U=0,N=G.length;U<N;U++)b(G[U],D,P,v,S)}function A(C){C.target.removeEventListener("dispose",A);for(let P in c){let v=c[P],S=C.target.uuid;S in v&&(v[S].dispose(),delete v[S])}}}var PM={[Zc]:jc,[Qc]:nl,[el]:il,[zs]:tl,[jc]:Zc,[nl]:Qc,[il]:el,[tl]:zs};function IM(n,e){function t(){let $=!1,Ne=new qt,Be=null,Ye=new qt(0,0,0,0);return{setMask:function(Ee){Be!==Ee&&!$&&(n.colorMask(Ee,Ee,Ee,Ee),Be=Ee)},setLocked:function(Ee){$=Ee},setClear:function(Ee,_e,We,je,ut){ut===!0&&(Ee*=je,_e*=je,We*=je),Ne.set(Ee,_e,We,je),Ye.equals(Ne)===!1&&(n.clearColor(Ee,_e,We,je),Ye.copy(Ne))},reset:function(){$=!1,Be=null,Ye.set(-1,0,0,0)}}}function i(){let $=!1,Ne=!1,Be=null,Ye=null,Ee=null;return{setReversed:function(_e){if(Ne!==_e){let We=e.get("EXT_clip_control");_e?We.clipControlEXT(We.LOWER_LEFT_EXT,We.ZERO_TO_ONE_EXT):We.clipControlEXT(We.LOWER_LEFT_EXT,We.NEGATIVE_ONE_TO_ONE_EXT),Ne=_e;let je=Ee;Ee=null,this.setClear(je)}},getReversed:function(){return Ne},setTest:function(_e){_e?K(n.DEPTH_TEST):ve(n.DEPTH_TEST)},setMask:function(_e){Be!==_e&&!$&&(n.depthMask(_e),Be=_e)},setFunc:function(_e){if(Ne&&(_e=PM[_e]),Ye!==_e){switch(_e){case Zc:n.depthFunc(n.NEVER);break;case jc:n.depthFunc(n.ALWAYS);break;case Qc:n.depthFunc(n.LESS);break;case zs:n.depthFunc(n.LEQUAL);break;case el:n.depthFunc(n.EQUAL);break;case tl:n.depthFunc(n.GEQUAL);break;case nl:n.depthFunc(n.GREATER);break;case il:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Ye=_e}},setLocked:function(_e){$=_e},setClear:function(_e){Ee!==_e&&(Ne&&(_e=1-_e),n.clearDepth(_e),Ee=_e)},reset:function(){$=!1,Be=null,Ye=null,Ee=null,Ne=!1}}}function s(){let $=!1,Ne=null,Be=null,Ye=null,Ee=null,_e=null,We=null,je=null,ut=null;return{setTest:function(ht){$||(ht?K(n.STENCIL_TEST):ve(n.STENCIL_TEST))},setMask:function(ht){Ne!==ht&&!$&&(n.stencilMask(ht),Ne=ht)},setFunc:function(ht,Dt,w){(Be!==ht||Ye!==Dt||Ee!==w)&&(n.stencilFunc(ht,Dt,w),Be=ht,Ye=Dt,Ee=w)},setOp:function(ht,Dt,w){(_e!==ht||We!==Dt||je!==w)&&(n.stencilOp(ht,Dt,w),_e=ht,We=Dt,je=w)},setLocked:function(ht){$=ht},setClear:function(ht){ut!==ht&&(n.clearStencil(ht),ut=ht)},reset:function(){$=!1,Ne=null,Be=null,Ye=null,Ee=null,_e=null,We=null,je=null,ut=null}}}let r=new t,o=new i,a=new s,l=new WeakMap,c=new WeakMap,u={},d={},h=new WeakMap,p=[],y=null,g=!1,m=null,f=null,_=null,T=null,b=null,A=null,C=null,D=new bt(0,0,0),P=0,v=!1,S=null,L=null,G=null,U=null,N=null,z=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,Y=0,k=n.getParameter(n.VERSION);k.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(k)[1]),F=Y>=1):k.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),F=Y>=2);let q=null,Q={},Me=n.getParameter(n.SCISSOR_BOX),we=n.getParameter(n.VIEWPORT),Ce=new qt().fromArray(Me),ye=new qt().fromArray(we);function Te($,Ne,Be,Ye){let Ee=new Uint8Array(4),_e=n.createTexture();n.bindTexture($,_e),n.texParameteri($,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri($,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let We=0;We<Be;We++)$===n.TEXTURE_3D||$===n.TEXTURE_2D_ARRAY?n.texImage3D(Ne,0,n.RGBA,1,1,Ye,0,n.RGBA,n.UNSIGNED_BYTE,Ee):n.texImage2D(Ne+We,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Ee);return _e}let ee={};ee[n.TEXTURE_2D]=Te(n.TEXTURE_2D,n.TEXTURE_2D,1),ee[n.TEXTURE_CUBE_MAP]=Te(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ee[n.TEXTURE_2D_ARRAY]=Te(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ee[n.TEXTURE_3D]=Te(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),K(n.DEPTH_TEST),o.setFunc(zs),V(!1),J(Hh),K(n.CULL_FACE),te(ji);function K($){u[$]!==!0&&(n.enable($),u[$]=!0)}function ve($){u[$]!==!1&&(n.disable($),u[$]=!1)}function Pe($,Ne){return d[$]!==Ne?(n.bindFramebuffer($,Ne),d[$]=Ne,$===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=Ne),$===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=Ne),!0):!1}function W($,Ne){let Be=p,Ye=!1;if($){Be=h.get(Ne),Be===void 0&&(Be=[],h.set(Ne,Be));let Ee=$.textures;if(Be.length!==Ee.length||Be[0]!==n.COLOR_ATTACHMENT0){for(let _e=0,We=Ee.length;_e<We;_e++)Be[_e]=n.COLOR_ATTACHMENT0+_e;Be.length=Ee.length,Ye=!0}}else Be[0]!==n.BACK&&(Be[0]=n.BACK,Ye=!0);Ye&&n.drawBuffers(Be)}function ie($){return y!==$?(n.useProgram($),y=$,!0):!1}let me={[xs]:n.FUNC_ADD,[zp]:n.FUNC_SUBTRACT,[Vp]:n.FUNC_REVERSE_SUBTRACT};me[Hp]=n.MIN,me[Gp]=n.MAX;let x={[Wp]:n.ZERO,[qp]:n.ONE,[Xp]:n.SRC_COLOR,[Ec]:n.SRC_ALPHA,[jp]:n.SRC_ALPHA_SATURATE,[Jp]:n.DST_COLOR,[$p]:n.DST_ALPHA,[Yp]:n.ONE_MINUS_SRC_COLOR,[Ac]:n.ONE_MINUS_SRC_ALPHA,[Zp]:n.ONE_MINUS_DST_COLOR,[Kp]:n.ONE_MINUS_DST_ALPHA,[Qp]:n.CONSTANT_COLOR,[em]:n.ONE_MINUS_CONSTANT_COLOR,[tm]:n.CONSTANT_ALPHA,[nm]:n.ONE_MINUS_CONSTANT_ALPHA};function te($,Ne,Be,Ye,Ee,_e,We,je,ut,ht){if($===ji){g===!0&&(ve(n.BLEND),g=!1);return}if(g===!1&&(K(n.BLEND),g=!0),$!==Op){if($!==m||ht!==v){if((f!==xs||b!==xs)&&(n.blendEquation(n.FUNC_ADD),f=xs,b=xs),ht)switch($){case Os:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Qi:n.blendFunc(n.ONE,n.ONE);break;case Wh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case qh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",$);break}else switch($){case Os:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Qi:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Wh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case qh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",$);break}_=null,T=null,A=null,C=null,D.set(0,0,0),P=0,m=$,v=ht}return}Ee=Ee||Ne,_e=_e||Be,We=We||Ye,(Ne!==f||Ee!==b)&&(n.blendEquationSeparate(me[Ne],me[Ee]),f=Ne,b=Ee),(Be!==_||Ye!==T||_e!==A||We!==C)&&(n.blendFuncSeparate(x[Be],x[Ye],x[_e],x[We]),_=Be,T=Ye,A=_e,C=We),(je.equals(D)===!1||ut!==P)&&(n.blendColor(je.r,je.g,je.b,ut),D.copy(je),P=ut),m=$,v=!1}function Se($,Ne){$.side===Gn?ve(n.CULL_FACE):K(n.CULL_FACE);let Be=$.side===Dn;Ne&&(Be=!Be),V(Be),$.blending===Os&&$.transparent===!1?te(ji):te($.blending,$.blendEquation,$.blendSrc,$.blendDst,$.blendEquationAlpha,$.blendSrcAlpha,$.blendDstAlpha,$.blendColor,$.blendAlpha,$.premultipliedAlpha),o.setFunc($.depthFunc),o.setTest($.depthTest),o.setMask($.depthWrite),r.setMask($.colorWrite);let Ye=$.stencilWrite;a.setTest(Ye),Ye&&(a.setMask($.stencilWriteMask),a.setFunc($.stencilFunc,$.stencilRef,$.stencilFuncMask),a.setOp($.stencilFail,$.stencilZFail,$.stencilZPass)),le($.polygonOffset,$.polygonOffsetFactor,$.polygonOffsetUnits),$.alphaToCoverage===!0?K(n.SAMPLE_ALPHA_TO_COVERAGE):ve(n.SAMPLE_ALPHA_TO_COVERAGE)}function V($){S!==$&&($?n.frontFace(n.CW):n.frontFace(n.CCW),S=$)}function J($){$!==Np?(K(n.CULL_FACE),$!==L&&($===Hh?n.cullFace(n.BACK):$===Bp?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ve(n.CULL_FACE),L=$}function ce($){$!==G&&(F&&n.lineWidth($),G=$)}function le($,Ne,Be){$?(K(n.POLYGON_OFFSET_FILL),(U!==Ne||N!==Be)&&(n.polygonOffset(Ne,Be),U=Ne,N=Be)):ve(n.POLYGON_OFFSET_FILL)}function Oe($){$?K(n.SCISSOR_TEST):ve(n.SCISSOR_TEST)}function Le($){$===void 0&&($=n.TEXTURE0+z-1),q!==$&&(n.activeTexture($),q=$)}function Fe($,Ne,Be){Be===void 0&&(q===null?Be=n.TEXTURE0+z-1:Be=q);let Ye=Q[Be];Ye===void 0&&(Ye={type:void 0,texture:void 0},Q[Be]=Ye),(Ye.type!==$||Ye.texture!==Ne)&&(q!==Be&&(n.activeTexture(Be),q=Be),n.bindTexture($,Ne||ee[$]),Ye.type=$,Ye.texture=Ne)}function B(){let $=Q[q];$!==void 0&&$.type!==void 0&&(n.bindTexture($.type,null),$.type=void 0,$.texture=void 0)}function M(){try{n.compressedTexImage2D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function j(){try{n.compressedTexImage3D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function H(){try{n.texSubImage2D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function re(){try{n.texSubImage3D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function se(){try{n.compressedTexSubImage2D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function I(){try{n.compressedTexSubImage3D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function X(){try{n.texStorage2D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function ne(){try{n.texStorage3D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function fe(){try{n.texImage2D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function ue(){try{n.texImage3D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function xe($){Ce.equals($)===!1&&(n.scissor($.x,$.y,$.z,$.w),Ce.copy($))}function Ae($){ye.equals($)===!1&&(n.viewport($.x,$.y,$.z,$.w),ye.copy($))}function De($,Ne){let Be=c.get(Ne);Be===void 0&&(Be=new WeakMap,c.set(Ne,Be));let Ye=Be.get($);Ye===void 0&&(Ye=n.getUniformBlockIndex(Ne,$.name),Be.set($,Ye))}function Ue($,Ne){let Ye=c.get(Ne).get($);l.get(Ne)!==Ye&&(n.uniformBlockBinding(Ne,Ye,$.__bindingPointIndex),l.set(Ne,Ye))}function ot(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},q=null,Q={},d={},h=new WeakMap,p=[],y=null,g=!1,m=null,f=null,_=null,T=null,b=null,A=null,C=null,D=new bt(0,0,0),P=0,v=!1,S=null,L=null,G=null,U=null,N=null,Ce.set(0,0,n.canvas.width,n.canvas.height),ye.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:K,disable:ve,bindFramebuffer:Pe,drawBuffers:W,useProgram:ie,setBlending:te,setMaterial:Se,setFlipSided:V,setCullFace:J,setLineWidth:ce,setPolygonOffset:le,setScissorTest:Oe,activeTexture:Le,bindTexture:Fe,unbindTexture:B,compressedTexImage2D:M,compressedTexImage3D:j,texImage2D:fe,texImage3D:ue,updateUBOMapping:De,uniformBlockBinding:Ue,texStorage2D:X,texStorage3D:ne,texSubImage2D:H,texSubImage3D:re,compressedTexSubImage2D:se,compressedTexSubImage3D:I,scissor:xe,viewport:Ae,reset:ot}}function DM(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new xt,u=new WeakMap,d,h=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function y(B,M){return p?new OffscreenCanvas(B,M):Ho("canvas")}function g(B,M,j){let H=1,re=Fe(B);if((re.width>j||re.height>j)&&(H=j/Math.max(re.width,re.height)),H<1)if(typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&B instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&B instanceof ImageBitmap||typeof VideoFrame<"u"&&B instanceof VideoFrame){let se=Math.floor(H*re.width),I=Math.floor(H*re.height);d===void 0&&(d=y(se,I));let X=M?y(se,I):d;return X.width=se,X.height=I,X.getContext("2d").drawImage(B,0,0,se,I),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+re.width+"x"+re.height+") to ("+se+"x"+I+")."),X}else return"data"in B&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+re.width+"x"+re.height+")."),B;return B}function m(B){return B.generateMipmaps}function f(B){n.generateMipmap(B)}function _(B){return B.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:B.isWebGL3DRenderTarget?n.TEXTURE_3D:B.isWebGLArrayRenderTarget||B.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function T(B,M,j,H,re=!1){if(B!==null){if(n[B]!==void 0)return n[B];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+B+"'")}let se=M;if(M===n.RED&&(j===n.FLOAT&&(se=n.R32F),j===n.HALF_FLOAT&&(se=n.R16F),j===n.UNSIGNED_BYTE&&(se=n.R8)),M===n.RED_INTEGER&&(j===n.UNSIGNED_BYTE&&(se=n.R8UI),j===n.UNSIGNED_SHORT&&(se=n.R16UI),j===n.UNSIGNED_INT&&(se=n.R32UI),j===n.BYTE&&(se=n.R8I),j===n.SHORT&&(se=n.R16I),j===n.INT&&(se=n.R32I)),M===n.RG&&(j===n.FLOAT&&(se=n.RG32F),j===n.HALF_FLOAT&&(se=n.RG16F),j===n.UNSIGNED_BYTE&&(se=n.RG8)),M===n.RG_INTEGER&&(j===n.UNSIGNED_BYTE&&(se=n.RG8UI),j===n.UNSIGNED_SHORT&&(se=n.RG16UI),j===n.UNSIGNED_INT&&(se=n.RG32UI),j===n.BYTE&&(se=n.RG8I),j===n.SHORT&&(se=n.RG16I),j===n.INT&&(se=n.RG32I)),M===n.RGB_INTEGER&&(j===n.UNSIGNED_BYTE&&(se=n.RGB8UI),j===n.UNSIGNED_SHORT&&(se=n.RGB16UI),j===n.UNSIGNED_INT&&(se=n.RGB32UI),j===n.BYTE&&(se=n.RGB8I),j===n.SHORT&&(se=n.RGB16I),j===n.INT&&(se=n.RGB32I)),M===n.RGBA_INTEGER&&(j===n.UNSIGNED_BYTE&&(se=n.RGBA8UI),j===n.UNSIGNED_SHORT&&(se=n.RGBA16UI),j===n.UNSIGNED_INT&&(se=n.RGBA32UI),j===n.BYTE&&(se=n.RGBA8I),j===n.SHORT&&(se=n.RGBA16I),j===n.INT&&(se=n.RGBA32I)),M===n.RGB&&(j===n.UNSIGNED_INT_5_9_9_9_REV&&(se=n.RGB9_E5),j===n.UNSIGNED_INT_10F_11F_11F_REV&&(se=n.R11F_G11F_B10F)),M===n.RGBA){let I=re?zo:Nt.getTransfer(H);j===n.FLOAT&&(se=n.RGBA32F),j===n.HALF_FLOAT&&(se=n.RGBA16F),j===n.UNSIGNED_BYTE&&(se=I===zt?n.SRGB8_ALPHA8:n.RGBA8),j===n.UNSIGNED_SHORT_4_4_4_4&&(se=n.RGBA4),j===n.UNSIGNED_SHORT_5_5_5_1&&(se=n.RGB5_A1)}return(se===n.R16F||se===n.R32F||se===n.RG16F||se===n.RG32F||se===n.RGBA16F||se===n.RGBA32F)&&e.get("EXT_color_buffer_float"),se}function b(B,M){let j;return B?M===null||M===jn||M===Yr?j=n.DEPTH24_STENCIL8:M===pi?j=n.DEPTH32F_STENCIL8:M===qr&&(j=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===jn||M===Yr?j=n.DEPTH_COMPONENT24:M===pi?j=n.DEPTH_COMPONENT32F:M===qr&&(j=n.DEPTH_COMPONENT16),j}function A(B,M){return m(B)===!0||B.isFramebufferTexture&&B.minFilter!==Mn&&B.minFilter!==Vn?Math.log2(Math.max(M.width,M.height))+1:B.mipmaps!==void 0&&B.mipmaps.length>0?B.mipmaps.length:B.isCompressedTexture&&Array.isArray(B.image)?M.mipmaps.length:1}function C(B){let M=B.target;M.removeEventListener("dispose",C),P(M),M.isVideoTexture&&u.delete(M)}function D(B){let M=B.target;M.removeEventListener("dispose",D),S(M)}function P(B){let M=i.get(B);if(M.__webglInit===void 0)return;let j=B.source,H=h.get(j);if(H){let re=H[M.__cacheKey];re.usedTimes--,re.usedTimes===0&&v(B),Object.keys(H).length===0&&h.delete(j)}i.remove(B)}function v(B){let M=i.get(B);n.deleteTexture(M.__webglTexture);let j=B.source,H=h.get(j);delete H[M.__cacheKey],o.memory.textures--}function S(B){let M=i.get(B);if(B.depthTexture&&(B.depthTexture.dispose(),i.remove(B.depthTexture)),B.isWebGLCubeRenderTarget)for(let H=0;H<6;H++){if(Array.isArray(M.__webglFramebuffer[H]))for(let re=0;re<M.__webglFramebuffer[H].length;re++)n.deleteFramebuffer(M.__webglFramebuffer[H][re]);else n.deleteFramebuffer(M.__webglFramebuffer[H]);M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer[H])}else{if(Array.isArray(M.__webglFramebuffer))for(let H=0;H<M.__webglFramebuffer.length;H++)n.deleteFramebuffer(M.__webglFramebuffer[H]);else n.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&n.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let H=0;H<M.__webglColorRenderbuffer.length;H++)M.__webglColorRenderbuffer[H]&&n.deleteRenderbuffer(M.__webglColorRenderbuffer[H]);M.__webglDepthRenderbuffer&&n.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let j=B.textures;for(let H=0,re=j.length;H<re;H++){let se=i.get(j[H]);se.__webglTexture&&(n.deleteTexture(se.__webglTexture),o.memory.textures--),i.remove(j[H])}i.remove(B)}let L=0;function G(){L=0}function U(){let B=L;return B>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+B+" texture units while this GPU supports only "+s.maxTextures),L+=1,B}function N(B){let M=[];return M.push(B.wrapS),M.push(B.wrapT),M.push(B.wrapR||0),M.push(B.magFilter),M.push(B.minFilter),M.push(B.anisotropy),M.push(B.internalFormat),M.push(B.format),M.push(B.type),M.push(B.generateMipmaps),M.push(B.premultiplyAlpha),M.push(B.flipY),M.push(B.unpackAlignment),M.push(B.colorSpace),M.join()}function z(B,M){let j=i.get(B);if(B.isVideoTexture&&Oe(B),B.isRenderTargetTexture===!1&&B.isExternalTexture!==!0&&B.version>0&&j.__version!==B.version){let H=B.image;if(H===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(H.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ee(j,B,M);return}}else B.isExternalTexture&&(j.__webglTexture=B.sourceTexture?B.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,j.__webglTexture,n.TEXTURE0+M)}function F(B,M){let j=i.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&j.__version!==B.version){ee(j,B,M);return}t.bindTexture(n.TEXTURE_2D_ARRAY,j.__webglTexture,n.TEXTURE0+M)}function Y(B,M){let j=i.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&j.__version!==B.version){ee(j,B,M);return}t.bindTexture(n.TEXTURE_3D,j.__webglTexture,n.TEXTURE0+M)}function k(B,M){let j=i.get(B);if(B.version>0&&j.__version!==B.version){K(j,B,M);return}t.bindTexture(n.TEXTURE_CUBE_MAP,j.__webglTexture,n.TEXTURE0+M)}let q={[Lr]:n.REPEAT,[vs]:n.CLAMP_TO_EDGE,[Rc]:n.MIRRORED_REPEAT},Q={[Mn]:n.NEAREST,[fm]:n.NEAREST_MIPMAP_NEAREST,[aa]:n.NEAREST_MIPMAP_LINEAR,[Vn]:n.LINEAR,[ol]:n.LINEAR_MIPMAP_NEAREST,[Zn]:n.LINEAR_MIPMAP_LINEAR},Me={[ym]:n.NEVER,[Mm]:n.ALWAYS,[vm]:n.LESS,[id]:n.LEQUAL,[xm]:n.EQUAL,[Sm]:n.GEQUAL,[_m]:n.GREATER,[bm]:n.NOTEQUAL};function we(B,M){if(M.type===pi&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===Vn||M.magFilter===ol||M.magFilter===aa||M.magFilter===Zn||M.minFilter===Vn||M.minFilter===ol||M.minFilter===aa||M.minFilter===Zn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(B,n.TEXTURE_WRAP_S,q[M.wrapS]),n.texParameteri(B,n.TEXTURE_WRAP_T,q[M.wrapT]),(B===n.TEXTURE_3D||B===n.TEXTURE_2D_ARRAY)&&n.texParameteri(B,n.TEXTURE_WRAP_R,q[M.wrapR]),n.texParameteri(B,n.TEXTURE_MAG_FILTER,Q[M.magFilter]),n.texParameteri(B,n.TEXTURE_MIN_FILTER,Q[M.minFilter]),M.compareFunction&&(n.texParameteri(B,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(B,n.TEXTURE_COMPARE_FUNC,Me[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Mn||M.minFilter!==aa&&M.minFilter!==Zn||M.type===pi&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){let j=e.get("EXT_texture_filter_anisotropic");n.texParameterf(B,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function Ce(B,M){let j=!1;B.__webglInit===void 0&&(B.__webglInit=!0,M.addEventListener("dispose",C));let H=M.source,re=h.get(H);re===void 0&&(re={},h.set(H,re));let se=N(M);if(se!==B.__cacheKey){re[se]===void 0&&(re[se]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,j=!0),re[se].usedTimes++;let I=re[B.__cacheKey];I!==void 0&&(re[B.__cacheKey].usedTimes--,I.usedTimes===0&&v(M)),B.__cacheKey=se,B.__webglTexture=re[se].texture}return j}function ye(B,M,j){return Math.floor(Math.floor(B/j)/M)}function Te(B,M,j,H){let se=B.updateRanges;if(se.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,M.width,M.height,j,H,M.data);else{se.sort((ue,xe)=>ue.start-xe.start);let I=0;for(let ue=1;ue<se.length;ue++){let xe=se[I],Ae=se[ue],De=xe.start+xe.count,Ue=ye(Ae.start,M.width,4),ot=ye(xe.start,M.width,4);Ae.start<=De+1&&Ue===ot&&ye(Ae.start+Ae.count-1,M.width,4)===Ue?xe.count=Math.max(xe.count,Ae.start+Ae.count-xe.start):(++I,se[I]=Ae)}se.length=I+1;let X=n.getParameter(n.UNPACK_ROW_LENGTH),ne=n.getParameter(n.UNPACK_SKIP_PIXELS),fe=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,M.width);for(let ue=0,xe=se.length;ue<xe;ue++){let Ae=se[ue],De=Math.floor(Ae.start/4),Ue=Math.ceil(Ae.count/4),ot=De%M.width,$=Math.floor(De/M.width),Ne=Ue,Be=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,ot),n.pixelStorei(n.UNPACK_SKIP_ROWS,$),t.texSubImage2D(n.TEXTURE_2D,0,ot,$,Ne,Be,j,H,M.data)}B.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,X),n.pixelStorei(n.UNPACK_SKIP_PIXELS,ne),n.pixelStorei(n.UNPACK_SKIP_ROWS,fe)}}function ee(B,M,j){let H=n.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(H=n.TEXTURE_2D_ARRAY),M.isData3DTexture&&(H=n.TEXTURE_3D);let re=Ce(B,M),se=M.source;t.bindTexture(H,B.__webglTexture,n.TEXTURE0+j);let I=i.get(se);if(se.version!==I.__version||re===!0){t.activeTexture(n.TEXTURE0+j);let X=Nt.getPrimaries(Nt.workingColorSpace),ne=M.colorSpace===ts?null:Nt.getPrimaries(M.colorSpace),fe=M.colorSpace===ts||X===ne?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,fe);let ue=g(M.image,!1,s.maxTextureSize);ue=Le(M,ue);let xe=r.convert(M.format,M.colorSpace),Ae=r.convert(M.type),De=T(M.internalFormat,xe,Ae,M.colorSpace,M.isVideoTexture);we(H,M);let Ue,ot=M.mipmaps,$=M.isVideoTexture!==!0,Ne=I.__version===void 0||re===!0,Be=se.dataReady,Ye=A(M,ue);if(M.isDepthTexture)De=b(M.format===$r,M.type),Ne&&($?t.texStorage2D(n.TEXTURE_2D,1,De,ue.width,ue.height):t.texImage2D(n.TEXTURE_2D,0,De,ue.width,ue.height,0,xe,Ae,null));else if(M.isDataTexture)if(ot.length>0){$&&Ne&&t.texStorage2D(n.TEXTURE_2D,Ye,De,ot[0].width,ot[0].height);for(let Ee=0,_e=ot.length;Ee<_e;Ee++)Ue=ot[Ee],$?Be&&t.texSubImage2D(n.TEXTURE_2D,Ee,0,0,Ue.width,Ue.height,xe,Ae,Ue.data):t.texImage2D(n.TEXTURE_2D,Ee,De,Ue.width,Ue.height,0,xe,Ae,Ue.data);M.generateMipmaps=!1}else $?(Ne&&t.texStorage2D(n.TEXTURE_2D,Ye,De,ue.width,ue.height),Be&&Te(M,ue,xe,Ae)):t.texImage2D(n.TEXTURE_2D,0,De,ue.width,ue.height,0,xe,Ae,ue.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){$&&Ne&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ye,De,ot[0].width,ot[0].height,ue.depth);for(let Ee=0,_e=ot.length;Ee<_e;Ee++)if(Ue=ot[Ee],M.format!==Wn)if(xe!==null)if($){if(Be)if(M.layerUpdates.size>0){let We=ud(Ue.width,Ue.height,M.format,M.type);for(let je of M.layerUpdates){let ut=Ue.data.subarray(je*We/Ue.data.BYTES_PER_ELEMENT,(je+1)*We/Ue.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Ee,0,0,je,Ue.width,Ue.height,1,xe,ut)}M.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Ee,0,0,0,Ue.width,Ue.height,ue.depth,xe,Ue.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Ee,De,Ue.width,Ue.height,ue.depth,0,Ue.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else $?Be&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,Ee,0,0,0,Ue.width,Ue.height,ue.depth,xe,Ae,Ue.data):t.texImage3D(n.TEXTURE_2D_ARRAY,Ee,De,Ue.width,Ue.height,ue.depth,0,xe,Ae,Ue.data)}else{$&&Ne&&t.texStorage2D(n.TEXTURE_2D,Ye,De,ot[0].width,ot[0].height);for(let Ee=0,_e=ot.length;Ee<_e;Ee++)Ue=ot[Ee],M.format!==Wn?xe!==null?$?Be&&t.compressedTexSubImage2D(n.TEXTURE_2D,Ee,0,0,Ue.width,Ue.height,xe,Ue.data):t.compressedTexImage2D(n.TEXTURE_2D,Ee,De,Ue.width,Ue.height,0,Ue.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):$?Be&&t.texSubImage2D(n.TEXTURE_2D,Ee,0,0,Ue.width,Ue.height,xe,Ae,Ue.data):t.texImage2D(n.TEXTURE_2D,Ee,De,Ue.width,Ue.height,0,xe,Ae,Ue.data)}else if(M.isDataArrayTexture)if($){if(Ne&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ye,De,ue.width,ue.height,ue.depth),Be)if(M.layerUpdates.size>0){let Ee=ud(ue.width,ue.height,M.format,M.type);for(let _e of M.layerUpdates){let We=ue.data.subarray(_e*Ee/ue.data.BYTES_PER_ELEMENT,(_e+1)*Ee/ue.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,_e,ue.width,ue.height,1,xe,Ae,We)}M.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ue.width,ue.height,ue.depth,xe,Ae,ue.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,De,ue.width,ue.height,ue.depth,0,xe,Ae,ue.data);else if(M.isData3DTexture)$?(Ne&&t.texStorage3D(n.TEXTURE_3D,Ye,De,ue.width,ue.height,ue.depth),Be&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ue.width,ue.height,ue.depth,xe,Ae,ue.data)):t.texImage3D(n.TEXTURE_3D,0,De,ue.width,ue.height,ue.depth,0,xe,Ae,ue.data);else if(M.isFramebufferTexture){if(Ne)if($)t.texStorage2D(n.TEXTURE_2D,Ye,De,ue.width,ue.height);else{let Ee=ue.width,_e=ue.height;for(let We=0;We<Ye;We++)t.texImage2D(n.TEXTURE_2D,We,De,Ee,_e,0,xe,Ae,null),Ee>>=1,_e>>=1}}else if(ot.length>0){if($&&Ne){let Ee=Fe(ot[0]);t.texStorage2D(n.TEXTURE_2D,Ye,De,Ee.width,Ee.height)}for(let Ee=0,_e=ot.length;Ee<_e;Ee++)Ue=ot[Ee],$?Be&&t.texSubImage2D(n.TEXTURE_2D,Ee,0,0,xe,Ae,Ue):t.texImage2D(n.TEXTURE_2D,Ee,De,xe,Ae,Ue);M.generateMipmaps=!1}else if($){if(Ne){let Ee=Fe(ue);t.texStorage2D(n.TEXTURE_2D,Ye,De,Ee.width,Ee.height)}Be&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,xe,Ae,ue)}else t.texImage2D(n.TEXTURE_2D,0,De,xe,Ae,ue);m(M)&&f(H),I.__version=se.version,M.onUpdate&&M.onUpdate(M)}B.__version=M.version}function K(B,M,j){if(M.image.length!==6)return;let H=Ce(B,M),re=M.source;t.bindTexture(n.TEXTURE_CUBE_MAP,B.__webglTexture,n.TEXTURE0+j);let se=i.get(re);if(re.version!==se.__version||H===!0){t.activeTexture(n.TEXTURE0+j);let I=Nt.getPrimaries(Nt.workingColorSpace),X=M.colorSpace===ts?null:Nt.getPrimaries(M.colorSpace),ne=M.colorSpace===ts||I===X?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ne);let fe=M.isCompressedTexture||M.image[0].isCompressedTexture,ue=M.image[0]&&M.image[0].isDataTexture,xe=[];for(let _e=0;_e<6;_e++)!fe&&!ue?xe[_e]=g(M.image[_e],!0,s.maxCubemapSize):xe[_e]=ue?M.image[_e].image:M.image[_e],xe[_e]=Le(M,xe[_e]);let Ae=xe[0],De=r.convert(M.format,M.colorSpace),Ue=r.convert(M.type),ot=T(M.internalFormat,De,Ue,M.colorSpace),$=M.isVideoTexture!==!0,Ne=se.__version===void 0||H===!0,Be=re.dataReady,Ye=A(M,Ae);we(n.TEXTURE_CUBE_MAP,M);let Ee;if(fe){$&&Ne&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ye,ot,Ae.width,Ae.height);for(let _e=0;_e<6;_e++){Ee=xe[_e].mipmaps;for(let We=0;We<Ee.length;We++){let je=Ee[We];M.format!==Wn?De!==null?$?Be&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,We,0,0,je.width,je.height,De,je.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,We,ot,je.width,je.height,0,je.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):$?Be&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,We,0,0,je.width,je.height,De,Ue,je.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,We,ot,je.width,je.height,0,De,Ue,je.data)}}}else{if(Ee=M.mipmaps,$&&Ne){Ee.length>0&&Ye++;let _e=Fe(xe[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ye,ot,_e.width,_e.height)}for(let _e=0;_e<6;_e++)if(ue){$?Be&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,xe[_e].width,xe[_e].height,De,Ue,xe[_e].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,ot,xe[_e].width,xe[_e].height,0,De,Ue,xe[_e].data);for(let We=0;We<Ee.length;We++){let ut=Ee[We].image[_e].image;$?Be&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,We+1,0,0,ut.width,ut.height,De,Ue,ut.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,We+1,ot,ut.width,ut.height,0,De,Ue,ut.data)}}else{$?Be&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,De,Ue,xe[_e]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,ot,De,Ue,xe[_e]);for(let We=0;We<Ee.length;We++){let je=Ee[We];$?Be&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,We+1,0,0,De,Ue,je.image[_e]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,We+1,ot,De,Ue,je.image[_e])}}}m(M)&&f(n.TEXTURE_CUBE_MAP),se.__version=re.version,M.onUpdate&&M.onUpdate(M)}B.__version=M.version}function ve(B,M,j,H,re,se){let I=r.convert(j.format,j.colorSpace),X=r.convert(j.type),ne=T(j.internalFormat,I,X,j.colorSpace),fe=i.get(M),ue=i.get(j);if(ue.__renderTarget=M,!fe.__hasExternalTextures){let xe=Math.max(1,M.width>>se),Ae=Math.max(1,M.height>>se);re===n.TEXTURE_3D||re===n.TEXTURE_2D_ARRAY?t.texImage3D(re,se,ne,xe,Ae,M.depth,0,I,X,null):t.texImage2D(re,se,ne,xe,Ae,0,I,X,null)}t.bindFramebuffer(n.FRAMEBUFFER,B),le(M)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,H,re,ue.__webglTexture,0,ce(M)):(re===n.TEXTURE_2D||re>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&re<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,H,re,ue.__webglTexture,se),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Pe(B,M,j){if(n.bindRenderbuffer(n.RENDERBUFFER,B),M.depthBuffer){let H=M.depthTexture,re=H&&H.isDepthTexture?H.type:null,se=b(M.stencilBuffer,re),I=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,X=ce(M);le(M)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,X,se,M.width,M.height):j?n.renderbufferStorageMultisample(n.RENDERBUFFER,X,se,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,se,M.width,M.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,I,n.RENDERBUFFER,B)}else{let H=M.textures;for(let re=0;re<H.length;re++){let se=H[re],I=r.convert(se.format,se.colorSpace),X=r.convert(se.type),ne=T(se.internalFormat,I,X,se.colorSpace),fe=ce(M);j&&le(M)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,fe,ne,M.width,M.height):le(M)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,fe,ne,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,ne,M.width,M.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function W(B,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,B),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let H=i.get(M.depthTexture);H.__renderTarget=M,(!H.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),z(M.depthTexture,0);let re=H.__webglTexture,se=ce(M);if(M.depthTexture.format===Ur)le(M)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,re,0,se):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,re,0);else if(M.depthTexture.format===$r)le(M)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,re,0,se):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,re,0);else throw new Error("Unknown depthTexture format")}function ie(B){let M=i.get(B),j=B.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==B.depthTexture){let H=B.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),H){let re=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,H.removeEventListener("dispose",re)};H.addEventListener("dispose",re),M.__depthDisposeCallback=re}M.__boundDepthTexture=H}if(B.depthTexture&&!M.__autoAllocateDepthBuffer){if(j)throw new Error("target.depthTexture not supported in Cube render targets");let H=B.texture.mipmaps;H&&H.length>0?W(M.__webglFramebuffer[0],B):W(M.__webglFramebuffer,B)}else if(j){M.__webglDepthbuffer=[];for(let H=0;H<6;H++)if(t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[H]),M.__webglDepthbuffer[H]===void 0)M.__webglDepthbuffer[H]=n.createRenderbuffer(),Pe(M.__webglDepthbuffer[H],B,!1);else{let re=B.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,se=M.__webglDepthbuffer[H];n.bindRenderbuffer(n.RENDERBUFFER,se),n.framebufferRenderbuffer(n.FRAMEBUFFER,re,n.RENDERBUFFER,se)}}else{let H=B.texture.mipmaps;if(H&&H.length>0?t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=n.createRenderbuffer(),Pe(M.__webglDepthbuffer,B,!1);else{let re=B.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,se=M.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,se),n.framebufferRenderbuffer(n.FRAMEBUFFER,re,n.RENDERBUFFER,se)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function me(B,M,j){let H=i.get(B);M!==void 0&&ve(H.__webglFramebuffer,B,B.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),j!==void 0&&ie(B)}function x(B){let M=B.texture,j=i.get(B),H=i.get(M);B.addEventListener("dispose",D);let re=B.textures,se=B.isWebGLCubeRenderTarget===!0,I=re.length>1;if(I||(H.__webglTexture===void 0&&(H.__webglTexture=n.createTexture()),H.__version=M.version,o.memory.textures++),se){j.__webglFramebuffer=[];for(let X=0;X<6;X++)if(M.mipmaps&&M.mipmaps.length>0){j.__webglFramebuffer[X]=[];for(let ne=0;ne<M.mipmaps.length;ne++)j.__webglFramebuffer[X][ne]=n.createFramebuffer()}else j.__webglFramebuffer[X]=n.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){j.__webglFramebuffer=[];for(let X=0;X<M.mipmaps.length;X++)j.__webglFramebuffer[X]=n.createFramebuffer()}else j.__webglFramebuffer=n.createFramebuffer();if(I)for(let X=0,ne=re.length;X<ne;X++){let fe=i.get(re[X]);fe.__webglTexture===void 0&&(fe.__webglTexture=n.createTexture(),o.memory.textures++)}if(B.samples>0&&le(B)===!1){j.__webglMultisampledFramebuffer=n.createFramebuffer(),j.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,j.__webglMultisampledFramebuffer);for(let X=0;X<re.length;X++){let ne=re[X];j.__webglColorRenderbuffer[X]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,j.__webglColorRenderbuffer[X]);let fe=r.convert(ne.format,ne.colorSpace),ue=r.convert(ne.type),xe=T(ne.internalFormat,fe,ue,ne.colorSpace,B.isXRRenderTarget===!0),Ae=ce(B);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ae,xe,B.width,B.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+X,n.RENDERBUFFER,j.__webglColorRenderbuffer[X])}n.bindRenderbuffer(n.RENDERBUFFER,null),B.depthBuffer&&(j.__webglDepthRenderbuffer=n.createRenderbuffer(),Pe(j.__webglDepthRenderbuffer,B,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(se){t.bindTexture(n.TEXTURE_CUBE_MAP,H.__webglTexture),we(n.TEXTURE_CUBE_MAP,M);for(let X=0;X<6;X++)if(M.mipmaps&&M.mipmaps.length>0)for(let ne=0;ne<M.mipmaps.length;ne++)ve(j.__webglFramebuffer[X][ne],B,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+X,ne);else ve(j.__webglFramebuffer[X],B,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+X,0);m(M)&&f(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(I){for(let X=0,ne=re.length;X<ne;X++){let fe=re[X],ue=i.get(fe),xe=n.TEXTURE_2D;(B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(xe=B.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(xe,ue.__webglTexture),we(xe,fe),ve(j.__webglFramebuffer,B,fe,n.COLOR_ATTACHMENT0+X,xe,0),m(fe)&&f(xe)}t.unbindTexture()}else{let X=n.TEXTURE_2D;if((B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(X=B.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(X,H.__webglTexture),we(X,M),M.mipmaps&&M.mipmaps.length>0)for(let ne=0;ne<M.mipmaps.length;ne++)ve(j.__webglFramebuffer[ne],B,M,n.COLOR_ATTACHMENT0,X,ne);else ve(j.__webglFramebuffer,B,M,n.COLOR_ATTACHMENT0,X,0);m(M)&&f(X),t.unbindTexture()}B.depthBuffer&&ie(B)}function te(B){let M=B.textures;for(let j=0,H=M.length;j<H;j++){let re=M[j];if(m(re)){let se=_(B),I=i.get(re).__webglTexture;t.bindTexture(se,I),f(se),t.unbindTexture()}}}let Se=[],V=[];function J(B){if(B.samples>0){if(le(B)===!1){let M=B.textures,j=B.width,H=B.height,re=n.COLOR_BUFFER_BIT,se=B.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,I=i.get(B),X=M.length>1;if(X)for(let fe=0;fe<M.length;fe++)t.bindFramebuffer(n.FRAMEBUFFER,I.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+fe,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,I.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+fe,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,I.__webglMultisampledFramebuffer);let ne=B.texture.mipmaps;ne&&ne.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,I.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,I.__webglFramebuffer);for(let fe=0;fe<M.length;fe++){if(B.resolveDepthBuffer&&(B.depthBuffer&&(re|=n.DEPTH_BUFFER_BIT),B.stencilBuffer&&B.resolveStencilBuffer&&(re|=n.STENCIL_BUFFER_BIT)),X){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,I.__webglColorRenderbuffer[fe]);let ue=i.get(M[fe]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ue,0)}n.blitFramebuffer(0,0,j,H,0,0,j,H,re,n.NEAREST),l===!0&&(Se.length=0,V.length=0,Se.push(n.COLOR_ATTACHMENT0+fe),B.depthBuffer&&B.resolveDepthBuffer===!1&&(Se.push(se),V.push(se),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,V)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Se))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),X)for(let fe=0;fe<M.length;fe++){t.bindFramebuffer(n.FRAMEBUFFER,I.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+fe,n.RENDERBUFFER,I.__webglColorRenderbuffer[fe]);let ue=i.get(M[fe]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,I.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+fe,n.TEXTURE_2D,ue,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,I.__webglMultisampledFramebuffer)}else if(B.depthBuffer&&B.resolveDepthBuffer===!1&&l){let M=B.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[M])}}}function ce(B){return Math.min(s.maxSamples,B.samples)}function le(B){let M=i.get(B);return B.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Oe(B){let M=o.render.frame;u.get(B)!==M&&(u.set(B,M),B.update())}function Le(B,M){let j=B.colorSpace,H=B.format,re=B.type;return B.isCompressedTexture===!0||B.isVideoTexture===!0||j!==Vs&&j!==ts&&(Nt.getTransfer(j)===zt?(H!==Wn||re!==fi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",j)),M}function Fe(B){return typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement?(c.width=B.naturalWidth||B.width,c.height=B.naturalHeight||B.height):typeof VideoFrame<"u"&&B instanceof VideoFrame?(c.width=B.displayWidth,c.height=B.displayHeight):(c.width=B.width,c.height=B.height),c}this.allocateTextureUnit=U,this.resetTextureUnits=G,this.setTexture2D=z,this.setTexture2DArray=F,this.setTexture3D=Y,this.setTextureCube=k,this.rebindTextures=me,this.setupRenderTarget=x,this.updateRenderTargetMipmap=te,this.updateMultisampleRenderTarget=J,this.setupDepthRenderbuffer=ie,this.setupFrameBufferTexture=ve,this.useMultisampledRTT=le}function LM(n,e){function t(i,s=ts){let r,o=Nt.getTransfer(s);if(i===fi)return n.UNSIGNED_BYTE;if(i===cl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===ll)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Jh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Zh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===$h)return n.BYTE;if(i===Kh)return n.SHORT;if(i===qr)return n.UNSIGNED_SHORT;if(i===al)return n.INT;if(i===jn)return n.UNSIGNED_INT;if(i===pi)return n.FLOAT;if(i===Xr)return n.HALF_FLOAT;if(i===jh)return n.ALPHA;if(i===Qh)return n.RGB;if(i===Wn)return n.RGBA;if(i===Ur)return n.DEPTH_COMPONENT;if(i===$r)return n.DEPTH_STENCIL;if(i===ed)return n.RED;if(i===ul)return n.RED_INTEGER;if(i===td)return n.RG;if(i===hl)return n.RG_INTEGER;if(i===dl)return n.RGBA_INTEGER;if(i===ca||i===la||i===ua||i===ha)if(o===zt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ca)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===la)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ua)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ha)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ca)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===la)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ua)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ha)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===fl||i===pl||i===ml||i===gl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===fl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===pl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ml)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===gl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===yl||i===vl||i===xl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===yl||i===vl)return o===zt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===xl)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===_l||i===bl||i===Sl||i===Ml||i===wl||i===Tl||i===El||i===Al||i===Rl||i===Cl||i===Pl||i===Il||i===Dl||i===Ll)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===_l)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===bl)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Sl)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ml)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===wl)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Tl)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===El)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Al)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Rl)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Cl)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Pl)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Il)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Dl)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ll)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ul||i===Fl||i===Nl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Ul)return o===zt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Fl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Nl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Bl||i===kl||i===Ol||i===zl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Bl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===kl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ol)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===zl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Yr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var UM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,FM=`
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

}`,Md=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Qo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new en({vertexShader:UM,fragmentShader:FM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Jt(new di(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},wd=class extends Yi{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,d=null,h=null,p=null,y=null,g=typeof XRWebGLBinding<"u",m=new Md,f={},_=t.getContextAttributes(),T=null,b=null,A=[],C=[],D=new xt,P=null,v=new Sn;v.viewport=new qt;let S=new Sn;S.viewport=new qt;let L=[v,S],G=new Jc,U=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ee){let K=A[ee];return K===void 0&&(K=new kr,A[ee]=K),K.getTargetRaySpace()},this.getControllerGrip=function(ee){let K=A[ee];return K===void 0&&(K=new kr,A[ee]=K),K.getGripSpace()},this.getHand=function(ee){let K=A[ee];return K===void 0&&(K=new kr,A[ee]=K),K.getHandSpace()};function z(ee){let K=C.indexOf(ee.inputSource);if(K===-1)return;let ve=A[K];ve!==void 0&&(ve.update(ee.inputSource,ee.frame,c||o),ve.dispatchEvent({type:ee.type,data:ee.inputSource}))}function F(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",F),s.removeEventListener("inputsourceschange",Y);for(let ee=0;ee<A.length;ee++){let K=C[ee];K!==null&&(C[ee]=null,A[ee].disconnect(K))}U=null,N=null,m.reset();for(let ee in f)delete f[ee];e.setRenderTarget(T),p=null,h=null,d=null,s=null,b=null,Te.stop(),i.isPresenting=!1,e.setPixelRatio(P),e.setSize(D.width,D.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ee){r=ee,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ee){a=ee,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(ee){c=ee},this.getBaseLayer=function(){return h!==null?h:p},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return y},this.getSession=function(){return s},this.setSession=async function(ee){if(s=ee,s!==null){if(T=e.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",F),s.addEventListener("inputsourceschange",Y),_.xrCompatible!==!0&&await t.makeXRCompatible(),P=e.getPixelRatio(),e.getSize(D),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let ve=null,Pe=null,W=null;_.depth&&(W=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ve=_.stencil?$r:Ur,Pe=_.stencil?Yr:jn);let ie={colorFormat:t.RGBA8,depthFormat:W,scaleFactor:r};d=this.getBinding(),h=d.createProjectionLayer(ie),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),b=new Fn(h.textureWidth,h.textureHeight,{format:Wn,type:fi,depthTexture:new Ji(h.textureWidth,h.textureHeight,Pe,void 0,void 0,void 0,void 0,void 0,void 0,ve),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}else{let ve={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,ve),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),b=new Fn(p.framebufferWidth,p.framebufferHeight,{format:Wn,type:fi,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Te.setContext(s),Te.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Y(ee){for(let K=0;K<ee.removed.length;K++){let ve=ee.removed[K],Pe=C.indexOf(ve);Pe>=0&&(C[Pe]=null,A[Pe].disconnect(ve))}for(let K=0;K<ee.added.length;K++){let ve=ee.added[K],Pe=C.indexOf(ve);if(Pe===-1){for(let ie=0;ie<A.length;ie++)if(ie>=C.length){C.push(ve),Pe=ie;break}else if(C[ie]===null){C[ie]=ve,Pe=ie;break}if(Pe===-1)break}let W=A[Pe];W&&W.connect(ve)}}let k=new he,q=new he;function Q(ee,K,ve){k.setFromMatrixPosition(K.matrixWorld),q.setFromMatrixPosition(ve.matrixWorld);let Pe=k.distanceTo(q),W=K.projectionMatrix.elements,ie=ve.projectionMatrix.elements,me=W[14]/(W[10]-1),x=W[14]/(W[10]+1),te=(W[9]+1)/W[5],Se=(W[9]-1)/W[5],V=(W[8]-1)/W[0],J=(ie[8]+1)/ie[0],ce=me*V,le=me*J,Oe=Pe/(-V+J),Le=Oe*-V;if(K.matrixWorld.decompose(ee.position,ee.quaternion,ee.scale),ee.translateX(Le),ee.translateZ(Oe),ee.matrixWorld.compose(ee.position,ee.quaternion,ee.scale),ee.matrixWorldInverse.copy(ee.matrixWorld).invert(),W[10]===-1)ee.projectionMatrix.copy(K.projectionMatrix),ee.projectionMatrixInverse.copy(K.projectionMatrixInverse);else{let Fe=me+Oe,B=x+Oe,M=ce-Le,j=le+(Pe-Le),H=te*x/B*Fe,re=Se*x/B*Fe;ee.projectionMatrix.makePerspective(M,j,H,re,Fe,B),ee.projectionMatrixInverse.copy(ee.projectionMatrix).invert()}}function Me(ee,K){K===null?ee.matrixWorld.copy(ee.matrix):ee.matrixWorld.multiplyMatrices(K.matrixWorld,ee.matrix),ee.matrixWorldInverse.copy(ee.matrixWorld).invert()}this.updateCamera=function(ee){if(s===null)return;let K=ee.near,ve=ee.far;m.texture!==null&&(m.depthNear>0&&(K=m.depthNear),m.depthFar>0&&(ve=m.depthFar)),G.near=S.near=v.near=K,G.far=S.far=v.far=ve,(U!==G.near||N!==G.far)&&(s.updateRenderState({depthNear:G.near,depthFar:G.far}),U=G.near,N=G.far),G.layers.mask=ee.layers.mask|6,v.layers.mask=G.layers.mask&3,S.layers.mask=G.layers.mask&5;let Pe=ee.parent,W=G.cameras;Me(G,Pe);for(let ie=0;ie<W.length;ie++)Me(W[ie],Pe);W.length===2?Q(G,v,S):G.projectionMatrix.copy(v.projectionMatrix),we(ee,G,Pe)};function we(ee,K,ve){ve===null?ee.matrix.copy(K.matrixWorld):(ee.matrix.copy(ve.matrixWorld),ee.matrix.invert(),ee.matrix.multiply(K.matrixWorld)),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.updateMatrixWorld(!0),ee.projectionMatrix.copy(K.projectionMatrix),ee.projectionMatrixInverse.copy(K.projectionMatrixInverse),ee.isPerspectiveCamera&&(ee.fov=Ic*2*Math.atan(1/ee.projectionMatrix.elements[5]),ee.zoom=1)}this.getCamera=function(){return G},this.getFoveation=function(){if(!(h===null&&p===null))return l},this.setFoveation=function(ee){l=ee,h!==null&&(h.fixedFoveation=ee),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=ee)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(G)},this.getCameraTexture=function(ee){return f[ee]};let Ce=null;function ye(ee,K){if(u=K.getViewerPose(c||o),y=K,u!==null){let ve=u.views;p!==null&&(e.setRenderTargetFramebuffer(b,p.framebuffer),e.setRenderTarget(b));let Pe=!1;ve.length!==G.cameras.length&&(G.cameras.length=0,Pe=!0);for(let x=0;x<ve.length;x++){let te=ve[x],Se=null;if(p!==null)Se=p.getViewport(te);else{let J=d.getViewSubImage(h,te);Se=J.viewport,x===0&&(e.setRenderTargetTextures(b,J.colorTexture,J.depthStencilTexture),e.setRenderTarget(b))}let V=L[x];V===void 0&&(V=new Sn,V.layers.enable(x),V.viewport=new qt,L[x]=V),V.matrix.fromArray(te.transform.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale),V.projectionMatrix.fromArray(te.projectionMatrix),V.projectionMatrixInverse.copy(V.projectionMatrix).invert(),V.viewport.set(Se.x,Se.y,Se.width,Se.height),x===0&&(G.matrix.copy(V.matrix),G.matrix.decompose(G.position,G.quaternion,G.scale)),Pe===!0&&G.cameras.push(V)}let W=s.enabledFeatures;if(W&&W.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&g){d=i.getBinding();let x=d.getDepthInformation(ve[0]);x&&x.isValid&&x.texture&&m.init(x,s.renderState)}if(W&&W.includes("camera-access")&&g){e.state.unbindTexture(),d=i.getBinding();for(let x=0;x<ve.length;x++){let te=ve[x].camera;if(te){let Se=f[te];Se||(Se=new Qo,f[te]=Se);let V=d.getCameraImage(te);Se.sourceTexture=V}}}}for(let ve=0;ve<A.length;ve++){let Pe=C[ve],W=A[ve];Pe!==null&&W!==void 0&&W.update(Pe,K,c||o)}Ce&&Ce(ee,K),K.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:K}),y=null}let Te=new Qm;Te.setAnimationLoop(ye),this.setAnimationLoop=function(ee){Ce=ee},this.dispose=function(){}}},js=new hi,NM=new Ut;function BM(n,e){function t(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function i(m,f){f.color.getRGB(m.fogColor.value,ad(n)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function s(m,f,_,T,b){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(m,f):f.isMeshToonMaterial?(r(m,f),d(m,f)):f.isMeshPhongMaterial?(r(m,f),u(m,f)):f.isMeshStandardMaterial?(r(m,f),h(m,f),f.isMeshPhysicalMaterial&&p(m,f,b)):f.isMeshMatcapMaterial?(r(m,f),y(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),g(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(o(m,f),f.isLineDashedMaterial&&a(m,f)):f.isPointsMaterial?l(m,f,_,T):f.isSpriteMaterial?c(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,t(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===Dn&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,t(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===Dn&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,t(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,t(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let _=e.get(f),T=_.envMap,b=_.envMapRotation;T&&(m.envMap.value=T,js.copy(b),js.x*=-1,js.y*=-1,js.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(js.y*=-1,js.z*=-1),m.envMapRotation.value.setFromMatrix4(NM.makeRotationFromEuler(js)),m.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,m.aoMapTransform))}function o(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform))}function a(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,_,T){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*_,m.scale.value=T*.5,f.map&&(m.map.value=f.map,t(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function u(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function d(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function h(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,_){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Dn&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,m.specularIntensityMapTransform))}function y(m,f){f.matcap&&(m.matcap.value=f.matcap)}function g(m,f){let _=e.get(f).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function kM(n,e,t,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,T){let b=T.program;i.uniformBlockBinding(_,b)}function c(_,T){let b=s[_.id];b===void 0&&(y(_),b=u(_),s[_.id]=b,_.addEventListener("dispose",m));let A=T.program;i.updateUBOMapping(_,A);let C=e.render.frame;r[_.id]!==C&&(h(_),r[_.id]=C)}function u(_){let T=d();_.__bindingPointIndex=T;let b=n.createBuffer(),A=_.__size,C=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,b),n.bufferData(n.UNIFORM_BUFFER,A,C),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,T,b),b}function d(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(_){let T=s[_.id],b=_.uniforms,A=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,T);for(let C=0,D=b.length;C<D;C++){let P=Array.isArray(b[C])?b[C]:[b[C]];for(let v=0,S=P.length;v<S;v++){let L=P[v];if(p(L,C,v,A)===!0){let G=L.__offset,U=Array.isArray(L.value)?L.value:[L.value],N=0;for(let z=0;z<U.length;z++){let F=U[z],Y=g(F);typeof F=="number"||typeof F=="boolean"?(L.__data[0]=F,n.bufferSubData(n.UNIFORM_BUFFER,G+N,L.__data)):F.isMatrix3?(L.__data[0]=F.elements[0],L.__data[1]=F.elements[1],L.__data[2]=F.elements[2],L.__data[3]=0,L.__data[4]=F.elements[3],L.__data[5]=F.elements[4],L.__data[6]=F.elements[5],L.__data[7]=0,L.__data[8]=F.elements[6],L.__data[9]=F.elements[7],L.__data[10]=F.elements[8],L.__data[11]=0):(F.toArray(L.__data,N),N+=Y.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,G,L.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(_,T,b,A){let C=_.value,D=T+"_"+b;if(A[D]===void 0)return typeof C=="number"||typeof C=="boolean"?A[D]=C:A[D]=C.clone(),!0;{let P=A[D];if(typeof C=="number"||typeof C=="boolean"){if(P!==C)return A[D]=C,!0}else if(P.equals(C)===!1)return P.copy(C),!0}return!1}function y(_){let T=_.uniforms,b=0,A=16;for(let D=0,P=T.length;D<P;D++){let v=Array.isArray(T[D])?T[D]:[T[D]];for(let S=0,L=v.length;S<L;S++){let G=v[S],U=Array.isArray(G.value)?G.value:[G.value];for(let N=0,z=U.length;N<z;N++){let F=U[N],Y=g(F),k=b%A,q=k%Y.boundary,Q=k+q;b+=q,Q!==0&&A-Q<Y.storage&&(b+=A-Q),G.__data=new Float32Array(Y.storage/Float32Array.BYTES_PER_ELEMENT),G.__offset=b,b+=Y.storage}}}let C=b%A;return C>0&&(b+=A-C),_.__size=b,_.__cache={},this}function g(_){let T={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(T.boundary=4,T.storage=4):_.isVector2?(T.boundary=8,T.storage=8):_.isVector3||_.isColor?(T.boundary=16,T.storage=12):_.isVector4?(T.boundary=16,T.storage=16):_.isMatrix3?(T.boundary=48,T.storage=48):_.isMatrix4?(T.boundary=64,T.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),T}function m(_){let T=_.target;T.removeEventListener("dispose",m);let b=o.indexOf(T.__bindingPointIndex);o.splice(b,1),n.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function f(){for(let _ in s)n.deleteBuffer(s[_]);o=[],s={},r={}}return{bind:l,update:c,dispose:f}}var ql=class{constructor(e={}){let{canvas:t=wm(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;let y=new Uint32Array(4),g=new Int32Array(4),m=null,f=null,_=[],T=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=es,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let b=this,A=!1;this._outputColorSpace=vn;let C=0,D=0,P=null,v=-1,S=null,L=new qt,G=new qt,U=null,N=new bt(0),z=0,F=t.width,Y=t.height,k=1,q=null,Q=null,Me=new qt(0,0,F,Y),we=new qt(0,0,F,Y),Ce=!1,ye=new Vr,Te=!1,ee=!1,K=new Ut,ve=new he,Pe=new qt,W={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ie=!1;function me(){return P===null?k:1}let x=i;function te(R,Z){return t.getContext(R,Z)}try{let R={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",Be,!1),t.addEventListener("webglcontextrestored",Ye,!1),t.addEventListener("webglcontextcreationerror",Ee,!1),x===null){let Z="webgl2";if(x=te(Z,R),x===null)throw te(Z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let Se,V,J,ce,le,Oe,Le,Fe,B,M,j,H,re,se,I,X,ne,fe,ue,xe,Ae,De,Ue,ot;function $(){Se=new nS(x),Se.init(),De=new LM(x,Se),V=new Kb(x,Se,e,De),J=new IM(x,Se),V.reversedDepthBuffer&&h&&J.buffers.depth.setReversed(!0),ce=new rS(x),le=new vM,Oe=new DM(x,Se,J,le,V,De,ce),Le=new Zb(b),Fe=new tS(b),B=new hx(x),Ue=new Yb(x,B),M=new iS(x,B,ce,Ue),j=new aS(x,M,B,ce),ue=new oS(x,V,Oe),X=new Jb(le),H=new yM(b,Le,Fe,Se,V,Ue,X),re=new BM(b,le),se=new _M,I=new EM(Se),fe=new Xb(b,Le,Fe,J,j,p,l),ne=new CM(b,j,V),ot=new kM(x,ce,V,J),xe=new $b(x,Se,ce),Ae=new sS(x,Se,ce),ce.programs=H.programs,b.capabilities=V,b.extensions=Se,b.properties=le,b.renderLists=se,b.shadowMap=ne,b.state=J,b.info=ce}$();let Ne=new wd(b,x);this.xr=Ne,this.getContext=function(){return x},this.getContextAttributes=function(){return x.getContextAttributes()},this.forceContextLoss=function(){let R=Se.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=Se.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(R){R!==void 0&&(k=R,this.setSize(F,Y,!1))},this.getSize=function(R){return R.set(F,Y)},this.setSize=function(R,Z,ge=!0){if(Ne.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}F=R,Y=Z,t.width=Math.floor(R*k),t.height=Math.floor(Z*k),ge===!0&&(t.style.width=R+"px",t.style.height=Z+"px"),this.setViewport(0,0,R,Z)},this.getDrawingBufferSize=function(R){return R.set(F*k,Y*k).floor()},this.setDrawingBufferSize=function(R,Z,ge){F=R,Y=Z,k=ge,t.width=Math.floor(R*ge),t.height=Math.floor(Z*ge),this.setViewport(0,0,R,Z)},this.getCurrentViewport=function(R){return R.copy(L)},this.getViewport=function(R){return R.copy(Me)},this.setViewport=function(R,Z,ge,be){R.isVector4?Me.set(R.x,R.y,R.z,R.w):Me.set(R,Z,ge,be),J.viewport(L.copy(Me).multiplyScalar(k).round())},this.getScissor=function(R){return R.copy(we)},this.setScissor=function(R,Z,ge,be){R.isVector4?we.set(R.x,R.y,R.z,R.w):we.set(R,Z,ge,be),J.scissor(G.copy(we).multiplyScalar(k).round())},this.getScissorTest=function(){return Ce},this.setScissorTest=function(R){J.setScissorTest(Ce=R)},this.setOpaqueSort=function(R){q=R},this.setTransparentSort=function(R){Q=R},this.getClearColor=function(R){return R.copy(fe.getClearColor())},this.setClearColor=function(){fe.setClearColor(...arguments)},this.getClearAlpha=function(){return fe.getClearAlpha()},this.setClearAlpha=function(){fe.setClearAlpha(...arguments)},this.clear=function(R=!0,Z=!0,ge=!0){let be=0;if(R){let oe=!1;if(P!==null){let ze=P.texture.format;oe=ze===dl||ze===hl||ze===ul}if(oe){let ze=P.texture.type,Qe=ze===fi||ze===jn||ze===qr||ze===Yr||ze===cl||ze===ll,rt=fe.getClearColor(),nt=fe.getClearAlpha(),mt=rt.r,lt=rt.g,dt=rt.b;Qe?(y[0]=mt,y[1]=lt,y[2]=dt,y[3]=nt,x.clearBufferuiv(x.COLOR,0,y)):(g[0]=mt,g[1]=lt,g[2]=dt,g[3]=nt,x.clearBufferiv(x.COLOR,0,g))}else be|=x.COLOR_BUFFER_BIT}Z&&(be|=x.DEPTH_BUFFER_BIT),ge&&(be|=x.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),x.clear(be)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Be,!1),t.removeEventListener("webglcontextrestored",Ye,!1),t.removeEventListener("webglcontextcreationerror",Ee,!1),fe.dispose(),se.dispose(),I.dispose(),le.dispose(),Le.dispose(),Fe.dispose(),j.dispose(),Ue.dispose(),ot.dispose(),H.dispose(),Ne.dispose(),Ne.removeEventListener("sessionstart",w),Ne.removeEventListener("sessionend",pe),de.stop()};function Be(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function Ye(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;let R=ce.autoReset,Z=ne.enabled,ge=ne.autoUpdate,be=ne.needsUpdate,oe=ne.type;$(),ce.autoReset=R,ne.enabled=Z,ne.autoUpdate=ge,ne.needsUpdate=be,ne.type=oe}function Ee(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function _e(R){let Z=R.target;Z.removeEventListener("dispose",_e),We(Z)}function We(R){je(R),le.remove(R)}function je(R){let Z=le.get(R).programs;Z!==void 0&&(Z.forEach(function(ge){H.releaseProgram(ge)}),R.isShaderMaterial&&H.releaseShaderCache(R))}this.renderBufferDirect=function(R,Z,ge,be,oe,ze){Z===null&&(Z=W);let Qe=oe.isMesh&&oe.matrixWorld.determinant()<0,rt=st(R,Z,ge,be,oe);J.setMaterial(be,Qe);let nt=ge.index,mt=1;if(be.wireframe===!0){if(nt=M.getWireframeAttribute(ge),nt===void 0)return;mt=2}let lt=ge.drawRange,dt=ge.attributes.position,wt=lt.start*mt,at=(lt.start+lt.count)*mt;ze!==null&&(wt=Math.max(wt,ze.start*mt),at=Math.min(at,(ze.start+ze.count)*mt)),nt!==null?(wt=Math.max(wt,0),at=Math.min(at,nt.count)):dt!=null&&(wt=Math.max(wt,0),at=Math.min(at,dt.count));let Ht=at-wt;if(Ht<0||Ht===1/0)return;Ue.setup(oe,be,rt,ge,nt);let It,Rt=xe;if(nt!==null&&(It=B.get(nt),Rt=Ae,Rt.setIndex(It)),oe.isMesh)be.wireframe===!0?(J.setLineWidth(be.wireframeLinewidth*me()),Rt.setMode(x.LINES)):Rt.setMode(x.TRIANGLES);else if(oe.isLine){let ft=be.linewidth;ft===void 0&&(ft=1),J.setLineWidth(ft*me()),oe.isLineSegments?Rt.setMode(x.LINES):oe.isLineLoop?Rt.setMode(x.LINE_LOOP):Rt.setMode(x.LINE_STRIP)}else oe.isPoints?Rt.setMode(x.POINTS):oe.isSprite&&Rt.setMode(x.TRIANGLES);if(oe.isBatchedMesh)if(oe._multiDrawInstances!==null)Fr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Rt.renderMultiDrawInstances(oe._multiDrawStarts,oe._multiDrawCounts,oe._multiDrawCount,oe._multiDrawInstances);else if(Se.get("WEBGL_multi_draw"))Rt.renderMultiDraw(oe._multiDrawStarts,oe._multiDrawCounts,oe._multiDrawCount);else{let ft=oe._multiDrawStarts,Ot=oe._multiDrawCounts,Ct=oe._multiDrawCount,tn=nt?B.get(nt).bytesPerElement:1,oi=le.get(be).currentProgram.getUniforms();for(let Bt=0;Bt<Ct;Bt++)oi.setValue(x,"_gl_DrawID",Bt),Rt.render(ft[Bt]/tn,Ot[Bt])}else if(oe.isInstancedMesh)Rt.renderInstances(wt,Ht,oe.count);else if(ge.isInstancedBufferGeometry){let ft=ge._maxInstanceCount!==void 0?ge._maxInstanceCount:1/0,Ot=Math.min(ge.instanceCount,ft);Rt.renderInstances(wt,Ht,Ot)}else Rt.render(wt,Ht)};function ut(R,Z,ge){R.transparent===!0&&R.side===Gn&&R.forceSinglePass===!1?(R.side=Dn,R.needsUpdate=!0,Ke(R,Z,ge),R.side=Xi,R.needsUpdate=!0,Ke(R,Z,ge),R.side=Gn):Ke(R,Z,ge)}this.compile=function(R,Z,ge=null){ge===null&&(ge=R),f=I.get(ge),f.init(Z),T.push(f),ge.traverseVisible(function(oe){oe.isLight&&oe.layers.test(Z.layers)&&(f.pushLight(oe),oe.castShadow&&f.pushShadow(oe))}),R!==ge&&R.traverseVisible(function(oe){oe.isLight&&oe.layers.test(Z.layers)&&(f.pushLight(oe),oe.castShadow&&f.pushShadow(oe))}),f.setupLights();let be=new Set;return R.traverse(function(oe){if(!(oe.isMesh||oe.isPoints||oe.isLine||oe.isSprite))return;let ze=oe.material;if(ze)if(Array.isArray(ze))for(let Qe=0;Qe<ze.length;Qe++){let rt=ze[Qe];ut(rt,ge,oe),be.add(rt)}else ut(ze,ge,oe),be.add(ze)}),f=T.pop(),be},this.compileAsync=function(R,Z,ge=null){let be=this.compile(R,Z,ge);return new Promise(oe=>{function ze(){if(be.forEach(function(Qe){le.get(Qe).currentProgram.isReady()&&be.delete(Qe)}),be.size===0){oe(R);return}setTimeout(ze,10)}Se.get("KHR_parallel_shader_compile")!==null?ze():setTimeout(ze,10)})};let ht=null;function Dt(R){ht&&ht(R)}function w(){de.stop()}function pe(){de.start()}let de=new Qm;de.setAnimationLoop(Dt),typeof self<"u"&&de.setContext(self),this.setAnimationLoop=function(R){ht=R,Ne.setAnimationLoop(R),R===null?de.stop():de.start()},Ne.addEventListener("sessionstart",w),Ne.addEventListener("sessionend",pe),this.render=function(R,Z){if(Z!==void 0&&Z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),Z.parent===null&&Z.matrixWorldAutoUpdate===!0&&Z.updateMatrixWorld(),Ne.enabled===!0&&Ne.isPresenting===!0&&(Ne.cameraAutoUpdate===!0&&Ne.updateCamera(Z),Z=Ne.getCamera()),R.isScene===!0&&R.onBeforeRender(b,R,Z,P),f=I.get(R,T.length),f.init(Z),T.push(f),K.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),ye.setFromProjectionMatrix(K,ui,Z.reversedDepth),ee=this.localClippingEnabled,Te=X.init(this.clippingPlanes,ee),m=se.get(R,_.length),m.init(),_.push(m),Ne.enabled===!0&&Ne.isPresenting===!0){let ze=b.xr.getDepthSensingMesh();ze!==null&&Re(ze,Z,-1/0,b.sortObjects)}Re(R,Z,0,b.sortObjects),m.finish(),b.sortObjects===!0&&m.sort(q,Q),ie=Ne.enabled===!1||Ne.isPresenting===!1||Ne.hasDepthSensing()===!1,ie&&fe.addToRenderList(m,R),this.info.render.frame++,Te===!0&&X.beginShadows();let ge=f.state.shadowsArray;ne.render(ge,R,Z),Te===!0&&X.endShadows(),this.info.autoReset===!0&&this.info.reset();let be=m.opaque,oe=m.transmissive;if(f.setupLights(),Z.isArrayCamera){let ze=Z.cameras;if(oe.length>0)for(let Qe=0,rt=ze.length;Qe<rt;Qe++){let nt=ze[Qe];He(be,oe,R,nt)}ie&&fe.render(R);for(let Qe=0,rt=ze.length;Qe<rt;Qe++){let nt=ze[Qe];Ie(m,R,nt,nt.viewport)}}else oe.length>0&&He(be,oe,R,Z),ie&&fe.render(R),Ie(m,R,Z);P!==null&&D===0&&(Oe.updateMultisampleRenderTarget(P),Oe.updateRenderTargetMipmap(P)),R.isScene===!0&&R.onAfterRender(b,R,Z),Ue.resetDefaultState(),v=-1,S=null,T.pop(),T.length>0?(f=T[T.length-1],Te===!0&&X.setGlobalState(b.clippingPlanes,f.state.camera)):f=null,_.pop(),_.length>0?m=_[_.length-1]:m=null};function Re(R,Z,ge,be){if(R.visible===!1)return;if(R.layers.test(Z.layers)){if(R.isGroup)ge=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(Z);else if(R.isLight)f.pushLight(R),R.castShadow&&f.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||ye.intersectsSprite(R)){be&&Pe.setFromMatrixPosition(R.matrixWorld).applyMatrix4(K);let Qe=j.update(R),rt=R.material;rt.visible&&m.push(R,Qe,rt,ge,Pe.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||ye.intersectsObject(R))){let Qe=j.update(R),rt=R.material;if(be&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Pe.copy(R.boundingSphere.center)):(Qe.boundingSphere===null&&Qe.computeBoundingSphere(),Pe.copy(Qe.boundingSphere.center)),Pe.applyMatrix4(R.matrixWorld).applyMatrix4(K)),Array.isArray(rt)){let nt=Qe.groups;for(let mt=0,lt=nt.length;mt<lt;mt++){let dt=nt[mt],wt=rt[dt.materialIndex];wt&&wt.visible&&m.push(R,Qe,wt,ge,Pe.z,dt)}}else rt.visible&&m.push(R,Qe,rt,ge,Pe.z,null)}}let ze=R.children;for(let Qe=0,rt=ze.length;Qe<rt;Qe++)Re(ze[Qe],Z,ge,be)}function Ie(R,Z,ge,be){let oe=R.opaque,ze=R.transmissive,Qe=R.transparent;f.setupLightsView(ge),Te===!0&&X.setGlobalState(b.clippingPlanes,ge),be&&J.viewport(L.copy(be)),oe.length>0&&qe(oe,Z,ge),ze.length>0&&qe(ze,Z,ge),Qe.length>0&&qe(Qe,Z,ge),J.buffers.depth.setTest(!0),J.buffers.depth.setMask(!0),J.buffers.color.setMask(!0),J.setPolygonOffset(!1)}function He(R,Z,ge,be){if((ge.isScene===!0?ge.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[be.id]===void 0&&(f.state.transmissionRenderTarget[be.id]=new Fn(1,1,{generateMipmaps:!0,type:Se.has("EXT_color_buffer_half_float")||Se.has("EXT_color_buffer_float")?Xr:fi,minFilter:Zn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Nt.workingColorSpace}));let ze=f.state.transmissionRenderTarget[be.id],Qe=be.viewport||L;ze.setSize(Qe.z*b.transmissionResolutionScale,Qe.w*b.transmissionResolutionScale);let rt=b.getRenderTarget(),nt=b.getActiveCubeFace(),mt=b.getActiveMipmapLevel();b.setRenderTarget(ze),b.getClearColor(N),z=b.getClearAlpha(),z<1&&b.setClearColor(16777215,.5),b.clear(),ie&&fe.render(ge);let lt=b.toneMapping;b.toneMapping=es;let dt=be.viewport;if(be.viewport!==void 0&&(be.viewport=void 0),f.setupLightsView(be),Te===!0&&X.setGlobalState(b.clippingPlanes,be),qe(R,ge,be),Oe.updateMultisampleRenderTarget(ze),Oe.updateRenderTargetMipmap(ze),Se.has("WEBGL_multisampled_render_to_texture")===!1){let wt=!1;for(let at=0,Ht=Z.length;at<Ht;at++){let It=Z[at],Rt=It.object,ft=It.geometry,Ot=It.material,Ct=It.group;if(Ot.side===Gn&&Rt.layers.test(be.layers)){let tn=Ot.side;Ot.side=Dn,Ot.needsUpdate=!0,Ze(Rt,ge,be,ft,Ot,Ct),Ot.side=tn,Ot.needsUpdate=!0,wt=!0}}wt===!0&&(Oe.updateMultisampleRenderTarget(ze),Oe.updateRenderTargetMipmap(ze))}b.setRenderTarget(rt,nt,mt),b.setClearColor(N,z),dt!==void 0&&(be.viewport=dt),b.toneMapping=lt}function qe(R,Z,ge){let be=Z.isScene===!0?Z.overrideMaterial:null;for(let oe=0,ze=R.length;oe<ze;oe++){let Qe=R[oe],rt=Qe.object,nt=Qe.geometry,mt=Qe.group,lt=Qe.material;lt.allowOverride===!0&&be!==null&&(lt=be),rt.layers.test(ge.layers)&&Ze(rt,Z,ge,nt,lt,mt)}}function Ze(R,Z,ge,be,oe,ze){R.onBeforeRender(b,Z,ge,be,oe,ze),R.modelViewMatrix.multiplyMatrices(ge.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),oe.onBeforeRender(b,Z,ge,be,R,ze),oe.transparent===!0&&oe.side===Gn&&oe.forceSinglePass===!1?(oe.side=Dn,oe.needsUpdate=!0,b.renderBufferDirect(ge,Z,be,oe,R,ze),oe.side=Xi,oe.needsUpdate=!0,b.renderBufferDirect(ge,Z,be,oe,R,ze),oe.side=Gn):b.renderBufferDirect(ge,Z,be,oe,R,ze),R.onAfterRender(b,Z,ge,be,oe,ze)}function Ke(R,Z,ge){Z.isScene!==!0&&(Z=W);let be=le.get(R),oe=f.state.lights,ze=f.state.shadowsArray,Qe=oe.state.version,rt=H.getParameters(R,oe.state,ze,Z,ge),nt=H.getProgramCacheKey(rt),mt=be.programs;be.environment=R.isMeshStandardMaterial?Z.environment:null,be.fog=Z.fog,be.envMap=(R.isMeshStandardMaterial?Fe:Le).get(R.envMap||be.environment),be.envMapRotation=be.environment!==null&&R.envMap===null?Z.environmentRotation:R.envMapRotation,mt===void 0&&(R.addEventListener("dispose",_e),mt=new Map,be.programs=mt);let lt=mt.get(nt);if(lt!==void 0){if(be.currentProgram===lt&&be.lightsStateVersion===Qe)return $e(R,rt),lt}else rt.uniforms=H.getUniforms(R),R.onBeforeCompile(rt,b),lt=H.acquireProgram(rt,nt),mt.set(nt,lt),be.uniforms=rt.uniforms;let dt=be.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(dt.clippingPlanes=X.uniform),$e(R,rt),be.needsLights=St(R),be.lightsStateVersion=Qe,be.needsLights&&(dt.ambientLightColor.value=oe.state.ambient,dt.lightProbe.value=oe.state.probe,dt.directionalLights.value=oe.state.directional,dt.directionalLightShadows.value=oe.state.directionalShadow,dt.spotLights.value=oe.state.spot,dt.spotLightShadows.value=oe.state.spotShadow,dt.rectAreaLights.value=oe.state.rectArea,dt.ltc_1.value=oe.state.rectAreaLTC1,dt.ltc_2.value=oe.state.rectAreaLTC2,dt.pointLights.value=oe.state.point,dt.pointLightShadows.value=oe.state.pointShadow,dt.hemisphereLights.value=oe.state.hemi,dt.directionalShadowMap.value=oe.state.directionalShadowMap,dt.directionalShadowMatrix.value=oe.state.directionalShadowMatrix,dt.spotShadowMap.value=oe.state.spotShadowMap,dt.spotLightMatrix.value=oe.state.spotLightMatrix,dt.spotLightMap.value=oe.state.spotLightMap,dt.pointShadowMap.value=oe.state.pointShadowMap,dt.pointShadowMatrix.value=oe.state.pointShadowMatrix),be.currentProgram=lt,be.uniformsList=null,lt}function Je(R){if(R.uniformsList===null){let Z=R.currentProgram.getUniforms();R.uniformsList=Zr.seqWithValue(Z.seq,R.uniforms)}return R.uniformsList}function $e(R,Z){let ge=le.get(R);ge.outputColorSpace=Z.outputColorSpace,ge.batching=Z.batching,ge.batchingColor=Z.batchingColor,ge.instancing=Z.instancing,ge.instancingColor=Z.instancingColor,ge.instancingMorph=Z.instancingMorph,ge.skinning=Z.skinning,ge.morphTargets=Z.morphTargets,ge.morphNormals=Z.morphNormals,ge.morphColors=Z.morphColors,ge.morphTargetsCount=Z.morphTargetsCount,ge.numClippingPlanes=Z.numClippingPlanes,ge.numIntersection=Z.numClipIntersection,ge.vertexAlphas=Z.vertexAlphas,ge.vertexTangents=Z.vertexTangents,ge.toneMapping=Z.toneMapping}function st(R,Z,ge,be,oe){Z.isScene!==!0&&(Z=W),Oe.resetTextureUnits();let ze=Z.fog,Qe=be.isMeshStandardMaterial?Z.environment:null,rt=P===null?b.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:Vs,nt=(be.isMeshStandardMaterial?Fe:Le).get(be.envMap||Qe),mt=be.vertexColors===!0&&!!ge.attributes.color&&ge.attributes.color.itemSize===4,lt=!!ge.attributes.tangent&&(!!be.normalMap||be.anisotropy>0),dt=!!ge.morphAttributes.position,wt=!!ge.morphAttributes.normal,at=!!ge.morphAttributes.color,Ht=es;be.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(Ht=b.toneMapping);let It=ge.morphAttributes.position||ge.morphAttributes.normal||ge.morphAttributes.color,Rt=It!==void 0?It.length:0,ft=le.get(be),Ot=f.state.lights;if(Te===!0&&(ee===!0||R!==S)){let ln=R===S&&be.id===v;X.setState(be,R,ln)}let Ct=!1;be.version===ft.__version?(ft.needsLights&&ft.lightsStateVersion!==Ot.state.version||ft.outputColorSpace!==rt||oe.isBatchedMesh&&ft.batching===!1||!oe.isBatchedMesh&&ft.batching===!0||oe.isBatchedMesh&&ft.batchingColor===!0&&oe.colorTexture===null||oe.isBatchedMesh&&ft.batchingColor===!1&&oe.colorTexture!==null||oe.isInstancedMesh&&ft.instancing===!1||!oe.isInstancedMesh&&ft.instancing===!0||oe.isSkinnedMesh&&ft.skinning===!1||!oe.isSkinnedMesh&&ft.skinning===!0||oe.isInstancedMesh&&ft.instancingColor===!0&&oe.instanceColor===null||oe.isInstancedMesh&&ft.instancingColor===!1&&oe.instanceColor!==null||oe.isInstancedMesh&&ft.instancingMorph===!0&&oe.morphTexture===null||oe.isInstancedMesh&&ft.instancingMorph===!1&&oe.morphTexture!==null||ft.envMap!==nt||be.fog===!0&&ft.fog!==ze||ft.numClippingPlanes!==void 0&&(ft.numClippingPlanes!==X.numPlanes||ft.numIntersection!==X.numIntersection)||ft.vertexAlphas!==mt||ft.vertexTangents!==lt||ft.morphTargets!==dt||ft.morphNormals!==wt||ft.morphColors!==at||ft.toneMapping!==Ht||ft.morphTargetsCount!==Rt)&&(Ct=!0):(Ct=!0,ft.__version=be.version);let tn=ft.currentProgram;Ct===!0&&(tn=Ke(be,Z,oe));let oi=!1,Bt=!1,Ui=!1,Wt=tn.getUniforms(),cn=ft.uniforms;if(J.useProgram(tn.program)&&(oi=!0,Bt=!0,Ui=!0),be.id!==v&&(v=be.id,Bt=!0),oi||S!==R){J.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),Wt.setValue(x,"projectionMatrix",R.projectionMatrix),Wt.setValue(x,"viewMatrix",R.matrixWorldInverse);let yn=Wt.map.cameraPosition;yn!==void 0&&yn.setValue(x,ve.setFromMatrixPosition(R.matrixWorld)),V.logarithmicDepthBuffer&&Wt.setValue(x,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(be.isMeshPhongMaterial||be.isMeshToonMaterial||be.isMeshLambertMaterial||be.isMeshBasicMaterial||be.isMeshStandardMaterial||be.isShaderMaterial)&&Wt.setValue(x,"isOrthographic",R.isOrthographicCamera===!0),S!==R&&(S=R,Bt=!0,Ui=!0)}if(oe.isSkinnedMesh){Wt.setOptional(x,oe,"bindMatrix"),Wt.setOptional(x,oe,"bindMatrixInverse");let ln=oe.skeleton;ln&&(ln.boneTexture===null&&ln.computeBoneTexture(),Wt.setValue(x,"boneTexture",ln.boneTexture,Oe))}oe.isBatchedMesh&&(Wt.setOptional(x,oe,"batchingTexture"),Wt.setValue(x,"batchingTexture",oe._matricesTexture,Oe),Wt.setOptional(x,oe,"batchingIdTexture"),Wt.setValue(x,"batchingIdTexture",oe._indirectTexture,Oe),Wt.setOptional(x,oe,"batchingColorTexture"),oe._colorsTexture!==null&&Wt.setValue(x,"batchingColorTexture",oe._colorsTexture,Oe));let xn=ge.morphAttributes;if((xn.position!==void 0||xn.normal!==void 0||xn.color!==void 0)&&ue.update(oe,ge,tn),(Bt||ft.receiveShadow!==oe.receiveShadow)&&(ft.receiveShadow=oe.receiveShadow,Wt.setValue(x,"receiveShadow",oe.receiveShadow)),be.isMeshGouraudMaterial&&be.envMap!==null&&(cn.envMap.value=nt,cn.flipEnvMap.value=nt.isCubeTexture&&nt.isRenderTargetTexture===!1?-1:1),be.isMeshStandardMaterial&&be.envMap===null&&Z.environment!==null&&(cn.envMapIntensity.value=Z.environmentIntensity),Bt&&(Wt.setValue(x,"toneMappingExposure",b.toneMappingExposure),ft.needsLights&&Ge(cn,Ui),ze&&be.fog===!0&&re.refreshFogUniforms(cn,ze),re.refreshMaterialUniforms(cn,be,k,Y,f.state.transmissionRenderTarget[R.id]),Zr.upload(x,Je(ft),cn,Oe)),be.isShaderMaterial&&be.uniformsNeedUpdate===!0&&(Zr.upload(x,Je(ft),cn,Oe),be.uniformsNeedUpdate=!1),be.isSpriteMaterial&&Wt.setValue(x,"center",oe.center),Wt.setValue(x,"modelViewMatrix",oe.modelViewMatrix),Wt.setValue(x,"normalMatrix",oe.normalMatrix),Wt.setValue(x,"modelMatrix",oe.matrixWorld),be.isShaderMaterial||be.isRawShaderMaterial){let ln=be.uniformsGroups;for(let yn=0,E=ln.length;yn<E;yn++){let O=ln[yn];ot.update(O,tn),ot.bind(O,tn)}}return tn}function Ge(R,Z){R.ambientLightColor.needsUpdate=Z,R.lightProbe.needsUpdate=Z,R.directionalLights.needsUpdate=Z,R.directionalLightShadows.needsUpdate=Z,R.pointLights.needsUpdate=Z,R.pointLightShadows.needsUpdate=Z,R.spotLights.needsUpdate=Z,R.spotLightShadows.needsUpdate=Z,R.rectAreaLights.needsUpdate=Z,R.hemisphereLights.needsUpdate=Z}function St(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return D},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(R,Z,ge){let be=le.get(R);be.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,be.__autoAllocateDepthBuffer===!1&&(be.__useRenderToTexture=!1),le.get(R.texture).__webglTexture=Z,le.get(R.depthTexture).__webglTexture=be.__autoAllocateDepthBuffer?void 0:ge,be.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,Z){let ge=le.get(R);ge.__webglFramebuffer=Z,ge.__useDefaultFramebuffer=Z===void 0};let yt=x.createFramebuffer();this.setRenderTarget=function(R,Z=0,ge=0){P=R,C=Z,D=ge;let be=!0,oe=null,ze=!1,Qe=!1;if(R){let nt=le.get(R);if(nt.__useDefaultFramebuffer!==void 0)J.bindFramebuffer(x.FRAMEBUFFER,null),be=!1;else if(nt.__webglFramebuffer===void 0)Oe.setupRenderTarget(R);else if(nt.__hasExternalTextures)Oe.rebindTextures(R,le.get(R.texture).__webglTexture,le.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let dt=R.depthTexture;if(nt.__boundDepthTexture!==dt){if(dt!==null&&le.has(dt)&&(R.width!==dt.image.width||R.height!==dt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Oe.setupDepthRenderbuffer(R)}}let mt=R.texture;(mt.isData3DTexture||mt.isDataArrayTexture||mt.isCompressedArrayTexture)&&(Qe=!0);let lt=le.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(lt[Z])?oe=lt[Z][ge]:oe=lt[Z],ze=!0):R.samples>0&&Oe.useMultisampledRTT(R)===!1?oe=le.get(R).__webglMultisampledFramebuffer:Array.isArray(lt)?oe=lt[ge]:oe=lt,L.copy(R.viewport),G.copy(R.scissor),U=R.scissorTest}else L.copy(Me).multiplyScalar(k).floor(),G.copy(we).multiplyScalar(k).floor(),U=Ce;if(ge!==0&&(oe=yt),J.bindFramebuffer(x.FRAMEBUFFER,oe)&&be&&J.drawBuffers(R,oe),J.viewport(L),J.scissor(G),J.setScissorTest(U),ze){let nt=le.get(R.texture);x.framebufferTexture2D(x.FRAMEBUFFER,x.COLOR_ATTACHMENT0,x.TEXTURE_CUBE_MAP_POSITIVE_X+Z,nt.__webglTexture,ge)}else if(Qe){let nt=Z;for(let mt=0;mt<R.textures.length;mt++){let lt=le.get(R.textures[mt]);x.framebufferTextureLayer(x.FRAMEBUFFER,x.COLOR_ATTACHMENT0+mt,lt.__webglTexture,ge,nt)}}else if(R!==null&&ge!==0){let nt=le.get(R.texture);x.framebufferTexture2D(x.FRAMEBUFFER,x.COLOR_ATTACHMENT0,x.TEXTURE_2D,nt.__webglTexture,ge)}v=-1},this.readRenderTargetPixels=function(R,Z,ge,be,oe,ze,Qe,rt=0){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let nt=le.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Qe!==void 0&&(nt=nt[Qe]),nt){J.bindFramebuffer(x.FRAMEBUFFER,nt);try{let mt=R.textures[rt],lt=mt.format,dt=mt.type;if(!V.textureFormatReadable(lt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!V.textureTypeReadable(dt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Z>=0&&Z<=R.width-be&&ge>=0&&ge<=R.height-oe&&(R.textures.length>1&&x.readBuffer(x.COLOR_ATTACHMENT0+rt),x.readPixels(Z,ge,be,oe,De.convert(lt),De.convert(dt),ze))}finally{let mt=P!==null?le.get(P).__webglFramebuffer:null;J.bindFramebuffer(x.FRAMEBUFFER,mt)}}},this.readRenderTargetPixelsAsync=async function(R,Z,ge,be,oe,ze,Qe,rt=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let nt=le.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Qe!==void 0&&(nt=nt[Qe]),nt)if(Z>=0&&Z<=R.width-be&&ge>=0&&ge<=R.height-oe){J.bindFramebuffer(x.FRAMEBUFFER,nt);let mt=R.textures[rt],lt=mt.format,dt=mt.type;if(!V.textureFormatReadable(lt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!V.textureTypeReadable(dt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let wt=x.createBuffer();x.bindBuffer(x.PIXEL_PACK_BUFFER,wt),x.bufferData(x.PIXEL_PACK_BUFFER,ze.byteLength,x.STREAM_READ),R.textures.length>1&&x.readBuffer(x.COLOR_ATTACHMENT0+rt),x.readPixels(Z,ge,be,oe,De.convert(lt),De.convert(dt),0);let at=P!==null?le.get(P).__webglFramebuffer:null;J.bindFramebuffer(x.FRAMEBUFFER,at);let Ht=x.fenceSync(x.SYNC_GPU_COMMANDS_COMPLETE,0);return x.flush(),await Tm(x,Ht,4),x.bindBuffer(x.PIXEL_PACK_BUFFER,wt),x.getBufferSubData(x.PIXEL_PACK_BUFFER,0,ze),x.deleteBuffer(wt),x.deleteSync(Ht),ze}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,Z=null,ge=0){let be=Math.pow(2,-ge),oe=Math.floor(R.image.width*be),ze=Math.floor(R.image.height*be),Qe=Z!==null?Z.x:0,rt=Z!==null?Z.y:0;Oe.setTexture2D(R,0),x.copyTexSubImage2D(x.TEXTURE_2D,ge,0,0,Qe,rt,oe,ze),J.unbindTexture()};let gt=x.createFramebuffer(),_t=x.createFramebuffer();this.copyTextureToTexture=function(R,Z,ge=null,be=null,oe=0,ze=null){ze===null&&(oe!==0?(Fr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ze=oe,oe=0):ze=0);let Qe,rt,nt,mt,lt,dt,wt,at,Ht,It=R.isCompressedTexture?R.mipmaps[ze]:R.image;if(ge!==null)Qe=ge.max.x-ge.min.x,rt=ge.max.y-ge.min.y,nt=ge.isBox3?ge.max.z-ge.min.z:1,mt=ge.min.x,lt=ge.min.y,dt=ge.isBox3?ge.min.z:0;else{let xn=Math.pow(2,-oe);Qe=Math.floor(It.width*xn),rt=Math.floor(It.height*xn),R.isDataArrayTexture?nt=It.depth:R.isData3DTexture?nt=Math.floor(It.depth*xn):nt=1,mt=0,lt=0,dt=0}be!==null?(wt=be.x,at=be.y,Ht=be.z):(wt=0,at=0,Ht=0);let Rt=De.convert(Z.format),ft=De.convert(Z.type),Ot;Z.isData3DTexture?(Oe.setTexture3D(Z,0),Ot=x.TEXTURE_3D):Z.isDataArrayTexture||Z.isCompressedArrayTexture?(Oe.setTexture2DArray(Z,0),Ot=x.TEXTURE_2D_ARRAY):(Oe.setTexture2D(Z,0),Ot=x.TEXTURE_2D),x.pixelStorei(x.UNPACK_FLIP_Y_WEBGL,Z.flipY),x.pixelStorei(x.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),x.pixelStorei(x.UNPACK_ALIGNMENT,Z.unpackAlignment);let Ct=x.getParameter(x.UNPACK_ROW_LENGTH),tn=x.getParameter(x.UNPACK_IMAGE_HEIGHT),oi=x.getParameter(x.UNPACK_SKIP_PIXELS),Bt=x.getParameter(x.UNPACK_SKIP_ROWS),Ui=x.getParameter(x.UNPACK_SKIP_IMAGES);x.pixelStorei(x.UNPACK_ROW_LENGTH,It.width),x.pixelStorei(x.UNPACK_IMAGE_HEIGHT,It.height),x.pixelStorei(x.UNPACK_SKIP_PIXELS,mt),x.pixelStorei(x.UNPACK_SKIP_ROWS,lt),x.pixelStorei(x.UNPACK_SKIP_IMAGES,dt);let Wt=R.isDataArrayTexture||R.isData3DTexture,cn=Z.isDataArrayTexture||Z.isData3DTexture;if(R.isDepthTexture){let xn=le.get(R),ln=le.get(Z),yn=le.get(xn.__renderTarget),E=le.get(ln.__renderTarget);J.bindFramebuffer(x.READ_FRAMEBUFFER,yn.__webglFramebuffer),J.bindFramebuffer(x.DRAW_FRAMEBUFFER,E.__webglFramebuffer);for(let O=0;O<nt;O++)Wt&&(x.framebufferTextureLayer(x.READ_FRAMEBUFFER,x.COLOR_ATTACHMENT0,le.get(R).__webglTexture,oe,dt+O),x.framebufferTextureLayer(x.DRAW_FRAMEBUFFER,x.COLOR_ATTACHMENT0,le.get(Z).__webglTexture,ze,Ht+O)),x.blitFramebuffer(mt,lt,Qe,rt,wt,at,Qe,rt,x.DEPTH_BUFFER_BIT,x.NEAREST);J.bindFramebuffer(x.READ_FRAMEBUFFER,null),J.bindFramebuffer(x.DRAW_FRAMEBUFFER,null)}else if(oe!==0||R.isRenderTargetTexture||le.has(R)){let xn=le.get(R),ln=le.get(Z);J.bindFramebuffer(x.READ_FRAMEBUFFER,gt),J.bindFramebuffer(x.DRAW_FRAMEBUFFER,_t);for(let yn=0;yn<nt;yn++)Wt?x.framebufferTextureLayer(x.READ_FRAMEBUFFER,x.COLOR_ATTACHMENT0,xn.__webglTexture,oe,dt+yn):x.framebufferTexture2D(x.READ_FRAMEBUFFER,x.COLOR_ATTACHMENT0,x.TEXTURE_2D,xn.__webglTexture,oe),cn?x.framebufferTextureLayer(x.DRAW_FRAMEBUFFER,x.COLOR_ATTACHMENT0,ln.__webglTexture,ze,Ht+yn):x.framebufferTexture2D(x.DRAW_FRAMEBUFFER,x.COLOR_ATTACHMENT0,x.TEXTURE_2D,ln.__webglTexture,ze),oe!==0?x.blitFramebuffer(mt,lt,Qe,rt,wt,at,Qe,rt,x.COLOR_BUFFER_BIT,x.NEAREST):cn?x.copyTexSubImage3D(Ot,ze,wt,at,Ht+yn,mt,lt,Qe,rt):x.copyTexSubImage2D(Ot,ze,wt,at,mt,lt,Qe,rt);J.bindFramebuffer(x.READ_FRAMEBUFFER,null),J.bindFramebuffer(x.DRAW_FRAMEBUFFER,null)}else cn?R.isDataTexture||R.isData3DTexture?x.texSubImage3D(Ot,ze,wt,at,Ht,Qe,rt,nt,Rt,ft,It.data):Z.isCompressedArrayTexture?x.compressedTexSubImage3D(Ot,ze,wt,at,Ht,Qe,rt,nt,Rt,It.data):x.texSubImage3D(Ot,ze,wt,at,Ht,Qe,rt,nt,Rt,ft,It):R.isDataTexture?x.texSubImage2D(x.TEXTURE_2D,ze,wt,at,Qe,rt,Rt,ft,It.data):R.isCompressedTexture?x.compressedTexSubImage2D(x.TEXTURE_2D,ze,wt,at,It.width,It.height,Rt,It.data):x.texSubImage2D(x.TEXTURE_2D,ze,wt,at,Qe,rt,Rt,ft,It);x.pixelStorei(x.UNPACK_ROW_LENGTH,Ct),x.pixelStorei(x.UNPACK_IMAGE_HEIGHT,tn),x.pixelStorei(x.UNPACK_SKIP_PIXELS,oi),x.pixelStorei(x.UNPACK_SKIP_ROWS,Bt),x.pixelStorei(x.UNPACK_SKIP_IMAGES,Ui),ze===0&&Z.generateMipmaps&&x.generateMipmap(Ot),J.unbindTexture()},this.initRenderTarget=function(R){le.get(R).__webglFramebuffer===void 0&&Oe.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?Oe.setTextureCube(R,0):R.isData3DTexture?Oe.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?Oe.setTexture2DArray(R,0):Oe.setTexture2D(R,0),J.unbindTexture()},this.resetState=function(){C=0,D=0,P=null,J.reset(),Ue.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ui}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Nt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Nt._getUnpackColorSpace()}};var fa=he;function sg(n,e,t){let i=t?768:1536,s=new Ji(i,i,jn);s.minFilter=s.magFilter=Mn;let r=new Fn(i,i,{depthTexture:s}),o=new Zi(-17,17,17,-17,.15,56);o.layers.set(1);let a=new Gr({side:Gn}),l=new fa,c=new fa,u=new Ut,d={sunDepth:{value:s},sunMatrix:{value:u},sunDir:{value:l},pixel:{value:1/i}},h=-5;function p(y,g,m){if(m-h<(t?.049:.026)&&c.distanceToSquared(y)<4)return;h=m,c.copy(y).round(),l.set(.62,.84,-.76).normalize().applyQuaternion(g.quaternion),o.position.copy(c).addScaledVector(l,27),o.lookAt(c),o.updateMatrixWorld(),u.multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse);let f=e.background;e.background=null,e.overrideMaterial=a,n.setScissorTest(!1),n.setRenderTarget(r),n.render(e,o),n.setRenderTarget(null),n.setScissorTest(!0),e.background=f,e.overrideMaterial=null}return{render:p,uniforms:d}}function rg(n,e){let t=new zr(new Uint8Array(n),512,512);t.wrapS=t.wrapT=Lr,t.minFilter=Zn,t.magFilter=Vn,t.generateMipmaps=!0,t.needsUpdate=!0;let i={...e.uniforms,relief:{value:t},clock:{value:0},anchor:{value:new fa},feet:{value:[new fa,new fa]}},o={uniforms:i,vertexShader:`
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
 }`,side:Gn},a=new en(o),l=new en({...o,defines:{AURA:1},transparent:!0,blending:Qi,depthWrite:!1,forceSinglePass:!0}),c=new en({transparent:!0,depthWrite:!1,blending:Qi,uniforms:i,vertexShader:`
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
    }`});return{wall:a,light:l,flare:c,uniforms:i}}var{min:Ms,max:ma,abs:Yl,exp:Ed,atan2:OM,cos:zM,sin:Ad}=Math,ns=n=>Ms(1,ma(0,n)),Qr=n=>ns(n)**2*(3-2*ns(n)),pa=(n,e,t)=>n+(e-n)*t;function VM(n,e){let t=new DataView(n),i=0,s=d=>{let h=new TextDecoder().decode(new Uint8Array(n,i,d));return i+=d,h},r=()=>{let d=t.getUint16(i,!0);return i+=2,d},o=()=>s(t.getUint8(i++));if(s(4)!=="ARC2")throw Error("Unsupported motion bank");let a=r(),l=r(),c={},u=Array.from({length:a},()=>e[o()]);if(u.some(d=>!d)||a!==Object.keys(e).length)throw Error("Motion and model skeletons do not match");for(let d=0;d<l;d++){let h=o(),p=r(),y=new Float32Array((p+1)*(3+4*a)),g=0;for(let m=0;m<=p;m++){for(let f=0;f<3;f++,i+=4)y[g++]=t.getFloat32(i,!0)*(f===2?-1:1);for(let f=0;f<4*a;f++,i+=2)y[g++]=t.getInt16(i,!0)*(f%4<2?-1:1)/32767}c[h]={frames:p,poses:y}}if(i!==n.byteLength)throw Error("Trailing motion data");return{bones:u,banks:c}}function og(n,e,t,i){let{banks:s,bones:r}=VM(n,e),o=e.Pelvis,a=o.position.clone(),l=e.Halo?.position.clone(),c=r.length,u=c*4+3,d=new Pn,h=new Pn,p=new Pn,y=new he,g=new he,m=new he,f=r.map(()=>new Pn);function _(Te,ee,K=1){if(K<=0)return;let{frames:ve,poses:Pe}=s[Te],W=ns(ee)*ve,ie=Ms(ve-1,Math.floor(W)),me=ie*u,x=me+u;y.fromArray(Pe,me).lerp(m.fromArray(Pe,x),W-ie).add(a),o.position.lerp(y,K);for(let te=0;te<c;te++){let Se=te*4+3;d.fromArray(Pe,me+Se).slerp(h.fromArray(Pe,x+Se),W-ie).normalize(),r[te].quaternion.slerp(d,K)}}function T(Te,ee,K,ve){y.set(ee,K,ve);let Pe=y.length();Pe>0&&Te.quaternion.multiply(p.setFromAxisAngle(y.divideScalar(Pe),Pe))}let b=i?.86:0,A=i?.5:0,C=!0,D=0,P=1,v=0,S=0,L=1,G=0,U=NaN,N=0,z=0,F=i?3.02:2.16,Y=0,k=!1,q=r.map(()=>new Pn),Q=new he,Me=0,we=0;function Ce(Te){if(k){Me=Te,we=0,g.copy(Q);for(let ee=0;ee<c;ee++)f[ee].copy(q[ee])}}function ye(Te,ee){ee=Ms(.1,ma(0,ee)),b+=ee,Number.isFinite(U)||(U=Te.dir);let K=OM(Ad(Te.dir-U),zM(Te.dir-U));U+=Math.sign(K)*Ms(Yl(K),ee*(Te.dash?35:16)),N=pa(N,Ms(1,ma(-1,K*1.8)),1-Ed(-11*ee));let ve=Ms(7.55,Te.gaitSpeed??Te.speed);Te.dash?(L>.62&&Ce(.04),L=ns((.235-Te.dash)/.4)):L+=ee/.4,!Te.g&&C&&(Ce(.083),D=0,Y=Te.vy>1?0:1),Te.g&&!C&&(Ce(.082),P=0,v=Ms(1,ma(.23,D*1.8))),Te.g||(D+=ee,Te.vy<=0&&(Y=1)),C=Te.g,!Te.dash&&!Te.slide&&C&&(ve<.05!=z<.05?Ce(ve<.05?.17:.13):Yl(z-ve)>2&&Ce(.11),z=ve);let Pe=ns((z-2.2)/(4.35-2.2)),W=ns((z-4.35)/3.2),ie=pa(pa(1.72*.9,4.35*.6,Pe),7.55*28/60,W);if(C&&!Te.slide&&!Te.dash&&(A=(A+ee*z/ie)%1),_("Idle",b/4%1),_("Walk",A,ns(z/1.72)),_("Run",A,Pe),_("Sprint",A,W),G=pa(G,Te.slide?1:0,1-Ed(-17*ee)),G>1e-4&&_("Slide",b/1.2%1,G),!Te.g){let me=ns(1-Te.vy/9),x=Y?.5+.5*ns(-Te.vy/9):.5*ma(me,Ms(.85,D*1.2));_("Jump",x),Y&&Te.vy<-9&&_("Fall",(D+.5)%1,Qr((-Te.vy-9)/3))}if(S=pa(S,Te.glide?1:0,1-Ed(-13*ee)),S>1e-4&&_("Glide",b/1.8%1,S),C&&P<1&&(_("Land",P,v*(1-Qr((P-.25)/.61))*(1-.56*W)),P+=ee/.35),L<1&&_("Dash",L,1-Qr((L-.64)/.36)),we<Me){we+=ee;let me=1-Qr(we/Me);o.position.lerp(g,me);for(let x=0;x<c;x++)r[x].quaternion.slerp(f[x],me)}Q.copy(o.position);for(let me=0;me<c;me++)q[me].copy(r[me].quaternion);return T(e.Spine,0,-N*.08,-N*(.09+.16*S)),T(e.Head,0,-N*.16,N*.04),T(e.Mane,0,N*.12,N*.14),T(e.PinionL,0,N*.08,-N*S*.15),T(e.PinionR,0,N*.08,-N*S*.15),l&&(e.Halo.position.copy(l).y+=.014*Ad(b*2.8)),b-F>.135&&(F=b+2.78+.61*Ad(b*1.9)),t.morphTargetInfluences[0]=Qr(1-Yl(b-F)/(b>F?.119:.068)),k=!0,U}return ye.scrub=(Te,ee)=>{_(Te,ee),t.morphTargetInfluences[0]=Te==="Idle"?Qr(1-Yl(ee-(i?.66:.48))/.024):0},ye.frames=Object.fromEntries(Object.entries(s).map(([Te,ee])=>[Te,ee.frames])),ye}function ag(n,e){return new en({uniforms:{accent:{value:new bt(n?9617663:16725335)},sunDir:e?.uniforms.sunDir??{value:new he(.5,.66,-.68).normalize()}},vertexShader:`
  #include <common>
  #include <skinning_pars_vertex>
  #include <morphtarget_pars_vertex>
  attribute vec3 pigment;
  attribute float surface;
  varying vec3 dye, rest, wn, eye;
  varying float kind;
  void main(){
   #include <beginnormal_vertex>
   #include <skinbase_vertex>
   #include <skinnormal_vertex>
   #include <begin_vertex>
   #include <morphtarget_vertex>
   #include <skinning_vertex>
   vec4 world=modelMatrix*vec4(transformed,1.);
   wn=mat3(modelMatrix)*objectNormal;
   eye=cameraPosition-world.xyz;
   dye=pigment;kind=surface;rest=position;
   gl_Position=projectionMatrix*viewMatrix*world;
  }`,fragmentShader:`
  varying vec3 dye, rest, wn, eye;
  varying float kind;
  uniform vec3 sunDir,accent;
  void main(){
   vec3 v=normalize(eye),n=normalize(wn),l=normalize(sunDir);
   vec3 h=normalize(v+l),r=reflect(-v,n);
   int id=int(kind+.5);
   bool skin=id==3||id==8;
   float nl=dot(n,l),nh=max(0.,dot(n,h));
   float rim=pow(1.-clamp(dot(n,v),0.,1.),3.3);
   float bounce=clamp(.56+.5*n.y,0.,1.);
   vec3 ambient=mix(vec3(.31,.234,.37),vec3(.58,.60,.83),bounce);
   float wrap=clamp(.44+.59*nl,0.,1.);
   float light=.53*wrap+.47*smoothstep(.32,.66,wrap);
   vec3 col=dye*(ambient+vec3(.59,.5,.41)*light);
   vec3 edge=mix(vec3(.85,.8,1.),accent,.67);
   float band=smoothstep(.72,.99,1.-abs(r.y-.39));
   if(id==4)col=dye;
   else if(id==5)col=dye*2.7;
   else if(id==1){
    float sky=smoothstep(-.25,.24,r.y);
    col=dye*(.28+.7*sky+.92*band)+.56*pow(nh,84.)+.28*rim;
   }else if(skin){
    float tone=(id==8?.52:.75)*wrap+(id==8?.48:.25)*bounce;
    col=dye*mix(vec3(.82,.49,.57),vec3(1.14,1.07,1.),tone)+.025*pow(nh,54.);
    col+=.065*rim*vec3(1.,.61,.58);
   }else{
    float spec=id==6?.103:id==2?.076:id==7?.047:.018;
    col+=spec*pow(nh,id==6?82.:35.)+edge*rim*(id==0?.056:.18)*bounce;
    if(id==0){
     vec2 p=vec2(rest.y-.23*rest.z,rest.x-.7*rest.z)*1300.;
     vec2 d=fwidth(p);
     col*=1.+.09*sin(p.x+p.y)*sin(p.x-p.y)*max(0.,1.-max(d.x,d.y)*.39);
     col+=vec3(.014,.012,.024)*rim;
    }
    if(id==2)col+=edge*(.036*band+.018*pow(bounce,5.))+.009*rim;
    if(id==6)col+=vec3(.027,.022,.039)*band;
    if(id==7)col+=vec3(.031,.036,.065)*bounce+vec3(.06,.046,.048)*rim;
   }
   gl_FragColor=vec4(col,1.);
   #include <colorspace_fragment>
  }`})}var HM=he,{sin:wC,cos:TC}=Math;async function cg(){async function n(c){let u=/^(red|blue)(Motion)?$/.test(c)?"?v=4":"",d=await fetch("./art/"+c+".pack"+u);if(!d.ok)throw Error("Unable to read "+c);return new Response(d.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}let[e,t,i,s,r,o,a]=await Promise.all(["hall.json","hall.bin","red","blue","relief","redMotion","blueMotion"].map(n));return{data:JSON.parse(new TextDecoder().decode(e)),hall:t,red:i,blue:s,relief:r,redMotion:o,blueMotion:a}}function lg(n,e,t){let{data:i,hall:s}=n,r=new DataView(s),o=rg(n.relief,t),a=0,l=i.meshes.map(C=>{let D=r.getUint32(a,!0),P=r.getUint32(a+4,!0);a+=8;let v=new mn,S=new Float32Array(D*3),L=new Uint8Array(D*4),G=new Uint8Array(D*3);for(let U=0;U<D;U++,a+=20){for(let N=0;N<3;N++)S[3*U+N]=r.getFloat32(a+4*N,!0),G[3*U+N]=r.getUint8(a+16+N);for(let N=0;N<4;N++)L[4*U+N]=r.getUint8(a+12+N)}return v.setAttribute("position",new Kt(S,3)),v.setAttribute("pigments",new Kt(L,4)),v.setAttribute("detail",new Kt(G,3)),v.setIndex(new Kt(new Uint32Array(s,a,P),1)),a+=P*4,v.computeVertexNormals(),v.computeBoundingSphere(),v}),c=[],u=[],d=[],h=[],p=[],y=[],g=new di(66,66);i.parts.forEach((C,D)=>{let{p:P,s:v,q:S,parent:L,mesh:G,name:U,light:N}=C,z=G<0?new rn:new Jt(l[G],N?o.light:o.wall);if(z.position.set(P.x,P.y,-P.z),z.quaternion.set(-S.x,-S.y,S.z,S.w),z.scale.set(v.x,v.y,v.z),z.name=U,z.matrixAutoUpdate=!1,z.updateMatrix(),G>=0&&!N&&!/well|Lancets|Silk|pier|arch|Piston foot|Aqueduct|plinth|cascade|Golden sedge|Balcony|creeper|rug|frieze/i.test(U)&&z.layers.enable(1),c.push(z),(L<0?e:c[L]).add(z),U==="Seal"&&(z.visible=!1),U==="Sun wheel"){let F=new Jt(g,o.flare);F.position.z=1.67,z.add(F)}U==="Key"&&d.push(z),U==="Door leaf"&&h.push(z),(U==="Escapement"||U==="Winch")&&u.push(z),(U.startsWith("Sun dial")||U==="Wind rose")&&y.push(z)}),e.updateMatrixWorld(!0);for(let C of c)if(C.isMesh){let D=C.geometry.boundingSphere.clone().applyMatrix4(C.matrixWorld),P=/Golden sedge|Piston|Rug|Car[t]|Dust|Creepers|frieze|Aura|Suspension|Balcony/i.test(C.name);/^(Seal|Flail|Sweeper|Teeth |Tripwire|Key)$/.test(C.name)||p.push([C,D.center,D.radius,P])}let m=new rn,f=new rn;e.add(m),m.add(f);let _=c.find(C=>C.name==="Seal");for(let C=0;C<4;C++){let D=new rn;D.rotation.y=C*Math.PI/2,(C===0?f:m).add(D);for(let v of[-1,1]){let S=new Jt(_.geometry,_.material);S.layers.enable(1),S.scale.x=(Ao-.08)/8,S.position.set(v*Ao/2,0,-Ao),D.add(S)}}let T=-1,b=-1;function A(C,D,P,v){let{s:S,c:L}=C;if(o.uniforms.clock.value=v,o.uniforms.anchor.value.set(L.anchor.x,L.anchor.y,-L.anchor.z),T!==S.n){if(T>=0&&T<36)for(let U of i.courts[T].steps){let{x:N,y:z,z:F}=i.parts[U.id].p;c[U.id].position.set(N,z,-F),c[U.id].updateMatrix()}T=S.n,b=-1,m.rotation.y=-L.yaw*Bi,f.visible=S.n!==36}if(v-b>.36){for(let[U,N,z,F]of p){let Y=(F?P?34:55:P?83:129)+z;U.visible=N.distanceToSquared(D)<Y*Y}b=v}let G=S.n===36?S.gate:S.cross?(S.elapsed-(S.unlocked??-2))/.62:0;m.visible=G<1,m.position.set(L.anchor.x,L.anchor.y-1.32*Math.min(1,G)**2,-L.anchor.z);for(let[U,N]of u.entries())N.visible&&(N.rotation.z=v*(U%2?.14:-.13),N.updateMatrix());for(let[U,N]of y.entries())N.visible&&(N.rotation.y=v*(N.name==="Wind rose"?1.06:U%2?.46:-.46),N.updateMatrix());d.forEach((U,N)=>U.visible=N<Math.floor((S.n+Number(S.cross))/3)),h.forEach((U,N)=>{U.position.x=(N?1:-1)*(3+5.7*S.gate*S.gate*(3-2*S.gate)),U.updateMatrix()});for(let U=0;U<36;U++){let N=i.courts[U],{x:z,y:F,z:Y}=N.anchor;if(U!==S.n&&(z-D.x)**2+(F-D.y)**2+(Y+D.z)**2>90**2)continue;let k=U===S.n?S.time:S.elapsed;N.traps.forEach(q=>{let{hidden:Q,yaw:Me,tilt:we,dy:Ce}=C.trap(q,k,U),ye=c[q.id];ye.visible=!Q,ye.rotation.set(0,-(Me||0),we||0),ye.position.y=q.y+(Ce||0),ye.updateMatrix()}),N.steps.forEach((q,Q)=>{if(q.mode<1||q.mode>3)return;let Me=C.step(Q,k,U),we=c[q.id];if(we.position.set(Me.x,Me.y,-Me.z),q.mode===3)for(let Ce of we.children)Ce.name==="Counterweight"&&(Ce.rotation.set(-Math.PI/2,0,0),Ce.rotateZ(Me.y*.35),Ce.updateMatrix());we.updateMatrix()})}}return{sync:A,feet:o.uniforms.feet.value,relief:o.uniforms.relief.value}}function Rd(n,e,t,i,s){let r=new DataView(n),o=0,a=()=>{let L=r.getInt32(o,!0);return o+=4,L},l=()=>{let L=r.getFloat32(o,!0);return o+=4,L};a();let c=a(),u=a(),d=a(),h=[],p={},y=[],g=new rn;for(let L=0;L<c;L++){let G=r.getUint8(o++),U=new TextDecoder().decode(new Uint8Array(n,o,G));o+=G;let N=a(),z=new Or,F=new HM(l(),l(),-l());y.push(F),z.name=U,z.position.copy(F),N>=0&&(z.position.sub(y[N]),h[N].add(z)),h.push(z),p[U]=z}let m=new Float32Array(u*3),f=new Float32Array(u*3),_=new Uint16Array(u*4),T=new Float32Array(u*4),b=new Float32Array(u),A=new Float32Array(u*3);for(let L=0;L<u;L++){m.set([l(),l(),-l()],3*L),f.set([l()**2.2,l()**2.2,l()**2.2],3*L),b[L]=l(),o+=4,_[4*L]=l(),_[4*L+1]=l();let G=l();T[4*L]=1-G,T[4*L+1]=G,A.set([l(),l(),-l()],3*L)}let C=u>65534?new Uint32Array(d):new Uint16Array(d);for(let L=0;L<d;L+=3)C[L]=a(),C[L+2]=a(),C[L+1]=a();let D=new mn;for(let[L,G,U]of[["position",m,3],["pigment",f,3],["surface",b,1],["skinIndex",_,4],["skinWeight",T,4]])D.setAttribute(L,new Kt(G,U));D.morphTargetsRelative=!0,D.morphAttributes.position=[new Kt(A,3)],D.setIndex(new Kt(C,1)),D.computeVertexNormals();let P=new Jo(D,ag(t,s));P.frustumCulled=!1,P.layers.enable(1);for(let L of h)L.parent||P.add(L);P.updateMatrixWorld(!0),P.bind(new Zo(h)),g.add(P),e.add(g);let v=og(i,p,P,t);return Object.assign((L,G)=>(g.position.set(L.x,L.y,-L.z),g.rotation.y=-v(L,G),g),{root:g,scrub:v.scrub,frames:v.frames})}var ga=new he;function Qn(n,e,t,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;ga.copy(e),ga[i]=0,ga.normalize();let c=.5*o/(o+a),u=1-ga.angleTo(n)/l;return Math.sign(ga[t])===1?u*c:a/(o+a)+c+c*(1-u)}var $l=class n extends Mi{constructor(e=1,t=1,i=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,i/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new he,c=new he,u=new he(e,t,i).divideScalar(2).subScalar(r),d=this.attributes.position.array,h=this.attributes.normal.array,p=this.attributes.uv.array,y=d.length/6,g=new he,m=.5/o;for(let f=0,_=0;f<d.length;f+=3,_+=2)switch(l.fromArray(d,f),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),d[f+0]=u.x*Math.sign(l.x)+c.x*r,d[f+1]=u.y*Math.sign(l.y)+c.y*r,d[f+2]=u.z*Math.sign(l.z)+c.z*r,h[f+0]=c.x,h[f+1]=c.y,h[f+2]=c.z,Math.floor(f/y)){case 0:g.set(1,0,0),p[_+0]=Qn(g,c,"z","y",r,i),p[_+1]=1-Qn(g,c,"y","z",r,t);break;case 1:g.set(-1,0,0),p[_+0]=1-Qn(g,c,"z","y",r,i),p[_+1]=1-Qn(g,c,"y","z",r,t);break;case 2:g.set(0,1,0),p[_+0]=1-Qn(g,c,"x","z",r,e),p[_+1]=Qn(g,c,"z","x",r,i);break;case 3:g.set(0,-1,0),p[_+0]=1-Qn(g,c,"x","z",r,e),p[_+1]=1-Qn(g,c,"z","x",r,i);break;case 4:g.set(0,0,1),p[_+0]=1-Qn(g,c,"x","y",r,e),p[_+1]=1-Qn(g,c,"y","x",r,t);break;case 5:g.set(0,0,-1),p[_+0]=Qn(g,c,"x","y",r,e),p[_+1]=1-Qn(g,c,"y","x",r,t);break}}static fromJSON(e){return new n(e.width,e.height,e.depth,e.segments,e.radius)}};var{sin:jt,cos:qn,PI:nr}=Math,ug=n=>(n=Kn(n,0,1),n*n*(3-2*n)),ya=n=>new bt(n).convertLinearToSRGB();function GM(n){let e={relief:{value:n},tint:{value:new bt},clock:{value:0},pulse:{value:0},power:{value:0},guide:{value:0},focus:{value:0},charge:{value:0}};return new en({uniforms:e,transparent:!0,depthWrite:!1,vertexShader:`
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
  `})}function WM(){let n=document.createElement("canvas");n.width=n.height=128;let e=n.getContext("2d"),t=e.createRadialGradient(64,64,0,64,64,64);for(let[i,s]of[[0,1],[.12,.64],[.35,.26],[.66,.065],[1,0]])t.addColorStop(i,"rgba(255,255,255,"+s+")");return e.fillStyle=t,e.fillRect(0,0,128,128),new Xs(n)}function hg(n,e,t){let i=new di,s=WM(),r=[],o=new Map,a=new Map,l=[],c=[],u=0;function d(){o.clear(),r.forEach(N=>N.initial=!0),l.length=0,f.length=0,c.length=0}function h(N,z,F){a.has(z)||a.set(z,new _s({map:s,color:z,blending:Qi,opacity:.72,depthWrite:!1}));let Y=new qs(a.get(z));Y.scale.set(F/N.scale.x,F/N.scale.y,1),N.add(Y)}function p(N,z,F){let Y=N.position.y,k=N.position.x*.67+N.position.z;h(N,z,F),l.push(q=>{N.rotation.y=q*1.45+k,N.position.y=Y+.155*jt(q*2.4+k),N.rotation.z=.115*qn(q*1.8+k)})}function y(N,z,F=.34,Y=0){let k=z.position.clone(),q=z.rotation.y,Q=o.get(N);Q||(Q={at:k.clone(),yaw:q},o.set(N,Q));let Me=Q.at.clone(),we=u,Ce=Q.yaw,ye=Math.atan2(jt(q-Ce),qn(q-Ce));Me.distanceToSquared(k)<1e-5&&Math.abs(ye)<.001||l.push(Te=>{let ee=ug((Te-we)/F);Q.at.lerpVectors(Me,k,ee),Q.at.y+=jt(ee*nr)*Y,z.position.copy(Q.at),Q.yaw=Ce+ye*ee,z.rotation.y=Q.yaw})}function g(N,z,F,Y,k,q,Q,Me){let we=r[z];if(!we){let K=new Jt(i,GM(t));K.rotation.x=-nr/2,K.renderOrder=2,we=r[z]={face:K,initial:!0}}let{face:Ce}=we,ye=Ce.material.uniforms;Ce.position.set(F,.17,-Y),Ce.scale.setScalar(k*2.8),e.add(Ce);let Te=ya(q),ee=Number(Q);if(we.initial||we.hex!==q||we.power!==ee){let K=Me.tap!=null&&Me.tap!==z?.096:0;we.start=we.initial?-10:u+K,we.from=ye.tint.value.clone(),we.before=ye.power.value,we.initial=!1,we.hex=q,we.power=ee}l.push((K,ve,Pe)=>{let W=K-we.start,ie=ug(W/.32),me=ve.s.b,x=me?.tap===z?ve.s.time-me.when:10,te=jt(nr*Kn(W/.46,0,1)),Se=jt(nr*Kn(x/.39,0,1)),V=.091*Math.max(te*.7,Se);N.position.y=.091-V,Ce.position.y=.17-V,ye.tint.value.lerpColors(we.from,Te,ie),ye.power.value=we.before+(ee-we.before)*ie,ye.clock.value=K+z*.391,ye.pulse.value=Math.max(te,Se),ye.guide.value=+(ve.highlight===z),ye.focus.value=Number(Pe.includes(z)),ye.charge.value=me&&ve.d.kind===0&&Q?me.hold/1.2:0})}let m=620,f=[],_=new mn,T=new Float32Array(m*3),b=new Float32Array(m*3),A=new Float32Array(m);for(let[N,z,F]of[["position",T,3],["hue",b,3],["diameter",A,1]])_.setAttribute(N,new Kt(z,F).setUsage(sd));let C=new jo(_,new en({transparent:!0,depthWrite:!1,blending:Qi,vertexShader:`
    attribute vec3 hue;attribute float diameter;varying vec3 col;
    void main(){
     vec4 p=modelViewMatrix*vec4(position,1.);
     gl_Position=projectionMatrix*p;
     col=hue*smoothstep(.45,2.,-p.z);
     gl_PointSize=clamp(diameter*projectionMatrix[1][1]*275./gl_Position.w,1.4,30.);
    }`,fragmentShader:`
    varying vec3 col;
    void main(){float a=max(0.,1.-length(gl_PointCoord*2.-1.));gl_FragColor=vec4(col*(.65*a*a+1.8*pow(a,6.)),1.);}
   `}));C.frustumCulled=!1,C.renderOrder=6,n.add(C);let D=0;function P(N,z,F,Y,k,q){if(D===m)return;let Q=D*3;T[Q]=N,T[Q+1]=z,T[Q+2]=-F,b[Q]=Y.r*k,b[Q+1]=Y.g*k,b[Q+2]=Y.b*k,A[D++]=q}function v(N,z,F,Y,k=1){f.length>7&&f.shift(),f.push({x:N,y:z,z:F,color:ya(Y),scale:k,when:u})}let S=ya(16761717),L=ya(5498623),G=ya(16725855);function U(N,z){D=0;let{s:F,c:Y}=z;F.ps.forEach((k,q)=>{if(c[q]===!1&&k.g&&!(k.back>0)&&v(k.x,k.y+.13,k.z,15123606,.48),c[q]=k.g,k.dash||k.slide||k.glide){let Q=k.dash?2.74:1.39,Me=k.glide?1.03:.32;for(let we=0;we<26;we++){let Ce=(N*3.6+.491*we)%1,ye=(we%2?-1:1)*(Me+.16*jt(21*we));P(k.x+ye*qn(k.dir)-Q*Ce*jt(k.dir),k.y+(k.glide?1.42:.21)+.23*Ce,k.z-ye*jt(k.dir)-Q*Ce*qn(k.dir),q?L:G,1-Ce,.125)}}});for(let k=0;k<140;k++){let q=k*12.431;P(13*jt(q)+.3*qn(N*.78+q),5+5*jt(k*8.812+N*.085),11*qn(k*6.58)+jt(N*.44+q),S,.34+.24*jt(N*1.5+k),.12)}for(let k=f.length-1;k>=0;k--){let{x:q,y:Q,z:Me,color:we,scale:Ce,when:ye}=f[k],Te=(N-ye)/(.65+.135*Ce);if(Te>1){f.splice(k,1);continue}let ee=(1-(1-Te)**3)*Ce;for(let K=0;K<46;K++){let ve=K*2.4,Pe=ee*(1.28+.64*jt(K*9.84)),W=Te*(1-Te)*Ce*(3.9+3*jt(2.19*K));P(q+Pe*jt(ve),Q+W,Me+Pe*qn(ve),K%4?we:S,1.85*(1-Te),.23+.036*Ce)}for(let K=0;K<68;K++){let ve=K*2*nr/68,Pe=ee*2.1;P(q+Pe*jt(ve),Q+.07,Me+Pe*qn(ve),we,1.41*(1-Te),.19*Ce)}}if(F.n<36){Y.steps.forEach((k,q)=>{if(k.mode===1&&F.drop[q]!=null){let Ce=F.time-F.drop[q];if(Ce<1.15){let{x:ye,y:Te,z:ee}=z.step(q);for(let K=0;K<24;K++)P(ye+(K%2?1:-1)*k.w*.49,Te+.13,ee+((K>>1)/11-.5)*k.d,G,1.05+.71*jt(Ce*21),.29)}}if(k.mode!==4&&k.mode!==5)return;let{x:Q,y:Me,z:we}=z.step(q);for(let Ce=0;Ce<76;Ce++){let ye=(N*.53+Ce*.6823)%1,Te=Ce*24.77+ye*3.8;k.mode===4?P(Q+1.72*qn(Te),Me+.2+6*ye,we+1.72*jt(Te),L,1.2*jt(ye*nr),.28):P(Q+3.5*qn(Ce*73),Me+.23+(.5-ye)*(F.n%12===3?6:4),we+(ye-.5)*(F.n%12===3?30:17),S,jt(ye*nr),.19)}});for(let k of Y.traps){let{x:q,y:Q,z:Me,name:we}=k,Ce=z.trap(k);if(we==="Flail")for(let ye=0;ye<22;ye++){let Te=z.trap(k,F.time-.014*ye).tilt;P(q+8.45*jt(Te),Q-8.45*qn(Te)+.31*jt(2*ye),Me+.47*qn(3*ye),S,1-ye/22,.33)}if(we==="Sweeper"||we==="Tripwire"&&!Ce.hidden)for(let ye=0;ye<15;ye++){let Te=7.7*((N*.83+ye*.064)%1-.5);P(q+Te*qn(Ce.yaw||0),Q+.09,Me-Te*jt(Ce.yaw||0),G,1.1,.27)}}}_.setDrawRange(0,D);for(let k of Object.values(_.attributes))k.needsUpdate=!0}return{plate:g,glowAt:h,hover:p,track:y,burst:v,motions:l,reset:d,begin(N){u=N},frame(N,z){for(let F of l)F(u,N,z);U(u,N)}}}function dg(n,e){let t=new Fn(1,1,{colorSpace:vn,minFilter:Zn,generateMipmaps:!0,depthTexture:new Ji(1,1,jn)}),i={sceneColor:{value:t.texture},sceneDepth:{value:t.depthTexture},pixel:{value:new xt},clip:{value:new xt},overhead:{value:!1},full:{value:!0}},s=new Ws,r=new Gs,o=new en({uniforms:i,depthWrite:!1,depthTest:!1,vertexShader:`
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
    }`}),a=new Jt(new di(2,2),o);return a.frustumCulled=!1,s.add(a),(l,c,u,d,h,p,y)=>{let g=n.getPixelRatio();t.setSize(Math.max(1,Math.round(h*g)),Math.max(1,Math.round(p*g))),i.pixel.value.set(1/t.width,1/t.height),i.clip.value.set(c.near,c.far),i.overhead.value=!!c.isOrthographicCamera,i.full.value=!e&&y>.73,n.setRenderTarget(t),n.render(l,c),n.setRenderTarget(null),n.setViewport(u,d,h,p),n.setScissor(u,d,h,p),n.render(s,r)}}var qM=he,va=Math.PI,{sin:Kl,cos:Cd}=Math,ir=16720220,sr=2023423,on=5177290,Qt=16761948,Jl=3024700;function fg(n,e,t){let i=new ql({canvas:n,antialias:!1,alpha:!1,powerPreference:"high-performance"});i.setScissorTest(!0);let s=new Ws;s.background=new bt(6312041),s.fog=new $o(8804980,.009);let r=new Wr(16767144,2.55),o=new Wr(16768941,1.05);s.add(new ra(14738431,11498643,1.4),r,o);let a=matchMedia("(pointer:coarse)").matches,l=sg(i,s,a),c=dg(i,a),u=lg(e,s,l),d=new rn,h=new rn;s.add(d),d.add(h);let p=hg(d,h,u.relief),y=new ta(1,0),g=new $l(1,1,1,2,.057),m=[Rd(e.red,d,0,e.redMotion,l),Rd(e.blue,d,1,e.blueMotion,l)],f=[0,1].map(()=>({chase:new Sn(54,1,.06,260),plan:new Zi(-11,11,11,-11,.05,26)})),_=new ea(1,1,.14,48),T=new Mi,b=new na(1,.044,5,40),A={},C=[],D=[],P={};function v(Ce,ye,Te,ee,K,ve,Pe=ve,W=ve,ie=!0){let me=ye+"_"+ie,x=A[me]??=ie?new Hs({color:ye}):new Hr({color:ye,roughness:.91,metalness:.24,roughnessMap:u.relief,bumpMap:u.relief,bumpScale:.055}),te=new Jt(Ce,x);return te.position.set(Te,ee,-K),te.scale.set(ve,Pe,W),h.add(te),ie||te.layers.enable(1),te}function S(Ce,ye,Te,ee,K){let ve=v(b,Ce,ye,Te,ee,K);return ve.rotation.x=va/2,ve}function L(Ce,ye,Te,ee,K,ve){let Pe="gem"+Ce,W=A[Pe]??=new Hr({color:Ce,emissive:Ce,emissiveIntensity:.47,metalness:.28,roughness:.2,flatShading:!0}),ie=new Jt(y,W);return h.add(ie),ie.position.set(ye,Te,-ee),ie.scale.set(K,ve,K),p.hover(ie,Ce,K*6.4),ie}function G(Ce,ye,Te,ee,K,ve,Pe){let W=new rn;if(W.position.set(Ce,ye,-Te),W.rotation.y=-ee,W.add(v(T,ve,0,0,K/2,.118,.098,K),v(T,16775135,0,.049,K/2,.048,.035,K)),h.add(W),Pe&&p.motions.push((ie,{s:me})=>W.scale.z=Math.max(.02,Math.min(1,.04+(me.time-Pe)*3.4))),ye>1){let ie=v(y,16775641,0,0,0,.086,.086,.29);W.add(ie),p.glowAt(ie,Qt,1.85),p.motions.push(me=>ie.position.z=-K*(me*.73%1))}return W}function U(Ce,ye,Te,ee,K=16773075){if(!Ce)return;let ve=Ce+"-"+K;if(!P[ve]){let W=document.createElement("canvas");W.width=256,W.height=96;let ie=W.getContext("2d"),me=Ce.length>2?245:111;ie.fillStyle="rgba(20,15,33,.93)",ie.strokeStyle="#"+K.toString(16).padStart(6,"0"),ie.lineWidth=4,ie.beginPath(),ie.roundRect(128-me/2,6,me,82,14),ie.fill(),ie.stroke(),ie.fillStyle=ie.strokeStyle,ie.font="bold 54px system-ui",ie.textAlign="center",ie.textBaseline="middle",ie.fillText(Ce,128,50,218);let x=new Xs(W);x.colorSpace=vn,P[ve]=new _s({map:x,depthTest:!1,depthWrite:!1,transparent:!0})}let Pe=new qs(P[ve]);return Pe.renderOrder=40,Pe.position.set(ye,Te,-ee),Pe.scale.set(2.12,.8,1),h.add(Pe),C.push(Pe),Pe}function N(Ce,ye,Te,ee){let K=new rn;for(let ve of[0,1,-1]){let Pe=v(T,16772530,ve*.15,.24,ve?.84:.54,.12,.1,ve?.48:1.05);Pe.rotation.y=-ve*.7,K.add(Pe)}K.rotation.y=-ee*Bi,K.position.set(Ce,0,-ye),t.d.kind===6?(D[Te]=K,K.scale.setScalar(1.48)):p.track("pointer"+Te,K),h.add(K)}function z(Ce){let{s:ye,c:Te,d:ee}=t,K=ye.b||ye.finish;if(h.clear(),D.length=0,C.length=0,p.motions.length=0,ye.n===36){ye.gate||(U("P1",-3,1.1,2,ir),U("P2",3,1.1,2,sr));return}if(ye.cross&&!ye.finish){S(on,0,Te.rise+.08,48,2.6),L(on,0,Te.rise+2.55,48,.72,1.46),U("NEXT",0,Te.rise+4.5,48,on);return}let{kind:ve,goal:Pe,nodes:W}=ee,ie=K.v;if(ye.finish)p.burst(0,.3,0,on,3.7);else if(K.tap!=null&&ye.time-K.when<.14){let me=ec(K,ee,K.tap);p.burst(me.x,.27,me.z,ye.notice>0?ir:ve===4?on:Qt)}if(ve===1&&!ye.finish){let me=W[Co(K,ee)];me&&p.burst(me.x,.28,me.z,Qt,.84)}if(ve===5){for(let me of ee.docks){let{x,z:te}=Po(me);S(on,x,.09,te,.85)}for(let me of ee.walls){let{x,z:te}=Po(me);v(T,Jl,x,.28,te,1.65,.56,1.65,!1),v(T,ir,x,.58,te,1.48,.03,.11)}for(let me=0;me<=7;me++){let x=(me-3.5)*1.83;v(T,Qt,x,.052,0,.027,.014,12.81),v(T,Qt,0,.052,x,12.81,.014,.027)}}W.forEach((me,x)=>{let{x:te,z:Se}=ec(K,ee,x),V=ve===6?2:ve===0||ve===9?1.54:ve===3?.99:1.16,J=9462341,ce="",le=1.23,Oe=16773075;switch(ve){case 0:{let Fe=ye.finish?-1:sh(ye).indexOf(x);Fe>=0&&(J=Oe=Fe?sr:ir,ce="P"+(Fe+1),le=2.38,L(J,te,1.2,Se,.38,.65));break}case 1:ce=""+(x+1),x===Co(K,ee)&&(J=Qt,le=2.4,L(Qt,te,1.11,Se,.55,.86));break;case 2:{let Fe=rh(K,ee);if(J=x<Fe?on:x===Fe?Qt:11503451,ce=x===W.length-1?"STAR":String(x+1),le=2.15,v(_,Jl,te,.51,Se,.31,6,.31,!1),L(x<=Fe?Qt:sr,te,1.28,Se,.34,.52),x<W.length-1&&(N(te,Se,x,ie[x]*90),x<=Fe)){let B=W[x+1],M=x===Fe?3:Math.hypot(te-B.x,Se-B.z),j=ie[x]*va/2,H=G(te,1.28,Se,j,M,Qt,K.tap===x?K.when:0);p.track("ray"+x,H)}break}case 3:{ce=String(Pe[x]),J=ie[x]?on:x<ee.cols?ir:sr;let Fe=ie[x]?.1:.44;p.track("weight"+x,v(_,J,te,Fe,Se,.49,3.6,.49,!1)),p.track("collar"+x,S(Qt,te,Fe+.24,Se,.49));break}case 4:if(J=ie[x]?8806988:on,t.highlight===x&&!ye.finish){let Fe=L(16756778,te,1.91,Se,.32,.53);Fe.renderOrder=8,ce="USE",le=2.85,Oe=Qt}break;case 5:{let Fe=new rn;h.add(Fe),Fe.position.set(te,0,-Se),Fe.add(v(g,2657672,0,.7,0,1.48,1.4,1.48,!1));for(let M of[.1,1.36])Fe.add(v(g,16499304,0,M,0,1.55,.16,1.55,!1));for(let M of[-.7,.7])for(let j of[-.7,.7])Fe.add(v(g,13205833,M,.71,j,.15,1.23,.15,!1));for(let M=0;M<4;M++){let j=new rn;j.rotation.y=M*va/2;let H=v(b,14853720,0,.735,-.749,.44,.44,.75,!1),re=v(g,14853720,0,.735,-.77,.4,.4,.144,!1);re.rotation.z=va/4,j.add(H,re,v(y,Qt,0,.735,-.84,.089,.145,.069)),Fe.add(j)}Fe.add(v(_,Jl,0,1.455,0,.62,.34,.62,!1),S(Qt,0,1.484,0,.6));let B=v(g,on,0,1.485,0,.44,.031,.44);B.rotation.y=va/4,Fe.add(B),p.track("crate"+x,Fe,.32,.048);return}case 6:J=K.last===x?on:x?sr:ir,ce=ye.finish?"":K.last===x?"LOCK":Ro(ye,x)?"NOW":x?"P2":"P1";for(let Fe=-6;Fe<=6;Fe++){let B=Fe*(37-t.tier*5)*Bi/6;v(T,on,te+1.65*Kl(B),.19,Se+1.65*Cd(B),.2,.05,.42).rotation.y=-B}ye.finish||N(te,Se,x,Eo(ye,x));break;case 7:J=ie[x]?on:K.last===x||K.prev===x?Qt:9659200,ce=J===9659200?"?":String.fromCharCode(Pe[x]+65);break;case 8:J=ie[x]?Qt:on,ce="NESW"[ie[x]],N(te,Se,x,ie[x]*90);break;case 9:J=K.last===x?on:x===2?Qt:8937795,v(_,Qt,te,.92,Se,.11,13,.11),K.towers[x].forEach((Fe,B)=>{let M=.3+.234*Fe,j=K.last===x&&B===K.towers[x].length-1?2.29:.3+B*.285,H=v(_,Fe%2?13729853:1677978,te,j,Se,M,1.75,M,!1);p.track("wheel"+Fe,H,.55,j<2?1.24:0),p.track("rim"+Fe,S(Qt,te,j+.12,Se,M*.95),.55,j<2?1.24:0)}),le=2.73,ce=K.last===x?"LIFT":x===2?"END":"";break;case 10:if(J=K.last===x?Qt:ie[x]?on:x===Pe[0]?sr:x===Pe[1]?Qt:9724740,ie[x]>1){let Fe=W[ie.indexOf(ie[x]-1)],B=te-Fe.x,M=Se-Fe.z;G(Fe.x,.14,Fe.z,Math.atan2(B,M),Math.hypot(B,M),on,K.tap===x?K.when:0)}ce=x===Pe[0]?"START":x===Pe[1]?"END":ie[x]?String(ie[x]):"";break;case 11:ce=x===ee.count?"TEST":String(ie[x]),J=x===ee.count?on:Qt}ye.finish&&(J=on);let Le=J===on||J===ir||J===sr||J===Qt;if(p.plate(v(_,Jl,te,.091,Se,V,1,V,!1),x,te,Se,V,J,Le,K),ce&&!ye.finish){let Fe=U(ce,te,le,Se,Oe);[7,11].includes(ve)&&(K.last===x||K.tap===x)&&p.motions.push(B=>Fe.scale.x=2.12*Math.min(1,.08+(B-Ce)*5))}})}let F="",Y="",k=0,q=0,Q=1,Me=-1;function we(Ce,ye,Te,ee,K){let{s:ve,c:Pe,d:W}=t,ie=ve.b,me=Te==="local",x=Te==="menu",te=Te==="join"?1:0,Se=n.clientWidth,V=n.clientHeight,J=Se+"/"+V+"/"+Q;if(!Se||!V)return;Y!==J&&(Y=J,i.setPixelRatio(Math.min(devicePixelRatio,Math.sqrt((K?72e4:145e4)/(Se*V)))*Q),i.setSize(Se,V,!1)),!x&&++q>50&&(k&&ye-k>2.45&&Q>.69&&(Q-=.16),q=0,k=ye),d.position.set(Pe.anchor.x,Pe.anchor.y,-Pe.anchor.z),d.rotation.y=-Pe.yaw*Bi,d.updateMatrixWorld(),Me!==ve.n&&(p.reset(),Me=ve.n),p.begin(ye);let ce=ie?ve.ps.map(M=>Io(M,W,ie)):[],le=[ve.n,ve.cross,!!ve.finish,!!ve.gate,ie?.rev,ie?.last,ie?.prev,ie?.progress,t.highlight,W?.kind===1&&ie?Co(ie,W):"",W?.kind===6&&ie?[Ro(ve,0),Ro(ve,1)]:""].join("/");le!==F&&(F=le,z(ye)),h.position.y=ve.finish?-3.6*Math.max(0,(ve.elapsed-ve.unlocked-.63)/.52)**2:0,p.frame(t,ce),C.forEach(M=>M.visible=!x),D.forEach((M,j)=>M.rotation.y=-Eo(ve,j)*Bi),m.forEach((M,j)=>M(ve.ps[j],Ce,ye).getWorldPosition(u.feet[j]));let Oe=me?u.feet[0].clone().lerp(u.feet[1],.5):u.feet[te];u.sync(t,Oe,K,ye),s.updateMatrixWorld(),l.render(Oe,d,ye),r.position.copy(l.uniforms.sunDir.value),o.position.set(-.5,.3,1).applyQuaternion(d.quaternion);let Le=me&&Se<V,Fe=Se/(me&&!Le?2:1),B=V/(Le?2:1);for(let M=0;M<(me?2:1);M++){let X=function(ue,xe,Ae){return new qM(ue,xe,-Ae).applyMatrix4(d.matrixWorld)},j=me?M:te,H=ve.ps[j],re=ee[j],se=Fe/B,I=f[j].chase;if(x)I.aspect=se,I.fov=56,I.position.copy(X(9+Kl(ye*.14)*1.6,7.9,-13.3)),I.lookAt(X(se>1?-15:-1,0,8));else if(re.top&&(ie||ve.finish)){I=f[j].plan;let ue=Math.max(10.5,9.9/se);I.left=-ue*se,I.right=-I.left,I.top=ue,I.bottom=-ue,I.position.copy(X(0,10.4,-3.5)),I.lookAt(X(0,0,0))}else{let ue=6.25*Math.max(1,Math.min(1.55,.82/se)),xe=re.pitch,Ae=re.yaw;I.fov=57+(H.dash?8:0),I.aspect=se;let De=ue*Cd(xe);I.position.copy(X(H.x-Kl(Ae)*De,H.y+1.06+ue*Kl(xe),H.z-Cd(Ae)*De)),I.lookAt(X(H.x,H.y+1.06,H.z))}I.updateProjectionMatrix();let ne=Le?0:M*Fe,fe=Le?(1-M)*B:0;c(s,I,ne,fe,Fe,B,Q)}}return{draw:we,invalidate:()=>{F="",p.reset()}}}var Xe=n=>document.getElementById(n),Nn=[{},{}];function is(n){Object.assign(Nn[n],{yaw:0,pitch:.36,top:!1})}var Zl=[Xe("red"),Xe("blue")],pg=()=>!!(navigator.userAgentData?.mobile||/Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent)||matchMedia("(pointer:coarse)").matches||navigator.maxTouchPoints>1&&/Macintosh/.test(navigator.userAgent));function mg(n,e,t,i){let s=new Map,r=[{},{}],o=[{},{}],a=new Map;is(0),is(1);let l=()=>n()==="join"?1:0,c=(g,m,f)=>{Nn[g].top||(Nn[g].yaw+=m,Nn[g].pitch=Kn(Nn[g].pitch+f,.04,1.18))};function u(g,m){if(m==="top"){let f=!Nn[g].top;is(g),Nn[g].top=f}else m==="center"?is(g):o[g][m]=!0}function d(){s.clear(),a.clear();for(let g=0;g<2;g++)r[g]={},o[g]={};document.querySelectorAll(".pad button").forEach(g=>g.classList.remove("on")),document.querySelectorAll(".stick span").forEach(g=>g.style.transform="")}function h(g){let m=Zl[g];m.innerHTML='<div class="keys"></div><div class="pad"><div class="stick" aria-label="Move"><span></span></div><button class="jump" data-a="j">Jump</button><button class="dash" data-a="d">Dash</button><button class="use" data-a="u">Use</button><button class="view" data-a="top">View</button><button class="recall" data-a="q">Back</button></div>';let f=m.querySelector(".pad"),_=f.querySelector(".stick");function T(b){let A=a.get(b.pointerId);if(A)if(A.stick){let C=_.getBoundingClientRect(),D=b.clientX-C.left-C.width/2,P=C.top+C.height/2-b.clientY,v=Math.max(C.width*.32,Math.hypot(D,P));D/=v,P/=v,r[g].x=D,r[g].z=P,_.firstChild.style.transform="translate("+D*83+"%,"+-P*83+"%)"}else A.a||(c(g,(b.clientX-A.x)*.006,(b.clientY-A.y)*.005),A.x=b.clientX,A.y=b.clientY)}f.onpointerdown=b=>{if(!e())return;b.preventDefault(),f.setPointerCapture(b.pointerId);let A=b.target.closest("button"),C=A?.dataset.a;a.set(b.pointerId,{a:C,b:A,x:b.clientX,y:b.clientY,stick:b.target===_}),C&&(A.classList.add("on"),u(g,C),C==="j"&&(r[g].h=!0)),T(b)},f.onpointermove=T,f.onpointerup=f.onpointercancel=f.onlostpointercapture=b=>{let A=a.get(b.pointerId);A&&(A.stick&&(r[g].x=r[g].z=0,_.firstChild.style.transform=""),A.a==="j"&&(r[g].h=!1),A.b?.classList.remove("on"),a.delete(b.pointerId))}}h(0),h(1);let p={jump:"j",dash:"d",use:"u",recall:"q",view:"top",center:"center"};window.addEventListener("keydown",g=>{if(!e())return;let m=g.code;if(m==="Escape"||m==="KeyP"){g.repeat||t();return}let f=i.lookup(m);if(!f||g.metaKey||g.altKey&&m==="Tab"||(g.preventDefault(),s.has(m)||g.repeat))return;let _=n()==="local"?f.k:l();s.set(m,{slot:_,id:f.id}),p[f.id]&&u(_,p[f.id])}),window.addEventListener("keyup",g=>s.delete(g.code)),window.addEventListener("blur",d),document.addEventListener("visibilitychange",d),Xe("world").onpointerdown=g=>{e()&&g.pointerType==="mouse"&&Xe("world").requestPointerLock?.()?.catch(()=>{})},window.addEventListener("mousemove",g=>{e()&&(document.pointerLockElement||g.buttons===1&&g.target===Xe("world"))&&c(l(),g.movementX*.0027,g.movementY*.0027)});function y(g,m){let f={};for(let{slot:L,id:G}of s.values())L===g&&(f[G]=1);let _=(L,G)=>(f[L]||0)-(f[G]||0);c(g,_("lookRight","lookLeft")*m*2,_("lookDown","lookUp")*m*1.7);let T=r[g],b=(T.x||0)+_("right","left"),A=(T.z||0)+_("forward","back"),C=Math.max(1,Math.hypot(b,A)),{yaw:D}=Nn[g],P=Math.cos(D)/C,v=Math.sin(D)/C,S={x:P*b+v*A,z:P*A-v*b,walk:!!f.walk,h:!!(f.jump||T.h),...o[g]};return o[g]={},S}return{read:y,clear:d}}var rr=[["forward","Move forward","KeyW","ArrowUp"],["back","Move back","KeyS","ArrowDown"],["left","Move left","KeyA","ArrowLeft"],["right","Move right","KeyD","ArrowRight"],["jump","Jump / glide","Space","Numpad1"],["dash","Dash","ControlLeft","ControlRight"],["use","Use","KeyE","Enter"],["view","Puzzle view","Tab","Numpad9"],["recall","Recall","KeyQ","Numpad7"],["walk","Slow walk","KeyF","Numpad0"],["center","Recenter camera","KeyR","Numpad5"],["lookLeft","Look left","","Numpad4"],["lookRight","Look right","","Numpad6"],["lookUp","Look up","","Numpad8"],["lookDown","Look down","","Numpad2"]],gg={Space:"Space",Tab:"Tab",Enter:"Enter",ControlLeft:"L Ctrl",ControlRight:"R Ctrl",ShiftLeft:"L Shift",ShiftRight:"R Shift",AltLeft:"L Alt",AltRight:"R Alt",ArrowUp:"\u2191",ArrowDown:"\u2193",ArrowLeft:"\u2190",ArrowRight:"\u2192",PageUp:"Pg Up",PageDown:"Pg Down",Home:"Home",End:"End",Insert:"Insert",Delete:"Delete",NumpadEnter:"Num \u21B5",NumpadAdd:"Num +",NumpadSubtract:"Num \u2212",NumpadMultiply:"Num \xD7",NumpadDivide:"Num /",NumpadDecimal:"Num .",Backquote:"`",Minus:"\u2212",Equal:"=",BracketLeft:"[",BracketRight:"]",Backslash:"\\",Semicolon:";",Quote:"'",Comma:",",Period:".",Slash:"/"};function xa(n){return/^Key[A-Z]$/.test(n)?n.slice(3):/^Digit[0-9]$/.test(n)?n.slice(5):/^Numpad[0-9]$/.test(n)?"Num "+n.slice(6):Object.hasOwn(gg,n)?gg[n]:""}var Ql=(n,e)=>n===0&&e.startsWith("look"),yg=n=>typeof n=="string"&&!!xa(n)&&n!=="KeyP"&&n!=="KeyH",jl=()=>[0,1].map(n=>Object.fromEntries(rr.map(e=>[e[0],e[n+2]]))),vg="meridian-keyboard-v1";function XM(n){let e=jl(),t=new Set;try{let i=JSON.parse(n.getItem(vg));for(let s=0;s<2;s++)for(let[r]of rr){let o=i[s][r];if(!(o===""&&Ql(s,r))){if(!yg(o)||t.has(o))return jl();e[s][r]=o,t.add(o)}}}catch{return jl()}return e}function xg(n){let e=XM(n),t,i;function s(){i=new Map;for(let a=0;a<2;a++)for(let[l,c]of rr){let u=e[a][l];u&&i.set(u,{k:a,id:l,title:c})}for(let[a,l,c]of[["jump","Numpad1","AltRight"],["use","Enter","NumpadEnter"]])if(e[1][a]===l&&!i.has(c)){let u=i.get(l);u.alt=c,i.set(c,u)}}s();function r(a,l){t=e,e=a,s();try{n.setItem(vg,JSON.stringify(e))}catch{return"Applied for this session. Browser storage is unavailable."}return l}function o(a,l,c){if(c==="Backspace"&&Ql(a,l))c="";else if(!yg(c))return"Choose another key. P opens the menu, H gives hints and Esc cancels.";let d=e.map(g=>({...g})),h=e[a][l];if(c===h)return"No change.";let p=i.get(c),y="Saved on this device.";if(p&&p.alt!==c){let g="P"+(p.k+1)+" "+p.title.toLowerCase();if(!h)return xa(c)+" is assigned to "+g+". Choose a free key.";d[p.k][p.id]=h,y="Swapped keys. "+g+" now uses "+xa(h)+"."}return d[a][l]=c,r(d,y)}return{assign:o,lookup:a=>i.get(a),label(a,l,c=!1){let u=e[a][l],d=i.get(u)?.alt;return u?xa(u)+(c&&d?" / "+xa(d):""):"Mouse"},changed:(a,l)=>e[a][l]!==rr.find(c=>c[0]===l)[a+2],reset:()=>r(jl(),"Default controls restored for both players."),canUndo:()=>!!t,undo(){if(!t)return"";let a=r(t,"Last change undone.");return t=null,a}}}var _g=n=>n===0?"P1 Red":"P2 Blue",YM="Select a key and press its replacement. Assigned keys swap. Changes save automatically.";function bg({keys:n,pc:e,clear:t,jump:i,resume:s}){let r=Xe("settings"),o=Xe("puzzleSelect"),a=Xe("keyNote"),l=r.querySelector(".bindingList"),c=[],u=null;function d(p=YM){for(let y of c){let{button:g,k:m,id:f,title:_}=y;g.textContent=u===y?"Press a key\u2026":n.label(m,f,!0),g.setAttribute("aria-pressed",u===y),g.setAttribute("aria-label",_g(m)+" "+_+", "+g.textContent),g.classList.toggle("changed",n.changed(m,f))}Xe("undoKeys").hidden=!e||!n.canUndo(),a.textContent=e?p:"Choose a puzzle to play together on this device."}function h(p){u=null,d(p)}if(e){let g=function(){p.hidden=l.scrollHeight<=l.clientHeight,p.textContent=y()?"Movement keys \u2191":"Camera keys \u2193"};for(let[m,f]of rr){let _=Xe("bindings").insertRow(),T=document.createElement("th");T.scope="row",T.textContent=f,_.append(T);for(let b of[0,1]){let A=document.createElement("button"),C={button:A,k:b,id:m,title:f};A.dataset.player=b+1,A.dataset.action=m,A.onclick=()=>{if(u===C){h();return}u=C,d(_g(b)+" \xB7 "+f+". Press a key or Esc to cancel."+(Ql(b,m)?" Backspace restores mouse only.":""))},A.onblur=()=>{u===C&&h()},_.insertCell().append(A),c.push(C)}}r.addEventListener("keydown",m=>{if(!u||(m.preventDefault(),m.stopPropagation(),m.repeat))return;if(m.code==="Escape"){h();return}let{k:f,id:_}=u;h(n.assign(f,_,m.code))});let p=Xe("moreKeys"),y=()=>l.scrollTop+l.clientHeight>=l.scrollHeight-1;p.onclick=()=>{l.scrollTop=y()?0:l.scrollHeight},l.onscroll=g,new ResizeObserver(g).observe(l),Xe("resetKeys").onclick=()=>h(n.reset()),Xe("undoKeys").onclick=()=>h(n.undo())}return r.addEventListener("close",()=>{u=null,t()}),Xe("closeSettings").onclick=Xe("settingsDone").onclick=()=>r.close(),Xe("jumpPuzzle").onclick=()=>{!r.open||Xe("testing").hidden||o.selectedIndex<0||(r.close(),i(Number(o.value)))},Xe("endTest").onclick=()=>{!r.open||Xe("testing").hidden||(r.close(),s())},(p,y,g)=>{if(!(!y&&!e)){if(t(),document.exitPointerLock?.(),Xe("testing").hidden=!y,Xe("keyboardSettings").hidden=!e,o.replaceChildren(),y){for(let[m,f]of p.data.courts.entries())f.board.nodes.length&&o.add(new Option(String(m+1).padStart(2,"0")+" \xB7 "+f.board.title,String(m)));o.value=String(Math.min(p.s.n,o.options.length-1)),Xe("endTest").hidden=!g,Xe("jumpPuzzle").textContent=g?"Jump":"Start test",Xe("testingNote").textContent=g?"End to resume your climb.":"Your climb stays saved."}h(),r.showModal(),r.scrollTop=0,l.scrollTop=0}}}function Sg(n,e){let t="<p>Stand together on the red and blue plates. Follow the gold arrows when the path opens. Both players must reach the green crystal. Hold jump to glide.</p>",i="<p>On touch, move with the stick and swipe to look. Back returns you to a checkpoint. View toggles the puzzle map.</p>";if(!e)return t+i;let s=rr.map(([r,o])=>"<tr><th>"+o+"</th><td>"+n.label(0,r,!0)+"</td><td>"+n.label(1,r,!0)+"</td></tr>");return t+"<table><thead><tr><th>Action</th><th>P1 \xB7 Red</th><th>P2 \xB7 Blue</th></tr></thead><tbody>"+s.join("")+"</tbody></table><p>Change keys in Settings. P opens the menu and H shows an Eclipse hint. Online, either key set controls your character. Click the game to look with the mouse. Escape releases it.</p>"+i}var Tg=new TextEncoder,$M=new TextDecoder,ei="Trystero",ti="trystero",Tn=(n,e)=>`${ti}:${n}:v${e}`,or=Symbol.for(`${ti}.socketInitialFailure`),Eg=Symbol.for(`${ti}.slot`),Ve=n=>new Error(`${ei}: ${n}`),vt=n=>{throw Ve(n)},Pt=JSON.stringify,Ln=n=>{try{return JSON.parse(n)}catch{throw Ve(`failed to parse JSON (${n.length} bytes)`)}},Gt=n=>Tg.encode(n),Pd=(n,e)=>Tg.encodeInto(n,e),_a=n=>{let e=0;for(let t=0;t<n.length;t++){let i=n.charCodeAt(t);i<128?e+=1:i<2048?e+=2:i>=55296&&i<=56319&&t+1<n.length&&(n.charCodeAt(t+1)&64512)===56320?(e+=4,t++):e+=3}return e},Ei=n=>$M.decode(n),KM={alphabet:"base64url",omitPadding:!0},JM={alphabet:"base64url"},Mg=Uint8Array.prototype.toBase64,wg=Uint8Array.fromBase64,Un=typeof Mg=="function"?n=>Mg.call(n,KM):n=>{let e="";for(let t=0;t<n.byteLength;t++)e+=String.fromCharCode(n[t]);return btoa(e).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/g,"")},mi=typeof wg=="function"?n=>wg(n,JM):n=>{let e=n.replace(/-/g,"+").replace(/_/g,"/"),t=atob(e+"=".repeat((4-e.length%4)%4)),i=new Uint8Array(t.length);for(let s=0;s<t.length;s++)i[s]=t.charCodeAt(s);return i},eu="0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz",Id=/^[A-Za-z0-9_-]+$/,eo=n=>{let e=0n;for(let t of n)e=e<<8n|BigInt(t);return e},tu=(n,e)=>{if(n.byteLength!==e.byteLength)return!1;for(let t=0;t<n.byteLength;t++)if(n[t]!==e[t])return!1;return!0},Ag=n=>{let e=Gt(n),t=2166136261;for(let i=0;i<e.byteLength;i++)t=Math.imul(t^e[i],16777619);return t^=t>>>16,t=Math.imul(t,2246822507),t^=t>>>13,t=Math.imul(t,3266489909),(t^t>>>16)>>>0},an=(n=4096)=>{let e=new Map;return{get size(){return e.size},get:t=>{if(!e.has(t))return;let i=e.get(t);return e.delete(t),e.set(t,i),i},has:t=>e.has(t),set:(t,i)=>{if(e.has(t))e.delete(t);else if(e.size>=n){let s=e.keys().next().value;s!==void 0&&e.delete(s)}e.set(t,i)},delete:t=>e.delete(t),clear:()=>e.clear(),keys:()=>[...e.keys()],entries:()=>[...e.entries()]}};var Cg=()=>{},Rg=(n,e)=>console.error(`${ei} ${n} error:`,e),ni=(n,e)=>{let t=new Set,i=0,s=(r,o)=>{try{let a=r(...o);a&&typeof a.then=="function"&&Promise.resolve(a).catch(l=>Rg(n,l))}catch(a){Rg(n,a)}};return[(r,o,a)=>{if(typeof r!="function")throw Ve(`${n.endsWith("handler")?n:`${n} handler`} must be a function`);let l=o?.signal;if(l?.aborted)return Cg;let c=!!o?.once,u=l?new AbortController:null,d,h=()=>{switch(d.phase){case"closed":return;case"replaying":{let g=d.abortCleanup;d={phase:"closed"},g?.abort();return}case"live":{let{entry:g,abortCleanup:m}=d;d={phase:"closed"},m?.abort(),t.delete(g)&&t.size===0&&e?.(!1);return}default:vt(d)}},p=[(...g)=>{d.phase==="live"&&(c&&h(),s(r,g))},h],y=()=>{switch(d.phase){case"replaying":{if(d.epoch!==i){h();return}let g=t.size===0;d={phase:"live",entry:p,abortCleanup:d.abortCleanup},t.add(p),g&&e?.(!0);return}case"live":case"closed":return;default:vt(d)}};if(d={phase:"replaying",epoch:i,abortCleanup:u},u&&l&&l.addEventListener("abort",h,{once:!0,signal:u.signal}),o?.replay&&a){let g=()=>d;for(let m of a()){let f=g();if(f.phase!=="replaying"||f.epoch!==i){h();break}c&&h(),s(r,m)}}return y(),h},(...r)=>{for(let o of Array.from(t))o[0](...r)},()=>{i++;for(let r of Array.from(t))r[1]()},()=>t.size>0]},nu=(n,e)=>{let t=null;return[(i,s)=>{if(typeof i!="function")throw Ve(`${n} handler must be a function`);let r=s?.signal;if(r?.aborted)return Cg;if(t)throw Ve(`${n} handler already registered; unsubscribe first`);let o=!!s?.once,a=r?new AbortController:null,l=!0,c=()=>{l&&(l=!1,a?.abort(),t?.[1]===c&&(t=null,e?.(null)))},u=((...d)=>{if(l)return o&&c(),i(...d)});return t=[u,c],a&&r&&r.addEventListener("abort",c,{once:!0,signal:a.signal}),e?.(u),c},()=>t?.[0]??null,()=>t?.[1]()]};var ss=(n,e)=>{for(let t of e){let i=n[t];Object.defineProperty(n,t,{get:()=>i,set:()=>{throw new TypeError(`${ei}: ${t} is a method; call ${t}(handler), which returns an unsubscribe function`)},enumerable:!0,configurable:!0})}return n},iu=`__${ti}Auth`,yi=(n,e)=>n<e?-1:n>e?1:0,Xn=n=>console.warn(`${ei}: ${n}`),Pg=n=>Xn(`no peer with id ${n} found`),Ig=()=>Xn("roles({selfAsAdmin: true}) with an ephemeral identity orphans the room on close; use identity: 'local' or an imported UserIdentity"),ii=(n,e)=>console.error(`${ei} ${n} error:`,e),Dg=n=>ii("action handler",n),Ai="peer disconnected",to=Ve(Ai),ws="peer banned",Yn=Ve(ws),Lg=(n,e)=>({code:"banned",message:n?`${ws}: ${n}`:ws,...n!==void 0?{reason:n}:{},...e?{peerId:e}:{}}),Ug=Ve("peer left room"),Dd=Ve("room left"),no="room full",io=Ve(no),ba="operation aborted",rs="insufficient authority",Ld=Ve("invalid ECDSA P-256 public key"),ar=n=>Ve(`${n} must be a positive safe integer`),Sa=n=>Ve(`${n} requires roles() in joinRoom config`),Fg=Sa("self-certifying room ID"),su=n=>Ve(`action type "${n}" cannot be redefined`),os=n=>`invalid action ${n}`,Ma=n=>`no active peer with id ${n}`,ru=n=>Ve(`${n} is required`),{floor:ZM}=Math,ou=(n,e)=>Array(n).fill(void 0).map(e),jM=248,Ts=n=>{if(n<=0)return"";let e=new Uint8Array(Math.ceil(n*1.15)+4),t="";for(;t.length<n;){crypto.getRandomValues(e);for(let i=0;i<e.byteLength&&t.length<n;i++){let s=e[i];s<jM&&(t+=eu[s%62])}}return t},$t=Promise.all.bind(Promise),Ng=typeof window<"u",so=Object.entries,au=Object.fromEntries,cu=Object.keys,Bg=Object.values,et=()=>{},lu="candidate",Et=n=>(n!=null&&clearTimeout(n),null),Ft=n=>{n?.unref?.()},An=(n,e)=>n instanceof Error&&n.message?n.message:typeof n=="string"&&n?n:Pt(n??e),Bn=(n,e)=>n instanceof Error?n:Ve(An(n,e)),wa=(...n)=>Pt(n),kg=(n,e)=>{let t=[...n],i=(Math.trunc(e)||1)>>>0,s=()=>{i=i+1831565813>>>0;let o=Math.imul(i^i>>>15,1|i);return o=o+Math.imul(o^o>>>7,61|o)^o,((o^o>>>14)>>>0)/4294967296},r=t.length;for(;r;){let o=ZM(s()*r--),a=t[r];t[r]=t[o],t[o]=a}return t},Og=(n,e=Number.MAX_SAFE_INTEGER)=>Ag(n)%e,QM=new WeakSet,ew=n=>(QM.add(n),n);var uu=n=>ew(Ve(n)),zg=new RegExp("^[0-9A-Za-z]{22}$"),hu=new RegExp("^(.+)~([0-9A-Za-z]{22})$"),tw=n=>{let e=hu.exec(n);return e?.[1]&&e[2]?[e[1],e[2]]:[n,null]},Vg=(n,e)=>`${tw(n)[0]}~${e}`,Hg=n=>{if(typeof Blob<"u"&&n instanceof Blob)return[2,n];if(n instanceof ArrayBuffer||ArrayBuffer.isView(n))return[2,n instanceof ArrayBuffer?new Uint8Array(n):new Uint8Array(n.buffer,n.byteOffset,n.byteLength)];let e=typeof n=="string";return[e?0:1,Gt(e?n:Pt(n))]},Ta=(n,e)=>n.some(({urls:t})=>[t].flat().some(i=>e.test(i))),gn=n=>!!(n&&typeof n=="object"&&!Array.isArray(n)),En=n=>typeof n=="string"&&n.length>0,gi=n=>typeof n=="number"&&Number.isSafeInteger(n)&&n>0,Ud=n=>typeof n=="string"&&n.length>=64&&n.length<=128,du=n=>gn(n)&&n.v===1&&En(n.certId)&&En(n.issuerPubKey)&&En(n.subUserId)&&En(n.appId)&&En(n.roomId)&&Array.isArray(n.roles)&&n.roles.length>0&&n.roles.every(En)&&gi(n.seq)&&gi(n.iat)&&Ud(n.sig),Ea=(n,e,t=3e4)=>{let i=an(n);return[s=>{let r=Date.now(),o=i.get(s);return(!o||r-o[1]>t)&&(o=[0,r],i.set(s,o)),++o[0]>=e},s=>{i.delete(s)},s=>{let r=i.get(s);return!!(r&&Date.now()-r[1]<=t&&r[0]>=e)}]};var nw=2,iw=1500,sw=15e3,rw=32,ow=1e4,Fd=n=>n===void 0||typeof n=="string"&&n.length<=512,aw=(n,e)=>{let t=(2166136261^e)>>>0;for(let i=0;i<n.length;i++)t^=n.charCodeAt(i),t=Math.imul(t,16777619)>>>0;return t},cw=n=>n.phase==="in-flight"||n.phase==="completed",Gg=({fanout:n=nw,pullTimeoutMs:e=iw,periodicIntervalMs:t=sw,maxPages:i=rw,canSync:s=()=>!0,getDirectPeers:r,isPeerSendable:o,sendPull:a})=>{let l=crypto.getRandomValues(new Uint32Array(1))[0],c=new Map,u="active",d=0,h=()=>{let U=0;for(let N of c.values())N.phase==="completed"&&U++;return U},p=()=>{let U=0;for(let N of c.values())cw(N)&&U++;return U},y=()=>{for(let U of c.values())if(U.phase==="in-flight")return!0;return!1},g=U=>{let N=c.get(U);if(N)switch(N.phase){case"in-flight":Et(N.timer),c.delete(U);return;case"completed":case"cooldown":c.delete(U);return;default:vt(N)}},m=(U,N)=>{let z=c.get(U);return z?.phase!=="cooldown"?!1:N>=z.until?(c.delete(U),!1):!0},f=(U=!0)=>{let N=Date.now();return r().filter(z=>o(z)&&(!U||!m(z,N))).map(z=>[z,aw(z,l)]).sort((z,F)=>z[1]-F[1]||yi(z[0],F[0])).map(([z])=>z)},_=(U,N)=>{let z=c.get(U);u==="closed"||z?.phase!=="in-flight"||z.pullId!==N||(Et(z.timer),o(U)?c.set(U,{phase:"cooldown",until:Date.now()+ow}):c.delete(U),h()<n&&A())},T=(U,N)=>{let z=setTimeout(()=>_(U,N),e);return Ft(z),z},b=(U,N,z=0,F=!1)=>{if(u==="closed"||!s()||z>=i||!o(U))return g(U),!1;let Y=c.get(U);Y?.phase==="in-flight"&&Et(Y.timer);let k=Symbol(),q=T(U,k);return c.set(U,{phase:"in-flight",pullId:k,timer:q,pages:z+1,staleDigest:F}),Promise.resolve().then(()=>a(U,N)).catch(()=>_(U,k)),!0},A=()=>{if(u==="closed"||!s())return;let U=p();for(let N of f()){if(U>=n)break;!c.has(N)&&b(N)&&U++}},C=(U,N=!1)=>{if(u==="closed"||!s())return;let z=c.get(U);if(!z){b(U);return}switch(z.phase){case"in-flight":N&&!z.staleDigest&&c.set(U,{...z,staleDigest:!0});return;case"completed":N&&b(U);return;case"cooldown":b(U);return;default:vt(z)}},D=(U,N)=>{let z=c.get(U);if(!(u==="closed"||z?.phase!=="in-flight")){if(N&&z.pages<i){b(U,N,z.pages,z.staleDigest);return}if(Et(z.timer),z.staleDigest){c.delete(U),b(U);return}c.set(U,{phase:"completed"})}},P=(U,N=!1)=>{if(u==="closed")return;let z=c.get(U);z?.phase==="in-flight"?z.staleDigest||c.set(U,{...z,staleDigest:!0}):c.delete(U),N&&C(U,!0),A()},v=U=>{g(U),u!=="closed"&&h()<n&&A()},S=()=>{u!=="active"||r().length===0||(u="repull-queued",queueMicrotask(()=>{if(u==="repull-queued"&&(u="active",!!s())){for(let[U,N]of c)switch(N.phase){case"completed":c.delete(U);break;case"in-flight":N.staleDigest||c.set(U,{...N,staleDigest:!0});break;case"cooldown":break;default:vt(N)}A()}}))},L=t>0?setInterval(()=>{if(u==="closed"||!s()||y())return;let U=f();if(U.length===0&&(U=f(!1)),U.length===0)return;let N=U[d++%U.length];b(N)},t):void 0;return Ft(L),{pullPeer:C,onSyncPage:D,onPeerJoined:P,onPeerDisconnected:v,scheduleRepull:S,isPullInFlight:U=>c.get(U)?.phase==="in-flight",destroy:()=>{u="closed",L!==void 0&&clearInterval(L);for(let U of c.values())U.phase==="in-flight"&&Et(U.timer);c.clear()}}};var Bd={name:"ECDSA",namedCurve:"P-256"};var Xg={name:"ECDSA",hash:"SHA-256"},fu="AES-GCM",Aa=12,lw="HMAC",uw=6e5,Wg=new Uint8Array(32),hw=Gt(Tn("room-aes",3)),dw=Gt(Tn("room-hmac",3)),qg=an(4096),Nd=an(64),kd=115792089210356248762697446949407573529996955224135760342422259061068512044369n,Yg=kd>>1n;var ro=n=>{if(n.byteLength!==64)return n;let e=eo(n.subarray(32,64));if(e<=Yg)return n;let t=n.slice(),i=kd-e;for(let s=63;s>=32;s--)t[s]=Number(i&255n),i>>=8n;return t},Od=n=>{if(n.byteLength!==64)return!1;let e=eo(n.subarray(0,32)),t=eo(n.subarray(32,64));return e>0n&&e<kd&&t>0n&&t<=Yg},oo=async n=>new Uint8Array(await crypto.subtle.digest("SHA-256",typeof n=="string"?Gt(n):n)),cr=async(n,e)=>ro(new Uint8Array(await crypto.subtle.sign(Xg,n,e))),pu=(n,e,t)=>crypto.subtle.verify(Xg,n,e,t),Ra=async n=>{let e=qg.get(n);if(e!==void 0)return e;let t=Un(await oo(n));return qg.set(n,t),t},fw=(n,e,t)=>{let i=Pt([n,e,t]),s=Nd.get(i);if(s)return s;let r=(async()=>{let[o,a]=await Promise.all([crypto.subtle.importKey("raw",Gt(n),"PBKDF2",!1,["deriveBits"]),oo(Pt([Tn("pbkdf2-master",3),e,t]))]),l=new Uint8Array(await crypto.subtle.deriveBits({name:"PBKDF2",salt:a,iterations:uw,hash:"SHA-256"},o,256));try{let c=await crypto.subtle.importKey("raw",l,"HKDF",!1,["deriveKey"]),[u,d]=await Promise.all([crypto.subtle.deriveKey({name:"HKDF",hash:"SHA-256",salt:Wg,info:hw},c,{name:fu,length:256},!1,["encrypt","decrypt"]),crypto.subtle.deriveKey({name:"HKDF",hash:"SHA-256",salt:Wg,info:dw},c,{name:lw,hash:"SHA-256",length:256},!1,["sign","verify"])]);return{aesKey:u,hmacKey:d}}finally{l.fill(0)}})();return r.catch(()=>{Nd.delete(i)}),Nd.set(i,r),r},$g=async(n,e,t)=>{if(!n){let i=await oo(Pt([Tn("room-aes",3),e,t]));return crypto.subtle.importKey("raw",i,{name:fu},!1,["encrypt","decrypt"])}return(await fw(n,e,t)).aesKey};var Kg=(n,e)=>e===void 0?{name:fu,iv:n}:{name:fu,iv:n,additionalData:Gt(e)},Jg=async(n,e,t)=>{let i=crypto.getRandomValues(new Uint8Array(Aa)),s=new Uint8Array(await crypto.subtle.encrypt(Kg(i,t),await n,Gt(e))),r=new Uint8Array(Aa+s.byteLength);return r.set(i,0),r.set(s,Aa),Un(r)},Zg=async(n,e,t)=>{if(typeof e!="string"||!Id.test(e))throw Ve("invalid ciphertext");let i=mi(e);if(i.byteLength<28||Un(i)!==e)throw Ve("invalid ciphertext");return Ei(await crypto.subtle.decrypt(Kg(i.subarray(0,Aa),t),await n,i.subarray(Aa)))};var pw=`${ti}:user_identity:v1:`,mw=`${ti}_identity_v1`,ao="identities",mu=n=>Ve(`IndexedDB ${n} failed`),jg=Gt(Tn("idb-key-probe",1)),gu=n=>({userId:n.userId,signPubJwk:n.signPubJwk,sign:e=>cr(n.privateKey,e)}),gw=()=>new Promise((n,e)=>{let t=indexedDB.open(mw,1);t.onupgradeneeded=()=>{let i=t.result;i.objectStoreNames.contains(ao)||i.createObjectStore(ao)},t.onsuccess=()=>n(t.result),t.onerror=()=>e(t.error??mu("open"))}),yw=(n,e)=>new Promise((t,i)=>{let s=n.transaction(ao,"readonly").objectStore(ao).get(e);s.onsuccess=()=>t(s.result),s.onerror=()=>i(s.error??mu("get"))}),Qg=(n,e,t)=>new Promise((i,s)=>{let r=n.transaction(ao,"readwrite"),o,a=c=>{switch(o.phase){case"pending":case"staged":o={phase:"staged",value:c};return;case"done":return;default:vt(o)}},l=c=>{switch(o.phase){case"pending":case"staged":o={phase:"done"},s(c instanceof Error?c:r.error??mu(t));return;case"done":return;default:vt(o)}};o={phase:"pending"},r.oncomplete=()=>{switch(o.phase){case"staged":{let{value:c}=o;o={phase:"done"},i(c);return}case"pending":o={phase:"done"},s(mu(t));return;case"done":return;default:vt(o)}},r.onabort=()=>l(r.error),r.onerror=c=>l(c?.target?.error??r.error);try{e(r.objectStore(ao),a)}catch(c){l(c)}}),vw=(n,e,t)=>Qg(n,(i,s)=>{s(t),i.put(t,e)},"put"),xw=(n,e,t)=>Qg(n,(i,s)=>{let r=i.get(e);r.onsuccess=()=>{let o=r.result;if(o!==void 0){s([o,!0]);return}s([t,!1]),i.add(t,e)}},"add"),_w=async(n,e,t)=>{if(!n||typeof n!="object"||!n.userId||!n.signPubJwk||!n.privateKey||!await e(n.userId,n.signPubJwk))return!1;try{return await t(await cr(n.privateKey,jg),jg,n.signPubJwk)}catch{return!1}},bw=async(n,e)=>{let t=`${pw}${n}`,i=async()=>{let r=await gw();try{return await e(r)}finally{r.close()}},s=typeof navigator<"u"?navigator.locks:void 0;return typeof s?.request=="function"?s.request(t,i):i()},ey=(n,e,t,i)=>bw(n,async s=>{let r=async u=>await _w(u,t,i)?u:vw(s,n,await e()),o=await yw(s,n);if(o!==void 0)return gu(await r(o));let a=await e(),[l,c]=await xw(s,n,a);return gu(c?await r(l):l)});var zd=62n,hP=`${ti}_uk_`,oy=4096,Sw=2097152,Mw=8192,ty=Gt(Tn("identity-self-test",1));var ay=Ve("invalid custom user identity; userId does not match signPubJwk"),cy=Ve('invalid custom user identity; use "local", "none", loader, or importUserIdentity()'),ww=Ve("invalid custom user identity signature; sign() must return a valid 64-byte IEEE P1363 ECDSA P-256 SHA-256 signature"),ny=(n,e)=>{let t=zd**BigInt(e),i=eo(n)%t,s="";for(let r=0;r<e;r++)s=eu[Number(i%zd)]+s,i/=zd;return s},bu=n=>{let e,t;if(typeof n=="string"){if(n.length!==87||n[43]!==".")return null;e=n.slice(0,43),t=n.slice(44)}else{if(!n||typeof n!="object"||n.d!==void 0||n.kty&&n.kty!=="EC"||n.crv&&n.crv!=="P-256"||typeof n.x!="string"||typeof n.y!="string"||!n.x||!n.y)return null;e=n.x,t=n.y}try{let i=mi(e),s=mi(t);if(i.byteLength!==32||s.byteLength!==32||Un(i)!==e||Un(s)!==t)return null;let r=new Uint8Array(65);return r[0]=4,r.set(i,1),r.set(s,33),r}catch{return null}},qd=(n="",e="",t="P-256",i="EC")=>({crv:t,kty:i,x:n,y:e}),ly=n=>{if(typeof n=="object"&&n!==null){let e=_u.get(n);if(e)return e.compactPub}return bu(n)?typeof n=="string"?n:`${n.x}.${n.y}`:null},co=n=>{let e=ly(n);if(!e)throw Ld;return e},Pa=n=>typeof n=="string"&&bu(n)?qd(n.slice(0,43),n.slice(44)):null,Hd=an(),_u=new WeakMap,Vd=new Map,Xd=n=>{if(typeof n=="object"&&n!==null){let t=_u.get(n);if(t)return t}let e=ly(n);return e?Hd.get(e):void 0},lo=(n,e)=>{if(typeof n=="object"&&n!==null){let c=_u.get(n);if(c)return Promise.resolve(c)}let t=bu(n);if(!t)return Promise.resolve(null);let i=typeof n=="string"?n.slice(0,43):n.x,s=typeof n=="string"?n.slice(44):n.y,r=`${i}.${s}`,o=Hd.get(r);if(o)return Promise.resolve(o);let a=Vd.get(r);if(a)return a;let l=(async()=>{try{let[c,u,d]=await Promise.all([e?Promise.resolve(e):crypto.subtle.importKey("raw",t,Bd,!1,["verify"]),oo(`${Tn("pid",1)}:${r}`),oo(`${Tn("uid",1)}:${r}`)]),h=Object.freeze(qd(i,s)),p={compactPub:r,cleanJwk:h,verifyKey:c,peerId:ny(u,20),userId:ny(d,22)};return _u.set(h,p),Hd.set(r,p),p}catch{return null}finally{Vd.delete(r)}})();return Vd.set(r,l),l},Su=n=>typeof n=="string"&&zg.test(n),Tw=()=>{let n=new Map,e=0;return{get:t=>{let i=n.get(t);return i!==void 0&&(n.delete(t),n.set(t,i)),i},set:(t,i)=>{let s=n.get(t);for(s!==void 0&&(e-=s.byteLength,n.delete(t));n.size>=Mw||n.size>0&&e+i.byteLength>Sw;){let r=n.keys().next().value;if(r===void 0)break;let o=n.get(r);o&&(e-=o.byteLength),n.delete(r)}n.set(t,i),e+=i.byteLength}}},Gd=Tw(),Es=new Map,uo=(n,e,t)=>{if(!n||n.byteLength!==64)return!1;let i=Xd(t);if(i&&e.byteLength<=oy){let s=Gd.get(`${i.compactPub}:${Un(n)}`);if(s)return tu(s,e)}return Ew(n,e,t,i)},Ew=async(n,e,t,i)=>{let s=i??await lo(t);if(!s)return!1;if(e.byteLength>oy){if(!Od(n))return!1;try{return await pu(s.verifyKey,n,e)}catch{return!1}}let r=`${s.compactPub}:${Un(n)}`,o=Gd.get(r);if(o)return tu(o,e);if(!Od(n))return!1;let a=Es.get(r);if(a&&tu(a[0],e))return a[1];let l=e.slice(),c=pu(s.verifyKey,n,l).then(u=>u?(Gd.set(r,l),Es.get(r)?.[1]===c&&Es.delete(r),!0):(Es.get(r)?.[1]===c&&Es.delete(r),!1),()=>(Es.get(r)?.[1]===c&&Es.delete(r),!1));return Es.set(r,[l,c]),c},uy=(n,e,t)=>{let i=Xd(e);return i?i[t]===n:lo(e).then(s=>!!(s&&s[t]===n))},hy=(n,e)=>!!(n&&typeof n=="string")&&uy(n,e,"peerId"),Yd=(n,e)=>Su(n)&&uy(n,e,"userId"),dy=async n=>{let e=await crypto.subtle.generateKey(Bd,n,["sign","verify"]),t=await crypto.subtle.exportKey("jwk",n?e.privateKey:e.publicKey),i=await lo(qd(t.x,t.y),e.publicKey);if(!i)throw Ld;return[e,t,i]},Aw="__default__",Rw=8,fy=n=>n||Aw,iy=new Map,yu=an(),vu=an(),$d=n=>{let e=iy.get(n);return e||(e={epoch:0,inFlightLoad:null,opTail:Promise.resolve()},iy.set(n,e)),e},Cw=(n,e)=>{let t=n.opTail.catch(et).then(e);return n.opTail=t.catch(et),t},Pw=0,Mu=()=>`c${++Pw}`,py=(n,e="",t=$d(n).epoch)=>`${e}\0${t}\0${n}`,Iw=()=>dy(!1).then(([n,,e])=>({peerId:e.peerId,signPrivateKey:n.privateKey,signPublicKey:n.publicKey,signPubJwk:e.cleanJwk,sign:t=>cr(n.privateKey,t)})),my=(n,e)=>{let t=fy(n),i=py(t,e),s=yu.get(i);if(s)return s;let r=Iw();return r.catch(()=>{yu.get(i)===r&&yu.delete(i)}),yu.set(i,r),r},sy=new WeakMap,Ca=new WeakSet;var gy=async()=>{let[n,,e]=await dy(!1);return{userId:e.userId,signPubJwk:e.cleanJwk,privateKey:n.privateKey}},Dw=()=>gy().then(n=>{let e=gu(n);return Ca.add(e),e});var yy=n=>!!(n&&typeof n=="object"&&typeof n.userId=="string"&&Su(n.userId)&&n.signPubJwk&&bu(n.signPubJwk)&&typeof n.sign=="function"),Kd=(n,e,t=n.signPubJwk)=>{let i=Ca.has(n),s={userId:n.userId,signPubJwk:t,sign:i?n.sign:async o=>ro(new Uint8Array(await n.sign(o))),persistence:e},r=sy.get(n);return r!==void 0&&sy.set(s,r),i&&Ca.add(s),s},ry=async n=>{if(!yy(n))throw cy;let e=await lo(n.signPubJwk);if(!e||e.userId!==n.userId)throw ay;if(!Ca.has(n)){let t;try{t=new Uint8Array(await n.sign(ty.slice()))}catch(s){throw Ve(`custom user identity sign() failed startup check: ${s instanceof Error?s.message:String(s)}`)}let i=ro(t);if(i.byteLength!==64||!await pu(e.verifyKey,i,ty))throw ww}return Kd(n,n.persistence??"custom",e.cleanJwk)},Wd=()=>{try{return typeof globalThis<"u"&&"indexedDB"in globalThis&&!!globalThis.indexedDB}catch{return!1}},vy=n=>n==="none"||(n===void 0||n==="local")&&!Wd(),wu=n=>{let e=n?.identity;if(!(e===void 0||e==="none"||e==="local"||typeof e=="function")){if(yy(e)){let t=Xd(e.signPubJwk);if(t&&t.userId!==e.userId)throw ay;return}throw cy}},xu=(n,e="",t=$d(n).epoch)=>{let i=py(n,e,t),s=vu.get(i);if(s)return s;let r=Dw().then(o=>Kd(o,"none"));return r.catch(()=>{vu.get(i)===r&&vu.delete(i)}),vu.set(i,r),r},Lw=Ve("identity epoch superseded by clearUserIdentity"),Uw=(n,e,t)=>{let i=Cw(e,async()=>{if(e.epoch!==t)throw Lw;let s=await ey(n,gy,Yd,uo);return Ca.add(s),Kd(s,"local")}).finally(()=>{e.inFlightLoad?.promise===i&&(e.inFlightLoad=null)});return e.inFlightLoad={epoch:t,promise:i},i};var xy=async(n,e,t,i)=>{let s=t?.identity;if(typeof s=="function")return ry(await s({appId:n,roomId:e}));if(s!==void 0&&s!=="none"&&s!=="local")return ry(s);let r=fy(n),o=$d(r);if((s==="none"||s==="local"?s:Wd()?"local":"none")==="none")return xu(r,i,o.epoch);if(!Wd())return Xn("IndexedDB unavailable; falling back to identity: 'none'"),xu(r,i,o.epoch);for(let a=0;a<Rw;a++){let l=o.epoch,c=o.inFlightLoad?.epoch===l?o.inFlightLoad.promise:Uw(r,o,l);try{let u=await c;if(o.epoch===l)return u}catch{if(o.epoch!==l)continue;return Xn("IndexedDB unavailable; falling back to identity: 'none'"),xu(r,i,l)}}return xu(r,i,o.epoch)};var Zd=[0,0],jd=6e4,Ia=1e4,Jd=5e3,Fw=64,_y=(n,e,t=1)=>Pt([Tn(n,t),...e]),Qd=n=>Array.isArray(n)&&n.length===2&&gi(n[0])&&typeof n[1]=="number"&&Number.isSafeInteger(n[1])&&n[1]>=0,Da=(n,e)=>n[0]-e[0]||n[1]-e[1],by=async(n,e)=>{let t=Gt(e),i=typeof n=="function"?ro(await n(t)):await cr(n,t);return Un(i)},Sy=(n,e,t)=>{try{let i=uo(mi(t),Gt(e),n);return typeof i=="boolean"?i:i.catch(()=>!1)}catch{return!1}},lr=(n,e=Number.POSITIVE_INFINITY)=>{let t=new Set,i=(o,a)=>{if(a>Fw)return null;if(o===null||typeof o=="boolean")return String(o);if(typeof o=="number")return Number.isFinite(o)?Pt(o):null;if(typeof o=="string")return Pt(o);if(typeof o!="object")return null;let l=o;if(t.has(l))return null;let c=Array.isArray(l);if(!c){let u=Object.getPrototypeOf(l);if(u!==Object.prototype&&u!==null)return null}t.add(l);try{if(c){let p=[];for(let y=0;y<l.length;y++){let g=i(l[y],a+1);if(g===null)return null;p.push(g)}return`[${p.join(",")}]`}let u=l,d=cu(u).sort(),h=[];for(let p=0;p<d.length;p++){let y=d[p],g=u[y];if(g===void 0)continue;let m=i(g,a+1);if(m===null)return null;h.push(`${Pt(y)}:${m}`)}return`{${h.join(",")}}`}finally{t.delete(l)}},s=i(n,0);if(s===null)return 0;let r=_a(s);return r>e?1:[s,r]},My=n=>{let e=lr(n);if(!Array.isArray(e))throw Ve("value must be valid finite JSON");return e[0]},wy=(n=0)=>{let e=n,t=0;return{peek:()=>e,observe:(i,s=Jd)=>{let r=Math.min(i,Date.now()+s);r>e&&(e=r,t=0)},next:(i=0)=>{let s=Date.now(),r=Math.max(s,e+1,i),o=s+Jd;return r<=o?e=r:o>e&&(e=o),t=0,r},nextHlc:(i,s=Zd,r=Ia)=>{let o=Date.now(),a=Math.max(o,e,s[0]);if(a>o+r)throw Ve(`state clock skew exceeded for "${i}"`);let l=a>e&&a>s[0]?0:Math.max(a===e?t:-1,a===s[0]?s[1]:-1)+1,c=o+Jd;return a<=c?(e=a,t=l):c>e&&(e=c,t=0),[a,l]}}};var Ty=(n,e,t=512)=>{let i=an(t);return{consume:(s,r=1)=>{let o=Date.now(),a=i.get(s);if(!a)return e<r?!1:(i.set(s,[e-r,o]),!0);let l=Math.max(0,o-a[1])/1e3;return l>0&&(a[0]=Math.min(e,a[0]+l*n),a[1]=o),a[0]<r?!1:(a[0]-=r,!0)},delete:s=>{i.delete(s)},clear:()=>{i.clear()}}};var{min:Nw}=Math,ef=3333,Bw=6e4,kw=Ve("relay socket closed"),ur=an(256),Ow=n=>n.phase==="connecting"||n.phase==="open",Ey=n=>n.phase==="backoff-wait"||n.phase==="parked-offline",Tu=new Set,Eu=new WeakMap,zw=n=>!!n.isClosed,Vw="auto",as=!1,Ay=null,nf=(n,e,t,i=!1)=>n.relayConfig?.urls||(i?kg(e,Og(n.appId)):e).slice(0,n.relayConfig?.redundancy??t),Hw=()=>{as=!0,Tu.forEach(n=>n[0]())},Ry=()=>{as=!1,ur.clear(),Tu.forEach(n=>n[1]())},Gw=()=>{if(Ay||typeof addEventListener!="function")return;let n=new AbortController,{signal:e}=n;addEventListener("online",Ry,{signal:e}),addEventListener("offline",Hw,{signal:e}),typeof document<"u"&&typeof document.addEventListener=="function"&&document.addEventListener("visibilitychange",()=>{!as&&document.visibilityState==="visible"&&Ry()},{signal:e}),Ay=()=>n.abort()};var Cy=n=>{n.onopen=n.onclose=n.onmessage=null,n.close()},sf=(n,e,t)=>{let i={url:n,isClosed:!1,send:et},s=new Set,r={phase:"parked-offline",didOpen:!1},o=p=>{s.forEach(y=>y(p)),s.clear()},a=()=>{let{promise:p,resolve:y,reject:g}=Promise.withResolvers();return p.catch(et),Object.defineProperty(p,or,{value:()=>r.phase==="open"||r.phase==="closed"||as?Promise.resolve(null):r.phase==="backoff-wait"&&r.attemptFailure?Promise.resolve(r.attemptFailure):new Promise(m=>{s.add(m)}),enumerable:!1,configurable:!0}),{promise:p,resolve:y,reject:g}},l=a();i.ready=l.promise;let c=()=>{l=a(),i.ready=l.promise};Vw==="auto"&&Gw();let u=p=>p.phase==="open"?!0:p.didOpen,d=()=>{switch(r.phase){case"closed":case"connecting":case"open":return;case"backoff-wait":if(clearTimeout(r.timer),as){r={phase:"parked-offline",didOpen:r.didOpen};return}break;case"parked-offline":if(as)return;break;default:vt(r)}let p=r.didOpen,y=new WebSocket(n);i.socket=y,i.url=y.url??n,r={phase:"connecting",socket:y,didOpen:p},y.onclose=()=>{if(!Ow(r)||r.socket!==y)return;let g=r.phase==="open",m=u(r);if(i.send=et,g&&c(),as){r={phase:"parked-offline",didOpen:m},g||o(null);return}let f=g?null:Ve(`failed to connect to relay ${i.url}`);f&&o(f);let _=ur.get(n)??ef;ur.set(n,_);let T=setTimeout(d,Math.random()*_);ur.set(n,Nw(_*2,Bw)),r={phase:"backoff-wait",didOpen:m,timer:T,attemptFailure:f}},y.onmessage=g=>{try{e(String(g.data))}catch{}},y.onopen=()=>{if(r.phase!=="connecting"||r.socket!==y)return;let g=r.didOpen;r={phase:"open",socket:y},o(null),l.resolve(i),ur.set(n,ef),g&&t?.()},i.send=g=>{y.readyState===1&&y.send(g)}},h=[()=>{switch(r.phase){case"closed":case"parked-offline":return;case"backoff-wait":clearTimeout(r.timer),r={phase:"parked-offline",didOpen:r.didOpen},o(null);return;case"connecting":case"open":{let p=r.phase==="open",y=u(r),g=r.socket;i.send=et,r={phase:"parked-offline",didOpen:y},p&&c(),o(null),Cy(g);return}default:vt(r)}},()=>{r.phase!=="closed"&&(ur.set(n,ef),Ey(r)&&d())}];return Tu.add(h),Eu.set(i,()=>{!as&&Ey(r)&&h[1]()}),i.close=()=>{if(r.phase==="closed")return;let p=r;switch(i.isClosed=!0,i.send=et,r={phase:"closed"},o(null),l.reject(kw),Tu.delete(h),Eu.delete(i),ur.delete(n),p.phase){case"parked-offline":break;case"backoff-wait":clearTimeout(p.timer);break;case"connecting":case"open":Cy(p.socket);break;default:vt(p)}},as||d(),i},rf=()=>{let n=new WeakMap;return{forRelay:e=>{let t=n.get(e);return t||(t=Object.create(null),n.set(e,t)),t}}},tf=new WeakMap,Py=n=>{if(n&&typeof n=="object"){let e=tf.get(n);e&&(tf.delete(n),e())}},of=(n,e,t)=>{let i=new Map,s=new WeakMap,r=new WeakMap,o=new WeakSet,a=t??zw,l=c=>{let u=s.get(c);u!==void 0&&i.get(u)===c&&i.delete(u)};return{register:(c,u)=>{let d=i.get(c);return d&&a(d)&&(l(d),r.delete(d),d=void 0),d?Eu.get(d)?.():(d=u(),i.set(c,d),s.set(d,c)),d},lease:(c,u)=>{Eu.get(c)?.(),r.set(c,(r.get(c)??0)+1);let d=Promise.resolve(u).then(y=>y);d.catch(et);let h=u[or];typeof h=="function"&&Object.defineProperty(d,or,{value:h,enumerable:!1,configurable:!0});let p=!1;return tf.set(d,()=>{if(p)return;p=!0;let y=r.get(c);if(!(!y||y<=0)){if(y>1){r.set(c,y-1);return}r.delete(c),l(c),!o.has(c)&&!a(c)&&(o.add(c),e?.(c))}}),d},evict:l,getSockets:()=>au([...i.entries()].flatMap(([c,u])=>{let d=a(u)?void 0:n(u);return d?[[c,d]]:[]}))}};var Au=0,La=1,af=2,cf=3,Ua=4,Ru=5,Xw=64,lf=36,uf=48,As=6,ho=14,Iy=16384-ho,Dy=65536-ho,Yw=256*1024**2,Ly=1024**2,$w=1024,Kw=64,Jw=128,Zw=8,jw=32,hf="payload exceeds receiver size limit",df=os("payload"),Qw=0,e1=1,By=2,Cu={pending:{waiting:!0,reserved:!1,active:!1,admitted:!1},deciding:{waiting:!0,reserved:!1,active:!1,admitted:!1},queued:{waiting:!0,reserved:!1,active:!1,admitted:!0},accepted:{waiting:!1,reserved:!0,active:!0,admitted:!0},receiving:{waiting:!1,reserved:!0,active:!0,admitted:!0},buffered:{waiting:!1,reserved:!0,active:!1,admitted:!0},closed:{waiting:!1,reserved:!1,active:!1,admitted:!1}},t1=n=>n.phase==="failed"||n.phase==="done",Rn=(n,e)=>{let t=Object.assign(Ve(e),{kind:n});return n==="aborted"&&(t.name="AbortError"),t},Fa=n=>{if(n?.aborted)throw Rn("aborted",ba)},Pu=n=>new DataView(n.buffer,n.byteOffset,n.byteLength),Uy=(n,e,t=As)=>{let i=new Uint8Array(t);return i[0]=3,i[1]=n,Pu(i).setUint32(2,e),i},Fy=(n,e,t)=>{let i=()=>{let r=12e4-(Date.now()-n());if(r>0){let o=setTimeout(i,r);Ft(o),t(o)}else e()},s=setTimeout(i,12e4);return Ft(s),s},n1=n=>Ei(n.subarray(2,34)).replaceAll("\0",""),i1=(n,e)=>{let t;try{t=n()}catch{return e(!1)}return typeof t=="boolean"?e(t):Promise.resolve(t).then(i=>e(i===!0),()=>e(!1))},ff=(n,e,t)=>e===By?t?n.slice():n:e===e1?Ln(Ei(n)):Ei(n),ky=(n,e,t,i)=>{try{n.onProgress(e,t,i)}catch(s){ii("progress handler",s)}},pf=(n,e,t,i)=>{ky(n,1,t,i);try{n.receiver?.(e,t,i)}catch(s){Dg(s)}},Oy=({resolveTransport:n,getPeerIds:e,canReceiveFromPeer:t,onPeerError:i,broadcastInline:s,checkAborted:r=Fa,onUnknownType:o,maxReceiveBytes:a=Yw})=>{if(!Number.isSafeInteger(a)||a<=0)throw ar("maxReceiveBytes");let l=new Map,c=new Map,u=new Map,d=new Map,h=new Map,p=new Map,y=new Set,g=new Map,m=new WeakSet,f=null,_=0,T=0,b=0,A=0,C=!1,D=!1,P=()=>Rn("disconnected",Ai),v=os("frame"),S=I=>I.state.phase!=="closed",L=I=>Math.min(a,I?.maxPayloadBytes??a),G=()=>{C&&(D=!0)},U=(I,X,ne=!0)=>{let fe=n(I,!0);fe&&!m.has(fe)&&(m.add(fe),Xn(`${X}; disconnecting peer ${I}`),i(I,ne?uu(X):Ve(X)))},N=(I,X,ne,fe,ue="")=>{if(!X||!X.isOpen)return;let xe=Gt(ue).subarray(0,200),Ae=Uy(fe,ne,As+xe.length);Ae.set(xe,As);try{if(X.bufferedAmount>Ly)throw Ve("control send buffer is full");X.sendFrame(Ae,ne)}catch{U(I,"unable to send action control",!1)}},z=(I,X,ne,fe="")=>{N(I,n(I,!0),X,ne,fe)},F=(I,X,ne,fe)=>{ne?.[3](X),c.get(I.type)?.onReject?.(I.peerId,I.metadata,X),fe!==void 0&&z(I.peerId,fe,Ua,X)},Y=I=>{for(let X of Array.from(y))X.message.peerId===I&&(y.delete(X),y.add(X))},k=I=>{b--;let X=(g.get(I)??1)-1;X>0?g.set(I,X):g.delete(I)},q=(I,X)=>{let ne=Cu[I.state.phase],fe=Cu[X.phase],{peerId:ue,size:xe}=I.message,Ae=h.get(ue);ne.reserved!==fe.reserved&&(A+=fe.reserved?xe:-xe,fe.reserved||G()),ne.waiting!==fe.waiting&&(fe.waiting?y.add(I):y.delete(I)),ne.active!==fe.active&&Ae&&(fe.active?Ae.activeBulk=I:Ae.activeBulk===I&&(Ae.activeBulk=null,Y(ue))),I.state=X,X.phase==="buffered"&&G()},Q=I=>{if(I.state.phase==="closed")return!1;let{peerId:X}=I.message,ne=h.get(X);I.unbindScopeAbort?.(),I.unbindScopeAbort=null,I.timer=Et(I.timer);let fe=I.controller;if(I.controller=null,I.kind==="inline"){I.state={phase:"closed"};let ue=ne?.inlineQueues.get(I.queueKey);if(ue){let xe=ue.indexOf(I);xe>=0&&ue.splice(xe,1),ue.length||ne.inlineQueues.delete(I.queueKey)}}else ne?.bulkTransfers.delete(I.transferId),q(I,{phase:"closed"});return ne&&(ne.pendingCount--,T--,ne.pendingCount||h.delete(X)),fe?.abort(),!0},Me=(I,X)=>{Q(I)&&F(I.message,X,I.scope,I.kind==="bulk"?I.transferId:void 0)},we=I=>{if(I.state.phase!=="pending")return null;let{peerId:X}=I.message;if(b>=Jw||(g.get(X)??0)>=Zw)return Me(I,"too many pending receive decisions"),null;let ne=new AbortController;return I.controller=ne,b++,g.set(X,(g.get(X)??0)+1),I.kind==="inline"?I.state={phase:"deciding",data:I.state.data}:q(I,{phase:"deciding"}),ne},Ce=I=>{if(I.kind==="inline")switch(I.state.phase){case"pending":case"deciding":return I.state={phase:"ready",data:I.state.data},!0;case"ready":return!0;case"closed":return!1;default:return vt(I.state)}switch(I.state.phase){case"pending":case"deciding":return q(I,{phase:"queued"}),!0;case"queued":case"accepted":case"receiving":case"buffered":return!0;case"closed":return!1;default:return vt(I.state)}},ye=I=>{if(I.state.phase!=="queued")return;let X=h.get(I.message.peerId);!X||X.activeBulk!==null||A+I.message.size>a||(I.lastSeenAt=Date.now(),q(I,{phase:"accepted"}),z(I.message.peerId,I.transferId,cf))},Te=I=>{switch(I.state.phase){case"receiving":return I.state;case"accepted":{let X=I.message.size;try{let ne={phase:"receiving",data:new Uint8Array(X),seenChunks:new Uint8Array(Math.ceil(Math.ceil(X/I.chunkSize)/8)),offset:0};return q(I,ne),ne}catch{return Me(I,"unable to allocate receive buffer"),x(),null}}case"pending":case"deciding":case"queued":case"buffered":case"closed":return null;default:return vt(I.state)}},ee=I=>{if(I.state.phase!=="receiving")return;let{data:X}=I.state;q(I,{phase:"buffered",data:X})},K=I=>I.kind==="inline"?I.state.phase==="ready":Cu[I.state.phase].admitted,ve=(I,X)=>{if(I.state.phase!=="pending")return K(I);if(I.message.size>L(X))return Me(I,hf),!1;let ne=I.scope?I.scope[2]:X.receiveGate;if(!ne)return X.receiver?Ce(I):!1;let fe=we(I);if(!fe)return!1;let{peerId:ue}=I.message,xe=!1,Ae=i1(()=>ne({byteLength:I.message.size,peerId:ue,signal:fe.signal,...I.message.metadata===void 0?{}:{metadata:I.message.metadata}}),De=>(xe||(xe=!0,k(ue)),I.state.phase!=="deciding"?!1:De?Ce(I):(Me(I,"payload rejected by receiver"),!1)));return typeof Ae=="boolean"?Ae:(Ae.then(()=>x()),!1)},Pe=(I,X,ne,fe)=>{let ue;try{ue=ff(ne,I.message.format,fe)}catch{Q(I),U(I.message.peerId,df);return}Q(I),pf(X,ue,I.message.peerId,I.message.metadata)},W=I=>{let X=c.get(I.message.type);if(X&&!(I.state.phase==="pending"&&!ve(I,X))&&I.state.phase==="ready"){if(X.receiver)Pe(I,X,I.state.data,!0);else if(!I.scope){let{data:ne}=I.state,{lastSeenAt:fe,message:ue}=I;Q(I),V(ue,ne,!0,!0,fe)}}},ie=I=>{let X=c.get(I.message.type);if(X)switch(I.state.phase){case"pending":ve(I,X)&&X.receiver&&ye(I);return;case"queued":X.receiver&&ye(I);return;case"buffered":X.receiver&&Pe(I,X,I.state.data,!1);return;case"deciding":case"accepted":case"receiving":case"closed":return;default:vt(I.state)}},me=(I,X)=>{let ne=h.get(I)?.inlineQueues.get(X);for(;ne?.[0];){let fe=ne[0];if(W(fe),S(fe))break}},x=()=>{if(C){D=!0;return}C=!0;try{do{D=!1;for(let I of y)ie(I);for(let[I,X]of h){for(let ne of X.bulkTransfers.values())ne.state.phase==="buffered"&&ie(ne);for(let ne of X.inlineQueues.keys())me(I,ne)}}while(D)}finally{C=!1,D=!1}},te=()=>{f||(f=setTimeout(Se,1e4),Ft(f))},Se=()=>{f=Et(f);let I=Date.now(),X=!1;for(let[ne,fe]of p){for(let[ue,xe]of fe){for(;xe.length>0&&I-xe[0].receivedAt>1e4;)xe.shift();xe.length===0?fe.delete(ue):X=!0}fe.size===0&&p.delete(ne)}X&&te()},V=(I,X,ne=!1,fe=!1,ue=Date.now())=>{let xe=Date.now(),Ae=p.get(I.peerId);Ae||(Ae=new Map,p.set(I.peerId,Ae));let De=Ae.get(I.type);for(De||(De=[],Ae.set(I.type,De));De.length>0&&xe-De[0].receivedAt>1e4;)De.shift();De.length>=jw&&De.shift(),De.push({admitted:ne,message:I,data:fe?X:X.slice(),receivedAt:ue}),te()},J=(I,X)=>({message:I,scope:X,unbindScopeAbort:null,controller:null,lastSeenAt:Date.now(),timer:null}),ce=I=>{!S(I)||I.timer||(I.timer=Fy(()=>I.lastSeenAt,()=>{Me(I,"action transfer timed out"),x()},X=>{S(I)?I.timer=X:clearTimeout(X)}))},le=(I,X=!1)=>{let{peerId:ne}=I.message,fe=h.get(ne);if(T>=$w||(fe?.pendingCount??0)>=Kw)return F(I.message,"too many pending transfers",I.scope,I.kind==="bulk"?I.transferId:void 0),!1;if(fe||(fe={bulkTransfers:new Map,inlineQueues:new Map,activeBulk:null,pendingCount:0},h.set(ne,fe)),fe.pendingCount++,T++,I.kind==="inline"){let ue=fe.inlineQueues.get(I.queueKey)??[];ue.push(I),fe.inlineQueues.set(I.queueKey,ue)}else fe.bulkTransfers.set(I.transferId,I),q(I,{phase:"pending"});if(X||ce(I),I.scope){let ue=I.scope[1],xe=()=>{Me(I,"receive cancelled"),x()};if(ue.aborted)return xe(),!1;let Ae=new AbortController;ue.addEventListener("abort",xe,{once:!0,signal:Ae.signal}),I.unbindScopeAbort=()=>Ae.abort()}return!0},Oe=(I,X)=>{let ne=()=>!!(X.receiver||X.receiveGate);if(!ne())return;let fe=Date.now();for(let ue of Array.from(p.keys())){if(!ne())break;for(;ne();){let xe=p.get(ue),Ae=xe?.get(I);if(!Ae||Ae.length===0){xe&&(xe.delete(I),xe.size===0&&p.delete(ue));break}if(fe-Ae[0].receivedAt>1e4){Ae.shift();continue}if(Ae[0].admitted&&!X.receiver)break;let De=Ae.shift();if(Ae.length===0&&(xe.delete(I),xe.size===0&&p.delete(ue)),De.message.size>L(X)){F(De.message,hf);continue}if(De.admitted||X.receiver&&!X.receiveGate&&!h.get(ue)?.inlineQueues.has(I)){let Ue;try{Ue=ff(De.data,De.message.format,!1)}catch{xe&&(xe.delete(I),xe.size===0&&p.delete(ue)),U(ue,df);break}pf(X,Ue,ue,De.message.metadata)}else{let Ue={...J(De.message),kind:"inline",queueKey:I,state:{phase:"pending",data:De.data}};le(Ue,!0)&&(me(ue,I),ce(Ue))}}}},Le=(I,X)=>{let ne=c.get(I.type);if(!ne)return X!==void 0&&z(I.peerId,X,Ua,"unregistered action"),null;let fe=ne.receiveScope?.(I.peerId,I.metadata);return fe===null||fe?.[1].aborted?(X!==void 0&&z(I.peerId,X,Ua,"unexpected response"),null):I.size>L(ne)?(F(I,hf,fe,X),null):[ne,fe]},Fe=I=>{for(let ne of u.get(I)?.values()??[])ne.fail(P());u.delete(I),d.delete(I),p.delete(I);let X=h.get(I);if(X){for(let ne of Array.from(X.bulkTransfers.values()))Q(ne);for(let ne of Array.from(X.inlineQueues.values()))ne.slice().forEach(fe=>{Q(fe)})}x()},B=(I,X)=>new Promise((ne,fe)=>{let ue=()=>{try{r(X)}catch(Ae){fe(Ae)}};if(X.aborted){ue();return}let xe=new AbortController;X.addEventListener("abort",ue,{once:!0,signal:xe.signal}),I.then(ne,fe).finally(()=>{xe.abort()})}),M=async(I,X,ne,fe,ue,xe,Ae,De,Ue)=>{ne();let ot=Ae??I.waitForDrain(fe);if(ot!==!0){if(!await ot)throw r(fe),Rn("disconnected","data channel stopped draining");ne()}De?.();try{I.sendFrame(X,ue,xe)}catch{let $=P();throw Ue?.($),$}},j=async(I,X,ne,fe,ue,xe,Ae,De,Ue)=>{let{promise:ot,resolve:$,reject:Ne}=Promise.withResolvers();ot.catch(et);let Be=u.get(I)??new Map;if(Be.has(fe))throw Ve("action transfer id in use");u.set(I,Be);let Ye=(ut,ht=!1,Dt)=>{if(t1(Ee))return;let w=!0;if(Ee.phase==="offering"){w=Ee.sent,clearTimeout(Ee.timer),Ee={phase:"failed",error:ut,fromReceiver:ht,didSendOffer:Dt??w},Ne(ut);return}Ee={phase:"failed",error:ut,fromReceiver:ht,didSendOffer:Dt??w}},Ee={phase:"offering",sent:!1,timer:Fy(()=>Ee.phase==="offering"?Ee.lastSeen:0,()=>Ye(Rn("timeout","action offer timed out")),ut=>{Ee.phase==="offering"?Ee.timer=ut:clearTimeout(ut)}),lastSeen:Date.now()},_e=()=>Ee,We=()=>{if(Ee.phase==="failed")throw Ee.error;try{if(r(Ue),!X.isOpen)throw P()}catch(ut){throw Ye(ut),ut}};Be.set(fe,{accept:()=>Ee.phase==="offering"&&Ee.sent?(clearTimeout(Ee.timer),Ee={phase:"streaming"},$(),!0):!1,fail:(ut,ht=!1)=>{Ye(ut,ht)},touch:()=>{Ee.phase==="offering"&&(Ee.lastSeen=Date.now())}});let je=Ue?new AbortController:null;je&&Ue&&Ue.addEventListener("abort",()=>{try{r(Ue)}catch(ut){Ye(ut)}},{once:!0,signal:je.signal});try{let ut=(X.maxBulkFrameBytes??16384)>=65536,ht=ut?Dy:Iy,Dt=ne;ut&&(Dt=ne.slice(),Dt[1]=Dt[1]|Xw),await M(X,Dt,We,Ue,fe,!0,void 0,()=>{Ee.phase==="offering"&&(Ee.sent=!0)},w=>{Ye(w,!1,!1)}),await ot;for(let w=0;w<xe;w+=ht){We();let pe=Math.min(ht,xe-w),de=Uy(af,fe,ho+pe);Pu(de).setFloat64(As,w),de.set(ue instanceof Uint8Array?ue.subarray(w,w+pe):new Uint8Array(await ue.slice(w,w+pe).arrayBuffer()),ho),await M(X,de,We,Ue,fe),Be.forEach(Re=>Re.touch()),De?.((w+pe)/xe,I,Ae)}We(),_e().phase==="streaming"&&(Ee={phase:"done"})}catch(ut){Ye(ut);let ht=_e();throw ht.phase==="failed"&&ht.didSendOffer&&!ht.fromReceiver&&X.isOpen&&X.bufferedAmount<=Ly&&N(I,X,fe,Ru),ht.phase==="failed"?ht.error:ut}finally{let ut=_e();ut.phase==="offering"&&clearTimeout(ut.timer),je?.abort(),Be.delete(fe),!Be.size&&u.get(I)===Be&&u.delete(I)}},H=(I,X,ne,fe)=>{if(X.length<As||(ne===cf||ne===Ru)&&X.length!==As||ne===Ua&&X.length>206){U(I,os("control"));return}let ue=fe.getUint32(2);if(ne===cf){let _e=u.get(I);_e?.get(ue)?.accept()&&_e.forEach(We=>We.touch());return}if(ne===Ua){u.get(I)?.get(ue)?.fail(Rn("rejected",Ei(X.subarray(As))),!0);return}if(ne===Ru){let _e=h.get(I)?.bulkTransfers.get(ue);_e&&(Q(_e),_e.scope?.[3]("response cancelled by sender")),x();return}let xe=X.length>=ho?fe.getFloat64(As):NaN,Ae=X.subarray(ho),De=h.get(I)?.bulkTransfers.get(ue);if(!De)return;let Ue=De.message.size,ot=De.chunkSize;if(!Cu[De.state.phase].active||!Number.isSafeInteger(xe)||xe<0||xe>=Ue||xe%ot!==0||!Ae.length||Ae.length!==Math.min(ot,Ue-xe)){U(I,os("chunk"));return}let $=Te(De);if(!$)return;let Ne=xe/ot,Be=Ne>>>3,Ye=1<<(Ne&7);if(($.seenChunks[Be]&Ye)!==0){U(I,os("chunk"));return}$.seenChunks[Be]|=Ye,$.data.set(Ae,xe),$.offset+=Ae.length;let Ee=Date.now();De.lastSeenAt=Ee;for(let _e of y)_e.state.phase==="queued"&&c.get(_e.message.type)?.receiver&&(_e.lastSeenAt=Ee);if($.offset===Ue){let _e=c.get(De.message.type);_e?.receiver?Pe(De,_e,$.data,!1):ee(De),x()}else{let _e=c.get(De.message.type);_e&&ky(_e,$.offset/Ue,I,De.message.metadata)}};return{makeWireAction:(I,X={})=>{let ne=!!X.sendToPending,fe=!!X.receiveWhilePending,{maxPayloadBytes:ue,receiveScope:xe}=X,Ae=l.get(I);if(Ae){if(Ae.sendToPending!==ne||Ae.receiveWhilePending!==fe||Ae.maxPayloadBytes!==ue||Ae.receiveScope!==xe)throw su(I);return Ae.action}let De=Gt(I);if(!I||I.includes("\0")||De.length>32)throw Ve("action type must be 1\u201332 non-null UTF-8 bytes");let Ue={...ue===void 0?{}:{maxPayloadBytes:ue},...xe?{receiveScope:xe}:{},receiver:null,receiveGate:null,onReject:null,onProgress:et};c.set(I,Ue);let ot={onMessage:$=>{Ue.receiver=$,Oe(I,Ue),x()},onReceive:$=>{Ue.receiveGate=$,$&&Oe(I,Ue),x()},onReject:$=>{Ue.onReject=$},onProgress:$=>{Ue.onProgress=$},send:async($,Ne,Be,Ye,Ee)=>{if(r(Ee),$===void 0)throw Ve("action data cannot be undefined");let[_e,We]=Hg($),je=We instanceof Uint8Array?We.byteLength:We.size,ut=Be===void 0?"":Pt(Be),ht=Be===void 0?0:_a(ut);if(ht>16384-uf)throw Ve("action metadata is too large");let Dt=lf+ht+je<=16384,w=Dt?0:_++>>>0,pe=Dt?lf:uf,de=new Uint8Array(pe+ht+(Dt?je:0));de[0]=3,de[1]=(Dt?Au:La)|_e<<4,de.set(De,2);let Re=Pu(de);Re.setUint16(34,ht),Dt||(Re.setUint32(36,w),Re.setFloat64(40,je)),ht>0&&Pd(ut,de.subarray(pe,pe+ht)),Dt&&de.set(We instanceof Uint8Array?We:new Uint8Array(await We.arrayBuffer()),pe+ht);let Ie=Ne!=null;if(!Ie&&Dt&&!ne&&s){let $e=s(de,st=>Ye?.(1,st,Be),Ee);if(typeof $e=="boolean"?$e:await $e)return}let He=Ie?[Ne].flat():e(ne),qe=[...new Set(He)];if(Ie&&qe.length===0)throw Rn("disconnected","target peer list must not be empty");let Ze=[];for(let $e of qe){let st=n($e,ne);if(!st||!st.isOpen){if(Ie)throw Rn("disconnected",Ma($e));continue}Ze.push([$e,st])}let Ke=[],Je=$e=>{$e.catch(et),Ke.push($e)};for(let[$e,st]of Ze)if(Dt){r(Ee);let Ge=d.get($e),St=Ge?void 0:st.waitForDrain(Ee);if(St===!0){try{st.sendFrame(de)}catch{throw P()}Ye?.(1,$e,Be);continue}let yt=(async()=>{await Ge,await M(st,de,()=>{if(r(Ee),!st.isOpen)throw P()},Ee,void 0,void 0,St),Ye?.(1,$e,Be)})(),gt=yt.catch(et).finally(()=>{d.get($e)===gt&&d.delete($e)});d.set($e,gt),Je(Ge&&Ee?B(yt,Ee):yt)}else Je(j($e,st,de,w,We,je,Be,Ye,Ee));Ke.length>0&&await $t(Ke)}};return l.set(I,{sendToPending:ne,receiveWhilePending:fe,maxPayloadBytes:ue,receiveScope:xe,action:ot}),ot},handleData:(I,X)=>{if(X.byteLength<2||X.byteLength>65536){U(I,v);return}let ne=new Uint8Array(X);if(ne[0]!==3){U(I,"incompatible action protocol version");return}let fe=ne[1]&15,ue=ne[1]>>>4&3,xe=ne[1]>>>6,Ae=Pu(ne);if(fe>Ru||ue>By||xe>(fe===La?1:0)||fe>La&&ue!==Qw||fe!==af&&ne.length>16384){U(I,v);return}if(fe>=af){H(I,ne,fe,Ae);return}let De=fe===Au?lf:uf;if(ne.length<De){U(I,os("header"));return}let Ue=n1(ne),ot=l.get(Ue);if(!ot&&o&&(o(Ue),ot=l.get(Ue)),!t(I,!!ot?.receiveWhilePending))return;let $=Ae.getUint16(34),Ne=De+$,Be=fe===Au?ne.length-Ne:Ae.getFloat64(40),Ye=fe===La?Ae.getUint32(36):0;if(!Ue||Ne>ne.length||!Number.isSafeInteger(Be)||Be<0||fe===La&&(Be===0||Ne!==ne.length)){U(I,os("proposal"));return}let Ee;try{$&&(Ee=Ln(Ei(ne.subarray(De,Ne))))}catch{U(I,os("metadata"));return}let _e={peerId:I,type:Ue,format:ue,size:Be,metadata:Ee};if(fe===Au){let ut=ne.subarray(Ne),ht=Le(_e);if(!ht)return;let[Dt,w]=ht,pe=w?`${Ue}\0${w[0]}`:Ue,de=!!(w?w[2]:Dt.receiveGate);if(Dt.receiver&&!de&&!h.get(I)?.inlineQueues.has(pe)){let Ie;try{Ie=ff(ut,ue,!0)}catch{U(I,df);return}pf(Dt,Ie,I,Ee);return}if(!Dt.receiver&&!de&&!h.get(I)?.inlineQueues.has(pe)){V(_e,ut);return}let Re={...J(_e,w),kind:"inline",queueKey:pe,state:{phase:"pending",data:ut.slice()}};le(Re,!0)&&(me(I,pe),ce(Re));return}if(h.get(I)?.bulkTransfers.has(Ye)){U(I,"duplicate action offer");return}let We=Le(_e,Ye);if(!We)return;let je={...J(_e,We[1]),kind:"bulk",transferId:Ye,chunkSize:xe===1?Dy:Iy,state:{phase:"closed"}};le(je)&&x()},clearPeer:Fe}};var s1=1e4,r1=(n,e,t=s1)=>e?.aborted?!1:n.readyState!=="open"||n.bufferedAmount<=(n.bufferedAmountLowThreshold??0)?n.readyState==="open":new Promise(i=>{let s=!1,r=null,o=new AbortController,a=()=>u(!0),l=()=>u(!1),c=d=>{n[d]("bufferedamountlow",a),n[d]("close",l),n[d]("error",l)},u=d=>{s||(s=!0,c("removeEventListener"),o.abort(),r=Et(r),i(d))};if(r=setTimeout(()=>u(!1),t),Ft(r),c("addEventListener"),e?.addEventListener("abort",l,{once:!0,signal:o.signal}),n.readyState!=="open"||e?.aborted){u(!1);return}n.bufferedAmount<=(n.bufferedAmountLowThreshold??0)&&u(!0)}),zy=(n,e=40,t=150,i)=>{if(n.isDead)return i?.(),et;n.setHandlers({connect:et,data:et,stream:et,close:et,error:et});let s=n.channel;if(!s||s.readyState!=="open")return n.destroy(),i?.(),et;let r=typeof s.addEventListener=="function",o,a=()=>{switch(o.phase){case"done":return;case"grace-hold":Et(o.graceTimer),Et(o.capTimer);break;case"draining":Et(o.capTimer);break;default:vt(o)}o={phase:"done"},r&&(s.removeEventListener("bufferedamountlow",c),s.removeEventListener("close",a),s.removeEventListener("error",a)),n.destroy(),i?.()},l=()=>s.readyState!=="open"||typeof s.bufferedAmount!="number"||s.bufferedAmount<=0,c=()=>{o.phase==="draining"&&l()&&a()},u=setTimeout(a,Math.max(e,t));if(Ft(u),e>0){let d=setTimeout(()=>{o.phase==="grace-hold"&&(o={phase:"draining",capTimer:o.capTimer},c())},e);Ft(d),o={phase:"grace-hold",graceTimer:d,capTimer:u}}else o={phase:"draining",capTimer:u};if(r){try{s.bufferedAmountLowThreshold=0}catch{}s.addEventListener("bufferedamountlow",c),s.addEventListener("close",a),s.addEventListener("error",a)}return e<=0&&c(),a},Vy=(n,e)=>({get isOpen(){let t=n.channel?.readyState;return(!e||e())&&!n.isDead&&t!=="closing"&&t!=="closed"},get bufferedAmount(){return typeof n.channel?.bufferedAmount=="number"?n.channel.bufferedAmount:0},get maxBulkFrameBytes(){let t=n.connection?.sctp?.maxMessageSize;return typeof t=="number"&&Number.isFinite(t)&&t>=65536?65536:16384},sendFrame:t=>{n.sendData(t)},waitForDrain:t=>t?.aborted||e&&!e()||n.isDead?!1:n.channel?r1(n.channel,t):!0,close:()=>n.destroy()});var Hy=["offer","answer","candidate"],o1=131072,a1=64,c1=65536,l1=4096,u1=256;var h1=6e4,d1=/^[0-9A-Za-z]{20}$/,f1=/^[\w.~:!-]{1,64}$/,Yy=(n,e,t)=>`${n}|${e}|${t}`,p1=(n,e)=>typeof n=="string"&&n.length>0&&n.length<=e&&f1.test(n),Uu=n=>typeof n=="string"&&d1.test(n),m1=n=>p1(n,a1),g1=n=>{if(typeof n=="string"){if(n.length>o1)return null;try{let e=Ln(n);return gn(e)?e:null}catch{return null}}return gn(n)?n:null},Na=(n,e)=>typeof n[e]=="string"&&n[e]?n[e]:void 0,Gy=n=>!!(n&&typeof n=="object"&&typeof n.signal=="function"&&typeof n.destroy=="function"&&typeof n.setHandlers=="function"),y1=n=>{let e=g1(n);if(!e)return null;let t=typeof n=="string",i=Hy.some(s=>s in e);return"peerId"in e&&!Uu(e.peerId)||(i||e.offerId!==void 0)&&!m1(e.offerId)||Hy.some(s=>{if(!(s in e))return!1;let r=e[s];return typeof r!="string"||r===""||r.length>(s==="candidate"?l1:c1)})||"peer"in e&&(t||e.peer!==void 0&&!Gy(e.peer))?null:[Na(e,"peerId")??"",Na(e,"offer"),Na(e,"answer"),Na(e,"candidate"),Na(e,"offerId"),Gy(e.peer)?e.peer:void 0]},v1=n=>Ta([...n.turnConfig??[],...n.rtcConfig?.iceServers??[]],/^turns?:/i),Wy=n=>n==="closed"||n==="failed",vf=n=>{let{connection:e,channel:t}=n;return n.isDead||Wy(e.connectionState)||Wy(e.iceConnectionState)||t?.readyState==="closing"||t?.readyState==="closed"?"stale":!t||t.readyState!=="open"?"transient":"live"},x1=23333,_1=57333,qy=12,b1=7533,S1=23333,Xy=n=>!n||n.phase==="exhausted",M1=n=>n?.phase==="retrying"||n?.phase==="exhausted",gf=n=>{for(let e=0;e<n.length;e++){let t=n[e];t?.phase==="retrying"&&Et(t.retryTimer),n[e]=void 0}n.length=0},w1=n=>{for(let e=0;e<n.length;e++){let t=n[e];if(t)switch(t.phase){case"reserved":n[e]=void 0;break;case"retrying":Et(t.retryTimer),n[e]={phase:"exhausted",sendCandidate:t.sendCandidate};break;case"exhausted":break;default:vt(t)}}},T1=(n,e)=>{let t=n.relaySlots[e];t&&(t.phase==="retrying"&&Et(t.retryTimer),n.relaySlots[e]=void 0)},Iu=(n,e)=>{n?.relaySlots[e]?.phase==="reserved"&&(n.relaySlots[e]=void 0)},Ri=(n,e,t)=>(n.outbound.phase==="advertising"||n.outbound.phase==="answered")&&(!e||n.outbound.peer===e)&&(t===void 0||n.outbound.offerId===t),yf=n=>{switch(n.outbound.phase){case"idle":return n.relaySlots.some(Boolean);case"allocating":case"advertising":case"answered":return!0;default:return vt(n.outbound)}},E1=(n,e)=>{let t=0;for(let[i,s]of n)i===e||s.connection.phase==="connected"||((s.outbound.phase==="allocating"||Ri(s)&&!s.outbound.peer.isDead)&&t++,s.inbound.phase==="answering"&&!s.inbound.peer.isDead&&t++);return t},$y=n=>n.connection.phase==="disconnected"&&n.inbound.phase==="idle"&&!yf(n),si=n=>{for(let[e,t]of n)$y(t)&&n.delete(e)},Lu=new WeakMap,cs=n=>{n&&!n.isDead&&n.destroy()},ka=n=>{Lu.delete(n),n.inbound.phase==="answering"&&Et(n.inbound.expiryTimer),n.inbound={phase:"idle"}},Du=(n,e)=>{n.inbound.phase==="answering"&&n.inbound.peer===e&&(ka(n),n.connectedPeer!==e&&cs(e))},Ky=(n,e)=>{n.inbound.phase==="answering"&&n.inbound.peer!==e&&cs(n.inbound.peer),ka(n),n.connection={phase:"connected",peer:e,unhealthySince:null}},xf=(n,e)=>{n?.connection.phase==="connected"&&n.connection.peer===e&&(n.connection={phase:"disconnected"})},Ba=n=>{if(n.connection.phase!=="connected")return;let{peer:e}=n.connection;n.connection={phase:"disconnected"},cs(e)},Ci=n=>{switch(Lu.delete(n),gf(n.relaySlots),n.outbound.phase){case"idle":case"allocating":break;case"advertising":case"answered":Et(n.outbound.expiryTimer),n.outbound.peer!==n.connectedPeer&&cs(n.outbound.peer);break;default:vt(n.outbound)}n.outbound={phase:"idle"},n.didReportFailure=!1},A1=()=>({outbound:{phase:"idle"},inbound:{phase:"idle"},connection:{phase:"disconnected"},relaySlots:[],didReportFailure:!1,get offerPeer(){return Ri(this)?this.outbound.peer:null},get answeringPeer(){return this.inbound.phase==="answering"?this.inbound.peer:null},get connectedPeer(){return this.connection.phase==="connected"?this.connection.peer:null}}),fo=(n,e)=>{let t=n.get(e);if(t)return t;if(n.size>=u1){let s,r;for(let[a,l]of n){if($y(l)){s=a;break}r===void 0&&l.connection.phase==="disconnected"&&(r=a)}let o=s??r;if(o!==void 0){let a=n.get(o);a&&(cs(a.answeringPeer),Ci(a),ka(a)),n.delete(o)}}let i=A1();return n.set(e,i),i},Jy=n=>{let{appId:e,getRoomId:t,config:i,peerStates:s,getRootTopicPlaintext:r,rootTopicP:o,selfTopicP:a,toPlain:l,toCipher:c,isLeaving:u,onError:d,checkoutOffers:h,claimLeasedOffer:p,reclaimLeasedOffer:y,encryptOffer:g,initPeer:m,connectPeer:f,disconnectPeer:_,announceIntervals:T,announceIntervalMs:b,getSelfIdNow:A,selfIdP:C,onPeerDiscovered:D,shouldConnectPeer:P}=n,v=[],S=an(512),L=an(512),G=new Map,U=()=>C,N=W=>Ra(wa(r(),W)),z=W=>E1(s,W)>=64,F=(W,ie)=>{if(u()||W.connection.phase==="connected"||W.didReportFailure)return;W.didReportFailure=!0;let me=v1(i);d?.({code:"peer-connect-failed",peerId:ie,turnConfigured:me,message:`could not connect to peer ${ie} after exchanging SDP; ${me?"verify TURN server URLs and credentials":"configure TURN via turnConfig or rtcConfig.iceServers"}`,appId:e,roomId:t()})},Y=(W,ie,me)=>{let x=`${W}:${ie}`,te=Date.now(),Se=S.get(x);Se!==void 0&&te-Se<h1||(S.set(x,te),d?.({code:"decrypt-failed",peerId:W,stage:ie,message:`failed to decrypt ${ie} (incorrect password or corrupted signal)`,appId:e,roomId:t(),cause:me}))},k=(W,ie)=>{let me=setTimeout(()=>{let x=s.get(W);!x||x.connection.phase==="connected"||x.inbound.phase!=="answering"||x.inbound.peer!==ie||(x.inbound.didSendAnswer&&F(x,W),Du(x,ie),si(s))},S1);return Ft(me),me},q=(W,ie,me=_1)=>{let x=setTimeout(()=>{let te=s.get(W);!te||te.connection.phase==="connected"||!Ri(te,void 0,ie)||(te.outbound.phase==="answered"&&F(te,W),Ci(te),si(s))},me);return Ft(x),x},Q=(W,ie,me,x)=>{let te=()=>{W.offerPeer===me&&W.connection.phase!=="connected"&&(W.outbound.phase==="answered"&&F(W,ie),Ci(W)),_(me,ie),si(s)};me.setHandlers({connect:()=>{L.delete(ie),f(me,ie)},...x?{signal:x}:{},close:te,error:te})},Me=(W,ie)=>{switch(W.outbound.phase){case"advertising":return Promise.resolve([W.outbound.peer,W.outbound.offerSdp,W.outbound.offerId]);case"allocating":return W.outbound.promise;case"answered":return Promise.resolve(null);case"idle":break;default:return vt(W.outbound)}if(z(ie))return Promise.resolve(null);let me=()=>u()||W.outbound.phase!=="allocating"||W.outbound.promise!==te,te=(async()=>{let Se=A()??await U(),V;try{V=(await h(1,!1,(Fe,B)=>g(Fe,Se,B),qy))[0]}catch(Fe){if(me())return null;throw Fe}if(!V){if(me())return null;throw Ve("failed to allocate offer peer")}let{peer:J,offer:ce}=V,le=V.offerId||Ts(qy);if(me())return J.destroy(),null;let Oe=[],Le=q(ie,le);return W.didReportFailure=!1,W.outbound={phase:"advertising",peer:J,offerId:le,offerSdp:ce,expiryTimer:Le,bufferedCandidates:Oe},Q(W,ie,J,Fe=>{if(W.connection.phase!=="connected"&&Ri(W,J,le)){W.outbound.bufferedCandidates.push(Fe);for(let B of W.relaySlots)M1(B)&&B.sendCandidate(Fe)}}),[J,ce,le]})().finally(()=>{W.outbound.phase==="allocating"&&W.outbound.promise===te&&(W.outbound={phase:"idle"})});return W.outbound={phase:"allocating",promise:te},te},we=(W,ie,me,x)=>{let te=[];Ri(W)?(Et(W.outbound.expiryTimer),W.outbound.peer===me&&W.outbound.offerId===x?(te=W.outbound.bufferedCandidates,w1(W.relaySlots)):(gf(W.relaySlots),W.connectedPeer!==W.outbound.peer&&cs(W.outbound.peer))):gf(W.relaySlots),W.outbound={phase:"answered",peer:me,offerId:x,expiryTimer:q(ie,x,x1),bufferedCandidates:te}},Ce=async(W,ie,me,x=0)=>{let te=s.get(ie);if(!te||te.connection.phase==="connected"||te.inbound.phase!=="idle"||te.outbound.phase==="answered"){Iu(te,W);return}if(te.relaySlots[W]?.phase!=="reserved")return;let Se,V,J;try{[Se,V,J]=await $t([N(ie),Me(te,ie),U()])}catch(M){throw Iu(te,W),si(s),M}if(!V){Iu(te,W);return}if(u()){Ci(te);return}if((M=>M.connection.phase==="connected")(te)||te.inbound.phase!=="idle"||te.outbound.phase!=="advertising"||te.relaySlots[W]?.phase!=="reserved"){Iu(te,W);return}let[le,Oe,Le]=V,Fe=M=>{u()||te.connection.phase==="connected"||!Ri(te,le,Le)||M.type!=="candidate"||c(M,J,Le).then(j=>{!u()&&te.connection.phase!=="connected"&&Ri(te,le,Le)&&me(Se,Pt({peerId:J,offerId:Le,candidate:j.sdp}))}).catch(et)},B=setTimeout(()=>{if(x>=2||u()||te.connection.phase==="connected"||te.inbound.phase!=="idle"||te.outbound.phase!=="advertising"||te.outbound.peer!==le||te.outbound.offerId!==Le){let M=s.get(ie);M&&M.connection.phase!=="connected"&&(x>=2&&Ri(M,le,Le)?M.relaySlots[W]={phase:"exhausted",sendCandidate:Fe}:T1(M,W),si(s));return}te.relaySlots[W]={phase:"reserved"},Ce(W,ie,me,x+1).catch(M=>{u()||ii("signal",M)})},x===0&&T[W]===void 0?2e3:(T[W]??b)*.9);Ft(B),me(Se,Pt({peerId:J,offerId:Le,offer:Oe})),te.relaySlots[W]={phase:"retrying",retryTimer:B,sendCandidate:Fe},te.outbound.bufferedCandidates.forEach(Fe)},ye=async(W,ie,me,x,te,Se)=>{if(W.inbound.phase!=="answering"||W.inbound.peer.isDead||W.inbound.replay.offer!==x||W.inbound.replay.offerId!==te)return;let{replay:V}=W.inbound,J=V.lastSentAt[ie];if(J!==void 0&&Date.now()-J<1e3)return;V.lastSentAt[ie]=Date.now();let ce=await N(me);if(!u()&&W.connection.phase!=="connected"&&W.inbound.phase==="answering"&&W.inbound.replay===V){let le=Oe=>{Se(ce,Oe)};V.relays[ie]=le,V.messages.forEach(le)}},Te=(W,ie,me)=>{let x=`${W}|${me}|${ie}`,te=G.get(x);if(te)return te;let Se=l({type:"offer",sdp:ie},W,me).catch(V=>(Y(W,"offer",V),null)).finally(()=>{G.delete(x)});return G.set(x,Se),Se},ee=async(W,ie,me,x,te)=>{if(!x)return;let Se=A()??await U();if(P&&!P(ie,"inbound"))return;let V=s.get(ie);if(V&&(V.inbound.phase==="answering"||V.outbound.phase==="answered"))return ye(V,W,ie,me,x,te);if(V&&yf(V)&&Se<ie||z(ie))return;let J=await Te(ie,me,x);if(!J||u())return;let ce=fo(s,ie);if(ce.connection.phase==="connected")return;if(ce.inbound.phase==="answering"||ce.outbound.phase==="answered")return ye(ce,W,ie,me,x,te);if(yf(ce)){if(Se<ie)return;Ci(ce)}if(z(ie)){si(s);return}let le=m(!1,i),Oe={offer:me,offerId:x,messages:[],lastSentAt:[],relays:[]};Oe.lastSentAt[W]=Date.now();let Le=k(ie,le),Fe=[];ce.didReportFailure=!1,ce.inbound={phase:"answering",peer:le,offerId:x,expiryTimer:Le,didSendAnswer:!1,replay:Oe};let B=se=>!u()&&se.inbound.phase==="answering"&&se.inbound.peer===le&&!le.isDead,M=()=>{ce.inbound.phase==="answering"&&ce.inbound.peer===le&&ce.connection.phase!=="connected"&&ce.inbound.didSendAnswer&&F(ce,ie),Du(ce,le),_(le,ie),si(s)};if(le.setHandlers({connect:()=>{L.delete(ie),f(le,ie)},close:M,error:M}),le.isDead){Du(ce,le),si(s);return}let j=await N(ie);if(!B(ce)||ce.inbound.replay!==Oe)return;Oe.relays[W]=se=>{te(j,se)};let H=Promise.resolve(),re=se=>{H=H.then(async()=>{let I=await c(se,Se,x);if(!B(ce))return;let X=se.type==="answer",ne=Pt({peerId:Se,offerId:x,...X?{answer:I.sdp}:{candidate:I.sdp}}),fe=Date.now();if(Oe.messages.push(ne),Oe.relays.forEach((ue,xe)=>{ue&&(Oe.lastSentAt[xe]=fe,ue(ne))}),X&&Fe){ce.inbound.didSendAnswer=!0;let ue=Fe;Fe=null,ue.forEach(re)}}).catch(et)};le.setHandlers({signal:se=>{!B(ce)||se.type!=="answer"&&se.type!=="candidate"||(se.type==="candidate"&&Fe?Fe.push(se):re(se))}}),await le.signal(J)},K=async(W,ie,me,x)=>{if(!me)return;let te=s.get(W);if(!x&&!te?.offerPeer&&!te?.answeringPeer)return;let Se;try{Se=await l({type:lu,sdp:ie},W,me)}catch{return}let V=s.get(W),J=x&&!x.isDead?x:V&&Ri(V,void 0,me)?V.outbound.peer:V?.inbound.phase==="answering"&&V.inbound.offerId===me?V.inbound.peer:null;J&&!J.isDead&&J.signal(Se)},ve=async(W,ie,me,x)=>{if(!me)return;if(P&&!P(W,x?"outbound":"inbound")){if(x)y(x),cs(x);else{let ce=s.get(W);ce&&Ri(ce,void 0,me)&&Ci(ce)}return}let te=A()??await U(),Se;try{Se=await l({type:"answer",sdp:ie},W,me)}catch(ce){x&&(y(x),cs(x)),Y(W,"answer",ce);return}if(x){if(!p(x)||x.isDead){cs(x);return}let ce=fo(s,W);if(ce.connection.phase==="connected"||ce.outbound.phase==="answered"||ce.inbound.phase==="answering"&&!ce.inbound.peer.isDead&&te>W){x.destroy();return}ce.inbound.phase==="answering"&&Du(ce,ce.inbound.peer),Ci(ce),we(ce,W,x,me),Q(ce,W,x),x.signal(Se);return}let V=s.get(W);if(!V||V.outbound.phase!=="advertising"||V.outbound.offerId!==me||V.outbound.peer.isDead)return;let J=V.outbound.peer;we(V,W,J,me),J.signal(Se)},Pe=(W,ie,me,x)=>N(W).then(te=>{!u()&&me.connection.phase!=="connected"&&me.inbound.phase==="idle"&&me.outbound.phase!=="answered"&&x(te,Pt({peerId:ie}))});return{handleMessage:W=>async(ie,me,x)=>{try{if(u())return;v[W]=x;let te=y1(me);if(!te)return;let[Se,V,J,ce,le,Oe]=te,Le=A();if(!Se||Le&&Se===Le)return;let[Fe,B,M]=await $t([o,a,U()]);if(Se===M||u()||ie!==Fe&&ie!==B)return;D?.(Se,W,x);let j=s.get(Se);if(j?.connection.phase==="connected"){let H=vf(j.connection.peer);if(H==="live"){j.connection.unhealthySince=null;return}if(H==="stale")Ba(j);else{let re=Date.now();if(re-(j.connection.unhealthySince??=re)<b1)return;Ba(j)}}if(!V&&!J&&!ce){if(P&&!P(Se,"outbound")||!s.has(Se)&&z(Se))return;let H=fo(s,Se);if(H.inbound.phase!=="idle"||H.connection.phase==="connected"||H.outbound.phase==="answered")return;if(M>=Se&&!H.offerPeer){let re=Lu.get(H);re||(re=[],Lu.set(H,re));let se=re[W];if(se!==void 0&&Date.now()-se<1e3)return;re[W]=Date.now(),await Pe(Se,M,H,x);return}Xy(H.relaySlots[W])&&(H.relaySlots[W]={phase:"reserved"},await Ce(W,Se,x));return}if(V){await ee(W,Se,V,le,x);return}if(ce){await K(Se,ce,le,Oe);return}J&&await ve(Se,J,le,Oe)}catch(te){u()||ii("signal",te)}},dialPeer:W=>{Uu(W)&&U().then(ie=>{if(u()||!W||W===ie||P&&!P(W,"outbound")||!s.has(W)&&z(W))return;let me=fo(s,W);if(me.connection.phase==="connected"||me.inbound.phase!=="idle"||me.outbound.phase!=="idle"||!v.some(Boolean))return;let x=Date.now(),te=L.get(W);if(te&&x<te[1])return;let Se=(te?.[0]??0)+1;L.set(W,[Se,x+Math.min(6e4,2e3*2**(Se-1))]),v.forEach((V,J)=>{V&&(ie<W?me.outbound.phase!=="answered"&&Xy(me.relaySlots[J])&&(me.relaySlots[J]={phase:"reserved"},Ce(J,W,V).catch(ce=>{u()||ii("signal",ce)})):Pe(W,ie,me,V).catch(et))})}).catch(ie=>{u()||ii("signal",ie)})}}};var R1=18e4,C1=20,Zy=Ve("room left while preparing offer"),jy=n=>{let e=new WeakMap,t=new Set,i=!1,s=l=>{let c=e.get(l);c?.phase==="leased"&&Et(c.timer),t.delete(l),e.set(l,{phase:"closed"}),l.destroy()},r=l=>{if(i||l.isDead)return!1;let c=e.get(l);if(!c)return!0;switch(c.phase){case"leased":return Et(c.timer),t.delete(l),e.set(l,{phase:"claimed"}),!0;case"claimed":return!0;case"closed":return!1;default:return vt(c)}},o=l=>{e.get(l)?.phase==="leased"&&s(l)},a=(l,c,u,d=C1)=>{let h=async(p=!1)=>{if(i)throw Zy;let y=n(),g=Ts(d);try{let m=await u(y,g);if(i)throw Zy;if(c){let f=setTimeout(()=>{e.get(y)?.phase==="leased"&&s(y)},R1);return Ft(f),e.set(y,{phase:"leased",timer:f}),t.add(y),{peer:y,offer:m,offerId:g,claim:()=>{r(y)},reclaim:()=>o(y)}}return{peer:y,offer:m,offerId:g}}catch(m){if(y.destroy(),!p&&!i)return h(!0);throw m}};return $t(ou(l,()=>h()))};return{checkout:a,getOffers:(l,c)=>a(l,!0,c),claimLeased:r,reclaimLeased:o,destroy:()=>{if(!i){i=!0;for(let l of Array.from(t))s(l)}}}};var P1=15e3,I1=150,D1=5e3,Qy="icecandidate",e0="icegatheringstatechange",L1="iceconnectionstatechange",Fu="offer",U1="answer",F1=/out of range/i,N1=128,B1=8192,_f=(n,e)=>{let{trickleIce:t,rtcConfig:i,rtcPolyfill:s,turnConfig:r}=e,o=[...i?.iceServers??k1,...r??[]],a=new(s??RTCPeerConnection)({...i,iceServers:o}),l,c,u,d=new Set,h=t!==!1,p=[],y=null,g=new WeakMap,m=(V,J)=>{let ce=g.get(V);ce||(ce=new Set,g.set(V,ce)),ce.add(J)},f={phase:"open"},_={phase:"idle"},T=0,b={phase:"unbound-idle"},A,C=[],D,P=[],v=null,S,L=null,G=n?new Promise(V=>{L=V}):void 0,U=V=>{if(L){let J=L;L=null,S=V,J(V)}},N=()=>{f.phase==="disconnected-grace"&&(Et(f.timer),f={phase:"open"})},z=()=>{f.phase!=="closed"&&(f.phase==="disconnected-grace"&&Et(f.timer),f={phase:"closed"},T+=1,_={phase:"idle"},U(),b.phase==="unbound-buffering"&&(Et(b.deadlineTimer),b.queue.length=0),b={phase:"closed"},A=void 0,C.length=0,D=void 0,P.length=0,p.length=0,d.forEach(V=>V()),c?.())},F=()=>(f.phase!=="closed"&&a.connectionState==="closed"&&z(),f.phase==="closed"),Y=V=>{if(!F()){if(V.type===Fu){let J=L!==null;if(U(V),J&&!A&&!a.remoteDescription)return}A?A(V):C.push(V)}},k=V=>{if(!F()){if(A){let J=A;A=ce=>{J(ce),V(ce)};return}A=V;for(let J of C.splice(0)){if(F()||!A)break;A(J)}}},q=V=>({type:V.localDescription?.type??Fu,sdp:V.localDescription?.sdp??""}),Q=()=>a.remoteDescription?.sdp?.match(/a=ice-ufrag:(\S+)/)?.[1]??null,Me=V=>{if(!a.remoteDescription)return!1;let J=(a.remoteDescription.sdp?.match(/^m=/gm)??[]).length;if(typeof V.sdpMLineIndex=="number"&&J>0&&V.sdpMLineIndex>=J)return!1;let ce=Q();return!(ce&&V.usernameFragment&&V.usernameFragment!==ce)},we=async V=>{try{return await a.addIceCandidate(V),!0}catch(J){if(J instanceof Error&&F1.test(J.message)&&typeof V.sdpMLineIndex=="number")return!1;throw J}},Ce=V=>{F()||(p.length>=N1&&p.shift(),p.push(V))},ye=async()=>{if(F()||!a.remoteDescription||y&&(await y,F()||!a.remoteDescription)||!p.length)return;let V=(async()=>{let J=[];try{for(;!F()&&a.remoteDescription&&p.length>0;){let ce=Q();for(let le of p.splice(0)){if(F())return;ce&&le.usernameFragment&&le.usernameFragment!==ce||(!Me(le)||!await we(le))&&J.push(le)}}}finally{if(!F()&&J.length>0){let ce=p.splice(0);for(let le of[...J,...ce])Ce(le)}y=null}})();y=V,await V},Te=async V=>{if(y||!Me(V)){Ce(V);return}await we(V)||Ce(V)},ee=V=>{V.binaryType="arraybuffer",V.bufferedAmountLowThreshold=65535;let J=()=>{Xn("excessive pre-handler data; disconnecting peer"),V.close(),a.close(),z()};V.onmessage=ce=>{if(v!==V||b.phase==="closed")return;let le=ce.data,Oe=b.phase==="bound"?65536:17408;if(!(le instanceof ArrayBuffer)&&!ArrayBuffer.isView(le)||le.byteLength>Oe){J();return}switch(b.phase){case"bound":b.handler(le);break;case"unbound-idle":{let Le=setTimeout(J,1e4);Ft(Le),b={phase:"unbound-buffering",queue:[le],deadlineTimer:Le};break}case"unbound-buffering":if(b.queue.length>=64){J();return}b.queue.push(le);break;default:vt(b)}},V.onopen=()=>{v===V&&!F()&&l?.()},V.onclose=()=>{v===V&&z()},V.onerror=({error:ce})=>{v!==V||F()||ce?.errorDetail==="sctp-failure"&&(ce.sctpCauseCode===12||/^User-Initiated Abort\b/.test(ce.message))||u?.(Bn(ce,"data channel error"))}},K=Ta(o,/^turns?:/i),ve=!K&&Ta(o,/^stuns?:/i),Pe=K?/\btyp relay\b/:ve?/\btyp (?:srflx|relay|prflx)\b/:/\btyp (?:host|srflx|relay|prflx)\b/,W=async V=>(await new Promise(J=>{let ce=!1,le=null,Oe=()=>{ce||(ce=!0,Et(M),Et(le),V.removeEventListener(e0,Fe),V.removeEventListener(Qy,B),d.delete(Oe),J())},Le=(j="")=>{if(ce)return;let H=`${V.localDescription?.sdp??""}
${j}`;Pe.test(H)&&(Et(le),le=setTimeout(Oe,I1),Ft(le))},Fe=()=>{V.iceGatheringState==="complete"||F()?Oe():Le()},B=j=>{let{candidate:H}=j;H?Le(H.candidate):Oe()},M=setTimeout(Oe,P1);Ft(M),d.add(Oe),V.addEventListener(e0,Fe),V.addEventListener(Qy,B),Fe()}),q(V)),ie=()=>h?q(a):W(a),me=async V=>{let J=await ie();if(!(F()||V!==void 0&&T!==V))return Y(J),J};n?(v=a.createDataChannel("data"),ee(v)):a.ondatachannel=({channel:V})=>{v&&v!==V&&(v.onopen=v.onclose=v.onmessage=v.onerror=null,v.close()),v=V,ee(V)};let x=async()=>{if(F()||_.phase!=="idle"||a.signalingState!=="stable"){F()&&U();return}let V=++T;_={phase:"making-offer",gen:V};try{return await a.setLocalDescription(),F()||T!==V?void 0:await me(V)}catch(J){if(T!==V)return;U(),u?.(Bn(J,"failed to create local offer"))}finally{_.phase==="making-offer"&&_.gen===V&&(_={phase:"idle"})}};a.onnegotiationneeded=()=>{x()},a.onicecandidate=({candidate:V})=>{if(!h||!V||F())return;let J=typeof V.toJSON=="function"?V.toJSON():{candidate:V.candidate,sdpMid:V.sdpMid,sdpMLineIndex:V.sdpMLineIndex,usernameFragment:V.usernameFragment};Y({type:lu,sdp:JSON.stringify(J)})};let te=()=>a.connectionState==="disconnected"||a.iceConnectionState==="disconnected",Se=()=>{if(f.phase==="closed")return;let V=a.connectionState,J=a.iceConnectionState;if(V==="failed"||V==="closed"||J==="failed"||J==="closed"){z();return}if(V==="connected"||V==="connecting"||J==="connected"||J==="completed"||J==="checking"){N();return}if(te()&&f.phase==="open"){let ce=setTimeout(()=>{f.phase==="disconnected-grace"&&(f={phase:"open"},te()&&z())},D1);Ft(ce),f={phase:"disconnected-grace",timer:ce}}};return a.onconnectionstatechange=Se,a.addEventListener(L1,Se),a.ontrack=V=>{let J=V.streams[0];J&&!F()&&(D?D(J):P.push(J))},n&&queueMicrotask(()=>{!F()&&_.phase==="idle"&&a.signalingState==="stable"&&!a.localDescription&&a.onnegotiationneeded?.(new Event("negotiationneeded"))}),{connection:a,get channel(){return v},get isDead(){return F()},getOffer:async()=>{if(n)return L!==null?G:S&&!a.remoteDescription?S:a.localDescription?.type===Fu?ie():S},async signal(V){if(!F()){if(V.type==="candidate"){if(V.sdp.length>B1)return;try{let J=JSON.parse(V.sdp);J&&typeof J=="object"&&await Te(J)}catch(J){u?.(Bn(J,"failed to parse remote candidate"))}return}if(!(v?.readyState==="open"&&!V.sdp?.includes("a=rtpmap")))try{let J={...V};if(V.type===Fu){let ce=_.phase==="making-offer"||a.signalingState!=="stable"&&_.phase!=="applying-remote-answer";return ce&&n?void 0:(T+=1,_.phase==="making-offer"&&(_={phase:"idle"}),ce&&a.signalingState!=="stable"?await $t([a.setLocalDescription({type:"rollback"}),a.setRemoteDescription(J)]):await a.setRemoteDescription(J),await ye(),await a.setLocalDescription(),await me())}if(V.type===U1){_={phase:"applying-remote-answer"};try{await a.setRemoteDescription(J),await ye()}finally{_.phase==="applying-remote-answer"&&(_={phase:"idle"})}}}catch(J){F()||u?.(Bn(J,"failed to apply remote signal"))}}},sendData:V=>{if(F()||!v||v.readyState==="closing"||v.readyState==="closed")throw Ve(Ai);v.send(V)},destroy:()=>{N(),U(),v?.close(),a.connectionState!=="closed"&&a.close(),z()},setHandlers:V=>{if("connect"in V&&(l=V.connect),"close"in V&&(c=V.close),"error"in V&&(u=V.error),"data"in V&&b.phase!=="closed"){let J=V.data;if(J){let ce=[];b.phase==="unbound-buffering"&&(Et(b.deadlineTimer),ce=b.queue.splice(0)),b={phase:"bound",handler:J};for(let le of ce){if(b.phase!=="bound")break;b.handler(le)}}else b.phase==="unbound-buffering"&&Et(b.deadlineTimer),b={phase:"unbound-idle"}}if(V.signal&&k(V.signal),"stream"in V&&!F()&&(D=V.stream,D))for(let J of P.splice(0)){if(F()||!D)break;D(J)}},addStream:V=>{V.getTracks().forEach(J=>{let ce=a.addTrack(J,V);ce&&m(V,ce)})},removeStream:V=>{let J=g.get(V);if(J){g.delete(V),J.forEach(le=>a.removeTrack(le));return}let ce=V.getTracks();a.getSenders().forEach(le=>{le.track&&ce.includes(le.track)&&a.removeTrack(le)})},addTrack:(V,J)=>{let ce=a.addTrack(V,J);ce&&J&&m(J,ce)},removeTrack:(V,J)=>{let ce=a.getSenders().find(le=>le.track===V);ce&&(J&&g.get(J)?.delete(ce),a.removeTrack(ce))},replaceTrack:(V,J)=>{let ce=a.getSenders().find(le=>le.track===V);if(ce)return ce.replaceTrack(J)}}},k1=[...ou(3,(n,e)=>`stun:stun${e||""}.l.google.com:19302`),"stun:stun.cloudflare.com:3478"].map(n=>({urls:n}));var O1=64,Nu="request failed",t0=n=>gn(n)&&typeof n.r=="string"?n:null,bf=n=>{let e=t0(n);return e?[e.r,Object.hasOwn(e,"m")?e.m:void 0]:null},z1=n=>{let e=t0(n);return e?[e.r,typeof e.e=="string"?e.e:void 0]:null},po=(n,e)=>e===void 0?n:{...n,metadata:e},V1=(n,e)=>n?{[iu]:n,...e===void 0?{}:{m:e}}:e,Sf=n=>{if(gn(n)&&iu in n){let e=n[iu];return[du(e)?e:void 0,Object.hasOwn(n,"m")?n.m:void 0]}return[void 0,n]},H1=n=>{if(n===void 0)return[];let e=[n].flat().filter(Boolean);if(e.length===0)throw Ve("action roles must contain at least one non-empty role name");return[...new Set(e)].sort()},G1=(n,e)=>n.length===e.length&&n.every((t,i)=>t===e[i]),n0=n=>{let e=n.getTransport,t=A=>n.getPeerUserId?n.getPeerUserId(A):A,i=A=>n.getPeerRoles?[...n.getPeerRoles(A)]:[],s=A=>!!e(A,!1)?.isOpen,r=Object.create(null),o=new Map,a=new Map,l=new Map,{makeWireAction:c,handleData:u,clearPeer:d}=Oy({resolveTransport:e,getPeerIds:n.getPeerIds,canReceiveFromPeer:n.canReceiveFromPeer,onPeerError:n.onPeerError,...n.broadcastInline?{broadcastInline:n.broadcastInline}:{},...n.onUnknownType?{onUnknownType:n.onUnknownType}:{},...n.maxReceiveBytes===void 0?{}:{maxReceiveBytes:n.maxReceiveBytes}}),h=(A,C)=>A?(D,P)=>{let v=A(D,po({peerId:P,userId:t(P)},C));v&&typeof v.then=="function"&&Promise.resolve(v).catch(S=>ii("progress handler",S))}:void 0,p=(A,C={})=>{let D=A.startsWith("@_")?A:`@_${A}`,P=!!C.sendToPending,v=c(D,C),S=o.get(D);if(S)return S;let[L,G,,U]=ni("progress handler"),[N,z]=ni("internal action handler",q=>{v.onMessage(q?(Q,Me,we)=>{z(Q,po({peerId:Me,userId:t(Me)},we))}:null)}),[F,Y]=nu("onReceive",q=>{v.onReceive(q?Q=>q(po({peerId:Q.peerId,userId:t(Q.peerId),byteLength:Q.byteLength,signal:Q.signal},Q.metadata)):null)});v.onProgress((q,Q,Me)=>{U()&&G(q,po({peerId:Q,userId:t(Q)},Me))});let k=ss({send:(q,Q={})=>v.send(q,n.resolveSendTarget?n.resolveSendTarget(Q.target,P):Q.target,Q.metadata,h(Q.onProgress,Q.metadata),Q.signal),onMessage:(q,Q)=>N(q,Q),onReceiveProgress:(q,Q)=>L(q,Q),onReceive:(q,Q)=>F(q??Y(),Q)},["onMessage","onReceive","onReceiveProgress"]);return o.set(D,k),k},y=A=>{let C=A.state;switch(C.phase){case"done":return!1;case"preparing":return A.state={phase:"done"},a.delete(A.requestId),C.controller.abort(),!0;case"active":return A.state={phase:"done"},Et(C.timer),a.delete(A.requestId),C.controller.abort(),!0;default:return vt(C)}},g=A=>A.state.phase==="done",m=(A,C)=>{if(A.state.phase!=="preparing")return!1;let D=null;return C!==void 0&&(D=setTimeout(()=>{A.state.phase==="active"&&A.reject(Rn("timeout","request timed out"))},C),Ft(D)),A.state={phase:"active",controller:A.state.controller,timer:D},!0},f=(A,C)=>{d(A);let D=l.get(A);D&&(l.delete(A),D.forEach(v=>v.abort()));let P=Rn("disconnected",An(C,Ai));for(let v of Array.from(a.values()))if(v.peerId===A)switch(v.state.phase){case"preparing":case"active":v.reject(P);break;case"done":break;default:vt(v.state)}},_=(A,C)=>{let D=z1(C),P=D?a.get(D[0]):void 0;return D&&P&&P.state.phase==="active"&&P.peerId===A?[D,P]:null},T=c("@_response",{receiveScope:(A,C)=>{let D=_(A,C);if(!D)return null;let[P,v]=D;if(v.state.phase!=="active")return null;let S=P[1]===void 0?v.getReceive():null;return[P[0],v.state.controller.signal,S?L=>S({byteLength:L.byteLength,peerId:L.peerId,userId:t(L.peerId),kind:"response",signal:L.signal,roles:i(L.peerId)}):null,L=>{v.reject(Rn("rejected",L))}]}});T.onProgress((A,C,D)=>{let P=_(C,D);P&&P[0][1]===void 0&&P[1].emitReceiveProgress(A,{peerId:C,userId:t(C)})}),T.onMessage((A,C,D)=>{let P=_(C,D);if(!P)return;let[v,S]=P;v[1]!==void 0?S.reject(Rn("rejected",v[1])):S.resolve(A)});let b=(A,C,D)=>{if(!D&&A.startsWith("@_"))throw Ve(`action namespace "${A}" is reserved for internal protocol use`);if(C&&("onMessage"in C||"onRequest"in C||"onReceive"in C||"onReceiveProgress"in C))throw Ve("makeAction config does not accept event handlers; subscribe via action.on*(fn)");let P=C?.kind??"message",v=H1(C?.roles),S=v.length>0,L=r[A];if(L){if(L.kind!==P||L.internal!==D||!G1(L.requiredRoles,v))throw su(A);return L.action}S&&n.registerActionAuthority?.(A,v);let G=c(A),[U,N,z,F]=ni("progress handler"),Y=x=>Sf(P==="request"?bf(x)?.[1]:x),k=x=>(n.resolveRequestTarget?n.resolveRequestTarget(x,!1):x)??x,q=(x,te)=>po({peerId:x,userId:t(x),roles:i(x)},te),Q=(x,te)=>({...q(x.peerId,te),byteLength:x.byteLength,signal:x.signal,kind:P}),Me=()=>{if(!Ce()&&!S){G.onReceive(null);return}G.onReceive(x=>{let[te,Se]=Y(x.metadata);if(!S){let ce=Ce();return ce?ce(Q(x,Se)):!0}if(!n.authorizePeerAction)return!1;let V=n.authorizePeerAction(x.peerId,v,te),J=ce=>{if(!ce)return!1;let le=Ce();return le?le(Q(x,Se)):!0};return typeof V=="boolean"?J(V):V.then(J,()=>!1)})},[we,Ce,ye]=nu("onReceive",()=>Me());Me(),G.onProgress((x,te,Se)=>{if(F()){let[,V]=Y(Se);N(x,po({peerId:te,userId:t(te)},V))}});let Te=async x=>{if(!S)return x;if(!n.getLocalActionCert)throw Ve(`${rs} for action "${A}": requires [${v.join(", ")}]`);let te=await n.getLocalActionCert(v,A);return V1(te,x)};if(P==="message"){let x=(ce,le,Oe)=>{if(S&&(!n.authorizePeerAction||n.authorizePeerAction(le,v)!==!0))return;let[,Le]=Sf(Oe);Se(ce,q(le,Le))},[te,Se,V]=ni("action handler",ce=>G.onMessage(ce?x:null)),J=ss({send:async(ce,le={})=>{Fa(le.signal);let Oe=S?await Te(le.metadata):le.metadata;await G.send(ce,n.resolveSendTarget?n.resolveSendTarget(le.target,!1):le.target,Oe,h(le.onProgress,le.metadata),le.signal)},onMessage:(ce,le)=>te(ce,le),onReceive:(ce,le)=>we(ce,le),onReceiveProgress:(ce,le)=>U(ce,le)},["onMessage","onReceive","onReceiveProgress"]);return r[A]={kind:P,requiredRoles:v,action:J,internal:D,clear:()=>{V(),ye(),z()}},J}G.onReject((x,te,Se)=>{let V=bf(te);V&&T.send(null,x,{r:V[0],e:Se}).catch(et)});let ee=(x,te,Se)=>{let V=bf(Se);if(!V)return;let J=V[0],ce=l.get(te);if((ce?.size??0)>=O1){T.send(null,te,{r:J,e:"too many concurrent requests"}).catch(et);return}let le=new AbortController;ce||(ce=new Set,l.set(te,ce)),ce.add(le),(async()=>{if(S&&(!n.authorizePeerAction||await n.authorizePeerAction(te,v)!==!0))throw Ve(`${rs} for request`);let Le=ve();if(!Le)throw Ve("no active request handler");let[,Fe]=Sf(V[1]),B=await Le(x,{...q(te,Fe),signal:le.signal});if(B===void 0)throw Ve("request handler returned undefined");return B})().then(Le=>le.signal.aborted?void 0:T.send(Le,te,{r:J},void 0,le.signal),Le=>le.signal.aborted?void 0:T.send(null,te,{r:J,e:An(Le,Nu).slice(0,512)},void 0,le.signal)).catch(et).finally(()=>{let Le=l.get(te);Le?.delete(le),Le&&!Le.size&&l.delete(te),le.abort()})},[K,ve,Pe]=nu("onRequest",x=>G.onMessage(x?ee:null)),W=async(x,te,Se,V)=>{let{metadata:J,onProgress:ce,signal:le,timeoutMs:Oe}=V;if(Fa(le),!s(te))throw Rn("disconnected",Ma(Se));let Le=crypto.randomUUID(),Fe=new AbortController,{promise:B,resolve:M,reject:j}=Promise.withResolvers();B.catch(et);let H={requestId:Le,peerId:te,state:{phase:"preparing",controller:Fe},getReceive:Ce,emitReceiveProgress:N,resolve:se=>{y(H)&&M(se)},reject:se=>{y(H)&&j(se)}};if(a.set(Le,H),le){let se=()=>{H.reject(Rn("aborted",ba))};le.aborted?se():le.addEventListener("abort",se,{once:!0,signal:Fe.signal})}if(g(H))return await B;let re=J;if(S){try{re=await Te(J)}catch(se){return H.reject(Bn(se,Nu)),await B}if(g(H))return await B;if(!s(te))return H.reject(Rn("disconnected",Ma(Se))),await B}if(!m(H,Oe))return await B;try{let se=le?AbortSignal.any([Fe.signal,le]):Fe.signal;return G.send(x,te,re===void 0?{r:Le}:{r:Le,m:re},h(ce,J),se).catch(I=>{H.reject(Bn(I,Nu))}),await B}finally{H.reject(Rn("aborted",ba))}},me=ss({request:(x,te)=>{let{target:Se,...V}=te;return W(x,k(Se),Se,V)},requestMany:async(x,te)=>{let{targets:Se,onResult:V,...J}=te;return Fa(J.signal),$t(Se.map(async ce=>{let le=k(ce),Oe={peerId:le,userId:t(le)||ce},Le;try{Le={...Oe,status:"fulfilled",value:await W(x,le,ce,J)}}catch(Fe){let B=Bn(Fe,Nu);if(B.kind==="aborted"||!B.kind)throw B;Le=B.kind==="timeout"||B.kind==="disconnected"?{...Oe,status:B.kind}:{...Oe,status:"rejected",error:B}}return V?.(Le),Le}))},onRequest:(x,te)=>K(x,te),onReceive:(x,te)=>we(x,te),onReceiveProgress:(x,te)=>U(x,te)},["onRequest","onReceive","onReceiveProgress"]);return r[A]={kind:P,requiredRoles:v,action:me,internal:D,clear:()=>{Pe(),ye(),z()}},me};return{makeAction:((A,C)=>b(A,C,!1)),makeInternalAction:p,makeInternalRequestAction:A=>{let C=A.startsWith("@_")?A:`@_${A}`;return b(C,{kind:"request"},!0)},handleData:u,clearPeer:f,clearListeners:()=>{Bg(r).forEach(A=>{A.internal||A.clear()})}}};var hr=Ve("peer identity verification failed"),Bu=Ve("peer disconnected during handshake"),i0=1e4,W1=16,Ou=`__${ti}_id`,q1=Tn("id-hs",2),s0=n=>{if(!n||typeof n!="string")return[];let e=n.matchAll(/^a=fingerprint:([^\r\n]+)$/gm),t=new Set;for(let i of e){let s=i[1]?.trim().toLowerCase();s&&t.add(s)}return[...t].sort()},X1=async(n,e,t,i,s=[])=>{if(!n||typeof n!="object")throw hr;let r=n;if(r[Ou]!==e||typeof r.n!="string"||r.n.length<16||!Array.isArray(r.dtls)||!En(r.uid)||typeof r.pk!="string"||typeof r.uk!="string"||e===2&&(typeof r.ps!="string"||typeof r.us!="string"))throw hr;let o=r.dtls.filter(d=>typeof d=="string");if(i.length>0&&i.join(",")!==o.join(",")||s.length>0&&o.length===0)throw Ve("DTLS fingerprint mismatch");let a=Pa(r.pk),l=Pa(r.uk);if(!a||!l)throw hr;let[c,u]=await $t([hy(t,a),Yd(r.uid,l)]);if(!c||!u)throw hr;return[r.n,o,r.uid,a,l,typeof r.ps=="string"?r.ps:void 0,typeof r.us=="string"?r.us:void 0]},r0=async(n,e,t,i,s)=>{let[r,o]=await $t([uo(mi(e),n,i),uo(mi(t),n,s)]);if(!r||!o)throw hr},a0=n=>{let{endpointIdentityP:e,appId:t,roomId:i,getUserIdentity:s,onVerified:r}=n,o=async(c,u)=>{let d=await e,[h,p]=await $t([d.sign(c),u.sign(c)]);return{ps:Un(h),us:Un(new Uint8Array(p))}},a=(c,u,d,h,p,y,g,m,f)=>Gt(Pt([q1,t,c,u,d,h,p,y,g,m,f]));return{run:async(c,u,d,h,p)=>{let[y,g,m]=await $t([i,s(),e]),f=m.peerId,_=p??n.getPeerHandle?.(c),T=s0(_?.connection?.localDescription?.sdp),b=s0(_?.connection?.remoteDescription?.sdp);if(_?.connection&&(!T.length||!b.length))throw Ve("DTLS fingerprint missing");let A=(Q,Me,we)=>u({[Ou]:Q,n:Me,dtls:T,uid:g.userId,pk:co(m.signPubJwk),uk:co(g.signPubJwk),...we}),C=(Q,Me)=>X1(Q,Me,c,b,T),D=Q=>b.length>0?b:Q,P=(Q,Me,we)=>({userId:Q,peerPubKey:Me,userPubKey:we});if(h){let Q=crypto.randomUUID();await A(1,Q);let{data:Me}=await d(),[we,Ce,ye,Te,ee,K,ve]=await C(Me,2),Pe=a(y,f,c,Q,we,T,D(Ce),g.userId,ye);await r0(Pe,K,ve,Te,ee);let W=await o(Pe,g),ie=()=>u({[Ou]:3,...W}),me=P(ye,Te,ee);try{r?.(c,me,_)}catch(x){throw x===Yn&&await ie(),x}return await ie(),me}let{data:v}=await d(),[S,L,G,U,N]=await C(v,1),z=crypto.randomUUID(),F=a(y,c,f,S,z,D(L),T,G,g.userId);await A(2,z,await o(F,g));let{data:Y}=await d();if(!Y||typeof Y!="object")throw hr;let k=Y;if(k[Ou]!==3||typeof k.ps!="string"||typeof k.us!="string")throw hr;await r0(F,k.ps,k.us,U,N);let q=P(G,U,N);return r?.(c,q,_),q}}},o0=(n,e)=>{n.messages.length=0;for(let[,t]of n.waiters.splice(0))t(e)},ku=n=>{"timer"in n&&Et(n.timer)},c0=n=>{let{selfIdP:e,onPeerHandshake:t,onHandshakeError:i,deferResponderReady:s,sendHandshakeData:r,sendHandshakeReady:o,onLocalHandshakePassed:a,acquireAdmissionSlot:l,beforeSendHandshakeReady:c,onActivate:u,onFailure:d}=n,h=new Map,p=(_,T)=>{let b=h.get(_);if(!(!b||b.phase==="active"||T&&b.peer!==T))return b},y=(_,T)=>{ku(T),h.set(_,{phase:"active",peer:T.peer}),u(_,T.peer)},g=(_,T,b)=>{let A=h.get(_);!A||A.peer!==T||(ku(A),i?.(_,b),d(_,T,b))},m=(_,T,b,A)=>{if(!l(_,T))return;let C=p(_,T);if(!C)return;let D=A||C.phase==="awaiting-remote-ready"||"remoteReady"in C&&C.remoteReady;h.set(_,{phase:"preparing-ready",peer:T,timer:b,remoteReady:D});let P=S=>{let L=h.get(_);if(!L||L.phase!=="preparing-ready"||L.peer!==T)return;let G=L.remoteReady;G?(ku(L),h.set(_,{phase:"active",peer:T})):h.set(_,{phase:"awaiting-peer-ready",peer:T,timer:L.timer}),o(S||"",_).catch(U=>g(_,T,Ve(`handshake ready send failed: ${An(U,"send failed")}`))),G&&u(_,T)},v;try{v=c(_,T)}catch{v=void 0}if(v){v.then(P,()=>P());return}P()},f=(_,T)=>{let b=h.get(_);b&&(ku(b),"queue"in b&&o0(b.queue,T),h.delete(_))};return{addPeer:(_,T)=>{h.has(_)&&f(_,Bu),h.set(_,{phase:"added",peer:T,queue:{messages:[],waiters:[]},remoteReady:!1})},clearPeer:f,canReceiveFromPeer:(_,T)=>{let b=h.get(_);return!!(b&&(b.phase==="active"||T))},start:(_,T)=>{let b=h.get(_);if(!b||b.phase!=="added"||b.peer!==T)return;let A=setTimeout(()=>g(_,T,Ve(`handshake timed out after ${i0}ms`)),i0);Ft(A),h.set(_,{phase:"running-steps",peer:T,timer:A,role:"resolving",queue:b.queue,remoteReady:b.remoteReady});let C=async(P,v)=>{if(h.get(_)?.peer!==T)throw Bu;await r(P,_,v)},D=()=>new Promise((P,v)=>{let S=h.get(_);if(!S||S.peer!==T||S.phase!=="running-steps"){v(Bu);return}let L=S.queue.messages.shift();if(L){P(L);return}S.queue.waiters.push([P,v])});e.then(P=>{let v=P<_,S=h.get(_);return S?.phase==="running-steps"&&S.peer===T&&h.set(_,{...S,role:v?"initiator":"responder"}),t(_,C,D,v,T)}).then(()=>{let P=h.get(_);if(!P||P.phase!=="running-steps"||P.peer!==T||(o0(P.queue,Bu),!a(_,T)))return;let v=h.get(_);if(!(!v||v.phase!=="running-steps"||v.peer!==T)){if(s&&v.role==="responder"&&!v.remoteReady){h.set(_,{phase:"awaiting-remote-ready",peer:T,timer:v.timer});return}m(_,T,v.timer,v.remoteReady)}}).catch(P=>g(_,T,Bn(P,"handshake failed")))},receiveData:(_,T,b)=>{let A=h.get(T);if(!A||!("queue"in A))return;let C=b===void 0?{data:_}:{data:_,metadata:b},D=A.queue.waiters.shift();if(D){D[0](C);return}if(A.queue.messages.length>=W1){g(T,A.peer,Ve("too many pending handshake messages"));return}A.queue.messages.push(C)},receiveReady:_=>{let T=h.get(_);if(!(!T||T.phase==="active"))switch(T.phase){case"added":case"running-steps":case"preparing-ready":h.set(_,{...T,remoteReady:!0});return;case"awaiting-remote-ready":m(_,T.peer,T.timer,!0);return;case"awaiting-peer-ready":y(_,T);return;default:vt(T)}},getPeer:_=>h.get(_)?.peer}};var l0=n=>n?.phase==="waiting"||n?.phase==="active",Y1=n=>{if(!gn(n)||typeof n.k!="string")return null;let e=n.t,t=Object.hasOwn(n,"m");return{key:n.k,streamId:typeof n.s=="string"?n.s:void 0,expectedTrackCount:typeof e=="number"&&Number.isInteger(e)&&e>=0?e:void 0,hasMetadata:t,metadata:t?n.m:void 0}},Rs=n=>n?.getTracks?.()??[],u0=n=>typeof n.id=="string"?n.id:void 0,Mf=(n,e)=>n!==void 0&&n>0&&e.length<n,Oa=(n,e,t,i)=>{typeof n.addEventListener=="function"&&typeof n.removeEventListener=="function"&&(n.addEventListener(e,t),i.push(()=>{n.removeEventListener?.(e,t)}))},h0=()=>{let n=new WeakMap;return e=>{let t=n.get(e);return t||(t=crypto.randomUUID(),n.set(e,t)),t}},$1=()=>{let n=new Map,e=new Map,t=new WeakMap;return{getStreamKey:h0(),rememberRemoteStream:(i,s,r)=>{let o=t.get(s);o!==void 0&&n.get(o)===s&&n.delete(o),t.set(s,i),n.set(i,s),r&&e.set(r,s)},getRemoteStream:(i,s)=>n.get(i)??(s?e.get(s):void 0),hasRemoteMedia:()=>n.size>0,clearRemote:()=>{n.clear(),e.clear()}}},K1=(n,e)=>{for(let[t,i]of n.streams)if(i.phase==="waiting"&&(!e||t.id===e))return t},J1=n=>{let e=0;for(let t of n.streams.values())t.phase==="waiting"&&e++;return e},d0=({iterate:n,isActive:e,preparePeer:t,getPeerUserId:i,onPeerError:s,onPeerMediaPinChange:r})=>{let o=new Map,a=new Map,[l,c,u]=ni("peer stream handler"),d=h0(),h=new WeakMap,p=new WeakMap,y=new WeakMap,g=0,m=F=>{let Y=o.get(F);return Y||(Y={identityCache:$1(),metaQueue:[],streams:new Map},o.set(F,Y)),Y},f=F=>{let Y=a.get(F);return Y||(Y={streams:new Map},a.set(F,Y)),Y},_=F=>{let Y=o.get(F);if(!Y)return!1;for(let k of Y.streams.values())if(k.phase==="active")return!0;return!1},T=F=>!!a.get(F)?.streams.size,b=F=>{r?.(F,_(F)||T(F))},A=async(F,Y)=>{let k=Y??(t?await t(F):void 0);if(!k)throw to;return k},C=F=>{let Y=F,k=new Set;for(;!k.has(Y);){let q=y.get(Y);if(!q)break;k.add(Y),Y=q}return Y},D=F=>{let Y=Rs(F),k=p.get(F);if(k)for(let q of Y)k.has(q)||y.delete(q);return p.set(F,new Set(Y)),Y.map(C)},P=(F,Y)=>{if("active"in F&&F.active===!1)return!1;let k=F.getTracks?.();return k?Y&&k.length===0?!1:k.length===0||!k.every(q=>q?.readyState==="ended"):!0},v=(F,Y,k,q)=>{Y.streams.get(k)===q&&(q.cleanup(),Y.streams.set(k,{phase:"inactive",key:q.key}),b(F))},S=F=>{for(let[Y,k]of Array.from(F.streams.entries()))switch(k.phase){case"waiting":k.cleanup(),F.streams.delete(Y);break;case"active":k.cleanup(),F.streams.set(Y,{phase:"inactive",key:k.key});break;case"inactive":break;default:vt(k)}},L=(F,Y,k)=>{let q=i?i(F):F;return Y&&k!==void 0?{peerId:F,userId:q,metadata:k}:{peerId:F,userId:q}},G=(F,Y)=>{if(!F.metaQueue.length)return null;let k=u0(Y),q=k?F.metaQueue.findIndex(Me=>!Me.streamId||Me.streamId===k):0;if(q<0)return null;let Q=F.metaQueue[q];return Mf(Q.expectedTrackCount,Rs(Y))?null:(F.metaQueue.splice(q,1),Q)},U=(F,Y)=>{if(!e(F))return!1;let k=o.get(F);if(!k)return!1;let q=G(k,Y);return q?(z(F,k,q.key,Y,q.hasMetadata,q.metadata),!0):!1},N=(F,Y,k)=>{let q=Y.streams.get(k);if(l0(q)||J1(Y)>=64)return;let Q=[];Oa(k,"addtrack",()=>{U(F,k)},Q),Y.streams.set(k,{phase:"waiting",cleanup:()=>{for(;Q.length>0;)Q.pop()()}})},z=(F,Y,k,q,Q,Me)=>{if(!e(F))return;Y.identityCache.rememberRemoteStream(k,q,u0(q));let we=Y.streams.get(q);l0(we)&&we.cleanup();let Ce=Rs(q),ye=!!(we?.phase==="active"&&we.hadTracks||Ce.length>0);if(!P(q,ye)){Y.streams.set(q,{phase:"inactive",key:k}),we?.phase==="active"&&b(F);return}let Te=Q&&Me!==void 0?`m:${Pt(Me)}`:"",ee=we?.phase==="active"?we.emittedSig:void 0,K=[],ve=new Set,W={phase:"active",key:k,hasMetadata:Q,metadata:Me,emittedSig:Te,hadTracks:ye,cleanup:()=>{for(;K.length>0;)K.pop()()}},ie=()=>{P(q,ye)||v(F,Y,q,W)},me=te=>{!te||ve.has(te)||(ve.add(te),ye||(ye=!0,Y.streams.get(q)===W&&(W={...W,hadTracks:!0},Y.streams.set(q,W))),Oa(te,"ended",ie,K))},x=()=>{if(Y.streams.get(q)===W){for(let te of Rs(q))me(te);U(F,q)||ie()}};Oa(q,"removetrack",ie,K),Oa(q,"inactive",ie,K),Oa(q,"addtrack",x,K);for(let te of Ce)me(te);W={...W,hadTracks:ye},Y.streams.set(q,W),b(F),ee!==Te&&c(q,L(F,Q,Me))};return{addStream:async(F,Y,k)=>{let q=d(F),Q=Object.hasOwn(Y,"metadata")?(h.set(F,Y.metadata),Y.metadata):h.get(F),Me=D(F);await $t(n(Y.target,async(we,Ce)=>{let ye=++g,Te=f(we),ee=Te.streams.get(F);Te.streams.set(F,ee?.phase==="synced"?{phase:"synced",syncGen:ye,appliedTracks:ee.appliedTracks}:{phase:"syncing-initial",syncGen:ye}),b(we);let K=()=>{let me=a.get(we),x=me?.streams.get(F);x?.syncGen===ye&&x.phase==="syncing-initial"&&(me.streams.delete(F),me.streams.size||a.delete(we),b(we))},ve;try{ve=await A(we,Ce)}catch(me){throw K(),me}if(a.get(we)?.streams.get(F)?.syncGen!==ye)return;try{await k({k:q,s:F.id,...Me.length>0?{t:Me.length}:{},...Q===void 0?{}:{m:Q}},{target:we})}catch(me){throw K(),me}let Pe=a.get(we)?.streams.get(F);if(!Pe||Pe.syncGen!==ye)return;let W=Rs(F),ie=W.map(C);switch(Pe.phase){case"syncing-initial":a.get(we)?.streams.set(F,{phase:"synced",syncGen:ye,appliedTracks:new Set(ie)}),ie.length!==W.length||ie.some((me,x)=>me!==W[x])?ie.forEach(me=>ve.addTrack(me,F)):ve.addStream(F);return;case"synced":{let me=new Set(ie);for(let x of Pe.appliedTracks.difference(me))ve.removeTrack(x,F),Pe.appliedTracks.delete(x);for(let x of me.difference(Pe.appliedTracks))ve.addTrack(x,F),Pe.appliedTracks.add(x);return}default:vt(Pe)}}))},removeStream:(F,Y)=>{Y||(h.delete(F),p.delete(F)),n(Y,(k,q)=>{let Q=a.get(k),Me=Q?.streams.get(F);if(Q&&(Q.streams.delete(F),Q.streams.size||a.delete(k)),b(k),!(!q||Me?.phase==="syncing-initial")&&(q.removeStream(F),Me?.phase==="synced"))for(let we of Me.appliedTracks.difference(new Set(Rs(F))))q.removeTrack(we,F)})},replaceTrack:async(F,Y,k)=>{y.set(F,Y),y.delete(Y),await $t(n(k,async(q,Q)=>{let Me=a.get(q),we=!1;if(Me)for(let[Ce,ye]of Me.streams.entries())ye.phase==="synced"&&ye.appliedTracks.has(F)?(ye.appliedTracks.delete(F),ye.appliedTracks.add(Y),we=!0):ye.phase==="syncing-initial"&&Rs(Ce).some(Te=>Te===F||C(Te)===Y)&&(we=!0);!we&&!Q||await(await A(q,Q)).replaceTrack(F,Y)}))},receiveStreamMeta:(F,Y)=>{if(!e(Y))return;let k=Y1(F);if(!k)return;let q=m(Y),Q=K1(q,k.streamId),Me=Q??q.identityCache.getRemoteStream(k.key,k.streamId),we=Rs(Me);if(Me&&(Q!==void 0||we.length>0)&&!Mf(k.expectedTrackCount,we)){let ye=q.metaQueue.findIndex(Te=>Te.key===k.key);ye>=0&&q.metaQueue.splice(ye,1),z(Y,q,k.key,Me,k.hasMetadata,k.metadata);return}Me&&Mf(k.expectedTrackCount,we)&&N(Y,q,Me);let Ce=q.metaQueue.findIndex(ye=>ye.key===k.key);if(Ce>=0){q.metaQueue[Ce]=k;return}if(q.metaQueue.length>=64){Xn("too many pending stream metadata messages"),s(Y,Ve("too many pending media metadata messages"));return}q.metaQueue.push(k)},receiveRemoteStream:(F,Y)=>{if(!e(F))return;let k=m(F),q=G(k,Y);if(q){z(F,k,q.key,Y,q.hasMetadata,q.metadata);return}N(F,k,Y)},clearPeer:F=>{let Y=o.get(F);Y&&(S(Y),o.delete(F)),a.delete(F),r?.(F,!1)},clearListeners:()=>{u();for(let[F,Y]of o)S(Y),b(F)},onPeerStream:(F,Y)=>l(F,Y,()=>{let k=[];for(let[q,Q]of o){if(!e(q)){S(Q),b(q);continue}for(let[Me,we]of Array.from(Q.streams.entries()))if(we.phase==="active"){if(!P(Me,we.hadTracks)){v(q,Q,Me,we);continue}k.push([Me,L(q,we.hasMetadata,we.metadata)])}}return k})}};var Z1=16384,Gu=65536;var wf=65536,f0=40,j1=60,Q1=120,za=1024,eT=16,tT=184320,nT=61440,iT=400,p0=5e3,sT=8,dr=32,rT=new Set(["v","k","appId","roomId","ns","hlc","peerId","userId","pub","val","del","cert","sig"]),v0=(n,e)=>_y("state",[n.v,n.k,n.appId,n.roomId,n.ns,n.hlc,n.peerId,n.userId,n.pub,n.del===!0?null:e??My(n.val),n.del===!0?1:0,n.cert?.sig??""]),m0=(n,e=Number.POSITIVE_INFINITY)=>{if(!gn(n)||cu(n).some(i=>!rT.has(i))||n.v!==1||n.k!=="s"&&n.k!=="u"||!En(n.appId)||!En(n.roomId)||!En(n.ns)||n.ns.length>256||!Qd(n.hlc)||!Uu(n.peerId)||!Su(n.userId)||typeof n.pub!="string"||!Pa(n.pub)||!Ud(n.sig)||n.cert!==void 0&&!du(n.cert))return null;if(n.del!==void 0)return n.del===!0&&n.k==="u"&&n.val===void 0?{rec:n,bytes:dr,canonVal:void 0}:null;if(!("val"in n)||n.val===void 0)return null;let t=lr(n.val,e);return Array.isArray(t)?{rec:n,bytes:t[1],canonVal:t[0]}:null},oT=async(n,e,t,i)=>{let s=typeof t.hlc=="number"?[t.hlc,0]:t.hlc??[Date.now(),0],r={v:1,appId:t.appId,roomId:t.roomId,ns:t.ns,hlc:s,peerId:t.peerId,userId:t.userId,pub:co(e),...t.cert?{cert:t.cert}:{}},o=t.del===!0?{...r,k:"u",del:!0}:{...r,k:t.kind??"s",val:t.val},a=await by(n,v0(o,i));return{...o,sig:a}},zu=(n,e)=>Da(n.hlc,e.hlc)||yi(n.userId,e.userId)||yi(n.peerId,e.peerId)||yi(n.sig,e.sig),aT=(n,e)=>Da(n,e)>=0?n:e,Vu=(n,e)=>({v:n.v,k:n.k,ns:n.ns,hlc:n.hlc,peerId:n.peerId,userId:n.userId,...e?{pub:n.pub}:{},...n.del===!0?{del:!0}:{val:n.val},...n.cert!==void 0?{cert:n.cert}:{},sig:n.sig}),Tf=(n,e,t,i)=>{if(!gn(n)||"appId"in n||"roomId"in n)return null;let s=n.userId,r=n.pub===void 0&&En(s)?i?.[s]:n.pub;return{...n,appId:e,roomId:t,pub:r}},g0=(n,e,t,i,s,r,o,a)=>{if(!En(n)||n.length>256)throw Ve(`${o} requires a non-empty namespace string`);let l=lr(e===void 0?null:e);if(!Array.isArray(l))throw Ve(`state "${n}" initialValue must be valid JSON`);let c=Ln(l[0]);if(t!==void 0&&(!gi(t)||t>Gu))throw Ve(`state "${n}" maxBytes must be a positive integer <= ${Gu}`);if(i!==void 0&&!s)throw Sa(a);let u=null;if(s)if(i===void 0)u=r?["admin"]:null;else{let d=[i].flat();if(!d.includes("*")){let h=d.filter(Boolean);if(!h.length)throw Ve(`${a} roles must not be empty; use "*" for open`);u=h}}return[c,t??Z1,u]},ls=(n,e)=>{let t=n.entries.get(e);return t&&!t.rec.del?t:void 0},y0=n=>Gt(Pt(n)).byteLength+120,Ef=n=>n.sig.slice(0,8),Hu=n=>Ve(`state "${n}" exceeds user quota`),x0=({appId:n,getRoomId:e,getSelfId:t,getLocalUserId:i,ensureReady:s,hasRolesPlugin:r,getRolesProvider:o,getScaleProvider:a,isPeerActive:l,isPeerPendingHandshake:c,isDirectPeer:u,getDirectPeerIds:d,isUserOnline:h,getKnownPeerUserId:p,isPeerBanned:y,getPeerRoles:g,makeInternalAction:m,onInvalidRecord:f})=>{let _=new Map,T=Ty(j1,Q1,512),[b]=Ea(512,96),[A]=Ea(512,96),C=new Map,D=new Map,P=an(128),v=new Map,S=new Set,L=new Map,G=wy(),U=!1,N=()=>U,z=w=>l(w)||!!c?.(w),F=w=>v.get(w)??0,Y=w=>{if(!w)return;let pe=F(w)+1;if(!v.has(w)&&v.size>=4096){for(let de of v.keys())if(!S.has(de)&&!h(de)){v.delete(de);break}}v.set(w,pe)},k=(w,pe)=>{N()||!w||(pe?S.has(w)||(S.add(w),Y(w)):S.delete(w)&&Y(w))},q=(w,pe)=>{w.optimistic=pe,w.snapshot=null},Q=w=>{w.optimistic!==null&&(w.optimistic=null,w.snapshot=null)},Me=(w,pe)=>{let{promise:de,resolve:Re,reject:Ie}=Promise.withResolvers();return w.ops.push({...pe,promise:de,resolve:Re,reject:Ie}),fe(w),de},we=()=>!!a?.(),Ce=(w,pe)=>{let de=L.get(w);de&&(L.delete(w),de.resolve(pe))},ye=w=>{if(!c?.(w))return l(w)?null:!1;let pe=L.get(w);if(!pe){let{promise:de,resolve:Re}=Promise.withResolvers();pe={promise:de,resolve:Re,count:0},L.set(w,pe)}return pe.count>=8?!1:(pe.count++,pe.promise)},Te=async(w,pe)=>{if(pe&&!await pe)return null;let de;try{({roomId:de}=await s())}catch{return null}return N()||!l(w)||y(w)?null:de},ee=(w,pe,de)=>{let Re=0,Ie=de;for(let He of _.values()){if(He.kind!=="u"||He===pe)continue;if(He.optimistic&&w===i()){Re++,Ie+=He.optimistic.bytes;continue}let qe=w?He.entries.get(w):void 0;qe&&(Re++,Ie+=qe.bytes)}return Re<32&&Ie<=wf},K=(w,pe,de,Re,Ie)=>({prev:w,peerId:pe,userId:de,roles:[...Re],timestamp:Ie}),ve=(w,pe,de)=>K(pe,w.peerId,w.userId,de,w.hlc[0]),Pe=(w,pe,de,Re,Ie=w.hlc[0],He=h(w.userId))=>{let qe=i();return{...K(pe,w.peerId,w.userId,de,Ie),self:!!(qe&&w.userId===qe),online:He,removed:Re}},W=(w,pe)=>{if(y(w.userId))return!1;if(!pe)return!0;let de=o();if(!de)return!1;let Re=de.getPeerRoles(w.userId);return w.cert?pe.some(Ie=>w.cert.roles.includes(Ie)&&Re.includes(Ie)):pe.some(Ie=>Re.includes(Ie))},ie=(w,pe,de,Re,Ie)=>{w.entries.delete(pe),w.snapshot=null,w.kind==="s"?w.emit(w.initialValue,K(de.value,t(),de.rec.userId,Ie,Re)):de.rec.del||w.emit(void 0,Pe(de.rec,de.value,Ie,!0,Re,!1))},me=m?m("state",{receiveWhilePending:!0,maxPayloadBytes:262144}):null,x=(w,pe)=>{me&&me.send(w,pe===void 0?void 0:{target:pe}).catch(et)},te=w=>{x({t:"rec",r:Vu(w,!0)})},Se=async({rec:w,bytes:pe,canonVal:de},Re,Ie)=>{let He=e();if(w.appId!==n||w.roomId!==He||w.cert&&w.cert.subUserId!==w.userId)return"invalid";let qe=await lo(w.pub);if(!qe||qe.userId!==w.userId||!await Sy(w.pub,v0(w,de),w.sig))return"invalid";let Ze=Date.now(),Ke=_.get(`${w.k}:${w.ns}`)?.entries.get(w.k==="s"?"":w.userId)?.rec.hlc[0]??0,Je=Math.min(Ze+jd,Math.max(Ze+Ia,w.cert?w.cert.iat+Ia:0,Ke));if(w.hlc[0]>Je||w.cert&&w.hlc[0]<w.cert.iat||y(w.userId))return"drop";let $e=o();if($e){let st=await $e.verifyStateRecordRoles(w,Re,Ie);return st.valid?(G.observe(w.hlc[0]),{rec:w,roles:st.roles,bytes:pe}):"drop"}return Re&&Re.length>0?"drop":(G.observe(w.hlc[0]),{rec:w,roles:[],bytes:pe})},V=(w,pe,de,Re)=>{if(Re>w.maxBytes)return;let Ie=Date.now(),He=P.get(pe.userId);if(!He)He=new Map,P.set(pe.userId,He);else if(!He.has(w.namespace)&&He.size>=32)return;let qe=He.get(w.namespace);if(qe&&Ie-qe.seenAt<p0&&zu(pe,qe.rec)<=0)return;let Ze=Re;for(let[Ke,Je]of He)Ke!==w.namespace&&(Ze+=Je.bytes);Ze>wf||He.set(w.namespace,{slot:w,rec:pe,roles:[...de],bytes:Re,seenAt:Ie})},J=(w,pe,de,Re,Ie=!1,He=!1,qe=!1)=>{if(N())return null;let Ze=w.kind==="s"?"":pe.userId;if(w.kind==="u"&&!h(Ze))return He&&V(w,pe,de,Re),null;let Ke=w.entries.get(Ze);if(Ke&&zu(pe,Ke.rec)<=0)return null;let Je=Ke&&!Ke.rec.del?Ke:void 0,$e=Je?Je.value:w.initialValue,st=w.kind==="s"||i()!==""&&pe.userId===i(),Ge=!Ie&&st&&w.optimistic!==null&&(w.ops.length>0||w.flushState.phase==="stepping"&&Da(pe.hlc,w.flushState.signingHlc??[w.optimistic.timestamp,0])<=0)&&pe.hlc[0]<=Date.now()+1e4;if(pe.del){if(w.kind!=="u"||!ee(Ze,w,Re))return null;let R={rec:pe,value:w.initialValue,prev:$e,roles:[...de],bytes:Re};return w.entries.set(Ze,R),Ge?(w.optimistic.prev=w.initialValue,R):(!Ie&&st&&Q(w),w.snapshot=null,!qe&&Je&&w.emit(void 0,Pe(pe,$e,de,!0)),R)}if(Re>w.maxBytes||w.kind==="u"&&!ee(Ze,w,Re))return null;let St=pe.val,yt={rec:pe,value:St,prev:$e,roles:[...de],bytes:Re};if(w.kind==="s"){let R=!Ie&&w.optimistic!==null&&!Ge?w.optimistic.value:$e,Z=ve(pe,$e,de);if(!Ie&&w.validate){let ge=!1;try{ge=w.validate(St,Z)}catch{ge=!1}if(!ge)return null}return w.entries.set(Ze,yt),Ge?(w.optimistic.prev=St,yt):(Ie||Q(w),w.snapshot=null,qe||w.emit(St,R===$e?Z:ve(pe,R,de)),yt)}let gt=!Ie&&st&&w.optimistic!==null&&!Ge?w.optimistic.value:$e,_t=Pe(pe,$e,de,!1);if(!Ie&&w.validate){let R=!1;try{R=w.validate(St,_t)}catch{R=!1}if(!R)return null}return w.entries.set(Ze,yt),Ge?(w.optimistic.prev=St,yt):(!Ie&&st&&Q(w),w.snapshot=null,qe||w.emit(St,gt===$e?_t:Pe(pe,gt,de,!1)),yt)},ce=w=>({startedOnline:h(w),startEpoch:F(w)}),le=async(w,pe,de=!1,Re)=>{if(N())return null;let Ie=m0(w,Gu);if(!Ie)return f?.(pe),null;if(y(Ie.rec.userId))return null;let He=_.get(`${Ie.rec.k}:${Ie.rec.ns}`);if(!He||!Ie.rec.del&&Ie.bytes>He.maxBytes)return null;let qe=He.kind==="s"?"":Ie.rec.userId,{startedOnline:Ze,startEpoch:Ke}=He.kind==="u"?Re??ce(qe):{startedOnline:!0,startEpoch:0};if(He.kind==="s"||Ze){let $e=He.entries.get(qe);if($e&&zu(Ie.rec,$e.rec)<=0||!ee(qe,He,Ie.bytes)&&He.kind==="u")return null}let Je=await Se(Ie,He.requiredRoles,pe);if(N())return null;if(Je==="invalid")return f?.(pe),null;if(Je==="drop"||y(Je.rec.userId))return null;if(He.kind==="u"){let $e=F(qe);if(Ze){if($e!==Ke)return null}else{let st=h(qe)&&$e===Ke+1;if($e!==Ke&&!st)return null}}return J(He,Je.rec,Je.roles,Je.bytes,!1,de&&!Ze&&F(qe)===Ke)},Oe=()=>{let w=[];for(let pe of _.values())for(let[de,Re]of pe.entries)pe.kind==="u"&&!h(de)||W(Re.rec,pe.requiredRoles)&&w.push([pe.kind==="s"?`s:${pe.namespace}`:`u:${pe.namespace}\0${de}`,Re]);return w.sort((pe,de)=>yi(pe[0],de[0])),w},Le=w=>{let pe={},de=0;for(let[Re,Ie]of Oe())if(!(w!==void 0&&yi(Re,w)<=0)){if(de>=za)break;pe[Re]=[Ie.rec.hlc,Ef(Ie.rec)],de++}return pe},Fe=(w,pe,de,Re=!1)=>{if(!me||N()||!l(w))return;let Ie=(Je,$e,st)=>x({t:"sync",p:Je,r:$e,...st&&de?{n:de}:{},...Re?{f:1}:{}},w);if(!pe.length){Re||Ie({},[],!0);return}let He=[],qe={},Ze=[],Ke=0;for(let Je of pe){let $e=Vu(Je,!1),st=y0($e);Ze.length>0&&Ke+st>tT&&(He.push([qe,Ze]),qe={},Ze=[],Ke=0),qe[Je.userId]=Je.pub,Ze.push($e),Ke+=st}Ze.length>0&&He.push([qe,Ze]),He.forEach(([Je,$e],st)=>{Ie(Je,$e,st===He.length-1)})},B=(w,pe)=>{if(!(!me||!w.length||!we()))for(let de of d())de!==pe&&!y(de)&&Fe(de,w,void 0,!0)},M=w=>u(w)&&!y(w),j=Gg({maxPages:eT,canSync:()=>!!me&&_.size>0,getDirectPeers:d,isPeerSendable:M,sendPull:async(w,pe)=>{if(!me||N()||!M(w))return;let de={t:"pull",d:Le(pe),...pe!==void 0?{c:pe}:{}};await me.send(de,{target:w})}});if(me){let w=(pe,de)=>{let Re=ye(pe);Re!==!1&&Te(pe,Re).then(Ie=>Ie!==null?de(Ie):void 0).catch(et)};me.onMessage((pe,{peerId:de})=>{if(N()||y(de)||!gn(pe))return;let Re=pe;if(Re.t==="rec"){if(!T.consume(de))return;let Ie=gn(Re.r)&&En(Re.r.userId)?Re.r.userId:void 0,He=Ie?ce(Ie):void 0;w(de,async qe=>{let Ze=Tf(Re.r,n,qe);if(!Ze){f?.(de);return}if(u(de)&&Ze.peerId===de){let Ke=p(de);if(Ke&&Ke!==Ze.userId){f?.(de);return}}await le(Ze,de,!0,He)});return}if(Re.t==="pull"){if(b(de)||!gn(Re.d))return;if(!Fd(Re.c)){f?.(de);return}let Ie=so(Re.d);if(Ie.length>za){f?.(de);return}let He=new Map;for(let[Ze,Ke]of Ie){if(!Array.isArray(Ke)||Ke.length!==2||!Qd(Ke[0])||typeof Ke[1]!="string"||Ke[1].length>16){f?.(de);return}He.set(Ze,[Ke[0],Ke[1]])}let qe=Re.c;w(de,()=>{let Ze=Oe().filter(([Ge])=>qe===void 0||yi(Ge,qe)>0),Ke=Ze.slice(0,za),Je=Ze.length>za?Ke[Ke.length-1][0]:void 0,$e=(Ge,St,yt,gt)=>{let _t=Da(Ge,yt);return _t>0||_t===0&&St!==gt},st=[];for(let[Ge,St]of Ke){let yt=St.rec,gt=He.get(Ge);(!gt||$e(yt.hlc,Ef(yt),gt[0],gt[1]))&&st.push(yt)}if(Fe(de,st,Je),qe===void 0&&!j.isPullInFlight(de))for(let[Ge,St]of He){let yt,gt="";if(Ge.startsWith("s:")){let Z=_.get(Ge);Z?.kind==="s"&&(yt=Z)}else if(Ge.startsWith("u:")){let Z=Ge.indexOf("\0");if(Z>2){let ge=Ge.slice(Z+1),be=_.get(Ge.slice(0,Z));be?.kind==="u"&&h(ge)&&(yt=be,gt=ge)}}if(!yt)continue;let _t=yt.entries.get(gt),R=_t&&W(_t.rec,yt.requiredRoles)?_t.rec:void 0;if(!R||$e(St[0],St[1],R.hlc,Ef(R))){j.pullPeer(de,!0);break}}});return}if(Re.t==="sync"){if(Re.f&&!we()||(Re.f?A:b)(de)||!gn(Re.p)||!Array.isArray(Re.r))return;if(Re.r.length>za||!Fd(Re.n)){f?.(de);return}Re.f||j.onSyncPage(de,Re.n);let Ie=Re.p,He=new Map;for(let qe of Re.r)if(gn(qe)&&qe.k==="u"&&En(qe.userId)){let Ze=qe.userId;He.has(Ze)||He.set(Ze,ce(Ze))}w(de,async qe=>{let Ze=[];for(let Ke of Re.r){if(N()||y(de))return;let Je=Tf(Ke,n,qe,Ie);if(!Je){f?.(de);return}let $e=await le(Je,de,!0,Je.k==="u"?He.get(Je.userId):void 0);$e&&Ze.push($e.rec)}B(Ze,de)})}})}let H=async(w,pe,de)=>{let Re=o();if(Re){let Ie=await Re.getStateWriteCert(w,pe);return[Ie.cert,Ie.roles]}if(w&&w.length>0)throw Ve(`${rs} to update state "${pe}": requires [${w.join(", ")}]`);return[null,[...g(de)]]},re=w=>{for(let pe of w)pe.resolve()},se=(w,pe)=>{for(let de of w)de.reject(pe)},I=(w,pe)=>{if(!w.optimistic||w.ops.length>0)return;let de=w.optimistic;Q(w);let Re=Date.now(),Ie=t(),He=pe?[...g(pe)]:[];if(w.kind==="s"){let qe=w.entries.get("")?.value??w.initialValue;qe!==de.value&&w.emit(qe,K(de.value,Ie,pe,He,Re))}else{let qe=pe?ls(w,pe):void 0;qe?(de.del||qe.value!==de.value)&&w.emit(qe.value,{...K(de.del?w.initialValue:de.value,Ie,pe,He,Re),self:!0,online:!0,removed:!1}):de.del||w.emit(void 0,{...K(de.value,Ie,pe,He,Re),self:!0,online:!0,removed:!0})}},X=(w,pe,de,Re)=>{if(N()){re(pe);return}I(w,Re),se(pe,de)},ne=(w,pe,de)=>de===1&&Array.isArray(lr(pe))?Ve(`state "${w.namespace}" exceeds maxBytes (${w.maxBytes})`):Ve(`state "${w.namespace}" value must contain only finite JSON numbers`),fe=w=>{switch(w.flushState.phase){case"pacing":case"stepping":return w.flushState.flushPromise;case"idle":break;default:return vt(w.flushState)}let{promise:pe,resolve:de}=Promise.withResolvers();return(async()=>{try{for(;!N()&&w.ops.length>0;){if(!(w.ops.some(qe=>!!qe.urgent)||!Number.isFinite(w.lastBroadcastAt)||N())){let qe=Math.min(f0,f0-(performance.now()-w.lastBroadcastAt));qe>0&&await new Promise(Ze=>{let Ke=!1,Je=()=>{Ke||(Ke=!0,clearTimeout($e),Ze())},$e=setTimeout(Je,qe);Ft($e),w.flushState={phase:"pacing",flushPromise:pe,wake:Je}})}if(N()||w.ops.length===0)break;let{promise:Re,resolve:Ie}=Promise.withResolvers(),He={phase:"stepping",flushPromise:pe,stepPromise:Re,signingHlc:null,activeOps:[]};w.flushState=He;try{let qe,Ze,Ke,Je,$e;try{if({selfId:qe,user:Ze,roomId:Ke}=await s(),N()){re(w.ops.splice(0));break}[Je,$e]=await H(w.requiredRoles,w.namespace,Ze.userId)}catch(yt){X(w,w.ops.splice(0),yt,i());continue}if(N()){re(w.ops.splice(0));break}Je&&G.observe(Je.iat);let st=w.ops.splice(0);if(!st.length)continue;He.activeOps.push(...st);let Ge=Ze.userId,St=w.kind==="s"?"":Ge;for(let yt=0;yt<sT&&st.length>0;yt++){if(N()){re(st),st=[];break}let gt=w.entries.get(St),_t=gt&&!gt.rec.del?gt:void 0,R=_t?_t.value:w.initialValue,Z=null,ge=0,be,oe=[],ze=aT(gt?.rec.hlc??Zd,[Je?.iat??0,0]),Qe=Math.max(Date.now(),G.peek(),ze[0]);for(let at of st){let Ht=gt?.rec.sig===at.baseSig;if(at.optimisticGen!==void 0&&(Ht||!at.updater)){at.del?(R=w.initialValue,Z="del",ge=at.prevalidatedBytes??dr,be=void 0):(R=at.next,Z="set",ge=at.prevalidatedBytes??0,be=at.prevalidatedJson),oe.push(at);continue}if(at.del){if(!ee(Ge,w,dr)){at.reject(Hu(w.namespace));continue}R=w.initialValue,Z="del",ge=dr,be=void 0,oe.push(at);continue}let It=at.updater??at.next,Rt;try{Rt=typeof It=="function"?It(R):It}catch(tn){at.reject(tn);continue}let ft=lr(Rt,w.maxBytes);if(typeof ft=="number"){at.reject(ne(w,Rt,ft));continue}let[Ot,Ct]=ft;if(Rt=Ln(Ot),w.kind==="u"&&!ee(Ge,w,Ct)){at.reject(Hu(w.namespace));continue}if(w.validate){let tn=K(R,qe,Ge,$e,Qe),oi=!1;try{oi=w.kind==="s"?w.validate(Rt,tn):w.validate(Rt,{...tn,self:!0,online:!0,removed:!1})}catch(Bt){at.reject(Bt);continue}if(!oi){at.reject(Ve(`state validation failed for "${w.namespace}"`));continue}}R=Rt,Z="set",ge=Ct,be=Ot,oe.push(at)}if(!oe.length||!Z){st=[];break}let rt=Math.min(jd,Math.max(Ia,Je?Je.iat-Date.now()+1e3:0,gt?gt.rec.hlc[0]-Date.now()+1e3:0)),nt;try{let at=G.nextHlc(w.namespace,ze,rt);He.signingHlc=at,nt=await oT(Ze.sign,Ze.signPubJwk,{kind:w.kind,appId:n,roomId:Ke,ns:w.namespace,hlc:at,peerId:qe,userId:Ge,...Z==="del"?{del:!0}:{val:R},cert:Je},be)}catch(at){X(w,oe,at,Ge),st=[];break}finally{He.signingHlc=null}if(N()){Q(w),re(oe),st=[];break}if(!W(nt,w.requiredRoles)){I(w,Ge),se(oe,Ve(`${rs} to update state "${w.namespace}"`)),st=[];break}let mt=w.entries.get(St);if(mt&&zu(nt,mt.rec)<=0){if(G.observe(mt.rec.hlc[0]),oe.some(at=>!!at.updater)){st=oe;continue}I(w,Ge),re(oe),st=[];break}let lt=oe[oe.length-1]?.optimisticGen,dt=lt!==void 0&&w.optimistic?.gen===lt,wt=lt!==void 0&&w.optimistic!==null&&w.optimistic.gen>lt;dt&&Q(w),J(w,nt,$e,ge,!0,!1,dt||wt)&&(w.lastBroadcastAt=performance.now(),te(nt)),re(oe),st=[];break}st.length>0&&X(w,st,Ve(`concurrent state contention exceeded for "${w.namespace}"`),Ge)}finally{He.activeOps.length=0,Ie()}}}finally{w.flushState={phase:"idle"},de()}})(),pe},ue=w=>{if(w.optimistic)return w.optimistic.del?w.initialValue:w.optimistic.value;if(w.kind==="s")return w.entries.get("")?.value??w.initialValue;let pe=i();return pe?ls(w,pe)?.value??w.initialValue:w.initialValue},xe=w=>{if(N())return"noop";let pe=i();if(!pe)return"defer";if(y(pe))return Ve(`${rs} to update state "${w.namespace}"`);if(w.requiredRoles===null||w.requiredRoles.length===0)return"sync";let de=o();if(!de)return r()?"defer":Ve(`${rs} to update state "${w.namespace}": requires [${w.requiredRoles.join(", ")}]`);if(!de.isAuthorityResolved())return"defer";let Re=de.getPeerRoles(pe);return w.requiredRoles.some(Ie=>Re.includes(Ie))?"sync":Ve(`${rs} to update state "${w.namespace}": requires [${w.requiredRoles.join(", ")}]`)},Ae=(w,pe,de)=>{let Re=xe(w);if(Re==="noop")return Promise.resolve();if(Re instanceof Error)return Promise.reject(Re);if(Re==="defer")return Me(w,{del:pe,next:de});let Ie=i(),He=t(),qe=Ie?[...g(Ie)]:[],Ze=ue(w),Ke=Math.max(Date.now(),G.peek());if(pe){if(!ee(Ie,w,dr))return Promise.reject(Hu(w.namespace));let R=w.optimistic?!w.optimistic.del:!!(Ie&&ls(w,Ie)),Z=++w.optGen;return q(w,{gen:Z,del:!0,value:w.initialValue,prev:Ze,bytes:dr,timestamp:Ke}),R&&w.kind==="u"&&w.emit(void 0,{...K(Ze,He,Ie,qe,Ke),self:!0,online:!0,removed:!0}),Me(w,{del:!0,next:void 0,optimisticGen:Z,prevalidatedBytes:dr})}let Je;try{Je=typeof de=="function"?de(Ze):de}catch(R){return Promise.reject(R)}let $e=lr(Je,w.maxBytes);if(typeof $e=="number")return Promise.reject(ne(w,Je,$e));let[st,Ge]=$e;if(Je=Ln(st),w.kind==="u"&&!ee(Ie,w,Ge))return Promise.reject(Hu(w.namespace));let St=K(Ze,He,Ie,qe,Ke);if(w.validate){let R=!1;try{R=w.kind==="s"?w.validate(Je,St):w.validate(Je,{...St,self:!0,online:!0,removed:!1})}catch(Z){return Promise.reject(Z)}if(!R)return Promise.reject(Ve(`state validation failed for "${w.namespace}"`))}let yt=++w.optGen;q(w,{gen:yt,del:!1,value:Je,prev:Ze,bytes:Ge,timestamp:Ke}),w.kind==="s"?w.emit(Je,St):w.emit(Je,{...St,self:!0,online:!0,removed:!1});let gt=w.kind==="s"?"":Ie,_t=w.entries.get(gt)?.rec.sig;return Me(w,{del:!1,next:Je,...typeof de=="function"?{updater:de}:{},..._t!==void 0?{baseSig:_t}:{},optimisticGen:yt,prevalidatedJson:st,prevalidatedBytes:Ge})},De=(w,pe,de,Re,Ie)=>({namespace:w,initialValue:pe,requiredRoles:de,maxBytes:Re,entries:new Map,optimistic:null,optGen:0,snapshot:null,clearListeners:Ie,api:null,ops:[],flushState:{phase:"idle"},lastBroadcastAt:-1/0}),Ue=(w,pe,de)=>(pe.api=de,N()||(_.set(w,pe),j.scheduleRepull()),de),ot=((w,pe,de)=>{let Re=`s:${w}`,Ie=_.get(Re);if(Ie)return Ie.api;let[He,qe,Ze]=g0(w,pe,de?.maxBytes,de?.roles,r()||!!o(),!0,"makeState","state role gating"),[Ke,Je,$e]=ni("state handler"),st=de?.validate,Ge={...De(w,He,Ze,qe,$e),kind:"s",...st?{validate:st}:{},emit:Je},St=()=>{if(Ge.optimistic){let gt=i();return K(Ge.optimistic.prev,t(),gt,gt?[...g(gt)]:[],Ge.optimistic.timestamp)}let yt=Ge.entries.get("");return yt?ve(yt.rec,yt.prev,yt.roles):null};return Ue(Re,Ge,ss({get:()=>ue(Ge),set:yt=>Ae(Ge,!1,yt),getMeta:St,onChange:(yt,gt)=>Ke(yt,gt,()=>{let _t=St();return _t?[[ue(Ge),_t]]:[]})},["onChange"]))}),$=((w,pe,de)=>{let Re=`u:${w}`,Ie=_.get(Re);if(Ie)return Ie.api;let[He,qe,Ze]=g0(w,pe,de?.maxBytes,de?.roles,r()||!!o(),!1,"makeUserState","user state role gating"),[Ke,Je,$e]=ni("user state handler"),st=de?.validate,Ge={...De(w,He,Ze,qe,$e),kind:"u",...st?{validate:st}:{},emit:Je},St=gt=>{let _t=i();if(gt.length===0)return[!0,_t||void 0];let R=gt[0];if(!R)return[!1,void 0];let Z=t();if(Z!==""&&R===Z||_t!==""&&R===_t)return[!0,_t||void 0];let ge=ls(Ge,R)?R:p(R)??R;return[_t!==""&&ge===_t,ge]},yt=()=>{if(!Ge.optimistic||Ge.optimistic.del)return null;let gt=i();return{...K(Ge.optimistic.prev,t(),gt,gt?[...g(gt)]:[],Ge.optimistic.timestamp),self:!0,online:!0,removed:!1}};return Ue(Re,Ge,ss({get:(...gt)=>{let[_t,R]=St(gt);return _t&&Ge.optimistic?Ge.optimistic.del?Ge.initialValue:Ge.optimistic.value:R!==void 0?ls(Ge,R)?.value??Ge.initialValue:Ge.initialValue},getAll:()=>{if(!Ge.snapshot){let gt={};for(let[R,Z]of Ge.entries)Z.rec.del||(gt[R]=Z.value);let _t=i();Ge.optimistic&&_t&&(Ge.optimistic.del?delete gt[_t]:gt[_t]=Ge.optimistic.value),Ge.snapshot=Object.freeze(gt)}return Ge.snapshot},has:(...gt)=>{let[_t,R]=St(gt);return _t&&Ge.optimistic?!Ge.optimistic.del:!!(R!==void 0&&ls(Ge,R))},set:gt=>Ae(Ge,!1,gt),clear:()=>Ae(Ge,!0),getMeta:(...gt)=>{let[_t,R]=St(gt);if(_t&&Ge.optimistic)return yt();let Z=R?ls(Ge,R):void 0;return Z?Pe(Z.rec,Z.prev,Z.roles,!1):null},onChange:(gt,_t)=>Ke(gt,_t,()=>{let R=[],Z=i(),ge=!1;for(let[be,oe]of Ge.entries){if(Ge.optimistic&&Z&&be===Z){ge=!0;let ze=yt();ze&&R.push([Ge.optimistic.value,ze]);continue}oe.rec.del||R.push([oe.value,Pe(oe.rec,oe.prev,oe.roles,!1)])}if(Ge.optimistic&&!ge){let be=yt();be&&R.push([Ge.optimistic.value,be])}return R})},["onChange"]))}),Ne=w=>{if(N()||!z(w)||y(w))return;let pe=i(),de=!1;for(let Re of _.values())if(Re.kind==="u"&&(Re.flushState.phase!=="idle"||Re.ops.length>0||pe&&ls(Re,pe))){de=!0;break}if(de)return(async()=>{try{let Re=[];for(let Je of _.values()){if(Je.kind!=="u")continue;let $e=Je.ops.length>0;if($e)for(let st of Je.ops)st.urgent=!0,Re.push(st.promise.then(et,et));switch(Je.flushState.phase){case"pacing":$e&&Je.flushState.wake();break;case"idle":$e&&fe(Je);break;case"stepping":$e||Re.push(Je.flushState.stepPromise);break;default:vt(Je.flushState)}}if(Re.length>0){let Je;await Promise.race([Promise.allSettled(Re),new Promise($e=>{Je=setTimeout($e,iT),Ft(Je)})]),Je!==void 0&&clearTimeout(Je)}let Ie=i();if(!Ie||N()||!z(w)||y(w))return;let He={},qe=[],Ze=new Set,Ke=0;for(let Je of _.values()){if(Je.kind!=="u")continue;let $e=ls(Je,Ie);if(!$e)continue;let st=Vu($e.rec,!1),Ge=y0(st);Ke+Ge>nT||(He[$e.rec.userId]=$e.rec.pub,qe.push(st),Ze.add($e.rec.sig),Ke+=Ge)}return Ze.size>0&&D.set(w,Ze),qe.length>0?{ok:!0,p:He,r:qe}:void 0}catch{return}})()},Be=w=>N()||!z(w)||y(w),Ye=async(w,pe,de)=>{try{let Re=!gn(pe.p)||!Array.isArray(pe.r)||pe.r.length>32;if(Be(w)||Re){!N()&&Re&&f?.(w);return}let Ie;try{({roomId:Ie}=await s())}catch{return}if(Be(w))return;let He=pe.p,qe=p(w),Ze=[],Ke=0,Je=Date.now();for(let $e of pe.r){if(Be(w))return;let st=Tf($e,n,Ie,He),Ge=st&&st.k==="u"?m0(st,Gu):null;if(!Ge||qe&&Ge.rec.userId!==qe){f?.(w);return}let St=_.get(`u:${Ge.rec.ns}`);if(!St||St.kind!=="u"||Ge.bytes>St.maxBytes)continue;let yt=await Se(Ge,St.requiredRoles,w);if(Be(w))return;if(yt==="invalid"){f?.(w);return}if(yt!=="drop"){if(Ke+=yt.bytes,Ke>wf)return;Ze.push({slot:St,rec:yt.rec,roles:yt.roles,bytes:yt.bytes,seenAt:Je})}}!Be(w)&&Ze.length>0&&C.set(w,Ze)}finally{de?.()}},Ee=(w,pe)=>{let de=i();if(!de||!me||N())return;let Re=[];for(let Ie of _.values()){let He=Ie.entries.get(Ie.kind==="s"?"":de);He&&He.rec.userId===de&&!pe?.has(He.rec.sig)&&W(He.rec,Ie.requiredRoles)&&Re.push(He.rec)}if(Re.length!==0)if(we())Fe(w,Re,void 0,!0);else for(let Ie of Re)x({t:"rec",r:Vu(Ie,!0)},w)},_e=(w,pe,de)=>{if(N())return;let Re=D.get(w);D.delete(w);let Ie=C.get(w);if(Ie){C.delete(w);let qe=[];for(let Ze of Ie)if(Ze.rec.userId===pe){let Ke=J(Ze.slot,Ze.rec,Ze.roles,Ze.bytes);Ke&&qe.push(Ke.rec)}else f?.(w);B(qe,w)}let He=P.get(pe);if(He){P.delete(pe);let qe=Date.now(),Ze=[];for(let Ke of He.values())if(qe-Ke.seenAt<p0&&_.get(`u:${Ke.slot.namespace}`)===Ke.slot&&W(Ke.rec,Ke.slot.requiredRoles)){let Je=J(Ke.slot,Ke.rec,Ke.roles,Ke.bytes);Je&&Ze.push(Je.rec)}B(Ze,w)}Ce(w,!0),de&&me&&_.size>0&&(Ee(w,Re),j.onPeerJoined(w,we()))},We=w=>{C.delete(w),D.delete(w),T.delete(w),Ce(w,!1),j.onPeerDisconnected(w)};return{makeState:ot,makeUserState:$,verifyAndApplyStateRecord:async(w,pe)=>!!await le(w,pe),prepareHandshakeReady:Ne,stageHandshakeUserState:Ye,setUserPresence:k,onPeerJoined:_e,onPeerDisconnected:w=>{We(w)},onUserLeft:w=>{if(N()||h(w))return;P.delete(w);let pe=Date.now();for(let de of _.values())if(de.kind==="u"){let Re=de.entries.get(w);Re&&ie(de,w,Re,pe,[...Re.roles])}},purgeBannedUser:w=>{if(N())return;k(w,!1),P.delete(w);let pe=i(),de=Date.now(),Re=!1;for(let Ie of _.values()){pe&&w===pe&&Q(Ie);let He=Ie.kind==="s"?"":w,qe=Ie.entries.get(He);qe&&(Ie.kind==="u"||qe.rec.userId===w)&&(ie(Ie,He,qe,de,[]),Ie.kind==="s"&&(Re=!0))}Re&&j.scheduleRepull()},clearPeer:We,destroy:()=>{U||(U=!0,j.destroy(),C.clear(),D.clear(),P.clear(),S.clear(),v.clear(),T.clear(),L.forEach(w=>w.resolve(!1)),L.clear(),_.forEach(w=>{Q(w);let pe=w.ops.splice(0),de=[];switch(w.flushState.phase){case"pacing":w.flushState.wake(),w.flushState={phase:"idle"};break;case"stepping":de=w.flushState.activeOps.splice(0);break;case"idle":break;default:vt(w.flushState)}re(de),re(pe),w.clearListeners()}))}}};var cT=50,_0="beforeunload",Va=new Set,lT=Object.freeze([]),b0=()=>Va.forEach(n=>n()),uT=n=>(Va.add(n),Va.size===1&&addEventListener(_0,b0),()=>{Va.delete(n),Va.size||removeEventListener(_0,b0)}),hT=n=>!!(n&&typeof n=="object"&&typeof n.then=="function"),dT=(n,e,t)=>{if(n!==void 0&&!Array.isArray(n))throw Ve("use must be an array of room plugins");let i=null,s=null;for(let r of n??[]){let o=r&&typeof r=="object"?r[Eg]:void 0;if(!o)throw Ve("invalid plugin in use[]; expected roles() or scale()");if(o.kind==="roles"){if(i)throw Ve('duplicate plugin "roles" in use[]');i=o}else{if(s)throw Ve('duplicate plugin "scale" in use[]');s=o}}if(!i&&hu.test(e))throw Fg;return i?.selfAsAdmin&&vy(t)&&Ig(),[i,s]},S0=n=>n.phase==="leaving"||n.phase==="left",Wu=n=>n.phase==="direct-pending"||n.phase==="virtual-upgrading",Af=n=>n.phase==="virtual-only"||n.phase==="virtual-upgrading",M0=(n,e,t,i={})=>{let{endpointIdentity:s,clientId:r,appId:o="",roomId:a="",password:l="",maxUsers:c,identity:u,maxReceiveBytes:d,onBeforeLeave:h}=i;if(c!==void 0&&!gi(c))throw ar("maxUsers");u!==void 0&&wu({identity:u});let[p,y]=dT(i.use,a,u),g=!!p,m=s&&!hT(s)?s:void 0,f=r??(m?m.peerId:Mu()),_=m?m.peerId:"",T="",b={phase:"active"},A=!1,C=a,D=null,P=null,v=null,S=()=>_,L=()=>T,G=()=>S0(b),U=()=>b.phase==="active",N=()=>{v=null},z=new Set,F=[],Y=E=>{let[O,ae,ke]=ni(E);return F.push(ke),[O,ae]},[k,q]=Y("onPeerActivated"),[Q,Me]=Y("onPeerDeactivated"),[we,Ce]=Y("onRoomIdChanged"),[ye,Te]=Y("onLeave"),[ee,K]=Y("onPeerJoin"),[ve,Pe]=Y("onPeerLeave"),[W,ie]=Y("onUserJoin"),[me,x]=Y("onUserLeave"),[te,Se]=Y("onError"),V=E=>{G()||Se({...E,appId:o,roomId:C})},J=E=>{A||b.phase!=="active"||(A=!0,b={phase:"setup-failed"},queueMicrotask(()=>{V(E),be()}))},ce=(s?Promise.resolve(s):my(o,f)).then(E=>(_=E.peerId,E),E=>{throw J({code:"identity-failed",message:An(E,"endpoint identity resolution failed"),cause:E}),E});ce.catch(et);let le=_?Promise.resolve(_):ce.then(E=>E.peerId);le.catch(et);let Oe=E=>{E&&E!==C&&(C=E,Ce(E))},Le=new Map,Fe=xy(o,a,u===void 0?void 0:{identity:u},f).then(E=>(T=E.userId,G()||je?.setUserPresence(T,!0),N(),E),E=>{throw J({code:"identity-failed",message:An(E,"identity resolution failed"),cause:E}),E});Fe.catch(et);let B=p?.selfAsAdmin&&!hu.test(a)?Fe.then(E=>{let O=Vg(a,E.userId);return G()||Oe(O),O}):void 0;B?.catch(et);let M=E=>!!(E&&E.session.phase!=="direct-pending"),j=(E,O)=>O?!!E:M(E),H=E=>E.session.phase==="direct-active"||Wu(E.session)&&E.session.verified,re=E=>{let O=S();return O&&E===O?L():Le.get(E)?.userId??P?.getPeerUserId(E)??E},se=E=>{let O=S();return O&&E===O?L()||void 0:Le.get(E)?.userId??P?.getPeerUserId(E)},I=(E,O)=>{let ae=0;for(let[ke,it]of Le)ke!==O&&M(it)&&re(ke)===E&&ae++;return ae},X=(E,O,ae)=>{let ke=O.emittedUserId;if(!ke||ke===ae){O.emittedUserId=ae,!ke&&!G()&&je?.setUserPresence(ae,!0);return}let it=L(),ct=I(ke,E)===0,At=I(ae,E)===0;O.emittedUserId=ae,G()||(ct&&(!it||ke!==it)&&(x({userId:ke,peerId:E}),je?.setUserPresence(ke,!1),je?.onUserLeft(ke)),At&&(!it||ae!==it)&&(je?.setUserPresence(ae,!0),je?.onPeerJoined(E,ae,fe(E)),ie({userId:ae,peerId:E,roles:We(E)})))},ne=(E,O)=>{if(!O)return;let ae=Le.get(E);!ae||H(ae)||ae.userId!==O&&(ae.userId=O,N(),M(ae)&&X(E,ae,O))},fe=E=>Le.get(E)?.session.phase==="direct-active",ue=E=>M(Le.get(E)),xe=E=>Le.has(E),Ae=(E,O=!1)=>{let ae=Le.get(E)?.session;if(!(!ae||ae.phase==="virtual-only"))return ae.phase==="direct-active"||O?ae.peer:void 0},De=(E=!1)=>{let O=[];for(let[ae,ke]of Le)j(ke,E)&&O.push(ae);return O},Ue=(E=!0)=>{let O=[];for(let ae of Le.keys()){let ke=Ae(ae,!E);ke&&O.push([ae,ke])}return O},ot=(E=!0)=>Ue(E).map(O=>O[0]),$=(E,O)=>{switch(delete O.deferredReady,O.session.phase){case"virtual-upgrading":O.session={phase:"virtual-only",virtual:O.session.virtual},N();return;case"direct-pending":case"direct-active":Le.delete(E),N();return;case"virtual-only":return;default:vt(O.session)}},Ne=(E,O)=>{let ae=[];for(let[ke,it]of Le)j(it,O)&&re(ke)===E&&ae.push(ke);return ae},Be=E=>{let O=Ne(E,!1);return O.length?O:Ne(E,!0)},Ye=(E,O=!1)=>{if(!E)return;let ae=[],ke=new Set,it=ct=>{ke.has(ct)||(ke.add(ct),ae.push(ct))};for(let ct of Array.isArray(E)?E:[E])if(j(Le.get(ct),O))it(ct);else{let At=Ne(ct,O);At.length?At.forEach(it):it(ct)}return ae},Ee=(E,O=!1)=>j(Le.get(E),O)?E:Ne(E,O).sort((ae,ke)=>{let it=fe(ae);return it!==fe(ke)?it?-1:1:yi(ae,ke)})[0],_e=E=>!!(E&&D?.isPeerBanned(E)),We=(E=S())=>D?.getPeerRoles(E)??lT,je=null,ut=(E,O,ae)=>{if(G())return;let ke=L();ae&&(!ke||O!==ke)&&je?.setUserPresence(O,!0),je?.onPeerJoined(E,O,fe(E));let it=We(E);K({peerId:E,userId:O,roles:it}),ae&&(!ke||O!==ke)&&ie({userId:O,peerId:E,roles:it})},ht=(E,O,ae,ke)=>{if(!O)return;let it=L();je?.onPeerDisconnected(E),Me(E),G()||(Pe({peerId:E,userId:ke}),ae&&(!it||ke!==it)&&(x({userId:ke,peerId:E}),je?.setUserPresence(ke,!1),je?.onUserLeft(ke)))},Dt=et,w=(E,O)=>{let ae=Ye(E);return(ae?Array.isArray(ae)?ae:[ae]:De(!1)).flatMap(ke=>ue(ke)?[Promise.resolve(O(ke,Ae(ke,!1)))]:(Pg(ke),[]))},pe=E=>{let O=!1,ae=()=>{ke()},ke=zy(E,40,150,()=>{O=!0,z.delete(ae)});O||z.add(ae)},de=(E,O,ae)=>{let ke=Ae(E,!0);ke&&(!O||ke===O||ae===Yn)&&rt.send("",{target:E}).catch(et),ge(E,O,ae)},Re=(E,O)=>{O!==Yn&&V({code:"peer-error",peerId:E,message:An(O,"peer error"),cause:O})},Ie=(E,O)=>{xe(E)&&Re(E,O),de(E,void 0,O)},He=d0({iterate:w,isActive:ue,onPeerError:Ie,preparePeer:E=>{let O=Ae(E,!1);return O?Promise.resolve(O):P?P.prepareMediaPeer(E):Promise.reject(to)},getPeerUserId:re,onPeerMediaPinChange:(E,O)=>{P?.setPeerMediaPinned(E,O)}}),qe=(E,O)=>{let ae=Le.get(E)?.session;if(ae)switch(ae.phase){case"direct-active":return ae.transport;case"direct-pending":return O?ae.transport:void 0;case"virtual-upgrading":return O?ae.transport:ae.virtual;case"virtual-only":return ae.virtual;default:return vt(ae)}},{makeAction:Ze,makeInternalAction:Ke,makeInternalRequestAction:Je,handleData:$e,clearPeer:st,clearListeners:Ge}=n0({getPeerIds:De,canReceiveFromPeer:(E,O)=>!_e(E)&&(ue(E)||Bt.canReceiveFromPeer(E,O)),onPeerError:Ie,getTransport:qe,broadcastInline:(E,O,ae)=>P?P.broadcastInline(E,O,ae):!1,registerActionAuthority:(E,O)=>{if(!D)throw Sa("action role gating");P?.registerActionAuthority(E,O)},getLocalActionCert:(E,O)=>D?D.getLocalActionCert(E,O):Promise.resolve(null),authorizePeerAction:(E,O,ae)=>D?D.authorizePeerAction(E,O,ae):!1,getPeerRoles:E=>We(E),getPeerUserId:re,resolveSendTarget:Ye,resolveRequestTarget:Ee,onUnknownType:E=>{E==="@_state"&&!G()&&_t()},...d===void 0?{}:{maxReceiveBytes:d}}),St=async()=>(await xn,[await Fe,await D?.getAuthorityInfo()]),[yt,gt]=Ea(512,8),_t=()=>{if(!je){let E=x0({appId:o,getRoomId:()=>C,getSelfId:S,getLocalUserId:L,ensureReady:async()=>{let[O,ae]=await St();return{selfId:S(),user:O,roomId:ae?.roomId??C}},hasRolesPlugin:()=>g,getRolesProvider:()=>D,getScaleProvider:()=>P,isPeerActive:ue,isPeerPendingHandshake:O=>!!(Bt.getPeer(O)&&!fe(O)),isDirectPeer:fe,getDirectPeerIds:()=>ot(!0),isUserOnline:O=>{let ae=L();return!!(ae&&O===ae||I(O)>0)},getKnownPeerUserId:se,isPeerBanned:O=>!!(O&&_e(O)),getPeerRoles:O=>We(O),makeInternalAction:Ke,onInvalidRecord:O=>{let ae=S();!O||O===ae||yt(O)&&(gt(O),Ie(O,uu("excessive invalid state records")))}});if(G())E.destroy();else{T&&E.setUserPresence(T,!0);for(let[O,ae]of Le)M(ae)&&E.setUserPresence(re(O),!0)}je=E}return je},R=E=>{let O=Le.get(E);if(!O)return[!1,!1,re(E),void 0];let ae=M(O),ke=O.emittedUserId??O.userId??P?.getPeerUserId(E)??E,it=O.session.phase==="virtual-only"?void 0:O.session.peer,ct=Af(O.session)?O.session.virtual:null;Le.delete(E),ct?.close?.();let At=ae&&I(ke,E)===0;return ae&&N(),[ae,At,ke,it]},Z=(E,O)=>{je?.clearPeer(E),st(E,O),He.clearPeer(E)},ge=(E,O,ae)=>{let ke=ae===void 0?to:Bn(ae,Ai),it=ke===Yn,ct=Ae(E,!0);if(O){if(ct!==O)if(it){if(P?.markPeerBanned(E),!xe(E))return}else return}else if(!xe(E)){it&&P?.markPeerBanned(E);return}let At=Le.get(E);if(!it&&ct&&At?.session.phase==="virtual-upgrading"){ft(E,ke),je?.clearPeer(E),$(E,At),ct.destroy(),P?.removeDirectPeer(E,ct,ke),e(E,!1);return}it&&P?.markPeerBanned(E),ft(E,ke),Z(E,ke);let[nn,Fi,To,pr]=R(E);ht(E,nn,Fi,To),pr?((it||ae===io)&&!G()?pe(pr):pr.destroy(),P?.removeDirectPeer(E,pr,ke),e(E,!it&&ae!==io)):nn&&P?.removeDirectPeer(E,void 0,ke)},be=()=>{if(S0(b))return b.promise;let{promise:E,resolve:O,reject:ae}=Promise.withResolvers();return b={phase:"leaving",promise:E},(async()=>{h?.(),lt.clear();for(let At of De(!0))Bt.clearPeer(At,Dd);Te();let ke=P?ot(!1).filter(At=>{let nn=Le.get(At)?.session;return nn&&nn.phase!=="virtual-only"&&nn.transport.isOpen}):void 0,it=Le.size>0&&(!ke||ke.length>0),ct=new AbortController;it&&rt.send("",{...ke?{target:ke}:{},signal:ct.signal}).catch(et),P&&await P.announceLeave(),it&&await new Promise(At=>{setTimeout(At,cT)}),ct.abort();try{P?.destroy();for(let nn of z)nn();z.clear();let At=De(!0);for(let nn of At){let Fi=Le.get(nn);if(!Fi)continue;let To=Fi.session.phase==="virtual-only"?null:Fi.session.peer,pr=Af(Fi.session)?Fi.session.virtual:null;Le.delete(nn),To?.destroy(),pr?.close?.()}Le.clear(),N();for(let nn of At)Z(nn,Dd)}finally{b={phase:"left",promise:E};for(let At of[...F,He.clearListeners,Ge,()=>je?.destroy()])At();try{Dt()}finally{t()}}})().then(O,ae),E},oe=Je("ping");oe.onRequest(()=>"");let ze=Ke("signal"),Qe=Ke("stream",{maxPayloadBytes:65536}),rt=Ke("leave",{sendToPending:!0,receiveWhilePending:!0}),nt=Ke("hsdata",{sendToPending:!0,receiveWhilePending:!0,maxPayloadBytes:65536}),mt=Ke("hsready",{sendToPending:!0,receiveWhilePending:!0,maxPayloadBytes:131072}),lt=new Map,dt=an(256),wt=(E=!1,O)=>{let ae=new Set([L()]);for(let[ke,it]of Le)M(it)&&ae.add(re(ke));if(E)for(let[ke,it]of lt)ke!==O&&ae.add(it);return ae},at=(E,O=!1)=>{if(c===void 0||ue(E))return!1;let ae=wt(O,E),ke=Le.get(E)?.userId??P?.getPeerUserId(E)??dt.get(E)??E;return!ae.has(ke)&&ae.size>=c},Ht=E=>{let O=Le.get(E)?.userId??P?.getPeerUserId(E)??dt.get(E);return!_e(S())&&!_e(E)&&!(O!==void 0&&at(E,!0))},It=(E,O,ae)=>{if(Ae(E,!0)!==O)return;let ke=ae===ws,it=ke?Yn:io;if(ke)P?.markPeerBanned(E);else{let At=Le.get(E)?.userId??P?.getPeerUserId(E);At&&dt.set(E,At)}let ct=ke?D?.getBanReason(re(E))??D?.getBanReason(E):void 0;Bt.clearPeer(E,it),je?.clearPeer(E),lt.delete(E),mt.send({ok:!1,err:ae,...ct!==void 0?{reason:ct}:{}},{target:E}).catch(et).finally(()=>{Ae(E,!0)===O&&ge(E,O,it)})},Rt=(E,O)=>_e(E)?(It(E,O,ws),!1):c===void 0||ue(E)?!0:at(E,!0)?(It(E,O,no),!1):(lt.set(E,re(E)),!0),ft=(E,O)=>{Bt.clearPeer(E,O),lt.delete(E)},Ot=(E,O)=>{if(E&&typeof E=="object"&&E.ok===!0){if(Bt.getPeer(O)&&!fe(O)&&!_e(O)&&!at(O)){_t().stageHandshakeUserState(O,E,()=>{!G()&&Bt.getPeer(O)&&ln("",O)});return}ln("",O);return}ln(E,O)},Ct=(E,O,ae)=>{if(ae&&Ae(E,!0)!==ae)return;let ke=Le.get(E);if(!ke||!Wu(ke.session))return;if(ke.userId=O.userId,N(),_e(E)||_e(O.userId))throw P?.markPeerBanned(E),Yn;let it=ke.deferredReady;delete ke.deferredReady,ke.session={...ke.session,verified:!0},P?.setPeerSignPublicKey(E,O.peerPubKey),it!==void 0&&queueMicrotask(()=>{let ct=Le.get(E);ct&&H(ct)&&(!ae||Ae(E,!0)===ae)&&Ot(it,E)})},tn={get selfId(){return S()},appId:o,initialRoomId:a,password:l,...c===void 0?{}:{maxUsers:c},getRoomId:()=>C,setEffectiveRoomId:Oe,getLocalEndpointIdentity:()=>ce,getLocalUserIdentity:()=>Fe,getPeerUserId:re,getKnownPeerUserId:se,getUserPeerIds:Be,setPeerUserId:ne,getActivePeerIds:()=>De(!1),getDirectActivePeerIds:()=>ot(!0),getAllPeerIds:()=>De(!0),isPeerActive:ue,getPeerHandle:Ae,kickPeer:(E,O)=>de(E,void 0,O),emitError:V,makeInternalAction:Ke,deliverRawData:(E,O)=>{_e(E)||$e(E,O)},getRolesProvider:()=>D,getScaleProvider:()=>P,activateVirtualPeer:(E,O)=>{if(!U()||_e(E)||at(E,!0))return O.close?.(),!1;if(fe(E))return O.close?.(),!0;let ae=Le.get(E),ke=M(ae),it=ae?.userId??P?.getPeerUserId(E)??E,ct=!ke&&I(it,E)===0;if(!ae)Le.set(E,{session:{phase:"virtual-only",virtual:O},userId:it,emittedUserId:it});else switch(ae.userId=it,ae.session.phase){case"virtual-only":ae.session.virtual!==O&&ae.session.virtual.close?.(),ae.session={phase:"virtual-only",virtual:O};break;case"virtual-upgrading":ae.session.virtual!==O&&ae.session.virtual.close?.(),ae.session={...ae.session,virtual:O};break;case"direct-pending":ae.session={phase:"virtual-upgrading",virtual:O,peer:ae.session.peer,transport:ae.session.transport,verified:ae.session.verified},ae.emittedUserId=it;break;case"direct-active":break;default:vt(ae.session)}return N(),ke||ut(E,it,ct),!0},deactivateVirtualPeer:(E,O)=>{if(fe(E))return;let ae=Le.get(E);if(!ae||!Af(ae.session))return;let ke=Bn(O,Ai),it=ae.emittedUserId??ae.userId??P?.getPeerUserId(E)??E,ct=ae.session.virtual;ae.session.phase==="virtual-upgrading"?(ae.session={phase:"direct-pending",peer:ae.session.peer,transport:ae.session.transport,verified:ae.session.verified},delete ae.emittedUserId):Le.delete(E),ct.close?.();let At=I(it,E)===0;N(),xe(E)||Z(E,ke),ht(E,!0,At,it)},purgeBannedUserState:E=>{je?.purgeBannedUser(E)},onRolesChanged:N,onPeerActivated:(E,O)=>k(E,O,()=>Ue(!0)),onPeerDeactivated:Q,onRoomIdChanged:we,onLeave:ye},oi=a0({endpointIdentityP:ce,appId:o,roomId:B??a,getUserIdentity:()=>Fe,onVerified:Ct}),Bt=c0({selfIdP:le,onPeerHandshake:oi.run,onHandshakeError:(E,O)=>{O===Yn||_e(E)||V({code:"handshake-failed",peerId:E,message:An(O,"handshake failed"),cause:O})},deferResponderReady:c!==void 0,sendHandshakeData:(E,O,ae)=>nt.send(E,{target:O,...ae===void 0?{}:{metadata:ae}}),sendHandshakeReady:(E,O)=>mt.send(E,{target:O}),onLocalHandshakePassed:(E,O)=>_e(E)?(It(E,O,ws),!1):at(E)?(It(E,O,no),!1):!0,acquireAdmissionSlot:(E,O)=>Ae(E,!0)!==O||G()?!1:Rt(E,O),beforeSendHandshakeReady:(E,O)=>Ae(E,!0)===O&&!_e(E)&&je?je.prepareHandshakeReady(E):void 0,onActivate:(E,O)=>{if(_e(E)){lt.delete(E),de(E,O,Yn);return}if(at(E)){It(E,O,no);return}let ae=Le.get(E);if(lt.delete(E),!ae||!Wu(ae.session)||ae.session.peer!==O)return;let ke=ae.session.phase==="virtual-upgrading",it=ae.session.phase==="virtual-upgrading"?ae.session.virtual:null,ct=ae.userId??E;ae.userId=ct,delete ae.deferredReady;let At=!ke&&I(ct,E)===0;ae.session={phase:"direct-active",peer:O,transport:ae.session.transport},it?.close?.(),N(),P?.addDirectPeer(E,O),q(E,O),O.setHandlers({signal:nn=>{Ae(E,!1)===O&&ze.send(nn,{target:E}).catch(et)}}),ke?(X(E,ae,ct),je?.onPeerJoined(E,ct,!0)):(ae.emittedUserId=ct,ut(E,ct,At))},onFailure:(E,O,ae)=>{if(lt.delete(E),ae===Yn){It(E,O,ws);return}de(E,O,ae)}}),Ui,Wt,cn=null;if(p)try{let E=p.setup(tn,B);D=E.provider,Ui=E.api}catch(E){cn={error:E},J({code:"plugin-failed",plugin:"roles",message:An(E,"roles setup failed"),cause:E})}if(y&&!cn)try{let E=y.setup(tn);P=E.provider,Wt=E.api}catch(E){cn={error:E},J({code:"plugin-failed",plugin:"scale",message:An(E,"scale setup failed"),cause:E})}let xn=cn?Promise.reject(cn.error):$t([ce,Fe,...B?[B]:[]]).then(et);xn.catch(et),P&&!cn&&_t();let ln=(E,O)=>{if(!G()){if(E&&typeof E=="object"&&E.ok===!1){if(!Bt.getPeer(O)||fe(O))return;if(E.err==="room full"){Bt.clearPeer(O,io),V({code:"room-full",peerId:O,message:no}),ge(O,Ae(O,!0),io);return}if(E.err==="peer banned"){let ae=typeof E.reason=="string"&&E.reason.length<=512?E.reason:void 0;Bt.clearPeer(O,Yn),V(Lg(ae,O)),de(O,Ae(O,!0),Yn);return}}Bt.receiveReady(O)}};ze.onMessage((E,{peerId:O})=>{Ae(O,!1)?.signal(E)}),Qe.onMessage((E,{peerId:O})=>{He.receiveStreamMeta(E,O)}),rt.onMessage((E,{peerId:O})=>ge(O,void 0,Ug)),nt.onMessage((E,{peerId:O,metadata:ae})=>{G()||Bt.receiveData(E,O,ae)}),mt.onMessage((E,{peerId:O})=>{if(G())return;let ae=Le.get(O);if(!ae||!H(ae)){ae&&Wu(ae.session)&&!ae.session.verified&&Bt.getPeer(O)&&(ae.deferredReady=E);return}Ot(E,O)}),n((E,O)=>{if(!U()){E.destroy();return}if(!Ht(O)){E.destroy();return}let ae=Le.get(O);if(ae)switch(ae.session.phase){case"virtual-only":je?.clearPeer(O);break;case"direct-pending":case"virtual-upgrading":{let ct=ae.session.peer;if(ct===E)return;let At=Ve("peer replaced");ct.destroy(),ft(O,At),je?.clearPeer(O);let nn=Le.get(O);nn&&Ae(O,!0)===ct&&$(O,nn);break}case"direct-active":{let ct=ae.session.peer;if(ct===E)return;let At=Ve("peer replaced");ct.destroy(),ft(O,At);let[nn,Fi,To]=R(O);Z(O,At),ht(O,nn,Fi,To),P?.removeDirectPeer(O,ct,At);break}default:vt(ae.session)}let ke=Vy(E,()=>{let ct=Le.get(O)?.session;return!!(ct&&ct.phase!=="virtual-only"&&ct.transport===ke)}),it=Le.get(O);it?.session.phase==="virtual-only"?(delete it.deferredReady,it.session={phase:"virtual-upgrading",virtual:it.session.virtual,peer:E,transport:ke,verified:!1}):Le.set(O,{session:{phase:"direct-pending",peer:E,transport:ke,verified:!1}}),Bt.addPeer(O,E),E.setHandlers({data:ct=>{Ae(O,!0)===E&&!_e(O)&&(P?.handleFrame(O,ct)||$e(O,ct))},stream:ct=>{_e(O)||He.receiveRemoteStream(O,ct)},close:()=>ge(O,E,to),error:ct=>{ii("peer",ct),Ae(O,!0)===E&&Re(O,ct),ge(O,E,ct)}}),Bt.start(O,E)}),Ng&&(Dt=uT(()=>{be().catch(et)}));let yn={ready:xn,makeAction:Ze,makeState:((E,O,ae)=>_t().makeState(E,O,ae)),makeUserState:((E,O,ae)=>_t().makeUserState(E,O,ae)),leave:be,ping:async E=>{let O=Date.now();return await oe.request("",{target:E}),Date.now()-O},getSelf:async()=>{let[E,O]=await St();return{peerId:S(),userId:E.userId,identityPersistence:E.persistence??"none",roomId:O?.roomId??C,baseRoomId:O?.baseRoomId??a,isAdmin:O?.isAdmin??!1,roles:O?.roles??[]}},getPeers:()=>au(De(!1).map(E=>{let O=Ae(E,!1),ae=!!O;return[E,{userId:re(E),connection:O?O.connection:null,direct:ae,hops:ae?1:P?.getRoute(E)?.hops??2,roles:[...We(E)]}]})),getUsers:()=>{if(v)return v;let E=L(),O={};for(let ke of De(!1)){let it=re(ke);E&&it===E||(O[it]??={peerIds:[],roles:We(it)}).peerIds.push(ke)}let ae={};for(let[ke,it]of so(O))ae[ke]=Object.freeze({peerIds:Object.freeze(it.peerIds),roles:Object.isFrozen(it.roles)?it.roles:Object.freeze([...it.roles])});return v=Object.freeze(ae),v},addStream:(E,O={})=>He.addStream(E,O,Qe.send),removeStream:(E,O={})=>{He.removeStream(E,O.target)},replaceTrack:(E,O,ae={})=>He.replaceTrack(E,O,ae.target),...Ui,...Wt,onPeerJoin:(E,O)=>ee(E,O,()=>De(!1).map(ae=>[{peerId:ae,userId:re(ae),roles:[...We(ae)]}])),onPeerLeave:ve,onUserJoin:(E,O)=>W(E,O,()=>{let ae=L(),ke=[],it=new Set;for(let ct of De(!1)){let At=re(ct);(!ae||At!==ae)&&!it.has(At)&&(it.add(At),ke.push([{userId:At,peerId:ct,roles:[...We(ct)]}]))}return ke}),onUserLeave:me,onPeerStream:He.onPeerStream,onError:te};return ss(yn,["onPeerJoin","onPeerLeave","onUserJoin","onUserLeave","onPeerStream","onError",...Ui?["onRoleChange"]:[]]),[yn,{localEndpointP:ce,effectiveRoomIdP:B,hasSetupFailed:()=>A,getScaleProvider:()=>P,setOnScaleTargetsChanged:E=>{P?.setOnTargetsChanged(E)},canConnectPeer:Ht,emitError:E=>{G()||Se(E)}}]};var Rf=5333,fT=[233,533,1333],pT=(n,e)=>{let t={...n};for(let[i,s]of so(e))s!==void 0&&(t[i]=s);return t},Cf=(n,e)=>{let t=n.get(e);return t||(t=new Map,n.set(e,t)),t},w0=({defaultConfig:n,init:e,subscribe:t,announce:i})=>{let s=Mu(),r=new Map;return((o,a,...l)=>{if(!o)throw Ve("config map required");if(l.length>0&&l[0]!==void 0)throw Ve("joinRoom takes 2 arguments; register error listeners via room.onError(fn)");let c=n?pT(n,o):o,{appId:u}=c;if(!u)throw ru("appId");if(!a)throw ru("roomId");if(c.maxReceiveBytes!==void 0&&!gi(c.maxReceiveBytes))throw ar("maxReceiveBytes");if(c.maxUsers!==void 0&&!gi(c.maxUsers))throw ar("maxUsers");wu(c);let d=r.get(u)?.get(a);if(d?.phase==="occupied")throw Ve(`already joined room "${a}" for appId "${u}"`);d?.phase==="leaving"&&d.finalizeCleanup();let h={phase:"active"},p="unconfirmed",y=a,g,m=et,f=et,_=et,T=()=>h.phase!=="active",b=new Map,A=[],C=U=>wa(ei,u,U),D=U=>{let N=r.get(u);if(!N)return;let z=N.get(a);if(z&&U(z)&&N.delete(a),y!==a){let F=N.get(y);F&&U(F)&&N.delete(y)}N.size===0&&r.delete(u)},P=()=>{if(h.phase!=="left"){h={phase:"left",relaysStopped:!1},m=et,D(U=>U.phase==="occupied"&&U.room===L||U.phase==="leaving"&&U.finalizeCleanup===P);for(let U of b.values())U.connectedPeer&&!U.connectedPeer.isDead&&U.connectedPeer.destroy(),U.answeringPeer&&!U.answeringPeer.isDead&&U.answeringPeer.destroy(),Ci(U),ka(U),U.connection={phase:"disconnected"};b.clear(),_()}},v=U=>{for(let N of U)N.announce.phase==="active"&&(N.announce.timer=Et(N.announce.timer))},S=[],[L,G]=M0(U=>{m=U},(U,N=!0)=>{if(h.phase==="left")return;let z=b.get(U);z?.connectedPeer&&xf(z,z.connectedPeer),si(b),N&&f()},P,{clientId:s,appId:u,roomId:a,...c.password===void 0?{}:{password:c.password},...c.maxUsers===void 0?{}:{maxUsers:c.maxUsers},...c.use===void 0?{}:{use:c.use},...c.identity===void 0?{}:{identity:c.identity},...c.maxReceiveBytes===void 0?{}:{maxReceiveBytes:c.maxReceiveBytes},onBeforeLeave:()=>{h.phase==="active"&&(h={phase:"leaving-flush"}),v(S);let U=Cf(r,u),N={phase:"leaving",finalizeCleanup:P},z=U.get(a);if((!z||z.phase!=="occupied"||z.room===L)&&U.set(a,N),y!==a){let F=U.get(y);(!F||F.phase!=="occupied"||F.room===L)&&U.set(y,N)}}});try{let U=G.localEndpointP.then(H=>H.peerId);U.catch(et);let N=H=>{h.phase!=="left"&&G.emitError(H)},z={config:c,appId:u,roomId:a,peerId:""},F=G.effectiveRoomIdP?.then(H=>{if(y=H,z.roomId=H,H!==a&&h.phase==="active"){let re=Cf(r,u),se=re.get(H);se?.phase==="leaving"&&se.finalizeCleanup(),re.has(H)||re.set(H,{phase:"occupied",room:L})}return H});F?.catch(et);let Y=H=>{let re=F?F.then(H):H(a);return re.catch(et),re},k=Y(H=>Ra(C(H))),q=$t([F??Promise.resolve(a),U]).then(([H,re])=>(g=re,z.peerId=re,Ra(wa(C(H),re))));q.catch(et);let Q=Y(H=>$g(c.password??"",u,H)),Me=H=>async(re,se,I)=>({type:re.type,sdp:await H(Q,re.sdp,Yy(re.type,se,I))}),we=Me(Zg),Ce=Me(Jg),ye=!1,Te=!1,{checkout:ee,getOffers:K,claimLeased:ve,reclaimLeased:Pe,destroy:W}=jy(()=>_f(!0,c)),ie=async(H,re,se)=>{let I=await H.getOffer();if(!I||I.type!=="offer")throw Ve("failed to get offer for peer");return(await Ce(I,re,se)).sdp},me=(H,re)=>{if(T()){H.destroy();return}let se=fo(b,re);if(se.connectedPeer&&se.connectedPeer!==H){if(vf(se.connectedPeer)!=="stale"){H.destroy();return}Ba(se)}Ky(se,H),m(H,re),Ci(se),H.isDead&&se.connectedPeer===H&&(xf(se,H),si(b))},x=!!c.passive,te=et,Se=et;f=()=>{te(),!(x||!ye||Te)&&(Te=!0,queueMicrotask(()=>{Te=!1,h.phase==="active"&&Se()}))};let V=(H,re)=>{if(h.phase==="left")return;let se=b.get(re);se?.connectedPeer===H&&(Ba(se),si(b),f())},{handleMessage:J,dialPeer:ce}=Jy({appId:u,getRoomId:()=>y,config:c,peerStates:b,getRootTopicPlaintext:()=>C(y),rootTopicP:k,selfTopicP:q,toPlain:we,toCipher:Ce,isLeaving:T,onError:N,checkoutOffers:ee,claimLeasedOffer:ve,reclaimLeasedOffer:Pe,encryptOffer:ie,initPeer:_f,connectPeer:me,disconnectPeer:V,announceIntervals:A,announceIntervalMs:Rf,getSelfIdNow:()=>g,selfIdP:U,onPeerDiscovered:H=>{G.canConnectPeer(H)&&G.getScaleProvider()?.notePeerDiscovered(H)&&te()},shouldConnectPeer:(H,re)=>G.canConnectPeer(H)&&(G.getScaleProvider()?.shouldConnectPeer(H,re)??!0)});te=()=>{let H=G.getScaleProvider();if(!(T()||x||!H))for(let re of H.getTargetNeighbors())ce(re)};let le=e(c);S=(Array.isArray(le)?le:[le]).map(H=>{let re=Promise.resolve(H);return re.catch(et),{rawItem:H,relayP:re,leaseReleased:!1,subscription:{phase:"booting"},announce:{phase:"waiting"},gen:0,intervalMs:Rf,attempts:0,errors:0,initial:"pending"}});let Oe=H=>{H.leaseReleased||(H.leaseReleased=!0,Py(H.rawItem))};_=()=>{if(!(h.phase==="left"&&h.relaysStopped)){h={phase:"left",relaysStopped:!0},v(S);for(let H of S){let re=H.subscription;H.subscription={phase:"closed"},H.gen+=1,H.announce={phase:"closed"},re.phase==="subscribed"&&re.unsub(),re.phase!=="subscribing"&&Oe(H)}W()}};let Le=S.length,Fe=H=>{p==="error-reported"||G.hasSetupFailed()||T()||(p="error-reported",queueMicrotask(()=>{!T()&&!G.hasSetupFailed()&&N({code:"relay-failed",message:An(H,"all signaling relays failed"),appId:u,roomId:y,...H!==void 0?{cause:H}:{}})}))},B=H=>{p==="unconfirmed"&&Le>0&&S.every(re=>re.subscription.phase==="boot-failed")&&Fe(H)},M=(H,re)=>{switch(H.subscription.phase){case"booting":case"subscribing":H.subscription={phase:"boot-failed"},B(re);return;case"subscribed":case"closed":case"boot-failed":return;default:vt(H.subscription)}};S.forEach(H=>{let re=H.relayP[or];typeof re=="function"&&re().then(se=>{se&&M(H,se)})});let j=S.map(async(H,re)=>{let se,I;try{[se,I]=await $t([k,q])}catch{return H.subscription={phase:"closed"},Oe(H),et}if(T())return H.subscription={phase:"closed"},Oe(H),et;let X;try{X=await H.relayP}catch(ne){return M(H,ne),Oe(H),et}if(T())return H.subscription={phase:"closed"},Oe(H),et;H.subscription={phase:"subscribing"};try{let ne=await t(X,se,I,J(re),ue=>U.then(xe=>K(ue,(Ae,De)=>ie(Ae,xe,De))),z),fe=ue=>ue.subscription.phase==="closed";return T()||fe(H)?(ne(),H.subscription={phase:"closed"},Oe(H),et):(H.subscription={phase:"subscribed",unsub:ne},p==="unconfirmed"&&(p="healthy"),ne)}catch(ne){return H.subscription={phase:"boot-failed"},Oe(H),B(ne),et}});return x||$t([k,q]).then(([H,re])=>{if(T())return;let se=(X,ne)=>!T()&&X.announce.phase==="active"&&X.gen===ne,I=async(X,ne,fe,ue)=>{if(!se(ne,ue))return;let xe,Ae=ne.initial==="pending";try{xe=await i(X,H,re,z),ne.errors=0,Ae&&(ne.initial="succeeded")}catch(Ne){if(T()||ne.announce.phase==="closed")return;if(ne.errors===0&&c.relayConfig?.warnOnRelayFailure!==!1&&Xn(`announce failed - ${An(Ne,"")}`),ne.errors+=1,Ae){ne.initial="failed";let Be=S.some(Ee=>Ee.initial==="succeeded"),Ye=Le>0&&S.every(Ee=>Ee.subscription.phase==="boot-failed"||Ee.announce.phase!=="waiting"&&Ee.initial!=="pending");!Be&&Ye&&Fe(Ne)}}if(!se(ne,ue))return;if(typeof xe=="number")A[fe]=xe,ne.intervalMs=xe;else if(typeof xe=="object"&&xe!==null){if("stopAnnouncing"in xe){ne.announce={phase:"closed"};return}ne.intervalMs=xe.nextAnnounceMs,ye||=xe.reannounceOnDisconnect===!0}let De=ne.attempts++,Ue=fT[De]??(De===3&&typeof xe=="object"?Rf:void 0),ot=typeof Ue=="number"?Math.min(ne.intervalMs,Ue):ne.intervalMs,$=setTimeout(()=>{ne.announce.phase==="active"&&ne.announce.timer===$&&(ne.announce.timer=null),I(X,ne,fe,ue)},ot);Ft($),ne.announce.phase==="active"?ne.announce.timer=$:clearTimeout($)};Se=()=>{v(S),S.forEach((X,ne)=>{if(X.subscription.phase!=="subscribed"||X.announce.phase==="closed")return;let fe=++X.gen;X.attempts=0,X.announce={phase:"active",timer:null},X.relayP.then(ue=>{ue&&se(X,fe)&&I(ue,X,ne,fe)},et)})},j.forEach((X,ne)=>{let fe=S[ne];fe&&X.then(ue=>{if(T()||ue===et||fe.announce.phase!=="waiting")return;let{gen:xe}=fe;fe.announce={phase:"active",timer:null},fe.relayP.then(Ae=>{Ae&&se(fe,xe)&&I(Ae,fe,ne,xe)},et)},et)})},et),G.setOnScaleTargetsChanged(H=>{if(!T()&&!x)for(let re of H)ce(re)}),Cf(r,u).set(a,{phase:"occupied",room:L}),L}catch(U){throw h={phase:"left",relaysStopped:!1},_(),L.leave().catch(et),U}})};var mT=6e4,qu=(n,e,t,i)=>({kind:e,appId:n.appId,roomId:n.roomId,rootTopic:t,selfTopic:i,peerId:n.peerId}),Pf=({defaultConfig:n,steadyAnnounceIntervalMs:e=mT,reannounceOnDisconnect:t=!0,init:i,subscribeTopic:s,publishTopic:r})=>w0({...n===void 0?{}:{defaultConfig:n},init:i,subscribe:async(o,a,l,c,u,d)=>{let h=!1,p=(f,_)=>{if(!h)try{Promise.resolve(r(o,f,_,qu(d,"signal",a,l))).catch(et)}catch{}},y=(f,_)=>{if(!h)return c(f,_,p)},g=await s(o,l,y,qu(d,"self",a,l)),m;try{m=await s(o,a,y,qu(d,"root",a,l))}catch(f){throw h=!0,g(),f}return()=>{h||(h=!0,g(),m())}},announce:async(o,a,l,c)=>{let u=await r(o,a,{peerId:c.peerId},qu(c,"announce",a,l));return typeof u=="number"?u:typeof u=="object"&&u!==null?"stopAnnouncing"in u?u:{nextAnnounceMs:u.nextAnnounceMs??e,reannounceOnDisconnect:u.reannounceOnDisconnect??t}:{nextAnnounceMs:e,reannounceOnDisconnect:t}}});var Nf=Object.freeze,Cs=0xfffffffffffffffffffffffffffffffffffffffffffffffffffffffefffffc2fn,Ga=0xfffffffffffffffffffffffffffffffebaaedce6af48a03bbfd25e8cd0364141n,U0=0x79be667ef9dcbbac55a06295ce870b07029bfcdb2dce28d959f2815b16f81798n,F0=0x483ada7726a3c4655da4fbfc0e1108a8fd17b448a68554199c47d08ffb10d4b8n,yT=Nf({p:Cs,n:Ga,h:1n,a:0n,b:7n,Gx:U0,Gy:F0}),vi=32,T0=n=>n instanceof Uint8Array||ArrayBuffer.isView(n)&&n.constructor.name==="Uint8Array"&&n.BYTES_PER_ELEMENT===1,$n=(n,e,t="")=>{if(T0(n)&&(e===void 0||n.length===e))return n;let i=T0(n),s=e!==void 0?` of length ${e}`:"",r=i?`length=${n.length}`:`type=${typeof n}`,o=(t?`"${t}" `:"")+"expected Uint8Array"+s+", got "+r;throw i?new RangeError(o):new TypeError(o)},E0=(n,e)=>{if(typeof n!="boolean")throw new TypeError(`"${e}" expected boolean, got type=${typeof n}`);return n},vT=n=>Uint8Array.from(n),Lf=(n,e,t)=>vT($n(n,t,e)),N0=(n,e)=>n.toString(16).padStart(e,"0"),xT=Array.from({length:256},(n,e)=>N0(e,2)),B0=n=>{let e=[],t="";for(let i of $n(n))e.push(xT[i]),e.length===4096&&(t+=e.join(""),e.length=0);return t+e.join("")},k0=n=>{let e="hex invalid";if(typeof n!="string")throw new TypeError(e);if(n.length%2||!/^[\da-f]*$/i.test(n))throw new RangeError(e);let t=new Uint8Array(n.length/2);for(let i=0,s=0;i<t.length;i++,s+=2){let r=n.charCodeAt(s),o=n.charCodeAt(s+1);t[i]=((r&15)+(r>>6)*9)*16+(o&15)+(o>>6)*9}return t},A0=()=>{let n=globalThis?.crypto?.subtle;if(n)return n;throw new Error("crypto.subtle must be defined, consider polyfill")},go=(...n)=>{let e=0;for(let s of n)e+=$n(s).length;let t=new Uint8Array(e),i=0;for(let s of n)t.set(s,i),i+=s.length;return t},Bf=(n=vi)=>{if(typeof n!="number")throw new TypeError('"len" expected number, got '+typeof n);if(!Number.isSafeInteger(n)||n<0)throw new RangeError('"len" expected non-negative safe integer, got '+n);let e=globalThis?.crypto;if(typeof e?.getRandomValues!="function")throw new Error("crypto.getRandomValues must be defined, consider polyfill");return e.getRandomValues(new Uint8Array(n))},_T=BigInt,Wa=(n,e,t,i="bad number: out of range")=>{if(typeof n!="bigint")throw new TypeError("bad number: expected bigint, got "+typeof n);if(e<=n&&n<t)return n;throw new RangeError(i)},pt=(n,e=Cs)=>(n%=e)>=0n?n:e+n,Yu=n=>pt(n,Ga),bT=(n,e)=>{if(n===0n)throw new Error("invert: expected non-zero number");if(e<=1n)throw new Error("invert: expected modulus > 1, got "+e);let t=pt(n,e),i=e,s=0n,r=1n;for(;t!==0n;){let a=i/t,l=i-t*a,c=s-r*a;i=t,t=l,s=r,r=c}if(i!==1n)throw new Error("invert: does not exist");return pt(s,e)},O0=n=>{let e=TT[n];if(typeof e!="function")throw new Error("hashes."+n+" not set");return e},R0=(n,e,t)=>$n(O0(n)(e,t),vi,"digest"),C0=async(n,e,t)=>$n(await O0(n)(e,t),vi,"digest");var If=n=>{if(n instanceof Ps)return n;throw new TypeError("Point expected")},Df="bad point: not on curve",z0=n=>pt(pt(n*n)*n+7n),P0=n=>Wa(n,0n,Cs),Ha=n=>Wa(n,1n,Cs),V0=n=>Wa(n,1n,Ga),$u=n=>!(n&1n),ST=n=>Uint8Array.of($u(n)?2:3),H0=n=>{let e=z0(Ha(n)),t=1n;for(let i=e,s=(Cs+1n)/4n;s>0n;s>>=1n)s&1n&&(t=t*i%Cs),i=i*i%Cs;if(pt(t*t)!==e)throw new Error("sqrt invalid");return new Ps(n,$u(t)?t:pt(-t),1n)},Ps=class n{static BASE;static ZERO;X;Y;Z;constructor(e,t,i){this.X=P0(e),this.Y=Ha(t),this.Z=P0(i),Nf(this)}static CURVE(){return yT}static fromAffine(e){let{x:t,y:i}=e;return t===0n&&i===0n?mo:new n(t,i,1n)}static fromBytes(e){$n(e);let t=e.length,i=e[0],s=Xu(e,1,33);try{if(t===33&&(i===2||i===3)){let r=H0(s);return i===3?r.negate():r}if(t===65&&i===4)return new n(s,Xu(e,33,65),1n).assertValidity()}catch{throw new Error(Df)}throw new Error(Df)}static fromHex(e){return n.fromBytes(k0(e))}get x(){return this.toAffine().x}get y(){return this.toAffine().y}equals(e){let{X:t,Y:i,Z:s}=this,{X:r,Y:o,Z:a}=If(e);return pt(t*a)===pt(r*s)&&pt(i*a)===pt(o*s)}is0(){return this.Z===0n}negate(){return new n(this.X,pt(-this.Y),this.Z)}double(){return this.add(this)}add(e){let{X:t,Y:i,Z:s}=this,{X:r,Y:o,Z:a}=If(e),l=0n,c=7n,u=0n,d=0n,h=0n,p=pt(c*3n),y=pt(t*r),g=pt(i*o),m=pt(s*a),f=pt(t+i),_=pt(r+o);f=pt(f*_),_=pt(y+g),f=pt(f-_),_=pt(t+s);let T=pt(r+a);return _=pt(_*T),T=pt(y+m),_=pt(_-T),T=pt(i+s),u=pt(o+a),T=pt(T*u),u=pt(g+m),T=pt(T-u),h=pt(l*_),u=pt(p*m),h=pt(u+h),u=pt(g-h),h=pt(g+h),d=pt(u*h),g=pt(y+y),g=pt(g+y),m=pt(l*m),_=pt(p*_),g=pt(g+m),m=pt(y-m),m=pt(l*m),_=pt(_+m),y=pt(g*_),d=pt(d+y),y=pt(T*_),u=pt(f*u),u=pt(u-y),y=pt(f*g),h=pt(T*h),h=pt(h+y),new n(u,d,h)}subtract(e){return this.add(If(e).negate())}multiply(e,t=!0){if(E0(t,"safe"),!t&&e===0n)return mo;if(V0(e),e===1n)return this;if(this.equals(yo))return LT(e).p;let i=mo,s=mo,r=this;for(let o=0;t?o<256:e>0n;o++)e&1n?i=i.add(r):t&&(s=s.add(r)),r=r.double(),e>>=1n;return i}multiplyUnsafe(e){return this.multiply(e,!1)}toAffine(){let{X:e,Y:t,Z:i}=this;if(i===0n)return{x:0n,y:0n};if(i===1n)return{x:e,y:t};let s=bT(i,Cs);if(pt(i*s)!==1n)throw new Error("inverse invalid");return{x:pt(e*s),y:pt(t*s)}}assertValidity(){if(this.is0())throw new RangeError("bad point: ZERO");let{x:e,y:t}=this.toAffine();if(Ha(e),Ha(t),pt(t*t)!==z0(e))throw new RangeError(Df);return this}toBytes(e=!0){E0(e,"isCompressed");let{x:t,y:i}=this.assertValidity().toAffine(),s=us(t);return e?go(ST(i),s):go(Uint8Array.of(4),s,us(i))}toHex(e){return B0(this.toBytes(e))}},yo=new Ps(U0,F0,1n),mo=new Ps(0n,1n,0n);Ps.BASE=yo;Ps.ZERO=mo;var MT=(n,e,t)=>yo.multiply(e,!1).add(n.multiply(t,!1)).assertValidity(),fr=n=>_T("0x"+(B0(n)||"0")),Xu=(n,e,t)=>fr(n.subarray(e,t)),us=n=>k0(N0(Wa(n,0n,2n**256n),vi*2)),wT=n=>{let e=fr($n(n,vi,"secret key"));return Wa(e,1n,Ga,"invalid secret key: outside of range")};var I0="SHA-256",TT={hmacSha256Async:async(n,e)=>{$n(n,void 0,"key");let t=A0(),i=Lf(e,"message");try{let s={name:"HMAC",hash:I0,length:n.length*8},r=await t.importKey("raw",n,s,!1,["sign"]);return new Uint8Array(await t.sign("HMAC",r,i))}finally{i.fill(0)}},hmacSha256:void 0,sha256Async:async n=>new Uint8Array(await A0().digest(I0,$n(n,void 0,"message"))),sha256:void 0};var ET=n=>{if(n=n===void 0?Bf(48):n,$n(n),n.length<48||n.length>1024)throw new RangeError("expected 48-1024b");let e=pt(fr(n),Ga-1n);return us(e+1n)},AT=n=>e=>{let t=ET(e);return{secretKey:t,publicKey:n(t)}};var G0=n=>Uint8Array.from("BIP0340/"+n,e=>e.charCodeAt(0)),Uf=(n,...e)=>{let t=R0("sha256",G0(n));return R0("sha256",go(t,t,...e))},Ff=(n,...e)=>C0("sha256Async",G0(n)).then(t=>C0("sha256Async",go(t,t,...e))),kf=n=>{let e=wT(n),t=yo.multiply(e),{x:i,y:s}=t.assertValidity().toAffine(),r=$u(s)?e:Yu(-e),o=us(i);return{d:r,px:o}},Of=n=>Yu(fr(n)),W0=(...n)=>Of(Uf("challenge",...n)),q0=async(...n)=>Of(await Ff("challenge",...n)),X0=n=>kf(n).px,RT=AT(X0),Y0=(n,e,t)=>{let i=Lf(n,"message"),{px:s,d:r}=kf(e);return{m:i,px:s,d:r,a:Lf(t,"auxRand",vi)}},$0=n=>{let e=Of(n);if(e===0n)throw new Error("sign failed: k is zero");let{px:t,d:i}=kf(us(e));return{rx:t,k:i}},K0=(n,e,t,i)=>go(e,us(Yu(n+t*i))),J0="invalid signature produced",CT=(n,e,t=Bf(vi))=>{let{m:i,px:s,d:r,a:o}=Y0(n,e,t),a=us(r^fr(Uf("aux",o))),{rx:l,k:c}=$0(Uf("nonce",a,s,i)),u=K0(c,l,W0(l,s,i),r);if(!j0(u,i,s))throw new Error(J0);return u},PT=async(n,e,t=Bf(vi))=>{let{m:i,px:s,d:r,a:o}=Y0(n,e,t),a=us(r^fr(await Ff("aux",o))),{rx:l,k:c}=$0(await Ff("nonce",a,s,i)),u=K0(c,l,await q0(l,s,i),r);if(!await Q0(u,i,s))throw new Error(J0);return u},IT=(n,e)=>n instanceof Promise?n.then(e):e(n),Z0=(n,e,t,i)=>{let s=$n(n,64,"signature"),r=$n(e,void 0,"message"),o=$n(t,vi,"publicKey"),a,l,c,u;try{let d=fr(o);a=H0(d),l=Ha(Xu(s,0,vi)),c=V0(Xu(s,vi,64)),u=go(us(l),o,r)}catch{return!1}return IT(i(u),d=>{try{let{x:h,y:p}=MT(a,c,Yu(-d)).toAffine();return!(!$u(p)||h!==l)}catch{return!1}})},j0=(n,e,t)=>Z0(n,e,t,W0),Q0=async(n,e,t)=>Z0(n,e,t,q0),zf=Nf({keygen:RT,getPublicKey:X0,sign:CT,verify:j0,signAsync:PT,verifyAsync:Q0}),DT=()=>{let n=[],e=yo,t=e;for(let i=0;i<33;i++){t=e,n.push(t);for(let s=1;s<128;s++)t=t.add(e),n.push(t);e=t.double()}return n},D0,L0=(n,e)=>{let t=e.negate();return n?t:e},LT=n=>{let e=D0||(D0=DT()),t=mo,i=yo;for(let s=0;s<33;s++){let r=Number(n&255n);n>>=8n,r>128&&(r-=256,n+=1n);let o=s*128,a=o+Math.abs(r)-1,l=s%2!==0,c=r<0;r===0?i=i.add(L0(l,e[o])):t=t.add(L0(c,e[a]))}if(n!==0n)throw new Error("invalid wnaf");return{p:t,f:i}};var UT="EVENT",FT=60,ev=Uint8Array.prototype.toHex,Vf=typeof ev=="function"?n=>ev.call(n):n=>Array.from(n,e=>e.toString(16).padStart(2,"0")).join(""),tv=()=>Math.floor(Date.now()/1e3),nv=()=>Math.max(0,tv()-FT),Hf=()=>{let{secretKey:n,publicKey:e}=zf.keygen();return{secretKey:n,pubkey:Vf(e)}},Gf=n=>{let e=2166136261;for(let t=0;t<n.length;t++)e=Math.imul(e^n.charCodeAt(t),16777619);return(e>>>0)%1e4+2e4},iv=async(n,e,t)=>{let i={kind:Gf(n),tags:[["x",n]],created_at:tv(),content:e,pubkey:t.pubkey},s=new Uint8Array(await crypto.subtle.digest("SHA-256",Gt(Pt([0,i.pubkey,i.created_at,i.kind,i.tags,i.content]))));return Pt([UT,{...i,id:Vf(s),sig:Vf(await zf.signAsync(s,t.secretKey))}])};var NT=n=>{throw Ve(`unreachable: ${String(n)}`)},vo=n=>(n!==null&&clearTimeout(n),null),Ku=of(n=>n.socket,n=>{$f(n),n.close?.()}),BT=5,sv=250,xo=6e4,rv=9e5,qf=5333,qa=new Map,_o=new WeakMap,Xf=rf(),kn=new WeakMap,ov=(n,e)=>`${n}\0${e}`,kT=n=>{let e=qa.get(n);return e?e.signer??=Hf():Hf()},Xa=n=>{let e=_o.get(n);if(!e)return{phase:"healthy"};if(e.phase==="cooldown"&&Date.now()>=e.untilMs){let t={phase:"probation",lastDelayMs:e.delayMs};return _o.set(n,t),t}return e},OT=n=>{let e=Xa(n);switch(e.phase){case"retired":return rv;case"healthy":{let t=xo;return _o.set(n,{phase:"cooldown",delayMs:t,untilMs:Date.now()+t}),t}case"cooldown":case"probation":{let t=e.phase==="cooldown"?e.delayMs:e.lastDelayMs,i=Math.min(Math.max(xo,t*2),rv);return _o.set(n,{phase:"cooldown",delayMs:i,untilMs:Date.now()+i}),i}default:return NT(e)}},zT=n=>{Xa(n).phase==="probation"&&_o.set(n,{phase:"healthy"})},cv=n=>{let e=Xa(n);return e.phase==="cooldown"?Math.max(0,e.untilMs-Date.now()):0},Wf=n=>({nextAnnounceMs:n}),VT={stopAnnouncing:!0},HT=n=>Xa(n).phase==="retired"?!1:(_o.set(n,{phase:"retired"}),Ku.evict(n),$f(n),n.close?.(),!0),Yf=n=>{n.flushWaiters.forEach(e=>e()),n.flushWaiters.clear()},$f=n=>{let e=kn.get(n);e&&(e.flushTimer=vo(e.flushTimer),e.retryTimer=vo(e.retryTimer),e.sync={phase:"unsynced"},Yf(e),kn.delete(n))},GT=(n,e,t)=>{let i=kn.get(n);i||(i={subIds:[],topics:new Map,flushTimer:null,flushWaiters:new Set,sync:{phase:"unsynced"},retryTimer:null,retryMs:qf},kn.set(n,i));let s=i.topics.get(e),r=!s;s||(s=new Set,i.topics.set(e,s)),s.add(t),(r||i.sync.phase==="unsynced")&&lv(n,i)},WT=(n,e,t)=>{let i=kn.get(n);if(!i)return!1;let s=i.topics.get(e);return!s||!s.delete(t)?!1:s.size>0?!0:(i.topics.delete(e),delete Xf.forRelay(n)[e],i.topics.size===0?(i.subIds.forEach(r=>n.send(Pt(["CLOSE",r]))),$f(n),!0):(lv(n,i),!0))},lv=(n,e)=>{e.flushTimer===null&&(e.flushTimer=setTimeout(()=>{e.flushTimer=null;try{uv(n)}finally{Yf(e)}},0))},qT=n=>{let e=kn.get(n);return!e||e.flushTimer===null?Promise.resolve():new Promise(t=>{e.flushWaiters.add(t)})},uv=n=>{let e=kn.get(n);if(!e||e.topics.size===0)return;e.flushTimer=vo(e.flushTimer),e.retryTimer=vo(e.retryTimer);let t=[...e.topics.keys()],i=[],s=nv();for(let a=0;a<t.length;a+=sv)i.push(t.slice(a,a+sv));for(;e.subIds.length>i.length;){let a=e.subIds.pop();a&&n.send(Pt(["CLOSE",a]))}let r=new Set,o=Date.now();i.forEach((a,l)=>{let c=e.subIds[l]??=Ts(64);r.add(c),n.send(Pt(["REQ",c,{kinds:[...new Set(a.map(Gf))],since:s,"#x":a}]))}),e.sync={phase:"awaiting-eose",pendingSubIds:r,requestedAt:o},Yf(e)},hv=n=>{let e=kn.get(n);if(e&&e.topics.size>0&&!n.isClosed){if(cv(n)>0){pv(n,!0);return}uv(n),dv(n)}},dv=n=>{Object.entries(Xf.forRelay(n)).forEach(([e,{payload:t,getSigner:i}])=>{fv(n,e,t,!0,i)})},av=(n,e)=>{let t=Xa(n);if(t.phase==="retired"||n.isClosed)return e?VT:void 0;let i=t.phase==="cooldown"?Math.max(0,t.untilMs-Date.now()):0;return i>0||n.socket?.readyState!==1?e?Wf(Math.max(xo,i)):void 0:null},fv=async(n,e,t,i,s)=>{let r=av(n,i);if(r!==null)return r;let o=await iv(e,i?Pt({...Ln(t),nonce:Ts(8)}):t,s()),a=av(n,i);return a!==null?a:i&&!kn.get(n)?.topics.has(e)?Wf(xo):(n.send(o),i?Wf(xo):void 0)},pv=(n,e)=>{let t=kn.get(n);if(!t||t.topics.size===0||n.isClosed||t.retryTimer!==null&&!e)return;let i=e?cv(n):t.retryMs;t.retryMs=Math.min(t.retryMs*2,xo),t.sync.phase==="synced"&&(t.sync={phase:"unsynced"}),t.retryTimer=vo(t.retryTimer),t.retryTimer=setTimeout(()=>{t.retryTimer=null,hv(n)},Math.max(i,qf)),Ft(t.retryTimer)},mv=Pf({init:n=>nf(n,XT,BT,!0).map(e=>{let t=Ku.register(e,()=>{let i=sf(e,s=>{let r=Ln(s);if(!Array.isArray(r))return;let[o,a,l,c]=r;if(o!=="EVENT"){if(o==="CLOSED"&&!kn.get(i)?.subIds.includes(a))return;let u=`${ei}: relay failure from ${i.url} - `,d=o==="CLOSED"&&typeof l=="string"?l:c,h=o==="OK"&&l===!1,p=(h||o==="CLOSED")&&d?.startsWith("rate-limited:"),y=h&&d?.startsWith("duplicate:"),g=d&&/^(blocked|restricted|auth-required|pow):/.test(d);if(o==="OK"&&l===!0&&zT(i),(h||o==="CLOSED")&&g&&!HT(i))return;if(p)OT(i);else if(o==="EOSE"){let m=kn.get(i);if(m&&m.sync.phase==="awaiting-eose"&&m.sync.pendingSubIds.delete(a)&&m.sync.pendingSubIds.size===0){let{requestedAt:f}=m.sync;m.retryTimer=vo(m.retryTimer),m.retryMs=qf,m.sync={phase:"synced"},Date.now()-f>=1e3&&dv(i)}}o==="CLOSED"&&!g&&pv(i,!!p),!y&&n.relayConfig?.warnOnRelayFailure!==!1&&(o==="NOTICE"?console.warn(u+a):(h||o==="CLOSED")&&console.warn(u+d));return}if(l&&typeof l=="object"&&"content"in l){let u=kn.get(i);if(u?.subIds.includes(a)&&l.tags){let d=l.tags.find(h=>Array.isArray(h)&&h[0]==="x");if(d?.[1]){let h=d[1];u.topics.get(h)?.forEach(p=>{p(h,l.content)})}}}},()=>hv(i));return i});return Ku.lease(t,t.ready)}),subscribeTopic:(n,e,t,i)=>{let s=ov(i.rootTopic,i.selfTopic),r=qa.get(s);r?r.refs+=1:qa.set(s,{refs:1,signer:null});let o=!1,a=(c,u)=>void t(c,u);GT(n,e,a);let l=()=>{if(o)return;o=!0;let c=qa.get(s);c&&(c.refs<=1?qa.delete(s):c.refs-=1),WT(n,e,a)};return i.kind==="root"?qT(n).then(()=>l):l},publishTopic:(n,e,t,{kind:i,rootTopic:s,selfTopic:r})=>{let o=typeof t=="string"?t:Pt(t),a=ov(s,r),l=()=>kT(a);return i==="announce"&&kn.get(n)?.topics.has(e)&&(Xf.forRelay(n)[e]={payload:o,getSigner:l}),fv(n,e,o,i==="announce",l)}}),gv=()=>Ku.getSockets(),XT=["wss://bucket.coracle.social","wss://fanfares.nostr1.com","wss://no.str.cr","wss://nostr-01.yakihonne.com","wss://nostr-pub.wellorder.net","wss://nostr.azzamo.net","wss://nostr.chaima.info","wss://nostr.data.haus","wss://nostr.hifish.org","wss://nostr.liberty.fans","wss://nostr.overmind.lol","wss://nostr.sathoarder.com","wss://nostrelay.circum.space","wss://relay.angor.io","wss://relay.ditto.pub","wss://relay.dwadziesciajeden.pl","wss://relay.fundstr.me","wss://relay.guggero.org","wss://relay.masize.com","wss://relay.minibolt.info","wss://relay.mostro.network","wss://relay.nostr.com","wss://relay.nostr.net","wss://relay.nostrhub.fr","wss://relay.notoshi.win","wss://relay.primal.net","wss://relay.snort.social","wss://relay.wavlake.com","wss://soloco.nl","wss://yabu.me"];var yv="ABCDEFGHJKLMNPQRSTUVWXYZ23456789",YT="arc-meridian-v1-",vv=()=>Array.from(crypto.getRandomValues(new Uint8Array(12)),n=>yv[n%32]).join(""),Kf=n=>n.match(/.{1,4}/g).join("-");function Jf(n){let e=n.split("#room=").at(-1).replace(/[\s-]/g,"").toUpperCase();return e.length===12&&[...e].every(t=>yv.includes(t))?e:""}function $T(n){let e={};for(let i of["h","walk","j","d","u","q"])e[i]=n?.[i]===!0;for(let i of["x","z"])e[i]=Number.isFinite(n?.[i])?Kn(n[i],-1,1):0;let t=Math.max(1,Math.hypot(e.x,e.z));return e.x/=t,e.z/=t,e}var Ju=class{constructor(e,t,i){this.host=e,this.code=t,this.cb=i;let s=this.session=mv({appId:"ancient-arc-play-2026-v1",identity:"none",password:t,maxUsers:2,maxReceiveBytes:16384,relayConfig:{urls:["wss://bucket.coracle.social","wss://nostr.hifish.org","wss://nostr.sathoarder.com","wss://relay.primal.net"]}},YT+t),r=this.wire=s.makeAction("pair"),o=a=>r.send(a).catch(()=>{});e?queueMicrotask(()=>{this.dead||this.cb.ready()}):this.timeout=setTimeout(()=>this.fail("No host responded. Check the code or try another network."),36e3),s.onPeerJoin(({peerId:a})=>{!e&&!this.online&&o({type:"join",version:1})}),s.onPeerLeave(({peerId:a})=>{a===this.partner&&this.fail("Partner left the room. The host keeps the last checkpoint.")}),s.onError(a=>{!this.online&&a.code==="relay-failed"&&!this.retry&&(this.cb.status("Reconnecting to matchmaking\u2026"),this.retry=setTimeout(()=>{this.retry=null,!(this.online||this.dead)&&(Object.values(gv()).some(l=>l.readyState===1)?e?this.cb.ready():this.cb.status("Connecting to the host\u2026"):this.fail("Matchmaking is unreachable. Check your network and try again."))},14e3))}),r.onMessage((a,{peerId:l})=>{if(!(this.dead||!a||typeof a!="object"||this.partner&&this.partner!==l)){if(!this.online){if(e?a.type!=="join"||a.version!==1:a.type!=="welcome")return;clearTimeout(this.timeout),clearTimeout(this.retry),this.partner=l,this.online=!0,this.last=performance.now(),e&&o({type:"welcome"}),this.cb.start(),this.timer=setInterval(()=>{performance.now()-this.last>24e3?this.fail("Partner disconnected. The host keeps the last checkpoint."):this.send({type:"alive"})},3e3);return}if(this.last=performance.now(),this.host&&a.type==="input"){let c=this.input||{},u=$T(a.i);for(let d of["j","d","u","q"])u[d]=u[d]||c[d]||!1;this.input=u,this.inputTime=this.last}!this.host&&a.type==="world"&&Number.isInteger(a.s?.n)&&a.s.n>=0&&a.s.n<=36&&a.s.ps?.length===2&&this.cb.state(a.s)}})}send(e){return this.online?(this.wire.send(e,{target:this.partner}).catch(()=>{}),!0):!1}read(){if(!this.input||performance.now()-this.inputTime>450)return{x:0,z:0};let e=this.input;return this.input={...e,j:!1,u:!1,d:!1,q:!1},e}fail(e){this.dead||(this.close(),this.cb.fail(e))}close(){this.dead=!0,this.online=!1,clearTimeout(this.timeout),clearTimeout(this.retry),clearInterval(this.timer),this.session.leave().catch(()=>{})}};var Qf="meridian-browser-v1",Mo=!pg(),kt="menu",Pi=!Mo,Di,Xt,wo,xv=0,ju=0,Ya=0,So="",jf="",eh=0,bo=Xe("modal"),Ds=Xe("settings"),Qu=()=>kt!=="menu"&&!bo.open&&!Ds.open,_v;try{Mo&&(_v=localStorage)}catch{}var th=xg(_v),Li=mg(()=>kt,Qu,Tv,th),KT=bg({keys:th,pc:Mo,clear:Li.clear,jump:jT,resume:wv}),ri=null,JT=()=>({x:0,z:0}),Ii=!1,Zf="",Zu="";function bv(){if(!(!Qu()||!Xt.s.b||Xt.d.kind!==4)&&(Ii=!Ii,Ii))for(let n=0;n<2;n++)is(n),Nn[n].top=!0}Xe("hint").onclick=bv;window.addEventListener("keydown",n=>{!n.repeat&&n.code==="KeyH"&&bv()});function Sv(){try{let n=JSON.parse(localStorage.getItem(Qf));if(Number.isInteger(n?.slot)&&n.slot>=0&&n.slot<=72&&Number.isFinite(n.elapsed))return n}catch{}return{slot:0,elapsed:0}}function ZT(n){if(!(ri||kt!=="local"&&kt!=="host"))try{localStorage.setItem(Qf,JSON.stringify({slot:n.n*2+Number(n.cross),elapsed:n.elapsed}))}catch{}}function nh(){document.body.classList.toggle("touch",Pi),document.body.classList.toggle("split",kt==="local"),Xe("touchBtn").setAttribute("aria-pressed",Pi),document.querySelectorAll("svg").forEach(n=>n.setAttribute("viewBox","0 0 24 24"))}nh();Xe("touchBtn").onclick=()=>{Li.clear(),document.exitPointerLock?.(),Pi=!Pi,nh()};Xe("full").onclick=async()=>{let n=document.documentElement;try{if(document.fullscreenElement||document.webkitFullscreenElement)await(document.exitFullscreen||document.webkitExitFullscreen).call(document);else if(n.requestFullscreen||n.webkitRequestFullscreen)await(n.requestFullscreen||n.webkitRequestFullscreen).call(n);else throw Error("No fullscreen API")}catch{$a("Fullscreen","<p>This browser controls fullscreen. On iPhone, use Share \u2192 Add to Home Screen and launch the game from its icon. On desktop, try F11.</p>")}};function $a(n,e,t=[]){Ds.open&&Ds.close(),Li.clear(),document.exitPointerLock?.(),Xe("body").innerHTML="<h2>"+n+"</h2>"+e;for(let[i,s]of t){let r=document.createElement("button");r.textContent=i,r.onclick=()=>{bo.close(),s()},Xe("body").append(r)}bo.open||bo.showModal()}Xe("close").onclick=()=>bo.close();bo.onclose=()=>{Li.clear(),ju=performance.now()};Ds.addEventListener("close",()=>{ju=performance.now()});Xe("helpBtn").onclick=()=>$a("How to play",Sg(th,Mo));function Mv(){Xt&&KT(Xt,kt==="local",!!ri)}Xe("settingsBtn").onclick=Mv;Xe("settingsBtn").hidden=!Mo;function jT(n){kt!=="local"||!Number.isInteger(n)||!Xt.data.courts[n]?.board.nodes.length||(ri??={state:Xt.s,views:Nn.map(e=>({...e})),guiding:Ii,old:So},Xt.enter(n,!1,0),Xe("hud").classList.add("testing"),So="",Li.clear(),wo.invalidate())}function wv(){kt!=="local"||!ri||(Xt.s=ri.state,ri.views.forEach((n,e)=>Object.assign(Nn[e],n)),So=ri.old,Ii=ri.guiding,Zu="",ri=null,Xe("hud").classList.remove("testing"),Li.clear(),wo.invalidate())}Xe("menuBtn").onclick=Tv;function Tv(){if(kt==="menu")return;let n=[];(Mo||kt==="local")&&n.push(["Settings",Mv]),ri&&n.push(["End test and resume climb",wv]),kt!=="join"&&Xt.s.b&&n.push(["Reset this puzzle",()=>Xt.reset()]),kt==="host"&&n.push(["Copy invite link",Av]),n.push([kt==="local"?"Return to lobby":"Leave room",Ka]);let e=ri?"Testing is paused. Your saved climb is unchanged.":(kt==="local"?"Local split-screen is paused.":"Your partner can keep playing while this menu is open.")+" Progress saves after each puzzle and crossing.";$a("The Meridian","<p>"+e+"</p>",n)}function Ka(){ri=null,Xe("hud").classList.remove("testing"),Ds.open&&Ds.close(),kt="menu",Li.clear(),document.exitPointerLock?.(),Di?.close(),Di=null,location.hash&&history.replaceState(null,"",location.pathname+location.search),Xe("hud").hidden=Xe("menuBtn").hidden=Xe("room").hidden=!0,Xe("home").hidden=Xe("shade").hidden=Xe("lobby").hidden=Xe("helpBtn").hidden=!1;let n=Sv();Xe("new").hidden=!n.slot,Xe("resume").textContent=n.slot?"Continue  \xB7  "+(n.slot===72?"Sun Gate":"Court "+(Math.floor(n.slot/2)+1)+" of 36"):"Two players  \xB7  36 trials  \xB7  One Sun Gate",Xt?.enter(0,!1,0),nh(),wo?.invalidate()}Xe("new").onclick=()=>$a("Restart the climb?","<p>This clears your saved checkpoint on this browser.</p>",[["Clear checkpoint",()=>{try{localStorage.removeItem(Qf)}catch{}Ka()}]]);function Ev(n){Ds.open&&Ds.close();let e=Sv();kt=n,So="",jf="",Ya=0,eh=performance.now(),n!=="join"&&Xt.enter(Math.floor(e.slot/2),e.slot%2===1,e.elapsed),Xe("hud").hidden=Xe("menuBtn").hidden=!1,Xe("lobby").hidden=Xe("shade").hidden=!0,Zl.forEach((t,i)=>{t.hidden=kt!=="local"&&i!==(kt==="host"?0:1),is(i)}),nh(),Li.clear(),wo.invalidate()}Xe("local").onclick=()=>Ev("local");function Is(n){Xe("status").textContent=n}function ep(n,e=""){Xe("home").hidden=!0,Xe("room").hidden=!1,Xe("roomTitle").textContent=n?"Your room":"Join a room",Xe("code").readOnly=n,Xe("code").value=e?Kf(e):"",Xe("connect").textContent=n?"Copy invite link":"Join game",Xe("connect").disabled=n,Is(n?"Opening a room\u2026":"Enter a code or paste an invite link. The host plays red and you play blue."),!n&&!e&&Xe("code").focus()}async function Av(){let n=location.origin+location.pathname+"#room="+Di.code;try{await navigator.clipboard.writeText(n),Is("Link copied. Keep this tab open while your partner joins.")}catch{Xe("code").select(),Is("Share the selected code with your partner.")}}function Rv(n,e){Xe("connect").disabled=!0,Is(n?"Opening a room\u2026":"Connecting to the host\u2026");let t=i=>{if(Di?.close(),kt!=="menu"){Ka(),$a("Room closed","<p>"+i+"</p>");return}n&&(Xe("connect").textContent="Try again"),Is(i),Xe("connect").disabled=!1};try{Di=new Ju(n,e,{status:Is,ready(){Xe("connect").disabled=!1,Is("Waiting for your partner. Share the link or code and leave this tab open.")},start(){Ev(n?"host":"join")},state(i){eh=performance.now();let s=Xt.s;if(s.n===i.n&&s.cross===i.cross){let r=s.ps[1],o=i.ps[1];Math.hypot(r.x-o.x,r.z-o.z)<2.6&&!o.back&&(o.x+=(r.x-o.x)*.52,o.z+=(r.z-o.z)*.52)}Xt.s=i},fail:t})}catch{t("This browser could not open WebRTC. Try a recent Chrome, Firefox, Edge or Safari browser.")}}Xe("host").onclick=()=>{let n=vv();ep(!0,n),Rv(!0,n)};Xe("join").onclick=()=>ep(!1);Xe("back").onclick=Ka;Xe("room").onsubmit=n=>{if(n.preventDefault(),Xe("code").readOnly){Di&&!Di.dead?Av():Xe("host").click();return}let e=Jf(Xe("code").value.trim());if(!e){Is("Enter a 12-character room code or an invite link.");return}Xe("code").value=Kf(e),Rv(!1,e)};var QT=n=>n.n===36?"Sun Gate":String(n.n+1).padStart(2,"0")+" / 36   \xB7   "+(n.cross?"Crossing":Xt.d.title);function eE(){let{s:n,d:e}=Xt,t=n.n+"-"+n.cross;if(t!==So&&(n.finish||(is(0),is(1),So=t),Ii=!1,Zu=""),Xe("hint").hidden=!n.b||e.kind!==4,Xt.highlight=-1,!Xe("hint").hidden){let i=n.b.v.join("");if(i!==Zu){let r=op(n.b.v,e.cols)?.[0],o=e.rows-Math.floor(r/e.cols),a=r%e.cols+1;Zf={i:r,text:r===void 0?"Reset this puzzle from the menu":"Use the gold disc  \xB7  Row "+o+" from top, column "+a+" from left"},Zu=i}Ii&&(Xt.highlight=Zf.i),Xe("hint").textContent=Ii?"Hide hint":Pi?"Hint":"H  \xB7  Hint",Xe("hint").setAttribute("aria-pressed",Ii)}Xe("objective").querySelector("small").textContent=n.done?"Climb complete":QT(n),Xe("objective").querySelector("strong").textContent=kt==="join"&&performance.now()-eh>2700?"Waiting for host\u2026":Ii&&n.notice<=0?Zf.text:Xt.hint(),Xe("progress").style.width=100*(n.n+Number(n.cross))/36+"%",Xe("record").textContent=n.b?.log.join(`
`)||"",Zl.forEach((i,s)=>{if(i.hidden)return;let r=n.ps[s],o=n.b,a=c=>th.label(kt==="local"?s:0,c),l=r.back>0?"Back at checkpoint":r.arrived?"Waiting for partner":n.done?"Open the menu to return":n.n===36?"":n.cross?Pi?"":a("jump")+"  jump  \xB7  Hold to glide":e.kind===0?Pi?"":"P"+(s+1)+"  \xB7  "+(s?"Blue":"Red"):o&&Io(r,e,o)>=0?Pi?"":a("use")+"  use":"";!Pi&&o&&(l+=(l?"   /   ":"")+a("view")+"  view   \xB7   "+a("recall")+"  recall"),i.querySelector(".keys").textContent=l,i.querySelector(".view").hidden=!o,i.querySelector(".use").hidden=!o||!e.kind,i.querySelector(".view").textContent=Nn[s].top?"3D":"View"})}function tE(n,e){if(kt==="menu"||kt==="local"&&!Qu())return;let t=Qu()?Li.read(kt==="join"?1:0,n):JT();if(kt==="join"){let r=JSON.stringify(t);if((e>=Ya||jf!==r&&(t.j||t.d||t.u||t.q||!t.x&&!t.z))&&(Di.send({type:"input",i:t}),jf=r,Ya=e+33),Xt.s.done||e-eh>750)return}else var i=kt==="local"?Li.read(1,n):Di.read();let s=Math.ceil(n*80);for(let r=0;r<s;r++){kt==="join"?(Xt.s.time+=n/s,Xt.move(1,t,n/s)):Xt.tick(n/s,[t,i]);for(let o of[t,i])o&&(o.j=o.d=o.u=o.q=!1)}kt==="host"&&e>=Ya&&(Di.send({type:"world",s:Xt.s}),Ya=e+40)}function Cv(n){let e=Math.max(0,Math.min(.12,(n-ju)/1e3));ju=n,xv+=e,tE(e,n),kt!=="menu"&&eE(),wo.draw(e,xv,kt,Nn,Pi),requestAnimationFrame(Cv)}async function nE(){let n=Jf(location.hash),e=await cg();Xt=new Qa(e.data,0,0,ZT),wo=fg(Xe("world"),e,Xt),Ka(),Xe("load").hidden=!0,n&&ep(!1,n),requestAnimationFrame(Cv)}nE().catch(n=>{console.error(n),Xe("load").textContent="The hall could not open. Check your connection and enable WebGL 2, then reload."});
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
