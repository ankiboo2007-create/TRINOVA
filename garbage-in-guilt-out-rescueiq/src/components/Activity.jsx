import React from "react";
import { LayoutDashboard, PackagePlus, Utensils, MapPin, ShieldCheck, Truck, Settings, Bell, Search, Leaf, ArrowUpRight, Clock3, Users, Recycle, TrendingUp, CheckCircle2, AlertTriangle, Menu, X, ChevronRight, Sparkles, LogOut, ClipboardCheck, Building2, HandHeart } from "lucide-react";

function Activity({icon:Icon,color,title,detail,time}) { return <div className="activity-row"><div className={`activity-icon ${color}`}><Icon size={16}/></div><div className="activity-text"><strong>{title}</strong><span>{detail}</span></div><time>{time}</time></div>; }

export default Activity;
