import { redirect } from "next/navigation";

// Halaman projects sudah digabung ke tab "projects" di halaman experiences.
export default function Projects() {
  redirect("/experiences?tab=projects");
}
