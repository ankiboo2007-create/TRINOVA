import React, { useState } from "react";
import { LayoutDashboard, PackagePlus, Utensils, MapPin, ShieldCheck, Truck, Settings, Bell, Search, Leaf, ArrowUpRight, Clock3, Users, Recycle, TrendingUp, CheckCircle2, AlertTriangle, Menu, X, ChevronRight, Sparkles, LogOut, ClipboardCheck, Building2, HandHeart } from "lucide-react";
import PageHeading from "../components/PageHeading";

function Delivery() {
  const [otp,setOtp]=useState("");const [verified,setVerified]=useState(false);const [error,setError]=useState("");
  function verify(){if(otp.trim().length!==4){setError("Enter the 4-digit demo OTP.");return;}setError("");setVerified(true);}
  return <><PageHeading eyebrow="SECURE HANDOVER" title="Delivery & OTP verification" description="Track a sample donation handover and verify collection with a one-time code."/>
    <div className="delivery-grid"><section className="panel route-panel"><div className="panel-heading"><div><h3>Delivery route</h3><p>Sample pickup and drop-off route</p></div><span className="badge badge-blue">IN TRANSIT</span></div><div className="route-map"><div className="map-road route-road-one"/><div className="map-road route-road-two"/><div className="route-path"/><div className="route-point pickup"><Building2 size={18}/></div><div className="route-point drop"><HandHeart size={18}/></div><div className="route-label pickup-label">Campus Kitchen <small>Pickup point</small></div><div className="route-label drop-label">Helping Hands <small>Drop-off point</small></div><div className="delivery-van"><Truck size={22}/></div></div><div className="route-meta"><div><span>ESTIMATED DISTANCE</span><strong>1.8 km</strong></div><div><span>ESTIMATED TIME</span><strong>12 min</strong></div><div><span>DELIVERY STATUS</span><strong className="green-text">On the way</strong></div></div></section>
    <section className="panel otp-panel"><div className="otp-icon"><ClipboardCheck size={25}/></div><div className="eyebrow">LIABILITY-LOCKED HANDOVER</div><h3>Verify collection</h3><p>Ask the authorized receiver to provide the demo OTP to confirm the handover.</p><label>Enter 4-digit OTP<input className="otp-input" inputMode="numeric" maxLength="4" value={otp} onChange={e=>{setOtp(e.target.value.replace(/\D/g,""));setVerified(false);}} placeholder="••••"/></label>{error&&<div className="form-error">{error}</div>}{verified?<div className="verified-box"><CheckCircle2 size={17}/> Demo handover verified successfully.</div>:<button className="primary-button full-button" onClick={verify}><ShieldCheck size={17}/> Verify OTP</button>}<small className="muted">Demo only: any four digits will pass. Real OTP verification must be handled securely by the backend.</small></section></div>
  </>;
}

export default Delivery;
