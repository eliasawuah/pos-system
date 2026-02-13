import React from 'react';

const POSScreen = ({ cartItems, showNotification }) => {
  const menu = [
    { name: 'Register', icon: 'cart', color: 'primary', route: '/register' },
    { name: 'Sales Statistics', icon: 'bar-chart', color: 'success', route: '/statistics' },
    { name: 'Vendors', icon: 'truck', color: 'warning', route: '/vendors' },
    { name: 'Users', icon: 'people', color: 'danger', route: '/users' },
    { name: 'Inventory', icon: 'box-seam', color: 'secondary', route: '/inventory' },
    { name: 'In‑Store Sales', icon: 'credit-card', color: 'info', route: '/sales' },
    { name: 'Promotions', icon: 'megaphone', color: 'primary', route: '/promotions' },
    { name: 'Tools', icon: 'gear', color: 'dark', route: '/tools' },
  ];

  return (
    <div className="pos-screen">
      <div className="pos-display">
        <h3 className="text-center fw-bold mb-4">National Retail POS</h3>
        <div className="row g-4">
          {menu.map((item, idx) => (
            <div className="col-md-3" key={idx}>
              <div 
                className="card menu-card text-center p-4" 
                style={{ cursor: 'pointer' }}
                onClick={() => showNotification(`${item.name} clicked`, 'info')}
              >
                <i className={`bi bi-${item.icon} fs-2 text-${item.color}`}></i>
                <p className="mt-2">{item.name}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="footer-base mt-3">© 2026 National Retail Solutions</div>
    </div>
  );
};

export default POSScreen;
