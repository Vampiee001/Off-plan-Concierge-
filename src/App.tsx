import {useMemo,useState} from 'react';
import {projects,Project} from './data/projects';
const emirates=['All','Dubai','Abu Dhabi','Sharjah','Ras Al Khaimah'];
export default function App(){
 const [emirate,setEmirate]=useState('All');const [area,setArea]=useState('');const [budget,setBudget]=useState('');const [beds,setBeds]=useState('');const [plan,setPlan]=useState('');const [handover,setHandover]=useState('');
 const [selected,setSelected]=useState<Project|null>(null);const [sent,setSent]=useState('');const [form,setForm]=useState<any>({finance:'Developer payment plan'});
 const list=useMemo(()=>projects.filter(p=>(emirate==='All'||p.emirate===emirate)&&(!area||p.area.toLowerCase().includes(area.toLowerCase()))&&(!beds||p.beds.includes(beds))),[emirate,area,beds]);
 async function submit(e:any){e.preventDefault();const p=selected||projects[0];
  const summary=`Off-plan qualification: budget ${form.budget||'?'}, down payment ready ${form.down||'?'}, payment plan ${form.plan||'?'}, handover ${form.handover||'?'}, purpose ${form.purpose||'?'}, finance ${form.finance}, Golden Visa ${form.golden||'?'}, booking ${form.booking||'?'}`;
  const r=await fetch('/api/leads',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({name:form.name,phone:form.whatsapp,email:form.email,budgetRangeAED:form.budget,interest:p.name,area:p.area,beds,qualificationSummary:summary,chatSnippet:summary})});
  const d=await r.json();setSent(d.message||'Enquiry received. Mark will contact you shortly.');}
 const F=(k:string,label:string,ph='')=><label className="block text-sm">{label}<input required={['name','whatsapp'].includes(k)} placeholder={ph} className="mt-1 w-full rounded-lg bg-white/10 p-3" onChange={e=>setForm({...form,[k]:e.target.value})}/></label>;
 return <div className="min-h-screen bg-[#050b17] text-white">
 <header className="p-5 flex justify-between"><b className="text-amber-400">Master Dubai Realtor</b><span>UAE Off-Plan Portal</span></header>
 <section className="relative"><img src="/images/hero.svg" className="h-[52vh] w-full object-cover"/><div className="absolute inset-0 bg-black/45 flex flex-col justify-center p-6"><h1 className="text-4xl md:text-6xl font-bold max-w-3xl">Own your piece of the UAE, off-plan.</h1><p className="mt-3 max-w-2xl">Dubai · Abu Dhabi · Sharjah · Ras Al Khaimah. Pick a project, book/enquire, get qualified, and Mark Stephen, your broker, submits to the developer.</p></div></section>
 <section className="p-5 grid md:grid-cols-6 gap-3">
  <select className="bg-white/10 rounded-lg p-3" value={emirate} onChange={e=>setEmirate(e.target.value)}>{emirates.map(x=><option key={x}>{x}</option>)}</select>
  <input className="bg-white/10 rounded-lg p-3" placeholder="Area" onChange={e=>setArea(e.target.value)}/>
  <select className="bg-white/10 rounded-lg p-3" onChange={e=>setBudget(e.target.value)}><option value="">Budget</option><option>Under AED 1M</option><option>AED 1–2M</option><option>AED 2M+ Golden Visa</option></select>
  <select className="bg-white/10 rounded-lg p-3" onChange={e=>setBeds(e.target.value)}><option value="">Beds</option><option>Studio</option><option>1</option><option>2</option><option>3</option></select>
  <select className="bg-white/10 rounded-lg p-3" onChange={e=>setPlan(e.target.value)}><option value="">Payment plan</option><option>Construction-linked</option><option>Post-handover</option></select>
  <select className="bg-white/10 rounded-lg p-3" onChange={e=>setHandover(e.target.value)}><option value="">Handover</option><option>Soon</option><option>Flexible</option></select>
 </section>
 <main className="p-5 grid md:grid-cols-2 lg:grid-cols-3 gap-5">{list.map(p=><article key={p.id} className="bg-white/5 rounded-2xl overflow-hidden border border-white/10">
  <img src={p.image} alt={p.name} className="h-64 w-full object-cover"/><div className="p-5">
  <div className="text-amber-400 text-sm">{p.emirate} · {p.area}</div><h2 className="text-2xl font-bold">{p.name}</h2>
  <p className="text-amber-200 mt-2">★ {p.usp}</p><ul className="mt-3 text-slate-300 list-disc pl-5">{p.highlights.map(h=><li key={h}>{h}</li>)}</ul>
  <p className="mt-3 text-sm">{p.beds} · {p.budget}<br/>Payment plan: {p.paymentPlan} · Handover: {p.handover}</p>
  {p.goldenVisa&&<span className="inline-block mt-3 bg-amber-400 text-black rounded-full px-3 py-1 text-xs font-bold">Golden Visa AED 2M+ route</span>}
  <div className="flex gap-3 mt-5"><button className="flex-1 bg-white/10 rounded-lg p-3" onClick={()=>setSelected(p)}>View details</button><button className="flex-1 bg-green-500 text-black font-bold rounded-lg p-3" onClick={()=>{setSelected(p);document.getElementById('book')?.scrollIntoView({behavior:'smooth'})}}>Book / Enquire</button></div>
  </div></article>)}</main>
 {selected&&<section className="p-5"><div className="bg-white/5 rounded-2xl p-5"><h2 className="text-3xl font-bold">{selected.name}</h2><img src={selected.image} className="w-full h-80 object-cover rounded-xl mt-4"/><p className="mt-4">{selected.usp}. Developer: {selected.developer}. Price, payment plan and handover confirmed by Mark before booking — never invented.</p></div></section>}
 <section className="p-5 grid md:grid-cols-2 gap-5">
  <div className="bg-white/5 rounded-2xl p-6"><h2 className="text-3xl font-bold">Golden Visa through property</h2><p className="mt-3 text-slate-300">10-year renewable residence with property worth AED 2M+ in one or multiple properties. Off-plan can count when bought from an approved developer and registered (Oqood in Dubai, equivalent registration in other emirates). Mortgaged property may count with bank NOC. Fees approx. AED 9,885 for main applicant. Rules change and official wording varies — confirm with DLD/GDRFA before relying on eligibility.</p></div>
  <div className="bg-white/5 rounded-2xl p-6"><h2 className="text-3xl font-bold">Off-plan finance, correctly</h2><p className="mt-3 text-slate-300">Most buyers use the developer payment plan during construction. Off-plan mortgage is capped at max 50% LTV during construction for all buyers, usually after about 50% paid, on bank-approved projects, registered on Oqood/equivalent. Handover mortgage follows ready-property rules. Subject to bank approval — not guaranteed.</p></div>
 </section>
 <section id="book" className="p-5"><form onSubmit={submit} className="bg-white/5 rounded-2xl p-6 grid md:grid-cols-2 gap-4">
  <h2 className="text-3xl font-bold md:col-span-2">Book / Enquire {selected?`— ${selected.name}`:''}</h2>
  {F('name','Full name')}{F('whatsapp','WhatsApp','+971...')}{F('email','Email')}{F('budget','Budget (AED)')}{F('down','Down payment / booking amount ready')}{F('plan','Payment plan preference')}{F('handover','Handover timeline')}{F('purpose','Purpose: investment or end-use')}
  <label className="block text-sm">Finance route<select className="mt-1 w-full rounded-lg bg-slate-800 p-3" onChange={e=>setForm({...form,finance:e.target.value})}><option>Developer payment plan</option><option>Off-plan mortgage up to 50% LTV, subject to bank approval</option><option>Handover mortgage</option><option>Full cash</option></select></label>
  {F('golden','Golden Visa interest?')}{F('booking','Booking timeline')}
  <button className="md:col-span-2 bg-green-500 text-black font-bold rounded-lg p-4">Send enquiry to Mark</button>
  {sent&&<p className="md:col-span-2 text-green-300">{sent} Qualifying questions will follow on WhatsApp.</p>}
 </form></section>
 <footer className="p-6 text-slate-400 text-sm">Submitting broker: Mark Stephen, Master Dubai Realtor. Prices/details on enquiry where not stated. Mortgage max 50% LTV during construction, subject to bank approval. Golden Visa confirm with DLD/GDRFA.</footer>
 </div>}
