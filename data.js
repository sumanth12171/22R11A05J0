

const { nanoid } = require('nanoid');

const urlDatabase = {};


function generateShortcode() {

    const shortcode = nanoid(7);
    if (urlDatabase[shortcode]) {
       
        return generateShortcode();
    }
    return shortcode;
}


function findUrlByShortcode(shortcode) {
    return urlDatabase[shortcode] || null;
}


function saveUrl(shortcode, originalUrl, validityInMinutes) {
   
    const expiryTimestamp = Date.now() + (validityInMinutes * 60 * 1000);

    const newEntry = {
        originalUrl,
        expiryTimestamp,
        clickCount: 0,
        clickHistory: [],
    };

    urlDatabase[shortcode] = newEntry;
    return newEntry;
}

module.exports = {
    generateShortcode,
    findUrlByShortcode,
    saveUrl,
};