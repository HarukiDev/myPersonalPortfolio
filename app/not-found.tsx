import Link from "next/link";

export default function NotFound() {
  return <div className="sec"><h2>Page not found.</h2><Link className="btn" href="/">Back to home</Link></div>;
}
