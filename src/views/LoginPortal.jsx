import React, { useState } from 'react';
import { useCafe } from '../context/CafeContext';
import { Coffee, User, ArrowRight, ShieldAlert } from 'lucide-react';

export default function LoginPortal() {
  const { users, loginUser, loginHistory } = useCafe();
  const [customUsername, setCustomUsername] = useState('');
  const [error, setError] = useState('');

  const sortedUsers = [...users].sort((a, b) => {
    const indexA = loginHistory ? loginHistory.indexOf(a.username) : -1;
    const indexB = loginHistory ? loginHistory.indexOf(b.username) : -1;
    if (indexA !== -1 && indexB !== -1) return indexA - indexB;
    if (indexA !== -1) return -1;
    if (indexB !== -1) return 1;
    return users.indexOf(a) - users.indexOf(b);
  });

  const numToDisplay = Math.max(6, loginHistory ? loginHistory.length : 0);
  const displayUsers = sortedUsers.slice(0, numToDisplay);

  const handleQuickLogin = (username) => {
    loginUser(username);
  };

  const handleCustomSubmit = (e) => {
    e.preventDefault();
    if (!customUsername.trim()) {
      setError('Please enter a username.');
      return;
    }
    const success = loginUser(customUsername.trim().toLowerCase());
    if (!success) {
      setError('Username not found. Try one of the quick profiles.');
    } else {
      setError('');
    }
  };

  // Helper icons for mock roles
  const getRoleIcon = (role) => {
    switch (role) {
      case 'super_admin': return '👑';
      case 'location_admin': return '🛡️';
      case 'manager': return '👨‍💼';
      case 'employee': return '🇮🇳';
      case 'delivery': return '🚲';
      default: return '👤';
    }
  };

  const getRoleBadgeColor = (role) => {
    switch (role) {
      case 'super_admin': return 'var(--primary-color)';
      case 'location_admin': return 'var(--success-color)';
      case 'manager': return '#c47d5e';
      case 'employee': return '#af8f20';
      case 'delivery': return '#126ec8';
      default: return 'var(--text-muted)';
    }
  };

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '20px',
      background: 'radial-gradient(circle at 50% 50%, #1e3026 0%, #0c120e 100%)',
      position: 'relative'
    }}>
      {/* Decorative Blur Spheres */}
      <div style={{
        position: 'absolute',
        width: '300px',
        height: '300px',
        background: 'rgba(178, 59, 34, 0.04)',
        borderRadius: '50%',
        filter: 'blur(80px)',
        top: '10%',
        left: '20%'
      }} />
      <div style={{
        position: 'absolute',
        width: '350px',
        height: '350px',
        background: 'rgba(30, 74, 56, 0.05)',
        borderRadius: '50%',
        filter: 'blur(100px)',
        bottom: '10%',
        right: '20%'
      }} />

      <div className="glass-panel animate-scale-up" style={{
        width: '100%',
        maxWidth: '680px',
        padding: '36px',
        boxSizing: 'border-box',
        border: '3px double var(--border-color)',
        boxShadow: 'var(--shadow-premium), 0 0 40px rgba(30, 74, 56, 0.08)'
      }}>
        {/* Brand Header */}
        <div style={{ textAlign: 'center', marginBottom: '28px' }}>
          <div style={{
            background: 'linear-gradient(135deg, var(--primary-color) 0%, #8c2a16 100%)',
            width: '56px',
            height: '56px',
            borderRadius: '12px',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 4px 15px rgba(178,59,34,0.3)',
            color: 'white',
            marginBottom: '12px'
          }}>
            <Coffee size={28} />
          </div>
          <h1 style={{ fontSize: '2rem', color: 'var(--text-accent)', marginBottom: '6px' }}>Co-operative Indian Coffee House</h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', fontWeight: '500' }}>
            NTPC Township Sector Canteen Network Gateway
          </p>
        </div>

        {/* Quick Profiles Selector */}
        <div style={{ marginBottom: '24px' }}>
          <h3 style={{ fontSize: '0.85rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '12px', paddingBottom: '6px', borderBottom: '1px solid var(--border-color)' }}>
            NTPC Authorized Canteen Login
          </h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '10px' }}>
            {displayUsers.map((user) => (
              <button
                key={user.username}
                type="button"
                onClick={() => handleQuickLogin(user.username)}
                className="btn-secondary"
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'flex-start',
                  padding: '12px 14px',
                  borderRadius: 'var(--radius-md)',
                  background: 'rgba(0,0,0,0.01)',
                  borderColor: 'rgba(140, 94, 60, 0.15)',
                  textAlign: 'left'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%', alignItems: 'center', marginBottom: '6px' }}>
                  <span style={{ fontSize: '1.1rem' }}>{getRoleIcon(user.role)}</span>
                  <span style={{ 
                    fontSize: '0.62rem', 
                    padding: '1px 6px', 
                    borderRadius: '4px', 
                    background: getRoleBadgeColor(user.role), 
                    color: 'white',
                    textTransform: 'uppercase',
                    fontWeight: 'bold'
                  }}>
                    {user.role.replace('_', ' ')}
                  </span>
                </div>
                <h4 style={{ fontSize: '0.88rem', color: 'var(--text-primary)', fontWeight: '700' }}>{user.name.split(' (')[0]}</h4>
                <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                  @{user.username}
                </span>
              </button>
            ))}
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', margin: '20px 0', color: 'var(--text-muted)', fontSize: '0.75rem', textTransform: 'uppercase' }}>
          <div style={{ height: '1px', background: 'var(--border-color)', flexGrow: 1 }} />
          <span>or sign-in custom credentials</span>
          <div style={{ height: '1px', background: 'var(--border-color)', flexGrow: 1 }} />
        </div>

        {/* Custom Login Form */}
        <form onSubmit={handleCustomSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <div style={{ position: 'relative' }}>
            <User size={16} style={{ position: 'absolute', left: '14px', top: '12px', color: 'var(--text-muted)' }} />
            <input
              type="text"
              placeholder="Username (e.g. employee_aria)"
              value={customUsername}
              onChange={(e) => setCustomUsername(e.target.value)}
              style={{
                width: '100%',
                padding: '10px 12px 10px 38px',
                background: 'white',
                border: '1px solid var(--border-color)',
                borderRadius: 'var(--radius-md)',
                color: 'var(--text-primary)',
                fontFamily: 'var(--font-body)',
                fontSize: '0.88rem'
              }}
            />
          </div>

          {error && (
            <p style={{ color: 'var(--danger-color)', fontSize: '0.8rem', display: 'flex', alignItems: 'center', gap: '4px' }}>
              <ShieldAlert size={12} /> {error}
            </p>
          )}

          <button type="submit" className="btn-primary" style={{ padding: '12px', width: '100%', gap: '6px' }}>
            <span>Sign In</span>
            <ArrowRight size={14} />
          </button>
        </form>
      </div>
    </div>
  );
}
