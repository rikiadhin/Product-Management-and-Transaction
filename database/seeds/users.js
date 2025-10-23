const bcrypt = require("bcryptjs/dist/bcrypt");

exports.seed = async function (knex) {
  return await knex("users").insert([
    {
      name: "Owner",
      email: "owner@gmail.com",
      password: await bcrypt.hash("owner", 10),
    },
    {
      name: "Kasir 1",
      email: "kasir1@gmail.com",
      password: await bcrypt.hash("kasir1", 10),
    },
    {
      name: "Kasir 2",
      email: "kasir2@gmail.com",
      password: await bcrypt.hash("kasir2", 10),
    },
  ]);
};
