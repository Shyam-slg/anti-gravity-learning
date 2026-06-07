import React, { useState, useEffect } from 'react';
import { useCafe } from '../context/CafeContext';
import { 
  ShoppingBag, 
  Plus, 
  Minus, 
  X, 
  MapPin, 
  User, 
  Phone, 
  CheckCircle2, 
  Clock, 
  AlertCircle, 
  Settings,
  History,
  Menu as MenuIcon,
  CalendarDays
} from 'lucide-react';

// Canteen chalk-doodle SVG icons
function FoodDoodle({ name }) {
  const strokeColor = "#dbd0c5"; // Charcoal Board Chalk White
  
  if (name.includes('Coffee')) {
    return (
      <svg viewBox="0 0 100 80" style={{ width: '70px', height: '70px' }}>
        <path d="M 30 50 L 70 50 L 65 75 L 35 75 Z" fill="none" stroke={strokeColor} strokeWidth="3" />
        <path d="M 25 25 L 75 25 L 70 45 L 30 45 Z" fill="none" stroke={strokeColor} strokeWidth="3" />
        <path d="M 75 30 Q 85 30 85 37 Q 85 45 70 45" fill="none" stroke={strokeColor} strokeWidth="2.5" />
        <path d="M 40 18 Q 45 10 42 5" fill="none" stroke="var(--primary-color)" strokeWidth="2" />
        <path d="M 50 18 Q 55 10 52 5" fill="none" stroke="var(--primary-color)" strokeWidth="2" />
        <path d="M 60 18 Q 65 10 62 5" fill="none" stroke="var(--primary-color)" strokeWidth="2" />
      </svg>
    );
  }
  if (name.includes('Tea')) {
    return (
      <svg viewBox="0 0 100 80" style={{ width: '70px', height: '70px' }}>
        <path d="M 25 35 L 75 35 L 70 65 L 30 65 Z" fill="none" stroke={strokeColor} strokeWidth="3" />
        <path d="M 75 42 Q 85 42 85 48 Q 85 55 70 55" fill="none" stroke={strokeColor} strokeWidth="2.5" />
        <path d="M 20 70 L 80 70" fill="none" stroke={strokeColor} strokeWidth="3" />
        <path d="M 45 25 Q 50 15 47 10" fill="none" stroke="var(--primary-color)" strokeWidth="2" />
        <path d="M 55 25 Q 60 15 57 10" fill="none" stroke="var(--primary-color)" strokeWidth="2" />
      </svg>
    );
  }
  if (name.includes('Dosa')) {
    return (
      <svg viewBox="0 0 100 80" style={{ width: '100px', height: '70px' }}>
        <ellipse cx="50" cy="50" rx="45" ry="12" fill="none" stroke={strokeColor} strokeWidth="3" transform="rotate(-15 50 50)" />
        <path d="M 12 55 L 88 35" fill="none" stroke={strokeColor} strokeWidth="2.5" />
        <circle cx="35" cy="62" r="6" fill="none" stroke="var(--primary-color)" strokeWidth="2" />
        <circle cx="50" cy="65" r="7" fill="none" stroke="var(--accent-color)" strokeWidth="2" />
      </svg>
    );
  }
  if (name.includes('Idli')) {
    return (
      <svg viewBox="0 0 100 80" style={{ width: '80px', height: '70px' }}>
        <ellipse cx="40" cy="50" rx="22" ry="9" fill="none" stroke={strokeColor} strokeWidth="3" />
        <ellipse cx="60" cy="42" rx="22" ry="9" fill="none" stroke={strokeColor} strokeWidth="2.5" />
        <path d="M 20 62 L 80 62" fill="none" stroke={strokeColor} strokeWidth="3" />
        <circle cx="50" cy="25" r="5" fill="none" stroke="var(--primary-color)" strokeWidth="2" />
      </svg>
    );
  }
  if (name.includes('Thali')) {
    return (
      <svg viewBox="0 0 100 80" style={{ width: '80px', height: '70px' }}>
        <circle cx="50" cy="45" r="32" fill="none" stroke={strokeColor} strokeWidth="3.5" />
        <circle cx="35" cy="30" r="7" fill="none" stroke={strokeColor} strokeWidth="2" />
        <circle cx="50" cy="24" r="7" fill="none" stroke={strokeColor} strokeWidth="2" />
        <circle cx="65" cy="30" r="7" fill="none" stroke={strokeColor} strokeWidth="2" />
        <path d="M 32 52 Q 50 42 68 52" fill="none" stroke={strokeColor} strokeWidth="2" />
        <path d="M 35 58 Q 50 48 65 58" fill="none" stroke={strokeColor} strokeWidth="2" />
      </svg>
    );
  }
  if (name.includes('Lassi')) {
    return (
      <svg viewBox="0 0 100 80" style={{ width: '70px', height: '70px' }}>
        <path d="M 32 25 L 68 25 L 62 70 L 38 70 Z" fill="none" stroke={strokeColor} strokeWidth="3" />
        <path d="M 30 25 L 70 25" fill="none" stroke={strokeColor} strokeWidth="4" />
        <path d="M 38 18 C 45 10 55 10 62 18 Z" fill="none" stroke="var(--accent-color)" strokeWidth="2" />
      </svg>
    );
  }
  // Nimbu Pani
  return (
    <svg viewBox="0 0 100 80" style={{ width: '70px', height: '70px' }}>
      <path d="M 35 20 L 65 20 L 58 70 L 42 70 Z" fill="none" stroke={strokeColor} strokeWidth="3" />
      <line x1="50" y1="12" x2="50" y2="65" stroke={strokeColor} strokeWidth="2.5" />
      <circle cx="44" cy="35" r="4" fill="none" stroke="var(--accent-color)" strokeWidth="1.5" />
      <circle cx="56" cy="50" r="3" fill="none" stroke="var(--accent-color)" strokeWidth="1.5" />
    </svg>
  );
}

export default function CustomerPortal() {
  const { 
    menu, 
    cart, 
    orders, 
    currentUser, 
    coffeeHouses,
    simulatedHour,
    selectedOutletId,
    addToCart, 
    removeFromCart, 
    placeOrder,
    addSavedAddress,
    updateUserProfile,
    setSimulatedHour,
    setSelectedOutletId,
    isItemAvailable
  } = useCafe();

  // Navigation Tabs: 'menu' or 'history'
  const [activeTab, setActiveTab] = useState('menu');
  const [activeCategory, setActiveCategory] = useState('Breakfast');
  const [selectedItem, setSelectedItem] = useState(null);
  
  // Todays specials timing filters
  const [todaysItemsOnly, setTodaysItemsOnly] = useState(false);

  // Customization State
  const [selectedMilk, setSelectedMilk] = useState('');
  const [selectedSweetness, setSelectedSweetness] = useState('');
  const [quantity, setQuantity] = useState(1);

  // Cart Drawer State
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [customerName, setCustomerName] = useState(currentUser?.name || '');
  const [deliveryType, setDeliveryType] = useState('pickup');
  const [address, setAddress] = useState('');
  const [selectedSavedAddress, setSelectedSavedAddress] = useState('');
  const [saveAddressCheckbox, setSaveAddressCheckbox] = useState(false);
  const [phone, setPhone] = useState(currentUser?.phone || '');
  const [checkoutError, setCheckoutError] = useState('');
  
  // Profile Modal Settings
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [profileName, setProfileName] = useState(currentUser?.name || '');
  const [profilePhone, setProfilePhone] = useState(currentUser?.phone || '');
  const [newAddressInput, setNewAddressInput] = useState('');

  // Live order tracker tracking ID
  const [activeTrackingId, setActiveTrackingId] = useState(() => {
    return localStorage.getItem('last_customer_order_id') || '';
  });

  const categories = ['Breakfast', 'Lunch', 'Dinner', 'Beverages'];

  // Sync state with user profile
  useEffect(() => {
    if (currentUser) {
      setCustomerName(currentUser.name);
      setPhone(currentUser.phone);
      setProfileName(currentUser.name);
      setProfilePhone(currentUser.phone);
      if (currentUser.savedAddresses?.length > 0 && deliveryType === 'delivery') {
        setSelectedSavedAddress(currentUser.savedAddresses[0]);
        setAddress(currentUser.savedAddresses[0]);
      }
    }
  }, [currentUser]);

  // Adjust address field based on saved selection
  useEffect(() => {
    if (selectedSavedAddress && selectedSavedAddress !== 'new') {
      setAddress(selectedSavedAddress);
    } else if (selectedSavedAddress === 'new') {
      setAddress('');
    }
  }, [selectedSavedAddress]);

  // Enforce timing switch based on simulated time
  const handleItemClick = (item) => {
    if (!item.inStock || !isItemAvailable(item, simulatedHour)) return;
    if (item.customizable) {
      setSelectedItem(item);
      setSelectedMilk(item.options.milk[0]);
      setSelectedSweetness(item.options.sweetness[0]);
      setQuantity(1);
    } else {
      addToCart(item, 1, null);
    }
  };

  const handleConfirmCustomization = () => {
    addToCart(selectedItem, quantity, {
      milk: selectedMilk,
      sweetness: selectedSweetness
    });
    setSelectedItem(null);
  };

  const handleCheckout = (e) => {
    e.preventDefault();
    if (!customerName.trim()) {
      setCheckoutError('Please enter your name.');
      return;
    }
    if (!address.trim()) {
      setCheckoutError(deliveryType === 'delivery' ? 'Please enter a delivery quarter number.' : 'Please enter your table number.');
      return;
    }
    if (!phone.trim()) {
      setCheckoutError('Please enter a contact number.');
      return;
    }

    setCheckoutError('');

    if (deliveryType === 'delivery' && saveAddressCheckbox && selectedSavedAddress === 'new' && address.trim()) {
      addSavedAddress(address.trim());
    }

    const newOrder = placeOrder(customerName, deliveryType, address, phone);
    if (newOrder) {
      setActiveTrackingId(newOrder.id);
      localStorage.setItem('last_customer_order_id', newOrder.id);
      setIsCartOpen(false);
      setAddress('');
      setSelectedSavedAddress(currentUser?.savedAddresses?.length > 0 ? currentUser.savedAddresses[0] : '');
      setSaveAddressCheckbox(false);
    }
  };

  const handleProfileUpdate = (e) => {
    e.preventDefault();
    updateUserProfile(profileName, profilePhone);
    setIsProfileOpen(false);
  };

  const handleAddAddressOnly = (e) => {
    e.preventDefault();
    if (newAddressInput.trim()) {
      addSavedAddress(newAddressInput.trim());
      setNewAddressInput('');
    }
  };

  // Simulated Time Helper Formatter
  const formatSimulatedTime = (hour) => {
    const period = hour >= 12 ? 'PM' : 'AM';
    const displayHour = hour % 12 === 0 ? 12 : hour % 12;
    return `${displayHour.toString().padStart(2, '0')}:00 ${period}`;
  };

  // Find tracked order details
  const trackedOrder = orders.find(o => o.id === activeTrackingId);

  // Filter orders matching logged in user credentials
  const myOrders = orders.filter(o => o.userId === currentUser?.username);

  // Filter canteens authorized to this employee
  const myCoffeeHouses = coffeeHouses.filter(ch => 
    currentUser?.authorizedCoffeeHouseIds?.includes(ch.id)
  );

  const selectedOutlet = coffeeHouses.find(ch => ch.id === selectedOutletId);

  // Filter menu items by selected coffee house
  const rawFilteredMenu = menu.filter(item => 
    item.coffeeHouseIds.includes(selectedOutletId)
  );

  // Apply "Today's Specials Only" Timing filter
  const filteredMenu = todaysItemsOnly 
    ? rawFilteredMenu.filter(item => isItemAvailable(item, simulatedHour))
    : rawFilteredMenu;

  // Cart total calculations
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const tax = subtotal * 0.08;
  const fee = cart.length > 0 ? (deliveryType === 'delivery' ? 20.00 : 5.00) : 0;
  const total = subtotal + tax + fee;

  return (
    <div className="portal-container animate-fade-in" style={{ padding: '24px', position: 'relative' }}>
      
      {/* Simulation clock controls banner */}
      <div className="slate-banner" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px', flexWrap: 'wrap', gap: '16px', borderColor: 'var(--border-color)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <Clock size={24} style={{ color: 'var(--accent-color)' }} />
          <div>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Simulated Township Hour</div>
            <div style={{ fontSize: '1.25rem', color: 'white', fontWeight: 'bold' }}>{formatSimulatedTime(simulatedHour)}</div>
          </div>
        </div>

        {/* Hour slide selector */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px', flexGrow: 1, maxWidth: '300px' }}>
          <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>07:00</span>
          <input
            type="range"
            min="7"
            max="22"
            value={simulatedHour}
            onChange={(e) => setSimulatedHour(parseInt(e.target.value))}
            style={{
              flexGrow: 1,
              accentColor: 'var(--accent-color)',
              height: '4px',
              cursor: 'pointer'
            }}
          />
          <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>22:30</span>
        </div>

        {/* Hot shifts selectors */}
        <div style={{ display: 'flex', gap: '6px' }}>
          {[
            { label: 'Breakfast (8 AM)', h: 8 },
            { label: 'Lunch (1 PM)', h: 13 },
            { label: 'Dinner (8 PM)', h: 20 }
          ].map(shift => (
            <button
              key={shift.h}
              className="btn-secondary"
              onClick={() => setSimulatedHour(shift.h)}
              style={{ padding: '4px 10px', fontSize: '0.75rem', background: '#3A3B3C', color: 'white', border: 'none' }}
            >
              {shift.label}
            </button>
          ))}
        </div>
      </div>

      {/* Header Panel */}
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px', flexWrap: 'wrap', gap: '20px' }}>
        <div>
          <h1 style={{ fontSize: '2.2rem', color: 'var(--text-accent)' }}>
            {selectedOutlet ? selectedOutlet.name : 'NTPC Canteen'}
          </h1>
          <p style={{ color: 'var(--text-secondary)', marginTop: '4px' }}>
            NTPC Co-operative Coffee House — Logged in: {currentUser?.name}
          </p>
        </div>

        {/* Tab Selection + Utility Actions */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
          
          {/* Canteen Selector Dropdown */}
          {myCoffeeHouses.length > 1 && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 'bold' }}>Outlet:</span>
              <select
                value={selectedOutletId}
                onChange={(e) => {
                  setSelectedOutletId(e.target.value);
                  clearCart();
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
                {myCoffeeHouses.map(ch => (
                  <option key={ch.id} value={ch.id}>{ch.name}</option>
                ))}
              </select>
            </div>
          )}

          {/* Menu / History switch */}
          <div style={{ display: 'flex', background: 'rgba(0,0,0,0.03)', borderRadius: 'var(--radius-md)', padding: '4px', border: '1px solid var(--border-color)' }}>
            <button
              onClick={() => setActiveTab('menu')}
              style={{
                background: activeTab === 'menu' ? 'var(--primary-color)' : 'transparent',
                color: activeTab === 'menu' ? 'white' : 'var(--text-secondary)',
                border: 'none',
                padding: '8px 16px',
                borderRadius: 'var(--radius-md)',
                fontSize: '0.8rem',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                fontWeight: '600',
                transition: 'all 0.2s'
              }}
            >
              <MenuIcon size={13} />
              <span>Canteen Menu</span>
            </button>
            <button
              onClick={() => setActiveTab('history')}
              style={{
                background: activeTab === 'history' ? 'var(--primary-color)' : 'transparent',
                color: activeTab === 'history' ? 'white' : 'var(--text-secondary)',
                border: 'none',
                padding: '8px 16px',
                borderRadius: 'var(--radius-md)',
                fontSize: '0.8rem',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                fontWeight: '600',
                transition: 'all 0.2s'
              }}
            >
              <History size={13} />
              <span>Canteen Ledgers ({myOrders.length})</span>
            </button>
          </div>

          {/* Profile Settings */}
          <button 
            className="btn-secondary" 
            onClick={() => setIsProfileOpen(true)}
            style={{ padding: '10px' }}
            title="Employee Canteen Settings"
          >
            <Settings size={18} />
          </button>

          {/* Cart Trigger */}
          <button 
            className="btn-secondary" 
            onClick={() => setIsCartOpen(true)}
            style={{ position: 'relative', padding: '10px 18px' }}
          >
            <ShoppingBag size={18} />
            <span>Canteen Tray</span>
            {cart.length > 0 && (
              <span style={{
                position: 'absolute',
                top: '-6px',
                right: '-6px',
                background: 'var(--primary-color)',
                color: 'white',
                fontSize: '0.7rem',
                fontWeight: 'bold',
                borderRadius: '50%',
                width: '18px',
                height: '18px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                {cart.reduce((sum, item) => sum + item.quantity, 0)}
              </span>
            )}
          </button>
        </div>
      </header>

      {/* Main Grid: Menu/History Panels + Tracking Status */}
      <div style={{ display: 'grid', gridTemplateColumns: trackedOrder ? '2fr 1fr' : '1fr', gap: '30px' }}>
        
        {activeTab === 'menu' ? (
          /* Category Menu Tab */
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px', flexWrap: 'wrap', gap: '16px' }}>
              {/* Category tabs */}
              <div style={{ display: 'flex', gap: '8px', overflowX: 'auto', paddingBottom: '4px' }}>
                {categories.map(cat => (
                  <button
                    key={cat}
                    className={activeCategory === cat ? 'btn-primary' : 'btn-secondary'}
                    onClick={() => setActiveCategory(cat)}
                    style={{ padding: '8px 16px', fontSize: '0.85rem', whiteSpace: 'nowrap' }}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              {/* Todays Specials filter */}
              <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.9rem', color: 'var(--text-primary)', cursor: 'pointer', fontWeight: '500' }}>
                <input
                  type="checkbox"
                  checked={todaysItemsOnly}
                  onChange={(e) => setTodaysItemsOnly(e.target.checked)}
                  style={{
                    width: '16px',
                    height: '16px',
                    accentColor: 'var(--primary-color)'
                  }}
                />
                <CalendarDays size={16} style={{ color: 'var(--primary-color)' }} />
                <span>Show Today's Available Items Only</span>
              </label>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '24px' }}>
              {filteredMenu.filter(item => item.category === activeCategory).map(item => {
                const available = isItemAvailable(item, simulatedHour);
                return (
                  <div 
                    key={item.id} 
                    className="glass-panel"
                    style={{ 
                      display: 'flex', 
                      flexDirection: 'column', 
                      padding: '20px', 
                      opacity: (item.inStock && available) ? 1 : 0.55,
                      height: '100%',
                      position: 'relative',
                      border: '2px solid var(--border-color)',
                      background: 'white'
                    }}
                  >
                    {/* Retro Chalk Icon Card */}
                    <div style={{
                      height: '130px',
                      background: '#1d2226', // Blackboard dark slate
                      borderRadius: 'var(--radius-md)',
                      marginBottom: '16px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      border: '3px solid #8c5e3c', // Teak frame
                      boxShadow: 'inset 0 0 20px rgba(0,0,0,0.9)',
                      position: 'relative'
                    }}>
                      <FoodDoodle name={item.name} />
                      
                      {!item.inStock && (
                        <div style={{
                          position: 'absolute',
                          background: 'rgba(163, 59, 59, 0.9)',
                          color: 'white',
                          padding: '4px 10px',
                          fontSize: '0.72rem',
                          fontWeight: 'bold',
                          borderRadius: '4px',
                          textTransform: 'uppercase'
                        }}>
                          Out of Stock
                        </div>
                      )}

                      {item.inStock && !available && (
                        <div style={{
                          position: 'absolute',
                          background: 'rgba(178, 59, 34, 0.9)',
                          color: 'white',
                          padding: '4px 10px',
                          fontSize: '0.72rem',
                          fontWeight: 'bold',
                          borderRadius: '4px',
                          textTransform: 'uppercase'
                        }}>
                          Active: {item.timing.split(' - ')[0]}
                        </div>
                      )}
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '8px' }}>
                      <h3 style={{ fontSize: '1.25rem', color: 'var(--text-primary)', fontFamily: 'var(--font-header)' }}>{item.name}</h3>
                      <span style={{ color: 'var(--text-accent)', fontWeight: 'bold', fontSize: '1.1rem' }}>₹{item.price}</span>
                    </div>
                    
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', lineHeight: '1.4', marginBottom: '20px', flexGrow: 1 }}>
                      {item.description}
                    </p>

                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '14px', fontWeight: '500' }}>
                      <span>Serving hours:</span>
                      <span style={{ color: available ? 'var(--success-color)' : 'var(--primary-color)' }}>{item.timing}</span>
                    </div>

                    <button
                      className="btn-primary"
                      onClick={() => handleItemClick(item)}
                      disabled={!item.inStock || !available}
                      style={{ width: '100%', marginTop: 'auto', padding: '10px' }}
                    >
                      {item.customizable ? 'Customize & Add' : 'Quick Add'}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        ) : (
          /* Personal Orders History Ledger */
          <div className="glass-panel" style={{ padding: '24px' }}>
            <h2 style={{ fontSize: '1.4rem', color: 'var(--text-accent)', marginBottom: '20px' }}>NTPC Canteen Orders</h2>
            {myOrders.length === 0 ? (
              <div style={{ padding: '60px 0', textAlign: 'center', color: 'var(--text-muted)' }}>
                <Clock size={36} style={{ opacity: 0.15, marginBottom: '12px' }} />
                <p>No orders placed yet.</p>
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                {myOrders.map(order => {
                  const house = coffeeHouses.find(c => c.id === order.coffeeHouseId);
                  return (
                    <div 
                      key={order.id} 
                      style={{ 
                        display: 'flex', 
                        justifyContent: 'space-between', 
                        alignItems: 'center', 
                        padding: '16px', 
                        borderRadius: 'var(--radius-md)', 
                        background: 'var(--secondary-color)',
                        border: '1px solid var(--border-color)'
                      }}
                    >
                      <div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                          <span style={{ fontWeight: 'bold', color: 'var(--text-accent)' }}>#{order.id}</span>
                          <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                            {new Date(order.createdAt).toLocaleDateString()} at {new Date(order.createdAt).toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' })}
                          </span>
                        </div>
                        <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginTop: '2px', fontWeight: '500' }}>
                          Outlet: {house ? house.name : 'Unknown'}
                        </p>
                        <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', marginTop: '6px' }}>
                          {order.items.map(i => `${i.quantity}x ${i.name}`).join(', ')}
                        </p>
                        <span className={`status-badge ${
                          order.status === 'Completed' ? 'status-completed' : 
                          order.status === 'Ready' ? 'status-ready' : 
                          order.status === 'Preparing' ? 'status-preparing' : 'status-submitted'
                        }`} style={{ fontSize: '0.68rem', marginTop: '8px' }}>
                          {order.status}
                        </span>
                      </div>

                      <div style={{ textAlign: 'right', display: 'flex', flexDirection: 'column', gap: '8px', alignItems: 'flex-end' }}>
                        <span style={{ fontWeight: 'bold', fontSize: '1.1rem', color: 'var(--text-primary)' }}>₹{order.total}</span>
                        {order.status !== 'Completed' && (
                          <button 
                            className="btn-primary"
                            onClick={() => {
                              setActiveTrackingId(order.id);
                              localStorage.setItem('last_customer_order_id', order.id);
                            }}
                            style={{ padding: '6px 12px', fontSize: '0.75rem' }}
                          >
                            Track Live
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* Live Order Tracker Timeline panel */}
        {trackedOrder && (
          <div className="glass-panel" style={{ padding: '24px', height: 'fit-content', animation: 'scaleUp 0.4s ease' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <h2 style={{ fontSize: '1.4rem', color: 'var(--text-accent)' }}>Order Stepper</h2>
              <button 
                style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}
                onClick={() => setActiveTrackingId('')}
              >
                <X size={20} />
              </button>
            </div>

            <div style={{ marginBottom: '20px', paddingBottom: '16px', borderBottom: '1px solid var(--border-color)' }}>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Order Reference</p>
              <h3 style={{ color: 'var(--text-primary)', marginTop: '2px', fontSize: '1.2rem' }}>#{trackedOrder.id}</h3>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '6px' }}>
                Type: {trackedOrder.deliveryType === 'delivery' ? 'Township delivery to ' + trackedOrder.address : 'Pickup at ' + trackedOrder.address}
              </p>
            </div>

            {/* Stepper Timeline */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              {[
                { status: 'Submitted', label: 'Order Placed', desc: 'Sent to the kitchen' },
                { status: 'Preparing', label: 'In Preparation', desc: 'Crafting your hot meal' },
                { status: 'Ready', label: trackedOrder.deliveryType === 'delivery' ? 'Awaiting Dispatch' : 'Ready at Counter', desc: 'Fresh and ready at the counter' },
                { status: 'Out for Delivery', label: 'Bicycle Delivery', desc: 'Messenger is cycling to you', hide: trackedOrder.deliveryType === 'pickup' },
                { status: 'Completed', label: 'Completed', desc: 'Hope you enjoyed the meal!' }
              ]
                .filter(step => !step.hide)
                .map((step, index, arr) => {
                  const stepIndex = orderStatusIndex(trackedOrder.status, trackedOrder.deliveryType);
                  const thisStepIndex = orderStatusIndex(step.status, trackedOrder.deliveryType);
                  const isCompleted = thisStepIndex <= stepIndex;
                  const isActive = step.status === trackedOrder.status;

                  return (
                    <div key={step.status} style={{ display: 'flex', gap: '14px', position: 'relative' }}>
                      {index < arr.length - 1 && (
                        <div style={{
                          position: 'absolute',
                          left: '9px',
                          top: '20px',
                          width: '2px',
                          height: 'calc(100% - 8px)',
                          background: thisStepIndex < stepIndex ? 'var(--success-color)' : 'var(--border-color)',
                          zIndex: 1
                        }} />
                      )}

                      <div style={{
                        width: '20px',
                        height: '20px',
                        borderRadius: '50%',
                        background: isActive ? 'var(--accent-color)' : (isCompleted ? 'var(--success-color)' : 'var(--bg-app)'),
                        border: `2px solid ${isActive ? 'var(--accent-color)' : (isCompleted ? 'var(--success-color)' : 'var(--border-color)')}`,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        zIndex: 2,
                        color: isCompleted && !isActive ? 'white' : 'white',
                        boxShadow: isActive ? 'var(--glow-accent)' : 'none'
                      }}>
                        {isCompleted && !isActive ? (
                          <CheckCircle2 size={12} style={{ color: 'white' }} />
                        ) : (
                          <div style={{ width: '4px', height: '4px', borderRadius: '50%', background: 'white' }} />
                        )}
                      </div>

                      <div>
                        <h4 style={{ 
                          color: isActive ? 'var(--text-accent)' : (isCompleted ? 'var(--text-primary)' : 'var(--text-muted)'),
                          fontWeight: isActive || isCompleted ? '600' : '400',
                          fontSize: '0.9rem'
                        }}>
                          {step.label}
                        </h4>
                        <p style={{ color: 'var(--text-secondary)', fontSize: '0.75rem', marginTop: '1px' }}>{step.desc}</p>
                      </div>
                    </div>
                  );
                })}
            </div>

            <div style={{ marginTop: '24px', textAlign: 'center' }}>
              <button 
                className="btn-secondary" 
                onClick={() => setActiveTrackingId('')}
                style={{ width: '100%', padding: '8px' }}
              >
                Hide Tracker
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Item Customization Modal */}
      {selectedItem && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'rgba(0, 0, 0, 0.75)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 100,
          backdropFilter: 'blur(8px)'
        }}>
          <div className="glass-panel animate-scale-up" style={{ padding: '30px', width: '90%', maxWidth: '440px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <h2 style={{ fontSize: '1.4rem', color: 'var(--text-accent)' }}>Customize Dish</h2>
              <button 
                style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}
                onClick={() => setSelectedItem(null)}
              >
                <X size={22} />
              </button>
            </div>

            <h3 style={{ marginBottom: '6px' }}>{selectedItem.name}</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem', marginBottom: '18px' }}>{selectedItem.description}</p>

            <div style={{ marginBottom: '16px' }}>
              <label style={{ fontSize: '0.8rem', color: 'var(--text-muted)', display: 'block', marginBottom: '6px' }}>Sambar Option</label>
              <div style={{ display: 'flex', gap: '8px' }}>
                {selectedItem.options.milk.map(m => (
                  <button
                    key={m}
                    className={selectedMilk === m ? 'btn-primary' : 'btn-secondary'}
                    onClick={() => setSelectedMilk(m)}
                    style={{ flex: 1, padding: '8px 4px', fontSize: '0.78rem' }}
                  >
                    {m}
                  </button>
                ))}
              </div>
            </div>

            <div style={{ marginBottom: '20px' }}>
              <label style={{ fontSize: '0.8rem', color: 'var(--text-muted)', display: 'block', marginBottom: '6px' }}>Chutney Option</label>
              <div style={{ display: 'flex', gap: '8px' }}>
                {selectedItem.options.sweetness.map(s => (
                  <button
                    key={s}
                    className={selectedSweetness === s ? 'btn-primary' : 'btn-secondary'}
                    onClick={() => setSelectedSweetness(s)}
                    style={{ flex: 1, padding: '8px 4px', fontSize: '0.78rem' }}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', justifyBetween: 'space-between', marginBottom: '24px' }}>
              <span style={{ fontWeight: '500', fontSize: '0.95rem' }}>Quantity</span>
              <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                <button 
                  className="btn-secondary" 
                  onClick={() => setQuantity(q => Math.max(1, q - 1))}
                  style={{ width: '32px', height: '32px', padding: 0 }}
                >
                  <Minus size={14} />
                </button>
                <span style={{ fontSize: '1.1rem', fontWeight: 'bold' }}>{quantity}</span>
                <button 
                  className="btn-secondary" 
                  onClick={() => setQuantity(q => q + 1)}
                  style={{ width: '32px', height: '32px', padding: 0 }}
                >
                  <Plus size={14} />
                </button>
              </div>
            </div>

            <button 
              className="btn-primary" 
              onClick={handleConfirmCustomization}
              style={{ width: '100%', padding: '12px' }}
            >
              Add to Order — ₹{(selectedItem.price * quantity)}
            </button>
          </div>
        </div>
      )}

      {/* Cart Drawer Panel */}
      {isCartOpen && (
        <div style={{
          position: 'fixed',
          top: 0,
          right: 0,
          bottom: 0,
          width: '100%',
          maxWidth: '460px',
          background: '#1d2226', // Blackboard style
          borderLeft: '2px solid var(--border-color)',
          boxShadow: '-10px 0 30px rgba(0, 0, 0, 0.4)',
          zIndex: 90,
          display: 'flex',
          flexDirection: 'column',
          animation: 'slideInRight 0.3s ease-out'
        }}>
          {/* Header */}
          <div style={{ padding: '24px', borderBottom: '1px solid var(--border-color)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', color: 'white' }}>
            <h2 style={{ fontSize: '1.4rem', color: 'var(--text-accent)' }}>Your Tray</h2>
            <button 
              style={{ background: 'none', border: 'none', color: '#dbd0c5', cursor: 'pointer' }}
              onClick={() => setIsCartOpen(false)}
            >
              <X size={22} />
            </button>
          </div>

          {/* Cart Items List */}
          <div style={{ flexGrow: 1, overflowY: 'auto', padding: '24px', display: 'flex', flexDirection: 'column', gap: '18px', color: '#fcfcf9' }}>
            {cart.length === 0 ? (
              <div style={{ textAlign: 'center', marginTop: '60px', color: 'var(--text-muted)' }}>
                <ShoppingBag size={44} style={{ opacity: 0.15, marginBottom: '14px' }} />
                <p>Canteen tray is empty.</p>
              </div>
            ) : (
              cart.map((item) => (
                <div key={item.cartId} style={{ display: 'flex', justifyBetween: 'space-between', paddingBottom: '14px', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
                  <div>
                    <h4 style={{ fontSize: '1rem', color: 'white' }}>{item.name}</h4>
                    {item.customizations && (
                      <p style={{ fontSize: '0.78rem', color: 'var(--accent-color)', marginTop: '2px' }}>
                        {item.customizations.milk} • {item.customizations.sweetness}
                      </p>
                    )}
                    <span style={{ fontSize: '0.8rem', color: '#dbd0c5' }}>
                      {item.quantity} × ₹{item.price}
                    </span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <span style={{ fontWeight: '600' }}>₹{(item.price * item.quantity)}</span>
                    <button 
                      style={{ background: 'none', border: 'none', color: '#a33b3b', cursor: 'pointer' }}
                      onClick={() => removeFromCart(item.cartId)}
                    >
                      <X size={14} />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Checkout Form */}
          {cart.length > 0 && (
            <div style={{ padding: '24px', borderTop: '1px solid var(--border-color)', background: '#13171a' }}>
              
              <div style={{ display: 'flex', gap: '10px', marginBottom: '16px' }}>
                <button
                  type="button"
                  style={{ flex: 1, padding: '8px', fontSize: '0.85rem' }}
                  className={deliveryType === 'pickup' ? 'btn-primary' : 'btn-secondary'}
                  onClick={() => setDeliveryType('pickup')}
                >
                  Table Service
                </button>
                <button
                  type="button"
                  style={{ flex: 1, padding: '8px', fontSize: '0.85rem' }}
                  className={deliveryType === 'delivery' ? 'btn-primary' : 'btn-secondary'}
                  onClick={() => setDeliveryType('delivery')}
                >
                  Quarter Delivery
                </button>
              </div>

              <form onSubmit={handleCheckout} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <div>
                  <input
                    type="text"
                    placeholder="Employee Name"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    style={{
                      width: '100%',
                      padding: '10px 12px',
                      background: 'rgba(255,255,255,0.05)',
                      border: '1px solid var(--border-color)',
                      borderRadius: 'var(--radius-md)',
                      color: 'white',
                      fontFamily: 'var(--font-body)',
                      fontSize: '0.88rem'
                    }}
                  />
                </div>

                {deliveryType === 'delivery' ? (
                  /* Delivery Inputs: Selector for saved addresses */
                  <div>
                    {currentUser?.savedAddresses?.length > 0 ? (
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                        <select
                          value={selectedSavedAddress}
                          onChange={(e) => setSelectedSavedAddress(e.target.value)}
                          style={{
                            width: '100%',
                            padding: '10px 12px',
                            background: '#13171a',
                            border: '1px solid var(--border-color)',
                            borderRadius: 'var(--radius-md)',
                            color: 'white',
                            fontFamily: 'var(--font-body)',
                            fontSize: '0.88rem',
                            cursor: 'pointer'
                          }}
                        >
                          {currentUser.savedAddresses.map((addr, idx) => (
                            <option key={idx} value={addr}>{addr}</option>
                          ))}
                          <option value="new">+ Deliver to a New Quarter</option>
                        </select>

                        {selectedSavedAddress === 'new' && (
                          <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                            <input
                              type="text"
                              placeholder="Quarter Number / Block"
                              value={address}
                              onChange={(e) => setAddress(e.target.value)}
                              style={{
                                width: '100%',
                                padding: '10px 12px',
                                background: 'rgba(255,255,255,0.05)',
                                border: '1px solid var(--border-color)',
                                borderRadius: 'var(--radius-md)',
                                color: 'white',
                                fontFamily: 'var(--font-body)',
                                fontSize: '0.88rem'
                              }}
                            />
                            <label style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.78rem', color: 'var(--accent-color)', cursor: 'pointer', marginTop: '2px' }}>
                              <input
                                type="checkbox"
                                checked={saveAddressCheckbox}
                                onChange={(e) => setSaveAddressCheckbox(e.target.checked)}
                              />
                              Save quarter to bookmarks
                            </label>
                          </div>
                        )}
                      </div>
                    ) : (
                      <input
                        type="text"
                        placeholder="Quarter Address / NTPC Block"
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                        style={{
                          width: '100%',
                          padding: '10px 12px',
                          background: 'rgba(255,255,255,0.05)',
                          border: '1px solid var(--border-color)',
                          borderRadius: 'var(--radius-md)',
                          color: 'white',
                          fontFamily: 'var(--font-body)',
                          fontSize: '0.88rem'
                        }}
                      />
                    )}
                  </div>
                ) : (
                  /* Pickup input */
                  <div>
                    <input
                      type="text"
                      placeholder="Canteen Table Number"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      style={{
                        width: '100%',
                        padding: '10px 12px',
                        background: 'rgba(255,255,255,0.05)',
                        border: '1px solid var(--border-color)',
                        borderRadius: 'var(--radius-md)',
                        color: 'white',
                        fontFamily: 'var(--font-body)',
                        fontSize: '0.88rem'
                    }}
                  />
                  </div>
                )}

                <div>
                  <input
                    type="text"
                    placeholder="Plant extension phone"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    style={{
                      width: '100%',
                      padding: '10px 12px',
                      background: 'rgba(255,255,255,0.05)',
                      border: '1px solid var(--border-color)',
                      borderRadius: 'var(--radius-md)',
                      color: 'white',
                      fontFamily: 'var(--font-body)',
                      fontSize: '0.88rem'
                    }}
                  />
                </div>

                {checkoutError && (
                  <p style={{ color: 'var(--danger-color)', fontSize: '0.8rem', display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <AlertCircle size={12} /> {checkoutError}
                  </p>
                )}

                {/* Subtotal Panel */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', padding: '10px 0', borderTop: '1px dashed rgba(255,255,255,0.15)', borderBottom: '1px dashed rgba(255,255,255,0.15)', margin: '4px 0', color: 'white' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem' }}>
                    <span style={{ color: '#dbd0c5' }}>Subtotal</span>
                    <span>₹{subtotal}</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem' }}>
                    <span style={{ color: '#dbd0c5' }}>GST Tax (8%)</span>
                    <span>₹{tax.toFixed(2)}</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem' }}>
                    <span style={{ color: '#dbd0c5' }}>
                      {deliveryType === 'delivery' ? 'Bicycle Delivery' : 'Tray Packaging'}
                    </span>
                    <span>₹{fee.toFixed(2)}</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '1.05rem', fontWeight: 'bold', color: 'var(--accent-color)', paddingTop: '4px' }}>
                    <span>Total</span>
                    <span>₹{total.toFixed(2)}</span>
                  </div>
                </div>

                <button 
                  type="submit" 
                  className="btn-primary" 
                  style={{ width: '100%', padding: '12px', marginTop: '6px' }}
                >
                  Confirm Canteen Order
                </button>
              </form>
            </div>
          )}
        </div>
      )}

      {/* Profile Settings Modal */}
      {isProfileOpen && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'rgba(0, 0, 0, 0.75)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 100,
          backdropFilter: 'blur(8px)'
        }}>
          <div className="glass-panel animate-scale-up" style={{ padding: '30px', width: '90%', maxWidth: '480px', border: '3px double var(--border-color)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
              <h2 style={{ fontSize: '1.4rem', color: 'var(--text-accent)' }}>Employee Profile Settings</h2>
              <button 
                style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}
                onClick={() => setIsProfileOpen(false)}
              >
                <X size={22} />
              </button>
            </div>

            {/* Profile Fields Form */}
            <form onSubmit={handleProfileUpdate} style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginBottom: '24px' }}>
              <div>
                <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '6px' }}>Full Name</label>
                <input
                  type="text"
                  value={profileName}
                  onChange={(e) => setProfileName(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '10px 12px',
                    background: 'white',
                    border: '1px solid var(--border-color)',
                    borderRadius: 'var(--radius-md)',
                    fontFamily: 'var(--font-body)',
                    fontSize: '0.88rem'
                  }}
                />
              </div>
              <div>
                <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '6px' }}>Contact Phone / Ext</label>
                <input
                  type="text"
                  value={profilePhone}
                  onChange={(e) => setProfilePhone(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '10px 12px',
                    background: 'white',
                    border: '1px solid var(--border-color)',
                    borderRadius: 'var(--radius-md)',
                    fontFamily: 'var(--font-body)',
                    fontSize: '0.88rem'
                  }}
                />
              </div>
              <button type="submit" className="btn-primary" style={{ padding: '10px', fontSize: '0.85rem' }}>
                Save Profile
              </button>
            </form>

            <div style={{ height: '1px', background: 'var(--border-color)', marginBottom: '20px' }} />

            {/* Address book list */}
            <div>
              <h3 style={{ fontSize: '1rem', color: 'var(--text-primary)', marginBottom: '12px' }}>Your Saved Quarters</h3>
              {currentUser?.savedAddresses?.length === 0 ? (
                <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>No saved locations. Add one below.</p>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '16px', maxHeight: '120px', overflowY: 'auto' }}>
                  {currentUser.savedAddresses.map((addr, i) => (
                    <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.82rem', padding: '8px', background: 'var(--secondary-color)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-sm)' }}>
                      <MapPin size={12} style={{ color: 'var(--primary-color)' }} />
                      <span style={{ color: 'var(--text-secondary)', textOverflow: 'ellipsis', overflow: 'hidden', whiteSpace: 'nowrap' }}>{addr}</span>
                    </div>
                  ))}
                </div>
              )}

              {/* Add Address quickform */}
              <form onSubmit={handleAddAddressOnly} style={{ display: 'flex', gap: '8px' }}>
                <input
                  type="text"
                  placeholder="e.g. Block C, Room 15"
                  value={newAddressInput}
                  onChange={(e) => setNewAddressInput(e.target.value)}
                  style={{
                    flexGrow: 1,
                    padding: '10px 12px',
                    background: 'white',
                    border: '1px solid var(--border-color)',
                    borderRadius: 'var(--radius-md)',
                    color: 'var(--text-primary)',
                    fontFamily: 'var(--font-body)',
                    fontSize: '0.85rem'
                  }}
                />
                <button type="submit" className="btn-secondary" style={{ padding: '10px 14px', fontSize: '0.85rem' }}>
                  Add
                </button>
              </form>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}

function orderStatusIndex(status, deliveryType) {
  const steps = ['Submitted', 'Preparing', 'Ready', 'Out for Delivery', 'Completed'];
  if (deliveryType === 'pickup') {
    if (status === 'Completed') return 4;
    if (status === 'Ready') return 2;
    if (status === 'Preparing') return 1;
    return 0;
  }
  return steps.indexOf(status);
}
