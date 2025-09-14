require('dotenv').config();

const express = require("express");
const cors = require("cors");
const connect = require("./connectMongo");
const User = require("./schema");

const app = express();

app.use(express.json());
app.use(cors());

// Connect to MongoDB
connect();

// POST route to save notes
app.post("/", async (req, res) => {
  try {
    const { author, notes } = req.body;

    const newUserNotes = new User({ author, notes });
    await newUserNotes.save();

    return res.json({ success: true });
  } catch (err) {
    console.error("Error saving notes:", err);
    return res.status(500).json({ error: "Internal Server Error" });
  }
});

// GET route to fetch all notes
app.get("/", async (req, res) => {
  try {
    const notesList = await User.find();
    return res.json(notesList);  // <--- Corrected here (no extra array wrapper)
  } catch (err) {
    console.error("Error fetching notes:", err);
    return res.status(500).json({ error: "Internal Server Error" });
  }
});

// Start the server

const PORT = process.env.PORT || 4300;
app.listen(PORT, () => {
  console.log(`🚀 Server started on port ${PORT}`);
});

















// const express = require("express");
// const cors = require("cors");
// const connect = require("./connectMongo");
// const User = require("./schema"); // Correct import
// const app = express();


// app.use(express.json());
// app.use(cors());

// // Connect to MongoDB
// connect();

// // POST route
// app.post("/", async (req, res) => {
//   try {
//     const requestBody = req.body;

//     const newUserNotes = new User({
//       author: requestBody.author,
//       notes: requestBody.notes
//     });

//     await newUserNotes.save();
//     return res.json({ success: true });
//   } catch (err) {
//     console.error("Error saving notes:", err);
//     return res.status(500).json({ error: "Internal Server Error" });
//   }
// });

// //to retrieve all the data  that i have saved 
// // in mongo compass  view notes

// app.get("/", async(req, res)=>{
//   const notesList=await User.find();
//   // console.log(notesList);
//   //to send the response back to json
//    return res.json([notesList])
// })
// // Start the server
// app.listen(4300, () => {
//   console.log("server started");
// });











// //another codes

// // const express = require("express");
// // const connect = require("./connectMongo");

// // const app = express();

// // app.use(express.json())
// // const User = require("./schema");

// // app.post("/", async (req, res)=>{
// //   const requestBody =req.body;
// //   const User=new User({

// //     author:requestBody.author,
// //     notes:requestBody.notes
    
// //   });
// //   await newNotes.save();
// //   // console.log(notes);
// //   //creating a new database entry
// //   return res.json(true);
// // });


// // app.listen(4300, ()=> {
// //   console.log("server started");
// // })