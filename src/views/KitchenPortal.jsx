import React, { useState, useEffect } from 'react';
import { useCafe } from '../context/CafeContext';
import { 
  Coffee, 
  Clock, 
  Check, 
  Play, 
  CheckCircle2, 
  Database,
  Plus,
  Bike,
  MenuSquare,
  ClipboardList
} from 'lucide-react';

// Subcomponent for order card to handle its own timer
function KdsCard({ order, onUpdateStatus }) {
  const [elapsed, setElapsed] = useState(0);

  useEffect(() => {
    const currentTimeline = order.timeline[order.timeline.length - 1];
    const startTime = currentTimeline ? currentTimeline.time : order.createdAt;

    const interval = setInterval(() => {
      setElapsed(Math.floor((Date.now() - startTime) / 1000));
    }, 1000);

    return () => clearInterval(interval);
  }, [order.status, order.timeline]);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const getTimerColor = () => {
    if (order.status === 'Submitted') {
      return elapsed > 120 ? 'var(--primary-color)' : 'var(--accent-color)';
    }
    if (order.status === 'Preparing') {
      return elapsed > 300 ? 'var(--primary-color)' : 'var(--text-primary)';
    }
    return 'var(--success-color)';
  };

  return (
    <div 
      className="glass-panel animate-scale-up" 
      style={{ 
        padding: '16px', 
        marginBottom: '14px',
        border: '2px solid var(--border-color)',
        borderLeft: `5px solid ${
          order.status === 'Submitted' ? 'var(--primary-color)' : 
          order.status === 'Preparing' ? 'var(--accent-color)' : 'var(--success-color)'
        }`,
        background: 'white'
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
        <span style={{ fontWeight: 'bold', fontSize: '1.05rem', color: 'var(--text-accent)' }}>#{order.id}</span>
        <span style={{ 
          fontSize: '0.75rem', 
          padding: '2px 8px', 
          borderRadius: '4px', 
          background: 'var(--secondary-color)',
          textTransform: 'uppercase',
          fontWeight: '700',
          border: '1px solid var(--border-color)'
        }}>
          {order.deliveryType}
        </span>
      </div>

      <div style={{ color: 'var(--text-primary)', fontWeight: '600', marginBottom: '4px', fontSize: '0.92rem' }}>{order.customerName}</div>
      <div style={{ color: 'var(--text-secondary)', fontSize: '0.8rem', marginBottom: '12px' }}>{order.address}</div>

      {/* Order Items List */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', paddingBottom: '12px', borderBottom: '1px dashed var(--border-color)', marginBottom: '12px' }}>
        {order.items.map((item, idx) => (
          <div key={idx} style={{ fontSize: '0.88rem' }}>
            <span style={{ fontWeight: 'bold', color: 'var(--primary-color)', marginRight: '6px' }}>{item.quantity}x</span>
            <span>{item.name}</span>
            {item.customizations && (
              <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', paddingLeft: '18px', marginTop: '1px' }}>
                • {item.customizations.milk} | {item.customizations.sweetness}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Timer & Buttons */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '4px', color: getTimerColor(), fontSize: '0.85rem', fontWeight: '700' }}>
          <Clock size={14} />
          <span>{formatTime(elapsed)}</span>
        </div>

        <div>
          {order.status === 'Submitted' && (
            <button 
              className="btn-primary" 
              onClick={() => onUpdateStatus(order.id, 'Preparing')}
              style={{ padding: '6px 12px', fontSize: '0.75rem', gap: '4px' }}
            >
              <Play size={10} /> Cook
            </button>
          )}
          {order.status === 'Preparing' && (
            <button 
              className="btn-primary" 
              onClick={() => onUpdateStatus(order.id, 'Ready')}
              style={{ padding: '6px 12px', fontSize: '0.75rem', gap: '4px', background: 'var(--success-color)' }}
            >
              <Check size={10} /> Ready
            </button>
          )}
          {order.status === 'Ready' && order.deliveryType === 'pickup' && (
            <button 
              className="btn-primary" 
              onClick={() => onUpdateStatus(order.id, 'Completed')}
              style={{ padding: '6px 12px', fontSize: '0.75rem', gap: '4px', background: 'var(--success-color)' }}
            >
              <CheckCircle2 size={10} /> Handover
            </button>
          )}
          {order.status === 'Ready' && order.deliveryType === 'delivery' && (
            <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)', fontWeight: '500' }}>Awaiting Rider</span>
          )}
        </div>
      </div>
    </div>
  );
}

export default function KitchenPortal() {
  const { 
    orders, 
    menu, 
    coffeeHouses,
    users,
    currentUser,
    selectedOutletId,
    updateOrderStatus, 
    toggleItemStock, 
    addMenuItem,
    addDeliveryPerson,
    setSelectedOutletId,
    seedMockOrders 
  } = useCafe();

  const [activeTab, setActiveTab] = useState('kds'); // 'kds', 'menu', 'drivers'

  // Menu form states
  const [itemName, setItemName] = useState('');
  const [itemCategory, setItemCategory] = useState('Breakfast');
  const [itemDesc, setItemDesc] = useState('');
  const [itemPrice, setItemPrice] = useState('');
  const [menuSuccess, setMenuSuccess] = useState('');

  // Driver form states
  const [driverName, setDriverName] = useState('');
  const [driverUsername, setDriverUsername] = useState('');
  const [driverError, setDriverError] = useState('');
  const [driverSuccess, setDriverSuccess] = useState('');

  const outlet = coffeeHouses.find(ch => ch.id === selectedOutletId);

  // Filter outlet-specific KDS orders
  const myOrders = orders.filter(o => o.coffeeHouseId === selectedOutletId);
  const incomingOrders = myOrders.filter(o => o.status === 'Submitted');
  const preparingOrders = myOrders.filter(o => o.status === 'Preparing');
  const readyOrders = myOrders.filter(o => o.status === 'Ready');

  // Filter items served at this outlet
  const myMenu = menu.filter(m => m.coffeeHouseIds.includes(selectedOutletId));

  // Filter drivers assigned to this outlet
  const myDrivers = users.filter(u => u.role === 'delivery' && u.coffeeHouseId === selectedOutletId);

  // Dropdown list for Admins to switch canteens
  const isGlobalAdmin = currentUser?.role === 'admin' || currentUser?.role === 'super_admin';

  const handleCreateMenuItem = (e) => {
    e.preventDefault();
    if (!itemName.trim() || !itemPrice || !selectedOutletId) return;

    addMenuItem(
      itemName.trim(),
      itemCategory,
      itemDesc.trim(),
      itemPrice,
      true,
      [selectedOutletId]
    );

    setItemName('');
    setItemDesc('');
    setItemPrice('');
    setMenuSuccess('Menu item added successfully and linked to category!');
    setTimeout(() => setMenuSuccess(''), 4000);
  };

  const handleCreateDriver = (e) => {
    e.preventDefault();
    if (!driverName.trim() || !driverUsername.trim()) {
      setDriverError('Please fill in all details.');
      return;
    }
    const usernameLower = driverUsername.trim().toLowerCase();
    const exists = users.some(u => u.username === usernameLower);
    if (exists) {
      setDriverError('Username already taken.');
      return;
    }

    addDeliveryPerson(driverName.trim(), usernameLower, selectedOutletId, currentUser?.locationId || 'loc1');
    setDriverName('');
    setDriverUsername('');
    setDriverError('');
    setDriverSuccess(`Delivery rider '${driverName}' added to staff list.`);
    setTimeout(() => setDriverSuccess(''), 4000);
  };

  return (
    <div className="portal-container animate-fade-in" style={{ padding: '24px' }}>
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px', flexWrap: 'wrap', gap: '16px' }}>
        <div>
          <h1 style={{ fontSize: '2.3rem', color: 'var(--text-accent)' }}>
            Canteen Operations Hub
          </h1>
          <p style={{ color: 'var(--text-secondary)', marginTop: '4px' }}>
            Outlet: {outlet ? outlet.name : 'Unknown Outlet'} — Managed by {currentUser?.name}
          </p>
        </div>

        {/* Tab switch and canteen togglers */}
        <div style={{ display: 'flex', gap: '10px', alignItems: 'center', flexWrap: 'wrap' }}>
          
          {/* Admin outlet switcher */}
          {isGlobalAdmin && (
            <select
              value={selectedOutletId}
              onChange={(e) => setSelectedOutletId(e.target.value)}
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

          <div style={{ display: 'flex', background: 'rgba(0,0,0,0.03)', borderRadius: 'var(--radius-md)', padding: '4px', border: '1px solid var(--border-color)' }}>
            <button
              className="btn-secondary"
              onClick={() => setActiveTab('kds')}
              style={{
                background: activeTab === 'kds' ? 'var(--primary-color)' : 'transparent',
                color: activeTab === 'kds' ? 'white' : 'var(--text-secondary)',
                border: 'none',
                padding: '6px 12px',
                fontSize: '0.8rem',
                fontWeight: '600'
              }}
            >
              <ClipboardList size={14} style={{ marginRight: '4px' }} /> KDS
            </button>
            <button
              className="btn-secondary"
              onClick={() => setActiveTab('menu')}
              style={{
                background: activeTab === 'menu' ? 'var(--primary-color)' : 'transparent',
                color: activeTab === 'menu' ? 'white' : 'var(--text-secondary)',
                border: 'none',
                padding: '6px 12px',
                fontSize: '0.8rem',
                fontWeight: '600'
              }}
            >
              <MenuSquare size={14} style={{ marginRight: '4px' }} /> Menu Setup
            </button>
            <button
              className="btn-secondary"
              onClick={() => setActiveTab('drivers')}
              style={{
                background: activeTab === 'drivers' ? 'var(--primary-color)' : 'transparent',
                color: activeTab === 'drivers' ? 'white' : 'var(--text-secondary)',
                border: 'none',
                padding: '6px 12px',
                fontSize: '0.8rem',
                fontWeight: '600'
              }}
            >
              <Bike size={14} style={{ marginRight: '4px' }} /> Riders
            </button>
          </div>

          <button
            className="btn-secondary"
            onClick={seedMockOrders}
            style={{ padding: '8px 12px', fontSize: '0.8rem' }}
          >
            <Database size={14} style={{ marginRight: '4px' }} /> Seed Orders
          </button>
        </div>
      </header>

      {activeTab === 'kds' && (
        /* KDS columns layout */
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px', minHeight: '500px' }}>
          {/* Column 1: Incoming */}
          <div className="glass-panel" style={{ padding: '16px', background: '#F8F9FA', border: '2px solid var(--border-color)' }}>
            <h3 style={{ fontSize: '1.15rem', color: 'var(--primary-color)', marginBottom: '16px', paddingBottom: '8px', borderBottom: '1px solid var(--border-color)', display: 'flex', justifyContent: 'space-between' }}>
              <span>Incoming Tickets</span>
              <span style={{ fontSize: '0.8rem', background: 'var(--primary-color)', color: 'white', padding: '1px 6px', borderRadius: '4px' }}>
                {incomingOrders.length}
              </span>
            </h3>
            <div style={{ maxHeight: '600px', overflowY: 'auto' }}>
              {incomingOrders.length === 0 ? (
                <p style={{ textAlign: 'center', padding: '40px 0', color: 'var(--text-muted)', fontSize: '0.85rem' }}>No new canteen tickets.</p>
              ) : (
                incomingOrders.map(order => (
                  <KdsCard key={order.id} order={order} onUpdateStatus={updateOrderStatus} />
                ))
              )}
            </div>
          </div>

          {/* Column 2: Cooking */}
          <div className="glass-panel" style={{ padding: '16px', background: '#F8F9FA', border: '2px solid var(--border-color)' }}>
            <h3 style={{ fontSize: '1.15rem', color: '#af8f20', marginBottom: '16px', paddingBottom: '8px', borderBottom: '1px solid var(--border-color)', display: 'flex', justifyContent: 'space-between' }}>
              <span>Preparing</span>
              <span style={{ fontSize: '0.8rem', background: '#af8f20', color: 'white', padding: '1px 6px', borderRadius: '4px' }}>
                {preparingOrders.length}
              </span>
            </h3>
            <div style={{ maxHeight: '600px', overflowY: 'auto' }}>
              {preparingOrders.length === 0 ? (
                <p style={{ textAlign: 'center', padding: '40px 0', color: 'var(--text-muted)', fontSize: '0.85rem' }}>Kitchen is idle.</p>
              ) : (
                preparingOrders.map(order => (
                  <KdsCard key={order.id} order={order} onUpdateStatus={updateOrderStatus} />
                ))
              )}
            </div>
          </div>

          {/* Column 3: Ready */}
          <div className="glass-panel" style={{ padding: '16px', background: '#F8F9FA', border: '2px solid var(--border-color)' }}>
            <h3 style={{ fontSize: '1.15rem', color: 'var(--success-color)', marginBottom: '16px', paddingBottom: '8px', borderBottom: '1px solid var(--border-color)', display: 'flex', justifyContent: 'space-between' }}>
              <span>Ready / Dispatch</span>
              <span style={{ fontSize: '0.8rem', background: 'var(--success-color)', color: 'white', padding: '1px 6px', borderRadius: '4px' }}>
                {readyOrders.length}
              </span>
            </h3>
            <div style={{ maxHeight: '600px', overflowY: 'auto' }}>
              {readyOrders.length === 0 ? (
                <p style={{ textAlign: 'center', padding: '40px 0', color: 'var(--text-muted)', fontSize: '0.85rem' }}>No ready containers.</p>
              ) : (
                readyOrders.map(order => (
                  <KdsCard key={order.id} order={order} onUpdateStatus={updateOrderStatus} />
                ))
              )}
            </div>
          </div>
        </div>
      )}

      {activeTab === 'menu' && (
        /* Canteen menu manager */
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.5fr', gap: '30px' }}>
          {/* Create Menu Item Form */}
          <div className="glass-panel" style={{ padding: '24px', border: '2px solid var(--border-color)' }}>
            <h2 style={{ fontSize: '1.3rem', color: 'var(--text-accent)', marginBottom: '20px' }}>Add Dish to Menu</h2>
            <form onSubmit={handleCreateMenuItem} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <div>
                <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '6px' }}>Dish Name</label>
                <input
                  type="text"
                  placeholder="e.g. Masala Dosa"
                  value={itemName}
                  onChange={(e) => setItemName(e.target.value)}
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

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                <div>
                  <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '6px' }}>Meal Category</label>
                  <select
                    value={itemCategory}
                    onChange={(e) => setItemCategory(e.target.value)}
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
                    <option value="Breakfast">Breakfast Timing</option>
                    <option value="Lunch">Lunch Timing</option>
                    <option value="Dinner">Dinner Timing</option>
                    <option value="Beverages">Beverages (All Day)</option>
                  </select>
                </div>
                <div>
                  <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '6px' }}>Price (INR)</label>
                  <input
                    type="number"
                    placeholder="e.g. 80"
                    value={itemPrice}
                    onChange={(e) => setItemPrice(e.target.value)}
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
                <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '6px' }}>Description</label>
                <textarea
                  placeholder="Provide ingredients or sizing notes..."
                  value={itemDesc}
                  onChange={(e) => setItemDesc(e.target.value)}
                  rows="3"
                  style={{
                    width: '100%',
                    padding: '10px 12px',
                    background: 'white',
                    border: '1px solid var(--border-color)',
                    borderRadius: 'var(--radius-md)',
                    fontFamily: 'var(--font-body)',
                    resize: 'none'
                  }}
                />
              </div>

              {menuSuccess && <p style={{ color: 'var(--success-color)', fontSize: '0.85rem', fontWeight: '500' }}>{menuSuccess}</p>}

              <button type="submit" className="btn-primary" style={{ padding: '12px', alignSelf: 'flex-start' }}>
                <Plus size={16} /> Link & Save Item
              </button>
            </form>
          </div>

          {/* Active Canteen Menu Stock list */}
          <div className="glass-panel" style={{ padding: '24px', border: '2px solid var(--border-color)' }}>
            <h2 style={{ fontSize: '1.3rem', color: 'var(--text-primary)', marginBottom: '16px', paddingBottom: '10px', borderBottom: '1px solid var(--border-color)' }}>
              Menu Availability Grid
            </h2>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px', maxHeight: '500px', overflowY: 'auto' }}>
              {myMenu.map(item => (
                <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 12px', background: 'var(--secondary-color)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-md)' }}>
                  <div>
                    <div style={{ fontWeight: '600', fontSize: '0.92rem' }}>{item.name}</div>
                    <span style={{ fontSize: '0.72rem', background: 'white', padding: '1px 6px', border: '1px solid var(--border-color)', borderRadius: '4px', textTransform: 'uppercase', color: 'var(--primary-color)', display: 'inline-block', marginTop: '2px', fontWeight: 'bold' }}>
                      {item.category}
                    </span>
                  </div>
                  <button
                    onClick={() => toggleItemStock(item.id)}
                    style={{
                      width: '46px',
                      height: '24px',
                      borderRadius: '50px',
                      background: item.inStock ? 'var(--success-color)' : 'rgba(0,0,0,0.1)',
                      border: 'none',
                      position: 'relative',
                      cursor: 'pointer',
                      transition: 'background 0.3s'
                    }}
                  >
                    <div style={{
                      width: '18px',
                      height: '18px',
                      borderRadius: '50%',
                      background: 'white',
                      position: 'absolute',
                      top: '3px',
                      left: item.inStock ? '25px' : '3px',
                      transition: 'left 0.2s'
                    }} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {activeTab === 'drivers' && (
        /* Driver Staff management */
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.5fr', gap: '30px' }}>
          {/* Add Driver form */}
          <div className="glass-panel" style={{ padding: '24px', border: '2px solid var(--border-color)' }}>
            <h2 style={{ fontSize: '1.3rem', color: 'var(--text-accent)', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Bike size={20} />
              <span>Register Canteen Courier</span>
            </h2>

            <form onSubmit={handleCreateDriver} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <div>
                <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '6px' }}>Courier Name</label>
                <input
                  type="text"
                  placeholder="e.g. Ramesh Kumar"
                  value={driverName}
                  onChange={(e) => setDriverName(e.target.value)}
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
                <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '6px' }}>Unique Username</label>
                <input
                  type="text"
                  placeholder="e.g. ramesh_rider"
                  value={driverUsername}
                  onChange={(e) => setDriverUsername(e.target.value)}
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

              {driverError && <p style={{ color: 'var(--danger-color)', fontSize: '0.85rem' }}>{driverError}</p>}
              {driverSuccess && <p style={{ color: 'var(--success-color)', fontSize: '0.85rem', fontWeight: '500' }}>{driverSuccess}</p>}

              <button type="submit" className="btn-primary" style={{ padding: '10px 16px', alignSelf: 'flex-start' }}>
                Register Courier
              </button>
            </form>
          </div>

          {/* Drivers List */}
          <div className="glass-panel" style={{ padding: '24px', border: '2px solid var(--border-color)' }}>
            <h2 style={{ fontSize: '1.3rem', color: 'var(--text-primary)', marginBottom: '16px', paddingBottom: '10px', borderBottom: '1px solid var(--border-color)' }}>
              Assigned Canteen Messengers
            </h2>
            {myDrivers.length === 0 ? (
              <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', textAlign: 'center', padding: '20px' }}>No messengers registered for this canteen.</p>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {myDrivers.map(drv => (
                  <div key={drv.username} style={{ padding: '12px 16px', background: 'var(--secondary-color)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-md)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                      <div style={{ fontWeight: '600' }}>{drv.name}</div>
                      <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', marginTop: '2px' }}>Username: @{drv.username}</div>
                    </div>
                    <span style={{ fontSize: '0.75rem', background: 'white', border: '1px solid var(--border-color)', padding: '2px 8px', borderRadius: '4px' }}>
                      Bicycle Active
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
