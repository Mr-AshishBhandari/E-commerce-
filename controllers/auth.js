import { validateRegister } from "../validators/auth.js";

import { findUserByEmail, createUser } from "../services/user.js";

import bcrypt from "bcrypt";

export const registerUser = async (req, res) => {
  const { error, value } = validateRegister(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  const user = await findUserByEmail(value.email);
  if (user) return res.status(400).send({ message: "User already exists." });

  user = await createUser(value);
  res.status(201).send(newUser);
};

export const loginUser = async (req, res) => {
  //validate user input
  const { error, value } = validateLogin(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  // check for registered user
  const user = await findUserByEmail(value.email);
  if (!user) return res.status(400).send("Invalid email or password");

  // validate user password
  const validUser = await bcrypt.compare(value.password, user.password);
  if (!validUser) return res.status(400).send("Invalid email or password");

  const token = user.generateAuthToken(); //generate token for user
  res
    .header("x-auth-token", token)
    .send({ name: user.name, email: user.email }); //sets token to header
};
