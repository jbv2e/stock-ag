const io = require('socket.io-client');
const axios = require('axios');

const BASE_URL = 'http://localhost:3000';
const WS_URL = 'http://localhost:3000/stock';
const SYMBOL = '005930'; // Samsung Electronics

async function verifyRestApi() {
  console.log('1. Testing REST API...');
  try {
    const res = await axios.get(`${BASE_URL}/stocks/${SYMBOL}/price`);
    console.log(`   ✅ REST API Success: ${res.data.output?.stck_prpr || res.data.price}`);
    return true;
  } catch (error) {
    console.error(`   ❌ REST API Failed: ${error.message}`);
    if (error.response) console.error(`      Status: ${error.response.status}, Data: ${JSON.stringify(error.response.data)}`);
    return false;
  }
}

async function verifyWebSocket() {
  console.log('2. Testing WebSocket...');
  return new Promise((resolve) => {
    const socket = io(WS_URL, {
      transports: ['websocket'],
      forceNew: true,
    });

    const timeout = setTimeout(() => {
      console.error('   ❌ WebSocket Timeout: No price update received in 10s.');
      socket.disconnect();
      resolve(false);
    }, 10000);

    socket.on('connect', () => {
      console.log('   ✅ WebSocket Connected');
      socket.emit('subscribe', SYMBOL);
      console.log(`      Subscribed to ${SYMBOL}, waiting for updates...`);
    });

    socket.on('price-update', (data) => {
      clearTimeout(timeout);
      console.log('   ✅ WebSocket Price Update Received:', data);
      socket.disconnect();
      resolve(true);
    });

    socket.on('connect_error', (err) => {
      console.error(`   ❌ WebSocket Connection Error: ${err.message}`);
    });
  });
}

async function run() {
  console.log('=== Starting Integration Verification ===');
  
  const restSuccess = await verifyRestApi();
  if (!restSuccess) {
    console.log('\n⚠️  REST API failed. Skipping WebSocket test.');
    console.log('   Please check if the server is running and API Keys are valid in .env');
    return;
  }

  const wsSuccess = await verifyWebSocket();

  console.log('\n=== Verification Result ===');
  if (restSuccess && wsSuccess) {
    console.log('✅ ALL TESTS PASSED');
  } else {
    console.log('❌ SOME TESTS FAILED');
  }
}

run();
