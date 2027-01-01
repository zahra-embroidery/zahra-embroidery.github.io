/* The opening picture is alive: the whole cloth moves in a slow breeze, the lantern flame flickers and its glow
   breathes on the cloth and stone, and a little dust drifts through the light. Staff, lantern and wall stay still. */
(() => {
  const SPEED = .5;      // 1 = brisker, smaller = slower
  const box = document.querySelector(".hero .poster");
  if (!box || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const W = 1122, H = 1402, HOLD = "data:image/png;base64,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";   // how freely each part of the cloth can move
  const cv = document.createElement("canvas"), gl = cv.getContext("webgl", { alpha: false, antialias: false });
  if (!gl) return;
  const VS = "attribute vec2 a;uniform vec4 m;varying vec2 p;void main(){gl_Position=vec4(a*2.-1.,0.,1.);p=m.xy+vec2(a.x,1.-a.y)*m.zw;}";
  const FS = `precision highp float;varying vec2 p;uniform sampler2D pic,hold;uniform float t;
  const vec2 S=vec2(1122.,1402.);
  // a few slow swells that run from the staff across the cloth
  vec3 wave(vec2 q){
    vec2 k1=vec2(.0150,.0042),k2=vec2(.0092,-.0066),k3=vec2(.0235,.0110);
    float a=dot(q,k1)-t*1.55,b=dot(q,k2)-t*1.02+1.3,c=dot(q,k3)-t*2.25+.6;
    float h=sin(a)+.75*sin(b)+.34*sin(c);
    float s=cos(a)*.0150+.75*cos(b)*.0092+.34*cos(c)*.0235;
    return vec3(h*10.+sin(t*.55)*7.,h*12.5+cos(t*.43)*7.,s*46.);
  }
  float noise(float x){ return sin(x)*.5+sin(x*2.17+1.3)*.3+sin(x*4.61+.7)*.2; }
  float rnd(float n){ return fract(sin(n*127.1)*43758.5453); }
  void main(){
    vec2 q=p; float w=0.; vec3 v=vec3(0.);
    for(int i=0;i<4;i++){ w=texture2D(hold,q/S).r; v=wave(q); q=p-v.xy*w; }
    // the flame: rooted at the wick, leaning and stretching towards its tip
    vec2 f=(p-vec2(985.,1112.))/vec2(40.,66.); float in1=smoothstep(1.,.35,length(f));
    float up=clamp((1146.-p.y)/78.,0.,1.4);
    vec2 lean=vec2(noise(t*3.1+up*1.6)*9.*up*up, noise(t*4.3+2.)*-9.*up);
    q=mix(q,p-lean,in1);
    vec3 c=texture2D(pic,q/S).rgb; float l=max(c.r,max(c.g,c.b));
    c*=1.+w*v.z*.58;                                   // folds catch and lose the light
    c+=w*max(v.z,0.)*max(v.z,0.)*.030*vec3(1.,.97,.97)*(.35+l*1.6);
    // its red glow on the glass, the stone and the cloth
    float near=exp(-pow(length((p-vec2(985.,1110.))/vec2(330.,300.)),2.)), red=clamp((c.r-max(c.g,c.b))*6.,0.,1.);
    float flick=noise(t*2.6)*.6+noise(t*6.9+4.)*.4;
    c*=1.+near*red*flick*.42; c.r+=near*.030*(.55+.45*flick);
    c+=vec3(.95,.10,.07)*exp(-pow(length((p-vec2(985.,1108.))/vec2(62.,78.)),2.))*(.10+.10*flick);
    // dust in the beam from the window
    float beam=smoothstep(330.,60.,abs(dot(p-vec2(1000.,230.),vec2(.50,.866))))*smoothstep(330.,700.,p.x), d=0.;
    if(beam>0.) for(int i=0;i<9;i++){
      float n=float(i); vec2 o=vec2(480.+660.*fract(rnd(n)+t*(.006+.006*rnd(n+30.))),620.*fract(rnd(n+9.)-t*(.007+.008*rnd(n+50.)))+20.);
      o+=vec2(sin(t*.5+n),cos(t*.4+n*2.))*9.; float r=1.5+1.7*rnd(n+70.);
      d+=exp(-dot(p-o,p-o)/(r*r))*(.5+.5*sin(t*.9+n*2.4));
    }
    c+=d*beam*.42;
    gl_FragColor=vec4(c,1.);
  }`;
  const P = gl.createProgram();
  for (const [k, s] of [[gl.VERTEX_SHADER, VS], [gl.FRAGMENT_SHADER, FS]]) {
    const S = gl.createShader(k); gl.shaderSource(S, s); gl.compileShader(S);
    if (!gl.getShaderParameter(S, gl.COMPILE_STATUS)) { console.warn(gl.getShaderInfoLog(S)); return; }
    gl.attachShader(P, S);
  }
  gl.linkProgram(P); gl.useProgram(P);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0); gl.bindAttribLocation(P, 0, "a"); gl.linkProgram(P); gl.useProgram(P); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  const U = n => gl.getUniformLocation(P, n), um = U("m"), ut = U("t");
  gl.uniform1i(U("pic"), 0); gl.uniform1i(U("hold"), 1);
  const load = (unit, src) => {
    gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, src);
    for (const [k, v] of [["MIN_FILTER", "LINEAR"], ["MAG_FILTER", "LINEAR"], ["WRAP_S", "CLAMP_TO_EDGE"], ["WRAP_T", "CLAMP_TO_EDGE"]]) gl.texParameteri(gl.TEXTURE_2D, gl["TEXTURE_" + k], gl[v]);
  };
  const size = () => {                      // same crop as the still background picture
    const r = Math.min(devicePixelRatio || 1, 2), w = box.clientWidth, h = box.clientHeight;
    cv.width = Math.round(w * r); cv.height = Math.round(h * r); gl.viewport(0, 0, cv.width, cv.height);
    const k = Math.max(w / W, h / H), [x, y] = getComputedStyle(box).backgroundPosition.split(" ").map(n => parseFloat(n) / 100);
    gl.uniform4f(um, (W - w / k) * x, (H - h / k) * y, w / k, h / k);
  };
  const picture = src => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = src; });
  const url = getComputedStyle(box).backgroundImage.slice(4, -1).replace(/"/g, "");
  Promise.all([fetch(url).then(r => r.blob()).then(createImageBitmap), picture(HOLD)]).then(([pic, hold]) => {
    load(0, pic); load(1, hold);
    let on = false, last = 0, clock = 4;
    const tick = now => {
      if (!on) return;
      requestAnimationFrame(tick);
      if (now - last < 30) return;
      clock += Math.min((now - last) / 1000, .06) * SPEED; last = now;
      gl.uniform1f(ut, clock); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      if (!cv.parentNode) box.append(cv);
    };
    new ResizeObserver(size).observe(box); size();
    new IntersectionObserver(([e]) => { const was = on; on = e.isIntersecting; if (on && !was) requestAnimationFrame(tick); }).observe(box);
  }).catch(() => {});                       // the still picture simply stays
})();
