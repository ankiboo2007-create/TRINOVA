import React, { useState } from "react";
import { LayoutDashboard, PackagePlus, Utensils, MapPin, ShieldCheck, Truck, Settings, Bell, Search, Leaf, ArrowUpRight, Clock3, Users, Recycle, TrendingUp, CheckCircle2, AlertTriangle, Menu, X, ChevronRight, Sparkles, LogOut, ClipboardCheck, Building2, HandHeart } from "lucide-react";
import PageHeading from "../components/PageHeading";

function Safety({food}) {
  const [checks,setChecks]=useState({});
  return <><PageHeading eyebrow="FOOD SAFETY VALIDATION" title="Safety & TTL monitor" description="Review time windows and sample safety checks before food is matched."/>
    <div className="safety-banner"><div className="safety-big-icon"><ShieldCheck size={29}/></div><div><h3>Food safety hard lock</h3><p>Only listings that pass the required checks should move to redistribution. This demo does not replace professional food-safety assessment.</p></div><span className="badge badge-green">RULES PREVIEW</span></div>
    <div className="safety-grid">{food.map(item=><div className="panel safety-card" key={item.id}><div className="safety-card-head"><div className="food-thumb"><Utensils size={17}/></div><span className={`badge ${item.status==="Available"?"badge-green":"badge-blue"}`}>{item.status}</span></div><h3>{item.name}</h3><p>{item.donor} · {item.quantity}</p><div className="ttl-row"><Clock3 size={15}/><span>Safe-until field</span><strong>{item.expiry}</strong></div><div className="check-list">{["Preparation time recorded","Storage condition confirmed","Safe-until time entered"].map((label,i)=><label key={label} className="check-line"><input type="checkbox" checked={!!checks[`${item.id}-${i}`]} onChange={e=>setChecks({...checks,[`${item.id}-${i}`]:e.target.checked})}/>{label}</label>)}</div><div className="safety-progress">{[0,1,2].filter(i=>checks[`${item.id}-${i}`]).length}/3 checks completed</div></div>)}</div>
  </>;
}

export default Safety;
