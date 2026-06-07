import React, { createContext, useState, useEffect, useContext } from 'react';

const CafeContext = createContext();

const INITIAL_LOCATIONS = [
  { id: 'loc1', name: 'NTPC Ramagundam (Telangana)' },
  { id: 'loc2', name: 'NTPC Kahalgaon (Bihar)' }
];

const INITIAL_COFFEE_HOUSES = [
  { id: 'ch1', name: 'Sector-4 Main Canteen', locationId: 'loc1' },
  { id: 'ch2', name: 'Plant Stage-I VIP Lounge', locationId: 'loc1' },
  { id: 'ch3', name: 'Executive Hostel Canteen', locationId: 'loc1' }
];

const INITIAL_MENU = [
  {
    id: 'm1',
    name: 'Special Filter Coffee',
    category: 'Beverages',
    description: 'Traditional frothed coffee served in a classic brass tumbler and dabarah.',
    price: 30,
    customizable: false,
    inStock: true,
    coffeeHouseIds: ['ch1', 'ch2', 'ch3'],
    timing: '07:00 AM - 10:30 PM'
  },
  {
    id: 'm2',
    name: 'Canteen Masala Tea',
    category: 'Beverages',
    description: 'Strong tea brewed with crushed ginger, cardamom, and fresh milk.',
    price: 20,
    customizable: false,
    inStock: true,
    coffeeHouseIds: ['ch1', 'ch2', 'ch3'],
    timing: '07:00 AM - 10:30 PM'
  },
  {
    id: 'm3',
    name: 'Sweet Cream Lassi',
    category: 'Beverages',
    description: 'Chilled yogurt drink blended with sugar, cardamoms, and topped with malai.',
    price: 50,
    customizable: false,
    inStock: true,
    coffeeHouseIds: ['ch1', 'ch2'],
    timing: '07:00 AM - 10:30 PM'
  },
  {
    id: 'm4',
    name: 'Fresh Nimbu Pani',
    category: 'Beverages',
    description: 'Freshly squeezed lemon juice with water, ice, sugar, and black salt.',
    price: 25,
    customizable: false,
    inStock: true,
    coffeeHouseIds: ['ch1', 'ch2', 'ch3'],
    timing: '07:00 AM - 10:30 PM'
  },
  {
    id: 'm5',
    name: 'Ghee Roast Masala Dosa',
    category: 'Breakfast',
    description: 'Crispy rice crepe roasted with pure cow ghee, stuffed with potato masala, served with sambar and coconut chutney.',
    price: 90,
    customizable: true,
    inStock: true,
    coffeeHouseIds: ['ch1', 'ch2', 'ch3'],
    timing: '07:00 AM - 11:30 AM',
    options: {
      milk: ['Regular Sambar', 'Extra Podi Sambar'],
      sweetness: ['Coconut Chutney', 'Tomato Chutney', 'Both Chutneys']
    }
  },
  {
    id: 'm6',
    name: 'Steamed Rice Idli (2 Pcs)',
    category: 'Breakfast',
    description: 'Fluffy steamed rice-lentil cakes served hot with sambar and traditional gunpowder podi.',
    price: 40,
    customizable: false,
    inStock: true,
    coffeeHouseIds: ['ch1', 'ch2', 'ch3'],
    timing: '07:00 AM - 11:30 AM'
  },
  {
    id: 'm7',
    name: 'Royal NTPC Executive Veg Thali',
    category: 'Lunch',
    description: 'Nostalgic brass thali with basmati rice, tandoori roti, yellow dal tadka, paneer sabzi, curd, papad, and pickle.',
    price: 150,
    customizable: false,
    inStock: true,
    coffeeHouseIds: ['ch1', 'ch3'],
    timing: '12:00 PM - 03:30 PM'
  },
  {
    id: 'm8',
    name: 'PSU Special Dinner Thali',
    category: 'Dinner',
    description: 'Special evening plate featuring Jeera rice, butter naan, malai kofta, mix veg, sweet kheer, and pickle.',
    price: 170,
    customizable: false,
    inStock: true,
    coffeeHouseIds: ['ch1'],
    timing: '07:00 PM - 10:30 PM'
  },
  {
    id: 'm9',
    name: 'Butter Paneer Dosa',
    category: 'Dinner',
    description: 'Fusion dinner dosa stuffed with grated paneer and rich buttery tomato-onion paste, roasted to a golden crunch.',
    price: 120,
    customizable: false,
    inStock: true,
    coffeeHouseIds: ['ch1', 'ch2'],
    timing: '07:00 PM - 10:30 PM'
  }
];

const INITIAL_USERS = [
  {
    username: 'super_admin',
    name: 'Director General (Super Admin)',
    role: 'super_admin',
    phone: '+91 99999 11111',
    savedAddresses: [],
    locationId: '',
    coffeeHouseId: '',
    authorizedCoffeeHouseIds: []
  },
  {
    username: 'location_admin_1',
    name: 'Mr. R. K. Verma (Location Admin)',
    role: 'location_admin',
    phone: '+91 98765 43210',
    savedAddresses: [],
    locationId: 'loc1',
    coffeeHouseId: '',
    authorizedCoffeeHouseIds: []
  },
  {
    username: 'canteen_manager_1',
    name: 'Mr. A. K. Sinha (Canteen Manager)',
    role: 'manager',
    phone: '+91 91234 56789',
    savedAddresses: [],
    locationId: 'loc1',
    coffeeHouseId: 'ch1',
    authorizedCoffeeHouseIds: []
  },
  {
    username: 'employee_aria',
    name: 'Comrade Aria (NTPC Teacher)',
    role: 'employee',
    phone: '+91 98888 77777',
    savedAddresses: ['Quarter Type-III, Block B, Room 4', 'DAV Public School Staff Room'],
    locationId: 'loc1',
    coffeeHouseId: '',
    authorizedCoffeeHouseIds: ['ch1', 'ch2'] // Has access to Sector-4 and VIP lounge
  },
  {
    username: 'employee_marcus',
    name: 'Comrade Marcus (NTPC Engineer)',
    role: 'employee',
    phone: '+91 97777 66666',
    savedAddresses: ['Executive Hostel, Room 102', 'BHEL Stage-II Plant Site Command Office'],
    locationId: 'loc1',
    coffeeHouseId: '',
    authorizedCoffeeHouseIds: ['ch1', 'ch3'] // Has access to Sector-4 and Executive Hostel Canteen
  },
  {
    username: 'driver_jax',
    name: 'Rider Jax (Bicycle Courier)',
    role: 'delivery',
    phone: '+91 96666 55555',
    savedAddresses: [],
    locationId: 'loc1',
    coffeeHouseId: 'ch1',
    authorizedCoffeeHouseIds: []
  }
];

const SEED_ORDERS = [
  {
    id: 'ELAN-1001',
    userId: 'employee_aria',
    coffeeHouseId: 'ch1',
    customerName: 'Comrade Aria',
    deliveryType: 'pickup',
    address: 'Table #4',
    phone: '+91 98888 77777',
    items: [
      { id: 'm1', name: 'Special Filter Coffee', price: 30, quantity: 2 },
      { id: 'm5', name: 'Ghee Roast Masala Dosa', price: 90, quantity: 1, customizations: { milk: 'Regular Sambar', sweetness: 'Coconut Chutney' } }
    ],
    subtotal: 150,
    tax: 12.00,
    fee: 5.00,
    total: 167.00,
    status: 'Completed',
    createdAt: Date.now() - 4 * 3600000 - 30 * 60000,
    timeline: [
      { status: 'Submitted', time: Date.now() - 4 * 3600000 - 30 * 60000 },
      { status: 'Preparing', time: Date.now() - 4 * 3600000 - 28 * 60000 },
      { status: 'Ready', time: Date.now() - 4 * 3600000 - 18 * 60000 },
      { status: 'Completed', time: Date.now() - 4 * 3600000 - 16 * 60000 }
    ],
    preparationTimeSec: 600,
    completedAt: Date.now() - 4 * 3600000 - 16 * 60000
  },
  {
    id: 'ELAN-1002',
    userId: 'employee_marcus',
    coffeeHouseId: 'ch1',
    customerName: 'Comrade Marcus',
    deliveryType: 'delivery',
    address: 'Executive Hostel, Room 102',
    phone: '+91 97777 66666',
    items: [
      { id: 'm7', name: 'Royal NTPC Executive Veg Thali', price: 150, quantity: 1 }
    ],
    subtotal: 150,
    tax: 12.00,
    fee: 20.00,
    total: 182.00,
    status: 'Completed',
    createdAt: Date.now() - 3 * 3600000 - 15 * 60000,
    timeline: [
      { status: 'Submitted', time: Date.now() - 3 * 3600000 - 15 * 60000 },
      { status: 'Preparing', time: Date.now() - 3 * 3600000 - 13 * 60000 },
      { status: 'Ready', time: Date.now() - 3 * 3600000 - 3 * 60000 },
      { status: 'Out for Delivery', time: Date.now() - 3 * 3600000 },
      { status: 'Completed', time: Date.now() - 2 * 3600000 - 45 * 60000 }
    ],
    preparationTimeSec: 600,
    completedAt: Date.now() - 2 * 3600000 - 45 * 60000
  }
];

// Electronic sound synth
export const playChime = () => {
  try {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return;
    const ctx = new AudioContext();
    
    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const gainNode = ctx.createGain();
    
    osc1.type = 'sine';
    osc1.frequency.setValueAtTime(523.25, ctx.currentTime); // C5
    osc1.frequency.exponentialRampToValueAtTime(880.00, ctx.currentTime + 0.15); // A5
    
    osc2.type = 'triangle';
    osc2.frequency.setValueAtTime(659.25, ctx.currentTime); // E5
    osc2.frequency.exponentialRampToValueAtTime(1046.50, ctx.currentTime + 0.15); // C6
    
    gainNode.gain.setValueAtTime(0.12, ctx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.8);
    
    osc1.connect(gainNode);
    osc2.connect(gainNode);
    gainNode.connect(ctx.destination);
    
    osc1.start();
    osc2.start();
    osc1.stop(ctx.currentTime + 0.8);
    osc2.stop(ctx.currentTime + 0.8);
  } catch (error) {
    console.error("Audio error:", error);
  }
};

export const CafeProvider = ({ children }) => {
  // Main Data States
  const [locations, setLocations] = useState(() => {
    const cached = localStorage.getItem('ntpc_locations');
    return cached ? JSON.parse(cached) : INITIAL_LOCATIONS;
  });

  const [coffeeHouses, setCoffeeHouses] = useState(() => {
    const cached = localStorage.getItem('ntpc_coffee_houses');
    return cached ? JSON.parse(cached) : INITIAL_COFFEE_HOUSES;
  });

  const [menu, setMenu] = useState(() => {
    const cached = localStorage.getItem('ntpc_menu');
    return cached ? JSON.parse(cached) : INITIAL_MENU;
  });

  const [orders, setOrders] = useState(() => {
    const cached = localStorage.getItem('ntpc_orders');
    return cached ? JSON.parse(cached) : SEED_ORDERS;
  });

  const [users, setUsers] = useState(() => {
    const cached = localStorage.getItem('ntpc_users');
    return cached ? JSON.parse(cached) : INITIAL_USERS;
  });

  // Session & Simulation States
  const [currentUser, setCurrentUser] = useState(() => {
    const cached = localStorage.getItem('ntpc_current_user');
    return cached ? JSON.parse(cached) : null;
  });

  const [cart, setCart] = useState(() => {
    const cached = localStorage.getItem('ntpc_cart');
    return cached ? JSON.parse(cached) : [];
  });

  const [activeView, setActiveView] = useState(() => {
    const cached = localStorage.getItem('ntpc_active_view');
    return cached ? cached : 'customer';
  });

  const [splitScreen, setSplitScreen] = useState(() => {
    const cached = localStorage.getItem('ntpc_split_screen');
    return cached === 'true';
  });

  const [simulatedHour, setSimulatedHour] = useState(() => {
    const cached = localStorage.getItem('ntpc_simulated_hour');
    return cached ? parseInt(cached) : new Date().getHours();
  });

  // Selected outlet for Employee customer view
  const [selectedOutletId, setSelectedOutletId] = useState(() => {
    const cached = localStorage.getItem('ntpc_selected_outlet');
    return cached ? cached : 'ch1';
  });

  const [lastLoggedUsername, setLastLoggedUsername] = useState(() => {
    return localStorage.getItem('ntpc_last_logged_username') || '';
  });

  const [loginHistory, setLoginHistory] = useState(() => {
    const cached = localStorage.getItem('ntpc_login_history');
    return cached ? JSON.parse(cached) : [];
  });

  // Sync to LocalStorage
  useEffect(() => { localStorage.setItem('ntpc_locations', JSON.stringify(locations)); }, [locations]);
  useEffect(() => { localStorage.setItem('ntpc_coffee_houses', JSON.stringify(coffeeHouses)); }, [coffeeHouses]);
  useEffect(() => { localStorage.setItem('ntpc_menu', JSON.stringify(menu)); }, [menu]);
  useEffect(() => { localStorage.setItem('ntpc_orders', JSON.stringify(orders)); }, [orders]);
  useEffect(() => { localStorage.setItem('ntpc_users', JSON.stringify(users)); }, [users]);
  useEffect(() => { localStorage.setItem('ntpc_current_user', currentUser ? JSON.stringify(currentUser) : ''); }, [currentUser]);
  useEffect(() => { localStorage.setItem('ntpc_cart', JSON.stringify(cart)); }, [cart]);
  useEffect(() => { localStorage.setItem('ntpc_active_view', activeView); }, [activeView]);
  useEffect(() => { localStorage.setItem('ntpc_split_screen', String(splitScreen)); }, [splitScreen]);
  useEffect(() => { localStorage.setItem('ntpc_simulated_hour', String(simulatedHour)); }, [simulatedHour]);
  useEffect(() => { localStorage.setItem('ntpc_selected_outlet', selectedOutletId); }, [selectedOutletId]);
  useEffect(() => { localStorage.setItem('ntpc_last_logged_username', lastLoggedUsername); }, [lastLoggedUsername]);
  useEffect(() => { localStorage.setItem('ntpc_login_history', JSON.stringify(loginHistory)); }, [loginHistory]);

  // Handle cross-tab updates
  useEffect(() => {
    const handleStorageChange = (e) => {
      if (e.key === 'ntpc_locations') setLocations(JSON.parse(e.newValue));
      else if (e.key === 'ntpc_coffee_houses') setCoffeeHouses(JSON.parse(e.newValue));
      else if (e.key === 'ntpc_menu') setMenu(JSON.parse(e.newValue));
      else if (e.key === 'ntpc_orders') {
        const newOrders = JSON.parse(e.newValue);
        if (newOrders && newOrders.length > orders.length) {
          playChime();
        }
        setOrders(newOrders);
      }
      else if (e.key === 'ntpc_users') setUsers(JSON.parse(e.newValue));
      else if (e.key === 'ntpc_current_user') setCurrentUser(e.newValue ? JSON.parse(e.newValue) : null);
      else if (e.key === 'ntpc_cart') setCart(JSON.parse(e.newValue));
      else if (e.key === 'ntpc_active_view') setActiveView(e.newValue);
      else if (e.key === 'ntpc_split_screen') setSplitScreen(e.newValue === 'true');
      else if (e.key === 'ntpc_simulated_hour') setSimulatedHour(parseInt(e.newValue));
      else if (e.key === 'ntpc_selected_outlet') setSelectedOutletId(e.newValue);
      else if (e.key === 'ntpc_last_logged_username') setLastLoggedUsername(e.newValue || '');
      else if (e.key === 'ntpc_login_history') setLoginHistory(JSON.parse(e.newValue || '[]'));
    };
    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, [orders]);

  // Helpers
  const isItemAvailable = (item, hour) => {
    // timing constraints logic
    if (item.category === 'Beverages') return hour >= 7 && hour < 23;
    if (item.category === 'Breakfast') return hour >= 7 && hour < 12; // 7:00 AM - 11:59 AM
    if (item.category === 'Lunch') return hour >= 12 && hour < 16;     // 12:00 PM - 3:59 PM
    if (item.category === 'Dinner') return hour >= 19 && hour < 23;    // 7:00 PM - 10:59 PM
    return true;
  };

  // Actions
  const loginUser = (username) => {
    const user = users.find(u => u.username === username);
    if (user) {
      setCurrentUser(user);
      setLastLoggedUsername(username);
      setLoginHistory(prev => {
        const next = [username, ...prev.filter(u => u !== username)];
        return next;
      });
      // Route view appropriate to role
      if (user.role === 'super_admin') setActiveView('super_admin');
      else if (user.role === 'location_admin') setActiveView('location_admin');
      else if (user.role === 'manager') {
        setActiveView('kitchen');
        setSelectedOutletId(user.coffeeHouseId);
      }
      else if (user.role === 'delivery') {
        setActiveView('delivery');
        setSelectedOutletId(user.coffeeHouseId);
      }
      else if (user.role === 'employee') {
        setActiveView('customer');
        if (user.authorizedCoffeeHouseIds?.length > 0) {
          setSelectedOutletId(user.authorizedCoffeeHouseIds[0]);
        }
      }
      return true;
    }
    return false;
  };

  const logoutUser = () => {
    setCurrentUser(null);
  };

  // 1. Super Admin Actions
  const createLocation = (name) => {
    const newLoc = { id: `loc${Date.now()}`, name };
    setLocations(prev => [...prev, newLoc]);
    return newLoc;
  };

  const createLocationAdmin = (name, username, locationId) => {
    const newAdmin = {
      username,
      name,
      role: 'location_admin',
      phone: '+91 XXXXX XXXXX',
      savedAddresses: [],
      locationId,
      coffeeHouseId: '',
      authorizedCoffeeHouseIds: []
    };
    setUsers(prev => [...prev, newAdmin]);
  };

  // 2. Location Admin Actions
  const createCoffeeHouse = (name, locationId) => {
    const newCH = { id: `ch${Date.now()}`, name, locationId };
    setCoffeeHouses(prev => [...prev, newCH]);
    return newCH;
  };

  const updateEmployeeAccess = (employeeUsername, authorizedIds) => {
    setUsers(prev => prev.map(u => {
      if (u.username === employeeUsername) {
        return { ...u, authorizedCoffeeHouseIds: authorizedIds };
      }
      return u;
    }));
  };

  const createCanteenManager = (name, username, coffeeHouseId, locationId) => {
    const newManager = {
      username,
      name,
      role: 'manager',
      phone: '+91 XXXXX XXXXX',
      savedAddresses: [],
      locationId,
      coffeeHouseId,
      authorizedCoffeeHouseIds: []
    };
    setUsers(prev => [...prev, newManager]);
  };

  const assignManagerToCoffeeHouse = (managerUsername, coffeeHouseId) => {
    setUsers(prev => prev.map(u => {
      if (u.role === 'manager') {
        if (managerUsername && u.username === managerUsername) {
          return { ...u, coffeeHouseId };
        }
        if (u.coffeeHouseId === coffeeHouseId && u.username !== managerUsername) {
          return { ...u, coffeeHouseId: '' };
        }
      }
      return u;
    }));
  };

  // 3. Manager actions
  const addMenuItem = (name, category, description, price, inStock, coffeeHouseIds) => {
    const newItem = {
      id: `m${Date.now()}`,
      name,
      category,
      description,
      price: parseFloat(price),
      customizable: category === 'Breakfast',
      inStock,
      coffeeHouseIds,
      timing: category === 'Breakfast' ? '07:00 AM - 11:30 AM' :
              category === 'Lunch' ? '12:00 PM - 03:30 PM' :
              category === 'Dinner' ? '07:00 PM - 10:30 PM' : '07:00 AM - 10:30 PM'
    };
    setMenu(prev => [...prev, newItem]);
  };

  const editMenuItemCategory = (itemId, category) => {
    setMenu(prev => prev.map(m => {
      if (m.id === itemId) {
        return { 
          ...m, 
          category,
          timing: category === 'Breakfast' ? '07:00 AM - 11:30 AM' :
                  category === 'Lunch' ? '12:00 PM - 03:30 PM' :
                  category === 'Dinner' ? '07:00 PM - 10:30 PM' : '07:00 AM - 10:30 PM'
        };
      }
      return m;
    }));
  };

  const toggleItemStock = (itemId) => {
    setMenu(prev => prev.map(m => m.id === itemId ? { ...m, inStock: !m.inStock } : m));
  };

  const addDeliveryPerson = (name, username, coffeeHouseId, locationId) => {
    const newDriver = {
      username,
      name,
      role: 'delivery',
      phone: '+91 XXXXX XXXXX',
      savedAddresses: [],
      locationId,
      coffeeHouseId,
      authorizedCoffeeHouseIds: []
    };
    setUsers(prev => [...prev, newDriver]);
  };

  // Cart operations
  const addToCart = (menuItem, quantity = 1, customizations = null) => {
    setCart((prev) => {
      const cartItem = {
        cartId: `${menuItem.id}-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
        id: menuItem.id,
        name: menuItem.name,
        price: menuItem.price,
        quantity,
        customizations
      };
      return [...prev, cartItem];
    });
  };

  const removeFromCart = (cartId) => {
    setCart(prev => prev.filter(item => item.cartId !== cartId));
  };

  const clearCart = () => setCart([]);

  const placeOrder = (customerName, deliveryType, address, phone) => {
    if (cart.length === 0) return null;

    const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const tax = subtotal * 0.08;
    const fee = deliveryType === 'delivery' ? 20.00 : 5.00; // Canteen delivery vs table service packing
    const total = subtotal + tax + fee;

    const newOrder = {
      id: `ELAN-${Math.floor(1000 + Math.random() * 9000)}`,
      userId: currentUser?.username || 'guest',
      coffeeHouseId: selectedOutletId,
      customerName,
      deliveryType,
      address: deliveryType === 'delivery' ? address : `Table #${address}`,
      phone,
      items: [...cart],
      subtotal: parseFloat(subtotal.toFixed(2)),
      tax: parseFloat(tax.toFixed(2)),
      fee: parseFloat(fee.toFixed(2)),
      total: parseFloat(total.toFixed(2)),
      status: 'Submitted',
      createdAt: Date.now(),
      timeline: [
        { status: 'Submitted', time: Date.now() }
      ]
    };

    setOrders(prev => {
      const next = [newOrder, ...prev];
      localStorage.setItem('ntpc_orders', JSON.stringify(next));
      return next;
    });

    clearCart();
    playChime();
    return newOrder;
  };

  const updateOrderStatus = (orderId, status) => {
    setOrders(prevOrders => {
      return prevOrders.map(order => {
        if (order.id !== orderId) return order;

        const timeline = [...order.timeline, { status, time: Date.now() }];
        const updateData = { ...order, status, timeline };

        if (status === 'Ready') {
          const submittedTime = order.timeline.find(t => t.status === 'Submitted')?.time || order.createdAt;
          updateData.preparationTimeSec = Math.floor((Date.now() - submittedTime) / 1000);
        } else if (status === 'Completed') {
          updateData.completedAt = Date.now();
        }

        return updateData;
      });
    });
  };

  const updateUserProfile = (name, phone) => {
    if (!currentUser) return;
    const updatedUser = { ...currentUser, name, phone };
    setCurrentUser(updatedUser);
    setUsers(prev => prev.map(u => u.username === currentUser.username ? updatedUser : u));
  };

  const addSavedAddress = (address) => {
    if (!currentUser || !address.trim()) return;
    if (currentUser.savedAddresses.includes(address)) return;
    const updatedUser = {
      ...currentUser,
      savedAddresses: [...currentUser.savedAddresses, address]
    };
    setCurrentUser(updatedUser);
    setUsers(prev => prev.map(u => u.username === currentUser.username ? updatedUser : u));
  };

  const seedMockOrders = () => {
    const generated = [];
    const names = ['Amit Sharma', 'Sunita Rao', 'Rajesh Patel', 'Vikram Singh', 'Deepa Nair', 'Rohan Das', 'Kirti Jha', 'Naveen Reddy'];
    const pastTimes = [
      3 * 24 * 3600000,
      2 * 24 * 3600000,
      1.5 * 24 * 3600000,
      1 * 24 * 3600000,
      18 * 3600000,
      12 * 3600000,
      6 * 3600000,
      3 * 3600000
    ];

    pastTimes.forEach((timeOffset, index) => {
      const name = names[index % names.length];
      const deliveryType = index % 2 === 0 ? 'pickup' : 'delivery';
      const address = deliveryType === 'delivery' ? `NTPC Township Sector-4, Qtr ${100 + index}` : `Table #${index + 2}`;
      
      // Select items served at this outlet
      const itemsSelection = menu.filter(m => m.coffeeHouseIds.includes(selectedOutletId));
      if (itemsSelection.length === 0) return;

      const randomItems = [];
      const numItems = (index % 2) + 1;
      let subtotal = 0;
      for (let i = 0; i < numItems; i++) {
        const menuItem = itemsSelection[i % itemsSelection.length];
        const qty = (index % 3 === 0) ? 2 : 1;
        randomItems.push({
          id: menuItem.id,
          name: menuItem.name,
          price: menuItem.price,
          quantity: qty
        });
        subtotal += menuItem.price * qty;
      }

      const tax = subtotal * 0.08;
      const fee = deliveryType === 'delivery' ? 20.00 : 5.00;
      const total = subtotal + tax + fee;

      const orderTime = Date.now() - timeOffset;
      const prepDuration = 300 + (index * 60) + Math.floor(Math.random() * 120);
      const readyTime = orderTime + prepDuration * 1000;
      const compTime = readyTime + (deliveryType === 'delivery' ? 900000 : 300000);

      generated.push({
        id: `ELAN-${1200 + index}`,
        userId: index % 2 === 0 ? 'employee_aria' : 'employee_marcus',
        coffeeHouseId: selectedOutletId,
        customerName: name,
        deliveryType,
        address,
        phone: `+91 95555 4440${index}`,
        items: randomItems,
        subtotal: parseFloat(subtotal.toFixed(2)),
        tax: parseFloat(tax.toFixed(2)),
        fee: parseFloat(fee.toFixed(2)),
        total: parseFloat(total.toFixed(2)),
        status: 'Completed',
        createdAt: orderTime,
        timeline: [
          { status: 'Submitted', time: orderTime },
          { status: 'Preparing', time: orderTime + 120000 },
          { status: 'Ready', time: readyTime },
          { status: 'Completed', time: compTime }
        ],
        preparationTimeSec: prepDuration,
        completedAt: compTime
      });
    });

    setOrders(prev => {
      const active = prev.filter(o => o.status !== 'Completed');
      const next = [...active, ...generated];
      localStorage.setItem('ntpc_orders', JSON.stringify(next));
      return next;
    });
  };

  return (
    <CafeContext.Provider
      value={{
        locations,
        coffeeHouses,
        menu,
        orders,
        users,
        currentUser,
        cart,
        activeView,
        splitScreen,
        simulatedHour,
        selectedOutletId,
        lastLoggedUsername,
        loginHistory,
        setActiveView,
        setSplitScreen,
        setSimulatedHour,
        setSelectedOutletId,
        loginUser,
        logoutUser,
        createLocation,
        createLocationAdmin,
        createCoffeeHouse,
        updateEmployeeAccess,
        createCanteenManager,
        assignManagerToCoffeeHouse,
        addMenuItem,
        editMenuItemCategory,
        toggleItemStock,
        addDeliveryPerson,
        addToCart,
        removeFromCart,
        clearCart,
        placeOrder,
        updateOrderStatus,
        updateUserProfile,
        addSavedAddress,
        seedMockOrders,
        isItemAvailable
      }}
    >
      {children}
    </CafeContext.Provider>
  );
};

export const useCafe = () => {
  const context = useContext(CafeContext);
  if (!context) {
    throw new Error('useCafe must be used within a CafeProvider');
  }
  return context;
};
