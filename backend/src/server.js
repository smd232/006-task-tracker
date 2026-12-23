// server.js: connects to the database, then starts the app. Render runs this file.
require("dotenv").config();
const app = require("./app");
const connectDB = require("./db");

const PORT = process.env.PORT || 3000;

connectDB()
  .then(() => app.listen(PORT, () => console.log("API running on port " + PORT)))
  .catch((error) => {
    console.error("Could not start:", error.message);
    process.exit(1);
  });
