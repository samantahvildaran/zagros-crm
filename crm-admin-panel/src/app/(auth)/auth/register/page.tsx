import { redirect } from "next/navigation";

export default function RegisterRemovedPage() {
  redirect("/auth/login");
}
