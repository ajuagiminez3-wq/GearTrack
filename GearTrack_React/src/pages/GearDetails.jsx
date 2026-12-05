import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router';
import { gearApi } from '../api.js';
import { money, categoryIcon } from '../utils.js';
import StateNotice from '../components/StateNotice.jsx';
import StatusPill from '../components/StatusPill.jsx';
export default function GearDetails(){
 const {id}=useParams();const [item,setItem]=useState(null),[loading,setLoading]=useState(true),[error,setError]=useState('');
 useEffect(()=>{let active=true;setLoading(true);gearApi.item(id).then(data=>{if(active)setItem(data)}).catch(e=>{if(active)setError(e.message)}).finally(()=>{if(active)setLoading(false)});return()=>{active=false}},[id]);
 return <><Link className="back-link" to="/gear">← Back to equipment</Link><StateNotice loading={loading} error={error}/>{item&&!loading&&<><div className="page-heading mb-4"><div><p className="section-tag">ITEM DETAILS · #{item.id}</p><h2 className="headline">{item.name}</h2><p className="subline">{item.brand} · {item.categoryName}</p></div><div className="d-flex gap-2"><Link to={`/gear/${item.id}/edit`} className="btn btn-primary">Edit item</Link><Link to={`/gear/${item.id}/delete`} className="btn btn-outline-danger">Delete</Link></div></div><section className="surface p-4 p-lg-5"><div className="detail-title"><span className="detail-emoji" aria-hidden="true">{categoryIcon(item.categoryName)}</span><div><h3 className="h5 fw-bold mb-1">Inventory details</h3><p className="subline mb-0">Saved in MySQL through your GearTrack API</p></div></div><dl className="detail-grid"><div><dt>Name</dt><dd>{item.name}</dd></div><div><dt>Brand</dt><dd>{item.brand}</dd></div><div><dt>Category</dt><dd>{item.categoryName}</dd></div><div><dt>Purchase price</dt><dd>{money(item.purchasePrice)}</dd></div><div><dt>Purchase date</dt><dd>{item.purchaseDate || 'Not specified'}</dd></div><div><dt>Availability</dt><dd><StatusPill available={item.isAvailable}/></dd></div><div className="detail-wide"><dt>Notes</dt><dd>{item.notes || 'No notes added.'}</dd></div></dl></section></>}
 </>;
}
