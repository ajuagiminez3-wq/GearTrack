import React from 'react';
import { Routes, Route, Navigate } from 'react-router';
import Layout from './components/Layout.jsx';
import Dashboard from './pages/Dashboard.jsx';
import GearList from './pages/GearList.jsx';
import GearDetails from './pages/GearDetails.jsx';
import GearForm from './pages/GearForm.jsx';
import GearDelete from './pages/GearDelete.jsx';
import About from './pages/About.jsx';
export default function App(){return <Routes><Route element={<Layout/>}><Route path="/" element={<Dashboard/>}/><Route path="/gear" element={<GearList/>}/><Route path="/gear/new" element={<GearForm/>}/><Route path="/gear/:id" element={<GearDetails/>}/><Route path="/gear/:id/edit" element={<GearForm/>}/><Route path="/gear/:id/delete" element={<GearDelete/>}/><Route path="/about" element={<About/>}/><Route path="*" element={<Navigate to="/" replace/>}/></Route></Routes>}
