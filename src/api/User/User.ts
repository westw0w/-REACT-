
import { UserSchema, type Register, type User } from "./types";
import { validateResponse } from "@/api/validateResponse";

const URL = "https://cinemaguide.skillbox.cc";

export async function registerUser(registerData: Register): Promise<void> {
  return await fetch(`${URL}/user`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    credentials: "include",
    body: JSON.stringify(registerData),
  })
    .then(validateResponse)
    .then(() => undefined);
}

export async function login(email: string, password: string): Promise<void> {
  return await fetch(`${URL}/auth/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    credentials: "include",
    body: JSON.stringify({ email, password }),
  })
    .then(validateResponse)
    .then(() => undefined);
}


export async function logout(): Promise<void> {
  return await fetch(`${URL}/auth/logout`, {
    credentials: "include",
  })
    .then(validateResponse)
    .then(() => undefined);
}

export async function fetchMe(): Promise<User> {
  return await fetch(`${URL}/profile`, {
    credentials: "include",
  })
    .then(validateResponse)
    .then((response) => response.json())
    .then((data) => UserSchema.parse(data));
}
