import{r as u,J as Je,w as _e,a as K,j as P,q as Qe,y as et,z as de,d as pe}from"./index-CUkzZFD_.js";import{u as ue,a as we,_ as tt,J as nt,r as Me,p as De,c as le,e as rt,M as Se,f as ot,F as st}from"./nature-DMMVmht6.js";import{V as I,D as ve,i as te,o as Be,aa as Ie,e as ee,bn as at,ba as fe,k as it,F as Ce,bH as ct,b2 as lt,b8 as ut,bl as Oe,bI as ft,b as Ee,C as Re,h as V,P as mt,G as ht,p as oe}from"./player-state-7AsVchXv.js";const se=new I,be=new I,dt=new I,Ae=new te;function pt(e,t,n){const r=se.setFromMatrixPosition(e.matrixWorld);r.project(t);const o=n.width/2,s=n.height/2;return[r.x*o+o,-(r.y*s)+s]}function vt(e,t){const n=se.setFromMatrixPosition(e.matrixWorld),r=be.setFromMatrixPosition(t.matrixWorld),o=n.sub(r),s=t.getWorldDirection(dt);return o.angleTo(s)>Math.PI/2}function xt(e,t,n,r){const o=se.setFromMatrixPosition(e.matrixWorld),s=o.clone();s.project(t),Ae.set(s.x,s.y),n.setFromCamera(Ae,t);const c=n.intersectObjects(r,!0);if(c.length){const f=c[0].distance;return o.distanceTo(n.ray.origin)<f}return!0}function gt(e,t){if(t instanceof Ie)return t.zoom;if(t instanceof Be){const n=se.setFromMatrixPosition(e.matrixWorld),r=be.setFromMatrixPosition(t.matrixWorld),o=t.fov*Math.PI/180,s=n.distanceTo(r);return 1/(2*Math.tan(o/2)*s)}else return 1}function yt(e,t,n){if(t instanceof Be||t instanceof Ie){const r=se.setFromMatrixPosition(e.matrixWorld),o=be.setFromMatrixPosition(t.matrixWorld),s=r.distanceTo(o),c=(n[1]-n[0])/(t.far-t.near),f=n[1]-c*t.far;return Math.round(c*s+f)}}const xe=e=>Math.abs(e)<1e-10?0:e;function Te(e,t,n=""){let r="matrix3d(";for(let o=0;o!==16;o++)r+=xe(t[o]*e.elements[o])+(o!==15?",":")");return n+r}const wt=(e=>t=>Te(t,e))([1,-1,1,1,1,-1,1,1,1,-1,1,1,1,-1,1,1]),Mt=(e=>(t,n)=>Te(t,e(n),"translate(-50%,-50%)"))(e=>[1/e,1/e,1/e,1,-1/e,-1/e,-1/e,-1,1/e,1/e,1/e,1,1,1,1,1]);function bt(e){return e&&typeof e=="object"&&"current"in e}const Pt=u.forwardRef(({children:e,eps:t=.001,style:n,className:r,prepend:o,center:s,fullscreen:c,portal:f,distanceFactor:l,sprite:g=!1,transform:p=!1,occlude:i,onOcclude:a,castShadow:m,receiveShadow:k,material:h,geometry:F,zIndexRange:d=[16777271,0],calculatePosition:x=pt,as:S="div",wrapperClass:j,pointerEvents:A="auto",...C},E)=>{const{gl:y,camera:b,scene:D,size:v,raycaster:z,events:W,viewport:w}=ue(),[M]=u.useState(()=>document.createElement(S)),_=u.useRef(null),N=u.useRef(null),O=u.useRef(0),L=u.useRef([0,0]),U=u.useRef(null),me=u.useRef(null),J=f?.current||W.connected||y.domElement.parentNode,X=u.useRef(null),ae=u.useRef(!1),ie=u.useMemo(()=>i&&i!=="blending"||Array.isArray(i)&&i.length&&bt(i[0]),[i]);u.useLayoutEffect(()=>{const B=y.domElement;i&&i==="blending"?(B.style.zIndex=`${Math.floor(d[0]/2)}`,B.style.position="absolute",B.style.pointerEvents="none"):(B.style.zIndex=null,B.style.position=null,B.style.pointerEvents=null)},[i]),u.useLayoutEffect(()=>{if(N.current){const B=_.current=Je.createRoot(M);if(D.updateMatrixWorld(),p)M.style.cssText="position:absolute;top:0;left:0;pointer-events:none;overflow:hidden;";else{const R=x(N.current,b,v);M.style.cssText=`position:absolute;top:0;left:0;transform:translate3d(${R[0]}px,${R[1]}px,0);transform-origin:0 0;`}return J&&(o?J.prepend(M):J.appendChild(M)),()=>{J&&J.removeChild(M),B.unmount()}}},[J,p]),u.useLayoutEffect(()=>{j&&(M.className=j)},[j]);const Pe=u.useMemo(()=>p?{position:"absolute",top:0,left:0,width:v.width,height:v.height,transformStyle:"preserve-3d",pointerEvents:"none"}:{position:"absolute",transform:s?"translate3d(-50%,-50%,0)":"none",...c&&{top:-v.height/2,left:-v.width/2,width:v.width,height:v.height},...n},[n,s,c,v,p]),Ue=u.useMemo(()=>({position:"absolute",pointerEvents:A}),[A]);u.useLayoutEffect(()=>{if(ae.current=!1,p){var B;(B=_.current)==null||B.render(u.createElement("div",{ref:U,style:Pe},u.createElement("div",{ref:me,style:Ue},u.createElement("div",{ref:E,className:r,style:n,children:e}))))}else{var R;(R=_.current)==null||R.render(u.createElement("div",{ref:E,style:Pe,className:r,children:e}))}});const Q=u.useRef(!0);we(B=>{if(N.current){b.updateMatrixWorld(),N.current.updateWorldMatrix(!0,!1);const R=p?L.current:x(N.current,b,v);if(p||Math.abs(O.current-b.zoom)>t||Math.abs(L.current[0]-R[0])>t||Math.abs(L.current[1]-R[1])>t){const G=vt(N.current,b);let $=!1;ie&&(Array.isArray(i)?$=i.map(H=>H.current):i!=="blending"&&($=[D]));const ne=Q.current;if($){const H=xt(N.current,b,z,$);Q.current=H&&!G}else Q.current=!G;ne!==Q.current&&(a?a(!Q.current):M.style.display=Q.current?"block":"none");const ce=Math.floor(d[0]/2),Xe=i?ie?[d[0],ce]:[ce-1,0]:d;if(M.style.zIndex=`${yt(N.current,b,Xe)}`,p){const[H,ze]=[v.width/2,v.height/2],he=b.projectionMatrix.elements[5]*ze,{isOrthographicCamera:je,top:Ye,left:Ge,bottom:He,right:Ze}=b,qe=wt(b.matrixWorldInverse),Ke=je?`scale(${he})translate(${xe(-(Ze+Ge)/2)}px,${xe((Ye+He)/2)}px)`:`translateZ(${he}px)`;let Z=N.current.matrixWorld;g&&(Z=b.matrixWorldInverse.clone().transpose().copyPosition(Z).scale(N.current.scale),Z.elements[3]=Z.elements[7]=Z.elements[11]=0,Z.elements[15]=1),M.style.width=v.width+"px",M.style.height=v.height+"px",M.style.perspective=je?"":`${he}px`,U.current&&me.current&&(U.current.style.transform=`${Ke}${qe}translate(${H}px,${ze}px)`,me.current.style.transform=Mt(Z,1/((l||10)/400)))}else{const H=l===void 0?1:gt(N.current,b)*l;M.style.transform=`translate3d(${R[0]}px,${R[1]}px,0) scale(${H})`}L.current=R,O.current=b.zoom}}if(!ie&&X.current&&!ae.current)if(p){if(U.current){const R=U.current.children[0];if(R!=null&&R.clientWidth&&R!=null&&R.clientHeight){const{isOrthographicCamera:G}=b;if(G||F)C.scale&&(Array.isArray(C.scale)?C.scale instanceof I?X.current.scale.copy(C.scale.clone().divideScalar(1)):X.current.scale.set(1/C.scale[0],1/C.scale[1],1/C.scale[2]):X.current.scale.setScalar(1/C.scale));else{const $=(l||10)/400,ne=R.clientWidth*$,ce=R.clientHeight*$;X.current.scale.set(ne,ce,1)}ae.current=!0}}}else{const R=M.children[0];if(R!=null&&R.clientWidth&&R!=null&&R.clientHeight){const G=1/w.factor,$=R.clientWidth*G,ne=R.clientHeight*G;X.current.scale.set($,ne,1),ae.current=!0}X.current.lookAt(B.camera.position)}});const ke=u.useMemo(()=>({vertexShader:p?void 0:`
          /*
            This shader is from the THREE's SpriteMaterial.
            We need to turn the backing plane into a Sprite
            (make it always face the camera) if "transfrom"
            is false.
          */
          #include <common>

          void main() {
            vec2 center = vec2(0., 1.);
            float rotation = 0.0;

            // This is somewhat arbitrary, but it seems to work well
            // Need to figure out how to derive this dynamically if it even matters
            float size = 0.03;

            vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
            vec2 scale;
            scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
            scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );

            bool isPerspective = isPerspectiveMatrix( projectionMatrix );
            if ( isPerspective ) scale *= - mvPosition.z;

            vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale * size;
            vec2 rotatedPosition;
            rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
            rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
            mvPosition.xy += rotatedPosition;

            gl_Position = projectionMatrix * mvPosition;
          }
      `,fragmentShader:`
        void main() {
          gl_FragColor = vec4(0.0, 0.0, 0.0, 0.0);
        }
      `}),[p]);return u.createElement("group",tt({},C,{ref:N}),i&&!ie&&u.createElement("mesh",{castShadow:m,receiveShadow:k,ref:X},F||u.createElement("planeGeometry",null),h||u.createElement("shaderMaterial",{side:ve,vertexShader:ke.vertexShader,fragmentShader:ke.fragmentShader})))}),$e=e=>({y:0,vy:0,yaw:e,spin:0,pitch:0,vPitch:0,roll:0,vRoll:0,time:0}),kt=1/120,zt=e=>Math.atan2(Math.sin(e),Math.cos(e));function jt(e,t,n){let r=Math.min(n,.1);const o=t.seed??0;for(;r>1e-6;){const s=Math.min(kt,r);r-=s,e.time+=s;const c=e.time+o*7,f=t.rest??0,l=f<0?.35:1,g=f+l*(.016*Math.sin(c*1.19)+.006*Math.sin(c*1.93+1.3));e.vy+=((g-e.y)*24-e.vy*5.5)*s,e.y+=e.vy*s;const[p,i]=t.held?[260,30]:[51,11.6],a=e.spin;e.spin+=(zt(t.yaw-e.yaw)*p-e.spin*i)*s,e.yaw+=e.spin*s;const m=(e.spin-a)/s,k=.035*(t.lean?.z??0)+.011*Math.sin(c*.83),h=-.035*(t.lean?.x??0)+.012*Math.sin(c*.61+2);e.vPitch+=((k-e.pitch)*30-e.vPitch*4.4-Math.min(9,Math.abs(m))*.018)*s,e.vRoll+=((h-e.roll)*30-e.vRoll*4.4+Math.max(-14,Math.min(14,m))*.055)*s,e.pitch+=e.vPitch*s,e.roll+=e.vRoll*s}return e}function Ne(e,t=1){e.vy-=.44*t}function St(e,t,n=0){Object.assign(e,$e(t),{y:n})}const Ct=(e,t)=>({turn:e*(1-Math.exp(-2.1*t))/2.1,spin:e*Math.exp(-2.1*t)});function Vt(e,t=9,n=15){const r=Me(e*7919+13);for(let a=0;a<8;a++)r();const o=Array.from({length:n},()=>{const a=r()*1.9-.95,m=r()*Math.PI*2,k=Math.sqrt(1-a*a);return{n:new I(Math.cos(m)*k,a,Math.sin(m)*k),d:.62+r()*.36}}),s=new at(1,t);s.deleteAttribute("uv"),s.deleteAttribute("normal");const c=nt(s,1e-4),f=c.attributes.position,l=new I,[g,p,i]=[r()*9,r()*9,r()*9];for(let a=0;a<f.count;a++){l.fromBufferAttribute(f,a).normalize();let m=0;for(const{n:h,d:F}of o){const d=l.dot(h);d>.05&&(m+=(d/F)**22)}let k=1/Math.max(1,m)**(1/22);k*=1+.035*Math.sin(l.x*9+g+3*Math.sin(l.y*6+p))*Math.cos(l.z*8+i)+.014*Math.sin(l.y*27+g)*Math.sin(l.x*23+l.z*19+p),f.setXYZ(a,l.x*k,l.y*k,l.z*k)}return c.computeVertexNormals(),c}const Et=`
  varying vec3 wPos; varying vec3 wNor; varying float wKey;
  vec3 triWeight(vec3 n){vec3 w=pow(abs(n),vec3(5.));return w/(w.x+w.y+w.z);}
  vec4 tri(sampler2D t,vec3 p,vec3 w){return texture2D(t,p.zy)*w.x+texture2D(t,p.xz)*w.y+texture2D(t,p.xy)*w.z;}
  vec3 triNormal(sampler2D t,vec3 p,vec3 w,vec3 n,float k){
    vec3 a=texture2D(t,p.zy).xyz*2.-1.,b=texture2D(t,p.xz).xyz*2.-1.,c=texture2D(t,p.xy).xyz*2.-1.;
    a=vec3(a.xy*k+n.zy,n.x);b=vec3(b.xy*k+n.xz,n.y);c=vec3(c.xy*k+n.xy,n.z);
    return normalize(a.zyx*w.x+b.xzy*w.y+c.xyz*w.z);
  }
`;function Fe(e,t){const{key:n,color:r,scale:o=.42,bump:s=1,roughness:c=.94,paint:f="",glow:l="",uniforms:g,declare:p="",framed:i}=t,a=new ee({color:r,roughness:c});return i&&(a.defines={...a.defines,FRAMED:""}),a.customProgramCacheKey=()=>"stone-"+n,a.onBeforeCompile=m=>{Object.assign(m.uniforms,{rockMap:{value:e.map},rockN:{value:e.normalMap}},g),m.vertexShader=`varying vec3 wPos; varying vec3 wNor; varying float wKey;
      #ifdef FRAMED
        attribute vec3 lp; attribute vec2 turn; varying vec2 vTurn;
      #endif
      `+m.vertexShader.replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
        mat4 place=modelMatrix;
        wKey=0.;
        #ifdef USE_INSTANCING
          place=modelMatrix*instanceMatrix;
          wKey=fract(instanceMatrix[3].x*.37+instanceMatrix[3].z*.71);
        #endif
        wPos=(place*vec4(transformed,1.)).xyz;
        mat3 spun=mat3(place);
        spun[0]/=dot(spun[0],spun[0]);spun[1]/=dot(spun[1],spun[1]);spun[2]/=dot(spun[2],spun[2]);
        wNor=normalize(spun*objectNormal);
        #ifdef FRAMED
          vTurn=turn;wPos=lp;
          wNor=vec3(turn.x*wNor.x-turn.y*wNor.z,wNor.y,turn.y*wNor.x+turn.x*wNor.z);
        #endif`),m.fragmentShader=`uniform sampler2D rockMap,rockN;
#ifdef FRAMED
varying vec2 vTurn;
#endif
${p}
${Et}`+m.fragmentShader.replace("#include <map_fragment>",`vec3 wn=normalize(wNor),w3=triWeight(wn),sp=wPos*${o.toFixed(3)}+wKey*7.;
          float rough=roughness;
          diffuseColor.rgb*=tri(rockMap,sp,w3).rgb*1.55;
          float broad=tri(rockMap,sp*.23+3.1,w3).g;
          diffuseColor.rgb*=.72+broad*1.05;
          wn=triNormal(rockN,sp,w3,wn,${s.toFixed(2)});
          ${f}
          #ifdef FRAMED
            wn=vec3(vTurn.x*wn.x+vTurn.y*wn.z,wn.y,vTurn.x*wn.z-vTurn.y*wn.x);
          #endif`).replace("#include <roughnessmap_fragment>","float roughnessFactor=clamp(rough,.03,1.);").replace("#include <normal_fragment_maps>","normal=normalize((viewMatrix*vec4(wn,0.)).xyz);").replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
${l}`)},a}function Lt(e=6){const t=new fe(1,1.03,1,e,5).toNonIndexed(),n=t.attributes.position;for(let r=0;r<n.count;r++)n.getY(r)>.49&&n.setY(r,.5-.02*(n.getX(r)**2+n.getZ(r)**2)+.03*n.getX(r));return t.computeVertexNormals(),t.translate(0,.5,0)}const Rt=Math.PI;function q(e,{rings:t,sides:n,radius:r,closed:o=!1}){const{normals:s,binormals:c}=e.computeFrenetFrames(t,o),f=[],l=[],g=[],p=new I,i=e.getLength();for(let h=0;h<=t;h++){const F=h/t;e.getPointAt(o&&h===t?0:F,p);const d=o&&h===t?0:h;for(let x=0;x<=n;x++){const S=x/n*2*Rt,j=r(F,S),A=Math.cos(S)*j,C=Math.sin(S)*j;if(f.push(p.x+A*s[d].x+C*c[d].x,p.y+A*s[d].y+C*c[d].y,p.z+A*s[d].z+C*c[d].z),l.push(x/n,F*i*2.4),h<t&&x<n){const E=h*(n+1)+x;g.push(E,E+1,E+n+1,E+1,E+n+2,E+n+1)}}}const a=new it;a.setAttribute("position",new Ce(f,3)),a.setAttribute("uv",new Ce(l,2)),a.setIndex(g),a.computeVertexNormals();const m=a.getAttribute("normal"),k=(h,F)=>{const d=new I().fromBufferAttribute(m,h).add(new I().fromBufferAttribute(m,F)).normalize();m.setXYZ(h,d.x,d.y,d.z),m.setXYZ(F,d.x,d.y,d.z)};for(let h=0;h<=t;h++)k(h*(n+1),h*(n+1)+n);if(o)for(let h=0;h<=n;h++)k(h,t*(n+1)+h);return a}const T=Math.PI,At=1.56,ge=.188,Ve=e=>At-e/2-ge,Le=e=>Math.max(.25,Math.min(.42,e*.5+.045));class re extends ft{constructor(t,n,r=0,o=0,s=0){super(),this.r=t,this.y=n,this.braid=r,this.turns=o,this.phase=s}r;y;braid;turns;phase;getPoint(t,n=new I){const r=t*2*T,o=r*this.turns+this.phase,s=this.r+this.braid*Math.cos(o);return n.set(Math.sin(r)*s,this.y+this.braid*Math.sin(o),Math.cos(r)*s)}}function We(e,t,n,r,o,s=0){const c=(f,l,g)=>new I(Math.sin(e+g)*f,l,Math.cos(e+g)*f);return new ut([c(.37+s,.03,0),c(.27+s*.5,.07+n*.13,r*.15),c(o,n*.46,r*.5),c(o+(t-o)*.34,n*.75,r*.8),c(t,n-.012,r)])}function Nt(e,t,n){const r=Ve(t),o=Le(n),s=[],c=[],f=[],l=[],g=e==="grove"?.95:e==="skyline"?.7:e==="caldera"?.12:.34;for(let i=0;i<3;i++){const a=i*2*T/3+T/3;if(e==="grove"){const d=Me(400+i*31);for(let x=0;x<3;x++){const S=We(a+(x-1)*.16,o+(x-1)*.012,r,g+(x-1)*.3,.13+x*.016,(x-1)*.05+.03),j=.017+d()*.009,A=d()*6;c.push(q(S,{rings:44,sides:9,radius:(C,E)=>j*(1+1.1*(1-C)**3-.3*C)*(1+.16*Math.sin(E*3+C*21+A)+.13*Math.sin(C*34+A))}))}}else if(e==="caldera"){const d=(A,C,E,y,b)=>{const D=[[E*1.05,.013],[E,.055],[E*.959,y*.42],[E*.97,y*.71],[E*.96,y-.036],[E*.91,y-.013],[E*.78,y],[0,y]],v=new Oe(D.map(([w,M])=>new te(w,M)),6);v.rotateY(A+T/6);const z=v.getAttribute("position");for(let w=0;w<z.count;w++){const M=z.getY(w),_=M/y,N=z.getX(w),O=z.getZ(w),L=(N*.17+O*.095)*_*Math.cos(A*4)*b,U=C+b*.017*Math.sin(_*T);z.setXYZ(w,N+Math.sin(A)*U,M+L,O+Math.cos(A)*U)}const W=v.toNonIndexed();W.computeVertexNormals(),c.push(W)},x=a+g,S=Math.min(.341,o-.008);d(x,S,.127,r-.04,.32),d(x-.54,S*.99,.093,r*(.54+i*.115),1.1),d(x+.493,S*.91,.106,r*(.84-i*.14),-.9),d(x+.826,.343,.066,r*(.37+.13*Math.sin(i+2)),1.3);const j=new fe(.084,.097,.043,6).rotateY(x+T/6);s.push(j.translate(Math.sin(x)*S,r-.046,Math.cos(x)*S))}else{const d=e==="skyline";for(const x of d?[-1,1]:[0]){const S=We(a+x*.085,o,r,g-x*.085,d?.12:.155);c.push(q(S,{rings:48,sides:d?12:16,radius:(j,A)=>d?.0095:(.036-.015*j)*(1+.24*Math.cos(2*A))*(1+.035*Math.sin(j*41+i)+.03*Math.sin(A*5+j*9))}))}}const m=a+g,k=new ct(.005,.038,4,10).rotateZ(T/2),h=new fe(.032,.022,.049,24);s.push(h.translate(Math.sin(m)*o,r-.027,Math.cos(m)*o));const F=new fe(.054,.065,.065,24);s.push(F.translate(Math.sin(a)*.338,.088,Math.cos(a)*.338)),l.push(k.rotateY(m).translate(Math.sin(m)*o,r+.017,Math.cos(m)*o))}if(e==="grove")for(let i=0;i<3;i++)f.push(q(new re(o,r,.0125,7,i*2*T/3),{rings:150,sides:8,closed:!0,radius:(a,m)=>.0125*(1+.18*Math.sin(a*2*T*13+i)+.1*Math.sin(m*3))}));else{const i=e==="alpine"||e==="stratus";f.push(q(new re(o,r),{rings:120,sides:16,closed:!0,radius:(a,m)=>e==="caldera"?.0215:i?.0165/Math.max(Math.abs(Math.cos(m)),Math.abs(Math.sin(m)))**.8:.0125})),e==="skyline"&&f.push(q(new re(o-.036,r),{rings:120,sides:8,closed:!0,radius:()=>.0045}))}for(const[i,a,m]of[[o,r-.027,.009],[o-.024,r-.006,.004]])s.push(q(new re(i,a),{rings:96,sides:8,radius:()=>m,closed:!0}));l.push(q(new re(o+.006,r-.018),{rings:96,sides:6,radius:()=>.0028,closed:!0}));for(let i=0;i<36;i++){const a=i*T/18,m=new lt(.0025,.0018,i%3===0?.019:.009);s.push(m.rotateY(a).translate(Math.sin(a)*o,r+.017,Math.cos(a)*o))}const p=i=>De(i);return{trim:p(s),legs:p(c),ring:p(f),tips:p(l)}}const ye=Math.PI;function Ft(e){const t=e==="caldera"?6:e==="skyline"?96:72,n=e==="skyline"?[[.5,0],[.5,.022],[.475,.03],[.475,.058],[.46,.072],[.36,.072],[.352,.064],[0,.064]]:[[.53,-.05],[.52,.034],[.488,.071],[.375,.085],[.366,.066],[.3,.064],[0,.07]],r=new Oe(n.map(([o,s])=>new te(o,s)),t);if(e!=="skyline"&&e!=="caldera"){const o=r.attributes.position;for(let s=0;s<o.count;s++){const c=o.getX(s),f=o.getZ(s);if(Math.hypot(c,f)<.4)continue;const g=Math.atan2(f,c),p=1+.045*Math.sin(g*5+1)+.03*Math.sin(g*11+2)+.014*Math.sin(g*23);o.setX(s,c*p),o.setZ(s,f*p)}}if(e==="caldera"){const o=r.toNonIndexed();return o.computeVertexNormals(),o}return r.computeVertexNormals(),r}function Wt(e){const t=Me(_e[e].focus*9e3+77),n=[];for(let r=0;r<15;r++){const o=new mt(1,1,1,14),s=o.attributes.position.count,c=new Float32Array(s*2),f=r/15*2*ye+t()*.08,l=t();for(let g=0;g<s;g++)c.set([f,l],g*2);o.setAttribute("seed",new ht(c,2)),n.push(o)}return De(n)}function _t({id:e,height:t,width:n,active:r,mode:o,held:s}){const c=le(e==="grove"?"stone":e==="skyline"?"marble":"rock"),f=le("moss"),l=le("rock"),g=u.useMemo(()=>Ft(e),[e]),p=u.useMemo(()=>Wt(e),[e]),i=u.useRef(.3),a=_e[e].color,m=Le(n),k=Ve(t),h=u.useMemo(()=>Nt(e,t,n),[e,t,n]),F=le(e==="grove"?"bark":"oak"),d=u.useRef({value:.3}).current,x=u.useMemo(()=>{if(e==="skyline"){const z=new ee({color:"#c99b5f",metalness:.95,roughness:.2});return{legs:z,ring:z}}if(e==="caldera"){const z=Fe(l,{key:"leg-caldera",color:"#878288",scale:2.35,bump:.89,paint:`float seamB=tri(rockMap,sp*.46,w3).r;
            float layerB=smoothstep(.19,.43,broad+.11*seamB);
            diffuseColor.rgb*=mix(vec3(.56,.53,.61),vec3(1.05,.92,.85),layerB);
            diffuseColor.rgb*=.41+.59*smoothstep(.024,.25,wPos.y);
            rough=.74+layerB*.19;`,glow:`float veinB=smoothstep(.16,.06,seamB)*smoothstep(.56,.01,wPos.y);
           totalEmissiveRadiance+=vec3(.59,.094,.009)*veinB;`}),W=new ee({color:"#1c1614",roughness:.72,metalness:.4});return W.customProgramCacheKey=()=>"hot-ring",W.onBeforeCompile=w=>{w.uniforms.heat=d,w.vertexShader=`varying vec3 rp;
`+w.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
rp=position;`),w.fragmentShader=`varying vec3 rp;uniform float heat;
`+w.fragmentShader.replace("#include <emissivemap_fragment>",`float a=atan(rp.x,rp.z);
            float scale=.5+.5*sin(a*9.+sin(a*23.)*1.7)*sin(a*5.+2.);
            float hot=heat*(.62+.38*sin(a*3.+1.))-scale*.28;
            totalEmissiveRadiance+=mix(vec3(.55,.03,.004),vec3(3.4,1.0,.16),clamp(hot,0.,1.))*smoothstep(.02,.7,hot);`)},{legs:z,ring:W}}const v=new ee({...F,color:e==="grove"?"#a08c74":"#a08a72",roughness:.9});return e==="grove"?(v.customProgramCacheKey=()=>"living-root",v.onBeforeCompile=z=>{z.uniforms.turf={value:f.map},z.vertexShader=`varying vec3 rp;varying vec3 rn;
`+z.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
rp=position;rn=normal;`),z.fragmentShader=`uniform sampler2D turf;varying vec3 rp;varying vec3 rn;
`+z.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
            vec3 green=texture2D(turf,rp.xz*2.6+rp.y*.8).rgb;
            float cover=smoothstep(.05,.8,rn.y+(green.g-.12)*2.+.35*sin(rp.y*11.+rp.x*17.)-.15);
            diffuseColor.rgb=mix(diffuseColor.rgb,green*vec3(.72,1.12,.36),cover*.9);`)},{legs:v,ring:v}):{legs:v,ring:new ee({color:"#3b4148",metalness:.85,roughness:.42})}},[e,l,F,f,d]),S=u.useMemo(()=>e==="skyline"?new ee({color:"#caa06a",metalness:.92,roughness:.24}):Fe(e==="grove"?l:c,{key:"slab-"+e,color:e==="caldera"?"#4b4649":e==="grove"?"#9aa08c":"#c6c8cc",scale:1.35,bump:.8,declare:"uniform sampler2D turf;",uniforms:{turf:{value:f.map}},paint:e==="caldera"?"rough=.62;":`float rim=smoothstep(.40,.53,length(vWorldOffset));
             diffuseColor.rgb=mix(diffuseColor.rgb,texture2D(turf,wPos.xz*1.7).rgb*vec3(.5,.74,.32),rim*smoothstep(.34,.5,broad+wNor.y*.1)*.8);`.replace("length(vWorldOffset)","max(0.,.53-(wPos.y-.02)*2.2)")}),[e,c,f,l]),j=u.useMemo(()=>new Ee({transparent:!0,depthWrite:!1,side:ve,uniforms:{clock:{value:0},reach:{value:ge},ring:{value:m},twist:{value:0},inclination:{value:new te},load:{value:0},power:{value:.3},tint:{value:new Re(a).lerp(new Re("#ffffff"),.22)}},vertexShader:`attribute vec2 seed; uniform float clock,reach,twist,ring,load;uniform vec2 inclination;
          varying vec2 vUv; varying float pulse;
          void main(){
            float t=uv.y;
            // Bulges outward first, like a real field between two poles, then closes under the body.
            float r=mix(ring*.93,ring*(.30+.34*seed.y),t*t)+.03*sin(t*3.14159)*(1.+.3*sin(clock*2.1+seed.y*17.));
            float a=seed.x+t*t*(twist+.38)+.041*sin(t*4.-clock*.92+seed.y*9.)+load*.037*sin(clock*4.-t*7.);
            r+=.013*load*sin(t*3.14159);
            vec3 c=vec3(sin(a)*r,t*reach,cos(a)*r);
            // Lift the ends on the high side of the tilted appliance. The bottom
            // stays registered to the brass emitter even while the body spins.
            c.y+=dot(c.xz,inclination)*t*t;
            vec4 v=modelViewMatrix*vec4(c,1.);
            vec3 s=normalize((modelViewMatrix*vec4(cos(a),0.,-sin(a),0.)).xyz);
            v.xy+=normalize(vec2(1.,.0001)+s.xy*.4)*(uv.x-.5)*(.046+.028*seed.y+.018*load);
            vUv=uv;pulse=t*.75-clock*(.39+.11*seed.y)+seed.y*3.;
            gl_Position=projectionMatrix*v;
          }`,fragmentShader:`varying vec2 vUv; varying float pulse; uniform float power; uniform vec3 tint;
          void main(){
            // Take the phase modulo one here, after interpolation. Otherwise the
            // moving wrap pops across entire triangles on the way up.
            float dx=abs(vUv.x-.5);
            float across=exp(-pow(dx*9.,2.))+.25*exp(-pow(dx*3.9,2.));
            float head=fract(pulse);
            float comet=smoothstep(.43,.9,head)*(1.-smoothstep(.90,1.,head));
            float windowY=smoothstep(0.,.19,vUv.y)*(1.-smoothstep(.57,1.,vUv.y));
            float a=across*windowY*(.047+.61*comet)*power;
            a+=exp(-pow(dx*3.,2.))*exp(-vUv.y*5.)*.16*power;
            gl_FragColor=vec4(mix(tint,vec3(1.),.39*comet)*1.86,min(.84,a));
            #include <colorspace_fragment>
          }`}),[a,m]),A=u.useMemo(()=>new Ee({transparent:!0,depthWrite:!1,side:ve,uniforms:{clock:j.uniforms.clock,power:j.uniforms.power,load:j.uniforms.load,tint:j.uniforms.tint,y:j.uniforms.reach,size:{value:new te(Math.min(1,n/2/m),Math.min(.5,.13/m))}},vertexShader:"varying vec2 vUv;void main(){vUv=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 vUv;uniform float clock,power,y,load;uniform vec3 tint;uniform vec2 size;
          void main(){
            float r=length(vUv);if(r>1.)discard;
            float w=fwidth(r)*1.3+.006;
            float ring=0.;
            for(int i=0;i<3;i++){float p=fract(clock*.21+float(i)/3.);ring+=(1.-smoothstep(0.,w+.012,abs(r-p)))*(1.-p)*p*3.2;}
            float rim=smoothstep(.72,1.,r)*.20;
            vec2 q=max(vec2(0.),abs(vUv)-size*.6)/(.30+y*3.);
            float dark=exp(-dot(q,q)*2.6)*clamp(.72-y*2.14,.08,.66);
            float arc=atan(vUv.y,vUv.x);
            float caustic=pow(.5+.5*cos(arc*3.-clock*.7),5.);
            float band=exp(-pow(abs(r-.89)*32.,2.))*(.16+.37*caustic);
            float crest=exp(-pow(abs(r-(.27+.54*load))*14.,2.))*load;
            float lane=.5+.5*cos(arc*15.-.12*sin(clock*.8));
            float emit=pow(lane,9.)*smoothstep(.82,.96,r);
            float light=clamp((ring*(.21+.21*load)+rim+band+.27*crest+.39*emit)*power,0.,.92);
            float a=light+dark*(1.-light);
            gl_FragColor=vec4(tint*light/max(a,.001),a);
            #include <colorspace_fragment>
          }`}),[j,n,m]);u.useEffect(()=>()=>{for(const v of[g,p,S,j,A,x.legs,x.ring])v.dispose();for(const v of Object.values(h))v.dispose()},[g,p,S,j,A,x,h]);const C=u.useRef(null),E=u.useRef(null),y=u.useRef(null),b=u.useMemo(()=>({y:{value:0},size:{value:new te(n,.3)}}),[n]);we((v,z)=>{const W=Math.min(.05,z),w=j.uniforms;i.current=K()?r?1:.5:V.damp(i.current,r?1:.5,5,W),K()||(w.clock.value+=W);const M=s.current,_=Math.cos(M.yaw),N=Math.sin(M.yaw);w.inclination.value.set(_*M.roll-N*M.pitch,-_*M.pitch-N*M.roll);const O=Math.min(1,o*.22+Math.abs(M.vy)*1.56+Math.abs(M.spin)*.19);w.load.value=K()?0:V.damp(w.load.value,O,7,W),w.power.value=i.current*(K()?.64:1.13+.44*w.load.value),w.reach.value=Math.max(.02,ge+s.current.y),w.twist.value=K()?0:V.damp(w.twist.value,V.clamp(s.current.spin*.31,-1.54,1.54),6,W),d.value=i.current*(1+.14*w.load.value),E.current.rotation.z-=s.current.spin*W*.35,C.current.color.set(a).multiplyScalar(.55+i.current*(1.6+Math.abs(w.twist.value)*.6)),b.y.value=s.current.y});const D=rt(b);return P.jsxs(P.Fragment,{children:[P.jsx("mesh",{geometry:g,material:S,receiveShadow:!0,castShadow:!0,"rotation-y":e==="caldera"?.3:0}),P.jsx("mesh",{geometry:h.legs,material:x.legs,castShadow:!0,receiveShadow:!0}),P.jsx("mesh",{geometry:h.ring,material:x.ring,castShadow:!0,receiveShadow:!0}),P.jsx("mesh",{geometry:h.trim,receiveShadow:!0,children:P.jsx("meshStandardMaterial",{color:e==="grove"||e==="skyline"?"#c6985e":e==="caldera"?"#ac643d":"#aaa99e",roughness:.29,metalness:.82,envMapIntensity:1.35})}),P.jsx("mesh",{geometry:h.tips,children:P.jsx("meshBasicMaterial",{ref:C,color:a})}),P.jsxs("mesh",{"rotation-x":-ye/2,"position-y":.088,renderOrder:1,children:[P.jsx("planeGeometry",{args:[1.5,1.5]}),P.jsx("shaderMaterial",{ref:y,transparent:!0,depthWrite:!1,args:D,vertexShader:"varying vec2 p;void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 p;uniform float y;uniform vec2 size;
            void main(){
              // Skylight under the body: softer and wider as it climbs.
              vec2 q=max(vec2(0.),abs(p)-size*.34)/(.34+y*1.6);
              float a=exp(-dot(q,q)*3.2)*(.50-y*2.4);
              a*=1.-smoothstep(.50,.72,length(p));
              gl_FragColor=vec4(.012,.018,.026,max(.0,a));
            }`})]}),P.jsx("mesh",{geometry:p,material:j,"position-y":k+.012,frustumCulled:!1,renderOrder:2}),P.jsx("mesh",{ref:E,material:A,"rotation-x":-ye/2,"position-y":k+.004,scale:m-.006,renderOrder:2,children:P.jsx("planeGeometry",{args:[2,2]})})]})}const Dt=new I;function Bt(e,t,n){const r=Dt.setFromMatrixPosition(e.matrixWorld).project(t),o=(1-r.y)*n.height*.5,s=-t.matrixWorld.elements[9],c=pe.low?V.smoothstep(s,.09,.44)*n.height*.112:0,f=n.height<580?85:119;return[(1+r.x)*n.width*.5,c?Math.max(f,o-c):o]}const Y=new Map;function It(e,t){Y.set(e,(Y.get(e)??0)+t)}function Ut({product:e,mode:t,active:n,visit:r,open:o,locked:s,trade:c}){const f=Qe(e),l=e.height,g=u.useRef(null),p=et(f)-.14,i=e.land??"alpine",a=u.useRef({...$e(p+(Y.get(e.id)??0)),y:-.06}).current,m=u.useRef(a),k=u.useRef(null),h=u.useRef(0),F=u.useRef(n),d=u.useRef(t),x=u.useRef(0),S=ue(y=>y.controls),j=ue(y=>y.gl.domElement),A=ue(y=>y.size.width/y.size.height<.95);we((y,b)=>{const D=Math.min(.05,b);if(!k.current&&Math.abs(h.current)>.01){const _=Ct(h.current,D);h.current=_.spin,It(e.id,_.turn)}const v=oe.position.x-f.x,z=oe.position.z-f.z,W=Math.hypot(v,z)||1,w=n||c;if(n&&!F.current&&!Y.get(e.id)){const _=Math.atan2(v,z)-.2-p;x.current=V.clamp(Math.atan2(Math.sin(_),Math.cos(_)),-1.1,1.1)}!w&&!Y.get(e.id)&&(x.current=0);const M=p+x.current+(Y.get(e.id)??0);if(K())St(a,M,w?0:-.06),h.current=0;else{n!==F.current&&Ne(a,n?.32:-.18),d.current!==t&&Ne(a,.085*Math.sign(t-d.current));const _=n&&!c?1-V.smoothstep(W,.9,2.4):0,N=Math.cos(a.yaw),O=Math.sin(a.yaw),L={x:(N*v-O*z)/W*_,z:(O*v+N*z)/W*_};jt(a,{yaw:M,held:!!k.current,lean:L,seed:f.x,rest:w?0:-.06},D)}F.current=n,d.current=t,g.current.position.y=de+(c?a.y*.3:a.y),g.current.rotation.set(a.pitch,a.yaw,a.roll,"YXZ")}),u.useEffect(()=>{function y(D){if(!k.current||D.pointerId!==k.current.pointer)return;const v=k.current,z=performance.now();Y.set(e.id,v.angle+(D.clientX-v.x)*.016);const W=(D.clientX-v.last)*.016/Math.max(.004,(z-v.at)/1e3);h.current=V.lerp(h.current,V.clamp(W,-9,9),.4),v.last=D.clientX,v.at=z}function b(){k.current&&(pe.grabbing=!1,(K()||performance.now()-k.current.at>90)&&(h.current=0),k.current=null,S&&(S.enabled=!0))}return window.addEventListener("pointermove",y),window.addEventListener("pointerup",b),window.addEventListener("pointercancel",b),window.addEventListener("blur",b),()=>{b(),window.removeEventListener("pointermove",y),window.removeEventListener("pointerup",b),window.removeEventListener("pointercancel",b),window.removeEventListener("blur",b)}},[S,s,n]);function C(y){!n||s||y.button!==0||(y.stopPropagation(),S&&(S.enabled=!1),h.current=0,k.current={x:y.clientX,angle:Y.get(e.id)??0,pointer:y.pointerId,last:y.clientX,at:performance.now()},pe.grabbing=!0,j.setPointerCapture?.(y.pointerId))}const E=P.jsx(Se,{height:l,product:e,mode:t,land:i});return P.jsxs("group",{position:[f.x,0,f.z],children:[P.jsx(_t,{id:i,height:l,width:e.width??l*.7,active:n,mode:t,held:m}),P.jsxs("group",{ref:g,"position-y":de,"rotation-y":p,onPointerDown:C,onClick:y=>{!s&&y.delta<6&&(y.stopPropagation(),r(e))},children:[P.jsxs("mesh",{children:[P.jsx("boxGeometry",{args:[Math.max(.48,e.width??l*.84),l+.07,.39]}),P.jsx("meshBasicMaterial",{visible:!1})]}),P.jsxs("group",{"position-y":-l/2,children:[n||c||e.id==="p500"?P.jsx(u.Suspense,{fallback:E,children:P.jsx(Se,{height:l,product:e,mode:t,land:i,detail:!0})}):E,t>0&&(e.id==="s450"||e.id==="u700"?P.jsx(ot,{mode:t,warm:e.id==="s450",position:e.id==="s450"?[0,l,-.135*l]:[-.135*l,l,0]}):P.jsx(st,{mode:t,height:l}))]})]}),!s&&n&&P.jsx(Pt,{center:!0,calculatePosition:Bt,zIndexRange:[4,1],position:[0,de+l*.5+(A?.115:.135),0],children:P.jsxs("button",{className:"exhibit-pin pin",onClick:()=>o(e),children:[P.jsx("kbd",{children:"E"}),"Осмотреть ",e.name]})})]})}function Xt(e){const t=oe.heading,n=e.x-oe.position.x,r=e.z-oe.position.z;return Math.hypot(n,r)<.85||-n*Math.sin(t)-r*Math.cos(t)>.1}export{Ut as E,Pt as H,Vt as a,Lt as b,Xt as l,It as r,Fe as s};
