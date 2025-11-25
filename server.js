const express = require('express');
const PORT = 3000

const app = express()
app.use(express.json())

const unidades = {
    "m": {
        "cm": 100,
        "km": 0.001,
    },
    "cm": {
        "m": 0.01,
        "km": 0.00001
    },
    "km": {
        "m": 1000,
        "cm": 100000,
    }
}

app.post('/unidad/conversion', (req, res) => {
    const { unidad, numero, convertir_a } = req.body;

    const existeUnidad = Object.keys(unidades).includes(unidad);
    if (!existeUnidad) return res.send(`${unidad} no existe, usa estas unidades ${Object.keys(unidades)}`);

    const existeUnidadConversion = Object.keys(unidades[unidad]).includes(convertir_a);
    if (!existeUnidadConversion) return res.send(`${convertir_a} no existe, unidades disponibles ${Object.keys(unidades[unidad])}`);
    
    if (typeof(numero) == 'string') return res.send(`El valor ${numero} no es un numero`);

    const valorUnidad = unidades[unidad][convertir_a];

    res.send(`${numero}${unidad} a ${convertir_a}: ${valorUnidad * numero}${convertir_a}`);
})




app.listen(PORT, (error) => {
    if (error) {
        if (error.code == 'EADDRINUSE') return console.log(`El numero de puerto ${PORT} esta uso.`)
        console.log('Ocurrio un error ', error.message)
    }
    console.log(`http://localhost:${PORT}`)
})