import type { Role } from "~/types/entities/user.types";

export interface LoginResponse {
  userId: number;
  username: string;
  email: string;
  fullName: string;
  role: Role;
  totalCart: number;
}
