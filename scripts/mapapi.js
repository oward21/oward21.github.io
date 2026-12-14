// 1. Choose the location of WonderStay in Amarillo, Texas
var lat = 35.2220;
var lon = -101.8313;

// 2. Create the map and set the starting zoom level
var map = L.map('map').setView([lat, lon], 14);

// 3. Display the map using Esri street map tiles
L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}', {
	maxZoom: 19,
	attribution: 'Tiles &copy; Esri'
}).addTo(map);

// 4. Add a marker identifying WonderStay
L.marker([lat, lon]).addTo(map)

	// 5. Add a popup displaying the Bed & Breakfast name
	.bindPopup('<b>WonderStay Bed & Breakfast</b><br>123 Wonder Lane<br>Amarillo, TX 79101');