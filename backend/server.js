const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, '../frontend')));

// ─── DATA FILE (acts as simple database) ───────────────────────────────────
const DATA_FILE = path.join(__dirname, 'data.json');

function readData() {
  if (!fs.existsSync(DATA_FILE)) return getDefaultData();
  return JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'));
}

function writeData(data) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
}

function getDefaultData() {
  return {
    business: {
      name: "Spice Garden",
      tagline: "Authentic Flavors, Unforgettable Moments",
      description: "A premium dining experience with the finest Pakistani & Continental cuisine crafted from fresh, locally sourced ingredients.",
      phone: "+92 300 1234567",
      email: "info@spicegarden.pk",
      address: "123 Main Boulevard, DHA Phase 5, Lahore",
      hours: "Mon–Thu: 12pm–11pm | Fri–Sun: 12pm–12am",
      logo: "🍽️",
      heroImage: "",
      socialMedia: {
        instagram: "https://instagram.com",
        facebook: "https://facebook.com",
        whatsapp: "+923001234567"
      }
    },
    menu: [
      {
        id: 1,
        category: "Starters",
        items: [
          { id: 101, name: "Chicken Tikka", price: 650, description: "Tender marinated chicken grilled to perfection", popular: true, image: "🍗" },
          { id: 102, name: "Seekh Kebab", price: 550, description: "Minced beef kebabs with aromatic spices", popular: false, image: "🥩" },
          { id: 103, name: "Crispy Calamari", price: 750, description: "Golden fried squid with garlic aioli", popular: false, image: "🦑" }
        ]
      },
      {
        id: 2,
        category: "Main Course",
        items: [
          { id: 201, name: "Karahi Gosht", price: 1800, description: "Slow-cooked mutton in a rich tomato-based gravy", popular: true, image: "🍲" },
          { id: 202, name: "Butter Chicken", price: 1400, description: "Creamy tomato gravy with tender chicken pieces", popular: true, image: "🍛" },
          { id: 203, name: "Grilled Salmon", price: 2200, description: "Norwegian salmon with lemon herb butter", popular: false, image: "🐟" },
          { id: 204, name: "Biryani (Full)", price: 2500, description: "Aromatic basmati rice with tender meat and spices", popular: true, image: "🍚" }
        ]
      },
      {
        id: 3,
        category: "Desserts",
        items: [
          { id: 301, name: "Gulab Jamun", price: 350, description: "Soft milk dumplings in rose syrup", popular: true, image: "🍮" },
          { id: 302, name: "Molten Lava Cake", price: 550, description: "Warm chocolate cake with vanilla ice cream", popular: false, image: "🍫" }
        ]
      },
      {
        id: 4,
        category: "Beverages",
        items: [
          { id: 401, name: "Mango Lassi", price: 300, description: "Fresh mango blended with creamy yogurt", popular: true, image: "🥭" },
          { id: 402, name: "Fresh Lemonade", price: 250, description: "House-made lemonade with mint", popular: false, image: "🍋" },
          { id: 403, name: "Doodh Pati Chai", price: 150, description: "Traditional Pakistani milk tea", popular: true, image: "🍵" }
        ]
      }
    ],
    gallery: [
      { id: 1, emoji: "🍽️", caption: "Our signature presentation" },
      { id: 2, emoji: "👨‍🍳", caption: "Master chefs at work" },
      { id: 3, emoji: "🌿", caption: "Fresh ingredients daily" },
      { id: 4, emoji: "🕯️", caption: "Romantic ambiance" },
      { id: 5, emoji: "🎉", caption: "Private dining events" },
      { id: 6, emoji: "🍷", caption: "Premium beverages" }
    ],
    reservations: [],
    orders: [],
    reviews: [
      { id: 1, name: "Ahmed K.", rating: 5, text: "Absolutely incredible food! The Karahi Gosht is the best I've had in the city.", date: "2024-01-15" },
      { id: 2, name: "Sana M.", rating: 5, text: "Beautiful ambiance and exceptional service. Will definitely come back!", date: "2024-01-20" },
      { id: 3, name: "Usman A.", rating: 4, text: "Great food and quick delivery. The Biryani is a must-try!", date: "2024-01-25" }
    ]
  };
}

// Initialize data
if (!fs.existsSync(DATA_FILE)) writeData(getDefaultData());

// ─── API ROUTES ─────────────────────────────────────────────────────────────

// GET all data
app.get('/api/data', (req, res) => {
  res.json(readData());
});

// GET business info
app.get('/api/business', (req, res) => {
  res.json(readData().business);
});

// UPDATE business info (admin)
app.put('/api/business', (req, res) => {
  const data = readData();
  data.business = { ...data.business, ...req.body };
  writeData(data);
  res.json({ success: true, business: data.business });
});

// GET menu
app.get('/api/menu', (req, res) => {
  res.json(readData().menu);
});

// ADD menu item
app.post('/api/menu/:categoryId/items', (req, res) => {
  const data = readData();
  const category = data.menu.find(c => c.id === parseInt(req.params.categoryId));
  if (!category) return res.status(404).json({ error: 'Category not found' });
  const newItem = { id: Date.now(), ...req.body };
  category.items.push(newItem);
  writeData(data);
  res.json({ success: true, item: newItem });
});

// DELETE menu item
app.delete('/api/menu/items/:itemId', (req, res) => {
  const data = readData();
  data.menu.forEach(cat => {
    cat.items = cat.items.filter(item => item.id !== parseInt(req.params.itemId));
  });
  writeData(data);
  res.json({ success: true });
});

// POST reservation
app.post('/api/reservations', (req, res) => {
  const data = readData();
  const reservation = {
    id: Date.now(),
    ...req.body,
    status: 'pending',
    createdAt: new Date().toISOString()
  };
  data.reservations.push(reservation);
  writeData(data);
  res.json({ success: true, reservation });
});

// GET reservations (admin)
app.get('/api/reservations', (req, res) => {
  res.json(readData().reservations);
});

// POST order
app.post('/api/orders', (req, res) => {
  const data = readData();
  const order = {
    id: Date.now(),
    ...req.body,
    status: 'received',
    createdAt: new Date().toISOString()
  };
  data.orders.push(order);
  writeData(data);
  res.json({ success: true, order });
});

// GET orders (admin)
app.get('/api/orders', (req, res) => {
  res.json(readData().orders);
});

// POST review
app.post('/api/reviews', (req, res) => {
  const data = readData();
  const review = {
    id: Date.now(),
    ...req.body,
    date: new Date().toISOString().split('T')[0]
  };
  data.reviews.push(review);
  writeData(data);
  res.json({ success: true, review });
});

// UPDATE order status
app.patch('/api/orders/:id', (req, res) => {
  const data = readData();
  const order = data.orders.find(o => o.id === parseInt(req.params.id));
  if (!order) return res.status(404).json({ error: 'Order not found' });
  order.status = req.body.status;
  writeData(data);
  res.json({ success: true, order });
});

// UPDATE reservation status
app.patch('/api/reservations/:id', (req, res) => {
  const data = readData();
  const res2 = data.reservations.find(r => r.id === parseInt(req.params.id));
  if (!res2) return res.status(404).json({ error: 'Reservation not found' });
  res2.status = req.body.status;
  writeData(data);
  res.json({ success: true, reservation: res2 });
});

// GET reviews
app.get('/api/reviews', (req, res) => {
  res.json(readData().reviews);
});

// Serve frontend for all other routes
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '../frontend/index.html'));
});

app.listen(PORT, () => {
  console.log(`✅ Server running at http://localhost:${PORT}`);
});
