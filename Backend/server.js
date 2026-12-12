const express = require("express");

const { createServer } = require('http'); 
const { Server } = require('socket.io');
const { YSocketIO } = require('y-socket.io/dist/server');

const app = express();

const httpServer = createServer(app);

const io = new Server(httpServer, {
    cors: {
        origin: '*',
        methods: ['GET', 'POST']
    }
})

const ySocketIo = new YSocketIO(io);
ySocketIo.initialize();

app.get('/', (req, res) => {

    res.status(200).json({
        msg: 'Hello World',
        success: true
    })
    
})
app.get('/health', (req, res) => {

    res.status(200).json({
        msg: 'ok',
        success: true
    })

})

httpServer.listen(3000, () => {
    console.log('Server is running ON port 3000');
    
})

