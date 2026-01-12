import React from "react";
import { useSearchParams } from "react-router-dom";
import "../styles/cars.scss";

const Cars = () => {
    const [searchParams] = useSearchParams();
    const selectedId = searchParams.get("auto");

    const cars = [
  {
    id: "dream",
    model: { code: "dream", name: "Dream Car" },
    image: "https://i.ibb.co/v4TJT978/blue-car.png",
    engines: ["dizel", "benzin", "hibrid"],
    defaultEngine: "benzin",
    colorHex: "#4776ba",
    finish: "sjajna",
    price: { fromEUR: 7899, toEUR: 43799 }
  },
  {
    id: "nido",
    model: { code: "nido", name: "Nidorino" },
    image: "https://i.ibb.co/tPJPSQK6/renault1.png",
    engines: ["dizel", "benzin", "hibrid"],
    defaultEngine: "dizel",
    colorHex: "#9aa0a6",
    finish: "sjajna",
    price: { fromEUR: 40639, toEUR: 58927 }
  },
  {
    id: "bulba",
    model: { code: "bulba", name: "Bulbasaur" },
    image: "https://i.ibb.co/hFqJfRNr/renault2.png",
    engines: ["dizel", "benzin", "hibrid"],
    defaultEngine: "hibrid",
    colorHex: "#b3b3b3",
    finish: "mat",
    price: { fromEUR: 27629, toEUR: 40062 }
  },
  {
    id: "mar",
    model: { code: "mar", name: "Mareep" },
    image: "https://i.ibb.co/gLwnYZqs/renault3.png",
    engines: ["benzin", "hibrid"],
    defaultEngine: "benzin",
    colorHex: "#c0392b",
    finish: "sjajna",
    price: { fromEUR: 3679, toEUR: 5335 }
  },
  {
    id: "char",
    model: { code: "char", name: "Charizard" },
    image: "https://i.ibb.co/vvKK2s4K/renault4.png",
    engines: ["dizel", "benzin", "hibrid"],
    defaultEngine: "benzin",
    colorHex: "#2c3e50",
    finish: "mat",
    price: { fromEUR: 22199, toEUR: 32189 }
  }
];

    const selectedCar = cars.find(c => c.id === selectedId) || cars[0];

  return (
        <div className="cars-layout">
            <div className="selected-image">
                <img src={selectedCar.image} alt={selectedCar.model.name} />
            </div>

            <div className="car-info">
                <div>
                    <p>Model automobila:</p>
                    <strong>{selectedCar.model.name}</strong>
                </div>
                <div>
                    <p>Tip motora:</p>
                    <strong>{selectedCar.defaultEngine}</strong>
                </div>
                <div>
                    <p>Boja:</p>
                    <div className="color-box" style={{ backgroundColor: selectedCar.colorHex }}></div>
                    <small>{selectedCar.colorHex}</small>
                </div>
                <div>
                    <p>Cijena:</p>
                    <strong>{selectedCar.price.fromEUR}€ - {selectedCar.price.toEUR}€</strong>
                </div>
            </div>

            <div className="thumbnails-list">
                {cars.map(car => (
                    <div 
                        key={car.id} 
                        className={`thumb-card ${car.id === selectedId ? 'active' : ''}`}
                    >
                        <img src={car.image} alt={car.model.name} style={{width: '60px'}} />
                        <p>Već od {car.price.fromEUR}€</p>
                    </div>
                ))}
            </div>
        </div>
    );
};
export default Cars;