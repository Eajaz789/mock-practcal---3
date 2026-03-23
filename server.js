require('dotenv').config();
const express = require('express');
const db= require('./conflig/db');
const cors = require('cors');
const adminRoutes = require('./routes/adminRoutes');
const managerRoutes = require('./routes/managerRoutes');

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/admin', adminRoutes);

app.use('/api/managers', managerRoutes);

app.get('/', (req, res) => {
    res.send('API is running...');
});

app.get('/login', (req, res) => {
    res.send('Login endpoint');
});
app.listen(5300, () =>{
     console.log("Server started on port 5300")
});
