import{i as e,n as t,r as n,t as r}from"./index-Bnj1fgZF.js";import{S as i,T as a,_ as o,c as ee,d as s,f as c,g as te,i as l,l as ne,n as re,w as u,x as ie,y as ae}from"./three.module-mbXNtJzF.js";var d={name:`rotate-ccw`,size:24,node:[[`path`,{d:`M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8`,key:`1357e3`}],[`path`,{d:`M3 3v5h5`,key:`1xhq8a`}]]};d.node;var f=n(d),p=e(),m=r(),oe=`
  uniform float uTime;
  uniform float uImpulse;
  uniform vec2 uPointer;

  varying vec3 vNormal;
  varying vec3 vViewPosition;
  varying float vDisplacement;
  varying vec2 vUv;

  void main() {
    vUv = uv;
    vec3 pos = position;

    // Multi-harmonic organic wave displacement
    float waveA = sin(pos.x * 2.6 + uTime * 1.15) * cos(pos.y * 2.4 - uTime * 0.85);
    float waveB = sin(pos.z * 3.1 + uTime * 0.95) * 0.5;
    float pointerPull = dot(normalize(pos.xy + vec2(0.0001)), uPointer) * 0.14;
    float shockwave = sin(length(pos.xy) * 6.5 - uTime * 8.0) * uImpulse * 0.24;

    float disp = (waveA * 0.14 + waveB * 0.08) + pointerPull * 0.45 + shockwave;
    pos += normal * disp;

    vDisplacement = disp;
    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    vViewPosition = -mvPosition.xyz;
    vNormal = normalize(normalMatrix * normal);

    gl_Position = projectionMatrix * mvPosition;
  }
`,se=`
  uniform float uTime;
  uniform float uImpulse;
  uniform vec3 uBaseColor;
  uniform vec3 uEmeraldColor;
  uniform vec3 uBrassColor;
  uniform vec2 uResolution;

  varying vec3 vNormal;
  varying vec3 vViewPosition;
  varying float vDisplacement;
  varying vec2 vUv;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  void main() {
    vec3 normal = normalize(vNormal);
    vec3 viewDir = normalize(vViewPosition);

    // Fresnel rim lighting
    float fresnel = pow(1.0 - max(dot(normal, viewDir), 0.0), 2.6);

    // Directional studio key light (no expensive shadow maps)
    vec3 keyLight = normalize(vec3(0.6, 0.8, 0.5));
    float diff = max(dot(normal, keyLight), 0.0);

    vec3 fillLight = normalize(vec3(-0.7, -0.3, 0.4));
    float fill = max(dot(normal, fillLight), 0.0);

    float ridge = smoothstep(-0.12, 0.22, vDisplacement);

    vec3 col = uBaseColor;
    col = mix(col, uEmeraldColor, diff * 0.72 + ridge * 0.32);
    col += uBrassColor * (fresnel * 1.15 + fill * 0.28 + uImpulse * 0.35);

    // Specular highlight
    vec3 halfVec = normalize(keyLight + viewDir);
    float spec = pow(max(dot(normal, halfVec), 0.0), 36.0);
    col += uBrassColor * spec * 0.65;

    // Subtle film grain + radial editorial tone (single pass)
    vec2 screenUv = gl_FragCoord.xy / max(uResolution, vec2(1.0));
    float grain = (hash(screenUv * 900.0 + fract(uTime)) - 0.5) * 0.032;
    col += grain;

    gl_FragColor = vec4(col, 1.0);
  }
`,h={"obsidian-brass":{base:`#121A17`,emerald:`#1E3F32`,brass:`#B08D57`,wireframe:!1,label:`Obsidian & Brass`},"emerald-stone":{base:`#1E3F32`,emerald:`#32634F`,brass:`#D8BC8B`,wireframe:!1,label:`Emerald Stone`},wireframe:{base:`#121A17`,emerald:`#1E3F32`,brass:`#B08D57`,wireframe:!0,label:`Wireframe Mesh`}};function g({className:e=``}){let n=(0,p.useRef)(null),r=(0,p.useRef)(null),d=(0,p.useRef)(`obsidian-brass`),g=(0,p.useRef)(()=>{}),_=(0,p.useRef)(()=>{}),[v,y]=(0,p.useState)(`obsidian-brass`),[b,ce]=(0,p.useState)(0),[x,le]=(0,p.useState)(null),[S,ue]=(0,p.useState)(60),[C,w]=(0,p.useState)(1);return(0,p.useEffect)(()=>{d.current=v},[v]),(0,p.useEffect)(()=>{let e=n.current,t=r.current;if(!e||!t)return;let f;try{f=new re({canvas:t,antialias:!1,powerPreference:`high-performance`,alpha:!1})}catch{queueMicrotask(()=>{le(`WebGL2 context unavailable in this browser.`)});return}let p=Math.min(window.devicePixelRatio||1,2);f.setPixelRatio(p),f.setClearColor(`#121A17`,1);let m=new ie,v=new ae(42,1,.1,100);v.position.set(0,0,5.4);let y={uTime:{value:0},uImpulse:{value:0},uPointer:{value:new a(0,0)},uBaseColor:{value:new l(`#121A17`)},uEmeraldColor:{value:new l(`#1E3F32`)},uBrassColor:{value:new l(`#B08D57`)},uResolution:{value:new a(800,600)}},b=new ee(1.32,36),x=new i({vertexShader:oe,fragmentShader:se,uniforms:y,wireframe:!1}),S=new s(b,x);m.add(S);let C=new u(2.08,.012,12,120),T=new c({color:`#B08D57`,transparent:!0,opacity:.65}),E=new s(C,T);E.rotation.x=Math.PI*.36,E.rotation.y=Math.PI*.12,m.add(E);let D=new o(.026,0),O=new c({color:`#B08D57`,transparent:!0,opacity:.72}),k=new ne(D,O,96),A=new te,de=Array.from({length:96},(e,t)=>({angle:t/96*Math.PI*2,radius:1.9+t*37%100*.012,yOffset:(t*53%100/100-.5)*1.4,speed:.15+t*17%10*.022,scale:.6+t*29%10*.08}));m.add(k),f.compile(m,v),queueMicrotask(()=>{w(p),ce(100)});let j=()=>{let t=Math.max(e.clientWidth,1),n=Math.max(e.clientHeight,1),r=Math.min(window.devicePixelRatio||1,2);w(r),f.setPixelRatio(r),f.setSize(t,n,!1),v.aspect=t/n,v.updateProjectionMatrix(),y.uResolution.value.set(t*r,n*r)};j();let M=new ResizeObserver(j);M.observe(e);let N=.18,P=0,F=.18,I=0,L=0,R=0,z=0,B=0,V=!1,H=0,U=0,W=new a(0,0);g.current=()=>{B+=6.5,R+=2.2},_.current=()=>{F=.18,I=0,L=0,R=0};let G=e=>{V=!0,H=e.clientX,U=e.clientY,t.setPointerCapture(e.pointerId)},K=e=>{let n=t.getBoundingClientRect(),r=(e.clientX-n.left)/Math.max(n.width,1)*2-1,i=-((e.clientY-n.top)/Math.max(n.height,1)*2-1);if(W.set(r,i),V){let t=e.clientX-H,n=e.clientY-U;H=e.clientX,U=e.clientY,I+=t*.0085,F+=n*.0065}},q=e=>{if(V){V=!1;try{t.releasePointerCapture(e.pointerId)}catch{}}},J=()=>{B+=5.4};t.addEventListener(`pointerdown`,G),t.addEventListener(`pointermove`,K),t.addEventListener(`pointerup`,q),t.addEventListener(`click`,J);let Y=0,X=performance.now(),Z=0,Q=0,$=e=>{let t=Math.min((e-X)/1e3,.05);X=e;let n=e*.001;Z+=1,Q+=t,Q>=.6&&(ue(Math.min(120,Math.round(Z/Q))),Z=0,Q=0);let r=h[d.current];y.uBaseColor.value.lerp(new l(r.base),.1),y.uEmeraldColor.value.lerp(new l(r.emerald),.1),y.uBrassColor.value.lerp(new l(r.brass),.1),x.wireframe=r.wireframe,V||(I+=t*.24);let i=(F+W.y*-.22-N)*95,a=(I+W.x*.28-P)*95;L=(L+i*t)*Math.exp(-12*t),R=(R+a*t)*Math.exp(-12*t),N+=L*t,P+=R*t;let o=-z*70;B=(B+o*t)*Math.exp(-8.5*t),z=Math.max(0,z+B*t),S.rotation.x=N,S.rotation.y=P,E.rotation.z=n*.22,E.rotation.x=Math.PI*.36+N*.3,y.uTime.value=n,y.uImpulse.value=z,y.uPointer.value.lerp(W,.1);for(let e=0;e<96;e++){let t=de[e],r=t.angle+n*t.speed+P*.4,i=t.radius+z*.28;A.position.set(Math.cos(r)*i,t.yOffset+Math.sin(n*.8+e)*.08,Math.sin(r)*i),A.rotation.set(n+e,n*.7,0),A.scale.setScalar(t.scale),A.updateMatrix(),k.setMatrixAt(e,A.matrix)}k.instanceMatrix.needsUpdate=!0,f.render(m,v),Y=requestAnimationFrame($)};return Y=requestAnimationFrame($),()=>{cancelAnimationFrame(Y),M.disconnect(),t.removeEventListener(`pointerdown`,G),t.removeEventListener(`pointermove`,K),t.removeEventListener(`pointerup`,q),t.removeEventListener(`click`,J),b.dispose(),x.dispose(),C.dispose(),T.dispose(),D.dispose(),O.dispose(),f.dispose()}},[]),(0,m.jsxs)(`div`,{ref:n,className:`relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#121A17] text-[#F7F5F0] ${e}`,children:[x?(0,m.jsx)(`div`,{className:`flex h-full items-center justify-center p-8 text-center text-xs text-[#F7F5F0]/80`,children:x}):(0,m.jsx)(`canvas`,{ref:r,className:`absolute inset-0 h-full w-full cursor-grab active:cursor-grabbing`,"aria-label":`Interactive Three.js GLSL shader sculpture — drag to orbit, click to pulse`}),b<100&&(0,m.jsx)(`div`,{className:`absolute inset-0 z-20 flex flex-col items-center justify-center bg-[#121A17]`,children:(0,m.jsxs)(`span`,{className:`font-mono text-xs text-[#B08D57]`,children:[`COMPILING GLSL SHADERS · `,b,`%`]})}),(0,m.jsxs)(`div`,{className:`pointer-events-none relative z-10 flex flex-wrap items-center justify-between gap-2 p-4 sm:p-5`,children:[(0,m.jsxs)(`div`,{className:`inline-flex items-center gap-2 border border-[#F7F5F0]/20 bg-[#121A17]/75 px-3 py-1.5 backdrop-blur-sm`,children:[(0,m.jsx)(`span`,{className:`h-1.5 w-1.5 rounded-full bg-[#B08D57]`}),(0,m.jsxs)(`span`,{className:`font-mono text-[10px] tracking-[0.12em] text-[#F7F5F0]/90 uppercase`,children:[`WebGL GLSL · DPR `,C,` (Max 2) · InstancedMesh (96) · `,S,` FPS`]})]}),(0,m.jsx)(`span`,{className:`border border-[#B08D57]/40 bg-[#121A17]/75 px-3 py-1 font-mono text-[10px] tracking-[0.12em] text-[#B08D57] uppercase backdrop-blur-sm`,children:`Drag to Orbit · Click for Spring Impulse`})]}),(0,m.jsxs)(`div`,{className:`relative z-10 flex flex-wrap items-center justify-between gap-3 border-t border-[#F7F5F0]/15 bg-[#121A17]/80 px-4 py-3 backdrop-blur-sm sm:px-5`,children:[(0,m.jsx)(`div`,{className:`flex flex-wrap items-center gap-1.5`,role:`group`,"aria-label":`Shader presets`,children:Object.keys(h).map(e=>(0,m.jsx)(`button`,{type:`button`,onClick:()=>y(e),className:`rounded-full border px-3 py-1 text-[11px] font-medium transition-colors duration-200 cursor-pointer ${v===e?`border-[#B08D57] bg-[#1E3F32] text-[#F7F5F0]`:`border-[#F7F5F0]/20 bg-transparent text-[#F7F5F0]/75 hover:border-[#F7F5F0]/50 hover:text-[#F7F5F0]`}`,children:h[e].label},e))}),(0,m.jsxs)(`div`,{className:`flex items-center gap-2`,children:[(0,m.jsxs)(`button`,{type:`button`,onClick:()=>g.current(),className:`inline-flex items-center gap-1.5 rounded-full border border-[#B08D57]/60 bg-[#B08D57]/15 px-3.5 py-1 text-[11px] font-medium text-[#F7F5F0] transition-colors duration-200 hover:bg-[#B08D57] hover:text-[#121A17] cursor-pointer`,children:[(0,m.jsx)(t,{className:`h-3 w-3`,"aria-hidden":`true`}),(0,m.jsx)(`span`,{children:`Trigger Spring Pulse`})]}),(0,m.jsxs)(`button`,{type:`button`,onClick:()=>_.current(),className:`inline-flex items-center gap-1 rounded-full border border-[#F7F5F0]/20 px-3 py-1 text-[11px] font-medium text-[#F7F5F0]/80 transition-colors duration-200 hover:border-[#F7F5F0]/50 hover:text-[#F7F5F0] cursor-pointer`,children:[(0,m.jsx)(f,{className:`h-3 w-3`,"aria-hidden":`true`}),(0,m.jsx)(`span`,{children:`Reset`})]})]})]})]})}export{g as WebGLShaderCanvas};