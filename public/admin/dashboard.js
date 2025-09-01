// // Initialize the map
// const map = L.map('map').setView([20.5937, 78.9629], 5); // Centered on India

// // Add a tile layer (OpenStreetMap)
// L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
//     maxZoom: 19,
//     attribution: '© OpenStreetMap contributors'
// }).addTo(map);

// const markers = {};

// async function fetchAndDisplayLocations() {
//     try {
//         const response = await fetch('/api/all_locations');
//         if (!response.ok) {
//             throw new Error('Failed to fetch locations');
//         }
//         const locations = await response.json();

//         // Clear existing markers
//         Object.values(markers).forEach(marker => marker.remove());
//         // Reset markers object
//         Object.keys(markers).forEach(key => delete markers[key]);

//         // Add new markers for each user
//         for (const userId in locations) {
//             const location = locations[userId];
//             const lat = location.latitude;
//             const lng = location.longitude;
            
//             const marker = L.marker([lat, lng]).addTo(map)
//                 .bindPopup(`<b>${userId}</b><br>Last updated: ${new Date(location.timestamp).toLocaleTimeString()}`);
            
//             markers[userId] = marker;
//         }

//     } catch (error) {
//         console.error('Error fetching locations:', error);
//     }
// }

// // Fetch and display locations initially
// fetchAndDisplayLocations();

// // Refresh locations every 5 seconds
// setInterval(fetchAndDisplayLocations, 5000);















// Replace with your actual Stadia Maps API Key
const STADIA_API_KEY = "f0ecea76-4740-4c66-ae70-ad3af36ef65e"; 

// Initialize the map with a better-looking tile layer
const map = L.map('map').setView([20.5937, 78.9629], 5); // Centered on India

// Add a high-quality tile layer from Stadia Maps
L.tileLayer(
    `https://tiles.stadiamaps.com/tiles/alidade_smooth/{z}/{x}/{y}{r}.png?api_key=${STADIA_API_KEY}`, {
    maxZoom: 20,
    attribution: '© <a href="https://stadiamaps.com/">Stadia Maps</a>, © <a href="https://openmaptiles.org/">OpenMapTiles</a> © <a href="http://openstreetmap.org">OpenStreetMap</a> contributors'
}).addTo(map);

const markers = {};

const socket = io();

// Handle the initial data dump when the admin connects
socket.on('initial_locations', (locations) => {
    for (const userId in locations) {
        addOrUpdateMarker(userId, locations[userId]);
    }
});

// Handle real-time location updates
socket.on('location_update', (data) => {
    addOrUpdateMarker(data.userId, data.location);
});

function addOrUpdateMarker(userId, location) {
    const lat = location.latitude;
    const lng = location.longitude;

    if (markers[userId]) {
        // Update existing marker's position
        markers[userId].setLatLng([lat, lng]);
        markers[userId].getPopup().setContent(`<b>${userId}</b><br>Last updated: ${new Date(location.timestamp).toLocaleTimeString()}`);
    } else {
        // Create a new marker
        const marker = L.marker([lat, lng]).addTo(map)
            .bindPopup(`<b>${userId}</b><br>Last updated: ${new Date(location.timestamp).toLocaleTimeString()}`);
        markers[userId] = marker;
    }
}