export function HomeCta() {
  return (
    <section className="bg-dark">
      <div className="git-scroll-content">
        <div className="git-scroll-image-wrap">
          <img
            src="/images/h25.webp"
            loading="lazy"
            sizes="100vw"
            srcSet="/images/h25-p-500.webp 500w, /images/h25-p-800.webp 800w, /images/h25-p-1080.webp 1080w, /images/h25-p-1600.webp 1600w, /images/h25.webp 1920w"
            alt="imscroll"
            className="git-scroll-image"
          />
          <div className="git-scroll-image overlay"></div>
        </div>
        <div className="git-content">
          <div className="git-subtitle-slip">
            <div className="subtitle-slip subtitle git">
              <div className="partner-image-list">
                <div>{'get in touch - get in touch - '}</div>
                <div>{'get in touch - get in touch - '}</div>
                <div>{'get in touch - get in touch - '}</div>
                <div>{'get in touch - get in touch - '}</div>
              </div>
              <div className="partner-image-list">
                <div>{'get in touch - get in touch - '}</div>
                <div>{'get in touch - get in touch - '}</div>
                <div>{'get in touch - get in touch - '}</div>
                <div>{'get in touch - get in touch - '}</div>
              </div>
            </div>
          </div>
          <h2 className="git-title">Start With Us</h2>
          <div className="git-description">
            We’re passionate about innovation, brilliant ideas and the execution that brings it all together
            in one beautiful experience.
          </div>
        </div>
        <div className="git-scroll-image-col-1">
          <div className="gits-image">
            <img src="/images/h26.webp" loading="lazy" alt="asas" className="gits-img" />
          </div>
          <div className="gits-image">
            <img src="/images/h28.webp" loading="lazy" alt="asas" className="gits-img" />
          </div>
        </div>
        <div className="git-scroll-image-col-1 _2">
          <div className="gits-image">
            <img src="/images/h27.webp" loading="lazy" alt="asas" className="gits-img" />
          </div>
          <div className="gits-image">
            <img src="/images/h29.webp" loading="lazy" alt="asas" className="gits-img" />
          </div>
        </div>
      </div>
      <div className="divider-main"></div>
    </section>
  );
}
