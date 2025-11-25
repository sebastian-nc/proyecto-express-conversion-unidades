const express = require('express');
const PORT = 3000

const app = express()
app.use(express.json())








app.listen(PORT, (error) => {
    if (error) {
        if (error.code == 'EADDRINUSE') return console.log(`El numero de puerto ${PORT} esta uso.`)
        console.log('Ocurrio un error ', error.message)
    }
    console.log(`http://localhost:${PORT}`)
})