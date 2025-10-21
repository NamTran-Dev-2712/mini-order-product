export interface User {
  id: number;
  username: string;
  email: string;
  fullName: string;
  role: Role;
  isActive: boolean;
}

export enum Role {
  ADMIN = "ADMIN",
  USER = "USER",
}
