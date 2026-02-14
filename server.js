const express = require('express');
const path = require('path');
const fs = require('fs').promises;
const { v4: uuidv4 } = require('uuid');

const app = express();
const PORT = process.env.PORT || 3000;
const DATA_FILE = path.join(__dirname, 'data.json');

// Middleware
app.use(express.json());
app.use(express.static(path.join(__dirname, 'static')));

// Helper functions
async function loadData() {
    try {
        const data = await fs.readFile(DATA_FILE, 'utf-8');
        return JSON.parse(data);
    } catch (err) {
        return {};
    }
}

async function saveData(data) {
    await fs.writeFile(DATA_FILE, JSON.stringify(data, null, 2), 'utf-8');
}

// Routes
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'templates', 'index.html'));
});

app.get('/gift/:giftId', (req, res) => {
    res.sendFile(path.join(__dirname, 'templates', 'reveal.html'));
});

app.get('/share/:giftId', (req, res) => {
    res.sendFile(path.join(__dirname, 'templates', 'share.html'));
});

// API Routes
app.post('/api/create-gift', async (req, res) => {
    try {
        const { from, to, message } = req.body;
        const giftId = uuidv4().substring(0, 8);

        const allData = await loadData();
        allData[giftId] = { from, to, message };
        await saveData(allData);

        res.json({ gift_id: giftId });
    } catch (error) {
        console.error('Error creating gift:', error);
        res.status(500).json({ error: 'Failed to create gift' });
    }
});

app.get('/api/gift/:giftId', async (req, res) => {
    try {
        const allData = await loadData();
        const gift = allData[req.params.giftId];

        if (gift) {
            res.json(gift);
        } else {
            res.status(404).json({ error: 'Gift not found' });
        }
    } catch (error) {
        console.error('Error fetching gift:', error);
        res.status(500).json({ error: 'Failed to fetch gift' });
    }
});

// Start server
app.listen(PORT, () => {
    console.log(`🎀 Valentine server running at http://localhost:${PORT}`);
});
