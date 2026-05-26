const express = require('express');
const cors = require('cors');

const db = require('./config/db');

const app = express();

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
    res.send('API funcionando');
});

app.get('/productos', (req, res) => {

    db.query(
        'SELECT * FROM productos',
        (err, results) => {

            if(err){
                return res.status(500).json(err);
            }

            res.json(results);
        }
    );

});

app.listen(3000, () => {
    console.log('Servidor corriendo en puerto 3000');
});