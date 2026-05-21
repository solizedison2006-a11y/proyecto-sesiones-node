const express = require('express');
const session = require('express-session');
const path = require('path');

const app = express();

// Configuración
app.set('view engine', 'ejs');

app.use(express.urlencoded({ extended: true }));

app.use(express.static(path.join(__dirname, 'public')));

// Sesiones
app.use(session({
    secret: 'proyecto_secreto',
    resave: false,
    saveUninitialized: true
}));

// Login
app.get('/', (req, res) => {
    res.render('login');
});

// Validar login
app.post('/login', (req, res) => {

    const { usuario, password } = req.body;

    if (usuario === 'admin' && password === '12345') {

        req.session.usuario = usuario;

        return res.redirect('/dashboard');
    }

    res.send('Usuario o contraseña incorrectos');
});

// Dashboard
app.get('/dashboard', (req, res) => {

    if (!req.session.usuario) {
        return res.redirect('/');
    }

    res.render('dashboard', {
        usuario: req.session.usuario
    });
});

// Cerrar sesión
app.get('/logout', (req, res) => {

    req.session.destroy(() => {
        res.redirect('/');
    });
});

// Servidor
app.listen(3000, () => {
    console.log('Servidor en http://localhost:3000');
});