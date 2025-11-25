const { conversionSchema } = require('./schema/conversion.schema')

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

app.get('/unidad/conversion/:unidad', (req, res) => {
    const { unidad } = req.params

    const unidadesKeys = Object.keys(unidades)

    if (!unidadesKeys.includes(unidad)) {
        return res.json({
            message: `${unidad} no encontrada`,
            details: `Unidades disponibles ${unidadesKeys}`
        })
    }

    res.json({
        message: `Un ${unidad} equivale a..`,
        details: unidades[unidad]
    })
})

app.post('/unidad/conversion', async (req, res) => {
    const { data, success, error } = await conversionSchema.safeParseAsync(req.body);

    if (!success) {
        return res.json(JSON.parse(error))
    }

    const { unidad, numero, convertir_a } = data;

    const valorUnidad = unidades[unidad][convertir_a];

    res.send(`${numero}${unidad} a ${convertir_a}: ${valorUnidad * numero}${convertir_a}`);
})




app.listen(PORT, (error) => {
    if (error) {
        if (error.code == 'EADDRINUSE') return console.log(`El numero de puerto ${PORT} esta uso.`)
        console.log('Ocurrio un error ', error.message)
    }
    
    console.log(`Inicializando servidor en http://localhost:${PORT}`)
})