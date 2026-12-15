"use client";
import {useEffect,useRef} from "react";

const pink=["#b64669","#f38fa7","#ffced5"], cream=["#cca77e","#fff3d9","#fffef9"], sage=["#425b38","#849963","#b0bc83"], lilac=["#886392","#cda5de","#f3daff"], gold=["#c07822","#f5b633","#ffe69c"];
export default function Art({kind=0}:{kind?:number}){
 const ref=useRef<HTMLCanvasElement>(null)
 useEffect(()=>{
 const c=ref.current!.getContext("2d")!
 c.clearRect(0,0,900,800)
 let seed=13
 function random(){seed=seed*16807%2147483647;return seed/2147483647}
 function place(x:number,y:number,a:number,s:number,draw:()=>void){
 c.save();c.translate(x,y);c.rotate(a);c.scale(s,s);draw();c.restore()
 }
 // Lay short fibres over a shaded, curved chenille strand.
 function wire(x:number,y:number,u:number,v:number,b:number,d:number,r:number,p:string[]){
 const n=Math.ceil((Math.hypot(u-x,v-y)+Math.hypot(b-u,d-v))*1.5)
 for(let i=0;i<=n;i++){
 const t=i/n,k=1-t,X=k*k*x+2*k*t*u+t*t*b,Y=k*k*y+2*k*t*v+t*t*d
 const a=Math.atan2(k*(v-y)+t*(d-v),k*(u-x)+t*(b-u))
 for(let j=0;j<3;j++){
 const w=r*(1-j*.34),h=-r*j*.19
 c.strokeStyle=p[j];c.globalAlpha=j===0?.78:j===1?.88:.34
 c.lineWidth=1+random()*2;c.beginPath()
 c.moveTo(X-(w+h)*Math.sin(a)+random()*4,Y+(w+h)*Math.cos(a)+random()*4)
 c.lineTo(X+(w-h)*Math.sin(a)-random()*4,Y-(w-h)*Math.cos(a)-random()*4);c.stroke()
 }
 }
 c.globalAlpha=1
 }
 function petal(p:string[],length:number,width:number){
 for(let i=-3;i<=3;i++){
 const w=i*width/3
 wire(0,0,w*1.7,-length*.52,w*.52,-length+Math.abs(i)*3,9,p)
 }
 }
 function daisy(p:string[]){
 for(let i=0;i<10;i++)place(0,0,i*.628,1,()=>petal(p,81,15))
 for(let i=0;i<4;i++)wire(-20,i*8-14,0,i*10-20,18,i*8-14,10,gold)
 }
 function tulip(p:string[]){
 for(const a of [-.32,.32,0])place(0,0,a,1,()=>petal(p,a?111:101,37))
 }
 function flower(x:number,y:number,a:number,s:number,p:string[],type:number){
 place(x,y,a,s,()=>type?daisy(p):tulip(p))
 }
 if(kind===1){
 c.strokeStyle="#bd924d";c.lineWidth=9;c.beginPath();c.arc(450,206,74,0,7);c.stroke()
 for(let i=0;i<4;i++){c.beginPath();c.ellipse(450,292+i*24,12,18,0,0,7);c.stroke()}
 flower(450,520,.1,2,pink,1)
 }else if(kind===2||kind===5){
 wire(450,740,430,510,450,310,14,sage)
 place(450,640,-.55,1.9,()=>petal(sage,140,18))
 place(450,587,.53,1.6,()=>petal(sage,140,18))
 flower(450,310,.12,2.1,kind===5?cream:pink,kind===5?1:0)
 }else{
 const main=kind===4?lilac:pink
 const stems:[number,number,number,number,string[],number][]=[
 [242,330,-.65,1.15,main,0],[364,220,-.33,1.13,main,0],[502,157,.15,1,cream,1],[643,291,.53,1.25,main,0],[738,346,.45,.83,cream,1],[171,381,-.6,.84,cream,1],[318,307,-.3,1,cream,1],[498,331,.22,1.35,main,0],[593,362,.42,1,cream,1],[393,421,-.28,1.23,main,0],[476,421,.2,.78,cream,1]]
 for(const [x,y] of stems)wire(900-x*.37-275,787,450,565,x,y,9,sage)
 for(const [x,y,a,l] of [[353,467,-1.18,2],[523,489,1.12,2],[343,330,-.56,1.9],[550,312,.53,2],[411,259,.03,1.8],[292,415,-.25,1.5],[574,393,.72,1.9],[388,520,-.85,1.65],[511,520,.74,1.55]])place(x,y,a,l,()=>petal(sage,104,14))
 for(const stem of stems)flower(...stem)
 for(const [x,y] of [[188,239],[222,210],[700,203],[746,240],[284,435],[619,467],[418,218]]){
 wire(450,575,x+52,y+85,x,y,4,sage)
 flower(x,y,.1,.32,cream,1)
 }
 for(const side of [-1,1]){
 c.save();c.translate(450,579);c.scale(side,1)
 const g=c.createLinearGradient(0,0,147,80)
 ;["#ab4962","#ffe0e4","#dc8299","#ffced4","#be526b"].forEach((p,i)=>g.addColorStop(i/4,p))
 c.fillStyle=g;c.beginPath()
 c.moveTo(0,0);c.bezierCurveTo(101,-104,215,-58,135,7);c.quadraticCurveTo(94,39,0,0)
 c.moveTo(0,0);c.bezierCurveTo(24,130,122,65,129,193);c.lineTo(150,157);c.lineTo(181,169);c.bezierCurveTo(155,54,66,105,23,0);c.fill()
 c.fillRect(-19,-18,40,41);c.restore()
 }
 }
 },[kind])
 return <canvas ref={ref} width="900" height="800" role="img" aria-label="Placeholder illustration of handmade flowers"/>
}
