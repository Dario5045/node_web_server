const {envs} = require('./config/env')
const {startServer} = require('./server/server')

const main = () =>{
    startServer({
        port: envs.PORT,
        public_path: envs.PUBLIC_PATH
    })
}

//Funcion agnostica y autoconvocada
//Agnostica pq no tiene nombre '(()=>())'
//Autoconvocada pq la ejecutamos '(()=>())()'
(async()=>(
    main()
))()


