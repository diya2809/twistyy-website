"use client";
import {useState,useEffect,useRef} from "react";
import {ArrowRight,Heart,Flower2,Menu,X,Globe2,Mail,ChevronDown,Sparkles} from "lucide-react";
import {motion} from "framer-motion";
import Art from "./Art";

const categories=["All","Keychains","Flowers","Bouquets"]
const products=[
 ["Blush Tulip",2,2,"From ₹50"],["Rosy Meadow",3,3,"Price on enquiry"],["Daisy Charm",1,1,"From ₹18"],["Vanilla Daisy",5,2,"From ₹50"],["Lilac Garden",4,3,"Price on enquiry"]
] as const
const links=[["Shop","shop"],["Custom bouquets","custom"],["Wholesale","wholesale"],["Weddings & events","events"]]
const instagram=process.env.NEXT_PUBLIC_INSTAGRAM_URL
const phone=process.env.NEXT_PUBLIC_WHATSAPP_NUMBER
export default function Home(){
 const [menu,setMenu]=useState(false),[filter,setFilter]=useState("All"),[saved,setSaved]=useState<string[]>([]),[topic,setTopic]=useState(""),[message,setMessage]=useState(""),[copied,setCopied]=useState("")
 const dialog=useRef<HTMLDialogElement>(null)
 useEffect(()=>{try{setSaved(JSON.parse(localStorage.getItem("flowers")||"[]"))}catch{}},[])
 function enquire(name:string){
 setTopic(name);setCopied("");setMessage("Hi Twistyy.craft! I’d love to know more about "+name+". ")
 dialog.current?.showModal()
 }
 function choose(name:string){setFilter(name);setMenu(false)}
 return <>
 <div className="announcement"><Heart size={13}/> Handmade with love in India <span>✦</span> International wholesale available</div>
 <header>
 <button className="mobile" aria-label="Toggle navigation" aria-expanded={menu} onClick={()=>setMenu(!menu)}>{menu?<X/>:<Menu/>}</button>
 <a className="logo" href="#"><Flower2/>Twistyy<i>.craft</i></a>
 <nav className={menu?"open":""}>{links.map(([label,id],i)=><a key={id} href={"#"+id} onClick={()=>choose("All")}>{label}{!i&&<ChevronDown size={14}/>}</a>)}</nav>
 <div className="flex items-center gap-5"><a aria-label="Saved flowers" href="#shop" onClick={()=>choose("Saved")} className="flex"><Heart/>{saved.length||""}</a><button className="pill compact" onClick={()=>enquire("your handmade flowers")}>Get in touch <ArrowRight size={16}/></button></div>
 </header>
 <main>
 <section className="hero">
 <motion.div initial={{opacity:0,y:18}} animate={{opacity:1,y:0}} transition={{duration:.65}} className="intro">
 <small><span>✳</span> Handmade forever flowers</small>
 <h1>Flowers that<br/>last <i>forever.</i></h1>
 <p>Handcrafted pipe-cleaner flowers, bouquets and little keepsakes that stay in bloom, day after day.</p>
 <div className="actions"><a className="pill" href="#shop" onClick={()=>choose("All")}>Shop collection <ArrowRight size={18}/></a><a className="pill outlineBtn" href="#custom">Custom bouquet</a></div>
 </motion.div>
 <motion.figure initial={{opacity:0,rotate:-6}} animate={{opacity:1,rotate:4}} transition={{duration:1}}><Art/><b>✧</b><b>✧</b></motion.figure>
 <em>Placeholder illustration</em>
 </section>
 <div className="strip">{[["Keychains","from ₹18"],["Flowers","from ₹50"],["Bouquets","made to order"]].map(([name,price])=><a key={name} href="#shop" onClick={()=>choose(name)}>{name} <i>{price}</i></a>)}</div>
 <section id="shop">
 <small>✳ &nbsp; The collection &nbsp; ✳</small><h2>Featured <i>blooms</i></h2>
 <div className="filters">{[...categories,"Saved"].map(name=><button key={name} aria-pressed={filter===name} onClick={()=>choose(name)}>{name}</button>)}</div>
 <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-5">
 {products.filter(([name,,cat])=>filter==="All"||filter===categories[cat]||(filter==="Saved"&&saved.includes(name))).map(([name,kind,,price])=>
 <article key={name}><button className="w-full text-left" onClick={()=>enquire(name)}><figure><Art kind={kind}/><em>Placeholder</em></figure><h3>{name}</h3>{price} ↗</button>
 <button className="save" aria-label={"Save "+name} aria-pressed={saved.includes(name)} onClick={()=>{
 const next=saved.includes(name)?saved.filter(x=>x!==name):[...saved,name];setSaved(next);try{localStorage.setItem("flowers",JSON.stringify(next))}catch{}
 }}><Heart size={17} fill={saved.includes(name)?"currentColor":"none"}/></button></article>)}
 </div>
 {filter==="Saved"&&!saved.length&&<p>Tap a heart to save your favourite blooms here.</p>}
 </section>
 <section id="custom"><figure><Art kind={4}/><em>Placeholder illustration</em></figure><div><small>Made for you</small><h2>Build your <i>bouquet</i></h2><p>Tell us your favourite flowers, colour palette and budget. We’ll design a one-of-a-kind bunch around them.</p><button className="pill" onClick={()=>enquire("a custom bouquet")}>Plan my bouquet <Sparkles size={17}/></button></div></section>
 <div className="grid md:grid-cols-2">
 {([[Globe2,"International wholesale","For boutiques and resellers worldwide. Share your destination and estimated quantities.","wholesale"],[Mail,"Weddings & events","From bridal bouquets to guest favours. Tell us your date, venue and vision.","events" ] ] as const).map(([Icon,title,desc,id])=><section className="service" key={String(id)} id={String(id)}><Icon/><h2>{String(title)}</h2><p>{String(desc)}</p><button className="pill outlineBtn" onClick={()=>enquire(String(title))}>Enquire now <ArrowRight size={16}/></button></section>)}
 </div>
 </main>
 <footer>© Twistyy.craft {instagram?<a href={instagram}>Instagram ↗</a>:<span>Instagram · coming soon</span>}<button onClick={()=>enquire("your collection")}>WhatsApp {phone?"↗":"· preview"}</button></footer>
 <dialog ref={dialog}><button className="float-right" aria-label="Close" onClick={()=>dialog.current?.close()}><X/></button><small>Enquiry</small><h3>{topic}</h3><textarea aria-label="Enquiry message" value={message} onChange={e=>{setMessage(e.target.value);setCopied("")}}/>
 {phone?<a className="pill" href={"https://wa.me/"+phone+"?text="+encodeURIComponent(message)}>Continue on WhatsApp</a>:<><p>WhatsApp isn’t connected yet. Copy your draft to keep it for later.</p><button className="pill" onClick={async()=>{try{await navigator.clipboard.writeText(message);setCopied("Copied!")}catch{setCopied("Select the text above to copy manually")}}}>{copied||"Copy enquiry"}</button></>}
 </dialog></>
}
