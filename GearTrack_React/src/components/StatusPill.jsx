import React from 'react';
export default function StatusPill({available}) {return <span className={`status-pill ${available ? 'status-yes':'status-no'}`}>{available ? 'Available' : 'In use'}</span>}
