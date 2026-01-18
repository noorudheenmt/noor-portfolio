import { FaLinkedin, FaWhatsapp, FaGithub } from "react-icons/fa";

export default function Home() {
  const socialLinks = [
    {
      href: "https://www.linkedin.com/in/mohammed-noorudheen-mt-09a429192/",
      icon: <FaLinkedin size={24} />,
      label: "LinkedIn",
    },
    {
      href: "https://wa.link/n29pit",
      icon: <FaWhatsapp size={24} />,
      label: "WhatsApp",
    },
    {
      href: "https://github.com/noorudheenmt",
      icon: <FaGithub size={24} />,
      label: "GitHub",
    },
  ];

  return (
    <section className="home bd-grid" id="home">
      <div className="home__data">
        <h1 className="home__title">
          Hi,<br />
          I&apos;m <span className="home__title-color">N O O R</span>
          <br />
          Developer...
        </h1>

        <a href="#contact" className="button">
          Contact
        </a>
      </div>

      <div className="home__social">
        {socialLinks.map((link) => (
          <a
            key={link.label}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={link.label}
            className="home__social-icon"
          >
            {link.icon}
          </a>
        ))}
      </div>

      <div className="home__img">
        <img src="/img/profile.png" alt="profile" />
      </div>
    </section>
  );
}
