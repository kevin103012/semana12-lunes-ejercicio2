const Express = require('express');
require('dotenv');
const cors = require('cors');
const app = Express();
// el jwt 
const jwt = require('jsonwebtoken');
const payload = {foo: 'bar'};
app.use(cors());
app.use(Express.json());



//funciones jwt
const secret ="4c5c8c9b7787fbd53e6630d78bffa273eff191712827a8b4532852ec2062075d";


// se crea la instancia del express

const port = 3000;

//db 
const db = require('./config/db');

// el puerto nose si siempre es 3000 pero es el por defecto


app.use(Express.json());

app.get('/', (req , res) => {
    res.send({mensaje: 'Hola desde el backend'});
})

// verificar la existencia del usuario
app.post('/login', (req,res) => {
    try{
        // extraes el username y contra
        const {username , password} = req.body;
        // como para decir que algo esta mal p :v
        if(!username && !password) {
            return console.error('data missing');
        }

        const query = 'SELECT * FROM usuarios WHERE username = ? && password = ?';
        db.query(query,[username,password],(error,result,fields) => {
        
        // esto es manejo de errores o verificacion de proceso 
        if(error){
            console.error(error);
            return res.status(500).json({error: 'error en el server'});
        }
        console.log(result);
        

        // creacion de token para ello necesito data de este ususario , usare su id y username , no la password porque seria peligroso
        // lo que hace basicamente es combinar osea primero los datos los pone en base 64 y luego los combina en un 3 partes. agregando claro la 'llave' secreta
        const {id, username} = result[0]; // el 0 indica la fila 

        const token = jwt.sign({
            id,
            username,
            exp: Date.now() + 600*1000
        },secret); 

        
        // esta vaina es para la verificacion de usuarios

        if(result.length >= 1) {
            res.status(201).json({
            mensaje: 'Usuario logueado',
            token: token
        });
        } else {
            console.log('Usuario no existe');
            return res.status(500).json({ error: 'usuario no existe'})
        }

        
    })
    } catch(error) {
        console.error(error);
    }
   
    ;
})




/// ruta de ejemplo xd

app.get('/api/saludar', (req,res) =>{
    console.log('servidor corriendo en https://localhost:3000');

})


app.listen(port, () => {
    console.log("Servidor corriendo en http://localhost:3000" );
})