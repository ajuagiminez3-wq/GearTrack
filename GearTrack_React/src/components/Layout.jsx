import React, { useState } from 'react';
import { NavLink, Outlet, Link } from 'react-router';
import { API_BASE } from '../api.js';

export default function Layout() {
  const [opened, setOpened] = useState(false);
  const nav = (to, label, end=false) => <li className="nav-item"><NavLink end={end} className={({isActive}) => `nav-link ${isActive ? 'active' : ''}`} to={to} onClick={() => setOpened(false)}>{label}</NavLink></li>;
  return <>
    <header className="hero"><div className="container py-4 py-lg-5"><p className="eyebrow mb-2">CST-391 · MILESTONE 5 · REACT</p><h1>GearTrack <span>Inventory</span></h1><p className="mb-0 hero-subtitle">A simple way to manage filmmaking equipment — powered by React, Express & MySQL.</p></div></header>
    <nav className="navbar navbar-expand-md bg-white border-bottom sticky-top" aria-label="Main navigation"><div className="container">
      <Link className="navbar-brand" to="/" onClick={() => setOpened(false)}>◉ GearTrack</Link>
      <button className="navbar-toggler" type="button" aria-expanded={opened} aria-controls="mainMenu" aria-label="Toggle navigation" onClick={() => setOpened(!opened)}><span className="navbar-toggler-icon" /></button>
      <div className={`collapse navbar-collapse ${opened ? 'show' : ''}`} id="mainMenu"><ul className="navbar-nav ms-auto gap-md-2 align-items-md-center">{nav('/','Dashboard',true)}{nav('/gear','All Equipment',true)}{nav('/gear/new','Add Equipment')}{nav('/about','About')}</ul></div>
    </div></nav>
    <main className="container py-4 py-lg-5 content-area"><Outlet /></main>
    <footer className="mt-auto py-4 border-top"><div className="container d-flex justify-content-between flex-wrap gap-2"><span>GearTrack · React Front-End · Milestone 5</span><span>API: {API_BASE}</span></div></footer>
  </>;
}
