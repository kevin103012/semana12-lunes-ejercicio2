const mysql = require('mysql2');
require('dotenv').config();

const connection = mysql.createConnection(
    {
        host: '127.0.0.1',
        user: 'root',
        password: 'Kevin20##',
        database: 'supportClient',
        port: 3306
    }
);


connection.connect(err => {
    if(err) {
        console.error('error', err);
        return
    }
    console.log('connection succes');
})

module.exports = connection;