import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <main className="not-found page-width">
      <span className="section-kicker__number">404 / NOT FOUND</span>
      <h1 className="display-heading">This frame<br /><em>is missing.</em></h1>
      <p>The page may have moved, or the link may be incomplete.</p>
      <Link className="button button--primary" href="/"> <ArrowLeft size={16} /> Back to portfolio</Link>
    </main>
  );
}
