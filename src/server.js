const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Simple in-memory items used by the UI and API
const ITEMS = ['Apple', 'Banana', 'Cherry', 'Date', 'Elderberry'];

app.use(express.static(path.join(__dirname, 'public')));

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Basic API: list items, with optional server-side filtering via ?query=
app.get('/api/items', (req, res) => {
  const query = (req.query.query || '').toString().toLowerCase();
  const items = query
    ? ITEMS.filter((item) => item.toLowerCase().includes(query))
    : ITEMS;

  res.json({ items });
});

// Only start the HTTP server when this file is run directly
if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`TestProject app listening on http://localhost:${PORT}`);
  });
}

module.exports = { app, ITEMS };
