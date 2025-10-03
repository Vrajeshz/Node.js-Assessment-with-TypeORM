const { EntitySchema } = require("typeorm");

const User = new EntitySchema({
  name: "User",
  tableName: "users",
  columns: {
    id: {
      primary: true,
      type: "int",
      generated: true,
    },
    name: {
      type: "varchar",
    },
    email: {
      type: "varchar",
      unique: true,
    },
    role: {
      type: "enum",
      enum: ["user", "admin"],
      default: "user",
    },
    password: {
      type: "varchar",
      select: false, // Prevents password from being returned by default in queries
    },
    phone: {
      type: "varchar",
      length: 10,
      nullable: true,
    },
    city: {
      type: "varchar",
    },
    country: {
      type: "varchar",
    },
  },
  listeners: {
    async beforeInsert(event) {
      // Hash the password before inserting a new user
      if (event.entity.password) {
        event.entity.password = await bcrypt.hash(event.entity.password, 12);
      }
    },
  },
  methods: {
    async correctPassword(candidatePassword, userPassword) {
      return await bcrypt.compare(candidatePassword, userPassword);
    },
  },
});

module.exports = User;
