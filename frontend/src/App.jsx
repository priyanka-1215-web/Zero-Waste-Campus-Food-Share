import { useState, useEffect } from 'react';
import axios from 'axios';

function App() {
  const [foodList, setFoodList] = useState([]);
  const [foodName, setFoodName] = useState('');
  const [quantity, setQuantity] = useState('');
  const [location, setLocation] = useState('');
  const [message, setMessage] = useState('');

  const fetchFood = () => {
    axios.get('http://localhost:5000/api/food')
      .then((response) => setFoodList(response.data))
      .catch((error) => console.error("Error fetching food:", error));
  };

  useEffect(() => {
    fetchFood();
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!foodName || !quantity || !location) {
      alert("అన్ని బాక్సులు ఫిల్ చెయ్యి ప్రియాంకా!");
      return;
    }

    axios.post('http://localhost:5000/api/food', { foodName, quantity, location })
      .then(() => {
        setMessage('Food Item Posted Successfully! 🎉');
        setFoodName('');
        setQuantity('');
        setLocation('');
        fetchFood();
        setTimeout(() => setMessage(''), 3000);
      })
      .catch((error) => {
        console.error("Error posting food:", error);
        alert("Food సేవ్ చేయడంలో ఎర్రర్ వచ్చింది ❌");
      });
  };

  return (
    <div style={{ fontFamily: 'Arial, sans-serif', backgroundColor: '#f4f6f9', minHeight: '100vh', padding: '20px' }}>
      <div style={{ textAlign: 'center', marginBottom: '30px' }}>
        <h1 style={{ color: '#2c3e50', margin: '0' }}>Zero-Waste Campus Food Share Hub 🌍</h1>
        <p style={{ color: '#7f8c8d' }}>Don't Waste Food! Share it with your Campus Friends.</p>
      </div>

      <div style={{ display: 'flex', gap: '30px', justifyContent: 'center', flexWrap: 'wrap' }}>
        <div style={{ backgroundColor: '#fff', padding: '25px', borderRadius: '10px', boxShadow: '0 4px 8px rgba(0,0,0,0.1)', width: '350px', height: 'fit-content' }}>
          <h3 style={{ marginTop: '0', color: '#34495e', borderBottom: '2px solid #3498db', paddingBottom: '10px' }}>Post Excess Food</h3>
          {message && <p style={{ color: '#27ae60', fontWeight: 'bold', textAlign: 'center' }}>{message}</p>}
          
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
            <div>
              <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>Food Name:</label>
              <input type="text" value={foodName} onChange={(e) => setFoodName(e.target.value)} placeholder="e.g., Veg Biryani, Samosas" style={{ width: '100%', padding: '10px', borderRadius: '5px', border: '1px solid #ccc', boxSizing: 'border-box' }} />
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>Quantity:</label>
              <input type="text" value={quantity} onChange={(e) => setQuantity(e.target.value)} placeholder="e.g., 3 Packets" style={{ width: '100%', padding: '10px', borderRadius: '5px', border: '1px solid #ccc', boxSizing: 'border-box' }} />
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>Your Location:</label>
              <input type="text" value={location} onChange={(e) => setLocation(e.target.value)} placeholder="e.g., Hostel Block A - 204" style={{ width: '100%', padding: '10px', borderRadius: '5px', border: '1px solid #ccc', boxSizing: 'border-box' }} />
            </div>
            <button type="submit" style={{ backgroundColor: '#3498db', color: 'white', padding: '12px', border: 'none', borderRadius: '5px', fontSize: '1rem', cursor: 'pointer', fontWeight: 'bold' }}>Share Food 🍲</button>
          </form>
        </div>

        <div style={{ width: '500px' }}>
          <h3 style={{ marginTop: '0', color: '#34495e', borderBottom: '2px solid #2ecc71', paddingBottom: '10px' }}>Available Food Items In Campus</h3>
          {foodList.length === 0 ? (
            <p style={{ color: '#95a5a6', fontStyle: 'italic' }}>No food items available right now. Be the first to share!</p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
              {foodList.map((food) => (
                <div key={food._id} style={{ backgroundColor: '#fff', padding: '15px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.05)', borderLeft: '5px solid #2ecc71' }}>
                  <h4 style={{ margin: '0 0 5px 0', color: '#2c3e50', fontSize: '1.2rem' }}>{food.foodName}</h4>
                  <p style={{ margin: '3px 0', color: '#555' }}><strong>Quantity:</strong> {food.quantity}</p>
                  <p style={{ margin: '3px 0', color: '#555' }}><strong>📍 Location:</strong> {food.location}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
