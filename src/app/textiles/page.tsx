'use client';

import {useMemo,useState} from 'react';
import {ShoppingBag,Plus,Minus,Trash2,Search,MessageCircle} from 'lucide-react';
import {Hero,Reveal,SectionTitle} from '@/components/site';

type Product={id:string;name:string;category:string;image:string;description:string};
const products:Product[]=[
{id:'KT-001',name:'Premium Bath Towels',category:'Towels',description:'Everyday bath essentials; ask about sizes, colors and material options.',image:'https://images.unsplash.com/photo-1620799140188-3b2a02fd9a77?auto=format&fit=crop&w=900&q=85'},
{id:'KT-002',name:'Soft Pillow Covers',category:'Pillow Covers',description:'Comfortable pillow covers for home and hospitality enquiries.',image:'https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?auto=format&fit=crop&w=900&q=85'},
{id:'KT-003',name:'Cozy Blankets',category:'Blankets',description:'Blanket styles for home comfort; request available variants.',image:'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=85'},
{id:'KT-004',name:'Home Textile Collection',category:'Other Textiles',description:'Explore additional home textile products and supply options.',image:'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=900&q=85'}
];
const categories=['All Products','Towels','Pillow Covers','Blankets','Other Textiles'];
const whatsappNumber=(process.env.NEXT_PUBLIC_KAVIN_WHATSAPP_NUMBER||'').replace(/\D/g,'');
const whatsappReady=/^[1-9]\d{7,14}$/.test(whatsappNumber);

export default function Textiles(){
 const [cart,setCart]=useState<Record<string,number>>({});
 const [category,setCategory]=useState('All Products');
 const [search,setSearch]=useState('');
 const [notes,setNotes]=useState('');
 const [showBasket,setShowBasket]=useState(false);
 const selected=products.filter(p=>(cart[p.id]||0)>0);
 const count=Object.values(cart).reduce((sum,quantity)=>sum+quantity,0);
 const filtered=useMemo(()=>products.filter(p=>(category==='All Products'||p.category===category)&&`${p.name} ${p.category} ${p.description}`.toLowerCase().includes(search.toLowerCase())),[category,search]);
 const update=(id:string,change:number)=>setCart(previous=>{const next={...previous};const quantity=Math.max(0,(next[id]||0)+change);if(quantity)next[id]=quantity;else delete next[id];return next});
 const message=['Hello Kavin Home Textiles,','I would like to enquire about the following products:','',...selected.map((p,i)=>`${i+1}. ${p.name} (${p.id}) — Quantity: ${cart[p.id]}`),'',...(notes.trim()?['Additional requirements:',notes.trim(),'']:[]),'Please share available sizes, colors, prices and delivery details.'].join('\n');
 const link=whatsappReady&&count>0?`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`:undefined;
 return <>
  <Hero tag="KAVIN / HOME TEXTILES" title="Everyday comfort." accent="Beautifully made." description="Discover towels, pillow covers, blankets and home textile essentials. Select your products and enquire directly on WhatsApp." image="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=2200&q=85" action="Explore Collection" href="#collection"/>
  <section id="collection" className="section-pad container-wide">
   <SectionTitle eyebrow="Product discovery" title="Comfort in every detail." description="Browse our sample collection and request product specifications, available variants and a quotation through WhatsApp."/>
   <div className="mt-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
    <label className="flex items-center gap-3 border border-[#d6d7d4] bg-white px-4 py-3 md:w-80"><Search size={18}/><input aria-label="Search textile products" value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search products" className="w-full outline-none text-sm"/></label>
    <button onClick={()=>setShowBasket(v=>!v)} aria-expanded={showBasket} className="flex items-center justify-center gap-2 bg-[#101d2b] text-white px-5 py-3 text-sm font-semibold"><ShoppingBag size={18}/> Enquiry Basket ({count})</button>
   </div>
   <div className="flex flex-wrap gap-2 my-7" aria-label="Product categories">{categories.map(c=><button key={c} onClick={()=>setCategory(c)} aria-pressed={category===c} className={`px-4 py-2 text-xs font-semibold border transition-colors ${category===c?'bg-[#173f52] text-white border-[#173f52]':'bg-white border-[#d6d7d4] hover:border-[#173f52]'}`}>{c}</button>)}</div>
   {showBasket&&<div className="mb-9 bg-white border border-[#e5e2da] p-5 md:p-8 shadow-sm" id="enquiry-basket"><div className="flex justify-between items-center gap-3"><h2 className="text-3xl">Your enquiry basket</h2><button onClick={()=>setShowBasket(false)} className="text-sm underline">Close</button></div>
    {count===0?<p className="mt-5 text-sm text-[#65717a]">No products selected. Add products below to prepare your enquiry.</p>:<><div className="my-5 divide-y">{selected.map(p=><div key={p.id} className="flex flex-wrap items-center justify-between gap-4 py-4"><div><p className="font-semibold">{p.name}</p><p className="text-xs text-[#65717a]">{p.id}</p></div><div className="flex items-center gap-3"><button aria-label={`Decrease ${p.name}`} onClick={()=>update(p.id,-1)} className="border p-2"><Minus size={15}/></button><span className="min-w-5 text-center">{cart[p.id]}</span><button aria-label={`Increase ${p.name}`} onClick={()=>update(p.id,1)} className="border p-2"><Plus size={15}/></button><button aria-label={`Remove ${p.name}`} onClick={()=>setCart(c=>{const next={...c};delete next[p.id];return next})} className="p-2 text-red-700"><Trash2 size={17}/></button></div></div>)}</div>
    <label htmlFor="enquiry-notes" className="block text-sm font-semibold mb-2">Additional requirements (optional)</label><textarea id="enquiry-notes" value={notes} onChange={e=>setNotes(e.target.value)} rows={3} placeholder="Preferred colors, sizes, quantity details or delivery location" className="w-full border border-[#d6d7d4] p-3 text-sm outline-[#173f52]"/>
    {link?<a href={link} target="_blank" rel="noopener noreferrer" className="btn-gold mt-5"><MessageCircle size={18}/> Send Enquiry on WhatsApp</a>:<p className="mt-4 text-sm text-amber-800">WhatsApp enquiries are not active yet. The site owner must configure NEXT_PUBLIC_KAVIN_WHATSAPP_NUMBER.</p>}
    <p className="mt-3 text-xs text-[#65717a]">WhatsApp opens with your selected products. Review and press Send to submit your enquiry. No payment is collected here.</p></>}
   </div>}
   {filtered.length===0?<p className="py-12 text-center text-[#65717a]">No products match your search. Try another category or keyword.</p>:<div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">{filtered.map((p,i)=><Reveal key={p.id} delay={i*.06} className="bg-white"><div className="overflow-hidden"><img alt={p.name} loading="lazy" className="h-64 w-full object-cover hover:scale-105 transition-transform duration-700" src={p.image}/></div><div className="p-6"><p className="eyebrow">{p.category}</p><h3 className="text-2xl mt-2 mb-3">{p.name}</h3><p className="text-sm text-[#65717a] min-h-20">{p.description}</p><div className="flex gap-2 mt-5"><button className="btn-gold w-full" onClick={()=>{update(p.id,1);setShowBasket(true)}}><Plus size={16}/> Add to Enquiry {cart[p.id]?`(${cart[p.id]})`:''}</button></div></div></Reveal>)}</div>}
   <p className="mt-8 text-xs text-[#65717a]">Sample catalog: product names, photos, availability and descriptions must be verified with Kavin before publishing. Prices are provided by the business upon enquiry.</p>
  </section>
 </>;
}
