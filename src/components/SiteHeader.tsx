import "../styles/site-header.css";

const BRAND = "Lumora";

const LINKS = [
  { label: "Produtos", href: "#produtos", current: false },
  { label: "Soluções", href: "#solucoes", current: false },
  { label: "Preços", href: "#precos", current: false },
  { label: "Sobre", href: "#sobre", current: false },
];

export default function SiteHeader() {
  return (
    <header className="site-header">
      <div className="site-header__inner">
        <a className="site-header__brand" href="#inicio" aria-label={`${BRAND} — início`}>
          <span className="site-header__logo" aria-hidden="true">
            L
          </span>
          {BRAND}
        </a>
        <nav className="site-header__nav" aria-label="Principal">
          {LINKS.map((link) => (
            <a
              key={link.href}
              className="site-header__link"
              href={link.href}
              aria-current={link.current ? "location" : undefined}
            >
              {link.label}
            </a>
          ))}
        </nav>
        <a className="site-header__cta" href="#comecar">
          Começar agora
        </a>
      </div>
    </header>
  );
}
