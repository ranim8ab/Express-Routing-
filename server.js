// server.js
const express = require('express');
const app = express();
const port = 3000;

// Serve static files from "public" folder
app.use(express.static('public'));

// Set EJS as template engine
app.set('view engine', 'ejs');

// Custom middleware to check working hours
function workingHours(req, res, next) {
    const now = new Date();
    const day = now.getDay(); // 0 = Sunday, 1 = Monday, ..., 6 = Saturday
    const hour = now.getHours(); // 0-23

    // Only allow Monday to Friday, 9am to 5pm
    if (day >= 1 && day <= 5 && hour >= 9 && hour < 17) {
        next(); // allow
    } else {
        res.send('<h1>Sorry, the website is only available during working hours (Mon-Fri, 9am-5pm).</h1>');
    }
}

// Use middleware for all routes
app.use(workingHours);

// Routes
app.get('/', (req, res) => {
    res.render('home');
});

app.get('/services', (req, res) => {
    res.render('services');
});

app.get('/contact', (req, res) => {
    res.render('contact');
});

// Start server
app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});
