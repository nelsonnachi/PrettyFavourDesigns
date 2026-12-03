import { redirect } from "next/navigation";

export default function LegacyRegistrationPath() {
  redirect("/register");
}
