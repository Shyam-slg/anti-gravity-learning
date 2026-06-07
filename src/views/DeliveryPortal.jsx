import React, { useState } from 'react';
import { useCafe } from '../context/CafeContext';
import { 
  Truck, 
  MapPin, 
  Phone, 
  Clock, 
  Navigation,
  Compass,
  Bike
} from 'lucide-react';

export default function DeliveryPortal() {
  const { 
    orders, 
    currentUser, 
    coffeeHouses,
    selectedOutletId,
    updateOrderStatus,
    setSelectedOutletId
  } = useCafe();

  const [selectedOrderId, setSelectedOrderId] = useState('');

  const isGlobalAdmin = currentUser?.role === 'admin' || currentUser?.role === 'super_admin';

  // Get orders matching the active canteen selection
  const deliveryOrders = orders.filter(
    (o) => o.coffeeHouseId === selectedOutletId && 
           o.deliveryType === 'delivery' && 
           (o.status === 'Ready' || o.status === 'Out for Delivery')
  );

  const activeOrder = deliveryOrders.find((o) => o.id === selectedOrderId) || deliveryOrders[0];
  const outlet = coffeeHouses.find(ch => ch.id === selectedOutletId);

  const handleAcceptDelivery = (id) => {
    updateOrderStatus(id, 'Out for Delivery');
    setSelectedOrderId(id);
  };

  const handleConfirmDelivery = (id) => {
    updateOrderStatus(id, 'Completed');
    setSelectedOrderId('');
  };

  return (
    <div className="portal-container animate-fade-in" style={{ padding: '24px' }}>
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px', flexWrap: 'wrap', gap: '16px' }}>
        <div>
          <h1 style={{ fontSize: '2.3rem', color: 'var(--text-accent)' }}>Township Messenger Portal</h1>
          <p style={{ color: 'var(--text-secondary)', marginTop: '4px' }}>
            Outlet: {outlet ? outlet.name : 'Unknown Canteen'} — Delivery Dispatch Log
          </p>
        </div>

        {/* Global Admin Selector */}
        {isGlobalAdmin && (
          <select
            value={selectedOutletId}
            onChange={(e) => {
              setSelectedOutletId(e.target.value);
              setSelectedOrderId('');
            }}
            style={{
              padding: '8px 12px',
              background: 'white',
              border: '1px solid var(--border-color)',
              borderRadius: 'var(--radius-md)',
              fontFamily: 'var(--font-body)',
              fontSize: '0.85rem',
              cursor: 'pointer'
            }}
          >
            {coffeeHouses.map(ch => (
              <option key={ch.id} value={ch.id}>{ch.name}</option>
            ))}
          </select>
        )}
      </header>

      {deliveryOrders.length === 0 ? (
        <div className="glass-panel" style={{ padding: '80px 24px', textAlign: 'center', border: '2px solid var(--border-color)' }}>
          <Bike size={48} style={{ color: 'var(--text-muted)', opacity: 0.15, marginBottom: '16px' }} />
          <h2>All Quarters Cleared!</h2>
          <p style={{ color: 'var(--text-secondary)', marginTop: '8px', fontSize: '0.95rem' }}>
            No pending deliveries for {outlet ? outlet.name : 'this outlet'}. Log in as a Customer to submit a delivery order.
          </p>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '30px' }}>
          
          {/* Left Column: Orders */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <h2 style={{ fontSize: '1.25rem', color: 'var(--text-primary)', marginBottom: '4px' }}>Pending Deliveries</h2>
            {deliveryOrders.map((order) => {
              const isSelected = activeOrder?.id === order.id;
              return (
                <div 
                  key={order.id}
                  className="glass-panel"
                  onClick={() => setSelectedOrderId(order.id)}
                  style={{
                    padding: '18px',
                    cursor: 'pointer',
                    background: isSelected ? 'var(--bg-card-hover)' : 'white',
                    borderColor: isSelected ? 'var(--primary-color)' : 'var(--border-color)',
                    borderWidth: '2px',
                    boxShadow: isSelected ? '0 4px 15px rgba(178,59,34,0.06)' : 'var(--shadow-premium)'
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                    <h3 style={{ fontSize: '1.1rem', color: 'var(--text-accent)' }}>#{order.id}</h3>
                    <span className={`status-badge ${order.status === 'Ready' ? 'status-ready' : 'status-delivery'}`} style={{ fontSize: '0.72rem' }}>
                      {order.status === 'Ready' ? 'Awaiting Cook' : 'In Transit'}
                    </span>
                  </div>

                  <p style={{ fontWeight: '600', marginBottom: '4px', fontSize: '0.9rem' }}>{order.customerName}</p>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.82rem', display: 'flex', alignItems: 'center', gap: '4px', marginBottom: '14px' }}>
                    <MapPin size={12} style={{ color: 'var(--primary-color)', flexShrink: 0 }} />
                    <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{order.address}</span>
                  </p>

                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: '0.92rem', fontWeight: 'bold' }}>₹{order.total}</span>
                    {order.status === 'Ready' ? (
                      <button 
                        className="btn-primary" 
                        onClick={(e) => {
                          e.stopPropagation();
                          handleAcceptDelivery(order.id);
                        }}
                        style={{ padding: '6px 12px', fontSize: '0.78rem' }}
                      >
                        Accept Cargo
                      </button>
                    ) : (
                      <button 
                        className="btn-primary" 
                        onClick={(e) => {
                          e.stopPropagation();
                          handleConfirmDelivery(order.id);
                        }}
                        style={{ padding: '6px 12px', fontSize: '0.78rem', background: 'var(--success-color)' }}
                      >
                        Handover
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right Column: NTPC Map */}
          {activeOrder && (
            <div className="glass-panel" style={{ padding: '24px', display: 'flex', flexDirection: 'column', border: '2px solid var(--border-color)', background: 'white' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '20px', paddingBottom: '16px', borderBottom: '1px solid var(--border-color)' }}>
                <div>
                  <h2 style={{ color: 'var(--text-accent)', fontSize: '1.4rem' }}>Township Navigator</h2>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginTop: '4px' }}>
                    Rider Assigned to Canteen Order #{activeOrder.id}
                  </p>
                </div>
                {activeOrder.status === 'Out for Delivery' ? (
                  <button 
                    className="btn-primary" 
                    onClick={() => handleConfirmDelivery(activeOrder.id)}
                    style={{ background: 'var(--success-color)' }}
                  >
                    Confirm Delivery
                  </button>
                ) : (
                  <button 
                    className="btn-primary" 
                    onClick={() => handleAcceptDelivery(activeOrder.id)}
                  >
                    <Navigation size={14} /> Pedal Out
                  </button>
                )}
              </div>

              {/* Delivery Details */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '14px', marginBottom: '20px' }}>
                <div style={{ background: 'var(--secondary-color)', padding: '10px', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)' }}>
                  <p style={{ fontSize: '0.7rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 'bold' }}>Quarter Resident</p>
                  <p style={{ fontWeight: '600', fontSize: '0.9rem', marginTop: '2px' }}>{activeOrder.customerName}</p>
                  <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '2px' }}>
                    Ext: {activeOrder.phone}
                  </p>
                </div>
                <div style={{ background: 'var(--secondary-color)', padding: '10px', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)' }}>
                  <p style={{ fontSize: '0.7rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 'bold' }}>Destination</p>
                  <p style={{ fontWeight: '600', fontSize: '0.9rem', marginTop: '2px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {activeOrder.address}
                  </p>
                </div>
                <div style={{ background: 'var(--secondary-color)', padding: '10px', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)' }}>
                  <p style={{ fontSize: '0.7rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 'bold' }}>Tray Items</p>
                  <p style={{ fontWeight: '600', fontSize: '0.9rem', marginTop: '2px', color: 'var(--text-accent)' }}>₹{activeOrder.total}</p>
                  <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '2px' }}>
                    {activeOrder.items.reduce((sum, i) => sum + i.quantity, 0)} items
                  </p>
                </div>
              </div>

              {/* Animated BHEL/NTPC map */}
              <div style={{ 
                flexGrow: 1, 
                height: '350px', 
                background: '#133024', // Board Green background
                border: '3px solid #8c5e3c', // Teakwood frame
                borderRadius: 'var(--radius-lg)',
                overflow: 'hidden',
                position: 'relative',
                boxShadow: 'inset 0 0 30px rgba(0,0,0,0.8)'
              }}>
                <div style={{
                  position: 'absolute',
                  top: '12px',
                  left: '12px',
                  background: 'rgba(19,48,36,0.9)',
                  border: '1px solid rgba(212,175,55,0.3)',
                  padding: '6px 12px',
                  borderRadius: 'var(--radius-sm)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  fontSize: '0.78rem',
                  color: '#fdfaf5',
                  zIndex: 2
                }}>
                  <Compass size={12} className={activeOrder.status === 'Out for Delivery' ? 'animate-spin' : ''} style={{ animationDuration: '6s', color: 'var(--accent-color)' }} />
                  <span>NTPC LOGISTICS MAP: {activeOrder.status === 'Out for Delivery' ? 'In Transit (Cycling)' : 'Stationed at Canteen'}</span>
                </div>

                <svg viewBox="0 0 500 350" style={{ width: '100%', height: '100%', pointerEvents: 'none' }}>
                  {/* Street grid paths */}
                  <line x1="20" y1="50" x2="480" y2="50" stroke="rgba(255, 255, 255, 0.08)" strokeWidth="8" />
                  <line x1="20" y1="130" x2="480" y2="130" stroke="rgba(255, 255, 255, 0.08)" strokeWidth="8" />
                  <line x1="20" y1="210" x2="480" y2="210" stroke="rgba(255, 255, 255, 0.08)" strokeWidth="8" />
                  <line x1="20" y1="290" x2="480" y2="290" stroke="rgba(255, 255, 255, 0.08)" strokeWidth="8" />

                  <line x1="70" y1="20" x2="70" y2="330" stroke="rgba(255, 255, 255, 0.08)" strokeWidth="8" />
                  <line x1="190" y1="20" x2="190" y2="330" stroke="rgba(255, 255, 255, 0.08)" strokeWidth="8" />
                  <line x1="310" y1="20" x2="310" y2="330" stroke="rgba(255, 255, 255, 0.08)" strokeWidth="8" />
                  <line x1="430" y1="20" x2="430" y2="330" stroke="rgba(255, 255, 255, 0.08)" strokeWidth="8" />

                  {/* Cooling tower label */}
                  <ellipse cx="370" cy="250" rx="22" ry="12" fill="#1b2521" stroke="rgba(255,255,255,0.15)" strokeWidth="2" />
                  <text x="370" y="254" textAnchor="middle" fontSize="8" fill="#dbd0c5" fontWeight="bold">NTPC PLANT</text>

                  {/* GM Canteen Start */}
                  <circle cx="70" cy="210" r="14" fill="#b23b22" stroke="var(--accent-color)" strokeWidth="2.5" />
                  <text x="70" y="214" textAnchor="middle" fontSize="10" fill="white" fontWeight="bold">☕</text>
                  <text x="70" y="238" textAnchor="middle" fontSize="9" fill="#dbd0c5" fontWeight="bold">Sector Canteen</text>

                  {/* Employee Quarter End */}
                  <circle cx="430" cy="130" r="14" fill="#1e4a38" stroke="var(--accent-color)" strokeWidth="2.5" />
                  <text x="430" y="134" textAnchor="middle" fontSize="10" fill="white" fontWeight="bold">🏠</text>
                  <text x="430" y="158" textAnchor="middle" fontSize="9" fill="#dbd0c5" fontWeight="bold">Quarters</text>

                  {/* Bicycle path routing */}
                  <path 
                    id="bicycle-path"
                    d="M 70 210 L 190 210 L 190 130 L 430 130" 
                    fill="none" 
                    stroke="var(--accent-color)" 
                    strokeWidth="3.5" 
                    strokeDasharray="6 5"
                    opacity="0.85"
                  />

                  {/* Bicycle motion animator */}
                  {activeOrder.status === 'Out for Delivery' && (
                    <g>
                      <circle r="7" fill="var(--accent-color)" stroke="#133024" strokeWidth="2">
                        <animateMotion 
                          dur="9s" 
                          repeatCount="indefinite" 
                          path="M 70 210 L 190 210 L 190 130 L 430 130" 
                        />
                      </circle>
                      <text fontSize="13">
                        <animateMotion 
                          dur="9s" 
                          repeatCount="indefinite" 
                          path="M 70 210 L 190 210 L 190 130 L 430 130" 
                        />
                        <tspan dx="-6" dy="4">🚲</tspan>
                      </text>
                    </g>
                  )}
                </svg>
              </div>
            </div>
          )}

        </div>
      )}
    </div>
  );
}
