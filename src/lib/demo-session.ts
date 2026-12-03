import { demoUsers, type DemoUser } from "../data/demo-users.ts";

export type User = Omit<DemoUser, "password">;
type DemoState = {
  users: DemoUser[];
  currentUserId: string | null;
  enrollments: Record<string, string[]>;
};
const key = "educaif-demo";
export const sessionEvent = "educaif-session";

function readState(): DemoState {
  const empty: DemoState = { users: [], currentUserId: null, enrollments: {} };
  try {
    return JSON.parse(sessionStorage.getItem(key) || "null") || empty;
  } catch {
    return empty;
  }
}

function saveState(state: DemoState) {
  sessionStorage.setItem(key, JSON.stringify(state));
  if (typeof window !== "undefined")
    window.dispatchEvent(new Event(sessionEvent));
}

function publicUser(user: DemoUser): User {
  const { password: _password, ...profile } = user;
  return profile;
}

export function currentUser(): User | null {
  const state = readState();
  const user = [...demoUsers, ...state.users].find(
    (u) => u.id === state.currentUserId,
  );
  return user ? publicUser(user) : null;
}

export function login(email: string, password: string): User {
  const state = readState();
  const user = [...demoUsers, ...state.users].find(
    (u) => u.email === email.trim().toLowerCase() && u.password === password,
  );
  if (!user) throw new Error("E-mail ou senha incorretos.");
  state.currentUserId = user.id;
  saveState(state);
  return publicUser(user);
}

export function register(input: Omit<DemoUser, "id">): User {
  const state = readState();
  const email = input.email.trim().toLowerCase();
  if (input.name.trim().length < 3 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
    throw new Error("Informe seu nome e um e-mail válido.");
  if (input.password.length < 8)
    throw new Error("A senha precisa ter pelo menos 8 caracteres.");
  if (!["aluno", "instrutor"].includes(input.role))
    throw new Error("Escolha um perfil válido.");
  if (input.role === "instrutor" && !input.expertise.trim())
    throw new Error("Informe sua área de atuação.");
  if ([...demoUsers, ...state.users].some((u) => u.email === email))
    throw new Error("Este e-mail já tem uma conta. Entre para continuar.");
  const user: DemoUser = {
    ...input,
    email,
    name: input.name.trim(),
    id: `local-${Date.now()}-${Math.random().toString(36).slice(2)}`,
  };
  state.users.push(user);
  state.currentUserId = user.id;
  saveState(state);
  return publicUser(user);
}

export function logout() {
  const state = readState();
  state.currentUserId = null;
  saveState(state);
}

export function myEnrollments(): string[] {
  const user = currentUser();
  return user ? readState().enrollments[user.id] || [] : [];
}

export function enroll(slug: string) {
  const user = currentUser();
  if (!user) throw new Error("Entre na sua conta para se matricular.");
  if (user.role !== "aluno")
    throw new Error("Use uma conta de aluno para se matricular.");
  const state = readState();
  const enrolled = state.enrollments[user.id] || [];
  if (!enrolled.includes(slug)) enrolled.push(slug);
  state.enrollments[user.id] = enrolled;
  saveState(state);
}
