import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router';
import { gearApi } from '../api.js';
import StateNotice from '../components/StateNotice.jsx';
export default function GearDelete(){
 const {id}=useParams(),navigate=useNavigate();const[item,setItem]=useState(null),[loading,setLoading]=useState(true),[deleting,setDeleting]=useState(false),[error,setError]=useState('');
 useEffect(()=>{let active=true;gearApi.item(id).then(x=>{if(active)setItem(x)}).catch(e=>{if(active)setError(e.message)}).finally(()=>{if(active)setLoading(false)});return()=>{active=false}},[id]);
 async function remove(){if(deleting)return;setDeleting(true);setError('');try{await gearApi.remove(id);navigate(`/gear?deleted=${id}`)}catch(e){setError(e.message);setDeleting(false)}}
 return <><Link className="back-link" to="/gear">← Back to equipment</Link><p className="section-tag">DELETE CONFIRMATION</p><h2 className="headline mb-4">Remove equipment?</h2><StateNotice loading={loading} error={error}/>{item&&!loading&&<section className="surface p-4 p-lg-5 form-card"><div className="alert alert-warning" role="alert"><strong>Are you sure?</strong> This removes the record permanently from MySQL.</div><h3 className="h5 fw-bold">{item.name}</h3><p className="subline">{item.brand} · {item.categoryName} · ID #{item.id}</p><div className="d-flex gap-2 flex-wrap mt-4"><button onClick={remove} type="button" disabled={deleting} className="btn btn-danger">{deleting?'Deleting…':'Yes, delete equipment'}</button><Link to={`/gear/${id}`} className="btn btn-outline-secondary">Cancel</Link></div></section>}</>;
}
