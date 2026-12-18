import { ActionLink } from "@/components/ui/ActionLink";

export function ContactSection() {
  return (
    <>
      <section aria-labelledby="contact-heading" className="contact-section" id="contact">
        <svg aria-hidden="true" className="endpaper" viewBox="0 0 1200 180" preserveAspectRatio="none">
          {Array.from({ length: 44 }, (_, i) => (
            <path key={i} d={`M0 ${112 + i} C360 ${160 - i * 3} 346 ${-36 + i * 6} 612 ${95 + i}
              S860 ${-120 + i * 6} 1200 ${96 - i}`} />
          ))}
        </svg>
        <div className="contact-section__content">
          <p className="eyebrow">06 / Contact</p>
          <h2 id="contact-heading">Sakith <em>Wijesinghe</em></h2>
          <p className="contact-section__copy">Follow my work on GitHub at @sakithw.</p>
          <ActionLink external href="https://github.com/sakithw">Connect on GitHub</ActionLink>
        </div>
      </section>
      <footer className="site-footer">
        <span>© {new Date().getFullYear()} / SAKITH WIJESINGHE</span>
        <a href="#home">BACK TO TOP ↑</a>
      </footer>
    </>
  );
}
