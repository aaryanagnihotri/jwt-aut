// src/api/authService.js
//
// Simulates a backend auth API entirely in the browser using localStorage
// as the "user database". Replace the bodies of login()/register() with
// real axios calls (see ./axios.js) if a backend is added later — the rest
// of the app (authSlice, ProtectedRoute, RoleRoute) doesn't need to change.

import { generateToken } from "../utils/jwt";

const USERS_KEY = "jwt_demo_users";
const NETWORK_DELAY_MS = 500;

function seedUsers() {
  if (localStorage.getItem(USERS_KEY)) return;
  const defaultUsers = [
    { id: 1, username: "admin", password: "admin123", role: "admin", name: "Admin User" },
    { id: 2, username: "john", password: "john123", role: "user", name: "John Doe" },
  ];
  localStorage.setItem(USERS_KEY, JSON.stringify(defaultUsers));
}
seedUsers();

function getUsers() {
  return JSON.parse(localStorage.getItem(USERS_KEY) || "[]");
}

function saveUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * Authenticate a user and issue a signed JWT.
 * @returns {Promise<{token: string, user: object}>}
 */
export async function login(username, password) {
  await delay(NETWORK_DELAY_MS);

  const user = getUsers().find(
    (u) => u.username === username && u.password === password
  );
  if (!user) {
    throw new Error("Invalid username or password");
  }

  const token = await generateToken({
    sub: user.id,
    username: user.username,
    role: user.role,
    name: user.name,
  });

  return {
    token,
    user: { id: user.id, username: user.username, role: user.role, name: user.name },
  };
}

/** Register a new user with the "user" role by default. */
export async function register(username, password, name) {
  await delay(NETWORK_DELAY_MS);

  const users = getUsers();
  if (users.some((u) => u.username === username)) {
    throw new Error("Username already exists");
  }

  const newUser = {
    id: Date.now(),
    username,
    password,
    role: "user",
    name: name || username,
  };
  users.push(newUser);
  saveUsers(users);

  return newUser;
}
