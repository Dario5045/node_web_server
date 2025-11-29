//Para el servidor se debe instalar express

//const express = require('express')
import express from 'express'

//const path = require('path')
import path from 'path'

export const startServer = (options) => {
    const { port, public_path = 'public'} = options
    
    const app = express()
    
    //Para poder usar Middleware se usa la palabra 'use' (de express)
    app.use(express.static(public_path)) //Contenido estatico que ponemos disponible

    app.get('', (req, res)  => {
        const indexPath = path.join(__dirname + `../../../${public_path}/index.html`)
        res.sendFile(indexPath)
    })
    
    //Permiter abrir un puerto y escuchar a traves de este
    app.listen(port, () => {
        console.log(`Escuchando en el puerto ${port}`)
    })
}

/*
module.exports = {
    startServer
}
*/