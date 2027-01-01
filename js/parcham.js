/* Live cloth for the parchams: a small cloth simulation (wind, weight, threads) drawn as satin with velvet lettering. */
(() => {
  /* cloth and lettering colours, in linear light */
  const BLACK = [.0035, .0035, .0045], RED = [.68, .003, .006], GREEN = [0, .20, .045];
  const V_RED = [.43, .002, .006], V_WHITE = [.80, .785, .76];
  const FLAGS = {
    1: { cloth: BLACK, velvet: V_RED, cord: .0086 }, 2: { cloth: BLACK, velvet: V_RED, cord: .0080 },
    3: { cloth: RED, velvet: V_WHITE, cord: .0080 }, 4: { cloth: GREEN, velvet: V_WHITE, cord: .0084 },
    5: { cloth: BLACK, velvet: V_RED, cord: .0052 }, 6: { cloth: BLACK, velvet: V_RED, cord: .0050 },
    7: { cloth: BLACK, velvet: V_RED, cord: .0050 }, 8: { cloth: RED, velvet: V_WHITE, cord: .0050 },
    9: { cloth: BLACK, velvet: V_RED, cord: .0108, tall: true }
  };
  const SLOW = .38;   // 1 = real speed, smaller = slower motion
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- cloth simulation ---------- */
  class Cloth {
    constructor(tall, seed) {
      this.w = tall ? 1 : 1.61; this.h = tall ? 4.33 : 1;
      const nx = this.nx = tall ? 17 : 39, ny = this.ny = tall ? 70 : 25, n = nx * ny;
      this.dx = this.w / (nx - 1); this.dy = this.h / (ny - 1);
      this.p = new Float32Array(n * 3); this.q = new Float32Array(n * 3); this.pin = new Uint8Array(n);
      this.o = new Float32Array(n * 3); this.mix = 1; this.seed = seed; this.t = seed * 7.3; this.tall = tall;
      for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
        const k = (j * nx + i) * 3, u = i * this.dx, v = j * this.dy;
        this.p[k] = u * .97; this.p[k + 1] = -v - u * .12; this.p[k + 2] = .05 * u * Math.sin(u * 5 + v * 2 + seed);
        if (i < 2) { this.pin[j * nx + i] = 1; this.p[k + 1] = -v; this.p[k + 2] = 0; this.p[k] = u; }
      }
      this.q.set(this.p);
      const L = [], add = (i, j, a, b, s) => {
        const x = i + a, y = j + b;
        if (x < 0 || y < 0 || x >= nx || y >= ny) return;
        L.push([j * nx + i, y * nx + x, Math.hypot(a * this.dx, b * this.dy), s]);
      };
      for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
        add(i, j, 1, 0, 1); add(i, j, 0, 1, 1); add(i, j, 1, 1, .35); add(i, j, -1, 1, .35);
        add(i, j, 2, 0, .13); add(i, j, 0, 2, .22);
      }
      this.a = new Uint16Array(L.map(l => l[0] * 3)); this.b = new Uint16Array(L.map(l => l[1] * 3));
      this.l = new Float32Array(L.map(l => l[2])); this.s = new Float32Array(L.map(l => l[3]));
      this.tex = new Float32Array((nx + 2) * (ny + 2) * 4);
      for (let i = 0; i < 260; i++) this.step(1 / 60);
    }
    step(dt) {
      this.o.set(this.p);
      const { p, q, nx, ny, pin, a, b, l, s, seed } = this, t = this.t += dt;
      const gust = 1 + .22 * Math.sin(t * .47 + seed) + .13 * Math.sin(t * 1.13 + seed * 2.1), g = 1.9, d2 = dt * dt;
      const W = this.tall ? 2.9 : 3.5;
      for (let j = 0; j < ny; j++) for (let i = 2; i < nx; i++) {
        const c = j * nx + i, k = c * 3;
        const L = k - 3, R = i < nx - 1 ? k + 3 : k, U = j ? k - nx * 3 : k, D = j < ny - 1 ? k + nx * 3 : k;
        const ax = p[R] - p[L], ay = p[R + 1] - p[L + 1], az = p[R + 2] - p[L + 2], bx = p[D] - p[U], by = p[D + 1] - p[U + 1], bz = p[D + 2] - p[U + 2];
        let mx = by * az - bz * ay, my = bz * ax - bx * az, mz = bx * ay - by * ax;
        const m = 1 / (Math.hypot(mx, my, mz) + 1e-9); mx *= m; my *= m; mz *= m;
        const vx = (p[k] - q[k]) / dt, vy = (p[k + 1] - q[k + 1]) / dt, vz = (p[k + 2] - q[k + 2]) / dt;
        const x = p[k], y = p[k + 1];
        /* eddies that travel with the wind */
        const e = .50 * Math.sin(x * 4.6 + y * 1.5 - t * 4.1 + seed) + .22 * Math.sin(x * 2.1 - y * 2.3 - t * 2.3 + seed * 3) + .36 * Math.sin(x * 8.0 + y * 2.9 - t * 6.3 + seed * 5);
        const wx = W * gust - vx, wy = .25 * gust - vy, wz = 1.05 * gust * e - vz;
        const f = (wx * mx + wy * my + wz * mz) * 3.4;
        /* the cloth may billow freely, but is held back before a fold could cover the blessed names */
        const u = i * this.dx, h = j * this.dy, gx = u * .93 - x, gy = -h - (this.tall ? .10 : .20) * u - y, gz = -p[k + 2];
        const far = Math.hypot(gx, gy, gz), hold = Math.max(0, far - .030 - .036 * u) / (far + 1e-6) * 90;
        const fx = f * mx + wx * .10 + gx * hold, fy = f * my + wy * .10 - g + gy * hold, fz = f * mz + wz * .05 + gz * hold;
        for (let o = 0; o < 3; o++) {
          const old = p[k + o], F = o ? (o > 1 ? fz : fy) : fx;
          p[k + o] += (old - q[k + o]) * .992 + F * d2; q[k + o] = old;
        }
      }
      for (let r = 0; r < 9; r++) for (let i = 0; i < l.length; i++) {
        const A = a[i], B = b[i], x = p[B] - p[A], y = p[B + 1] - p[A + 1], z = p[B + 2] - p[A + 2], d = Math.sqrt(x * x + y * y + z * z) + 1e-9;
        const st = s[i], pa = pin[A / 3], pb = pin[B / 3];
        if (pa && pb) continue;
        const c = (d - l[i]) / d * st * (pa || pb ? 1 : .5), cx = x * c, cy = y * c, cz = z * c;
        if (!pa) { p[A] += cx; p[A + 1] += cy; p[A + 2] += cz; }
        if (!pb) { p[B] -= cx; p[B + 1] -= cy; p[B + 2] -= cz; }
      }
    }
    /* positions plus one extrapolated row on every side, for smooth curved surfaces */
    pack() {
      const { nx, ny, p, o: was, mix, tex } = this, X = nx + 2, at = (i, j, o) => { const k = (j * nx + i) * 3 + o; return was[k] + (p[k] - was[k]) * mix; };
      for (let o = 0; o < 3; o++) {
        for (let j = 0; j < ny; j++) {
          for (let i = 0; i < nx; i++) tex[((j + 1) * X + i + 1) * 4 + o] = at(i, j, o);
          tex[((j + 1) * X) * 4 + o] = 2 * at(0, j, o) - at(1, j, o);
          tex[((j + 1) * X + nx + 1) * 4 + o] = 2 * at(nx - 1, j, o) - at(nx - 2, j, o);
        }
        for (let i = 0; i < X; i++) {
          tex[i * 4 + o] = 2 * tex[(X + i) * 4 + o] - tex[(2 * X + i) * 4 + o];
          tex[((ny + 1) * X + i) * 4 + o] = 2 * tex[(ny * X + i) * 4 + o] - tex[((ny - 1) * X + i) * 4 + o];
        }
      }
      return tex;
    }
  }

  /* ---------- drawing ---------- */
  const glc = document.createElement("canvas");
  const gl = glc.getContext("webgl2", { antialias: true, alpha: true, premultipliedAlpha: true });
  if (!gl) return;                       // the still pictures stay in place

  const VIEW = `
  uniform vec4 box; uniform float tall; uniform vec3 zoom;
  vec4 project(vec3 P){
    // seen slightly from below and from the side, staff leaning a little
    float a=.15,b=-.17; P.yz=mat2(cos(a),-sin(a),sin(a),cos(a))*P.yz; P.xz=mat2(cos(b),sin(b),-sin(b),cos(b))*P.xz;
    float r=-.052*(1.-tall*.72); P.xy=mat2(cos(r),sin(r),-sin(r),cos(r))*P.xy;
    float w=1.-P.z*.13; P.xy=(P.xy-vec2(box.x+box.z,box.y+box.w)*.5)/w+vec2(box.x+box.z,box.y+box.w)*.5;
    vec2 c=(P.xy-box.xy)/(box.zw-box.xy)*2.-1.; c=(c-zoom.xy)*zoom.z; return vec4(c,-P.z*.3,1.);
  }`;
  const VS = `#version 300 es
  precision highp float; precision highp sampler2D;
  in vec2 uv; uniform sampler2D pos; uniform vec2 grid,size;
  out vec2 v; out vec3 tu,tv,P;
  ${VIEW}
  void main(){
    vec2 g=uv*(grid-1.); vec2 c=min(floor(g),grid-2.),f=g-c;
    vec4 wx=vec4((1.-f.x)*(1.-f.x)*(1.-f.x),3.*f.x*f.x*f.x-6.*f.x*f.x+4.,-3.*f.x*f.x*f.x+3.*f.x*f.x+3.*f.x+1.,f.x*f.x*f.x)/6.;
    vec4 wy=vec4((1.-f.y)*(1.-f.y)*(1.-f.y),3.*f.y*f.y*f.y-6.*f.y*f.y+4.,-3.*f.y*f.y*f.y+3.*f.y*f.y+3.*f.y+1.,f.y*f.y*f.y)/6.;
    vec4 dx=vec4(-(1.-f.x)*(1.-f.x),3.*f.x*f.x-4.*f.x,-3.*f.x*f.x+2.*f.x+1.,f.x*f.x)*.5;
    vec4 dy=vec4(-(1.-f.y)*(1.-f.y),3.*f.y*f.y-4.*f.y,-3.*f.y*f.y+2.*f.y+1.,f.y*f.y)*.5;
    P=vec3(0);tu=vec3(0);tv=vec3(0);
    for(int j=0;j<4;j++)for(int i=0;i<4;i++){
      vec3 q=texelFetch(pos,ivec2(min(c+vec2(i,j),grid+1.)),0).xyz;
      P+=q*wx[i]*wy[j]; tu+=q*dx[i]*wy[j]; tv+=q*wx[i]*dy[j];
    }
    v=uv*size; gl_Position=project(P);
  }`;
  const FS = `#version 300 es
  precision highp float;
  in vec2 v; in vec3 tu,tv,P; out vec4 o;
  uniform sampler2D letters,noise; uniform vec2 size; uniform vec3 cloth,velvet; uniform float cord;
  float sdf(vec2 p){ return (texture(letters,p/size).r-.50196)*2.*.03; }
  vec4 nz(vec2 p){ return texture(noise,p)-.5; }
  // light from a tall soft window and a weaker one behind
  const vec3 L1=vec3(-.50,.52,.69), L2=vec3(.72,.10,.68);
  float satin(vec3 N,vec3 T,vec3 B,vec3 L,vec3 V,float ax,float ay){
    vec3 H=normalize(L+V); float nl=max(dot(N,L),0.),nv=max(dot(N,V),.08),nh=max(dot(N,H),.001);
    float x=dot(H,T)/ax,y=dot(H,B)/ay; return nl>0.?exp(-(x*x+y*y)/(nh*nh))*sqrt(nl/nv)/(12.566*ax*ay):0.;
  }
  void main(){
    vec3 T=normalize(tu),B=normalize(-tv),N=normalize(cross(T,B)); B=cross(N,T);
    vec3 V=normalize(vec3(-.05,-.10,1.));
    if(dot(N,V)<0.) N=-N;
    vec2 p=v;
    // drapes that fan out from the upper staff corner, and light creases
    vec2 pc=p+vec2(.10,-.06); float ang=atan(pc.y,pc.x), rad=length(pc);
    float fan=exp(-rad*1.5)*smoothstep(.10,.30,rad);
    vec2 c1=nz(p*vec2(.45,.95)+nz(p*.3).xy*.4).xy, c2=nz(vec2(ang*1.15,rad*.16)).xy, c3=nz(p*vec2(1.3,2.6)+.37).xy;
    vec2 cr=c1*.16+c2.x*fan*1.25*vec2(-sin(ang),-cos(ang))+c3*.055;
    // hem: a turned and stitched edge
    float e=min(min(size.x-p.x,p.y),size.y-p.y), hem=.030, hw=fwidth(e)+.0004;
    float ridge=smoothstep(.007,0.,abs(e-hem)); cr+=(ridge*.35)*vec2(.5,.8);
    float along=(size.x-p.x<min(p.y,size.y-p.y))?p.y:p.x;
    float stitch=smoothstep(.0022+hw,.0012,abs(e-hem+.005))*smoothstep(.30,.42,abs(fract(along*62.)-.5)+.12);
    // sleeve around the staff
    float sl=.052, sleeve=smoothstep(sl+.004,sl-.004,p.x);
    vec3 Ns=normalize(N+T*cr.x+B*cr.y);
    Ns=normalize(mix(Ns,normalize(vec3((p.x/sl-.5)*1.9,0.,.55)+vec3(0.,cr.y*.5,0.)),sleeve));
    // lettering
    float d=sdf(p), w=max(fwidth(d)*.75,.0003), out0=-.30*cord, in0=.70*cord, m=smoothstep(out0-w,out0+w,d);
    float eps=max(.0022,cord*.22); vec2 gr=vec2(sdf(p+vec2(eps,0.))-sdf(p-vec2(eps,0.)),sdf(p+vec2(0.,eps))-sdf(p-vec2(0.,eps)))/(2.*eps);
    // ---- satin
    float d1=max(dot(Ns,L1),0.),d2=max(dot(Ns,L2),0.);
    float dark=1.-step(.05,max(cloth.r,cloth.g));
    float s1=satin(Ns,T,B,L1,V,.115,.34),s1b=satin(Ns,T,B,normalize(L1+vec3(.30,-.16,.0)),V,.10,.30),s2=satin(Ns,T,B,L2,V,.13,.40);
    float fr=pow(1.-max(dot(Ns,V),0.),4.);
    float cave=.42+.58*smoothstep(-.05,.62,dot(N,normalize(vec3(-.3,.45,.84))));
    vec3 hue=cloth/(max(cloth.r,max(cloth.g,cloth.b))+.001);
    vec3 tint=mix(mix(hue,vec3(1.),.17),vec3(.92,.93,1.),dark);
    float weave=1.+nz(p*vec2(7.,30.)).x*.16;
    vec3 sat=cloth*mix(.06+1.02*d1*d1+.28*d2,.4+d1,dark)*cave+tint*max(s1*.120+s1b*.050+s2*.046+fr*.05-.009*dark,0.)*weave*cave*mix(1.35,1.0,dark);
    sat*=1.-.55*stitch; sat*=1.-.30*smoothstep(.006,0.,abs(p.x-sl));
    // the velvet stands on the satin: soft shadow on the lower right, pressed seam around it
    float sh=smoothstep(-.016,.004,sdf(p-vec2(.007,.009))+cord*.35); sat*=1.-.62*sh*(1.-m);
    sat*=1.-.55*smoothstep(out0-.008,out0,d)*(1.-m);
    // ---- velvet
    float di=d-in0, edge=smoothstep(.012,0.,di);
    vec3 Nv=normalize(N+T*(cr.x*.35+c1.x*.10)+B*(cr.y*.35+c1.y*.10)-(T*gr.x-B*gr.y)*edge*.85);
    float nap=nz(p*2.3+.2).w, fine=nz(p*31.).z+nz(p*19.+.5).x*.7;
    float fade=1./(1.+pow(fwidth(p.x)*260.,2.)); fine*=fade;
    Nv=normalize(Nv+T*(nap*.45+fine*.07)+B*(nap*.34+fine*.07));
    float nv=max(dot(Nv,V),0.), wr=dot(Nv,L1);
    // pile scatters light at its tips: dark when faced, glowing where it turns away
    vec3 H1=normalize(L1+V); float sn=sqrt(max(1.-pow(max(dot(Nv,H1),0.),2.),0.));
    float tip=pow(sn,1.8)*smoothstep(-.25,.7,wr), rim=pow(1.-nv,2.2);
    float pale=step(.5,velvet.g), pile=1.+fine*.26+nap*mix(.60,.26,pale);
    vec3 vel=velvet*(mix(.13,.34,pale)+mix(.62,.60,pale)*smoothstep(-.35,1.,wr)*(.55+.45*wr))*pile;
    vel+=mix(velvet,vec3(1.,.55,.5),mix(.05,.35,pale))*(tip*mix(.85,.20,pale)+rim*mix(.9,.22,pale))*pile;
    vel*=1.-mix(.62,.42,pale)*smoothstep(cord*.38,0.,di); vel*=.70+.30*cave;
    // ---- edging: a raised cord of fine satin stitches that runs around every letter
    vec3 G=normalize(T*gr.x-B*gr.y+N*1e-4), A=normalize(cross(N,G));
    float t=clamp((d-.20*cord)/(.50*cord),-1.,1.);
    vec2 cs=texture(letters,p/size).gb-.50196; float th=atan(cs.y,cs.x);
    float turns=floor(.06/max(cord*.27,.0019)+.5), q0=th*turns+t*1.15*3.1416, px=length(vec2(dFdx(p.x),dFdy(p.y)))*turns/.06;
    float fine1=clamp(1.25-px*2.1,0.,1.)*smoothstep(.10,.30,length(cs));
    float groove=(.5+.5*cos(q0))*fine1, slope=sin(q0)*fine1;
    vec3 Nc=normalize(N*sqrt(max(1.02-t*t,.02))+G*t*.96+A*slope*.50);
    vec3 dirT=normalize(A*.42+G*.9*sqrt(max(1.-t*t,.05))-N*t*.8);      // thread lies across the cord, slightly slanted
    float wc=dot(Nc,L1), hv=dot(dirT,H1), sheen=pow(max(1.-hv*hv,0.),14.)*smoothstep(-.1,.6,wc);
    float vary=1.+nz(p*13.+.3).y*.34+nz(vec2(floor(q0/6.2832)*.137,.4)).x*.26*fine1;
    vec3 silk=mix(velvet*1.38+vec3(.02,0.,0.)*(1.-pale),velvet*1.02,pale);
    vec3 ed=silk*(mix(.14,.24,pale)+.92*max(wc*.85+.15,0.)+.22*max(dot(Nc,L2),0.))*vary;
    ed+=mix(velvet+vec3(.10,.035,.03),vec3(1.),mix(.08,.6,pale))*(sheen*mix(.34,.16,pale)+pow(max(dot(Nc,H1),0.),24.)*mix(.20,.14,pale));
    ed*=1.-.50*groove; ed*=.62+.38*smoothstep(1.,.62,abs(t)); ed*=.66+.34*cave;
    float onCord=1.-smoothstep(in0-w*.8,in0+w*.8,d);
    vec3 c=mix(sat,mix(vel,ed,onCord),m);
    c=c*1.18; c=c*(1.+c*.18)/(1.+c*.62); c=pow(c,vec3(1./2.2));
    o=vec4(c,1.);
  }`;
  const PV = `#version 300 es
  precision highp float; in vec2 uv; out vec2 v; uniform vec2 size; uniform float foot;
  ${VIEW}
  void main(){ v=uv; float r=.0165; vec3 P=vec3(.026+(uv.x-.5)*2.*r,.022-uv.y*(foot+.022),-.012); gl_Position=project(P); }`;
  const PF = `#version 300 es
  precision highp float; in vec2 v; out vec4 o; uniform float foot;
  void main(){ float x=v.x*2.-1.; float z=sqrt(max(1.-x*x,0.)); vec3 N=vec3(x,0.,z);
    float s=pow(max(dot(N,normalize(vec3(-.42,0.,.9))),0.),26.)*.50+pow(max(dot(N,normalize(vec3(.8,0.,.6))),0.),12.)*.10;
    float y=v.y*foot; s*=.9+.1*sin(y*9.); vec3 c=vec3(.020)*(.4+z)+s*vec3(.50,.50,.52); c*=smoothstep(0.,.010,y)*.6+.4;
    o=vec4(pow(c,vec3(1./2.2)),1.); }`;

  const prog = (v, f) => {
    const P = gl.createProgram();
    [[gl.VERTEX_SHADER, v], [gl.FRAGMENT_SHADER, f]].forEach(([t, s]) => {
      const S = gl.createShader(t); gl.shaderSource(S, s); gl.compileShader(S);
      if (!gl.getShaderParameter(S, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(S));
      gl.attachShader(P, S);
    });
    gl.bindAttribLocation(P, 0, "uv"); gl.linkProgram(P);
    const u = {}; for (let i = 0; i < gl.getProgramParameter(P, gl.ACTIVE_UNIFORMS); i++) { const n = gl.getActiveUniform(P, i).name; u[n] = gl.getUniformLocation(P, n); }
    return { P, u };
  };
  const mesh = (nx, ny) => {
    const a = [], e = [];
    for (let j = 0; j <= ny; j++) for (let i = 0; i <= nx; i++) a.push(i / nx, j / ny);
    for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const k = j * (nx + 1) + i; e.push(k, k + 1, k + nx + 1, k + 1, k + nx + 2, k + nx + 1); }
    const vao = gl.createVertexArray(); gl.bindVertexArray(vao);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(a), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(e), gl.STATIC_DRAW);
    return { vao, n: e.length };
  };
  let cloth, pole;
  try { cloth = prog(VS, FS); pole = prog(PV, PF); } catch (e) { console.warn(e); return; }
  const wide = mesh(180, 112), high = mesh(64, 270), stick = mesh(1, 1);

  /* tiling smooth noise, used for creases, velvet pile and weave */
  const noise = (() => {
    const S = 256, d = new Uint8Array(S * S * 4); let r = 7;
    const rnd = () => (r = (r * 16807) % 2147483647) / 2147483647;
    for (let c = 0; c < 4; c++) {
      const sum = new Float32Array(S * S);
      for (const [n, a] of [[8, .5], [16, .3], [32, .18], [64, .12]]) {
        const g = Float32Array.from({ length: n * n }, rnd), q = S / n;
        for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
          const i = Math.floor(x / q), j = Math.floor(y / q); let u = x / q - i, w = y / q - j; u = u * u * (3 - 2 * u); w = w * w * (3 - 2 * w);
          const G = (a, b) => g[(b % n) * n + a % n];
          sum[y * S + x] += a * ((G(i, j) * (1 - u) + G(i + 1, j) * u) * (1 - w) + (G(i, j + 1) * (1 - u) + G(i + 1, j + 1) * u) * w);
        }
      }
      for (let k = 0; k < S * S; k++) d[k * 4 + c] = Math.max(0, Math.min(255, (sum[k] / 1.1 - .5) * 1.7 * 255 + 127.5));
    }
    const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, S, S, 0, gl.RGBA, gl.UNSIGNED_BYTE, d); gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    return t;
  })();
  const aniso = gl.getExtension("EXT_texture_filter_anisotropic");

  const posTex = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, posTex);
  [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER].forEach(f => gl.texParameteri(gl.TEXTURE_2D, f, gl.NEAREST));
  [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T].forEach(f => gl.texParameteri(gl.TEXTURE_2D, f, gl.CLAMP_TO_EDGE));

  const BOX = { wide: [-.17, -1.70, 1.73, .10], tall: [-.34, -4.86, 1.16, .10] }, FOOT = { wide: 1.86, tall: 5.0 };
  let quality = 1;
  const views = [...document.querySelectorAll("canvas[data-flag]")].map(el => {
    const id = el.dataset.flag, f = FLAGS[id], v = { el, id, f, ctx: el.getContext("2d"), on: false, ready: false, z: 1, zx: 0, zy: 0, goal: 1, cx: 0, cy: 0 };
    const im = new Image();
    im.onload = () => {
      v.tex = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, v.tex);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, im); gl.generateMipmap(gl.TEXTURE_2D);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
      [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T].forEach(k => gl.texParameteri(gl.TEXTURE_2D, k, gl.CLAMP_TO_EDGE));
      if (aniso) gl.texParameterf(gl.TEXTURE_2D, aniso.TEXTURE_MAX_ANISOTROPY_EXT, 4);
      v.ready = true; if (still) draw(v);
    };
    im.src = LETTERING[id];
    return v;
  });

  function draw(v) {
    const { f, el } = v, T = f.tall ? 1 : 0, r = Math.min(devicePixelRatio || 1, 3) * quality;
    const W = Math.round(el.clientWidth * r), H = Math.round(el.clientHeight * r);
    if (!W || !v.ready) return;
    v.cloth = v.cloth || (new Cloth(!!T, +v.id * 1.7));
    if (el.width !== W || el.height !== H) { el.width = W; el.height = H; }
    if (glc.width < W || glc.height < H) { glc.width = Math.max(glc.width, W); glc.height = Math.max(glc.height, H); }
    const C = v.cloth, b = BOX[T ? "tall" : "wide"], foot = FOOT[T ? "tall" : "wide"];
    gl.viewport(0, 0, W, H); gl.enable(gl.DEPTH_TEST); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.useProgram(pole.P); gl.uniform4fv(pole.u.box, b); gl.uniform1f(pole.u.tall, T); gl.uniform1f(pole.u.foot, foot); gl.uniform3f(pole.u.zoom, v.zx, v.zy, v.z);
    gl.bindVertexArray(stick.vao); gl.drawElements(gl.TRIANGLES, stick.n, gl.UNSIGNED_SHORT, 0);
    gl.useProgram(cloth.P); const u = cloth.u;
    gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, posTex);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA32F, C.nx + 2, C.ny + 2, 0, gl.RGBA, gl.FLOAT, C.pack());
    gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, v.tex);
    gl.activeTexture(gl.TEXTURE2); gl.bindTexture(gl.TEXTURE_2D, noise);
    gl.uniform1i(u.pos, 0); gl.uniform1i(u.letters, 1); gl.uniform1i(u.noise, 2);
    gl.uniform2f(u.grid, C.nx, C.ny); gl.uniform2f(u.size, C.w, C.h); gl.uniform4fv(u.box, b); gl.uniform1f(u.tall, T);
    gl.uniform3fv(u.cloth, f.cloth); gl.uniform3fv(u.velvet, f.velvet); gl.uniform1f(u.cord, f.cord); gl.uniform3f(u.zoom, v.zx, v.zy, v.z);
    const m = T ? high : wide; gl.bindVertexArray(m.vao); gl.drawElements(gl.TRIANGLES, m.n, gl.UNSIGNED_SHORT, 0);
    v.ctx.clearRect(0, 0, W, H); v.ctx.drawImage(glc, 0, glc.height - H, W, H, 0, 0, W, H);
    el.classList.add("live");
  }

  /* tap a parcham to look at the stitching, tap again to step back */
  const look = (v, x, y) => {
    v.goal = v.goal > 1 ? 1 : (v.f.tall ? 3 : 3.6);
    if (v.goal > 1) { const m = 1 - 1 / v.goal; v.cx = Math.max(-m, Math.min(m, x)); v.cy = Math.max(-m, Math.min(m, y)); }
    v.el.setAttribute("aria-pressed", v.goal > 1); v.el.style.cursor = v.goal > 1 ? "zoom-out" : "zoom-in";
    if (still) { glide(v, 1); draw(v); }
  };
  const glide = (v, k) => {                 // move towards the chosen closeness
    v.z += (v.goal - v.z) * k; if (Math.abs(v.goal - v.z) < .002) v.z = v.goal;
    const e = v.z > 1 ? (1 - 1 / v.z) / (1 - 1 / (v.f.tall ? 3 : 3.6)) : 0; v.zx = v.cx * e; v.zy = v.cy * e;
  };
  views.forEach(v => {
    v.el.addEventListener("click", e => { if (v.el.closest(".pic")) return; const b = v.el.getBoundingClientRect(); look(v, (e.clientX - b.left) / b.width * 2 - 1, 1 - (e.clientY - b.top) / b.height * 2); });
    v.el.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); look(v, -.1, .35); } });
  });

  /* only the parchams on screen move */
  const seen = new IntersectionObserver(es => es.forEach(e => { views.find(v => v.el === e.target).on = e.isIntersecting; }), { rootMargin: "80px" });
  views.forEach(v => seen.observe(v.el));
  window.parcham = { views, draw, reset: el => { const v = views.find(x => x.el === el); if (v) { v.goal = v.z = 1; v.zx = v.zy = 0; if (still) requestAnimationFrame(() => draw(v)); } } };
  if (still) { addEventListener("resize", () => views.forEach(draw)); return; }
  let last = 0, owed = 0, slow = 0;
  const tick = now => {
    requestAnimationFrame(tick);
    const dt = Math.min((now - last) / 1000, .05); last = now; owed += dt * SLOW;
    const n = Math.min(Math.floor(owed * 60), 3); owed = Math.min(owed - n / 60, 1 / 60);
    let fresh = false;
    for (const v of views) if (v.on && v.ready && (!window.parchamFocus || window.parchamFocus === v.el)) {
      if (!v.cloth) { if (fresh) continue; fresh = true; }       // build at most one cloth per frame
      else { for (let i = 0; i < n; i++) v.cloth.step(1 / 60); v.cloth.mix = owed * 60; }
      glide(v, 1 - Math.exp(-dt * 7));
      draw(v);
    }
    if (!fresh && dt > .03) { if (++slow > 50 && quality > .6) { quality -= .2; slow = 0; } } else slow = Math.max(0, slow - .5);
  };
  requestAnimationFrame(tick);
})();
