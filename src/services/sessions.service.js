import UsersRepository from "../repositories/users.repository.js";
import { createHash } from "../utils/hash.js";

const usersRepository = new UsersRepository();

export const registerUser = async ({ first_name, last_name, email, password }) => {
  const normalizedEmail = email.trim().toLowerCase();

  const existingUser = await usersRepository.getUserByEmail(normalizedEmail);
  if (existingUser) {
    const error = new Error("El email ya está registrado");
    error.statusCode = 409;
    throw error;
  }

  const hashedPassword = await createHash(password);

  const newUser = await usersRepository.createUser({
    first_name: first_name.trim(),
    last_name: last_name.trim(),
    email: normalizedEmail,
    password: hashedPassword,
    role: "user"
  });

  return {
    id: newUser._id,
    first_name: newUser.first_name,
    last_name: newUser.last_name,
    email: newUser.email,
    role: newUser.role
  };
};
