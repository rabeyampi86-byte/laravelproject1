import HotelLayout from '../../../Layouts/HotelLayout';
import RivoraContactForm from '../../../Components/ContactForm';

export default function Contact() {
  return (
    <HotelLayout title="Contact Us">
      <section className="jarallax text-light relative rounded-1 overflow-hidden mt-sm-70 mx-2">
        <img src="/rivora/images/background/1.webp" className="jarallax-img" alt="Rivora hotel reception" />
        <div className="sw-overlay op-7" />
        <div className="container relative z-2 py-5">
          <div className="row justify-content-center text-center">
            <div className="col-lg-7">
              <div className="subtitle id-color mb-2">Rivora Hotel & Resort</div>
              <h1 className="fs-60 fs-xs-10vw mb-3">Contact Us</h1>
              <p className="mb-0">Our guest services team is ready to help with reservations, special requests, and anything you need for a comfortable stay.</p>
            </div>
          </div>
        </div>
        <div className="crumb-wrapper">
          <ul className="crumb">
            <li><a href="/">Home</a></li>
            <li className="active">Contact</li>
          </ul>
        </div>
      </section>

      <section className="relative pt-5 pb-5">
        <div className="container">
          <div className="row g-5 align-items-start">
            <div className="col-lg-5">
              <div className="subtitle id-color mb-2">Guest Relations</div>
              <h2 className="mb-3">How can we help you?</h2>
              <p className="text-muted mb-4">
                Send your question using the form and our team will respond as soon as possible. For immediate assistance, you can contact us directly.
              </p>

              <div className="d-grid gap-3">
                <div className="d-flex align-items-start p-3 rounded-1 bg-white shadow-sm">
                  <i className="icofont-location-pin fs-28 text-white bg-color rounded-1 p-3 me-3" />
                  <div><strong className="d-block fs-18">Visit Us</strong><span className="text-muted">742 Evergreen Terrace, Brooklyn, NY 11201</span></div>
                </div>
                <a href="tel:+9293339296" className="d-flex align-items-start p-3 rounded-1 bg-white shadow-sm text-dark">
                  <i className="icofont-phone fs-28 text-white bg-color rounded-1 p-3 me-3" />
                  <div><strong className="d-block fs-18">Call Us</strong><span className="text-muted">+1 929 333 9296</span></div>
                </a>
                <a href="mailto:contact@rivora.com" className="d-flex align-items-start p-3 rounded-1 bg-white shadow-sm text-dark">
                  <i className="icofont-envelope fs-28 text-white bg-color rounded-1 p-3 me-3" />
                  <div><strong className="d-block fs-18">Email Us</strong><span className="text-muted">contact@rivora.com</span></div>
                </a>
                <div className="d-flex align-items-start p-3 rounded-1 bg-white shadow-sm">
                  <i className="icofont-clock-time fs-28 text-white bg-color rounded-1 p-3 me-3" />
                  <div><strong className="d-block fs-18">Reception Hours</strong><span className="text-muted">Open 24 hours, every day</span></div>
                </div>
              </div>
            </div>

            <div className="col-lg-7">
              <div className="rounded-1 bg-white p-4 p-md-5 shadow-sm border">
                <div className="mb-4">
                  <div className="subtitle id-color mb-2">Send a Message</div>
                  <h2 className="mb-2">Get in Touch</h2>
                  <p className="text-muted mb-0">Please include as much detail as possible so we can assist you quickly.</p>
                </div>
                <RivoraContactForm />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="pb-5">
        <div className="container">
          <div className="rounded-1 overflow-hidden shadow-sm border">
            <iframe
              title="Rivora location map"
              src="https://www.google.com/maps?q=Brooklyn%20NY%2011201&output=embed"
              width="100%"
              height="360"
              style={{ border: 0 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
    </HotelLayout>
  );
}
