const io = require('socket.io-client');

const socket = io('http://localhost:3000/stock');

socket.on('connect', () => {
  console.log('Connected to WebSocket!');
  socket.emit('subscribe', '005930');
});

socket.on('subscribed', (data) => {
  console.log(`Subscribed to: ${data}`);
  socket.disconnect();
});

socket.on('connect_error', (err) => {
  console.error('Connection Error:', err.message);
  process.exit(1);
});
