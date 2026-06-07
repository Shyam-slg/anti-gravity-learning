import React, { useState } from 'react';
import { useCafe } from '../context/CafeContext';
import { Plus, UserPlus, MapPin, Shield, Users } from 'lucide-react';

export default function SuperAdminPanel() {
  const { locations, users, createLocation, createLocationAdmin } = useCafe();
  const [newLocationName, setNewLocationName] = useState('');
  
  // Admin Form States
  const [adminName, setAdminName] = useState('');
  const [adminUsername, setAdminUsername] = useState('');
  const [adminLocationId, setAdminLocationId] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const handleAddLocation = (e) => {
    e.preventDefault();
    if (!newLocationName.trim()) return;
    createLocation(newLocationName.trim());
    setNewLocationName('');
  };

  const handleCreateAdmin = (e) => {
    e.preventDefault();
    if (!adminName.trim() || !adminUsername.trim() || !adminLocationId) {
      setErrorMsg('Please fill out all fields.');
      return;
    }

    const usernameLower = adminUsername.trim().toLowerCase();

    // Check if user already exists
    const exists = users.some(u => u.username === usernameLower);
    if (exists) {
      setErrorMsg('Username already registered.');
      return;
    }

    createLocationAdmin(adminName.trim(), usernameLower, adminLocationId);
    setAdminName('');
    setAdminUsername('');
    setSuccessMsg(`Location Admin '${adminName}' created successfully!`);
    setErrorMsg('');
    setTimeout(() => setSuccessMsg(''), 4000);
  };

  // Get location admins list
  const locationAdmins = users.filter(u => u.role === 'location_admin');

  return (
    <div className="portal-container animate-fade-in" style={{ padding: '24px' }}>
      <header style={{ marginBottom: '32px' }}>
        <h1 style={{ fontSize: '2.5rem', color: 'var(--text-accent)' }}>Director General Operations</h1>
        <p style={{ color: 'var(--text-secondary)', marginTop: '4px' }}>Super Administrative Panel — NTPC Canteen Network Control</p>
      </header>

      <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '30px' }}>
        
        {/* Left Side: Location Admin registry */}
        <div className="glass-panel" style={{ padding: '24px' }}>
          <h2 style={{ fontSize: '1.4rem', color: 'var(--text-accent)', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <UserPlus size={22} />
            <span>Create Location Administrator</span>
          </h2>

          <form onSubmit={handleCreateAdmin} style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginBottom: '24px' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
              <div>
                <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '6px' }}>Admin Full Name</label>
                <input
                  type="text"
                  placeholder="e.g. Mr. S. P. Gupta"
                  value={adminName}
                  onChange={(e) => setAdminName(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '10px 12px',
                    background: 'white',
                    border: '1px solid var(--border-color)',
                    borderRadius: 'var(--radius-md)',
                    fontFamily: 'var(--font-body)'
                  }}
                />
              </div>
              <div>
                <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '6px' }}>Login Username</label>
                <input
                  type="text"
                  placeholder="e.g. gupta_ntpc"
                  value={adminUsername}
                  onChange={(e) => setAdminUsername(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '10px 12px',
                    background: 'white',
                    border: '1px solid var(--border-color)',
                    borderRadius: 'var(--radius-md)',
                    fontFamily: 'var(--font-body)'
                  }}
                />
              </div>
            </div>

            <div>
              <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '6px' }}>Assigned NTPC Plant Location</label>
              <select
                value={adminLocationId}
                onChange={(e) => setAdminLocationId(e.target.value)}
                style={{
                  width: '100%',
                  padding: '10px 12px',
                  background: 'white',
                  border: '1px solid var(--border-color)',
                  borderRadius: 'var(--radius-md)',
                  fontFamily: 'var(--font-body)',
                  cursor: 'pointer'
                }}
              >
                <option value="">-- Select Plant Location --</option>
                {locations.map(loc => (
                  <option key={loc.id} value={loc.id}>{loc.name}</option>
                ))}
              </select>
            </div>

            {errorMsg && <p style={{ color: 'var(--danger-color)', fontSize: '0.85rem' }}>{errorMsg}</p>}
            {successMsg && <p style={{ color: 'var(--success-color)', fontSize: '0.85rem', fontWeight: '500' }}>{successMsg}</p>}

            <button type="submit" className="btn-primary" style={{ alignSelf: 'flex-start' }}>
              Create Administrator
            </button>
          </form>

          {/* Active Admins list */}
          <div style={{ marginTop: '30px' }}>
            <h3 style={{ fontSize: '1.1rem', color: 'white', background: 'var(--success-color)', padding: '10px 16px', borderRadius: 'var(--radius-md)', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Shield size={16} />
              <span>Registered Location Directors</span>
            </h3>
            {locationAdmins.length === 0 ? (
              <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', textAlign: 'center', padding: '20px' }}>No location administrators registered yet.</p>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {locationAdmins.map(admin => {
                  const loc = locations.find(l => l.id === admin.locationId);
                  return (
                    <div key={admin.username} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 16px', background: 'var(--secondary-color)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-md)' }}>
                      <div>
                        <div style={{ fontWeight: '600' }}>{admin.name}</div>
                        <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>Username: @{admin.username}</div>
                      </div>
                      <span style={{ fontSize: '0.8rem', background: 'white', padding: '4px 10px', borderRadius: '4px', border: '1px solid var(--border-color)', fontWeight: '500' }}>
                        {loc ? loc.name : 'Unknown Location'}
                      </span>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* Right Side: Manage Locations */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
          
          {/* Add Location Card */}
          <div className="glass-panel" style={{ padding: '24px' }}>
            <h2 style={{ fontSize: '1.3rem', color: 'var(--text-accent)', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <MapPin size={20} />
              <span>Register NTPC Plant Site</span>
            </h2>

            <form onSubmit={handleAddLocation} style={{ display: 'flex', gap: '10px' }}>
              <input
                type="text"
                placeholder="e.g. NTPC Ramagundam"
                value={newLocationName}
                onChange={(e) => setNewLocationName(e.target.value)}
                style={{
                  flexGrow: 1,
                  padding: '10px 12px',
                  background: 'white',
                  border: '1px solid var(--border-color)',
                  borderRadius: 'var(--radius-md)',
                  fontFamily: 'var(--font-body)'
                }}
              />
              <button type="submit" className="btn-primary" style={{ padding: '10px 16px' }}>
                <Plus size={16} /> Add
              </button>
            </form>
          </div>

          {/* Active Locations list */}
          <div className="glass-panel" style={{ padding: '24px', flexGrow: 1 }}>
            <h2 style={{ fontSize: '1.3rem', color: 'var(--text-primary)', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px', paddingBottom: '10px', borderBottom: '1px solid var(--border-color)' }}>
              <Users size={20} />
              <span>NTPC Power Plants</span>
            </h2>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {locations.map(loc => {
                const adminCount = users.filter(u => u.role === 'location_admin' && u.locationId === loc.id).length;
                const chCount = users.filter(u => u.role === 'manager' && u.locationId === loc.id).length; // or filter coffee houses
                return (
                  <div key={loc.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px', background: 'rgba(0,0,0,0.02)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-md)' }}>
                    <div style={{ fontWeight: '500' }}>{loc.name}</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      {adminCount} Admin{adminCount !== 1 ? 's' : ''}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
