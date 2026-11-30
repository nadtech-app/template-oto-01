import { site } from "@/lib/toyotasaigon";

export function Footer() {
  const w = site.widget;
  return (
    <>
      <section className="footer">
        <div className="container">
          <div className="row">
            {site.footer.map((b) => (
              <div key={b.title} className={b.col}>
                <div className="footer-block">
                  <p className="footer-title">{b.title}</p>
                  <div dangerouslySetInnerHTML={{ __html: b.html }} />
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="copyright">
          <div className="container">
            <div dangerouslySetInnerHTML={{ __html: site.copyrightHtml }} />
            <p className="text-center">
              Design &amp; development by <a href="https://nadtech.app/" target="_blank" rel="noreferrer">NAD</a> {" · "}<a href="https://maps.app.goo.gl/nGjwQy53cUoebNkU9">Google Maps</a>
            </p>
          </div>
        </div>
      </section>
      <div className="back-top" id="back-top" style={{ display: "none" }}>
        <button className="btn" title="Lên đầu trang">
          <i className="fa fa-chevron-up" />
        </button>
      </div>
      {/* floating contact widget (source: /plugin.js) */}
      {/* eslint-disable-next-line @next/next/no-css-tags -- widget CSS copied from source plugin */}
      <link rel="stylesheet" href="/sites/toyotasaigon/plugin.css" />
      <div className={`plugin-btn-fixed ${w.position === "2" ? "right" : "left"}`} id="widgetpluginfixed">
        {w.iszalo === 1 && (
          <a className="plugin-btn plugin-btn-zalo" href={`https://zalo.me/${w.zalo}`} target="_blank" rel="noreferrer" aria-label="Zalo">
            <i className="plugin-icon plugin-icon-zalo" />
          </a>
        )}
        <div className="plugin-btn-fixed-box">
          {w.isphone === 1 && (
            <a className="plugin-btn-icon plugin-btn-hotline animation" href={`tel:${w.phone}`}>
              <i className="plugin-icon plugin-icon-phone" />
              <span className="plugin-btn-body">
                <span className="plugin-btn-desc">{w.phonedesc}</span>
                <span className="plugin-btn-title">{w.phonetitle}</span>
              </span>
            </a>
          )}
          {w.isconsultation === 1 && (
            <a className="plugin-btn-icon plugin-btn-pricequote" href="#modalBooking">
              <i className="plugin-icon plugin-icon-memo-circle-check" />
              <span className="plugin-btn-body">
                <span className="plugin-btn-desc">{w.consultationdesc}</span>
                <span className="plugin-btn-title">{w.consultationtitle}</span>
              </span>
            </a>
          )}
        </div>
      </div>
      {site.modals.map((m) => (
        <div key={m.id} className="modal fade modal-booking" id={m.id} tabIndex={-1} role="dialog" aria-modal="true">
          <div className="modal-dialog modal-dialog-centered" role="document">
            <div className="modal-content">
              <button className="btn-close" data-bs-dismiss="modal" aria-label="Close" />
              <div className="modal-body">
                <div className="row flex-column-reverse flex-xl-row">
                  <div className="col-xl-6 col-left" style={{ backgroundImage: `url('${m.bg}')` }} />
                  <div className="col-xl-6 col-right" dangerouslySetInnerHTML={{ __html: m.html }} />
                </div>
              </div>
            </div>
          </div>
        </div>
      ))}
    </>
  );
}
