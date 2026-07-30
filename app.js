import express from "express"
import "dotenv/config"
//const bodyParser = require('body-parser');//importacion commonjs
import bodyParser from "body-parser";//importacion ES "module"

const app = express();  
const port = process.env.PORT || 3000;

//configurar el uso de body-parse para nuestra aplicacion - no lo estmos utilizando
app.use(express.json())
app.use(express.urlencoded({extended: true}))

app.get("/", function(req, res){
    res.send("Hola ficha 3407184, estamos aprendiento Express. en el SENA")
})

//otro endpoint, funcion de flecha
app.get("/productos", (req, res)=>{
    //usando template string ``
    res.send(`<h1>Listado de productos</h1>
        <ol>
        <li>Televisor</li>
        <li>Celular</li>
        <li>Impresora</li>
        </ol>`)
})

app.get("/productos/:nombre", (req, res) => {
    const nombre = req.params.nombre

    const producto = {
        id: 1,
        nombre: nombre,
        Stock: 25,
        precio: 150000,
        categoria: "Electrodomésticos"
    }

    res.json(producto)
})

app.get("/saludo/:nombre", (req,res)=>{
    const saludo = req.params.nombre

    if (saludo.length < 3) {
        return res.status(400).send("Error: El nombre debe tener al menos 3 letras.");
    }

    res.send(`hola ${saludo} Bienvenid@`)
})
app.get("/saludo", (req, res)=>{
    res.send(`<h1>nombres</h1>
        <ol>
        <li>idioton</li>
        <li>parto</li>
        <li>pocho</li>
        </ol>
    `)
})

app.listen(port, function(){
    console.log(`Servidor funcionando ${port}`)
})