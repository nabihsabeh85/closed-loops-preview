(()=>{"use strict";(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,57616,a=>{var b=a.i(43476),c=a.i(7478);let d=[60,75,80,100,120,150,200,240,300];a.s(["LateOrders",0,function(){let a=(0,c.S)((a,{width:b,height:e,values:[f],line:g,mark:h})=>{let i=d.findLast(a=>b/a>=5.5)??d[0],j=1200/i,[k,l]=[b/i,e/j];a.lineCap="round",a.strokeStyle=g;let m=Math.round(.62*i)+i*Math.floor(j/2),n=(d,e)=>{let g=(d%i+.5)*k,h=(Math.floor(d/i)+.5)*l,j=(0,c.J)(1.7*f-g/b*.7),m=.62*Math.sin(.006*g+.011*h)+.24*Math.sin(.017*g-.02*h)+(1-j)*1.2,n=l*e*j,[o,p]=[Math.sin(m)*n,Math.cos(m)*n];a.beginPath(),a.moveTo(g-o,h+p),a.lineTo(g+o,h-p),a.stroke()};a.lineWidth=1.2;for(let b=0;b<1200;b++){if(b===m)continue;let[c,d]=[b%i,Math.floor(b/i)];a.globalAlpha=.42+.4*Math.sin(c*k*.006+d*l*.011)**2,n(b,.38)}a.globalAlpha=1,a.strokeStyle=h,a.lineWidth=4,n(m,.5)},[1],{from:[0],pull:1.8});return(0,b.jsxs)("figure",{className:"mt-14 md:mt-20",children:[(0,b.jsx)("canvas",{ref:a,"aria-hidden":!0,className:"block h-[330px] w-full md:h-[clamp(300px,46svh,440px)]"}),(0,b.jsx)("figcaption",{className:"shell type-caption mt-5 text-muted-foreground",children:"1,200 lines. Each one is a late order that cost $310."})]})}])},35599,a=>{var b=a.i(43476),c=a.i(71645),d=a.i(90725),e=a.i(12935),f=a.i(79862);a.s(["InkLoop",0,function({finding:a=-1,className:g}){let h=(0,c.useRef)(null),i=(0,c.useRef)(a),j=(0,c.useRef)(void 0),[k,l]=(0,c.useState)(null);return(0,c.useEffect)(()=>{i.current=a,j.current?.()},[a]),(0,c.useEffect)(()=>{let a=h.current,b=a&&(0,d.f)(a);if(l(!!b),!a||!b)return;let c=matchMedia("(prefers-reduced-motion: reduce)"),e=[0,0,0,0],f=2,g=0,k=0,m=0,n=!1,o=d=>{let h=Math.min((d-g)/1e3,.05);g=d;let j=!0;e.forEach((a,b)=>{let d=+(b===i.current);e[b]=c.matches||.002>Math.abs(d-a)?d:n?a+(d-a)*Math.min(1,3*h):a,j&&=!n||e[b]===d}),c.matches||(f+=h*Math.min(1,Math.max(0,(m-d)/1500)));let{clientWidth:l,clientHeight:p}=a;b({x:l/2,y:.48*p,radius:Math.min(.28*l,.36*p),time:f,share:1,tiltX:0,tiltY:0,finding:e}),k=c.matches||j&&!(d<m)?0:requestAnimationFrame(o)},p=()=>{m=performance.now()+4e3,k||(g=performance.now(),k=requestAnimationFrame(o))};j.current=p;let q=()=>l(!1);a.addEventListener("webglcontextlost",q);let r=new ResizeObserver(p);r.observe(a);let s=new IntersectionObserver(([a])=>{a.isIntersecting&&(n=!0,s.disconnect(),p())},{threshold:.6});return s.observe(a),()=>{cancelAnimationFrame(k),r.disconnect(),s.disconnect(),a.removeEventListener("webglcontextlost",q)}},[]),(0,b.jsxs)("div",{"aria-hidden":!0,className:g,children:[(0,b.jsx)("canvas",{ref:h,className:(0,f.f)("block size-full",!1===k&&"hidden")}),!1===k&&(0,b.jsx)(e.f,{className:"mx-auto h-4/5 max-w-full"})]})}])},90725,12935,a=>{let b=`
precision highp float;
attribute vec3 a; // position along the loop, strand, side of the line
uniform mat3 turn;
uniform vec2 size, center;
uniform float scale, time, thick, gap, live, density, ink, lost;
uniform vec4 finding; // weak spot, leak, strength, first strand: 0 to 1 each
varying float shade, side, reach, accent;
const float TAU = 6.2831853;

float hash(float n) { return fract(sin(n * 91.7) * 4371.3); }

float near(float th, float spot, float spread) {
  float away = mod(th - spot + 9.4247780, TAU) - 3.1415927;
  return exp(-away * away / (spread * spread));
}

vec3 place(float at, float strand, out vec3 normal) {
  // A loss opens the loop, and the loose strands splay at the break.
  float open = gap * (0.8 + 0.4 * hash(strand + 0.3));
  float along = mix(open * 0.5, 1.0 - open * 0.5, at);
  float end = min(at, 1.0 - at);
  float splay = step(0.0001, gap) * exp(-end * 26.0);
  float th = (along + 0.115) * TAU;
  float phi = strand * TAU + th * 2.0 + time * 0.22;
  float ring = 1.0 + 0.03 * sin(th * 2.0 + time * 0.31);
  float tube = thick * (0.43 + 0.05 * sin(th * 2.0 + 1.2 - time * 0.27)) + splay * (0.05 + 0.24 * hash(strand));
  tube *= 1.0 - 0.9 * finding.x * near(th, 0.9, 0.42);
  tube *= 1.0 + 0.75 * finding.z * near(th, 3.5, 0.75) - 0.25 * finding.z;
  float loose = step(0.74, hash(strand + 0.11)) * finding.y;
  float astray = loose * near(th, 5.5, 0.5) * (0.35 + 0.65 * hash(strand + 0.5));
  tube *= 1.0 - 0.45 * finding.w * step(0.06, strand);
  float lift = 0.035 * sin(th * 3.0 - time * 0.23);
  normal = vec3(cos(th) * cos(phi), sin(th) * cos(phi), sin(phi));
  return vec3(cos(th) * ring, sin(th) * ring, lift) + normal * tube * (1.0 - 0.6 * astray) + vec3(cos(th), sin(th), 0.0) * astray * 0.85;
}

vec2 project(vec3 p, out float depth) {
  vec3 q = turn * p;
  depth = q.z;
  return center + q.xy * scale * (5.0 / (5.0 - q.z));
}

void main() {
  vec3 normal, skip;
  float depth, far;
  vec2 here = project(place(a.x, a.y, normal), depth);
  vec2 next = project(place(a.x + 0.0015, a.y, skip), far);
  vec2 dir = normalize(next - here + vec2(0.00001));
  vec3 n = turn * normal;
  float light = max(dot(n, normalize(vec3(-0.45, 0.62, 0.64))), 0.0);
  float facing = smoothstep(-0.7, 0.8, n.z);
  // A few strands carry a brighter stretch, like work moving round the loop.
  float run = fract(a.x * 1.0 - time * 0.05 - hash(a.y));
  float pulse = step(0.72, hash(a.y + 0.7)) * exp(-(1.0 - run) * 14.0);
  float full = 0.1 + 0.5 * facing * light + 0.75 * pow(light, 5.0) + 0.55 * pulse * facing;
  shade = mix(0.07 + 0.2 * facing * light, full, live);
  // A thin loop packs its strands together, so they get finer and keep their light and dark sides.
  float bundle = live * (1.0 - smoothstep(0.03, 0.45, thick));
  shade = mix(shade, 0.2 + 0.62 * light + 0.3 * pow(light, 6.0), bundle);
  float width = (live > 0.5 ? 0.62 + 0.3 * light - 0.34 * bundle : 0.5) * density;
  accent = (1.0 - live) * clamp((lost - a.y) * 56.0, 0.0, 1.0);
  shade += accent * (0.12 + 0.55 * facing * light + 0.25 * facing);
  if (ink > 0.5) {
    float loose = step(0.74, hash(a.y + 0.11)) * finding.y;
    float first = step(a.y, 0.055) * finding.w;
    accent = first;
    shade = 0.16 + 0.5 * facing;
    shade *= 1.0 - 0.45 * finding.y * (1.0 - loose) - 0.6 * finding.w * (1.0 - first);
    shade = mix(shade, 1.0, max(loose * near((a.x + 0.115) * TAU, 5.5, 0.8), first));
    width = (0.5 + 0.9 * first + 0.3 * loose) * density;
  }
  reach = width + 0.75;
  side = a.z * reach;
  here += vec2(-dir.y, dir.x) * side;
  gl_Position = vec4(here / size * 2.0 - 1.0, 0.0, 1.0);
}`,c=`
precision highp float;
varying float shade, side, reach, accent;
uniform float live, ink;
uniform vec3 mark;
uniform vec2 center;
uniform float scale;
void main() {
  float edge = clamp(reach - abs(side), 0.0, 1.0);
  vec3 silver = vec3(0.769, 0.776, 0.8), canvas = vec3(0.965, 0.961, 0.949);
  float alpha = min(shade, 1.0) * edge;
  if (ink > 0.5) {
    vec3 line = mix(vec3(0.078, 0.082, 0.102), mark, accent);
    gl_FragColor = vec4(line * alpha, alpha);
    return;
  }
  // The outer strands fade behind the figure, so its caption stays easy to read.
  vec2 away = (gl_FragCoord.xy - center) / scale + vec2(0.0, 0.1);
  alpha *= mix(mix(0.12, 1.0, smoothstep(0.75, 1.3, length(away / vec2(0.68, 0.3)))), 1.0, live);
  vec3 tone = mix(mix(silver, canvas, live * smoothstep(0.5, 1.0, shade)), mark, accent);
  gl_FragColor = vec4(tone * alpha, alpha);
}`;a.s(["f",0,function(a){let d=a.getContext("webgl",{alpha:!0,antialias:!1,premultipliedAlpha:!0});if(!d)return null;let e=d.createProgram();for(let[a,f]of[[d.VERTEX_SHADER,b],[d.FRAGMENT_SHADER,c]]){let b=d.createShader(a);if(!b)return null;d.shaderSource(b,f),d.compileShader(b),d.attachShader(e,b)}if(d.linkProgram(e),!d.getProgramParameter(e,d.LINK_STATUS))return null;d.useProgram(e);let f=[],g=[];for(let a=0;a<56;a++)for(let b=0;b<=240;b++){let c=f.length/3;f.push(b/240,a/56,-1,b/240,a/56,1),b<240&&g.push(c,c+1,c+2,c+1,c+3,c+2)}d.bindBuffer(d.ARRAY_BUFFER,d.createBuffer()),d.bufferData(d.ARRAY_BUFFER,new Float32Array(f),d.STATIC_DRAW),d.bindBuffer(d.ELEMENT_ARRAY_BUFFER,d.createBuffer()),d.bufferData(d.ELEMENT_ARRAY_BUFFER,new Uint16Array(g),d.STATIC_DRAW);let h=d.getAttribLocation(e,"a");d.enableVertexAttribArray(h),d.vertexAttribPointer(h,3,d.FLOAT,!1,0,0),d.enable(d.BLEND),d.blendFunc(d.ONE,d.ONE_MINUS_SRC_ALPHA);let i=Object.fromEntries(["turn","size","center","scale","time","thick","gap","live","density","ink","finding","mark","lost"].map(a=>[a,d.getUniformLocation(e,a)])),j=parseInt(getComputedStyle(a).getPropertyValue("--mark").trim().slice(1),16);return d.uniform3f(i.mark,(j>>16)/255,(j>>8&255)/255,(255&j)/255),({x:b,y:c,radius:e,time:f,share:h,tiltX:j,tiltY:k,finding:l})=>{let m=Math.min(devicePixelRatio||1,2),n=Math.round(a.clientWidth*m),o=Math.round(a.clientHeight*m);(a.width!==n||a.height!==o)&&(a.width=n,a.height=o),d.viewport(0,0,n,o),d.clear(d.COLOR_BUFFER_BIT);let p=-.72+k,q=.3+j,[r,s,t,u,v,w]=[Math.cos(p),Math.sin(p),Math.cos(q),Math.sin(q),.8775825618903728,.479425538604203];d.uniformMatrix3fv(i.turn,!1,[v*t-w*s*u,w*t+v*s*u,-r*u,-w*r,v*r,s,v*u+w*s*t,w*u-v*s*t,r*t]),d.uniform2f(i.size,n,o),d.uniform2f(i.center,b*m,o-c*m),d.uniform1f(i.scale,e*m),d.uniform1f(i.time,f),d.uniform1f(i.density,m),d.uniform1f(i.ink,+!!l),d.uniform1f(i.lost,l?0:Math.min(1,Math.max(0,1-h))),d.uniform4fv(i.finding,l??[0,0,0,0]);let x=(a,b,c)=>{d.uniform1f(i.live,a),d.uniform1f(i.thick,b),d.uniform1f(i.gap,c),d.drawElements(d.TRIANGLES,g.length,d.UNSIGNED_SHORT,0)};h<.995&&!l&&x(0,1,0),x(1,Math.max(h,.025),h<0?Math.min(.34,.04-.3*h):0)}}],90725);var d=a.i(43476),e=a.i(79862);a.s(["f",0,function({className:a}){return(0,d.jsx)("div",{"aria-hidden":!0,className:(0,e.f)("aspect-[1008/873] bg-primary",a),style:{mask:"url(/closed-loops-preview/contour.svg) center / contain no-repeat"}})}],12935)},7478,a=>{var b=a.i(71645);a.s(["J",0,a=>{let b=Math.min(1,Math.max(0,a));return b*b*(3-2*b)},"S",0,function(a,c,{from:d=c,pull:e=2.6}={}){let f=(0,b.useRef)(null),g=(0,b.useRef)({paint:a,goal:c,from:d,pull:e}),h=(0,b.useRef)(void 0);return(0,b.useEffect)(()=>{g.current={paint:a,goal:c,from:d,pull:e},h.current?.()}),(0,b.useEffect)(()=>{let a=f.current,b=a?.getContext("2d");if(!a||!b)return;let c=matchMedia("(prefers-reduced-motion: reduce)"),d=getComputedStyle(a),[e,i,j]=["--foreground","--outline","--mark"].map(a=>d.getPropertyValue(a).trim()),k=[...g.current.from],l=k.map(()=>0),m=!1,n=0,o=0,p=d=>{let f=Math.min((d-o)/1e3,.04);o=d;let{paint:h,goal:q,pull:r}=g.current,s=!0;c.matches?q.forEach((a,b)=>k[b]=a):m&&q.forEach((a,b)=>{l[b]+=(r*r*(a-k[b])-2*r*l[b])*f,k[b]+=l[b]*f,.004>Math.abs(a-k[b])&&.01>Math.abs(l[b])?(k[b]=a,l[b]=0):s=!1});let t=Math.min(devicePixelRatio||1,2),{clientWidth:u,clientHeight:v}=a,[w,x]=[Math.round(u*t),Math.round(v*t)];(a.width!==w||a.height!==x)&&([a.width,a.height]=[w,x]),b.setTransform(t,0,0,t,0,0),b.clearRect(0,0,u,v),b.globalAlpha=1,u&&v&&h(b,{width:u,height:v,values:k,line:e,dim:i,mark:j}),n=s?0:requestAnimationFrame(p)},q=()=>{n||(o=performance.now(),n=requestAnimationFrame(p))};h.current=q;let r=new IntersectionObserver(([a])=>{a.isIntersecting&&(m=!0,r.disconnect(),q())},{rootMargin:"0px 0px -22% 0px"});r.observe(a);let s=new ResizeObserver(q);return s.observe(a),c.addEventListener("change",q),()=>{cancelAnimationFrame(n),n=0,r.disconnect(),s.disconnect(),c.removeEventListener("change",q)}},[]),f},"x",0,function(a,b,c,d,e,f){let g=64*e;for(let h=0;h<=g;h++){let i=h/g*e*Math.PI*2;a.lineTo(b-f/2+f*h/g+Math.sin(i)*d,c+(1-Math.cos(i))*d)}}])}]);})()