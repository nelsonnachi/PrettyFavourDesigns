export type AuthUser = {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string | null;
  role: "customer" | "admin" | "super_admin";
  status: "active" | "inactive" | "suspended";
  emailVerified: boolean;
  createdAt: Date;
  updatedAt: Date;
};
