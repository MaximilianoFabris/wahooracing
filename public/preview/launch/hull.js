
const canvas=document.querySelector('#model'), clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const views=[[-2.24,.65,3.18,.067],[-1.57,1.568,3.09,0],[-1.57,.012,3.09,.164]];
let center,yaw,elevation,distance,ready=false;
const sub=(a,b)=>a.map((v,i)=>v-b[i]),dot=(a,b)=>a.reduce((s,v,i)=>s+v*b[i],0),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],norm=a=>{const n=Math.hypot(...a);return a.map(v=>v/n);};
function camera(eye,aspect){const z=norm(sub(eye,center)),x=norm(cross([0,0,1],z)),y=cross(z,x);const view=[x[0],y[0],z[0],0,x[1],y[1],z[1],0,x[2],y[2],z[2],0,-dot(x,eye),-dot(y,eye),-dot(z,eye),1];const f=1/Math.tan(.55/2),near=.05,far=20,p=[f/aspect,0,0,0,0,f,0,0,0,0,(far+near)/(near-far),-1,0,0,2*far*near/(near-far),0];const out=new Float32Array(16);for(let c=0;c<4;c++)for(let r=0;r<4;r++)for(let k=0;k<4;k++)out[c*4+r]+=p[k*4+r]*view[c*4+k];return out;}
const root='/assets/hull-explorer-v2/';
const vs=`attribute vec3 position;attribute vec3 normal;uniform mat4 mvp;varying vec3 P;varying vec3 N;void main(){P=position;N=normal;gl_Position=mvp*vec4(position,1.);}`;
let gl, meshBuffers=[], programs=[],batches=[],modelInfo,requested=0,visible=false;
const samplerNames=['finish0','finish1','finish2','finish3','finish4','finish5'];
const textures=new Map();
function fragment(material){return `precision highp float;varying vec3 P;varying vec3 N;uniform vec3 eye;uniform float cut;${samplerNames.map(n=>'uniform sampler2D '+n+';').join('')}
vec3 surface(vec3 P,vec3 N){${material.code}}
void main(){vec3 n=normalize(N);if(!gl_FrontFacing)n=-n;vec3 v=normalize(eye-P);vec3 l=normalize(vec3(-.5,-.7,1.5));vec3 h=normalize(v+l);float diffuse=max(dot(n,l),0.);float fres=pow(1.-max(dot(n,v),0.),4.);vec3 base=surface(P,n);
float coat=pow(max(dot(n,h),0.),120.);float rough=${Number(material.roughness).toFixed(4)};float carbon=${material.carbon?'1.0':'0.0'};
vec3 color=base*(.7+diffuse*.8+0.0)+vec3(.7,.82,1.)*coat*(1.-rough)*.22+vec3(.09,.41,.85)*fres*1.4+vec3(.075,.126,.186)*pow(max(dot(n,normalize(vec3(-.22,-.14,.95))),0.),40.)+vec3(.035,.13,.31)*pow(max(dot(n,normalize(vec3(-.25,.6,.7))),0.),5.);
// Compact strip highlights preserve the source twill's product-scale readability.

vec3 g=abs(fract(P*19.+.5)-.5);
vec3 line=(1.-smoothstep(vec3(.015),vec3(.06),g))*(1.-abs(n));
float net=max(max(line.r,line.g),line.b);
vec3 mesh=vec3(.006,.046,.098)+vec3(.12,.74,1.)*(net*.62+fres+.08*diffuse);
if(P.x<cut)color=mesh;
color+=vec3(.25,1.,1.5)*exp(-abs(P.x-cut)*72.);
gl_FragColor=vec4(pow(max(color,vec3(0.0)),vec3(1.0/2.2)),1.);}`;}
function shader(type,code){const s=gl.createShader(type);gl.shaderSource(s,code);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS)){const detail=gl.getShaderInfoLog(s);gl.deleteShader(s);throw Error('Display shader could not initialize: '+detail.slice(0,160));}return s;}
function programFor(material){const p=gl.createProgram(),v=shader(gl.VERTEX_SHADER,vs),f=shader(gl.FRAGMENT_SHADER,fragment(material));gl.attachShader(p,v);gl.attachShader(p,f);gl.linkProgram(p);gl.deleteShader(v);gl.deleteShader(f);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error('Display program could not initialize.');return p;}
async function readMesh(info){const files=info.meshChunks||[info.mesh];const responses=await Promise.all(files.map(async f=>{const r=await fetch(root+f);if(!r.ok)throw Error('The board mesh could not load.');return r.arrayBuffer();}));const stream=new Blob(responses).stream().pipeThrough(new DecompressionStream('gzip'));return new Response(stream).arrayBuffer();}

export async function init(){
visible=true;gl=canvas.getContext('webgl',{alpha:true,antialias:true});
if(!gl||!gl.getExtension('OES_element_index_uint'))throw Error('WebGL unavailable');
gl.enable(gl.DEPTH_TEST);gl.clearColor(0,0,0,0);
const id='02';
const response=await fetch(root+'hull'+id+'.json');if(!response.ok)throw Error('Board information could not load.');const info=await response.json(),bytes=await readMesh(info);
const head=new Uint32Array(bytes,0,3);if(head[0]!==0x57424832||bytes.byteLength!==12+head[1]*24+head[2]*4)throw Error('Unexpected display mesh.');
for(const b of meshBuffers)gl.deleteBuffer(b);for(const p of programs)gl.deleteProgram(p);meshBuffers=[];programs=[];
for(const [offset,len] of [[12,head[1]*3],[12+head[1]*12,head[1]*3],[12+head[1]*24,head[2]]]){const b=gl.createBuffer();gl.bindBuffer(meshBuffers.length===2?gl.ELEMENT_ARRAY_BUFFER:gl.ARRAY_BUFFER,b);gl.bufferData(meshBuffers.length===2?gl.ELEMENT_ARRAY_BUFFER:gl.ARRAY_BUFFER,meshBuffers.length===2?new Uint32Array(bytes,offset,len):new Float32Array(bytes,offset,len),gl.STATIC_DRAW);meshBuffers.push(b);}
for(const [ident,file]of Object.entries(info.images)){if(!textures.has(ident)){const image=new Image();image.src=root+file;await image.decode();const texture=gl.createTexture();gl.activeTexture(gl.TEXTURE0+Number(ident));gl.bindTexture(gl.TEXTURE_2D,texture);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,true);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,image);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);textures.set(ident,texture);}}
programs=info.materials.map(programFor);batches=info.batches;modelInfo=info;center=info.center;ready=true;
}
let edge=-1.3;export function scan(x){edge=x}
export function pose(i){return views[i].slice()}
export function show(p){[yaw,elevation,distance,center[2]]=p;render()}
function render(){if(!ready||document.hidden||!visible)return;const r=canvas.getBoundingClientRect(),dpr=Math.min(devicePixelRatio||1,1.7),w=Math.round(r.width*dpr),h=Math.round(r.height*dpr);if(!w||!h)return;if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h;}gl.viewport(0,0,w,h);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);const fitted=distance;const eye=[fitted*Math.cos(elevation)*Math.cos(yaw)+center[0],fitted*Math.cos(elevation)*Math.sin(yaw)+center[1],fitted*Math.sin(elevation)+center[2]],matrix=camera(eye,w/h);
let previous=-1;for(const b of batches){if(previous!==b.material){previous=b.material;const p=programs[b.material];gl.useProgram(p);for(const [i,name]of ['position','normal'].entries()){gl.bindBuffer(gl.ARRAY_BUFFER,meshBuffers[i]);const a=gl.getAttribLocation(p,name);if(a>=0){gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,3,gl.FLOAT,false,0,0);}}gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,meshBuffers[2]);gl.uniformMatrix4fv(gl.getUniformLocation(p,'mvp'),false,matrix);gl.uniform3fv(gl.getUniformLocation(p,'eye'),eye);gl.uniform1f(gl.getUniformLocation(p,'cut'),edge);for(const [ident,texture]of textures){gl.activeTexture(gl.TEXTURE0+Number(ident));gl.bindTexture(gl.TEXTURE_2D,texture);gl.uniform1i(gl.getUniformLocation(p,'finish'+ident),Number(ident));}}gl.drawElements(gl.TRIANGLES,b.count,gl.UNSIGNED_INT,b.offset*4);}}

