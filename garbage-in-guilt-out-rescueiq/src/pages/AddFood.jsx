import React, { useState } from "react";
import { LayoutDashboard, PackagePlus, Utensils, MapPin, ShieldCheck, Truck, Settings, Bell, Search, Leaf, ArrowUpRight, Clock3, Users, Recycle, TrendingUp, CheckCircle2, AlertTriangle, Menu, X, ChevronRight, Sparkles, LogOut, ClipboardCheck, Building2, HandHeart } from "lucide-react";
import PageHeading from "../components/PageHeading";

function AddFood({onAdd}) {
  const [form,setForm]=useState({name:"",donor:"",quantity:"",category:"Prepared meal",expiry:"",prepared:"",storage:"Refrigerated"});
  const [error,setError]=useState("");
  const change=e=>setForm({...form,[e.target.name]:e.target.value});
  function submit(e){e.preventDefault();if(!form.name||!form.quantity||!form.expiry||!form.prepared){setError("Please complete all required fields.");return;}setError("");onAdd(form);}
  return <><PageHeading eyebrow="DONOR PORTAL" title="Add surplus food" description="List safe, available food so nearby community partners can collect it."/>
    <div className="form-layout"><form className="panel form-panel" onSubmit={submit}><div className="form-section-title"><div className="step-number">01</div><div><h3>Food details</h3><p>Tell us what you have available.</p></div></div>
      <label>Food item name <span>*</span><input name="name" value={form.name} onChange={change} placeholder="e.g. Vegetable pulao" required/></label>
      <div className="form-two"><label>Donor / organization<input name="donor" value={form.donor} onChange={change} placeholder="e.g. Campus Kitchen"/></label><label>Quantity <span>*</span><input name="quantity" value={form.quantity} onChange={change} placeholder="e.g. 20 meals" required/></label></div>
      <label>Food category<select name="category" value={form.category} onChange={change}><option>Prepared meal</option><option>Bakery</option><option>Fresh produce</option><option>Dairy</option><option>Packaged food</option></select></label>
      <div className="form-divider"/>
      <div className="form-section-title"><div className="step-number">02</div><div><h3>Preparation & safety</h3><p>These details support the food safety check.</p></div></div>
      <div className="form-two"><label>Prepared at <span>*</span><input type="datetime-local" name="prepared" value={form.prepared} onChange={change} required/></label><label>Safe until <span>*</span><input type="datetime-local" name="expiry" value={form.expiry} onChange={change} required/></label></div>
      <label>Storage condition<select name="storage" value={form.storage} onChange={change}><option>Refrigerated</option><option>Room temperature</option><option>Hot / temperature controlled</option></select></label>
      {error&&<div className="form-error"><AlertTriangle size={15}/>{error}</div>}
      <div className="form-actions"><button type="button" className="secondary-button" onClick={()=>setForm({name:"",donor:"",quantity:"",category:"Prepared meal",expiry:"",prepared:"",storage:"Refrigerated"})}>Clear form</button><button className="primary-button" type="submit"><PackagePlus size={17}/> Publish listing</button></div>
    </form>
    <aside className="side-help"><div className="help-icon"><ShieldCheck size={22}/></div><h3>Safety is our priority</h3><p>Accurate preparation and expiry times help us decide whether food can be safely redistributed.</p><ul><li><CheckCircle2 size={15}/> Share freshly prepared food</li><li><CheckCircle2 size={15}/> Keep food stored safely</li><li><CheckCircle2 size={15}/> Use realistic safe-until times</li></ul><div className="demo-disclaimer">Demo note: this prototype records the information locally in your browser session. It does not certify food as safe.</div></aside></div>
  </>;
}

export default AddFood;
