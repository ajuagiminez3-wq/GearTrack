import React, { useEffect, useState } from 'react';
import { Link } from 'react-router';
import { gearApi } from '../api.js';
import { money, categoryIcon } from '../utils.js';
import StatusPill from '../components/StatusPill.jsx';
import StateNotice from '../components/StateNotice.jsx';

export default function Dashboard() {
  const [items, setItems] = useState([]), [error,setError]=useState(''),[loading,setLoading]=useState(true);
  useEffect(()=>{ let active=true; gearApi.items().then(data=>{if(active)setItems(data);}).catch(e=>{if(active)setError(e.message)}).finally(()=>{if(active)setLoading(false)}); return ()=>{active=false};},[]);
  const available = items.filter(x=>x.isAvailable).length;
  const value = items.reduce((sum,x)=>sum+Number(x.purchasePrice || 0),0);
  return <>
    <div className="page-heading"><div><p className="section-tag">OVERVIEW</p><h2 className="headline">Your gear, at a glance</h2><p className="subline">Live inventory totals from the same API used by Angular.</p></div><Link className="btn btn-primary" to="/gear/new">+ Add equipment</Link></div>
    <StateNotice loading={loading} error={error}/>
    {!loading && !error && <>
      <div className="row g-3 mb-4"><div className="col-md-4"><div className="metric"><div className="metric-label">EQUIPMENT ITEMS</div><div className="metric-number">{items.length}</div><div className="metric-note">Items in your inventory</div></div></div><div className="col-md-4"><div className="metric"><div className="metric-label">AVAILABLE NOW</div><div className="metric-number">{available}</div><div className="metric-note">{items.length-available} currently in use</div></div></div><div className="col-md-4"><div className="metric"><div className="metric-label">TOTAL PURCHASE VALUE</div><div className="metric-number metric-money">{money(value)}</div><div className="metric-note">Sum of equipment purchase prices</div></div></div></div>
      <div className="row g-4"><div className="col-lg-8"><section className="surface p-4"><div className="d-flex justify-content-between align-items-center gap-2 mb-3"><h3 className="h5 m-0 fw-bold">Recently added equipment</h3><Link to="/gear" className="small fw-semibold">See all equipment</Link></div>{items.length===0?<p className="subline mb-0">No equipment yet. Add your first item to get started.</p>:items.slice(-4).reverse().map(item=><div className="dashboard-item" key={item.id}><span className="item-emoji" aria-hidden="true">{categoryIcon(item.categoryName)}</span><div className="flex-fill"><Link to={`/gear/${item.id}`} className="fw-bold">{item.name}</Link><div className="subline small">{item.brand} · {item.categoryName}</div></div><StatusPill available={item.isAvailable}/></div>)}</section></div><div className="col-lg-4"><section className="surface p-4 h-100"><p className="section-tag">QUICK ACTIONS</p><h3 className="h5 fw-bold">Manage your inventory</h3><p className="subline">View details, edit information, or delete an item with confirmation.</p><div className="d-grid gap-2"><Link to="/gear" className="btn btn-outline-primary">Browse inventory</Link><Link to="/gear/new" className="btn btn-primary">Add new item</Link></div></section></div></div>
    </>}
  </>;
}
