import Image from "next/image";
import { ExternalLink } from "@/components/site/ExternalLink";
import { Icon } from "@/components/site/Icon";
import { site, socialLinks } from "@/lib/site";

export function ContactScene() {
  return (
    <section aria-labelledby="say" id="contact">
      <div aria-hidden="true" className="moon" />
      <div className="contact-photo">
        <Image alt="" height={1140} src="/assets/portrait.webp" unoptimized width={1280} />
        <span aria-hidden="true" className="signature">Sakith</span>
      </div>
      <div className="contact-copy">
        <p className="eyebrow"><Icon name="spark" />Get in touch</p>
        <h2 id="say">
          <span className="line line-one"><span>Let’s</span></span>{" "}
          <em className="line line-two"><span>talk.</span></em>
        </h2>
        <a className="email" href={`mailto:${site.email}`}>
          <span aria-hidden="true" className="email-icon"><Icon name="mail" /><Icon name="plane" /></span>
          {site.email}
          <Icon name="arrow" />
        </a>
        <div className="social">
          {socialLinks.map((link) => <ExternalLink href={link.href} key={link.label}>{link.label}</ExternalLink>)}
        </div>
      </div>
      <footer className="site-foot">
        <span>© 2026 &nbsp; {site.name}</span>
        <span>Sri Lanka</span>
        <a href="#home">Back to top<Icon name="arrow" /></a>
      </footer>
    </section>
  );
}
