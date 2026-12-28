import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import pool from "../config/database.js";

const SALT_ROUNDS = 12;
const TOKEN_LIFETIME = "1d";

function createToken(user) {
  return jwt.sign({ sub: user.id }, process.env.JWT_SECRET, {
    expiresIn: TOKEN_LIFETIME,
  });
}

function publicUser(user) {
  return {
    id: user.id,
    nom: user.nom,
    email: user.email,
    telephone: user.telephone,
    role: user.role,
    created_at: user.created_at,
  };
}

export async function registerUser({ nom, email, password, telephone }) {
  const existing = await pool.query("SELECT id FROM users WHERE email = $1", [email]);
  if (existing.rowCount > 0) {
    const error = new Error("Cette adresse e-mail est déjà utilisée.");
    error.status = 409;
    throw error;
  }

  const passwordHash = await bcrypt.hash(password, SALT_ROUNDS);
  try {
    const result = await pool.query(
      `INSERT INTO users (nom, email, password_hash, telephone)
       VALUES ($1, $2, $3, $4)
       RETURNING id, nom, email, telephone, role, created_at`,
      [nom, email, passwordHash, telephone || null],
    );
    const user = publicUser(result.rows[0]);
    return { user, token: createToken(user) };
  } catch (error) {
    // La contrainte UNIQUE protège aussi contre deux inscriptions simultanées.
    if (error.code === "23505") {
      const conflict = new Error("Cette adresse e-mail est déjà utilisée.");
      conflict.status = 409;
      throw conflict;
    }
    throw error;
  }
}

export async function loginUser(email, password) {
  const result = await pool.query(
    "SELECT id, nom, email, password_hash, telephone, role, created_at FROM users WHERE email = $1",
    [email],
  );
  const user = result.rows[0];
  const validPassword = user
    ? await bcrypt.compare(password, user.password_hash)
    : false;

  if (!validPassword) {
    const error = new Error("Adresse e-mail ou mot de passe incorrect.");
    error.status = 401;
    throw error;
  }

  const safeUser = publicUser(user);
  return { user: safeUser, token: createToken(safeUser) };
}

export async function getUserById(id) {
  const result = await pool.query(
    "SELECT id, nom, email, telephone, role, created_at FROM users WHERE id = $1",
    [id],
  );
  return result.rows[0] ? publicUser(result.rows[0]) : null;
}
