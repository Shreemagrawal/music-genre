const express = require("express");
const { MongoClient } = require("mongodb");
const cors = require("cors");

const app = express();
const port = 5000;

// ✅ Middleware
app.use(cors());
app.use(express.json());

// ✅ Your Atlas connection string
// Replace <username>, <password>, and <cluster-url> with your own
const uri = "mongodb+srv://myUser:myPass123@cluster0.88glnin.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0";

// ✅ Create a client
const client = new MongoClient(uri, { useNewUrlParser: true, useUnifiedTopology: true });

// ✅ Connect once when server starts
async function run() {
  try {
    await client.connect();
    console.log("✅ Connected to MongoDB Atlas");

    const db = client.db("musicDB");   // make sure your DB name is "musicDB"
    const genresCollection = db.collection("genres");

    // GET all genres
    app.get("/genres", async (req, res) => {
      try {
        const genres = await genresCollection.find({}).toArray();
        res.json(genres);
      } catch (err) {
        console.error("❌ Error fetching genres:", err);
        res.status(500).send("Error fetching genres data!");
      }
    });

    // GET a single genre by name
    app.get("/genres/:name", async (req, res) => {
      try {
        const genre = await genresCollection.findOne({ name: req.params.name });
        if (genre) {
          res.json(genre);
        } else {
          res.status(404).send("Genre not found");
        }
      } catch (err) {
        console.error("❌ Error fetching genre:", err);
        res.status(500).send("Error fetching genre data!");
      }
    });

    // ✅ Start server
    app.listen(port, () => {
      console.log(` Server running at http://localhost:${port}`);
    });

  } catch (err) {
    console.error("❌ Could not connect to MongoDB Atlas:", err);
  }
}

run();