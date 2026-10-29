import { Button } from '../../components/ui/Button';
import { SiteSidebarDrawer } from '../../components/layout/SiteSidebarDrawer';
import { SiteFooter } from '../../components/layout/SiteFooter';
import { SiteMobileNav } from '../../components/layout/SiteMobileNav';
import { SiteHeader } from '../../components/layout/SiteHeader';
export default function BackendEngineer() {
  return (
    <>
      <div className="page-wrapper">
        <SiteHeader currentPath="/careers/backend-engineer" />
        <div className="main-content">
          <section>
            <div className="cr-detail-top">
              <div className="crdt-content">
                <div className="cr-time">Full-Time / New York Hub</div>
                <h1 className="cr-title">Backend Engineer</h1>
                <div className="cr-description">
                  We're looking for a skilled and proactive Backend Engineer to build and scale our core
                  infrastructure. You'll work closely with our product and engineering teams to design robust
                  APIs, optimize database performance, and ensure smooth, reliable data flow across all
                  services.
                </div>
                <Button href="#apl" label="apply now" />
                <img src="/images/cr3.webp" loading="lazy" alt="MOUSE" className="crdt-img" />
                <img src="/images/cr2.webp" loading="lazy" alt="MOUSE" className="crdt-img _2" />
              </div>
            </div>
          </section>
          <section>
            <div className="space-150px responsive"></div>
            <div className="container">
              <div className="cr-single-content">
                <h2 className="crs-title">What you’ll do</h2>
                <div className="cr-item">
                  <div className="pm-dot-2"></div>
                  <div>
                    Design, build, and maintain efficient, reusable, and reliable code for server-side
                    applications.
                  </div>
                </div>
                <div className="cr-item">
                  <div className="pm-dot-2"></div>
                  <div>
                    Manage database systems using PostgreSQL, ensuring optimal performance, data integrity,
                    and security.
                  </div>
                </div>
                <div className="cr-item">
                  <div className="pm-dot-2"></div>
                  <div>
                    Develop, integrate, and document robust RESTful APIs to power web and mobile applications.
                  </div>
                </div>
                <div className="cr-item">
                  <div className="pm-dot-2"></div>
                  <div>
                    Collaborate with frontend teams to integrate user-facing elements with server-side logic.
                  </div>
                </div>
                <div className="cr-item last">
                  <div className="pm-dot-2"></div>
                  <div>
                    Optimize application systems for maximum speed, scalability, and high availability.
                  </div>
                </div>
                <div className="divider-carrer"></div>
                <h2 className="crs-title">Skills & experience</h2>
                <div className="cr-item">
                  <div className="pm-dot-2"></div>
                  <div>
                    Product Design: Strong understanding of product design, UX principles, and digital
                    experiences.
                  </div>
                </div>
                <div className="cr-item">
                  <div className="pm-dot-2"></div>
                  <div>
                    Figma: Proficient in Figma, wireframing, prototyping, and modern design workflows.
                  </div>
                </div>
                <div className="cr-item">
                  <div className="pm-dot-2"></div>
                  <div>
                    User Research: Good understanding of user research, interaction design, and usability
                    principles.
                  </div>
                </div>
                <div className="cr-item">
                  <div className="pm-dot-2"></div>
                  <div>
                    Visual Design: Strong eye for typography, layout, composition, and visual consistency.
                  </div>
                </div>
                <div className="cr-item last">
                  <div className="pm-dot-2"></div>
                  <div>
                    Problem Solving: Ability to turn complex challenges into simple, thoughtful design
                    solutions.
                  </div>
                </div>
                <div className="divider-carrer"></div>
                <h2 className="crs-title">Opportunities</h2>
                <div className="cr-item">
                  <div className="pm-dot-2"></div>
                  <div>
                    Creative Environment: A collaborative space where ideas, experimentation, and creative
                    thinking.
                  </div>
                </div>
                <div className="cr-item">
                  <div className="pm-dot-2"></div>
                  <div>
                    Growth Opportunities: Continuous opportunities to learn, develop new skills, and take on
                    challenges.
                  </div>
                </div>
                <div className="cr-item">
                  <div className="pm-dot-2"></div>
                  <div>
                    Meaningful Projects: Work on diverse projects that bring together strategy, design,
                    technology, and culture.
                  </div>
                </div>
                <div className="cr-item">
                  <div className="pm-dot-2"></div>
                  <div>
                    Flexible Culture: A supportive and flexible working environment that values focus,
                    balance, and well-being.
                  </div>
                </div>
                <div className="cr-item">
                  <div className="pm-dot-2"></div>
                  <div>
                    Competitive Salary: $5.5K / Month, with opportunities for growth based on experience and
                    performance.
                  </div>
                </div>
              </div>
              <div id="apl" className="wrap-form-contact-career">
                <div className="form-cr-title">Ready to Join Our Team?</div>
                <div className="form-cr-description">
                  Submit your application and tell us a little about yourself. Our team will review your
                  profile and get back to you soon.
                </div>
                <div className="careers-form w-form">
                  <form
                    id="wf-form-Careers-Form"
                    name="wf-form-Careers-Form"
                    data-name="Careers Form"
                    method="post"
                    className="form-ct-page-career"
                    data-wf-page-id="6a9fe26ea1a780f1be3dbd7a"
                    data-wf-element-id="c750827c-dc61-9259-9938-49e3a1c427f8"
                  >
                    <div className="input-field">
                      <label htmlFor="Full-Name" className="contact-form-label">
                        Name*
                      </label>
                      <input
                        className="tf-form-contact-page-career w-input"
                        maxLength={256}
                        name="Full-Name"
                        data-name="Full Name"
                        aria-label="name"
                        placeholder="Your Full Name"
                        type="text"
                        id="Full-Name"
                        required
                      />
                    </div>
                    <div className="input-field">
                      <label htmlFor="Email-address" className="contact-form-label">
                        Email*
                      </label>
                      <input
                        className="tf-form-contact-page-career w-input"
                        maxLength={256}
                        name="Email-address"
                        data-name="Email address"
                        aria-label="email"
                        placeholder="Your Email"
                        type="email"
                        id="Email-address"
                        required
                      />
                    </div>
                    <div className="input-field">
                      <label htmlFor="Phone-Number" className="contact-form-label">
                        Phone Number*
                      </label>
                      <input
                        className="tf-form-contact-page-career w-node-_272c7288-4b7a-f08f-7655-70b2875c2e63-be3dbd7a w-input"
                        maxLength={256}
                        name="Phone-Number"
                        data-name="Phone Number"
                        aria-label="Phone"
                        placeholder="Your Phone Number"
                        type="tel"
                        id="Phone-Number"
                        required
                      />
                    </div>
                    <div className="input-field">
                      <label htmlFor="Your-Location" className="contact-form-label">
                        Location
                      </label>
                      <input
                        className="tf-form-contact-page-career w-node-d9cd3b58-7a1b-9aa5-356e-4e0e54234993-be3dbd7a w-input"
                        maxLength={256}
                        name="Your-Location"
                        data-name="Your Location"
                        aria-label="locaition"
                        placeholder="Your Location"
                        type="text"
                        id="Your-Location"
                      />
                    </div>
                    <div className="input-field text-area">
                      <label htmlFor="Message" className="contact-form-label">
                        Message
                      </label>
                      <textarea
                        className="tf-form-contact-page-career textarea w-input"
                        maxLength={5000}
                        name="Message"
                        data-name="Message"
                        aria-label="message"
                        placeholder="Write your message..."
                        id="Message"
                      ></textarea>
                    </div>
                    <div className="wrap-btn-submit">
                      <input
                        type="submit"
                        data-wait="Please wait..."
                        className="submit-button-2 w-button"
                        defaultValue="Submit"
                      />
                      <Button href="#apl" label="Apply now" />
                    </div>
                  </form>
                  <div className="success-message w-form-done">
                    <div>Thank you for reaching out. We’ll get back to you shortly.</div>
                  </div>
                  <div className="error-message w-form-fail">
                    <div>Something went wrong. Please try again or contact us directly.</div>
                  </div>
                </div>
              </div>
            </div>
          </section>
          <section>
            <div className="space-150px responsive"></div>
          </section>
        </div>
        <SiteFooter currentPath="/careers/backend-engineer" pageId="6a9fe26ea1a780f1be3dbd7a" />
        <SiteMobileNav currentPath="/careers/backend-engineer" />
        <SiteSidebarDrawer socialLinks={[{ href: '#' }, { href: '#' }, { href: '#' }, { href: '#' }]} />
      </div>
    </>
  );
}
