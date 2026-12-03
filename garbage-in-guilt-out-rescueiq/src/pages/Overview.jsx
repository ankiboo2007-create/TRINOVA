import React, { useState } from "react";
import { LayoutDashboard, PackagePlus, Utensils, MapPin, ShieldCheck, Truck, Settings, Bell, Search, Leaf, ArrowUpRight, Clock3, Users, Recycle, TrendingUp, CheckCircle2, AlertTriangle, Menu, X, ChevronRight, Sparkles, LogOut, ClipboardCheck, Building2, HandHeart } from "lucide-react";
import PageHeading from "../components/PageHeading";
import StatCard from "../components/StatCard";
import Activity from "../components/Activity";
import FoodTable from "../components/FoodTable";
import { trendData, wasteData } from "../data/initialData";
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";

function Overview({ role, food, setActive }) {
  const available = food.filter(x => x.status === "Available").length;
  return <>
    <PageHeading eyebrow={`${role.toUpperCase()} WORKSPACE`} title=" Hello , TRINOVA 👋" description="Here's what's happening across your food redistribution network today."
      action={<button className="primary-button" onClick={() => setActive("add")}><PackagePlus size={17}/> Add surplus food</button>}/>
    <div className="hero-banner">
      <div className="hero-copy"><div className="hero-tag"><Sparkles size={14}/> FOOD RESCUE INTELLIGENCE</div><h2>Turn surplus into<br/><em>something meaningful.</em></h2><p>Predict surplus. Verify food safety. Match with nearby NGOs. Deliver before it expires.</p><button className="hero-button" onClick={() => setActive("prediction")}>Explore AI prediction <ArrowUpRight size={16}/></button></div>
      <div className="hero-art"><div className="orbit orbit-one"/><div className="orbit orbit-two"/><div className="plate"><Utensils size={48}/></div><div className="floating-card fc-one"><CheckCircle2 size={15}/> Safety verified</div><div className="floating-card fc-two"><MapPin size={15}/> Nearby NGO found</div><div className="hero-leaf"><Leaf size={30}/></div></div>
      <div className="hero-glow"/>
    </div>
    <div className="section-title-row"><div><h2>Network overview</h2><p>Your impact at a glance</p></div><span className="live-label"><span/> LIVE DEMO DATA</span></div>
    <div className="stats-grid">
      <StatCard icon={Utensils} label="Meals rescued" value="1,284" change="+12.8%" note="vs. last week" tone="green"/>
      <StatCard icon={Recycle} label="Food waste prevented" value="342 kg" change="+8.4%" note="vs. last week" tone="blue"/>
      <StatCard icon={Users} label="Partner NGOs" value="24" change="+3 new" note="this month" tone="purple"/>
      <StatCard icon={PackagePlus} label="Active listings" value={String(available).padStart(2,"0")} change="Updated now" note="ready for matching" tone="orange"/>
    </div>
    <div className="dashboard-grid">
      <section className="panel chart-panel"><div className="panel-heading"><div><h3>Meals rescued</h3><p>Weekly redistribution activity</p></div><span className="chart-period">This week⌄</span></div><div className="chart-summary"><strong>402 <small>meals</small></strong><span><TrendingUp size={14}/> 16.5% <small>vs last week</small></span></div><div className="chart-wrap"><ResponsiveContainer width="100%" height="100%"><AreaChart data={trendData} margin={{top:10,right:8,left:-25,bottom:0}}><defs><linearGradient id="mealFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#27d980" stopOpacity={0.25}/><stop offset="100%" stopColor="#27d980" stopOpacity={0}/></linearGradient></defs><CartesianGrid stroke="#20332a" strokeDasharray="3 5" vertical={false}/><XAxis dataKey="day" tick={{fill:"#819187",fontSize:11}} axisLine={false} tickLine={false}/><YAxis tick={{fill:"#819187",fontSize:11}} axisLine={false} tickLine={false}/><Tooltip contentStyle={{background:"#111f17",border:"1px solid #2a4937",borderRadius:10,color:"#fff"}}/><Area type="monotone" dataKey="meals" stroke="#32dc8a" strokeWidth={2.5} fill="url(#mealFill)"/></AreaChart></ResponsiveContainer></div></section>
      <section className="panel activity-panel"><div className="panel-heading"><div><h3>Recent activity</h3><p>Latest network updates</p></div><button className="text-button" onClick={() => setActive("donations")}>View all <ArrowUpRight size={14}/></button></div><Activity icon={CheckCircle2} color="green" title="Donation listed" detail="Campus Kitchen · 18 meals" time="12 min ago"/><Activity icon={HandHeart} color="blue" title="NGO matched" detail="Helping Hands Foundation" time="38 min ago"/><Activity icon={ShieldCheck} color="purple" title="Safety check passed" detail="Bread & bakery pack" time="1 hr ago"/><Activity icon={Truck} color="orange" title="Pickup completed" detail="Green Basket Store" time="2 hrs ago"/></section>
    </div>
    <section className="panel listings-panel"><div className="panel-heading"><div><h3>Recent food listings</h3><p>Surplus food ready to be rescued</p></div><button className="text-button" onClick={() => setActive("donations")}>See all listings <ArrowUpRight size={14}/></button></div><FoodTable food={food.slice(0,3)} compact/></section>
    <div className="bottom-note"><Leaf size={17}/><span><strong>Our mission:</strong> Make surplus food visible, safe and accessible — one local connection at a time.</span></div>
  </>;
}

export default Overview;
