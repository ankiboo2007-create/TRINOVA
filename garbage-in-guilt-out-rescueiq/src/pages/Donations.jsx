import React, { useState } from "react";
import { LayoutDashboard, PackagePlus, Utensils, MapPin, ShieldCheck, Truck, Settings, Bell, Search, Leaf, ArrowUpRight, Clock3, Users, Recycle, TrendingUp, CheckCircle2, AlertTriangle, Menu, X, ChevronRight, Sparkles, LogOut, ClipboardCheck, Building2, HandHeart } from "lucide-react";
import PageHeading from "../components/PageHeading";
import FoodTable from "../components/FoodTable";

function Donations({food,search,setSearch,updateStatus}) {
  return <><PageHeading eyebrow="FOOD INVENTORY" title="Food donations" description="Manage surplus listings and keep every rescued meal moving." action={<button className="primary-button" onClick={() => document.getElementById("add-shortcut")?.click()}><PackagePlus size={17}/> Add food</button>}/>
    <div className="filter-row"><div className="search-box"><Search size={17}/><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search food, donor or category..."/></div><span className="results-count">{food.length} listing{food.length!==1?"s":""} found</span></div>
    <section className="panel table-panel"><FoodTable food={food} updateStatus={updateStatus}/></section>
    <div className="info-strip"><ShieldCheck size={19}/><div><strong>Remember: food safety comes first.</strong><span>Always enter accurate preparation times and storage conditions before confirming a donation.</span></div></div>
  </>;
}

export default Donations;
