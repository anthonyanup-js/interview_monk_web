import sharp from 'sharp'
const width=2560,height=1440, pixels=Buffer.alloc(width*height)
let seed=22817
const rnd=()=> (seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296
const field=Float32Array.from({length:65536},()=>rnd()-.5)
const n=(x,y)=>field[((x&255)+256*(y&255))]
function noise(x,y){
 const i=Math.floor(x),j=Math.floor(y),a=x-i,b=y-j
 return (n(i,j)*(1-a)+n(i+1,j)*a)*(1-b)+(n(i,j+1)*(1-a)+n(i+1,j+1)*a)*b
}
function fbm(x,y,fall=.56){
 let f=0,g=1
 for(let i=0;i<9;i++,g*=fall,x*=2.05,y*=2.05) f+=noise(x,y)*g
 return f
}
for(let i=0;i<width;i++){
 const x=i/width,d=Math.abs(x-.5)*2
 const peaks=Array.from({length:7},(_,k)=>.72+.064*k-(.32+.04*Math.sin(k*3+x*7))*d+.135*fbm(x*9,14*k+2,.61))
 for(let j=0;j<height;j++){
 const y=j/height, haze=fbm(x*5,y*13)
 let v=7+Math.exp(-(((y-.68)*4.8)**2))*(127+42*d+43*haze)+y*9
 for(let k=6;k>=0;k--){
 let z=y-peaks[k]
 if(z<0) continue
 let rock=fbm(65*x+7*y,14*y+k,.65)
 v=95-14.9*k+rock*(25-3*k)+(70-11*k)*Math.min(1,z*9)*(.8+haze)
 break
 }
 v=8+(v-8)*Math.min(1,Math.max(0,(.95-y)*5))
 pixels[j*width+i]=Math.max(0,Math.min(255,v+(rnd()-.5)*(6+v*.11)))
 }
}
await sharp(pixels,{raw:{width,height,channels:1}}).webp({quality:92}).toFile('public/ranges.webp')
await sharp('public/ranges.webp').resize(800).png().toFile('preview.png')
