var{abs:$t,hypot:Ks,sin:Mi,cos:eo,max:$i,min:ui,PI:I0}=Math,Js=(n,e,t)=>ui(t,$i(e,n)),Zn=I0/180,bf=()=>({x:0,z:0}),Sf=(n,e)=>({x:n?2:-2,y:0,z:e,vy:0,dir:0,g:!0,speed:0,grace:.1,dash:0,cd:0,step:-1,glide:!1,slide:!1,arrived:!1,vent:-1}),Mf=n=>n.x+7*n.y,bu=(n,e)=>n.some(t=>Mf(t)===Mf(e)),wf=(n,e,t)=>$t(n%t-e%t)+$t(Math.floor(n/t)-Math.floor(e/t));function Tf(n){return{v:n.value.slice(0,n.nodes.length),boxes:n.blocks.map(e=>({...e})),towers:[Array.from({length:n.count},(e,t)=>n.count-t),[],[]],last:-1,prev:-1,hold:0,progress:0,lock:n.kind===1?.9+n.count*.87:0,log:[],rev:0}}var Su=n=>{let e=n.b.progress,t=[[0,2,3,1,5][e],[2,3,5,4,0][e]];return n.n>=12&&n.n<24?t.reverse():t},Mu=(n,e)=>{let t=0;for(;t<e.nodes.length-1&&n.v[t]===e.goal[t];)t++;return t},to=(n,e)=>n.b.last===e?0:((n.time*(e===0?72:-61)*(1+.16*Math.floor(n.n/12))+e*80+n.b.progress*37)%360+360)%360,no=(n,e)=>ui(to(n,e),360-to(n,e))<37-Math.floor(n.n/12)*5,Ra=(n,e)=>{let t=e.count-n.lock/.87;return t>=0&&t<e.count&&t%1<.79?e.goal[Math.floor(t)]:-1},Ea=(n,e,t)=>e.v.slice(t*n.cols,(t+1)*n.cols).reduce((i,s,r)=>i+s*n.goal[t*n.cols+r],0),io=n=>({x:(n.x-3)*1.83,z:(n.y-3)*1.83});function wu(n,e,t){return e.kind===5?io(n.boxes[t]):e.nodes[t]}function Tu(n,e,t){let i=e.kind===5?2.08:e.kind===6?2.15:1.64,s=-1;if(!n.g)return s;for(let r=0;r<e.nodes.length;r++){let o=wu(t,e,r),a=Ks(n.x-o.x,n.z-o.z);a<i&&(i=a,s=r)}return s}var Aa=class{constructor(e,t=0,i=0,s=()=>{}){this.data=e,this.save=s;for(let[r,o]of e.courts.entries()){if(r===36)break;o.traps=[],e.parts.forEach((a,l)=>{if(a.parent!==o.root||!/^(Flail|Sweeper|Teeth |Tripwire)/.test(a.name))return;let c=a.name==="Teeth 3"?o.traps.length:Math.round((a.p.z-11.5)/5);o.traps.push({id:l,i:c,name:a.name,...a.p})})}this.enter(Math.floor(t/2),t%2===1,i)}enter(e,t=!1,i=this.s?.elapsed||0){let s=this.data.courts[e];this.s={n:e,cross:t,time:0,elapsed:i,gate:0,done:!1,drop:[],b:e===36||t?null:Tf(s.board),ps:[0,1].map(r=>Sf(r,t?6:-5.35)),message:"",notice:0},t&&this.s.ps.forEach((r,o)=>r.x=o?1.12:-1.12),this.save(this.s)}get c(){return this.data.courts[this.s.n]}get d(){return this.c.board}say(e){this.s.message=e,this.s.notice=2}reset(){this.s.b&&(this.s.b=Tf(this.d),this.s.time=0,this.say("Puzzle reset"))}solve(){let e=this.s;e.cross=!0,e.time=0,e.b=null,e.notice=0,this.save(e)}use(e,t){let{s:i,d:s}=this,r=i.b;if(!r||r.lock>0||t<0||t>=s.nodes.length)return;let{v:o,towers:a,boxes:l}=r,{count:c,goal:u,cols:d}=s,h=o.length;switch(r.rev++,i.notice=0,s.kind){case 1:if(r.progress%2!==e)return this.say("Your partner plays next");if(t!==u[r.progress])return r.progress=0,r.lock=.9+c*.87,this.say("Watch again");++r.progress===c&&this.solve();break;case 2:t<h-1&&(o[t]=(o[t]+1)%4),Mu(r,s)===h-1&&this.solve();break;case 3:if(e!==Math.floor(t/d))return this.say("Use the weights on your own row");o[t]^=1,Ea(s,r,0)===s.red&&Ea(s,r,1)===s.blue&&this.solve();break;case 4:for(let p=0;p<h;p++)wf(t,p,d)<=1&&(o[p]^=1);o.every(p=>!p)&&this.solve();break;case 5:{let p=io(l[t]),g=p.x-i.ps[e].x,x=p.z-i.ps[e].z;if(Ks(g,x)<.3)return this.say("Stand beside the crate");let m={...l[t]};if($t(g)>$t(x)?m.x+=Math.sign(g):m.y+=Math.sign(x),ui(m.x,m.y)<0||$i(m.x,m.y)>6||bu(l,m)||bu(s.walls,m))return this.say("Blocked. Push from another side");l[t]=m,l.every(f=>bu(s.docks,f))&&this.solve();break}case 6:if(e!==t||t===r.last)return;if(!no(i,t))return this.say("Time it with the green arc");if(r.last<0){r.last=t,r.hold=5.4-.46*Math.floor(i.n/12);return}r.last=-1,++r.progress===c&&this.solve();break;case 7:if(o[t]||t===r.last)return;r.last<0?r.last=t:u[t]===u[r.last]?(o[t]=o[r.last]=1,r.last=-1,o.every(Boolean)&&this.solve()):(r.prev=t,r.lock=1.17);break;case 8:o[t]=(o[t]+1)%4,o[(t+1)%h]=(o[(t+1)%h]+3)%4,o.every(p=>!p)&&this.solve();break;case 9:if(r.last===-1){a[t].length&&(r.last=t);return}if(a[t].at(-1)<a[r.last].at(-1))return this.say("Only smaller rings go on top");a[t].push(a[r.last].pop()),r.last=-1,a[2].length===c&&this.solve();break;case 10:if(t===r.last){o[t]=0,r.progress--,r.last=r.progress?o.indexOf(r.progress):-1;return}if(o[t]||(r.progress?wf(t,r.last,4)!==1:t!==u[0]))return this.say("Choose an adjacent unlit tile");if(t===u[1]&&r.progress<h-1)return this.say("Leave the end tile for last");o[t]=++r.progress,r.last=t,r.progress===h&&this.solve();break;case 11:{if(t<c){o[t]=o[t]%4+1;return}let p=o.slice(0,c),g=p.filter((m,f)=>u[f]===m).length,x=0;for(let m=1;m<=4;m++)x+=ui(p.filter(f=>f===m).length,u.slice(0,c).filter(f=>f===m).length);r.log.unshift(p.join("")+"   "+g+" exact   "+(x-g)+" misplaced"),r.log.length=ui(5,r.log.length),g===c&&this.solve()}}}board(e,t){let{s:i,d:s}=this,r=i.b,o=i.ps.map(a=>Tu(a,s,r));if(r.lock>0&&(r.lock=$i(0,r.lock-e),r.lock||(r.last=r.prev=-1)),s.kind===0){let[a,l]=Su(i);r.hold=o[0]===a&&o[1]===l?r.hold+e:0,r.hold>=1.2&&(r.hold=0,r.rev++,++r.progress===s.count&&this.solve())}else s.kind===6&&r.last>=0&&(r.hold-=e)<=0&&(r.last=-1,this.say("Try the next revolution"));for(let a=0;a<2&&i.b;a++)t[a].u&&this.use(a,o[a])}get tier(){return Math.floor(this.s.n/12)}step(e,t=this.s.time){let i=this.c.steps[e],{x:s,y:r,z:o}=this.data.parts[i.id].p,a=this.tier,l={x:s,y:r,z:o};if(i.mode===2&&(l.x=Mi(t*1.23*(1+a*.15)+e*1.41)*(2.18+a*.68)),i.mode===3&&(l.y=4.5*(1+Js(-1.5*eo(t*.79),-1,1))),i.mode===1&&this.s.drop[e]!=null){let c=t-this.s.drop[e]-.93+a*.14;c<2.18&&(l.y-=c<0?.046*Mi(t*43):ui(8,14*c*c))}return l}trap(e){let t=this.s.time*(1+.15*this.tier),i=e.i;return e.name==="Flail"?{tilt:41*Zn*Mi((t+i*1.51)*1.85)}:e.name==="Sweeper"?{yaw:(t+i*1.6)*79*Zn}:e.name==="Tripwire"?{hidden:Mi((t+i*1.2)*2.44)<=-.23}:{dy:e.name==="Teeth 3"?0:(Js(3*Mi((t+i*1.52)*2),-1,1)-1)*.69}}struck(e){for(let t of this.c.traps){let{hidden:i,tilt:s,yaw:r=0,dy:o=0}=this.trap(t),a=e.x-t.x,l=e.y-t.y-o,c=e.z-t.z;if(!i){if(s!=null){if(Ks(a-Mi(s)*8.45,l+.86+eo(s)*8.45,c)<1.4)return!0}else if(t.name.startsWith("Teeth")){if($t(c)<.71&&$t(a)<(t.name==="Teeth 3"?1.55:2.29)&&l<.91&&l>-.52)return!0}else if($t(Mi(r)*a+eo(r)*c)<.31&&$t(eo(r)*a-Mi(r)*c)<3.91&&l<.15&&l>-1.6)return!0}}return!1}recall(e){let t=this.s,i=t.ps[e].arrived,s=t.ps[e]=Sf(e,i?44:t.cross?6.4:-5.35);!i&&t.cross&&(s.x=e?1.12:-1.12),i&&(s.y=this.c.rise,s.arrived=!0),s.back=.75}move(e,t,i){let{s,c:r}=this,o=s.ps[e],{x:a,z:l,j:c,h:u,q:d,d:h,walk:p}=t;if(d)return this.recall(e);if(o.back>0&&(o.back-=i),o.step>=0&&s.cross){let R=this.step(o.step),I=this.step(o.step,s.time-i);[2,3].includes(r.steps[o.step].mode)&&(o.x+=R.x-I.x,o.y+=R.y-I.y)}o.grace=o.g?.105:$i(0,o.grace-i),c&&(o.buf=.14),o.buf>0&&o.grace>0&&(o.vy=9,o.g=!1,o.buf=o.grace=0,o.step=-1),o.buf=$i(0,(o.buf||0)-i),o.cd=$i(0,o.cd-i),o.dash=$i(0,o.dash-i),Ks(a,l)>.08&&!o.dash&&(o.dir=Math.atan2(a,l)),h&&!o.cd&&(o.dash=.235,o.cd=.62),o.glide=!!(u&&!o.g&&o.vy<=0&&!o.dash),o.slide=s.cross&&o.step>=0&&r.steps[o.step].mode===5;let g=p?2.2:o.glide?8.5:7.55,x=a*g,m=l*g;o.slide&&(x=a*5,m=11.6),o.dash&&(x=Mi(o.dir)*20,m=eo(o.dir)*20),o.speed=Ks(x,m),o.x+=x*i,o.z+=m*i,s.n===36&&!s.done&&((s.gate<1||$t(o.x)>5.25)&&(o.z=ui(o.z,8.1)),o.z=ui(o.z,18));let f=o.y;o.vy=o.glide?-2.4:$i(-36,o.vy-(o.dash?7:25)*i),o.y+=o.vy*i;let M=-100,_=-1;function v(R,I=-1){o.vy<=0&&R>M&&f>=R-.21&&o.y<=R+(o.slide?.34:.025)&&(M=R,_=I)}if($t(o.x)<=9.12&&$t(o.z)<=9.12&&v(0),s.n===36&&$t(o.x)<=6&&o.z>9&&v(0),s.cross&&($t(o.x)<=9.1&&$t(o.z-48)<=9.1&&v(r.rise),r.steps.forEach((R,I)=>{let P=this.step(I),A=R.mode===5,y=s.n%12===3?30:17;$t(P.x-o.x)>R.w/2+.13||$t(P.z-o.z)>(A?y:R.d)/2+.12||v(A?P.y-(o.z-P.z)*(y===30?6:4)/y:P.y,I)})),o.g=M>-99,o.step=_,o.g&&(o.y=M,o.vy=0,o.glide=!1,_>=0)){let R=r.steps[_];R.mode===1&&(s.drop[_]==null||s.time-s.drop[_]>3.1-.14*this.tier)&&(s.drop[_]=s.time),R.mode===4&&_!==o.vent&&o.z>=this.step(_).z-.2&&(o.vent=_,o.vy=s.n%12===5?13.75:15.5,o.g=!1,o.step=-1,o.grace=o.buf=0)}o.z<7&&(o.vent=-1),s.cross?o.arrived?($t(o.z-48)>9.45||$t(o.x)>9.45||o.y<r.rise-3)&&this.recall(e):o.y<ui(0,r.rise)-4.2||$t(o.x)>10||o.z<-9.42||o.z>57.5||this.struck(o)?this.recall(e):o.g&&o.z>=39.1&&$t(o.x)<9&&$t(o.y-r.rise)<.21&&(o.arrived=!0):(o.y<-3.5||$t(o.x)>9.5||o.z<-9.45||o.z>9.45&&s.n!==36)&&this.recall(e)}tick(e,t=[bf(),bf()]){let i=this.s;if(!i.done){i.time+=e,i.elapsed+=e,i.notice-=e;for(let s=0;s<2;s++)this.move(s,t[s],e);i.n===36?((i.gate||i.ps.every((s,r)=>Ks(s.x-(r?3:-3),s.z-2,s.y)<1.56))&&(i.gate=ui(1,i.gate+e*.44)),i.gate===1&&i.ps.every(s=>s.z>10.4&&$t(s.x)<6&&s.y>-.2)&&(i.done=!0)):i.cross?i.ps.every(s=>s.arrived)&&this.enter(i.n+1):this.board(e,t)}}hint(){let{s:e,d:t}=this,i=e.b;if(e.done)return"Both travelers crossed in "+Math.floor(e.elapsed/60)+"m "+Math.floor(e.elapsed%60)+"s";if(e.notice>0)return e.message;if(e.n===36)return e.gate?"Walk through the Sun Gate together":"Stand on the two matching seals";if(e.cross)return this.c.hint;switch(t.kind){case 0:return"Hold both matching plates  \xB7  "+i.progress+"/"+t.count+"  \xB7  "+Math.round(i.hold/1.2*100)+"%";case 1:return i.lock>0?"Watch the sequence  \xB7  "+(Ra(i,t)+1||"\u2026"):"Repeat the flashes  \xB7  "+(i.progress%2?"Blue":"Red")+" next  \xB7  "+i.progress+"/"+t.count;case 2:return"Turn the prisms in order to reach the star";case 3:return"Balance your row  \xB7  Red "+Ea(t,i,0)+"/"+t.red+"   Blue "+Ea(t,i,1)+"/"+t.blue;case 4:return"Light all tiles. A press flips its four neighbors too";case 5:return"Push crates onto green rings from the opposite side";case 6:return"Stop both hands in green  \xB7  "+i.progress+"/"+t.count+(i.last>=0?"  \xB7  "+i.hold.toFixed(1)+" s":"");case 7:return"Reveal matching pairs of letters";case 8:return"Point every hand north. Adjacent gears turn backward";case 9:return i.last===-1?"Move the rings to the gold tower. Lift the top ring":"Choose a destination. Small rings go on top";case 10:return"Visit every tile once. Use the tip to undo";case 11:return"Find the code, then use TEST. Digits 1\u20134 can repeat"}}};var Qf=0,ah=1,ep=2;var ch=1,tp=2,pi=3,Di=0,Tn=1,kn=2,Bi=0,Ms=1,zo=2,lh=3,uh=4,np=5,ns=100,ip=101,sp=102,rp=103,op=104,ap=200,cp=201,lp=202,up=203,ja=204,Qa=205,hp=206,dp=207,fp=208,pp=209,mp=210,gp=211,yp=212,vp=213,_p=214,Mc=0,wc=1,Tc=2,ws=3,Ec=4,Ac=5,Rc=6,Cc=7,hh=0,xp=1,bp=2,Oi=0,Sp=1,Mp=2,wp=3,Tp=4,Ep=5,Ap=6,Rp=7,Qu="attached",Cp="detached",dh=300,Ps=301,Is=302,Pc=303,Ic=304,Vo=306,pr=1e3,ts=1001,ec=1002,Cn=1003,Pp=1004;var Ho=1005;var Bn=1006,Dc=1007;var as=1008,fh=1008,ii=1009,ph=1010,mh=1011,Mr=1012,Lc=1013,cs=1014,si=1015,wr=1016,Uc=1017,Fc=1018,Tr=1020,gh=35902,yh=35899,vh=1021,_h=1022,zn=1023,mr=1026,Er=1027,xh=1028,Nc=1029,bh=1030,Bc=1031;var Oc=1033,Go=33776,Wo=33777,Xo=33778,qo=33779,kc=35840,zc=35841,Vc=35842,Hc=35843,Gc=36196,Wc=37492,Xc=37496,qc=37808,Yc=37809,$c=37810,Kc=37811,Jc=37812,Zc=37813,jc=37814,Qc=37815,el=37816,tl=37817,nl=37818,il=37819,sl=37820,rl=37821,ol=36492,al=36494,cl=36495,ll=36283,ul=36284,hl=36285,dl=36286;var ho=2300,tc=2301,Za=2302,eh=2400,th=2401,nh=2402;var Ip=3200,Dp=3201;var Sh=0,Lp=1,ki="",Sn="srgb",Ts="srgb-linear",fo="linear",kt="srgb";var Ss=7680;var ih=519,Up=512,Fp=513,Np=514,Mh=515,Bp=516,Op=517,kp=518,zp=519,nc=35044;var wh="300 es",ti=2e3,po=2001;var Li=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},dn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Eu=Math.PI/180,ic=180/Math.PI;function Pi(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(dn[n&255]+dn[n>>8&255]+dn[n>>16&255]+dn[n>>24&255]+"-"+dn[e&255]+dn[e>>8&255]+"-"+dn[e>>16&15|64]+dn[e>>24&255]+"-"+dn[t&63|128]+dn[t>>8&255]+"-"+dn[t>>16&255]+dn[t>>24&255]+dn[i&255]+dn[i>>8&255]+dn[i>>16&255]+dn[i>>24&255]).toLowerCase()}function Lt(n,e,t){return Math.max(e,Math.min(t,n))}function D0(n,e){return(n%e+e)%e}function Au(n,e,t){return(1-t)*n+t*e}function di(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function zt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var bt=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Lt(this.x,e.x,t.x),this.y=Lt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Lt(this.x,e,t),this.y=Lt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Lt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Lt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ui=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let l=i[s+0],c=i[s+1],u=i[s+2],d=i[s+3],h=r[o+0],p=r[o+1],g=r[o+2],x=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d;return}if(a===1){e[t+0]=h,e[t+1]=p,e[t+2]=g,e[t+3]=x;return}if(d!==x||l!==h||c!==p||u!==g){let m=1-a,f=l*h+c*p+u*g+d*x,M=f>=0?1:-1,_=1-f*f;if(_>Number.EPSILON){let R=Math.sqrt(_),I=Math.atan2(R,f*M);m=Math.sin(m*I)/R,a=Math.sin(a*I)/R}let v=a*M;if(l=l*m+h*v,c=c*m+p*v,u=u*m+g*v,d=d*m+x*v,m===1-a){let R=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=R,c*=R,u*=R,d*=R}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],u=i[s+3],d=r[o],h=r[o+1],p=r[o+2],g=r[o+3];return e[t]=a*g+u*d+l*p-c*h,e[t+1]=l*g+u*h+c*d-a*p,e[t+2]=c*g+u*p+a*h-l*d,e[t+3]=u*g-a*d-l*h-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(s/2),d=a(r/2),h=l(i/2),p=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=h*u*d+c*p*g,this._y=c*p*d-h*u*g,this._z=c*u*g+h*p*d,this._w=c*u*d-h*p*g;break;case"YXZ":this._x=h*u*d+c*p*g,this._y=c*p*d-h*u*g,this._z=c*u*g-h*p*d,this._w=c*u*d+h*p*g;break;case"ZXY":this._x=h*u*d-c*p*g,this._y=c*p*d+h*u*g,this._z=c*u*g+h*p*d,this._w=c*u*d-h*p*g;break;case"ZYX":this._x=h*u*d-c*p*g,this._y=c*p*d+h*u*g,this._z=c*u*g-h*p*d,this._w=c*u*d+h*p*g;break;case"YZX":this._x=h*u*d+c*p*g,this._y=c*p*d+h*u*g,this._z=c*u*g-h*p*d,this._w=c*u*d-h*p*g;break;case"XZY":this._x=h*u*d-c*p*g,this._y=c*p*d-h*u*g,this._z=c*u*g+h*p*d,this._w=c*u*d+h*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],d=t[10],h=i+a+d;if(h>0){let p=.5/Math.sqrt(h+1);this._w=.25/p,this._x=(u-l)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(i>a&&i>d){let p=2*Math.sqrt(1+i-a-d);this._w=(u-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(a>d){let p=2*Math.sqrt(1+a-i-d);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+u)/p}else{let p=2*Math.sqrt(1+d-i-a);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Lt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-i*c,this._z=r*u+o*c+i*l-s*a,this._w=o*u-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+i*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let p=1-t;return this._w=p*o+t*this._w,this._x=p*i+t*this._x,this._y=p*s+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,a),d=Math.sin((1-t)*u)/c,h=Math.sin(t*u)/c;return this._w=o*d+this._w*h,this._x=i*d+this._x*h,this._y=s*d+this._y*h,this._z=r*d+this._z*h,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},he=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ef.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ef.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*i),u=2*(a*t-r*s),d=2*(r*i-o*t);return this.x=t+l*c+o*d-a*u,this.y=i+l*u+a*c-r*d,this.z=s+l*d+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Lt(this.x,e.x,t.x),this.y=Lt(this.y,e.y,t.y),this.z=Lt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Lt(this.x,e,t),this.y=Lt(this.y,e,t),this.z=Lt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Lt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Ru.copy(this).projectOnVector(e),this.sub(Ru)}reflect(e){return this.sub(Ru.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Lt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ru=new he,Ef=new Ui,St=class n{constructor(e,t,i,s,r,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c)}set(e,t,i,s,r,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=l,u[6]=i,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],u=i[4],d=i[7],h=i[2],p=i[5],g=i[8],x=s[0],m=s[3],f=s[6],M=s[1],_=s[4],v=s[7],R=s[2],I=s[5],P=s[8];return r[0]=o*x+a*M+l*R,r[3]=o*m+a*_+l*I,r[6]=o*f+a*v+l*P,r[1]=c*x+u*M+d*R,r[4]=c*m+u*_+d*I,r[7]=c*f+u*v+d*P,r[2]=h*x+p*M+g*R,r[5]=h*m+p*_+g*I,r[8]=h*f+p*v+g*P,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-i*r*u+i*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],d=u*o-a*c,h=a*l-u*r,p=c*r-o*l,g=t*d+i*h+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=d*x,e[1]=(s*c-u*i)*x,e[2]=(a*i-s*o)*x,e[3]=h*x,e[4]=(u*t-s*l)*x,e[5]=(s*r-a*t)*x,e[6]=p*x,e[7]=(i*l-c*t)*x,e[8]=(o*t-i*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Cu.makeScale(e,t)),this}rotate(e){return this.premultiply(Cu.makeRotation(-e)),this}translate(e,t){return this.premultiply(Cu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Cu=new St;function Th(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function mo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Vp(){let n=mo("canvas");return n.style.display="block",n}var Af={};function gr(n){n in Af||(Af[n]=!0,console.warn(n))}function Hp(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var Rf=new St().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Cf=new St().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function L0(){let n={enabled:!0,workingColorSpace:Ts,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===kt&&(s.r=Ii(s.r),s.g=Ii(s.g),s.b=Ii(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===kt&&(s.r=fr(s.r),s.g=fr(s.g),s.b=fr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ki?fo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return gr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return gr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Ts]:{primaries:e,whitePoint:i,transfer:fo,toXYZ:Rf,fromXYZ:Cf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Sn},outputColorSpaceConfig:{drawingBufferColorSpace:Sn}},[Sn]:{primaries:e,whitePoint:i,transfer:kt,toXYZ:Rf,fromXYZ:Cf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Sn}}}),n}var Ft=L0();function Ii(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function fr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Zs,sc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Zs===void 0&&(Zs=mo("canvas")),Zs.width=e.width,Zs.height=e.height;let s=Zs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Zs}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=mo("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ii(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Ii(t[i]/255)*255):t[i]=Ii(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},U0=0,yr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:U0++}),this.uuid=Pi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Pu(s[o].image)):r.push(Pu(s[o]))}else r=Pu(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Pu(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?sc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var F0=0,Iu=new he,Mn=class n extends Li{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=ts,s=ts,r=Bn,o=as,a=zn,l=ii,c=n.DEFAULT_ANISOTROPY,u=ki){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:F0++}),this.uuid=Pi(),this.name="",this.source=new yr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new bt(0,0),this.repeat=new bt(1,1),this.center=new bt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new St,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Iu).x}get height(){return this.source.getSize(Iu).y}get depth(){return this.source.getSize(Iu).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==dh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case pr:e.x=e.x-Math.floor(e.x);break;case ts:e.x=e.x<0?0:1;break;case ec:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case pr:e.y=e.y-Math.floor(e.y);break;case ts:e.y=e.y<0?0:1;break;case ec:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Mn.DEFAULT_IMAGE=null;Mn.DEFAULT_MAPPING=dh;Mn.DEFAULT_ANISOTROPY=1;var Wt=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],u=l[4],d=l[8],h=l[1],p=l[5],g=l[9],x=l[2],m=l[6],f=l[10];if(Math.abs(u-h)<.01&&Math.abs(d-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(c+1)/2,v=(p+1)/2,R=(f+1)/2,I=(u+h)/4,P=(d+x)/4,A=(g+m)/4;return _>v&&_>R?_<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(_),s=I/i,r=P/i):v>R?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=I/s,r=A/s):R<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),i=P/r,s=A/r),this.set(i,s,r,t),this}let M=Math.sqrt((m-g)*(m-g)+(d-x)*(d-x)+(h-u)*(h-u));return Math.abs(M)<.001&&(M=1),this.x=(m-g)/M,this.y=(d-x)/M,this.z=(h-u)/M,this.w=Math.acos((c+p+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Lt(this.x,e.x,t.x),this.y=Lt(this.y,e.y,t.y),this.z=Lt(this.z,e.z,t.z),this.w=Lt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Lt(this.x,e,t),this.y=Lt(this.y,e,t),this.z=Lt(this.z,e,t),this.w=Lt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Lt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},rc=class extends Li{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Bn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Wt(0,0,e,t),this.scissorTest=!1,this.viewport=new Wt(0,0,e,t);let s={width:e,height:t,depth:i.depth},r=new Mn(s);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let t={minFilter:Bn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new yr(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},fi=class extends rc{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},go=class extends Mn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Cn,this.minFilter=Cn,this.wrapR=ts,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var oc=class extends Mn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Cn,this.minFilter=Cn,this.wrapR=ts,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Fi=class{constructor(e=new he(1/0,1/0,1/0),t=new he(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(jn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(jn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=jn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,jn):jn.fromBufferAttribute(r,o),jn.applyMatrix4(e.matrixWorld),this.expandByPoint(jn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ca.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ca.copy(i.boundingBox)),Ca.applyMatrix4(e.matrixWorld),this.union(Ca)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,jn),jn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(so),Pa.subVectors(this.max,so),js.subVectors(e.a,so),Qs.subVectors(e.b,so),er.subVectors(e.c,so),Ki.subVectors(Qs,js),Ji.subVectors(er,Qs),vs.subVectors(js,er);let t=[0,-Ki.z,Ki.y,0,-Ji.z,Ji.y,0,-vs.z,vs.y,Ki.z,0,-Ki.x,Ji.z,0,-Ji.x,vs.z,0,-vs.x,-Ki.y,Ki.x,0,-Ji.y,Ji.x,0,-vs.y,vs.x,0];return!Du(t,js,Qs,er,Pa)||(t=[1,0,0,0,1,0,0,0,1],!Du(t,js,Qs,er,Pa))?!1:(Ia.crossVectors(Ki,Ji),t=[Ia.x,Ia.y,Ia.z],Du(t,js,Qs,er,Pa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,jn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(jn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(wi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),wi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),wi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),wi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),wi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),wi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),wi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),wi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(wi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},wi=[new he,new he,new he,new he,new he,new he,new he,new he],jn=new he,Ca=new Fi,js=new he,Qs=new he,er=new he,Ki=new he,Ji=new he,vs=new he,so=new he,Pa=new he,Ia=new he,_s=new he;function Du(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){_s.fromArray(n,r);let a=s.x*Math.abs(_s.x)+s.y*Math.abs(_s.y)+s.z*Math.abs(_s.z),l=e.dot(_s),c=t.dot(_s),u=i.dot(_s);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var N0=new Fi,ro=new he,Lu=new he,is=class{constructor(e=new he,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):N0.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ro.subVectors(e,this.center);let t=ro.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(ro,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Lu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ro.copy(e.center).add(Lu)),this.expandByPoint(ro.copy(e.center).sub(Lu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Ti=new he,Uu=new he,Da=new he,Zi=new he,Fu=new he,La=new he,Nu=new he,yo=class{constructor(e=new he,t=new he(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ti)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ti.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ti.copy(this.origin).addScaledVector(this.direction,t),Ti.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Uu.copy(e).add(t).multiplyScalar(.5),Da.copy(t).sub(e).normalize(),Zi.copy(this.origin).sub(Uu);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Da),a=Zi.dot(this.direction),l=-Zi.dot(Da),c=Zi.lengthSq(),u=Math.abs(1-o*o),d,h,p,g;if(u>0)if(d=o*l-a,h=o*a-l,g=r*u,d>=0)if(h>=-g)if(h<=g){let x=1/u;d*=x,h*=x,p=d*(d+o*h+2*a)+h*(o*d+h+2*l)+c}else h=r,d=Math.max(0,-(o*h+a)),p=-d*d+h*(h+2*l)+c;else h=-r,d=Math.max(0,-(o*h+a)),p=-d*d+h*(h+2*l)+c;else h<=-g?(d=Math.max(0,-(-o*r+a)),h=d>0?-r:Math.min(Math.max(-r,-l),r),p=-d*d+h*(h+2*l)+c):h<=g?(d=0,h=Math.min(Math.max(-r,-l),r),p=h*(h+2*l)+c):(d=Math.max(0,-(o*r+a)),h=d>0?r:Math.min(Math.max(-r,-l),r),p=-d*d+h*(h+2*l)+c);else h=o>0?-r:r,d=Math.max(0,-(o*h+a)),p=-d*d+h*(h+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Uu).addScaledVector(Da,h),p}intersectSphere(e,t){Ti.subVectors(e.center,this.origin);let i=Ti.dot(this.direction),s=Ti.dot(Ti)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(i=(e.min.x-h.x)*c,s=(e.max.x-h.x)*c):(i=(e.max.x-h.x)*c,s=(e.min.x-h.x)*c),u>=0?(r=(e.min.y-h.y)*u,o=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,o=(e.min.y-h.y)*u),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(e.min.z-h.z)*d,l=(e.max.z-h.z)*d):(a=(e.max.z-h.z)*d,l=(e.min.z-h.z)*d),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Ti)!==null}intersectTriangle(e,t,i,s,r){Fu.subVectors(t,e),La.subVectors(i,e),Nu.crossVectors(Fu,La);let o=this.direction.dot(Nu),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Zi.subVectors(this.origin,e);let l=a*this.direction.dot(La.crossVectors(Zi,La));if(l<0)return null;let c=a*this.direction.dot(Fu.cross(Zi));if(c<0||l+c>o)return null;let u=-a*Zi.dot(Nu);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Bt=class n{constructor(e,t,i,s,r,o,a,l,c,u,d,h,p,g,x,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c,u,d,h,p,g,x,m)}set(e,t,i,s,r,o,a,l,c,u,d,h,p,g,x,m){let f=this.elements;return f[0]=e,f[4]=t,f[8]=i,f[12]=s,f[1]=r,f[5]=o,f[9]=a,f[13]=l,f[2]=c,f[6]=u,f[10]=d,f[14]=h,f[3]=p,f[7]=g,f[11]=x,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/tr.setFromMatrixColumn(e,0).length(),r=1/tr.setFromMatrixColumn(e,1).length(),o=1/tr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let h=o*u,p=o*d,g=a*u,x=a*d;t[0]=l*u,t[4]=-l*d,t[8]=c,t[1]=p+g*c,t[5]=h-x*c,t[9]=-a*l,t[2]=x-h*c,t[6]=g+p*c,t[10]=o*l}else if(e.order==="YXZ"){let h=l*u,p=l*d,g=c*u,x=c*d;t[0]=h+x*a,t[4]=g*a-p,t[8]=o*c,t[1]=o*d,t[5]=o*u,t[9]=-a,t[2]=p*a-g,t[6]=x+h*a,t[10]=o*l}else if(e.order==="ZXY"){let h=l*u,p=l*d,g=c*u,x=c*d;t[0]=h-x*a,t[4]=-o*d,t[8]=g+p*a,t[1]=p+g*a,t[5]=o*u,t[9]=x-h*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let h=o*u,p=o*d,g=a*u,x=a*d;t[0]=l*u,t[4]=g*c-p,t[8]=h*c+x,t[1]=l*d,t[5]=x*c+h,t[9]=p*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let h=o*l,p=o*c,g=a*l,x=a*c;t[0]=l*u,t[4]=x-h*d,t[8]=g*d+p,t[1]=d,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=p*d+g,t[10]=h-x*d}else if(e.order==="XZY"){let h=o*l,p=o*c,g=a*l,x=a*c;t[0]=l*u,t[4]=-d,t[8]=c*u,t[1]=h*d+x,t[5]=o*u,t[9]=p*d-g,t[2]=g*d-p,t[6]=a*u,t[10]=x*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(B0,e,O0)}lookAt(e,t,i){let s=this.elements;return Fn.subVectors(e,t),Fn.lengthSq()===0&&(Fn.z=1),Fn.normalize(),ji.crossVectors(i,Fn),ji.lengthSq()===0&&(Math.abs(i.z)===1?Fn.x+=1e-4:Fn.z+=1e-4,Fn.normalize(),ji.crossVectors(i,Fn)),ji.normalize(),Ua.crossVectors(Fn,ji),s[0]=ji.x,s[4]=Ua.x,s[8]=Fn.x,s[1]=ji.y,s[5]=Ua.y,s[9]=Fn.y,s[2]=ji.z,s[6]=Ua.z,s[10]=Fn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],u=i[1],d=i[5],h=i[9],p=i[13],g=i[2],x=i[6],m=i[10],f=i[14],M=i[3],_=i[7],v=i[11],R=i[15],I=s[0],P=s[4],A=s[8],y=s[12],b=s[1],F=s[5],V=s[9],N=s[13],O=s[2],X=s[6],L=s[10],G=s[14],k=s[3],Y=s[7],ie=s[11],Me=s[15];return r[0]=o*I+a*b+l*O+c*k,r[4]=o*P+a*F+l*X+c*Y,r[8]=o*A+a*V+l*L+c*ie,r[12]=o*y+a*N+l*G+c*Me,r[1]=u*I+d*b+h*O+p*k,r[5]=u*P+d*F+h*X+p*Y,r[9]=u*A+d*V+h*L+p*ie,r[13]=u*y+d*N+h*G+p*Me,r[2]=g*I+x*b+m*O+f*k,r[6]=g*P+x*F+m*X+f*Y,r[10]=g*A+x*V+m*L+f*ie,r[14]=g*y+x*N+m*G+f*Me,r[3]=M*I+_*b+v*O+R*k,r[7]=M*P+_*F+v*X+R*Y,r[11]=M*A+_*V+v*L+R*ie,r[15]=M*y+_*N+v*G+R*Me,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],d=e[6],h=e[10],p=e[14],g=e[3],x=e[7],m=e[11],f=e[15];return g*(+r*l*d-s*c*d-r*a*h+i*c*h+s*a*p-i*l*p)+x*(+t*l*p-t*c*h+r*o*h-s*o*p+s*c*u-r*l*u)+m*(+t*c*d-t*a*p-r*o*d+i*o*p+r*a*u-i*c*u)+f*(-s*a*u-t*l*d+t*a*h+s*o*d-i*o*h+i*l*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],d=e[9],h=e[10],p=e[11],g=e[12],x=e[13],m=e[14],f=e[15],M=d*m*c-x*h*c+x*l*p-a*m*p-d*l*f+a*h*f,_=g*h*c-u*m*c-g*l*p+o*m*p+u*l*f-o*h*f,v=u*x*c-g*d*c+g*a*p-o*x*p-u*a*f+o*d*f,R=g*d*l-u*x*l-g*a*h+o*x*h+u*a*m-o*d*m,I=t*M+i*_+s*v+r*R;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let P=1/I;return e[0]=M*P,e[1]=(x*h*r-d*m*r-x*s*p+i*m*p+d*s*f-i*h*f)*P,e[2]=(a*m*r-x*l*r+x*s*c-i*m*c-a*s*f+i*l*f)*P,e[3]=(d*l*r-a*h*r-d*s*c+i*h*c+a*s*p-i*l*p)*P,e[4]=_*P,e[5]=(u*m*r-g*h*r+g*s*p-t*m*p-u*s*f+t*h*f)*P,e[6]=(g*l*r-o*m*r-g*s*c+t*m*c+o*s*f-t*l*f)*P,e[7]=(o*h*r-u*l*r+u*s*c-t*h*c-o*s*p+t*l*p)*P,e[8]=v*P,e[9]=(g*d*r-u*x*r-g*i*p+t*x*p+u*i*f-t*d*f)*P,e[10]=(o*x*r-g*a*r+g*i*c-t*x*c-o*i*f+t*a*f)*P,e[11]=(u*a*r-o*d*r-u*i*c+t*d*c+o*i*p-t*a*p)*P,e[12]=R*P,e[13]=(u*x*s-g*d*s+g*i*h-t*x*h-u*i*m+t*d*m)*P,e[14]=(g*a*s-o*x*s-g*i*l+t*x*l+o*i*m-t*a*m)*P,e[15]=(o*d*s-u*a*s+u*i*l-t*d*l-o*i*h+t*a*h)*P,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,l=e.z,c=r*o,u=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+i,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,u=o+o,d=a+a,h=r*c,p=r*u,g=r*d,x=o*u,m=o*d,f=a*d,M=l*c,_=l*u,v=l*d,R=i.x,I=i.y,P=i.z;return s[0]=(1-(x+f))*R,s[1]=(p+v)*R,s[2]=(g-_)*R,s[3]=0,s[4]=(p-v)*I,s[5]=(1-(h+f))*I,s[6]=(m+M)*I,s[7]=0,s[8]=(g+_)*P,s[9]=(m-M)*P,s[10]=(1-(h+x))*P,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=tr.set(s[0],s[1],s[2]).length(),o=tr.set(s[4],s[5],s[6]).length(),a=tr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Qn.copy(this);let c=1/r,u=1/o,d=1/a;return Qn.elements[0]*=c,Qn.elements[1]*=c,Qn.elements[2]*=c,Qn.elements[4]*=u,Qn.elements[5]*=u,Qn.elements[6]*=u,Qn.elements[8]*=d,Qn.elements[9]*=d,Qn.elements[10]*=d,t.setFromRotationMatrix(Qn),i.x=r,i.y=o,i.z=a,this}makePerspective(e,t,i,s,r,o,a=ti,l=!1){let c=this.elements,u=2*r/(t-e),d=2*r/(i-s),h=(t+e)/(t-e),p=(i+s)/(i-s),g,x;if(l)g=r/(o-r),x=o*r/(o-r);else if(a===ti)g=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===po)g=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=d,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=ti,l=!1){let c=this.elements,u=2/(t-e),d=2/(i-s),h=-(t+e)/(t-e),p=-(i+s)/(i-s),g,x;if(l)g=1/(o-r),x=o/(o-r);else if(a===ti)g=-2/(o-r),x=-(o+r)/(o-r);else if(a===po)g=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=d,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},tr=new he,Qn=new Bt,B0=new he(0,0,0),O0=new he(1,1,1),ji=new he,Ua=new he,Fn=new he,Pf=new Bt,If=new Ui,ni=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],d=s[2],h=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(Lt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Lt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Lt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Lt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Lt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-Lt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Pf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Pf,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return If.setFromEuler(this),this.setFromQuaternion(If,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ni.DEFAULT_ORDER="XYZ";var vo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},k0=0,Df=new he,nr=new Ui,Ei=new Bt,Fa=new he,oo=new he,z0=new he,V0=new Ui,Lf=new he(1,0,0),Uf=new he(0,1,0),Ff=new he(0,0,1),Nf={type:"added"},H0={type:"removed"},ir={type:"childadded",child:null},Bu={type:"childremoved",child:null},an=class n extends Li{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:k0++}),this.uuid=Pi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new he,t=new ni,i=new Ui,s=new he(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Bt},normalMatrix:{value:new St}}),this.matrix=new Bt,this.matrixWorld=new Bt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new vo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return nr.setFromAxisAngle(e,t),this.quaternion.multiply(nr),this}rotateOnWorldAxis(e,t){return nr.setFromAxisAngle(e,t),this.quaternion.premultiply(nr),this}rotateX(e){return this.rotateOnAxis(Lf,e)}rotateY(e){return this.rotateOnAxis(Uf,e)}rotateZ(e){return this.rotateOnAxis(Ff,e)}translateOnAxis(e,t){return Df.copy(e).applyQuaternion(this.quaternion),this.position.add(Df.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Lf,e)}translateY(e){return this.translateOnAxis(Uf,e)}translateZ(e){return this.translateOnAxis(Ff,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ei.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Fa.copy(e):Fa.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),oo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ei.lookAt(oo,Fa,this.up):Ei.lookAt(Fa,oo,this.up),this.quaternion.setFromRotationMatrix(Ei),s&&(Ei.extractRotation(s.matrixWorld),nr.setFromRotationMatrix(Ei),this.quaternion.premultiply(nr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Nf),ir.child=e,this.dispatchEvent(ir),ir.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(H0),Bu.child=e,this.dispatchEvent(Bu),Bu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ei.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ei.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ei),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Nf),ir.child=e,this.dispatchEvent(ir),ir.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(oo,e,z0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(oo,V0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),d=o(e.shapes),h=o(e.skeletons),p=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),d.length>0&&(i.shapes=d),h.length>0&&(i.skeletons=h),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};an.DEFAULT_UP=new he(0,1,0);an.DEFAULT_MATRIX_AUTO_UPDATE=!0;an.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ei=new he,Ai=new he,Ou=new he,Ri=new he,sr=new he,rr=new he,Bf=new he,ku=new he,zu=new he,Vu=new he,Hu=new Wt,Gu=new Wt,Wu=new Wt,Ci=class n{constructor(e=new he,t=new he,i=new he){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),ei.subVectors(e,t),s.cross(ei);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){ei.subVectors(s,t),Ai.subVectors(i,t),Ou.subVectors(e,t);let o=ei.dot(ei),a=ei.dot(Ai),l=ei.dot(Ou),c=Ai.dot(Ai),u=Ai.dot(Ou),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;let h=1/d,p=(c*l-a*u)*h,g=(o*u-a*l)*h;return r.set(1-p-g,g,p)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Ri)===null?!1:Ri.x>=0&&Ri.y>=0&&Ri.x+Ri.y<=1}static getInterpolation(e,t,i,s,r,o,a,l){return this.getBarycoord(e,t,i,s,Ri)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ri.x),l.addScaledVector(o,Ri.y),l.addScaledVector(a,Ri.z),l)}static getInterpolatedAttribute(e,t,i,s,r,o){return Hu.setScalar(0),Gu.setScalar(0),Wu.setScalar(0),Hu.fromBufferAttribute(e,t),Gu.fromBufferAttribute(e,i),Wu.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Hu,r.x),o.addScaledVector(Gu,r.y),o.addScaledVector(Wu,r.z),o}static isFrontFacing(e,t,i,s){return ei.subVectors(i,t),Ai.subVectors(e,t),ei.cross(Ai).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ei.subVectors(this.c,this.b),Ai.subVectors(this.a,this.b),ei.cross(Ai).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;sr.subVectors(s,i),rr.subVectors(r,i),ku.subVectors(e,i);let l=sr.dot(ku),c=rr.dot(ku);if(l<=0&&c<=0)return t.copy(i);zu.subVectors(e,s);let u=sr.dot(zu),d=rr.dot(zu);if(u>=0&&d<=u)return t.copy(s);let h=l*d-u*c;if(h<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(i).addScaledVector(sr,o);Vu.subVectors(e,r);let p=sr.dot(Vu),g=rr.dot(Vu);if(g>=0&&p<=g)return t.copy(r);let x=p*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(i).addScaledVector(rr,a);let m=u*g-p*d;if(m<=0&&d-u>=0&&p-g>=0)return Bf.subVectors(r,s),a=(d-u)/(d-u+(p-g)),t.copy(s).addScaledVector(Bf,a);let f=1/(m+x+h);return o=x*f,a=h*f,t.copy(i).addScaledVector(sr,o).addScaledVector(rr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Gp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Qi={h:0,s:0,l:0},Na={h:0,s:0,l:0};function Xu(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Tt=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Sn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ft.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=Ft.workingColorSpace){return this.r=e,this.g=t,this.b=i,Ft.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=Ft.workingColorSpace){if(e=D0(e,1),t=Lt(t,0,1),i=Lt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=Xu(o,r,e+1/3),this.g=Xu(o,r,e),this.b=Xu(o,r,e-1/3)}return Ft.colorSpaceToWorking(this,s),this}setStyle(e,t=Sn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Sn){let i=Gp[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ii(e.r),this.g=Ii(e.g),this.b=Ii(e.b),this}copyLinearToSRGB(e){return this.r=fr(e.r),this.g=fr(e.g),this.b=fr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Sn){return Ft.workingToColorSpace(fn.copy(this),e),Math.round(Lt(fn.r*255,0,255))*65536+Math.round(Lt(fn.g*255,0,255))*256+Math.round(Lt(fn.b*255,0,255))}getHexString(e=Sn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ft.workingColorSpace){Ft.workingToColorSpace(fn.copy(this),t);let i=fn.r,s=fn.g,r=fn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=u<=.5?d/(o+a):d/(2-o-a),o){case i:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-i)/d+2;break;case r:l=(i-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=Ft.workingColorSpace){return Ft.workingToColorSpace(fn.copy(this),t),e.r=fn.r,e.g=fn.g,e.b=fn.b,e}getStyle(e=Sn){Ft.workingToColorSpace(fn.copy(this),e);let t=fn.r,i=fn.g,s=fn.b;return e!==Sn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Qi),this.setHSL(Qi.h+e,Qi.s+t,Qi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Qi),e.getHSL(Na);let i=Au(Qi.h,Na.h,t),s=Au(Qi.s,Na.s,t),r=Au(Qi.l,Na.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},fn=new Tt;Tt.NAMES=Gp;var G0=0,Ni=class extends Li{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:G0++}),this.uuid=Pi(),this.name="",this.type="Material",this.blending=Ms,this.side=Di,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ja,this.blendDst=Qa,this.blendEquation=ns,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Tt(0,0,0),this.blendAlpha=0,this.depthFunc=ws,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ih,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ss,this.stencilZFail=Ss,this.stencilZPass=Ss,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Ms&&(i.blending=this.blending),this.side!==Di&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==ja&&(i.blendSrc=this.blendSrc),this.blendDst!==Qa&&(i.blendDst=this.blendDst),this.blendEquation!==ns&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==ws&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ih&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ss&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Ss&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Ss&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Es=class extends Ni{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Tt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ni,this.combine=hh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var jt=new he,Ba=new bt,W0=0,Jt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:W0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=nc,this.updateRanges=[],this.gpuType=si,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Ba.fromBufferAttribute(this,t),Ba.applyMatrix3(e),this.setXY(t,Ba.x,Ba.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)jt.fromBufferAttribute(this,t),jt.applyMatrix3(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)jt.fromBufferAttribute(this,t),jt.applyMatrix4(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)jt.fromBufferAttribute(this,t),jt.applyNormalMatrix(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)jt.fromBufferAttribute(this,t),jt.transformDirection(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=di(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=zt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=di(t,this.array)),t}setX(e,t){return this.normalized&&(t=zt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=di(t,this.array)),t}setY(e,t){return this.normalized&&(t=zt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=di(t,this.array)),t}setZ(e,t){return this.normalized&&(t=zt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=di(t,this.array)),t}setW(e,t){return this.normalized&&(t=zt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=zt(t,this.array),i=zt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=zt(t,this.array),i=zt(i,this.array),s=zt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=zt(t,this.array),i=zt(i,this.array),s=zt(s,this.array),r=zt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==nc&&(e.usage=this.usage),e}};var _o=class extends Jt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var xo=class extends Jt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var nn=class extends Jt{constructor(e,t,i){super(new Float32Array(e),t,i)}},X0=0,Wn=new Bt,qu=new an,or=new he,Nn=new Fi,ao=new Fi,on=new he,wn=class n extends Li{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:X0++}),this.uuid=Pi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Th(e)?xo:_o)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new St().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Wn.makeRotationFromQuaternion(e),this.applyMatrix4(Wn),this}rotateX(e){return Wn.makeRotationX(e),this.applyMatrix4(Wn),this}rotateY(e){return Wn.makeRotationY(e),this.applyMatrix4(Wn),this}rotateZ(e){return Wn.makeRotationZ(e),this.applyMatrix4(Wn),this}translate(e,t,i){return Wn.makeTranslation(e,t,i),this.applyMatrix4(Wn),this}scale(e,t,i){return Wn.makeScale(e,t,i),this.applyMatrix4(Wn),this}lookAt(e){return qu.lookAt(e),qu.updateMatrix(),this.applyMatrix4(qu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(or).negate(),this.translate(or.x,or.y,or.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new nn(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Fi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new he(-1/0,-1/0,-1/0),new he(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Nn.setFromBufferAttribute(r),this.morphTargetsRelative?(on.addVectors(this.boundingBox.min,Nn.min),this.boundingBox.expandByPoint(on),on.addVectors(this.boundingBox.max,Nn.max),this.boundingBox.expandByPoint(on)):(this.boundingBox.expandByPoint(Nn.min),this.boundingBox.expandByPoint(Nn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new is);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new he,1/0);return}if(e){let i=this.boundingSphere.center;if(Nn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];ao.setFromBufferAttribute(a),this.morphTargetsRelative?(on.addVectors(Nn.min,ao.min),Nn.expandByPoint(on),on.addVectors(Nn.max,ao.max),Nn.expandByPoint(on)):(Nn.expandByPoint(ao.min),Nn.expandByPoint(ao.max))}Nn.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)on.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(on));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)on.fromBufferAttribute(a,c),l&&(or.fromBufferAttribute(e,c),on.add(or)),s=Math.max(s,i.distanceToSquared(on))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Jt(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let A=0;A<i.count;A++)a[A]=new he,l[A]=new he;let c=new he,u=new he,d=new he,h=new bt,p=new bt,g=new bt,x=new he,m=new he;function f(A,y,b){c.fromBufferAttribute(i,A),u.fromBufferAttribute(i,y),d.fromBufferAttribute(i,b),h.fromBufferAttribute(r,A),p.fromBufferAttribute(r,y),g.fromBufferAttribute(r,b),u.sub(c),d.sub(c),p.sub(h),g.sub(h);let F=1/(p.x*g.y-g.x*p.y);isFinite(F)&&(x.copy(u).multiplyScalar(g.y).addScaledVector(d,-p.y).multiplyScalar(F),m.copy(d).multiplyScalar(p.x).addScaledVector(u,-g.x).multiplyScalar(F),a[A].add(x),a[y].add(x),a[b].add(x),l[A].add(m),l[y].add(m),l[b].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let A=0,y=M.length;A<y;++A){let b=M[A],F=b.start,V=b.count;for(let N=F,O=F+V;N<O;N+=3)f(e.getX(N+0),e.getX(N+1),e.getX(N+2))}let _=new he,v=new he,R=new he,I=new he;function P(A){R.fromBufferAttribute(s,A),I.copy(R);let y=a[A];_.copy(y),_.sub(R.multiplyScalar(R.dot(y))).normalize(),v.crossVectors(I,y);let F=v.dot(l[A])<0?-1:1;o.setXYZW(A,_.x,_.y,_.z,F)}for(let A=0,y=M.length;A<y;++A){let b=M[A],F=b.start,V=b.count;for(let N=F,O=F+V;N<O;N+=3)P(e.getX(N+0)),P(e.getX(N+1)),P(e.getX(N+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Jt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let h=0,p=i.count;h<p;h++)i.setXYZ(h,0,0,0);let s=new he,r=new he,o=new he,a=new he,l=new he,c=new he,u=new he,d=new he;if(e)for(let h=0,p=e.count;h<p;h+=3){let g=e.getX(h+0),x=e.getX(h+1),m=e.getX(h+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),u.subVectors(o,r),d.subVectors(s,r),u.cross(d),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,m),a.add(u),l.add(u),c.add(u),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,p=t.count;h<p;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),u.subVectors(o,r),d.subVectors(s,r),u.cross(d),i.setXYZ(h+0,u.x,u.y,u.z),i.setXYZ(h+1,u.x,u.y,u.z),i.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)on.fromBufferAttribute(e,t),on.normalize(),e.setXYZ(t,on.x,on.y,on.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,d=a.normalized,h=new c.constructor(l.length*u),p=0,g=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?p=l[x]*a.data.stride+a.offset:p=l[x]*u;for(let f=0;f<u;f++)h[g++]=c[p++]}return new Jt(h,u,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,i);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,d=c.length;u<d;u++){let h=c[u],p=e(h,i);l.push(p)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let d=0,h=c.length;d<h;d++){let p=c[d];u.push(p.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],d=r[c];for(let h=0,p=d.length;h<p;h++)u.push(d[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Of=new Bt,xs=new yo,Oa=new is,kf=new he,ka=new he,za=new he,Va=new he,Yu=new he,Ha=new he,zf=new he,Ga=new he,un=class extends an{constructor(e=new wn,t=new Es){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Ha.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=a[l],d=r[l];u!==0&&(Yu.fromBufferAttribute(d,e),o?Ha.addScaledVector(Yu,u):Ha.addScaledVector(Yu.sub(t),u))}t.add(Ha)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Oa.copy(i.boundingSphere),Oa.applyMatrix4(r),xs.copy(e.ray).recast(e.near),!(Oa.containsPoint(xs.origin)===!1&&(xs.intersectSphere(Oa,kf)===null||xs.origin.distanceToSquared(kf)>(e.far-e.near)**2))&&(Of.copy(r).invert(),xs.copy(e.ray).applyMatrix4(Of),!(i.boundingBox!==null&&xs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,xs)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,h=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=h.length;g<x;g++){let m=h[g],f=o[m.materialIndex],M=Math.max(m.start,p.start),_=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let v=M,R=_;v<R;v+=3){let I=a.getX(v),P=a.getX(v+1),A=a.getX(v+2);s=Wa(this,f,e,i,c,u,d,I,P,A),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),x=Math.min(a.count,p.start+p.count);for(let m=g,f=x;m<f;m+=3){let M=a.getX(m),_=a.getX(m+1),v=a.getX(m+2);s=Wa(this,o,e,i,c,u,d,M,_,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=h.length;g<x;g++){let m=h[g],f=o[m.materialIndex],M=Math.max(m.start,p.start),_=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let v=M,R=_;v<R;v+=3){let I=v,P=v+1,A=v+2;s=Wa(this,f,e,i,c,u,d,I,P,A),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let m=g,f=x;m<f;m+=3){let M=m,_=m+1,v=m+2;s=Wa(this,o,e,i,c,u,d,M,_,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function q0(n,e,t,i,s,r,o,a){let l;if(e.side===Tn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,e.side===Di,a),l===null)return null;Ga.copy(a),Ga.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Ga);return c<t.near||c>t.far?null:{distance:c,point:Ga.clone(),object:n}}function Wa(n,e,t,i,s,r,o,a,l,c){n.getVertexPosition(a,ka),n.getVertexPosition(l,za),n.getVertexPosition(c,Va);let u=q0(n,e,t,i,ka,za,Va,zf);if(u){let d=new he;Ci.getBarycoord(zf,ka,za,Va,d),s&&(u.uv=Ci.getInterpolatedAttribute(s,a,l,c,d,new bt)),r&&(u.uv1=Ci.getInterpolatedAttribute(r,a,l,c,d,new bt)),o&&(u.normal=Ci.getInterpolatedAttribute(o,a,l,c,d,new he),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let h={a,b:l,c,normal:new he,materialIndex:0};Ci.getNormal(ka,za,Va,h.normal),u.face=h,u.barycoord=d}return u}var ss=class n extends wn{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],d=[],h=0,p=0;g("z","y","x",-1,-1,i,t,e,o,r,0),g("z","y","x",1,-1,i,t,-e,o,r,1),g("x","z","y",1,1,e,i,t,s,o,2),g("x","z","y",1,-1,e,i,-t,s,o,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new nn(c,3)),this.setAttribute("normal",new nn(u,3)),this.setAttribute("uv",new nn(d,2));function g(x,m,f,M,_,v,R,I,P,A,y){let b=v/P,F=R/A,V=v/2,N=R/2,O=I/2,X=P+1,L=A+1,G=0,k=0,Y=new he;for(let ie=0;ie<L;ie++){let Me=ie*F-N;for(let _e=0;_e<X;_e++){let Ke=_e*b-V;Y[x]=Ke*M,Y[m]=Me*_,Y[f]=O,c.push(Y.x,Y.y,Y.z),Y[x]=0,Y[m]=0,Y[f]=I>0?1:-1,u.push(Y.x,Y.y,Y.z),d.push(_e/P),d.push(1-ie/A),G+=1}}for(let ie=0;ie<A;ie++)for(let Me=0;Me<P;Me++){let _e=h+Me+X*ie,Ke=h+Me+X*(ie+1),xe=h+(Me+1)+X*(ie+1),Be=h+(Me+1)+X*ie;l.push(_e,Ke,Be),l.push(Ke,xe,Be),k+=6}a.addGroup(p,k,y),p+=k,h+=G}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Ds(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function mn(n){let e={};for(let t=0;t<n.length;t++){let i=Ds(n[t]);for(let s in i)e[s]=i[s]}return e}function Y0(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Eh(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ft.workingColorSpace}var Wp={clone:Ds,merge:mn},$0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,K0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Pn=class extends Ni{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=$0,this.fragmentShader=K0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ds(e.uniforms),this.uniformsGroups=Y0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},bo=class extends an{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Bt,this.projectionMatrix=new Bt,this.projectionMatrixInverse=new Bt,this.coordinateSystem=ti,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},es=new he,Vf=new bt,Hf=new bt,pn=class extends bo{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ic*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Eu*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ic*2*Math.atan(Math.tan(Eu*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){es.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(es.x,es.y).multiplyScalar(-e/es.z),es.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(es.x,es.y).multiplyScalar(-e/es.z)}getViewSize(e,t){return this.getViewBounds(e,Vf,Hf),t.subVectors(Hf,Vf)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Eu*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ar=-90,cr=1,ac=class extends an{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new pn(ar,cr,e,t);s.layers=this.layers,this.add(s);let r=new pn(ar,cr,e,t);r.layers=this.layers,this.add(r);let o=new pn(ar,cr,e,t);o.layers=this.layers,this.add(o);let a=new pn(ar,cr,e,t);a.layers=this.layers,this.add(a);let l=new pn(ar,cr,e,t);l.layers=this.layers,this.add(l);let c=new pn(ar,cr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===ti)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===po)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,d=e.getRenderTarget(),h=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,o),e.setRenderTarget(i,2,s),e.render(t,a),e.setRenderTarget(i,3,s),e.render(t,l),e.setRenderTarget(i,4,s),e.render(t,c),i.texture.generateMipmaps=x,e.setRenderTarget(i,5,s),e.render(t,u),e.setRenderTarget(d,h,p),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},So=class extends Mn{constructor(e=[],t=Ps,i,s,r,o,a,l,c,u){super(e,t,i,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},cc=class extends fi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new So(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ss(5,5,5),r=new Pn({name:"CubemapFromEquirect",uniforms:Ds(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Tn,blending:Bi});r.uniforms.tEquirect.value=t;let o=new un(s,r),a=t.minFilter;return t.minFilter===as&&(t.minFilter=Bn),new ac(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},Rn=class extends an{constructor(){super(),this.isGroup=!0,this.type="Group"}},J0={type:"move"},vr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Rn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Rn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new he,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new he),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Rn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new he,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new he),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,i),f=this._getHandJoint(c,x);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}let u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],h=u.position.distanceTo(d.position),p=.02,g=.005;c.inputState.pinching&&h>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(J0)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Rn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Mo=class n{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Tt(e),this.density=t}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var wo=class extends an{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ni,this.environmentIntensity=1,this.environmentRotation=new ni,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},lc=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=nc,this.updateRanges=[],this.version=0,this.uuid=Pi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Pi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Pi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},bn=new he,To=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)bn.fromBufferAttribute(this,t),bn.applyMatrix4(e),this.setXYZ(t,bn.x,bn.y,bn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)bn.fromBufferAttribute(this,t),bn.applyNormalMatrix(e),this.setXYZ(t,bn.x,bn.y,bn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)bn.fromBufferAttribute(this,t),bn.transformDirection(e),this.setXYZ(t,bn.x,bn.y,bn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=di(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=zt(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=zt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=zt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=zt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=zt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=di(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=di(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=di(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=di(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=zt(t,this.array),i=zt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=zt(t,this.array),i=zt(i,this.array),s=zt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=zt(t,this.array),i=zt(i,this.array),s=zt(s,this.array),r=zt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Jt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},_r=class extends Ni{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Tt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},lr,co=new he,ur=new he,hr=new he,dr=new bt,lo=new bt,Xp=new Bt,Xa=new he,uo=new he,qa=new he,Gf=new bt,$u=new bt,Wf=new bt,Eo=class extends an{constructor(e=new _r){if(super(),this.isSprite=!0,this.type="Sprite",lr===void 0){lr=new wn;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new lc(t,5);lr.setIndex([0,1,2,0,2,3]),lr.setAttribute("position",new To(i,3,0,!1)),lr.setAttribute("uv",new To(i,2,3,!1))}this.geometry=lr,this.material=e,this.center=new bt(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ur.setFromMatrixScale(this.matrixWorld),Xp.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),hr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ur.multiplyScalar(-hr.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;Ya(Xa.set(-.5,-.5,0),hr,o,ur,s,r),Ya(uo.set(.5,-.5,0),hr,o,ur,s,r),Ya(qa.set(.5,.5,0),hr,o,ur,s,r),Gf.set(0,0),$u.set(1,0),Wf.set(1,1);let a=e.ray.intersectTriangle(Xa,uo,qa,!1,co);if(a===null&&(Ya(uo.set(-.5,.5,0),hr,o,ur,s,r),$u.set(0,1),a=e.ray.intersectTriangle(Xa,qa,uo,!1,co),a===null))return;let l=e.ray.origin.distanceTo(co);l<e.near||l>e.far||t.push({distance:l,point:co.clone(),uv:Ci.getInterpolation(co,Xa,uo,qa,Gf,$u,Wf,new bt),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Ya(n,e,t,i,s,r){dr.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(lo.x=r*dr.x-s*dr.y,lo.y=s*dr.x+r*dr.y):lo.copy(dr),n.copy(e),n.x+=lo.x,n.y+=lo.y,n.applyMatrix4(Xp)}var Xf=new he,qf=new Wt,Yf=new Wt,Z0=new he,$f=new Bt,$a=new he,Ku=new is,Kf=new Bt,Ju=new yo,Ao=class extends un{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Qu,this.bindMatrix=new Bt,this.bindMatrixInverse=new Bt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Fi),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,$a),this.boundingBox.expandByPoint($a)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new is),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,$a),this.boundingSphere.expandByPoint($a)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ku.copy(this.boundingSphere),Ku.applyMatrix4(s),e.ray.intersectsSphere(Ku)!==!1&&(Kf.copy(s).invert(),Ju.copy(e.ray).applyMatrix4(Kf),!(this.boundingBox!==null&&Ju.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Ju)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Wt,t=this.geometry.attributes.skinWeight;for(let i=0,s=t.count;i<s;i++){e.fromBufferAttribute(t,i);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Qu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Cp?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,s=this.geometry;qf.fromBufferAttribute(s.attributes.skinIndex,e),Yf.fromBufferAttribute(s.attributes.skinWeight,e),Xf.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=Yf.getComponent(r);if(o!==0){let a=qf.getComponent(r);$f.multiplyMatrices(i.bones[a].matrixWorld,i.boneInverses[a]),t.addScaledVector(Z0.copy(Xf).applyMatrix4($f),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},xr=class extends an{constructor(){super(),this.isBone=!0,this.type="Bone"}},br=class extends Mn{constructor(e=null,t=1,i=1,s,r,o,a,l,c=Cn,u=Cn,d,h){super(null,o,a,l,c,u,s,r,d,h),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Jf=new Bt,j0=new Bt,Ro=class n{constructor(e=[],t=[]){this.uuid=Pi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new Bt)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new Bt;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:j0;Jf.multiplyMatrices(a,t[r]),Jf.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new br(t,e,e,zn,si);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,s=e.bones.length;i<s;i++){let r=e.bones[i],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new xr),this.bones.push(o),this.boneInverses.push(new Bt().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=i[s];e.boneInverses.push(a.toArray())}return e}};var Zu=new he,Q0=new he,ev=new St,hi=class{constructor(e=new he(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Zu.subVectors(i,t).cross(Q0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Zu),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||ev.getNormalMatrix(e),s=this.coplanarPoint(Zu).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},bs=new is,tv=new bt(.5,.5),Ka=new he,Sr=class{constructor(e=new hi,t=new hi,i=new hi,s=new hi,r=new hi,o=new hi){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=ti,i=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],d=r[5],h=r[6],p=r[7],g=r[8],x=r[9],m=r[10],f=r[11],M=r[12],_=r[13],v=r[14],R=r[15];if(s[0].setComponents(c-o,p-u,f-g,R-M).normalize(),s[1].setComponents(c+o,p+u,f+g,R+M).normalize(),s[2].setComponents(c+a,p+d,f+x,R+_).normalize(),s[3].setComponents(c-a,p-d,f-x,R-_).normalize(),i)s[4].setComponents(l,h,m,v).normalize(),s[5].setComponents(c-l,p-h,f-m,R-v).normalize();else if(s[4].setComponents(c-l,p-h,f-m,R-v).normalize(),t===ti)s[5].setComponents(c+l,p+h,f+m,R+v).normalize();else if(t===po)s[5].setComponents(l,h,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),bs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),bs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(bs)}intersectsSprite(e){bs.center.set(0,0,0);let t=tv.distanceTo(e.center);return bs.radius=.7071067811865476+t,bs.applyMatrix4(e.matrixWorld),this.intersectsSphere(bs)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Ka.x=s.normal.x>0?e.max.x:e.min.x,Ka.y=s.normal.y>0?e.max.y:e.min.y,Ka.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ka)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Co=class extends Mn{constructor(e,t,i,s,r,o,a,l,c){super(e,t,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Po=class extends Mn{constructor(e,t,i=cs,s,r,o,a=Cn,l=Cn,c,u=mr,d=1){if(u!==mr&&u!==Er)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:d};super(h,s,r,o,a,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new yr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Io=class extends Mn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Do=class n extends wn{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],d=[],h=[],p=[],g=0,x=[],m=i/2,f=0;M(),o===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(u),this.setAttribute("position",new nn(d,3)),this.setAttribute("normal",new nn(h,3)),this.setAttribute("uv",new nn(p,2));function M(){let v=new he,R=new he,I=0,P=(t-e)/i;for(let A=0;A<=r;A++){let y=[],b=A/r,F=b*(t-e)+e;for(let V=0;V<=s;V++){let N=V/s,O=N*l+a,X=Math.sin(O),L=Math.cos(O);R.x=F*X,R.y=-b*i+m,R.z=F*L,d.push(R.x,R.y,R.z),v.set(X,P,L).normalize(),h.push(v.x,v.y,v.z),p.push(N,1-b),y.push(g++)}x.push(y)}for(let A=0;A<s;A++)for(let y=0;y<r;y++){let b=x[y][A],F=x[y+1][A],V=x[y+1][A+1],N=x[y][A+1];(e>0||y!==0)&&(u.push(b,F,N),I+=3),(t>0||y!==r-1)&&(u.push(F,V,N),I+=3)}c.addGroup(f,I,0),f+=I}function _(v){let R=g,I=new bt,P=new he,A=0,y=v===!0?e:t,b=v===!0?1:-1;for(let V=1;V<=s;V++)d.push(0,m*b,0),h.push(0,b,0),p.push(.5,.5),g++;let F=g;for(let V=0;V<=s;V++){let O=V/s*l+a,X=Math.cos(O),L=Math.sin(O);P.x=y*L,P.y=m*b,P.z=y*X,d.push(P.x,P.y,P.z),h.push(0,b,0),I.x=X*.5+.5,I.y=L*.5*b+.5,p.push(I.x,I.y),g++}for(let V=0;V<s;V++){let N=R+V,O=F+V;v===!0?u.push(O,O+1,N):u.push(O+1,O,N),A+=3}c.addGroup(f,A,v===!0?1:2),f+=A}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var uc=class n extends wn{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],o=[];a(s),c(i),u(),this.setAttribute("position",new nn(r,3)),this.setAttribute("normal",new nn(r.slice(),3)),this.setAttribute("uv",new nn(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(M){let _=new he,v=new he,R=new he;for(let I=0;I<t.length;I+=3)p(t[I+0],_),p(t[I+1],v),p(t[I+2],R),l(_,v,R,M)}function l(M,_,v,R){let I=R+1,P=[];for(let A=0;A<=I;A++){P[A]=[];let y=M.clone().lerp(v,A/I),b=_.clone().lerp(v,A/I),F=I-A;for(let V=0;V<=F;V++)V===0&&A===I?P[A][V]=y:P[A][V]=y.clone().lerp(b,V/F)}for(let A=0;A<I;A++)for(let y=0;y<2*(I-A)-1;y++){let b=Math.floor(y/2);y%2===0?(h(P[A][b+1]),h(P[A+1][b]),h(P[A][b])):(h(P[A][b+1]),h(P[A+1][b+1]),h(P[A+1][b]))}}function c(M){let _=new he;for(let v=0;v<r.length;v+=3)_.x=r[v+0],_.y=r[v+1],_.z=r[v+2],_.normalize().multiplyScalar(M),r[v+0]=_.x,r[v+1]=_.y,r[v+2]=_.z}function u(){let M=new he;for(let _=0;_<r.length;_+=3){M.x=r[_+0],M.y=r[_+1],M.z=r[_+2];let v=m(M)/2/Math.PI+.5,R=f(M)/Math.PI+.5;o.push(v,1-R)}g(),d()}function d(){for(let M=0;M<o.length;M+=6){let _=o[M+0],v=o[M+2],R=o[M+4],I=Math.max(_,v,R),P=Math.min(_,v,R);I>.9&&P<.1&&(_<.2&&(o[M+0]+=1),v<.2&&(o[M+2]+=1),R<.2&&(o[M+4]+=1))}}function h(M){r.push(M.x,M.y,M.z)}function p(M,_){let v=M*3;_.x=e[v+0],_.y=e[v+1],_.z=e[v+2]}function g(){let M=new he,_=new he,v=new he,R=new he,I=new bt,P=new bt,A=new bt;for(let y=0,b=0;y<r.length;y+=9,b+=6){M.set(r[y+0],r[y+1],r[y+2]),_.set(r[y+3],r[y+4],r[y+5]),v.set(r[y+6],r[y+7],r[y+8]),I.set(o[b+0],o[b+1]),P.set(o[b+2],o[b+3]),A.set(o[b+4],o[b+5]),R.copy(M).add(_).add(v).divideScalar(3);let F=m(R);x(I,b+0,M,F),x(P,b+2,_,F),x(A,b+4,v,F)}}function x(M,_,v,R){R<0&&M.x===1&&(o[_]=M.x-1),v.x===0&&v.z===0&&(o[_]=R/2/Math.PI+.5)}function m(M){return Math.atan2(M.z,-M.x)}function f(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}};var Lo=class n extends uc{constructor(e=1,t=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Uo=class n extends wn{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),l=Math.floor(s),c=a+1,u=l+1,d=e/a,h=t/l,p=[],g=[],x=[],m=[];for(let f=0;f<u;f++){let M=f*h-o;for(let _=0;_<c;_++){let v=_*d-r;g.push(v,-M,0),x.push(0,0,1),m.push(_/a),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let M=0;M<a;M++){let _=M+c*f,v=M+c*(f+1),R=M+1+c*(f+1),I=M+1+c*f;p.push(_,v,I),p.push(v,R,I)}this.setIndex(p),this.setAttribute("position",new nn(g,3)),this.setAttribute("normal",new nn(x,3)),this.setAttribute("uv",new nn(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var Fo=class n extends wn{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],l=[],c=[],u=new he,d=new he,h=new he;for(let p=0;p<=i;p++)for(let g=0;g<=s;g++){let x=g/s*r,m=p/i*Math.PI*2;d.x=(e+t*Math.cos(m))*Math.cos(x),d.y=(e+t*Math.cos(m))*Math.sin(x),d.z=t*Math.sin(m),a.push(d.x,d.y,d.z),u.x=e*Math.cos(x),u.y=e*Math.sin(x),h.subVectors(d,u).normalize(),l.push(h.x,h.y,h.z),c.push(g/s),c.push(p/i)}for(let p=1;p<=i;p++)for(let g=1;g<=s;g++){let x=(s+1)*p+g-1,m=(s+1)*(p-1)+g-1,f=(s+1)*(p-1)+g,M=(s+1)*p+g;o.push(x,m,M),o.push(m,f,M)}this.setIndex(o),this.setAttribute("position",new nn(a,3)),this.setAttribute("normal",new nn(l,3)),this.setAttribute("uv",new nn(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var As=class extends Ni{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Tt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Tt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Sh,this.normalScale=new bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ni,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var hc=class extends Ni{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ip,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},dc=class extends Ni{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ja(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function nv(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Rs=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},fc=class extends Rs{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:eh,endingEnd:eh}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case th:r=e,a=2*t-i;break;case nh:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case th:o=e,l=2*i-t;break;case nh:o=1,l=i+s[1]-s[0];break;default:o=e-1,l=t}let c=(i-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-i),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,p=this._weightNext,g=(i-t)/(s-t),x=g*g,m=x*g,f=-h*m+2*h*x-h*g,M=(1+h)*m+(-1.5-2*h)*x+(-.5+h)*g+1,_=(-1-p)*m+(1.5+p)*x+.5*g,v=p*m-p*x;for(let R=0;R!==a;++R)r[R]=f*o[u+R]+M*o[c+R]+_*o[l+R]+v*o[d+R];return r}},pc=class extends Rs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(i-t)/(s-t),d=1-u;for(let h=0;h!==a;++h)r[h]=o[c+h]*d+o[l+h]*u;return r}},mc=class extends Rs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},On=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ja(t,this.TimeBufferType),this.values=Ja(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Ja(e.times,Array),values:Ja(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new mc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new pc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new fc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case ho:t=this.InterpolantFactoryMethodDiscrete;break;case tc:t=this.InterpolantFactoryMethodLinear;break;case Za:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ho;case this.InterpolantFactoryMethodLinear:return tc;case this.InterpolantFactoryMethodSmooth:return Za}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&nv(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Za,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(s)l=!0;else{let d=a*i,h=d-i,p=d+i;for(let g=0;g!==i;++g){let x=t[d+g];if(x!==t[h+g]||x!==t[p+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let d=a*i,h=o*i;for(let p=0;p!==i;++p)t[h+p]=t[d+p]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};On.prototype.ValueTypeName="";On.prototype.TimeBufferType=Float32Array;On.prototype.ValueBufferType=Float32Array;On.prototype.DefaultInterpolation=tc;var rs=class extends On{constructor(e,t,i){super(e,t,i)}};rs.prototype.ValueTypeName="bool";rs.prototype.ValueBufferType=Array;rs.prototype.DefaultInterpolation=ho;rs.prototype.InterpolantFactoryMethodLinear=void 0;rs.prototype.InterpolantFactoryMethodSmooth=void 0;var gc=class extends On{constructor(e,t,i,s){super(e,t,i,s)}};gc.prototype.ValueTypeName="color";var yc=class extends On{constructor(e,t,i,s){super(e,t,i,s)}};yc.prototype.ValueTypeName="number";var vc=class extends Rs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(s-t),c=e*a;for(let u=c+a;c!==u;c+=4)Ui.slerpFlat(r,0,o,c-a,o,c,l);return r}},No=class extends On{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new vc(this.times,this.values,this.getValueSize(),e)}};No.prototype.ValueTypeName="quaternion";No.prototype.InterpolantFactoryMethodSmooth=void 0;var os=class extends On{constructor(e,t,i){super(e,t,i)}};os.prototype.ValueTypeName="string";os.prototype.ValueBufferType=Array;os.prototype.DefaultInterpolation=ho;os.prototype.InterpolantFactoryMethodLinear=void 0;os.prototype.InterpolantFactoryMethodSmooth=void 0;var _c=class extends On{constructor(e,t,i,s){super(e,t,i,s)}};_c.prototype.ValueTypeName="vector";var xc=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){let d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=c.length;d<h;d+=2){let p=c[d],g=c[d+1];if(p.global&&(p.lastIndex=0),p.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},qp=new xc,bc=class{constructor(e){this.manager=e!==void 0?e:qp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};bc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Bo=class extends an{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Tt(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Oo=class extends Bo{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(an.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Tt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},ju=new Bt,Zf=new he,jf=new he,sh=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new bt(512,512),this.mapType=ii,this.map=null,this.mapPass=null,this.matrix=new Bt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Sr,this._frameExtents=new bt(1,1),this._viewportCount=1,this._viewports=[new Wt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;Zf.setFromMatrixPosition(e.matrixWorld),t.position.copy(Zf),jf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(jf),t.updateMatrixWorld(),ju.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ju,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(ju)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Cs=class extends bo{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},rh=class extends sh{constructor(){super(new Cs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ko=class extends Bo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(an.DEFAULT_UP),this.updateMatrix(),this.target=new an,this.shadow=new rh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Sc=class extends pn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Ah="\\[\\]\\.:\\/",iv=new RegExp("["+Ah+"]","g"),Rh="[^"+Ah+"]",sv="[^"+Ah.replace("\\.","")+"]",rv=/((?:WC+[\/:])*)/.source.replace("WC",Rh),ov=/(WCOD+)?/.source.replace("WCOD",sv),av=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Rh),cv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Rh),lv=new RegExp("^"+rv+ov+av+cv+"$"),uv=["material","materials","bones","map"],oh=class{constructor(e,t,i){let s=i||Xt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Xt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(iv,"")}static parseTrackName(e){let t=lv.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);uv.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=i(a.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Xt.Composite=oh;Xt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Xt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Xt.prototype.GetterByBindingType=[Xt.prototype._getValue_direct,Xt.prototype._getValue_array,Xt.prototype._getValue_arrayElement,Xt.prototype._getValue_toArray];Xt.prototype.SetterByBindingTypeAndVersioning=[[Xt.prototype._setValue_direct,Xt.prototype._setValue_direct_setNeedsUpdate,Xt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Xt.prototype._setValue_array,Xt.prototype._setValue_array_setNeedsUpdate,Xt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Xt.prototype._setValue_arrayElement,Xt.prototype._setValue_arrayElement_setNeedsUpdate,Xt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Xt.prototype._setValue_fromArray,Xt.prototype._setValue_fromArray_setNeedsUpdate,Xt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var jT=new Float32Array(1);function Ch(n,e,t,i){let s=hv(i);switch(t){case vh:return n*e;case xh:return n*e/s.components*s.byteLength;case Nc:return n*e/s.components*s.byteLength;case bh:return n*e*2/s.components*s.byteLength;case Bc:return n*e*2/s.components*s.byteLength;case _h:return n*e*3/s.components*s.byteLength;case zn:return n*e*4/s.components*s.byteLength;case Oc:return n*e*4/s.components*s.byteLength;case Go:case Wo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Xo:case qo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case zc:case Hc:return Math.max(n,16)*Math.max(e,8)/4;case kc:case Vc:return Math.max(n,8)*Math.max(e,8)/2;case Gc:case Wc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Xc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case qc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Yc:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case $c:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Kc:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Jc:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Zc:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case jc:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Qc:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case el:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case tl:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case nl:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case il:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case sl:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case rl:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case ol:case al:case cl:return Math.ceil(n/4)*Math.ceil(e/4)*16;case ll:case ul:return Math.ceil(n/4)*Math.ceil(e/4)*8;case hl:case dl:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function hv(n){switch(n){case ii:case ph:return{byteLength:1,components:1};case Mr:case mh:case wr:return{byteLength:2,components:1};case Uc:case Fc:return{byteLength:2,components:4};case cs:case Lc:case si:return{byteLength:4,components:1};case gh:case yh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function gm(){let n=null,e=!1,t=null,i=null;function s(r,o){t(r,o),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function fv(n){let e=new WeakMap;function t(a,l){let c=a.array,u=a.usage,d=c.byteLength,h=n.createBuffer();n.bindBuffer(l,h),n.bufferData(l,c,u),a.onUploadCallback();let p;if(c instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=n.SHORT;else if(c instanceof Uint32Array)p=n.UNSIGNED_INT;else if(c instanceof Int32Array)p=n.INT;else if(c instanceof Int8Array)p=n.BYTE;else if(c instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function i(a,l,c){let u=l.array,d=l.updateRanges;if(n.bindBuffer(c,a),d.length===0)n.bufferSubData(c,0,u);else{d.sort((p,g)=>p.start-g.start);let h=0;for(let p=1;p<d.length;p++){let g=d[h],x=d[p];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++h,d[h]=x)}d.length=h+1;for(let p=0,g=d.length;p<g;p++){let x=d[p];n.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var pv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,mv=`#ifdef USE_ALPHAHASH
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
#endif`,gv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,yv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,vv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,_v=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,xv=`#ifdef USE_AOMAP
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
#endif`,bv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Sv=`#ifdef USE_BATCHING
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
#endif`,Mv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,wv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Tv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ev=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Av=`#ifdef USE_IRIDESCENCE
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
#endif`,Rv=`#ifdef USE_BUMPMAP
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
#endif`,Cv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Pv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Iv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Dv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Lv=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Uv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Fv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Nv=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Bv=`#define PI 3.141592653589793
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
} // validated`,Ov=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,kv=`vec3 transformedNormal = objectNormal;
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
#endif`,zv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Vv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Hv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Gv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Wv="gl_FragColor = linearToOutputTexel( gl_FragColor );",Xv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,qv=`#ifdef USE_ENVMAP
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
#endif`,Yv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,$v=`#ifdef USE_ENVMAP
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
#endif`,Kv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Jv=`#ifdef USE_ENVMAP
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
#endif`,Zv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,jv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Qv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,e_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,t_=`#ifdef USE_GRADIENTMAP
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
}`,n_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,i_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,s_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,r_=`uniform bool receiveShadow;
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
#endif`,o_=`#ifdef USE_ENVMAP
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
#endif`,a_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,c_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,l_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,u_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,h_=`PhysicalMaterial material;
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
#endif`,d_=`struct PhysicalMaterial {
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
}`,f_=`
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
#endif`,p_=`#if defined( RE_IndirectDiffuse )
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
#endif`,m_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,g_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,y_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,v_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,__=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,x_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,b_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,S_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,M_=`#if defined( USE_POINTS_UV )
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
#endif`,w_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,T_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,E_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,A_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,R_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,C_=`#ifdef USE_MORPHTARGETS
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
#endif`,P_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,I_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,D_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,L_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,U_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,F_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,N_=`#ifdef USE_NORMALMAP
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
#endif`,B_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,O_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,k_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,z_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,V_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,H_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,G_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,W_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,X_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,q_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Y_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,$_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,K_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,J_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Z_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,j_=`float getShadowMask() {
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
}`,Q_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ex=`#ifdef USE_SKINNING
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
#endif`,tx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,nx=`#ifdef USE_SKINNING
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
#endif`,ix=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,sx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,rx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ox=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ax=`#ifdef USE_TRANSMISSION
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
#endif`,cx=`#ifdef USE_TRANSMISSION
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
#endif`,lx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ux=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,fx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,px=`uniform sampler2D t2D;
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
}`,mx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gx=`#ifdef ENVMAP_TYPE_CUBE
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
}`,yx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_x=`#include <common>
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
}`,xx=`#if DEPTH_PACKING == 3200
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
}`,bx=`#define DISTANCE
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
}`,Sx=`#define DISTANCE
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
}`,Mx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,wx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Tx=`uniform float scale;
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
}`,Ex=`uniform vec3 diffuse;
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
}`,Ax=`#include <common>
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
}`,Rx=`uniform vec3 diffuse;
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
}`,Cx=`#define LAMBERT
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
}`,Px=`#define LAMBERT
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
}`,Ix=`#define MATCAP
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
}`,Dx=`#define MATCAP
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
}`,Lx=`#define NORMAL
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
}`,Ux=`#define NORMAL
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
}`,Fx=`#define PHONG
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
}`,Nx=`#define PHONG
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
}`,Bx=`#define STANDARD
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
}`,Ox=`#define STANDARD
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
}`,kx=`#define TOON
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
}`,zx=`#define TOON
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
}`,Vx=`uniform float size;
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
}`,Hx=`uniform vec3 diffuse;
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
}`,Gx=`#include <common>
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
}`,Wx=`uniform vec3 color;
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
}`,Xx=`uniform float rotation;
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
}`,qx=`uniform vec3 diffuse;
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
}`,wt={alphahash_fragment:pv,alphahash_pars_fragment:mv,alphamap_fragment:gv,alphamap_pars_fragment:yv,alphatest_fragment:vv,alphatest_pars_fragment:_v,aomap_fragment:xv,aomap_pars_fragment:bv,batching_pars_vertex:Sv,batching_vertex:Mv,begin_vertex:wv,beginnormal_vertex:Tv,bsdfs:Ev,iridescence_fragment:Av,bumpmap_pars_fragment:Rv,clipping_planes_fragment:Cv,clipping_planes_pars_fragment:Pv,clipping_planes_pars_vertex:Iv,clipping_planes_vertex:Dv,color_fragment:Lv,color_pars_fragment:Uv,color_pars_vertex:Fv,color_vertex:Nv,common:Bv,cube_uv_reflection_fragment:Ov,defaultnormal_vertex:kv,displacementmap_pars_vertex:zv,displacementmap_vertex:Vv,emissivemap_fragment:Hv,emissivemap_pars_fragment:Gv,colorspace_fragment:Wv,colorspace_pars_fragment:Xv,envmap_fragment:qv,envmap_common_pars_fragment:Yv,envmap_pars_fragment:$v,envmap_pars_vertex:Kv,envmap_physical_pars_fragment:o_,envmap_vertex:Jv,fog_vertex:Zv,fog_pars_vertex:jv,fog_fragment:Qv,fog_pars_fragment:e_,gradientmap_pars_fragment:t_,lightmap_pars_fragment:n_,lights_lambert_fragment:i_,lights_lambert_pars_fragment:s_,lights_pars_begin:r_,lights_toon_fragment:a_,lights_toon_pars_fragment:c_,lights_phong_fragment:l_,lights_phong_pars_fragment:u_,lights_physical_fragment:h_,lights_physical_pars_fragment:d_,lights_fragment_begin:f_,lights_fragment_maps:p_,lights_fragment_end:m_,logdepthbuf_fragment:g_,logdepthbuf_pars_fragment:y_,logdepthbuf_pars_vertex:v_,logdepthbuf_vertex:__,map_fragment:x_,map_pars_fragment:b_,map_particle_fragment:S_,map_particle_pars_fragment:M_,metalnessmap_fragment:w_,metalnessmap_pars_fragment:T_,morphinstance_vertex:E_,morphcolor_vertex:A_,morphnormal_vertex:R_,morphtarget_pars_vertex:C_,morphtarget_vertex:P_,normal_fragment_begin:I_,normal_fragment_maps:D_,normal_pars_fragment:L_,normal_pars_vertex:U_,normal_vertex:F_,normalmap_pars_fragment:N_,clearcoat_normal_fragment_begin:B_,clearcoat_normal_fragment_maps:O_,clearcoat_pars_fragment:k_,iridescence_pars_fragment:z_,opaque_fragment:V_,packing:H_,premultiplied_alpha_fragment:G_,project_vertex:W_,dithering_fragment:X_,dithering_pars_fragment:q_,roughnessmap_fragment:Y_,roughnessmap_pars_fragment:$_,shadowmap_pars_fragment:K_,shadowmap_pars_vertex:J_,shadowmap_vertex:Z_,shadowmask_pars_fragment:j_,skinbase_vertex:Q_,skinning_pars_vertex:ex,skinning_vertex:tx,skinnormal_vertex:nx,specularmap_fragment:ix,specularmap_pars_fragment:sx,tonemapping_fragment:rx,tonemapping_pars_fragment:ox,transmission_fragment:ax,transmission_pars_fragment:cx,uv_pars_fragment:lx,uv_pars_vertex:ux,uv_vertex:hx,worldpos_vertex:dx,background_vert:fx,background_frag:px,backgroundCube_vert:mx,backgroundCube_frag:gx,cube_vert:yx,cube_frag:vx,depth_vert:_x,depth_frag:xx,distanceRGBA_vert:bx,distanceRGBA_frag:Sx,equirect_vert:Mx,equirect_frag:wx,linedashed_vert:Tx,linedashed_frag:Ex,meshbasic_vert:Ax,meshbasic_frag:Rx,meshlambert_vert:Cx,meshlambert_frag:Px,meshmatcap_vert:Ix,meshmatcap_frag:Dx,meshnormal_vert:Lx,meshnormal_frag:Ux,meshphong_vert:Fx,meshphong_frag:Nx,meshphysical_vert:Bx,meshphysical_frag:Ox,meshtoon_vert:kx,meshtoon_frag:zx,points_vert:Vx,points_frag:Hx,shadow_vert:Gx,shadow_frag:Wx,sprite_vert:Xx,sprite_frag:qx},et={common:{diffuse:{value:new Tt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new St},alphaMap:{value:null},alphaMapTransform:{value:new St},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new St}},envmap:{envMap:{value:null},envMapRotation:{value:new St},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new St}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new St}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new St},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new St},normalScale:{value:new bt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new St},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new St}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new St}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new St}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Tt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Tt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new St},alphaTest:{value:0},uvTransform:{value:new St}},sprite:{diffuse:{value:new Tt(16777215)},opacity:{value:1},center:{value:new bt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new St},alphaMap:{value:null},alphaMapTransform:{value:new St},alphaTest:{value:0}}},mi={basic:{uniforms:mn([et.common,et.specularmap,et.envmap,et.aomap,et.lightmap,et.fog]),vertexShader:wt.meshbasic_vert,fragmentShader:wt.meshbasic_frag},lambert:{uniforms:mn([et.common,et.specularmap,et.envmap,et.aomap,et.lightmap,et.emissivemap,et.bumpmap,et.normalmap,et.displacementmap,et.fog,et.lights,{emissive:{value:new Tt(0)}}]),vertexShader:wt.meshlambert_vert,fragmentShader:wt.meshlambert_frag},phong:{uniforms:mn([et.common,et.specularmap,et.envmap,et.aomap,et.lightmap,et.emissivemap,et.bumpmap,et.normalmap,et.displacementmap,et.fog,et.lights,{emissive:{value:new Tt(0)},specular:{value:new Tt(1118481)},shininess:{value:30}}]),vertexShader:wt.meshphong_vert,fragmentShader:wt.meshphong_frag},standard:{uniforms:mn([et.common,et.envmap,et.aomap,et.lightmap,et.emissivemap,et.bumpmap,et.normalmap,et.displacementmap,et.roughnessmap,et.metalnessmap,et.fog,et.lights,{emissive:{value:new Tt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:wt.meshphysical_vert,fragmentShader:wt.meshphysical_frag},toon:{uniforms:mn([et.common,et.aomap,et.lightmap,et.emissivemap,et.bumpmap,et.normalmap,et.displacementmap,et.gradientmap,et.fog,et.lights,{emissive:{value:new Tt(0)}}]),vertexShader:wt.meshtoon_vert,fragmentShader:wt.meshtoon_frag},matcap:{uniforms:mn([et.common,et.bumpmap,et.normalmap,et.displacementmap,et.fog,{matcap:{value:null}}]),vertexShader:wt.meshmatcap_vert,fragmentShader:wt.meshmatcap_frag},points:{uniforms:mn([et.points,et.fog]),vertexShader:wt.points_vert,fragmentShader:wt.points_frag},dashed:{uniforms:mn([et.common,et.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:wt.linedashed_vert,fragmentShader:wt.linedashed_frag},depth:{uniforms:mn([et.common,et.displacementmap]),vertexShader:wt.depth_vert,fragmentShader:wt.depth_frag},normal:{uniforms:mn([et.common,et.bumpmap,et.normalmap,et.displacementmap,{opacity:{value:1}}]),vertexShader:wt.meshnormal_vert,fragmentShader:wt.meshnormal_frag},sprite:{uniforms:mn([et.sprite,et.fog]),vertexShader:wt.sprite_vert,fragmentShader:wt.sprite_frag},background:{uniforms:{uvTransform:{value:new St},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:wt.background_vert,fragmentShader:wt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new St}},vertexShader:wt.backgroundCube_vert,fragmentShader:wt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:wt.cube_vert,fragmentShader:wt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:wt.equirect_vert,fragmentShader:wt.equirect_frag},distanceRGBA:{uniforms:mn([et.common,et.displacementmap,{referencePosition:{value:new he},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:wt.distanceRGBA_vert,fragmentShader:wt.distanceRGBA_frag},shadow:{uniforms:mn([et.lights,et.fog,{color:{value:new Tt(0)},opacity:{value:1}}]),vertexShader:wt.shadow_vert,fragmentShader:wt.shadow_frag}};mi.physical={uniforms:mn([mi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new St},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new St},clearcoatNormalScale:{value:new bt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new St},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new St},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new St},sheen:{value:0},sheenColor:{value:new Tt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new St},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new St},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new St},transmissionSamplerSize:{value:new bt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new St},attenuationDistance:{value:0},attenuationColor:{value:new Tt(0)},specularColor:{value:new Tt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new St},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new St},anisotropyVector:{value:new bt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new St}}]),vertexShader:wt.meshphysical_vert,fragmentShader:wt.meshphysical_frag};var fl={r:0,b:0,g:0},Ls=new ni,Yx=new Bt;function $x(n,e,t,i,s,r,o){let a=new Tt(0),l=r===!0?0:1,c,u,d=null,h=0,p=null;function g(_){let v=_.isScene===!0?_.background:null;return v&&v.isTexture&&(v=(_.backgroundBlurriness>0?t:e).get(v)),v}function x(_){let v=!1,R=g(_);R===null?f(a,l):R&&R.isColor&&(f(R,1),v=!0);let I=n.xr.getEnvironmentBlendMode();I==="additive"?i.buffers.color.setClear(0,0,0,1,o):I==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(_,v){let R=g(v);R&&(R.isCubeTexture||R.mapping===Vo)?(u===void 0&&(u=new un(new ss(1,1,1),new Pn({name:"BackgroundCubeMaterial",uniforms:Ds(mi.backgroundCube.uniforms),vertexShader:mi.backgroundCube.vertexShader,fragmentShader:mi.backgroundCube.fragmentShader,side:Tn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(I,P,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),Ls.copy(v.backgroundRotation),Ls.x*=-1,Ls.y*=-1,Ls.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(Ls.y*=-1,Ls.z*=-1),u.material.uniforms.envMap.value=R,u.material.uniforms.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Yx.makeRotationFromEuler(Ls)),u.material.toneMapped=Ft.getTransfer(R.colorSpace)!==kt,(d!==R||h!==R.version||p!==n.toneMapping)&&(u.material.needsUpdate=!0,d=R,h=R.version,p=n.toneMapping),u.layers.enableAll(),_.unshift(u,u.geometry,u.material,0,0,null)):R&&R.isTexture&&(c===void 0&&(c=new un(new Uo(2,2),new Pn({name:"BackgroundMaterial",uniforms:Ds(mi.background.uniforms),vertexShader:mi.background.vertexShader,fragmentShader:mi.background.fragmentShader,side:Di,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=R,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=Ft.getTransfer(R.colorSpace)!==kt,R.matrixAutoUpdate===!0&&R.updateMatrix(),c.material.uniforms.uvTransform.value.copy(R.matrix),(d!==R||h!==R.version||p!==n.toneMapping)&&(c.material.needsUpdate=!0,d=R,h=R.version,p=n.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function f(_,v){_.getRGB(fl,Eh(n)),i.buffers.color.setClear(fl.r,fl.g,fl.b,v,o)}function M(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,v=1){a.set(_),l=v,f(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(_){l=_,f(a,l)},render:x,addToRenderList:m,dispose:M}}function Kx(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=h(null),r=s,o=!1;function a(b,F,V,N,O){let X=!1,L=d(N,V,F);r!==L&&(r=L,c(r.object)),X=p(b,N,V,O),X&&g(b,N,V,O),O!==null&&e.update(O,n.ELEMENT_ARRAY_BUFFER),(X||o)&&(o=!1,v(b,F,V,N),O!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(O).buffer))}function l(){return n.createVertexArray()}function c(b){return n.bindVertexArray(b)}function u(b){return n.deleteVertexArray(b)}function d(b,F,V){let N=V.wireframe===!0,O=i[b.id];O===void 0&&(O={},i[b.id]=O);let X=O[F.id];X===void 0&&(X={},O[F.id]=X);let L=X[N];return L===void 0&&(L=h(l()),X[N]=L),L}function h(b){let F=[],V=[],N=[];for(let O=0;O<t;O++)F[O]=0,V[O]=0,N[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:V,attributeDivisors:N,object:b,attributes:{},index:null}}function p(b,F,V,N){let O=r.attributes,X=F.attributes,L=0,G=V.getAttributes();for(let k in G)if(G[k].location>=0){let ie=O[k],Me=X[k];if(Me===void 0&&(k==="instanceMatrix"&&b.instanceMatrix&&(Me=b.instanceMatrix),k==="instanceColor"&&b.instanceColor&&(Me=b.instanceColor)),ie===void 0||ie.attribute!==Me||Me&&ie.data!==Me.data)return!0;L++}return r.attributesNum!==L||r.index!==N}function g(b,F,V,N){let O={},X=F.attributes,L=0,G=V.getAttributes();for(let k in G)if(G[k].location>=0){let ie=X[k];ie===void 0&&(k==="instanceMatrix"&&b.instanceMatrix&&(ie=b.instanceMatrix),k==="instanceColor"&&b.instanceColor&&(ie=b.instanceColor));let Me={};Me.attribute=ie,ie&&ie.data&&(Me.data=ie.data),O[k]=Me,L++}r.attributes=O,r.attributesNum=L,r.index=N}function x(){let b=r.newAttributes;for(let F=0,V=b.length;F<V;F++)b[F]=0}function m(b){f(b,0)}function f(b,F){let V=r.newAttributes,N=r.enabledAttributes,O=r.attributeDivisors;V[b]=1,N[b]===0&&(n.enableVertexAttribArray(b),N[b]=1),O[b]!==F&&(n.vertexAttribDivisor(b,F),O[b]=F)}function M(){let b=r.newAttributes,F=r.enabledAttributes;for(let V=0,N=F.length;V<N;V++)F[V]!==b[V]&&(n.disableVertexAttribArray(V),F[V]=0)}function _(b,F,V,N,O,X,L){L===!0?n.vertexAttribIPointer(b,F,V,O,X):n.vertexAttribPointer(b,F,V,N,O,X)}function v(b,F,V,N){x();let O=N.attributes,X=V.getAttributes(),L=F.defaultAttributeValues;for(let G in X){let k=X[G];if(k.location>=0){let Y=O[G];if(Y===void 0&&(G==="instanceMatrix"&&b.instanceMatrix&&(Y=b.instanceMatrix),G==="instanceColor"&&b.instanceColor&&(Y=b.instanceColor)),Y!==void 0){let ie=Y.normalized,Me=Y.itemSize,_e=e.get(Y);if(_e===void 0)continue;let Ke=_e.buffer,xe=_e.type,Be=_e.bytesPerElement,de=xe===n.INT||xe===n.UNSIGNED_INT||Y.gpuType===Lc;if(Y.isInterleavedBufferAttribute){let ve=Y.data,Le=ve.stride,ke=Y.offset;if(ve.isInstancedInterleavedBuffer){for(let $=0;$<k.locationSize;$++)f(k.location+$,ve.meshPerAttribute);b.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=ve.meshPerAttribute*ve.count)}else for(let $=0;$<k.locationSize;$++)m(k.location+$);n.bindBuffer(n.ARRAY_BUFFER,Ke);for(let $=0;$<k.locationSize;$++)_(k.location+$,Me/k.locationSize,xe,ie,Le*Be,(ke+Me/k.locationSize*$)*Be,de)}else{if(Y.isInstancedBufferAttribute){for(let ve=0;ve<k.locationSize;ve++)f(k.location+ve,Y.meshPerAttribute);b.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let ve=0;ve<k.locationSize;ve++)m(k.location+ve);n.bindBuffer(n.ARRAY_BUFFER,Ke);for(let ve=0;ve<k.locationSize;ve++)_(k.location+ve,Me/k.locationSize,xe,ie,Me*Be,Me/k.locationSize*ve*Be,de)}}else if(L!==void 0){let ie=L[G];if(ie!==void 0)switch(ie.length){case 2:n.vertexAttrib2fv(k.location,ie);break;case 3:n.vertexAttrib3fv(k.location,ie);break;case 4:n.vertexAttrib4fv(k.location,ie);break;default:n.vertexAttrib1fv(k.location,ie)}}}}M()}function R(){A();for(let b in i){let F=i[b];for(let V in F){let N=F[V];for(let O in N)u(N[O].object),delete N[O];delete F[V]}delete i[b]}}function I(b){if(i[b.id]===void 0)return;let F=i[b.id];for(let V in F){let N=F[V];for(let O in N)u(N[O].object),delete N[O];delete F[V]}delete i[b.id]}function P(b){for(let F in i){let V=i[F];if(V[b.id]===void 0)continue;let N=V[b.id];for(let O in N)u(N[O].object),delete N[O];delete V[b.id]}}function A(){y(),o=!0,r!==s&&(r=s,c(r.object))}function y(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:A,resetDefaultState:y,dispose:R,releaseStatesOfGeometry:I,releaseStatesOfProgram:P,initAttributes:x,enableAttribute:m,disableUnusedAttributes:M}}function Jx(n,e,t){let i;function s(c){i=c}function r(c,u){n.drawArrays(i,c,u),t.update(u,i,1)}function o(c,u,d){d!==0&&(n.drawArraysInstanced(i,c,u,d),t.update(u,i,d))}function a(c,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,u,0,d);let p=0;for(let g=0;g<d;g++)p+=u[g];t.update(p,i,1)}function l(c,u,d,h){if(d===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)o(c[g],u[g],h[g]);else{p.multiDrawArraysInstancedWEBGL(i,c,0,u,0,h,0,d);let g=0;for(let x=0;x<d;x++)g+=u[x]*h[x];t.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Zx(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let P=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(P){return!(P!==zn&&i.convert(P)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(P){let A=P===wr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(P!==ii&&i.convert(P)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==si&&!A)}function l(P){if(P==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let d=t.logarithmicDepthBuffer===!0,h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),f=n.getParameter(n.MAX_VERTEX_ATTRIBS),M=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),_=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),R=g>0,I=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:p,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:M,maxVaryings:_,maxFragmentUniforms:v,vertexTextures:R,maxSamples:I}}function jx(n){let e=this,t=null,i=0,s=!1,r=!1,o=new hi,a=new St,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let p=d.length!==0||h||i!==0||s;return s=h,i=d.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){t=u(d,h,0)},this.setState=function(d,h,p){let g=d.clippingPlanes,x=d.clipIntersection,m=d.clipShadows,f=n.get(d);if(!s||g===null||g.length===0||r&&!m)r?u(null):c();else{let M=r?0:i,_=M*4,v=f.clippingState||null;l.value=v,v=u(g,h,_,p);for(let R=0;R!==_;++R)v[R]=t[R];f.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(d,h,p,g){let x=d!==null?d.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let f=p+x*4,M=h.matrixWorldInverse;a.getNormalMatrix(M),(m===null||m.length<f)&&(m=new Float32Array(f));for(let _=0,v=p;_!==x;++_,v+=4)o.copy(d[_]).applyMatrix4(M,a),o.normal.toArray(m,v),m[v+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function Qx(n){let e=new WeakMap;function t(o,a){return a===Pc?o.mapping=Ps:a===Ic&&(o.mapping=Is),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Pc||a===Ic)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new cc(l.height);return c.fromEquirectangularTexture(n,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var Rr=4,Yp=[.125,.215,.35,.446,.526,.582],Ns=20,Ph=new Cs,$p=new Tt,Ih=null,Dh=0,Lh=0,Uh=!1,Fs=(1+Math.sqrt(5))/2,Ar=1/Fs,Kp=[new he(-Fs,Ar,0),new he(Fs,Ar,0),new he(-Ar,0,Fs),new he(Ar,0,Fs),new he(0,Fs,-Ar),new he(0,Fs,Ar),new he(-1,1,-1),new he(1,1,-1),new he(-1,1,1),new he(1,1,1)],eb=new he,gl=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100,r={}){let{size:o=256,position:a=eb}=r;Ih=this._renderer.getRenderTarget(),Dh=this._renderer.getActiveCubeFace(),Lh=this._renderer.getActiveMipmapLevel(),Uh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,s,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=jp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Zp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ih,Dh,Lh),this._renderer.xr.enabled=Uh,e.scissorTest=!1,pl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ps||e.mapping===Is?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ih=this._renderer.getRenderTarget(),Dh=this._renderer.getActiveCubeFace(),Lh=this._renderer.getActiveMipmapLevel(),Uh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Bn,minFilter:Bn,generateMipmaps:!1,type:wr,format:zn,colorSpace:Ts,depthBuffer:!1},s=Jp(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Jp(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=tb(r)),this._blurMaterial=nb(r,e,t)}return s}_compileMaterial(e){let t=new un(this._lodPlanes[0],e);this._renderer.compile(t,Ph)}_sceneToCubeUV(e,t,i,s,r){let l=new pn(90,1,t,i),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],d=this._renderer,h=d.autoClear,p=d.toneMapping;d.getClearColor($p),d.toneMapping=Oi,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(s),d.clearDepth(),d.setRenderTarget(null));let x=new Es({name:"PMREM.Background",side:Tn,depthWrite:!1,depthTest:!1}),m=new un(new ss,x),f=!1,M=e.background;M?M.isColor&&(x.color.copy(M),e.background=null,f=!0):(x.color.copy($p),f=!0);for(let _=0;_<6;_++){let v=_%3;v===0?(l.up.set(0,c[_],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+u[_],r.y,r.z)):v===1?(l.up.set(0,0,c[_]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+u[_],r.z)):(l.up.set(0,c[_],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+u[_]));let R=this._cubeSize;pl(s,v*R,_>2?R:0,R,R),d.setRenderTarget(s),f&&d.render(m,l),d.render(e,l)}m.geometry.dispose(),m.material.dispose(),d.toneMapping=p,d.autoClear=h,e.background=M}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===Ps||e.mapping===Is;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=jp()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Zp());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new un(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;pl(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(o,Ph)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Kp[(s-r-1)%Kp.length];this._blur(e,r-1,r,o,a)}t.autoClear=i}_blur(e,t,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,s,"latitudinal",r),this._halfBlur(o,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,d=new un(this._lodPlanes[s],c),h=c.uniforms,p=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Ns-1),x=r/g,m=isFinite(r)?1+Math.floor(u*x):Ns;m>Ns&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ns}`);let f=[],M=0;for(let P=0;P<Ns;++P){let A=P/x,y=Math.exp(-A*A/2);f.push(y),P===0?M+=y:P<m&&(M+=2*y)}for(let P=0;P<f.length;P++)f[P]=f[P]/M;h.envMap.value=e.texture,h.samples.value=m,h.weights.value=f,h.latitudinal.value=o==="latitudinal",a&&(h.poleAxis.value=a);let{_lodMax:_}=this;h.dTheta.value=g,h.mipInt.value=_-i;let v=this._sizeLods[s],R=3*v*(s>_-Rr?s-_+Rr:0),I=4*(this._cubeSize-v);pl(t,R,I,3*v,2*v),l.setRenderTarget(t),l.render(d,Ph)}};function tb(n){let e=[],t=[],i=[],s=n,r=n-Rr+1+Yp.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>n-Rr?l=Yp[o-n+Rr-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),u=-c,d=1+c,h=[u,u,d,u,d,d,u,u,d,d,u,d],p=6,g=6,x=3,m=2,f=1,M=new Float32Array(x*g*p),_=new Float32Array(m*g*p),v=new Float32Array(f*g*p);for(let I=0;I<p;I++){let P=I%3*2/3-1,A=I>2?0:-1,y=[P,A,0,P+2/3,A,0,P+2/3,A+1,0,P,A,0,P+2/3,A+1,0,P,A+1,0];M.set(y,x*g*I),_.set(h,m*g*I);let b=[I,I,I,I,I,I];v.set(b,f*g*I)}let R=new wn;R.setAttribute("position",new Jt(M,x)),R.setAttribute("uv",new Jt(_,m)),R.setAttribute("faceIndex",new Jt(v,f)),e.push(R),s>Rr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Jp(n,e,t){let i=new fi(n,e,t);return i.texture.mapping=Vo,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function pl(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function nb(n,e,t){let i=new Float32Array(Ns),s=new he(0,1,0);return new Pn({name:"SphericalGaussianBlur",defines:{n:Ns,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Wh(),fragmentShader:`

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
		`,blending:Bi,depthTest:!1,depthWrite:!1})}function Zp(){return new Pn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Wh(),fragmentShader:`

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
		`,blending:Bi,depthTest:!1,depthWrite:!1})}function jp(){return new Pn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Wh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Bi,depthTest:!1,depthWrite:!1})}function Wh(){return`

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
	`}function ib(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===Pc||l===Ic,u=l===Ps||l===Is;if(c||u){let d=e.get(a),h=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==h)return t===null&&(t=new gl(n)),d=c?t.fromEquirectangular(a,d):t.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),d.texture;if(d!==void 0)return d.texture;{let p=a.image;return c&&p&&p.height>0||u&&p&&s(p)?(t===null&&(t=new gl(n)),d=c?t.fromEquirectangular(a):t.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),a.addEventListener("dispose",r),d.texture):null}}}return a}function s(a){let l=0,c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function sb(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&gr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function rb(n,e,t,i){let s={},r=new WeakMap;function o(d){let h=d.target;h.index!==null&&e.remove(h.index);for(let g in h.attributes)e.remove(h.attributes[g]);h.removeEventListener("dispose",o),delete s[h.id];let p=r.get(h);p&&(e.remove(p),r.delete(h)),i.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function a(d,h){return s[h.id]===!0||(h.addEventListener("dispose",o),s[h.id]=!0,t.memory.geometries++),h}function l(d){let h=d.attributes;for(let p in h)e.update(h[p],n.ARRAY_BUFFER)}function c(d){let h=[],p=d.index,g=d.attributes.position,x=0;if(p!==null){let M=p.array;x=p.version;for(let _=0,v=M.length;_<v;_+=3){let R=M[_+0],I=M[_+1],P=M[_+2];h.push(R,I,I,P,P,R)}}else if(g!==void 0){let M=g.array;x=g.version;for(let _=0,v=M.length/3-1;_<v;_+=3){let R=_+0,I=_+1,P=_+2;h.push(R,I,I,P,P,R)}}else return;let m=new(Th(h)?xo:_o)(h,1);m.version=x;let f=r.get(d);f&&e.remove(f),r.set(d,m)}function u(d){let h=r.get(d);if(h){let p=d.index;p!==null&&h.version<p.version&&c(d)}else c(d);return r.get(d)}return{get:a,update:l,getWireframeAttribute:u}}function ob(n,e,t){let i;function s(h){i=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function l(h,p){n.drawElements(i,p,r,h*o),t.update(p,i,1)}function c(h,p,g){g!==0&&(n.drawElementsInstanced(i,p,r,h*o,g),t.update(p,i,g))}function u(h,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,r,h,0,g);let m=0;for(let f=0;f<g;f++)m+=p[f];t.update(m,i,1)}function d(h,p,g,x){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<h.length;f++)c(h[f]/o,p[f],x[f]);else{m.multiDrawElementsInstancedWEBGL(i,p,0,r,h,0,x,0,g);let f=0;for(let M=0;M<g;M++)f+=p[M]*x[M];t.update(f,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function ab(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function cb(n,e,t){let i=new WeakMap,s=new Wt;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=u!==void 0?u.length:0,h=i.get(a);if(h===void 0||h.count!==d){let y=function(){P.dispose(),i.delete(a),a.removeEventListener("dispose",y)};h!==void 0&&h.texture.dispose();let p=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],_=0;p===!0&&(_=1),g===!0&&(_=2),x===!0&&(_=3);let v=a.attributes.position.count*_,R=1;v>e.maxTextureSize&&(R=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let I=new Float32Array(v*R*4*d),P=new go(I,v,R,d);P.type=si,P.needsUpdate=!0;let A=_*4;for(let b=0;b<d;b++){let F=m[b],V=f[b],N=M[b],O=v*R*4*b;for(let X=0;X<F.count;X++){let L=X*A;p===!0&&(s.fromBufferAttribute(F,X),I[O+L+0]=s.x,I[O+L+1]=s.y,I[O+L+2]=s.z,I[O+L+3]=0),g===!0&&(s.fromBufferAttribute(V,X),I[O+L+4]=s.x,I[O+L+5]=s.y,I[O+L+6]=s.z,I[O+L+7]=0),x===!0&&(s.fromBufferAttribute(N,X),I[O+L+8]=s.x,I[O+L+9]=s.y,I[O+L+10]=s.z,I[O+L+11]=N.itemSize===4?s.w:1)}}h={count:d,texture:P,size:new bt(v,R)},i.set(a,h),a.addEventListener("dispose",y)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let p=0;for(let x=0;x<c.length;x++)p+=c[x];let g=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:r}}function lb(n,e,t,i){let s=new WeakMap;function r(l){let c=i.render.frame,u=l.geometry,d=e.get(l,u);if(s.get(d)!==c&&(e.update(d),s.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let h=l.skeleton;s.get(h)!==c&&(h.update(),s.set(h,c))}return d}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var ym=new Mn,Qp=new Po(1,1),vm=new go,_m=new oc,xm=new So,em=[],tm=[],nm=new Float32Array(16),im=new Float32Array(9),sm=new Float32Array(4);function Pr(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=em[s];if(r===void 0&&(r=new Float32Array(s),em[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function sn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function rn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function vl(n,e){let t=tm[e];t===void 0&&(t=new Int32Array(e),tm[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function ub(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function hb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(sn(t,e))return;n.uniform2fv(this.addr,e),rn(t,e)}}function db(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(sn(t,e))return;n.uniform3fv(this.addr,e),rn(t,e)}}function fb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(sn(t,e))return;n.uniform4fv(this.addr,e),rn(t,e)}}function pb(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(sn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),rn(t,e)}else{if(sn(t,i))return;sm.set(i),n.uniformMatrix2fv(this.addr,!1,sm),rn(t,i)}}function mb(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(sn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),rn(t,e)}else{if(sn(t,i))return;im.set(i),n.uniformMatrix3fv(this.addr,!1,im),rn(t,i)}}function gb(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(sn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),rn(t,e)}else{if(sn(t,i))return;nm.set(i),n.uniformMatrix4fv(this.addr,!1,nm),rn(t,i)}}function yb(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function vb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(sn(t,e))return;n.uniform2iv(this.addr,e),rn(t,e)}}function _b(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(sn(t,e))return;n.uniform3iv(this.addr,e),rn(t,e)}}function xb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(sn(t,e))return;n.uniform4iv(this.addr,e),rn(t,e)}}function bb(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Sb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(sn(t,e))return;n.uniform2uiv(this.addr,e),rn(t,e)}}function Mb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(sn(t,e))return;n.uniform3uiv(this.addr,e),rn(t,e)}}function wb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(sn(t,e))return;n.uniform4uiv(this.addr,e),rn(t,e)}}function Tb(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Qp.compareFunction=Mh,r=Qp):r=ym,t.setTexture2D(e||r,s)}function Eb(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||_m,s)}function Ab(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||xm,s)}function Rb(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||vm,s)}function Cb(n){switch(n){case 5126:return ub;case 35664:return hb;case 35665:return db;case 35666:return fb;case 35674:return pb;case 35675:return mb;case 35676:return gb;case 5124:case 35670:return yb;case 35667:case 35671:return vb;case 35668:case 35672:return _b;case 35669:case 35673:return xb;case 5125:return bb;case 36294:return Sb;case 36295:return Mb;case 36296:return wb;case 35678:case 36198:case 36298:case 36306:case 35682:return Tb;case 35679:case 36299:case 36307:return Eb;case 35680:case 36300:case 36308:case 36293:return Ab;case 36289:case 36303:case 36311:case 36292:return Rb}}function Pb(n,e){n.uniform1fv(this.addr,e)}function Ib(n,e){let t=Pr(e,this.size,2);n.uniform2fv(this.addr,t)}function Db(n,e){let t=Pr(e,this.size,3);n.uniform3fv(this.addr,t)}function Lb(n,e){let t=Pr(e,this.size,4);n.uniform4fv(this.addr,t)}function Ub(n,e){let t=Pr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Fb(n,e){let t=Pr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Nb(n,e){let t=Pr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Bb(n,e){n.uniform1iv(this.addr,e)}function Ob(n,e){n.uniform2iv(this.addr,e)}function kb(n,e){n.uniform3iv(this.addr,e)}function zb(n,e){n.uniform4iv(this.addr,e)}function Vb(n,e){n.uniform1uiv(this.addr,e)}function Hb(n,e){n.uniform2uiv(this.addr,e)}function Gb(n,e){n.uniform3uiv(this.addr,e)}function Wb(n,e){n.uniform4uiv(this.addr,e)}function Xb(n,e,t){let i=this.cache,s=e.length,r=vl(t,s);sn(i,r)||(n.uniform1iv(this.addr,r),rn(i,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||ym,r[o])}function qb(n,e,t){let i=this.cache,s=e.length,r=vl(t,s);sn(i,r)||(n.uniform1iv(this.addr,r),rn(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||_m,r[o])}function Yb(n,e,t){let i=this.cache,s=e.length,r=vl(t,s);sn(i,r)||(n.uniform1iv(this.addr,r),rn(i,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||xm,r[o])}function $b(n,e,t){let i=this.cache,s=e.length,r=vl(t,s);sn(i,r)||(n.uniform1iv(this.addr,r),rn(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||vm,r[o])}function Kb(n){switch(n){case 5126:return Pb;case 35664:return Ib;case 35665:return Db;case 35666:return Lb;case 35674:return Ub;case 35675:return Fb;case 35676:return Nb;case 5124:case 35670:return Bb;case 35667:case 35671:return Ob;case 35668:case 35672:return kb;case 35669:case 35673:return zb;case 5125:return Vb;case 36294:return Hb;case 36295:return Gb;case 36296:return Wb;case 35678:case 36198:case 36298:case 36306:case 35682:return Xb;case 35679:case 36299:case 36307:return qb;case 35680:case 36300:case 36308:case 36293:return Yb;case 36289:case 36303:case 36311:case 36292:return $b}}var Nh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Cb(t.type)}},Bh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Kb(t.type)}},Oh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},Fh=/(\w+)(\])?(\[|\.)?/g;function rm(n,e){n.seq.push(e),n.map[e.id]=e}function Jb(n,e,t){let i=n.name,s=i.length;for(Fh.lastIndex=0;;){let r=Fh.exec(i),o=Fh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){rm(t,c===void 0?new Nh(a,n,e):new Bh(a,n,e));break}else{let d=t.map[a];d===void 0&&(d=new Oh(a),rm(t,d)),t=d}}}var Cr=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);Jb(r,o,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function om(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var Zb=37297,jb=0;function Qb(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var am=new St;function eS(n){Ft._getMatrix(am,Ft.workingColorSpace,n);let e=`mat3( ${am.elements.map(t=>t.toFixed(4))} )`;switch(Ft.getTransfer(n)){case fo:return[e,"LinearTransferOETF"];case kt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function cm(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Qb(n.getShaderSource(e),a)}else return r}function tS(n,e){let t=eS(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function nS(n,e){let t;switch(e){case Sp:t="Linear";break;case Mp:t="Reinhard";break;case wp:t="Cineon";break;case Tp:t="ACESFilmic";break;case Ap:t="AgX";break;case Rp:t="Neutral";break;case Ep:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ml=new he;function iS(){Ft.getLuminanceCoefficients(ml);let n=ml.x.toFixed(4),e=ml.y.toFixed(4),t=ml.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function sS(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Yo).join(`
`)}function rS(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function oS(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Yo(n){return n!==""}function lm(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function um(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var aS=/^[ \t]*#include +<([\w\d./]+)>/gm;function kh(n){return n.replace(aS,lS)}var cS=new Map;function lS(n,e){let t=wt[e];if(t===void 0){let i=cS.get(e);if(i!==void 0)t=wt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return kh(t)}var uS=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function hm(n){return n.replace(uS,hS)}function hS(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function dm(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function dS(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===ch?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===tp?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===pi&&(e="SHADOWMAP_TYPE_VSM"),e}function fS(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Ps:case Is:e="ENVMAP_TYPE_CUBE";break;case Vo:e="ENVMAP_TYPE_CUBE_UV";break}return e}function pS(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Is:e="ENVMAP_MODE_REFRACTION";break}return e}function mS(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case hh:e="ENVMAP_BLENDING_MULTIPLY";break;case xp:e="ENVMAP_BLENDING_MIX";break;case bp:e="ENVMAP_BLENDING_ADD";break}return e}function gS(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function yS(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=dS(t),c=fS(t),u=pS(t),d=mS(t),h=gS(t),p=sS(t),g=rS(r),x=s.createProgram(),m,f,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Yo).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Yo).join(`
`),f.length>0&&(f+=`
`)):(m=[dm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Yo).join(`
`),f=[dm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Oi?"#define TONE_MAPPING":"",t.toneMapping!==Oi?wt.tonemapping_pars_fragment:"",t.toneMapping!==Oi?nS("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",wt.colorspace_pars_fragment,tS("linearToOutputTexel",t.outputColorSpace),iS(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Yo).join(`
`)),o=kh(o),o=lm(o,t),o=um(o,t),a=kh(a),a=lm(a,t),a=um(a,t),o=hm(o),a=hm(a),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",t.glslVersion===wh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===wh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let _=M+m+o,v=M+f+a,R=om(s,s.VERTEX_SHADER,_),I=om(s,s.FRAGMENT_SHADER,v);s.attachShader(x,R),s.attachShader(x,I),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function P(F){if(n.debug.checkShaderErrors){let V=s.getProgramInfoLog(x)||"",N=s.getShaderInfoLog(R)||"",O=s.getShaderInfoLog(I)||"",X=V.trim(),L=N.trim(),G=O.trim(),k=!0,Y=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(k=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,R,I);else{let ie=cm(s,R,"vertex"),Me=cm(s,I,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+F.name+`
Material Type: `+F.type+`

Program Info Log: `+X+`
`+ie+`
`+Me)}else X!==""?console.warn("THREE.WebGLProgram: Program Info Log:",X):(L===""||G==="")&&(Y=!1);Y&&(F.diagnostics={runnable:k,programLog:X,vertexShader:{log:L,prefix:m},fragmentShader:{log:G,prefix:f}})}s.deleteShader(R),s.deleteShader(I),A=new Cr(s,x),y=oS(s,x)}let A;this.getUniforms=function(){return A===void 0&&P(this),A};let y;this.getAttributes=function(){return y===void 0&&P(this),y};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(x,Zb)),b},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=jb++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=R,this.fragmentShader=I,this}var vS=0,zh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Vh(e),t.set(e,i)),i}},Vh=class{constructor(e){this.id=vS++,this.code=e,this.usedTimes=0}};function _S(n,e,t,i,s,r,o){let a=new vo,l=new zh,c=new Set,u=[],d=s.logarithmicDepthBuffer,h=s.vertexTextures,p=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(y){return c.add(y),y===0?"uv":`uv${y}`}function m(y,b,F,V,N){let O=V.fog,X=N.geometry,L=y.isMeshStandardMaterial?V.environment:null,G=(y.isMeshStandardMaterial?t:e).get(y.envMap||L),k=G&&G.mapping===Vo?G.image.height:null,Y=g[y.type];y.precision!==null&&(p=s.getMaxPrecision(y.precision),p!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",p,"instead."));let ie=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,Me=ie!==void 0?ie.length:0,_e=0;X.morphAttributes.position!==void 0&&(_e=1),X.morphAttributes.normal!==void 0&&(_e=2),X.morphAttributes.color!==void 0&&(_e=3);let Ke,xe,Be,de;if(Y){let ut=mi[Y];Ke=ut.vertexShader,xe=ut.fragmentShader}else Ke=y.vertexShader,xe=y.fragmentShader,l.update(y),Be=l.getVertexShaderID(y),de=l.getFragmentShaderID(y);let ve=n.getRenderTarget(),Le=n.state.buffers.depth.getReversed(),ke=N.isInstancedMesh===!0,$=N.isBatchedMesh===!0,Se=!!y.map,ye=!!y.matcap,w=!!G,ce=!!y.aoMap,Ee=!!y.lightMap,z=!!y.bumpMap,J=!!y.normalMap,te=!!y.displacementMap,oe=!!y.emissiveMap,Oe=!!y.metalnessMap,Pe=!!y.roughnessMap,Ze=y.anisotropy>0,U=y.clearcoat>0,T=y.dispersion>0,j=y.iridescence>0,H=y.sheen>0,se=y.transmission>0,ne=Ze&&!!y.anisotropyMap,D=U&&!!y.clearcoatMap,W=U&&!!y.clearcoatNormalMap,Z=U&&!!y.clearcoatRoughnessMap,ue=j&&!!y.iridescenceMap,ae=j&&!!y.iridescenceThicknessMap,ge=H&&!!y.sheenColorMap,Te=H&&!!y.sheenRoughnessMap,Re=!!y.specularMap,Ce=!!y.specularColorMap,rt=!!y.specularIntensityMap,q=se&&!!y.transmissionMap,Ie=se&&!!y.thicknessMap,De=!!y.gradientMap,We=!!y.alphaMap,be=y.alphaTest>0,pe=!!y.alphaHash,He=!!y.extensions,Je=Oi;y.toneMapped&&(ve===null||ve.isXRRenderTarget===!0)&&(Je=n.toneMapping);let lt={shaderID:Y,shaderType:y.type,shaderName:y.name,vertexShader:Ke,fragmentShader:xe,defines:y.defines,customVertexShaderID:Be,customFragmentShaderID:de,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:p,batching:$,batchingColor:$&&N._colorsTexture!==null,instancing:ke,instancingColor:ke&&N.instanceColor!==null,instancingMorph:ke&&N.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:ve===null?n.outputColorSpace:ve.isXRRenderTarget===!0?ve.texture.colorSpace:Ts,alphaToCoverage:!!y.alphaToCoverage,map:Se,matcap:ye,envMap:w,envMapMode:w&&G.mapping,envMapCubeUVHeight:k,aoMap:ce,lightMap:Ee,bumpMap:z,normalMap:J,displacementMap:h&&te,emissiveMap:oe,normalMapObjectSpace:J&&y.normalMapType===Lp,normalMapTangentSpace:J&&y.normalMapType===Sh,metalnessMap:Oe,roughnessMap:Pe,anisotropy:Ze,anisotropyMap:ne,clearcoat:U,clearcoatMap:D,clearcoatNormalMap:W,clearcoatRoughnessMap:Z,dispersion:T,iridescence:j,iridescenceMap:ue,iridescenceThicknessMap:ae,sheen:H,sheenColorMap:ge,sheenRoughnessMap:Te,specularMap:Re,specularColorMap:Ce,specularIntensityMap:rt,transmission:se,transmissionMap:q,thicknessMap:Ie,gradientMap:De,opaque:y.transparent===!1&&y.blending===Ms&&y.alphaToCoverage===!1,alphaMap:We,alphaTest:be,alphaHash:pe,combine:y.combine,mapUv:Se&&x(y.map.channel),aoMapUv:ce&&x(y.aoMap.channel),lightMapUv:Ee&&x(y.lightMap.channel),bumpMapUv:z&&x(y.bumpMap.channel),normalMapUv:J&&x(y.normalMap.channel),displacementMapUv:te&&x(y.displacementMap.channel),emissiveMapUv:oe&&x(y.emissiveMap.channel),metalnessMapUv:Oe&&x(y.metalnessMap.channel),roughnessMapUv:Pe&&x(y.roughnessMap.channel),anisotropyMapUv:ne&&x(y.anisotropyMap.channel),clearcoatMapUv:D&&x(y.clearcoatMap.channel),clearcoatNormalMapUv:W&&x(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Z&&x(y.clearcoatRoughnessMap.channel),iridescenceMapUv:ue&&x(y.iridescenceMap.channel),iridescenceThicknessMapUv:ae&&x(y.iridescenceThicknessMap.channel),sheenColorMapUv:ge&&x(y.sheenColorMap.channel),sheenRoughnessMapUv:Te&&x(y.sheenRoughnessMap.channel),specularMapUv:Re&&x(y.specularMap.channel),specularColorMapUv:Ce&&x(y.specularColorMap.channel),specularIntensityMapUv:rt&&x(y.specularIntensityMap.channel),transmissionMapUv:q&&x(y.transmissionMap.channel),thicknessMapUv:Ie&&x(y.thicknessMap.channel),alphaMapUv:We&&x(y.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(J||Ze),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!X.attributes.uv&&(Se||We),fog:!!O,useFog:y.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:y.flatShading===!0&&y.wireframe===!1,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Le,skinning:N.isSkinnedMesh===!0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:Me,morphTextureStride:_e,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&F.length>0,shadowMapType:n.shadowMap.type,toneMapping:Je,decodeVideoTexture:Se&&y.map.isVideoTexture===!0&&Ft.getTransfer(y.map.colorSpace)===kt,decodeVideoTextureEmissive:oe&&y.emissiveMap.isVideoTexture===!0&&Ft.getTransfer(y.emissiveMap.colorSpace)===kt,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===kn,flipSided:y.side===Tn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:He&&y.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(He&&y.extensions.multiDraw===!0||$)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return lt.vertexUv1s=c.has(1),lt.vertexUv2s=c.has(2),lt.vertexUv3s=c.has(3),c.clear(),lt}function f(y){let b=[];if(y.shaderID?b.push(y.shaderID):(b.push(y.customVertexShaderID),b.push(y.customFragmentShaderID)),y.defines!==void 0)for(let F in y.defines)b.push(F),b.push(y.defines[F]);return y.isRawShaderMaterial===!1&&(M(b,y),_(b,y),b.push(n.outputColorSpace)),b.push(y.customProgramCacheKey),b.join()}function M(y,b){y.push(b.precision),y.push(b.outputColorSpace),y.push(b.envMapMode),y.push(b.envMapCubeUVHeight),y.push(b.mapUv),y.push(b.alphaMapUv),y.push(b.lightMapUv),y.push(b.aoMapUv),y.push(b.bumpMapUv),y.push(b.normalMapUv),y.push(b.displacementMapUv),y.push(b.emissiveMapUv),y.push(b.metalnessMapUv),y.push(b.roughnessMapUv),y.push(b.anisotropyMapUv),y.push(b.clearcoatMapUv),y.push(b.clearcoatNormalMapUv),y.push(b.clearcoatRoughnessMapUv),y.push(b.iridescenceMapUv),y.push(b.iridescenceThicknessMapUv),y.push(b.sheenColorMapUv),y.push(b.sheenRoughnessMapUv),y.push(b.specularMapUv),y.push(b.specularColorMapUv),y.push(b.specularIntensityMapUv),y.push(b.transmissionMapUv),y.push(b.thicknessMapUv),y.push(b.combine),y.push(b.fogExp2),y.push(b.sizeAttenuation),y.push(b.morphTargetsCount),y.push(b.morphAttributeCount),y.push(b.numDirLights),y.push(b.numPointLights),y.push(b.numSpotLights),y.push(b.numSpotLightMaps),y.push(b.numHemiLights),y.push(b.numRectAreaLights),y.push(b.numDirLightShadows),y.push(b.numPointLightShadows),y.push(b.numSpotLightShadows),y.push(b.numSpotLightShadowsWithMaps),y.push(b.numLightProbes),y.push(b.shadowMapType),y.push(b.toneMapping),y.push(b.numClippingPlanes),y.push(b.numClipIntersection),y.push(b.depthPacking)}function _(y,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),b.gradientMap&&a.enable(22),y.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),y.push(a.mask)}function v(y){let b=g[y.type],F;if(b){let V=mi[b];F=Wp.clone(V.uniforms)}else F=y.uniforms;return F}function R(y,b){let F;for(let V=0,N=u.length;V<N;V++){let O=u[V];if(O.cacheKey===b){F=O,++F.usedTimes;break}}return F===void 0&&(F=new yS(n,b,y,r),u.push(F)),F}function I(y){if(--y.usedTimes===0){let b=u.indexOf(y);u[b]=u[u.length-1],u.pop(),y.destroy()}}function P(y){l.remove(y)}function A(){l.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:v,acquireProgram:R,releaseProgram:I,releaseShaderCache:P,programs:u,dispose:A}}function xS(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function bS(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function fm(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function pm(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(d,h,p,g,x,m){let f=n[e];return f===void 0?(f={id:d.id,object:d,geometry:h,material:p,groupOrder:g,renderOrder:d.renderOrder,z:x,group:m},n[e]=f):(f.id=d.id,f.object=d,f.geometry=h,f.material=p,f.groupOrder=g,f.renderOrder=d.renderOrder,f.z=x,f.group=m),e++,f}function a(d,h,p,g,x,m){let f=o(d,h,p,g,x,m);p.transmission>0?i.push(f):p.transparent===!0?s.push(f):t.push(f)}function l(d,h,p,g,x,m){let f=o(d,h,p,g,x,m);p.transmission>0?i.unshift(f):p.transparent===!0?s.unshift(f):t.unshift(f)}function c(d,h){t.length>1&&t.sort(d||bS),i.length>1&&i.sort(h||fm),s.length>1&&s.sort(h||fm)}function u(){for(let d=e,h=n.length;d<h;d++){let p=n[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:u,sort:c}}function SS(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new pm,n.set(i,[o])):s>=r.length?(o=new pm,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function MS(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new he,color:new Tt};break;case"SpotLight":t={position:new he,direction:new he,color:new Tt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new he,color:new Tt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new he,skyColor:new Tt,groundColor:new Tt};break;case"RectAreaLight":t={color:new Tt,position:new he,halfWidth:new he,halfHeight:new he};break}return n[e.id]=t,t}}}function wS(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var TS=0;function ES(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function AS(n){let e=new MS,t=wS(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new he);let s=new he,r=new Bt,o=new Bt;function a(c){let u=0,d=0,h=0;for(let y=0;y<9;y++)i.probe[y].set(0,0,0);let p=0,g=0,x=0,m=0,f=0,M=0,_=0,v=0,R=0,I=0,P=0;c.sort(ES);for(let y=0,b=c.length;y<b;y++){let F=c[y],V=F.color,N=F.intensity,O=F.distance,X=F.shadow&&F.shadow.map?F.shadow.map.texture:null;if(F.isAmbientLight)u+=V.r*N,d+=V.g*N,h+=V.b*N;else if(F.isLightProbe){for(let L=0;L<9;L++)i.probe[L].addScaledVector(F.sh.coefficients[L],N);P++}else if(F.isDirectionalLight){let L=e.get(F);if(L.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let G=F.shadow,k=t.get(F);k.shadowIntensity=G.intensity,k.shadowBias=G.bias,k.shadowNormalBias=G.normalBias,k.shadowRadius=G.radius,k.shadowMapSize=G.mapSize,i.directionalShadow[p]=k,i.directionalShadowMap[p]=X,i.directionalShadowMatrix[p]=F.shadow.matrix,M++}i.directional[p]=L,p++}else if(F.isSpotLight){let L=e.get(F);L.position.setFromMatrixPosition(F.matrixWorld),L.color.copy(V).multiplyScalar(N),L.distance=O,L.coneCos=Math.cos(F.angle),L.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),L.decay=F.decay,i.spot[x]=L;let G=F.shadow;if(F.map&&(i.spotLightMap[R]=F.map,R++,G.updateMatrices(F),F.castShadow&&I++),i.spotLightMatrix[x]=G.matrix,F.castShadow){let k=t.get(F);k.shadowIntensity=G.intensity,k.shadowBias=G.bias,k.shadowNormalBias=G.normalBias,k.shadowRadius=G.radius,k.shadowMapSize=G.mapSize,i.spotShadow[x]=k,i.spotShadowMap[x]=X,v++}x++}else if(F.isRectAreaLight){let L=e.get(F);L.color.copy(V).multiplyScalar(N),L.halfWidth.set(F.width*.5,0,0),L.halfHeight.set(0,F.height*.5,0),i.rectArea[m]=L,m++}else if(F.isPointLight){let L=e.get(F);if(L.color.copy(F.color).multiplyScalar(F.intensity),L.distance=F.distance,L.decay=F.decay,F.castShadow){let G=F.shadow,k=t.get(F);k.shadowIntensity=G.intensity,k.shadowBias=G.bias,k.shadowNormalBias=G.normalBias,k.shadowRadius=G.radius,k.shadowMapSize=G.mapSize,k.shadowCameraNear=G.camera.near,k.shadowCameraFar=G.camera.far,i.pointShadow[g]=k,i.pointShadowMap[g]=X,i.pointShadowMatrix[g]=F.shadow.matrix,_++}i.point[g]=L,g++}else if(F.isHemisphereLight){let L=e.get(F);L.skyColor.copy(F.color).multiplyScalar(N),L.groundColor.copy(F.groundColor).multiplyScalar(N),i.hemi[f]=L,f++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=et.LTC_FLOAT_1,i.rectAreaLTC2=et.LTC_FLOAT_2):(i.rectAreaLTC1=et.LTC_HALF_1,i.rectAreaLTC2=et.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=d,i.ambient[2]=h;let A=i.hash;(A.directionalLength!==p||A.pointLength!==g||A.spotLength!==x||A.rectAreaLength!==m||A.hemiLength!==f||A.numDirectionalShadows!==M||A.numPointShadows!==_||A.numSpotShadows!==v||A.numSpotMaps!==R||A.numLightProbes!==P)&&(i.directional.length=p,i.spot.length=x,i.rectArea.length=m,i.point.length=g,i.hemi.length=f,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.pointShadow.length=_,i.pointShadowMap.length=_,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=M,i.pointShadowMatrix.length=_,i.spotLightMatrix.length=v+R-I,i.spotLightMap.length=R,i.numSpotLightShadowsWithMaps=I,i.numLightProbes=P,A.directionalLength=p,A.pointLength=g,A.spotLength=x,A.rectAreaLength=m,A.hemiLength=f,A.numDirectionalShadows=M,A.numPointShadows=_,A.numSpotShadows=v,A.numSpotMaps=R,A.numLightProbes=P,i.version=TS++)}function l(c,u){let d=0,h=0,p=0,g=0,x=0,m=u.matrixWorldInverse;for(let f=0,M=c.length;f<M;f++){let _=c[f];if(_.isDirectionalLight){let v=i.directional[d];v.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),d++}else if(_.isSpotLight){let v=i.spot[p];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),p++}else if(_.isRectAreaLight){let v=i.rectArea[g];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(m),o.identity(),r.copy(_.matrixWorld),r.premultiply(m),o.extractRotation(r),v.halfWidth.set(_.width*.5,0,0),v.halfHeight.set(0,_.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),g++}else if(_.isPointLight){let v=i.point[h];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(m),h++}else if(_.isHemisphereLight){let v=i.hemi[x];v.direction.setFromMatrixPosition(_.matrixWorld),v.direction.transformDirection(m),x++}}}return{setup:a,setupView:l,state:i}}function mm(n){let e=new AS(n),t=[],i=[];function s(u){c.camera=u,t.length=0,i.length=0}function r(u){t.push(u)}function o(u){i.push(u)}function a(){e.setup(t)}function l(u){e.setupView(t,u)}let c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function RS(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new mm(n),e.set(s,[a])):r>=o.length?(a=new mm(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var CS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,PS=`uniform sampler2D shadow_pass;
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
}`;function IS(n,e,t){let i=new Sr,s=new bt,r=new bt,o=new Wt,a=new hc({depthPacking:Dp}),l=new dc,c={},u=t.maxTextureSize,d={[Di]:Tn,[Tn]:Di,[kn]:kn},h=new Pn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new bt},radius:{value:4}},vertexShader:CS,fragmentShader:PS}),p=h.clone();p.defines.HORIZONTAL_PASS=1;let g=new wn;g.setAttribute("position",new Jt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new un(g,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ch;let f=this.type;this.render=function(I,P,A){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||I.length===0)return;let y=n.getRenderTarget(),b=n.getActiveCubeFace(),F=n.getActiveMipmapLevel(),V=n.state;V.setBlending(Bi),V.buffers.depth.getReversed()===!0?V.buffers.color.setClear(0,0,0,0):V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);let N=f!==pi&&this.type===pi,O=f===pi&&this.type!==pi;for(let X=0,L=I.length;X<L;X++){let G=I[X],k=G.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",G,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let Y=k.getFrameExtents();if(s.multiply(Y),r.copy(k.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/Y.x),s.x=r.x*Y.x,k.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/Y.y),s.y=r.y*Y.y,k.mapSize.y=r.y)),k.map===null||N===!0||O===!0){let Me=this.type!==pi?{minFilter:Cn,magFilter:Cn}:{};k.map!==null&&k.map.dispose(),k.map=new fi(s.x,s.y,Me),k.map.texture.name=G.name+".shadowMap",k.camera.updateProjectionMatrix()}n.setRenderTarget(k.map),n.clear();let ie=k.getViewportCount();for(let Me=0;Me<ie;Me++){let _e=k.getViewport(Me);o.set(r.x*_e.x,r.y*_e.y,r.x*_e.z,r.y*_e.w),V.viewport(o),k.updateMatrices(G,Me),i=k.getFrustum(),v(P,A,k.camera,G,this.type)}k.isPointLightShadow!==!0&&this.type===pi&&M(k,A),k.needsUpdate=!1}f=this.type,m.needsUpdate=!1,n.setRenderTarget(y,b,F)};function M(I,P){let A=e.update(x);h.defines.VSM_SAMPLES!==I.blurSamples&&(h.defines.VSM_SAMPLES=I.blurSamples,p.defines.VSM_SAMPLES=I.blurSamples,h.needsUpdate=!0,p.needsUpdate=!0),I.mapPass===null&&(I.mapPass=new fi(s.x,s.y)),h.uniforms.shadow_pass.value=I.map.texture,h.uniforms.resolution.value=I.mapSize,h.uniforms.radius.value=I.radius,n.setRenderTarget(I.mapPass),n.clear(),n.renderBufferDirect(P,null,A,h,x,null),p.uniforms.shadow_pass.value=I.mapPass.texture,p.uniforms.resolution.value=I.mapSize,p.uniforms.radius.value=I.radius,n.setRenderTarget(I.map),n.clear(),n.renderBufferDirect(P,null,A,p,x,null)}function _(I,P,A,y){let b=null,F=A.isPointLight===!0?I.customDistanceMaterial:I.customDepthMaterial;if(F!==void 0)b=F;else if(b=A.isPointLight===!0?l:a,n.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0||P.alphaToCoverage===!0){let V=b.uuid,N=P.uuid,O=c[V];O===void 0&&(O={},c[V]=O);let X=O[N];X===void 0&&(X=b.clone(),O[N]=X,P.addEventListener("dispose",R)),b=X}if(b.visible=P.visible,b.wireframe=P.wireframe,y===pi?b.side=P.shadowSide!==null?P.shadowSide:P.side:b.side=P.shadowSide!==null?P.shadowSide:d[P.side],b.alphaMap=P.alphaMap,b.alphaTest=P.alphaToCoverage===!0?.5:P.alphaTest,b.map=P.map,b.clipShadows=P.clipShadows,b.clippingPlanes=P.clippingPlanes,b.clipIntersection=P.clipIntersection,b.displacementMap=P.displacementMap,b.displacementScale=P.displacementScale,b.displacementBias=P.displacementBias,b.wireframeLinewidth=P.wireframeLinewidth,b.linewidth=P.linewidth,A.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let V=n.properties.get(b);V.light=A}return b}function v(I,P,A,y,b){if(I.visible===!1)return;if(I.layers.test(P.layers)&&(I.isMesh||I.isLine||I.isPoints)&&(I.castShadow||I.receiveShadow&&b===pi)&&(!I.frustumCulled||i.intersectsObject(I))){I.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,I.matrixWorld);let N=e.update(I),O=I.material;if(Array.isArray(O)){let X=N.groups;for(let L=0,G=X.length;L<G;L++){let k=X[L],Y=O[k.materialIndex];if(Y&&Y.visible){let ie=_(I,Y,y,b);I.onBeforeShadow(n,I,P,A,N,ie,k),n.renderBufferDirect(A,null,N,ie,I,k),I.onAfterShadow(n,I,P,A,N,ie,k)}}}else if(O.visible){let X=_(I,O,y,b);I.onBeforeShadow(n,I,P,A,N,X,null),n.renderBufferDirect(A,null,N,X,I,null),I.onAfterShadow(n,I,P,A,N,X,null)}}let V=I.children;for(let N=0,O=V.length;N<O;N++)v(V[N],P,A,y,b)}function R(I){I.target.removeEventListener("dispose",R);for(let A in c){let y=c[A],b=I.target.uuid;b in y&&(y[b].dispose(),delete y[b])}}}var DS={[Mc]:wc,[Tc]:Rc,[Ec]:Cc,[ws]:Ac,[wc]:Mc,[Rc]:Tc,[Cc]:Ec,[Ac]:ws};function LS(n,e){function t(){let q=!1,Ie=new Wt,De=null,We=new Wt(0,0,0,0);return{setMask:function(be){De!==be&&!q&&(n.colorMask(be,be,be,be),De=be)},setLocked:function(be){q=be},setClear:function(be,pe,He,Je,lt){lt===!0&&(be*=Je,pe*=Je,He*=Je),Ie.set(be,pe,He,Je),We.equals(Ie)===!1&&(n.clearColor(be,pe,He,Je),We.copy(Ie))},reset:function(){q=!1,De=null,We.set(-1,0,0,0)}}}function i(){let q=!1,Ie=!1,De=null,We=null,be=null;return{setReversed:function(pe){if(Ie!==pe){let He=e.get("EXT_clip_control");pe?He.clipControlEXT(He.LOWER_LEFT_EXT,He.ZERO_TO_ONE_EXT):He.clipControlEXT(He.LOWER_LEFT_EXT,He.NEGATIVE_ONE_TO_ONE_EXT),Ie=pe;let Je=be;be=null,this.setClear(Je)}},getReversed:function(){return Ie},setTest:function(pe){pe?ve(n.DEPTH_TEST):Le(n.DEPTH_TEST)},setMask:function(pe){De!==pe&&!q&&(n.depthMask(pe),De=pe)},setFunc:function(pe){if(Ie&&(pe=DS[pe]),We!==pe){switch(pe){case Mc:n.depthFunc(n.NEVER);break;case wc:n.depthFunc(n.ALWAYS);break;case Tc:n.depthFunc(n.LESS);break;case ws:n.depthFunc(n.LEQUAL);break;case Ec:n.depthFunc(n.EQUAL);break;case Ac:n.depthFunc(n.GEQUAL);break;case Rc:n.depthFunc(n.GREATER);break;case Cc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}We=pe}},setLocked:function(pe){q=pe},setClear:function(pe){be!==pe&&(Ie&&(pe=1-pe),n.clearDepth(pe),be=pe)},reset:function(){q=!1,De=null,We=null,be=null,Ie=!1}}}function s(){let q=!1,Ie=null,De=null,We=null,be=null,pe=null,He=null,Je=null,lt=null;return{setTest:function(ut){q||(ut?ve(n.STENCIL_TEST):Le(n.STENCIL_TEST))},setMask:function(ut){Ie!==ut&&!q&&(n.stencilMask(ut),Ie=ut)},setFunc:function(ut,Dt,S){(De!==ut||We!==Dt||be!==S)&&(n.stencilFunc(ut,Dt,S),De=ut,We=Dt,be=S)},setOp:function(ut,Dt,S){(pe!==ut||He!==Dt||Je!==S)&&(n.stencilOp(ut,Dt,S),pe=ut,He=Dt,Je=S)},setLocked:function(ut){q=ut},setClear:function(ut){lt!==ut&&(n.clearStencil(ut),lt=ut)},reset:function(){q=!1,Ie=null,De=null,We=null,be=null,pe=null,He=null,Je=null,lt=null}}}let r=new t,o=new i,a=new s,l=new WeakMap,c=new WeakMap,u={},d={},h=new WeakMap,p=[],g=null,x=!1,m=null,f=null,M=null,_=null,v=null,R=null,I=null,P=new Tt(0,0,0),A=0,y=!1,b=null,F=null,V=null,N=null,O=null,X=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),L=!1,G=0,k=n.getParameter(n.VERSION);k.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(k)[1]),L=G>=1):k.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),L=G>=2);let Y=null,ie={},Me=n.getParameter(n.SCISSOR_BOX),_e=n.getParameter(n.VIEWPORT),Ke=new Wt().fromArray(Me),xe=new Wt().fromArray(_e);function Be(q,Ie,De,We){let be=new Uint8Array(4),pe=n.createTexture();n.bindTexture(q,pe),n.texParameteri(q,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(q,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let He=0;He<De;He++)q===n.TEXTURE_3D||q===n.TEXTURE_2D_ARRAY?n.texImage3D(Ie,0,n.RGBA,1,1,We,0,n.RGBA,n.UNSIGNED_BYTE,be):n.texImage2D(Ie+He,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,be);return pe}let de={};de[n.TEXTURE_2D]=Be(n.TEXTURE_2D,n.TEXTURE_2D,1),de[n.TEXTURE_CUBE_MAP]=Be(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),de[n.TEXTURE_2D_ARRAY]=Be(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),de[n.TEXTURE_3D]=Be(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ve(n.DEPTH_TEST),o.setFunc(ws),z(!1),J(ah),ve(n.CULL_FACE),ce(Bi);function ve(q){u[q]!==!0&&(n.enable(q),u[q]=!0)}function Le(q){u[q]!==!1&&(n.disable(q),u[q]=!1)}function ke(q,Ie){return d[q]!==Ie?(n.bindFramebuffer(q,Ie),d[q]=Ie,q===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=Ie),q===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=Ie),!0):!1}function $(q,Ie){let De=p,We=!1;if(q){De=h.get(Ie),De===void 0&&(De=[],h.set(Ie,De));let be=q.textures;if(De.length!==be.length||De[0]!==n.COLOR_ATTACHMENT0){for(let pe=0,He=be.length;pe<He;pe++)De[pe]=n.COLOR_ATTACHMENT0+pe;De.length=be.length,We=!0}}else De[0]!==n.BACK&&(De[0]=n.BACK,We=!0);We&&n.drawBuffers(De)}function Se(q){return g!==q?(n.useProgram(q),g=q,!0):!1}let ye={[ns]:n.FUNC_ADD,[ip]:n.FUNC_SUBTRACT,[sp]:n.FUNC_REVERSE_SUBTRACT};ye[rp]=n.MIN,ye[op]=n.MAX;let w={[ap]:n.ZERO,[cp]:n.ONE,[lp]:n.SRC_COLOR,[ja]:n.SRC_ALPHA,[mp]:n.SRC_ALPHA_SATURATE,[fp]:n.DST_COLOR,[hp]:n.DST_ALPHA,[up]:n.ONE_MINUS_SRC_COLOR,[Qa]:n.ONE_MINUS_SRC_ALPHA,[pp]:n.ONE_MINUS_DST_COLOR,[dp]:n.ONE_MINUS_DST_ALPHA,[gp]:n.CONSTANT_COLOR,[yp]:n.ONE_MINUS_CONSTANT_COLOR,[vp]:n.CONSTANT_ALPHA,[_p]:n.ONE_MINUS_CONSTANT_ALPHA};function ce(q,Ie,De,We,be,pe,He,Je,lt,ut){if(q===Bi){x===!0&&(Le(n.BLEND),x=!1);return}if(x===!1&&(ve(n.BLEND),x=!0),q!==np){if(q!==m||ut!==y){if((f!==ns||v!==ns)&&(n.blendEquation(n.FUNC_ADD),f=ns,v=ns),ut)switch(q){case Ms:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case zo:n.blendFunc(n.ONE,n.ONE);break;case lh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case uh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",q);break}else switch(q){case Ms:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case zo:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case lh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case uh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",q);break}M=null,_=null,R=null,I=null,P.set(0,0,0),A=0,m=q,y=ut}return}be=be||Ie,pe=pe||De,He=He||We,(Ie!==f||be!==v)&&(n.blendEquationSeparate(ye[Ie],ye[be]),f=Ie,v=be),(De!==M||We!==_||pe!==R||He!==I)&&(n.blendFuncSeparate(w[De],w[We],w[pe],w[He]),M=De,_=We,R=pe,I=He),(Je.equals(P)===!1||lt!==A)&&(n.blendColor(Je.r,Je.g,Je.b,lt),P.copy(Je),A=lt),m=q,y=!1}function Ee(q,Ie){q.side===kn?Le(n.CULL_FACE):ve(n.CULL_FACE);let De=q.side===Tn;Ie&&(De=!De),z(De),q.blending===Ms&&q.transparent===!1?ce(Bi):ce(q.blending,q.blendEquation,q.blendSrc,q.blendDst,q.blendEquationAlpha,q.blendSrcAlpha,q.blendDstAlpha,q.blendColor,q.blendAlpha,q.premultipliedAlpha),o.setFunc(q.depthFunc),o.setTest(q.depthTest),o.setMask(q.depthWrite),r.setMask(q.colorWrite);let We=q.stencilWrite;a.setTest(We),We&&(a.setMask(q.stencilWriteMask),a.setFunc(q.stencilFunc,q.stencilRef,q.stencilFuncMask),a.setOp(q.stencilFail,q.stencilZFail,q.stencilZPass)),oe(q.polygonOffset,q.polygonOffsetFactor,q.polygonOffsetUnits),q.alphaToCoverage===!0?ve(n.SAMPLE_ALPHA_TO_COVERAGE):Le(n.SAMPLE_ALPHA_TO_COVERAGE)}function z(q){b!==q&&(q?n.frontFace(n.CW):n.frontFace(n.CCW),b=q)}function J(q){q!==Qf?(ve(n.CULL_FACE),q!==F&&(q===ah?n.cullFace(n.BACK):q===ep?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Le(n.CULL_FACE),F=q}function te(q){q!==V&&(L&&n.lineWidth(q),V=q)}function oe(q,Ie,De){q?(ve(n.POLYGON_OFFSET_FILL),(N!==Ie||O!==De)&&(n.polygonOffset(Ie,De),N=Ie,O=De)):Le(n.POLYGON_OFFSET_FILL)}function Oe(q){q?ve(n.SCISSOR_TEST):Le(n.SCISSOR_TEST)}function Pe(q){q===void 0&&(q=n.TEXTURE0+X-1),Y!==q&&(n.activeTexture(q),Y=q)}function Ze(q,Ie,De){De===void 0&&(Y===null?De=n.TEXTURE0+X-1:De=Y);let We=ie[De];We===void 0&&(We={type:void 0,texture:void 0},ie[De]=We),(We.type!==q||We.texture!==Ie)&&(Y!==De&&(n.activeTexture(De),Y=De),n.bindTexture(q,Ie||de[q]),We.type=q,We.texture=Ie)}function U(){let q=ie[Y];q!==void 0&&q.type!==void 0&&(n.bindTexture(q.type,null),q.type=void 0,q.texture=void 0)}function T(){try{n.compressedTexImage2D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function j(){try{n.compressedTexImage3D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function H(){try{n.texSubImage2D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function se(){try{n.texSubImage3D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function ne(){try{n.compressedTexSubImage2D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function D(){try{n.compressedTexSubImage3D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function W(){try{n.texStorage2D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Z(){try{n.texStorage3D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function ue(){try{n.texImage2D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function ae(){try{n.texImage3D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function ge(q){Ke.equals(q)===!1&&(n.scissor(q.x,q.y,q.z,q.w),Ke.copy(q))}function Te(q){xe.equals(q)===!1&&(n.viewport(q.x,q.y,q.z,q.w),xe.copy(q))}function Re(q,Ie){let De=c.get(Ie);De===void 0&&(De=new WeakMap,c.set(Ie,De));let We=De.get(q);We===void 0&&(We=n.getUniformBlockIndex(Ie,q.name),De.set(q,We))}function Ce(q,Ie){let We=c.get(Ie).get(q);l.get(Ie)!==We&&(n.uniformBlockBinding(Ie,We,q.__bindingPointIndex),l.set(Ie,We))}function rt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},Y=null,ie={},d={},h=new WeakMap,p=[],g=null,x=!1,m=null,f=null,M=null,_=null,v=null,R=null,I=null,P=new Tt(0,0,0),A=0,y=!1,b=null,F=null,V=null,N=null,O=null,Ke.set(0,0,n.canvas.width,n.canvas.height),xe.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ve,disable:Le,bindFramebuffer:ke,drawBuffers:$,useProgram:Se,setBlending:ce,setMaterial:Ee,setFlipSided:z,setCullFace:J,setLineWidth:te,setPolygonOffset:oe,setScissorTest:Oe,activeTexture:Pe,bindTexture:Ze,unbindTexture:U,compressedTexImage2D:T,compressedTexImage3D:j,texImage2D:ue,texImage3D:ae,updateUBOMapping:Re,uniformBlockBinding:Ce,texStorage2D:W,texStorage3D:Z,texSubImage2D:H,texSubImage3D:se,compressedTexSubImage2D:ne,compressedTexSubImage3D:D,scissor:ge,viewport:Te,reset:rt}}function US(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new bt,u=new WeakMap,d,h=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(U,T){return p?new OffscreenCanvas(U,T):mo("canvas")}function x(U,T,j){let H=1,se=Ze(U);if((se.width>j||se.height>j)&&(H=j/Math.max(se.width,se.height)),H<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){let ne=Math.floor(H*se.width),D=Math.floor(H*se.height);d===void 0&&(d=g(ne,D));let W=T?g(ne,D):d;return W.width=ne,W.height=D,W.getContext("2d").drawImage(U,0,0,ne,D),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+se.width+"x"+se.height+") to ("+ne+"x"+D+")."),W}else return"data"in U&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+se.width+"x"+se.height+")."),U;return U}function m(U){return U.generateMipmaps}function f(U){n.generateMipmap(U)}function M(U){return U.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?n.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function _(U,T,j,H,se=!1){if(U!==null){if(n[U]!==void 0)return n[U];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let ne=T;if(T===n.RED&&(j===n.FLOAT&&(ne=n.R32F),j===n.HALF_FLOAT&&(ne=n.R16F),j===n.UNSIGNED_BYTE&&(ne=n.R8)),T===n.RED_INTEGER&&(j===n.UNSIGNED_BYTE&&(ne=n.R8UI),j===n.UNSIGNED_SHORT&&(ne=n.R16UI),j===n.UNSIGNED_INT&&(ne=n.R32UI),j===n.BYTE&&(ne=n.R8I),j===n.SHORT&&(ne=n.R16I),j===n.INT&&(ne=n.R32I)),T===n.RG&&(j===n.FLOAT&&(ne=n.RG32F),j===n.HALF_FLOAT&&(ne=n.RG16F),j===n.UNSIGNED_BYTE&&(ne=n.RG8)),T===n.RG_INTEGER&&(j===n.UNSIGNED_BYTE&&(ne=n.RG8UI),j===n.UNSIGNED_SHORT&&(ne=n.RG16UI),j===n.UNSIGNED_INT&&(ne=n.RG32UI),j===n.BYTE&&(ne=n.RG8I),j===n.SHORT&&(ne=n.RG16I),j===n.INT&&(ne=n.RG32I)),T===n.RGB_INTEGER&&(j===n.UNSIGNED_BYTE&&(ne=n.RGB8UI),j===n.UNSIGNED_SHORT&&(ne=n.RGB16UI),j===n.UNSIGNED_INT&&(ne=n.RGB32UI),j===n.BYTE&&(ne=n.RGB8I),j===n.SHORT&&(ne=n.RGB16I),j===n.INT&&(ne=n.RGB32I)),T===n.RGBA_INTEGER&&(j===n.UNSIGNED_BYTE&&(ne=n.RGBA8UI),j===n.UNSIGNED_SHORT&&(ne=n.RGBA16UI),j===n.UNSIGNED_INT&&(ne=n.RGBA32UI),j===n.BYTE&&(ne=n.RGBA8I),j===n.SHORT&&(ne=n.RGBA16I),j===n.INT&&(ne=n.RGBA32I)),T===n.RGB&&(j===n.UNSIGNED_INT_5_9_9_9_REV&&(ne=n.RGB9_E5),j===n.UNSIGNED_INT_10F_11F_11F_REV&&(ne=n.R11F_G11F_B10F)),T===n.RGBA){let D=se?fo:Ft.getTransfer(H);j===n.FLOAT&&(ne=n.RGBA32F),j===n.HALF_FLOAT&&(ne=n.RGBA16F),j===n.UNSIGNED_BYTE&&(ne=D===kt?n.SRGB8_ALPHA8:n.RGBA8),j===n.UNSIGNED_SHORT_4_4_4_4&&(ne=n.RGBA4),j===n.UNSIGNED_SHORT_5_5_5_1&&(ne=n.RGB5_A1)}return(ne===n.R16F||ne===n.R32F||ne===n.RG16F||ne===n.RG32F||ne===n.RGBA16F||ne===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ne}function v(U,T){let j;return U?T===null||T===cs||T===Tr?j=n.DEPTH24_STENCIL8:T===si?j=n.DEPTH32F_STENCIL8:T===Mr&&(j=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===cs||T===Tr?j=n.DEPTH_COMPONENT24:T===si?j=n.DEPTH_COMPONENT32F:T===Mr&&(j=n.DEPTH_COMPONENT16),j}function R(U,T){return m(U)===!0||U.isFramebufferTexture&&U.minFilter!==Cn&&U.minFilter!==Bn?Math.log2(Math.max(T.width,T.height))+1:U.mipmaps!==void 0&&U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?T.mipmaps.length:1}function I(U){let T=U.target;T.removeEventListener("dispose",I),A(T),T.isVideoTexture&&u.delete(T)}function P(U){let T=U.target;T.removeEventListener("dispose",P),b(T)}function A(U){let T=i.get(U);if(T.__webglInit===void 0)return;let j=U.source,H=h.get(j);if(H){let se=H[T.__cacheKey];se.usedTimes--,se.usedTimes===0&&y(U),Object.keys(H).length===0&&h.delete(j)}i.remove(U)}function y(U){let T=i.get(U);n.deleteTexture(T.__webglTexture);let j=U.source,H=h.get(j);delete H[T.__cacheKey],o.memory.textures--}function b(U){let T=i.get(U);if(U.depthTexture&&(U.depthTexture.dispose(),i.remove(U.depthTexture)),U.isWebGLCubeRenderTarget)for(let H=0;H<6;H++){if(Array.isArray(T.__webglFramebuffer[H]))for(let se=0;se<T.__webglFramebuffer[H].length;se++)n.deleteFramebuffer(T.__webglFramebuffer[H][se]);else n.deleteFramebuffer(T.__webglFramebuffer[H]);T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer[H])}else{if(Array.isArray(T.__webglFramebuffer))for(let H=0;H<T.__webglFramebuffer.length;H++)n.deleteFramebuffer(T.__webglFramebuffer[H]);else n.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&n.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let H=0;H<T.__webglColorRenderbuffer.length;H++)T.__webglColorRenderbuffer[H]&&n.deleteRenderbuffer(T.__webglColorRenderbuffer[H]);T.__webglDepthRenderbuffer&&n.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let j=U.textures;for(let H=0,se=j.length;H<se;H++){let ne=i.get(j[H]);ne.__webglTexture&&(n.deleteTexture(ne.__webglTexture),o.memory.textures--),i.remove(j[H])}i.remove(U)}let F=0;function V(){F=0}function N(){let U=F;return U>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+U+" texture units while this GPU supports only "+s.maxTextures),F+=1,U}function O(U){let T=[];return T.push(U.wrapS),T.push(U.wrapT),T.push(U.wrapR||0),T.push(U.magFilter),T.push(U.minFilter),T.push(U.anisotropy),T.push(U.internalFormat),T.push(U.format),T.push(U.type),T.push(U.generateMipmaps),T.push(U.premultiplyAlpha),T.push(U.flipY),T.push(U.unpackAlignment),T.push(U.colorSpace),T.join()}function X(U,T){let j=i.get(U);if(U.isVideoTexture&&Oe(U),U.isRenderTargetTexture===!1&&U.isExternalTexture!==!0&&U.version>0&&j.__version!==U.version){let H=U.image;if(H===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(H.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{de(j,U,T);return}}else U.isExternalTexture&&(j.__webglTexture=U.sourceTexture?U.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,j.__webglTexture,n.TEXTURE0+T)}function L(U,T){let j=i.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&j.__version!==U.version){de(j,U,T);return}t.bindTexture(n.TEXTURE_2D_ARRAY,j.__webglTexture,n.TEXTURE0+T)}function G(U,T){let j=i.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&j.__version!==U.version){de(j,U,T);return}t.bindTexture(n.TEXTURE_3D,j.__webglTexture,n.TEXTURE0+T)}function k(U,T){let j=i.get(U);if(U.version>0&&j.__version!==U.version){ve(j,U,T);return}t.bindTexture(n.TEXTURE_CUBE_MAP,j.__webglTexture,n.TEXTURE0+T)}let Y={[pr]:n.REPEAT,[ts]:n.CLAMP_TO_EDGE,[ec]:n.MIRRORED_REPEAT},ie={[Cn]:n.NEAREST,[Pp]:n.NEAREST_MIPMAP_NEAREST,[Ho]:n.NEAREST_MIPMAP_LINEAR,[Bn]:n.LINEAR,[Dc]:n.LINEAR_MIPMAP_NEAREST,[as]:n.LINEAR_MIPMAP_LINEAR},Me={[Up]:n.NEVER,[zp]:n.ALWAYS,[Fp]:n.LESS,[Mh]:n.LEQUAL,[Np]:n.EQUAL,[kp]:n.GEQUAL,[Bp]:n.GREATER,[Op]:n.NOTEQUAL};function _e(U,T){if(T.type===si&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===Bn||T.magFilter===Dc||T.magFilter===Ho||T.magFilter===as||T.minFilter===Bn||T.minFilter===Dc||T.minFilter===Ho||T.minFilter===as)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(U,n.TEXTURE_WRAP_S,Y[T.wrapS]),n.texParameteri(U,n.TEXTURE_WRAP_T,Y[T.wrapT]),(U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY)&&n.texParameteri(U,n.TEXTURE_WRAP_R,Y[T.wrapR]),n.texParameteri(U,n.TEXTURE_MAG_FILTER,ie[T.magFilter]),n.texParameteri(U,n.TEXTURE_MIN_FILTER,ie[T.minFilter]),T.compareFunction&&(n.texParameteri(U,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(U,n.TEXTURE_COMPARE_FUNC,Me[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Cn||T.minFilter!==Ho&&T.minFilter!==as||T.type===si&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){let j=e.get("EXT_texture_filter_anisotropic");n.texParameterf(U,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function Ke(U,T){let j=!1;U.__webglInit===void 0&&(U.__webglInit=!0,T.addEventListener("dispose",I));let H=T.source,se=h.get(H);se===void 0&&(se={},h.set(H,se));let ne=O(T);if(ne!==U.__cacheKey){se[ne]===void 0&&(se[ne]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,j=!0),se[ne].usedTimes++;let D=se[U.__cacheKey];D!==void 0&&(se[U.__cacheKey].usedTimes--,D.usedTimes===0&&y(T)),U.__cacheKey=ne,U.__webglTexture=se[ne].texture}return j}function xe(U,T,j){return Math.floor(Math.floor(U/j)/T)}function Be(U,T,j,H){let ne=U.updateRanges;if(ne.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,T.width,T.height,j,H,T.data);else{ne.sort((ae,ge)=>ae.start-ge.start);let D=0;for(let ae=1;ae<ne.length;ae++){let ge=ne[D],Te=ne[ae],Re=ge.start+ge.count,Ce=xe(Te.start,T.width,4),rt=xe(ge.start,T.width,4);Te.start<=Re+1&&Ce===rt&&xe(Te.start+Te.count-1,T.width,4)===Ce?ge.count=Math.max(ge.count,Te.start+Te.count-ge.start):(++D,ne[D]=Te)}ne.length=D+1;let W=n.getParameter(n.UNPACK_ROW_LENGTH),Z=n.getParameter(n.UNPACK_SKIP_PIXELS),ue=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,T.width);for(let ae=0,ge=ne.length;ae<ge;ae++){let Te=ne[ae],Re=Math.floor(Te.start/4),Ce=Math.ceil(Te.count/4),rt=Re%T.width,q=Math.floor(Re/T.width),Ie=Ce,De=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,rt),n.pixelStorei(n.UNPACK_SKIP_ROWS,q),t.texSubImage2D(n.TEXTURE_2D,0,rt,q,Ie,De,j,H,T.data)}U.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,W),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Z),n.pixelStorei(n.UNPACK_SKIP_ROWS,ue)}}function de(U,T,j){let H=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(H=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(H=n.TEXTURE_3D);let se=Ke(U,T),ne=T.source;t.bindTexture(H,U.__webglTexture,n.TEXTURE0+j);let D=i.get(ne);if(ne.version!==D.__version||se===!0){t.activeTexture(n.TEXTURE0+j);let W=Ft.getPrimaries(Ft.workingColorSpace),Z=T.colorSpace===ki?null:Ft.getPrimaries(T.colorSpace),ue=T.colorSpace===ki||W===Z?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ue);let ae=x(T.image,!1,s.maxTextureSize);ae=Pe(T,ae);let ge=r.convert(T.format,T.colorSpace),Te=r.convert(T.type),Re=_(T.internalFormat,ge,Te,T.colorSpace,T.isVideoTexture);_e(H,T);let Ce,rt=T.mipmaps,q=T.isVideoTexture!==!0,Ie=D.__version===void 0||se===!0,De=ne.dataReady,We=R(T,ae);if(T.isDepthTexture)Re=v(T.format===Er,T.type),Ie&&(q?t.texStorage2D(n.TEXTURE_2D,1,Re,ae.width,ae.height):t.texImage2D(n.TEXTURE_2D,0,Re,ae.width,ae.height,0,ge,Te,null));else if(T.isDataTexture)if(rt.length>0){q&&Ie&&t.texStorage2D(n.TEXTURE_2D,We,Re,rt[0].width,rt[0].height);for(let be=0,pe=rt.length;be<pe;be++)Ce=rt[be],q?De&&t.texSubImage2D(n.TEXTURE_2D,be,0,0,Ce.width,Ce.height,ge,Te,Ce.data):t.texImage2D(n.TEXTURE_2D,be,Re,Ce.width,Ce.height,0,ge,Te,Ce.data);T.generateMipmaps=!1}else q?(Ie&&t.texStorage2D(n.TEXTURE_2D,We,Re,ae.width,ae.height),De&&Be(T,ae,ge,Te)):t.texImage2D(n.TEXTURE_2D,0,Re,ae.width,ae.height,0,ge,Te,ae.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){q&&Ie&&t.texStorage3D(n.TEXTURE_2D_ARRAY,We,Re,rt[0].width,rt[0].height,ae.depth);for(let be=0,pe=rt.length;be<pe;be++)if(Ce=rt[be],T.format!==zn)if(ge!==null)if(q){if(De)if(T.layerUpdates.size>0){let He=Ch(Ce.width,Ce.height,T.format,T.type);for(let Je of T.layerUpdates){let lt=Ce.data.subarray(Je*He/Ce.data.BYTES_PER_ELEMENT,(Je+1)*He/Ce.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,be,0,0,Je,Ce.width,Ce.height,1,ge,lt)}T.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,be,0,0,0,Ce.width,Ce.height,ae.depth,ge,Ce.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,be,Re,Ce.width,Ce.height,ae.depth,0,Ce.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else q?De&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,be,0,0,0,Ce.width,Ce.height,ae.depth,ge,Te,Ce.data):t.texImage3D(n.TEXTURE_2D_ARRAY,be,Re,Ce.width,Ce.height,ae.depth,0,ge,Te,Ce.data)}else{q&&Ie&&t.texStorage2D(n.TEXTURE_2D,We,Re,rt[0].width,rt[0].height);for(let be=0,pe=rt.length;be<pe;be++)Ce=rt[be],T.format!==zn?ge!==null?q?De&&t.compressedTexSubImage2D(n.TEXTURE_2D,be,0,0,Ce.width,Ce.height,ge,Ce.data):t.compressedTexImage2D(n.TEXTURE_2D,be,Re,Ce.width,Ce.height,0,Ce.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):q?De&&t.texSubImage2D(n.TEXTURE_2D,be,0,0,Ce.width,Ce.height,ge,Te,Ce.data):t.texImage2D(n.TEXTURE_2D,be,Re,Ce.width,Ce.height,0,ge,Te,Ce.data)}else if(T.isDataArrayTexture)if(q){if(Ie&&t.texStorage3D(n.TEXTURE_2D_ARRAY,We,Re,ae.width,ae.height,ae.depth),De)if(T.layerUpdates.size>0){let be=Ch(ae.width,ae.height,T.format,T.type);for(let pe of T.layerUpdates){let He=ae.data.subarray(pe*be/ae.data.BYTES_PER_ELEMENT,(pe+1)*be/ae.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,pe,ae.width,ae.height,1,ge,Te,He)}T.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ae.width,ae.height,ae.depth,ge,Te,ae.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Re,ae.width,ae.height,ae.depth,0,ge,Te,ae.data);else if(T.isData3DTexture)q?(Ie&&t.texStorage3D(n.TEXTURE_3D,We,Re,ae.width,ae.height,ae.depth),De&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ae.width,ae.height,ae.depth,ge,Te,ae.data)):t.texImage3D(n.TEXTURE_3D,0,Re,ae.width,ae.height,ae.depth,0,ge,Te,ae.data);else if(T.isFramebufferTexture){if(Ie)if(q)t.texStorage2D(n.TEXTURE_2D,We,Re,ae.width,ae.height);else{let be=ae.width,pe=ae.height;for(let He=0;He<We;He++)t.texImage2D(n.TEXTURE_2D,He,Re,be,pe,0,ge,Te,null),be>>=1,pe>>=1}}else if(rt.length>0){if(q&&Ie){let be=Ze(rt[0]);t.texStorage2D(n.TEXTURE_2D,We,Re,be.width,be.height)}for(let be=0,pe=rt.length;be<pe;be++)Ce=rt[be],q?De&&t.texSubImage2D(n.TEXTURE_2D,be,0,0,ge,Te,Ce):t.texImage2D(n.TEXTURE_2D,be,Re,ge,Te,Ce);T.generateMipmaps=!1}else if(q){if(Ie){let be=Ze(ae);t.texStorage2D(n.TEXTURE_2D,We,Re,be.width,be.height)}De&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ge,Te,ae)}else t.texImage2D(n.TEXTURE_2D,0,Re,ge,Te,ae);m(T)&&f(H),D.__version=ne.version,T.onUpdate&&T.onUpdate(T)}U.__version=T.version}function ve(U,T,j){if(T.image.length!==6)return;let H=Ke(U,T),se=T.source;t.bindTexture(n.TEXTURE_CUBE_MAP,U.__webglTexture,n.TEXTURE0+j);let ne=i.get(se);if(se.version!==ne.__version||H===!0){t.activeTexture(n.TEXTURE0+j);let D=Ft.getPrimaries(Ft.workingColorSpace),W=T.colorSpace===ki?null:Ft.getPrimaries(T.colorSpace),Z=T.colorSpace===ki||D===W?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Z);let ue=T.isCompressedTexture||T.image[0].isCompressedTexture,ae=T.image[0]&&T.image[0].isDataTexture,ge=[];for(let pe=0;pe<6;pe++)!ue&&!ae?ge[pe]=x(T.image[pe],!0,s.maxCubemapSize):ge[pe]=ae?T.image[pe].image:T.image[pe],ge[pe]=Pe(T,ge[pe]);let Te=ge[0],Re=r.convert(T.format,T.colorSpace),Ce=r.convert(T.type),rt=_(T.internalFormat,Re,Ce,T.colorSpace),q=T.isVideoTexture!==!0,Ie=ne.__version===void 0||H===!0,De=se.dataReady,We=R(T,Te);_e(n.TEXTURE_CUBE_MAP,T);let be;if(ue){q&&Ie&&t.texStorage2D(n.TEXTURE_CUBE_MAP,We,rt,Te.width,Te.height);for(let pe=0;pe<6;pe++){be=ge[pe].mipmaps;for(let He=0;He<be.length;He++){let Je=be[He];T.format!==zn?Re!==null?q?De&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,He,0,0,Je.width,Je.height,Re,Je.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,He,rt,Je.width,Je.height,0,Je.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):q?De&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,He,0,0,Je.width,Je.height,Re,Ce,Je.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,He,rt,Je.width,Je.height,0,Re,Ce,Je.data)}}}else{if(be=T.mipmaps,q&&Ie){be.length>0&&We++;let pe=Ze(ge[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,We,rt,pe.width,pe.height)}for(let pe=0;pe<6;pe++)if(ae){q?De&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,0,0,ge[pe].width,ge[pe].height,Re,Ce,ge[pe].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,rt,ge[pe].width,ge[pe].height,0,Re,Ce,ge[pe].data);for(let He=0;He<be.length;He++){let lt=be[He].image[pe].image;q?De&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,He+1,0,0,lt.width,lt.height,Re,Ce,lt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,He+1,rt,lt.width,lt.height,0,Re,Ce,lt.data)}}else{q?De&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,0,0,Re,Ce,ge[pe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,rt,Re,Ce,ge[pe]);for(let He=0;He<be.length;He++){let Je=be[He];q?De&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,He+1,0,0,Re,Ce,Je.image[pe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,He+1,rt,Re,Ce,Je.image[pe])}}}m(T)&&f(n.TEXTURE_CUBE_MAP),ne.__version=se.version,T.onUpdate&&T.onUpdate(T)}U.__version=T.version}function Le(U,T,j,H,se,ne){let D=r.convert(j.format,j.colorSpace),W=r.convert(j.type),Z=_(j.internalFormat,D,W,j.colorSpace),ue=i.get(T),ae=i.get(j);if(ae.__renderTarget=T,!ue.__hasExternalTextures){let ge=Math.max(1,T.width>>ne),Te=Math.max(1,T.height>>ne);se===n.TEXTURE_3D||se===n.TEXTURE_2D_ARRAY?t.texImage3D(se,ne,Z,ge,Te,T.depth,0,D,W,null):t.texImage2D(se,ne,Z,ge,Te,0,D,W,null)}t.bindFramebuffer(n.FRAMEBUFFER,U),oe(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,H,se,ae.__webglTexture,0,te(T)):(se===n.TEXTURE_2D||se>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&se<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,H,se,ae.__webglTexture,ne),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ke(U,T,j){if(n.bindRenderbuffer(n.RENDERBUFFER,U),T.depthBuffer){let H=T.depthTexture,se=H&&H.isDepthTexture?H.type:null,ne=v(T.stencilBuffer,se),D=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,W=te(T);oe(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,W,ne,T.width,T.height):j?n.renderbufferStorageMultisample(n.RENDERBUFFER,W,ne,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,ne,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,D,n.RENDERBUFFER,U)}else{let H=T.textures;for(let se=0;se<H.length;se++){let ne=H[se],D=r.convert(ne.format,ne.colorSpace),W=r.convert(ne.type),Z=_(ne.internalFormat,D,W,ne.colorSpace),ue=te(T);j&&oe(T)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,ue,Z,T.width,T.height):oe(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ue,Z,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,Z,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function $(U,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,U),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let H=i.get(T.depthTexture);H.__renderTarget=T,(!H.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),X(T.depthTexture,0);let se=H.__webglTexture,ne=te(T);if(T.depthTexture.format===mr)oe(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,se,0,ne):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,se,0);else if(T.depthTexture.format===Er)oe(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,se,0,ne):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,se,0);else throw new Error("Unknown depthTexture format")}function Se(U){let T=i.get(U),j=U.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==U.depthTexture){let H=U.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),H){let se=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,H.removeEventListener("dispose",se)};H.addEventListener("dispose",se),T.__depthDisposeCallback=se}T.__boundDepthTexture=H}if(U.depthTexture&&!T.__autoAllocateDepthBuffer){if(j)throw new Error("target.depthTexture not supported in Cube render targets");let H=U.texture.mipmaps;H&&H.length>0?$(T.__webglFramebuffer[0],U):$(T.__webglFramebuffer,U)}else if(j){T.__webglDepthbuffer=[];for(let H=0;H<6;H++)if(t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[H]),T.__webglDepthbuffer[H]===void 0)T.__webglDepthbuffer[H]=n.createRenderbuffer(),ke(T.__webglDepthbuffer[H],U,!1);else{let se=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ne=T.__webglDepthbuffer[H];n.bindRenderbuffer(n.RENDERBUFFER,ne),n.framebufferRenderbuffer(n.FRAMEBUFFER,se,n.RENDERBUFFER,ne)}}else{let H=U.texture.mipmaps;if(H&&H.length>0?t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),ke(T.__webglDepthbuffer,U,!1);else{let se=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ne=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ne),n.framebufferRenderbuffer(n.FRAMEBUFFER,se,n.RENDERBUFFER,ne)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function ye(U,T,j){let H=i.get(U);T!==void 0&&Le(H.__webglFramebuffer,U,U.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),j!==void 0&&Se(U)}function w(U){let T=U.texture,j=i.get(U),H=i.get(T);U.addEventListener("dispose",P);let se=U.textures,ne=U.isWebGLCubeRenderTarget===!0,D=se.length>1;if(D||(H.__webglTexture===void 0&&(H.__webglTexture=n.createTexture()),H.__version=T.version,o.memory.textures++),ne){j.__webglFramebuffer=[];for(let W=0;W<6;W++)if(T.mipmaps&&T.mipmaps.length>0){j.__webglFramebuffer[W]=[];for(let Z=0;Z<T.mipmaps.length;Z++)j.__webglFramebuffer[W][Z]=n.createFramebuffer()}else j.__webglFramebuffer[W]=n.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){j.__webglFramebuffer=[];for(let W=0;W<T.mipmaps.length;W++)j.__webglFramebuffer[W]=n.createFramebuffer()}else j.__webglFramebuffer=n.createFramebuffer();if(D)for(let W=0,Z=se.length;W<Z;W++){let ue=i.get(se[W]);ue.__webglTexture===void 0&&(ue.__webglTexture=n.createTexture(),o.memory.textures++)}if(U.samples>0&&oe(U)===!1){j.__webglMultisampledFramebuffer=n.createFramebuffer(),j.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,j.__webglMultisampledFramebuffer);for(let W=0;W<se.length;W++){let Z=se[W];j.__webglColorRenderbuffer[W]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,j.__webglColorRenderbuffer[W]);let ue=r.convert(Z.format,Z.colorSpace),ae=r.convert(Z.type),ge=_(Z.internalFormat,ue,ae,Z.colorSpace,U.isXRRenderTarget===!0),Te=te(U);n.renderbufferStorageMultisample(n.RENDERBUFFER,Te,ge,U.width,U.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+W,n.RENDERBUFFER,j.__webglColorRenderbuffer[W])}n.bindRenderbuffer(n.RENDERBUFFER,null),U.depthBuffer&&(j.__webglDepthRenderbuffer=n.createRenderbuffer(),ke(j.__webglDepthRenderbuffer,U,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ne){t.bindTexture(n.TEXTURE_CUBE_MAP,H.__webglTexture),_e(n.TEXTURE_CUBE_MAP,T);for(let W=0;W<6;W++)if(T.mipmaps&&T.mipmaps.length>0)for(let Z=0;Z<T.mipmaps.length;Z++)Le(j.__webglFramebuffer[W][Z],U,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+W,Z);else Le(j.__webglFramebuffer[W],U,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+W,0);m(T)&&f(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(D){for(let W=0,Z=se.length;W<Z;W++){let ue=se[W],ae=i.get(ue),ge=n.TEXTURE_2D;(U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(ge=U.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ge,ae.__webglTexture),_e(ge,ue),Le(j.__webglFramebuffer,U,ue,n.COLOR_ATTACHMENT0+W,ge,0),m(ue)&&f(ge)}t.unbindTexture()}else{let W=n.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(W=U.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(W,H.__webglTexture),_e(W,T),T.mipmaps&&T.mipmaps.length>0)for(let Z=0;Z<T.mipmaps.length;Z++)Le(j.__webglFramebuffer[Z],U,T,n.COLOR_ATTACHMENT0,W,Z);else Le(j.__webglFramebuffer,U,T,n.COLOR_ATTACHMENT0,W,0);m(T)&&f(W),t.unbindTexture()}U.depthBuffer&&Se(U)}function ce(U){let T=U.textures;for(let j=0,H=T.length;j<H;j++){let se=T[j];if(m(se)){let ne=M(U),D=i.get(se).__webglTexture;t.bindTexture(ne,D),f(ne),t.unbindTexture()}}}let Ee=[],z=[];function J(U){if(U.samples>0){if(oe(U)===!1){let T=U.textures,j=U.width,H=U.height,se=n.COLOR_BUFFER_BIT,ne=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,D=i.get(U),W=T.length>1;if(W)for(let ue=0;ue<T.length;ue++)t.bindFramebuffer(n.FRAMEBUFFER,D.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ue,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,D.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ue,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,D.__webglMultisampledFramebuffer);let Z=U.texture.mipmaps;Z&&Z.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,D.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,D.__webglFramebuffer);for(let ue=0;ue<T.length;ue++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(se|=n.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(se|=n.STENCIL_BUFFER_BIT)),W){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,D.__webglColorRenderbuffer[ue]);let ae=i.get(T[ue]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ae,0)}n.blitFramebuffer(0,0,j,H,0,0,j,H,se,n.NEAREST),l===!0&&(Ee.length=0,z.length=0,Ee.push(n.COLOR_ATTACHMENT0+ue),U.depthBuffer&&U.resolveDepthBuffer===!1&&(Ee.push(ne),z.push(ne),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,z)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ee))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),W)for(let ue=0;ue<T.length;ue++){t.bindFramebuffer(n.FRAMEBUFFER,D.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ue,n.RENDERBUFFER,D.__webglColorRenderbuffer[ue]);let ae=i.get(T[ue]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,D.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ue,n.TEXTURE_2D,ae,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,D.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.resolveDepthBuffer===!1&&l){let T=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}}function te(U){return Math.min(s.maxSamples,U.samples)}function oe(U){let T=i.get(U);return U.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Oe(U){let T=o.render.frame;u.get(U)!==T&&(u.set(U,T),U.update())}function Pe(U,T){let j=U.colorSpace,H=U.format,se=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||j!==Ts&&j!==ki&&(Ft.getTransfer(j)===kt?(H!==zn||se!==ii)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",j)),T}function Ze(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(c.width=U.naturalWidth||U.width,c.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(c.width=U.displayWidth,c.height=U.displayHeight):(c.width=U.width,c.height=U.height),c}this.allocateTextureUnit=N,this.resetTextureUnits=V,this.setTexture2D=X,this.setTexture2DArray=L,this.setTexture3D=G,this.setTextureCube=k,this.rebindTextures=ye,this.setupRenderTarget=w,this.updateRenderTargetMipmap=ce,this.updateMultisampleRenderTarget=J,this.setupDepthRenderbuffer=Se,this.setupFrameBufferTexture=Le,this.useMultisampledRTT=oe}function FS(n,e){function t(i,s=ki){let r,o=Ft.getTransfer(s);if(i===ii)return n.UNSIGNED_BYTE;if(i===Uc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Fc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===gh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===yh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===ph)return n.BYTE;if(i===mh)return n.SHORT;if(i===Mr)return n.UNSIGNED_SHORT;if(i===Lc)return n.INT;if(i===cs)return n.UNSIGNED_INT;if(i===si)return n.FLOAT;if(i===wr)return n.HALF_FLOAT;if(i===vh)return n.ALPHA;if(i===_h)return n.RGB;if(i===zn)return n.RGBA;if(i===mr)return n.DEPTH_COMPONENT;if(i===Er)return n.DEPTH_STENCIL;if(i===xh)return n.RED;if(i===Nc)return n.RED_INTEGER;if(i===bh)return n.RG;if(i===Bc)return n.RG_INTEGER;if(i===Oc)return n.RGBA_INTEGER;if(i===Go||i===Wo||i===Xo||i===qo)if(o===kt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Go)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Wo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Xo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===qo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Go)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Wo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Xo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===qo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===kc||i===zc||i===Vc||i===Hc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===kc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===zc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Vc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Hc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Gc||i===Wc||i===Xc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Gc||i===Wc)return o===kt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Xc)return o===kt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===qc||i===Yc||i===$c||i===Kc||i===Jc||i===Zc||i===jc||i===Qc||i===el||i===tl||i===nl||i===il||i===sl||i===rl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===qc)return o===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Yc)return o===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===$c)return o===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Kc)return o===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Jc)return o===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Zc)return o===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===jc)return o===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Qc)return o===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===el)return o===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===tl)return o===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===nl)return o===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===il)return o===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===sl)return o===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===rl)return o===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ol||i===al||i===cl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===ol)return o===kt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===al)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===cl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===ll||i===ul||i===hl||i===dl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===ll)return r.COMPRESSED_RED_RGTC1_EXT;if(i===ul)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===hl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===dl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Tr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var NS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,BS=`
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

}`,Hh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Io(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Pn({vertexShader:NS,fragmentShader:BS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new un(new Uo(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Gh=class extends Li{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,d=null,h=null,p=null,g=null,x=typeof XRWebGLBinding<"u",m=new Hh,f={},M=t.getContextAttributes(),_=null,v=null,R=[],I=[],P=new bt,A=null,y=new pn;y.viewport=new Wt;let b=new pn;b.viewport=new Wt;let F=[y,b],V=new Sc,N=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(de){let ve=R[de];return ve===void 0&&(ve=new vr,R[de]=ve),ve.getTargetRaySpace()},this.getControllerGrip=function(de){let ve=R[de];return ve===void 0&&(ve=new vr,R[de]=ve),ve.getGripSpace()},this.getHand=function(de){let ve=R[de];return ve===void 0&&(ve=new vr,R[de]=ve),ve.getHandSpace()};function X(de){let ve=I.indexOf(de.inputSource);if(ve===-1)return;let Le=R[ve];Le!==void 0&&(Le.update(de.inputSource,de.frame,c||o),Le.dispatchEvent({type:de.type,data:de.inputSource}))}function L(){s.removeEventListener("select",X),s.removeEventListener("selectstart",X),s.removeEventListener("selectend",X),s.removeEventListener("squeeze",X),s.removeEventListener("squeezestart",X),s.removeEventListener("squeezeend",X),s.removeEventListener("end",L),s.removeEventListener("inputsourceschange",G);for(let de=0;de<R.length;de++){let ve=I[de];ve!==null&&(I[de]=null,R[de].disconnect(ve))}N=null,O=null,m.reset();for(let de in f)delete f[de];e.setRenderTarget(_),p=null,h=null,d=null,s=null,v=null,Be.stop(),i.isPresenting=!1,e.setPixelRatio(A),e.setSize(P.width,P.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(de){r=de,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(de){a=de,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(de){c=de},this.getBaseLayer=function(){return h!==null?h:p},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(de){if(s=de,s!==null){if(_=e.getRenderTarget(),s.addEventListener("select",X),s.addEventListener("selectstart",X),s.addEventListener("selectend",X),s.addEventListener("squeeze",X),s.addEventListener("squeezestart",X),s.addEventListener("squeezeend",X),s.addEventListener("end",L),s.addEventListener("inputsourceschange",G),M.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(P),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Le=null,ke=null,$=null;M.depth&&($=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Le=M.stencil?Er:mr,ke=M.stencil?Tr:cs);let Se={colorFormat:t.RGBA8,depthFormat:$,scaleFactor:r};d=this.getBinding(),h=d.createProjectionLayer(Se),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),v=new fi(h.textureWidth,h.textureHeight,{format:zn,type:ii,depthTexture:new Po(h.textureWidth,h.textureHeight,ke,void 0,void 0,void 0,void 0,void 0,void 0,Le),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}else{let Le={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,Le),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),v=new fi(p.framebufferWidth,p.framebufferHeight,{format:zn,type:ii,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Be.setContext(s),Be.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function G(de){for(let ve=0;ve<de.removed.length;ve++){let Le=de.removed[ve],ke=I.indexOf(Le);ke>=0&&(I[ke]=null,R[ke].disconnect(Le))}for(let ve=0;ve<de.added.length;ve++){let Le=de.added[ve],ke=I.indexOf(Le);if(ke===-1){for(let Se=0;Se<R.length;Se++)if(Se>=I.length){I.push(Le),ke=Se;break}else if(I[Se]===null){I[Se]=Le,ke=Se;break}if(ke===-1)break}let $=R[ke];$&&$.connect(Le)}}let k=new he,Y=new he;function ie(de,ve,Le){k.setFromMatrixPosition(ve.matrixWorld),Y.setFromMatrixPosition(Le.matrixWorld);let ke=k.distanceTo(Y),$=ve.projectionMatrix.elements,Se=Le.projectionMatrix.elements,ye=$[14]/($[10]-1),w=$[14]/($[10]+1),ce=($[9]+1)/$[5],Ee=($[9]-1)/$[5],z=($[8]-1)/$[0],J=(Se[8]+1)/Se[0],te=ye*z,oe=ye*J,Oe=ke/(-z+J),Pe=Oe*-z;if(ve.matrixWorld.decompose(de.position,de.quaternion,de.scale),de.translateX(Pe),de.translateZ(Oe),de.matrixWorld.compose(de.position,de.quaternion,de.scale),de.matrixWorldInverse.copy(de.matrixWorld).invert(),$[10]===-1)de.projectionMatrix.copy(ve.projectionMatrix),de.projectionMatrixInverse.copy(ve.projectionMatrixInverse);else{let Ze=ye+Oe,U=w+Oe,T=te-Pe,j=oe+(ke-Pe),H=ce*w/U*Ze,se=Ee*w/U*Ze;de.projectionMatrix.makePerspective(T,j,H,se,Ze,U),de.projectionMatrixInverse.copy(de.projectionMatrix).invert()}}function Me(de,ve){ve===null?de.matrixWorld.copy(de.matrix):de.matrixWorld.multiplyMatrices(ve.matrixWorld,de.matrix),de.matrixWorldInverse.copy(de.matrixWorld).invert()}this.updateCamera=function(de){if(s===null)return;let ve=de.near,Le=de.far;m.texture!==null&&(m.depthNear>0&&(ve=m.depthNear),m.depthFar>0&&(Le=m.depthFar)),V.near=b.near=y.near=ve,V.far=b.far=y.far=Le,(N!==V.near||O!==V.far)&&(s.updateRenderState({depthNear:V.near,depthFar:V.far}),N=V.near,O=V.far),V.layers.mask=de.layers.mask|6,y.layers.mask=V.layers.mask&3,b.layers.mask=V.layers.mask&5;let ke=de.parent,$=V.cameras;Me(V,ke);for(let Se=0;Se<$.length;Se++)Me($[Se],ke);$.length===2?ie(V,y,b):V.projectionMatrix.copy(y.projectionMatrix),_e(de,V,ke)};function _e(de,ve,Le){Le===null?de.matrix.copy(ve.matrixWorld):(de.matrix.copy(Le.matrixWorld),de.matrix.invert(),de.matrix.multiply(ve.matrixWorld)),de.matrix.decompose(de.position,de.quaternion,de.scale),de.updateMatrixWorld(!0),de.projectionMatrix.copy(ve.projectionMatrix),de.projectionMatrixInverse.copy(ve.projectionMatrixInverse),de.isPerspectiveCamera&&(de.fov=ic*2*Math.atan(1/de.projectionMatrix.elements[5]),de.zoom=1)}this.getCamera=function(){return V},this.getFoveation=function(){if(!(h===null&&p===null))return l},this.setFoveation=function(de){l=de,h!==null&&(h.fixedFoveation=de),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=de)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(V)},this.getCameraTexture=function(de){return f[de]};let Ke=null;function xe(de,ve){if(u=ve.getViewerPose(c||o),g=ve,u!==null){let Le=u.views;p!==null&&(e.setRenderTargetFramebuffer(v,p.framebuffer),e.setRenderTarget(v));let ke=!1;Le.length!==V.cameras.length&&(V.cameras.length=0,ke=!0);for(let w=0;w<Le.length;w++){let ce=Le[w],Ee=null;if(p!==null)Ee=p.getViewport(ce);else{let J=d.getViewSubImage(h,ce);Ee=J.viewport,w===0&&(e.setRenderTargetTextures(v,J.colorTexture,J.depthStencilTexture),e.setRenderTarget(v))}let z=F[w];z===void 0&&(z=new pn,z.layers.enable(w),z.viewport=new Wt,F[w]=z),z.matrix.fromArray(ce.transform.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale),z.projectionMatrix.fromArray(ce.projectionMatrix),z.projectionMatrixInverse.copy(z.projectionMatrix).invert(),z.viewport.set(Ee.x,Ee.y,Ee.width,Ee.height),w===0&&(V.matrix.copy(z.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale)),ke===!0&&V.cameras.push(z)}let $=s.enabledFeatures;if($&&$.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){d=i.getBinding();let w=d.getDepthInformation(Le[0]);w&&w.isValid&&w.texture&&m.init(w,s.renderState)}if($&&$.includes("camera-access")&&x){e.state.unbindTexture(),d=i.getBinding();for(let w=0;w<Le.length;w++){let ce=Le[w].camera;if(ce){let Ee=f[ce];Ee||(Ee=new Io,f[ce]=Ee);let z=d.getCameraImage(ce);Ee.sourceTexture=z}}}}for(let Le=0;Le<R.length;Le++){let ke=I[Le],$=R[Le];ke!==null&&$!==void 0&&$.update(ke,ve,c||o)}Ke&&Ke(de,ve),ve.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ve}),g=null}let Be=new gm;Be.setAnimationLoop(xe),this.setAnimationLoop=function(de){Ke=de},this.dispose=function(){}}},Us=new ni,OS=new Bt;function kS(n,e){function t(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function i(m,f){f.color.getRGB(m.fogColor.value,Eh(n)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function s(m,f,M,_,v){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(m,f):f.isMeshToonMaterial?(r(m,f),d(m,f)):f.isMeshPhongMaterial?(r(m,f),u(m,f)):f.isMeshStandardMaterial?(r(m,f),h(m,f),f.isMeshPhysicalMaterial&&p(m,f,v)):f.isMeshMatcapMaterial?(r(m,f),g(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),x(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(o(m,f),f.isLineDashedMaterial&&a(m,f)):f.isPointsMaterial?l(m,f,M,_):f.isSpriteMaterial?c(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,t(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===Tn&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,t(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===Tn&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,t(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,t(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let M=e.get(f),_=M.envMap,v=M.envMapRotation;_&&(m.envMap.value=_,Us.copy(v),Us.x*=-1,Us.y*=-1,Us.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Us.y*=-1,Us.z*=-1),m.envMapRotation.value.setFromMatrix4(OS.makeRotationFromEuler(Us)),m.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,m.aoMapTransform))}function o(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform))}function a(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,M,_){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*M,m.scale.value=_*.5,f.map&&(m.map.value=f.map,t(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function u(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function d(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function h(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,M){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Tn&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function x(m,f){let M=e.get(f).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function zS(n,e,t,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,_){let v=_.program;i.uniformBlockBinding(M,v)}function c(M,_){let v=s[M.id];v===void 0&&(g(M),v=u(M),s[M.id]=v,M.addEventListener("dispose",m));let R=_.program;i.updateUBOMapping(M,R);let I=e.render.frame;r[M.id]!==I&&(h(M),r[M.id]=I)}function u(M){let _=d();M.__bindingPointIndex=_;let v=n.createBuffer(),R=M.__size,I=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,R,I),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,_,v),v}function d(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(M){let _=s[M.id],v=M.uniforms,R=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,_);for(let I=0,P=v.length;I<P;I++){let A=Array.isArray(v[I])?v[I]:[v[I]];for(let y=0,b=A.length;y<b;y++){let F=A[y];if(p(F,I,y,R)===!0){let V=F.__offset,N=Array.isArray(F.value)?F.value:[F.value],O=0;for(let X=0;X<N.length;X++){let L=N[X],G=x(L);typeof L=="number"||typeof L=="boolean"?(F.__data[0]=L,n.bufferSubData(n.UNIFORM_BUFFER,V+O,F.__data)):L.isMatrix3?(F.__data[0]=L.elements[0],F.__data[1]=L.elements[1],F.__data[2]=L.elements[2],F.__data[3]=0,F.__data[4]=L.elements[3],F.__data[5]=L.elements[4],F.__data[6]=L.elements[5],F.__data[7]=0,F.__data[8]=L.elements[6],F.__data[9]=L.elements[7],F.__data[10]=L.elements[8],F.__data[11]=0):(L.toArray(F.__data,O),O+=G.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,V,F.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(M,_,v,R){let I=M.value,P=_+"_"+v;if(R[P]===void 0)return typeof I=="number"||typeof I=="boolean"?R[P]=I:R[P]=I.clone(),!0;{let A=R[P];if(typeof I=="number"||typeof I=="boolean"){if(A!==I)return R[P]=I,!0}else if(A.equals(I)===!1)return A.copy(I),!0}return!1}function g(M){let _=M.uniforms,v=0,R=16;for(let P=0,A=_.length;P<A;P++){let y=Array.isArray(_[P])?_[P]:[_[P]];for(let b=0,F=y.length;b<F;b++){let V=y[b],N=Array.isArray(V.value)?V.value:[V.value];for(let O=0,X=N.length;O<X;O++){let L=N[O],G=x(L),k=v%R,Y=k%G.boundary,ie=k+Y;v+=Y,ie!==0&&R-ie<G.storage&&(v+=R-ie),V.__data=new Float32Array(G.storage/Float32Array.BYTES_PER_ELEMENT),V.__offset=v,v+=G.storage}}}let I=v%R;return I>0&&(v+=R-I),M.__size=v,M.__cache={},this}function x(M){let _={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(_.boundary=4,_.storage=4):M.isVector2?(_.boundary=8,_.storage=8):M.isVector3||M.isColor?(_.boundary=16,_.storage=12):M.isVector4?(_.boundary=16,_.storage=16):M.isMatrix3?(_.boundary=48,_.storage=48):M.isMatrix4?(_.boundary=64,_.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),_}function m(M){let _=M.target;_.removeEventListener("dispose",m);let v=o.indexOf(_.__bindingPointIndex);o.splice(v,1),n.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function f(){for(let M in s)n.deleteBuffer(s[M]);o=[],s={},r={}}return{bind:l,update:c,dispose:f}}var yl=class{constructor(e={}){let{canvas:t=Vp(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,f=null,M=[],_=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Oi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let v=this,R=!1;this._outputColorSpace=Sn;let I=0,P=0,A=null,y=-1,b=null,F=new Wt,V=new Wt,N=null,O=new Tt(0),X=0,L=t.width,G=t.height,k=1,Y=null,ie=null,Me=new Wt(0,0,L,G),_e=new Wt(0,0,L,G),Ke=!1,xe=new Sr,Be=!1,de=!1,ve=new Bt,Le=new he,ke=new Wt,$={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Se=!1;function ye(){return A===null?k:1}let w=i;function ce(C,K){return t.getContext(C,K)}try{let C={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",De,!1),t.addEventListener("webglcontextrestored",We,!1),t.addEventListener("webglcontextcreationerror",be,!1),w===null){let K="webgl2";if(w=ce(K,C),w===null)throw ce(K)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let Ee,z,J,te,oe,Oe,Pe,Ze,U,T,j,H,se,ne,D,W,Z,ue,ae,ge,Te,Re,Ce,rt;function q(){Ee=new sb(w),Ee.init(),Re=new FS(w,Ee),z=new Zx(w,Ee,e,Re),J=new LS(w,Ee),z.reversedDepthBuffer&&h&&J.buffers.depth.setReversed(!0),te=new ab(w),oe=new xS,Oe=new US(w,Ee,J,oe,z,Re,te),Pe=new Qx(v),Ze=new ib(v),U=new fv(w),Ce=new Kx(w,U),T=new rb(w,U,te,Ce),j=new lb(w,T,U,te),ae=new cb(w,z,Oe),W=new jx(oe),H=new _S(v,Pe,Ze,Ee,z,Ce,W),se=new kS(v,oe),ne=new SS,D=new RS(Ee),ue=new $x(v,Pe,Ze,J,j,p,l),Z=new IS(v,j,z),rt=new zS(w,te,z,J),ge=new Jx(w,Ee,te),Te=new ob(w,Ee,te),te.programs=H.programs,v.capabilities=z,v.extensions=Ee,v.properties=oe,v.renderLists=ne,v.shadowMap=Z,v.state=J,v.info=te}q();let Ie=new Gh(v,w);this.xr=Ie,this.getContext=function(){return w},this.getContextAttributes=function(){return w.getContextAttributes()},this.forceContextLoss=function(){let C=Ee.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=Ee.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(C){C!==void 0&&(k=C,this.setSize(L,G,!1))},this.getSize=function(C){return C.set(L,G)},this.setSize=function(C,K,fe=!0){if(Ie.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}L=C,G=K,t.width=Math.floor(C*k),t.height=Math.floor(K*k),fe===!0&&(t.style.width=C+"px",t.style.height=K+"px"),this.setViewport(0,0,C,K)},this.getDrawingBufferSize=function(C){return C.set(L*k,G*k).floor()},this.setDrawingBufferSize=function(C,K,fe){L=C,G=K,k=fe,t.width=Math.floor(C*fe),t.height=Math.floor(K*fe),this.setViewport(0,0,C,K)},this.getCurrentViewport=function(C){return C.copy(F)},this.getViewport=function(C){return C.copy(Me)},this.setViewport=function(C,K,fe,me){C.isVector4?Me.set(C.x,C.y,C.z,C.w):Me.set(C,K,fe,me),J.viewport(F.copy(Me).multiplyScalar(k).round())},this.getScissor=function(C){return C.copy(_e)},this.setScissor=function(C,K,fe,me){C.isVector4?_e.set(C.x,C.y,C.z,C.w):_e.set(C,K,fe,me),J.scissor(V.copy(_e).multiplyScalar(k).round())},this.getScissorTest=function(){return Ke},this.setScissorTest=function(C){J.setScissorTest(Ke=C)},this.setOpaqueSort=function(C){Y=C},this.setTransparentSort=function(C){ie=C},this.getClearColor=function(C){return C.copy(ue.getClearColor())},this.setClearColor=function(){ue.setClearColor(...arguments)},this.getClearAlpha=function(){return ue.getClearAlpha()},this.setClearAlpha=function(){ue.setClearAlpha(...arguments)},this.clear=function(C=!0,K=!0,fe=!0){let me=0;if(C){let Q=!1;if(A!==null){let Fe=A.texture.format;Q=Fe===Oc||Fe===Bc||Fe===Nc}if(Q){let Fe=A.texture.type,je=Fe===ii||Fe===cs||Fe===Mr||Fe===Tr||Fe===Uc||Fe===Fc,st=ue.getClearColor(),tt=ue.getClearAlpha(),mt=st.r,ct=st.g,ht=st.b;je?(g[0]=mt,g[1]=ct,g[2]=ht,g[3]=tt,w.clearBufferuiv(w.COLOR,0,g)):(x[0]=mt,x[1]=ct,x[2]=ht,x[3]=tt,w.clearBufferiv(w.COLOR,0,x))}else me|=w.COLOR_BUFFER_BIT}K&&(me|=w.DEPTH_BUFFER_BIT),fe&&(me|=w.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),w.clear(me)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",De,!1),t.removeEventListener("webglcontextrestored",We,!1),t.removeEventListener("webglcontextcreationerror",be,!1),ue.dispose(),ne.dispose(),D.dispose(),oe.dispose(),Pe.dispose(),Ze.dispose(),j.dispose(),Ce.dispose(),rt.dispose(),H.dispose(),Ie.dispose(),Ie.removeEventListener("sessionstart",S),Ie.removeEventListener("sessionend",le),re.stop()};function De(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function We(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;let C=te.autoReset,K=Z.enabled,fe=Z.autoUpdate,me=Z.needsUpdate,Q=Z.type;q(),te.autoReset=C,Z.enabled=K,Z.autoUpdate=fe,Z.needsUpdate=me,Z.type=Q}function be(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function pe(C){let K=C.target;K.removeEventListener("dispose",pe),He(K)}function He(C){Je(C),oe.remove(C)}function Je(C){let K=oe.get(C).programs;K!==void 0&&(K.forEach(function(fe){H.releaseProgram(fe)}),C.isShaderMaterial&&H.releaseShaderCache(C))}this.renderBufferDirect=function(C,K,fe,me,Q,Fe){K===null&&(K=$);let je=Q.isMesh&&Q.matrixWorld.determinant()<0,st=it(C,K,fe,me,Q);J.setMaterial(me,je);let tt=fe.index,mt=1;if(me.wireframe===!0){if(tt=T.getWireframeAttribute(fe),tt===void 0)return;mt=2}let ct=fe.drawRange,ht=fe.attributes.position,Mt=ct.start*mt,ot=(ct.start+ct.count)*mt;Fe!==null&&(Mt=Math.max(Mt,Fe.start*mt),ot=Math.min(ot,(Fe.start+Fe.count)*mt)),tt!==null?(Mt=Math.max(Mt,0),ot=Math.min(ot,tt.count)):ht!=null&&(Mt=Math.max(Mt,0),ot=Math.min(ot,ht.count));let Vt=ot-Mt;if(Vt<0||Vt===1/0)return;Ce.setup(Q,me,st,fe,tt);let It,Rt=ge;if(tt!==null&&(It=U.get(tt),Rt=Te,Rt.setIndex(It)),Q.isMesh)me.wireframe===!0?(J.setLineWidth(me.wireframeLinewidth*ye()),Rt.setMode(w.LINES)):Rt.setMode(w.TRIANGLES);else if(Q.isLine){let dt=me.linewidth;dt===void 0&&(dt=1),J.setLineWidth(dt*ye()),Q.isLineSegments?Rt.setMode(w.LINES):Q.isLineLoop?Rt.setMode(w.LINE_LOOP):Rt.setMode(w.LINE_STRIP)}else Q.isPoints?Rt.setMode(w.POINTS):Q.isSprite&&Rt.setMode(w.TRIANGLES);if(Q.isBatchedMesh)if(Q._multiDrawInstances!==null)gr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Rt.renderMultiDrawInstances(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount,Q._multiDrawInstances);else if(Ee.get("WEBGL_multi_draw"))Rt.renderMultiDraw(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount);else{let dt=Q._multiDrawStarts,Ot=Q._multiDrawCounts,Ct=Q._multiDrawCount,Kt=tt?U.get(tt).bytesPerElement:1,Jn=oe.get(me).currentProgram.getUniforms();for(let Nt=0;Nt<Ct;Nt++)Jn.setValue(w,"_gl_DrawID",Nt),Rt.render(dt[Nt]/Kt,Ot[Nt])}else if(Q.isInstancedMesh)Rt.renderInstances(Mt,Vt,Q.count);else if(fe.isInstancedBufferGeometry){let dt=fe._maxInstanceCount!==void 0?fe._maxInstanceCount:1/0,Ot=Math.min(fe.instanceCount,dt);Rt.renderInstances(Mt,Vt,Ot)}else Rt.render(Mt,Vt)};function lt(C,K,fe){C.transparent===!0&&C.side===kn&&C.forceSinglePass===!1?(C.side=Tn,C.needsUpdate=!0,qe(C,K,fe),C.side=Di,C.needsUpdate=!0,qe(C,K,fe),C.side=kn):qe(C,K,fe)}this.compile=function(C,K,fe=null){fe===null&&(fe=C),f=D.get(fe),f.init(K),_.push(f),fe.traverseVisible(function(Q){Q.isLight&&Q.layers.test(K.layers)&&(f.pushLight(Q),Q.castShadow&&f.pushShadow(Q))}),C!==fe&&C.traverseVisible(function(Q){Q.isLight&&Q.layers.test(K.layers)&&(f.pushLight(Q),Q.castShadow&&f.pushShadow(Q))}),f.setupLights();let me=new Set;return C.traverse(function(Q){if(!(Q.isMesh||Q.isPoints||Q.isLine||Q.isSprite))return;let Fe=Q.material;if(Fe)if(Array.isArray(Fe))for(let je=0;je<Fe.length;je++){let st=Fe[je];lt(st,fe,Q),me.add(st)}else lt(Fe,fe,Q),me.add(Fe)}),f=_.pop(),me},this.compileAsync=function(C,K,fe=null){let me=this.compile(C,K,fe);return new Promise(Q=>{function Fe(){if(me.forEach(function(je){oe.get(je).currentProgram.isReady()&&me.delete(je)}),me.size===0){Q(C);return}setTimeout(Fe,10)}Ee.get("KHR_parallel_shader_compile")!==null?Fe():setTimeout(Fe,10)})};let ut=null;function Dt(C){ut&&ut(C)}function S(){re.stop()}function le(){re.start()}let re=new gm;re.setAnimationLoop(Dt),typeof self<"u"&&re.setContext(self),this.setAnimationLoop=function(C){ut=C,Ie.setAnimationLoop(C),C===null?re.stop():re.start()},Ie.addEventListener("sessionstart",S),Ie.addEventListener("sessionend",le),this.render=function(C,K){if(K!==void 0&&K.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),K.parent===null&&K.matrixWorldAutoUpdate===!0&&K.updateMatrixWorld(),Ie.enabled===!0&&Ie.isPresenting===!0&&(Ie.cameraAutoUpdate===!0&&Ie.updateCamera(K),K=Ie.getCamera()),C.isScene===!0&&C.onBeforeRender(v,C,K,A),f=D.get(C,_.length),f.init(K),_.push(f),ve.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),xe.setFromProjectionMatrix(ve,ti,K.reversedDepth),de=this.localClippingEnabled,Be=W.init(this.clippingPlanes,de),m=ne.get(C,M.length),m.init(),M.push(m),Ie.enabled===!0&&Ie.isPresenting===!0){let Fe=v.xr.getDepthSensingMesh();Fe!==null&&we(Fe,K,-1/0,v.sortObjects)}we(C,K,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(Y,ie),Se=Ie.enabled===!1||Ie.isPresenting===!1||Ie.hasDepthSensing()===!1,Se&&ue.addToRenderList(m,C),this.info.render.frame++,Be===!0&&W.beginShadows();let fe=f.state.shadowsArray;Z.render(fe,C,K),Be===!0&&W.endShadows(),this.info.autoReset===!0&&this.info.reset();let me=m.opaque,Q=m.transmissive;if(f.setupLights(),K.isArrayCamera){let Fe=K.cameras;if(Q.length>0)for(let je=0,st=Fe.length;je<st;je++){let tt=Fe[je];ze(me,Q,C,tt)}Se&&ue.render(C);for(let je=0,st=Fe.length;je<st;je++){let tt=Fe[je];Ae(m,C,tt,tt.viewport)}}else Q.length>0&&ze(me,Q,C,K),Se&&ue.render(C),Ae(m,C,K);A!==null&&P===0&&(Oe.updateMultisampleRenderTarget(A),Oe.updateRenderTargetMipmap(A)),C.isScene===!0&&C.onAfterRender(v,C,K),Ce.resetDefaultState(),y=-1,b=null,_.pop(),_.length>0?(f=_[_.length-1],Be===!0&&W.setGlobalState(v.clippingPlanes,f.state.camera)):f=null,M.pop(),M.length>0?m=M[M.length-1]:m=null};function we(C,K,fe,me){if(C.visible===!1)return;if(C.layers.test(K.layers)){if(C.isGroup)fe=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(K);else if(C.isLight)f.pushLight(C),C.castShadow&&f.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||xe.intersectsSprite(C)){me&&ke.setFromMatrixPosition(C.matrixWorld).applyMatrix4(ve);let je=j.update(C),st=C.material;st.visible&&m.push(C,je,st,fe,ke.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||xe.intersectsObject(C))){let je=j.update(C),st=C.material;if(me&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),ke.copy(C.boundingSphere.center)):(je.boundingSphere===null&&je.computeBoundingSphere(),ke.copy(je.boundingSphere.center)),ke.applyMatrix4(C.matrixWorld).applyMatrix4(ve)),Array.isArray(st)){let tt=je.groups;for(let mt=0,ct=tt.length;mt<ct;mt++){let ht=tt[mt],Mt=st[ht.materialIndex];Mt&&Mt.visible&&m.push(C,je,Mt,fe,ke.z,ht)}}else st.visible&&m.push(C,je,st,fe,ke.z,null)}}let Fe=C.children;for(let je=0,st=Fe.length;je<st;je++)we(Fe[je],K,fe,me)}function Ae(C,K,fe,me){let Q=C.opaque,Fe=C.transmissive,je=C.transparent;f.setupLightsView(fe),Be===!0&&W.setGlobalState(v.clippingPlanes,fe),me&&J.viewport(F.copy(me)),Q.length>0&&Ge(Q,K,fe),Fe.length>0&&Ge(Fe,K,fe),je.length>0&&Ge(je,K,fe),J.buffers.depth.setTest(!0),J.buffers.depth.setMask(!0),J.buffers.color.setMask(!0),J.setPolygonOffset(!1)}function ze(C,K,fe,me){if((fe.isScene===!0?fe.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[me.id]===void 0&&(f.state.transmissionRenderTarget[me.id]=new fi(1,1,{generateMipmaps:!0,type:Ee.has("EXT_color_buffer_half_float")||Ee.has("EXT_color_buffer_float")?wr:ii,minFilter:as,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ft.workingColorSpace}));let Fe=f.state.transmissionRenderTarget[me.id],je=me.viewport||F;Fe.setSize(je.z*v.transmissionResolutionScale,je.w*v.transmissionResolutionScale);let st=v.getRenderTarget(),tt=v.getActiveCubeFace(),mt=v.getActiveMipmapLevel();v.setRenderTarget(Fe),v.getClearColor(O),X=v.getClearAlpha(),X<1&&v.setClearColor(16777215,.5),v.clear(),Se&&ue.render(fe);let ct=v.toneMapping;v.toneMapping=Oi;let ht=me.viewport;if(me.viewport!==void 0&&(me.viewport=void 0),f.setupLightsView(me),Be===!0&&W.setGlobalState(v.clippingPlanes,me),Ge(C,fe,me),Oe.updateMultisampleRenderTarget(Fe),Oe.updateRenderTargetMipmap(Fe),Ee.has("WEBGL_multisampled_render_to_texture")===!1){let Mt=!1;for(let ot=0,Vt=K.length;ot<Vt;ot++){let It=K[ot],Rt=It.object,dt=It.geometry,Ot=It.material,Ct=It.group;if(Ot.side===kn&&Rt.layers.test(me.layers)){let Kt=Ot.side;Ot.side=Tn,Ot.needsUpdate=!0,$e(Rt,fe,me,dt,Ot,Ct),Ot.side=Kt,Ot.needsUpdate=!0,Mt=!0}}Mt===!0&&(Oe.updateMultisampleRenderTarget(Fe),Oe.updateRenderTargetMipmap(Fe))}v.setRenderTarget(st,tt,mt),v.setClearColor(O,X),ht!==void 0&&(me.viewport=ht),v.toneMapping=ct}function Ge(C,K,fe){let me=K.isScene===!0?K.overrideMaterial:null;for(let Q=0,Fe=C.length;Q<Fe;Q++){let je=C[Q],st=je.object,tt=je.geometry,mt=je.group,ct=je.material;ct.allowOverride===!0&&me!==null&&(ct=me),st.layers.test(fe.layers)&&$e(st,K,fe,tt,ct,mt)}}function $e(C,K,fe,me,Q,Fe){C.onBeforeRender(v,K,fe,me,Q,Fe),C.modelViewMatrix.multiplyMatrices(fe.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),Q.onBeforeRender(v,K,fe,me,C,Fe),Q.transparent===!0&&Q.side===kn&&Q.forceSinglePass===!1?(Q.side=Tn,Q.needsUpdate=!0,v.renderBufferDirect(fe,K,me,Q,C,Fe),Q.side=Di,Q.needsUpdate=!0,v.renderBufferDirect(fe,K,me,Q,C,Fe),Q.side=kn):v.renderBufferDirect(fe,K,me,Q,C,Fe),C.onAfterRender(v,K,fe,me,Q,Fe)}function qe(C,K,fe){K.isScene!==!0&&(K=$);let me=oe.get(C),Q=f.state.lights,Fe=f.state.shadowsArray,je=Q.state.version,st=H.getParameters(C,Q.state,Fe,K,fe),tt=H.getProgramCacheKey(st),mt=me.programs;me.environment=C.isMeshStandardMaterial?K.environment:null,me.fog=K.fog,me.envMap=(C.isMeshStandardMaterial?Ze:Pe).get(C.envMap||me.environment),me.envMapRotation=me.environment!==null&&C.envMap===null?K.environmentRotation:C.envMapRotation,mt===void 0&&(C.addEventListener("dispose",pe),mt=new Map,me.programs=mt);let ct=mt.get(tt);if(ct!==void 0){if(me.currentProgram===ct&&me.lightsStateVersion===je)return Xe(C,st),ct}else st.uniforms=H.getUniforms(C),C.onBeforeCompile(st,v),ct=H.acquireProgram(st,tt),mt.set(tt,ct),me.uniforms=st.uniforms;let ht=me.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(ht.clippingPlanes=W.uniform),Xe(C,st),me.needsLights=xt(C),me.lightsStateVersion=je,me.needsLights&&(ht.ambientLightColor.value=Q.state.ambient,ht.lightProbe.value=Q.state.probe,ht.directionalLights.value=Q.state.directional,ht.directionalLightShadows.value=Q.state.directionalShadow,ht.spotLights.value=Q.state.spot,ht.spotLightShadows.value=Q.state.spotShadow,ht.rectAreaLights.value=Q.state.rectArea,ht.ltc_1.value=Q.state.rectAreaLTC1,ht.ltc_2.value=Q.state.rectAreaLTC2,ht.pointLights.value=Q.state.point,ht.pointLightShadows.value=Q.state.pointShadow,ht.hemisphereLights.value=Q.state.hemi,ht.directionalShadowMap.value=Q.state.directionalShadowMap,ht.directionalShadowMatrix.value=Q.state.directionalShadowMatrix,ht.spotShadowMap.value=Q.state.spotShadowMap,ht.spotLightMatrix.value=Q.state.spotLightMatrix,ht.spotLightMap.value=Q.state.spotLightMap,ht.pointShadowMap.value=Q.state.pointShadowMap,ht.pointShadowMatrix.value=Q.state.pointShadowMatrix),me.currentProgram=ct,me.uniformsList=null,ct}function Ye(C){if(C.uniformsList===null){let K=C.currentProgram.getUniforms();C.uniformsList=Cr.seqWithValue(K.seq,C.uniforms)}return C.uniformsList}function Xe(C,K){let fe=oe.get(C);fe.outputColorSpace=K.outputColorSpace,fe.batching=K.batching,fe.batchingColor=K.batchingColor,fe.instancing=K.instancing,fe.instancingColor=K.instancingColor,fe.instancingMorph=K.instancingMorph,fe.skinning=K.skinning,fe.morphTargets=K.morphTargets,fe.morphNormals=K.morphNormals,fe.morphColors=K.morphColors,fe.morphTargetsCount=K.morphTargetsCount,fe.numClippingPlanes=K.numClippingPlanes,fe.numIntersection=K.numClipIntersection,fe.vertexAlphas=K.vertexAlphas,fe.vertexTangents=K.vertexTangents,fe.toneMapping=K.toneMapping}function it(C,K,fe,me,Q){K.isScene!==!0&&(K=$),Oe.resetTextureUnits();let Fe=K.fog,je=me.isMeshStandardMaterial?K.environment:null,st=A===null?v.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Ts,tt=(me.isMeshStandardMaterial?Ze:Pe).get(me.envMap||je),mt=me.vertexColors===!0&&!!fe.attributes.color&&fe.attributes.color.itemSize===4,ct=!!fe.attributes.tangent&&(!!me.normalMap||me.anisotropy>0),ht=!!fe.morphAttributes.position,Mt=!!fe.morphAttributes.normal,ot=!!fe.morphAttributes.color,Vt=Oi;me.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Vt=v.toneMapping);let It=fe.morphAttributes.position||fe.morphAttributes.normal||fe.morphAttributes.color,Rt=It!==void 0?It.length:0,dt=oe.get(me),Ot=f.state.lights;if(Be===!0&&(de===!0||C!==b)){let tn=C===b&&me.id===y;W.setState(me,C,tn)}let Ct=!1;me.version===dt.__version?(dt.needsLights&&dt.lightsStateVersion!==Ot.state.version||dt.outputColorSpace!==st||Q.isBatchedMesh&&dt.batching===!1||!Q.isBatchedMesh&&dt.batching===!0||Q.isBatchedMesh&&dt.batchingColor===!0&&Q.colorTexture===null||Q.isBatchedMesh&&dt.batchingColor===!1&&Q.colorTexture!==null||Q.isInstancedMesh&&dt.instancing===!1||!Q.isInstancedMesh&&dt.instancing===!0||Q.isSkinnedMesh&&dt.skinning===!1||!Q.isSkinnedMesh&&dt.skinning===!0||Q.isInstancedMesh&&dt.instancingColor===!0&&Q.instanceColor===null||Q.isInstancedMesh&&dt.instancingColor===!1&&Q.instanceColor!==null||Q.isInstancedMesh&&dt.instancingMorph===!0&&Q.morphTexture===null||Q.isInstancedMesh&&dt.instancingMorph===!1&&Q.morphTexture!==null||dt.envMap!==tt||me.fog===!0&&dt.fog!==Fe||dt.numClippingPlanes!==void 0&&(dt.numClippingPlanes!==W.numPlanes||dt.numIntersection!==W.numIntersection)||dt.vertexAlphas!==mt||dt.vertexTangents!==ct||dt.morphTargets!==ht||dt.morphNormals!==Mt||dt.morphColors!==ot||dt.toneMapping!==Vt||dt.morphTargetsCount!==Rt)&&(Ct=!0):(Ct=!0,dt.__version=me.version);let Kt=dt.currentProgram;Ct===!0&&(Kt=qe(me,K,Q));let Jn=!1,Nt=!1,bi=!1,Gt=Kt.getUniforms(),en=dt.uniforms;if(J.useProgram(Kt.program)&&(Jn=!0,Nt=!0,bi=!0),me.id!==y&&(y=me.id,Nt=!0),Jn||b!==C){J.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),Gt.setValue(w,"projectionMatrix",C.projectionMatrix),Gt.setValue(w,"viewMatrix",C.matrixWorldInverse);let ln=Gt.map.cameraPosition;ln!==void 0&&ln.setValue(w,Le.setFromMatrixPosition(C.matrixWorld)),z.logarithmicDepthBuffer&&Gt.setValue(w,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(me.isMeshPhongMaterial||me.isMeshToonMaterial||me.isMeshLambertMaterial||me.isMeshBasicMaterial||me.isMeshStandardMaterial||me.isShaderMaterial)&&Gt.setValue(w,"isOrthographic",C.isOrthographicCamera===!0),b!==C&&(b=C,Nt=!0,bi=!0)}if(Q.isSkinnedMesh){Gt.setOptional(w,Q,"bindMatrix"),Gt.setOptional(w,Q,"bindMatrixInverse");let tn=Q.skeleton;tn&&(tn.boneTexture===null&&tn.computeBoneTexture(),Gt.setValue(w,"boneTexture",tn.boneTexture,Oe))}Q.isBatchedMesh&&(Gt.setOptional(w,Q,"batchingTexture"),Gt.setValue(w,"batchingTexture",Q._matricesTexture,Oe),Gt.setOptional(w,Q,"batchingIdTexture"),Gt.setValue(w,"batchingIdTexture",Q._indirectTexture,Oe),Gt.setOptional(w,Q,"batchingColorTexture"),Q._colorsTexture!==null&&Gt.setValue(w,"batchingColorTexture",Q._colorsTexture,Oe));let hn=fe.morphAttributes;if((hn.position!==void 0||hn.normal!==void 0||hn.color!==void 0)&&ae.update(Q,fe,Kt),(Nt||dt.receiveShadow!==Q.receiveShadow)&&(dt.receiveShadow=Q.receiveShadow,Gt.setValue(w,"receiveShadow",Q.receiveShadow)),me.isMeshGouraudMaterial&&me.envMap!==null&&(en.envMap.value=tt,en.flipEnvMap.value=tt.isCubeTexture&&tt.isRenderTargetTexture===!1?-1:1),me.isMeshStandardMaterial&&me.envMap===null&&K.environment!==null&&(en.envMapIntensity.value=K.environmentIntensity),Nt&&(Gt.setValue(w,"toneMappingExposure",v.toneMappingExposure),dt.needsLights&&Ve(en,bi),Fe&&me.fog===!0&&se.refreshFogUniforms(en,Fe),se.refreshMaterialUniforms(en,me,k,G,f.state.transmissionRenderTarget[C.id]),Cr.upload(w,Ye(dt),en,Oe)),me.isShaderMaterial&&me.uniformsNeedUpdate===!0&&(Cr.upload(w,Ye(dt),en,Oe),me.uniformsNeedUpdate=!1),me.isSpriteMaterial&&Gt.setValue(w,"center",Q.center),Gt.setValue(w,"modelViewMatrix",Q.modelViewMatrix),Gt.setValue(w,"normalMatrix",Q.normalMatrix),Gt.setValue(w,"modelMatrix",Q.matrixWorld),me.isShaderMaterial||me.isRawShaderMaterial){let tn=me.uniformsGroups;for(let ln=0,E=tn.length;ln<E;ln++){let B=tn[ln];rt.update(B,Kt),rt.bind(B,Kt)}}return Kt}function Ve(C,K){C.ambientLightColor.needsUpdate=K,C.lightProbe.needsUpdate=K,C.directionalLights.needsUpdate=K,C.directionalLightShadows.needsUpdate=K,C.pointLights.needsUpdate=K,C.pointLightShadows.needsUpdate=K,C.spotLights.needsUpdate=K,C.spotLightShadows.needsUpdate=K,C.rectAreaLights.needsUpdate=K,C.hemisphereLights.needsUpdate=K}function xt(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return I},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(C,K,fe){let me=oe.get(C);me.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,me.__autoAllocateDepthBuffer===!1&&(me.__useRenderToTexture=!1),oe.get(C.texture).__webglTexture=K,oe.get(C.depthTexture).__webglTexture=me.__autoAllocateDepthBuffer?void 0:fe,me.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,K){let fe=oe.get(C);fe.__webglFramebuffer=K,fe.__useDefaultFramebuffer=K===void 0};let yt=w.createFramebuffer();this.setRenderTarget=function(C,K=0,fe=0){A=C,I=K,P=fe;let me=!0,Q=null,Fe=!1,je=!1;if(C){let tt=oe.get(C);if(tt.__useDefaultFramebuffer!==void 0)J.bindFramebuffer(w.FRAMEBUFFER,null),me=!1;else if(tt.__webglFramebuffer===void 0)Oe.setupRenderTarget(C);else if(tt.__hasExternalTextures)Oe.rebindTextures(C,oe.get(C.texture).__webglTexture,oe.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let ht=C.depthTexture;if(tt.__boundDepthTexture!==ht){if(ht!==null&&oe.has(ht)&&(C.width!==ht.image.width||C.height!==ht.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Oe.setupDepthRenderbuffer(C)}}let mt=C.texture;(mt.isData3DTexture||mt.isDataArrayTexture||mt.isCompressedArrayTexture)&&(je=!0);let ct=oe.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(ct[K])?Q=ct[K][fe]:Q=ct[K],Fe=!0):C.samples>0&&Oe.useMultisampledRTT(C)===!1?Q=oe.get(C).__webglMultisampledFramebuffer:Array.isArray(ct)?Q=ct[fe]:Q=ct,F.copy(C.viewport),V.copy(C.scissor),N=C.scissorTest}else F.copy(Me).multiplyScalar(k).floor(),V.copy(_e).multiplyScalar(k).floor(),N=Ke;if(fe!==0&&(Q=yt),J.bindFramebuffer(w.FRAMEBUFFER,Q)&&me&&J.drawBuffers(C,Q),J.viewport(F),J.scissor(V),J.setScissorTest(N),Fe){let tt=oe.get(C.texture);w.framebufferTexture2D(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_CUBE_MAP_POSITIVE_X+K,tt.__webglTexture,fe)}else if(je){let tt=K;for(let mt=0;mt<C.textures.length;mt++){let ct=oe.get(C.textures[mt]);w.framebufferTextureLayer(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0+mt,ct.__webglTexture,fe,tt)}}else if(C!==null&&fe!==0){let tt=oe.get(C.texture);w.framebufferTexture2D(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_2D,tt.__webglTexture,fe)}y=-1},this.readRenderTargetPixels=function(C,K,fe,me,Q,Fe,je,st=0){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let tt=oe.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&je!==void 0&&(tt=tt[je]),tt){J.bindFramebuffer(w.FRAMEBUFFER,tt);try{let mt=C.textures[st],ct=mt.format,ht=mt.type;if(!z.textureFormatReadable(ct)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!z.textureTypeReadable(ht)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}K>=0&&K<=C.width-me&&fe>=0&&fe<=C.height-Q&&(C.textures.length>1&&w.readBuffer(w.COLOR_ATTACHMENT0+st),w.readPixels(K,fe,me,Q,Re.convert(ct),Re.convert(ht),Fe))}finally{let mt=A!==null?oe.get(A).__webglFramebuffer:null;J.bindFramebuffer(w.FRAMEBUFFER,mt)}}},this.readRenderTargetPixelsAsync=async function(C,K,fe,me,Q,Fe,je,st=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let tt=oe.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&je!==void 0&&(tt=tt[je]),tt)if(K>=0&&K<=C.width-me&&fe>=0&&fe<=C.height-Q){J.bindFramebuffer(w.FRAMEBUFFER,tt);let mt=C.textures[st],ct=mt.format,ht=mt.type;if(!z.textureFormatReadable(ct))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!z.textureTypeReadable(ht))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Mt=w.createBuffer();w.bindBuffer(w.PIXEL_PACK_BUFFER,Mt),w.bufferData(w.PIXEL_PACK_BUFFER,Fe.byteLength,w.STREAM_READ),C.textures.length>1&&w.readBuffer(w.COLOR_ATTACHMENT0+st),w.readPixels(K,fe,me,Q,Re.convert(ct),Re.convert(ht),0);let ot=A!==null?oe.get(A).__webglFramebuffer:null;J.bindFramebuffer(w.FRAMEBUFFER,ot);let Vt=w.fenceSync(w.SYNC_GPU_COMMANDS_COMPLETE,0);return w.flush(),await Hp(w,Vt,4),w.bindBuffer(w.PIXEL_PACK_BUFFER,Mt),w.getBufferSubData(w.PIXEL_PACK_BUFFER,0,Fe),w.deleteBuffer(Mt),w.deleteSync(Vt),Fe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,K=null,fe=0){let me=Math.pow(2,-fe),Q=Math.floor(C.image.width*me),Fe=Math.floor(C.image.height*me),je=K!==null?K.x:0,st=K!==null?K.y:0;Oe.setTexture2D(C,0),w.copyTexSubImage2D(w.TEXTURE_2D,fe,0,0,je,st,Q,Fe),J.unbindTexture()};let gt=w.createFramebuffer(),_t=w.createFramebuffer();this.copyTextureToTexture=function(C,K,fe=null,me=null,Q=0,Fe=null){Fe===null&&(Q!==0?(gr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Fe=Q,Q=0):Fe=0);let je,st,tt,mt,ct,ht,Mt,ot,Vt,It=C.isCompressedTexture?C.mipmaps[Fe]:C.image;if(fe!==null)je=fe.max.x-fe.min.x,st=fe.max.y-fe.min.y,tt=fe.isBox3?fe.max.z-fe.min.z:1,mt=fe.min.x,ct=fe.min.y,ht=fe.isBox3?fe.min.z:0;else{let hn=Math.pow(2,-Q);je=Math.floor(It.width*hn),st=Math.floor(It.height*hn),C.isDataArrayTexture?tt=It.depth:C.isData3DTexture?tt=Math.floor(It.depth*hn):tt=1,mt=0,ct=0,ht=0}me!==null?(Mt=me.x,ot=me.y,Vt=me.z):(Mt=0,ot=0,Vt=0);let Rt=Re.convert(K.format),dt=Re.convert(K.type),Ot;K.isData3DTexture?(Oe.setTexture3D(K,0),Ot=w.TEXTURE_3D):K.isDataArrayTexture||K.isCompressedArrayTexture?(Oe.setTexture2DArray(K,0),Ot=w.TEXTURE_2D_ARRAY):(Oe.setTexture2D(K,0),Ot=w.TEXTURE_2D),w.pixelStorei(w.UNPACK_FLIP_Y_WEBGL,K.flipY),w.pixelStorei(w.UNPACK_PREMULTIPLY_ALPHA_WEBGL,K.premultiplyAlpha),w.pixelStorei(w.UNPACK_ALIGNMENT,K.unpackAlignment);let Ct=w.getParameter(w.UNPACK_ROW_LENGTH),Kt=w.getParameter(w.UNPACK_IMAGE_HEIGHT),Jn=w.getParameter(w.UNPACK_SKIP_PIXELS),Nt=w.getParameter(w.UNPACK_SKIP_ROWS),bi=w.getParameter(w.UNPACK_SKIP_IMAGES);w.pixelStorei(w.UNPACK_ROW_LENGTH,It.width),w.pixelStorei(w.UNPACK_IMAGE_HEIGHT,It.height),w.pixelStorei(w.UNPACK_SKIP_PIXELS,mt),w.pixelStorei(w.UNPACK_SKIP_ROWS,ct),w.pixelStorei(w.UNPACK_SKIP_IMAGES,ht);let Gt=C.isDataArrayTexture||C.isData3DTexture,en=K.isDataArrayTexture||K.isData3DTexture;if(C.isDepthTexture){let hn=oe.get(C),tn=oe.get(K),ln=oe.get(hn.__renderTarget),E=oe.get(tn.__renderTarget);J.bindFramebuffer(w.READ_FRAMEBUFFER,ln.__webglFramebuffer),J.bindFramebuffer(w.DRAW_FRAMEBUFFER,E.__webglFramebuffer);for(let B=0;B<tt;B++)Gt&&(w.framebufferTextureLayer(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,oe.get(C).__webglTexture,Q,ht+B),w.framebufferTextureLayer(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,oe.get(K).__webglTexture,Fe,Vt+B)),w.blitFramebuffer(mt,ct,je,st,Mt,ot,je,st,w.DEPTH_BUFFER_BIT,w.NEAREST);J.bindFramebuffer(w.READ_FRAMEBUFFER,null),J.bindFramebuffer(w.DRAW_FRAMEBUFFER,null)}else if(Q!==0||C.isRenderTargetTexture||oe.has(C)){let hn=oe.get(C),tn=oe.get(K);J.bindFramebuffer(w.READ_FRAMEBUFFER,gt),J.bindFramebuffer(w.DRAW_FRAMEBUFFER,_t);for(let ln=0;ln<tt;ln++)Gt?w.framebufferTextureLayer(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,hn.__webglTexture,Q,ht+ln):w.framebufferTexture2D(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_2D,hn.__webglTexture,Q),en?w.framebufferTextureLayer(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,tn.__webglTexture,Fe,Vt+ln):w.framebufferTexture2D(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_2D,tn.__webglTexture,Fe),Q!==0?w.blitFramebuffer(mt,ct,je,st,Mt,ot,je,st,w.COLOR_BUFFER_BIT,w.NEAREST):en?w.copyTexSubImage3D(Ot,Fe,Mt,ot,Vt+ln,mt,ct,je,st):w.copyTexSubImage2D(Ot,Fe,Mt,ot,mt,ct,je,st);J.bindFramebuffer(w.READ_FRAMEBUFFER,null),J.bindFramebuffer(w.DRAW_FRAMEBUFFER,null)}else en?C.isDataTexture||C.isData3DTexture?w.texSubImage3D(Ot,Fe,Mt,ot,Vt,je,st,tt,Rt,dt,It.data):K.isCompressedArrayTexture?w.compressedTexSubImage3D(Ot,Fe,Mt,ot,Vt,je,st,tt,Rt,It.data):w.texSubImage3D(Ot,Fe,Mt,ot,Vt,je,st,tt,Rt,dt,It):C.isDataTexture?w.texSubImage2D(w.TEXTURE_2D,Fe,Mt,ot,je,st,Rt,dt,It.data):C.isCompressedTexture?w.compressedTexSubImage2D(w.TEXTURE_2D,Fe,Mt,ot,It.width,It.height,Rt,It.data):w.texSubImage2D(w.TEXTURE_2D,Fe,Mt,ot,je,st,Rt,dt,It);w.pixelStorei(w.UNPACK_ROW_LENGTH,Ct),w.pixelStorei(w.UNPACK_IMAGE_HEIGHT,Kt),w.pixelStorei(w.UNPACK_SKIP_PIXELS,Jn),w.pixelStorei(w.UNPACK_SKIP_ROWS,Nt),w.pixelStorei(w.UNPACK_SKIP_IMAGES,bi),Fe===0&&K.generateMipmaps&&w.generateMipmap(Ot),J.unbindTexture()},this.initRenderTarget=function(C){oe.get(C).__webglFramebuffer===void 0&&Oe.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?Oe.setTextureCube(C,0):C.isData3DTexture?Oe.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?Oe.setTexture2DArray(C,0):Oe.setTexture2D(C,0),J.unbindTexture()},this.resetState=function(){I=0,P=0,A=null,J.reset(),Ce.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ti}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ft._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ft._getUnpackColorSpace()}};var Xh=he,{sin:Bs,cos:VS}=Math;async function Sm(){async function n(a){let l=await fetch("./art/"+a+".pack");if(!l.ok)throw Error("Unable to read "+a);return new Response(l.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}let[e,t,i,s,r]=await Promise.all(["hall.json","hall.bin","red","blue","relief"].map(n));return{data:JSON.parse(new TextDecoder().decode(e)),hall:t,red:i,blue:s,relief:r}}function HS(n,e){let t=new br(new Uint8Array(e),512,512);t.wrapS=t.wrapT=pr,t.minFilter=fh,t.magFilter=Bn,t.generateMipmaps=!0,t.needsUpdate=!0;let i={relief:{value:t},clock:{value:0},level:{value:0},feet:{value:[new Xh,new Xh]}},o={uniforms:i,vertexShader:`
 attribute vec4 pigments;
 attribute vec3 detail;
 varying vec3 pos,n;
 varying vec4 hue;
 varying vec3 mask;
 uniform float clock;
 void main(){
   vec3 a=position;
   #ifdef AURA
   if(pigments.w>1.5)a.x+=.36*sin(clock+position.z);
   #endif
   vec4 world=modelMatrix*vec4(a,1.);
   pos=world.xyz;n=mat3(modelMatrix)*normal;
   hue=pigments;mask=detail;
   gl_Position=projectionMatrix*viewMatrix*world;
 }`,fragmentShader:`
 varying vec3 pos,n;
 varying vec4 hue;
 varying vec3 mask;
 uniform float clock,level;
 uniform vec3 feet[2];
 uniform sampler2D relief;
 void main(){
   vec3 v=cameraPosition-pos;
   float d=length(v);
   vec3 base=hue.rgb/255.;
   float m=hue.w;
   #ifdef AURA
    vec2 st=mask.yz*2.-1.;
    float w=pow(max(0.,1.-length(st)),2.8);
    if(m>.5&&m<1.5)w=.15*pow(1.-abs(st.x),2.)*mask.z;
    gl_FragColor=vec4(base*w*exp(-d*.022)*smoothstep(.7,2.,d),1.);
   #else
    vec3 N=normalize(n);
    if(dot(N,v)<0.)N=-N;
    vec2 uv=abs(N.y)>.62?pos.xz:vec2(abs(N.x)>.65?pos.z:pos.x,pos.y);
    if(m==6.)uv.y=uv.y*.27+clock*2.;
    vec4 noise=texture2D(relief,uv*.258);
    vec3 L=normalize(vec3(.42,.8,-.5));
    vec3 R=normalize(N+.24*(noise.gbg-.5));
    float sun=.56+.45*smoothstep(-.2,.5,sin(pos.x*.064-pos.z*.121+pos.y*.071));
    float lambert=max(0.,dot(L,R));
    float rim=pow(1.-clamp(dot(R,normalize(v)),0.,1.),4.);
    vec3 c=base*(vec3(.65,.59,.8)+vec3(.57,.43,.22)*sun*lambert);
    c*=mask.x/128.*(.71+.55*noise.r);
    vec2 edge=min(mask.yz,1.-mask.yz);
    if(m<1.5)c*=.72+.28*smoothstep(0.,.022,min(edge.x,edge.y));
    if(m==1.)c+=base*(.37*rim+.24*pow(abs(R.y),4.))+.22*pow(max(dot(R,normalize(L+normalize(v))),0.),25.);
    if(m==4.)c=base*(1.2+.25*noise.r);
    if(m==5.)c=base*(1.22+.22*noise.r);
    if(m==6.)c=base*(.72+noise.r*.95);
    vec3 u=pos-feet[0],b=pos-feet[1];
    c*=1.-.62*exp(-min(dot(u,u),dot(b,b))*3.1);
    float fog=max(1.-exp(-max(d-8.,0.)*.012),clamp((level-pos.y-4.)*.041,0.,.95));
    vec3 haze=mix(vec3(.34,.24,.45),vec3(.86,.53,.38),exp(-.053*abs(level-pos.y-13.)));
    gl_FragColor=vec4(mix(c,haze,fog*(m==5.?.53:1.)),1.);
   #endif
 }`,side:kn},a=new Pn(o),l=new Pn({...o,defines:{AURA:1},transparent:!0,blending:zo,depthWrite:!1,forceSinglePass:!0});return{wall:a,light:l,uniforms:i}}function Mm(n,e){let{data:t,hall:i}=n,s=new DataView(i),r=HS(i,n.relief),o=0,a=t.meshes.map(f=>{let M=s.getUint32(o,!0),_=s.getUint32(o+4,!0);o+=8;let v=new wn,R=new Float32Array(M*3),I=new Uint8Array(M*4),P=new Uint8Array(M*3);for(let A=0;A<M;A++,o+=20){for(let y=0;y<3;y++)R[3*A+y]=s.getFloat32(o+4*y,!0),P[3*A+y]=s.getUint8(o+16+y);for(let y=0;y<4;y++)I[4*A+y]=s.getUint8(o+12+y)}return v.setAttribute("position",new Jt(R,3)),v.setAttribute("pigments",new Jt(I,4)),v.setAttribute("detail",new Jt(P,3)),v.setIndex(new Jt(new Uint32Array(i,o,_),1)),o+=_*4,v.computeVertexNormals(),v.computeBoundingSphere(),v}),l=[],c=[],u=[],d=[],h=[];t.parts.forEach((f,M)=>{let{p:_,s:v,q:R,parent:I,mesh:P,name:A,light:y}=f,b=P<0?new Rn:new un(a[P],y?r.light:r.wall);b.position.set(_.x,_.y,-_.z),b.quaternion.set(-R.x,-R.y,R.z,R.w),b.scale.set(v.x,v.y,v.z),b.name=A,b.matrixAutoUpdate=!1,b.updateMatrix(),l.push(b),(I<0?e:l[I]).add(b),A==="Key"&&u.push(b),A==="Door leaf"&&d.push(b),(A==="Escapement"||A==="Winch")&&c.push(b)}),e.updateMatrixWorld(!0);for(let f of l)if(f.isMesh){let M=f.geometry.boundingSphere.clone().applyMatrix4(f.matrixWorld),_=/Golden sedge|Piston|Rug|Car[t]|Dust|Creepers|frieze|Aura|Suspension|Balcony/i.test(f.name);/^(Seal|Flail|Sweeper|Teeth |Tripwire|Key)$/.test(f.name)||h.push([f,M.center,M.radius,_])}let p=-1,g=-1,x;function m(f,M,_,v){let{s:R,c:I}=f;if(r.uniforms.clock.value=v,r.uniforms.level.value=I.anchor.y,p!==R.n){if(p>=0&&p<36)for(let P of t.courts[p].steps){let{x:A,y,z:b}=t.parts[P.id].p;l[P.id].position.set(A,y,-b),l[P.id].updateMatrix()}p=R.n,g=-1,x=R.n<36?l[I.root].children.find(P=>P.name==="Seal"):null}if(v-g>.36){for(let[P,A,y,b]of h){let F=(b?_?34:55:_?83:129)+y;P.visible=A.distanceToSquared(M)<F*F}g=v}x&&(x.visible=!R.cross);for(let[P,A]of c.entries())A.visible&&(A.rotation.z=v*(P%2?.14:-.13),A.updateMatrix());u.forEach((P,A)=>P.visible=A<Math.floor((R.n+Number(R.cross))/3)),d.forEach((P,A)=>{P.position.x=(A?1:-1)*(3+5.7*R.gate*R.gate*(3-2*R.gate)),P.updateMatrix()}),R.cross&&(I.traps.forEach(P=>{let{hidden:A,yaw:y,tilt:b,dy:F}=f.trap(P),V=l[P.id];V.visible=!A,V.rotation.set(0,-(y||0),b||0),V.position.y=P.y+(F||0),V.updateMatrix()}),I.steps.forEach((P,A)=>{let y=f.step(A),b=l[P.id];b.position.set(y.x,y.y,-y.z),b.updateMatrix()}))}return{sync:m,feet:r.uniforms.feet.value}}function qh(n,e,t){let i=new DataView(n),s=0,r=()=>{let A=i.getInt32(s,!0);return s+=4,A},o=()=>{let A=i.getFloat32(s,!0);return s+=4,A};r();let a=r(),l=r(),c=r(),u=[],d={},h=[],p=new Rn;for(let A=0;A<a;A++){let y=i.getUint8(s++),b=new TextDecoder().decode(new Uint8Array(n,s,y));s+=y;let F=r(),V=new xr,N=new Xh(o(),o(),-o());h.push(N),V.name=b,V.position.copy(N),F>=0&&(V.position.sub(h[F]),u[F].add(V)),u.push(V),d[b]=V}let g=new Float32Array(l*3),x=new Float32Array(l*3),m=new Uint16Array(l*4),f=new Float32Array(l*4);for(let A=0;A<l;A++){g.set([o(),o(),-o()],3*A),x.set([o()**2.2,o()**2.2,o()**2.2],3*A),s+=8,m[4*A]=o(),m[4*A+1]=o();let y=o();f[4*A]=1-y,f[4*A+1]=y,s+=12}let M=new Uint16Array(c);for(let A=0;A<c;A++)M[A]=r();let _=new wn;for(let[A,y,b]of[["position",g,3],["color",x,3],["skinIndex",m,4],["skinWeight",f,4]])_.setAttribute(A,new Jt(y,b));_.setIndex(new Jt(M,1)),_.computeVertexNormals();let v=new Ao(_,new As({vertexColors:!0,side:kn,roughness:.73}));v.frustumCulled=!1;for(let A of u)A.parent||v.add(A);v.updateMatrixWorld(!0),v.bind(new Ro(u)),p.add(v),e.add(p);let R=0,I=d.Pelvis.position.y;function P(A,y=0,b=0,F=0){let V=d[A];V&&V.rotation.set(-y*Zn,-b*Zn,F*Zn,"YXZ")}return(A,y,b)=>{p.position.set(A.x,A.y,-A.z),p.rotation.y=-A.dir;let F=Math.min(1,A.speed/6),V=!A.g,N=A.slide,O=A.glide;R+=y*F*12;let X=Bs(R)*F,L=A.dash?52:O?31:N?-11:V?19:F*17;d.Pelvis.position.y=I+(N?-.31:.017*Bs(b*2)-.06*F*Math.abs(X)),P("Spine",L*.7,X*9),P("Chest",L*.3),P("Head",-L*.79+Bs(b)*2),P("Mane",F*13+Bs(b*2)*3),P("Ends",F*8,0,4*Bs(b*2));for(let G of[-1,1]){let k=G>0?"R":"L",Y=G*X,ie=N?-68+14*G:V?-22-G*27:Y*37-13*F,Me=N?62+G*24:V?54:F*(18+Math.max(0,-G*VS(R))*50);P("Thigh"+k,ie),P("Knee"+k,Me),P("Foot"+k,-ie-Me,7*G),P("Arm"+k,5-43*Y,-8*G,(O?69:V?36:10)*G),P("Elbow"+k,-11-37*F);let _e=Bs(b*(V?6:2))*(V?11:4);P("Wing"+k,-L*.7,G*(8+F*15-_e*.6),G*(_e+(O?t?33:16:0))),P("Pinion"+k,5,G*_e,G*_e*.8),P("Skirt"+k,Math.min(0,ie*.62))}for(let G=0;G<8;G++)P("Tail"+G,F*(G<3?10:2),4*Bs(b*2-G*.6));return p}}var GS=he,Yh=Math.PI,{sin:Ir,cos:$o}=Math,Ko=16720220,Dr=2023423,In=5177290,Dn=16761948,$h=3024700;function wm(n,e,t){let i=new yl({canvas:n,antialias:!1,alpha:!1,powerPreference:"high-performance"});i.setScissorTest(!0);let s=new wo;s.background=new Tt(6312041),s.fog=new Mo(8804980,.009);let r=new ko(16769729,2.5);r.position.set(-9,17,5),s.add(new Oo(16775924,13011876,1.95),r);let o=Mm(e,s),a=new Rn,l=new Rn;s.add(a),a.add(l);let c=[qh(e.red,a,0),qh(e.blue,a,1)],u=[0,1].map(()=>({chase:new pn(54,1,.06,260),plan:new Cs(-11,11,11,-11,.05,26)})),d=new Lo(1),h=new Do(1,1,.14,32),p=new ss,g=new Fo(1,.044,5,40),x={},m=[],f=[],M={};function _(O,X,L,G,k,Y,ie=Y,Me=Y,_e=!0){let Ke=X+"_"+_e,xe=x[Ke]??=_e?new Es({color:X}):new As({color:X}),Be=new un(O,xe);return Be.position.set(L,G,-k),Be.scale.set(Y,ie,Me),l.add(Be),Be}function v(O,X,L,G,k){let Y=_(g,O,X,L,G,k);return Y.rotation.x=Yh/2,Y}function R(O,X,L,G,k=16773075){if(!O)return;let Y=O+"-"+k;if(!M[Y]){let Me=document.createElement("canvas");Me.width=256,Me.height=96;let _e=Me.getContext("2d"),Ke=O.length>2?245:111;_e.fillStyle="rgba(20,15,33,.93)",_e.strokeStyle="#"+k.toString(16).padStart(6,"0"),_e.lineWidth=4,_e.beginPath(),_e.roundRect(128-Ke/2,6,Ke,82,14),_e.fill(),_e.stroke(),_e.fillStyle=_e.strokeStyle,_e.font="bold 54px system-ui",_e.textAlign="center",_e.textBaseline="middle",_e.fillText(O,128,50,218);let xe=new Co(Me);xe.colorSpace=Sn,M[Y]=new _r({map:xe,depthTest:!1,depthWrite:!1,transparent:!0})}let ie=new Eo(M[Y]);ie.renderOrder=40,ie.position.set(X,L,-G),ie.scale.set(2.12,.8,1),l.add(ie),m.push(ie)}function I(O,X,L,G){let k=new Rn;for(let Y of[0,1,-1]){let ie=_(p,16772530,Y*.15,.24,Y?.84:.54,.12,.1,Y?.48:1.05);ie.rotation.y=-Y*.7,k.add(ie)}k.rotation.y=-G*Zn,k.position.set(O,0,-X),t.d.kind===6&&(f[L]=k,k.scale.setScalar(1.48)),l.add(k)}function P(){let{s:O,c:X,d:L}=t,G=O.b;if(l.clear(),f.length=0,m.length=0,O.n===36){O.gate||(R("P1",-3,1.1,2,Ko),R("P2",3,1.1,2,Dr));return}if(O.cross){v(In,0,X.rise+.08,48,2.6),m.push(_(d,In,0,X.rise+2.55,48,.72,1.46,.72)),R("NEXT",0,X.rise+4.5,48,In);return}let{kind:k,value:Y,goal:ie,nodes:Me}=L,_e=G.v;if(k===5){for(let Ke of L.docks){let{x:xe,z:Be}=io(Ke);v(In,xe,.09,Be,.85)}for(let Ke of L.walls){let{x:xe,z:Be}=io(Ke);_(p,$h,xe,.28,Be,1.65,.56,1.65,!1),_(p,Ko,xe,.58,Be,1.48,.03,.11)}for(let Ke=0;Ke<=7;Ke++){let xe=(Ke-3.5)*1.83;_(p,Dn,xe,.052,0,.027,.014,12.81),_(p,Dn,0,.052,xe,12.81,.014,.027)}}Me.forEach((Ke,xe)=>{let{x:Be,z:de}=wu(G,L,xe),ve=k===6?2:k===0||k===9?1.54:k===3?.99:1.16,Le=9462341,ke="",$=1.23,Se=16773075;switch(k){case 0:{let ye=Su(O).indexOf(xe);ye>=0&&(Le=Se=ye?Dr:Ko,ke="P"+(ye+1),$=2.2,m.push(_(d,Le,Be,1.21,de,.38,.69,.38)));break}case 1:ke=""+(xe+1),xe===Ra(G,L)&&(Le=Dn,$=2.4,_(d,Dn,Be,1,de,.55,.99,.55));break;case 2:{let ye=Mu(G,L);if(Le=xe<ye?In:xe===ye?Dn:11503451,ke=xe===Me.length-1?"STAR":String(xe+1),$=2.15,_(h,$h,Be,.51,de,.31,6,.31,!1),_(d,Dr,Be,1.28,de,.34,.52,.34),xe<Me.length-1&&(I(Be,de,xe,_e[xe]*90),xe<=ye)){let w=Me[xe+1],ce=xe===ye?3:Math.hypot(Be-w.x,de-w.z),Ee=_e[xe]*Yh/2;_(p,Dn,Be+Ir(Ee)*ce/2,1.28,de+$o(Ee)*ce/2,.106,.106,ce).rotation.y=-Ee}break}case 3:ke=String(ie[xe]),Le=_e[xe]?In:xe<L.cols?Ko:Dr,_(h,Le,Be,.39,de,.41,2.7,.41,!1);break;case 4:Le=_e[xe]?5783091:In;break;case 5:_(p,2200978,Be,.7,de,1.48,1.4,1.48,!1);for(let ye of[.1,1.36])_(p,15313488,Be,ye,de,1.55,.12,1.55,!1);v(Dn,Be,1.43,de,.61);return;case 6:Le=G.last===xe?In:xe?Dr:Ko,ke=G.last===xe?"LOCK":no(O,xe)?"NOW":xe?"P2":"P1";for(let ye=-6;ye<=6;ye++){let w=ye*(37-t.tier*5)*Zn/6;_(p,In,Be+1.65*Ir(w),.19,de+1.65*$o(w),.2,.05,.42).rotation.y=-w}I(Be,de,xe,to(O,xe));break;case 7:Le=_e[xe]?In:G.last===xe||G.prev===xe?Dn:9659200,ke=Le===9659200?"?":String.fromCharCode(ie[xe]+65);break;case 8:Le=_e[xe]?Dn:In,ke="NESW"[_e[xe]],I(Be,de,xe,_e[xe]*90);break;case 9:Le=G.last===xe?In:xe===2?Dn:8937795,_(h,Dn,Be,.92,de,.11,13,.11),G.towers[xe].forEach((ye,w)=>{let ce=.3+.234*ye;_(h,ye%2?13072180:1677978,Be,G.last===xe&&w===G.towers[xe].length-1?2.09:.3+w*.285,de,ce,1.75,ce,!1)}),$=2.73,ke=G.last===xe?"LIFT":xe===2?"END":"";break;case 10:Le=G.last===xe?Dn:_e[xe]?In:xe===ie[0]?Dr:xe===ie[1]?Dn:9724740,ke=xe===ie[0]?"START":xe===ie[1]?"END":_e[xe]?String(_e[xe]):"";break;case 11:ke=xe===L.count?"TEST":String(_e[xe]),Le=xe===L.count?In:Dn}_(h,$h,Be,.091,de,ve,1,ve,!1),v(Le,Be,.18,de,ve*.92),v(Le,Be,.175,de,ve*.71);for(let ye=0;ye<4;ye++){let w=ye*Yh/2;_(d,Le,Be+Ir(w)*.8*ve,.215,de+$o(w)*.8*ve,.094,.135,.094)}k===4&&_e[xe]===0&&_(h,3391915,Be,.174,de,ve*.55,.04,ve*.55),R(ke,Be,$,de,Se)})}let A="",y="",b=0,F=0,V=1;function N(O,X,L,G,k){let{s:Y,c:ie,d:Me}=t,_e=Y.b,Ke=L==="local",xe=L==="menu",Be=L==="join"?1:0,de=n.clientWidth,ve=n.clientHeight,Le=de+"/"+ve+"/"+V;if(!de||!ve)return;y!==Le&&(y=Le,i.setPixelRatio(Math.min(devicePixelRatio,Math.sqrt((k?72e4:145e4)/(de*ve)))*V),i.setSize(de,ve,!1)),!xe&&++F>50&&(b&&X-b>2.45&&V>.69&&(V-=.16),F=0,b=X),a.position.set(ie.anchor.x,ie.anchor.y,-ie.anchor.z),a.rotation.y=-ie.yaw*Zn,a.updateMatrixWorld();let ke=[Y.n,Y.cross,!!Y.gate,_e?.rev,_e?.last,_e?.prev,_e?.progress,Me?.kind===1&&_e?Ra(_e,Me):"",Me?.kind===6&&_e?[no(Y,0),no(Y,1)]:""].join("/");ke!==A&&(A=ke,P()),m.forEach(w=>{w.isSprite?w.visible=!xe:w.rotation.y=X*1.8}),f.forEach((w,ce)=>w.rotation.y=-to(Y,ce)*Zn),c.forEach((w,ce)=>w(Y.ps[ce],O,X).getWorldPosition(o.feet[ce])),o.sync(t,Ke?o.feet[0].clone().lerp(o.feet[1],.5):o.feet[Be],k,X),s.updateMatrixWorld();let $=Ke&&de<ve,Se=de/(Ke&&!$?2:1),ye=ve/($?2:1);for(let w=0;w<(Ke?2:1);w++){let oe=function(Ze,U,T){return new GS(Ze,U,-T).applyMatrix4(a.matrixWorld)},ce=Ke?w:Be,Ee=Y.ps[ce],z=G[ce],J=Se/ye,te=u[ce].chase;if(xe)te.aspect=J,te.fov=56,te.position.copy(oe(9+Ir(X*.14)*1.6,7.9,-13.3)),te.lookAt(oe(J>1?-15:-1,0,8));else if(z.top&&_e){te=u[ce].plan;let Ze=Math.max(10,8.5/J);te.left=-Ze*J,te.right=-te.left,te.top=Ze,te.bottom=-Ze,te.position.copy(oe(0,10.4,-3.5)),te.lookAt(oe(0,0,0))}else{let Ze=6.25*Math.max(1,Math.min(1.55,.82/J)),U=z.pitch,T=z.yaw;te.fov=57+(Ee.dash?8:0),te.aspect=J;let j=Ze*$o(U);te.position.copy(oe(Ee.x-Ir(T)*j,Ee.y+1.06+Ze*Ir(U),Ee.z-$o(T)*j)),te.lookAt(oe(Ee.x,Ee.y+1.06,Ee.z))}te.updateProjectionMatrix();let Oe=$?0:w*Se,Pe=$?(1-w)*ye:0;i.setViewport(Oe,Pe,Se,ye),i.setScissor(Oe,Pe,Se,ye),i.render(s,te)}}return{draw:N,invalidate:()=>{A=""}}}var ft=n=>document.getElementById(n),ri=[{},{}];function ls(n){Object.assign(ri[n],{yaw:0,pitch:.36,top:!1})}var _l=[["KeyW","KeyS","KeyA","KeyD","Space","ControlLeft","KeyE","KeyQ","Tab","KeyR","KeyF"],["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","AltRight","ControlRight","Enter","Numpad7","Numpad9","Numpad5","Numpad0"]],xl=[ft("red"),ft("blue")],Tm=()=>!!(navigator.userAgentData?.mobile||/Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent)||matchMedia("(pointer:coarse)").matches||navigator.maxTouchPoints>1&&/Macintosh/.test(navigator.userAgent));function Em(n,e,t){let i=new Set,s=[{},{}],r=[{},{}],o=new Map;ls(0),ls(1);let a=()=>n()==="join"?1:0,l=(g,x,m)=>{ri[g].top||(ri[g].yaw+=x,ri[g].pitch=Js(ri[g].pitch+m,.04,1.18))};function c(g,x){if(x==="top"){let m=!ri[g].top;ls(g),ri[g].top=m}else x==="center"?ls(g):r[g][x]=!0}function u(){i.clear(),o.clear();for(let g=0;g<2;g++)s[g]={},r[g]={};document.querySelectorAll(".pad button").forEach(g=>g.classList.remove("on")),document.querySelectorAll(".stick span").forEach(g=>g.style.transform="")}function d(g){let x=xl[g];x.innerHTML='<div class="keys"></div><div class="pad"><div class="stick" aria-label="Move"><span></span></div><button class="jump" data-a="j">Jump</button><button class="dash" data-a="d">Dash</button><button class="use" data-a="u">Use</button><button class="view" data-a="top">View</button><button class="recall" data-a="q">Back</button></div>';let m=x.querySelector(".pad"),f=m.querySelector(".stick");function M(_){let v=o.get(_.pointerId);if(v)if(v.stick){let R=f.getBoundingClientRect(),I=_.clientX-R.left-R.width/2,P=R.top+R.height/2-_.clientY,A=Math.max(R.width*.32,Math.hypot(I,P));I/=A,P/=A,s[g].x=I,s[g].z=P,f.firstChild.style.transform="translate("+I*83+"%,"+-P*83+"%)"}else v.a||(l(g,(_.clientX-v.x)*.006,(_.clientY-v.y)*.005),v.x=_.clientX,v.y=_.clientY)}m.onpointerdown=_=>{if(!e())return;_.preventDefault(),m.setPointerCapture(_.pointerId);let v=_.target.closest("button"),R=v?.dataset.a;o.set(_.pointerId,{a:R,b:v,x:_.clientX,y:_.clientY,stick:_.target===f}),R&&(v.classList.add("on"),c(g,R),R==="j"&&(s[g].h=!0)),M(_)},m.onpointermove=M,m.onpointerup=m.onpointercancel=m.onlostpointercapture=_=>{let v=o.get(_.pointerId);v&&(v.stick&&(s[g].x=s[g].z=0,f.firstChild.style.transform=""),v.a==="j"&&(s[g].h=!1),v.b?.classList.remove("on"),o.delete(_.pointerId))}}d(0),d(1);let h=g=>g==="Numpad1"?"AltRight":g==="NumpadEnter"?"Enter":g;window.addEventListener("keydown",g=>{if(!e())return;let x=h(g.code);if(x==="Escape"||x==="KeyP"){t();return}if(!(!_l.flat().includes(x)&&!x.startsWith("Numpad"))&&!(g.altKey&&x==="Tab")&&(g.preventDefault(),!(i.has(x)||g.repeat))){i.add(x);for(let m=0;m<2;m++){let f=n()==="local"?m:a(),M=_l[m].indexOf(x);M>=4&&M<=9&&c(f,["j","d","u","q","top","center"][M-4])}}}),window.addEventListener("keyup",g=>i.delete(h(g.code))),window.addEventListener("blur",u),document.addEventListener("visibilitychange",u),ft("world").onpointerdown=g=>{e()&&g.pointerType==="mouse"&&ft("world").requestPointerLock?.()?.catch(()=>{})},window.addEventListener("mousemove",g=>{e()&&(document.pointerLockElement||g.buttons===1&&g.target===ft("world"))&&l(a(),g.movementX*.0027,g.movementY*.0027)});function p(g,x){let m=n()==="local"?g:0,f=_l[m],M=n()!=="local",_=N=>+(i.has(f[N])||M&&i.has(_l[1][N])),v=N=>+i.has("Numpad"+N);(g===1||M)&&l(g,(v(6)-v(4))*x*2,(v(2)-v(8))*x*1.7);let R=s[g],I=(R.x||0)+_(3)-_(2),P=(R.z||0)+_(0)-_(1),A=Math.max(1,Math.hypot(I,P)),{yaw:y}=ri[g],b=Math.cos(y)/A,F=Math.sin(y)/A,V={x:b*I+F*P,z:b*P-F*I,walk:!!_(10),h:!!(_(4)||R.h),...r[g]};return r[g]={},V}return{read:p,clear:u}}var Cm=new TextEncoder,WS=new TextDecoder,Xn="Trystero",qn="trystero",gn=(n,e)=>`${qn}:${n}:v${e}`,Os=Symbol.for(`${qn}.socketInitialFailure`),Pm=Symbol.for(`${qn}.slot`),Ne=n=>new Error(`${Xn}: ${n}`),vt=n=>{throw Ne(n)},Pt=JSON.stringify,En=n=>{try{return JSON.parse(n)}catch{throw Ne(`failed to parse JSON (${n.length} bytes)`)}},Ht=n=>Cm.encode(n),Kh=(n,e)=>Cm.encodeInto(n,e),Jo=n=>{let e=0;for(let t=0;t<n.length;t++){let i=n.charCodeAt(t);i<128?e+=1:i<2048?e+=2:i>=55296&&i<=56319&&t+1<n.length&&(n.charCodeAt(t+1)&64512)===56320?(e+=4,t++):e+=3}return e},gi=n=>WS.decode(n),XS={alphabet:"base64url",omitPadding:!0},qS={alphabet:"base64url"},Am=Uint8Array.prototype.toBase64,Rm=Uint8Array.fromBase64,An=typeof Am=="function"?n=>Am.call(n,XS):n=>{let e="";for(let t=0;t<n.byteLength;t++)e+=String.fromCharCode(n[t]);return btoa(e).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/g,"")},oi=typeof Rm=="function"?n=>Rm(n,qS):n=>{let e=n.replace(/-/g,"+").replace(/_/g,"/"),t=atob(e+"=".repeat((4-e.length%4)%4)),i=new Uint8Array(t.length);for(let s=0;s<t.length;s++)i[s]=t.charCodeAt(s);return i},bl="0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz",Jh=/^[A-Za-z0-9_-]+$/,Lr=n=>{let e=0n;for(let t of n)e=e<<8n|BigInt(t);return e},Sl=(n,e)=>{if(n.byteLength!==e.byteLength)return!1;for(let t=0;t<n.byteLength;t++)if(n[t]!==e[t])return!1;return!0},Im=n=>{let e=Ht(n),t=2166136261;for(let i=0;i<e.byteLength;i++)t=Math.imul(t^e[i],16777619);return t^=t>>>16,t=Math.imul(t,2246822507),t^=t>>>13,t=Math.imul(t,3266489909),(t^t>>>16)>>>0},Qt=(n=4096)=>{let e=new Map;return{get size(){return e.size},get:t=>{if(!e.has(t))return;let i=e.get(t);return e.delete(t),e.set(t,i),i},has:t=>e.has(t),set:(t,i)=>{if(e.has(t))e.delete(t);else if(e.size>=n){let s=e.keys().next().value;s!==void 0&&e.delete(s)}e.set(t,i)},delete:t=>e.delete(t),clear:()=>e.clear(),keys:()=>[...e.keys()],entries:()=>[...e.entries()]}};var Lm=()=>{},Dm=(n,e)=>console.error(`${Xn} ${n} error:`,e),Yn=(n,e)=>{let t=new Set,i=0,s=(r,o)=>{try{let a=r(...o);a&&typeof a.then=="function"&&Promise.resolve(a).catch(l=>Dm(n,l))}catch(a){Dm(n,a)}};return[(r,o,a)=>{if(typeof r!="function")throw Ne(`${n.endsWith("handler")?n:`${n} handler`} must be a function`);let l=o?.signal;if(l?.aborted)return Lm;let c=!!o?.once,u=l?new AbortController:null,d,h=()=>{switch(d.phase){case"closed":return;case"replaying":{let x=d.abortCleanup;d={phase:"closed"},x?.abort();return}case"live":{let{entry:x,abortCleanup:m}=d;d={phase:"closed"},m?.abort(),t.delete(x)&&t.size===0&&e?.(!1);return}default:vt(d)}},p=[(...x)=>{d.phase==="live"&&(c&&h(),s(r,x))},h],g=()=>{switch(d.phase){case"replaying":{if(d.epoch!==i){h();return}let x=t.size===0;d={phase:"live",entry:p,abortCleanup:d.abortCleanup},t.add(p),x&&e?.(!0);return}case"live":case"closed":return;default:vt(d)}};if(d={phase:"replaying",epoch:i,abortCleanup:u},u&&l&&l.addEventListener("abort",h,{once:!0,signal:u.signal}),o?.replay&&a){let x=()=>d;for(let m of a()){let f=x();if(f.phase!=="replaying"||f.epoch!==i){h();break}c&&h(),s(r,m)}}return g(),h},(...r)=>{for(let o of Array.from(t))o[0](...r)},()=>{i++;for(let r of Array.from(t))r[1]()},()=>t.size>0]},Ml=(n,e)=>{let t=null;return[(i,s)=>{if(typeof i!="function")throw Ne(`${n} handler must be a function`);let r=s?.signal;if(r?.aborted)return Lm;if(t)throw Ne(`${n} handler already registered; unsubscribe first`);let o=!!s?.once,a=r?new AbortController:null,l=!0,c=()=>{l&&(l=!1,a?.abort(),t?.[1]===c&&(t=null,e?.(null)))},u=((...d)=>{if(l)return o&&c(),i(...d)});return t=[u,c],a&&r&&r.addEventListener("abort",c,{once:!0,signal:a.signal}),e?.(u),c},()=>t?.[0]??null,()=>t?.[1]()]};var zi=(n,e)=>{for(let t of e){let i=n[t];Object.defineProperty(n,t,{get:()=>i,set:()=>{throw new TypeError(`${Xn}: ${t} is a method; call ${t}(handler), which returns an unsubscribe function`)},enumerable:!0,configurable:!0})}return n},wl=`__${qn}Auth`,ci=(n,e)=>n<e?-1:n>e?1:0,Vn=n=>console.warn(`${Xn}: ${n}`),Um=n=>Vn(`no peer with id ${n} found`),Fm=()=>Vn("roles({selfAsAdmin: true}) with an ephemeral identity orphans the room on close; use identity: 'local' or an imported UserIdentity"),$n=(n,e)=>console.error(`${Xn} ${n} error:`,e),Nm=n=>$n("action handler",n),yi="peer disconnected",Ur=Ne(yi),us="peer banned",Hn=Ne(us),Bm=(n,e)=>({code:"banned",message:n?`${us}: ${n}`:us,...n!==void 0?{reason:n}:{},...e?{peerId:e}:{}}),Om=Ne("peer left room"),Zh=Ne("room left"),Fr="room full",Nr=Ne(Fr),Zo="operation aborted",Vi="insufficient authority",jh=Ne("invalid ECDSA P-256 public key"),ks=n=>Ne(`${n} must be a positive safe integer`),jo=n=>Ne(`${n} requires roles() in joinRoom config`),km=jo("self-certifying room ID"),Tl=n=>Ne(`action type "${n}" cannot be redefined`),Hi=n=>`invalid action ${n}`,Qo=n=>`no active peer with id ${n}`,El=n=>Ne(`${n} is required`),{floor:YS}=Math,Al=(n,e)=>Array(n).fill(void 0).map(e),$S=248,hs=n=>{if(n<=0)return"";let e=new Uint8Array(Math.ceil(n*1.15)+4),t="";for(;t.length<n;){crypto.getRandomValues(e);for(let i=0;i<e.byteLength&&t.length<n;i++){let s=e[i];s<$S&&(t+=bl[s%62])}}return t},qt=Promise.all.bind(Promise),zm=typeof window<"u",Br=Object.entries,Rl=Object.fromEntries,Cl=Object.keys,Vm=Object.values,Qe=()=>{},Pl="candidate",Et=n=>(n!=null&&clearTimeout(n),null),Ut=n=>{n?.unref?.()},vn=(n,e)=>n instanceof Error&&n.message?n.message:typeof n=="string"&&n?n:Pt(n??e),Ln=(n,e)=>n instanceof Error?n:Ne(vn(n,e)),ea=(...n)=>Pt(n),Hm=(n,e)=>{let t=[...n],i=(Math.trunc(e)||1)>>>0,s=()=>{i=i+1831565813>>>0;let o=Math.imul(i^i>>>15,1|i);return o=o+Math.imul(o^o>>>7,61|o)^o,((o^o>>>14)>>>0)/4294967296},r=t.length;for(;r;){let o=YS(s()*r--),a=t[r];t[r]=t[o],t[o]=a}return t},Gm=(n,e=Number.MAX_SAFE_INTEGER)=>Im(n)%e,KS=new WeakSet,JS=n=>(KS.add(n),n);var Il=n=>JS(Ne(n)),Wm=new RegExp("^[0-9A-Za-z]{22}$"),Dl=new RegExp("^(.+)~([0-9A-Za-z]{22})$"),ZS=n=>{let e=Dl.exec(n);return e?.[1]&&e[2]?[e[1],e[2]]:[n,null]},Xm=(n,e)=>`${ZS(n)[0]}~${e}`,qm=n=>{if(typeof Blob<"u"&&n instanceof Blob)return[2,n];if(n instanceof ArrayBuffer||ArrayBuffer.isView(n))return[2,n instanceof ArrayBuffer?new Uint8Array(n):new Uint8Array(n.buffer,n.byteOffset,n.byteLength)];let e=typeof n=="string";return[e?0:1,Ht(e?n:Pt(n))]},ta=(n,e)=>n.some(({urls:t})=>[t].flat().some(i=>e.test(i))),cn=n=>!!(n&&typeof n=="object"&&!Array.isArray(n)),yn=n=>typeof n=="string"&&n.length>0,ai=n=>typeof n=="number"&&Number.isSafeInteger(n)&&n>0,Qh=n=>typeof n=="string"&&n.length>=64&&n.length<=128,Ll=n=>cn(n)&&n.v===1&&yn(n.certId)&&yn(n.issuerPubKey)&&yn(n.subUserId)&&yn(n.appId)&&yn(n.roomId)&&Array.isArray(n.roles)&&n.roles.length>0&&n.roles.every(yn)&&ai(n.seq)&&ai(n.iat)&&Qh(n.sig),na=(n,e,t=3e4)=>{let i=Qt(n);return[s=>{let r=Date.now(),o=i.get(s);return(!o||r-o[1]>t)&&(o=[0,r],i.set(s,o)),++o[0]>=e},s=>{i.delete(s)},s=>{let r=i.get(s);return!!(r&&Date.now()-r[1]<=t&&r[0]>=e)}]};var jS=2,QS=1500,eM=15e3,tM=32,nM=1e4,ed=n=>n===void 0||typeof n=="string"&&n.length<=512,iM=(n,e)=>{let t=(2166136261^e)>>>0;for(let i=0;i<n.length;i++)t^=n.charCodeAt(i),t=Math.imul(t,16777619)>>>0;return t},sM=n=>n.phase==="in-flight"||n.phase==="completed",Ym=({fanout:n=jS,pullTimeoutMs:e=QS,periodicIntervalMs:t=eM,maxPages:i=tM,canSync:s=()=>!0,getDirectPeers:r,isPeerSendable:o,sendPull:a})=>{let l=crypto.getRandomValues(new Uint32Array(1))[0],c=new Map,u="active",d=0,h=()=>{let N=0;for(let O of c.values())O.phase==="completed"&&N++;return N},p=()=>{let N=0;for(let O of c.values())sM(O)&&N++;return N},g=()=>{for(let N of c.values())if(N.phase==="in-flight")return!0;return!1},x=N=>{let O=c.get(N);if(O)switch(O.phase){case"in-flight":Et(O.timer),c.delete(N);return;case"completed":case"cooldown":c.delete(N);return;default:vt(O)}},m=(N,O)=>{let X=c.get(N);return X?.phase!=="cooldown"?!1:O>=X.until?(c.delete(N),!1):!0},f=(N=!0)=>{let O=Date.now();return r().filter(X=>o(X)&&(!N||!m(X,O))).map(X=>[X,iM(X,l)]).sort((X,L)=>X[1]-L[1]||ci(X[0],L[0])).map(([X])=>X)},M=(N,O)=>{let X=c.get(N);u==="closed"||X?.phase!=="in-flight"||X.pullId!==O||(Et(X.timer),o(N)?c.set(N,{phase:"cooldown",until:Date.now()+nM}):c.delete(N),h()<n&&R())},_=(N,O)=>{let X=setTimeout(()=>M(N,O),e);return Ut(X),X},v=(N,O,X=0,L=!1)=>{if(u==="closed"||!s()||X>=i||!o(N))return x(N),!1;let G=c.get(N);G?.phase==="in-flight"&&Et(G.timer);let k=Symbol(),Y=_(N,k);return c.set(N,{phase:"in-flight",pullId:k,timer:Y,pages:X+1,staleDigest:L}),Promise.resolve().then(()=>a(N,O)).catch(()=>M(N,k)),!0},R=()=>{if(u==="closed"||!s())return;let N=p();for(let O of f()){if(N>=n)break;!c.has(O)&&v(O)&&N++}},I=(N,O=!1)=>{if(u==="closed"||!s())return;let X=c.get(N);if(!X){v(N);return}switch(X.phase){case"in-flight":O&&!X.staleDigest&&c.set(N,{...X,staleDigest:!0});return;case"completed":O&&v(N);return;case"cooldown":v(N);return;default:vt(X)}},P=(N,O)=>{let X=c.get(N);if(!(u==="closed"||X?.phase!=="in-flight")){if(O&&X.pages<i){v(N,O,X.pages,X.staleDigest);return}if(Et(X.timer),X.staleDigest){c.delete(N),v(N);return}c.set(N,{phase:"completed"})}},A=(N,O=!1)=>{if(u==="closed")return;let X=c.get(N);X?.phase==="in-flight"?X.staleDigest||c.set(N,{...X,staleDigest:!0}):c.delete(N),O&&I(N,!0),R()},y=N=>{x(N),u!=="closed"&&h()<n&&R()},b=()=>{u!=="active"||r().length===0||(u="repull-queued",queueMicrotask(()=>{if(u==="repull-queued"&&(u="active",!!s())){for(let[N,O]of c)switch(O.phase){case"completed":c.delete(N);break;case"in-flight":O.staleDigest||c.set(N,{...O,staleDigest:!0});break;case"cooldown":break;default:vt(O)}R()}}))},F=t>0?setInterval(()=>{if(u==="closed"||!s()||g())return;let N=f();if(N.length===0&&(N=f(!1)),N.length===0)return;let O=N[d++%N.length];v(O)},t):void 0;return Ut(F),{pullPeer:I,onSyncPage:P,onPeerJoined:A,onPeerDisconnected:y,scheduleRepull:b,isPullInFlight:N=>c.get(N)?.phase==="in-flight",destroy:()=>{u="closed",F!==void 0&&clearInterval(F);for(let N of c.values())N.phase==="in-flight"&&Et(N.timer);c.clear()}}};var nd={name:"ECDSA",namedCurve:"P-256"};var Jm={name:"ECDSA",hash:"SHA-256"},Ul="AES-GCM",ia=12,rM="HMAC",oM=6e5,$m=new Uint8Array(32),aM=Ht(gn("room-aes",3)),cM=Ht(gn("room-hmac",3)),Km=Qt(4096),td=Qt(64),id=115792089210356248762697446949407573529996955224135760342422259061068512044369n,Zm=id>>1n;var Or=n=>{if(n.byteLength!==64)return n;let e=Lr(n.subarray(32,64));if(e<=Zm)return n;let t=n.slice(),i=id-e;for(let s=63;s>=32;s--)t[s]=Number(i&255n),i>>=8n;return t},sd=n=>{if(n.byteLength!==64)return!1;let e=Lr(n.subarray(0,32)),t=Lr(n.subarray(32,64));return e>0n&&e<id&&t>0n&&t<=Zm},kr=async n=>new Uint8Array(await crypto.subtle.digest("SHA-256",typeof n=="string"?Ht(n):n)),zs=async(n,e)=>Or(new Uint8Array(await crypto.subtle.sign(Jm,n,e))),Fl=(n,e,t)=>crypto.subtle.verify(Jm,n,e,t),sa=async n=>{let e=Km.get(n);if(e!==void 0)return e;let t=An(await kr(n));return Km.set(n,t),t},lM=(n,e,t)=>{let i=Pt([n,e,t]),s=td.get(i);if(s)return s;let r=(async()=>{let[o,a]=await Promise.all([crypto.subtle.importKey("raw",Ht(n),"PBKDF2",!1,["deriveBits"]),kr(Pt([gn("pbkdf2-master",3),e,t]))]),l=new Uint8Array(await crypto.subtle.deriveBits({name:"PBKDF2",salt:a,iterations:oM,hash:"SHA-256"},o,256));try{let c=await crypto.subtle.importKey("raw",l,"HKDF",!1,["deriveKey"]),[u,d]=await Promise.all([crypto.subtle.deriveKey({name:"HKDF",hash:"SHA-256",salt:$m,info:aM},c,{name:Ul,length:256},!1,["encrypt","decrypt"]),crypto.subtle.deriveKey({name:"HKDF",hash:"SHA-256",salt:$m,info:cM},c,{name:rM,hash:"SHA-256",length:256},!1,["sign","verify"])]);return{aesKey:u,hmacKey:d}}finally{l.fill(0)}})();return r.catch(()=>{td.delete(i)}),td.set(i,r),r},jm=async(n,e,t)=>{if(!n){let i=await kr(Pt([gn("room-aes",3),e,t]));return crypto.subtle.importKey("raw",i,{name:Ul},!1,["encrypt","decrypt"])}return(await lM(n,e,t)).aesKey};var Qm=(n,e)=>e===void 0?{name:Ul,iv:n}:{name:Ul,iv:n,additionalData:Ht(e)},eg=async(n,e,t)=>{let i=crypto.getRandomValues(new Uint8Array(ia)),s=new Uint8Array(await crypto.subtle.encrypt(Qm(i,t),await n,Ht(e))),r=new Uint8Array(ia+s.byteLength);return r.set(i,0),r.set(s,ia),An(r)},tg=async(n,e,t)=>{if(typeof e!="string"||!Jh.test(e))throw Ne("invalid ciphertext");let i=oi(e);if(i.byteLength<28||An(i)!==e)throw Ne("invalid ciphertext");return gi(await crypto.subtle.decrypt(Qm(i.subarray(0,ia),t),await n,i.subarray(ia)))};var uM=`${qn}:user_identity:v1:`,hM=`${qn}_identity_v1`,zr="identities",Nl=n=>Ne(`IndexedDB ${n} failed`),ng=Ht(gn("idb-key-probe",1)),Bl=n=>({userId:n.userId,signPubJwk:n.signPubJwk,sign:e=>zs(n.privateKey,e)}),dM=()=>new Promise((n,e)=>{let t=indexedDB.open(hM,1);t.onupgradeneeded=()=>{let i=t.result;i.objectStoreNames.contains(zr)||i.createObjectStore(zr)},t.onsuccess=()=>n(t.result),t.onerror=()=>e(t.error??Nl("open"))}),fM=(n,e)=>new Promise((t,i)=>{let s=n.transaction(zr,"readonly").objectStore(zr).get(e);s.onsuccess=()=>t(s.result),s.onerror=()=>i(s.error??Nl("get"))}),ig=(n,e,t)=>new Promise((i,s)=>{let r=n.transaction(zr,"readwrite"),o,a=c=>{switch(o.phase){case"pending":case"staged":o={phase:"staged",value:c};return;case"done":return;default:vt(o)}},l=c=>{switch(o.phase){case"pending":case"staged":o={phase:"done"},s(c instanceof Error?c:r.error??Nl(t));return;case"done":return;default:vt(o)}};o={phase:"pending"},r.oncomplete=()=>{switch(o.phase){case"staged":{let{value:c}=o;o={phase:"done"},i(c);return}case"pending":o={phase:"done"},s(Nl(t));return;case"done":return;default:vt(o)}},r.onabort=()=>l(r.error),r.onerror=c=>l(c?.target?.error??r.error);try{e(r.objectStore(zr),a)}catch(c){l(c)}}),pM=(n,e,t)=>ig(n,(i,s)=>{s(t),i.put(t,e)},"put"),mM=(n,e,t)=>ig(n,(i,s)=>{let r=i.get(e);r.onsuccess=()=>{let o=r.result;if(o!==void 0){s([o,!0]);return}s([t,!1]),i.add(t,e)}},"add"),gM=async(n,e,t)=>{if(!n||typeof n!="object"||!n.userId||!n.signPubJwk||!n.privateKey||!await e(n.userId,n.signPubJwk))return!1;try{return await t(await zs(n.privateKey,ng),ng,n.signPubJwk)}catch{return!1}},yM=async(n,e)=>{let t=`${uM}${n}`,i=async()=>{let r=await dM();try{return await e(r)}finally{r.close()}},s=typeof navigator<"u"?navigator.locks:void 0;return typeof s?.request=="function"?s.request(t,i):i()},sg=(n,e,t,i)=>yM(n,async s=>{let r=async u=>await gM(u,t,i)?u:pM(s,n,await e()),o=await fM(s,n);if(o!==void 0)return Bl(await r(o));let a=await e(),[l,c]=await mM(s,n,a);return Bl(c?await r(l):l)});var rd=62n,VR=`${qn}_uk_`,ug=4096,vM=2097152,_M=8192,rg=Ht(gn("identity-self-test",1));var hg=Ne("invalid custom user identity; userId does not match signPubJwk"),dg=Ne('invalid custom user identity; use "local", "none", loader, or importUserIdentity()'),xM=Ne("invalid custom user identity signature; sign() must return a valid 64-byte IEEE P1363 ECDSA P-256 SHA-256 signature"),og=(n,e)=>{let t=rd**BigInt(e),i=Lr(n)%t,s="";for(let r=0;r<e;r++)s=bl[Number(i%rd)]+s,i/=rd;return s},Hl=n=>{let e,t;if(typeof n=="string"){if(n.length!==87||n[43]!==".")return null;e=n.slice(0,43),t=n.slice(44)}else{if(!n||typeof n!="object"||n.d!==void 0||n.kty&&n.kty!=="EC"||n.crv&&n.crv!=="P-256"||typeof n.x!="string"||typeof n.y!="string"||!n.x||!n.y)return null;e=n.x,t=n.y}try{let i=oi(e),s=oi(t);if(i.byteLength!==32||s.byteLength!==32||An(i)!==e||An(s)!==t)return null;let r=new Uint8Array(65);return r[0]=4,r.set(i,1),r.set(s,33),r}catch{return null}},ud=(n="",e="",t="P-256",i="EC")=>({crv:t,kty:i,x:n,y:e}),fg=n=>{if(typeof n=="object"&&n!==null){let e=Vl.get(n);if(e)return e.compactPub}return Hl(n)?typeof n=="string"?n:`${n.x}.${n.y}`:null},Vr=n=>{let e=fg(n);if(!e)throw jh;return e},oa=n=>typeof n=="string"&&Hl(n)?ud(n.slice(0,43),n.slice(44)):null,ad=Qt(),Vl=new WeakMap,od=new Map,hd=n=>{if(typeof n=="object"&&n!==null){let t=Vl.get(n);if(t)return t}let e=fg(n);return e?ad.get(e):void 0},Hr=(n,e)=>{if(typeof n=="object"&&n!==null){let c=Vl.get(n);if(c)return Promise.resolve(c)}let t=Hl(n);if(!t)return Promise.resolve(null);let i=typeof n=="string"?n.slice(0,43):n.x,s=typeof n=="string"?n.slice(44):n.y,r=`${i}.${s}`,o=ad.get(r);if(o)return Promise.resolve(o);let a=od.get(r);if(a)return a;let l=(async()=>{try{let[c,u,d]=await Promise.all([e?Promise.resolve(e):crypto.subtle.importKey("raw",t,nd,!1,["verify"]),kr(`${gn("pid",1)}:${r}`),kr(`${gn("uid",1)}:${r}`)]),h=Object.freeze(ud(i,s)),p={compactPub:r,cleanJwk:h,verifyKey:c,peerId:og(u,20),userId:og(d,22)};return Vl.set(h,p),ad.set(r,p),p}catch{return null}finally{od.delete(r)}})();return od.set(r,l),l},Gl=n=>typeof n=="string"&&Wm.test(n),bM=()=>{let n=new Map,e=0;return{get:t=>{let i=n.get(t);return i!==void 0&&(n.delete(t),n.set(t,i)),i},set:(t,i)=>{let s=n.get(t);for(s!==void 0&&(e-=s.byteLength,n.delete(t));n.size>=_M||n.size>0&&e+i.byteLength>vM;){let r=n.keys().next().value;if(r===void 0)break;let o=n.get(r);o&&(e-=o.byteLength),n.delete(r)}n.set(t,i),e+=i.byteLength}}},cd=bM(),ds=new Map,Gr=(n,e,t)=>{if(!n||n.byteLength!==64)return!1;let i=hd(t);if(i&&e.byteLength<=ug){let s=cd.get(`${i.compactPub}:${An(n)}`);if(s)return Sl(s,e)}return SM(n,e,t,i)},SM=async(n,e,t,i)=>{let s=i??await Hr(t);if(!s)return!1;if(e.byteLength>ug){if(!sd(n))return!1;try{return await Fl(s.verifyKey,n,e)}catch{return!1}}let r=`${s.compactPub}:${An(n)}`,o=cd.get(r);if(o)return Sl(o,e);if(!sd(n))return!1;let a=ds.get(r);if(a&&Sl(a[0],e))return a[1];let l=e.slice(),c=Fl(s.verifyKey,n,l).then(u=>u?(cd.set(r,l),ds.get(r)?.[1]===c&&ds.delete(r),!0):(ds.get(r)?.[1]===c&&ds.delete(r),!1),()=>(ds.get(r)?.[1]===c&&ds.delete(r),!1));return ds.set(r,[l,c]),c},pg=(n,e,t)=>{let i=hd(e);return i?i[t]===n:Hr(e).then(s=>!!(s&&s[t]===n))},mg=(n,e)=>!!(n&&typeof n=="string")&&pg(n,e,"peerId"),dd=(n,e)=>Gl(n)&&pg(n,e,"userId"),gg=async n=>{let e=await crypto.subtle.generateKey(nd,n,["sign","verify"]),t=await crypto.subtle.exportKey("jwk",n?e.privateKey:e.publicKey),i=await Hr(ud(t.x,t.y),e.publicKey);if(!i)throw jh;return[e,t,i]},MM="__default__",wM=8,yg=n=>n||MM,ag=new Map,Ol=Qt(),kl=Qt(),fd=n=>{let e=ag.get(n);return e||(e={epoch:0,inFlightLoad:null,opTail:Promise.resolve()},ag.set(n,e)),e},TM=(n,e)=>{let t=n.opTail.catch(Qe).then(e);return n.opTail=t.catch(Qe),t},EM=0,Wl=()=>`c${++EM}`,vg=(n,e="",t=fd(n).epoch)=>`${e}\0${t}\0${n}`,AM=()=>gg(!1).then(([n,,e])=>({peerId:e.peerId,signPrivateKey:n.privateKey,signPublicKey:n.publicKey,signPubJwk:e.cleanJwk,sign:t=>zs(n.privateKey,t)})),_g=(n,e)=>{let t=yg(n),i=vg(t,e),s=Ol.get(i);if(s)return s;let r=AM();return r.catch(()=>{Ol.get(i)===r&&Ol.delete(i)}),Ol.set(i,r),r},cg=new WeakMap,ra=new WeakSet;var xg=async()=>{let[n,,e]=await gg(!1);return{userId:e.userId,signPubJwk:e.cleanJwk,privateKey:n.privateKey}},RM=()=>xg().then(n=>{let e=Bl(n);return ra.add(e),e});var bg=n=>!!(n&&typeof n=="object"&&typeof n.userId=="string"&&Gl(n.userId)&&n.signPubJwk&&Hl(n.signPubJwk)&&typeof n.sign=="function"),pd=(n,e,t=n.signPubJwk)=>{let i=ra.has(n),s={userId:n.userId,signPubJwk:t,sign:i?n.sign:async o=>Or(new Uint8Array(await n.sign(o))),persistence:e},r=cg.get(n);return r!==void 0&&cg.set(s,r),i&&ra.add(s),s},lg=async n=>{if(!bg(n))throw dg;let e=await Hr(n.signPubJwk);if(!e||e.userId!==n.userId)throw hg;if(!ra.has(n)){let t;try{t=new Uint8Array(await n.sign(rg.slice()))}catch(s){throw Ne(`custom user identity sign() failed startup check: ${s instanceof Error?s.message:String(s)}`)}let i=Or(t);if(i.byteLength!==64||!await Fl(e.verifyKey,i,rg))throw xM}return pd(n,n.persistence??"custom",e.cleanJwk)},ld=()=>{try{return typeof globalThis<"u"&&"indexedDB"in globalThis&&!!globalThis.indexedDB}catch{return!1}},Sg=n=>n==="none"||(n===void 0||n==="local")&&!ld(),Xl=n=>{let e=n?.identity;if(!(e===void 0||e==="none"||e==="local"||typeof e=="function")){if(bg(e)){let t=hd(e.signPubJwk);if(t&&t.userId!==e.userId)throw hg;return}throw dg}},zl=(n,e="",t=fd(n).epoch)=>{let i=vg(n,e,t),s=kl.get(i);if(s)return s;let r=RM().then(o=>pd(o,"none"));return r.catch(()=>{kl.get(i)===r&&kl.delete(i)}),kl.set(i,r),r},CM=Ne("identity epoch superseded by clearUserIdentity"),PM=(n,e,t)=>{let i=TM(e,async()=>{if(e.epoch!==t)throw CM;let s=await sg(n,xg,dd,Gr);return ra.add(s),pd(s,"local")}).finally(()=>{e.inFlightLoad?.promise===i&&(e.inFlightLoad=null)});return e.inFlightLoad={epoch:t,promise:i},i};var Mg=async(n,e,t,i)=>{let s=t?.identity;if(typeof s=="function")return lg(await s({appId:n,roomId:e}));if(s!==void 0&&s!=="none"&&s!=="local")return lg(s);let r=yg(n),o=fd(r);if((s==="none"||s==="local"?s:ld()?"local":"none")==="none")return zl(r,i,o.epoch);if(!ld())return Vn("IndexedDB unavailable; falling back to identity: 'none'"),zl(r,i,o.epoch);for(let a=0;a<wM;a++){let l=o.epoch,c=o.inFlightLoad?.epoch===l?o.inFlightLoad.promise:PM(r,o,l);try{let u=await c;if(o.epoch===l)return u}catch{if(o.epoch!==l)continue;return Vn("IndexedDB unavailable; falling back to identity: 'none'"),zl(r,i,l)}}return zl(r,i,o.epoch)};var gd=[0,0],yd=6e4,aa=1e4,md=5e3,IM=64,wg=(n,e,t=1)=>Pt([gn(n,t),...e]),vd=n=>Array.isArray(n)&&n.length===2&&ai(n[0])&&typeof n[1]=="number"&&Number.isSafeInteger(n[1])&&n[1]>=0,ca=(n,e)=>n[0]-e[0]||n[1]-e[1],Tg=async(n,e)=>{let t=Ht(e),i=typeof n=="function"?Or(await n(t)):await zs(n,t);return An(i)},Eg=(n,e,t)=>{try{let i=Gr(oi(t),Ht(e),n);return typeof i=="boolean"?i:i.catch(()=>!1)}catch{return!1}},Vs=(n,e=Number.POSITIVE_INFINITY)=>{let t=new Set,i=(o,a)=>{if(a>IM)return null;if(o===null||typeof o=="boolean")return String(o);if(typeof o=="number")return Number.isFinite(o)?Pt(o):null;if(typeof o=="string")return Pt(o);if(typeof o!="object")return null;let l=o;if(t.has(l))return null;let c=Array.isArray(l);if(!c){let u=Object.getPrototypeOf(l);if(u!==Object.prototype&&u!==null)return null}t.add(l);try{if(c){let p=[];for(let g=0;g<l.length;g++){let x=i(l[g],a+1);if(x===null)return null;p.push(x)}return`[${p.join(",")}]`}let u=l,d=Cl(u).sort(),h=[];for(let p=0;p<d.length;p++){let g=d[p],x=u[g];if(x===void 0)continue;let m=i(x,a+1);if(m===null)return null;h.push(`${Pt(g)}:${m}`)}return`{${h.join(",")}}`}finally{t.delete(l)}},s=i(n,0);if(s===null)return 0;let r=Jo(s);return r>e?1:[s,r]},Ag=n=>{let e=Vs(n);if(!Array.isArray(e))throw Ne("value must be valid finite JSON");return e[0]},Rg=(n=0)=>{let e=n,t=0;return{peek:()=>e,observe:(i,s=md)=>{let r=Math.min(i,Date.now()+s);r>e&&(e=r,t=0)},next:(i=0)=>{let s=Date.now(),r=Math.max(s,e+1,i),o=s+md;return r<=o?e=r:o>e&&(e=o),t=0,r},nextHlc:(i,s=gd,r=aa)=>{let o=Date.now(),a=Math.max(o,e,s[0]);if(a>o+r)throw Ne(`state clock skew exceeded for "${i}"`);let l=a>e&&a>s[0]?0:Math.max(a===e?t:-1,a===s[0]?s[1]:-1)+1,c=o+md;return a<=c?(e=a,t=l):c>e&&(e=c,t=0),[a,l]}}};var Cg=(n,e,t=512)=>{let i=Qt(t);return{consume:(s,r=1)=>{let o=Date.now(),a=i.get(s);if(!a)return e<r?!1:(i.set(s,[e-r,o]),!0);let l=Math.max(0,o-a[1])/1e3;return l>0&&(a[0]=Math.min(e,a[0]+l*n),a[1]=o),a[0]<r?!1:(a[0]-=r,!0)},delete:s=>{i.delete(s)},clear:()=>{i.clear()}}};var{min:DM}=Math,_d=3333,LM=6e4,UM=Ne("relay socket closed"),Hs=Qt(256),FM=n=>n.phase==="connecting"||n.phase==="open",Pg=n=>n.phase==="backoff-wait"||n.phase==="parked-offline",ql=new Set,Yl=new WeakMap,NM=n=>!!n.isClosed,BM="auto",Gi=!1,Ig=null,bd=(n,e,t,i=!1)=>n.relayConfig?.urls||(i?Hm(e,Gm(n.appId)):e).slice(0,n.relayConfig?.redundancy??t),OM=()=>{Gi=!0,ql.forEach(n=>n[0]())},Dg=()=>{Gi=!1,Hs.clear(),ql.forEach(n=>n[1]())},kM=()=>{if(Ig||typeof addEventListener!="function")return;let n=new AbortController,{signal:e}=n;addEventListener("online",Dg,{signal:e}),addEventListener("offline",OM,{signal:e}),typeof document<"u"&&typeof document.addEventListener=="function"&&document.addEventListener("visibilitychange",()=>{!Gi&&document.visibilityState==="visible"&&Dg()},{signal:e}),Ig=()=>n.abort()};var Lg=n=>{n.onopen=n.onclose=n.onmessage=null,n.close()},Sd=(n,e,t)=>{let i={url:n,isClosed:!1,send:Qe},s=new Set,r={phase:"parked-offline",didOpen:!1},o=p=>{s.forEach(g=>g(p)),s.clear()},a=()=>{let{promise:p,resolve:g,reject:x}=Promise.withResolvers();return p.catch(Qe),Object.defineProperty(p,Os,{value:()=>r.phase==="open"||r.phase==="closed"||Gi?Promise.resolve(null):r.phase==="backoff-wait"&&r.attemptFailure?Promise.resolve(r.attemptFailure):new Promise(m=>{s.add(m)}),enumerable:!1,configurable:!0}),{promise:p,resolve:g,reject:x}},l=a();i.ready=l.promise;let c=()=>{l=a(),i.ready=l.promise};BM==="auto"&&kM();let u=p=>p.phase==="open"?!0:p.didOpen,d=()=>{switch(r.phase){case"closed":case"connecting":case"open":return;case"backoff-wait":if(clearTimeout(r.timer),Gi){r={phase:"parked-offline",didOpen:r.didOpen};return}break;case"parked-offline":if(Gi)return;break;default:vt(r)}let p=r.didOpen,g=new WebSocket(n);i.socket=g,i.url=g.url??n,r={phase:"connecting",socket:g,didOpen:p},g.onclose=()=>{if(!FM(r)||r.socket!==g)return;let x=r.phase==="open",m=u(r);if(i.send=Qe,x&&c(),Gi){r={phase:"parked-offline",didOpen:m},x||o(null);return}let f=x?null:Ne(`failed to connect to relay ${i.url}`);f&&o(f);let M=Hs.get(n)??_d;Hs.set(n,M);let _=setTimeout(d,Math.random()*M);Hs.set(n,DM(M*2,LM)),r={phase:"backoff-wait",didOpen:m,timer:_,attemptFailure:f}},g.onmessage=x=>{try{e(String(x.data))}catch{}},g.onopen=()=>{if(r.phase!=="connecting"||r.socket!==g)return;let x=r.didOpen;r={phase:"open",socket:g},o(null),l.resolve(i),Hs.set(n,_d),x&&t?.()},i.send=x=>{g.readyState===1&&g.send(x)}},h=[()=>{switch(r.phase){case"closed":case"parked-offline":return;case"backoff-wait":clearTimeout(r.timer),r={phase:"parked-offline",didOpen:r.didOpen},o(null);return;case"connecting":case"open":{let p=r.phase==="open",g=u(r),x=r.socket;i.send=Qe,r={phase:"parked-offline",didOpen:g},p&&c(),o(null),Lg(x);return}default:vt(r)}},()=>{r.phase!=="closed"&&(Hs.set(n,_d),Pg(r)&&d())}];return ql.add(h),Yl.set(i,()=>{!Gi&&Pg(r)&&h[1]()}),i.close=()=>{if(r.phase==="closed")return;let p=r;switch(i.isClosed=!0,i.send=Qe,r={phase:"closed"},o(null),l.reject(UM),ql.delete(h),Yl.delete(i),Hs.delete(n),p.phase){case"parked-offline":break;case"backoff-wait":clearTimeout(p.timer);break;case"connecting":case"open":Lg(p.socket);break;default:vt(p)}},Gi||d(),i},Md=()=>{let n=new WeakMap;return{forRelay:e=>{let t=n.get(e);return t||(t=Object.create(null),n.set(e,t)),t}}},xd=new WeakMap,Ug=n=>{if(n&&typeof n=="object"){let e=xd.get(n);e&&(xd.delete(n),e())}},wd=(n,e,t)=>{let i=new Map,s=new WeakMap,r=new WeakMap,o=new WeakSet,a=t??NM,l=c=>{let u=s.get(c);u!==void 0&&i.get(u)===c&&i.delete(u)};return{register:(c,u)=>{let d=i.get(c);return d&&a(d)&&(l(d),r.delete(d),d=void 0),d?Yl.get(d)?.():(d=u(),i.set(c,d),s.set(d,c)),d},lease:(c,u)=>{Yl.get(c)?.(),r.set(c,(r.get(c)??0)+1);let d=Promise.resolve(u).then(g=>g);d.catch(Qe);let h=u[Os];typeof h=="function"&&Object.defineProperty(d,Os,{value:h,enumerable:!1,configurable:!0});let p=!1;return xd.set(d,()=>{if(p)return;p=!0;let g=r.get(c);if(!(!g||g<=0)){if(g>1){r.set(c,g-1);return}r.delete(c),l(c),!o.has(c)&&!a(c)&&(o.add(c),e?.(c))}}),d},evict:l,getSockets:()=>Rl([...i.entries()].flatMap(([c,u])=>{let d=a(u)?void 0:n(u);return d?[[c,d]]:[]}))}};var $l=0,la=1,Td=2,Ed=3,ua=4,Kl=5,HM=64,Ad=36,Rd=48,fs=6,Wr=14,Fg=16384-Wr,Ng=65536-Wr,GM=256*1024**2,Bg=1024**2,WM=1024,XM=64,qM=128,YM=8,$M=32,Cd="payload exceeds receiver size limit",Pd=Hi("payload"),KM=0,JM=1,Vg=2,Jl={pending:{waiting:!0,reserved:!1,active:!1,admitted:!1},deciding:{waiting:!0,reserved:!1,active:!1,admitted:!1},queued:{waiting:!0,reserved:!1,active:!1,admitted:!0},accepted:{waiting:!1,reserved:!0,active:!0,admitted:!0},receiving:{waiting:!1,reserved:!0,active:!0,admitted:!0},buffered:{waiting:!1,reserved:!0,active:!1,admitted:!0},closed:{waiting:!1,reserved:!1,active:!1,admitted:!1}},ZM=n=>n.phase==="failed"||n.phase==="done",_n=(n,e)=>{let t=Object.assign(Ne(e),{kind:n});return n==="aborted"&&(t.name="AbortError"),t},ha=n=>{if(n?.aborted)throw _n("aborted",Zo)},Zl=n=>new DataView(n.buffer,n.byteOffset,n.byteLength),Og=(n,e,t=fs)=>{let i=new Uint8Array(t);return i[0]=3,i[1]=n,Zl(i).setUint32(2,e),i},kg=(n,e,t)=>{let i=()=>{let r=12e4-(Date.now()-n());if(r>0){let o=setTimeout(i,r);Ut(o),t(o)}else e()},s=setTimeout(i,12e4);return Ut(s),s},jM=n=>gi(n.subarray(2,34)).replaceAll("\0",""),QM=(n,e)=>{let t;try{t=n()}catch{return e(!1)}return typeof t=="boolean"?e(t):Promise.resolve(t).then(i=>e(i===!0),()=>e(!1))},Id=(n,e,t)=>e===Vg?t?n.slice():n:e===JM?En(gi(n)):gi(n),Hg=(n,e,t,i)=>{try{n.onProgress(e,t,i)}catch(s){$n("progress handler",s)}},Dd=(n,e,t,i)=>{Hg(n,1,t,i);try{n.receiver?.(e,t,i)}catch(s){Nm(s)}},Gg=({resolveTransport:n,getPeerIds:e,canReceiveFromPeer:t,onPeerError:i,broadcastInline:s,checkAborted:r=ha,onUnknownType:o,maxReceiveBytes:a=GM})=>{if(!Number.isSafeInteger(a)||a<=0)throw ks("maxReceiveBytes");let l=new Map,c=new Map,u=new Map,d=new Map,h=new Map,p=new Map,g=new Set,x=new Map,m=new WeakSet,f=null,M=0,_=0,v=0,R=0,I=!1,P=!1,A=()=>_n("disconnected",yi),y=Hi("frame"),b=D=>D.state.phase!=="closed",F=D=>Math.min(a,D?.maxPayloadBytes??a),V=()=>{I&&(P=!0)},N=(D,W,Z=!0)=>{let ue=n(D,!0);ue&&!m.has(ue)&&(m.add(ue),Vn(`${W}; disconnecting peer ${D}`),i(D,Z?Il(W):Ne(W)))},O=(D,W,Z,ue,ae="")=>{if(!W||!W.isOpen)return;let ge=Ht(ae).subarray(0,200),Te=Og(ue,Z,fs+ge.length);Te.set(ge,fs);try{if(W.bufferedAmount>Bg)throw Ne("control send buffer is full");W.sendFrame(Te,Z)}catch{N(D,"unable to send action control",!1)}},X=(D,W,Z,ue="")=>{O(D,n(D,!0),W,Z,ue)},L=(D,W,Z,ue)=>{Z?.[3](W),c.get(D.type)?.onReject?.(D.peerId,D.metadata,W),ue!==void 0&&X(D.peerId,ue,ua,W)},G=D=>{for(let W of Array.from(g))W.message.peerId===D&&(g.delete(W),g.add(W))},k=D=>{v--;let W=(x.get(D)??1)-1;W>0?x.set(D,W):x.delete(D)},Y=(D,W)=>{let Z=Jl[D.state.phase],ue=Jl[W.phase],{peerId:ae,size:ge}=D.message,Te=h.get(ae);Z.reserved!==ue.reserved&&(R+=ue.reserved?ge:-ge,ue.reserved||V()),Z.waiting!==ue.waiting&&(ue.waiting?g.add(D):g.delete(D)),Z.active!==ue.active&&Te&&(ue.active?Te.activeBulk=D:Te.activeBulk===D&&(Te.activeBulk=null,G(ae))),D.state=W,W.phase==="buffered"&&V()},ie=D=>{if(D.state.phase==="closed")return!1;let{peerId:W}=D.message,Z=h.get(W);D.unbindScopeAbort?.(),D.unbindScopeAbort=null,D.timer=Et(D.timer);let ue=D.controller;if(D.controller=null,D.kind==="inline"){D.state={phase:"closed"};let ae=Z?.inlineQueues.get(D.queueKey);if(ae){let ge=ae.indexOf(D);ge>=0&&ae.splice(ge,1),ae.length||Z.inlineQueues.delete(D.queueKey)}}else Z?.bulkTransfers.delete(D.transferId),Y(D,{phase:"closed"});return Z&&(Z.pendingCount--,_--,Z.pendingCount||h.delete(W)),ue?.abort(),!0},Me=(D,W)=>{ie(D)&&L(D.message,W,D.scope,D.kind==="bulk"?D.transferId:void 0)},_e=D=>{if(D.state.phase!=="pending")return null;let{peerId:W}=D.message;if(v>=qM||(x.get(W)??0)>=YM)return Me(D,"too many pending receive decisions"),null;let Z=new AbortController;return D.controller=Z,v++,x.set(W,(x.get(W)??0)+1),D.kind==="inline"?D.state={phase:"deciding",data:D.state.data}:Y(D,{phase:"deciding"}),Z},Ke=D=>{if(D.kind==="inline")switch(D.state.phase){case"pending":case"deciding":return D.state={phase:"ready",data:D.state.data},!0;case"ready":return!0;case"closed":return!1;default:return vt(D.state)}switch(D.state.phase){case"pending":case"deciding":return Y(D,{phase:"queued"}),!0;case"queued":case"accepted":case"receiving":case"buffered":return!0;case"closed":return!1;default:return vt(D.state)}},xe=D=>{if(D.state.phase!=="queued")return;let W=h.get(D.message.peerId);!W||W.activeBulk!==null||R+D.message.size>a||(D.lastSeenAt=Date.now(),Y(D,{phase:"accepted"}),X(D.message.peerId,D.transferId,Ed))},Be=D=>{switch(D.state.phase){case"receiving":return D.state;case"accepted":{let W=D.message.size;try{let Z={phase:"receiving",data:new Uint8Array(W),seenChunks:new Uint8Array(Math.ceil(Math.ceil(W/D.chunkSize)/8)),offset:0};return Y(D,Z),Z}catch{return Me(D,"unable to allocate receive buffer"),w(),null}}case"pending":case"deciding":case"queued":case"buffered":case"closed":return null;default:return vt(D.state)}},de=D=>{if(D.state.phase!=="receiving")return;let{data:W}=D.state;Y(D,{phase:"buffered",data:W})},ve=D=>D.kind==="inline"?D.state.phase==="ready":Jl[D.state.phase].admitted,Le=(D,W)=>{if(D.state.phase!=="pending")return ve(D);if(D.message.size>F(W))return Me(D,Cd),!1;let Z=D.scope?D.scope[2]:W.receiveGate;if(!Z)return W.receiver?Ke(D):!1;let ue=_e(D);if(!ue)return!1;let{peerId:ae}=D.message,ge=!1,Te=QM(()=>Z({byteLength:D.message.size,peerId:ae,signal:ue.signal,...D.message.metadata===void 0?{}:{metadata:D.message.metadata}}),Re=>(ge||(ge=!0,k(ae)),D.state.phase!=="deciding"?!1:Re?Ke(D):(Me(D,"payload rejected by receiver"),!1)));return typeof Te=="boolean"?Te:(Te.then(()=>w()),!1)},ke=(D,W,Z,ue)=>{let ae;try{ae=Id(Z,D.message.format,ue)}catch{ie(D),N(D.message.peerId,Pd);return}ie(D),Dd(W,ae,D.message.peerId,D.message.metadata)},$=D=>{let W=c.get(D.message.type);if(W&&!(D.state.phase==="pending"&&!Le(D,W))&&D.state.phase==="ready"){if(W.receiver)ke(D,W,D.state.data,!0);else if(!D.scope){let{data:Z}=D.state,{lastSeenAt:ue,message:ae}=D;ie(D),z(ae,Z,!0,!0,ue)}}},Se=D=>{let W=c.get(D.message.type);if(W)switch(D.state.phase){case"pending":Le(D,W)&&W.receiver&&xe(D);return;case"queued":W.receiver&&xe(D);return;case"buffered":W.receiver&&ke(D,W,D.state.data,!1);return;case"deciding":case"accepted":case"receiving":case"closed":return;default:vt(D.state)}},ye=(D,W)=>{let Z=h.get(D)?.inlineQueues.get(W);for(;Z?.[0];){let ue=Z[0];if($(ue),b(ue))break}},w=()=>{if(I){P=!0;return}I=!0;try{do{P=!1;for(let D of g)Se(D);for(let[D,W]of h){for(let Z of W.bulkTransfers.values())Z.state.phase==="buffered"&&Se(Z);for(let Z of W.inlineQueues.keys())ye(D,Z)}}while(P)}finally{I=!1,P=!1}},ce=()=>{f||(f=setTimeout(Ee,1e4),Ut(f))},Ee=()=>{f=Et(f);let D=Date.now(),W=!1;for(let[Z,ue]of p){for(let[ae,ge]of ue){for(;ge.length>0&&D-ge[0].receivedAt>1e4;)ge.shift();ge.length===0?ue.delete(ae):W=!0}ue.size===0&&p.delete(Z)}W&&ce()},z=(D,W,Z=!1,ue=!1,ae=Date.now())=>{let ge=Date.now(),Te=p.get(D.peerId);Te||(Te=new Map,p.set(D.peerId,Te));let Re=Te.get(D.type);for(Re||(Re=[],Te.set(D.type,Re));Re.length>0&&ge-Re[0].receivedAt>1e4;)Re.shift();Re.length>=$M&&Re.shift(),Re.push({admitted:Z,message:D,data:ue?W:W.slice(),receivedAt:ae}),ce()},J=(D,W)=>({message:D,scope:W,unbindScopeAbort:null,controller:null,lastSeenAt:Date.now(),timer:null}),te=D=>{!b(D)||D.timer||(D.timer=kg(()=>D.lastSeenAt,()=>{Me(D,"action transfer timed out"),w()},W=>{b(D)?D.timer=W:clearTimeout(W)}))},oe=(D,W=!1)=>{let{peerId:Z}=D.message,ue=h.get(Z);if(_>=WM||(ue?.pendingCount??0)>=XM)return L(D.message,"too many pending transfers",D.scope,D.kind==="bulk"?D.transferId:void 0),!1;if(ue||(ue={bulkTransfers:new Map,inlineQueues:new Map,activeBulk:null,pendingCount:0},h.set(Z,ue)),ue.pendingCount++,_++,D.kind==="inline"){let ae=ue.inlineQueues.get(D.queueKey)??[];ae.push(D),ue.inlineQueues.set(D.queueKey,ae)}else ue.bulkTransfers.set(D.transferId,D),Y(D,{phase:"pending"});if(W||te(D),D.scope){let ae=D.scope[1],ge=()=>{Me(D,"receive cancelled"),w()};if(ae.aborted)return ge(),!1;let Te=new AbortController;ae.addEventListener("abort",ge,{once:!0,signal:Te.signal}),D.unbindScopeAbort=()=>Te.abort()}return!0},Oe=(D,W)=>{let Z=()=>!!(W.receiver||W.receiveGate);if(!Z())return;let ue=Date.now();for(let ae of Array.from(p.keys())){if(!Z())break;for(;Z();){let ge=p.get(ae),Te=ge?.get(D);if(!Te||Te.length===0){ge&&(ge.delete(D),ge.size===0&&p.delete(ae));break}if(ue-Te[0].receivedAt>1e4){Te.shift();continue}if(Te[0].admitted&&!W.receiver)break;let Re=Te.shift();if(Te.length===0&&(ge.delete(D),ge.size===0&&p.delete(ae)),Re.message.size>F(W)){L(Re.message,Cd);continue}if(Re.admitted||W.receiver&&!W.receiveGate&&!h.get(ae)?.inlineQueues.has(D)){let Ce;try{Ce=Id(Re.data,Re.message.format,!1)}catch{ge&&(ge.delete(D),ge.size===0&&p.delete(ae)),N(ae,Pd);break}Dd(W,Ce,ae,Re.message.metadata)}else{let Ce={...J(Re.message),kind:"inline",queueKey:D,state:{phase:"pending",data:Re.data}};oe(Ce,!0)&&(ye(ae,D),te(Ce))}}}},Pe=(D,W)=>{let Z=c.get(D.type);if(!Z)return W!==void 0&&X(D.peerId,W,ua,"unregistered action"),null;let ue=Z.receiveScope?.(D.peerId,D.metadata);return ue===null||ue?.[1].aborted?(W!==void 0&&X(D.peerId,W,ua,"unexpected response"),null):D.size>F(Z)?(L(D,Cd,ue,W),null):[Z,ue]},Ze=D=>{for(let Z of u.get(D)?.values()??[])Z.fail(A());u.delete(D),d.delete(D),p.delete(D);let W=h.get(D);if(W){for(let Z of Array.from(W.bulkTransfers.values()))ie(Z);for(let Z of Array.from(W.inlineQueues.values()))Z.slice().forEach(ue=>{ie(ue)})}w()},U=(D,W)=>new Promise((Z,ue)=>{let ae=()=>{try{r(W)}catch(Te){ue(Te)}};if(W.aborted){ae();return}let ge=new AbortController;W.addEventListener("abort",ae,{once:!0,signal:ge.signal}),D.then(Z,ue).finally(()=>{ge.abort()})}),T=async(D,W,Z,ue,ae,ge,Te,Re,Ce)=>{Z();let rt=Te??D.waitForDrain(ue);if(rt!==!0){if(!await rt)throw r(ue),_n("disconnected","data channel stopped draining");Z()}Re?.();try{D.sendFrame(W,ae,ge)}catch{let q=A();throw Ce?.(q),q}},j=async(D,W,Z,ue,ae,ge,Te,Re,Ce)=>{let{promise:rt,resolve:q,reject:Ie}=Promise.withResolvers();rt.catch(Qe);let De=u.get(D)??new Map;if(De.has(ue))throw Ne("action transfer id in use");u.set(D,De);let We=(lt,ut=!1,Dt)=>{if(ZM(be))return;let S=!0;if(be.phase==="offering"){S=be.sent,clearTimeout(be.timer),be={phase:"failed",error:lt,fromReceiver:ut,didSendOffer:Dt??S},Ie(lt);return}be={phase:"failed",error:lt,fromReceiver:ut,didSendOffer:Dt??S}},be={phase:"offering",sent:!1,timer:kg(()=>be.phase==="offering"?be.lastSeen:0,()=>We(_n("timeout","action offer timed out")),lt=>{be.phase==="offering"?be.timer=lt:clearTimeout(lt)}),lastSeen:Date.now()},pe=()=>be,He=()=>{if(be.phase==="failed")throw be.error;try{if(r(Ce),!W.isOpen)throw A()}catch(lt){throw We(lt),lt}};De.set(ue,{accept:()=>be.phase==="offering"&&be.sent?(clearTimeout(be.timer),be={phase:"streaming"},q(),!0):!1,fail:(lt,ut=!1)=>{We(lt,ut)},touch:()=>{be.phase==="offering"&&(be.lastSeen=Date.now())}});let Je=Ce?new AbortController:null;Je&&Ce&&Ce.addEventListener("abort",()=>{try{r(Ce)}catch(lt){We(lt)}},{once:!0,signal:Je.signal});try{let lt=(W.maxBulkFrameBytes??16384)>=65536,ut=lt?Ng:Fg,Dt=Z;lt&&(Dt=Z.slice(),Dt[1]=Dt[1]|HM),await T(W,Dt,He,Ce,ue,!0,void 0,()=>{be.phase==="offering"&&(be.sent=!0)},S=>{We(S,!1,!1)}),await rt;for(let S=0;S<ge;S+=ut){He();let le=Math.min(ut,ge-S),re=Og(Td,ue,Wr+le);Zl(re).setFloat64(fs,S),re.set(ae instanceof Uint8Array?ae.subarray(S,S+le):new Uint8Array(await ae.slice(S,S+le).arrayBuffer()),Wr),await T(W,re,He,Ce,ue),De.forEach(we=>we.touch()),Re?.((S+le)/ge,D,Te)}He(),pe().phase==="streaming"&&(be={phase:"done"})}catch(lt){We(lt);let ut=pe();throw ut.phase==="failed"&&ut.didSendOffer&&!ut.fromReceiver&&W.isOpen&&W.bufferedAmount<=Bg&&O(D,W,ue,Kl),ut.phase==="failed"?ut.error:lt}finally{let lt=pe();lt.phase==="offering"&&clearTimeout(lt.timer),Je?.abort(),De.delete(ue),!De.size&&u.get(D)===De&&u.delete(D)}},H=(D,W,Z,ue)=>{if(W.length<fs||(Z===Ed||Z===Kl)&&W.length!==fs||Z===ua&&W.length>206){N(D,Hi("control"));return}let ae=ue.getUint32(2);if(Z===Ed){let pe=u.get(D);pe?.get(ae)?.accept()&&pe.forEach(He=>He.touch());return}if(Z===ua){u.get(D)?.get(ae)?.fail(_n("rejected",gi(W.subarray(fs))),!0);return}if(Z===Kl){let pe=h.get(D)?.bulkTransfers.get(ae);pe&&(ie(pe),pe.scope?.[3]("response cancelled by sender")),w();return}let ge=W.length>=Wr?ue.getFloat64(fs):NaN,Te=W.subarray(Wr),Re=h.get(D)?.bulkTransfers.get(ae);if(!Re)return;let Ce=Re.message.size,rt=Re.chunkSize;if(!Jl[Re.state.phase].active||!Number.isSafeInteger(ge)||ge<0||ge>=Ce||ge%rt!==0||!Te.length||Te.length!==Math.min(rt,Ce-ge)){N(D,Hi("chunk"));return}let q=Be(Re);if(!q)return;let Ie=ge/rt,De=Ie>>>3,We=1<<(Ie&7);if((q.seenChunks[De]&We)!==0){N(D,Hi("chunk"));return}q.seenChunks[De]|=We,q.data.set(Te,ge),q.offset+=Te.length;let be=Date.now();Re.lastSeenAt=be;for(let pe of g)pe.state.phase==="queued"&&c.get(pe.message.type)?.receiver&&(pe.lastSeenAt=be);if(q.offset===Ce){let pe=c.get(Re.message.type);pe?.receiver?ke(Re,pe,q.data,!1):de(Re),w()}else{let pe=c.get(Re.message.type);pe&&Hg(pe,q.offset/Ce,D,Re.message.metadata)}};return{makeWireAction:(D,W={})=>{let Z=!!W.sendToPending,ue=!!W.receiveWhilePending,{maxPayloadBytes:ae,receiveScope:ge}=W,Te=l.get(D);if(Te){if(Te.sendToPending!==Z||Te.receiveWhilePending!==ue||Te.maxPayloadBytes!==ae||Te.receiveScope!==ge)throw Tl(D);return Te.action}let Re=Ht(D);if(!D||D.includes("\0")||Re.length>32)throw Ne("action type must be 1\u201332 non-null UTF-8 bytes");let Ce={...ae===void 0?{}:{maxPayloadBytes:ae},...ge?{receiveScope:ge}:{},receiver:null,receiveGate:null,onReject:null,onProgress:Qe};c.set(D,Ce);let rt={onMessage:q=>{Ce.receiver=q,Oe(D,Ce),w()},onReceive:q=>{Ce.receiveGate=q,q&&Oe(D,Ce),w()},onReject:q=>{Ce.onReject=q},onProgress:q=>{Ce.onProgress=q},send:async(q,Ie,De,We,be)=>{if(r(be),q===void 0)throw Ne("action data cannot be undefined");let[pe,He]=qm(q),Je=He instanceof Uint8Array?He.byteLength:He.size,lt=De===void 0?"":Pt(De),ut=De===void 0?0:Jo(lt);if(ut>16384-Rd)throw Ne("action metadata is too large");let Dt=Ad+ut+Je<=16384,S=Dt?0:M++>>>0,le=Dt?Ad:Rd,re=new Uint8Array(le+ut+(Dt?Je:0));re[0]=3,re[1]=(Dt?$l:la)|pe<<4,re.set(Re,2);let we=Zl(re);we.setUint16(34,ut),Dt||(we.setUint32(36,S),we.setFloat64(40,Je)),ut>0&&Kh(lt,re.subarray(le,le+ut)),Dt&&re.set(He instanceof Uint8Array?He:new Uint8Array(await He.arrayBuffer()),le+ut);let Ae=Ie!=null;if(!Ae&&Dt&&!Z&&s){let Xe=s(re,it=>We?.(1,it,De),be);if(typeof Xe=="boolean"?Xe:await Xe)return}let ze=Ae?[Ie].flat():e(Z),Ge=[...new Set(ze)];if(Ae&&Ge.length===0)throw _n("disconnected","target peer list must not be empty");let $e=[];for(let Xe of Ge){let it=n(Xe,Z);if(!it||!it.isOpen){if(Ae)throw _n("disconnected",Qo(Xe));continue}$e.push([Xe,it])}let qe=[],Ye=Xe=>{Xe.catch(Qe),qe.push(Xe)};for(let[Xe,it]of $e)if(Dt){r(be);let Ve=d.get(Xe),xt=Ve?void 0:it.waitForDrain(be);if(xt===!0){try{it.sendFrame(re)}catch{throw A()}We?.(1,Xe,De);continue}let yt=(async()=>{await Ve,await T(it,re,()=>{if(r(be),!it.isOpen)throw A()},be,void 0,void 0,xt),We?.(1,Xe,De)})(),gt=yt.catch(Qe).finally(()=>{d.get(Xe)===gt&&d.delete(Xe)});d.set(Xe,gt),Ye(Ve&&be?U(yt,be):yt)}else Ye(j(Xe,it,re,S,He,Je,De,We,be));qe.length>0&&await qt(qe)}};return l.set(D,{sendToPending:Z,receiveWhilePending:ue,maxPayloadBytes:ae,receiveScope:ge,action:rt}),rt},handleData:(D,W)=>{if(W.byteLength<2||W.byteLength>65536){N(D,y);return}let Z=new Uint8Array(W);if(Z[0]!==3){N(D,"incompatible action protocol version");return}let ue=Z[1]&15,ae=Z[1]>>>4&3,ge=Z[1]>>>6,Te=Zl(Z);if(ue>Kl||ae>Vg||ge>(ue===la?1:0)||ue>la&&ae!==KM||ue!==Td&&Z.length>16384){N(D,y);return}if(ue>=Td){H(D,Z,ue,Te);return}let Re=ue===$l?Ad:Rd;if(Z.length<Re){N(D,Hi("header"));return}let Ce=jM(Z),rt=l.get(Ce);if(!rt&&o&&(o(Ce),rt=l.get(Ce)),!t(D,!!rt?.receiveWhilePending))return;let q=Te.getUint16(34),Ie=Re+q,De=ue===$l?Z.length-Ie:Te.getFloat64(40),We=ue===la?Te.getUint32(36):0;if(!Ce||Ie>Z.length||!Number.isSafeInteger(De)||De<0||ue===la&&(De===0||Ie!==Z.length)){N(D,Hi("proposal"));return}let be;try{q&&(be=En(gi(Z.subarray(Re,Ie))))}catch{N(D,Hi("metadata"));return}let pe={peerId:D,type:Ce,format:ae,size:De,metadata:be};if(ue===$l){let lt=Z.subarray(Ie),ut=Pe(pe);if(!ut)return;let[Dt,S]=ut,le=S?`${Ce}\0${S[0]}`:Ce,re=!!(S?S[2]:Dt.receiveGate);if(Dt.receiver&&!re&&!h.get(D)?.inlineQueues.has(le)){let Ae;try{Ae=Id(lt,ae,!0)}catch{N(D,Pd);return}Dd(Dt,Ae,D,be);return}if(!Dt.receiver&&!re&&!h.get(D)?.inlineQueues.has(le)){z(pe,lt);return}let we={...J(pe,S),kind:"inline",queueKey:le,state:{phase:"pending",data:lt.slice()}};oe(we,!0)&&(ye(D,le),te(we));return}if(h.get(D)?.bulkTransfers.has(We)){N(D,"duplicate action offer");return}let He=Pe(pe,We);if(!He)return;let Je={...J(pe,He[1]),kind:"bulk",transferId:We,chunkSize:ge===1?Ng:Fg,state:{phase:"closed"}};oe(Je)&&w()},clearPeer:Ze}};var ew=1e4,tw=(n,e,t=ew)=>e?.aborted?!1:n.readyState!=="open"||n.bufferedAmount<=(n.bufferedAmountLowThreshold??0)?n.readyState==="open":new Promise(i=>{let s=!1,r=null,o=new AbortController,a=()=>u(!0),l=()=>u(!1),c=d=>{n[d]("bufferedamountlow",a),n[d]("close",l),n[d]("error",l)},u=d=>{s||(s=!0,c("removeEventListener"),o.abort(),r=Et(r),i(d))};if(r=setTimeout(()=>u(!1),t),Ut(r),c("addEventListener"),e?.addEventListener("abort",l,{once:!0,signal:o.signal}),n.readyState!=="open"||e?.aborted){u(!1);return}n.bufferedAmount<=(n.bufferedAmountLowThreshold??0)&&u(!0)}),Wg=(n,e=40,t=150,i)=>{if(n.isDead)return i?.(),Qe;n.setHandlers({connect:Qe,data:Qe,stream:Qe,close:Qe,error:Qe});let s=n.channel;if(!s||s.readyState!=="open")return n.destroy(),i?.(),Qe;let r=typeof s.addEventListener=="function",o,a=()=>{switch(o.phase){case"done":return;case"grace-hold":Et(o.graceTimer),Et(o.capTimer);break;case"draining":Et(o.capTimer);break;default:vt(o)}o={phase:"done"},r&&(s.removeEventListener("bufferedamountlow",c),s.removeEventListener("close",a),s.removeEventListener("error",a)),n.destroy(),i?.()},l=()=>s.readyState!=="open"||typeof s.bufferedAmount!="number"||s.bufferedAmount<=0,c=()=>{o.phase==="draining"&&l()&&a()},u=setTimeout(a,Math.max(e,t));if(Ut(u),e>0){let d=setTimeout(()=>{o.phase==="grace-hold"&&(o={phase:"draining",capTimer:o.capTimer},c())},e);Ut(d),o={phase:"grace-hold",graceTimer:d,capTimer:u}}else o={phase:"draining",capTimer:u};if(r){try{s.bufferedAmountLowThreshold=0}catch{}s.addEventListener("bufferedamountlow",c),s.addEventListener("close",a),s.addEventListener("error",a)}return e<=0&&c(),a},Xg=(n,e)=>({get isOpen(){let t=n.channel?.readyState;return(!e||e())&&!n.isDead&&t!=="closing"&&t!=="closed"},get bufferedAmount(){return typeof n.channel?.bufferedAmount=="number"?n.channel.bufferedAmount:0},get maxBulkFrameBytes(){let t=n.connection?.sctp?.maxMessageSize;return typeof t=="number"&&Number.isFinite(t)&&t>=65536?65536:16384},sendFrame:t=>{n.sendData(t)},waitForDrain:t=>t?.aborted||e&&!e()||n.isDead?!1:n.channel?tw(n.channel,t):!0,close:()=>n.destroy()});var qg=["offer","answer","candidate"],nw=131072,iw=64,sw=65536,rw=4096,ow=256;var aw=6e4,cw=/^[0-9A-Za-z]{20}$/,lw=/^[\w.~:!-]{1,64}$/,Zg=(n,e,t)=>`${n}|${e}|${t}`,uw=(n,e)=>typeof n=="string"&&n.length>0&&n.length<=e&&lw.test(n),tu=n=>typeof n=="string"&&cw.test(n),hw=n=>uw(n,iw),dw=n=>{if(typeof n=="string"){if(n.length>nw)return null;try{let e=En(n);return cn(e)?e:null}catch{return null}}return cn(n)?n:null},da=(n,e)=>typeof n[e]=="string"&&n[e]?n[e]:void 0,Yg=n=>!!(n&&typeof n=="object"&&typeof n.signal=="function"&&typeof n.destroy=="function"&&typeof n.setHandlers=="function"),fw=n=>{let e=dw(n);if(!e)return null;let t=typeof n=="string",i=qg.some(s=>s in e);return"peerId"in e&&!tu(e.peerId)||(i||e.offerId!==void 0)&&!hw(e.offerId)||qg.some(s=>{if(!(s in e))return!1;let r=e[s];return typeof r!="string"||r===""||r.length>(s==="candidate"?rw:sw)})||"peer"in e&&(t||e.peer!==void 0&&!Yg(e.peer))?null:[da(e,"peerId")??"",da(e,"offer"),da(e,"answer"),da(e,"candidate"),da(e,"offerId"),Yg(e.peer)?e.peer:void 0]},pw=n=>ta([...n.turnConfig??[],...n.rtcConfig?.iceServers??[]],/^turns?:/i),$g=n=>n==="closed"||n==="failed",Nd=n=>{let{connection:e,channel:t}=n;return n.isDead||$g(e.connectionState)||$g(e.iceConnectionState)||t?.readyState==="closing"||t?.readyState==="closed"?"stale":!t||t.readyState!=="open"?"transient":"live"},mw=23333,gw=57333,Kg=12,yw=7533,vw=23333,Jg=n=>!n||n.phase==="exhausted",_w=n=>n?.phase==="retrying"||n?.phase==="exhausted",Ud=n=>{for(let e=0;e<n.length;e++){let t=n[e];t?.phase==="retrying"&&Et(t.retryTimer),n[e]=void 0}n.length=0},xw=n=>{for(let e=0;e<n.length;e++){let t=n[e];if(t)switch(t.phase){case"reserved":n[e]=void 0;break;case"retrying":Et(t.retryTimer),n[e]={phase:"exhausted",sendCandidate:t.sendCandidate};break;case"exhausted":break;default:vt(t)}}},bw=(n,e)=>{let t=n.relaySlots[e];t&&(t.phase==="retrying"&&Et(t.retryTimer),n.relaySlots[e]=void 0)},jl=(n,e)=>{n?.relaySlots[e]?.phase==="reserved"&&(n.relaySlots[e]=void 0)},vi=(n,e,t)=>(n.outbound.phase==="advertising"||n.outbound.phase==="answered")&&(!e||n.outbound.peer===e)&&(t===void 0||n.outbound.offerId===t),Fd=n=>{switch(n.outbound.phase){case"idle":return n.relaySlots.some(Boolean);case"allocating":case"advertising":case"answered":return!0;default:return vt(n.outbound)}},Sw=(n,e)=>{let t=0;for(let[i,s]of n)i===e||s.connection.phase==="connected"||((s.outbound.phase==="allocating"||vi(s)&&!s.outbound.peer.isDead)&&t++,s.inbound.phase==="answering"&&!s.inbound.peer.isDead&&t++);return t},jg=n=>n.connection.phase==="disconnected"&&n.inbound.phase==="idle"&&!Fd(n),Kn=n=>{for(let[e,t]of n)jg(t)&&n.delete(e)},eu=new WeakMap,Wi=n=>{n&&!n.isDead&&n.destroy()},pa=n=>{eu.delete(n),n.inbound.phase==="answering"&&Et(n.inbound.expiryTimer),n.inbound={phase:"idle"}},Ql=(n,e)=>{n.inbound.phase==="answering"&&n.inbound.peer===e&&(pa(n),n.connectedPeer!==e&&Wi(e))},Qg=(n,e)=>{n.inbound.phase==="answering"&&n.inbound.peer!==e&&Wi(n.inbound.peer),pa(n),n.connection={phase:"connected",peer:e,unhealthySince:null}},Bd=(n,e)=>{n?.connection.phase==="connected"&&n.connection.peer===e&&(n.connection={phase:"disconnected"})},fa=n=>{if(n.connection.phase!=="connected")return;let{peer:e}=n.connection;n.connection={phase:"disconnected"},Wi(e)},_i=n=>{switch(eu.delete(n),Ud(n.relaySlots),n.outbound.phase){case"idle":case"allocating":break;case"advertising":case"answered":Et(n.outbound.expiryTimer),n.outbound.peer!==n.connectedPeer&&Wi(n.outbound.peer);break;default:vt(n.outbound)}n.outbound={phase:"idle"},n.didReportFailure=!1},Mw=()=>({outbound:{phase:"idle"},inbound:{phase:"idle"},connection:{phase:"disconnected"},relaySlots:[],didReportFailure:!1,get offerPeer(){return vi(this)?this.outbound.peer:null},get answeringPeer(){return this.inbound.phase==="answering"?this.inbound.peer:null},get connectedPeer(){return this.connection.phase==="connected"?this.connection.peer:null}}),Xr=(n,e)=>{let t=n.get(e);if(t)return t;if(n.size>=ow){let s,r;for(let[a,l]of n){if(jg(l)){s=a;break}r===void 0&&l.connection.phase==="disconnected"&&(r=a)}let o=s??r;if(o!==void 0){let a=n.get(o);a&&(Wi(a.answeringPeer),_i(a),pa(a)),n.delete(o)}}let i=Mw();return n.set(e,i),i},ey=n=>{let{appId:e,getRoomId:t,config:i,peerStates:s,getRootTopicPlaintext:r,rootTopicP:o,selfTopicP:a,toPlain:l,toCipher:c,isLeaving:u,onError:d,checkoutOffers:h,claimLeasedOffer:p,reclaimLeasedOffer:g,encryptOffer:x,initPeer:m,connectPeer:f,disconnectPeer:M,announceIntervals:_,announceIntervalMs:v,getSelfIdNow:R,selfIdP:I,onPeerDiscovered:P,shouldConnectPeer:A}=n,y=[],b=Qt(512),F=Qt(512),V=new Map,N=()=>I,O=$=>sa(ea(r(),$)),X=$=>Sw(s,$)>=64,L=($,Se)=>{if(u()||$.connection.phase==="connected"||$.didReportFailure)return;$.didReportFailure=!0;let ye=pw(i);d?.({code:"peer-connect-failed",peerId:Se,turnConfigured:ye,message:`could not connect to peer ${Se} after exchanging SDP; ${ye?"verify TURN server URLs and credentials":"configure TURN via turnConfig or rtcConfig.iceServers"}`,appId:e,roomId:t()})},G=($,Se,ye)=>{let w=`${$}:${Se}`,ce=Date.now(),Ee=b.get(w);Ee!==void 0&&ce-Ee<aw||(b.set(w,ce),d?.({code:"decrypt-failed",peerId:$,stage:Se,message:`failed to decrypt ${Se} (incorrect password or corrupted signal)`,appId:e,roomId:t(),cause:ye}))},k=($,Se)=>{let ye=setTimeout(()=>{let w=s.get($);!w||w.connection.phase==="connected"||w.inbound.phase!=="answering"||w.inbound.peer!==Se||(w.inbound.didSendAnswer&&L(w,$),Ql(w,Se),Kn(s))},vw);return Ut(ye),ye},Y=($,Se,ye=gw)=>{let w=setTimeout(()=>{let ce=s.get($);!ce||ce.connection.phase==="connected"||!vi(ce,void 0,Se)||(ce.outbound.phase==="answered"&&L(ce,$),_i(ce),Kn(s))},ye);return Ut(w),w},ie=($,Se,ye,w)=>{let ce=()=>{$.offerPeer===ye&&$.connection.phase!=="connected"&&($.outbound.phase==="answered"&&L($,Se),_i($)),M(ye,Se),Kn(s)};ye.setHandlers({connect:()=>{F.delete(Se),f(ye,Se)},...w?{signal:w}:{},close:ce,error:ce})},Me=($,Se)=>{switch($.outbound.phase){case"advertising":return Promise.resolve([$.outbound.peer,$.outbound.offerSdp,$.outbound.offerId]);case"allocating":return $.outbound.promise;case"answered":return Promise.resolve(null);case"idle":break;default:return vt($.outbound)}if(X(Se))return Promise.resolve(null);let ye=()=>u()||$.outbound.phase!=="allocating"||$.outbound.promise!==ce,ce=(async()=>{let Ee=R()??await N(),z;try{z=(await h(1,!1,(Ze,U)=>x(Ze,Ee,U),Kg))[0]}catch(Ze){if(ye())return null;throw Ze}if(!z){if(ye())return null;throw Ne("failed to allocate offer peer")}let{peer:J,offer:te}=z,oe=z.offerId||hs(Kg);if(ye())return J.destroy(),null;let Oe=[],Pe=Y(Se,oe);return $.didReportFailure=!1,$.outbound={phase:"advertising",peer:J,offerId:oe,offerSdp:te,expiryTimer:Pe,bufferedCandidates:Oe},ie($,Se,J,Ze=>{if($.connection.phase!=="connected"&&vi($,J,oe)){$.outbound.bufferedCandidates.push(Ze);for(let U of $.relaySlots)_w(U)&&U.sendCandidate(Ze)}}),[J,te,oe]})().finally(()=>{$.outbound.phase==="allocating"&&$.outbound.promise===ce&&($.outbound={phase:"idle"})});return $.outbound={phase:"allocating",promise:ce},ce},_e=($,Se,ye,w)=>{let ce=[];vi($)?(Et($.outbound.expiryTimer),$.outbound.peer===ye&&$.outbound.offerId===w?(ce=$.outbound.bufferedCandidates,xw($.relaySlots)):(Ud($.relaySlots),$.connectedPeer!==$.outbound.peer&&Wi($.outbound.peer))):Ud($.relaySlots),$.outbound={phase:"answered",peer:ye,offerId:w,expiryTimer:Y(Se,w,mw),bufferedCandidates:ce}},Ke=async($,Se,ye,w=0)=>{let ce=s.get(Se);if(!ce||ce.connection.phase==="connected"||ce.inbound.phase!=="idle"||ce.outbound.phase==="answered"){jl(ce,$);return}if(ce.relaySlots[$]?.phase!=="reserved")return;let Ee,z,J;try{[Ee,z,J]=await qt([O(Se),Me(ce,Se),N()])}catch(T){throw jl(ce,$),Kn(s),T}if(!z){jl(ce,$);return}if(u()){_i(ce);return}if((T=>T.connection.phase==="connected")(ce)||ce.inbound.phase!=="idle"||ce.outbound.phase!=="advertising"||ce.relaySlots[$]?.phase!=="reserved"){jl(ce,$);return}let[oe,Oe,Pe]=z,Ze=T=>{u()||ce.connection.phase==="connected"||!vi(ce,oe,Pe)||T.type!=="candidate"||c(T,J,Pe).then(j=>{!u()&&ce.connection.phase!=="connected"&&vi(ce,oe,Pe)&&ye(Ee,Pt({peerId:J,offerId:Pe,candidate:j.sdp}))}).catch(Qe)},U=setTimeout(()=>{if(w>=2||u()||ce.connection.phase==="connected"||ce.inbound.phase!=="idle"||ce.outbound.phase!=="advertising"||ce.outbound.peer!==oe||ce.outbound.offerId!==Pe){let T=s.get(Se);T&&T.connection.phase!=="connected"&&(w>=2&&vi(T,oe,Pe)?T.relaySlots[$]={phase:"exhausted",sendCandidate:Ze}:bw(T,$),Kn(s));return}ce.relaySlots[$]={phase:"reserved"},Ke($,Se,ye,w+1).catch(T=>{u()||$n("signal",T)})},w===0&&_[$]===void 0?2e3:(_[$]??v)*.9);Ut(U),ye(Ee,Pt({peerId:J,offerId:Pe,offer:Oe})),ce.relaySlots[$]={phase:"retrying",retryTimer:U,sendCandidate:Ze},ce.outbound.bufferedCandidates.forEach(Ze)},xe=async($,Se,ye,w,ce,Ee)=>{if($.inbound.phase!=="answering"||$.inbound.peer.isDead||$.inbound.replay.offer!==w||$.inbound.replay.offerId!==ce)return;let{replay:z}=$.inbound,J=z.lastSentAt[Se];if(J!==void 0&&Date.now()-J<1e3)return;z.lastSentAt[Se]=Date.now();let te=await O(ye);if(!u()&&$.connection.phase!=="connected"&&$.inbound.phase==="answering"&&$.inbound.replay===z){let oe=Oe=>{Ee(te,Oe)};z.relays[Se]=oe,z.messages.forEach(oe)}},Be=($,Se,ye)=>{let w=`${$}|${ye}|${Se}`,ce=V.get(w);if(ce)return ce;let Ee=l({type:"offer",sdp:Se},$,ye).catch(z=>(G($,"offer",z),null)).finally(()=>{V.delete(w)});return V.set(w,Ee),Ee},de=async($,Se,ye,w,ce)=>{if(!w)return;let Ee=R()??await N();if(A&&!A(Se,"inbound"))return;let z=s.get(Se);if(z&&(z.inbound.phase==="answering"||z.outbound.phase==="answered"))return xe(z,$,Se,ye,w,ce);if(z&&Fd(z)&&Ee<Se||X(Se))return;let J=await Be(Se,ye,w);if(!J||u())return;let te=Xr(s,Se);if(te.connection.phase==="connected")return;if(te.inbound.phase==="answering"||te.outbound.phase==="answered")return xe(te,$,Se,ye,w,ce);if(Fd(te)){if(Ee<Se)return;_i(te)}if(X(Se)){Kn(s);return}let oe=m(!1,i),Oe={offer:ye,offerId:w,messages:[],lastSentAt:[],relays:[]};Oe.lastSentAt[$]=Date.now();let Pe=k(Se,oe),Ze=[];te.didReportFailure=!1,te.inbound={phase:"answering",peer:oe,offerId:w,expiryTimer:Pe,didSendAnswer:!1,replay:Oe};let U=ne=>!u()&&ne.inbound.phase==="answering"&&ne.inbound.peer===oe&&!oe.isDead,T=()=>{te.inbound.phase==="answering"&&te.inbound.peer===oe&&te.connection.phase!=="connected"&&te.inbound.didSendAnswer&&L(te,Se),Ql(te,oe),M(oe,Se),Kn(s)};if(oe.setHandlers({connect:()=>{F.delete(Se),f(oe,Se)},close:T,error:T}),oe.isDead){Ql(te,oe),Kn(s);return}let j=await O(Se);if(!U(te)||te.inbound.replay!==Oe)return;Oe.relays[$]=ne=>{ce(j,ne)};let H=Promise.resolve(),se=ne=>{H=H.then(async()=>{let D=await c(ne,Ee,w);if(!U(te))return;let W=ne.type==="answer",Z=Pt({peerId:Ee,offerId:w,...W?{answer:D.sdp}:{candidate:D.sdp}}),ue=Date.now();if(Oe.messages.push(Z),Oe.relays.forEach((ae,ge)=>{ae&&(Oe.lastSentAt[ge]=ue,ae(Z))}),W&&Ze){te.inbound.didSendAnswer=!0;let ae=Ze;Ze=null,ae.forEach(se)}}).catch(Qe)};oe.setHandlers({signal:ne=>{!U(te)||ne.type!=="answer"&&ne.type!=="candidate"||(ne.type==="candidate"&&Ze?Ze.push(ne):se(ne))}}),await oe.signal(J)},ve=async($,Se,ye,w)=>{if(!ye)return;let ce=s.get($);if(!w&&!ce?.offerPeer&&!ce?.answeringPeer)return;let Ee;try{Ee=await l({type:Pl,sdp:Se},$,ye)}catch{return}let z=s.get($),J=w&&!w.isDead?w:z&&vi(z,void 0,ye)?z.outbound.peer:z?.inbound.phase==="answering"&&z.inbound.offerId===ye?z.inbound.peer:null;J&&!J.isDead&&J.signal(Ee)},Le=async($,Se,ye,w)=>{if(!ye)return;if(A&&!A($,w?"outbound":"inbound")){if(w)g(w),Wi(w);else{let te=s.get($);te&&vi(te,void 0,ye)&&_i(te)}return}let ce=R()??await N(),Ee;try{Ee=await l({type:"answer",sdp:Se},$,ye)}catch(te){w&&(g(w),Wi(w)),G($,"answer",te);return}if(w){if(!p(w)||w.isDead){Wi(w);return}let te=Xr(s,$);if(te.connection.phase==="connected"||te.outbound.phase==="answered"||te.inbound.phase==="answering"&&!te.inbound.peer.isDead&&ce>$){w.destroy();return}te.inbound.phase==="answering"&&Ql(te,te.inbound.peer),_i(te),_e(te,$,w,ye),ie(te,$,w),w.signal(Ee);return}let z=s.get($);if(!z||z.outbound.phase!=="advertising"||z.outbound.offerId!==ye||z.outbound.peer.isDead)return;let J=z.outbound.peer;_e(z,$,J,ye),J.signal(Ee)},ke=($,Se,ye,w)=>O($).then(ce=>{!u()&&ye.connection.phase!=="connected"&&ye.inbound.phase==="idle"&&ye.outbound.phase!=="answered"&&w(ce,Pt({peerId:Se}))});return{handleMessage:$=>async(Se,ye,w)=>{try{if(u())return;y[$]=w;let ce=fw(ye);if(!ce)return;let[Ee,z,J,te,oe,Oe]=ce,Pe=R();if(!Ee||Pe&&Ee===Pe)return;let[Ze,U,T]=await qt([o,a,N()]);if(Ee===T||u()||Se!==Ze&&Se!==U)return;P?.(Ee,$,w);let j=s.get(Ee);if(j?.connection.phase==="connected"){let H=Nd(j.connection.peer);if(H==="live"){j.connection.unhealthySince=null;return}if(H==="stale")fa(j);else{let se=Date.now();if(se-(j.connection.unhealthySince??=se)<yw)return;fa(j)}}if(!z&&!J&&!te){if(A&&!A(Ee,"outbound")||!s.has(Ee)&&X(Ee))return;let H=Xr(s,Ee);if(H.inbound.phase!=="idle"||H.connection.phase==="connected"||H.outbound.phase==="answered")return;if(T>=Ee&&!H.offerPeer){let se=eu.get(H);se||(se=[],eu.set(H,se));let ne=se[$];if(ne!==void 0&&Date.now()-ne<1e3)return;se[$]=Date.now(),await ke(Ee,T,H,w);return}Jg(H.relaySlots[$])&&(H.relaySlots[$]={phase:"reserved"},await Ke($,Ee,w));return}if(z){await de($,Ee,z,oe,w);return}if(te){await ve(Ee,te,oe,Oe);return}J&&await Le(Ee,J,oe,Oe)}catch(ce){u()||$n("signal",ce)}},dialPeer:$=>{tu($)&&N().then(Se=>{if(u()||!$||$===Se||A&&!A($,"outbound")||!s.has($)&&X($))return;let ye=Xr(s,$);if(ye.connection.phase==="connected"||ye.inbound.phase!=="idle"||ye.outbound.phase!=="idle"||!y.some(Boolean))return;let w=Date.now(),ce=F.get($);if(ce&&w<ce[1])return;let Ee=(ce?.[0]??0)+1;F.set($,[Ee,w+Math.min(6e4,2e3*2**(Ee-1))]),y.forEach((z,J)=>{z&&(Se<$?ye.outbound.phase!=="answered"&&Jg(ye.relaySlots[J])&&(ye.relaySlots[J]={phase:"reserved"},Ke(J,$,z).catch(te=>{u()||$n("signal",te)})):ke($,Se,ye,z).catch(Qe))})}).catch(Se=>{u()||$n("signal",Se)})}}};var ww=18e4,Tw=20,ty=Ne("room left while preparing offer"),ny=n=>{let e=new WeakMap,t=new Set,i=!1,s=l=>{let c=e.get(l);c?.phase==="leased"&&Et(c.timer),t.delete(l),e.set(l,{phase:"closed"}),l.destroy()},r=l=>{if(i||l.isDead)return!1;let c=e.get(l);if(!c)return!0;switch(c.phase){case"leased":return Et(c.timer),t.delete(l),e.set(l,{phase:"claimed"}),!0;case"claimed":return!0;case"closed":return!1;default:return vt(c)}},o=l=>{e.get(l)?.phase==="leased"&&s(l)},a=(l,c,u,d=Tw)=>{let h=async(p=!1)=>{if(i)throw ty;let g=n(),x=hs(d);try{let m=await u(g,x);if(i)throw ty;if(c){let f=setTimeout(()=>{e.get(g)?.phase==="leased"&&s(g)},ww);return Ut(f),e.set(g,{phase:"leased",timer:f}),t.add(g),{peer:g,offer:m,offerId:x,claim:()=>{r(g)},reclaim:()=>o(g)}}return{peer:g,offer:m,offerId:x}}catch(m){if(g.destroy(),!p&&!i)return h(!0);throw m}};return qt(Al(l,()=>h()))};return{checkout:a,getOffers:(l,c)=>a(l,!0,c),claimLeased:r,reclaimLeased:o,destroy:()=>{if(!i){i=!0;for(let l of Array.from(t))s(l)}}}};var Ew=15e3,Aw=150,Rw=5e3,iy="icecandidate",sy="icegatheringstatechange",Cw="iceconnectionstatechange",nu="offer",Pw="answer",Iw=/out of range/i,Dw=128,Lw=8192,Od=(n,e)=>{let{trickleIce:t,rtcConfig:i,rtcPolyfill:s,turnConfig:r}=e,o=[...i?.iceServers??Uw,...r??[]],a=new(s??RTCPeerConnection)({...i,iceServers:o}),l,c,u,d=new Set,h=t!==!1,p=[],g=null,x=new WeakMap,m=(z,J)=>{let te=x.get(z);te||(te=new Set,x.set(z,te)),te.add(J)},f={phase:"open"},M={phase:"idle"},_=0,v={phase:"unbound-idle"},R,I=[],P,A=[],y=null,b,F=null,V=n?new Promise(z=>{F=z}):void 0,N=z=>{if(F){let J=F;F=null,b=z,J(z)}},O=()=>{f.phase==="disconnected-grace"&&(Et(f.timer),f={phase:"open"})},X=()=>{f.phase!=="closed"&&(f.phase==="disconnected-grace"&&Et(f.timer),f={phase:"closed"},_+=1,M={phase:"idle"},N(),v.phase==="unbound-buffering"&&(Et(v.deadlineTimer),v.queue.length=0),v={phase:"closed"},R=void 0,I.length=0,P=void 0,A.length=0,p.length=0,d.forEach(z=>z()),c?.())},L=()=>(f.phase!=="closed"&&a.connectionState==="closed"&&X(),f.phase==="closed"),G=z=>{if(!L()){if(z.type===nu){let J=F!==null;if(N(z),J&&!R&&!a.remoteDescription)return}R?R(z):I.push(z)}},k=z=>{if(!L()){if(R){let J=R;R=te=>{J(te),z(te)};return}R=z;for(let J of I.splice(0)){if(L()||!R)break;R(J)}}},Y=z=>({type:z.localDescription?.type??nu,sdp:z.localDescription?.sdp??""}),ie=()=>a.remoteDescription?.sdp?.match(/a=ice-ufrag:(\S+)/)?.[1]??null,Me=z=>{if(!a.remoteDescription)return!1;let J=(a.remoteDescription.sdp?.match(/^m=/gm)??[]).length;if(typeof z.sdpMLineIndex=="number"&&J>0&&z.sdpMLineIndex>=J)return!1;let te=ie();return!(te&&z.usernameFragment&&z.usernameFragment!==te)},_e=async z=>{try{return await a.addIceCandidate(z),!0}catch(J){if(J instanceof Error&&Iw.test(J.message)&&typeof z.sdpMLineIndex=="number")return!1;throw J}},Ke=z=>{L()||(p.length>=Dw&&p.shift(),p.push(z))},xe=async()=>{if(L()||!a.remoteDescription||g&&(await g,L()||!a.remoteDescription)||!p.length)return;let z=(async()=>{let J=[];try{for(;!L()&&a.remoteDescription&&p.length>0;){let te=ie();for(let oe of p.splice(0)){if(L())return;te&&oe.usernameFragment&&oe.usernameFragment!==te||(!Me(oe)||!await _e(oe))&&J.push(oe)}}}finally{if(!L()&&J.length>0){let te=p.splice(0);for(let oe of[...J,...te])Ke(oe)}g=null}})();g=z,await z},Be=async z=>{if(g||!Me(z)){Ke(z);return}await _e(z)||Ke(z)},de=z=>{z.binaryType="arraybuffer",z.bufferedAmountLowThreshold=65535;let J=()=>{Vn("excessive pre-handler data; disconnecting peer"),z.close(),a.close(),X()};z.onmessage=te=>{if(y!==z||v.phase==="closed")return;let oe=te.data,Oe=v.phase==="bound"?65536:17408;if(!(oe instanceof ArrayBuffer)&&!ArrayBuffer.isView(oe)||oe.byteLength>Oe){J();return}switch(v.phase){case"bound":v.handler(oe);break;case"unbound-idle":{let Pe=setTimeout(J,1e4);Ut(Pe),v={phase:"unbound-buffering",queue:[oe],deadlineTimer:Pe};break}case"unbound-buffering":if(v.queue.length>=64){J();return}v.queue.push(oe);break;default:vt(v)}},z.onopen=()=>{y===z&&!L()&&l?.()},z.onclose=()=>{y===z&&X()},z.onerror=({error:te})=>{y!==z||L()||te?.errorDetail==="sctp-failure"&&(te.sctpCauseCode===12||/^User-Initiated Abort\b/.test(te.message))||u?.(Ln(te,"data channel error"))}},ve=ta(o,/^turns?:/i),Le=!ve&&ta(o,/^stuns?:/i),ke=ve?/\btyp relay\b/:Le?/\btyp (?:srflx|relay|prflx)\b/:/\btyp (?:host|srflx|relay|prflx)\b/,$=async z=>(await new Promise(J=>{let te=!1,oe=null,Oe=()=>{te||(te=!0,Et(T),Et(oe),z.removeEventListener(sy,Ze),z.removeEventListener(iy,U),d.delete(Oe),J())},Pe=(j="")=>{if(te)return;let H=`${z.localDescription?.sdp??""}
${j}`;ke.test(H)&&(Et(oe),oe=setTimeout(Oe,Aw),Ut(oe))},Ze=()=>{z.iceGatheringState==="complete"||L()?Oe():Pe()},U=j=>{let{candidate:H}=j;H?Pe(H.candidate):Oe()},T=setTimeout(Oe,Ew);Ut(T),d.add(Oe),z.addEventListener(sy,Ze),z.addEventListener(iy,U),Ze()}),Y(z)),Se=()=>h?Y(a):$(a),ye=async z=>{let J=await Se();if(!(L()||z!==void 0&&_!==z))return G(J),J};n?(y=a.createDataChannel("data"),de(y)):a.ondatachannel=({channel:z})=>{y&&y!==z&&(y.onopen=y.onclose=y.onmessage=y.onerror=null,y.close()),y=z,de(z)};let w=async()=>{if(L()||M.phase!=="idle"||a.signalingState!=="stable"){L()&&N();return}let z=++_;M={phase:"making-offer",gen:z};try{return await a.setLocalDescription(),L()||_!==z?void 0:await ye(z)}catch(J){if(_!==z)return;N(),u?.(Ln(J,"failed to create local offer"))}finally{M.phase==="making-offer"&&M.gen===z&&(M={phase:"idle"})}};a.onnegotiationneeded=()=>{w()},a.onicecandidate=({candidate:z})=>{if(!h||!z||L())return;let J=typeof z.toJSON=="function"?z.toJSON():{candidate:z.candidate,sdpMid:z.sdpMid,sdpMLineIndex:z.sdpMLineIndex,usernameFragment:z.usernameFragment};G({type:Pl,sdp:JSON.stringify(J)})};let ce=()=>a.connectionState==="disconnected"||a.iceConnectionState==="disconnected",Ee=()=>{if(f.phase==="closed")return;let z=a.connectionState,J=a.iceConnectionState;if(z==="failed"||z==="closed"||J==="failed"||J==="closed"){X();return}if(z==="connected"||z==="connecting"||J==="connected"||J==="completed"||J==="checking"){O();return}if(ce()&&f.phase==="open"){let te=setTimeout(()=>{f.phase==="disconnected-grace"&&(f={phase:"open"},ce()&&X())},Rw);Ut(te),f={phase:"disconnected-grace",timer:te}}};return a.onconnectionstatechange=Ee,a.addEventListener(Cw,Ee),a.ontrack=z=>{let J=z.streams[0];J&&!L()&&(P?P(J):A.push(J))},n&&queueMicrotask(()=>{!L()&&M.phase==="idle"&&a.signalingState==="stable"&&!a.localDescription&&a.onnegotiationneeded?.(new Event("negotiationneeded"))}),{connection:a,get channel(){return y},get isDead(){return L()},getOffer:async()=>{if(n)return F!==null?V:b&&!a.remoteDescription?b:a.localDescription?.type===nu?Se():b},async signal(z){if(!L()){if(z.type==="candidate"){if(z.sdp.length>Lw)return;try{let J=JSON.parse(z.sdp);J&&typeof J=="object"&&await Be(J)}catch(J){u?.(Ln(J,"failed to parse remote candidate"))}return}if(!(y?.readyState==="open"&&!z.sdp?.includes("a=rtpmap")))try{let J={...z};if(z.type===nu){let te=M.phase==="making-offer"||a.signalingState!=="stable"&&M.phase!=="applying-remote-answer";return te&&n?void 0:(_+=1,M.phase==="making-offer"&&(M={phase:"idle"}),te&&a.signalingState!=="stable"?await qt([a.setLocalDescription({type:"rollback"}),a.setRemoteDescription(J)]):await a.setRemoteDescription(J),await xe(),await a.setLocalDescription(),await ye())}if(z.type===Pw){M={phase:"applying-remote-answer"};try{await a.setRemoteDescription(J),await xe()}finally{M.phase==="applying-remote-answer"&&(M={phase:"idle"})}}}catch(J){L()||u?.(Ln(J,"failed to apply remote signal"))}}},sendData:z=>{if(L()||!y||y.readyState==="closing"||y.readyState==="closed")throw Ne(yi);y.send(z)},destroy:()=>{O(),N(),y?.close(),a.connectionState!=="closed"&&a.close(),X()},setHandlers:z=>{if("connect"in z&&(l=z.connect),"close"in z&&(c=z.close),"error"in z&&(u=z.error),"data"in z&&v.phase!=="closed"){let J=z.data;if(J){let te=[];v.phase==="unbound-buffering"&&(Et(v.deadlineTimer),te=v.queue.splice(0)),v={phase:"bound",handler:J};for(let oe of te){if(v.phase!=="bound")break;v.handler(oe)}}else v.phase==="unbound-buffering"&&Et(v.deadlineTimer),v={phase:"unbound-idle"}}if(z.signal&&k(z.signal),"stream"in z&&!L()&&(P=z.stream,P))for(let J of A.splice(0)){if(L()||!P)break;P(J)}},addStream:z=>{z.getTracks().forEach(J=>{let te=a.addTrack(J,z);te&&m(z,te)})},removeStream:z=>{let J=x.get(z);if(J){x.delete(z),J.forEach(oe=>a.removeTrack(oe));return}let te=z.getTracks();a.getSenders().forEach(oe=>{oe.track&&te.includes(oe.track)&&a.removeTrack(oe)})},addTrack:(z,J)=>{let te=a.addTrack(z,J);te&&J&&m(J,te)},removeTrack:(z,J)=>{let te=a.getSenders().find(oe=>oe.track===z);te&&(J&&x.get(J)?.delete(te),a.removeTrack(te))},replaceTrack:(z,J)=>{let te=a.getSenders().find(oe=>oe.track===z);if(te)return te.replaceTrack(J)}}},Uw=[...Al(3,(n,e)=>`stun:stun${e||""}.l.google.com:19302`),"stun:stun.cloudflare.com:3478"].map(n=>({urls:n}));var Fw=64,iu="request failed",ry=n=>cn(n)&&typeof n.r=="string"?n:null,kd=n=>{let e=ry(n);return e?[e.r,Object.hasOwn(e,"m")?e.m:void 0]:null},Nw=n=>{let e=ry(n);return e?[e.r,typeof e.e=="string"?e.e:void 0]:null},qr=(n,e)=>e===void 0?n:{...n,metadata:e},Bw=(n,e)=>n?{[wl]:n,...e===void 0?{}:{m:e}}:e,zd=n=>{if(cn(n)&&wl in n){let e=n[wl];return[Ll(e)?e:void 0,Object.hasOwn(n,"m")?n.m:void 0]}return[void 0,n]},Ow=n=>{if(n===void 0)return[];let e=[n].flat().filter(Boolean);if(e.length===0)throw Ne("action roles must contain at least one non-empty role name");return[...new Set(e)].sort()},kw=(n,e)=>n.length===e.length&&n.every((t,i)=>t===e[i]),oy=n=>{let e=n.getTransport,t=R=>n.getPeerUserId?n.getPeerUserId(R):R,i=R=>n.getPeerRoles?[...n.getPeerRoles(R)]:[],s=R=>!!e(R,!1)?.isOpen,r=Object.create(null),o=new Map,a=new Map,l=new Map,{makeWireAction:c,handleData:u,clearPeer:d}=Gg({resolveTransport:e,getPeerIds:n.getPeerIds,canReceiveFromPeer:n.canReceiveFromPeer,onPeerError:n.onPeerError,...n.broadcastInline?{broadcastInline:n.broadcastInline}:{},...n.onUnknownType?{onUnknownType:n.onUnknownType}:{},...n.maxReceiveBytes===void 0?{}:{maxReceiveBytes:n.maxReceiveBytes}}),h=(R,I)=>R?(P,A)=>{let y=R(P,qr({peerId:A,userId:t(A)},I));y&&typeof y.then=="function"&&Promise.resolve(y).catch(b=>$n("progress handler",b))}:void 0,p=(R,I={})=>{let P=R.startsWith("@_")?R:`@_${R}`,A=!!I.sendToPending,y=c(P,I),b=o.get(P);if(b)return b;let[F,V,,N]=Yn("progress handler"),[O,X]=Yn("internal action handler",Y=>{y.onMessage(Y?(ie,Me,_e)=>{X(ie,qr({peerId:Me,userId:t(Me)},_e))}:null)}),[L,G]=Ml("onReceive",Y=>{y.onReceive(Y?ie=>Y(qr({peerId:ie.peerId,userId:t(ie.peerId),byteLength:ie.byteLength,signal:ie.signal},ie.metadata)):null)});y.onProgress((Y,ie,Me)=>{N()&&V(Y,qr({peerId:ie,userId:t(ie)},Me))});let k=zi({send:(Y,ie={})=>y.send(Y,n.resolveSendTarget?n.resolveSendTarget(ie.target,A):ie.target,ie.metadata,h(ie.onProgress,ie.metadata),ie.signal),onMessage:(Y,ie)=>O(Y,ie),onReceiveProgress:(Y,ie)=>F(Y,ie),onReceive:(Y,ie)=>L(Y??G(),ie)},["onMessage","onReceive","onReceiveProgress"]);return o.set(P,k),k},g=R=>{let I=R.state;switch(I.phase){case"done":return!1;case"preparing":return R.state={phase:"done"},a.delete(R.requestId),I.controller.abort(),!0;case"active":return R.state={phase:"done"},Et(I.timer),a.delete(R.requestId),I.controller.abort(),!0;default:return vt(I)}},x=R=>R.state.phase==="done",m=(R,I)=>{if(R.state.phase!=="preparing")return!1;let P=null;return I!==void 0&&(P=setTimeout(()=>{R.state.phase==="active"&&R.reject(_n("timeout","request timed out"))},I),Ut(P)),R.state={phase:"active",controller:R.state.controller,timer:P},!0},f=(R,I)=>{d(R);let P=l.get(R);P&&(l.delete(R),P.forEach(y=>y.abort()));let A=_n("disconnected",vn(I,yi));for(let y of Array.from(a.values()))if(y.peerId===R)switch(y.state.phase){case"preparing":case"active":y.reject(A);break;case"done":break;default:vt(y.state)}},M=(R,I)=>{let P=Nw(I),A=P?a.get(P[0]):void 0;return P&&A&&A.state.phase==="active"&&A.peerId===R?[P,A]:null},_=c("@_response",{receiveScope:(R,I)=>{let P=M(R,I);if(!P)return null;let[A,y]=P;if(y.state.phase!=="active")return null;let b=A[1]===void 0?y.getReceive():null;return[A[0],y.state.controller.signal,b?F=>b({byteLength:F.byteLength,peerId:F.peerId,userId:t(F.peerId),kind:"response",signal:F.signal,roles:i(F.peerId)}):null,F=>{y.reject(_n("rejected",F))}]}});_.onProgress((R,I,P)=>{let A=M(I,P);A&&A[0][1]===void 0&&A[1].emitReceiveProgress(R,{peerId:I,userId:t(I)})}),_.onMessage((R,I,P)=>{let A=M(I,P);if(!A)return;let[y,b]=A;y[1]!==void 0?b.reject(_n("rejected",y[1])):b.resolve(R)});let v=(R,I,P)=>{if(!P&&R.startsWith("@_"))throw Ne(`action namespace "${R}" is reserved for internal protocol use`);if(I&&("onMessage"in I||"onRequest"in I||"onReceive"in I||"onReceiveProgress"in I))throw Ne("makeAction config does not accept event handlers; subscribe via action.on*(fn)");let A=I?.kind??"message",y=Ow(I?.roles),b=y.length>0,F=r[R];if(F){if(F.kind!==A||F.internal!==P||!kw(F.requiredRoles,y))throw Tl(R);return F.action}b&&n.registerActionAuthority?.(R,y);let V=c(R),[N,O,X,L]=Yn("progress handler"),G=w=>zd(A==="request"?kd(w)?.[1]:w),k=w=>(n.resolveRequestTarget?n.resolveRequestTarget(w,!1):w)??w,Y=(w,ce)=>qr({peerId:w,userId:t(w),roles:i(w)},ce),ie=(w,ce)=>({...Y(w.peerId,ce),byteLength:w.byteLength,signal:w.signal,kind:A}),Me=()=>{if(!Ke()&&!b){V.onReceive(null);return}V.onReceive(w=>{let[ce,Ee]=G(w.metadata);if(!b){let te=Ke();return te?te(ie(w,Ee)):!0}if(!n.authorizePeerAction)return!1;let z=n.authorizePeerAction(w.peerId,y,ce),J=te=>{if(!te)return!1;let oe=Ke();return oe?oe(ie(w,Ee)):!0};return typeof z=="boolean"?J(z):z.then(J,()=>!1)})},[_e,Ke,xe]=Ml("onReceive",()=>Me());Me(),V.onProgress((w,ce,Ee)=>{if(L()){let[,z]=G(Ee);O(w,qr({peerId:ce,userId:t(ce)},z))}});let Be=async w=>{if(!b)return w;if(!n.getLocalActionCert)throw Ne(`${Vi} for action "${R}": requires [${y.join(", ")}]`);let ce=await n.getLocalActionCert(y,R);return Bw(ce,w)};if(A==="message"){let w=(te,oe,Oe)=>{if(b&&(!n.authorizePeerAction||n.authorizePeerAction(oe,y)!==!0))return;let[,Pe]=zd(Oe);Ee(te,Y(oe,Pe))},[ce,Ee,z]=Yn("action handler",te=>V.onMessage(te?w:null)),J=zi({send:async(te,oe={})=>{ha(oe.signal);let Oe=b?await Be(oe.metadata):oe.metadata;await V.send(te,n.resolveSendTarget?n.resolveSendTarget(oe.target,!1):oe.target,Oe,h(oe.onProgress,oe.metadata),oe.signal)},onMessage:(te,oe)=>ce(te,oe),onReceive:(te,oe)=>_e(te,oe),onReceiveProgress:(te,oe)=>N(te,oe)},["onMessage","onReceive","onReceiveProgress"]);return r[R]={kind:A,requiredRoles:y,action:J,internal:P,clear:()=>{z(),xe(),X()}},J}V.onReject((w,ce,Ee)=>{let z=kd(ce);z&&_.send(null,w,{r:z[0],e:Ee}).catch(Qe)});let de=(w,ce,Ee)=>{let z=kd(Ee);if(!z)return;let J=z[0],te=l.get(ce);if((te?.size??0)>=Fw){_.send(null,ce,{r:J,e:"too many concurrent requests"}).catch(Qe);return}let oe=new AbortController;te||(te=new Set,l.set(ce,te)),te.add(oe),(async()=>{if(b&&(!n.authorizePeerAction||await n.authorizePeerAction(ce,y)!==!0))throw Ne(`${Vi} for request`);let Pe=Le();if(!Pe)throw Ne("no active request handler");let[,Ze]=zd(z[1]),U=await Pe(w,{...Y(ce,Ze),signal:oe.signal});if(U===void 0)throw Ne("request handler returned undefined");return U})().then(Pe=>oe.signal.aborted?void 0:_.send(Pe,ce,{r:J},void 0,oe.signal),Pe=>oe.signal.aborted?void 0:_.send(null,ce,{r:J,e:vn(Pe,iu).slice(0,512)},void 0,oe.signal)).catch(Qe).finally(()=>{let Pe=l.get(ce);Pe?.delete(oe),Pe&&!Pe.size&&l.delete(ce),oe.abort()})},[ve,Le,ke]=Ml("onRequest",w=>V.onMessage(w?de:null)),$=async(w,ce,Ee,z)=>{let{metadata:J,onProgress:te,signal:oe,timeoutMs:Oe}=z;if(ha(oe),!s(ce))throw _n("disconnected",Qo(Ee));let Pe=crypto.randomUUID(),Ze=new AbortController,{promise:U,resolve:T,reject:j}=Promise.withResolvers();U.catch(Qe);let H={requestId:Pe,peerId:ce,state:{phase:"preparing",controller:Ze},getReceive:Ke,emitReceiveProgress:O,resolve:ne=>{g(H)&&T(ne)},reject:ne=>{g(H)&&j(ne)}};if(a.set(Pe,H),oe){let ne=()=>{H.reject(_n("aborted",Zo))};oe.aborted?ne():oe.addEventListener("abort",ne,{once:!0,signal:Ze.signal})}if(x(H))return await U;let se=J;if(b){try{se=await Be(J)}catch(ne){return H.reject(Ln(ne,iu)),await U}if(x(H))return await U;if(!s(ce))return H.reject(_n("disconnected",Qo(Ee))),await U}if(!m(H,Oe))return await U;try{let ne=oe?AbortSignal.any([Ze.signal,oe]):Ze.signal;return V.send(w,ce,se===void 0?{r:Pe}:{r:Pe,m:se},h(te,J),ne).catch(D=>{H.reject(Ln(D,iu))}),await U}finally{H.reject(_n("aborted",Zo))}},ye=zi({request:(w,ce)=>{let{target:Ee,...z}=ce;return $(w,k(Ee),Ee,z)},requestMany:async(w,ce)=>{let{targets:Ee,onResult:z,...J}=ce;return ha(J.signal),qt(Ee.map(async te=>{let oe=k(te),Oe={peerId:oe,userId:t(oe)||te},Pe;try{Pe={...Oe,status:"fulfilled",value:await $(w,oe,te,J)}}catch(Ze){let U=Ln(Ze,iu);if(U.kind==="aborted"||!U.kind)throw U;Pe=U.kind==="timeout"||U.kind==="disconnected"?{...Oe,status:U.kind}:{...Oe,status:"rejected",error:U}}return z?.(Pe),Pe}))},onRequest:(w,ce)=>ve(w,ce),onReceive:(w,ce)=>_e(w,ce),onReceiveProgress:(w,ce)=>N(w,ce)},["onRequest","onReceive","onReceiveProgress"]);return r[R]={kind:A,requiredRoles:y,action:ye,internal:P,clear:()=>{ke(),xe(),X()}},ye};return{makeAction:((R,I)=>v(R,I,!1)),makeInternalAction:p,makeInternalRequestAction:R=>{let I=R.startsWith("@_")?R:`@_${R}`;return v(I,{kind:"request"},!0)},handleData:u,clearPeer:f,clearListeners:()=>{Vm(r).forEach(R=>{R.internal||R.clear()})}}};var Gs=Ne("peer identity verification failed"),su=Ne("peer disconnected during handshake"),ay=1e4,zw=16,ou=`__${qn}_id`,Vw=gn("id-hs",2),cy=n=>{if(!n||typeof n!="string")return[];let e=n.matchAll(/^a=fingerprint:([^\r\n]+)$/gm),t=new Set;for(let i of e){let s=i[1]?.trim().toLowerCase();s&&t.add(s)}return[...t].sort()},Hw=async(n,e,t,i,s=[])=>{if(!n||typeof n!="object")throw Gs;let r=n;if(r[ou]!==e||typeof r.n!="string"||r.n.length<16||!Array.isArray(r.dtls)||!yn(r.uid)||typeof r.pk!="string"||typeof r.uk!="string"||e===2&&(typeof r.ps!="string"||typeof r.us!="string"))throw Gs;let o=r.dtls.filter(d=>typeof d=="string");if(i.length>0&&i.join(",")!==o.join(",")||s.length>0&&o.length===0)throw Ne("DTLS fingerprint mismatch");let a=oa(r.pk),l=oa(r.uk);if(!a||!l)throw Gs;let[c,u]=await qt([mg(t,a),dd(r.uid,l)]);if(!c||!u)throw Gs;return[r.n,o,r.uid,a,l,typeof r.ps=="string"?r.ps:void 0,typeof r.us=="string"?r.us:void 0]},ly=async(n,e,t,i,s)=>{let[r,o]=await qt([Gr(oi(e),n,i),Gr(oi(t),n,s)]);if(!r||!o)throw Gs},hy=n=>{let{endpointIdentityP:e,appId:t,roomId:i,getUserIdentity:s,onVerified:r}=n,o=async(c,u)=>{let d=await e,[h,p]=await qt([d.sign(c),u.sign(c)]);return{ps:An(h),us:An(new Uint8Array(p))}},a=(c,u,d,h,p,g,x,m,f)=>Ht(Pt([Vw,t,c,u,d,h,p,g,x,m,f]));return{run:async(c,u,d,h,p)=>{let[g,x,m]=await qt([i,s(),e]),f=m.peerId,M=p??n.getPeerHandle?.(c),_=cy(M?.connection?.localDescription?.sdp),v=cy(M?.connection?.remoteDescription?.sdp);if(M?.connection&&(!_.length||!v.length))throw Ne("DTLS fingerprint missing");let R=(ie,Me,_e)=>u({[ou]:ie,n:Me,dtls:_,uid:x.userId,pk:Vr(m.signPubJwk),uk:Vr(x.signPubJwk),..._e}),I=(ie,Me)=>Hw(ie,Me,c,v,_),P=ie=>v.length>0?v:ie,A=(ie,Me,_e)=>({userId:ie,peerPubKey:Me,userPubKey:_e});if(h){let ie=crypto.randomUUID();await R(1,ie);let{data:Me}=await d(),[_e,Ke,xe,Be,de,ve,Le]=await I(Me,2),ke=a(g,f,c,ie,_e,_,P(Ke),x.userId,xe);await ly(ke,ve,Le,Be,de);let $=await o(ke,x),Se=()=>u({[ou]:3,...$}),ye=A(xe,Be,de);try{r?.(c,ye,M)}catch(w){throw w===Hn&&await Se(),w}return await Se(),ye}let{data:y}=await d(),[b,F,V,N,O]=await I(y,1),X=crypto.randomUUID(),L=a(g,c,f,b,X,P(F),_,V,x.userId);await R(2,X,await o(L,x));let{data:G}=await d();if(!G||typeof G!="object")throw Gs;let k=G;if(k[ou]!==3||typeof k.ps!="string"||typeof k.us!="string")throw Gs;await ly(L,k.ps,k.us,N,O);let Y=A(V,N,O);return r?.(c,Y,M),Y}}},uy=(n,e)=>{n.messages.length=0;for(let[,t]of n.waiters.splice(0))t(e)},ru=n=>{"timer"in n&&Et(n.timer)},dy=n=>{let{selfIdP:e,onPeerHandshake:t,onHandshakeError:i,deferResponderReady:s,sendHandshakeData:r,sendHandshakeReady:o,onLocalHandshakePassed:a,acquireAdmissionSlot:l,beforeSendHandshakeReady:c,onActivate:u,onFailure:d}=n,h=new Map,p=(M,_)=>{let v=h.get(M);if(!(!v||v.phase==="active"||_&&v.peer!==_))return v},g=(M,_)=>{ru(_),h.set(M,{phase:"active",peer:_.peer}),u(M,_.peer)},x=(M,_,v)=>{let R=h.get(M);!R||R.peer!==_||(ru(R),i?.(M,v),d(M,_,v))},m=(M,_,v,R)=>{if(!l(M,_))return;let I=p(M,_);if(!I)return;let P=R||I.phase==="awaiting-remote-ready"||"remoteReady"in I&&I.remoteReady;h.set(M,{phase:"preparing-ready",peer:_,timer:v,remoteReady:P});let A=b=>{let F=h.get(M);if(!F||F.phase!=="preparing-ready"||F.peer!==_)return;let V=F.remoteReady;V?(ru(F),h.set(M,{phase:"active",peer:_})):h.set(M,{phase:"awaiting-peer-ready",peer:_,timer:F.timer}),o(b||"",M).catch(N=>x(M,_,Ne(`handshake ready send failed: ${vn(N,"send failed")}`))),V&&u(M,_)},y;try{y=c(M,_)}catch{y=void 0}if(y){y.then(A,()=>A());return}A()},f=(M,_)=>{let v=h.get(M);v&&(ru(v),"queue"in v&&uy(v.queue,_),h.delete(M))};return{addPeer:(M,_)=>{h.has(M)&&f(M,su),h.set(M,{phase:"added",peer:_,queue:{messages:[],waiters:[]},remoteReady:!1})},clearPeer:f,canReceiveFromPeer:(M,_)=>{let v=h.get(M);return!!(v&&(v.phase==="active"||_))},start:(M,_)=>{let v=h.get(M);if(!v||v.phase!=="added"||v.peer!==_)return;let R=setTimeout(()=>x(M,_,Ne(`handshake timed out after ${ay}ms`)),ay);Ut(R),h.set(M,{phase:"running-steps",peer:_,timer:R,role:"resolving",queue:v.queue,remoteReady:v.remoteReady});let I=async(A,y)=>{if(h.get(M)?.peer!==_)throw su;await r(A,M,y)},P=()=>new Promise((A,y)=>{let b=h.get(M);if(!b||b.peer!==_||b.phase!=="running-steps"){y(su);return}let F=b.queue.messages.shift();if(F){A(F);return}b.queue.waiters.push([A,y])});e.then(A=>{let y=A<M,b=h.get(M);return b?.phase==="running-steps"&&b.peer===_&&h.set(M,{...b,role:y?"initiator":"responder"}),t(M,I,P,y,_)}).then(()=>{let A=h.get(M);if(!A||A.phase!=="running-steps"||A.peer!==_||(uy(A.queue,su),!a(M,_)))return;let y=h.get(M);if(!(!y||y.phase!=="running-steps"||y.peer!==_)){if(s&&y.role==="responder"&&!y.remoteReady){h.set(M,{phase:"awaiting-remote-ready",peer:_,timer:y.timer});return}m(M,_,y.timer,y.remoteReady)}}).catch(A=>x(M,_,Ln(A,"handshake failed")))},receiveData:(M,_,v)=>{let R=h.get(_);if(!R||!("queue"in R))return;let I=v===void 0?{data:M}:{data:M,metadata:v},P=R.queue.waiters.shift();if(P){P[0](I);return}if(R.queue.messages.length>=zw){x(_,R.peer,Ne("too many pending handshake messages"));return}R.queue.messages.push(I)},receiveReady:M=>{let _=h.get(M);if(!(!_||_.phase==="active"))switch(_.phase){case"added":case"running-steps":case"preparing-ready":h.set(M,{..._,remoteReady:!0});return;case"awaiting-remote-ready":m(M,_.peer,_.timer,!0);return;case"awaiting-peer-ready":g(M,_);return;default:vt(_)}},getPeer:M=>h.get(M)?.peer}};var fy=n=>n?.phase==="waiting"||n?.phase==="active",Gw=n=>{if(!cn(n)||typeof n.k!="string")return null;let e=n.t,t=Object.hasOwn(n,"m");return{key:n.k,streamId:typeof n.s=="string"?n.s:void 0,expectedTrackCount:typeof e=="number"&&Number.isInteger(e)&&e>=0?e:void 0,hasMetadata:t,metadata:t?n.m:void 0}},ps=n=>n?.getTracks?.()??[],py=n=>typeof n.id=="string"?n.id:void 0,Vd=(n,e)=>n!==void 0&&n>0&&e.length<n,ma=(n,e,t,i)=>{typeof n.addEventListener=="function"&&typeof n.removeEventListener=="function"&&(n.addEventListener(e,t),i.push(()=>{n.removeEventListener?.(e,t)}))},my=()=>{let n=new WeakMap;return e=>{let t=n.get(e);return t||(t=crypto.randomUUID(),n.set(e,t)),t}},Ww=()=>{let n=new Map,e=new Map,t=new WeakMap;return{getStreamKey:my(),rememberRemoteStream:(i,s,r)=>{let o=t.get(s);o!==void 0&&n.get(o)===s&&n.delete(o),t.set(s,i),n.set(i,s),r&&e.set(r,s)},getRemoteStream:(i,s)=>n.get(i)??(s?e.get(s):void 0),hasRemoteMedia:()=>n.size>0,clearRemote:()=>{n.clear(),e.clear()}}},Xw=(n,e)=>{for(let[t,i]of n.streams)if(i.phase==="waiting"&&(!e||t.id===e))return t},qw=n=>{let e=0;for(let t of n.streams.values())t.phase==="waiting"&&e++;return e},gy=({iterate:n,isActive:e,preparePeer:t,getPeerUserId:i,onPeerError:s,onPeerMediaPinChange:r})=>{let o=new Map,a=new Map,[l,c,u]=Yn("peer stream handler"),d=my(),h=new WeakMap,p=new WeakMap,g=new WeakMap,x=0,m=L=>{let G=o.get(L);return G||(G={identityCache:Ww(),metaQueue:[],streams:new Map},o.set(L,G)),G},f=L=>{let G=a.get(L);return G||(G={streams:new Map},a.set(L,G)),G},M=L=>{let G=o.get(L);if(!G)return!1;for(let k of G.streams.values())if(k.phase==="active")return!0;return!1},_=L=>!!a.get(L)?.streams.size,v=L=>{r?.(L,M(L)||_(L))},R=async(L,G)=>{let k=G??(t?await t(L):void 0);if(!k)throw Ur;return k},I=L=>{let G=L,k=new Set;for(;!k.has(G);){let Y=g.get(G);if(!Y)break;k.add(G),G=Y}return G},P=L=>{let G=ps(L),k=p.get(L);if(k)for(let Y of G)k.has(Y)||g.delete(Y);return p.set(L,new Set(G)),G.map(I)},A=(L,G)=>{if("active"in L&&L.active===!1)return!1;let k=L.getTracks?.();return k?G&&k.length===0?!1:k.length===0||!k.every(Y=>Y?.readyState==="ended"):!0},y=(L,G,k,Y)=>{G.streams.get(k)===Y&&(Y.cleanup(),G.streams.set(k,{phase:"inactive",key:Y.key}),v(L))},b=L=>{for(let[G,k]of Array.from(L.streams.entries()))switch(k.phase){case"waiting":k.cleanup(),L.streams.delete(G);break;case"active":k.cleanup(),L.streams.set(G,{phase:"inactive",key:k.key});break;case"inactive":break;default:vt(k)}},F=(L,G,k)=>{let Y=i?i(L):L;return G&&k!==void 0?{peerId:L,userId:Y,metadata:k}:{peerId:L,userId:Y}},V=(L,G)=>{if(!L.metaQueue.length)return null;let k=py(G),Y=k?L.metaQueue.findIndex(Me=>!Me.streamId||Me.streamId===k):0;if(Y<0)return null;let ie=L.metaQueue[Y];return Vd(ie.expectedTrackCount,ps(G))?null:(L.metaQueue.splice(Y,1),ie)},N=(L,G)=>{if(!e(L))return!1;let k=o.get(L);if(!k)return!1;let Y=V(k,G);return Y?(X(L,k,Y.key,G,Y.hasMetadata,Y.metadata),!0):!1},O=(L,G,k)=>{let Y=G.streams.get(k);if(fy(Y)||qw(G)>=64)return;let ie=[];ma(k,"addtrack",()=>{N(L,k)},ie),G.streams.set(k,{phase:"waiting",cleanup:()=>{for(;ie.length>0;)ie.pop()()}})},X=(L,G,k,Y,ie,Me)=>{if(!e(L))return;G.identityCache.rememberRemoteStream(k,Y,py(Y));let _e=G.streams.get(Y);fy(_e)&&_e.cleanup();let Ke=ps(Y),xe=!!(_e?.phase==="active"&&_e.hadTracks||Ke.length>0);if(!A(Y,xe)){G.streams.set(Y,{phase:"inactive",key:k}),_e?.phase==="active"&&v(L);return}let Be=ie&&Me!==void 0?`m:${Pt(Me)}`:"",de=_e?.phase==="active"?_e.emittedSig:void 0,ve=[],Le=new Set,$={phase:"active",key:k,hasMetadata:ie,metadata:Me,emittedSig:Be,hadTracks:xe,cleanup:()=>{for(;ve.length>0;)ve.pop()()}},Se=()=>{A(Y,xe)||y(L,G,Y,$)},ye=ce=>{!ce||Le.has(ce)||(Le.add(ce),xe||(xe=!0,G.streams.get(Y)===$&&($={...$,hadTracks:!0},G.streams.set(Y,$))),ma(ce,"ended",Se,ve))},w=()=>{if(G.streams.get(Y)===$){for(let ce of ps(Y))ye(ce);N(L,Y)||Se()}};ma(Y,"removetrack",Se,ve),ma(Y,"inactive",Se,ve),ma(Y,"addtrack",w,ve);for(let ce of Ke)ye(ce);$={...$,hadTracks:xe},G.streams.set(Y,$),v(L),de!==Be&&c(Y,F(L,ie,Me))};return{addStream:async(L,G,k)=>{let Y=d(L),ie=Object.hasOwn(G,"metadata")?(h.set(L,G.metadata),G.metadata):h.get(L),Me=P(L);await qt(n(G.target,async(_e,Ke)=>{let xe=++x,Be=f(_e),de=Be.streams.get(L);Be.streams.set(L,de?.phase==="synced"?{phase:"synced",syncGen:xe,appliedTracks:de.appliedTracks}:{phase:"syncing-initial",syncGen:xe}),v(_e);let ve=()=>{let ye=a.get(_e),w=ye?.streams.get(L);w?.syncGen===xe&&w.phase==="syncing-initial"&&(ye.streams.delete(L),ye.streams.size||a.delete(_e),v(_e))},Le;try{Le=await R(_e,Ke)}catch(ye){throw ve(),ye}if(a.get(_e)?.streams.get(L)?.syncGen!==xe)return;try{await k({k:Y,s:L.id,...Me.length>0?{t:Me.length}:{},...ie===void 0?{}:{m:ie}},{target:_e})}catch(ye){throw ve(),ye}let ke=a.get(_e)?.streams.get(L);if(!ke||ke.syncGen!==xe)return;let $=ps(L),Se=$.map(I);switch(ke.phase){case"syncing-initial":a.get(_e)?.streams.set(L,{phase:"synced",syncGen:xe,appliedTracks:new Set(Se)}),Se.length!==$.length||Se.some((ye,w)=>ye!==$[w])?Se.forEach(ye=>Le.addTrack(ye,L)):Le.addStream(L);return;case"synced":{let ye=new Set(Se);for(let w of ke.appliedTracks.difference(ye))Le.removeTrack(w,L),ke.appliedTracks.delete(w);for(let w of ye.difference(ke.appliedTracks))Le.addTrack(w,L),ke.appliedTracks.add(w);return}default:vt(ke)}}))},removeStream:(L,G)=>{G||(h.delete(L),p.delete(L)),n(G,(k,Y)=>{let ie=a.get(k),Me=ie?.streams.get(L);if(ie&&(ie.streams.delete(L),ie.streams.size||a.delete(k)),v(k),!(!Y||Me?.phase==="syncing-initial")&&(Y.removeStream(L),Me?.phase==="synced"))for(let _e of Me.appliedTracks.difference(new Set(ps(L))))Y.removeTrack(_e,L)})},replaceTrack:async(L,G,k)=>{g.set(L,G),g.delete(G),await qt(n(k,async(Y,ie)=>{let Me=a.get(Y),_e=!1;if(Me)for(let[Ke,xe]of Me.streams.entries())xe.phase==="synced"&&xe.appliedTracks.has(L)?(xe.appliedTracks.delete(L),xe.appliedTracks.add(G),_e=!0):xe.phase==="syncing-initial"&&ps(Ke).some(Be=>Be===L||I(Be)===G)&&(_e=!0);!_e&&!ie||await(await R(Y,ie)).replaceTrack(L,G)}))},receiveStreamMeta:(L,G)=>{if(!e(G))return;let k=Gw(L);if(!k)return;let Y=m(G),ie=Xw(Y,k.streamId),Me=ie??Y.identityCache.getRemoteStream(k.key,k.streamId),_e=ps(Me);if(Me&&(ie!==void 0||_e.length>0)&&!Vd(k.expectedTrackCount,_e)){let xe=Y.metaQueue.findIndex(Be=>Be.key===k.key);xe>=0&&Y.metaQueue.splice(xe,1),X(G,Y,k.key,Me,k.hasMetadata,k.metadata);return}Me&&Vd(k.expectedTrackCount,_e)&&O(G,Y,Me);let Ke=Y.metaQueue.findIndex(xe=>xe.key===k.key);if(Ke>=0){Y.metaQueue[Ke]=k;return}if(Y.metaQueue.length>=64){Vn("too many pending stream metadata messages"),s(G,Ne("too many pending media metadata messages"));return}Y.metaQueue.push(k)},receiveRemoteStream:(L,G)=>{if(!e(L))return;let k=m(L),Y=V(k,G);if(Y){X(L,k,Y.key,G,Y.hasMetadata,Y.metadata);return}O(L,k,G)},clearPeer:L=>{let G=o.get(L);G&&(b(G),o.delete(L)),a.delete(L),r?.(L,!1)},clearListeners:()=>{u();for(let[L,G]of o)b(G),v(L)},onPeerStream:(L,G)=>l(L,G,()=>{let k=[];for(let[Y,ie]of o){if(!e(Y)){b(ie),v(Y);continue}for(let[Me,_e]of Array.from(ie.streams.entries()))if(_e.phase==="active"){if(!A(Me,_e.hadTracks)){y(Y,ie,Me,_e);continue}k.push([Me,F(Y,_e.hasMetadata,_e.metadata)])}}return k})}};var Yw=16384,uu=65536;var Hd=65536,yy=40,$w=60,Kw=120,ga=1024,Jw=16,Zw=184320,jw=61440,Qw=400,vy=5e3,eT=8,Ws=32,tT=new Set(["v","k","appId","roomId","ns","hlc","peerId","userId","pub","val","del","cert","sig"]),Sy=(n,e)=>wg("state",[n.v,n.k,n.appId,n.roomId,n.ns,n.hlc,n.peerId,n.userId,n.pub,n.del===!0?null:e??Ag(n.val),n.del===!0?1:0,n.cert?.sig??""]),_y=(n,e=Number.POSITIVE_INFINITY)=>{if(!cn(n)||Cl(n).some(i=>!tT.has(i))||n.v!==1||n.k!=="s"&&n.k!=="u"||!yn(n.appId)||!yn(n.roomId)||!yn(n.ns)||n.ns.length>256||!vd(n.hlc)||!tu(n.peerId)||!Gl(n.userId)||typeof n.pub!="string"||!oa(n.pub)||!Qh(n.sig)||n.cert!==void 0&&!Ll(n.cert))return null;if(n.del!==void 0)return n.del===!0&&n.k==="u"&&n.val===void 0?{rec:n,bytes:Ws,canonVal:void 0}:null;if(!("val"in n)||n.val===void 0)return null;let t=Vs(n.val,e);return Array.isArray(t)?{rec:n,bytes:t[1],canonVal:t[0]}:null},nT=async(n,e,t,i)=>{let s=typeof t.hlc=="number"?[t.hlc,0]:t.hlc??[Date.now(),0],r={v:1,appId:t.appId,roomId:t.roomId,ns:t.ns,hlc:s,peerId:t.peerId,userId:t.userId,pub:Vr(e),...t.cert?{cert:t.cert}:{}},o=t.del===!0?{...r,k:"u",del:!0}:{...r,k:t.kind??"s",val:t.val},a=await Tg(n,Sy(o,i));return{...o,sig:a}},au=(n,e)=>ca(n.hlc,e.hlc)||ci(n.userId,e.userId)||ci(n.peerId,e.peerId)||ci(n.sig,e.sig),iT=(n,e)=>ca(n,e)>=0?n:e,cu=(n,e)=>({v:n.v,k:n.k,ns:n.ns,hlc:n.hlc,peerId:n.peerId,userId:n.userId,...e?{pub:n.pub}:{},...n.del===!0?{del:!0}:{val:n.val},...n.cert!==void 0?{cert:n.cert}:{},sig:n.sig}),Gd=(n,e,t,i)=>{if(!cn(n)||"appId"in n||"roomId"in n)return null;let s=n.userId,r=n.pub===void 0&&yn(s)?i?.[s]:n.pub;return{...n,appId:e,roomId:t,pub:r}},xy=(n,e,t,i,s,r,o,a)=>{if(!yn(n)||n.length>256)throw Ne(`${o} requires a non-empty namespace string`);let l=Vs(e===void 0?null:e);if(!Array.isArray(l))throw Ne(`state "${n}" initialValue must be valid JSON`);let c=En(l[0]);if(t!==void 0&&(!ai(t)||t>uu))throw Ne(`state "${n}" maxBytes must be a positive integer <= ${uu}`);if(i!==void 0&&!s)throw jo(a);let u=null;if(s)if(i===void 0)u=r?["admin"]:null;else{let d=[i].flat();if(!d.includes("*")){let h=d.filter(Boolean);if(!h.length)throw Ne(`${a} roles must not be empty; use "*" for open`);u=h}}return[c,t??Yw,u]},Xi=(n,e)=>{let t=n.entries.get(e);return t&&!t.rec.del?t:void 0},by=n=>Ht(Pt(n)).byteLength+120,Wd=n=>n.sig.slice(0,8),lu=n=>Ne(`state "${n}" exceeds user quota`),My=({appId:n,getRoomId:e,getSelfId:t,getLocalUserId:i,ensureReady:s,hasRolesPlugin:r,getRolesProvider:o,getScaleProvider:a,isPeerActive:l,isPeerPendingHandshake:c,isDirectPeer:u,getDirectPeerIds:d,isUserOnline:h,getKnownPeerUserId:p,isPeerBanned:g,getPeerRoles:x,makeInternalAction:m,onInvalidRecord:f})=>{let M=new Map,_=Cg($w,Kw,512),[v]=na(512,96),[R]=na(512,96),I=new Map,P=new Map,A=Qt(128),y=new Map,b=new Set,F=new Map,V=Rg(),N=!1,O=()=>N,X=S=>l(S)||!!c?.(S),L=S=>y.get(S)??0,G=S=>{if(!S)return;let le=L(S)+1;if(!y.has(S)&&y.size>=4096){for(let re of y.keys())if(!b.has(re)&&!h(re)){y.delete(re);break}}y.set(S,le)},k=(S,le)=>{O()||!S||(le?b.has(S)||(b.add(S),G(S)):b.delete(S)&&G(S))},Y=(S,le)=>{S.optimistic=le,S.snapshot=null},ie=S=>{S.optimistic!==null&&(S.optimistic=null,S.snapshot=null)},Me=(S,le)=>{let{promise:re,resolve:we,reject:Ae}=Promise.withResolvers();return S.ops.push({...le,promise:re,resolve:we,reject:Ae}),ue(S),re},_e=()=>!!a?.(),Ke=(S,le)=>{let re=F.get(S);re&&(F.delete(S),re.resolve(le))},xe=S=>{if(!c?.(S))return l(S)?null:!1;let le=F.get(S);if(!le){let{promise:re,resolve:we}=Promise.withResolvers();le={promise:re,resolve:we,count:0},F.set(S,le)}return le.count>=8?!1:(le.count++,le.promise)},Be=async(S,le)=>{if(le&&!await le)return null;let re;try{({roomId:re}=await s())}catch{return null}return O()||!l(S)||g(S)?null:re},de=(S,le,re)=>{let we=0,Ae=re;for(let ze of M.values()){if(ze.kind!=="u"||ze===le)continue;if(ze.optimistic&&S===i()){we++,Ae+=ze.optimistic.bytes;continue}let Ge=S?ze.entries.get(S):void 0;Ge&&(we++,Ae+=Ge.bytes)}return we<32&&Ae<=Hd},ve=(S,le,re,we,Ae)=>({prev:S,peerId:le,userId:re,roles:[...we],timestamp:Ae}),Le=(S,le,re)=>ve(le,S.peerId,S.userId,re,S.hlc[0]),ke=(S,le,re,we,Ae=S.hlc[0],ze=h(S.userId))=>{let Ge=i();return{...ve(le,S.peerId,S.userId,re,Ae),self:!!(Ge&&S.userId===Ge),online:ze,removed:we}},$=(S,le)=>{if(g(S.userId))return!1;if(!le)return!0;let re=o();if(!re)return!1;let we=re.getPeerRoles(S.userId);return S.cert?le.some(Ae=>S.cert.roles.includes(Ae)&&we.includes(Ae)):le.some(Ae=>we.includes(Ae))},Se=(S,le,re,we,Ae)=>{S.entries.delete(le),S.snapshot=null,S.kind==="s"?S.emit(S.initialValue,ve(re.value,t(),re.rec.userId,Ae,we)):re.rec.del||S.emit(void 0,ke(re.rec,re.value,Ae,!0,we,!1))},ye=m?m("state",{receiveWhilePending:!0,maxPayloadBytes:262144}):null,w=(S,le)=>{ye&&ye.send(S,le===void 0?void 0:{target:le}).catch(Qe)},ce=S=>{w({t:"rec",r:cu(S,!0)})},Ee=async({rec:S,bytes:le,canonVal:re},we,Ae)=>{let ze=e();if(S.appId!==n||S.roomId!==ze||S.cert&&S.cert.subUserId!==S.userId)return"invalid";let Ge=await Hr(S.pub);if(!Ge||Ge.userId!==S.userId||!await Eg(S.pub,Sy(S,re),S.sig))return"invalid";let $e=Date.now(),qe=M.get(`${S.k}:${S.ns}`)?.entries.get(S.k==="s"?"":S.userId)?.rec.hlc[0]??0,Ye=Math.min($e+yd,Math.max($e+aa,S.cert?S.cert.iat+aa:0,qe));if(S.hlc[0]>Ye||S.cert&&S.hlc[0]<S.cert.iat||g(S.userId))return"drop";let Xe=o();if(Xe){let it=await Xe.verifyStateRecordRoles(S,we,Ae);return it.valid?(V.observe(S.hlc[0]),{rec:S,roles:it.roles,bytes:le}):"drop"}return we&&we.length>0?"drop":(V.observe(S.hlc[0]),{rec:S,roles:[],bytes:le})},z=(S,le,re,we)=>{if(we>S.maxBytes)return;let Ae=Date.now(),ze=A.get(le.userId);if(!ze)ze=new Map,A.set(le.userId,ze);else if(!ze.has(S.namespace)&&ze.size>=32)return;let Ge=ze.get(S.namespace);if(Ge&&Ae-Ge.seenAt<vy&&au(le,Ge.rec)<=0)return;let $e=we;for(let[qe,Ye]of ze)qe!==S.namespace&&($e+=Ye.bytes);$e>Hd||ze.set(S.namespace,{slot:S,rec:le,roles:[...re],bytes:we,seenAt:Ae})},J=(S,le,re,we,Ae=!1,ze=!1,Ge=!1)=>{if(O())return null;let $e=S.kind==="s"?"":le.userId;if(S.kind==="u"&&!h($e))return ze&&z(S,le,re,we),null;let qe=S.entries.get($e);if(qe&&au(le,qe.rec)<=0)return null;let Ye=qe&&!qe.rec.del?qe:void 0,Xe=Ye?Ye.value:S.initialValue,it=S.kind==="s"||i()!==""&&le.userId===i(),Ve=!Ae&&it&&S.optimistic!==null&&(S.ops.length>0||S.flushState.phase==="stepping"&&ca(le.hlc,S.flushState.signingHlc??[S.optimistic.timestamp,0])<=0)&&le.hlc[0]<=Date.now()+1e4;if(le.del){if(S.kind!=="u"||!de($e,S,we))return null;let C={rec:le,value:S.initialValue,prev:Xe,roles:[...re],bytes:we};return S.entries.set($e,C),Ve?(S.optimistic.prev=S.initialValue,C):(!Ae&&it&&ie(S),S.snapshot=null,!Ge&&Ye&&S.emit(void 0,ke(le,Xe,re,!0)),C)}if(we>S.maxBytes||S.kind==="u"&&!de($e,S,we))return null;let xt=le.val,yt={rec:le,value:xt,prev:Xe,roles:[...re],bytes:we};if(S.kind==="s"){let C=!Ae&&S.optimistic!==null&&!Ve?S.optimistic.value:Xe,K=Le(le,Xe,re);if(!Ae&&S.validate){let fe=!1;try{fe=S.validate(xt,K)}catch{fe=!1}if(!fe)return null}return S.entries.set($e,yt),Ve?(S.optimistic.prev=xt,yt):(Ae||ie(S),S.snapshot=null,Ge||S.emit(xt,C===Xe?K:Le(le,C,re)),yt)}let gt=!Ae&&it&&S.optimistic!==null&&!Ve?S.optimistic.value:Xe,_t=ke(le,Xe,re,!1);if(!Ae&&S.validate){let C=!1;try{C=S.validate(xt,_t)}catch{C=!1}if(!C)return null}return S.entries.set($e,yt),Ve?(S.optimistic.prev=xt,yt):(!Ae&&it&&ie(S),S.snapshot=null,Ge||S.emit(xt,gt===Xe?_t:ke(le,gt,re,!1)),yt)},te=S=>({startedOnline:h(S),startEpoch:L(S)}),oe=async(S,le,re=!1,we)=>{if(O())return null;let Ae=_y(S,uu);if(!Ae)return f?.(le),null;if(g(Ae.rec.userId))return null;let ze=M.get(`${Ae.rec.k}:${Ae.rec.ns}`);if(!ze||!Ae.rec.del&&Ae.bytes>ze.maxBytes)return null;let Ge=ze.kind==="s"?"":Ae.rec.userId,{startedOnline:$e,startEpoch:qe}=ze.kind==="u"?we??te(Ge):{startedOnline:!0,startEpoch:0};if(ze.kind==="s"||$e){let Xe=ze.entries.get(Ge);if(Xe&&au(Ae.rec,Xe.rec)<=0||!de(Ge,ze,Ae.bytes)&&ze.kind==="u")return null}let Ye=await Ee(Ae,ze.requiredRoles,le);if(O())return null;if(Ye==="invalid")return f?.(le),null;if(Ye==="drop"||g(Ye.rec.userId))return null;if(ze.kind==="u"){let Xe=L(Ge);if($e){if(Xe!==qe)return null}else{let it=h(Ge)&&Xe===qe+1;if(Xe!==qe&&!it)return null}}return J(ze,Ye.rec,Ye.roles,Ye.bytes,!1,re&&!$e&&L(Ge)===qe)},Oe=()=>{let S=[];for(let le of M.values())for(let[re,we]of le.entries)le.kind==="u"&&!h(re)||$(we.rec,le.requiredRoles)&&S.push([le.kind==="s"?`s:${le.namespace}`:`u:${le.namespace}\0${re}`,we]);return S.sort((le,re)=>ci(le[0],re[0])),S},Pe=S=>{let le={},re=0;for(let[we,Ae]of Oe())if(!(S!==void 0&&ci(we,S)<=0)){if(re>=ga)break;le[we]=[Ae.rec.hlc,Wd(Ae.rec)],re++}return le},Ze=(S,le,re,we=!1)=>{if(!ye||O()||!l(S))return;let Ae=(Ye,Xe,it)=>w({t:"sync",p:Ye,r:Xe,...it&&re?{n:re}:{},...we?{f:1}:{}},S);if(!le.length){we||Ae({},[],!0);return}let ze=[],Ge={},$e=[],qe=0;for(let Ye of le){let Xe=cu(Ye,!1),it=by(Xe);$e.length>0&&qe+it>Zw&&(ze.push([Ge,$e]),Ge={},$e=[],qe=0),Ge[Ye.userId]=Ye.pub,$e.push(Xe),qe+=it}$e.length>0&&ze.push([Ge,$e]),ze.forEach(([Ye,Xe],it)=>{Ae(Ye,Xe,it===ze.length-1)})},U=(S,le)=>{if(!(!ye||!S.length||!_e()))for(let re of d())re!==le&&!g(re)&&Ze(re,S,void 0,!0)},T=S=>u(S)&&!g(S),j=Ym({maxPages:Jw,canSync:()=>!!ye&&M.size>0,getDirectPeers:d,isPeerSendable:T,sendPull:async(S,le)=>{if(!ye||O()||!T(S))return;let re={t:"pull",d:Pe(le),...le!==void 0?{c:le}:{}};await ye.send(re,{target:S})}});if(ye){let S=(le,re)=>{let we=xe(le);we!==!1&&Be(le,we).then(Ae=>Ae!==null?re(Ae):void 0).catch(Qe)};ye.onMessage((le,{peerId:re})=>{if(O()||g(re)||!cn(le))return;let we=le;if(we.t==="rec"){if(!_.consume(re))return;let Ae=cn(we.r)&&yn(we.r.userId)?we.r.userId:void 0,ze=Ae?te(Ae):void 0;S(re,async Ge=>{let $e=Gd(we.r,n,Ge);if(!$e){f?.(re);return}if(u(re)&&$e.peerId===re){let qe=p(re);if(qe&&qe!==$e.userId){f?.(re);return}}await oe($e,re,!0,ze)});return}if(we.t==="pull"){if(v(re)||!cn(we.d))return;if(!ed(we.c)){f?.(re);return}let Ae=Br(we.d);if(Ae.length>ga){f?.(re);return}let ze=new Map;for(let[$e,qe]of Ae){if(!Array.isArray(qe)||qe.length!==2||!vd(qe[0])||typeof qe[1]!="string"||qe[1].length>16){f?.(re);return}ze.set($e,[qe[0],qe[1]])}let Ge=we.c;S(re,()=>{let $e=Oe().filter(([Ve])=>Ge===void 0||ci(Ve,Ge)>0),qe=$e.slice(0,ga),Ye=$e.length>ga?qe[qe.length-1][0]:void 0,Xe=(Ve,xt,yt,gt)=>{let _t=ca(Ve,yt);return _t>0||_t===0&&xt!==gt},it=[];for(let[Ve,xt]of qe){let yt=xt.rec,gt=ze.get(Ve);(!gt||Xe(yt.hlc,Wd(yt),gt[0],gt[1]))&&it.push(yt)}if(Ze(re,it,Ye),Ge===void 0&&!j.isPullInFlight(re))for(let[Ve,xt]of ze){let yt,gt="";if(Ve.startsWith("s:")){let K=M.get(Ve);K?.kind==="s"&&(yt=K)}else if(Ve.startsWith("u:")){let K=Ve.indexOf("\0");if(K>2){let fe=Ve.slice(K+1),me=M.get(Ve.slice(0,K));me?.kind==="u"&&h(fe)&&(yt=me,gt=fe)}}if(!yt)continue;let _t=yt.entries.get(gt),C=_t&&$(_t.rec,yt.requiredRoles)?_t.rec:void 0;if(!C||Xe(xt[0],xt[1],C.hlc,Wd(C))){j.pullPeer(re,!0);break}}});return}if(we.t==="sync"){if(we.f&&!_e()||(we.f?R:v)(re)||!cn(we.p)||!Array.isArray(we.r))return;if(we.r.length>ga||!ed(we.n)){f?.(re);return}we.f||j.onSyncPage(re,we.n);let Ae=we.p,ze=new Map;for(let Ge of we.r)if(cn(Ge)&&Ge.k==="u"&&yn(Ge.userId)){let $e=Ge.userId;ze.has($e)||ze.set($e,te($e))}S(re,async Ge=>{let $e=[];for(let qe of we.r){if(O()||g(re))return;let Ye=Gd(qe,n,Ge,Ae);if(!Ye){f?.(re);return}let Xe=await oe(Ye,re,!0,Ye.k==="u"?ze.get(Ye.userId):void 0);Xe&&$e.push(Xe.rec)}U($e,re)})}})}let H=async(S,le,re)=>{let we=o();if(we){let Ae=await we.getStateWriteCert(S,le);return[Ae.cert,Ae.roles]}if(S&&S.length>0)throw Ne(`${Vi} to update state "${le}": requires [${S.join(", ")}]`);return[null,[...x(re)]]},se=S=>{for(let le of S)le.resolve()},ne=(S,le)=>{for(let re of S)re.reject(le)},D=(S,le)=>{if(!S.optimistic||S.ops.length>0)return;let re=S.optimistic;ie(S);let we=Date.now(),Ae=t(),ze=le?[...x(le)]:[];if(S.kind==="s"){let Ge=S.entries.get("")?.value??S.initialValue;Ge!==re.value&&S.emit(Ge,ve(re.value,Ae,le,ze,we))}else{let Ge=le?Xi(S,le):void 0;Ge?(re.del||Ge.value!==re.value)&&S.emit(Ge.value,{...ve(re.del?S.initialValue:re.value,Ae,le,ze,we),self:!0,online:!0,removed:!1}):re.del||S.emit(void 0,{...ve(re.value,Ae,le,ze,we),self:!0,online:!0,removed:!0})}},W=(S,le,re,we)=>{if(O()){se(le);return}D(S,we),ne(le,re)},Z=(S,le,re)=>re===1&&Array.isArray(Vs(le))?Ne(`state "${S.namespace}" exceeds maxBytes (${S.maxBytes})`):Ne(`state "${S.namespace}" value must contain only finite JSON numbers`),ue=S=>{switch(S.flushState.phase){case"pacing":case"stepping":return S.flushState.flushPromise;case"idle":break;default:return vt(S.flushState)}let{promise:le,resolve:re}=Promise.withResolvers();return(async()=>{try{for(;!O()&&S.ops.length>0;){if(!(S.ops.some(Ge=>!!Ge.urgent)||!Number.isFinite(S.lastBroadcastAt)||O())){let Ge=Math.min(yy,yy-(performance.now()-S.lastBroadcastAt));Ge>0&&await new Promise($e=>{let qe=!1,Ye=()=>{qe||(qe=!0,clearTimeout(Xe),$e())},Xe=setTimeout(Ye,Ge);Ut(Xe),S.flushState={phase:"pacing",flushPromise:le,wake:Ye}})}if(O()||S.ops.length===0)break;let{promise:we,resolve:Ae}=Promise.withResolvers(),ze={phase:"stepping",flushPromise:le,stepPromise:we,signingHlc:null,activeOps:[]};S.flushState=ze;try{let Ge,$e,qe,Ye,Xe;try{if({selfId:Ge,user:$e,roomId:qe}=await s(),O()){se(S.ops.splice(0));break}[Ye,Xe]=await H(S.requiredRoles,S.namespace,$e.userId)}catch(yt){W(S,S.ops.splice(0),yt,i());continue}if(O()){se(S.ops.splice(0));break}Ye&&V.observe(Ye.iat);let it=S.ops.splice(0);if(!it.length)continue;ze.activeOps.push(...it);let Ve=$e.userId,xt=S.kind==="s"?"":Ve;for(let yt=0;yt<eT&&it.length>0;yt++){if(O()){se(it),it=[];break}let gt=S.entries.get(xt),_t=gt&&!gt.rec.del?gt:void 0,C=_t?_t.value:S.initialValue,K=null,fe=0,me,Q=[],Fe=iT(gt?.rec.hlc??gd,[Ye?.iat??0,0]),je=Math.max(Date.now(),V.peek(),Fe[0]);for(let ot of it){let Vt=gt?.rec.sig===ot.baseSig;if(ot.optimisticGen!==void 0&&(Vt||!ot.updater)){ot.del?(C=S.initialValue,K="del",fe=ot.prevalidatedBytes??Ws,me=void 0):(C=ot.next,K="set",fe=ot.prevalidatedBytes??0,me=ot.prevalidatedJson),Q.push(ot);continue}if(ot.del){if(!de(Ve,S,Ws)){ot.reject(lu(S.namespace));continue}C=S.initialValue,K="del",fe=Ws,me=void 0,Q.push(ot);continue}let It=ot.updater??ot.next,Rt;try{Rt=typeof It=="function"?It(C):It}catch(Kt){ot.reject(Kt);continue}let dt=Vs(Rt,S.maxBytes);if(typeof dt=="number"){ot.reject(Z(S,Rt,dt));continue}let[Ot,Ct]=dt;if(Rt=En(Ot),S.kind==="u"&&!de(Ve,S,Ct)){ot.reject(lu(S.namespace));continue}if(S.validate){let Kt=ve(C,Ge,Ve,Xe,je),Jn=!1;try{Jn=S.kind==="s"?S.validate(Rt,Kt):S.validate(Rt,{...Kt,self:!0,online:!0,removed:!1})}catch(Nt){ot.reject(Nt);continue}if(!Jn){ot.reject(Ne(`state validation failed for "${S.namespace}"`));continue}}C=Rt,K="set",fe=Ct,me=Ot,Q.push(ot)}if(!Q.length||!K){it=[];break}let st=Math.min(yd,Math.max(aa,Ye?Ye.iat-Date.now()+1e3:0,gt?gt.rec.hlc[0]-Date.now()+1e3:0)),tt;try{let ot=V.nextHlc(S.namespace,Fe,st);ze.signingHlc=ot,tt=await nT($e.sign,$e.signPubJwk,{kind:S.kind,appId:n,roomId:qe,ns:S.namespace,hlc:ot,peerId:Ge,userId:Ve,...K==="del"?{del:!0}:{val:C},cert:Ye},me)}catch(ot){W(S,Q,ot,Ve),it=[];break}finally{ze.signingHlc=null}if(O()){ie(S),se(Q),it=[];break}if(!$(tt,S.requiredRoles)){D(S,Ve),ne(Q,Ne(`${Vi} to update state "${S.namespace}"`)),it=[];break}let mt=S.entries.get(xt);if(mt&&au(tt,mt.rec)<=0){if(V.observe(mt.rec.hlc[0]),Q.some(ot=>!!ot.updater)){it=Q;continue}D(S,Ve),se(Q),it=[];break}let ct=Q[Q.length-1]?.optimisticGen,ht=ct!==void 0&&S.optimistic?.gen===ct,Mt=ct!==void 0&&S.optimistic!==null&&S.optimistic.gen>ct;ht&&ie(S),J(S,tt,Xe,fe,!0,!1,ht||Mt)&&(S.lastBroadcastAt=performance.now(),ce(tt)),se(Q),it=[];break}it.length>0&&W(S,it,Ne(`concurrent state contention exceeded for "${S.namespace}"`),Ve)}finally{ze.activeOps.length=0,Ae()}}}finally{S.flushState={phase:"idle"},re()}})(),le},ae=S=>{if(S.optimistic)return S.optimistic.del?S.initialValue:S.optimistic.value;if(S.kind==="s")return S.entries.get("")?.value??S.initialValue;let le=i();return le?Xi(S,le)?.value??S.initialValue:S.initialValue},ge=S=>{if(O())return"noop";let le=i();if(!le)return"defer";if(g(le))return Ne(`${Vi} to update state "${S.namespace}"`);if(S.requiredRoles===null||S.requiredRoles.length===0)return"sync";let re=o();if(!re)return r()?"defer":Ne(`${Vi} to update state "${S.namespace}": requires [${S.requiredRoles.join(", ")}]`);if(!re.isAuthorityResolved())return"defer";let we=re.getPeerRoles(le);return S.requiredRoles.some(Ae=>we.includes(Ae))?"sync":Ne(`${Vi} to update state "${S.namespace}": requires [${S.requiredRoles.join(", ")}]`)},Te=(S,le,re)=>{let we=ge(S);if(we==="noop")return Promise.resolve();if(we instanceof Error)return Promise.reject(we);if(we==="defer")return Me(S,{del:le,next:re});let Ae=i(),ze=t(),Ge=Ae?[...x(Ae)]:[],$e=ae(S),qe=Math.max(Date.now(),V.peek());if(le){if(!de(Ae,S,Ws))return Promise.reject(lu(S.namespace));let C=S.optimistic?!S.optimistic.del:!!(Ae&&Xi(S,Ae)),K=++S.optGen;return Y(S,{gen:K,del:!0,value:S.initialValue,prev:$e,bytes:Ws,timestamp:qe}),C&&S.kind==="u"&&S.emit(void 0,{...ve($e,ze,Ae,Ge,qe),self:!0,online:!0,removed:!0}),Me(S,{del:!0,next:void 0,optimisticGen:K,prevalidatedBytes:Ws})}let Ye;try{Ye=typeof re=="function"?re($e):re}catch(C){return Promise.reject(C)}let Xe=Vs(Ye,S.maxBytes);if(typeof Xe=="number")return Promise.reject(Z(S,Ye,Xe));let[it,Ve]=Xe;if(Ye=En(it),S.kind==="u"&&!de(Ae,S,Ve))return Promise.reject(lu(S.namespace));let xt=ve($e,ze,Ae,Ge,qe);if(S.validate){let C=!1;try{C=S.kind==="s"?S.validate(Ye,xt):S.validate(Ye,{...xt,self:!0,online:!0,removed:!1})}catch(K){return Promise.reject(K)}if(!C)return Promise.reject(Ne(`state validation failed for "${S.namespace}"`))}let yt=++S.optGen;Y(S,{gen:yt,del:!1,value:Ye,prev:$e,bytes:Ve,timestamp:qe}),S.kind==="s"?S.emit(Ye,xt):S.emit(Ye,{...xt,self:!0,online:!0,removed:!1});let gt=S.kind==="s"?"":Ae,_t=S.entries.get(gt)?.rec.sig;return Me(S,{del:!1,next:Ye,...typeof re=="function"?{updater:re}:{},..._t!==void 0?{baseSig:_t}:{},optimisticGen:yt,prevalidatedJson:it,prevalidatedBytes:Ve})},Re=(S,le,re,we,Ae)=>({namespace:S,initialValue:le,requiredRoles:re,maxBytes:we,entries:new Map,optimistic:null,optGen:0,snapshot:null,clearListeners:Ae,api:null,ops:[],flushState:{phase:"idle"},lastBroadcastAt:-1/0}),Ce=(S,le,re)=>(le.api=re,O()||(M.set(S,le),j.scheduleRepull()),re),rt=((S,le,re)=>{let we=`s:${S}`,Ae=M.get(we);if(Ae)return Ae.api;let[ze,Ge,$e]=xy(S,le,re?.maxBytes,re?.roles,r()||!!o(),!0,"makeState","state role gating"),[qe,Ye,Xe]=Yn("state handler"),it=re?.validate,Ve={...Re(S,ze,$e,Ge,Xe),kind:"s",...it?{validate:it}:{},emit:Ye},xt=()=>{if(Ve.optimistic){let gt=i();return ve(Ve.optimistic.prev,t(),gt,gt?[...x(gt)]:[],Ve.optimistic.timestamp)}let yt=Ve.entries.get("");return yt?Le(yt.rec,yt.prev,yt.roles):null};return Ce(we,Ve,zi({get:()=>ae(Ve),set:yt=>Te(Ve,!1,yt),getMeta:xt,onChange:(yt,gt)=>qe(yt,gt,()=>{let _t=xt();return _t?[[ae(Ve),_t]]:[]})},["onChange"]))}),q=((S,le,re)=>{let we=`u:${S}`,Ae=M.get(we);if(Ae)return Ae.api;let[ze,Ge,$e]=xy(S,le,re?.maxBytes,re?.roles,r()||!!o(),!1,"makeUserState","user state role gating"),[qe,Ye,Xe]=Yn("user state handler"),it=re?.validate,Ve={...Re(S,ze,$e,Ge,Xe),kind:"u",...it?{validate:it}:{},emit:Ye},xt=gt=>{let _t=i();if(gt.length===0)return[!0,_t||void 0];let C=gt[0];if(!C)return[!1,void 0];let K=t();if(K!==""&&C===K||_t!==""&&C===_t)return[!0,_t||void 0];let fe=Xi(Ve,C)?C:p(C)??C;return[_t!==""&&fe===_t,fe]},yt=()=>{if(!Ve.optimistic||Ve.optimistic.del)return null;let gt=i();return{...ve(Ve.optimistic.prev,t(),gt,gt?[...x(gt)]:[],Ve.optimistic.timestamp),self:!0,online:!0,removed:!1}};return Ce(we,Ve,zi({get:(...gt)=>{let[_t,C]=xt(gt);return _t&&Ve.optimistic?Ve.optimistic.del?Ve.initialValue:Ve.optimistic.value:C!==void 0?Xi(Ve,C)?.value??Ve.initialValue:Ve.initialValue},getAll:()=>{if(!Ve.snapshot){let gt={};for(let[C,K]of Ve.entries)K.rec.del||(gt[C]=K.value);let _t=i();Ve.optimistic&&_t&&(Ve.optimistic.del?delete gt[_t]:gt[_t]=Ve.optimistic.value),Ve.snapshot=Object.freeze(gt)}return Ve.snapshot},has:(...gt)=>{let[_t,C]=xt(gt);return _t&&Ve.optimistic?!Ve.optimistic.del:!!(C!==void 0&&Xi(Ve,C))},set:gt=>Te(Ve,!1,gt),clear:()=>Te(Ve,!0),getMeta:(...gt)=>{let[_t,C]=xt(gt);if(_t&&Ve.optimistic)return yt();let K=C?Xi(Ve,C):void 0;return K?ke(K.rec,K.prev,K.roles,!1):null},onChange:(gt,_t)=>qe(gt,_t,()=>{let C=[],K=i(),fe=!1;for(let[me,Q]of Ve.entries){if(Ve.optimistic&&K&&me===K){fe=!0;let Fe=yt();Fe&&C.push([Ve.optimistic.value,Fe]);continue}Q.rec.del||C.push([Q.value,ke(Q.rec,Q.prev,Q.roles,!1)])}if(Ve.optimistic&&!fe){let me=yt();me&&C.push([Ve.optimistic.value,me])}return C})},["onChange"]))}),Ie=S=>{if(O()||!X(S)||g(S))return;let le=i(),re=!1;for(let we of M.values())if(we.kind==="u"&&(we.flushState.phase!=="idle"||we.ops.length>0||le&&Xi(we,le))){re=!0;break}if(re)return(async()=>{try{let we=[];for(let Ye of M.values()){if(Ye.kind!=="u")continue;let Xe=Ye.ops.length>0;if(Xe)for(let it of Ye.ops)it.urgent=!0,we.push(it.promise.then(Qe,Qe));switch(Ye.flushState.phase){case"pacing":Xe&&Ye.flushState.wake();break;case"idle":Xe&&ue(Ye);break;case"stepping":Xe||we.push(Ye.flushState.stepPromise);break;default:vt(Ye.flushState)}}if(we.length>0){let Ye;await Promise.race([Promise.allSettled(we),new Promise(Xe=>{Ye=setTimeout(Xe,Qw),Ut(Ye)})]),Ye!==void 0&&clearTimeout(Ye)}let Ae=i();if(!Ae||O()||!X(S)||g(S))return;let ze={},Ge=[],$e=new Set,qe=0;for(let Ye of M.values()){if(Ye.kind!=="u")continue;let Xe=Xi(Ye,Ae);if(!Xe)continue;let it=cu(Xe.rec,!1),Ve=by(it);qe+Ve>jw||(ze[Xe.rec.userId]=Xe.rec.pub,Ge.push(it),$e.add(Xe.rec.sig),qe+=Ve)}return $e.size>0&&P.set(S,$e),Ge.length>0?{ok:!0,p:ze,r:Ge}:void 0}catch{return}})()},De=S=>O()||!X(S)||g(S),We=async(S,le,re)=>{try{let we=!cn(le.p)||!Array.isArray(le.r)||le.r.length>32;if(De(S)||we){!O()&&we&&f?.(S);return}let Ae;try{({roomId:Ae}=await s())}catch{return}if(De(S))return;let ze=le.p,Ge=p(S),$e=[],qe=0,Ye=Date.now();for(let Xe of le.r){if(De(S))return;let it=Gd(Xe,n,Ae,ze),Ve=it&&it.k==="u"?_y(it,uu):null;if(!Ve||Ge&&Ve.rec.userId!==Ge){f?.(S);return}let xt=M.get(`u:${Ve.rec.ns}`);if(!xt||xt.kind!=="u"||Ve.bytes>xt.maxBytes)continue;let yt=await Ee(Ve,xt.requiredRoles,S);if(De(S))return;if(yt==="invalid"){f?.(S);return}if(yt!=="drop"){if(qe+=yt.bytes,qe>Hd)return;$e.push({slot:xt,rec:yt.rec,roles:yt.roles,bytes:yt.bytes,seenAt:Ye})}}!De(S)&&$e.length>0&&I.set(S,$e)}finally{re?.()}},be=(S,le)=>{let re=i();if(!re||!ye||O())return;let we=[];for(let Ae of M.values()){let ze=Ae.entries.get(Ae.kind==="s"?"":re);ze&&ze.rec.userId===re&&!le?.has(ze.rec.sig)&&$(ze.rec,Ae.requiredRoles)&&we.push(ze.rec)}if(we.length!==0)if(_e())Ze(S,we,void 0,!0);else for(let Ae of we)w({t:"rec",r:cu(Ae,!0)},S)},pe=(S,le,re)=>{if(O())return;let we=P.get(S);P.delete(S);let Ae=I.get(S);if(Ae){I.delete(S);let Ge=[];for(let $e of Ae)if($e.rec.userId===le){let qe=J($e.slot,$e.rec,$e.roles,$e.bytes);qe&&Ge.push(qe.rec)}else f?.(S);U(Ge,S)}let ze=A.get(le);if(ze){A.delete(le);let Ge=Date.now(),$e=[];for(let qe of ze.values())if(Ge-qe.seenAt<vy&&M.get(`u:${qe.slot.namespace}`)===qe.slot&&$(qe.rec,qe.slot.requiredRoles)){let Ye=J(qe.slot,qe.rec,qe.roles,qe.bytes);Ye&&$e.push(Ye.rec)}U($e,S)}Ke(S,!0),re&&ye&&M.size>0&&(be(S,we),j.onPeerJoined(S,_e()))},He=S=>{I.delete(S),P.delete(S),_.delete(S),Ke(S,!1),j.onPeerDisconnected(S)};return{makeState:rt,makeUserState:q,verifyAndApplyStateRecord:async(S,le)=>!!await oe(S,le),prepareHandshakeReady:Ie,stageHandshakeUserState:We,setUserPresence:k,onPeerJoined:pe,onPeerDisconnected:S=>{He(S)},onUserLeft:S=>{if(O()||h(S))return;A.delete(S);let le=Date.now();for(let re of M.values())if(re.kind==="u"){let we=re.entries.get(S);we&&Se(re,S,we,le,[...we.roles])}},purgeBannedUser:S=>{if(O())return;k(S,!1),A.delete(S);let le=i(),re=Date.now(),we=!1;for(let Ae of M.values()){le&&S===le&&ie(Ae);let ze=Ae.kind==="s"?"":S,Ge=Ae.entries.get(ze);Ge&&(Ae.kind==="u"||Ge.rec.userId===S)&&(Se(Ae,ze,Ge,re,[]),Ae.kind==="s"&&(we=!0))}we&&j.scheduleRepull()},clearPeer:He,destroy:()=>{N||(N=!0,j.destroy(),I.clear(),P.clear(),A.clear(),b.clear(),y.clear(),_.clear(),F.forEach(S=>S.resolve(!1)),F.clear(),M.forEach(S=>{ie(S);let le=S.ops.splice(0),re=[];switch(S.flushState.phase){case"pacing":S.flushState.wake(),S.flushState={phase:"idle"};break;case"stepping":re=S.flushState.activeOps.splice(0);break;case"idle":break;default:vt(S.flushState)}se(re),se(le),S.clearListeners()}))}}};var sT=50,wy="beforeunload",ya=new Set,rT=Object.freeze([]),Ty=()=>ya.forEach(n=>n()),oT=n=>(ya.add(n),ya.size===1&&addEventListener(wy,Ty),()=>{ya.delete(n),ya.size||removeEventListener(wy,Ty)}),aT=n=>!!(n&&typeof n=="object"&&typeof n.then=="function"),cT=(n,e,t)=>{if(n!==void 0&&!Array.isArray(n))throw Ne("use must be an array of room plugins");let i=null,s=null;for(let r of n??[]){let o=r&&typeof r=="object"?r[Pm]:void 0;if(!o)throw Ne("invalid plugin in use[]; expected roles() or scale()");if(o.kind==="roles"){if(i)throw Ne('duplicate plugin "roles" in use[]');i=o}else{if(s)throw Ne('duplicate plugin "scale" in use[]');s=o}}if(!i&&Dl.test(e))throw km;return i?.selfAsAdmin&&Sg(t)&&Fm(),[i,s]},Ey=n=>n.phase==="leaving"||n.phase==="left",hu=n=>n.phase==="direct-pending"||n.phase==="virtual-upgrading",Xd=n=>n.phase==="virtual-only"||n.phase==="virtual-upgrading",Ay=(n,e,t,i={})=>{let{endpointIdentity:s,clientId:r,appId:o="",roomId:a="",password:l="",maxUsers:c,identity:u,maxReceiveBytes:d,onBeforeLeave:h}=i;if(c!==void 0&&!ai(c))throw ks("maxUsers");u!==void 0&&Xl({identity:u});let[p,g]=cT(i.use,a,u),x=!!p,m=s&&!aT(s)?s:void 0,f=r??(m?m.peerId:Wl()),M=m?m.peerId:"",_="",v={phase:"active"},R=!1,I=a,P=null,A=null,y=null,b=()=>M,F=()=>_,V=()=>Ey(v),N=()=>v.phase==="active",O=()=>{y=null},X=new Set,L=[],G=E=>{let[B,ee,Ue]=Yn(E);return L.push(Ue),[B,ee]},[k,Y]=G("onPeerActivated"),[ie,Me]=G("onPeerDeactivated"),[_e,Ke]=G("onRoomIdChanged"),[xe,Be]=G("onLeave"),[de,ve]=G("onPeerJoin"),[Le,ke]=G("onPeerLeave"),[$,Se]=G("onUserJoin"),[ye,w]=G("onUserLeave"),[ce,Ee]=G("onError"),z=E=>{V()||Ee({...E,appId:o,roomId:I})},J=E=>{R||v.phase!=="active"||(R=!0,v={phase:"setup-failed"},queueMicrotask(()=>{z(E),me()}))},te=(s?Promise.resolve(s):_g(o,f)).then(E=>(M=E.peerId,E),E=>{throw J({code:"identity-failed",message:vn(E,"endpoint identity resolution failed"),cause:E}),E});te.catch(Qe);let oe=M?Promise.resolve(M):te.then(E=>E.peerId);oe.catch(Qe);let Oe=E=>{E&&E!==I&&(I=E,Ke(E))},Pe=new Map,Ze=Mg(o,a,u===void 0?void 0:{identity:u},f).then(E=>(_=E.userId,V()||Je?.setUserPresence(_,!0),O(),E),E=>{throw J({code:"identity-failed",message:vn(E,"identity resolution failed"),cause:E}),E});Ze.catch(Qe);let U=p?.selfAsAdmin&&!Dl.test(a)?Ze.then(E=>{let B=Xm(a,E.userId);return V()||Oe(B),B}):void 0;U?.catch(Qe);let T=E=>!!(E&&E.session.phase!=="direct-pending"),j=(E,B)=>B?!!E:T(E),H=E=>E.session.phase==="direct-active"||hu(E.session)&&E.session.verified,se=E=>{let B=b();return B&&E===B?F():Pe.get(E)?.userId??A?.getPeerUserId(E)??E},ne=E=>{let B=b();return B&&E===B?F()||void 0:Pe.get(E)?.userId??A?.getPeerUserId(E)},D=(E,B)=>{let ee=0;for(let[Ue,nt]of Pe)Ue!==B&&T(nt)&&se(Ue)===E&&ee++;return ee},W=(E,B,ee)=>{let Ue=B.emittedUserId;if(!Ue||Ue===ee){B.emittedUserId=ee,!Ue&&!V()&&Je?.setUserPresence(ee,!0);return}let nt=F(),at=D(Ue,E)===0,At=D(ee,E)===0;B.emittedUserId=ee,V()||(at&&(!nt||Ue!==nt)&&(w({userId:Ue,peerId:E}),Je?.setUserPresence(Ue,!1),Je?.onUserLeft(Ue)),At&&(!nt||ee!==nt)&&(Je?.setUserPresence(ee,!0),Je?.onPeerJoined(E,ee,ue(E)),Se({userId:ee,peerId:E,roles:He(E)})))},Z=(E,B)=>{if(!B)return;let ee=Pe.get(E);!ee||H(ee)||ee.userId!==B&&(ee.userId=B,O(),T(ee)&&W(E,ee,B))},ue=E=>Pe.get(E)?.session.phase==="direct-active",ae=E=>T(Pe.get(E)),ge=E=>Pe.has(E),Te=(E,B=!1)=>{let ee=Pe.get(E)?.session;if(!(!ee||ee.phase==="virtual-only"))return ee.phase==="direct-active"||B?ee.peer:void 0},Re=(E=!1)=>{let B=[];for(let[ee,Ue]of Pe)j(Ue,E)&&B.push(ee);return B},Ce=(E=!0)=>{let B=[];for(let ee of Pe.keys()){let Ue=Te(ee,!E);Ue&&B.push([ee,Ue])}return B},rt=(E=!0)=>Ce(E).map(B=>B[0]),q=(E,B)=>{switch(delete B.deferredReady,B.session.phase){case"virtual-upgrading":B.session={phase:"virtual-only",virtual:B.session.virtual},O();return;case"direct-pending":case"direct-active":Pe.delete(E),O();return;case"virtual-only":return;default:vt(B.session)}},Ie=(E,B)=>{let ee=[];for(let[Ue,nt]of Pe)j(nt,B)&&se(Ue)===E&&ee.push(Ue);return ee},De=E=>{let B=Ie(E,!1);return B.length?B:Ie(E,!0)},We=(E,B=!1)=>{if(!E)return;let ee=[],Ue=new Set,nt=at=>{Ue.has(at)||(Ue.add(at),ee.push(at))};for(let at of Array.isArray(E)?E:[E])if(j(Pe.get(at),B))nt(at);else{let At=Ie(at,B);At.length?At.forEach(nt):nt(at)}return ee},be=(E,B=!1)=>j(Pe.get(E),B)?E:Ie(E,B).sort((ee,Ue)=>{let nt=ue(ee);return nt!==ue(Ue)?nt?-1:1:ci(ee,Ue)})[0],pe=E=>!!(E&&P?.isPeerBanned(E)),He=(E=b())=>P?.getPeerRoles(E)??rT,Je=null,lt=(E,B,ee)=>{if(V())return;let Ue=F();ee&&(!Ue||B!==Ue)&&Je?.setUserPresence(B,!0),Je?.onPeerJoined(E,B,ue(E));let nt=He(E);ve({peerId:E,userId:B,roles:nt}),ee&&(!Ue||B!==Ue)&&Se({userId:B,peerId:E,roles:nt})},ut=(E,B,ee,Ue)=>{if(!B)return;let nt=F();Je?.onPeerDisconnected(E),Me(E),V()||(ke({peerId:E,userId:Ue}),ee&&(!nt||Ue!==nt)&&(w({userId:Ue,peerId:E}),Je?.setUserPresence(Ue,!1),Je?.onUserLeft(Ue)))},Dt=Qe,S=(E,B)=>{let ee=We(E);return(ee?Array.isArray(ee)?ee:[ee]:Re(!1)).flatMap(Ue=>ae(Ue)?[Promise.resolve(B(Ue,Te(Ue,!1)))]:(Um(Ue),[]))},le=E=>{let B=!1,ee=()=>{Ue()},Ue=Wg(E,40,150,()=>{B=!0,X.delete(ee)});B||X.add(ee)},re=(E,B,ee)=>{let Ue=Te(E,!0);Ue&&(!B||Ue===B||ee===Hn)&&st.send("",{target:E}).catch(Qe),fe(E,B,ee)},we=(E,B)=>{B!==Hn&&z({code:"peer-error",peerId:E,message:vn(B,"peer error"),cause:B})},Ae=(E,B)=>{ge(E)&&we(E,B),re(E,void 0,B)},ze=gy({iterate:S,isActive:ae,onPeerError:Ae,preparePeer:E=>{let B=Te(E,!1);return B?Promise.resolve(B):A?A.prepareMediaPeer(E):Promise.reject(Ur)},getPeerUserId:se,onPeerMediaPinChange:(E,B)=>{A?.setPeerMediaPinned(E,B)}}),Ge=(E,B)=>{let ee=Pe.get(E)?.session;if(ee)switch(ee.phase){case"direct-active":return ee.transport;case"direct-pending":return B?ee.transport:void 0;case"virtual-upgrading":return B?ee.transport:ee.virtual;case"virtual-only":return ee.virtual;default:return vt(ee)}},{makeAction:$e,makeInternalAction:qe,makeInternalRequestAction:Ye,handleData:Xe,clearPeer:it,clearListeners:Ve}=oy({getPeerIds:Re,canReceiveFromPeer:(E,B)=>!pe(E)&&(ae(E)||Nt.canReceiveFromPeer(E,B)),onPeerError:Ae,getTransport:Ge,broadcastInline:(E,B,ee)=>A?A.broadcastInline(E,B,ee):!1,registerActionAuthority:(E,B)=>{if(!P)throw jo("action role gating");A?.registerActionAuthority(E,B)},getLocalActionCert:(E,B)=>P?P.getLocalActionCert(E,B):Promise.resolve(null),authorizePeerAction:(E,B,ee)=>P?P.authorizePeerAction(E,B,ee):!1,getPeerRoles:E=>He(E),getPeerUserId:se,resolveSendTarget:We,resolveRequestTarget:be,onUnknownType:E=>{E==="@_state"&&!V()&&_t()},...d===void 0?{}:{maxReceiveBytes:d}}),xt=async()=>(await hn,[await Ze,await P?.getAuthorityInfo()]),[yt,gt]=na(512,8),_t=()=>{if(!Je){let E=My({appId:o,getRoomId:()=>I,getSelfId:b,getLocalUserId:F,ensureReady:async()=>{let[B,ee]=await xt();return{selfId:b(),user:B,roomId:ee?.roomId??I}},hasRolesPlugin:()=>x,getRolesProvider:()=>P,getScaleProvider:()=>A,isPeerActive:ae,isPeerPendingHandshake:B=>!!(Nt.getPeer(B)&&!ue(B)),isDirectPeer:ue,getDirectPeerIds:()=>rt(!0),isUserOnline:B=>{let ee=F();return!!(ee&&B===ee||D(B)>0)},getKnownPeerUserId:ne,isPeerBanned:B=>!!(B&&pe(B)),getPeerRoles:B=>He(B),makeInternalAction:qe,onInvalidRecord:B=>{let ee=b();!B||B===ee||yt(B)&&(gt(B),Ae(B,Il("excessive invalid state records")))}});if(V())E.destroy();else{_&&E.setUserPresence(_,!0);for(let[B,ee]of Pe)T(ee)&&E.setUserPresence(se(B),!0)}Je=E}return Je},C=E=>{let B=Pe.get(E);if(!B)return[!1,!1,se(E),void 0];let ee=T(B),Ue=B.emittedUserId??B.userId??A?.getPeerUserId(E)??E,nt=B.session.phase==="virtual-only"?void 0:B.session.peer,at=Xd(B.session)?B.session.virtual:null;Pe.delete(E),at?.close?.();let At=ee&&D(Ue,E)===0;return ee&&O(),[ee,At,Ue,nt]},K=(E,B)=>{Je?.clearPeer(E),it(E,B),ze.clearPeer(E)},fe=(E,B,ee)=>{let Ue=ee===void 0?Ur:Ln(ee,yi),nt=Ue===Hn,at=Te(E,!0);if(B){if(at!==B)if(nt){if(A?.markPeerBanned(E),!ge(E))return}else return}else if(!ge(E)){nt&&A?.markPeerBanned(E);return}let At=Pe.get(E);if(!nt&&at&&At?.session.phase==="virtual-upgrading"){dt(E,Ue),Je?.clearPeer(E),q(E,At),at.destroy(),A?.removeDirectPeer(E,at,Ue),e(E,!1);return}nt&&A?.markPeerBanned(E),dt(E,Ue),K(E,Ue);let[Zt,Si,Qr,$s]=C(E);ut(E,Zt,Si,Qr),$s?((nt||ee===Nr)&&!V()?le($s):$s.destroy(),A?.removeDirectPeer(E,$s,Ue),e(E,!nt&&ee!==Nr)):Zt&&A?.removeDirectPeer(E,void 0,Ue)},me=()=>{if(Ey(v))return v.promise;let{promise:E,resolve:B,reject:ee}=Promise.withResolvers();return v={phase:"leaving",promise:E},(async()=>{h?.(),ct.clear();for(let At of Re(!0))Nt.clearPeer(At,Zh);Be();let Ue=A?rt(!1).filter(At=>{let Zt=Pe.get(At)?.session;return Zt&&Zt.phase!=="virtual-only"&&Zt.transport.isOpen}):void 0,nt=Pe.size>0&&(!Ue||Ue.length>0),at=new AbortController;nt&&st.send("",{...Ue?{target:Ue}:{},signal:at.signal}).catch(Qe),A&&await A.announceLeave(),nt&&await new Promise(At=>{setTimeout(At,sT)}),at.abort();try{A?.destroy();for(let Zt of X)Zt();X.clear();let At=Re(!0);for(let Zt of At){let Si=Pe.get(Zt);if(!Si)continue;let Qr=Si.session.phase==="virtual-only"?null:Si.session.peer,$s=Xd(Si.session)?Si.session.virtual:null;Pe.delete(Zt),Qr?.destroy(),$s?.close?.()}Pe.clear(),O();for(let Zt of At)K(Zt,Zh)}finally{v={phase:"left",promise:E};for(let At of[...L,ze.clearListeners,Ve,()=>Je?.destroy()])At();try{Dt()}finally{t()}}})().then(B,ee),E},Q=Ye("ping");Q.onRequest(()=>"");let Fe=qe("signal"),je=qe("stream",{maxPayloadBytes:65536}),st=qe("leave",{sendToPending:!0,receiveWhilePending:!0}),tt=qe("hsdata",{sendToPending:!0,receiveWhilePending:!0,maxPayloadBytes:65536}),mt=qe("hsready",{sendToPending:!0,receiveWhilePending:!0,maxPayloadBytes:131072}),ct=new Map,ht=Qt(256),Mt=(E=!1,B)=>{let ee=new Set([F()]);for(let[Ue,nt]of Pe)T(nt)&&ee.add(se(Ue));if(E)for(let[Ue,nt]of ct)Ue!==B&&ee.add(nt);return ee},ot=(E,B=!1)=>{if(c===void 0||ae(E))return!1;let ee=Mt(B,E),Ue=Pe.get(E)?.userId??A?.getPeerUserId(E)??ht.get(E)??E;return!ee.has(Ue)&&ee.size>=c},Vt=E=>{let B=Pe.get(E)?.userId??A?.getPeerUserId(E)??ht.get(E);return!pe(b())&&!pe(E)&&!(B!==void 0&&ot(E,!0))},It=(E,B,ee)=>{if(Te(E,!0)!==B)return;let Ue=ee===us,nt=Ue?Hn:Nr;if(Ue)A?.markPeerBanned(E);else{let At=Pe.get(E)?.userId??A?.getPeerUserId(E);At&&ht.set(E,At)}let at=Ue?P?.getBanReason(se(E))??P?.getBanReason(E):void 0;Nt.clearPeer(E,nt),Je?.clearPeer(E),ct.delete(E),mt.send({ok:!1,err:ee,...at!==void 0?{reason:at}:{}},{target:E}).catch(Qe).finally(()=>{Te(E,!0)===B&&fe(E,B,nt)})},Rt=(E,B)=>pe(E)?(It(E,B,us),!1):c===void 0||ae(E)?!0:ot(E,!0)?(It(E,B,Fr),!1):(ct.set(E,se(E)),!0),dt=(E,B)=>{Nt.clearPeer(E,B),ct.delete(E)},Ot=(E,B)=>{if(E&&typeof E=="object"&&E.ok===!0){if(Nt.getPeer(B)&&!ue(B)&&!pe(B)&&!ot(B)){_t().stageHandshakeUserState(B,E,()=>{!V()&&Nt.getPeer(B)&&tn("",B)});return}tn("",B);return}tn(E,B)},Ct=(E,B,ee)=>{if(ee&&Te(E,!0)!==ee)return;let Ue=Pe.get(E);if(!Ue||!hu(Ue.session))return;if(Ue.userId=B.userId,O(),pe(E)||pe(B.userId))throw A?.markPeerBanned(E),Hn;let nt=Ue.deferredReady;delete Ue.deferredReady,Ue.session={...Ue.session,verified:!0},A?.setPeerSignPublicKey(E,B.peerPubKey),nt!==void 0&&queueMicrotask(()=>{let at=Pe.get(E);at&&H(at)&&(!ee||Te(E,!0)===ee)&&Ot(nt,E)})},Kt={get selfId(){return b()},appId:o,initialRoomId:a,password:l,...c===void 0?{}:{maxUsers:c},getRoomId:()=>I,setEffectiveRoomId:Oe,getLocalEndpointIdentity:()=>te,getLocalUserIdentity:()=>Ze,getPeerUserId:se,getKnownPeerUserId:ne,getUserPeerIds:De,setPeerUserId:Z,getActivePeerIds:()=>Re(!1),getDirectActivePeerIds:()=>rt(!0),getAllPeerIds:()=>Re(!0),isPeerActive:ae,getPeerHandle:Te,kickPeer:(E,B)=>re(E,void 0,B),emitError:z,makeInternalAction:qe,deliverRawData:(E,B)=>{pe(E)||Xe(E,B)},getRolesProvider:()=>P,getScaleProvider:()=>A,activateVirtualPeer:(E,B)=>{if(!N()||pe(E)||ot(E,!0))return B.close?.(),!1;if(ue(E))return B.close?.(),!0;let ee=Pe.get(E),Ue=T(ee),nt=ee?.userId??A?.getPeerUserId(E)??E,at=!Ue&&D(nt,E)===0;if(!ee)Pe.set(E,{session:{phase:"virtual-only",virtual:B},userId:nt,emittedUserId:nt});else switch(ee.userId=nt,ee.session.phase){case"virtual-only":ee.session.virtual!==B&&ee.session.virtual.close?.(),ee.session={phase:"virtual-only",virtual:B};break;case"virtual-upgrading":ee.session.virtual!==B&&ee.session.virtual.close?.(),ee.session={...ee.session,virtual:B};break;case"direct-pending":ee.session={phase:"virtual-upgrading",virtual:B,peer:ee.session.peer,transport:ee.session.transport,verified:ee.session.verified},ee.emittedUserId=nt;break;case"direct-active":break;default:vt(ee.session)}return O(),Ue||lt(E,nt,at),!0},deactivateVirtualPeer:(E,B)=>{if(ue(E))return;let ee=Pe.get(E);if(!ee||!Xd(ee.session))return;let Ue=Ln(B,yi),nt=ee.emittedUserId??ee.userId??A?.getPeerUserId(E)??E,at=ee.session.virtual;ee.session.phase==="virtual-upgrading"?(ee.session={phase:"direct-pending",peer:ee.session.peer,transport:ee.session.transport,verified:ee.session.verified},delete ee.emittedUserId):Pe.delete(E),at.close?.();let At=D(nt,E)===0;O(),ge(E)||K(E,Ue),ut(E,!0,At,nt)},purgeBannedUserState:E=>{Je?.purgeBannedUser(E)},onRolesChanged:O,onPeerActivated:(E,B)=>k(E,B,()=>Ce(!0)),onPeerDeactivated:ie,onRoomIdChanged:_e,onLeave:xe},Jn=hy({endpointIdentityP:te,appId:o,roomId:U??a,getUserIdentity:()=>Ze,onVerified:Ct}),Nt=dy({selfIdP:oe,onPeerHandshake:Jn.run,onHandshakeError:(E,B)=>{B===Hn||pe(E)||z({code:"handshake-failed",peerId:E,message:vn(B,"handshake failed"),cause:B})},deferResponderReady:c!==void 0,sendHandshakeData:(E,B,ee)=>tt.send(E,{target:B,...ee===void 0?{}:{metadata:ee}}),sendHandshakeReady:(E,B)=>mt.send(E,{target:B}),onLocalHandshakePassed:(E,B)=>pe(E)?(It(E,B,us),!1):ot(E)?(It(E,B,Fr),!1):!0,acquireAdmissionSlot:(E,B)=>Te(E,!0)!==B||V()?!1:Rt(E,B),beforeSendHandshakeReady:(E,B)=>Te(E,!0)===B&&!pe(E)&&Je?Je.prepareHandshakeReady(E):void 0,onActivate:(E,B)=>{if(pe(E)){ct.delete(E),re(E,B,Hn);return}if(ot(E)){It(E,B,Fr);return}let ee=Pe.get(E);if(ct.delete(E),!ee||!hu(ee.session)||ee.session.peer!==B)return;let Ue=ee.session.phase==="virtual-upgrading",nt=ee.session.phase==="virtual-upgrading"?ee.session.virtual:null,at=ee.userId??E;ee.userId=at,delete ee.deferredReady;let At=!Ue&&D(at,E)===0;ee.session={phase:"direct-active",peer:B,transport:ee.session.transport},nt?.close?.(),O(),A?.addDirectPeer(E,B),Y(E,B),B.setHandlers({signal:Zt=>{Te(E,!1)===B&&Fe.send(Zt,{target:E}).catch(Qe)}}),Ue?(W(E,ee,at),Je?.onPeerJoined(E,at,!0)):(ee.emittedUserId=at,lt(E,at,At))},onFailure:(E,B,ee)=>{if(ct.delete(E),ee===Hn){It(E,B,us);return}re(E,B,ee)}}),bi,Gt,en=null;if(p)try{let E=p.setup(Kt,U);P=E.provider,bi=E.api}catch(E){en={error:E},J({code:"plugin-failed",plugin:"roles",message:vn(E,"roles setup failed"),cause:E})}if(g&&!en)try{let E=g.setup(Kt);A=E.provider,Gt=E.api}catch(E){en={error:E},J({code:"plugin-failed",plugin:"scale",message:vn(E,"scale setup failed"),cause:E})}let hn=en?Promise.reject(en.error):qt([te,Ze,...U?[U]:[]]).then(Qe);hn.catch(Qe),A&&!en&&_t();let tn=(E,B)=>{if(!V()){if(E&&typeof E=="object"&&E.ok===!1){if(!Nt.getPeer(B)||ue(B))return;if(E.err==="room full"){Nt.clearPeer(B,Nr),z({code:"room-full",peerId:B,message:Fr}),fe(B,Te(B,!0),Nr);return}if(E.err==="peer banned"){let ee=typeof E.reason=="string"&&E.reason.length<=512?E.reason:void 0;Nt.clearPeer(B,Hn),z(Bm(ee,B)),re(B,Te(B,!0),Hn);return}}Nt.receiveReady(B)}};Fe.onMessage((E,{peerId:B})=>{Te(B,!1)?.signal(E)}),je.onMessage((E,{peerId:B})=>{ze.receiveStreamMeta(E,B)}),st.onMessage((E,{peerId:B})=>fe(B,void 0,Om)),tt.onMessage((E,{peerId:B,metadata:ee})=>{V()||Nt.receiveData(E,B,ee)}),mt.onMessage((E,{peerId:B})=>{if(V())return;let ee=Pe.get(B);if(!ee||!H(ee)){ee&&hu(ee.session)&&!ee.session.verified&&Nt.getPeer(B)&&(ee.deferredReady=E);return}Ot(E,B)}),n((E,B)=>{if(!N()){E.destroy();return}if(!Vt(B)){E.destroy();return}let ee=Pe.get(B);if(ee)switch(ee.session.phase){case"virtual-only":Je?.clearPeer(B);break;case"direct-pending":case"virtual-upgrading":{let at=ee.session.peer;if(at===E)return;let At=Ne("peer replaced");at.destroy(),dt(B,At),Je?.clearPeer(B);let Zt=Pe.get(B);Zt&&Te(B,!0)===at&&q(B,Zt);break}case"direct-active":{let at=ee.session.peer;if(at===E)return;let At=Ne("peer replaced");at.destroy(),dt(B,At);let[Zt,Si,Qr]=C(B);K(B,At),ut(B,Zt,Si,Qr),A?.removeDirectPeer(B,at,At);break}default:vt(ee.session)}let Ue=Xg(E,()=>{let at=Pe.get(B)?.session;return!!(at&&at.phase!=="virtual-only"&&at.transport===Ue)}),nt=Pe.get(B);nt?.session.phase==="virtual-only"?(delete nt.deferredReady,nt.session={phase:"virtual-upgrading",virtual:nt.session.virtual,peer:E,transport:Ue,verified:!1}):Pe.set(B,{session:{phase:"direct-pending",peer:E,transport:Ue,verified:!1}}),Nt.addPeer(B,E),E.setHandlers({data:at=>{Te(B,!0)===E&&!pe(B)&&(A?.handleFrame(B,at)||Xe(B,at))},stream:at=>{pe(B)||ze.receiveRemoteStream(B,at)},close:()=>fe(B,E,Ur),error:at=>{$n("peer",at),Te(B,!0)===E&&we(B,at),fe(B,E,at)}}),Nt.start(B,E)}),zm&&(Dt=oT(()=>{me().catch(Qe)}));let ln={ready:hn,makeAction:$e,makeState:((E,B,ee)=>_t().makeState(E,B,ee)),makeUserState:((E,B,ee)=>_t().makeUserState(E,B,ee)),leave:me,ping:async E=>{let B=Date.now();return await Q.request("",{target:E}),Date.now()-B},getSelf:async()=>{let[E,B]=await xt();return{peerId:b(),userId:E.userId,identityPersistence:E.persistence??"none",roomId:B?.roomId??I,baseRoomId:B?.baseRoomId??a,isAdmin:B?.isAdmin??!1,roles:B?.roles??[]}},getPeers:()=>Rl(Re(!1).map(E=>{let B=Te(E,!1),ee=!!B;return[E,{userId:se(E),connection:B?B.connection:null,direct:ee,hops:ee?1:A?.getRoute(E)?.hops??2,roles:[...He(E)]}]})),getUsers:()=>{if(y)return y;let E=F(),B={};for(let Ue of Re(!1)){let nt=se(Ue);E&&nt===E||(B[nt]??={peerIds:[],roles:He(nt)}).peerIds.push(Ue)}let ee={};for(let[Ue,nt]of Br(B))ee[Ue]=Object.freeze({peerIds:Object.freeze(nt.peerIds),roles:Object.isFrozen(nt.roles)?nt.roles:Object.freeze([...nt.roles])});return y=Object.freeze(ee),y},addStream:(E,B={})=>ze.addStream(E,B,je.send),removeStream:(E,B={})=>{ze.removeStream(E,B.target)},replaceTrack:(E,B,ee={})=>ze.replaceTrack(E,B,ee.target),...bi,...Gt,onPeerJoin:(E,B)=>de(E,B,()=>Re(!1).map(ee=>[{peerId:ee,userId:se(ee),roles:[...He(ee)]}])),onPeerLeave:Le,onUserJoin:(E,B)=>$(E,B,()=>{let ee=F(),Ue=[],nt=new Set;for(let at of Re(!1)){let At=se(at);(!ee||At!==ee)&&!nt.has(At)&&(nt.add(At),Ue.push([{userId:At,peerId:at,roles:[...He(at)]}]))}return Ue}),onUserLeave:ye,onPeerStream:ze.onPeerStream,onError:ce};return zi(ln,["onPeerJoin","onPeerLeave","onUserJoin","onUserLeave","onPeerStream","onError",...bi?["onRoleChange"]:[]]),[ln,{localEndpointP:te,effectiveRoomIdP:U,hasSetupFailed:()=>R,getScaleProvider:()=>A,setOnScaleTargetsChanged:E=>{A?.setOnTargetsChanged(E)},canConnectPeer:Vt,emitError:E=>{V()||Ee(E)}}]};var qd=5333,lT=[233,533,1333],uT=(n,e)=>{let t={...n};for(let[i,s]of Br(e))s!==void 0&&(t[i]=s);return t},Yd=(n,e)=>{let t=n.get(e);return t||(t=new Map,n.set(e,t)),t},Ry=({defaultConfig:n,init:e,subscribe:t,announce:i})=>{let s=Wl(),r=new Map;return((o,a,...l)=>{if(!o)throw Ne("config map required");if(l.length>0&&l[0]!==void 0)throw Ne("joinRoom takes 2 arguments; register error listeners via room.onError(fn)");let c=n?uT(n,o):o,{appId:u}=c;if(!u)throw El("appId");if(!a)throw El("roomId");if(c.maxReceiveBytes!==void 0&&!ai(c.maxReceiveBytes))throw ks("maxReceiveBytes");if(c.maxUsers!==void 0&&!ai(c.maxUsers))throw ks("maxUsers");Xl(c);let d=r.get(u)?.get(a);if(d?.phase==="occupied")throw Ne(`already joined room "${a}" for appId "${u}"`);d?.phase==="leaving"&&d.finalizeCleanup();let h={phase:"active"},p="unconfirmed",g=a,x,m=Qe,f=Qe,M=Qe,_=()=>h.phase!=="active",v=new Map,R=[],I=N=>ea(Xn,u,N),P=N=>{let O=r.get(u);if(!O)return;let X=O.get(a);if(X&&N(X)&&O.delete(a),g!==a){let L=O.get(g);L&&N(L)&&O.delete(g)}O.size===0&&r.delete(u)},A=()=>{if(h.phase!=="left"){h={phase:"left",relaysStopped:!1},m=Qe,P(N=>N.phase==="occupied"&&N.room===F||N.phase==="leaving"&&N.finalizeCleanup===A);for(let N of v.values())N.connectedPeer&&!N.connectedPeer.isDead&&N.connectedPeer.destroy(),N.answeringPeer&&!N.answeringPeer.isDead&&N.answeringPeer.destroy(),_i(N),pa(N),N.connection={phase:"disconnected"};v.clear(),M()}},y=N=>{for(let O of N)O.announce.phase==="active"&&(O.announce.timer=Et(O.announce.timer))},b=[],[F,V]=Ay(N=>{m=N},(N,O=!0)=>{if(h.phase==="left")return;let X=v.get(N);X?.connectedPeer&&Bd(X,X.connectedPeer),Kn(v),O&&f()},A,{clientId:s,appId:u,roomId:a,...c.password===void 0?{}:{password:c.password},...c.maxUsers===void 0?{}:{maxUsers:c.maxUsers},...c.use===void 0?{}:{use:c.use},...c.identity===void 0?{}:{identity:c.identity},...c.maxReceiveBytes===void 0?{}:{maxReceiveBytes:c.maxReceiveBytes},onBeforeLeave:()=>{h.phase==="active"&&(h={phase:"leaving-flush"}),y(b);let N=Yd(r,u),O={phase:"leaving",finalizeCleanup:A},X=N.get(a);if((!X||X.phase!=="occupied"||X.room===F)&&N.set(a,O),g!==a){let L=N.get(g);(!L||L.phase!=="occupied"||L.room===F)&&N.set(g,O)}}});try{let N=V.localEndpointP.then(H=>H.peerId);N.catch(Qe);let O=H=>{h.phase!=="left"&&V.emitError(H)},X={config:c,appId:u,roomId:a,peerId:""},L=V.effectiveRoomIdP?.then(H=>{if(g=H,X.roomId=H,H!==a&&h.phase==="active"){let se=Yd(r,u),ne=se.get(H);ne?.phase==="leaving"&&ne.finalizeCleanup(),se.has(H)||se.set(H,{phase:"occupied",room:F})}return H});L?.catch(Qe);let G=H=>{let se=L?L.then(H):H(a);return se.catch(Qe),se},k=G(H=>sa(I(H))),Y=qt([L??Promise.resolve(a),N]).then(([H,se])=>(x=se,X.peerId=se,sa(ea(I(H),se))));Y.catch(Qe);let ie=G(H=>jm(c.password??"",u,H)),Me=H=>async(se,ne,D)=>({type:se.type,sdp:await H(ie,se.sdp,Zg(se.type,ne,D))}),_e=Me(tg),Ke=Me(eg),xe=!1,Be=!1,{checkout:de,getOffers:ve,claimLeased:Le,reclaimLeased:ke,destroy:$}=ny(()=>Od(!0,c)),Se=async(H,se,ne)=>{let D=await H.getOffer();if(!D||D.type!=="offer")throw Ne("failed to get offer for peer");return(await Ke(D,se,ne)).sdp},ye=(H,se)=>{if(_()){H.destroy();return}let ne=Xr(v,se);if(ne.connectedPeer&&ne.connectedPeer!==H){if(Nd(ne.connectedPeer)!=="stale"){H.destroy();return}fa(ne)}Qg(ne,H),m(H,se),_i(ne),H.isDead&&ne.connectedPeer===H&&(Bd(ne,H),Kn(v))},w=!!c.passive,ce=Qe,Ee=Qe;f=()=>{ce(),!(w||!xe||Be)&&(Be=!0,queueMicrotask(()=>{Be=!1,h.phase==="active"&&Ee()}))};let z=(H,se)=>{if(h.phase==="left")return;let ne=v.get(se);ne?.connectedPeer===H&&(fa(ne),Kn(v),f())},{handleMessage:J,dialPeer:te}=ey({appId:u,getRoomId:()=>g,config:c,peerStates:v,getRootTopicPlaintext:()=>I(g),rootTopicP:k,selfTopicP:Y,toPlain:_e,toCipher:Ke,isLeaving:_,onError:O,checkoutOffers:de,claimLeasedOffer:Le,reclaimLeasedOffer:ke,encryptOffer:Se,initPeer:Od,connectPeer:ye,disconnectPeer:z,announceIntervals:R,announceIntervalMs:qd,getSelfIdNow:()=>x,selfIdP:N,onPeerDiscovered:H=>{V.canConnectPeer(H)&&V.getScaleProvider()?.notePeerDiscovered(H)&&ce()},shouldConnectPeer:(H,se)=>V.canConnectPeer(H)&&(V.getScaleProvider()?.shouldConnectPeer(H,se)??!0)});ce=()=>{let H=V.getScaleProvider();if(!(_()||w||!H))for(let se of H.getTargetNeighbors())te(se)};let oe=e(c);b=(Array.isArray(oe)?oe:[oe]).map(H=>{let se=Promise.resolve(H);return se.catch(Qe),{rawItem:H,relayP:se,leaseReleased:!1,subscription:{phase:"booting"},announce:{phase:"waiting"},gen:0,intervalMs:qd,attempts:0,errors:0,initial:"pending"}});let Oe=H=>{H.leaseReleased||(H.leaseReleased=!0,Ug(H.rawItem))};M=()=>{if(!(h.phase==="left"&&h.relaysStopped)){h={phase:"left",relaysStopped:!0},y(b);for(let H of b){let se=H.subscription;H.subscription={phase:"closed"},H.gen+=1,H.announce={phase:"closed"},se.phase==="subscribed"&&se.unsub(),se.phase!=="subscribing"&&Oe(H)}$()}};let Pe=b.length,Ze=H=>{p==="error-reported"||V.hasSetupFailed()||_()||(p="error-reported",queueMicrotask(()=>{!_()&&!V.hasSetupFailed()&&O({code:"relay-failed",message:vn(H,"all signaling relays failed"),appId:u,roomId:g,...H!==void 0?{cause:H}:{}})}))},U=H=>{p==="unconfirmed"&&Pe>0&&b.every(se=>se.subscription.phase==="boot-failed")&&Ze(H)},T=(H,se)=>{switch(H.subscription.phase){case"booting":case"subscribing":H.subscription={phase:"boot-failed"},U(se);return;case"subscribed":case"closed":case"boot-failed":return;default:vt(H.subscription)}};b.forEach(H=>{let se=H.relayP[Os];typeof se=="function"&&se().then(ne=>{ne&&T(H,ne)})});let j=b.map(async(H,se)=>{let ne,D;try{[ne,D]=await qt([k,Y])}catch{return H.subscription={phase:"closed"},Oe(H),Qe}if(_())return H.subscription={phase:"closed"},Oe(H),Qe;let W;try{W=await H.relayP}catch(Z){return T(H,Z),Oe(H),Qe}if(_())return H.subscription={phase:"closed"},Oe(H),Qe;H.subscription={phase:"subscribing"};try{let Z=await t(W,ne,D,J(se),ae=>N.then(ge=>ve(ae,(Te,Re)=>Se(Te,ge,Re))),X),ue=ae=>ae.subscription.phase==="closed";return _()||ue(H)?(Z(),H.subscription={phase:"closed"},Oe(H),Qe):(H.subscription={phase:"subscribed",unsub:Z},p==="unconfirmed"&&(p="healthy"),Z)}catch(Z){return H.subscription={phase:"boot-failed"},Oe(H),U(Z),Qe}});return w||qt([k,Y]).then(([H,se])=>{if(_())return;let ne=(W,Z)=>!_()&&W.announce.phase==="active"&&W.gen===Z,D=async(W,Z,ue,ae)=>{if(!ne(Z,ae))return;let ge,Te=Z.initial==="pending";try{ge=await i(W,H,se,X),Z.errors=0,Te&&(Z.initial="succeeded")}catch(Ie){if(_()||Z.announce.phase==="closed")return;if(Z.errors===0&&c.relayConfig?.warnOnRelayFailure!==!1&&Vn(`announce failed - ${vn(Ie,"")}`),Z.errors+=1,Te){Z.initial="failed";let De=b.some(be=>be.initial==="succeeded"),We=Pe>0&&b.every(be=>be.subscription.phase==="boot-failed"||be.announce.phase!=="waiting"&&be.initial!=="pending");!De&&We&&Ze(Ie)}}if(!ne(Z,ae))return;if(typeof ge=="number")R[ue]=ge,Z.intervalMs=ge;else if(typeof ge=="object"&&ge!==null){if("stopAnnouncing"in ge){Z.announce={phase:"closed"};return}Z.intervalMs=ge.nextAnnounceMs,xe||=ge.reannounceOnDisconnect===!0}let Re=Z.attempts++,Ce=lT[Re]??(Re===3&&typeof ge=="object"?qd:void 0),rt=typeof Ce=="number"?Math.min(Z.intervalMs,Ce):Z.intervalMs,q=setTimeout(()=>{Z.announce.phase==="active"&&Z.announce.timer===q&&(Z.announce.timer=null),D(W,Z,ue,ae)},rt);Ut(q),Z.announce.phase==="active"?Z.announce.timer=q:clearTimeout(q)};Ee=()=>{y(b),b.forEach((W,Z)=>{if(W.subscription.phase!=="subscribed"||W.announce.phase==="closed")return;let ue=++W.gen;W.attempts=0,W.announce={phase:"active",timer:null},W.relayP.then(ae=>{ae&&ne(W,ue)&&D(ae,W,Z,ue)},Qe)})},j.forEach((W,Z)=>{let ue=b[Z];ue&&W.then(ae=>{if(_()||ae===Qe||ue.announce.phase!=="waiting")return;let{gen:ge}=ue;ue.announce={phase:"active",timer:null},ue.relayP.then(Te=>{Te&&ne(ue,ge)&&D(Te,ue,Z,ge)},Qe)},Qe)})},Qe),V.setOnScaleTargetsChanged(H=>{if(!_()&&!w)for(let se of H)te(se)}),Yd(r,u).set(a,{phase:"occupied",room:F}),F}catch(N){throw h={phase:"left",relaysStopped:!1},M(),F.leave().catch(Qe),N}})};var hT=6e4,du=(n,e,t,i)=>({kind:e,appId:n.appId,roomId:n.roomId,rootTopic:t,selfTopic:i,peerId:n.peerId}),$d=({defaultConfig:n,steadyAnnounceIntervalMs:e=hT,reannounceOnDisconnect:t=!0,init:i,subscribeTopic:s,publishTopic:r})=>Ry({...n===void 0?{}:{defaultConfig:n},init:i,subscribe:async(o,a,l,c,u,d)=>{let h=!1,p=(f,M)=>{if(!h)try{Promise.resolve(r(o,f,M,du(d,"signal",a,l))).catch(Qe)}catch{}},g=(f,M)=>{if(!h)return c(f,M,p)},x=await s(o,l,g,du(d,"self",a,l)),m;try{m=await s(o,a,g,du(d,"root",a,l))}catch(f){throw h=!0,x(),f}return()=>{h||(h=!0,x(),m())}},announce:async(o,a,l,c)=>{let u=await r(o,a,{peerId:c.peerId},du(c,"announce",a,l));return typeof u=="number"?u:typeof u=="object"&&u!==null?"stopAnnouncing"in u?u:{nextAnnounceMs:u.nextAnnounceMs??e,reannounceOnDisconnect:u.reannounceOnDisconnect??t}:{nextAnnounceMs:e,reannounceOnDisconnect:t}}});var ef=Object.freeze,ms=0xfffffffffffffffffffffffffffffffffffffffffffffffffffffffefffffc2fn,_a=0xfffffffffffffffffffffffffffffffebaaedce6af48a03bbfd25e8cd0364141n,Oy=0x79be667ef9dcbbac55a06295ce870b07029bfcdb2dce28d959f2815b16f81798n,ky=0x483ada7726a3c4655da4fbfc0e1108a8fd17b448a68554199c47d08ffb10d4b8n,fT=ef({p:ms,n:_a,h:1n,a:0n,b:7n,Gx:Oy,Gy:ky}),li=32,Cy=n=>n instanceof Uint8Array||ArrayBuffer.isView(n)&&n.constructor.name==="Uint8Array"&&n.BYTES_PER_ELEMENT===1,Gn=(n,e,t="")=>{if(Cy(n)&&(e===void 0||n.length===e))return n;let i=Cy(n),s=e!==void 0?` of length ${e}`:"",r=i?`length=${n.length}`:`type=${typeof n}`,o=(t?`"${t}" `:"")+"expected Uint8Array"+s+", got "+r;throw i?new RangeError(o):new TypeError(o)},Py=(n,e)=>{if(typeof n!="boolean")throw new TypeError(`"${e}" expected boolean, got type=${typeof n}`);return n},pT=n=>Uint8Array.from(n),Zd=(n,e,t)=>pT(Gn(n,t,e)),zy=(n,e)=>n.toString(16).padStart(e,"0"),mT=Array.from({length:256},(n,e)=>zy(e,2)),Vy=n=>{let e=[],t="";for(let i of Gn(n))e.push(mT[i]),e.length===4096&&(t+=e.join(""),e.length=0);return t+e.join("")},Hy=n=>{let e="hex invalid";if(typeof n!="string")throw new TypeError(e);if(n.length%2||!/^[\da-f]*$/i.test(n))throw new RangeError(e);let t=new Uint8Array(n.length/2);for(let i=0,s=0;i<t.length;i++,s+=2){let r=n.charCodeAt(s),o=n.charCodeAt(s+1);t[i]=((r&15)+(r>>6)*9)*16+(o&15)+(o>>6)*9}return t},Iy=()=>{let n=globalThis?.crypto?.subtle;if(n)return n;throw new Error("crypto.subtle must be defined, consider polyfill")},$r=(...n)=>{let e=0;for(let s of n)e+=Gn(s).length;let t=new Uint8Array(e),i=0;for(let s of n)t.set(s,i),i+=s.length;return t},tf=(n=li)=>{if(typeof n!="number")throw new TypeError('"len" expected number, got '+typeof n);if(!Number.isSafeInteger(n)||n<0)throw new RangeError('"len" expected non-negative safe integer, got '+n);let e=globalThis?.crypto;if(typeof e?.getRandomValues!="function")throw new Error("crypto.getRandomValues must be defined, consider polyfill");return e.getRandomValues(new Uint8Array(n))},gT=BigInt,xa=(n,e,t,i="bad number: out of range")=>{if(typeof n!="bigint")throw new TypeError("bad number: expected bigint, got "+typeof n);if(e<=n&&n<t)return n;throw new RangeError(i)},pt=(n,e=ms)=>(n%=e)>=0n?n:e+n,pu=n=>pt(n,_a),yT=(n,e)=>{if(n===0n)throw new Error("invert: expected non-zero number");if(e<=1n)throw new Error("invert: expected modulus > 1, got "+e);let t=pt(n,e),i=e,s=0n,r=1n;for(;t!==0n;){let a=i/t,l=i-t*a,c=s-r*a;i=t,t=l,s=r,r=c}if(i!==1n)throw new Error("invert: does not exist");return pt(s,e)},Gy=n=>{let e=bT[n];if(typeof e!="function")throw new Error("hashes."+n+" not set");return e},Dy=(n,e,t)=>Gn(Gy(n)(e,t),li,"digest"),Ly=async(n,e,t)=>Gn(await Gy(n)(e,t),li,"digest");var Kd=n=>{if(n instanceof gs)return n;throw new TypeError("Point expected")},Jd="bad point: not on curve",Wy=n=>pt(pt(n*n)*n+7n),Uy=n=>xa(n,0n,ms),va=n=>xa(n,1n,ms),Xy=n=>xa(n,1n,_a),mu=n=>!(n&1n),vT=n=>Uint8Array.of(mu(n)?2:3),qy=n=>{let e=Wy(va(n)),t=1n;for(let i=e,s=(ms+1n)/4n;s>0n;s>>=1n)s&1n&&(t=t*i%ms),i=i*i%ms;if(pt(t*t)!==e)throw new Error("sqrt invalid");return new gs(n,mu(t)?t:pt(-t),1n)},gs=class n{static BASE;static ZERO;X;Y;Z;constructor(e,t,i){this.X=Uy(e),this.Y=va(t),this.Z=Uy(i),ef(this)}static CURVE(){return fT}static fromAffine(e){let{x:t,y:i}=e;return t===0n&&i===0n?Yr:new n(t,i,1n)}static fromBytes(e){Gn(e);let t=e.length,i=e[0],s=fu(e,1,33);try{if(t===33&&(i===2||i===3)){let r=qy(s);return i===3?r.negate():r}if(t===65&&i===4)return new n(s,fu(e,33,65),1n).assertValidity()}catch{throw new Error(Jd)}throw new Error(Jd)}static fromHex(e){return n.fromBytes(Hy(e))}get x(){return this.toAffine().x}get y(){return this.toAffine().y}equals(e){let{X:t,Y:i,Z:s}=this,{X:r,Y:o,Z:a}=Kd(e);return pt(t*a)===pt(r*s)&&pt(i*a)===pt(o*s)}is0(){return this.Z===0n}negate(){return new n(this.X,pt(-this.Y),this.Z)}double(){return this.add(this)}add(e){let{X:t,Y:i,Z:s}=this,{X:r,Y:o,Z:a}=Kd(e),l=0n,c=7n,u=0n,d=0n,h=0n,p=pt(c*3n),g=pt(t*r),x=pt(i*o),m=pt(s*a),f=pt(t+i),M=pt(r+o);f=pt(f*M),M=pt(g+x),f=pt(f-M),M=pt(t+s);let _=pt(r+a);return M=pt(M*_),_=pt(g+m),M=pt(M-_),_=pt(i+s),u=pt(o+a),_=pt(_*u),u=pt(x+m),_=pt(_-u),h=pt(l*M),u=pt(p*m),h=pt(u+h),u=pt(x-h),h=pt(x+h),d=pt(u*h),x=pt(g+g),x=pt(x+g),m=pt(l*m),M=pt(p*M),x=pt(x+m),m=pt(g-m),m=pt(l*m),M=pt(M+m),g=pt(x*M),d=pt(d+g),g=pt(_*M),u=pt(f*u),u=pt(u-g),g=pt(f*x),h=pt(_*h),h=pt(h+g),new n(u,d,h)}subtract(e){return this.add(Kd(e).negate())}multiply(e,t=!0){if(Py(t,"safe"),!t&&e===0n)return Yr;if(Xy(e),e===1n)return this;if(this.equals(Kr))return CT(e).p;let i=Yr,s=Yr,r=this;for(let o=0;t?o<256:e>0n;o++)e&1n?i=i.add(r):t&&(s=s.add(r)),r=r.double(),e>>=1n;return i}multiplyUnsafe(e){return this.multiply(e,!1)}toAffine(){let{X:e,Y:t,Z:i}=this;if(i===0n)return{x:0n,y:0n};if(i===1n)return{x:e,y:t};let s=yT(i,ms);if(pt(i*s)!==1n)throw new Error("inverse invalid");return{x:pt(e*s),y:pt(t*s)}}assertValidity(){if(this.is0())throw new RangeError("bad point: ZERO");let{x:e,y:t}=this.toAffine();if(va(e),va(t),pt(t*t)!==Wy(e))throw new RangeError(Jd);return this}toBytes(e=!0){Py(e,"isCompressed");let{x:t,y:i}=this.assertValidity().toAffine(),s=qi(t);return e?$r(vT(i),s):$r(Uint8Array.of(4),s,qi(i))}toHex(e){return Vy(this.toBytes(e))}},Kr=new gs(Oy,ky,1n),Yr=new gs(0n,1n,0n);gs.BASE=Kr;gs.ZERO=Yr;var _T=(n,e,t)=>Kr.multiply(e,!1).add(n.multiply(t,!1)).assertValidity(),Xs=n=>gT("0x"+(Vy(n)||"0")),fu=(n,e,t)=>Xs(n.subarray(e,t)),qi=n=>Hy(zy(xa(n,0n,2n**256n),li*2)),xT=n=>{let e=Xs(Gn(n,li,"secret key"));return xa(e,1n,_a,"invalid secret key: outside of range")};var Fy="SHA-256",bT={hmacSha256Async:async(n,e)=>{Gn(n,void 0,"key");let t=Iy(),i=Zd(e,"message");try{let s={name:"HMAC",hash:Fy,length:n.length*8},r=await t.importKey("raw",n,s,!1,["sign"]);return new Uint8Array(await t.sign("HMAC",r,i))}finally{i.fill(0)}},hmacSha256:void 0,sha256Async:async n=>new Uint8Array(await Iy().digest(Fy,Gn(n,void 0,"message"))),sha256:void 0};var ST=n=>{if(n=n===void 0?tf(48):n,Gn(n),n.length<48||n.length>1024)throw new RangeError("expected 48-1024b");let e=pt(Xs(n),_a-1n);return qi(e+1n)},MT=n=>e=>{let t=ST(e);return{secretKey:t,publicKey:n(t)}};var Yy=n=>Uint8Array.from("BIP0340/"+n,e=>e.charCodeAt(0)),jd=(n,...e)=>{let t=Dy("sha256",Yy(n));return Dy("sha256",$r(t,t,...e))},Qd=(n,...e)=>Ly("sha256Async",Yy(n)).then(t=>Ly("sha256Async",$r(t,t,...e))),nf=n=>{let e=xT(n),t=Kr.multiply(e),{x:i,y:s}=t.assertValidity().toAffine(),r=mu(s)?e:pu(-e),o=qi(i);return{d:r,px:o}},sf=n=>pu(Xs(n)),$y=(...n)=>sf(jd("challenge",...n)),Ky=async(...n)=>sf(await Qd("challenge",...n)),Jy=n=>nf(n).px,wT=MT(Jy),Zy=(n,e,t)=>{let i=Zd(n,"message"),{px:s,d:r}=nf(e);return{m:i,px:s,d:r,a:Zd(t,"auxRand",li)}},jy=n=>{let e=sf(n);if(e===0n)throw new Error("sign failed: k is zero");let{px:t,d:i}=nf(qi(e));return{rx:t,k:i}},Qy=(n,e,t,i)=>$r(e,qi(pu(n+t*i))),e0="invalid signature produced",TT=(n,e,t=tf(li))=>{let{m:i,px:s,d:r,a:o}=Zy(n,e,t),a=qi(r^Xs(jd("aux",o))),{rx:l,k:c}=jy(jd("nonce",a,s,i)),u=Qy(c,l,$y(l,s,i),r);if(!n0(u,i,s))throw new Error(e0);return u},ET=async(n,e,t=tf(li))=>{let{m:i,px:s,d:r,a:o}=Zy(n,e,t),a=qi(r^Xs(await Qd("aux",o))),{rx:l,k:c}=jy(await Qd("nonce",a,s,i)),u=Qy(c,l,await Ky(l,s,i),r);if(!await i0(u,i,s))throw new Error(e0);return u},AT=(n,e)=>n instanceof Promise?n.then(e):e(n),t0=(n,e,t,i)=>{let s=Gn(n,64,"signature"),r=Gn(e,void 0,"message"),o=Gn(t,li,"publicKey"),a,l,c,u;try{let d=Xs(o);a=qy(d),l=va(fu(s,0,li)),c=Xy(fu(s,li,64)),u=$r(qi(l),o,r)}catch{return!1}return AT(i(u),d=>{try{let{x:h,y:p}=_T(a,c,pu(-d)).toAffine();return!(!mu(p)||h!==l)}catch{return!1}})},n0=(n,e,t)=>t0(n,e,t,$y),i0=async(n,e,t)=>t0(n,e,t,Ky),rf=ef({keygen:wT,getPublicKey:Jy,sign:TT,verify:n0,signAsync:ET,verifyAsync:i0}),RT=()=>{let n=[],e=Kr,t=e;for(let i=0;i<33;i++){t=e,n.push(t);for(let s=1;s<128;s++)t=t.add(e),n.push(t);e=t.double()}return n},Ny,By=(n,e)=>{let t=e.negate();return n?t:e},CT=n=>{let e=Ny||(Ny=RT()),t=Yr,i=Kr;for(let s=0;s<33;s++){let r=Number(n&255n);n>>=8n,r>128&&(r-=256,n+=1n);let o=s*128,a=o+Math.abs(r)-1,l=s%2!==0,c=r<0;r===0?i=i.add(By(l,e[o])):t=t.add(By(c,e[a]))}if(n!==0n)throw new Error("invalid wnaf");return{p:t,f:i}};var PT="EVENT",IT=60,s0=Uint8Array.prototype.toHex,of=typeof s0=="function"?n=>s0.call(n):n=>Array.from(n,e=>e.toString(16).padStart(2,"0")).join(""),r0=()=>Math.floor(Date.now()/1e3),o0=()=>Math.max(0,r0()-IT),af=()=>{let{secretKey:n,publicKey:e}=rf.keygen();return{secretKey:n,pubkey:of(e)}},cf=n=>{let e=2166136261;for(let t=0;t<n.length;t++)e=Math.imul(e^n.charCodeAt(t),16777619);return(e>>>0)%1e4+2e4},a0=async(n,e,t)=>{let i={kind:cf(n),tags:[["x",n]],created_at:r0(),content:e,pubkey:t.pubkey},s=new Uint8Array(await crypto.subtle.digest("SHA-256",Ht(Pt([0,i.pubkey,i.created_at,i.kind,i.tags,i.content]))));return Pt([PT,{...i,id:of(s),sig:of(await rf.signAsync(s,t.secretKey))}])};var DT=n=>{throw Ne(`unreachable: ${String(n)}`)},Jr=n=>(n!==null&&clearTimeout(n),null),gu=wd(n=>n.socket,n=>{ff(n),n.close?.()}),LT=5,c0=250,Zr=6e4,l0=9e5,uf=5333,ba=new Map,jr=new WeakMap,hf=Md(),Un=new WeakMap,u0=(n,e)=>`${n}\0${e}`,UT=n=>{let e=ba.get(n);return e?e.signer??=af():af()},Sa=n=>{let e=jr.get(n);if(!e)return{phase:"healthy"};if(e.phase==="cooldown"&&Date.now()>=e.untilMs){let t={phase:"probation",lastDelayMs:e.delayMs};return jr.set(n,t),t}return e},FT=n=>{let e=Sa(n);switch(e.phase){case"retired":return l0;case"healthy":{let t=Zr;return jr.set(n,{phase:"cooldown",delayMs:t,untilMs:Date.now()+t}),t}case"cooldown":case"probation":{let t=e.phase==="cooldown"?e.delayMs:e.lastDelayMs,i=Math.min(Math.max(Zr,t*2),l0);return jr.set(n,{phase:"cooldown",delayMs:i,untilMs:Date.now()+i}),i}default:return DT(e)}},NT=n=>{Sa(n).phase==="probation"&&jr.set(n,{phase:"healthy"})},d0=n=>{let e=Sa(n);return e.phase==="cooldown"?Math.max(0,e.untilMs-Date.now()):0},lf=n=>({nextAnnounceMs:n}),BT={stopAnnouncing:!0},OT=n=>Sa(n).phase==="retired"?!1:(jr.set(n,{phase:"retired"}),gu.evict(n),ff(n),n.close?.(),!0),df=n=>{n.flushWaiters.forEach(e=>e()),n.flushWaiters.clear()},ff=n=>{let e=Un.get(n);e&&(e.flushTimer=Jr(e.flushTimer),e.retryTimer=Jr(e.retryTimer),e.sync={phase:"unsynced"},df(e),Un.delete(n))},kT=(n,e,t)=>{let i=Un.get(n);i||(i={subIds:[],topics:new Map,flushTimer:null,flushWaiters:new Set,sync:{phase:"unsynced"},retryTimer:null,retryMs:uf},Un.set(n,i));let s=i.topics.get(e),r=!s;s||(s=new Set,i.topics.set(e,s)),s.add(t),(r||i.sync.phase==="unsynced")&&f0(n,i)},zT=(n,e,t)=>{let i=Un.get(n);if(!i)return!1;let s=i.topics.get(e);return!s||!s.delete(t)?!1:s.size>0?!0:(i.topics.delete(e),delete hf.forRelay(n)[e],i.topics.size===0?(i.subIds.forEach(r=>n.send(Pt(["CLOSE",r]))),ff(n),!0):(f0(n,i),!0))},f0=(n,e)=>{e.flushTimer===null&&(e.flushTimer=setTimeout(()=>{e.flushTimer=null;try{p0(n)}finally{df(e)}},0))},VT=n=>{let e=Un.get(n);return!e||e.flushTimer===null?Promise.resolve():new Promise(t=>{e.flushWaiters.add(t)})},p0=n=>{let e=Un.get(n);if(!e||e.topics.size===0)return;e.flushTimer=Jr(e.flushTimer),e.retryTimer=Jr(e.retryTimer);let t=[...e.topics.keys()],i=[],s=o0();for(let a=0;a<t.length;a+=c0)i.push(t.slice(a,a+c0));for(;e.subIds.length>i.length;){let a=e.subIds.pop();a&&n.send(Pt(["CLOSE",a]))}let r=new Set,o=Date.now();i.forEach((a,l)=>{let c=e.subIds[l]??=hs(64);r.add(c),n.send(Pt(["REQ",c,{kinds:[...new Set(a.map(cf))],since:s,"#x":a}]))}),e.sync={phase:"awaiting-eose",pendingSubIds:r,requestedAt:o},df(e)},m0=n=>{let e=Un.get(n);if(e&&e.topics.size>0&&!n.isClosed){if(d0(n)>0){v0(n,!0);return}p0(n),g0(n)}},g0=n=>{Object.entries(hf.forRelay(n)).forEach(([e,{payload:t,getSigner:i}])=>{y0(n,e,t,!0,i)})},h0=(n,e)=>{let t=Sa(n);if(t.phase==="retired"||n.isClosed)return e?BT:void 0;let i=t.phase==="cooldown"?Math.max(0,t.untilMs-Date.now()):0;return i>0||n.socket?.readyState!==1?e?lf(Math.max(Zr,i)):void 0:null},y0=async(n,e,t,i,s)=>{let r=h0(n,i);if(r!==null)return r;let o=await a0(e,i?Pt({...En(t),nonce:hs(8)}):t,s()),a=h0(n,i);return a!==null?a:i&&!Un.get(n)?.topics.has(e)?lf(Zr):(n.send(o),i?lf(Zr):void 0)},v0=(n,e)=>{let t=Un.get(n);if(!t||t.topics.size===0||n.isClosed||t.retryTimer!==null&&!e)return;let i=e?d0(n):t.retryMs;t.retryMs=Math.min(t.retryMs*2,Zr),t.sync.phase==="synced"&&(t.sync={phase:"unsynced"}),t.retryTimer=Jr(t.retryTimer),t.retryTimer=setTimeout(()=>{t.retryTimer=null,m0(n)},Math.max(i,uf)),Ut(t.retryTimer)},_0=$d({init:n=>bd(n,HT,LT,!0).map(e=>{let t=gu.register(e,()=>{let i=Sd(e,s=>{let r=En(s);if(!Array.isArray(r))return;let[o,a,l,c]=r;if(o!=="EVENT"){if(o==="CLOSED"&&!Un.get(i)?.subIds.includes(a))return;let u=`${Xn}: relay failure from ${i.url} - `,d=o==="CLOSED"&&typeof l=="string"?l:c,h=o==="OK"&&l===!1,p=(h||o==="CLOSED")&&d?.startsWith("rate-limited:"),g=h&&d?.startsWith("duplicate:"),x=d&&/^(blocked|restricted|auth-required|pow):/.test(d);if(o==="OK"&&l===!0&&NT(i),(h||o==="CLOSED")&&x&&!OT(i))return;if(p)FT(i);else if(o==="EOSE"){let m=Un.get(i);if(m&&m.sync.phase==="awaiting-eose"&&m.sync.pendingSubIds.delete(a)&&m.sync.pendingSubIds.size===0){let{requestedAt:f}=m.sync;m.retryTimer=Jr(m.retryTimer),m.retryMs=uf,m.sync={phase:"synced"},Date.now()-f>=1e3&&g0(i)}}o==="CLOSED"&&!x&&v0(i,!!p),!g&&n.relayConfig?.warnOnRelayFailure!==!1&&(o==="NOTICE"?console.warn(u+a):(h||o==="CLOSED")&&console.warn(u+d));return}if(l&&typeof l=="object"&&"content"in l){let u=Un.get(i);if(u?.subIds.includes(a)&&l.tags){let d=l.tags.find(h=>Array.isArray(h)&&h[0]==="x");if(d?.[1]){let h=d[1];u.topics.get(h)?.forEach(p=>{p(h,l.content)})}}}},()=>m0(i));return i});return gu.lease(t,t.ready)}),subscribeTopic:(n,e,t,i)=>{let s=u0(i.rootTopic,i.selfTopic),r=ba.get(s);r?r.refs+=1:ba.set(s,{refs:1,signer:null});let o=!1,a=(c,u)=>void t(c,u);kT(n,e,a);let l=()=>{if(o)return;o=!0;let c=ba.get(s);c&&(c.refs<=1?ba.delete(s):c.refs-=1),zT(n,e,a)};return i.kind==="root"?VT(n).then(()=>l):l},publishTopic:(n,e,t,{kind:i,rootTopic:s,selfTopic:r})=>{let o=typeof t=="string"?t:Pt(t),a=u0(s,r),l=()=>UT(a);return i==="announce"&&Un.get(n)?.topics.has(e)&&(hf.forRelay(n)[e]={payload:o,getSigner:l}),y0(n,e,o,i==="announce",l)}}),x0=()=>gu.getSockets(),HT=["wss://bucket.coracle.social","wss://fanfares.nostr1.com","wss://no.str.cr","wss://nostr-01.yakihonne.com","wss://nostr-pub.wellorder.net","wss://nostr.azzamo.net","wss://nostr.chaima.info","wss://nostr.data.haus","wss://nostr.hifish.org","wss://nostr.liberty.fans","wss://nostr.overmind.lol","wss://nostr.sathoarder.com","wss://nostrelay.circum.space","wss://relay.angor.io","wss://relay.ditto.pub","wss://relay.dwadziesciajeden.pl","wss://relay.fundstr.me","wss://relay.guggero.org","wss://relay.masize.com","wss://relay.minibolt.info","wss://relay.mostro.network","wss://relay.nostr.com","wss://relay.nostr.net","wss://relay.nostrhub.fr","wss://relay.notoshi.win","wss://relay.primal.net","wss://relay.snort.social","wss://relay.wavlake.com","wss://soloco.nl","wss://yabu.me"];var b0="ABCDEFGHJKLMNPQRSTUVWXYZ23456789",GT="arc-meridian-v1-",S0=()=>Array.from(crypto.getRandomValues(new Uint8Array(12)),n=>b0[n%32]).join(""),pf=n=>n.match(/.{1,4}/g).join("-");function mf(n){let e=n.split("#room=").at(-1).replace(/[\s-]/g,"").toUpperCase();return e.length===12&&[...e].every(t=>b0.includes(t))?e:""}function WT(n){let e={};for(let i of["h","walk","j","d","u","q"])e[i]=n?.[i]===!0;for(let i of["x","z"])e[i]=Number.isFinite(n?.[i])?Js(n[i],-1,1):0;let t=Math.max(1,Math.hypot(e.x,e.z));return e.x/=t,e.z/=t,e}var yu=class{constructor(e,t,i){this.host=e,this.code=t,this.cb=i;let s=this.session=_0({appId:"ancient-arc-play-2026-v1",identity:"none",password:t,maxUsers:2,maxReceiveBytes:16384,relayConfig:{urls:["wss://bucket.coracle.social","wss://nostr.hifish.org","wss://nostr.sathoarder.com","wss://relay.primal.net"]}},GT+t),r=this.wire=s.makeAction("pair"),o=a=>r.send(a).catch(()=>{});e?queueMicrotask(()=>{this.dead||this.cb.ready()}):this.timeout=setTimeout(()=>this.fail("No host responded. Check the code or try another network."),36e3),s.onPeerJoin(({peerId:a})=>{!e&&!this.online&&o({type:"join",version:1})}),s.onPeerLeave(({peerId:a})=>{a===this.partner&&this.fail("Partner left the room. The host keeps the last checkpoint.")}),s.onError(a=>{!this.online&&a.code==="relay-failed"&&!this.retry&&(this.cb.status("Reconnecting to matchmaking\u2026"),this.retry=setTimeout(()=>{this.retry=null,!(this.online||this.dead)&&(Object.values(x0()).some(l=>l.readyState===1)?e?this.cb.ready():this.cb.status("Connecting to the host\u2026"):this.fail("Matchmaking is unreachable. Check your network and try again."))},14e3))}),r.onMessage((a,{peerId:l})=>{if(!(this.dead||!a||typeof a!="object"||this.partner&&this.partner!==l)){if(!this.online){if(e?a.type!=="join"||a.version!==1:a.type!=="welcome")return;clearTimeout(this.timeout),clearTimeout(this.retry),this.partner=l,this.online=!0,this.last=performance.now(),e&&o({type:"welcome"}),this.cb.start(),this.timer=setInterval(()=>{performance.now()-this.last>24e3?this.fail("Partner disconnected. The host keeps the last checkpoint."):this.send({type:"alive"})},3e3);return}if(this.last=performance.now(),this.host&&a.type==="input"){let c=this.input||{},u=WT(a.i);for(let d of["j","d","u","q"])u[d]=u[d]||c[d]||!1;this.input=u,this.inputTime=this.last}!this.host&&a.type==="world"&&Number.isInteger(a.s?.n)&&a.s.n>=0&&a.s.n<=36&&a.s.ps?.length===2&&this.cb.state(a.s)}})}send(e){return this.online?(this.wire.send(e,{target:this.partner}).catch(()=>{}),!0):!1}read(){if(!this.input||performance.now()-this.inputTime>450)return{x:0,z:0};let e=this.input;return this.input={...e,j:!1,u:!1,d:!1,q:!1},e}fail(e){this.dead||(this.close(),this.cb.fail(e))}close(){this.dead=!0,this.online=!1,clearTimeout(this.timeout),clearTimeout(this.retry),clearInterval(this.timer),this.session.leave().catch(()=>{})}};var _f="meridian-browser-v1",Yt="menu",Yi=Tm(),xi,xn,vu,M0=0,gf=0,Ma=0,yf="",vf="",_u=0,qs=ft("modal"),w0=()=>Yt!=="menu"&&!qs.open,Ys=Em(()=>Yt,w0,E0),XT=()=>({x:0,z:0});function T0(){try{let n=JSON.parse(localStorage.getItem(_f));if(Number.isInteger(n?.slot)&&n.slot>=0&&n.slot<=72&&Number.isFinite(n.elapsed))return n}catch{}return{slot:0,elapsed:0}}function qT(n){if(Yt!=="join")try{localStorage.setItem(_f,JSON.stringify({slot:n.n*2+Number(n.cross),elapsed:n.elapsed}))}catch{}}function xu(){document.body.classList.toggle("touch",Yi),document.body.classList.toggle("split",Yt==="local"),ft("touchBtn").setAttribute("aria-pressed",Yi),document.querySelectorAll("svg").forEach(n=>n.setAttribute("viewBox","0 0 24 24"))}xu();ft("touchBtn").onclick=()=>{Ys.clear(),document.exitPointerLock?.(),Yi=!Yi,xu()};ft("full").onclick=async()=>{let n=document.documentElement;try{if(document.fullscreenElement||document.webkitFullscreenElement)await(document.exitFullscreen||document.webkitExitFullscreen).call(document);else if(n.requestFullscreen||n.webkitRequestFullscreen)await(n.requestFullscreen||n.webkitRequestFullscreen).call(n);else throw Error("No fullscreen API")}catch{wa("Fullscreen","<p>This browser controls fullscreen. On iPhone, use Share \u2192 Add to Home Screen and launch the game from its icon. On desktop, try F11.</p>")}};function wa(n,e,t=[]){Ys.clear(),document.exitPointerLock?.(),ft("body").innerHTML="<h2>"+n+"</h2>"+e;for(let[i,s]of t){let r=document.createElement("button");r.textContent=i,r.onclick=()=>{qs.close(),s()},ft("body").append(r)}qs.open||qs.showModal()}ft("close").onclick=()=>qs.close();qs.onclose=()=>{Ys.clear(),gf=performance.now()};ft("helpBtn").onclick=()=>wa("How to play","<p>Stand together on the red and blue plates. Follow the gold arrows when the path opens. Both players must reach the green crystal.</p><table><tr><th>Action</th><th>Red</th><th>Blue</th></tr><tr><td>Move</td><td>WASD</td><td>Arrows</td></tr><tr><td>Jump</td><td>Space</td><td>Num 1 / R Alt</td></tr><tr><td>Dash</td><td>Left Ctrl</td><td>Right Ctrl</td></tr><tr><td>Use</td><td>E</td><td>Enter</td></tr><tr><td>View</td><td>Tab</td><td>Num 9</td></tr><tr><td>Recall</td><td>Q</td><td>Num 7</td></tr><tr><td>Look</td><td>Mouse</td><td>Num 4/6/8/2</td></tr><tr><td>Recenter</td><td>R</td><td>Num 5</td></tr></table><p>Online, either key set controls your character. Hold jump to glide. On touch, move with the stick and swipe the scene to look. Back returns you to a checkpoint. View toggles the puzzle map. Click the game to capture your mouse. Escape releases it.</p>");ft("menuBtn").onclick=E0;function E0(){if(Yt==="menu")return;let n=[];Yt!=="join"&&xn.s.b&&n.push(["Reset this puzzle",()=>xn.reset()]),Yt==="host"&&n.push(["Copy invite link",R0]),n.push([Yt==="local"?"Return to lobby":"Leave room",Ta]),wa("The Meridian","<p>"+(Yt==="local"?"Local split-screen is paused.":"Your partner can keep playing while this menu is open.")+" Progress saves after each puzzle and crossing.</p>",n)}function Ta(){Yt="menu",Ys.clear(),document.exitPointerLock?.(),xi?.close(),xi=null,location.hash&&history.replaceState(null,"",location.pathname+location.search),ft("hud").hidden=ft("menuBtn").hidden=ft("room").hidden=!0,ft("home").hidden=ft("shade").hidden=ft("lobby").hidden=ft("helpBtn").hidden=!1;let n=T0();ft("new").hidden=!n.slot,ft("resume").textContent=n.slot?"Continue  \xB7  "+(n.slot===72?"Sun Gate":"Court "+(Math.floor(n.slot/2)+1)+" of 36"):"Two players  \xB7  36 trials  \xB7  One Sun Gate",xn?.enter(0,!1,0),xu(),vu?.invalidate()}ft("new").onclick=()=>wa("Restart the climb?","<p>This clears your saved checkpoint on this browser.</p>",[["Clear checkpoint",()=>{try{localStorage.removeItem(_f)}catch{}Ta()}]]);function A0(n){let e=T0();Yt=n,yf="",vf="",Ma=0,_u=performance.now(),n!=="join"&&xn.enter(Math.floor(e.slot/2),e.slot%2===1,e.elapsed),ft("hud").hidden=ft("menuBtn").hidden=!1,ft("lobby").hidden=ft("shade").hidden=!0,xl.forEach((t,i)=>{t.hidden=Yt!=="local"&&i!==(Yt==="host"?0:1),ls(i)}),xu(),Ys.clear(),vu.invalidate()}ft("local").onclick=()=>A0("local");function ys(n){ft("status").textContent=n}function xf(n,e=""){ft("home").hidden=!0,ft("room").hidden=!1,ft("roomTitle").textContent=n?"Your room":"Join a room",ft("code").readOnly=n,ft("code").value=e?pf(e):"",ft("connect").textContent=n?"Copy invite link":"Join game",ft("connect").disabled=n,ys(n?"Opening a room\u2026":"Enter a code or paste an invite link. The host plays red and you play blue."),!n&&!e&&ft("code").focus()}async function R0(){let n=location.origin+location.pathname+"#room="+xi.code;try{await navigator.clipboard.writeText(n),ys("Link copied. Keep this tab open while your partner joins.")}catch{ft("code").select(),ys("Share the selected code with your partner.")}}function C0(n,e){ft("connect").disabled=!0,ys(n?"Opening a room\u2026":"Connecting to the host\u2026");let t=i=>{if(xi?.close(),Yt!=="menu"){Ta(),wa("Room closed","<p>"+i+"</p>");return}n&&(ft("connect").textContent="Try again"),ys(i),ft("connect").disabled=!1};try{xi=new yu(n,e,{status:ys,ready(){ft("connect").disabled=!1,ys("Waiting for your partner. Share the link or code and leave this tab open.")},start(){A0(n?"host":"join")},state(i){_u=performance.now();let s=xn.s;if(s.n===i.n&&s.cross===i.cross){let r=s.ps[1],o=i.ps[1];Math.hypot(r.x-o.x,r.z-o.z)<2.6&&!o.back&&(o.x+=(r.x-o.x)*.52,o.z+=(r.z-o.z)*.52)}xn.s=i},fail:t})}catch{t("This browser could not open WebRTC. Try a recent Chrome, Firefox, Edge or Safari browser.")}}ft("host").onclick=()=>{let n=S0();xf(!0,n),C0(!0,n)};ft("join").onclick=()=>xf(!1);ft("back").onclick=Ta;ft("room").onsubmit=n=>{if(n.preventDefault(),ft("code").readOnly){xi&&!xi.dead?R0():ft("host").click();return}let e=mf(ft("code").value.trim());if(!e){ys("Enter a 12-character room code or an invite link.");return}ft("code").value=pf(e),C0(!1,e)};var YT=n=>n.n===36?"Sun Gate":String(n.n+1).padStart(2,"0")+" / 36   \xB7   "+(n.cross?"Crossing":xn.d.title);function $T(){let{s:n,d:e}=xn,t=n.n+"-"+n.cross;t!==yf&&(ls(0),ls(1),yf=t),ft("objective").querySelector("small").textContent=n.done?"Climb complete":YT(n),ft("objective").querySelector("strong").textContent=Yt==="join"&&performance.now()-_u>2700?"Waiting for host\u2026":xn.hint(),ft("progress").style.width=100*(n.n+Number(n.cross))/36+"%",ft("record").textContent=n.b?.log.join(`
`)||"",xl.forEach((i,s)=>{if(i.hidden)return;let r=n.ps[s],o=s&&Yt==="local",a=n.b,l=r.back>0?"Back at checkpoint":r.arrived?"Waiting for partner":n.done?"Open the menu to return":n.n===36?"":n.cross?Yi?"":(o?"Num 1":"Space")+"  jump  \xB7  Hold to glide":e.kind===0?Yi?"":"P"+(s+1)+"  \xB7  "+(s?"Blue":"Red"):a&&Tu(r,e,a)>=0?Yi?"":(o?"Enter":"E")+"  use":"";!Yi&&a&&(l+=(l?"   /   ":"")+(o?"Num 9":"Tab")+"  view   \xB7   "+(o?"Num 7":"Q")+"  recall"),i.querySelector(".keys").textContent=l,i.querySelector(".view").hidden=!a,i.querySelector(".use").hidden=!a||!e.kind,i.querySelector(".view").textContent=ri[s].top?"3D":"View"})}function KT(n,e){if(Yt==="menu"||qs.open&&Yt==="local")return;let t=w0()?Ys.read(Yt==="join"?1:0,n):XT();if(Yt==="join"){let r=JSON.stringify(t);if((e>=Ma||vf!==r&&(t.j||t.d||t.u||t.q||!t.x&&!t.z))&&(xi.send({type:"input",i:t}),vf=r,Ma=e+33),xn.s.done||e-_u>750)return}else var i=Yt==="local"?Ys.read(1,n):xi.read();let s=Math.ceil(n*80);for(let r=0;r<s;r++){Yt==="join"?(xn.s.time+=n/s,xn.move(1,t,n/s)):xn.tick(n/s,[t,i]);for(let o of[t,i])o&&(o.j=o.d=o.u=o.q=!1)}Yt==="host"&&e>=Ma&&(xi.send({type:"world",s:xn.s}),Ma=e+40)}function P0(n){let e=Math.max(0,Math.min(.12,(n-gf)/1e3));gf=n,M0+=e,KT(e,n),Yt!=="menu"&&$T(),vu.draw(e,M0,Yt,ri,Yi),requestAnimationFrame(P0)}async function JT(){let n=mf(location.hash),e=await Sm();xn=new Aa(e.data,0,0,qT),vu=wm(ft("world"),e,xn),Ta(),ft("load").hidden=!0,n&&xf(!1,n),requestAnimationFrame(P0)}JT().catch(n=>{console.error(n),ft("load").textContent="The hall could not open. Check your connection and enable WebGL 2, then reload."});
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
