import React, { useState } from 'react';
import { useCafe } from '../context/CafeContext';
import { Plus, Coffee, Key, UserCheck, Users, ShieldAlert } from 'lucide-react';

export default function LocationAdminPanel() {
  const { 
    currentUser, 
    locations, 
    coffeeHouses, 
    users, 
    createCoffeeHouse, 
    updateEmployeeAccess,
    createCanteenManager,
    assignManagerToCoffeeHouse
  } = useCafe();

  const [newOutletName, setNewOutletName] = useState('');
  
  // Manager Creation Form States
  const [managerName, setManagerName] = useState('');
  const [managerUsername, setManagerUsername] = useState('');
  const [targetCHId, setTargetCHId] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  // Get location specific data
  const myLocation = locations.find(l => l.id === currentUser?.locationId);
  const myOutlets = coffeeHouses.filter(ch => ch.locationId === currentUser?.locationId);
  const employees = users.filter(u => u.role === 'employee');
  const managers = users.filter(u => u.role === 'manager' && u.locationId === currentUser?.locationId);

  const handleAddOutlet = (e) => {
    e.preventDefault();
    if (!newOutletName.trim() || !currentUser?.locationId) return;
    createCoffeeHouse(newOutletName.trim(), currentUser.locationId);
    setNewOutletName('');
  };

  const handleCreateManager = (e) => {
    e.preventDefault();
    if (!managerName.trim() || !managerUsername.trim() || !targetCHId) {
      setErrorMsg('Please fill out all fields.');
      return;
    }

    const usernameLower = managerUsername.trim().toLowerCase();
    const exists = users.some(u => u.username === usernameLower);
    if (exists) {
      setErrorMsg('Username already taken.');
      return;
    }

    createCanteenManager(managerName.trim(), usernameLower, targetCHId, currentUser.locationId);
    setManagerName('');
    setManagerUsername('');
    setTargetCHId('');
    setErrorMsg('');
    setSuccessMsg(`Manager '${managerName}' registered and assigned successfully!`);
    setTimeout(() => setSuccessMsg(''), 4000);
  };

  const handleAccessToggle = (employeeUsername, outletId, isChecked) => {
    const emp = employees.find(u => u.username === employeeUsername);
    if (!emp) return;

    let updatedIds = [...(emp.authorizedCoffeeHouseIds || [])];
    if (isChecked) {
      if (!updatedIds.includes(outletId)) {
        updatedIds.push(outletId);
      }
    } else {
      updatedIds = updatedIds.filter(id => id !== outletId);
    }

    updateEmployeeAccess(employeeUsername, updatedIds);
  };

  return (
    <div className="portal-container animate-fade-in" style={{ padding: '24px' }}>
      <header style={{ marginBottom: '32px' }}>
        <h1 style={{ fontSize: '2.5rem', color: 'var(--text-accent)' }}>
          {myLocation ? myLocation.name : 'Regional Operations'}
        </h1>
        <p style={{ color: 'var(--text-secondary)', marginTop: '4px' }}>
          Location Administrator Hub — Canteen Infrastructure & Employee Access Lists
        </p>
      </header>

      <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1.5fr', gap: '30px' }}>
        
        {/* Left Column: Manage Outlets & Canteen Managers */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          
          {/* Establish Coffee House */}
          <div className="glass-panel" style={{ padding: '20px', border: '2px solid var(--border-color)' }}>
            <h2 style={{ fontSize: '1.25rem', color: 'var(--text-accent)', marginBottom: '14px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Coffee size={18} />
              <span>Establish Coffee House</span>
            </h2>

            <form onSubmit={handleAddOutlet} style={{ display: 'flex', gap: '10px' }}>
              <input
                type="text"
                placeholder="e.g. Plant VIP Lounge"
                value={newOutletName}
                onChange={(e) => setNewOutletName(e.target.value)}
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
                <Plus size={14} /> Create
              </button>
            </form>
          </div>

          {/* Hire Manager Form */}
          <div className="glass-panel" style={{ padding: '20px', border: '2px solid var(--border-color)' }}>
            <h2 style={{ fontSize: '1.25rem', color: 'var(--text-accent)', marginBottom: '14px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Users size={18} />
              <span>Hire Canteen Manager</span>
            </h2>

            <form onSubmit={handleCreateManager} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                <input
                  type="text"
                  placeholder="Manager Name"
                  value={managerName}
                  onChange={(e) => setManagerName(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '8px 10px',
                    background: 'white',
                    border: '1px solid var(--border-color)',
                    borderRadius: 'var(--radius-md)',
                    fontFamily: 'var(--font-body)',
                    fontSize: '0.85rem'
                  }}
                />
                <input
                  type="text"
                  placeholder="Login Username"
                  value={managerUsername}
                  onChange={(e) => setManagerUsername(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '8px 10px',
                    background: 'white',
                    border: '1px solid var(--border-color)',
                    borderRadius: 'var(--radius-md)',
                    fontFamily: 'var(--font-body)',
                    fontSize: '0.85rem'
                  }}
                />
              </div>

              <div>
                <select
                  value={targetCHId}
                  onChange={(e) => setTargetCHId(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '8px 10px',
                    background: 'white',
                    border: '1px solid var(--border-color)',
                    borderRadius: 'var(--radius-md)',
                    fontFamily: 'var(--font-body)',
                    fontSize: '0.85rem',
                    cursor: 'pointer'
                  }}
                >
                  <option value="">-- Assign to Coffee House --</option>
                  {myOutlets.map(ch => (
                    <option key={ch.id} value={ch.id}>{ch.name}</option>
                  ))}
                </select>
              </div>

              {errorMsg && <p style={{ color: 'var(--danger-color)', fontSize: '0.8rem' }}>{errorMsg}</p>}
              {successMsg && <p style={{ color: 'var(--success-color)', fontSize: '0.8rem', fontWeight: '500' }}>{successMsg}</p>}

              <button type="submit" className="btn-primary" style={{ padding: '8px 14px', alignSelf: 'flex-start', fontSize: '0.8rem' }}>
                Link Manager
              </button>
            </form>
          </div>

          {/* Outlets List with Assignment selects */}
          <div className="glass-panel" style={{ padding: '20px', border: '2px solid var(--border-color)' }}>
            <h2 style={{ fontSize: '1.25rem', color: 'var(--text-primary)', marginBottom: '14px', paddingBottom: '8px', borderBottom: '1px solid var(--border-color)' }}>
              Active Canteen Locations
            </h2>
            {myOutlets.length === 0 ? (
              <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', textAlign: 'center', padding: '10px' }}>No outlets established.</p>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {myOutlets.map(outlet => {
                  const currentManager = users.find(u => u.role === 'manager' && u.coffeeHouseId === outlet.id);
                  return (
                    <div key={outlet.id} style={{ padding: '10px 12px', background: 'var(--secondary-color)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-md)' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                        <span style={{ fontWeight: '700', color: 'var(--primary-color)' }}>{outlet.name}</span>
                        <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>ID: {outlet.id}</span>
                      </div>
                      
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px', borderTop: '1px dashed rgba(0,0,0,0.05)', paddingTop: '6px' }}>
                        <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', fontWeight: '500' }}>Assign Manager:</span>
                        <select
                          value={currentManager ? currentManager.username : ''}
                          onChange={(e) => assignManagerToCoffeeHouse(e.target.value, outlet.id)}
                          style={{
                            padding: '4px 8px',
                            background: 'white',
                            border: '1px solid var(--border-color)',
                            borderRadius: '4px',
                            fontFamily: 'var(--font-body)',
                            fontSize: '0.75rem',
                            cursor: 'pointer',
                            maxWidth: '160px'
                          }}
                        >
                          <option value="">-- Unassigned --</option>
                          {managers.map(m => (
                            <option key={m.username} value={m.username}>{m.name.split(' (')[0]}</option>
                          ))}
                        </select>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Manage Employee Access Matrix */}
        <div className="glass-panel" style={{ padding: '24px', border: '2px solid var(--border-color)' }}>
          <h2 style={{ fontSize: '1.4rem', color: 'var(--text-accent)', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px', paddingBottom: '10px', borderBottom: '1px solid var(--border-color)' }}>
            <UserCheck size={22} />
            <span>Employee Access Permissions Registry</span>
          </h2>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '20px' }}>
            Check the corresponding boxes to grant township employees authorization to browse and order from specific canteens.
          </p>

          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.9rem' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid var(--border-color)', color: 'var(--text-muted)' }}>
                  <th style={{ padding: '12px' }}>Employee</th>
                  {myOutlets.map(outlet => (
                    <th key={outlet.id} style={{ padding: '12px', textAlign: 'center', fontSize: '0.8rem' }}>
                      {outlet.name.split(' ')[0]}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {employees.length === 0 ? (
                  <tr>
                    <td colSpan={myOutlets.length + 1} style={{ textAlign: 'center', padding: '24px', color: 'var(--text-muted)' }}>
                      No employees registered in the system.
                    </td>
                  </tr>
                ) : (
                  employees.map(emp => (
                    <tr key={emp.username} style={{ borderBottom: '1px solid rgba(0,0,0,0.03)' }}>
                      <td style={{ padding: '14px 12px' }}>
                        <div style={{ fontWeight: '700', fontSize: '0.88rem' }}>{emp.name.split(' (')[0]}</div>
                        <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>@{emp.username}</div>
                      </td>
                      
                      {myOutlets.map(outlet => {
                        const hasAccess = emp.authorizedCoffeeHouseIds?.includes(outlet.id);
                        return (
                          <td key={outlet.id} style={{ padding: '12px', textAlign: 'center' }}>
                            <input
                              type="checkbox"
                              checked={!!hasAccess}
                              onChange={(e) => handleAccessToggle(emp.username, outlet.id, e.target.checked)}
                              style={{
                                width: '16px',
                                height: '16px',
                                cursor: 'pointer',
                                accentColor: 'var(--primary-color)'
                              }}
                            />
                          </td>
                        );
                      })}
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </div>
  );
}
