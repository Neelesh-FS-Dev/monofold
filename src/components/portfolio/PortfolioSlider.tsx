import { Button } from '../ui/Button';
import { portfolioProjects } from '../../data/portfolio';

interface PortfolioSliderProps {
  /** Slug of the page being shown; its slide is marked as the current page. */
  currentSlug: string;
}

export function PortfolioSlider({ currentSlug }: PortfolioSliderProps) {
  return (
    <section className="bg-gray">
      <div className="space-110px responsive"></div>
      <div className="heading-component">
        <h2 {...{ splittext: '' }} className="heading none-space-top-mb">
          More Projects
        </h2>
      </div>
      <div className="portfolio-slider-wrap-drag">
        <div className="drag-wrap">
          <div>
            drag to
            <br />
            move
          </div>
        </div>
        <div
          data-delay="3000"
          data-animation="slide"
          className="portfolio-slider-wrap w-slider"
          data-autoplay="true"
          data-easing="ease"
          data-hide-arrows="false"
          data-disable-swipe="false"
          data-autoplay-limit="0"
          data-nav-spacing="3"
          data-duration="700"
          data-infinite="true"
        >
          <div className="portfolio-slider-mask w-slider-mask">
            {portfolioProjects.map((project) => {
              const isCurrent = project.slug === currentSlug;
              const href = `/portfolio/${project.slug}`;
              const imageSrc = `/images/${project.image}`;

              return (
                <div key={project.slug} className="portfolio-slider w-slide">
                  <div data-wf--portfolio-style-one--variant="base" className="w-dyn-list">
                    <div role="list" className="w-dyn-items">
                      <div role="listitem" className="w-dyn-item">
                        <div className="portfolio-slider-inner">
                          <div className="ps-image-wrap">
                            <div className="ps-overlay-image"></div>
                            <img
                              loading="eager"
                              src={`${imageSrc}.webp`}
                              alt=""
                              sizes="(max-width: 767px) 100vw, (max-width: 991px) 727px, 939px"
                              srcSet={`${imageSrc}-p-500.webp 500w, ${imageSrc}-p-800.webp 800w, ${imageSrc}.webp 1000w`}
                              className="ps-image"
                            />
                            <div className="ps-category">
                              <div>{project.category}</div>
                            </div>
                            <a
                              href={href}
                              aria-current={isCurrent ? 'page' : undefined}
                              className={
                                isCurrent ? 'link-box w-inline-block w--current' : 'link-box w-inline-block'
                              }
                            >
                              <div>linkbox</div>
                            </a>
                            <a
                              href={href}
                              aria-current={isCurrent ? 'page' : undefined}
                              className={
                                isCurrent
                                  ? 'pii-button w-inline-block w--current'
                                  : 'pii-button w-inline-block'
                              }
                            >
                              <img loading="lazy" src="/images/alr.svg" alt="ARU" className="au1" />
                              <img loading="lazy" src="/images/alr.svg" alt="ARU" className="au2" />
                            </a>
                          </div>
                          <div className="ps-content-wrap">
                            <div className="ps-title">{project.title}</div>
                            <div className="ps-wrap-button">
                              <Button href={href} label="View more" active={isCurrent} />
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
          <div className="left-arrow-2 w-slider-arrow-left">
            <div className="w-icon-slider-left"></div>
          </div>
          <div className="right-arrow-2 w-slider-arrow-right">
            <div className="w-icon-slider-right"></div>
          </div>
          <div className="slide-nav-2 w-slider-nav w-round w-num"></div>
        </div>
      </div>
      <div className="space-140px responsive"></div>
    </section>
  );
}
