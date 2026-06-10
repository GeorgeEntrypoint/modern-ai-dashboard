const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

// Mock data pro prototyp
const stats = {
    vendors: {
        emails: "1,240",
        offers: "45",
        database: "8,902 contacts"
    },
    system: {
        status: "Online",
        lastSync: new Date().toLocaleTimeString()
    }
};

app.get('/api/stats', (req, res) => res.json(stats.system));
app.get('/api/stats/vendors', (req, res) => res.json(stats.vendors));

app.listen(PORT, () => console.log(`Backend běží na http://localhost:${PORT}`));
