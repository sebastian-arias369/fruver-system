const mysql = require('mysql2');

const connection = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'fruver_app'
});

connection.connect((err) => {

    if(err){
        console.log('Error conexión DB:', err);
    } else {
        console.log('MySQL conectado');
    }

});

module.exports = connection;