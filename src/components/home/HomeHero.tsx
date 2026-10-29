export function HomeHero() {
  return (
    <section>
      <div className="hero">
        <div className="hr-top">
          <div className="hr-title-wrap">
            <h1 className="tl-effect-1">MonoFold</h1>
            <img src="/images/star.png" loading="eager" alt="star" className="star-hero" />
            <div className="tl-effect-2">Studio</div>
          </div>
          <div className="hr-title-sufix">
            <div>Creative Services</div>
            <div className="hrtl-line"></div>
            <div>Ideas in Action</div>
          </div>
        </div>
        <div className="wrap-text-slip _3 hr">
          <div className="text-slip">
            <div className="text-slip-small hrr">
              Turning bold ideas into meaningful digital experiences that connect, inspire, and move brands
              forward.
            </div>
          </div>
          <div className="text-slip">
            <div className="text-slip-small hrr">
              Turning bold ideas into meaningful digital experiences that connect, inspire, and move brands
              forward.
            </div>
          </div>
        </div>
        <div className="hr-bottom-content">
          <div className="hrb-content">
            <div className="hrb-counter">
              <div className="hrb-number">99%</div>
              <div className="hrb-title">CLIENT SATISFACTION SUCCESS RATE</div>
              <div className="hrb-description">
                From first concept to final delivery, we work closely with our clients to create thoughtful
                digital experiences.
              </div>
            </div>
            <div className="hrb-overlay"></div>
            <div className="hrb-slider">
              <div className="wwdo-wrap">
                <div className="pm-dot-2 white flicker"></div>
                <div>What We Do</div>
              </div>
              <div
                data-delay="4000"
                data-animation="slide"
                className="box-slider-wrap w-slider"
                data-autoplay="false"
                data-easing="ease"
                data-hide-arrows="false"
                data-disable-swipe="false"
                data-autoplay-limit="0"
                data-nav-spacing="3"
                data-duration="500"
                data-infinite="true"
              >
                <div className="box-slider-mask w-slider-mask">
                  <div className="box-slider w-slide">
                    <div className="box-item">
                      <div className="box-image-wrap">
                        <img
                          loading="eager"
                          src="/images/22.png"
                          alt="Portrait of a young man in a black shirt looking to the left against an orange background with blurred white clock numbers 12, 3, 6, and 9 around him."
                          className="box-image"
                        />
                      </div>
                      <div className="box-content">
                        <div className="box-subtitle">Guidelines/Deck</div>
                        <div className="box-title">Brand Strategy</div>
                      </div>
                    </div>
                  </div>
                  <div className="box-slider w-slide">
                    <div className="box-item">
                      <div className="box-image-wrap">
                        <img
                          loading="eager"
                          src="/images/cr5.webp"
                          alt="Portrait of a person with short hair against an orange background, featuring a motion blur effect creating multiple overlapping profiles."
                          className="box-image"
                        />
                      </div>
                      <div className="box-content">
                        <div className="box-subtitle">Brand Image</div>
                        <div className="box-title">Visual Identity</div>
                      </div>
                    </div>
                  </div>
                  <div className="box-slider w-slide">
                    <div className="box-item">
                      <div className="box-image-wrap">
                        <img
                          loading="eager"
                          src="/images/h31.webp"
                          alt="Portrait of a man with short black hair and a beard, wearing a black shirt, illuminated by red and blue lighting against a blue background."
                          sizes="(max-width: 802px) 100vw, 802px"
                          srcSet="/images/h31-p-500.webp 500w, /images/h31-p-800.webp 800w, /images/h31.webp 802w"
                          className="box-image"
                        />
                      </div>
                      <div className="box-content">
                        <div className="box-subtitle">Value Proposition</div>
                        <div className="box-title">Market Positioning</div>
                      </div>
                    </div>
                  </div>
                  <div className="box-slider w-slide">
                    <div className="box-item">
                      <div className="box-image-wrap">
                        <img
                          loading="eager"
                          src="/images/h34.webp"
                          alt="Man with dark hair, beard, and mustache wearing a light-colored sweatshirt, illuminated by red light casting a shadow on the wall behind him."
                          sizes="(max-width: 802px) 100vw, 802px"
                          srcSet="/images/h34-p-500.webp 500w, /images/h34-p-800.webp 800w, /images/h34.webp 802w"
                          className="box-image"
                        />
                      </div>
                      <div className="box-content">
                        <div className="box-subtitle">Tone & Style</div>
                        <div className="box-title">Brand Voice</div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="box-arrow left w-slider-arrow-left">
                  <img src="/images/al1.svg" loading="lazy" alt="ar" className="arsl _1" />
                  <img src="/images/al2.svg" loading="lazy" alt="ar" className="arsl _2" />
                </div>
                <div className="box-arrow right w-slider-arrow-right">
                  <img src="/images/ar1.svg" loading="lazy" alt="ar" className="arsl _1" />
                  <img src="/images/ar2-2.svg" loading="lazy" alt="ar" className="arsl _2" />
                </div>
                <div className="slide-nav-6 w-slider-nav w-round w-num"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
