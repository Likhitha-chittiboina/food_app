const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 5000;

// Enable CORS for frontend communication
app.use(cors());
app.use(express.json());

// Helper to load restaurant data
const getRestaurantsData = () => {
  const filePath = path.join(__dirname, 'data', 'restaurants.json');
  const fileContent = fs.readFileSync(filePath, 'utf8');
  return JSON.parse(fileContent);
};

// Route: Get all restaurants with search/filter queries
app.get('/api/restaurants', (req, res) => {
  try {
    const data = getRestaurantsData();
    let result = [...data];

    // Location query filtering
    if (req.query.location) {
      const locStr = req.query.location.toLowerCase();
      result = result.filter(
        (r) => r.location && r.location.toLowerCase() === locStr
      );
    }

    // Search query filtering
    if (req.query.search) {
      const searchStr = req.query.search.toLowerCase();
      result = result.filter(
        (r) =>
          r.name.toLowerCase().includes(searchStr) ||
          r.cuisines.some((c) => c.toLowerCase().includes(searchStr))
      );
    }

    // Fast delivery filter
    if (req.query.fastDelivery === 'true') {
      result = result.filter((r) => r.deliveryTime <= 20);
    }

    // Vegetarian filter
    if (req.query.vegOnly === 'true') {
      result = result.filter((r) => r.veg === true || r.menu.every((m) => m.isVeg));
    }

    // Top Rated filter (4.3 and above)
    if (req.query.topRated === 'true') {
      result = result.filter((r) => r.avgRating >= 4.3);
    }

    res.json(result);
  } catch (error) {
    console.error('Error fetching restaurants:', error);
    res.status(500).json({ error: 'Failed to fetch restaurants data' });
  }
});

// Route: Get a specific restaurant and its menu
app.get('/api/restaurants/:id', (req, res) => {
  try {
    const data = getRestaurantsData();
    const restaurant = data.find((r) => r.id === req.params.id);

    if (!restaurant) {
      return res.status(404).json({ error: 'Restaurant not found' });
    }

    res.json(restaurant);
  } catch (error) {
    console.error('Error fetching restaurant details:', error);
    res.status(500).json({ error: 'Failed to fetch restaurant details' });
  }
});

// Route: Place an order
app.post('/api/orders', (req, res) => {
  try {
    const { items, totalAmount } = req.body;
    if (!items || items.length === 0) {
      return res.status(400).json({ error: 'Cart is empty' });
    }

    const orderId = 'ORD-' + Math.floor(100000 + Math.random() * 900000);
    const estimatedTime = Math.floor(25 + Math.random() * 20); // 25-45 minutes

    res.status(201).json({
      success: true,
      message: 'Order placed successfully!',
      orderId,
      totalAmount,
      estimatedDeliveryTime: estimatedTime,
      status: 'Preparing your meal'
    });
  } catch (error) {
    console.error('Error placing order:', error);
    res.status(500).json({ error: 'Failed to place order' });
  }
});

app.listen(PORT, () => {
  console.log(`Backend server running on http://localhost:${PORT}`);
});
