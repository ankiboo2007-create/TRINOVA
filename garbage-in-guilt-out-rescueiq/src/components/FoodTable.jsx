import React from "react";
import { LayoutDashboard, PackagePlus, Utensils, MapPin, ShieldCheck, Truck, Settings, Bell, Search, Leaf, ArrowUpRight, Clock3, Users, Recycle, TrendingUp, CheckCircle2, AlertTriangle, Menu, X, ChevronRight, Sparkles, LogOut, ClipboardCheck, Building2, HandHeart } from "lucide-react";

function FoodTable({food,updateStatus,compact=false}) {
  return <div className="table-scroll"><table><thead><tr><th>FOOD ITEM</th><th>DONOR</th><th>QUANTITY</th><th>SAFE UNTIL</th><th>STATUS</th>{!compact&&<th>ACTION</th>}</tr></thead><tbody>{food.length===0?<tr><td colSpan="6" className="empty-state">No matching food listings. Try another search.</td></tr>:food.map(item=><tr key={item.id}><td><div className="food-name"><div className="food-thumb"><Utensils size={17}/></div><div><strong>{item.name}</strong><small>{item.category}</small></div></div></td><td>{item.donor}</td><td>{item.quantity}</td><td><span className="expiry"><Clock3 size={13}/>{item.expiry}</span></td><td><span className={`badge ${item.status==="Available"?"badge-green":item.status==="Reserved"?"badge-blue":"badge-gray"}`}><i/>{item.status}</span></td>{!compact&&<td><select className="table-select" value={item.status} onChange={e=>updateStatus?.(item.id,e.target.value)}><option>Available</option><option>Reserved</option><option>Collected</option></select></td>}</tr>)}</tbody></table></div>;
}

export default FoodTable;
