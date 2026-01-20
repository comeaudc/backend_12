// Imports
import express from "express";

// Setup
const PORT = 3000;
const app = express();

// Middleware

// Routes

// Global Err - err, req, res, next
app.use((err, req, res, next)=>{
    res.status(err.status).send(`❌ Error: ${err.message}`)
})

// Listener
app.listen(PORT, () => {
  console.log(`Server running on PORT: ${PORT}`);
});