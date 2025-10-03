const dotenv = require("dotenv");
dotenv.config({ path: "./config.env" });
require("reflect-metadata");

const AppDataSource = require("./data-source");
const app = require("./app");
const port = process.env.PORT || 3000;

process.on("uncaughtException", (err) => {
  console.log("UNCAUGHT EXCEPTION!!! 💥 Shutting down...");
  console.log(err.name, err.message);
  process.exit(1);
});

// Database Connection
AppDataSource.initialize()
  .then(() => {
    console.log("Data Source has been initialized!");
  })
  .catch((err) => {
    console.error("Error during Data Source initialization", err);
  });

const server = app.listen(port, () => {
  console.log(`App running on Port ${port}`);
});

process.on("unhandledRejection", (err) => {
  console.log("UNHANDLED REJECTION 💥 Shutting down...");
  console.log(err.name, err.message);
  server.close(() => process.exit(1));
});
