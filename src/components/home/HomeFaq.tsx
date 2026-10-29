import { Button } from '../ui/Button';
import { homeFaqs } from '../../data/homeFaqs';

const FAQ_COMPONENT_ID = 'c477ffc5-8bd0-d991-ed60-a6becf3458c2';

export function HomeFaq() {
  return (
    <section>
      <div className="hth-section">
        <div className="hth-title">
          <div data-wf--heading-component--variant="base" className="heading-component">
            <div className="subtitle-slip subtitle">
              <div className="partner-image-list">
                <div>Here to Help — Here to Help —</div>
                <div>Here to Help — Here to Help —</div>
                <div>Here to Help — Here to Help —</div>
                <div>Here to Help — Here to Help —</div>
              </div>
              <div className="partner-image-list">
                <div>Here to Help — Here to Help —</div>
                <div>Here to Help — Here to Help —</div>
                <div>Here to Help — Here to Help —</div>
                <div>Here to Help — Here to Help —</div>
              </div>
            </div>
            <h2 {...{ splittext: '' }} className="heading">
              What You Need To Know
            </h2>
          </div>
        </div>
        <img
          src="/images/dot.webp"
          loading="lazy"
          sizes="100vw"
          srcSet="/images/dot-p-500.webp 500w, /images/dot-p-800.webp 800w, /images/dot-p-1080.webp 1080w, /images/dot.webp 1920w"
          alt="dot"
          className="dot-bg"
        />
        <div className="hth-faqs">
          {homeFaqs.map((faq, index) => {
            const variant = `w-variant-${faq.variantId}`;
            return (
              <div key={faq.variantId} className={`faqs-item-1 _${index + 1}`}>
                <div
                  data-wf--accordion-item--variant={`background-color-${faq.backgroundIndex}`}
                  data-wf-component-id={FAQ_COMPONENT_ID}
                  data-wf-variant-state={faq.variantId}
                  className={`accordion-item ${variant}`}
                >
                  <div className="accordion-item-inner">
                    <div className="bg-acc"></div>
                    <div className={`accordion-header accordion-action1 ${variant}`}>
                      <div className={`step ${variant}`}>
                        <div>
                          01
                          <br data-wf-component-id={FAQ_COMPONENT_ID} data-wf-variant-state="base" />
                        </div>
                      </div>
                      <div className={`accordion-title ${variant}`}>{faq.question}</div>
                      <div className="accordion-icon">
                        <div className="accordion-icon-plus _1"></div>
                        <div className="accordion-icon-plus _2"></div>
                      </div>
                    </div>
                    <div className={`accordion-content ${variant}`}>
                      <div className={`accordion-content-inner ${variant}`}>
                        <div>{faq.answer}</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
          <div className="faqs-content">
            <div className="faqc-title">Can’t find your answer?</div>
            <div className="faqc-description">
              If you have questions or need more details,
              <br />
              feel free to reach out.
            </div>
            <Button href="/contact-us" label="Let's talk today" variant="full-width-left" />
          </div>
        </div>
      </div>
    </section>
  );
}
