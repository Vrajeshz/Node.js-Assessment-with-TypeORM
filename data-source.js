// require("reflect-metadata");
// const { DataSource } = require("typeorm");
// const { User } = require("./entity/User");

// const AppDataSource = new DataSource({
//   type: "mysql",
//   host: "localhost",
//   port: 3306,
//   username: "root",
//   password: "",
//   database: "node_assessment",
//   synchronize: true,
//   entities: [__dirname + "/modles/user.entity.js"],
// });

// module.exports = { AppDataSource };

const { DataSource } = require("typeorm");
const dotenv = require("dotenv");

// 1. Import your User entity schema directly
const User = require("./entity/user"); // Make sure the path is correct!

dotenv.config({ path: "./config.env" });

const AppDataSource = new DataSource({
  type: "mysql",
  host: process.env.DATABASE_HOST,
  port: process.env.DATABASE_PORT,
  username: process.env.DATABASE_USERNAME,
  password: process.env.DATABASE_PASSWORD,
  database: process.env.DATABASE,

  // 2. Use the imported schema variable here instead of the file path string
  entities: [User],

  synchronize: true,
  logging: true,
});

module.exports = AppDataSource;
