import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom'; // Added useNavigate for programmatic navigation
import storeData from './storeData'; // Import store data
import { getDistanceFromLatLonInKm } from './LocationsPage'; // Import distance function

const StorePage = () => {
  const { storeName } = useParams(); // Get store name from the URL
  const navigate = useNavigate(); // Used for navigating between stores
  const store = storeData.find((s) => s.name === storeName); // Find the current store

  const [nearbyStores, setNearbyStores] = useState([]);

  // Get top 3 nearby stores
  useEffect(() => {
    if (store) {
      // Scroll to the top of the page whenever a store is loaded
      window.scrollTo(0, 0);

      // Calculate the distance between the selected store and all other stores
      const storesWithDistance = storeData
        .filter((s) => s.name !== store.name) // Exclude the current store
        .map((s) => ({
          ...s,
          distance: getDistanceFromLatLonInKm(store.latitude, store.longitude, s.latitude, s.longitude),
        }))
        .sort((a, b) => a.distance - b.distance); // Sort by closest distance

      // Set the top 3 nearest stores
      setNearbyStores(storesWithDistance.slice(0, 3));
    }
  }, [store]);

  if (!store) {
    return <div>Store not found</div>; // If store is not found, show error
  }

  // Function to handle click on nearby stores
  const handleStoreClick = (storeName) => {
    navigate(`/store/${storeName}`);
    window.scrollTo(0, 0); // Ensure the page scrolls to the top after navigation
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      {/* Centered Store Name */}
      <h1 style={{ textAlign: 'center' }}>{store.name}</h1>

      {/* Store details in a flexbox layout */}
      <div style={{ display: 'flex', justifyContent: 'space-between', width: '80%' }}>
        {/* Opening hours, address, and direction link on the left */}
        <div style={{ width: '50%' }}>
          <h3>Opening Hours</h3>
          <ul style={{ textAlign: 'left' }}>
            <li>Monday: 9:00 AM - 5:00 PM</li>
            <li>Tuesday: 9:00 AM - 5:00 PM</li>
            <li>Wednesday: 9:00 AM - 5:00 PM</li>
            <li>Thursday: 9:00 AM - 5:00 PM</li>
            <li>Friday: 9:00 AM - 5:00 PM</li>
            <li>Saturday: 10:00 AM - 3:00 PM</li>
            <li>Sunday: Closed</li>
          </ul>

          {/* Address Section */}
          <h3>Address</h3>
          <p>{store.address}</p>

          {/* Directions to Store */}
          <a
            href={store.mapLink}
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: 'blue', textDecoration: 'underline' }}
          >
            Directions to Store
          </a>
        </div>

        {/* Store Image on the right */}
        <div style={{ width: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <img
            src={store.image}
            alt={store.name}
            style={{ width: '100%', height: 'auto', maxWidth: '400px', maxHeight: '500px' }}
          />
        </div>
      </div>

      {/* Nearby Stores Section */}
      <div style={{ textAlign: 'center', marginTop: '30px', width: '80%' }}>
        <h3>Top 3 Stores Near {store.name}</h3>
        <div style={{ display: 'flex', justifyContent: 'space-around' }}>
          {nearbyStores.map((nearbyStore, index) => (
            <div
              key={index}
              style={{ textAlign: 'center', width: '30%', cursor: 'pointer' }}
              onClick={() => handleStoreClick(nearbyStore.name)} // Click to navigate to the nearby store
            >
              <h4>{nearbyStore.name}</h4>
              <p>{nearbyStore.address}</p>
              <img
                src={nearbyStore.image}
                alt={nearbyStore.name}
                style={{ width: '100%', height: 'auto', maxWidth: '150px', maxHeight: '150px' }}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default StorePage;
