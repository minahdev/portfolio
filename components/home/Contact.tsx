import { contact, footer, links } from "@/lib/content";
import { Chapter } from "./Chapter";

export function Contact() {
  // 좁은 화면에서 넘치면 단어 중간이 아니라 @ 앞에서 끊기게
  const at = links.email.indexOf("@");
  return (
    <Chapter id="contact" className="contact">
      <div className="wrap sec">
        <div className="g6">
          <div className="contact-head" data-enter="left">
            <p className="eyebrow-num">{contact.num}</p>
            <p className="section-label">{contact.eyebrow}</p>
          </div>
          <div className="contact-body" data-enter="right">
            <h2 className="contact-title">{contact.title}</h2>
            <p className="contact-desc">{contact.description}</p>
            <div className="contact-links">
              <a className="ul contact-email" href={`mailto:${links.email}`}>
                {links.email.slice(0, at)}
                <wbr />
                {links.email.slice(at)}
              </a>
              <a className="ul contact-gh" href={links.github.href} target="_blank" rel="noreferrer">
                {links.github.label} ↗
              </a>
            </div>
          </div>
        </div>
        <footer className="site-footer">
          <span>{footer.note}</span>
          <span className="site-footer-stamp">{footer.stamp}</span>
          <a href={footer.toTop.href}>{footer.toTop.label}</a>
        </footer>
      </div>
    </Chapter>
  );
}
