/* eslint-disable @next/next/no-img-element, @next/next/no-html-link-for-pages -- source images as-is; full page loads so SiteBehavior re-inits per page */
import { site } from "@/lib/toyotasaigon";

// Markup mirrors the source so theme.css applies unchanged; behavior lives in SiteBehavior.
export function Header() {
  return (
    <section className="header">
      <div className="header-top-container">
        <div className="container">
          <div className="header-top">
            {site.promo.map((p) => (
              <p key={p.html} className="header-promo-item">
                <i className={p.icon} />
                <span dangerouslySetInnerHTML={{ __html: p.html }} />
              </p>
            ))}
            <div className="header-top-actions">
              <ul className="social">
                {site.social.map((s) => (
                  <li key={s.title}>
                    <a href={s.href} title={s.title} target="_blank" rel="nofollow noreferrer">
                      <i className={s.icon}>&nbsp;</i>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
      <div className="header-nav-container">
        <div className="container">
          <div className="header-nav">
            <nav className="navbar navbar-expand-xl">
              <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarMenu" aria-controls="navbarMenu" aria-expanded="false" aria-label="Menu">
                <i className="fa fa-bars-staggered" />
              </button>
              <a className="navbar-brand" title={site.name} href="/">
                <img className="logo" src={site.logo} alt={site.name} />
                <img className="logo-dark" src={site.logo} alt={site.name} />
              </a>
              <div className="collapse navbar-collapse" id="navbarMenu" data-position="right">
                <ul className="navbar-nav">
                  {site.nav.map((n) => (
                    <li key={n.href} className={n.children.length ? "nav-item dropdown full" : "nav-item"}>
                      <a className="nav-link" href={n.href} title={n.title}>
                        <span>{n.title}</span>
                        {n.children.length > 0 && <i className="far fa-chevron-down" />}
                      </a>
                      {n.children.length > 0 && (
                        <ul className="dropdown-menu">
                          {n.children.map((c) => (
                            <li key={c.href} className="nav-item">
                              <a className="nav-link" href={c.href} title={c.title}>
                                <img src={c.img} alt={c.title} loading="lazy" />
                                <span>{c.title}</span>
                              </a>
                            </li>
                          ))}
                        </ul>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="navbar-right">
                <a href={`tel:${site.phone.tel}`} className="btn btn-phone">
                  <i className="far fa-phone-solid" />
                  <div className="btn-info">
                    <span className="btn-info-title">{site.phone.label}</span>
                    <span>{site.phone.display}</span>
                  </div>
                </a>
                <button className="btn btn-primary btn-booking">
                  <i className="far fa-envelope" />
                  <span>{site.quoteLabel}</span>
                </button>
              </div>
            </nav>
          </div>
        </div>
      </div>
      <div className="bg-overlay" data-bs-toggle="collapse" data-bs-target="#navbarMenu" />
    </section>
  );
}
