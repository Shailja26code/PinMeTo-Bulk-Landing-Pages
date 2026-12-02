import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom'; // Import useNavigate for routing

import storeData from './storeData'; // Assuming the store data is coming from a file or API

// Function to calculate distance between two lat/long points using the Haversine formula
export const getDistanceFromLatLonInKm = (lat1, lon1, lat2, lon2) => {
  const R = 6371; // Radius of the Earth in kilometers
  const dLat = deg2rad(lat2 - lat1); // Convert degrees to radians
  const dLon = deg2rad(lon2 - lon1); // Convert degrees to radians
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(deg2rad(lat1)) * Math.cos(deg2rad(lat2)) *
    Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  const distance = R * c; // Distance in kilometers
  return distance;
};

// Helper function to convert degrees to radians
const deg2rad = (deg) => deg * (Math.PI / 180);

const LocationsPage = ({ onClose }) => {
  const [searchTerm, setSearchTerm] = useState(''); // Search term state
  const navigate = useNavigate(); // Use navigate for routing

  // Filter stores based on the search term
  const filteredStores = storeData.filter((store) =>
    store.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Function to handle store click and navigate to store page
  const handleStoreClick = (storeName) => {
    navigate(`/store/${storeName}`);
    onClose(); // Close the locations overlay after navigation
  };

  return (
    <div className="locations-overlay"> {/* Changed className to locations-overlay */}
      <div className="overlay-content">
        {/* Close button to hide the overlay */}
        <button className="close-btn" onClick={onClose}>Close</button>

        {/* Search input for filtering stores */}
        <input
          className="store-search"
          type="text"
          placeholder="Search store"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />

        {/* List of filtered stores */}
        <div className="store-list">
          {filteredStores.map((store, index) => (
            <div
              key={index}
              className="store-card"
              onClick={() => handleStoreClick(store.name)}
            >
              <img
                src={store.image}
                alt={store.name}
              />
              <div className="store-details">
                <h3>{store.name}</h3>
                <a
                  href={store.mapLink}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {store.address}
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default LocationsPage;
