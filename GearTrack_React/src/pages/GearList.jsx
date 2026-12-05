import React, { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router';
import { gearApi } from '../api.js';
import { money, categoryIcon } from '../utils.js';
import StatusPill from '../components/StatusPill.jsx';
import StateNotice from '../components/StateNotice.jsx';

export default function GearList() {
  const [params, setParams] = useSearchParams();
  const [items, setItems] = useState([]), [categories, setCategories] = useState([]);
  const [search, setSearch] = useState(''), [categoryId, setCategoryId] = useState(''), [available, setAvailable] = useState('');
  const [filters, setFilters] = useState({}), [loading, setLoading] = useState(true), [error, setError] = useState('');
  const noticeType = ['added','updated','deleted'].find(x=>params.has(x));
  const notice = noticeType ? {added:'Equipment added successfully.',updated:'Equipment updated successfully.',deleted:'Equipment deleted successfully.'}[noticeType] : '';
  useEffect(()=>{let active=true;gearApi.categories().then(data=>{if(active)setCategories(data)}).catch(e=>{if(active)setError(e.message)});return ()=>{active=false}},[]);
  useEffect(()=>{let active=true;setLoading(true);setError('');gearApi.items(filters).then(data=>{if(active)setItems(data)}).catch(e=>{if(active)setError(e.message)}).finally(()=>{if(active)setLoading(false)});return ()=>{active=false}},[filters]);
  const submit = e=>{e.preventDefault();setParams({});setFilters({search,categoryId,available})};
  const clear = ()=>{setSearch('');setCategoryId('');setAvailable('');setParams({});setFilters({});};
  return <>
    <div className="page-heading"><div><p className="section-tag">ALL EQUIPMENT</p><h2 className="headline">Equipment inventory</h2><p className="subline">List, search, and manage live equipment records.</p></div><Link className="btn btn-primary" to="/gear/new">+ Add equipment</Link></div>
    {notice && <div className="alert alert-success" role="status">{notice}</div>}
    <form className="surface p-3 p-md-4 mb-4" onSubmit={submit} aria-label="Inventory filters"><div className="row g-3 align-items-end"><div className="col-md-5"><label className="form-label" htmlFor="search">Search equipment</label><input className="form-control" id="search" value={search} onChange={e=>setSearch(e.target.value)} placeholder="Name or brand"/></div><div className="col-md-3"><label className="form-label" htmlFor="category">Category</label><select className="form-select" id="category" value={categoryId} onChange={e=>setCategoryId(e.target.value)}><option value="">All categories</option>{categories.map(c=><option value={c.id} key={c.id}>{c.name}</option>)}</select></div><div className="col-md-2"><label className="form-label" htmlFor="availability">Availability</label><select className="form-select" id="availability" value={available} onChange={e=>setAvailable(e.target.value)}><option value="">All statuses</option><option value="true">Available</option><option value="false">In use</option></select></div><div className="col-md-2 d-flex gap-2"><button className="btn btn-primary" type="submit">Search</button><button className="btn btn-outline-secondary" type="button" onClick={clear}>Clear</button></div></div></form>
    <StateNotice loading={loading} error={error}/>
    {!loading&&!error&&<section className="surface overflow-hidden"><div className="inventory-caption"><strong>{items.length} item(s)</strong><span className="subline small">Loaded from Express / MySQL</span></div>{items.length===0?<div className="py-5 px-4 text-center"><div className="empty-icon">🎒</div><h3 className="h5 fw-bold">No equipment found</h3><p className="subline">Try clearing the filters or add your first item.</p><Link to="/gear/new" className="btn btn-primary">Add equipment</Link></div>:items.map(item=><div className="gear-row" key={item.id}><span className="item-emoji" aria-hidden="true">{categoryIcon(item.categoryName)}</span><div className="flex-fill minwidth"><Link to={`/gear/${item.id}`} className="fw-bold">{item.name}</Link><div className="subline small">{item.brand} · {item.categoryName} · ID #{item.id}</div></div><div className="item-value"><StatusPill available={item.isAvailable}/><div className="fw-bold mt-1">{money(item.purchasePrice)}</div></div><div className="d-flex gap-2 flex-wrap"><Link className="btn btn-sm btn-outline-primary" to={`/gear/${item.id}`}>View</Link><Link className="btn btn-sm btn-outline-secondary" to={`/gear/${item.id}/edit`}>Edit</Link><Link className="btn btn-sm btn-outline-danger" to={`/gear/${item.id}/delete`}>Delete</Link></div></div>)}</section>}
  </>;
}
