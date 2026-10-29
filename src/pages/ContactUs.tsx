import { SiteSidebarDrawer } from '../components/layout/SiteSidebarDrawer';
import { SiteFooter } from '../components/layout/SiteFooter';
import { SiteMobileNav } from '../components/layout/SiteMobileNav';
import { SiteHeader } from '../components/layout/SiteHeader';
export default function ContactUs() {
  return (
    <>
      <div className="page-wrapper">
        <SiteHeader currentPath="/contact-us" />
        <div className="main-content">
          <section className="section-ct">
            <div className="contact-top-wrap">
              <div className="contact-top">
                <div className="partner">
                  <div className="partner-image-list">
                    <div>{'get in touch - get in touch '}</div>
                    <div>{'get in touch - get in touch '}</div>
                  </div>
                  <div className="partner-image-list">
                    <div>{'get in touch - get in touch '}</div>
                    <div>{'get in touch - get in touch '}</div>
                  </div>
                </div>
                <div className="ct-content">
                  <h1 className="text-contact">
                    Have a project in mind?
                    <br />
                    Let’s turn your vision into reality.
                  </h1>
                  <div className="wrap-form-contact">
                    <div className="contact-form w-form">
                      <form
                        id="wf-form-Contact-Form"
                        name="wf-form-Contact-Form"
                        data-name="Contact Form"
                        method="post"
                        className="form-ct-page"
                        data-wf-page-id="6aa0c741b785a137b7ff95f4"
                        data-wf-element-id="a33ed728-4d30-b98e-f6ce-3e4be6a6131a"
                      >
                        <div className="input-field _2">
                          <label htmlFor="Name" className="contact-form-label">
                            Name*
                          </label>
                          <input
                            className="tf-form-contact-page w-input"
                            maxLength={256}
                            name="Name"
                            data-name="Name"
                            aria-label="name"
                            placeholder="Full Name...."
                            type="text"
                            id="Name"
                            required
                          />
                        </div>
                        <div className="input-field _2">
                          <label htmlFor="Email-address" className="contact-form-label">
                            Email*
                          </label>
                          <input
                            className="tf-form-contact-page w-input"
                            maxLength={256}
                            name="Email-address"
                            data-name="Email address*"
                            aria-label="email"
                            placeholder="monofold@gmail.com"
                            type="email"
                            id="Email-address"
                            required
                          />
                        </div>
                        <div className="input-field _2">
                          <label htmlFor="services-select" className="contact-form-label services">
                            Services
                          </label>
                          <div className="select-wrap">
                            <select
                              id="services-select"
                              name="Services"
                              data-name="Services"
                              required
                              className="tf-form-contact-page w-select"
                            >
                              <option value="">What are you need*</option>
                              <option value="First">Design</option>
                              <option value="Second">Advise</option>
                              <option value="Third">AI Training</option>
                            </select>
                            <img src="/images/ard.svg" loading="lazy" alt="ard" className="arrow-select" />
                          </div>
                        </div>
                        <div className="input-field _2">
                          <label htmlFor="Write-your-message" className="contact-form-label">
                            Message
                          </label>
                          <textarea
                            className="tf-form-contact-page textarea w-input"
                            maxLength={5000}
                            name="Write-your-message"
                            data-name="Write your message..."
                            aria-label="message"
                            placeholder="Write your message..."
                            id="Write-your-message"
                            required
                          ></textarea>
                        </div>
                        <input
                          type="submit"
                          data-wait="Please wait..."
                          className="submit-button w-button"
                          defaultValue="Submit"
                        />
                        <div className="fake-submit-form">
                          <img src="/images/tl.svg" loading="lazy" alt="tl" />
                        </div>
                      </form>
                      <div className="success-message w-form-done">
                        <div>Thank you for reaching out. We’ll get back to you shortly.</div>
                      </div>
                      <div className="w-form-fail">
                        <div>Something went wrong. Please try again or contact us directly.</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="space-120px responsive"></div>
            <div className="contact-bottom-wrap">
              <div className="contact-bottom">
                <div className="ctb-title fade-in-up">
                  Do you have a branding or creative project in mind? get in touch today and let’s turn your
                  ideas into a distinctive brand that stands out.
                  <br />
                </div>
                <div className="space-120px responsive"></div>
                <div className="ctb-wrap-col">
                  <div className="ctb-col fade-in-up">
                    <div className="wrap-icon-ct">
                      <img src="/images/ct2.png" loading="lazy" alt="CT Icon" />
                    </div>
                    <div className="ctb-title-ct">Studio Address</div>
                    <div className="ctb-description">
                      128 Creative Avenue, Suite 402
                      <br />
                      New York, NY 10001, USA
                    </div>
                  </div>
                  <div className="ctb-col fade-in-up-1">
                    <div className="wrap-icon-ct">
                      <img src="/images/ct3.png" loading="lazy" alt="CT Icon" />
                    </div>
                    <div className="ctb-title-ct">Support 24/7</div>
                    <div className="ctb-description">
                      hello@monofold.com
                      <br />
                      Call Us — (+1) 212 555-0188
                    </div>
                  </div>
                  <div className="ctb-col fade-in-up-2">
                    <div className="wrap-icon-ct">
                      <img src="/images/ct4.png" loading="lazy" alt="CT Icon" />
                    </div>
                    <div className="ctb-title-ct">Working Time</div>
                    <div className="ctb-description">
                      Monday – Friday: 8:00am – 6:00pm
                      <br />
                      Saturday: 8:30am – 4:30pm
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="space-120px responsive"></div>
          </section>
        </div>
        <SiteFooter currentPath="/contact-us" pageId="6aa0c741b785a137b7ff95f4" />
        <SiteMobileNav currentPath="/contact-us" />
        <SiteSidebarDrawer socialLinks={[{ href: '#' }, { href: '#' }, { href: '#' }, { href: '#' }]} />
      </div>
    </>
  );
}
