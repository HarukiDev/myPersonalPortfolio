import { SEC } from "@/lib/ui";
import Link from "next/link";

export default function NotFound() {
  return <div className={SEC}><h2>Page not found.</h2><Link className="btn" href="/">Back to home</Link></div>;
}
