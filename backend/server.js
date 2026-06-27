const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

// Mongoose Database మోడల్ (నువ్వు క్రియేట్ చేసిన Food మోడల్ ని ఇక్కడ ఇంపోర్ట్ చేస్తున్నాం)
const Food = require('./models/Food'); 

const app = express();

// Middlewares
app.use(cors()); // ఫ్రంటెండ్ మరియు బ్యాకెండ్ మధ్య కనెక్షన్ కి పర్మిషన్ ఇస్తుంది
app.use(express.json()); // ఫ్రంటెండ్ నుండి వచ్చే JSON డేటాని సర్వర్ అర్థం చేసుకోడానికి సాయపడుతుంది

// MongoDB Cloud Connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Cloud Database Connected Successfully 🎉"))
  .catch((err) => console.log("Database Connection Error: ", err));

// 1. హోమ్ పేజీ టెస్టింగ్ రూట్
app.get('/', (req, res) => {
  res.send("Backend Server Connected and Running! 🚀");
});

// 2. GET Route: డేటాబేస్ లో ఉన్న ఫుడ్ ఐటమ్స్ అన్నింటినీ తెచ్చి ఫ్రంటెండ్ కి పంపించడానికి
app.get('/api/food', async (req, res) => {
  try {
    const foods = await Food.find().sort({ postedAt: -1 });
    res.status(200).json(foods);
  } catch (error) {
    console.error("Error fetching food:", error);
    res.status(500).json({ error: "Food ఐటమ్స్ తీసుకురావడంలో ఎర్రర్ వచ్చింది" });
  }
});

// 3. POST Route: ఫ్రంటెండ్ నుండి వచ్చే కొత్త ఫుడ్ ఐటమ్ ని క్లౌడ్ డేటాబేస్ లో సేవ్ చేయడానికి
app.post('/api/food', async (req, res) => {
  try {
    const { foodName, quantity, location } = req.body;
    
    const newFood = new Food({
      foodName,
      quantity,
      location,
      postedAt: new Date()
    });

    await newFood.save();
    // ఫ్రంటెండ్ App.jsx ఆశించే కరెక్ట్ సక్సెస్ మెసేజ్ రెస్పాన్స్ ఇక్కడే ఉంది 👇
    res.status(201).json({ message: "Food Item Posted Successfully! 🎉" });
  } catch (error) {
    console.error("Database Save Error:", error);
    res.status(500).json({ error: "Food సేవ్ చేయడం కుదరలేదు" });
  }
});

// Server Port Settings
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT} 🚀`);
});
