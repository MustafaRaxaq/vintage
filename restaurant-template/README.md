# 🍽️ Restaurant / Shop Website Template
## Full-Stack | Node.js + Express + HTML/CSS/JS

A premium, fully customizable website template for restaurants, cafes, and shops in Pakistan.

---

## 🚀 Quick Setup

### 1. Install Backend Dependencies
```bash
cd backend
npm install
```

### 2. Start the Backend Server
```bash
npm start
# Server runs at http://localhost:5000
```

### 3. Open the Website
Open `frontend/index.html` in a browser, OR visit `http://localhost:5000`

---

## 📁 File Structure
```
restaurant-template/
├── frontend/
│   └── index.html          ← Full website (edit this for clients)
├── backend/
│   ├── server.js           ← REST API server
│   ├── package.json        ← Dependencies
│   └── data.json           ← Auto-created database file
└── README.md
```

---

## ✏️ How to Customize for Each Client

### Change Business Info (Easy Way - Admin Panel)
1. Open the website
2. Click **⚙ Admin** button (bottom left)
3. Password: `admin123` (change this in server.js)
4. Update name, tagline, phone, address

### Change Business Info (Direct Code Edit)
In `backend/server.js`, find `getDefaultData()` and edit:
```js
business: {
  name: "YOUR RESTAURANT NAME",
  tagline: "Your Slogan Here",
  phone: "+92 300 XXXXXXX",
  address: "Full Address Here",
  hours: "Mon-Fri: 12pm-11pm",
  logo: "🍕",  // Change emoji
}
```

### Change Menu Items
Edit the `menu` array in `getDefaultData()` in server.js:
```js
{ id: 101, name: "Item Name", price: 500, description: "Description", popular: true, image: "🍕" }
```

### Change Colors (Theme)
In `frontend/index.html`, find `:root` CSS variables:
```css
--gold: #c9a84c;     /* Main accent color - change for different themes */
--black: #0a0a0a;    /* Background */
--white: #f5f0e8;    /* Text color */
```

### Common Color Themes:
- **Red/White** (Pizza): `--gold: #e63946`
- **Green** (Biryani/Desi): `--gold: #2d6a4f`
- **Blue** (Seafood): `--gold: #0077b6`
- **Purple** (Cafe): `--gold: #7b2d8b`

---

## 🌐 Deploy Online (Share with Clients)

### Option 1: Railway.app (Free & Easy)
1. Push code to GitHub
2. Connect to Railway.app
3. Deploy — get a live URL in minutes

### Option 2: Render.com (Free)
1. Create account at render.com
2. New Web Service → connect GitHub
3. Build: `cd backend && npm install`
4. Start: `node backend/server.js`

### Option 3: VPS/cPanel
Upload files and run with PM2:
```bash
npm install -g pm2
pm2 start backend/server.js
```

---

## 📱 Features Included

| Feature | Description |
|---|---|
| 🎨 Hero Section | Full-screen with animated background |
| 📖 Menu | Categorized with cart functionality |
| 🖼️ Gallery | 6-item photo gallery |
| 📅 Reservations | Full booking form with backend storage |
| ⭐ Reviews | Display + submit new reviews |
| 🛒 Cart | Add items, place delivery orders |
| ⚙️ Admin Panel | Quick business info updates |
| 📱 Responsive | Works on mobile, tablet, desktop |
| 💾 Backend API | REST API with JSON file database |

---

## 💰 Pricing Guide (For Your Clients)

| Package | What to Offer | Charge |
|---|---|---|
| Basic | Setup + customize info/menu | PKR 15,000 |
| Standard | Basic + deploy online + 1 month support | PKR 25,000 |
| Premium | Standard + custom colors + logo + domain | PKR 40,000 |
| Monthly Retainer | Updates + maintenance | PKR 5,000/month |

---

## 🔧 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/data | Get all data |
| GET | /api/menu | Get menu |
| POST | /api/orders | Place an order |
| POST | /api/reservations | Make a reservation |
| GET | /api/reservations | View all reservations |
| POST | /api/reviews | Submit a review |
| PUT | /api/business | Update business info |

---

## 📞 Support
Built for freelancers in Pakistan. Good luck! 🇵🇰
