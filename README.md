# Blood Bank Management System 🩸

A complete, fully-functional Blood Bank Management System built with pure HTML, CSS, and JavaScript — **no backend required**. All data is stored in `localStorage`, making it ready to host on GitHub Pages instantly.

---

## 🚀 Live Demo (GitHub Pages)

After pushing, enable GitHub Pages under **Settings → Pages → Deploy from branch → main → / (root)**

---

## 📂 File Structure

```
bloodbank/
├── index.html            ← Redirects to login
├── login.html            ← Login page
├── register.html         ← New user registration
├── forgot-password.html  ← Password reset
├── dashboard.html        ← Main dashboard (metrics, stock, activity)
├── donors.html           ← Donor management (CRUD)
├── inventory.html        ← Blood unit inventory (CRUD)
├── requests.html         ← Blood request management
├── reports.html          ← Charts & analytics (Chart.js)
├── admin.html            ← Admin panel (users, settings, logs)
├── css/
│   └── style.css         ← Shared red theme stylesheet
└── js/
    └── app.js            ← Shared utilities, auth, data layer
```

---

## 🔐 Demo Credentials

| Role   | Email                        | Password    |
|--------|------------------------------|-------------|
| Admin  | admin@bloodbank.com          | admin123    |
| Doctor | doctor@bloodbank.com         | doctor123   |
| Staff  | staff@bloodbank.com          | staff123    |

> Admins get access to the Admin panel. Doctors and Staff see all other pages.

---

## ✨ Features

### Authentication
- Login with email/password
- User registration with role selection
- Forgot password / reset password
- Role-based navigation (Admin panel only for admins)
- Remember me

### Dashboard
- Key metrics: donors, stock, pending requests, donations today
- Blood stock overview with visual progress bars
- Critical/low stock alerts
- Recent activity feed
- Blood compatibility reference chart

### Donors (`donors.html`)
- Full CRUD (Add, View, Edit, Delete)
- Search and filter by blood type / status
- Automatic donation eligibility calculation (90-day rule)
- Donor detail modal

### Inventory (`inventory.html`)
- Per-unit blood bag tracking
- Stock level visualization per blood type
- Add/edit/delete units
- Auto-update stock counts from unit log
- Filter by type and status

### Requests (`requests.html`)
- Submit blood transfusion requests
- Priority levels: Routine / Urgent / Emergency
- Fulfill or cancel requests
- Filter by status, priority, blood type
- Urgent/emergency alerts

### Reports (`reports.html`)
- Chart.js bar and doughnut charts
- Stock levels, request status, donor distribution, priority breakdown
- Critical stock and urgent request summary tables
- Print-friendly

### Admin Panel (`admin.html`)
- User management (add, edit, delete system users)
- Hospital settings (name, contact, address)
- Stock threshold configuration
- Activity log viewer
- Data reset option

---

## 🛠️ Tech Stack

| Layer     | Technology                    |
|-----------|-------------------------------|
| Markup    | HTML5                         |
| Styling   | CSS3 (custom, no framework)   |
| Logic     | Vanilla JavaScript (ES6+)     |
| Charts    | Chart.js 4.4.1 (CDN)          |
| Storage   | localStorage (browser-native) |
| Hosting   | GitHub Pages                  |

---

## 📦 Hosting on GitHub Pages

1. **Create a new GitHub repository** (e.g. `blood-bank`)
2. **Upload all files** maintaining the folder structure
3. Go to **Settings → Pages**
4. Set source: **Deploy from branch → main → / (root)**
5. Click **Save** — your site will be live at:
   `https://<your-username>.github.io/<repo-name>/`

---

## 📝 Notes

- All data is stored in **localStorage** — it persists per browser/device but is not shared across devices.
- For a multi-user production system, replace `localStorage` calls in `js/app.js` with real API calls to a backend (Node.js/Express, Django, Firebase, Supabase, etc.)
- The system auto-seeds sample data on first load.

---

## 📄 License

MIT License — free to use, modify, and distribute.

---

*Built for City General Hospital, Tiruchirappalli 🏥*
