import { getUserById, loginUser, registerUser } from "../services/authService.js";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MIN_PASSWORD_LENGTH = 8;

function validText(value) {
  return typeof value === "string" && value.trim().length > 0;
}

export async function register(req, res, next) {
  try {
    const { nom, email, password, telephone } = req.body ?? {};
    if (!validText(nom) || !validText(email) || typeof password !== "string") {
      return res.status(400).json({ success: false, message: "Le nom, l’adresse e-mail et le mot de passe sont obligatoires." });
    }
    const normalizedEmail = email.trim().toLowerCase();
    if (!EMAIL_PATTERN.test(normalizedEmail)) {
      return res.status(400).json({ success: false, message: "Veuillez saisir une adresse e-mail valide." });
    }
    if (password.length < MIN_PASSWORD_LENGTH) {
      return res.status(400).json({ success: false, message: `Le mot de passe doit contenir au moins ${MIN_PASSWORD_LENGTH} caractères.` });
    }
    if (nom.trim().length > 100 || normalizedEmail.length > 150) {
      return res.status(400).json({ success: false, message: "Le nom ou l’adresse e-mail est trop long." });
    }
    if (telephone !== undefined && telephone !== null && typeof telephone !== "string") {
      return res.status(400).json({ success: false, message: "Le numéro de téléphone est invalide." });
    }
    if (typeof telephone === "string" && telephone.trim().length > 20) {
      return res.status(400).json({ success: false, message: "Le numéro de téléphone ne peut pas dépasser 20 caractères." });
    }

    const result = await registerUser({
      nom: nom.trim(),
      email: normalizedEmail,
      password,
      telephone: typeof telephone === "string" ? telephone.trim() : null,
    });
    return res.status(201).json({ success: true, message: "Votre compte a été créé.", ...result });
  } catch (error) {
    return next(error);
  }
}

export async function login(req, res, next) {
  try {
    const { email, password } = req.body ?? {};
    if (!validText(email) || typeof password !== "string" || password.length === 0) {
      return res.status(400).json({ success: false, message: "L’adresse e-mail et le mot de passe sont obligatoires." });
    }
    if (!EMAIL_PATTERN.test(email.trim())) {
      return res.status(400).json({ success: false, message: "Veuillez saisir une adresse e-mail valide." });
    }
    const result = await loginUser(email.trim().toLowerCase(), password);
    return res.json({ success: true, message: "Connexion réussie.", ...result });
  } catch (error) {
    return next(error);
  }
}

export async function me(req, res, next) {
  try {
    const user = await getUserById(req.user.id);
    if (!user) {
      return res.status(401).json({ success: false, message: "Ce compte n’est plus disponible." });
    }
    return res.json({ success: true, user });
  } catch (error) {
    return next(error);
  }
}
