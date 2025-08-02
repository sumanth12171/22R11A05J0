const express = require('express');
const { Log } = require('./logger');
const {
    generateShortcode,
    findUrlByShortcode,
    saveUrl
} = require('./data');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.get('/', (req, res) => {
    Log("backend", "info", "handler", "Root URL requested.");
    res.status(200).send('URL Shortener Microservice is running!');
});

app.post('/shorturls', (req, res) => {
    const { url, validity, shortcode } = req.body;

    if (!url) {
        Log("backend", "error", "handler", "Attempted to create short URL without 'url' in the request body.");
        return res.status(400).json({ error: "URL is a required field." });
    }

    let finalShortcode = shortcode;
    if (finalShortcode) {
        if (!/^[a-zA-Z0-9]{4,10}$/.test(finalShortcode)) {
            Log("backend", "error", "handler", `Invalid custom shortcode format: ${finalShortcode}`);
            return res.status(400).json({ error: "Custom shortcode must be alphanumeric and 4-10 characters long." });
        }
        if (findUrlByShortcode(finalShortcode)) {
            Log("backend", "warn", "handler", `Attempted to use existing custom shortcode: ${finalShortcode}`);
            return res.status(409).json({ error: "Custom shortcode already in use." });
        }
    } else {
        finalShortcode = generateShortcode();
    }

    const validityInMinutes = validity || 30;

    const newEntry = saveUrl(finalShortcode, url, validityInMinutes);

    const shortLink = `http://localhost:${PORT}/${finalShortcode}`;
    const expiryDate = new Date(newEntry.expiryTimestamp).toISOString();

    Log("backend", "info", "controller", `New short URL created: ${shortLink}`);

    res.status(201).json({
        shortLink,
        expiry: expiryDate
    });
});

app.listen(PORT, () => {
    Log("backend", "info", "config", `Server is running on port ${PORT}`);
    console.log(`Server is running on http://localhost:${PORT}`);
});