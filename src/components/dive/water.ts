/** The sea behind the site, drawn by one shader. D is depth from 0 to 1, L the waterline, M the light above it (0 dusk, 1 morning). */
export const vertex = "attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}";
export const fragment = `
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
uniform vec2 r;uniform float t,D,L,M,bed;uniform vec4 V;uniform vec2 lamp;uniform vec3 tap[4];
#define S(a,b,x) smoothstep(a,b,x)
float h2(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*n2(p);p=mat2(1.6,1.2,-1.2,1.6)*p+7.3;a*=.5;}return s;}
float seg(vec2 p,vec2 a,vec2 b,float w){vec2 q=p-a,c=b-a;return length(q-c*clamp(dot(q,c)/dot(c,c),0.,1.))-w;}
float H(vec2 p){float s=(n2(p*4.+t*.12)+n2(p*7.-t*.16)-1.)*.22;for(int i=0;i<4;i++){vec3 k=tap[i];float d=length((p-k.xy)*vec2(1.,1.65)),g=k.z*.42;s+=sin((d-g)*58.)*exp(-d*2.3)*exp(-k.z*.34)*S(g+.04,g-.12,d)*S(0.,.03,d);}return s;}
vec3 sky(vec2 p){float k=p.y*1.05+.28*n2(p*1.6+t*.03)+p.x*.16;vec3 c=mix(vec3(.02,.05,.13),vec3(.02,.27,.38),S(-.5,-.05,k));c=mix(c,vec3(.96,.45,.28),S(.04,.42,k));c=mix(c,vec3(1.,.82,.55),S(.4,.78,k));vec3 m=mix(vec3(.24,.66,.76),vec3(.62,.88,.90),S(-.5,.1,k));m=mix(m,vec3(1.,.87,.66),S(.05,.5,k));m=mix(m,vec3(1.,.96,.88),S(.45,.85,k));return mix(c,m,M);}
vec3 top(vec2 u){float e=2.2/r.y,a=H(u),x=H(u+vec2(e,0.)),y=H(u+vec2(0.,e));vec3 N=normalize(vec3(-vec2(x-a,y-a)/e*.013,1.));vec3 c=sky(u*.8+N.xy*.9);c*=mix(.76,.97,M)+.36*N.y;c+=vec3(1.,.93,.82)*pow(max(0.,dot(N,normalize(vec3(-.28,.62,.75)))),80.)*.7;return c;}
float diver(vec2 f){float k=sin(t*2.1)*.016;float b=seg(f,vec2(-.055,0.),vec2(.035,.012),.0175);b=min(b,length(f-vec2(.066,.012))-.0185);b=min(b,seg(f,vec2(-.055,-.002),vec2(-.115,.012+k),.0095));b=min(b,seg(f,vec2(-.055,-.004),vec2(-.112,-.024-k),.0095));b=min(b,seg(f,vec2(-.115,.012+k),vec2(-.156,.026+k*2.),.0068));b=min(b,seg(f,vec2(-.112,-.024-k),vec2(-.158,-.03-k*2.),.0068));b=min(b,seg(f,vec2(.028,.004),vec2(.062,-.038),.0074));b=min(b,seg(f,vec2(.062,-.038),vec2(.098,-.036),.0062));return min(b,seg(f,vec2(-.035,.028),vec2(.018,.034),.0118));}
vec3 deep(vec2 u,float y){float w=D+(1.-y)*.15;vec3 c=mix(vec3(.015,.40,.47),vec3(.006,.19,.28),S(0.,.2,w));c=mix(c,vec3(.004,.060,.12),S(.16,.46,w));c=mix(c,vec3(.002,.016,.04),S(.42,.8,w));c=mix(c,vec3(.001,.006,.014),S(.75,1.,w));
vec2 s=vec2(.15,.62);vec2 d=u-s;float a=atan(d.x,-d.y);float ry=pow(n2(vec2(a*12.+t*.05,1.)),2.2)+.7*pow(n2(vec2(a*27.-t*.07,5.)),2.);c+=vec3(.20,.62,.60)*ry*.42*exp(-a*a*1.2)*exp(-w*6.2);
float near=S(.16,.0,D)*S(.72,1.,y+(L-1.)*0.);if(near>.01){vec2 p=vec2(u.x/(1.16-y)*.5,1.5/(1.12-y)+t*.12);float q=0.;for(int i=0;i<2;i++){q+=pow(1.-abs(sin(p.x*3.+fbm(p*1.4+float(i)*4.)*7.)),6.);p*=1.6;}c+=vec3(.6,.95,.88)*q*near*.3;}
float sc=D*9.;for(int l=0;l<3;l++){float k=float(l);vec2 g=vec2(u.x+sin(t*.12+k)*.02,u.y-sc*(.5+k*.22)-t*.012)*(13.+k*15.)+k*9.;vec2 i=floor(g);vec2 o=vec2(h2(i+k),h2(i+k+5.))*.8+.1;float q=length(fract(g)-o);float on=step(.62,h2(i+8.));float tw=.6+.4*sin(t*1.3+h2(i)*30.);vec3 pc=mix(vec3(.45,.8,.8)*.33,mix(vec3(.25,.9,1.),vec3(.55,.6,1.),h2(i+3.))*1.1*tw,S(.35,.75,D));c+=pc*S(.05+.03*h2(i+2.),0.,q)*on;}
float bd=bed*(.20+.035*sin(u.x*3.+1.)+.03*n2(vec2(u.x*6.,2.)));
if(y<bd){float z=1./(bd-y+.05);vec2 p=vec2(u.x*z*.4,z);float rp=sin(p.y*9.+n2(p*2.)*5.)*.5+.5;c=vec3(.022,.03,.042)*(.6+.6*rp)*(.7+.5*fbm(p*5.));}
if(V.w>.01){vec2 f=(u-V.xy)/V.z;vec2 q2=lamp-u;vec2 to=normalize(lamp-V.xy);float an=atan(to.y,to.x);float fl=to.x<0.?-1.:1.;float tl=clamp(atan(to.y,abs(to.x)),-.75,.5);f.x*=fl;float ca=cos(-tl),sa=sin(-tl);f=mat2(ca,sa,-sa,ca)*f;f.y+=sin(t*.9)*.004;float b=diver(f);vec2 lp=vec2(.105,-.036);vec2 q=f-lp;float la=atan(q.y,q.x),lq=length(q);float cone=exp(-la*la*13.)*S(0.,.05,lq)*exp(-lq*.95);c+=vec3(1.,.90,.68)*cone*V.w*(.34+.16*n2(u*7.+t*.1));if(y<bd)c+=vec3(.55,.42,.26)*cone*V.w*1.1;c=mix(c,vec3(.002,.014,.022),S(.004,0.,b)*V.w);c+=vec3(.2,.6,.62)*S(.006,0.,abs(b))*S(0.,.05,f.y+.02)*.35*V.w;c+=vec3(1.,.95,.82)*.0006/(dot(q,q)+.0006)*V.w;
for(int i=0;i<9;i++){float k=float(i);float ph=fract(t*.13+k/9.);vec2 z=vec2(V.x+(.055+.02*sin(ph*14.+k))*V.z*fl,V.y+.05*V.z+ph*.55);float R=.0022+.005*h2(vec2(k,2.));float e=length(u-z);c+=vec3(.6,.95,.95)*(S(R,R*.7,e)-S(R*.78,R*.4,e)*.75)*.42*(1.-ph)*V.w;}}
return c;}
void main(){vec2 u=(gl_FragCoord.xy-r*.5)/r.y;float y=u.y+.5;float ln=L+.018*sin(u.x*5.+t*1.1)+.010*sin(u.x*13.-t*1.7)+(n2(vec2(u.x*3.+t*.4,t*.2))-.5)*.03;vec3 c;if(y>ln+.012)c=top(u);else if(y<ln-.004)c=deep(u,min(1.,y+(1.-min(L,1.))));else c=mix(vec3(.75,.95,.92),vec3(.02,.28,.33),S(ln+.012,ln-.004,y));if(L>0.&&L<1.1)c+=vec3(.5,.8,.78)*exp(-abs(y-ln+.01)*60.)*step(y,ln)*.5;c+=(h2(gl_FragCoord.xy+fract(t))-.5)*.016;gl_FragColor=vec4(c,1.);}`;
