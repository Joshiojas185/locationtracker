// const express = require('express');
// const bodyParser = require('body-parser');
// const path = require('path');

// const app = express();
// const port = 3000;

// // In-memory store for user locations
// const userLocations = {};

// app.use(bodyParser.json());

// // Serve static files for the user page
// app.use('/user', express.static(path.join(__dirname, '../public/user')));
// // Serve static files for the admin dashboard
// app.use('/admin', express.static(path.join(__dirname, '../public/admin')));

// // API endpoint to receive user location
// app.post('/api/location', (req, res) => {
//     const { userId, latitude, longitude, timestamp } = req.body;
//     if (userId && latitude && longitude) {
//         userLocations[userId] = { latitude, longitude, timestamp };
//         console.log(`Updated location for ${userId}: Lat ${latitude}, Lng ${longitude}`);
//         res.status(200).send({ message: 'Location updated successfully' });
//     } else {
//         res.status(400).send({ message: 'Invalid data' });
//     }
// });

// // API endpoint to get all user locations for the admin
// app.get('/api/all_locations', (req, res) => {
//     res.status(200).send(userLocations);
// });

// app.listen(port, () => {
//     console.log(`Server running at http://localhost:${port}`);
//     console.log(`User page at http://localhost:${port}/user/index.html`);
//     console.log(`Admin dashboard at http://localhost:${port}/admin/dashboard.html`);
// });










const express = require('express');
const http = require('http');
const path = require('path');
const { Server } = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = new Server(server);
const port = 3000;

// In-memory store for user locations
const userLocations = {};

// Serve static files for the user and admin pages
app.use('/user', express.static(path.join(__dirname, '../public/user')));
app.use('/admin', express.static(path.join(__dirname, '../public/admin')));

// Handle Socket.IO connections
io.on('connection', (socket) => {
    console.log('A client connected:', socket.id);

    // Initial data dump to the new client
    socket.emit('initial_locations', userLocations);

    // Handle user location updates from a specific user client
    socket.on('send_location', (data) => {
        const { userId, latitude, longitude, timestamp } = data;
        userLocations[userId] = { latitude, longitude, timestamp };
        console.log(`Updated location for ${userId}: Lat ${latitude}, Lng ${longitude}`);
        
        // Broadcast the single user's new location to all connected admin clients
        io.emit('location_update', { userId, location: userLocations[userId] });
    });

    socket.on('disconnect', () => {
        console.log('A client disconnected:', socket.id);
    });
});

server.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
    console.log(`User page at http://localhost:${port}/user/index.html`);
    console.log(`Admin dashboard at http://localhost:${port}/admin/dashboard.html`);
});