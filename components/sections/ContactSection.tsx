import { ActionLink } from "@/components/ui/ActionLink";

export function ContactSection() {
  return (
    <>
      <section aria-labelledby="contact-heading" className="contact-section" id="contact">
        <div aria-hidden="true" className="contact-aperture" />
        <div className="contact-section__content">
          <p className="eyebrow">06 / THE NEXT CONVERSATION</p>
          <h2 id="contact-heading">Have an idea <span>worth building?</span></h2>
          <p className="contact-section__copy">Let’s turn an interesting thought into something real.</p>
          <ActionLink external href="https://github.com/sakithw">Connect on GitHub</ActionLink>
        </div>
      </section>
      <footer className="site-footer">
        <span>© {new Date().getFullYear()} / MADE WITH CURIOSITY</span>
        <a href="#home">BACK TO TOP ↑</a>
      </footer>
    </>
  );
}
