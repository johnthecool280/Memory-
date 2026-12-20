/* DUN room scene: tiny WebGL2 glTF renderer + cinematic intro director. No dependencies. */
(function(){
'use strict';
var DS=window.DunScene={state:'none',ready:false};
var gl,cv,W=1,H=1,DPR=1;
/* ================= math ================= */
function m4(){var o=new Float32Array(16);o[0]=o[5]=o[10]=o[15]=1;return o}
function mul(a,b,o){o=o||new Float32Array(16);for(var c=0;c<4;c++)for(var r=0;r<4;r++){var s=0;for(var k=0;k<4;k++)s+=a[k*4+r]*b[c*4+k];o[c*4+r]=s}return o}
function trs(t,q,s,o){o=o||new Float32Array(16);var x=q[0],y=q[1],z=q[2],w=q[3],x2=x+x,y2=y+y,z2=z+z,xx=x*x2,xy=x*y2,xz=x*z2,yy=y*y2,yz=y*z2,zz=z*z2,wx=w*x2,wy=w*y2,wz=w*z2;
  o[0]=(1-(yy+zz))*s[0];o[1]=(xy+wz)*s[0];o[2]=(xz-wy)*s[0];o[3]=0;
  o[4]=(xy-wz)*s[1];o[5]=(1-(xx+zz))*s[1];o[6]=(yz+wx)*s[1];o[7]=0;
  o[8]=(xz+wy)*s[2];o[9]=(yz-wx)*s[2];o[10]=(1-(xx+yy))*s[2];o[11]=0;
  o[12]=t[0];o[13]=t[1];o[14]=t[2];o[15]=1;return o}
function trans(x,y,z){var o=m4();o[12]=x;o[13]=y;o[14]=z;return o}
function qmul(a,b){return[a[3]*b[0]+a[0]*b[3]+a[1]*b[2]-a[2]*b[1],a[3]*b[1]-a[0]*b[2]+a[1]*b[3]+a[2]*b[0],a[3]*b[2]+a[0]*b[1]-a[1]*b[0]+a[2]*b[3],a[3]*b[3]-a[0]*b[0]-a[1]*b[1]-a[2]*b[2]]}
function qax(x,y,z,a){var s=Math.sin(a/2);return[x*s,y*s,z*s,Math.cos(a/2)]}
function qeul(rx,ry,rz){return qmul(qax(0,0,1,rz),qmul(qax(0,1,0,ry),qax(1,0,0,rx)))}   /* R = Rz*Ry*Rx */
function qslerp(a,b,t){var d=a[0]*b[0]+a[1]*b[1]+a[2]*b[2]+a[3]*b[3],s=1;if(d<0){d=-d;s=-1}
  var k0,k1;if(d>.9995){k0=1-t;k1=t}else{var th=Math.acos(d),sn=Math.sin(th);k0=Math.sin((1-t)*th)/sn;k1=Math.sin(t*th)/sn}
  var q=[k0*a[0]+s*k1*b[0],k0*a[1]+s*k1*b[1],k0*a[2]+s*k1*b[2],k0*a[3]+s*k1*b[3]],l=Math.hypot(q[0],q[1],q[2],q[3]);return[q[0]/l,q[1]/l,q[2]/l,q[3]/l]}
function qmat(q){return trs([0,0,0],q,[1,1,1])}
function persp(fy,asp,n,f,o){o=o||new Float32Array(16);var t=1/Math.tan(fy/2);o.fill(0);o[0]=t/asp;o[5]=t;o[10]=(f+n)/(n-f);o[11]=-1;o[14]=2*f*n/(n-f);return o}
function lookAt(e,c,up,o){o=o||new Float32Array(16);var zx=e[0]-c[0],zy=e[1]-c[1],zz=e[2]-c[2],l=Math.hypot(zx,zy,zz);zx/=l;zy/=l;zz/=l;
  var xx=up[1]*zz-up[2]*zy,xy=up[2]*zx-up[0]*zz,xz=up[0]*zy-up[1]*zx;l=Math.hypot(xx,xy,xz);xx/=l;xy/=l;xz/=l;
  var yx=zy*xz-zz*xy,yy=zz*xx-zx*xz,yz=zx*xy-zy*xx;
  o[0]=xx;o[1]=yx;o[2]=zx;o[3]=0;o[4]=xy;o[5]=yy;o[6]=zy;o[7]=0;o[8]=xz;o[9]=yz;o[10]=zz;o[11]=0;
  o[12]=-(xx*e[0]+xy*e[1]+xz*e[2]);o[13]=-(yx*e[0]+yy*e[1]+yz*e[2]);o[14]=-(zx*e[0]+zy*e[1]+zz*e[2]);o[15]=1;return o}
function nmat(m){var a=m[0],b=m[1],c=m[2],d=m[4],e=m[5],f=m[6],g=m[8],h=m[9],i=m[10];
  var A=e*i-f*h,B=f*g-d*i,C=d*h-e*g,det=a*A+b*B+c*C||1,id=1/det;
  return new Float32Array([A*id,(c*h-b*i)*id,(b*f-c*e)*id,B*id,(a*i-c*g)*id,(c*d-a*f)*id,C*id,(b*g-a*h)*id,(a*e-b*d)*id])}
function clamp(x,a,b){return x<a?a:x>b?b:x}
function sm(x){x=clamp(x,0,1);return x*x*(3-2*x)}
function sm5(x){x=clamp(x,0,1);return x*x*x*(x*(x*6-15)+10)}
function mix(a,b,t){return a+(b-a)*t}
function mixv(a,b,t){var o=[];for(var i=0;i<a.length;i++)o.push(a[i]+(b[i]-a[i])*t);return o}
/* Catmull-Rom through [t,[..]] keys (non-uniform times), smooth velocity, holds via duplicate keys */
function spline(keys){
  var n=keys.length;
  return function(t){
    if(t<=keys[0][0])return keys[0][1].slice?keys[0][1].slice():keys[0][1];
    if(t>=keys[n-1][0])return keys[n-1][1].slice?keys[n-1][1].slice():keys[n-1][1];
    var i=0;while(i<n-2&&t>keys[i+1][0])i++;
    var k0=keys[Math.max(0,i-1)],k1=keys[i],k2=keys[i+1],k3=keys[Math.min(n-1,i+2)],u=(t-k1[0])/(k2[0]-k1[0]);
    var sc=(k2[0]-k1[0]),o=[],isn=typeof k1[1]==='number';var v0=isn?[k0[1]]:k0[1],v1=isn?[k1[1]]:k1[1],v2=isn?[k2[1]]:k2[1],v3=isn?[k3[1]]:k3[1];
    for(var d=0;d<v1.length;d++){
      var m1=(v2[d]-v0[d])/Math.max(1e-6,(k2[0]-k0[0]))*sc,m2=(v3[d]-v1[d])/Math.max(1e-6,(k3[0]-k1[0]))*sc;
      if(k0===k1)m1=0;if(k2===k3)m2=0;
      var u2=u*u,u3=u2*u;o.push((2*u3-3*u2+1)*v1[d]+(u3-2*u2+u)*m1+(-2*u3+3*u2)*v2[d]+(u3-u2)*m2)}
    return isn?o[0]:o}}
/* ================= shaders ================= */
var VS='#version 300 es\nlayout(location=0) in vec3 a_pos;layout(location=1) in vec3 a_nrm;layout(location=2) in vec2 a_uv;layout(location=3) in vec4 a_col;\nuniform mat4 u_model,u_vp,u_lvp;uniform mat3 u_nm;\nout vec3 v_wp;out vec3 v_n;out vec2 v_uv;out vec4 v_col;out vec4 v_ls;\nvoid main(){vec4 wp=u_model*vec4(a_pos,1.);v_wp=wp.xyz;v_n=u_nm*a_nrm;v_uv=a_uv;v_col=a_col;v_ls=u_lvp*wp;gl_Position=u_vp*wp;}';
var FS='#version 300 es\nprecision highp float;precision highp sampler2DShadow;\n'+
'in vec3 v_wp;in vec3 v_n;in vec2 v_uv;in vec4 v_col;in vec4 v_ls;out vec4 o;\n'+
'uniform vec4 u_base;uniform float u_metal,u_rough,u_ns,u_cut;uniform vec3 u_em;uniform int u_fl;uniform vec2 u_coat;uniform vec2 u_an;\n'+
'uniform sampler2D t_base,t_mr,t_n,t_em,t_an;uniform sampler2DShadow t_sh;\n'+
'uniform vec3 u_cam,u_scol,u_gcol,u_fog;uniform float u_time,u_exp;uniform vec4 u_lp[4];uniform vec4 u_ld[4];uniform vec4 u_lc[4];uniform float u_shw;\n'+
'const float PI=3.14159265;\n'+
'float D_GGX(float nh,float a){float a2=a*a;float d=nh*nh*(a2-1.)+1.;return a2/(PI*d*d+1e-6);}\n'+
'float D_Aniso(float nh,float th,float bh,float at,float ab){float d=th*th/(at*at)+bh*bh/(ab*ab)+nh*nh;return 1./(PI*at*ab*d*d+1e-6);}\n'+
'float V_S(float nl,float nv,float a){float a2=a*a;float gv=nl*sqrt(nv*nv*(1.-a2)+a2);float gl=nv*sqrt(nl*nl*(1.-a2)+a2);return .5/(gv+gl+1e-5);}\n'+
'vec3 F_S(vec3 f0,float vh){return f0+(1.-f0)*pow(1.-vh,5.);}\n'+
'vec3 envc(vec3 r,float rough,vec3 V){float h=r.z*.5+.5;vec3 c=mix(u_gcol*1.3,u_scol*1.6,smoothstep(.1,.95,h));\n'+
'  for(int i=0;i<3;i++){vec3 d=u_lp[i].w>1.5?-u_ld[i].xyz:normalize(u_lp[i].xyz-v_wp);c+=u_lc[i].rgb*(u_lp[i].w>1.5?.35:.05)*pow(max(dot(r,d),0.),mix(220.,5.,rough))*(1.-.5*rough);}\n'+
'  return c;}\n'+
'vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}\n'+
'void main(){\n'+
' vec4 bc=u_base*v_col;if((u_fl&1)!=0)bc*=texture(t_base,v_uv);\n'+
' if(u_cut>0.&&bc.a<u_cut)discard;\n'+
' float metal=u_metal,rough=u_rough;if((u_fl&2)!=0){vec4 m=texture(t_mr,v_uv);rough*=m.g;metal*=m.b;}\n'+
' rough=clamp(rough,.045,1.);\n'+
' vec3 N=normalize(v_n);if(!gl_FrontFacing)N=-N;\n'+
' vec3 dp1=dFdx(v_wp),dp2=dFdy(v_wp);vec2 du1=dFdx(v_uv),du2=dFdy(v_uv);\n'+
' vec3 d2p=cross(dp2,N),d1p=cross(N,dp1);vec3 T=d2p*du1.x+d1p*du2.x;vec3 B=d2p*du1.y+d1p*du2.y;float im=inversesqrt(max(max(dot(T,T),dot(B,B)),1e-20));T*=im;B*=im;\n'+
' if((u_fl&4)!=0){vec3 tn=texture(t_n,v_uv).xyz*2.-1.;tn.xy*=u_ns;tn.y=-tn.y;N=normalize(mat3(T,B,N)*tn);}\n'+
' vec3 V=normalize(u_cam-v_wp);float nv=max(dot(N,V),1e-3);\n'+
' vec3 f0=mix(vec3(.04),bc.rgb,metal);vec3 dif=bc.rgb*(1.-metal);\n'+
' float a=rough*rough;float an=0.,at=a,ab=a;vec3 AT=T,AB=-B;\n'+
' if((u_fl&16)!=0){vec3 ad=texture(t_an,v_uv).xyz;vec2 dv=normalize(ad.xy*2.-1.+1e-4);an=u_an.x*ad.z;AT=normalize(T*dv.x+(-B)*dv.y);AB=cross(N,AT);at=mix(a,1.,an*an);}\n'+
' vec3 col=vec3(0.);\n'+
' for(int i=0;i<4;i++){\n'+
'  vec3 lc=u_lc[i].rgb;if(lc.r+lc.g+lc.b<=0.)continue;vec3 P=u_lp[i].xyz;float ty=u_lp[i].w;vec3 L;float att=1.;\n'+
'  if(ty>1.5){L=-u_ld[i].xyz;}else{vec3 d=P-v_wp;float dist=length(d);L=d/dist;att=1./(1.+dist*dist*u_lc[i].w);if(ty>.5){float c=dot(-L,u_ld[i].xyz);float co=u_ld[i].w;att*=smoothstep(co,co+(1.-co)*.55,c);}}\n'+
'  float nl=max(dot(N,L),0.);if(nl<=0.)continue;\n'+
'  float sh=1.;if(i==0&&u_shw>0.){vec3 sc=v_ls.xyz/v_ls.w*.5+.5;if(sc.x>0.&&sc.x<1.&&sc.y>0.&&sc.y<1.&&sc.z<1.){sh=0.;float tx=1./2048.;for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++)sh+=texture(t_sh,vec3(sc.xy+vec2(float(x),float(y))*tx*1.5,sc.z-.0012));sh/=9.;}}\n'+
'  vec3 Hh=normalize(L+V);float nh=max(dot(N,Hh),0.),vh=max(dot(V,Hh),0.);\n'+
'  float Dv=(an>0.)?D_Aniso(nh,dot(AT,Hh),dot(AB,Hh),at,ab):D_GGX(nh,a);\n'+
'  vec3 F=F_S(f0,vh);vec3 spec=F*Dv*V_S(nl,nv,max(a,.08));\n'+
'  if(u_coat.x>0.){float ac=max(u_coat.y*u_coat.y,.02);spec+=vec3(.04+.96*pow(1.-vh,5.))*u_coat.x*D_GGX(nh,ac)*V_S(nl,nv,ac)*.6;}\n'+
'  col+=(dif/PI*(1.-F*.0)+spec)*lc*att*nl*sh;}\n'+
' vec3 amb=mix(u_gcol,u_scol,N.z*.5+.5);float ao=.75+.25*clamp(N.z*.5+.5,0.,1.);\n'+
' col+=dif*amb*ao;\n'+
' vec3 R=reflect(-V,N);vec3 Fr=f0+(max(vec3(1.-rough),f0)-f0)*pow(1.-nv,5.);col+=envc(R,rough,V)*Fr*mix(1.,.55,rough)*ao;\n'+
' if(u_coat.x>0.)col+=envc(R,.2,V)*(.04+.96*pow(1.-nv,5.))*u_coat.x*.5;\n'+
' vec3 em=u_em;if((u_fl&8)!=0)em*=texture(t_em,v_uv).rgb;col+=em;\n'+
' col*=u_exp;float fd=length(u_cam-v_wp);col=mix(col,u_fog*u_exp,1.-exp(-fd*.028));\n'+
' col=aces(col);col=pow(col,vec3(1./2.2));\n'+
' o=vec4(col,(u_cut>0.)?1.:bc.a);}';
var SVS='#version 300 es\nlayout(location=0) in vec3 a_pos;uniform mat4 u_model,u_lvp;void main(){gl_Position=u_lvp*u_model*vec4(a_pos,1.);}';
var SFS='#version 300 es\nprecision mediump float;void main(){}';
var BVS='#version 300 es\nlayout(location=0) in vec4 a_p;uniform mat4 u_vp;out float v_a;void main(){v_a=a_p.w;gl_Position=u_vp*vec4(a_p.xyz,1.);}';
var BFS='#version 300 es\nprecision mediump float;in float v_a;uniform vec3 u_c;uniform float u_k;out vec4 o;void main(){o=vec4(u_c*v_a*u_k,1.);}';
var DVS='#version 300 es\nlayout(location=0) in vec4 a_p;uniform mat4 u_vp;uniform float u_t,u_sz,u_k;uniform vec3 u_c;out float v_a;\nvoid main(){vec3 p=a_p.xyz+vec3(sin(u_t*.17+a_p.w*17.),cos(u_t*.13+a_p.w*9.),sin(u_t*.11+a_p.w*5.)*.6)*.18+vec3(0.,0.,-mod(u_t*.012*(.5+fract(a_p.w*7.)),1.)*0.);vec4 c=u_vp*vec4(p,1.);gl_Position=c;gl_PointSize=clamp(u_sz/c.w,1.,6.);v_a=u_k*(.35+.65*(.5+.5*sin(u_t*(.6+fract(a_p.w*3.))+a_p.w*40.)));}';
var DFS='#version 300 es\nprecision mediump float;in float v_a;uniform vec3 u_c;out vec4 o;void main(){vec2 d=gl_PointCoord-.5;float r=dot(d,d)*4.;float a=smoothstep(1.,0.,r);o=vec4(u_c*a*v_a,1.);}';
function sh(type,src){var s=gl.createShader(type);gl.shaderSource(s,src);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(s));return s}
function prog(v,f){var p=gl.createProgram();gl.attachShader(p,sh(gl.VERTEX_SHADER,v));gl.attachShader(p,sh(gl.FRAGMENT_SHADER,f));gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw new Error(gl.getProgramInfoLog(p));p.u={};var n=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);for(var i=0;i<n;i++){var inf=gl.getActiveUniform(p,i),nm=inf.name.replace(/\[0\]$/,'');p.u[nm]=gl.getUniformLocation(p,inf.name)}return p}
/* ================= scene ================= */
var P_MAIN,P_SH,P_BM,P_DU,nodes=[],byName={},meshes=[],mats=[],tex=[],roots=[],white,shadowTex,shadowFB,glassSort=[];
var extAniso,anisoMax=1;
function mkTex(img,srgb){var t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);
  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,false);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);
  gl.texImage2D(gl.TEXTURE_2D,0,srgb?gl.SRGB8_ALPHA8:gl.RGBA8,gl.RGBA,gl.UNSIGNED_BYTE,img);gl.generateMipmap(gl.TEXTURE_2D);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.REPEAT);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.REPEAT);
  if(extAniso)gl.texParameterf(gl.TEXTURE_2D,extAniso.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(8,anisoMax));return t}
function parseGLB(buf){var dv=new DataView(buf),jl=dv.getUint32(12,true),js=JSON.parse(new TextDecoder().decode(new Uint8Array(buf,20,jl))),off=20+jl+8;return{j:js,bin:buf,off:off}}
function accessor(g,i){var a=g.j.accessors[i],bv=g.j.bufferViews[a.bufferView],nc={SCALAR:1,VEC2:2,VEC3:3,VEC4:4}[a.type],o=g.off+(bv.byteOffset||0)+(a.byteOffset||0),n=a.count*nc;
  if(a.componentType===5126)return new Float32Array(g.bin.slice(o,o+n*4));
  if(a.componentType===5125)return new Uint32Array(g.bin.slice(o,o+n*4));
  if(a.componentType===5123)return new Uint16Array(g.bin.slice(o,o+n*2));
  var u=new Uint8Array(g.bin.slice(o,o+n));if(a.normalized){var f=new Float32Array(n);for(var k=0;k<n;k++)f[k]=u[k]/255;return f}return u}
function build(g){
  var j=g.j,i;
  /* texture colour spaces */
  var srgbT={};(j.materials||[]).forEach(function(m){var p=m.pbrMetallicRoughness||{};if(p.baseColorTexture)srgbT[p.baseColorTexture.index]=1;if(m.emissiveTexture)srgbT[m.emissiveTexture.index]=1});
  var imgP=(j.textures||[]).map(function(t,ti){var im=j.images[t.source],bv=j.bufferViews[im.bufferView],blob=new Blob([new Uint8Array(g.bin,g.off+(bv.byteOffset||0),bv.byteLength)],{type:im.mimeType});
    return createImageBitmap(blob,{premultiplyAlpha:'none',colorSpaceConversion:'none'}).then(function(b){return{b:b,s:!!srgbT[ti]}})});
  return Promise.all(imgP).then(function(imgs){
    imgs.forEach(function(x,ti){tex[ti]=mkTex(x.b,x.s);if(x.b.close)x.b.close()});
    (j.materials||[]).forEach(function(m,mi){
      var p=m.pbrMetallicRoughness||{},e=m.extensions||{},fl=0,mt={name:m.name,base:p.baseColorFactor||[1,1,1,1],metal:p.metallicFactor==null?1:p.metallicFactor,rough:p.roughnessFactor==null?1:p.roughnessFactor,
        tb:null,tmr:null,tn:null,te:null,ta:null,ns:1,em:[0,0,0],cut:0,blend:m.alphaMode==='BLEND',dbl:!!m.doubleSided,coat:[0,.2],an:[0,0],noShadow:false};
      if(p.baseColorTexture)mt.tb=tex[p.baseColorTexture.index];if(p.metallicRoughnessTexture)mt.tmr=tex[p.metallicRoughnessTexture.index];
      if(m.normalTexture){mt.tn=tex[m.normalTexture.index];mt.ns=m.normalTexture.scale==null?1:m.normalTexture.scale}
      if(m.emissiveFactor){var es=(e.KHR_materials_emissive_strength||{}).emissiveStrength||1;mt.em=m.emissiveFactor.map(function(v){return v*es});if(m.emissiveTexture)mt.te=tex[m.emissiveTexture.index]}
      if(m.alphaMode==='MASK')mt.cut=m.alphaCutoff==null?.5:m.alphaCutoff;
      if(e.KHR_materials_clearcoat)mt.coat=[e.KHR_materials_clearcoat.clearcoatFactor||0,e.KHR_materials_clearcoat.clearcoatRoughnessFactor||.1];
      if(e.KHR_materials_anisotropy){mt.an=[e.KHR_materials_anisotropy.anisotropyStrength||0,0];if(e.KHR_materials_anisotropy.anisotropyTexture)mt.ta=tex[e.KHR_materials_anisotropy.anisotropyTexture.index]}
      mats[mi]=mt});
    mats.dflt={base:[1,1,1,1],metal:0,rough:.8,tb:null,tmr:null,tn:null,te:null,ta:null,ns:1,em:[0,0,0],cut:0,blend:false,dbl:false,coat:[0,.2],an:[0,0]};
    (j.meshes||[]).forEach(function(m,mi){
      var p=m.primitives[0],at=p.attributes,pos=accessor(g,at.POSITION),nrm=at.NORMAL!=null?accessor(g,at.NORMAL):null,uv=at.TEXCOORD_0!=null?accessor(g,at.TEXCOORD_0):null,col=at.COLOR_0!=null?accessor(g,at.COLOR_0):null,idx=accessor(g,p.indices);
      var colN=col?(j.accessors[at.COLOR_0].type==='VEC3'?3:4):0;
      if(col&&colN===3){var c4=new Float32Array(pos.length/3*4);for(var q=0;q<pos.length/3;q++){c4[q*4]=col[q*3];c4[q*4+1]=col[q*3+1];c4[q*4+2]=col[q*3+2];c4[q*4+3]=1}col=c4}
      if(!nrm){/* no normals in source: un-index and build flat face normals */
        var np=new Float32Array(idx.length*3),nn=new Float32Array(idx.length*3),nc=col?new Float32Array(idx.length*4):null,nu=uv?new Float32Array(idx.length*2):null;
        for(var f=0;f<idx.length;f+=3){var ia=idx[f],ib2=idx[f+1],ic=idx[f+2],ax=pos[ia*3],ay=pos[ia*3+1],az=pos[ia*3+2],bx=pos[ib2*3]-ax,by=pos[ib2*3+1]-ay,bz=pos[ib2*3+2]-az,cx=pos[ic*3]-ax,cy=pos[ic*3+1]-ay,cz=pos[ic*3+2]-az;
          var fx=by*cz-bz*cy,fy=bz*cx-bx*cz,fz=bx*cy-by*cx,fl=Math.hypot(fx,fy,fz)||1;fx/=fl;fy/=fl;fz/=fl;
          [ia,ib2,ic].forEach(function(vi,k){var o=f+k;np[o*3]=pos[vi*3];np[o*3+1]=pos[vi*3+1];np[o*3+2]=pos[vi*3+2];nn[o*3]=fx;nn[o*3+1]=fy;nn[o*3+2]=fz;if(nc){nc[o*4]=col[vi*4];nc[o*4+1]=col[vi*4+1];nc[o*4+2]=col[vi*4+2];nc[o*4+3]=col[vi*4+3]}if(nu){nu[o*2]=uv[vi*2];nu[o*2+1]=uv[vi*2+1]}})}
        var ni=new Uint32Array(idx.length);for(var f2=0;f2<ni.length;f2++)ni[f2]=f2;pos=np;nrm=nn;col=nc;uv=nu;idx=ni}
      var vao=gl.createVertexArray();gl.bindVertexArray(vao);
      function buf(loc,arr,n){var b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,arr,gl.STATIC_DRAW);gl.enableVertexAttribArray(loc);gl.vertexAttribPointer(loc,n,gl.FLOAT,false,0,0)}
      buf(0,pos,3);buf(1,nrm,3);if(uv)buf(2,uv,2);else{gl.disableVertexAttribArray(2)}
      if(col)buf(3,col,4);else gl.disableVertexAttribArray(3);
      var ib=gl.createBuffer();gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,ib);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,idx,gl.STATIC_DRAW);gl.bindVertexArray(null);
      var mn=[1e9,1e9,1e9],mx=[-1e9,-1e9,-1e9];for(var q=0;q<pos.length;q+=3)for(var d=0;d<3;d++){if(pos[q+d]<mn[d])mn[d]=pos[q+d];if(pos[q+d]>mx[d])mx[d]=pos[q+d]}
      meshes[mi]={vao:vao,n:idx.length,hasUV:!!uv,hasCol:!!col,mat:p.material!=null?mats[p.material]:mats.dflt,min:mn,max:mx}});
    (j.nodes||[]).forEach(function(n,ni){
      var nd={name:n.name||('n'+ni),i:ni,t:n.translation||[0,0,0],q:n.rotation||[0,0,0,1],s:n.scale||[1,1,1],kids:n.children||[],parent:-1,mesh:n.mesh!=null?meshes[n.mesh]:null,vis:true,extra:null,wo:null,
        world:m4(),local:m4(),ot:null,oq:null,os:null};nodes[ni]=nd;if(!byName[nd.name])byName[nd.name]=nd;(byName._all=byName._all||{})[nd.name]=(byName._all[nd.name]||[]).concat([nd])});
    nodes.forEach(function(nd){nd.kids.forEach(function(k){nodes[k].parent=nd.i})});
    roots=[j.scenes[0].nodes[0]];
  })}
function find(name,under){var all=byName._all[name]||[];if(!under)return all[0];for(var i=0;i<all.length;i++){var p=all[i];while(p&&p.parent>=0){p=nodes[p.parent];if(p===under)return all[i]}}return null}
function under(root,name){var st=[root];while(st.length){var n=st.pop();if(n.name===name)return n;n.kids.forEach(function(k){st.push(nodes[k])})}return null}
function updateWorld(nd,pw,ph){nd.hid=!!ph||!nd.vis;
  var t=nd.ot||nd.t,q=nd.oq||nd.q,s=nd.os||nd.s;trs(t,q,s,nd.local);if(nd.extra)mul(nd.local,nd.extra,nd.local);
  if(nd.wo){nd.world.set(nd.wo)}else mul(pw,nd.local,nd.world);
  for(var i=0;i<nd.kids.length;i++)updateWorld(nodes[nd.kids[i]],nd.world,nd.hid)}
/* ================= extras: beams + dust ================= */
var beam,dust,BEAMS=[];
function mkBeam(verts){var vao=gl.createVertexArray();gl.bindVertexArray(vao);var b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(verts),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,4,gl.FLOAT,false,0,0);gl.bindVertexArray(null);return{vao:vao,n:verts.length/4}}
function setupExtras(){
  /* moon shaft from the window */
  var D=[-.35,-.75,-.55],l=Math.hypot(D[0],D[1],D[2]);D=D.map(function(v){return v/l});var L=5.2,x0=1.76,x1=2.74,z0=2.01,z1=3.49,y=2.42;
  var c0=[[x0,y,z0],[x1,y,z0],[x1,y,z1],[x0,y,z1]],c1=c0.map(function(c){return[c[0]+D[0]*L,c[1]+D[1]*L,c[2]+D[2]*L]}),v=[];
  for(var i=0;i<4;i++){var j=(i+1)%4;[[c0[i],.9],[c0[j],.9],[c1[j],0],[c0[i],.9],[c1[j],0],[c1[i],0]].forEach(function(p){v.push(p[0][0],p[0][1],p[0][2],p[1])})}
  BEAMS.push({m:mkBeam(v),c:[.42,.58,.95],k:.05});
  /* warm cone from the floor spotlight */
  var A=[-2.7,.75,3.0],T=[-.4,-.3,1.15],dd=[T[0]-A[0],T[1]-A[1],T[2]-A[2]],dl=Math.hypot(dd[0],dd[1],dd[2]),ax=dd.map(function(x){return x/dl}),
      up=Math.abs(ax[2])>.9?[1,0,0]:[0,0,1],ux=[ax[1]*up[2]-ax[2]*up[1],ax[2]*up[0]-ax[0]*up[2],ax[0]*up[1]-ax[1]*up[0]],ul=Math.hypot(ux[0],ux[1],ux[2]);ux=ux.map(function(x){return x/ul});
  var uy=[ax[1]*ux[2]-ax[2]*ux[1],ax[2]*ux[0]-ax[0]*ux[2],ax[0]*ux[1]-ax[1]*ux[0]],R=.95,N=28,cv2=[];v=[];
  for(i=0;i<=N;i++){var a=i/N*Math.PI*2,ca=Math.cos(a)*R,sa=Math.sin(a)*R;cv2.push([T[0]+ux[0]*ca+uy[0]*sa+ax[0]*.5,T[1]+ux[1]*ca+uy[1]*sa+ax[1]*.5,T[2]+ux[2]*ca+uy[2]*sa+ax[2]*.5])}
  for(i=0;i<N;i++){[[A,.0],[cv2[i],.9],[cv2[i+1],.9]].forEach(function(p){v.push(p[0][0],p[0][1],p[0][2],p[1])})}
  BEAMS.push({m:mkBeam(v),c:[1,.78,.5],k:.04});
  /* dust motes inside both volumes */
  var pts=[],r=function(a,b){return a+Math.random()*(b-a)};
  for(i=0;i<260;i++){var t=Math.random(),w=r(0,1),h=r(0,1);var px=mix(x0,x1,w)+D[0]*L*t,py=y+D[1]*L*t,pz=mix(z0,z1,h)+D[2]*L*t;pts.push(px,py,pz,Math.random())}
  for(i=0;i<220;i++){var t2=Math.random()*.9+.1,ang=Math.random()*6.283,rr=Math.sqrt(Math.random())*R*t2;pts.push(A[0]+dd[0]*t2+ux[0]*Math.cos(ang)*rr+uy[0]*Math.sin(ang)*rr,A[1]+dd[1]*t2+ux[1]*Math.cos(ang)*rr+uy[1]*Math.sin(ang)*rr,A[2]+dd[2]*t2+ux[2]*Math.cos(ang)*rr+uy[2]*Math.sin(ang)*rr,Math.random())}
  var vao=gl.createVertexArray();gl.bindVertexArray(vao);var b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(pts),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,4,gl.FLOAT,false,0,0);gl.bindVertexArray(null);dust={vao:vao,n:pts.length/4}}
/* ================= lights ================= */
var LIGHTS={p:new Float32Array(16),d:new Float32Array(16),c:new Float32Array(16)};
var SPOT={pos:[-2.7,.75,3.02],tgt:[-.4,-.3,1.1]};
function setLight(i,type,pos,dir,col,k,cone){LIGHTS.p.set([pos[0],pos[1],pos[2],type],i*4);LIGHTS.d.set([dir[0],dir[1],dir[2],cone||0],i*4);LIGHTS.c.set([col[0],col[1],col[2],k||0],i*4)}
function norm(v){var l=Math.hypot(v[0],v[1],v[2])||1;return[v[0]/l,v[1]/l,v[2]/l]}
var lampBase=[1,.62,.32];
function updateLights(t){
  var sd=norm([SPOT.tgt[0]-SPOT.pos[0],SPOT.tgt[1]-SPOT.pos[1],SPOT.tgt[2]-SPOT.pos[2]]);
  var spotI=DS.spot==null?1:DS.spot;
  setLight(0,1,SPOT.pos,sd,[1.0*26*spotI,.84*26*spotI,.62*26*spotI],.22,Math.cos(.62));
  var fl=1+.035*Math.sin(t*7.3)+.02*Math.sin(t*13.1+1.3)+.015*Math.sin(t*2.1);
  setLight(1,0,[2.15,1.95,1.62],[0,0,-1],[lampBase[0]*9*fl,lampBase[1]*9*fl,lampBase[2]*9*fl],.5);
  setLight(2,2,[0,0,0],norm([-.35,-.75,-.55]),[.28,.42,.78],0);
  setLight(3,0,[0,-1.2,4.1],[0,0,-1],[.9*5,.66*5,.45*5],.18)}
/* ================= camera / director ================= */
var CAM={p:[1.9,-6.2,3.25],t:[-.1,-.3,1.5],fov:52,roll:0};
var spinA=0,spinW=0,spinTarget=0,armA=-1.49,armLift=-.2,armA_t=-1.49,armLift_t=-.2,tNow=0,introT=-1,introOn=false,loungeT=0,playingNow=false;
var PV=[.52,-.28,.42];
var HAND={},REC,SLV,LPK=null,HEROIDX=0;
var TTX=-.4,TTY=-.3,TTZ=.925;
var PLATTER=[TTX-.12,TTY];
function q2(){return[0,0,0,1]}
function initRig(){
  HAND.wrap=find('Hand');HAND.root=find('Hand_root');
  HAND.f=[];for(var i=1;i<=4;i++)HAND.f.push([find('Finger_'+i+'_MCP'),find('Finger_'+i+'_PIP'),find('Finger_'+i+'_DIP')]);
  HAND.th=[find('Thumb_CMC'),find('Thumb_MCP'),find('Thumb_IP')];
  REC=find('Vinyl_record');SLV=find('Hero_sleeve');
  SLV.front=null;var hs=SLV;
  var tt=find('Turntable');DS.tt=tt;
  DS.arm=['Tonearm_tube_11','Tonearm_counterweight','Headshell_12','Cartridge_13','Stylus_tip'].map(function(n){return find(n,tt)}).filter(Boolean);
  DS.lps=[];for(var k=1;k<=40;k++){var n=find('LP_'+('0'+k).slice(-2));if(!n)break;DS.lps.push(n)}
  DS.sleeveFront=under(SLV,'Outer_jacket_front')}
function armMat(a,lift){var th=Math.cos(a),sn=Math.sin(a);
  var hinge=qax(-.447,-.894,0,lift),R=qmul(qax(0,0,1,a),hinge);
  return mul(trans(PV[0],PV[1],PV[2]),mul(qmat(R),trans(-PV[0],-PV[1],-PV[2])))}
function setHandPose(p,rot,s,curl,thumb){
  /* hand wrapper world matrix: position, euler rotation, uniform scale */
  var q=qeul(rot[0],rot[1],rot[2]);HAND.wrap.wo=trs(p,q,[s,s,s]);
  for(var i=0;i<4;i++){var c=curl*(1+.1*i);HAND.f[i][0].extra=qmat(qax(1,0,0,c*.9));HAND.f[i][1].extra=qmat(qax(1,0,0,c*1.25));HAND.f[i][2].extra=qmat(qax(1,0,0,c*.8))}
  HAND.th[0].extra=qmat(qax(0,0,1,-thumb*.35));HAND.th[1].extra=qmat(qax(1,0,0,thumb*.6));HAND.th[2].extra=qmat(qax(1,0,0,thumb*.7))}
function setW(nd,p,q,s){nd.wo=trs(p,q,[s,s,s])}
/* ---------- the timeline (seconds). poses are explicit world coordinates ---------- */
var RIGHT=0,TL={};
function buildTimeline(){
  var xk=DS.lps[HEROIDX]?DS.lps[HEROIDX].t[0]:.3;           /* chosen LP x (shelf-local == world x) */
  var YF=1.615,ZT=2.58,yc=1.795,z0=2.216;
  var asp=W/H;
  TL.xk=xk;
  TL.cam=spline([
   [0,[1.9,-6.2,3.25]],[2.6,[1.3,-3.6,2.95]],[4.3,[1.0,-2.4,2.75]],[5.0,[1.0,-2.2,2.72]],[6.4,[.8,-.2,2.75]],[7.4,[xk+.35,.75,2.7]],[9.4,[xk+.35,.7,2.68]],[10.6,[1.0,-.6,2.95]],[12.0,[.95,-1.55,3.0]],[16.0,[-.1,-1.8,2.55]],[17.4,[.6,-1.45,2.05]]]);
  TL.look=spline([
   [0,[-.1,-.3,1.5]],[2.6,[-.2,-.3,1.35]],[4.3,[-.35,-.3,1.25]],[5.0,[-.35,-.3,1.25]],[6.4,[.3,1.62,2.45]],[7.4,[xk,1.62,2.4]],[9.4,[xk,1.2,2.35]],[10.6,[.8,-.2,1.5]],[12.0,[.35,-.3,1.15]],[16.0,[-.5,-.3,1.3]],[17.4,[-.2,-.4,1.3]]]);
  TL.fov=spline([[0,52],[4.3,46],[6.4,40],[7.4,36],[9.4,36],[10.6,42],[12,44],[17.4,36]]);
  /* hand */
  var hp=[[6.2,[xk+1.1,1.1,3.0]],[6.9,[xk+.35,1.25,2.82]],[7.4,[xk,1.3,2.66]],[7.7,[xk,1.3,2.62]],[8.4,[xk,.96,2.64]],[9.3,[xk,.9,2.66]],
          [10.2,[.95,-.1,2.0]],[11.0,[1.1,-.25,1.25]],[11.7,[1.1,-.3,1.22]],[12.4,[1.5,-.5,1.6]],[12.9,[1.0,-.82,1.18]],[13.1,[.75,-.82,1.15]],[13.9,[.2,-.85,1.55]],[14.6,[-.35,-.82,1.62]],[15.3,[-.4,-.84,1.58]],[16.0,[.3,-.5,2.2]],[17.0,[1.4,.2,2.8]]];
  TL.hp=spline(hp);
  TL.hs=spline([[6.2,.5],[9.3,.5],[10.6,1.0]]);
  TL.curl=spline([[6.2,.12],[7.2,.18],[7.7,.95],[9.3,.9],[10.4,.35],[11.7,.5],[12.4,.4],[12.8,1.0],[15.0,1.0],[15.5,.2],[16.5,.1]]);
  TL.thumb=spline([[6.2,0],[7.4,.2],[7.7,1],[9.3,1],[10.4,.3],[12.4,.3],[12.8,1],[15,1],[15.5,0]]);
  TL.hr=spline([[6.2,[-1.5708,0,3.1416]],[10.0,[-1.5708,0,3.1416]],[13.0,[-1.5708,0,3.1416+.15]],[16.5,[-1.5708,0,3.1416]]]);
}
function sleevePose(t){
  /* returns {vis,p,q,s} for hero sleeve */
  var xk=TL.xk,yc=1.795,z0=2.216,qShelf=qeul(0,0,Math.PI/2),qFront=qeul(0,0,0),qFlat=qeul(0,0,0);
  /* lying flat: columns ex=(0,1,0) ey=(0,0,-1) ez=(-1,0,0) */
  var Rm=[0,1,0, 0,0,-1, -1,0,0];qFlat=mat3q(Rm);
  if(t<7.5)return{vis:false};
  if(t<8.4){var u=sm((t-7.5)/.9);return{vis:true,p:[xk,mix(yc,yc-.34,u),z0],q:qShelf,s:.5}}
  if(t<9.4){var u2=sm5((t-8.35)/.9);return{vis:true,p:[xk,yc-.34,z0],q:qslerp(qShelf,qFront,u2),s:.5}}
  if(t<11.4){ /* carried to the table, laid flat */
    var u3=sm5((t-9.4)/2.0);var p0=[xk,yc-.34,z0],p1=[1.18,-.3,.953+.02];var pp=mixv(p0,p1,u3);pp[2]+=Math.sin(u3*Math.PI)*.45;
    return{vis:true,p:pp,q:qslerp(qFront,qFlat,sm(clamp((t-9.5)/1.7,0,1))),s:mix(.5,1,sm(u3))}}
  return{vis:true,p:[1.18,-.3,.953],q:qFlat,s:1}}
function mat3q(r){var m=r;var t=m[0]+m[4]+m[8],q;
  /* r given row-major as columns ex,ey,ez : build rotation matrix with columns */
  var a=[[m[0],m[3],m[6]],[m[1],m[4],m[7]],[m[2],m[5],m[8]]];  /* a[row][col], columns are ex,ey,ez */
  t=a[0][0]+a[1][1]+a[2][2];
  if(t>0){var s=Math.sqrt(t+1)*2;q=[(a[2][1]-a[1][2])/s,(a[0][2]-a[2][0])/s,(a[1][0]-a[0][1])/s,s/4]}
  else if(a[0][0]>a[1][1]&&a[0][0]>a[2][2]){var s2=Math.sqrt(1+a[0][0]-a[1][1]-a[2][2])*2;q=[s2/4,(a[0][1]+a[1][0])/s2,(a[0][2]+a[2][0])/s2,(a[2][1]-a[1][2])/s2]}
  else if(a[1][1]>a[2][2]){var s3=Math.sqrt(1+a[1][1]-a[0][0]-a[2][2])*2;q=[(a[0][1]+a[1][0])/s3,s3/4,(a[1][2]+a[2][1])/s3,(a[0][2]-a[2][0])/s3]}
  else{var s4=Math.sqrt(1+a[2][2]-a[0][0]-a[1][1])*2;q=[(a[0][2]+a[2][0])/s4,(a[1][2]+a[2][1])/s4,s4/4,(a[1][0]-a[0][1])/s4]}
  var l=Math.hypot(q[0],q[1],q[2],q[3]);return[q[0]/l,q[1]/l,q[2]/l,q[3]/l]}
function recordPose(t,sp){
  /* returns {vis,p,q,s,onPlatter} */
  var recZ=.885,sx=.82;
  var QID=[0,0,0,1];
  if(t<11.6)return{vis:false};
  if(t<12.4){var u=sm((t-11.7)/.7);return{vis:true,p:[mix(sx,sx-.40,u),-.3,recZ],q:QID,s:1}}
  /* lifted by the hand: offset from hand */
  var h=TL.hp(t);
  if(t<14.0){ /* pinned between fingers: hand carries it */
    var tc=clamp((t-12.75)/.35,0,1);var rp=[mix(sx-.40,h[0]-.02,sm(tc)),mix(-.3,h[1]+.46,sm(tc)),mix(recZ,h[2]-.16,sm(tc))];
    return{vis:true,p:rp,q:QID,s:1}}
  if(t<15.3){var uu=sm((t-14.0)/1.3);var rp2=[mix(TL.hp(14.0)[0]-.02,PLATTER[0],uu),mix(TL.hp(14.0)[1]+.46,PLATTER[1],uu),mix(TL.hp(14.0)[2]-.16,1.224,uu)];
    if(uu<1){/* hand tracks the record */ }
    return{vis:true,p:rp2,q:QID,s:1}}
  return{vis:true,p:[PLATTER[0],PLATTER[1],1.224],q:QID,s:1,platter:true}}
function applyIntro(t){CAM.shy=0;
  /* camera */
  var c=TL.cam(t),l=TL.look(t);CAM.p=c;CAM.t=l;CAM.fov=TL.fov(t);
  /* hand */
  if(t>=6.0&&t<=17.2){var h=TL.hp(t),hr=TL.hr(t),hs=TL.hs(t);
    /* hand follows the record while placing it */
    if(t>=14.0&&t<15.3){var uu=sm((t-14.0)/1.3),hh=TL.hp(14.0);h=[mix(hh[0],PLATTER[0]+.02,uu),mix(hh[1],PLATTER[1]-.46,uu),mix(hh[2],1.224+.16+.05,uu)]}
    if(t>=15.3&&t<16.0){var q=sm((t-15.3)/.7),h0=[PLATTER[0]+.02,PLATTER[1]-.46,1.224+.21],h1=TL.hp(16.0);h=mixv(h0,h1,q)}
    HAND.wrap.vis=true;setHandPose(h,hr,hs,TL.curl(t),TL.thumb(t))}else HAND.wrap.vis=false;
  /* sleeve + LP */
  var sp=sleevePose(t),lp=DS.lps[HEROIDX];
  if(sp.vis){SLV.vis=true;setW(SLV,sp.p,sp.q,sp.s);if(lp)lp.vis=false}else{SLV.vis=false;if(lp)lp.vis=true}
  var rp=recordPose(t);REC.vis=rp.vis;
  if(rp.vis){var rq=rp.q;if(rp.platter){rq=qax(0,0,1,spinA)}REC.wo=trs(rp.p,rq,[rp.s,rp.s,rp.s])}
  /* turntable */
  spinTarget=t>=14.7?1:0;
  var arm=t<15.6?[-1.49,-.2]:(t<16.9?[mix(-1.49,-.02,sm5((t-15.6)/1.3)),-.2-.0]:[-.02,mix(-.2,0,sm((t-16.9)/.35))]);
  if(t>=15.6&&t<16.9){arm[1]=mix(-.2,-.2,0)}armA=arm[0];armLift=arm[1];
  return rp}
DS.timeline=function(){return TL};
/* ================= rendering ================= */
var VP=new Float32Array(16),VIEW=new Float32Array(16),PROJ=new Float32Array(16),LVP=new Float32Array(16),tmpN;
function setSize(){var dpr=Math.min(window.devicePixelRatio||1,1.75)*(DS.pr||1),w=cv.clientWidth||window.innerWidth,h=cv.clientHeight||window.innerHeight;DPR=dpr;W=Math.max(2,Math.round(w*dpr));H=Math.max(2,Math.round(h*dpr));if(cv.width!==W||cv.height!==H){cv.width=W;cv.height=H}}
function setMat(P,m,sh){
  var u=P.u;gl.uniform4fv(u.u_base,m.base);gl.uniform1f(u.u_metal,m.metal);gl.uniform1f(u.u_rough,m.rough);gl.uniform1f(u.u_ns,m.ns);gl.uniform1f(u.u_cut,m.cut);gl.uniform3fv(u.u_em,m.em);
  gl.uniform2fv(u.u_coat,m.coat);gl.uniform2fv(u.u_an,m.an);
  var fl=(m.tb?1:0)|(m.tmr?2:0)|(m.tn?4:0)|(m.te?8:0)|(m.ta?16:0);gl.uniform1i(u.u_fl,fl);
  var T=[m.tb,m.tmr,m.tn,m.te,m.ta];for(var i=0;i<5;i++){gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,T[i]||white)}
  if(m.dbl)gl.disable(gl.CULL_FACE);else gl.enable(gl.CULL_FACE)}
function drawNodes(P,pass,camp){
  var blend=[];
  for(var i=0;i<nodes.length;i++){var nd=nodes[i];if(!nd.mesh||nd.hid)continue;
    var m=nd.mesh.mat;if(m.blend){if(pass===0)blend.push(nd);continue}
    if(pass===1&&m.noShadow)continue;
    drawNode(P,nd,pass)}
  if(pass===0){blend.sort(function(a,b){var da=(a.world[12]-camp[0])*(a.world[12]-camp[0])+(a.world[13]-camp[1])*(a.world[13]-camp[1]),db=(b.world[12]-camp[0])*(b.world[12]-camp[0])+(b.world[13]-camp[1])*(b.world[13]-camp[1]);return db-da});
    gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);gl.depthMask(false);blend.forEach(function(nd){drawNode(P,nd,0)});gl.depthMask(true);gl.disable(gl.BLEND)}}
function drawNode(P,nd,pass){
  gl.uniformMatrix4fv(P.u.u_model,false,nd.world);
  if(pass===0){gl.uniformMatrix3fv(P.u.u_nm,false,nmat(nd.world));setMat(P,nd.mesh.mat)}
  var me=nd.mesh;gl.bindVertexArray(me.vao);
  if(!me.hasUV)gl.vertexAttrib2f(2,0,0);if(!me.hasCol)gl.vertexAttrib4f(3,1,1,1,1);
  gl.drawElements(gl.TRIANGLES,me.n,gl.UNSIGNED_INT,0)}
function render(t){
  setSize();
  /* world matrices */
  roots.forEach(function(r){updateWorld(nodes[r],m4())});
  /* matrices */
  var asp=W/H;persp(CAM.fov*Math.PI/180,asp,.06,60,PROJ);PROJ[9]=CAM.shy||0;
  var up=[Math.sin(CAM.roll||0),0,Math.cos(CAM.roll||0)];lookAt(CAM.p,CAM.t,up,VIEW);mul(PROJ,VIEW,VP);
  /* shadow pass for the spot */
  var shOn=DS.shadows!==false;
  if(shOn){var lp=SPOT.pos,lv=lookAt(lp,SPOT.tgt,[0,0,1]),lpj=persp(1.35,1,.3,12);mul(lpj,lv,LVP);
    gl.bindFramebuffer(gl.FRAMEBUFFER,shadowFB);gl.viewport(0,0,2048,2048);gl.clear(gl.DEPTH_BUFFER_BIT);gl.useProgram(P_SH);gl.uniformMatrix4fv(P_SH.u.u_lvp,false,LVP);
    gl.enable(gl.DEPTH_TEST);gl.enable(gl.CULL_FACE);gl.cullFace(gl.FRONT);gl.enable(gl.POLYGON_OFFSET_FILL);gl.polygonOffset(2,4);
    drawNodes(P_SH,1);gl.disable(gl.POLYGON_OFFSET_FILL);gl.cullFace(gl.BACK);gl.bindFramebuffer(gl.FRAMEBUFFER,null)}
  gl.viewport(0,0,W,H);gl.clearColor(.02,.017,.02,1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
  gl.enable(gl.DEPTH_TEST);gl.useProgram(P_MAIN);var u=P_MAIN.u;
  gl.uniformMatrix4fv(u.u_vp,false,VP);gl.uniformMatrix4fv(u.u_lvp,false,LVP);gl.uniform3fv(u.u_cam,CAM.p);
  gl.uniform3f(u.u_scol,.012,.016,.03);gl.uniform3f(u.u_gcol,.018,.012,.009);gl.uniform3f(u.u_fog,.012,.009,.012);gl.uniform1f(u.u_time,t);gl.uniform1f(u.u_exp,DS.exposure||1.0);gl.uniform1f(u.u_shw,shOn?1:0);
  gl.uniform4fv(u.u_lp,LIGHTS.p);gl.uniform4fv(u.u_ld,LIGHTS.d);gl.uniform4fv(u.u_lc,LIGHTS.c);
  ['t_base','t_mr','t_n','t_em','t_an'].forEach(function(n,i){gl.uniform1i(u[n],i)});
  gl.activeTexture(gl.TEXTURE5);gl.bindTexture(gl.TEXTURE_2D,shadowTex);gl.uniform1i(u.t_sh,5);
  drawNodes(P_MAIN,0,CAM.p);
  /* atmosphere */
  gl.bindVertexArray(null);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE);gl.depthMask(false);gl.disable(gl.CULL_FACE);
  gl.useProgram(P_BM);gl.uniformMatrix4fv(P_BM.u.u_vp,false,VP);
  BEAMS.forEach(function(b,i){gl.uniform3fv(P_BM.u.u_c,b.c);gl.uniform1f(P_BM.u.u_k,b.k*(DS.beams==null?1:DS.beams)*(i===1?(DS.spot==null?1:DS.spot):1));gl.bindVertexArray(b.m.vao);gl.drawArrays(gl.TRIANGLES,0,b.m.n)});
  gl.useProgram(P_DU);gl.uniformMatrix4fv(P_DU.u.u_vp,false,VP);gl.uniform1f(P_DU.u.u_t,t);gl.uniform1f(P_DU.u.u_sz,H*.012);gl.uniform1f(P_DU.u.u_k,.8);gl.uniform3f(P_DU.u.u_c,1,.86,.65);gl.bindVertexArray(dust.vao);gl.drawArrays(gl.POINTS,0,dust.n);
  gl.bindVertexArray(null);gl.depthMask(true);gl.disable(gl.BLEND);gl.enable(gl.CULL_FACE)}
/* ================= lounge (final) pose + idle ================= */
function loungeCam(t,asp){
  var sway=Math.sin(t*.21)*.05,bob=Math.sin(t*.33)*.03;
  var port=asp<.9;
  CAM.p=port?[1.5+sway,-7.6,3.3+bob]:[2.3+sway,-5.4,3.0+bob];
  CAM.t=port?[.15+sway*.4,-.3,1.95]:[.9,-.4,1.7];CAM.fov=port?54:42;CAM.roll=0;CAM.shy=DS.noShift?0:(port?-.34:-.1)}
function turntableIdle(dt){
  var tgt=playingNow?1:0;
  spinW+=((tgt*3.49)-spinW)*Math.min(1,dt*(tgt?1.6:1.1));spinA+=spinW*dt;
  armA_t=playingNow?-.02:-1.49;armLift_t=playingNow?0:-.2}
function applyArm(){DS.arm.forEach(function(n){n.extra=armMat(armA,armLift)})}
/* ================= runtime ================= */
var raf=0,last=0,running=false,introStart=0,introCb=null,needleFired=false,skipTo=null,loungeBlend=0,DUR_INTRO=17.6;
var IT={needle:16.9,end:19.8};
var ema=.016,qn=0;DS.pr=1;
function qa(raw){if(raw>.5||raw<=0)return;ema+=(raw-ema)*.08;if(++qn%40)return;
  if(ema>.028&&DS.pr>.5){DS.pr=Math.max(.5,DS.pr*.82);if(DS.pr<.7&&DS.shadows!==false)DS.shadows=false}}
function frame(now){
  raf=requestAnimationFrame(frame);if(!DS.ready)return;
  var raw=(now-last)/1000,dt=Math.min(.05,raw);last=now;tNow+=dt;qa(raw);
  var asp=W/H;
  if(DS.state==='intro'){
    introT+=dt*(DS.speed||1);var t=introT;
    if(skipTo!==null&&t<skipTo){t=introT=Math.min(skipTo,t+dt*5)}  /* fast-forward on tap */
    if(!TL.cam)buildTimeline();
    applyIntro(t);
    if(t>=14.7){spinW+=((3.49)-spinW)*Math.min(1,dt*1.6);spinA+=spinW*dt}
    if(!needleFired&&t>=IT.needle){needleFired=true;if(introCb&&introCb.onNeedle)introCb.onNeedle()}
    /* final zoom-out blends from the intro's last pose to the lounge pose */
    if(t>=IT.needle){var u=sm5((t-IT.needle)/(IT.end-IT.needle)),from={p:TL.cam(IT.needle),t:TL.look(IT.needle),f:TL.fov(IT.needle)};loungeCam(tNow,asp);var lp=CAM.p.slice(),lt=CAM.t.slice(),lf=CAM.fov;CAM.p=mixv(from.p,lp,u);CAM.t=mixv(from.t,lt,u);CAM.fov=mix(from.f,lf,u);CAM.shy=mix(0,CAM.shy,u);
      HAND.wrap.vis=t<16.9;if(DS.onZoom)DS.onZoom(u)}
    if(t>=IT.end){DS.state='lounge';playingNow=true;spinW=3.49;armA=-.02;armLift=0;HAND.wrap.vis=false;var cb=introCb;introCb=null;if(cb&&cb.onDone)cb.onDone()}
    /* handheld breathing */
    if(t<IT.needle){CAM.p=[CAM.p[0]+Math.sin(tNow*1.7)*.012,CAM.p[1]+Math.cos(tNow*1.3)*.01,CAM.p[2]+Math.sin(tNow*2.1)*.008]}
  }else{
    loungeCam(tNow,asp);turntableIdle(dt);
    armA+=(armA_t-armA)*Math.min(1,dt*2.2);armLift+=(armLift_t-armLift)*Math.min(1,dt*3.0);
    if(REC&&DS.state!=='none'){REC.vis=DS.recordOn!==false;REC.wo=trs([PLATTER[0],PLATTER[1],1.224],qax(0,0,1,spinA),[1,1,1])}
  }
  if(DS.state==='intro'){var oa=armA,ol=armLift}
  applyArm();updateLights(tNow);
  if(DS.state==='intro'&&REC.vis&&REC.wo){var tt=introT;if(tt>=15.3){REC.wo=trs([PLATTER[0],PLATTER[1],1.224],qax(0,0,1,spinA),[1,1,1])}}
  render(tNow)}
/* ================= public API ================= */
DS.init=function(canvas){
  cv=canvas;gl=cv.getContext('webgl2',{antialias:true,alpha:false,powerPreference:'high-performance',preserveDrawingBuffer:!!DS.preserve});
  if(!gl)return false;
  extAniso=gl.getExtension('EXT_texture_filter_anisotropic');if(extAniso)anisoMax=gl.getParameter(extAniso.MAX_TEXTURE_MAX_ANISOTROPY_EXT);
  P_MAIN=prog(VS,FS);P_SH=prog(SVS,SFS);P_BM=prog(BVS,BFS);P_DU=prog(DVS,DFS);
  white=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,white);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA8,1,1,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array([255,255,255,255]));
  shadowTex=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,shadowTex);gl.texStorage2D(gl.TEXTURE_2D,1,gl.DEPTH_COMPONENT24,2048,2048);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_COMPARE_MODE,gl.COMPARE_REF_TO_TEXTURE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_COMPARE_FUNC,gl.LEQUAL);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
  shadowFB=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,shadowFB);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.TEXTURE_2D,shadowTex,0);gl.drawBuffers([gl.NONE]);gl.readBuffer(gl.NONE);gl.bindFramebuffer(gl.FRAMEBUFFER,null);
  setupExtras();return true};
DS.load=function(url,onProg){
  return fetch(url).then(function(r){if(!r.ok)throw new Error('scene '+r.status);return r.arrayBuffer()}).then(function(buf){
    var g=parseGLB(buf);return build(g)}).then(function(){
    initRig();
    nodes.forEach(function(nd){if(nd.mesh&&/glass|backdrop/i.test(nd.name))nd.mesh.mat.noShadow=true;if(nd.mesh&&/Window_sky/.test(nd.name))nd.mesh.mat.noShadow=true;
      if(nd.mesh&&nd.mesh.mat.blend)nd.mesh.mat.noShadow=true});
    var rg=find('Rug');if(rg){(function w(n){if(n.mesh){var o=n.mesh.mat,c={};for(var k in o)c[k]=o[k];c.base=[.5,.42,.4,1];c.rough=1;c.metal=0;n.mesh.mat=c}n.kids.forEach(function(k){w(nodes[k])})})(rg)}
    HAND.wrap.vis=false;SLV.vis=false;
    DS.ready=true;DS.state='lounge';return true})};
DS.start=function(){if(running)return;running=true;last=performance.now();raf=requestAnimationFrame(frame)};
DS.stop=function(){running=false;cancelAnimationFrame(raf)};
DS.setPlaying=function(p){playingNow=!!p;if(DS.state==='intro')return};
DS.pickLP=function(key){var n=DS.lps.length||30,h=0;for(var i=0;i<key.length;i++)h=(h*31+key.charCodeAt(i))|0;HEROIDX=Math.abs(h)%Math.max(1,n);TL={};return HEROIDX};
DS.playIntro=function(cb){if(!DS.ready)return false;DS.state='intro';introT=0;introCb=cb||null;needleFired=false;skipTo=null;playingNow=false;spinW=0;TL={};buildTimeline();return true};
DS.time=function(){return introT};
DS.abort=function(){if(DS.state!=='intro')return;DS.state='lounge';introCb=null;needleFired=true;if(HAND.wrap)HAND.wrap.vis=false;if(SLV)SLV.vis=false;var l=DS.lps[HEROIDX];if(l)l.vis=true;playingNow=false;spinW=0;armA=-1.49;armLift=-.2};
DS.skip=function(){if(DS.state==='intro'&&introT<IT.needle)skipTo=IT.needle-1.2};
DS.setCover=function(url){
  if(!DS.ready||!DS.sleeveFront)return;var m=DS.sleeveFront.mesh.mat;
  if(!url){return}
  var im=new Image();im.crossOrigin='anonymous';im.onload=function(){var c=document.createElement('canvas');c.width=c.height=1024;var x=c.getContext('2d');var s=Math.min(im.width,im.height),sx=(im.width-s)/2,sy=(im.height-s)/2;
    x.drawImage(im,sx,sy,s,s,0,0,1024,1024);m.tb=mkTex(c,true);m.base=[1,1,1,1]};im.src=url};
/* test helpers */
DS.debugAt=function(t,state){DS.state=state||'intro';introT=t;tNow=t;if(!TL.cam)buildTimeline();loungeBlend=0;needleFired=true;};
DS.setHero=function(i){HEROIDX=i;TL={}};
DS.nodes=function(){return nodes};DS.byName=byName;DS.CAM=CAM;DS.find=find;DS.timelineTimes=IT;
})();
