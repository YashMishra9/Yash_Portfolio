const common = `
uniform float t,snow,rain,day,travel,scaleX;
uniform vec3 horizon,zenith,lightColor;
uniform vec2 boatPos,paddlePos;
uniform float pulse;
varying vec3 world;
float hash(vec2 p){
 vec3 h=fract(p.xyx*vec3(.1031,.103,.0973));h+=dot(h,h.yzx+33.33);return fract((h.x+h.y)*h.z);
}
float noise(vec2 p){
 vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);
}
float fb(vec2 p){
 float v=0.,a=.5;
 for(int i=0;i<6;i++){v+=a*noise(p);p=mat2(1.6,1.2,-1.2,1.6)*p+7.;a*=.52;}return v;
}
float path(float z){return 5.*sin(z*.051)+2.*sin(z*.102);}
`;
const basicVertex =
  common +
  `
void main(){world=(modelMatrix*vec4(position,1)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(world,1);}
`;
const skyFrag =
  common +
  `
void main(){
 vec3 dir=normalize(world-cameraPosition);
 vec2 p=dir.xy/max(.2,-dir.z);
 float x=p.x,y=p.y;
 vec2 uv=p*vec2(2.,5.)+vec2(t*.008,0.);
 float cloud=fb(uv+fb(uv*1.8));
 vec3 col=mix(zenith,horizon,exp(-max(y,0.)*5.));
 col+=horizon*(cloud-.48)*.48;
 vec2 sun=vec2(.205*scaleX,scaleX<1.? .45:.365);
 float d=length(p-sun);
 col+=lightColor*(.18*exp(-d*8.)+.28*exp(-d*25.));
 col=mix(col,max(col,lightColor*(.83+.32*fb(p*150.))),(1.-rain*.78)*(1.-smoothstep(.022,.0235,d)));
 vec2 stars=p*340.;
 col+=.55*step(.994,hash(floor(stars)))*(1.-smoothstep(.0,.26,length(fract(stars)-.5)))*(1.-day)*(1.-rain);
 for(int i=0;i<5;i++){
 float k=float(i);
 float u=x+travel*.00008*(k+1.)+k*12.;
 float h=.13-.035*k+abs(x)*(.32+.035*k)+.34*(fb(vec2(u*4.,k*17.))-.47);
 float edge=h-y;
 if(edge>0.){
 float ridge=fb(vec2(u*58.+y*46.+.65*noise(p*78.),y*38.));
 float lit=smoothstep(.42,.75,ridge)*exp(-edge*10.);
 vec3 stone=mix(zenith*.44,horizon,.04+lit*(.12+.22*snow));
 float haze=.72-.155*k+.17*cloud+.17*rain;
 haze+=.22*exp(-abs(y-.02)*24.)*fb(uv*5.);
 col=mix(stone,horizon,min(.96,haze));
 }
 }
 gl_FragColor=vec4(col,1.);
}`;
const grassVertex =
  common +
  `
attribute vec3 root;
varying float tip;
void main(){
 tip=position.y;
 vec3 pos=root;pos.z+=travel;
 float dist=distance(cameraPosition,pos);
 if(dist>62. || (dist>26. && hash(root.xz)<.63)){gl_Position=vec4(2.,2.,2.,1.);return;}
 float gust=.65*(sin(root.z*.72+root.x*.38+t*1.6)+.45*sin(3.*t+root.x*2.));
 pos.x+=position.x+tip*tip*(.14+.18*gust);
 pos.y+=tip*(.14+.43*hash(root.xz));
 world=pos;gl_Position=projectionMatrix*viewMatrix*vec4(pos,1);
}`;
const grassFrag =
  common +
  `
varying float tip;
void main(){
 vec3 c=mix(vec3(.08,.12,.13),vec3(.48,.5,.21),day)*(.34+tip);
 c=mix(c,horizon*1.12,snow*smoothstep(.47,.98,tip));
 gl_FragColor=vec4(mix(c,horizon,1.-exp(-.014*distance(world,cameraPosition))),1.);
}`;
const waterFrag =
  common +
  `
uniform sampler2D mirror;
uniform bool stillWater;
uniform vec2 resolution;
uniform float turn;
void main(){
 vec2 p=world.xz-boatPos;
 p=mat2(cos(turn),sin(turn),-sin(turn),cos(turn))*p;
 if(abs(p.y)<2.15 && abs(p.x)<.48*(1.-pow(abs(p.y)/2.15,2.)))discard;
 vec2 q=world.xz-vec2(0,travel);
 float depth=length(world-cameraPosition);
 float bank=abs(q.x-path(-q.y));
 float swell=noise(q*vec2(1.7,9.)+t*.6)+.5*noise(q*vec2(5.,26.)-t*.9);
 float wake=abs(p.x)-.41-max(0.,p.y)*.29;
 float foam=exp(-abs(wake)*7.)*smoothstep(-1.,1.,p.y);
 float stroke=length(world.xz-paddlePos);
 float ring=sin(stroke*36.-t*13.)*exp(-stroke*2.8)*pulse;
 vec2 cell=q*2.5;
 float age=fract(t*1.7+hash(floor(cell)));
 float drop=rain*(1.-smoothstep(10.,28.,depth))*(1.-age)*exp(-40.*abs(length(fract(cell)-.5)-age*.5));
 float wave=swell-.75+ring+drop+foam*sin(wake*43.-t*5.)*.5;
 vec2 uv=gl_FragCoord.xy/resolution;
 uv.x=1.-uv.x;
 uv+=vec2(wave*.016,wave*.082+.01*sin(q.y*9.+t))*min(1.,14./depth);
 vec3 reflection=stillWater ? mix(zenith,horizon,.3) : texture2D(mirror,clamp(uv,.001,.999)).rgb;
 float gravel=noise(q*16.+wave);
 vec3 bed=mix(zenith,vec3(.24,.21,.16)*gravel,smoothstep(4.,6.,bank));
 vec3 col=mix(bed,reflection*vec3(.78,.89,.98),.64+.3*exp(-6./depth));
 col+=horizon*(.085*wave+.12*foam+.45*drop+.15*abs(ring));
 float fire=abs(p.x+.29+.07*wave);
 col+=vec3(1.,.36,.05)*exp(-fire*9.)*smoothstep(1.4,2.4,p.y)*(.28+.65*wave);
 gl_FragColor=vec4(col,1.);
}`;
const flakesVertex =
  common +
  `
attribute float seed;
uniform float wet;
void main(){
 vec3 p=position;
 p.y=mod(p.y-t*(.44+seed*.48+rain*9.),13.)-1.;
 p.x+=sin(t*.64+seed*140.+p.y*.54)*(.36-.32*rain)+.16*p.y;
 world=p;vec4 v=viewMatrix*vec4(p,1.);
 gl_Position=projectionMatrix*v;gl_PointSize=clamp((8.+seed*24.)/-v.z,1.,8.)*(1.+rain*2.);
}`;
const flakesFrag =
  common +
  `
void main(){
 vec2 p=gl_PointCoord-.5;p.x=(p.x-rain*p.y*.17)*(1.+rain*12.);
 float a=(1.-smoothstep(.08,.5,length(p)))*(.76*snow+.31*rain);
 gl_FragColor=vec4(.88,.93,1.,a*smoothstep(0.,.5,world.y));
}`;
