import './contact-links.css';

const contacts = [
  { label: 'Telegram @Kat_postoi', href: 'https://t.me/Kat_postoi', external: true },
  { label: 'Behance @Ekaterina_Postoi', href: 'https://www.behance.net/dc97db2b', external: true },
  { label: 'katpostoy@gmail.com', href: 'mailto:katpostoy@gmail.com', external: false },
];

export const ContactLinks = () => (
  <div className="contact-links">
    {contacts.map(({ label, href, external }) => (
      <a className="contact-links__item contact-links__link text-block__s" href={href} key={href}
        target={external ? '_blank' : undefined} rel={external ? 'noreferrer noopener' : undefined}>
        {label}
      </a>
    ))}
    <p className="contact-links__item contact-links__period text-block__s"><time dateTime="2018">2018</time>-<time dateTime="2026">2026</time></p>
  </div>
);
