const express = require('express');
const { WebSocketServer } = require('ws');
const path = require('path');

const PORT = process.env.PORT || 3000;
const app = express();

// Serve a simple HTML page that connects to the WebSocket
app.get('/', (req, res) => {
    res.send(`
        <html>
        <head><title>TLS Target App</title></head>
        <body>
            <div id="message">Connecting to server...</div>
            <script>
                // Use wss:// for secure WebSockets over TLS
                const protocol = window.location.protocol === 'https:' ? 'wss://' : 'ws://';
                const ws = new WebSocket(protocol + window.location.host);

                ws.onmessage = (event) => {
                    // Update the webpage with the message from the server
                    document.getElementById('message').innerText = event.data;
                };
            </script>
        </body>
        </html>
    `);
});

// Start the HTTP server
const server = app.listen(PORT, () => console.log(`Listening on port ${PORT}`));

// Attach the WebSocket server to the HTTP server
const wss = new WebSocketServer({ server });

wss.on('connection', (ws) => {
    console.log('New client connected!');

    // Send the exact message from your video every 1 second
    const interval = setInterval(() => {
        const time = new Date().toISOString().replace('T', ' ').substring(0, 19);
        ws.send(`Server time: ${time} GMT+0000 (Coordinated Universal Time) please show me what UTeM student can do ^^`);
    }, 1000);

    ws.on('close', () => {
        clearInterval(interval);
        console.log('Client disconnected');
    });
});