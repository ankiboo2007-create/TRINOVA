import React, { useMemo, useState } from "react";
import { CheckCircle2, X } from "lucide-react";
import { initialFood } from "./data/initialData";
import Sidebar from "./components/Sidebar";
import Topbar from "./components/Topbar";
import Overview from "./pages/Overview";
import Donations from "./pages/Donations";
import AddFood from "./pages/AddFood";
import Prediction from "./pages/Prediction";
import Safety from "./pages/Safety";
import Matching from "./pages/Matching";
import Delivery from "./pages/Delivery";
import RescueIQ from "./pages/RescueIQ";

function App() {
  const [active, setActive] = useState("overview");
  const [role, setRole] = useState("Donor");
  const [food, setFood] = useState(initialFood);
  const [notice, setNotice] = useState("");
  const [notifications, setNotifications] = useState([]);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [search, setSearch] = useState("");

  const filteredFood = useMemo(() => food.filter(item =>
    `${item.name} ${item.donor} ${item.category}`.toLowerCase().includes(search.toLowerCase())
  ), [food, search]);

  function showNotice(message) {
    setNotice(message);
    setTimeout(() => setNotice(""), 3500);
  }

  function addFood(form) {
    const item = { id: Date.now(), name: form.name, donor: form.donor || "Your kitchen", quantity: form.quantity, category: form.category, expiry: form.expiry, status: "Available", distance: "Nearby" };
    setFood(current => [item, ...current]);
    setActive("donations");
    showNotice("Your surplus food listing has been added successfully.");
  }

  
function updateStatus(id, status, ngoName = "") {
  const donation = food.find(item => item.id === id);

  setFood(current =>
    current.map(item =>
      item.id === id
        ? { ...item, status, matchedNGO: ngoName }
        : item
    )
  );

  if (status === "Reserved" && ngoName) {
    const message = `${donation?.name || "Donation"} successfully matched with ${ngoName}.`;

    setNotifications(current => [
      {
        id: Date.now(),
        title: "NGO Match Confirmed",
        message,
        foodName: donation?.name || "Donation",
        ngoName,
        status: "Confirmed",
        date: new Date().toLocaleString("en-IN"),
        read: false
      },
      ...current
    ]);

    showNotice(message);
  } else {
    showNotice(`Donation marked as ${status.toLowerCase()}.`);
  }
}


  return <div className="app-shell">
    <Sidebar active={active} setActive={setActive} role={role} setRole={setRole} mobileOpen={mobileOpen} setMobileOpen={setMobileOpen} showNotice={showNotice}/>
    <main className="main-area">
      <Topbar
  active={active}
  setMobileOpen={setMobileOpen}
  showNotice={showNotice}
  notifications={notifications}
/>
      <div className="page-content">
        {notice && <div className="toast"><CheckCircle2 size={17}/>{notice}<button onClick={() => setNotice("")}><X size={15}/></button></div>}
        {active === "overview" && <Overview role={role} food={food} setActive={setActive}/>}
        {active === "donations" && <Donations food={filteredFood} search={search} setSearch={setSearch} updateStatus={updateStatus}/>}
        {active === "add" && <AddFood onAdd={addFood}/>}
        {active === "prediction" && <Prediction/>}
        {active === "safety" && <Safety food={food}/>}
        {active === "matching" && <Matching food={food} updateStatus={updateStatus}/>}
        {active === "rescueiq" && <RescueIQ food={food} updateStatus={updateStatus} setActive={setActive}/>} 
        {active === "delivery" && <Delivery/>}
      </div>
      <footer className="footer"><span>© 2026 TRINOVA</span><span><span className="footer-dot"/> Built for a food-smart future</span></footer>
    </main>
  </div>;
}
export default App;
