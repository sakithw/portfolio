import Link from "next/link";
import { Icon } from "@/components/site/Icon";
import { SiteHeader } from "@/components/site/SiteHeader";
import "@/styles/case.css";

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main className="case missing">
        <p className="eyebrow"><Icon name="spark" />404</p>
        <h1>Page not <em>found.</em></h1>
        <p className="case-lead">That address may have changed. Head back to the portfolio to find your way around.</p>
        <Link className="pill primary" href="/">Back home<Icon name="arrow" /></Link>
      </main>
    </>
  );
}
