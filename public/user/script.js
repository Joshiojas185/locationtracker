// const statusEl = document.getElementById('status');
// const userId = "user123"; // A unique ID for the user

// function onPositionReceived(position) {
//     statusEl.textContent = `Location received. Latitude: ${position.coords.latitude}, Longitude: ${position.coords.longitude}`;

//     // Send the location to the server
//     fetch('/api/location', {
//         method: 'POST',
//         headers: {
//             'Content-Type': 'application/json',
//         },
//         body: JSON.stringify({
//             userId: userId,
//             latitude: position.coords.latitude,
//             longitude: position.coords.longitude,
//             timestamp: new Date().toISOString()
//         }),
//     }).then(response => {
//         if (!response.ok) {
//             console.error('Failed to send location to server');
//         }
//     }).catch(error => {
//         console.error('Error:', error);
//     });
// }

// function locationNotReceived(positionError) {
//     statusEl.textContent = `Error getting location: ${positionError.message}`;
//     console.error('Geolocation Error:', positionError);
// }

// if (navigator.geolocation) {
//     statusEl.textContent = "Waiting for location...";
//     navigator.geolocation.watchPosition(onPositionReceived, locationNotReceived, {
//         timeout: 5000,
//         enableHighAccuracy: true
//     });
// } else {
//     statusEl.textContent = "Geolocation is not supported by your browser.";
// }


















const statusEl = document.getElementById('status');
const userId = "user_" + Math.random().toString(36).substring(2, 9); // A unique ID for the user

const socket = io();

function onPositionReceived(position) {
    statusEl.textContent = `Location received. Latitude: ${position.coords.latitude}, Longitude: ${position.coords.longitude}`;

    // Emit the location to the server
    socket.emit('send_location', {
        userId: userId,
        latitude: position.coords.latitude,
        longitude: position.coords.longitude,
        timestamp: new Date().toISOString()
    });
}

function locationNotReceived(positionError) {
    statusEl.textContent = `Error getting location: ${positionError.message}`;
    console.error('Geolocation Error:', positionError);
}

if (navigator.geolocation) {
    statusEl.textContent = "Waiting for location...";
    navigator.geolocation.watchPosition(onPositionReceived, locationNotReceived, {
        timeout: 5000,
        enableHighAccuracy: true
    });
} else {
    statusEl.textContent = "Geolocation is not supported by your browser.";
}