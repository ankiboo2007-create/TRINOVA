
import {
  LayoutDashboard,
  PackagePlus,
  Utensils,
  Sparkles,
  ShieldCheck,
  HandHeart,
  Truck,
  BrainCircuit
} from "lucide-react";

// Initial food listings
export const initialFood = [
  {
    id: 1,
    name: "Fresh vegetable pulao",
    donor: "Campus Kitchen",
    quantity: "18 meals",
    category: "Prepared meal",
    expiry: "Today, 8:30 PM",
    status: "Available",
    distance: "1.2 km"
  },
  {
    id: 2,
    name: "Bread & bakery pack",
    donor: "Sunrise Bakery",
    quantity: "30 packs",
    category: "Bakery",
    expiry: "Today, 7:00 PM",
    status: "Available",
    distance: "2.4 km"
  },
  {
    id: 3,
    name: "Seasonal fruit boxes",
    donor: "Green Basket Store",
    quantity: "12 boxes",
    category: "Fresh produce",
    expiry: "Tomorrow, 10:00 AM",
    status: "Reserved",
    distance: "3.1 km"
  }
];

// Sidebar navigation items
export const navItems = [
  { id: "overview", label: "Overview", icon: LayoutDashboard },
  { id: "donations", label: "Food donations", icon: Utensils },
  { id: "add", label: "Add surplus food", icon: PackagePlus },
  { id: "prediction", label: "AI prediction", icon: Sparkles },
  { id: "safety", label: "Food safety", icon: ShieldCheck },
  { id: "matching", label: "NGO matching", icon: HandHeart },
  { id: "rescueiq", label: "RescueIQ", icon: BrainCircuit },
  { id: "delivery", label: "Delivery & OTP", icon: Truck }
];




export const trendData = [
  { day: "Mon", meals: 32 },
  { day: "Tue", meals: 48 },
  { day: "Wed", meals: 41 },
  { day: "Thu", meals: 67 },
  { day: "Fri", meals: 58 },
  { day: "Sat", meals: 82 },
  { day: "Sun", meals: 74 }
];

export const wasteData = [
  { name: "Week 1", kg: 18 },
  { name: "Week 2", kg: 26 },
  { name: "Week 3", kg: 22 },
  { name: "Week 4", kg: 34 }
];