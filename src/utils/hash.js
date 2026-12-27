import bcrypt from "bcrypt";

const SALT_ROUNDS = 10;

export const createHash = async (password) => {
  const salt = await bcrypt.genSalt(SALT_ROUNDS);
  return await bcrypt.hash(password, SALT_ROUNDS);
};

export const isValidPassword = async (password, hashedPassword) => {
  return await bcrypt.compare(password, hashedPassword);
};
