const express = require('express');
const session = require('express-session');
const path = require('path');
const authRoutes = require('./src/routes/authRoutes');
const homeRoutes = require('./src/routes/homeRoutes');

const app = express();
const PORT = 3000;

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'src', 'views'));

app.use(express.static(path.join(__dirname, 'public')));

app.use(express.urlencoded({ extended: true }));

app.use(session({
  secret: 'chave-secreta',
  resave: false,
  saveUninitialized: false,
  cookie: {
    maxAge: 900000,
    httpOnly: true
  }
}));

app.use((req, res, next) => {
  res.set('Cache-Control', 'no-store');
  next();
});

// Routes
app.use(authRoutes);
app.use(homeRoutes);

app.listen(PORT, () => {
  console.log(`🐦 Chirp rodando em http://localhost:${PORT}`);
});