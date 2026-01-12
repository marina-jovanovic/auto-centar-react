import React from 'react';
import '../styles/main.scss';

const Locations = () => {
  const locations = [
    { name: "Auto centar Gavrić", city: "Novi Sad", address: "Gaudijeva 13" },
    { name: "Auto centar Ivković", city: "Novi Sad", address: "Mihaila Pupina 2" },
    { name: "Auto centar Klisa", city: "Novi Sad", address: "Ilije Birčanina 23" },
    { name: "Auto Centar Liman", city: "Novi Sad", address: "Pabla Pikasa 3" }
  ];

  return (
    <div className="locations-list">
      <h2>Prodajne lokacije</h2>
      <div className="flex-container">
        {locations.map((loc, i) => (
          <div key={i} className="location-box">
            <strong>{loc.name}</strong>
            <p>Adresa: <span style={{color: '#ff9800'}}>{loc.address}, {loc.city}</span></p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Locations;