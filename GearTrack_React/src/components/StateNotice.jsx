import React from 'react';
export default function StateNotice({ loading, error, message='Loading live inventory from MySQL…' }) {
  if (loading) return <div className="alert alert-info" role="status">{message}</div>;
  if (error) return <div className="alert alert-danger" role="alert">{error}</div>;
  return null;
}
