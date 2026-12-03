import { redirect } from "next/navigation";

export default function LegacyLoginPath() {
  redirect("/login");
}
