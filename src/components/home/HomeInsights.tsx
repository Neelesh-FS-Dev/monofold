import { homeInsightPosts } from '../../data/homeInsights';

import { Button } from '../ui/Button';

export function HomeInsights() {
  return (
    <section>
      <div className="space-140px responsive"></div>
      <div className="w-layout-blockcontainer container w-container">
        <div data-wf--subtitle-slip--variant="base" className="subtitle-slip subtitle">
          <div className="partner-image-list">
            <div>{'LATEST NEWs \u2014 LATEST NEWs \u2014 '}</div>
            <div>{'LATEST NEWs \u2014 LATEST NEWs \u2014 '}</div>
            <div>{'LATEST NEWs \u2014 LATEST NEWs \u2014 '}</div>
            <div>{'LATEST NEWs \u2014 LATEST NEWs \u2014 '}</div>
          </div>
          <div className="partner-image-list">
            <div>{'LATEST NEWs \u2014 LATEST NEWs \u2014 '}</div>
            <div>{'LATEST NEWs \u2014 LATEST NEWs \u2014 '}</div>
            <div>{'LATEST NEWs \u2014 LATEST NEWs \u2014 '}</div>
            <div>{'LATEST NEWs \u2014 LATEST NEWs \u2014 '}</div>
          </div>
        </div>
        <div className="lt-top">
          <div className="lt-left">
            <h2 {...{ splittext: '' }} className="heading">
              Perspectives From Our Creative World
            </h2>
          </div>
          <div className="lt-right fade-in-up-4">
            <div>
              By combining strategy, design, and technology, we transform ideas into meaningful digital.
            </div>
            <Button href="/news" label="read more" />
          </div>
        </div>
        <div className="lt-bottom">
          <div className="drag-wrap">
            <div>
              drag to
              <br />
              {' move'}
            </div>
          </div>
          <div
            data-delay="4000"
            data-animation="slide"
            className="post-slider-wrap w-slider"
            data-autoplay="false"
            data-easing="ease"
            data-hide-arrows="false"
            data-disable-swipe="false"
            data-autoplay-limit="0"
            data-nav-spacing="3"
            data-duration="500"
            data-infinite="true"
          >
            <div className="post-slider-mask w-slider-mask">
              {homeInsightPosts.map((post) => (
                <div key={post.slug} className="post-slider w-slide">
                  <div className="post-list-wrap w-dyn-list">
                    <div role="list" className="post-list carousel w-dyn-items">
                      <div role="listitem" className="post-item w-dyn-item">
                        <div className="post-item-inner">
                          <div className="pl-content">
                            <div className="post-date">
                              <div className="post-day">{post.day}</div>
                              <div className="divider-post"></div>
                              <div className="post-month">{post.month}</div>
                            </div>
                            <div className="space-blank"></div>
                            <div className="post-category">{post.category}</div>
                            <div className="pl-title">{post.title}</div>
                            <div className="pl-excerpt">{post.excerpt}</div>
                          </div>
                          <div className="pl-image">
                            <img alt={post.title} loading="lazy" src={post.image} className="pl-main-image" />
                          </div>
                        </div>
                        <a href={`/post/${post.slug}`} className="post-link-box w-inline-block"></a>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="left-arrow-4 w-slider-arrow-left">
              <div className="w-icon-slider-left"></div>
            </div>
            <div className="right-arrow-4 w-slider-arrow-right">
              <div className="w-icon-slider-right"></div>
            </div>
            <div className="slide-nav-4 w-slider-nav w-round w-num"></div>
          </div>
        </div>
      </div>
      <div className="space-150px responsive"></div>
    </section>
  );
}
