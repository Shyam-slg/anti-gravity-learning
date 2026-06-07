import React from 'react';
import { useCafe } from './context/CafeContext';
import CustomerPortal from './views/CustomerPortal';
import KitchenPortal from './views/KitchenPortal';
import DeliveryPortal from './views/DeliveryPortal';
import AdminPortal from './views/AdminPortal';
import SuperAdminPanel from './views/SuperAdminPanel';
import LocationAdminPanel from './views/LocationAdminPanel';
import LoginPortal from './views/LoginPortal';
import { 
  Coffee, 
  ChefHat, 
  Truck, 
  BarChart3, 
  LayoutGrid, 
  User,
  LogOut,
  Shield,
  Key
} from 'lucide-react';
import './App.css';

export default function App() {
  const { 
    activeView, 
    setActiveView, 
    splitScreen, 
    setSplitScreen,
    currentUser,
    logoutUser
  } = useCafe();

  const navigationItems = [
    { id: 'super_admin', name: 'Super Admin', icon: <Shield size={18} />, component: <SuperAdminPanel />, allowedRoles: ['super_admin'] },
    { id: 'location_admin', name: 'Location Admin', icon: <Key size={18} />, component: <LocationAdminPanel />, allowedRoles: ['location_admin'] },
    { id: 'customer', name: 'Customer Canteen', icon: <User size={18} />, component: <CustomerPortal />, allowedRoles: ['employee', 'admin'] },
    { id: 'kitchen', name: 'Kitchen / KDS', icon: <ChefHat size={18} />, component: <KitchenPortal />, allowedRoles: ['manager', 'admin'] },
    { id: 'delivery', name: 'Township Dispatch', icon: <Truck size={18} />, component: <DeliveryPortal />, allowedRoles: ['delivery', 'admin'] },
    { id: 'admin', name: 'Canteen Analytics', icon: <BarChart3 size={18} />, component: <AdminPortal />, allowedRoles: ['admin'] }
  ];

  // 1. Auth Gate: Redirect to LoginPortal if not logged in
  if (!currentUser) {
    return <LoginPortal />;
  }

  // Filter navigation tabs based on user's authorized role
  const visibleItems = navigationItems.filter(item => 
    item.allowedRoles.includes(currentUser.role)
  );

  // Helper profile role descriptors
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
    <div style={{ display: 'flex', minHeight: '100vh', background: 'var(--bg-app)' }}>
      {/* Sidebar Navigation */}
      <aside className="glass-panel" style={{
        width: '280px',
        background: 'var(--bg-sidebar)',
        borderRight: '2px solid var(--border-color)',
        borderRadius: '0',
        padding: '24px 16px',
        display: 'flex',
        flexDirection: 'column',
        gap: '20px',
        position: 'sticky',
        top: 0,
        height: '100vh',
        zIndex: 50
      }}>
        {/* Brand Logo */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '0 8px' }}>
          <div style={{
            background: 'linear-gradient(135deg, var(--primary-color) 0%, #8c2a16 100%)',
            width: '36px',
            height: '36px',
            borderRadius: '8px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 4px 10px rgba(178,59,34,0.3)',
            color: 'white'
          }}>
            <Coffee size={20} />
          </div>
          <div>
            <h2 style={{ fontSize: '1.08rem', fontFamily: 'var(--font-header)', letterSpacing: '0.05em', color: 'var(--accent-color)' }}>
              NTPC CANTEEN
            </h2>
            <span style={{ fontSize: '0.65rem', color: '#dbd0c5', letterSpacing: '0.05em', textTransform: 'uppercase', fontWeight: 'bold' }}>
              Co-operative System
            </span>
          </div>
        </div>

        {/* Separator */}
        <div style={{ height: '1px', background: 'rgba(212,175,55,0.08)' }} />

        {/* Logged In User Profile panel */}
        <div style={{
          background: 'rgba(255,255,255,0.03)',
          border: '1px solid rgba(255,255,255,0.06)',
          borderRadius: 'var(--radius-md)',
          padding: '14px',
          display: 'flex',
          flexDirection: 'column',
          gap: '12px'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={{
              width: '36px',
              height: '36px',
              borderRadius: '50%',
              background: getRoleBadgeColor(currentUser.role),
              color: 'white',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: 'bold',
              fontSize: '0.92rem'
            }}>
              {currentUser.name.split(' ').map(n => n[0]).join('')}
            </div>
            <div style={{ overflow: 'hidden' }}>
              <h4 style={{ fontSize: '0.9rem', color: 'white', fontWeight: '700', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                {currentUser.name.split(' (')[0]}
              </h4>
              <span style={{ 
                fontSize: '0.68rem', 
                color: getRoleBadgeColor(currentUser.role),
                textTransform: 'uppercase',
                fontWeight: 'bold',
                letterSpacing: '0.05em',
                display: 'inline-block',
                marginTop: '1px'
              }}>
                {currentUser.role.replace('_', ' ')}
              </span>
            </div>
          </div>
          <button
            onClick={logoutUser}
            className="btn-secondary"
            style={{
              padding: '6px 12px',
              fontSize: '0.78rem',
              justifyContent: 'center',
              width: '100%',
              gap: '6px',
              background: 'rgba(255,255,255,0.05)',
              color: 'white',
              border: '1px solid rgba(255,255,255,0.1)'
            }}
          >
            <LogOut size={12} />
            <span>Sign Out</span>
          </button>
        </div>

        {/* Separator */}
        <div style={{ height: '1px', background: 'rgba(212,175,55,0.08)' }} />

        {/* Roles Navigation Links */}
        <nav style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
          <span style={{ fontSize: '0.7rem', color: '#dbd0c5', textTransform: 'uppercase', letterSpacing: '0.05em', padding: '0 8px', marginBottom: '2px', fontWeight: 'bold' }}>
            Authorized Channels
          </span>
          {visibleItems.map((item) => {
            const isSelected = activeView === item.id && !splitScreen;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setSplitScreen(false);
                  setActiveView(item.id);
                }}
                className={isSelected ? 'btn-primary' : 'btn-secondary'}
                style={{
                  justifyContent: 'flex-start',
                  padding: '10px 14px',
                  borderRadius: 'var(--radius-md)',
                  width: '100%',
                  borderColor: isSelected ? 'transparent' : 'rgba(255,255,255,0.02)',
                  background: isSelected ? undefined : 'transparent',
                  color: isSelected ? undefined : '#dbd0c5'
                }}
              >
                {item.icon}
                <span style={{ marginLeft: '10px', fontSize: '0.88rem' }}>{item.name}</span>
              </button>
            );
          })}
        </nav>

        {/* Separator */}
        <div style={{ height: '1px', background: 'rgba(212,175,55,0.08)' }} />

        {/* Developer Sandbox Options */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
          <span style={{ fontSize: '0.7rem', color: '#dbd0c5', textTransform: 'uppercase', letterSpacing: '0.05em', padding: '0 8px', marginBottom: '2px', fontWeight: 'bold' }}>
            DEVELOPMENT SUITE
          </span>
          <button
            onClick={() => setSplitScreen(!splitScreen)}
            className={splitScreen ? 'btn-primary' : 'btn-secondary'}
            style={{
              justifyContent: 'flex-start',
              padding: '10px 14px',
              borderRadius: 'var(--radius-md)',
              width: '100%',
              borderColor: splitScreen ? 'transparent' : 'rgba(255,255,255,0.02)',
              background: splitScreen ? undefined : 'transparent',
              color: splitScreen ? undefined : '#dbd0c5'
            }}
          >
            <LayoutGrid size={18} />
            <span style={{ marginLeft: '10px', fontSize: '0.88rem' }}>Split-Screen (All 6)</span>
          </button>
        </div>

        {/* Footer info */}
        <div style={{ marginTop: 'auto', padding: '0 8px', fontSize: '0.72rem', color: '#dbd0c5' }}>
          <p style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
            <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--accent-color)', display: 'inline-block' }} />
            Active NTPC Session
          </p>
        </div>
      </aside>

      {/* Main Content Pane */}
      <main style={{
        flexGrow: 1,
        height: '100vh',
        overflowY: 'auto',
        background: 'var(--bg-app)',
        position: 'relative'
      }}>
        {splitScreen ? (
          /* 6-Quadrant Split Testing Grid */
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gridTemplateRows: 'repeat(2, 1fr)',
            height: '100vh',
            padding: '16px',
            gap: '16px',
            boxSizing: 'border-box'
          }}>
            {navigationItems.map(item => (
              <div 
                key={item.id} 
                className="glass-panel" 
                style={{ 
                  overflowY: 'auto', 
                  borderRadius: 'var(--radius-md)',
                  height: '100%',
                  border: '2px solid var(--border-color)'
                }}
              >
                {item.component}
              </div>
            ))}
          </div>
        ) : (
          /* Normal Single Role View */
          <div style={{ minHeight: '100%' }}>
            {activeView === 'super_admin' && <SuperAdminPanel />}
            {activeView === 'location_admin' && <LocationAdminPanel />}
            {activeView === 'customer' && <CustomerPortal />}
            {activeView === 'kitchen' && <KitchenPortal />}
            {activeView === 'delivery' && <DeliveryPortal />}
            {activeView === 'admin' && <AdminPortal />}
          </div>
        )}
      </main>
    </div>
  );
}
