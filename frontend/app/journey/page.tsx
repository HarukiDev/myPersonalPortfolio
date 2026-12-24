import { redirect } from "next/navigation";

// Journey now lives on the About page.
export default function Page() {
  redirect("/about");
}
