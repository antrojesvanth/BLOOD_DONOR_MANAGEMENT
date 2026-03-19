// ─── BloodBank App ───────────────────────────────────────────────
// Shared utility JS — included on every page

const BB = {

  // ── Storage helpers ──────────────────────────────────────────
  save(key, val) { localStorage.setItem('bb_' + key, JSON.stringify(val)); },
  load(key, def) {
    try { const v = localStorage.getItem('bb_' + key); return v ? JSON.parse(v) : def; }
    catch { return def; }
  },

  // ── Auth ─────────────────────────────────────────────────────
  getUser() { return BB.load('user', null); },
  isLoggedIn() { return !!BB.getUser(); },
  logout() { localStorage.removeItem('bb_user'); window.location.href = 'login.html'; },
  requireAuth() {
    if (!BB.isLoggedIn()) { window.location.href = 'login.html'; return false; }
    return true;
  },

  // ── Data seeds ───────────────────────────────────────────────
  seedData() {
    if (!BB.load('seeded', false)) {
      BB.save('donors', [
        { id:'D-1001', firstName:'Ramesh', lastName:'Kumar', bloodType:'O+', dob:'1990-03-14', phone:'98400 11234', email:'ramesh@email.com', weight:72, lastDonation:'2025-11-14', status:'Active' },
        { id:'D-1002', firstName:'Priya', lastName:'Venkatesh', bloodType:'A+', dob:'1988-07-22', phone:'94410 55678', email:'priya@email.com', weight:58, lastDonation:'2025-12-01', status:'Active' },
        { id:'D-1003', firstName:'Suresh', lastName:'Babu', bloodType:'B-', dob:'1995-01-10', phone:'99400 22345', email:'suresh@email.com', weight:80, lastDonation:'2026-01-10', status:'Active' },
        { id:'D-1004', firstName:'Meena', lastName:'Nair', bloodType:'AB+', dob:'1992-09-05', phone:'87540 33456', email:'meena@email.com', weight:62, lastDonation:'2026-02-20', status:'Active' },
        { id:'D-1005', firstName:'Karthik', lastName:'Raja', bloodType:'O-', dob:'1985-11-18', phone:'93820 44567', email:'karthik@email.com', weight:75, lastDonation:'2025-10-05', status:'Active' },
        { id:'D-1006', firstName:'Anita', lastName:'Singh', bloodType:'A-', dob:'1993-05-30', phone:'98760 55678', email:'anita@email.com', weight:55, lastDonation:'2026-01-25', status:'Active' },
      ]);
      BB.save('inventory', [
        { id:'U-4412', bloodType:'O+', collected:'2026-03-10', expires:'2026-04-10', source:'Walk-in', donorId:'D-1001', status:'Available' },
        { id:'U-4411', bloodType:'A+', collected:'2026-03-09', expires:'2026-04-09', source:'Camp', donorId:'D-1002', status:'Reserved' },
        { id:'U-4410', bloodType:'B+', collected:'2026-03-08', expires:'2026-04-08', source:'Walk-in', donorId:'', status:'Available' },
        { id:'U-4409', bloodType:'AB-', collected:'2026-03-07', expires:'2026-04-07', source:'Walk-in', donorId:'', status:'Available' },
        { id:'U-4408', bloodType:'A-', collected:'2026-02-15', expires:'2026-03-17', source:'Camp', donorId:'D-1006', status:'Expired' },
        { id:'U-4407', bloodType:'O-', collected:'2026-03-05', expires:'2026-04-05', source:'Walk-in', donorId:'D-1005', status:'Available' },
        { id:'U-4406', bloodType:'B-', collected:'2026-03-01', expires:'2026-04-01', source:'Walk-in', donorId:'D-1003', status:'Available' },
        { id:'U-4405', bloodType:'O+', collected:'2026-03-12', expires:'2026-04-12', source:'Walk-in', donorId:'', status:'Available' },
      ]);
      BB.save('requests', [
        { id:'R-201', patientName:'Vijay S.', bloodType:'AB-', units:2, ward:'Surgery', priority:'Urgent', doctor:'Dr. Sharma', status:'Pending', date:'2026-03-19' },
        { id:'R-202', patientName:'Lakshmi P.', bloodType:'O+', units:1, ward:'ICU', priority:'Emergency', doctor:'Dr. Rajan', status:'Fulfilled', date:'2026-03-18' },
        { id:'R-203', patientName:'Rajan M.', bloodType:'A+', units:3, ward:'Oncology', priority:'Routine', doctor:'Dr. Priya', status:'Processing', date:'2026-03-17' },
      ]);
      BB.save('inventory_stock', { 'A+':48,'A-':15,'B+':37,'B-':4,'O+':62,'O-':22,'AB+':11,'AB-':8 });
      BB.save('users', [
        { id:'U-001', name:'Admin User', email:'admin@bloodbank.com', password:'admin123', role:'Admin' },
        { id:'U-002', name:'Dr. Rajan Kumar', email:'doctor@bloodbank.com', password:'doctor123', role:'Doctor' },
        { id:'U-003', name:'Staff Meena', email:'staff@bloodbank.com', password:'staff123', role:'Staff' },
      ]);
      BB.save('activity', [
        { time:'09:14', event:'Donation received', type:'O+', status:'Done', date:'2026-03-19' },
        { time:'09:02', event:'Request fulfilled', type:'A+', status:'Done', date:'2026-03-19' },
        { time:'08:47', event:'New request', type:'AB-', status:'Pending', date:'2026-03-19' },
        { time:'08:31', event:'Donation received', type:'B+', status:'Done', date:'2026-03-19' },
        { time:'08:10', event:'Units expired', type:'A-', status:'Expired', date:'2026-03-19' },
      ]);
      BB.save('seeded', true);
    }
  },

  // ── ID generators ────────────────────────────────────────────
  nextId(prefix, key) {
    const items = BB.load(key, []);
    const nums = items.map(i => parseInt(i.id.replace(prefix+'-','')) || 0);
    const next = nums.length ? Math.max(...nums) + 1 : 1001;
    return `${prefix}-${next}`;
  },

  // ── Blood helpers ────────────────────────────────────────────
  bloodTypes: ['A+','A-','B+','B-','O+','O-','AB+','AB-'],
  stockLevel(units) {
    if (units <= 5)  return { label:'Critical', cls:'badge-crit' };
    if (units <= 15) return { label:'Low',      cls:'badge-warn' };
    if (units <= 35) return { label:'Moderate', cls:'badge-info' };
    return { label:'Adequate', cls:'badge-ok' };
  },
  barColor(units) {
    if (units <= 5)  return 'rgba(255,120,120,0.9)';
    if (units <= 15) return 'rgba(255,200,80,0.8)';
    if (units <= 35) return 'rgba(100,180,255,0.8)';
    return 'rgba(100,220,140,0.8)';
  },
  eligibleDate(lastDonation) {
    if (!lastDonation || lastDonation === '—') return null;
    const d = new Date(lastDonation);
    d.setDate(d.getDate() + 90);
    return d;
  },
  isEligible(lastDonation) {
    const d = BB.eligibleDate(lastDonation);
    return !d || d <= new Date();
  },

  // ── Render helpers ───────────────────────────────────────────
  badge(label, cls) { return `<span class="badge ${cls}">${label}</span>`; },
  priorityBadge(p) {
    const c = p === 'Emergency' ? 'badge-crit' : p === 'Urgent' ? 'badge-warn' : 'badge-info';
    return BB.badge(p, c);
  },
  statusBadge(s) {
    const c = s === 'Fulfilled' || s === 'Done' || s === 'Active' ? 'badge-ok'
            : s === 'Pending' || s === 'Processing' ? 'badge-warn'
            : s === 'Expired' ? 'badge-crit' : 'badge-gray';
    return BB.badge(s, c);
  },
  bloodHtml(type) { return `<span class="text-red">${type}</span>`; },

  // ── Navbar injection ─────────────────────────────────────────
  injectNav(activePage) {
    const user = BB.getUser();
    if (!user) return;
    const initials = user.name.split(' ').map(n=>n[0]).join('').toUpperCase().slice(0,2);
    const pages = [
      { id:'dashboard', href:'dashboard.html', label:'Dashboard' },
      { id:'donors',    href:'donors.html',    label:'Donors' },
      { id:'inventory', href:'inventory.html', label:'Inventory' },
      { id:'requests',  href:'requests.html',  label:'Requests' },
      { id:'reports',   href:'reports.html',   label:'Reports' },
    ];
    if (user.role === 'Admin') {
      pages.push({ id:'admin', href:'admin.html', label:'Admin' });
    }
    const links = pages.map(p =>
      `<a href="${p.href}" class="${activePage===p.id?'active':''}">${p.label}</a>`
    ).join('');
    document.getElementById('navbar').innerHTML = `
      <div class="nav-brand"><span class="heart">&#9829;</span><div><div>Blood Bank</div><div style="font-size:10px;color:var(--tx3);font-weight:400">City General Hospital</div></div></div>
      <nav class="nav-links">${links}</nav>
      <div class="nav-right">
        <div class="nav-user"><div class="avatar">${initials}</div><span>${user.name}</span><span style="font-size:11px;color:var(--tx3)">(${user.role})</span></div>
        <button class="btn btn-sm" onclick="BB.logout()">Logout</button>
      </div>`;
  },

  // ── Toast notifications ──────────────────────────────────────
  toast(msg, type='ok') {
    const t = document.createElement('div');
    const colors = { ok:'rgba(100,220,140,0.9)', warn:'rgba(255,200,50,0.9)', crit:'rgba(255,100,100,0.9)' };
    t.style.cssText = `position:fixed;bottom:1.5rem;right:1.5rem;background:${colors[type]||colors.ok};color:#000;padding:10px 18px;border-radius:8px;font-size:13px;font-weight:500;z-index:999;transition:opacity 0.3s`;
    t.textContent = msg;
    document.body.appendChild(t);
    setTimeout(() => { t.style.opacity = '0'; setTimeout(() => t.remove(), 300); }, 3000);
  },

  // ── Activity log ─────────────────────────────────────────────
  logActivity(event, type, status) {
    const log = BB.load('activity', []);
    const now = new Date();
    log.unshift({ time: now.toTimeString().slice(0,5), event, type, status, date: now.toISOString().slice(0,10) });
    BB.save('activity', log.slice(0, 50));
  }
};

// Auto-seed on load
BB.seedData();
