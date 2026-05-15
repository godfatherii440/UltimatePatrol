import mqtt from 'mqtt';
import { WebSocketServer } from 'ws';
import dotenv from 'dotenv';

dotenv.config();

const MQTT_BROKER_URL = process.env.MQTT_BROKER_URL || 'mqtt://localhost:1883';
const WS_PORT = parseInt(process.env.WS_PORT || '8080');

// Initialize MQTT Client
const mqttClient = mqtt.connect(MQTT_BROKER_URL);

mqttClient.on('connect', () => {
    console.log(`Connected to MQTT broker at ${MQTT_BROKER_URL}`);
    mqttClient.subscribe('gateway/+/telemetry', (err) => {
        if (!err) {
            console.log('Subscribed to gateway/+/telemetry');
        }
    });
});

mqttClient.on('message', (topic, message) => {
    console.log(`Received message on ${topic}: ${message.toString()}`);
});

// Initialize WebSocket Server
const wss = new WebSocketServer({ port: WS_PORT });

wss.on('connection', (ws) => {
    console.log('New WebSocket connection established');
    ws.on('message', (data) => {
        console.log(`Received WS message: ${data}`);
    });
    ws.send('Connected to IoT Gateway WebSocket Server');
});

console.log(`WebSocket server started on port ${WS_PORT}`);
