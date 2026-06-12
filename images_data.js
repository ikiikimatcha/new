<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>IKI IKI MATCHA — Admin</title>
<link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600&display=swap" rel="stylesheet">
<style>
*{box-sizing:border-box;margin:0;padding:0}
:root{--green:#267a38;--green-l:#e8f5e3;--cream:#FAFAF7;--warm:#F5F0E8;--text:#1a1a1a;--muted:#6b7280;--border:#e5e7eb;--danger:#dc2626;--warn:#d97706;}
body{font-family:'DM Sans',sans-serif;background:#f3f4f6;color:var(--text);}
/* LOGIN */
.login-wrap{min-height:100vh;display:flex;align-items:center;justify-content:center;background:#fff;}
.login-box{background:#fff;border:1px solid var(--border);border-radius:16px;padding:36px 28px;width:min(100%,360px);text-align:center;box-shadow:0 4px 24px rgba(0,0,0,.08);}
.login-logo{font-size:22px;font-weight:600;color:var(--green);margin-bottom:2px;}
.login-sub{font-size:13px;color:var(--muted);margin-bottom:24px;}
/* LAYOUT */
.wrap{display:flex;min-height:100vh;}
.sidebar{width:220px;background:#fff;border-right:1px solid var(--border);flex-shrink:0;display:flex;flex-direction:column;position:fixed;top:0;bottom:0;overflow-y:auto;z-index:10;}
.sidebar-logo{padding:18px 18px 14px;border-bottom:1px solid var(--border);}
.sidebar-logo-name{font-size:14px;font-weight:600;color:var(--green);}
.sidebar-logo-sub{font-size:11px;color:var(--muted);}
.nav-item{display:flex;align-items:center;gap:10px;padding:10px 18px;font-size:13px;color:var(--muted);cursor:pointer;border:none;background:none;width:100%;font-family:'DM Sans',sans-serif;transition:all .15s;}
.nav-item:hover{background:#f9fafb;color:var(--text);}
.nav-item.active{background:var(--green-l);color:var(--green);font-weight:500;}
.nav-icon{font-size:15px;width:18px;text-align:center;}
.sidebar-bottom{margin-top:auto;padding:14px 18px;border-top:1px solid var(--border);}
.main{flex:1;margin-left:220px;padding:24px;overflow-y:auto;}
/* PANELS */
.panel{display:none;} .panel.active{display:block;}
.panel-header{display:flex;justify-content:space-between;align-items:center;margin-bottom:20px;}
.panel-title{font-size:20px;font-weight:600;}
/* CARDS */
.card{background:#fff;border-radius:12px;border:1px solid var(--border);padding:18px;margin-bottom:14px;}
.card-title{font-size:14px;font-weight:600;margin-bottom:14px;color:var(--text);}
/* STATS */
.stats-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:12px;margin-bottom:20px;}
.stat-card{background:#fff;border-radius:12px;border:1px solid var(--border);padding:16px;}
.stat-label{font-size:11px;color:var(--muted);text-transform:uppercase;letter-spacing:.06em;margin-bottom:6px;}
.stat-value{font-size:24px;font-weight:700;}
.stat-sub{font-size:12px;color:var(--green);margin-top:3px;}
/* TABLE */
.tbl-wrap{overflow-x:auto;}
table{width:100%;border-collapse:collapse;font-size:13px;}
th{text-align:left;padding:8px 12px;border-bottom:2px solid var(--border);font-size:11px;text-transform:uppercase;letter-spacing:.06em;color:var(--muted);font-weight:500;}
td{padding:10px 12px;border-bottom:1px solid var(--border);vertical-align:top;}
tr:last-child td{border-bottom:none;}
/* FORMS */
.form-group{margin-bottom:12px;}
.form-label{font-size:11px;font-weight:600;text-transform:uppercase;letter-spacing:.06em;color:var(--muted);display:block;margin-bottom:4px;}
.form-input{border:1px solid var(--border);border-radius:8px;padding:9px 12px;font-size:13px;font-family:'DM Sans',sans-serif;width:100%;}
.form-input:focus{outline:none;border-color:var(--green);}
textarea.form-input{resize:vertical;min-height:70px;}
.form-row{display:grid;grid-template-columns:1fr 1fr;gap:12px;}
.form-row.cols3{grid-template-columns:1fr 1fr 1fr;}
select.form-input{background:#fff;}
/* BUTTONS */
.btn{border:none;border-radius:8px;padding:9px 18px;font-size:13px;cursor:pointer;font-family:'DM Sans',sans-serif;font-weight:500;}
.btn-green{background:var(--green);color:#fff;}
.btn-green:hover{opacity:.9;}
.btn-danger{background:var(--danger);color:#fff;}
.btn-outline{background:#fff;border:1px solid var(--border);color:var(--text);}
.btn-sm{padding:5px 12px;font-size:12px;}
.btn-icon{padding:5px 8px;font-size:14px;}
/* BADGES */
.badge{display:inline-flex;align-items:center;gap:3px;padding:3px 8px;border-radius:8px;font-size:11px;font-weight:500;}
.badge-green{background:#dcfce7;color:#166534;}
.badge-yellow{background:#fef3c7;color:#92400e;}
.badge-red{background:#fee2e2;color:#991b1b;}
.badge-blue{background:#dbeafe;color:#1e40af;}
/* STATUS SELECT */
.status-select{border:1px solid var(--border);border-radius:6px;padding:4px 8px;font-size:12px;font-family:'DM Sans',sans-serif;background:#fff;cursor:pointer;}
/* TABS */
.tab-bar{display:flex;gap:4px;background:#f3f4f6;border-radius:10px;padding:4px;margin-bottom:16px;}
.tab{flex:1;padding:7px;font-size:12px;text-align:center;cursor:pointer;border-radius:7px;border:none;background:none;font-family:'DM Sans',sans-serif;color:var(--muted);}
.tab.active{background:#fff;color:var(--green);font-weight:500;box-shadow:0 1px 4px rgba(0,0,0,.08);}
/* CHART */
.chart-wrap{display:flex;align-items:flex-end;gap:4px;height:90px;padding:8px 0;}
.chart-bar{flex:1;background:var(--green);border-radius:4px 4px 0 0;min-height:4px;transition:height .3s;}
.chart-labels{display:flex;gap:4px;}
.chart-lbl{flex:1;font-size:9px;text-align:center;color:var(--muted);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}
/* MENU EDITOR */
.product-row{display:flex;align-items:center;gap:10px;padding:10px 0;border-bottom:1px solid var(--border);}
.product-row:last-child{border-bottom:none;}
.product-row-img{width:44px;height:44px;border-radius:8px;object-fit:cover;background:#f0ebe0;flex-shrink:0;display:flex;align-items:center;justify-content:center;font-size:20px;}
.product-row-info{flex:1;min-width:0;}
.product-row-name{font-size:13px;font-weight:500;}
.product-row-price{font-size:12px;color:var(--green);}
.product-row-actions{display:flex;gap:5px;flex-shrink:0;}
/* UPLOAD */
.upload-zone{border:2px dashed var(--border);border-radius:10px;padding:20px;text-align:center;cursor:pointer;transition:border-color .2s;}
.upload-zone:hover{border-color:var(--green);}
/* PROMO */
.promo-row{display:flex;align-items:center;gap:12px;padding:10px 0;border-bottom:1px solid var(--border);}
.promo-code{font-family:monospace;font-size:14px;font-weight:700;color:var(--green);}
.promo-detail{flex:1;font-size:12px;color:var(--muted);}
/* HOURS */
.hours-row{display:flex;align-items:center;gap:12px;padding:8px 0;border-bottom:1px solid var(--border);}
.hours-day{width:60px;font-size:13px;font-weight:500;}
.toggle{position:relative;width:38px;height:20px;cursor:pointer;}
.toggle input{display:none;}
.toggle-track{position:absolute;inset:0;background:#d1d5db;border-radius:10px;transition:.25s;}
.toggle-thumb{position:absolute;top:2px;left:2px;width:16px;height:16px;background:#fff;border-radius:50%;transition:.25s;box-shadow:0 1px 3px rgba(0,0,0,.2);}
.toggle input:checked~.toggle-track{background:var(--green);}
.toggle input:checked~.toggle-thumb{transform:translateX(18px);}
.time-input{border:1px solid var(--border);border-radius:6px;padding:5px 8px;font-size:12px;width:80px;}
/* DESIGN TABS */
.design-section{border:1px solid var(--border);border-radius:10px;padding:16px;margin-bottom:12px;}
.design-section-title{font-size:13px;font-weight:600;margin-bottom:12px;color:var(--text);}
.color-row{display:flex;align-items:center;gap:12px;margin-bottom:10px;}
.color-swatch{width:32px;height:32px;border-radius:6px;border:1px solid var(--border);cursor:pointer;}
/* ANALYTICS */
.analytics-filter{display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin-bottom:16px;}
.summary-table td{font-size:13px;} .summary-table th{font-size:11px;}
/* MOBILE SIDEBAR */
.mobile-nav-toggle{display:none;position:fixed;bottom:20px;left:20px;z-index:50;background:var(--green);color:#fff;border:none;border-radius:50%;width:44px;height:44px;font-size:20px;cursor:pointer;box-shadow:0 4px 12px rgba(0,0,0,.2);}
@media(max-width:768px){
  .sidebar{transform:translateX(-100%);transition:transform .3s;}
  .sidebar.open{transform:translateX(0);}
  .main{margin-left:0;}
  .mobile-nav-toggle{display:flex;align-items:center;justify-content:center;}
  .form-row,.form-row.cols3{grid-template-columns:1fr;}
  .stats-grid{grid-template-columns:1fr 1fr;}
}
.toast{position:fixed;bottom:24px;right:24px;background:#1a1a1a;color:#fff;padding:10px 20px;border-radius:10px;font-size:13px;z-index:999;opacity:0;transition:all .3s;pointer-events:none;}
.toast.show{opacity:1;}
/* MODAL */
.modal-bg{position:fixed;inset:0;background:rgba(0,0,0,.5);z-index:500;display:flex;align-items:center;justify-content:center;padding:16px;}
.modal-box{background:#fff;border-radius:16px;padding:24px;width:min(100%,560px);max-height:90vh;overflow-y:auto;}
.modal-title{font-size:18px;font-weight:600;margin-bottom:18px;}
.modal-footer{display:flex;justify-content:flex-end;gap:8px;margin-top:16px;}
</style>
</head>
<body>

<!-- LOGIN -->
<div id="loginScreen" class="login-wrap">
  <div class="login-box">
    <div class="login-logo">🍵 IKI IKI MATCHA</div>
    <div class="login-sub">Admin Dashboard</div>
    <div style="margin-bottom:12px">
      <input class="form-input" id="adminPass" type="password" placeholder="Admin password" onkeydown="if(event.key==='Enter')doLogin()">
    </div>
    <button class="btn btn-green" style="width:100%" onclick="doLogin()">Login</button>
    <div id="loginErr" style="font-size:12px;color:var(--danger);margin-top:8px"></div>
    <div style="font-size:11px;color:var(--muted);margin-top:14px">Default: <strong>ikiiki2025</strong></div>
  </div>
</div>

<!-- ADMIN APP -->
<div id="adminApp" style="display:none" class="wrap">

  <!-- SIDEBAR -->
  <div class="sidebar" id="sidebar">
    <div class="sidebar-logo">
      <div class="sidebar-logo-name">IKI IKI MATCHA</div>
      <div class="sidebar-logo-sub">Admin Dashboard</div>
    </div>
    <button class="nav-item active" onclick="showPanel('dashboard',this)"><span class="nav-icon">📊</span> Dashboard</button>
    <button class="nav-item" onclick="showPanel('orders',this)"><span class="nav-icon">📋</span> Orders</button>
    <button class="nav-item" onclick="showPanel('analytics',this)"><span class="nav-icon">📈</span> Analytics</button>
    <button class="nav-item" onclick="showPanel('menu',this)"><span class="nav-icon">🍵</span> Menu</button>
    <button class="nav-item" onclick="showPanel('categories',this)"><span class="nav-icon">🗂️</span> Categories</button>
    <button class="nav-item" onclick="showPanel('promos',this)"><span class="nav-icon">🎟️</span> Promo Codes</button>
    <button class="nav-item" onclick="showPanel('design',this)"><span class="nav-icon">🎨</span> Design</button>
    <button class="nav-item" onclick="showPanel('hours',this)"><span class="nav-icon">🕐</span> Hours & Pickup</button>
    <button class="nav-item" onclick="showPanel('settings',this)"><span class="nav-icon">⚙️</span> Settings</button>
    <div class="sidebar-bottom">
      <a href="index.html" target="_blank" style="font-size:12px;color:var(--green);text-decoration:none;display:block;margin-bottom:8px">↗ View Storefront</a>
      <button onclick="doLogout()" style="font-size:12px;color:var(--muted);background:none;border:none;cursor:pointer;font-family:'DM Sans',sans-serif">← Logout</button>
    </div>
  </div>

  <div class="main">

    <!-- DASHBOARD -->
    <div class="panel active" id="panel-dashboard">
      <div class="panel-header"><div class="panel-title">Dashboard</div></div>
      <div class="stats-grid" id="statsGrid"></div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:14px;margin-bottom:14px">
        <div class="card"><div class="card-title">Sales This Week</div><div id="weekChart"></div></div>
        <div class="card"><div class="card-title">Recent Orders</div><div id="recentOrders"></div></div>
      </div>
    </div>

    <!-- ORDERS -->
    <div class="panel" id="panel-orders">
      <div class="panel-header">
        <div class="panel-title">Orders</div>
        <div style="display:flex;gap:8px;flex-wrap:wrap">
          <select class="form-input" id="orderFilter" onchange="renderOrders()" style="width:auto;padding:6px 10px">
            <option value="all">All</option><option value="pending">Pending</option><option value="confirmed">Confirmed</option><option value="cancelled">Cancelled</option>
          </select>
          <select class="form-input" id="paymentFilter" onchange="renderOrders()" style="width:auto;padding:6px 10px">
            <option value="all">All Payment</option><option value="unpaid">Unpaid</option><option value="paid">Paid</option>
          </select>
          <button class="btn btn-outline btn-sm" onclick="exportOrdersCSV()">Export CSV</button>
        </div>
      </div>
      <div class="card"><div class="tbl-wrap">
        <table><thead><tr>
          <th>Order</th><th>Customer</th><th>Items</th><th>Total</th><th>Pickup</th>
          <th>Status</th><th>Payment</th><th>Fulfillment</th><th>Actions</th>
        </tr></thead><tbody id="ordersTbody"></tbody></table>
      </div></div>
    </div>

    <!-- ANALYTICS -->
    <div class="panel" id="panel-analytics">
      <div class="panel-header"><div class="panel-title">Order Analytics</div></div>
      <div class="card">
        <div class="card-title">Date Range & Filter</div>
        <div class="analytics-filter">
          <div>
            <div class="form-label">From</div>
            <input type="date" class="form-input" id="analyticsFrom" style="width:auto">
          </div>
          <div>
            <div class="form-label">To</div>
            <input type="date" class="form-input" id="analyticsTo" style="width:auto">
          </div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;align-self:flex-end">
            <button class="btn btn-outline btn-sm" onclick="setAnalyticsPreset(7)">Last 7d</button>
            <button class="btn btn-outline btn-sm" onclick="setAnalyticsPreset(30)">Last 30d</button>
            <button class="btn btn-outline btn-sm" onclick="setAnalyticsPreset(90)">Last 90d</button>
            <button class="btn btn-green btn-sm" onclick="renderAnalytics()">Run Report</button>
          </div>
        </div>
      </div>
      <div id="analyticsResults"></div>
    </div>

    <!-- MENU -->
    <div class="panel" id="panel-menu">
      <div class="panel-header">
        <div class="panel-title">Menu</div>
        <button class="btn btn-green btn-sm" onclick="openProductModal()">+ Add Product</button>
      </div>
      <div class="tab-bar" id="menuTabBar"></div>
      <div id="menuTabContent"></div>
    </div>

    <!-- CATEGORIES -->
    <div class="panel" id="panel-categories">
      <div class="panel-header">
        <div class="panel-title">Categories</div>
        <button class="btn btn-green btn-sm" onclick="openCatModal()">+ Add Category</button>
      </div>
      <div id="categoriesList"></div>
    </div>

    <!-- PROMOS -->
    <div class="panel" id="panel-promos">
      <div class="panel-header"><div class="panel-title">Promo Codes</div></div>
      <div class="card">
        <div class="card-title">Create New Code</div>
        <div class="form-row">
          <div class="form-group"><label class="form-label">Code</label><input class="form-input" id="newCode" placeholder="SUMMER25" style="text-transform:uppercase"></div>
          <div class="form-group"><label class="form-label">Discount ($)</label><input class="form-input" id="newDisc" type="number" step="0.5" min="0.1" placeholder="1.00"></div>
        </div>
        <div class="form-row">
          <div class="form-group"><label class="form-label">Min Order ($) (optional)</label><input class="form-input" id="newMinOrder" type="number" step="0.5" min="0" placeholder="0 = no minimum"></div>
          <div class="form-group"><label class="form-label">Description</label><input class="form-input" id="newDesc" placeholder="e.g. $1 off summer special"></div>
        </div>
        <button class="btn btn-green" onclick="createPromo()">Create Promo Code</button>
      </div>
      <div class="card">
        <div class="card-title">Active Codes</div>
        <div id="promosList"></div>
      </div>
      <div class="card">
        <div class="card-title">Batch Generate</div>
        <div class="form-row cols3">
          <div class="form-group"><label class="form-label">Prefix</label><input class="form-input" id="batchPfx" placeholder="FRIEND" style="text-transform:uppercase"></div>
          <div class="form-group"><label class="form-label">Count</label><input class="form-input" id="batchCnt" type="number" min="1" max="50" placeholder="10"></div>
          <div class="form-group"><label class="form-label">Discount ($)</label><input class="form-input" id="batchDisc" type="number" step="0.5" min="0.1" placeholder="1.00"></div>
        </div>
        <button class="btn btn-green" onclick="generateBatch()">Generate</button>
        <div id="batchResult" style="margin-top:12px"></div>
      </div>
    </div>

    <!-- DESIGN -->
    <div class="panel" id="panel-design">
      <div class="panel-header"><div class="panel-title">Design & Appearance</div></div>
      <div class="tab-bar">
        <button class="tab active" onclick="showDesignTab('storefront',this)">Storefront</button>
        <button class="tab" onclick="showDesignTab('checkout',this)">Checkout</button>
        <button class="tab" onclick="showDesignTab('appearance',this)">Appearance</button>
        <button class="tab" onclick="showDesignTab('popup',this)">Popup</button>
      </div>
      <div id="designTabContent"></div>
    </div>

    <!-- HOURS -->
    <div class="panel" id="panel-hours">
      <div class="panel-header"><div class="panel-title">Hours & Pickup</div></div>
      <div class="card">
        <div class="card-title">Operating Hours</div>
        <div id="hoursEditor"></div>
        <button class="btn btn-green" style="margin-top:14px" onclick="saveHours()">Save Hours</button>
      </div>
      <div class="card">
        <div class="card-title">Pickup Settings</div>
        <div class="form-group"><label class="form-label">Slot Interval</label>
          <select class="form-input" id="pickupInterval" style="width:auto">
            <option value="15">Every 15 min</option><option value="30" selected>Every 30 min</option><option value="60">Every 60 min</option>
          </select>
        </div>
        <button class="btn btn-green" onclick="savePickupSettings()">Save</button>
      </div>
      <div class="card">
        <div class="card-title">PayNow QR Code</div>
        <div class="upload-zone" onclick="document.getElementById('qrUpload').click()">
          <input type="file" id="qrUpload" accept="image/*" style="display:none" onchange="previewQR(this)">
          <div style="font-size:28px;margin-bottom:6px">📱</div>
          <div style="font-size:13px;color:var(--muted)">Click to upload QR code</div>
          <img id="qrPreview" style="display:none;margin-top:10px;max-height:160px;border-radius:8px;">
        </div>
        <button class="btn btn-green" style="margin-top:10px" onclick="saveQR()">Save QR</button>
      </div>
      <div class="card">
        <div class="card-title">Pickup Point Photo</div>
        <p style="font-size:13px;color:var(--muted);margin-bottom:10px">Shown on checkout payment screen so customers know where to find you.</p>
        <div class="upload-zone" onclick="document.getElementById('pickupPhoto').click()">
          <input type="file" id="pickupPhoto" accept="image/*" style="display:none" onchange="previewPickupPhoto(this)">
          <div style="font-size:24px;margin-bottom:6px">📍</div>
          <div style="font-size:13px;color:var(--muted)">Upload pickup point photo</div>
          <img id="pickupPhotoPreview" style="display:none;margin-top:10px;max-height:180px;border-radius:8px;">
        </div>
        <button class="btn btn-green" style="margin-top:10px" onclick="savePickupPhoto()">Save Photo</button>
      </div>
    </div>

    <!-- SETTINGS -->
    <div class="panel" id="panel-settings">
      <div class="panel-header"><div class="panel-title">Settings</div></div>
      <div class="card">
        <div class="card-title">WhatsApp Number</div>
        <div class="form-group"><label class="form-label">Number (without +65)</label>
          <input class="form-input" id="waNumber" placeholder="88669627">
        </div>
        <button class="btn btn-green" onclick="saveSetting('wa_number',document.getElementById('waNumber').value);showToast('Saved ✓')">Save</button>
      </div>
      <div class="card">
        <div class="card-title">Location URL</div>
        <div class="form-group"><label class="form-label">Google Maps URL</label>
          <input class="form-input" id="locationUrl" placeholder="https://maps.app.goo.gl/...">
        </div>
        <button class="btn btn-green" onclick="saveSetting('location_url',document.getElementById('locationUrl').value);showToast('Saved ✓')">Save</button>
      </div>
      <div class="card">
        <div class="card-title">Change Password</div>
        <div class="form-group"><label class="form-label">Current Password</label><input class="form-input" id="currPass" type="password"></div>
        <div class="form-group"><label class="form-label">New Password</label><input class="form-input" id="newPass" type="password"></div>
        <div class="form-group"><label class="form-label">Confirm New Password</label><input class="form-input" id="confPass" type="password"></div>
        <button class="btn btn-green" onclick="changePassword()">Update Password</button>
      </div>
      <div class="card">
        <div class="card-title" style="color:var(--danger)">Danger Zone</div>
        <button class="btn btn-danger" onclick="clearOrders()">Clear All Orders</button>
        <span style="font-size:12px;color:var(--muted);margin-left:10px">Cannot be undone</span>
      </div>
    </div>

  </div><!-- /main -->
</div><!-- /wrap -->

<!-- PRODUCT EDIT MODAL -->
<div id="productModal" style="display:none" class="modal-bg" onclick="if(event.target===this)closeProductModal()">
  <div class="modal-box">
    <div class="modal-title" id="productModalTitle">Add Product</div>
    <input type="hidden" id="editProductId">
    <div class="form-row">
      <div class="form-group"><label class="form-label">Name *</label><input class="form-input" id="editName" placeholder="Product name"></div>
      <div class="form-group"><label class="form-label">Price ($) *</label><input class="form-input" id="editPrice" type="number" step="0.5" min="0" placeholder="7.50"></div>
    </div>
    <div class="form-row">
      <div class="form-group"><label class="form-label">Category *</label><select class="form-input" id="editCategory"></select></div>
      <div class="form-group"><label class="form-label">Badges</label>
        <div style="display:flex;gap:8px;margin-top:4px">
          <label style="font-size:13px;display:flex;gap:4px;align-items:center"><input type="checkbox" id="badgeNew"> New</label>
          <label style="font-size:13px;display:flex;gap:4px;align-items:center"><input type="checkbox" id="badgeSeasonal"> Seasonal</label>
        </div>
      </div>
    </div>
    <div class="form-group"><label class="form-label">Description</label><textarea class="form-input" id="editDesc" placeholder="Short description of the product"></textarea></div>
    <div class="form-group">
      <label class="form-label">Product Image</label>
      <div class="upload-zone" onclick="document.getElementById('productImgUpload').click()">
        <input type="file" id="productImgUpload" accept="image/*" style="display:none" onchange="previewProductImg(this)">
        <div id="productImgArea" style="font-size:28px">📷</div>
        <div style="font-size:12px;color:var(--muted);margin-top:4px">Click to upload image</div>
      </div>
    </div>
    <div style="margin-bottom:12px">
      <label style="font-size:13px;display:flex;gap:8px;align-items:center">
        <input type="checkbox" id="editSoldOut"> Mark as Sold Out
      </label>
    </div>

    <!-- OPTIONS -->
    <div class="card-title" style="margin-bottom:10px">Product Options (Milk, Sugar, etc.)</div>
    <div id="optionsEditor"></div>
    <button class="btn btn-outline btn-sm" onclick="addOption()" style="margin-bottom:16px">+ Add Option Group</button>

    <div class="modal-footer">
      <button class="btn btn-outline" onclick="closeProductModal()">Cancel</button>
      <button class="btn btn-green" onclick="saveProduct()">Save Product</button>
    </div>
  </div>
</div>

<!-- CATEGORY MODAL -->
<div id="catModal" style="display:none" class="modal-bg" onclick="if(event.target===this)closeCatModal()">
  <div class="modal-box" style="max-width:440px">
    <div class="modal-title" id="catModalTitle">Add Category</div>
    <input type="hidden" id="editCatId">
    <div class="form-group"><label class="form-label">Name *</label><input class="form-input" id="editCatName" placeholder="e.g. Specialty Matcha"></div>
    <div class="form-group"><label class="form-label">Eyebrow Text</label><input class="form-input" id="editCatEyebrow" placeholder="e.g. Ceremonial Grade Only"></div>
    <div class="form-group"><label class="form-label">Subtitle</label><input class="form-input" id="editCatSubtitle" placeholder="Short description"></div>
    <div style="margin-bottom:12px">
      <label style="font-size:13px;display:flex;gap:8px;align-items:center"><input type="checkbox" id="editCatCombo"> This is the Combo Sets category</label>
    </div>
    <div class="modal-footer">
      <button class="btn btn-outline" onclick="closeCatModal()">Cancel</button>
      <button class="btn btn-green" onclick="saveCategory()">Save</button>
    </div>
  </div>
</div>

<button class="mobile-nav-toggle" onclick="document.getElementById('sidebar').classList.toggle('open')">☰</button>
<div class="toast" id="toast"></div>

<script>
// ════════════════════════════════════════════════
// AUTH
// ════════════════════════════════════════════════
function getPass(){return localStorage.getItem('ikiki_admin_pass')||'ikiiki2025';}
function doLogin(){
  const p=document.getElementById('adminPass').value;
  if(p===getPass()){
    document.getElementById('loginScreen').style.display='none';
    document.getElementById('adminApp').style.display='flex';
    initAdmin();
  } else document.getElementById('loginErr').textContent='Incorrect password.';
}
function doLogout(){location.reload();}
function changePassword(){
  const c=document.getElementById('currPass').value,n=document.getElementById('newPass').value,cf=document.getElementById('confPass').value;
  if(c!==getPass()){showToast('Current password incorrect');return;}
  if(n!==cf){showToast('Passwords do not match');return;}
  if(n.length<6){showToast('Min 6 characters');return;}
  localStorage.setItem('ikiki_admin_pass',n);showToast('Password updated ✓');
}

// ════════════════════════════════════════════════
// SETTINGS
// ════════════════════════════════════════════════
function getSetting(k,d){const v=localStorage.getItem('ikiki_'+k);return v!==null?v:d;}
function saveSetting(k,v){localStorage.setItem('ikiki_'+k,v);}
function getSettingJSON(k,d){try{return JSON.parse(localStorage.getItem('ikiki_'+k))||d;}catch(e){return d;}}

// ════════════════════════════════════════════════
// NAVIGATION
// ════════════════════════════════════════════════
function showPanel(id,btn){
  document.querySelectorAll('.panel').forEach(p=>p.classList.remove('active'));
  document.querySelectorAll('.nav-item').forEach(b=>b.classList.remove('active'));
  document.getElementById('panel-'+id).classList.add('active');
  if(btn) btn.classList.add('active');
  document.getElementById('sidebar').classList.remove('open');
  const renderers={dashboard:renderDashboard,orders:renderOrders,analytics:initAnalytics,menu:renderMenuPanel,categories:renderCategoriesPanel,promos:renderPromos,design:renderDesign,hours:renderHours,settings:loadSettings};
  if(renderers[id]) renderers[id]();
}

// ════════════════════════════════════════════════
// DATA
// ════════════════════════════════════════════════
function getOrders(){try{return JSON.parse(localStorage.getItem('ikiki_orders'))||[];}catch(e){return[];}}
function saveOrders(o){localStorage.setItem('ikiki_orders',JSON.stringify(o));}
function getPromoCodes(){try{return JSON.parse(localStorage.getItem('ikiki_promos'))||{};}catch(e){return{};}}
function savePromoCodes(p){localStorage.setItem('ikiki_promos',JSON.stringify(p));}
function getMenuData(){
  const saved=localStorage.getItem('ikiki_menu_v2');
  if(saved)try{return JSON.parse(saved);}catch(e){}
  return {
    categories:[
      {id:'combo',name:'Combo Sets',eyebrow:'Save More',subtitle:'Mix & match any drink + dessert and save $0.50.',type:'combo'},
      {id:'matcha',name:'Specialty Matcha',eyebrow:'Ceremonial Grade Only',subtitle:'Made with 100% ceremonial-grade matcha.'},
      {id:'hojicha',name:'Specialty Hojicha',eyebrow:'Roasted. Warm. Comforting.',subtitle:'Deep, roasty hojicha with our signature cloud foam.'},
      {id:'coffee',name:'Specialty Coffee',eyebrow:'Dalgona & Beyond',subtitle:'Specialty coffee with our signature cloud foam.'},
      {id:'desserts',name:'Desserts',eyebrow:'House-Made',subtitle:'Crafted in-house. Best paired with a latte.'},
      {id:'bottled',name:'Bottled Lattes',eyebrow:'Sip On The Go',subtitle:'350ml. No ice dilution. Keep refrigerated.'},
    ],
    promoSections:[{id:'promo1',title:'Summer Promotion',tag:'☀️ Limited Time',desc:'Fresh summer drops.',productIds:[]}],
    products:[
      {id:'m1',catId:'matcha',name:'Pistachio Cloud Matcha Latte',desc:'Nutty and creamy pistachio cloud foam.',price:7.5,badge:['new'],img:null,options:[
        {id:'o1',name:'Choice of Lactose-Free Milk',required:true,choices:[{id:'c1',label:'Rokeby Fitmilk (High Protein Fresh Milk)',price:0},{id:'c2',label:'Oat Milk',price:0}]},
        {id:'o2',name:'Sugar Level',required:true,choices:[{id:'s1',label:'Normal Sugar',price:0},{id:'s2',label:'Less Sugar',price:0}]},
        {id:'o3',name:'Bottled Latte (350ml, Double the drink, No ice, No dilution)',required:true,choices:[{id:'b1',label:'Yes',price:5},{id:'b2',label:'No',price:0}]},
      ]},
      {id:'m2',catId:'matcha',name:'Cookie Butter Cloud Matcha Latte',desc:'Crunchy caramel cookie crumbs with homemade cookie butter syrup.',price:7.5,badge:[],img:null,options:[]},
      {id:'m3',catId:'matcha',name:'Strawberry Cloud Matcha Latte',desc:'Made with homemade strawberry purée and fluffy cold foam.',price:7.5,badge:[],img:'peaches_cream_matcha',options:[]},
      {id:'m4',catId:'matcha',name:'Maple Sea Salt Cloud Matcha Latte',desc:'Rich maple syrup with toasty sweetness and a touch of sea salt.',price:7.5,badge:[],img:null,options:[]},
      {id:'m5',catId:'matcha',name:'Double Double Matcha Latte',desc:'Matcha latte topped with matcha cream.',price:7.5,badge:[],img:null,options:[]},
      {id:'m6',catId:'matcha',name:'IKI IKI 7G Matcha Latte',desc:'7g of ceremonial matcha for the most vibrant sip.',price:7.5,badge:[],img:null,options:[]},
      {id:'m7',catId:'matcha',name:'Mango Peach Please Matcha Latte',desc:'Tropical mango and peach layered with vibrant ceremonial matcha.',price:7.5,badge:['new'],img:null,options:[]},
      {id:'h1',catId:'hojicha',name:'Bueno Cloud Hojicha Latte',desc:'Rich hazelnut cloud foam over a toasty hojicha latte.',price:7.5,badge:['new'],img:'bueno_cloud_hojicha',options:[]},
      {id:'h2',catId:'hojicha',name:'Salted Maple Hojicha Latte',desc:'Warm hojicha meets rich maple syrup and sea salt cold foam.',price:7.5,badge:['new'],img:'salted_maple_hojicha',options:[]},
      {id:'c1',catId:'coffee',name:'Bueno Cloud Dalgona Latte',desc:'Dreamy hazelnut cloud over whipped dalgona coffee.',price:5.5,badge:['new'],img:'bueno_cloud_dalgona',options:[]},
      {id:'c2',catId:'coffee',name:'Cookie Butter Dalgona Latte',desc:'Fluffy dalgona topped with cookie butter cream.',price:5.5,badge:[],img:null,options:[]},
      {id:'c3',catId:'coffee',name:'Dalgona Tiramisu Latte',desc:'Creamy coffee cloud topped with salted cheese foam.',price:5.5,badge:[],img:null,options:[]},
      {id:'d1',catId:'desserts',name:'Nutella Bueno Tiramisu',desc:'Layers of Nutella-soaked sponge, Kinder Bueno crunch, and mascarpone cream. Serves 3–4.',price:15,badge:['new'],img:'nutella_bueno_tiramisu',options:[]},
      {id:'d2',catId:'desserts',name:'Signature Tiramisu',desc:'Rich, creamy and perfected for 3–4 pax. Contains alcohol.',price:15,badge:[],img:null,options:[]},
      {id:'d3',catId:'desserts',name:'Matcha Cookie Butter Tiramisu',desc:'Caramel cookie butter biscuits layered with matcha mascarpone cream.',price:15,badge:['seasonal'],img:null,options:[]},
      {id:'bl1',catId:'bottled',name:'Bottled Barista Lattes',desc:'All your favourite IKI IKI flavours, bottled fresh. Keep refrigerated.',price:8.5,badge:['new'],img:null,options:[]},
    ]
  };
}
function saveMenuData(d){localStorage.setItem('ikiki_menu_v2',JSON.stringify(d));}
const fmt=n=>'$'+n.toFixed(2);

// ════════════════════════════════════════════════
// DASHBOARD
// ════════════════════════════════════════════════
function renderDashboard(){
  const orders=getOrders(), now=new Date();
  const today=now.toDateString();
  const todayO=orders.filter(o=>new Date(o.createdAt).toDateString()===today);
  const week7=new Date(now-7*864e5);
  const weekO=orders.filter(o=>new Date(o.createdAt)>=week7);
  const month30=new Date(now-30*864e5);
  const monthO=orders.filter(o=>new Date(o.createdAt)>=month30);
  const sum=arr=>arr.reduce((s,o)=>s+o.total,0);
  document.getElementById('statsGrid').innerHTML=`
    <div class="stat-card"><div class="stat-label">Today's Sales</div><div class="stat-value">${fmt(sum(todayO))}</div><div class="stat-sub">${todayO.length} orders</div></div>
    <div class="stat-card"><div class="stat-label">This Week</div><div class="stat-value">${fmt(sum(weekO))}</div><div class="stat-sub">${weekO.length} orders</div></div>
    <div class="stat-card"><div class="stat-label">This Month</div><div class="stat-value">${fmt(sum(monthO))}</div><div class="stat-sub">${monthO.length} orders</div></div>
    <div class="stat-card"><div class="stat-label">All Time</div><div class="stat-value">${fmt(sum(orders))}</div><div class="stat-sub">${orders.length} total orders</div></div>
    <div class="stat-card"><div class="stat-label">Customers</div><div class="stat-value">${new Set(orders.map(o=>o.phone)).size}</div><div class="stat-sub">Unique</div></div>
    <div class="stat-card"><div class="stat-label">Pending</div><div class="stat-value">${orders.filter(o=>o.status==='pending').length}</div><div class="stat-sub">To confirm</div></div>
  `;
  const days=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
  const wd=[];
  for(let i=6;i>=0;i--){const d=new Date(now);d.setDate(now.getDate()-i);const ds=d.toDateString();wd.push({l:days[d.getDay()],s:orders.filter(o=>new Date(o.createdAt).toDateString()===ds).reduce((s,o)=>s+o.total,0)});}
  const mx=Math.max(...wd.map(d=>d.s),1);
  document.getElementById('weekChart').innerHTML=`
    <div class="chart-wrap">${wd.map(d=>`<div class="chart-bar" style="height:${Math.max(4,(d.s/mx)*100)}%" title="${fmt(d.s)}"></div>`).join('')}</div>
    <div class="chart-labels">${wd.map(d=>`<div class="chart-lbl">${d.l}</div>`).join('')}</div>`;
  const recent=orders.slice().reverse().slice(0,5);
  document.getElementById('recentOrders').innerHTML=recent.length?recent.map(o=>`
    <div style="display:flex;justify-content:space-between;padding:8px 0;border-bottom:1px solid var(--border);font-size:13px">
      <div><strong>${o.name}</strong><div style="font-size:11px;color:var(--muted)">${o.id}</div></div>
      <div style="text-align:right"><div>${fmt(o.total)}</div><span class="badge badge-${o.status==='confirmed'?'green':o.status==='cancelled'?'red':'yellow'}">${o.status}</span></div>
    </div>`).join(''):'<div style="color:var(--muted);font-size:13px">No orders yet.</div>';
}

// ════════════════════════════════════════════════
// ORDERS
// ════════════════════════════════════════════════
function renderOrders(){
  let orders=getOrders();
  const sf=document.getElementById('orderFilter')?.value||'all';
  const pf=document.getElementById('paymentFilter')?.value||'all';
  if(sf!=='all') orders=orders.filter(o=>o.status===sf);
  if(pf!=='all') orders=orders.filter(o=>o.payment===pf||(pf==='unpaid'&&!o.payment));
  orders=orders.slice().reverse();
  const statusBadge=(s)=>{
    const m={confirmed:'green',cancelled:'red',pending:'yellow'};
    return `<span class="badge badge-${m[s]||'yellow'}">${s||'pending'}</span>`;
  };
  document.getElementById('ordersTbody').innerHTML=orders.length?orders.map(o=>`
    <tr>
      <td><code style="font-size:11px">${o.id}</code><div style="font-size:11px;color:var(--muted)">${new Date(o.createdAt).toLocaleDateString()}</div></td>
      <td><strong>${o.name}</strong><div style="font-size:11px;color:var(--muted)">${o.phone||''}</div></td>
      <td style="font-size:12px;max-width:200px">${(o.items||[]).map(i=>`${i.name} x${i.qty}`).join('<br>')}</td>
      <td><strong>${fmt(o.total)}</strong></td>
      <td style="font-size:12px">${o.pickupDate||'—'}<br>${o.pickupTime||''}</td>
      <td>
        <select class="status-select" onchange="setStatus('${o.id}','status',this.value)">
          <option ${!o.status||o.status==='pending'?'selected':''}  value="pending">Pending</option>
          <option ${o.status==='confirmed'?'selected':''} value="confirmed">Confirmed</option>
          <option ${o.status==='cancelled'?'selected':''} value="cancelled">Cancelled</option>
          <option ${o.status==='completed'?'selected':''} value="completed">Completed</option>
        </select>
      </td>
      <td>
        <select class="status-select" onchange="setStatus('${o.id}','payment',this.value)">
          <option ${!o.payment||o.payment==='unpaid'?'selected':''} value="unpaid">Unpaid</option>
          <option ${o.payment==='paid'?'selected':''} value="paid">Paid</option>
        </select>
      </td>
      <td>
        <select class="status-select" onchange="setStatus('${o.id}','fulfillment',this.value)">
          <option ${!o.fulfillment||o.fulfillment==='unfulfilled'?'selected':''} value="unfulfilled">Unfulfilled</option>
          <option ${o.fulfillment==='fulfilled'?'selected':''} value="fulfilled">Fulfilled</option>
        </select>
      </td>
      <td>
        <a href="https://wa.me/65${(o.phone||'').replace(/[^0-9]/g,'')}" target="_blank" class="btn btn-outline btn-sm" style="text-decoration:none;display:inline-block">💬 WA</a>
      </td>
    </tr>`).join(''):'<tr><td colspan="9" style="color:var(--muted);padding:20px;text-align:center">No orders found.</td></tr>';
}

function setStatus(id,field,val){
  const orders=getOrders();
  const o=orders.find(o=>o.id===id);
  if(o){o[field]=val;saveOrders(orders);showToast('Updated ✓');}
}

function exportOrdersCSV(){
  const orders=getOrders().slice().reverse();
  const rows=[['Order ID','Name','Phone','Items','Total','Pickup Date','Pickup Time','Bag','Status','Payment','Fulfillment','Created'],
    ...orders.map(o=>[o.id,o.name,o.phone,(o.items||[]).map(i=>`${i.name} x${i.qty}`).join('; '),o.total,o.pickupDate||'',o.pickupTime||'',o.bag||'',o.status||'pending',o.payment||'unpaid',o.fulfillment||'unfulfilled',new Date(o.createdAt).toLocaleString()])];
  downloadCSV(rows,'ikiiki_orders.csv');
}

// ════════════════════════════════════════════════
// ANALYTICS
// ════════════════════════════════════════════════
function initAnalytics(){
  const today=new Date();
  const d30=new Date(today-30*864e5);
  document.getElementById('analyticsFrom').value=d30.toISOString().split('T')[0];
  document.getElementById('analyticsTo').value=today.toISOString().split('T')[0];
  renderAnalytics();
}
function setAnalyticsPreset(days){
  const today=new Date(), from=new Date(today-days*864e5);
  document.getElementById('analyticsFrom').value=from.toISOString().split('T')[0];
  document.getElementById('analyticsTo').value=today.toISOString().split('T')[0];
  renderAnalytics();
}
function renderAnalytics(){
  const from=new Date(document.getElementById('analyticsFrom').value+'T00:00:00');
  const to=new Date(document.getElementById('analyticsTo').value+'T23:59:59');
  const orders=getOrders().filter(o=>{const d=new Date(o.createdAt);return d>=from&&d<=to;});
  const totalSales=orders.reduce((s,o)=>s+o.total,0);
  const completedOrders=orders.filter(o=>o.status!=='cancelled');
  const totalCompleted=completedOrders.length;
  const completedSales=completedOrders.reduce((s,o)=>s+o.total,0);
  const itemMap={};
  completedOrders.forEach(o=>(o.items||[]).forEach(i=>{
    if(!itemMap[i.name]) itemMap[i.name]={name:i.name,qty:0,revenue:0};
    itemMap[i.name].qty+=i.qty;
    itemMap[i.name].revenue+=i.price*i.qty;
  }));
  const items=Object.values(itemMap).sort((a,b)=>b.qty-a.qty);
  const cancelled=orders.filter(o=>o.status==='cancelled').length;
  const uniqueCustomers=new Set(completedOrders.map(o=>o.phone)).size;
  document.getElementById('analyticsResults').innerHTML=`
    <div class="stats-grid" style="margin-bottom:14px">
      <div class="stat-card"><div class="stat-label">Total Orders</div><div class="stat-value">${completedOrders.length}</div></div>
      <div class="stat-card"><div class="stat-label">Total Sales</div><div class="stat-value">${fmt(completedSales)}</div></div>
      <div class="stat-card"><div class="stat-label">Avg Order</div><div class="stat-value">${totalCompleted?fmt(completedSales/totalCompleted):'$0.00'}</div></div>
      <div class="stat-card"><div class="stat-label">Unique Customers</div><div class="stat-value">${uniqueCustomers}</div></div>
      <div class="stat-card"><div class="stat-label">Cancelled</div><div class="stat-value">${cancelled}</div></div>
    </div>
    <div class="card">
      <div class="card-title">Product Sales Summary</div>
      <div class="tbl-wrap"><table class="summary-table">
        <thead><tr><th>Product</th><th>Qty Sold</th><th>Revenue</th></tr></thead>
        <tbody>${items.length?items.map(i=>`<tr><td>${i.name}</td><td>${i.qty}</td><td>${fmt(i.revenue)}</td></tr>`).join(''):'<tr><td colspan="3" style="color:var(--muted);padding:20px;text-align:center">No completed orders in this range.</td></tr>'}</tbody>
      </table></div>
    </div>
    <div class="card">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px">
        <div class="card-title" style="margin-bottom:0">Orders in Range</div>
        <button class="btn btn-outline btn-sm" onclick="exportAnalyticsCSV()">Export CSV</button>
      </div>
      <div class="tbl-wrap"><table>
        <thead><tr><th>Order</th><th>Customer</th><th>Total</th><th>Pickup</th><th>Status</th><th>Payment</th></tr></thead>
        <tbody>${orders.slice().reverse().map(o=>`<tr>
          <td><code style="font-size:11px">${o.id}</code><div style="font-size:11px;color:var(--muted)">${new Date(o.createdAt).toLocaleDateString()}</div></td>
          <td>${o.name}</td><td>${fmt(o.total)}</td>
          <td style="font-size:12px">${o.pickupDate||'—'} ${o.pickupTime||''}</td>
          <td><span class="badge badge-${o.status==='confirmed'||o.status==='completed'?'green':o.status==='cancelled'?'red':'yellow'}">${o.status||'pending'}</span></td>
          <td><span class="badge badge-${o.payment==='paid'?'green':'yellow'}">${o.payment||'unpaid'}</span></td>
        </tr>`).join('')}</tbody>
      </table></div>
    </div>`;
}
function exportAnalyticsCSV(){
  const from=new Date(document.getElementById('analyticsFrom').value+'T00:00:00');
  const to=new Date(document.getElementById('analyticsTo').value+'T23:59:59');
  const orders=getOrders().filter(o=>{const d=new Date(o.createdAt);return d>=from&&d<=to;}).slice().reverse();
  const rows=[['Order ID','Customer','Phone','Items','Total','Pickup Date','Pickup Time','Status','Payment'],
    ...orders.map(o=>[o.id,o.name,o.phone,(o.items||[]).map(i=>`${i.name} x${i.qty}`).join('; '),o.total,o.pickupDate||'',o.pickupTime||'',o.status||'pending',o.payment||'unpaid'])];
  downloadCSV(rows,'ikiiki_analytics.csv');
}

// ════════════════════════════════════════════════
// MENU MANAGEMENT
// ════════════════════════════════════════════════
let currentMenuCat='matcha';
let editingOptions=[];
let productImgData=null;

function renderMenuPanel(){
  const data=getMenuData();
  const cats=data.categories.filter(c=>c.type!=='combo');
  // Tab bar
  document.getElementById('menuTabBar').innerHTML=cats.map((c,i)=>
    `<button class="tab ${i===0&&currentMenuCat===c.id||currentMenuCat===c.id?'active':''}" onclick="switchMenuTab('${c.id}',this)">${c.name}</button>`).join('');
  if(!cats.find(c=>c.id===currentMenuCat)) currentMenuCat=cats[0]?.id;
  renderMenuTabContent();
}
function switchMenuTab(catId,btn){
  currentMenuCat=catId;
  document.querySelectorAll('#menuTabBar .tab').forEach(t=>t.classList.remove('active'));
  if(btn) btn.classList.add('active');
  renderMenuTabContent();
}
function renderMenuTabContent(){
  const data=getMenuData();
  const products=data.products.filter(p=>p.catId===currentMenuCat);
  const cat=data.categories.find(c=>c.id===currentMenuCat);
  document.getElementById('menuTabContent').innerHTML=`
    <div class="card">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px">
        <div class="card-title" style="margin-bottom:0">${cat?.name||''}</div>
      </div>
      ${products.length?products.map(p=>`
        <div class="product-row">
          <div class="product-row-img">${p.img?`<img src="images/${p.img}.png" style="width:44px;height:44px;border-radius:8px;object-fit:cover" onerror="this.style.display='none'">`:getEmojiFor(p.name)}</div>
          <div class="product-row-info">
            <div class="product-row-name">${p.name} ${p.soldOut?'<span class="badge badge-red">Sold Out</span>':''} ${(p.badge||[]).map(b=>`<span class="badge badge-${b==='new'?'green':'yellow'}">${b}</span>`).join('')}</div>
            <div class="product-row-price">${fmt(p.price)} · ${(p.options||[]).length} option groups</div>
          </div>
          <div class="product-row-actions">
            <button class="btn btn-outline btn-sm" onclick="openProductModal('${p.id}')">Edit</button>
            <button class="btn btn-${p.soldOut?'green':'outline'} btn-sm" onclick="toggleSoldOut('${p.id}')">${p.soldOut?'Available':'Sold Out'}</button>
            <button class="btn btn-danger btn-sm" onclick="deleteProduct('${p.id}')">Del</button>
          </div>
        </div>`).join(''):'<div style="color:var(--muted);font-size:13px;padding:12px">No products in this category yet.</div>'}
    </div>`;
}
function getEmojiFor(n){return /matcha/i.test(n)?'🍵':/hojicha/i.test(n)?'🫖':/coffee|dalgona/i.test(n)?'☕':/tiramisu|dessert/i.test(n)?'🍰':'🥤';}

function toggleSoldOut(id){
  const data=getMenuData();
  const p=data.products.find(p=>p.id===id);
  if(p){p.soldOut=!p.soldOut;saveMenuData(data);renderMenuTabContent();showToast(p.soldOut?'Marked sold out':'Marked available');}
}
function deleteProduct(id){
  if(!confirm('Delete this product?')) return;
  const data=getMenuData();
  data.products=data.products.filter(p=>p.id!==id);
  saveMenuData(data);renderMenuTabContent();showToast('Product deleted');
}

// Product Modal
function openProductModal(id){
  const data=getMenuData();
  const p=id?data.products.find(x=>x.id===id):null;
  editingOptions=JSON.parse(JSON.stringify(p?.options||[]));
  productImgData=null;
  document.getElementById('productModalTitle').textContent=p?'Edit Product':'Add Product';
  document.getElementById('editProductId').value=id||'';
  document.getElementById('editName').value=p?.name||'';
  document.getElementById('editPrice').value=p?.price||'';
  document.getElementById('editDesc').value=p?.desc||'';
  document.getElementById('editSoldOut').checked=p?.soldOut||false;
  document.getElementById('badgeNew').checked=(p?.badge||[]).includes('new');
  document.getElementById('badgeSeasonal').checked=(p?.badge||[]).includes('seasonal');
  document.getElementById('productImgArea').innerHTML=p?.img?`<img src="images/${p.img}.png" style="max-height:80px;border-radius:6px" onerror="this.style.display='none'">`:'📷';

  // Populate category dropdown
  const catSel=document.getElementById('editCategory');
  catSel.innerHTML=data.categories.filter(c=>c.type!=='combo').map(c=>`<option value="${c.id}" ${p?.catId===c.id?'selected':''}>${c.name}</option>`).join('');
  if(!p) catSel.value=currentMenuCat;

  renderOptionsEditor();
  document.getElementById('productModal').style.display='flex';
}
function closeProductModal(){document.getElementById('productModal').style.display='none';}

function renderOptionsEditor(){
  document.getElementById('optionsEditor').innerHTML=editingOptions.map((opt,oi)=>`
    <div style="border:1px solid var(--border);border-radius:10px;padding:14px;margin-bottom:10px">
      <div style="display:flex;gap:8px;margin-bottom:10px">
        <input class="form-input" style="flex:1" value="${opt.name||''}" onchange="editingOptions[${oi}].name=this.value" placeholder="Option name (e.g. Sugar Level)">
        <label style="font-size:12px;display:flex;align-items:center;gap:4px;white-space:nowrap">
          <input type="checkbox" ${opt.required?'checked':''} onchange="editingOptions[${oi}].required=this.checked"> Required
        </label>
        <button class="btn btn-danger btn-sm" onclick="removeOption(${oi})">✕</button>
      </div>
      ${opt.choices.map((ch,ci)=>`
        <div style="display:flex;gap:6px;margin-bottom:6px;align-items:center">
          <input class="form-input" style="flex:1" value="${ch.label||''}" onchange="editingOptions[${oi}].choices[${ci}].label=this.value" placeholder="Choice label">
          <input class="form-input" style="width:80px" type="number" step="0.5" min="0" value="${ch.price||0}" onchange="editingOptions[${oi}].choices[${ci}].price=parseFloat(this.value)||0" placeholder="+$">
          <button class="btn btn-danger btn-sm" onclick="removeChoice(${oi},${ci})">✕</button>
        </div>`).join('')}
      <button class="btn btn-outline btn-sm" onclick="addChoice(${oi})">+ Add Choice</button>
    </div>`).join('');
}
function addOption(){
  editingOptions.push({id:'opt_'+Date.now(),name:'',required:false,choices:[{id:'ch_'+Date.now(),label:'',price:0}]});
  renderOptionsEditor();
}
function removeOption(oi){editingOptions.splice(oi,1);renderOptionsEditor();}
function addChoice(oi){editingOptions[oi].choices.push({id:'ch_'+Date.now(),label:'',price:0});renderOptionsEditor();}
function removeChoice(oi,ci){editingOptions[oi].choices.splice(ci,1);renderOptionsEditor();}

function previewProductImg(input){
  const f=input.files[0]; if(!f) return;
  const r=new FileReader();
  r.onload=e=>{productImgData=e.target.result;document.getElementById('productImgArea').innerHTML=`<img src="${e.target.result}" style="max-height:80px;border-radius:6px">`; };
  r.readAsDataURL(f);
}

function saveProduct(){
  const id=document.getElementById('editProductId').value;
  const name=document.getElementById('editName').value.trim();
  const price=parseFloat(document.getElementById('editPrice').value);
  const catId=document.getElementById('editCategory').value;
  const desc=document.getElementById('editDesc').value.trim();
  const soldOut=document.getElementById('editSoldOut').checked;
  if(!name||!price||!catId){showToast('Please fill in name, price and category');return;}
  const badge=[];
  if(document.getElementById('badgeNew').checked) badge.push('new');
  if(document.getElementById('badgeSeasonal').checked) badge.push('seasonal');
  const data=getMenuData();
  let imgKey=id?data.products.find(p=>p.id===id)?.img:null;
  if(productImgData){
    imgKey='product_'+Date.now();
    localStorage.setItem('ikiki_img_'+imgKey,productImgData);
  }
  if(id){
    const idx=data.products.findIndex(p=>p.id===id);
    if(idx>=0) data.products[idx]={...data.products[idx],name,price,catId,desc,soldOut,badge,options:editingOptions,img:imgKey};
  } else {
    data.products.push({id:'p_'+Date.now(),name,price,catId,desc,soldOut,badge,img:imgKey,options:editingOptions});
  }
  saveMenuData(data);closeProductModal();renderMenuPanel();showToast('Product saved ✓');
}

// ════════════════════════════════════════════════
// CATEGORIES
// ════════════════════════════════════════════════
function renderCategoriesPanel(){
  const data=getMenuData();
  const el=document.getElementById('categoriesList');
  el.innerHTML=data.categories.map(cat=>`
    <div class="card" style="display:flex;align-items:center;gap:12px">
      <div style="flex:1">
        <div style="font-size:14px;font-weight:600">${cat.name} ${cat.type==='combo'?'<span class="badge badge-blue">Combo</span>':''}</div>
        <div style="font-size:12px;color:var(--muted)">${cat.eyebrow||''} · ${data.products.filter(p=>p.catId===cat.id).length} products</div>
      </div>
      <div style="display:flex;gap:6px">
        <button class="btn btn-outline btn-sm" onclick="openCatModal('${cat.id}')">Edit</button>
        ${cat.id!=='combo'?`<button class="btn btn-danger btn-sm" onclick="deleteCat('${cat.id}')">Del</button>`:''}
      </div>
    </div>`).join('');
}
function openCatModal(id){
  const data=getMenuData();
  const cat=id?data.categories.find(c=>c.id===id):null;
  document.getElementById('catModalTitle').textContent=cat?'Edit Category':'Add Category';
  document.getElementById('editCatId').value=id||'';
  document.getElementById('editCatName').value=cat?.name||'';
  document.getElementById('editCatEyebrow').value=cat?.eyebrow||'';
  document.getElementById('editCatSubtitle').value=cat?.subtitle||'';
  document.getElementById('editCatCombo').checked=cat?.type==='combo';
  document.getElementById('catModal').style.display='flex';
}
function closeCatModal(){document.getElementById('catModal').style.display='none';}
function saveCategory(){
  const id=document.getElementById('editCatId').value;
  const name=document.getElementById('editCatName').value.trim();
  if(!name){showToast('Please enter a name');return;}
  const eyebrow=document.getElementById('editCatEyebrow').value.trim();
  const subtitle=document.getElementById('editCatSubtitle').value.trim();
  const isCombo=document.getElementById('editCatCombo').checked;
  const data=getMenuData();
  if(id){
    const idx=data.categories.findIndex(c=>c.id===id);
    if(idx>=0) data.categories[idx]={...data.categories[idx],name,eyebrow,subtitle,type:isCombo?'combo':undefined};
  } else {
    data.categories.push({id:'cat_'+Date.now(),name,eyebrow,subtitle,type:isCombo?'combo':undefined});
  }
  saveMenuData(data);closeCatModal();renderCategoriesPanel();showToast('Category saved ✓');
}
function deleteCat(id){
  if(!confirm('Delete this category? Products in it will lose their category.')) return;
  const data=getMenuData();
  data.categories=data.categories.filter(c=>c.id!==id);
  saveMenuData(data);renderCategoriesPanel();showToast('Category deleted');
}

// ════════════════════════════════════════════════
// PROMOS
// ════════════════════════════════════════════════
function renderPromos(){
  const promos=getPromoCodes();
  document.getElementById('promosList').innerHTML=Object.entries(promos).length?Object.entries(promos).map(([code,p])=>`
    <div class="promo-row">
      <div class="promo-code">${code}</div>
      <div class="promo-detail">${p.desc}${p.minOrder?` · Min ${fmt(p.minOrder)}`:''}</div>
      <button class="btn btn-danger btn-sm" onclick="deletePromo('${code}')">Delete</button>
    </div>`).join(''):'<div style="color:var(--muted);font-size:13px">No promo codes yet.</div>';
}
function createPromo(){
  const code=document.getElementById('newCode').value.trim().toUpperCase();
  const disc=parseFloat(document.getElementById('newDisc').value);
  const desc=document.getElementById('newDesc').value.trim();
  const minOrder=parseFloat(document.getElementById('newMinOrder').value)||0;
  if(!code||!disc||!desc){showToast('Fill all fields');return;}
  const promos=getPromoCodes();
  promos[code]={discount:disc,type:'fixed',desc,minOrder};
  savePromoCodes(promos);renderPromos();
  ['newCode','newDisc','newDesc','newMinOrder'].forEach(id=>document.getElementById(id).value='');
  showToast('Promo created ✓');
}
function deletePromo(code){if(!confirm('Delete '+code+'?'))return;const p=getPromoCodes();delete p[code];savePromoCodes(p);renderPromos();showToast('Deleted');}
function generateBatch(){
  const pfx=document.getElementById('batchPfx').value.trim().toUpperCase();
  const cnt=parseInt(document.getElementById('batchCnt').value)||5;
  const disc=parseFloat(document.getElementById('batchDisc').value)||1;
  if(!pfx){showToast('Enter a prefix');return;}
  const promos=getPromoCodes();
  const codes=[];
  for(let i=0;i<cnt;i++){
    const c=pfx+Math.random().toString(36).slice(2,6).toUpperCase();
    promos[c]={discount:disc,type:'fixed',desc:`${pfx} batch — ${fmt(disc)} off`};
    codes.push(c);
  }
  savePromoCodes(promos);renderPromos();
  document.getElementById('batchResult').innerHTML=`<div style="background:var(--warm);border-radius:8px;padding:12px"><div style="font-size:12px;font-weight:600;margin-bottom:6px">Generated ${codes.length} codes:</div><div style="font-family:monospace;font-size:12px;line-height:1.8">${codes.join('<br>')}</div><button class="btn btn-outline btn-sm" style="margin-top:8px" onclick="navigator.clipboard.writeText('${codes.join('\\n')}').then(()=>showToast('Copied!'))">Copy All</button></div>`;
  showToast('Generated '+cnt+' codes ✓');
}

// ════════════════════════════════════════════════
// DESIGN
// ════════════════════════════════════════════════
let currentDesignTab='storefront';
function showDesignTab(tab,btn){
  currentDesignTab=tab;
  document.querySelectorAll('#panel-design .tab-bar .tab').forEach(t=>t.classList.remove('active'));
  if(btn) btn.classList.add('active');
  renderDesign();
}
function renderDesign(){
  const tab=currentDesignTab;
  if(tab==='storefront') renderStorefrontDesign();
  else if(tab==='checkout') renderCheckoutDesign();
  else if(tab==='appearance') renderAppearanceDesign();
  else if(tab==='popup') renderPopupDesign();
}

function renderStorefrontDesign(){
  document.getElementById('designTabContent').innerHTML=`
    <div class="design-section">
      <div class="design-section-title">Top Banner</div>
      <div class="form-group"><label class="form-label">Banner Text</label><input class="form-input" id="bannerText" value="${escHtml(getSetting('banner_text','🍵 Join our Telegram for the latest updates & drops → @ikiikimatcha'))}"></div>
      <div class="form-group"><label class="form-label">Banner URL (optional)</label><input class="form-input" id="bannerUrl" value="${escHtml(getSetting('banner_url','https://t.me/+0-iH33AXuuJiYzQ1'))}" placeholder="https://..."></div>
      <button class="btn btn-green" onclick="saveSetting('banner_text',document.getElementById('bannerText').value);saveSetting('banner_url',document.getElementById('bannerUrl').value);showToast('Saved ✓')">Save Banner</button>
    </div>
    <div class="design-section">
      <div class="design-section-title">Hero Section</div>
      <div class="form-group"><label class="form-label">Eyebrow Text (above title)</label><input class="form-input" id="heroEyebrow" value="${escHtml(getSetting('hero_eyebrow','Block 41 Sims Drive · Singapore'))}"></div>
      <div class="form-group"><label class="form-label">Main Title</label><input class="form-input" id="heroTitle" value="${escHtml(getSetting('hero_title','Creamiest, High Protein, Lactose-Free Matcha Lattes and Coffee!'))}"></div>
      <div class="form-group"><label class="form-label">Description</label><textarea class="form-input" id="heroDesc">${escHtml(getSetting('hero_desc','Made with ceremonial grade matcha only. No blends, no shortcuts.'))}</textarea></div>
      <div class="form-group"><label class="form-label">Hours Display Text</label><input class="form-input" id="hoursDisp" value="${escHtml(getSetting('hours_display','Wed–Sat · 11:30am–3:00pm'))}"></div>
      <button class="btn btn-green" onclick="
        saveSetting('hero_eyebrow',document.getElementById('heroEyebrow').value);
        saveSetting('hero_title',document.getElementById('heroTitle').value);
        saveSetting('hero_desc',document.getElementById('heroDesc').value);
        saveSetting('hours_display',document.getElementById('hoursDisp').value);
        showToast('Saved ✓')">Save Hero</button>
    </div>
    <div class="design-section">
      <div class="design-section-title">Promotional Sections</div>
      ${renderPromoSectionsEditor()}
    </div>`;
}

function renderPromoSectionsEditor(){
  const data=getMenuData();
  const products=data.products;
  return data.promoSections.map((ps,psi)=>{
    const opts=products.map(p=>`<option value="${p.id}" ${ps.productIds.includes(p.id)?'selected':''}>${p.name}</option>`).join('');
    return `<div style="border:1px solid var(--border);border-radius:8px;padding:12px;margin-bottom:10px">
      <div class="form-row" style="margin-bottom:8px">
        <div class="form-group"><label class="form-label">Section Title</label><input class="form-input" id="psTitle_${psi}" value="${escHtml(ps.title||'')}"></div>
        <div class="form-group"><label class="form-label">Tag</label><input class="form-input" id="psTag_${psi}" value="${escHtml(ps.tag||'')}"></div>
      </div>
      <div class="form-group"><label class="form-label">Description</label><input class="form-input" id="psDesc_${psi}" value="${escHtml(ps.desc||'')}"></div>
      <div class="form-group"><label class="form-label">Products to feature (select multiple)</label>
        <select class="form-input" multiple id="psProducts_${psi}" style="height:120px">${opts}</select></div>
      <button class="btn btn-green btn-sm" onclick="savePromoSection(${psi})">Save Section</button>
    </div>`;
  }).join('')+`<button class="btn btn-outline btn-sm" style="margin-top:6px" onclick="addPromoSection()">+ Add Promo Section</button>`;
}

function savePromoSection(psi){
  const data=getMenuData();
  const ps=data.promoSections[psi];
  ps.title=document.getElementById('psTitle_'+psi).value;
  ps.tag=document.getElementById('psTag_'+psi).value;
  ps.desc=document.getElementById('psDesc_'+psi).value;
  const sel=document.getElementById('psProducts_'+psi);
  ps.productIds=Array.from(sel.selectedOptions).map(o=>o.value);
  saveMenuData(data);showToast('Promo section saved ✓');
}
function addPromoSection(){
  const data=getMenuData();
  data.promoSections.push({id:'ps_'+Date.now(),title:'New Promotion',tag:'🆕 New',desc:'',productIds:[]});
  saveMenuData(data);renderDesign();
}

function renderCheckoutDesign(){
  document.getElementById('designTabContent').innerHTML=`
    <div class="design-section">
      <div class="design-section-title">Disclaimer / Pickup Note</div>
      <div class="form-group"><label class="form-label">Disclaimer Text</label>
        <textarea class="form-input" id="disclaimerText" rows="4">${escHtml(getSetting('checkout_disclaimer','If you are late to the pick-up time, please WhatsApp me at +65 88669627 so I can keep your order. Otherwise it will be left at the void deck for you to pick up and I will not be liable for any losses. No refunds will be given once order is placed.'))}</textarea>
      </div>
      <button class="btn btn-green" onclick="saveSetting('checkout_disclaimer',document.getElementById('disclaimerText').value);showToast('Saved ✓')">Save</button>
    </div>`;
}

function renderAppearanceDesign(){
  document.getElementById('designTabContent').innerHTML=`
    <div class="design-section">
      <div class="design-section-title">Brand Colors</div>
      <div class="color-row">
        <label class="form-label" style="margin:0;width:120px">Primary Color</label>
        <input type="color" class="color-swatch" id="primaryColor" value="${getSetting('primary_color','#267a38')}">
        <input class="form-input" style="width:100px" id="primaryColorHex" value="${getSetting('primary_color','#267a38')}">
      </div>
      <button class="btn btn-green" onclick="saveSetting('primary_color',document.getElementById('primaryColorHex').value);showToast('Color saved — refresh storefront to see')">Save Color</button>
      <script>document.getElementById('primaryColor').oninput=function(){document.getElementById('primaryColorHex').value=this.value;};<\/script>
    </div>
    <div class="design-section">
      <div class="design-section-title">Typography</div>
      <div class="form-group"><label class="form-label">Body Font</label>
        <select class="form-input" id="fontSelect">
          <option value="DM Sans" ${getSetting('font','DM Sans')==='DM Sans'?'selected':''}>DM Sans (Default)</option>
          <option value="Inter" ${getSetting('font')===''?'selected':''}>Inter</option>
          <option value="Poppins" ${getSetting('font')==='Poppins'?'selected':''}>Poppins</option>
        </select>
      </div>
      <button class="btn btn-green" onclick="saveSetting('font',document.getElementById('fontSelect').value);showToast('Font saved — refresh storefront to see')">Save Font</button>
    </div>
    <div class="design-section">
      <div class="design-section-title">Logo</div>
      <div class="upload-zone" onclick="document.getElementById('logoUpload').click()">
        <input type="file" id="logoUpload" accept="image/*" style="display:none" onchange="uploadLogo(this)">
        <div style="font-size:24px;margin-bottom:4px">🖼️</div>
        <div style="font-size:13px;color:var(--muted)">Upload new logo</div>
        <img id="logoPreview" style="display:none;max-height:60px;margin-top:8px">
      </div>
    </div>`;
}

function renderPopupDesign(){
  document.getElementById('designTabContent').innerHTML=`
    <div class="design-section">
      <div class="design-section-title">Welcome Popup</div>
      <div class="form-group"><label class="form-label"><input type="checkbox" id="popupEnabled" ${getSetting('popup_enabled','false')==='true'?'checked':''}> Enable popup</label></div>
      <div class="form-group"><label class="form-label">Title</label><input class="form-input" id="popupTitle" value="${escHtml(getSetting('popup_title','Welcome to IKI IKI!'))}"></div>
      <div class="form-group"><label class="form-label">Description</label><input class="form-input" id="popupDesc" value="${escHtml(getSetting('popup_desc','Get your favourites delivered to your door!'))}"></div>
      <div class="form-group"><label class="form-label">Promo Code to Show</label><input class="form-input" id="popupCode" value="${escHtml(getSetting('popup_code',''))}" placeholder="e.g. IKIIKI10" style="text-transform:uppercase"></div>
      <button class="btn btn-green" onclick="
        saveSetting('popup_enabled',document.getElementById('popupEnabled').checked.toString());
        saveSetting('popup_title',document.getElementById('popupTitle').value);
        saveSetting('popup_desc',document.getElementById('popupDesc').value);
        saveSetting('popup_code',document.getElementById('popupCode').value.toUpperCase());
        showToast('Popup settings saved ✓')">Save Popup</button>
    </div>`;
}

function uploadLogo(input){
  const f=input.files[0]; if(!f) return;
  const r=new FileReader();
  r.onload=e=>{
    localStorage.setItem('ikiki_logo',e.target.result);
    document.getElementById('logoPreview').src=e.target.result;
    document.getElementById('logoPreview').style.display='block';
    showToast('Logo saved — refresh storefront to see');
  };
  r.readAsDataURL(f);
}

// ════════════════════════════════════════════════
// HOURS
// ════════════════════════════════════════════════
const DEFAULT_HOURS={Mon:{open:false,from:'11:30',to:'15:00'},Tue:{open:false,from:'11:30',to:'15:00'},Wed:{open:true,from:'11:30',to:'15:00'},Thu:{open:true,from:'11:30',to:'15:00'},Fri:{open:true,from:'11:30',to:'15:00'},Sat:{open:true,from:'11:30',to:'15:00'},Sun:{open:false,from:'11:30',to:'15:00'}};
function getHours(){try{return JSON.parse(localStorage.getItem('ikiki_hours'))||DEFAULT_HOURS;}catch(e){return DEFAULT_HOURS;}}
function renderHours(){
  const h=getHours();
  document.getElementById('hoursEditor').innerHTML=Object.entries(h).map(([day,v])=>`
    <div class="hours-row">
      <div class="hours-day">${day}</div>
      <label class="toggle"><input type="checkbox" id="ho_${day}" ${v.open?'checked':''}><div class="toggle-track"></div><div class="toggle-thumb"></div></label>
      <div style="display:flex;gap:6px;align-items:center;font-size:13px">
        <input class="time-input" type="time" id="hf_${day}" value="${v.from}">
        <span>–</span>
        <input class="time-input" type="time" id="ht_${day}" value="${v.to}">
      </div>
    </div>`).join('');
  const iv=localStorage.getItem('ikiki_pickup_interval')||'30';
  document.getElementById('pickupInterval').value=iv;
}
function saveHours(){
  const h=getHours();
  Object.keys(h).forEach(d=>{h[d].open=document.getElementById('ho_'+d).checked;h[d].from=document.getElementById('hf_'+d).value;h[d].to=document.getElementById('ht_'+d).value;});
  localStorage.setItem('ikiki_hours',JSON.stringify(h));
  saveSetting('hours',JSON.stringify(h));
  showToast('Hours saved ✓');
}
function savePickupSettings(){localStorage.setItem('ikiki_pickup_interval',document.getElementById('pickupInterval').value);saveSetting('pickup_interval',document.getElementById('pickupInterval').value);showToast('Saved ✓');}

function previewQR(input){const f=input.files[0];if(!f)return;const r=new FileReader();r.onload=e=>{const p=document.getElementById('qrPreview');p.src=e.target.result;p.style.display='block';};r.readAsDataURL(f);}
function saveQR(){const p=document.getElementById('qrPreview');if(!p.src||p.style.display==='none'){showToast('Upload QR first');return;}localStorage.setItem('ikiki_qr_override',p.src);showToast('QR saved ✓');}
function previewPickupPhoto(input){const f=input.files[0];if(!f)return;const r=new FileReader();r.onload=e=>{const p=document.getElementById('pickupPhotoPreview');p.src=e.target.result;p.style.display='block';};r.readAsDataURL(f);}
function savePickupPhoto(){const p=document.getElementById('pickupPhotoPreview');if(!p.src||p.style.display==='none'){showToast('Upload photo first');return;}localStorage.setItem('ikiki_pickup_photo',p.src);showToast('Pickup photo saved ✓');}

// ════════════════════════════════════════════════
// SETTINGS LOAD
// ════════════════════════════════════════════════
function loadSettings(){
  document.getElementById('waNumber').value=getSetting('wa_number','88669627');
  document.getElementById('locationUrl').value=getSetting('location_url','https://maps.app.goo.gl/KBPRFnpYCTeXD3E4A');
}

// ════════════════════════════════════════════════
// CSV
// ════════════════════════════════════════════════
function downloadCSV(rows,filename){
  const csv=rows.map(r=>r.map(c=>'"'+(String(c||'').replace(/"/g,'""'))+'"').join(',')).join('\n');
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([csv],{type:'text/csv'}));a.download=filename;a.click();
}

// ════════════════════════════════════════════════
// UTILS
// ════════════════════════════════════════════════
function escHtml(s){return String(s||'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');}
function showToast(msg){const t=document.getElementById('toast');t.textContent=msg;t.classList.add('show');setTimeout(()=>t.classList.remove('show'),2500);}
function clearOrders(){if(!confirm('Delete ALL orders?'))return;localStorage.removeItem('ikiki_orders');showToast('Orders cleared');renderDashboard();}

// ════════════════════════════════════════════════
// INIT
// ════════════════════════════════════════════════
function initAdmin(){
  renderDashboard();
  loadSettings();
}
</script>
</body>
</html>
