import { FaWhatsapp, FaInstagram, FaTwitter } from "react-icons/fa";

const socialLinks = [
  {
    href: "https://wa.link/n29pit",
    icon: <FaWhatsapp size={24} />,
    label: "WhatsApp",
  },
  {
    href: "https://www.instagram.com/_mr_gladius_/?hl=en",
    icon: <FaInstagram size={24} />,
    label: "Instagram",
  },
  {
    href: "https://twitter.com/NNoorzzz",
    icon: <FaTwitter size={24} />,
    label: "Twitter",
  },
];

export default function Footer() {
  return (
    <footer className="footer">
      <p className="footer__title">N O O R</p>
      <div className="footer__social">
        {socialLinks.map((link) => (
          <a
            key={link.label}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={link.label}
            className="footer__icon"
          >
            {link.icon}
          </a>
        ))}
      </div>
      <p className="footer__copy">&#169; Thank You!</p>
    </footer>
  );
}
