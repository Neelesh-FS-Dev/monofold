import { homeTestimonials } from '../../data/homeTestimonials';

const TRUST_AVATARS = ['/images/h14.webp', '/images/h15.webp', '/images/h14.webp', '/images/h17.webp'];
const PARTNER_LOGOS = [
  '/images/h20.webp',
  '/images/h21.webp',
  '/images/h22.webp',
  '/images/h23.webp',
  '/images/h24.webp',
];

export function HomeTestimonials() {
  return (
    <section className="bg-dark">
      <div className="space-140px responsive"></div>
      <div className="w-layout-blockcontainer container w-container">
        <div
          data-wf--subtitle-slip--variant="color-white"
          className="subtitle-slip subtitle w-variant-c59f5906-e8ab-454f-c89b-beebd4c41610"
        >
          <div className="partner-image-list">
            <div>{'testimonials \u2014 testimonials \u2014 '}</div>
            <div>{'testimonials \u2014 testimonials \u2014 '}</div>
            <div>{'testimonials \u2014 testimonials \u2014 '}</div>
            <div>{'testimonials \u2014 testimonials \u2014 '}</div>
          </div>
          <div className="partner-image-list">
            <div>{'testimonials \u2014 testimonials \u2014 '}</div>
            <div>{'testimonials \u2014 testimonials \u2014 '}</div>
            <div>{'testimonials \u2014 testimonials \u2014 '}</div>
            <div>{'testimonials \u2014 testimonials \u2014 '}</div>
          </div>
        </div>
        <div className="sv-top">
          <div className="sv-left">
            <h2 {...{ splittext: '' }} className="heading white">
              What Clients Say
            </h2>
          </div>
          <div className="sv-right">
            <div className="fade-in-up-3">
              By combining strategy, design, and technology, we transform ideas into meaningful digital.
            </div>
          </div>
        </div>
        <div className="testimonial-wrap">
          <div className="tt-info">
            <div className="tt-top">
              <div className="tt-intro">
                {'We\u2019ve delivered '}
                <span className="tt-text-hl">{'150+ projects '}</span>
                that help companies generate real results.
              </div>
            </div>
            <div className="tt-bottom">
              <div className="tt-image-wrap">
                {TRUST_AVATARS.map((src, index) => (
                  <img
                    key={`${index}-${src}`}
                    src={src}
                    loading="lazy"
                    alt="qt"
                    className={index === 0 ? 'tt-image-circle _1' : 'tt-image-circle'}
                  />
                ))}
              </div>
              <img src="/images/5star.png" loading="lazy" alt="qt" className="tt-image-star" />
              <div className="tt-title">Trusted by client worldwide</div>
              <img src="/images/qt.png" loading="lazy" alt="qt" className="tt-quote-image" />
            </div>
          </div>
          <div
            data-delay="3000"
            data-animation="slide"
            className="testimonial-slider w-slider"
            data-autoplay="true"
            data-easing="ease"
            data-hide-arrows="false"
            data-disable-swipe="false"
            data-autoplay-limit="0"
            data-nav-spacing="3"
            data-duration="500"
            data-infinite="true"
          >
            <div className="testimonial-slider-mask w-slider-mask">
              {homeTestimonials.map((testimonial) => (
                <div key={testimonial.name} className="testimonial-item w-slide">
                  <div className="testimonial-inner">
                    <div className="tt-star-wrap">
                      <div className="tt-star-box">
                        <img loading="lazy" src="/images/star.svg" alt="star" />
                        <div className="tt-star">4.9/5.0</div>
                      </div>
                    </div>
                    <div className="testimonial-top">
                      <div className="tt-info-wrap">
                        <div className="tt-image">
                          <img
                            loading="lazy"
                            src={testimonial.avatar}
                            alt="AVatar"
                            sizes={testimonial.avatarSrcSet ? '100vw' : undefined}
                            srcSet={testimonial.avatarSrcSet}
                            className="tt-img"
                          />
                        </div>
                        <div className="tt-content">
                          <div className="tt-name">{testimonial.name}</div>
                          <div className="tt-position">{testimonial.position}</div>
                        </div>
                        <div className="tt-divider"></div>
                      </div>
                    </div>
                    <div className="tt-description">{testimonial.quote}</div>
                  </div>
                </div>
              ))}
            </div>
            <div className="left-arrow-5 w-slider-arrow-left">
              <div className="w-icon-slider-left"></div>
            </div>
            <div className="right-arrow-5 w-slider-arrow-right">
              <div className="w-icon-slider-right"></div>
            </div>
            <div className="slide-nav-5 w-slider-nav w-round w-num"></div>
          </div>
        </div>
        <div className="our-partner">
          <div className="op-top">
            <div className="pn-text">our partner</div>
            <div className="divider-partner"></div>
          </div>
          <div className="op-image">
            {PARTNER_LOGOS.map((src, index) => (
              <img
                key={src}
                src={src}
                loading="lazy"
                alt="PN Image"
                className={index === 0 ? 'pn-img fade-in-up' : `pn-img fade-in-up-${index}`}
              />
            ))}
          </div>
        </div>
      </div>
      <div className="space-140px responsive"></div>
    </section>
  );
}
