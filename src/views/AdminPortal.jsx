import React, { useState } from 'react';
import { useCafe } from '../context/CafeContext';
import { 
  TrendingUp, 
  DollarSign, 
  ShoppingBag, 
  Users, 
  Search, 
  Filter, 
  ChevronLeft, 
  ChevronRight, 
  RefreshCw 
} from 'lucide-react';

export default function AdminPortal() {
  const { orders, menu, seedMockOrders } = useCafe();
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  const completedOrders = orders.filter(o => o.status === 'Completed');

  // 1. Compute Metrics
  const totalRevenue = completedOrders.reduce((sum, o) => sum + o.total, 0);
  const totalOrders = orders.length;
  const avgOrderValue = completedOrders.length > 0 ? totalRevenue / completedOrders.length : 0;

  // Compute popular items
  const itemCounts = {};
  completedOrders.forEach(order => {
    order.items.forEach(item => {
      itemCounts[item.name] = (itemCounts[item.name] || 0) + item.quantity;
    });
  });
  const sortedItems = Object.entries(itemCounts).sort((a, b) => b[1] - a[1]);
  const popularItem = sortedItems[0]?.[0] || 'N/A';

  // 2. Chart 1: Revenue by Day (Bar Chart)
  // Group orders by date
  const revByDay = {};
  completedOrders.forEach(o => {
    const dateStr = new Date(o.createdAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
    revByDay[dateStr] = (revByDay[dateStr] || 0) + o.total;
  });

  const barChartData = Object.entries(revByDay)
    .sort((a, b) => new Date(a[0]) - new Date(b[0]))
    .slice(-5); // Get last 5 days

  const maxRevenue = barChartData.length > 0 ? Math.max(...barChartData.map(d => d[1]), 50) : 50;

  // 3. Chart 2: Sales by Category (Donut Chart)
  const categorySales = {
    'Hot Brews': 0,
    'Cold Brews': 0,
    'Pastries': 0,
    'Savory': 0
  };

  completedOrders.forEach(order => {
    order.items.forEach(item => {
      // Find category in menu
      const menuItem = menu.find(m => m.id === item.id || m.name === item.name);
      const category = menuItem ? menuItem.category : '';
      
      let catKey = 'Hot Brews';
      if (category.includes('Cold')) catKey = 'Cold Brews';
      else if (category.includes('Pastries') || category.includes('Croissant') || category.includes('Bun') || category.includes('Tart')) catKey = 'Pastries';
      else if (category.includes('Savory') || category.includes('Toast') || category.includes('Bagel') || category.includes('Flatbread')) catKey = 'Savory';

      categorySales[catKey] += item.price * item.quantity;
    });
  });

  const catColors = {
    'Hot Brews': '#d4af37', // Amber Gold
    'Cold Brews': '#5e8da3', // Soft Blue
    'Pastries': '#c47d5e', // Warm Rose
    'Savory': '#4e6e58'    // Matcha Green
  };

  const totalCatSales = Object.values(categorySales).reduce((a, b) => a + b, 0);

  // Compute Donut Segments
  let cumulativePercent = 0;
  const donutSegments = Object.entries(categorySales).map(([cat, val]) => {
    const percent = totalCatSales > 0 ? val / totalCatSales : 0;
    const strokeDash = 2 * Math.PI * 30; // Radius = 30, Circumference = 188.5
    const strokeOffset = strokeDash * (1 - percent);
    const rotation = cumulativePercent * 360;
    cumulativePercent += percent;

    return {
      category: cat,
      val,
      percent,
      strokeDash,
      strokeOffset,
      rotation,
      color: catColors[cat]
    };
  });

  // 4. Ledger (Search, Filter, Paginate)
  const filteredOrders = orders.filter(order => {
    const matchesSearch = 
      order.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.items.some(i => i.name.toLowerCase().includes(searchTerm.toLowerCase()));
    
    const matchesFilter = 
      filterType === 'all' || 
      order.deliveryType === filterType;

    return matchesSearch && matchesFilter;
  });

  const totalPages = Math.ceil(filteredOrders.length / itemsPerPage) || 1;
  const indexOfLastOrder = currentPage * itemsPerPage;
  const indexOfFirstOrder = indexOfLastOrder - itemsPerPage;
  const currentOrders = filteredOrders.slice(indexOfFirstOrder, indexOfLastOrder);

  const formatPrepTime = (sec) => {
    if (!sec) return '—';
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${m}m ${s}s`;
  };

  return (
    <div className="portal-container animate-fade-in" style={{ padding: '24px' }}>
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
        <div>
          <h1 style={{ fontSize: '2.5rem', color: 'var(--text-accent)' }}>Admin Dashboard</h1>
          <p style={{ color: 'var(--text-secondary)', marginTop: '4px' }}>Financial Performance, Category Metrics & Order History Ledger</p>
        </div>
        <button 
          className="btn-secondary"
          onClick={seedMockOrders}
          style={{ padding: '10px 18px', display: 'flex', alignItems: 'center', gap: '8px' }}
        >
          <RefreshCw size={16} />
          <span>Sync Historical Seeds</span>
        </button>
      </header>

      {/* Metrics Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '20px', marginBottom: '32px' }}>
        {[
          { label: 'Total Revenue', value: `$${totalRevenue.toFixed(2)}`, icon: <DollarSign size={20} />, trend: '+14% vs last week', color: 'var(--text-accent)' },
          { label: 'Avg Order Value', value: `$${avgOrderValue.toFixed(2)}`, icon: <TrendingUp size={20} />, trend: '+4% vs yesterday', color: '#88c099' },
          { label: 'Total Sales Count', value: totalOrders, icon: <ShoppingBag size={20} />, trend: 'Live updates active', color: '#61b3ff' },
          { label: 'Popular Delicacy', value: popularItem, icon: <Users size={20} />, trend: 'Top item by volume', color: '#c47d5e' }
        ].map((metric, i) => (
          <div key={i} className="glass-panel" style={{ padding: '20px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
              <span style={{ fontSize: '0.88rem', color: 'var(--text-muted)', fontWeight: '500', textTransform: 'uppercase' }}>{metric.label}</span>
              <div style={{ color: metric.color }}>{metric.icon}</div>
            </div>
            <h2 style={{ fontSize: '1.8rem', color: 'white', marginBottom: '8px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
              {metric.value}
            </h2>
            <p style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>{metric.trend}</p>
          </div>
        ))}
      </div>

      {/* Graphical Analytics Section */}
      <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '30px', marginBottom: '32px' }}>
        
        {/* Chart 1: Revenue Bar Chart */}
        <div className="glass-panel" style={{ padding: '24px' }}>
          <h2 style={{ fontSize: '1.3rem', color: 'var(--text-accent)', marginBottom: '24px' }}>Revenue Operations Timeline</h2>
          {barChartData.length === 0 ? (
            <div style={{ height: '220px', display: 'flex', alignItems: 'center', justifyCenter: 'center', color: 'var(--text-muted)' }}>
              No completed order metrics to plot. Try completing an order in KDS.
            </div>
          ) : (
            <svg viewBox="0 0 400 220" style={{ width: '100%', height: '220px' }}>
              {/* Grid Lines */}
              <line x1="40" y1="40" x2="380" y2="40" stroke="rgba(255,255,255,0.04)" strokeWidth="1" />
              <line x1="40" y1="95" x2="380" y2="95" stroke="rgba(255,255,255,0.04)" strokeWidth="1" />
              <line x1="40" y1="150" x2="380" y2="150" stroke="rgba(255,255,255,0.04)" strokeWidth="1" />
              
              {/* Axes */}
              <line x1="40" y1="150" x2="380" y2="150" stroke="var(--border-color)" strokeWidth="1" />
              
              {/* Bars */}
              {barChartData.map(([day, val], idx) => {
                const barWidth = 32;
                const gap = (340 - barChartData.length * barWidth) / (barChartData.length + 1);
                const x = 40 + gap + idx * (barWidth + gap);
                const barHeight = (val / maxRevenue) * 110;
                const y = 150 - barHeight;

                return (
                  <g key={day} style={{ transition: 'all 0.5s ease' }}>
                    {/* Shadow / Glow background */}
                    <rect 
                      x={x} 
                      y={y} 
                      width={barWidth} 
                      height={barHeight} 
                      fill="url(#barGradient)" 
                      rx="4"
                    />
                    {/* Label */}
                    <text x={x + barWidth / 2} y="170" fill="var(--text-secondary)" fontSize="9" textAnchor="middle">
                      {day}
                    </text>
                    {/* Value */}
                    <text x={x + barWidth / 2} y={y - 8} fill="var(--text-accent)" fontSize="9" fontWeight="bold" textAnchor="middle">
                      ${val.toFixed(0)}
                    </text>
                  </g>
                );
              })}

              <defs>
                <linearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="var(--accent-color)" stopOpacity="0.8" />
                  <stop offset="100%" stopColor="#2c1a11" stopOpacity="0.3" />
                </linearGradient>
              </defs>
            </svg>
          )}
        </div>

        {/* Chart 2: Category Donut Chart */}
        <div className="glass-panel" style={{ padding: '24px' }}>
          <h2 style={{ fontSize: '1.3rem', color: 'var(--text-accent)', marginBottom: '24px' }}>Category Revenue Mix</h2>
          {totalCatSales === 0 ? (
            <div style={{ height: '220px', display: 'flex', alignItems: 'center', justifyCenter: 'center', color: 'var(--text-muted)' }}>
              No completed category sales.
            </div>
          ) : (
            <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
              <svg viewBox="0 0 100 100" style={{ width: '150px', height: '150px' }}>
                <circle cx="50" cy="50" r="30" fill="transparent" stroke="rgba(255,255,255,0.03)" strokeWidth="10" />
                {donutSegments.map((seg, idx) => (
                  <circle
                    key={idx}
                    cx="50"
                    cy="50"
                    r="30"
                    fill="transparent"
                    stroke={seg.color}
                    strokeWidth="10"
                    strokeDasharray={seg.strokeDash}
                    strokeDashoffset={seg.strokeOffset}
                    transform={`rotate(${seg.rotation - 90} 50 50)`}
                    style={{ transition: 'stroke-dashoffset 0.5s ease' }}
                  />
                ))}
              </svg>

              {/* Legends */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', flexGrow: 1 }}>
                {donutSegments.map((seg, i) => (
                  <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.85rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: seg.color }} />
                      <span style={{ color: 'var(--text-secondary)' }}>{seg.category}</span>
                    </div>
                    <span style={{ fontWeight: '600' }}>
                      ${seg.val.toFixed(2)} ({Math.round(seg.percent * 100)}%)
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Ledger Section (Orders History List) */}
      <div className="glass-panel" style={{ padding: '24px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px', flexWrap: 'wrap', gap: '16px' }}>
          <h2 style={{ fontSize: '1.4rem', color: 'var(--text-primary)' }}>Order History Ledger</h2>
          
          {/* Filters */}
          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
            {/* Search Input */}
            <div style={{ position: 'relative' }}>
              <Search size={16} style={{ position: 'absolute', left: '12px', top: '12px', color: 'var(--text-muted)' }} />
              <input
                type="text"
                placeholder="Search orders, customers..."
                value={searchTerm}
                onChange={(e) => {
                  setSearchTerm(e.target.value);
                  setCurrentPage(1);
                }}
                style={{
                  padding: '10px 12px 10px 36px',
                  background: 'rgba(0,0,0,0.2)',
                  border: '1px solid var(--border-color)',
                  borderRadius: 'var(--radius-md)',
                  color: 'white',
                  fontFamily: 'var(--font-body)',
                  fontSize: '0.85rem',
                  width: '220px'
                }}
              />
            </div>

            {/* Select Dropdown */}
            <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
              <Filter size={14} style={{ position: 'absolute', left: '12px', color: 'var(--text-muted)' }} />
              <select
                value={filterType}
                onChange={(e) => {
                  setFilterType(e.target.value);
                  setCurrentPage(1);
                }}
                style={{
                  padding: '10px 16px 10px 32px',
                  background: '#17100b',
                  border: '1px solid var(--border-color)',
                  borderRadius: 'var(--radius-md)',
                  color: 'white',
                  fontFamily: 'var(--font-body)',
                  fontSize: '0.85rem',
                  cursor: 'pointer'
                }}
              >
                <option value="all">All Channels</option>
                <option value="pickup">Pickup Only</option>
                <option value="delivery">Delivery Only</option>
              </select>
            </div>
          </div>
        </div>

        {/* Ledger Table */}
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.9rem' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid var(--border-color)', color: 'var(--text-muted)' }}>
                <th style={{ padding: '12px 16px' }}>Order ID</th>
                <th style={{ padding: '12px 16px' }}>Date & Time</th>
                <th style={{ padding: '12px 16px' }}>Customer</th>
                <th style={{ padding: '12px 16px' }}>Channel</th>
                <th style={{ padding: '12px 16px' }}>Items Summary</th>
                <th style={{ padding: '12px 16px' }}>Prep Time</th>
                <th style={{ padding: '12px 16px' }}>Status</th>
                <th style={{ padding: '12px 16px', textAlign: 'right' }}>Total</th>
              </tr>
            </thead>
            <tbody>
              {currentOrders.length === 0 ? (
                <tr>
                  <td colSpan="8" style={{ textAlign: 'center', padding: '40px 0', color: 'var(--text-muted)' }}>
                    No matching records found.
                  </td>
                </tr>
              ) : (
                currentOrders.map((order) => (
                  <tr key={order.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.03)', transition: 'background 0.2s' }}>
                    <td style={{ padding: '16px', fontWeight: 'bold', color: 'var(--text-accent)' }}>#{order.id}</td>
                    <td style={{ padding: '16px', color: 'var(--text-secondary)' }}>
                      {new Date(order.createdAt).toLocaleString(undefined, { dateStyle: 'short', timeStyle: 'short' })}
                    </td>
                    <td style={{ padding: '16px' }}>
                      <div style={{ fontWeight: '500' }}>{order.customerName}</div>
                      <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{order.phone}</div>
                    </td>
                    <td style={{ padding: '16px', textTransform: 'capitalize', color: 'var(--text-secondary)' }}>{order.deliveryType}</td>
                    <td style={{ padding: '16px', maxWidth: '240px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }} title={order.items.map(i => `${i.quantity}x ${i.name}`).join(', ')}>
                      {order.items.map(i => `${i.quantity}x ${i.name}`).join(', ')}
                    </td>
                    <td style={{ padding: '16px', color: 'var(--text-secondary)' }}>{formatPrepTime(order.preparationTimeSec)}</td>
                    <td style={{ padding: '16px' }}>
                      <span className={`status-badge ${
                        order.status === 'Completed' ? 'status-completed' : 
                        order.status === 'Ready' ? 'status-ready' : 
                        order.status === 'Preparing' ? 'status-preparing' : 'status-submitted'
                      }`} style={{ fontSize: '0.72rem' }}>
                        {order.status}
                      </span>
                    </td>
                    <td style={{ padding: '16px', textAlign: 'right', fontWeight: 'bold', color: 'var(--text-accent)' }}>${order.total.toFixed(2)}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination Controls */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '24px', paddingTop: '16px', borderTop: '1px solid var(--border-color)' }}>
          <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
            Showing {filteredOrders.length > 0 ? indexOfFirstOrder + 1 : 0} to {Math.min(indexOfLastOrder, filteredOrders.length)} of {filteredOrders.length} entries
          </span>
          <div style={{ display: 'flex', gap: '8px' }}>
            <button
              className="btn-secondary"
              onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              style={{ padding: '8px 12px' }}
            >
              <ChevronLeft size={16} />
            </button>
            <span style={{ display: 'flex', alignItems: 'center', padding: '0 12px', fontSize: '0.88rem', fontWeight: '500' }}>
              Page {currentPage} of {totalPages}
            </span>
            <button
              className="btn-secondary"
              onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
              style={{ padding: '8px 12px' }}
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
