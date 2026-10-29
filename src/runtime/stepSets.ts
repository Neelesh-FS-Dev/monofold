// Shared head styles and script lists used by pageRuntime.ts.
import type { InlineStep, ScriptStep } from './types.ts';

export const HEAD_STYLES_1: string[] = [
  'html.w-mod-js:not(.w-mod-ix3):is([SplitText]) {visibility: hidden !important;}html.w-mod-js:not(.w-mod-ix3):is([SplitText]) * {visibility: hidden !important;}html.w-mod-js:not(.w-mod-ix3) :is(.fade-in-down, .fade-zoom-in-1, .featured-card._01, .featured-card._02, .featured-card._03, .fade-in-down-2, .wrap-ptt-team-text, .fade-in-down-4, .fade-in-down-1, .fade-in-left-1, .fade-in-right-2, .sidebar-drawer, .ps-wrap-image-main .sps-main-image, .sidebar-toggle .sidebar-toggle-icon, .sidebar-toggle, .partner-image-list, .section-ab1 .hrab-text-bg, .section-ab1 .hrab-text, .button-footer, :is(.ot-bottom, .ot-bottom) .drag-wrap, :is(.icon-close, .icon-close) .icon-close-line._01, :is(.icon-close, .icon-close) .icon-close-line._02, .fade-zoom-in-4, :is(.icon-link, .icon-link) .ic1, .fade-in-up-4, .fade-in-up-3, :is(.ss-icb, .ss-icb) .ssicb-icon._1, :is(.ss-icb, .ss-icb) .ssicb-wrap-description, .mobile-navigation-panel, [data-wf-component-id="88e02f5b-d7ab-b58b-d10b-bb7078f2a71c"]:is([data-wf-variant-state="0a50037c-9178-0340-3752-7905852730dc"]):is(.sidebar-toggle), [data-wf-component-id="88e02f5b-d7ab-b58b-d10b-bb7078f2a71c"]:is([data-wf-variant-state="0a50037c-9178-0340-3752-7905852730dc"]) :is(.sidebar-toggle), .main-footer .button-footer, .fade-in-left-2, :is(.aa-item, .aa-item) .aa-bg-hover, .aa-item, .fade-in-right, :is(.portfolio-slider-inner, .portfolio-slider-inner) .pii-button, .fade-zoom-in-2, [data-wf-component-id="c477ffc5-8bd0-d991-ed60-a6becf3458c2"]:is([data-wf-variant-state="base"]):is(:is([data-wf-component-id="c477ffc5-8bd0-d991-ed60-a6becf3458c2"]:is(.accordion-action1), [data-wf-component-id="c477ffc5-8bd0-d991-ed60-a6becf3458c2"] :is(.accordion-action1)) + .accordion-content), [data-wf-component-id="c477ffc5-8bd0-d991-ed60-a6becf3458c2"]:is([data-wf-variant-state="base"]) :is(:is([data-wf-component-id="c477ffc5-8bd0-d991-ed60-a6becf3458c2"]:is(.accordion-action1), [data-wf-component-id="c477ffc5-8bd0-d991-ed60-a6becf3458c2"] :is(.accordion-action1)) + .accordion-content), [data-wf-component-id="c477ffc5-8bd0-d991-ed60-a6becf3458c2"]:is([data-wf-variant-state="base"]):is(.bg-acc:has(+ :is([data-wf-component-id="c477ffc5-8bd0-d991-ed60-a6becf3458c2"]:is(.accordion-action1), [data-wf-component-id="c477ffc5-8bd0-d991-ed60-a6becf3458c2"] :is(.accordion-action1)))), [data-wf-component-id="c477ffc5-8bd0-d991-ed60-a6becf3458c2"]:is([data-wf-variant-state="base"]) :is(.bg-acc:has(+ :is([data-wf-component-id="c477ffc5-8bd0-d991-ed60-a6becf3458c2"]:is(.accordion-action1), [data-wf-component-id="c477ffc5-8bd0-d991-ed60-a6becf3458c2"] :is(.accordion-action1)))), .fade-in-right-3, [data-wf-component-id="c477ffc5-8bd0-d991-ed60-a6becf3458c2"]:is([data-wf-variant-state="c45ad5af-8b9b-f26f-8e8b-2d16cce0d565"], [data-wf-variant-state="1502dfa8-2591-4f9e-7a34-1147b76028c8"], [data-wf-variant-state="a61a07b8-1b14-5a16-baf2-0910d7110a0c"], [data-wf-variant-state="80ba6a5e-dbef-f2fd-8bbc-ddd6c0d1218d"]):is(:is([data-wf-component-id="c477ffc5-8bd0-d991-ed60-a6becf3458c2"]:is(.accordion-action1), [data-wf-component-id="c477ffc5-8bd0-d991-ed60-a6becf3458c2"] :is(.accordion-action1)) + .accordion-content), [data-wf-component-id="c477ffc5-8bd0-d991-ed60-a6becf3458c2"]:is([data-wf-variant-state="c45ad5af-8b9b-f26f-8e8b-2d16cce0d565"], [data-wf-variant-state="1502dfa8-2591-4f9e-7a34-1147b76028c8"], [data-wf-variant-state="a61a07b8-1b14-5a16-baf2-0910d7110a0c"], [data-wf-variant-state="80ba6a5e-dbef-f2fd-8bbc-ddd6c0d1218d"]) :is(:is([data-wf-component-id="c477ffc5-8bd0-d991-ed60-a6becf3458c2"]:is(.accordion-action1), [data-wf-component-id="c477ffc5-8bd0-d991-ed60-a6becf3458c2"] :is(.accordion-action1)) + .accordion-content), .fade-in-up, .fade-in-down-3, .fade-zoom-in, .fade-in-left-4, .fade-zoom-in-3, .text-slip, .fade-in-right-4, .fade-in-left-3, .ieptt-image-1, .ieptt-image-2, :is(.wrap-btn-submit, .wrap-btn-submit) .btn-wrap-icon, :is(.wrap-btn-submit, .wrap-btn-submit) .btn-text-1, :is(.wrap-btn-submit, .wrap-btn-submit) .btn-text-2, .history .hidl-line.scroll, .history .hi-date-list-wrap, :is(.button-style-1, .button-style-1) .btn-wrap-icon, :is(.button-style-1, .button-style-1) .btn-text-1, :is(.button-style-1, .button-style-1) .btn-text-2, .section-op-scroll .op-scroll, .section-op-scroll .op-scroll-content, .fade-in-up-2, .fade-in-right-1, [data-wf-component-id="88e02f5b-d7ab-b58b-d10b-bb7078f2a71c"]:is([data-wf-variant-state="base"]):is(.sidebar-toggle), [data-wf-component-id="88e02f5b-d7ab-b58b-d10b-bb7078f2a71c"]:is([data-wf-variant-state="base"]) :is(.sidebar-toggle), :is(.portfolio-slider-wrap-drag, .portfolio-slider-wrap-drag) .drag-wrap, .fade-in-left, .fade-in-up-1, [SplitText], .hth-section .faqs-item-1._1, .hth-section .faqs-item-1._2, .hth-section .faqs-item-1._3, .hth-section .faqs-item-1._4, .hth-section .faqs-content, :is(.lt-bottom, .lt-bottom) .drag-wrap, .flicker) {visibility: hidden !important;}@media not all and (max-width: 479px) and (min-width: 0px){@media not all and (max-width: 767px) and (min-width: 480px){@media not all and (max-width: 991px) and (min-width: 768px){html.w-mod-js:not(.w-mod-ix3) :is(.wcu-wrap .wcu-text-first, .wcu-wrap .cart-item-1, .wcu-wrap .cart-item-2, .wcu-wrap .cart-item-3, .wcu-wrap .cart-item-4) {visibility: hidden !important;}}}}',
  'html.lenis {\n  height: auto;\n}\n\n.lenis.lenis-smooth {\n  scroll-behavior: auto;\n}\n\n.lenis.lenis-smooth [data-lenis-prevent] {\n  overscroll-behavior: contain;\n}\n\n.lenis.lenis-stopped {\n  overflow: hidden;\n}',
];

export const HEAD_STYLES_2: string[] = [
  'html.w-mod-js:not(.w-mod-ix3):is([SplitText]) {visibility: hidden !important;}html.w-mod-js:not(.w-mod-ix3):is([SplitText]) * {visibility: hidden !important;}html.w-mod-js:not(.w-mod-ix3) :is(.fade-in-down, .fade-zoom-in-1, .featured-card._01, .featured-card._02, .featured-card._03, .fade-in-down-2, .wrap-ptt-team-text, .fade-in-down-4, .fade-in-down-1, .fade-in-left-1, .fade-in-right-2, .sidebar-drawer, .ps-wrap-image-main .sps-main-image, .sidebar-toggle .sidebar-toggle-icon, .sidebar-toggle, .partner-image-list, .section-ab1 .hrab-text-bg, .section-ab1 .hrab-text, .button-footer, :is(.ot-bottom, .ot-bottom) .drag-wrap, :is(.icon-close, .icon-close) .icon-close-line._01, :is(.icon-close, .icon-close) .icon-close-line._02, .fade-zoom-in-4, :is(.icon-link, .icon-link) .ic1, .fade-in-up-4, .fade-in-up-3, :is(.ss-icb, .ss-icb) .ssicb-icon._1, :is(.ss-icb, .ss-icb) .ssicb-wrap-description, .mobile-navigation-panel, [data-wf-component-id="88e02f5b-d7ab-b58b-d10b-bb7078f2a71c"]:is([data-wf-variant-state="0a50037c-9178-0340-3752-7905852730dc"]):is(.sidebar-toggle), [data-wf-component-id="88e02f5b-d7ab-b58b-d10b-bb7078f2a71c"]:is([data-wf-variant-state="0a50037c-9178-0340-3752-7905852730dc"]) :is(.sidebar-toggle), .main-footer .button-footer, .fade-in-left-2, :is(.aa-item, .aa-item) .aa-bg-hover, .aa-item, .fade-in-right, :is(.portfolio-slider-inner, .portfolio-slider-inner) .pii-button, .fade-zoom-in-2, [data-wf-component-id="c477ffc5-8bd0-d991-ed60-a6becf3458c2"]:is([data-wf-variant-state="base"]):is(:is([data-wf-component-id="c477ffc5-8bd0-d991-ed60-a6becf3458c2"]:is(.accordion-action1), [data-wf-component-id="c477ffc5-8bd0-d991-ed60-a6becf3458c2"] :is(.accordion-action1)) + .accordion-content), [data-wf-component-id="c477ffc5-8bd0-d991-ed60-a6becf3458c2"]:is([data-wf-variant-state="base"]) :is(:is([data-wf-component-id="c477ffc5-8bd0-d991-ed60-a6becf3458c2"]:is(.accordion-action1), [data-wf-component-id="c477ffc5-8bd0-d991-ed60-a6becf3458c2"] :is(.accordion-action1)) + .accordion-content), [data-wf-component-id="c477ffc5-8bd0-d991-ed60-a6becf3458c2"]:is([data-wf-variant-state="base"]):is(.bg-acc:has(+ :is([data-wf-component-id="c477ffc5-8bd0-d991-ed60-a6becf3458c2"]:is(.accordion-action1), [data-wf-component-id="c477ffc5-8bd0-d991-ed60-a6becf3458c2"] :is(.accordion-action1)))), [data-wf-component-id="c477ffc5-8bd0-d991-ed60-a6becf3458c2"]:is([data-wf-variant-state="base"]) :is(.bg-acc:has(+ :is([data-wf-component-id="c477ffc5-8bd0-d991-ed60-a6becf3458c2"]:is(.accordion-action1), [data-wf-component-id="c477ffc5-8bd0-d991-ed60-a6becf3458c2"] :is(.accordion-action1)))), .fade-in-right-3, [data-wf-component-id="c477ffc5-8bd0-d991-ed60-a6becf3458c2"]:is([data-wf-variant-state="c45ad5af-8b9b-f26f-8e8b-2d16cce0d565"], [data-wf-variant-state="1502dfa8-2591-4f9e-7a34-1147b76028c8"], [data-wf-variant-state="a61a07b8-1b14-5a16-baf2-0910d7110a0c"], [data-wf-variant-state="80ba6a5e-dbef-f2fd-8bbc-ddd6c0d1218d"]):is(:is([data-wf-component-id="c477ffc5-8bd0-d991-ed60-a6becf3458c2"]:is(.accordion-action1), [data-wf-component-id="c477ffc5-8bd0-d991-ed60-a6becf3458c2"] :is(.accordion-action1)) + .accordion-content), [data-wf-component-id="c477ffc5-8bd0-d991-ed60-a6becf3458c2"]:is([data-wf-variant-state="c45ad5af-8b9b-f26f-8e8b-2d16cce0d565"], [data-wf-variant-state="1502dfa8-2591-4f9e-7a34-1147b76028c8"], [data-wf-variant-state="a61a07b8-1b14-5a16-baf2-0910d7110a0c"], [data-wf-variant-state="80ba6a5e-dbef-f2fd-8bbc-ddd6c0d1218d"]) :is(:is([data-wf-component-id="c477ffc5-8bd0-d991-ed60-a6becf3458c2"]:is(.accordion-action1), [data-wf-component-id="c477ffc5-8bd0-d991-ed60-a6becf3458c2"] :is(.accordion-action1)) + .accordion-content), .fade-in-up, .fade-in-down-3, .fade-zoom-in, .fade-in-left-4, .fade-zoom-in-3, .text-slip, .fade-in-right-4, .fade-in-left-3, .ieptt-image-1, .ieptt-image-2, :is(.wrap-btn-submit, .wrap-btn-submit) .btn-wrap-icon, :is(.wrap-btn-submit, .wrap-btn-submit) .btn-text-1, :is(.wrap-btn-submit, .wrap-btn-submit) .btn-text-2, .history .hidl-line.scroll, .history .hi-date-list-wrap, :is(.button-style-1, .button-style-1) .btn-wrap-icon, :is(.button-style-1, .button-style-1) .btn-text-1, :is(.button-style-1, .button-style-1) .btn-text-2, .section-op-scroll .op-scroll, .section-op-scroll .op-scroll-content, .fade-in-up-2, .fade-in-right-1, [data-wf-component-id="88e02f5b-d7ab-b58b-d10b-bb7078f2a71c"]:is([data-wf-variant-state="base"]):is(.sidebar-toggle), [data-wf-component-id="88e02f5b-d7ab-b58b-d10b-bb7078f2a71c"]:is([data-wf-variant-state="base"]) :is(.sidebar-toggle), :is(.portfolio-slider-wrap-drag, .portfolio-slider-wrap-drag) .drag-wrap, .fade-in-left, .fade-in-up-1, [SplitText], .hth-section .faqs-item-1._1, .hth-section .faqs-item-1._2, .hth-section .faqs-item-1._3, .hth-section .faqs-item-1._4, .hth-section .faqs-content, :is(.lt-bottom, .lt-bottom) .drag-wrap, .flicker, .process-sticky-wrapper .cube-wrapper, .process-sticky-wrapper .prc-line-wrap, .process-sticky-wrapper .prc-subtitle, .process-sticky-wrapper .cb-title._1, .process-sticky-wrapper .cb-description._1, .process-sticky-wrapper .cb-title._2, .process-sticky-wrapper .cb-description._2, .process-sticky-wrapper .cb-title._3, .process-sticky-wrapper .cb-description._3, .process-sticky-wrapper .cb-title._4, .process-sticky-wrapper .cb-description._4) {visibility: hidden !important;}@media not all and (max-width: 479px) and (min-width: 0px){@media not all and (max-width: 767px) and (min-width: 480px){@media not all and (max-width: 991px) and (min-width: 768px){html.w-mod-js:not(.w-mod-ix3) :is(.wcu-wrap .wcu-text-first, .wcu-wrap .cart-item-1, .wcu-wrap .cart-item-2, .wcu-wrap .cart-item-3, .wcu-wrap .cart-item-4) {visibility: hidden !important;}}}}',
  'html.lenis {\n  height: auto;\n}\n\n.lenis.lenis-smooth {\n  scroll-behavior: auto;\n}\n\n.lenis.lenis-smooth [data-lenis-prevent] {\n  overscroll-behavior: contain;\n}\n\n.lenis.lenis-stopped {\n  overflow: hidden;\n}',
];

export const HEAD_STYLES_3: string[] = [
  'html.w-mod-js:not(.w-mod-ix3):is([SplitText]) {visibility: hidden !important;}html.w-mod-js:not(.w-mod-ix3):is([SplitText]) * {visibility: hidden !important;}html.w-mod-js:not(.w-mod-ix3) :is(.fade-in-down, .fade-zoom-in-1, .featured-card._01, .featured-card._02, .featured-card._03, .fade-in-down-2, .wrap-ptt-team-text, .fade-in-down-4, .fade-in-down-1, .fade-in-left-1, .fade-in-right-2, .sidebar-drawer, .ps-wrap-image-main .sps-main-image, .sidebar-toggle .sidebar-toggle-icon, .sidebar-toggle, .partner-image-list, .section-ab1 .hrab-text-bg, .section-ab1 .hrab-text, .button-footer, :is(.ot-bottom, .ot-bottom) .drag-wrap, :is(.icon-close, .icon-close) .icon-close-line._01, :is(.icon-close, .icon-close) .icon-close-line._02, .fade-zoom-in-4, :is(.icon-link, .icon-link) .ic1, .fade-in-up-4, .fade-in-up-3, :is(.ss-icb, .ss-icb) .ssicb-icon._1, :is(.ss-icb, .ss-icb) .ssicb-wrap-description, .mobile-navigation-panel, [data-wf-component-id="88e02f5b-d7ab-b58b-d10b-bb7078f2a71c"]:is([data-wf-variant-state="0a50037c-9178-0340-3752-7905852730dc"]):is(.sidebar-toggle), [data-wf-component-id="88e02f5b-d7ab-b58b-d10b-bb7078f2a71c"]:is([data-wf-variant-state="0a50037c-9178-0340-3752-7905852730dc"]) :is(.sidebar-toggle), .main-footer .button-footer, .fade-in-left-2, :is(.aa-item, .aa-item) .aa-bg-hover, .aa-item, .fade-in-right, :is(.portfolio-slider-inner, .portfolio-slider-inner) .pii-button, .fade-zoom-in-2, [data-wf-component-id="c477ffc5-8bd0-d991-ed60-a6becf3458c2"]:is([data-wf-variant-state="base"]):is(:is([data-wf-component-id="c477ffc5-8bd0-d991-ed60-a6becf3458c2"]:is(.accordion-action1), [data-wf-component-id="c477ffc5-8bd0-d991-ed60-a6becf3458c2"] :is(.accordion-action1)) + .accordion-content), [data-wf-component-id="c477ffc5-8bd0-d991-ed60-a6becf3458c2"]:is([data-wf-variant-state="base"]) :is(:is([data-wf-component-id="c477ffc5-8bd0-d991-ed60-a6becf3458c2"]:is(.accordion-action1), [data-wf-component-id="c477ffc5-8bd0-d991-ed60-a6becf3458c2"] :is(.accordion-action1)) + .accordion-content), [data-wf-component-id="c477ffc5-8bd0-d991-ed60-a6becf3458c2"]:is([data-wf-variant-state="base"]):is(.bg-acc:has(+ :is([data-wf-component-id="c477ffc5-8bd0-d991-ed60-a6becf3458c2"]:is(.accordion-action1), [data-wf-component-id="c477ffc5-8bd0-d991-ed60-a6becf3458c2"] :is(.accordion-action1)))), [data-wf-component-id="c477ffc5-8bd0-d991-ed60-a6becf3458c2"]:is([data-wf-variant-state="base"]) :is(.bg-acc:has(+ :is([data-wf-component-id="c477ffc5-8bd0-d991-ed60-a6becf3458c2"]:is(.accordion-action1), [data-wf-component-id="c477ffc5-8bd0-d991-ed60-a6becf3458c2"] :is(.accordion-action1)))), .fade-in-right-3, [data-wf-component-id="c477ffc5-8bd0-d991-ed60-a6becf3458c2"]:is([data-wf-variant-state="c45ad5af-8b9b-f26f-8e8b-2d16cce0d565"], [data-wf-variant-state="1502dfa8-2591-4f9e-7a34-1147b76028c8"], [data-wf-variant-state="a61a07b8-1b14-5a16-baf2-0910d7110a0c"], [data-wf-variant-state="80ba6a5e-dbef-f2fd-8bbc-ddd6c0d1218d"]):is(:is([data-wf-component-id="c477ffc5-8bd0-d991-ed60-a6becf3458c2"]:is(.accordion-action1), [data-wf-component-id="c477ffc5-8bd0-d991-ed60-a6becf3458c2"] :is(.accordion-action1)) + .accordion-content), [data-wf-component-id="c477ffc5-8bd0-d991-ed60-a6becf3458c2"]:is([data-wf-variant-state="c45ad5af-8b9b-f26f-8e8b-2d16cce0d565"], [data-wf-variant-state="1502dfa8-2591-4f9e-7a34-1147b76028c8"], [data-wf-variant-state="a61a07b8-1b14-5a16-baf2-0910d7110a0c"], [data-wf-variant-state="80ba6a5e-dbef-f2fd-8bbc-ddd6c0d1218d"]) :is(:is([data-wf-component-id="c477ffc5-8bd0-d991-ed60-a6becf3458c2"]:is(.accordion-action1), [data-wf-component-id="c477ffc5-8bd0-d991-ed60-a6becf3458c2"] :is(.accordion-action1)) + .accordion-content), .fade-in-up, .fade-in-down-3, .fade-zoom-in, .fade-in-left-4, .fade-zoom-in-3, .text-slip, .fade-in-right-4, .fade-in-left-3, .ieptt-image-1, .ieptt-image-2, :is(.wrap-btn-submit, .wrap-btn-submit) .btn-wrap-icon, :is(.wrap-btn-submit, .wrap-btn-submit) .btn-text-1, :is(.wrap-btn-submit, .wrap-btn-submit) .btn-text-2, .history .hidl-line.scroll, .history .hi-date-list-wrap, :is(.button-style-1, .button-style-1) .btn-wrap-icon, :is(.button-style-1, .button-style-1) .btn-text-1, :is(.button-style-1, .button-style-1) .btn-text-2, .section-op-scroll .op-scroll, .section-op-scroll .op-scroll-content, .fade-in-up-2, .fade-in-right-1, [data-wf-component-id="88e02f5b-d7ab-b58b-d10b-bb7078f2a71c"]:is([data-wf-variant-state="base"]):is(.sidebar-toggle), [data-wf-component-id="88e02f5b-d7ab-b58b-d10b-bb7078f2a71c"]:is([data-wf-variant-state="base"]) :is(.sidebar-toggle), :is(.portfolio-slider-wrap-drag, .portfolio-slider-wrap-drag) .drag-wrap, .fade-in-left, .fade-in-up-1, [SplitText], .hth-section .faqs-item-1._1, .hth-section .faqs-item-1._2, .hth-section .faqs-item-1._3, .hth-section .faqs-item-1._4, .hth-section .faqs-content, :is(.lt-bottom, .lt-bottom) .drag-wrap, .flicker, .oa-img._1, .oa-img._3, .oa-img._4, .oa-img._2, .th-team-item._5 .th-arhv, .wwa-content, .box-scroll-wrap .wpl-item-2.background-color-7._3, .box-scroll-wrap .wpl-item-2.background-color-2._2, .box-scroll-wrap .wpl-item-2._1, .box-scroll-wrap .wpl-item-2.background-color-12._4, .box-scroll-wrap .wpl-item-2.background-color-12._5, :is(.th-team-item, .th-team-item) .th-arhv, .star-hero, .tl-effect-1, .tl-effect-2, .hr-title-sufix, .hrtl-line, .hr-bottom-content, .wrap-text-slip._3.hr, .ti-image._3, .ti-image._1) {visibility: hidden !important;}@media not all and (max-width: 479px) and (min-width: 0px){@media not all and (max-width: 767px) and (min-width: 480px){@media not all and (max-width: 991px) and (min-width: 768px){html.w-mod-js:not(.w-mod-ix3) :is(.wcu-wrap .wcu-text-first, .wcu-wrap .cart-item-1, .wcu-wrap .cart-item-2, .wcu-wrap .cart-item-3, .wcu-wrap .cart-item-4, .svl2-item, .svl2-item .svl-image, .svl2-item .sv-description-2, .svl2-item .svft-list, .svl2-item .svl-button, .git-scroll-content .git-scroll-image, .git-scroll-content .gits-img, .git-scroll-content .git-scroll-image.overlay) {visibility: hidden !important;}}}}@media not all and (max-width: 479px) and (min-width: 0px){@media not all and (max-width: 767px) and (min-width: 480px){html.w-mod-js:not(.w-mod-ix3) :is(.hr-bottom-content .hrb-content, .hr-bottom-content .hrb-counter, .hr-bottom-content .hrb-slider, .hr-bottom-content .hrb-overlay) {visibility: hidden !important;}}}@media not all and (min-width: 992px){html.w-mod-js:not(.w-mod-ix3) :is(.git-scroll-content .git-scroll-image, .git-scroll-content .gits-img, .git-scroll-content .git-scroll-image.overlay) {visibility: hidden !important;}}',
  'html.lenis {\n  height: auto;\n}\n\n.lenis.lenis-smooth {\n  scroll-behavior: auto;\n}\n\n.lenis.lenis-smooth [data-lenis-prevent] {\n  overscroll-behavior: contain;\n}\n\n.lenis.lenis-stopped {\n  overflow: hidden;\n}',
];

export const HEAD_STYLES_4: string[] = [
  'html.w-mod-js:not(.w-mod-ix3):is([SplitText]) {visibility: hidden !important;}html.w-mod-js:not(.w-mod-ix3):is([SplitText]) * {visibility: hidden !important;}html.w-mod-js:not(.w-mod-ix3) :is(.fade-in-down, .fade-zoom-in-1, .featured-card._01, .featured-card._02, .featured-card._03, .fade-in-down-2, .wrap-ptt-team-text, .fade-in-down-4, .fade-in-down-1, .fade-in-left-1, .fade-in-right-2, .sidebar-drawer, .ps-wrap-image-main .sps-main-image, .sidebar-toggle .sidebar-toggle-icon, .sidebar-toggle, .partner-image-list, .section-ab1 .hrab-text-bg, .section-ab1 .hrab-text, .button-footer, :is(.ot-bottom, .ot-bottom) .drag-wrap, :is(.icon-close, .icon-close) .icon-close-line._01, :is(.icon-close, .icon-close) .icon-close-line._02, .fade-zoom-in-4, :is(.icon-link, .icon-link) .ic1, .fade-in-up-4, .fade-in-up-3, :is(.ss-icb, .ss-icb) .ssicb-icon._1, :is(.ss-icb, .ss-icb) .ssicb-wrap-description, .mobile-navigation-panel, [data-wf-component-id="88e02f5b-d7ab-b58b-d10b-bb7078f2a71c"]:is([data-wf-variant-state="0a50037c-9178-0340-3752-7905852730dc"]):is(.sidebar-toggle), [data-wf-component-id="88e02f5b-d7ab-b58b-d10b-bb7078f2a71c"]:is([data-wf-variant-state="0a50037c-9178-0340-3752-7905852730dc"]) :is(.sidebar-toggle), .main-footer .button-footer, .fade-in-left-2, :is(.aa-item, .aa-item) .aa-bg-hover, .aa-item, .fade-in-right, :is(.portfolio-slider-inner, .portfolio-slider-inner) .pii-button, .fade-zoom-in-2, [data-wf-component-id="c477ffc5-8bd0-d991-ed60-a6becf3458c2"]:is([data-wf-variant-state="base"]):is(:is([data-wf-component-id="c477ffc5-8bd0-d991-ed60-a6becf3458c2"]:is(.accordion-action1), [data-wf-component-id="c477ffc5-8bd0-d991-ed60-a6becf3458c2"] :is(.accordion-action1)) + .accordion-content), [data-wf-component-id="c477ffc5-8bd0-d991-ed60-a6becf3458c2"]:is([data-wf-variant-state="base"]) :is(:is([data-wf-component-id="c477ffc5-8bd0-d991-ed60-a6becf3458c2"]:is(.accordion-action1), [data-wf-component-id="c477ffc5-8bd0-d991-ed60-a6becf3458c2"] :is(.accordion-action1)) + .accordion-content), [data-wf-component-id="c477ffc5-8bd0-d991-ed60-a6becf3458c2"]:is([data-wf-variant-state="base"]):is(.bg-acc:has(+ :is([data-wf-component-id="c477ffc5-8bd0-d991-ed60-a6becf3458c2"]:is(.accordion-action1), [data-wf-component-id="c477ffc5-8bd0-d991-ed60-a6becf3458c2"] :is(.accordion-action1)))), [data-wf-component-id="c477ffc5-8bd0-d991-ed60-a6becf3458c2"]:is([data-wf-variant-state="base"]) :is(.bg-acc:has(+ :is([data-wf-component-id="c477ffc5-8bd0-d991-ed60-a6becf3458c2"]:is(.accordion-action1), [data-wf-component-id="c477ffc5-8bd0-d991-ed60-a6becf3458c2"] :is(.accordion-action1)))), .fade-in-right-3, [data-wf-component-id="c477ffc5-8bd0-d991-ed60-a6becf3458c2"]:is([data-wf-variant-state="c45ad5af-8b9b-f26f-8e8b-2d16cce0d565"], [data-wf-variant-state="1502dfa8-2591-4f9e-7a34-1147b76028c8"], [data-wf-variant-state="a61a07b8-1b14-5a16-baf2-0910d7110a0c"], [data-wf-variant-state="80ba6a5e-dbef-f2fd-8bbc-ddd6c0d1218d"]):is(:is([data-wf-component-id="c477ffc5-8bd0-d991-ed60-a6becf3458c2"]:is(.accordion-action1), [data-wf-component-id="c477ffc5-8bd0-d991-ed60-a6becf3458c2"] :is(.accordion-action1)) + .accordion-content), [data-wf-component-id="c477ffc5-8bd0-d991-ed60-a6becf3458c2"]:is([data-wf-variant-state="c45ad5af-8b9b-f26f-8e8b-2d16cce0d565"], [data-wf-variant-state="1502dfa8-2591-4f9e-7a34-1147b76028c8"], [data-wf-variant-state="a61a07b8-1b14-5a16-baf2-0910d7110a0c"], [data-wf-variant-state="80ba6a5e-dbef-f2fd-8bbc-ddd6c0d1218d"]) :is(:is([data-wf-component-id="c477ffc5-8bd0-d991-ed60-a6becf3458c2"]:is(.accordion-action1), [data-wf-component-id="c477ffc5-8bd0-d991-ed60-a6becf3458c2"] :is(.accordion-action1)) + .accordion-content), .fade-in-up, .fade-in-down-3, .fade-zoom-in, .fade-in-left-4, .fade-zoom-in-3, .text-slip, .fade-in-right-4, .fade-in-left-3, .ieptt-image-1, .ieptt-image-2, :is(.wrap-btn-submit, .wrap-btn-submit) .btn-wrap-icon, :is(.wrap-btn-submit, .wrap-btn-submit) .btn-text-1, :is(.wrap-btn-submit, .wrap-btn-submit) .btn-text-2, .history .hidl-line.scroll, .history .hi-date-list-wrap, :is(.button-style-1, .button-style-1) .btn-wrap-icon, :is(.button-style-1, .button-style-1) .btn-text-1, :is(.button-style-1, .button-style-1) .btn-text-2, .section-op-scroll .op-scroll, .section-op-scroll .op-scroll-content, .fade-in-up-2, .fade-in-right-1, [data-wf-component-id="88e02f5b-d7ab-b58b-d10b-bb7078f2a71c"]:is([data-wf-variant-state="base"]):is(.sidebar-toggle), [data-wf-component-id="88e02f5b-d7ab-b58b-d10b-bb7078f2a71c"]:is([data-wf-variant-state="base"]) :is(.sidebar-toggle), :is(.portfolio-slider-wrap-drag, .portfolio-slider-wrap-drag) .drag-wrap, .fade-in-left, .fade-in-up-1, [SplitText], .hth-section .faqs-item-1._1, .hth-section .faqs-item-1._2, .hth-section .faqs-item-1._3, .hth-section .faqs-item-1._4, .hth-section .faqs-content, :is(.lt-bottom, .lt-bottom) .drag-wrap, .flicker, :is(.team-item-inner, .team-item-inner) .ot-btn-more) {visibility: hidden !important;}@media not all and (max-width: 479px) and (min-width: 0px){@media not all and (max-width: 767px) and (min-width: 480px){@media not all and (max-width: 991px) and (min-width: 768px){html.w-mod-js:not(.w-mod-ix3) :is(.wcu-wrap .wcu-text-first, .wcu-wrap .cart-item-1, .wcu-wrap .cart-item-2, .wcu-wrap .cart-item-3, .wcu-wrap .cart-item-4) {visibility: hidden !important;}}}}',
  'html.lenis {\n  height: auto;\n}\n\n.lenis.lenis-smooth {\n  scroll-behavior: auto;\n}\n\n.lenis.lenis-smooth [data-lenis-prevent] {\n  overscroll-behavior: contain;\n}\n\n.lenis.lenis-stopped {\n  overflow: hidden;\n}',
];

export const HEAD_STYLES_5: string[] = [
  'html.w-mod-js:not(.w-mod-ix3):is([SplitText]) {visibility: hidden !important;}html.w-mod-js:not(.w-mod-ix3):is([SplitText]) * {visibility: hidden !important;}html.w-mod-js:not(.w-mod-ix3) :is(.fade-in-down, .fade-zoom-in-1, .featured-card._01, .featured-card._02, .featured-card._03, .fade-in-down-2, .wrap-ptt-team-text, .fade-in-down-4, .fade-in-down-1, .fade-in-left-1, .fade-in-right-2, .sidebar-drawer, .ps-wrap-image-main .sps-main-image, .sidebar-toggle .sidebar-toggle-icon, .sidebar-toggle, .partner-image-list, .section-ab1 .hrab-text-bg, .section-ab1 .hrab-text, .button-footer, :is(.ot-bottom, .ot-bottom) .drag-wrap, :is(.icon-close, .icon-close) .icon-close-line._01, :is(.icon-close, .icon-close) .icon-close-line._02, .fade-zoom-in-4, :is(.icon-link, .icon-link) .ic1, .fade-in-up-4, .fade-in-up-3, :is(.ss-icb, .ss-icb) .ssicb-icon._1, :is(.ss-icb, .ss-icb) .ssicb-wrap-description, .mobile-navigation-panel, [data-wf-component-id="88e02f5b-d7ab-b58b-d10b-bb7078f2a71c"]:is([data-wf-variant-state="0a50037c-9178-0340-3752-7905852730dc"]):is(.sidebar-toggle), [data-wf-component-id="88e02f5b-d7ab-b58b-d10b-bb7078f2a71c"]:is([data-wf-variant-state="0a50037c-9178-0340-3752-7905852730dc"]) :is(.sidebar-toggle), .main-footer .button-footer, .fade-in-left-2, :is(.aa-item, .aa-item) .aa-bg-hover, .aa-item, .fade-in-right, :is(.portfolio-slider-inner, .portfolio-slider-inner) .pii-button, .fade-zoom-in-2, [data-wf-component-id="c477ffc5-8bd0-d991-ed60-a6becf3458c2"]:is([data-wf-variant-state="base"]):is(:is([data-wf-component-id="c477ffc5-8bd0-d991-ed60-a6becf3458c2"]:is(.accordion-action1), [data-wf-component-id="c477ffc5-8bd0-d991-ed60-a6becf3458c2"] :is(.accordion-action1)) + .accordion-content), [data-wf-component-id="c477ffc5-8bd0-d991-ed60-a6becf3458c2"]:is([data-wf-variant-state="base"]) :is(:is([data-wf-component-id="c477ffc5-8bd0-d991-ed60-a6becf3458c2"]:is(.accordion-action1), [data-wf-component-id="c477ffc5-8bd0-d991-ed60-a6becf3458c2"] :is(.accordion-action1)) + .accordion-content), [data-wf-component-id="c477ffc5-8bd0-d991-ed60-a6becf3458c2"]:is([data-wf-variant-state="base"]):is(.bg-acc:has(+ :is([data-wf-component-id="c477ffc5-8bd0-d991-ed60-a6becf3458c2"]:is(.accordion-action1), [data-wf-component-id="c477ffc5-8bd0-d991-ed60-a6becf3458c2"] :is(.accordion-action1)))), [data-wf-component-id="c477ffc5-8bd0-d991-ed60-a6becf3458c2"]:is([data-wf-variant-state="base"]) :is(.bg-acc:has(+ :is([data-wf-component-id="c477ffc5-8bd0-d991-ed60-a6becf3458c2"]:is(.accordion-action1), [data-wf-component-id="c477ffc5-8bd0-d991-ed60-a6becf3458c2"] :is(.accordion-action1)))), .fade-in-right-3, [data-wf-component-id="c477ffc5-8bd0-d991-ed60-a6becf3458c2"]:is([data-wf-variant-state="c45ad5af-8b9b-f26f-8e8b-2d16cce0d565"], [data-wf-variant-state="1502dfa8-2591-4f9e-7a34-1147b76028c8"], [data-wf-variant-state="a61a07b8-1b14-5a16-baf2-0910d7110a0c"], [data-wf-variant-state="80ba6a5e-dbef-f2fd-8bbc-ddd6c0d1218d"]):is(:is([data-wf-component-id="c477ffc5-8bd0-d991-ed60-a6becf3458c2"]:is(.accordion-action1), [data-wf-component-id="c477ffc5-8bd0-d991-ed60-a6becf3458c2"] :is(.accordion-action1)) + .accordion-content), [data-wf-component-id="c477ffc5-8bd0-d991-ed60-a6becf3458c2"]:is([data-wf-variant-state="c45ad5af-8b9b-f26f-8e8b-2d16cce0d565"], [data-wf-variant-state="1502dfa8-2591-4f9e-7a34-1147b76028c8"], [data-wf-variant-state="a61a07b8-1b14-5a16-baf2-0910d7110a0c"], [data-wf-variant-state="80ba6a5e-dbef-f2fd-8bbc-ddd6c0d1218d"]) :is(:is([data-wf-component-id="c477ffc5-8bd0-d991-ed60-a6becf3458c2"]:is(.accordion-action1), [data-wf-component-id="c477ffc5-8bd0-d991-ed60-a6becf3458c2"] :is(.accordion-action1)) + .accordion-content), .fade-in-up, .fade-in-down-3, .fade-zoom-in, .fade-in-left-4, .fade-zoom-in-3, .text-slip, .fade-in-right-4, .fade-in-left-3, .ieptt-image-1, .ieptt-image-2, :is(.wrap-btn-submit, .wrap-btn-submit) .btn-wrap-icon, :is(.wrap-btn-submit, .wrap-btn-submit) .btn-text-1, :is(.wrap-btn-submit, .wrap-btn-submit) .btn-text-2, .history .hidl-line.scroll, .history .hi-date-list-wrap, :is(.button-style-1, .button-style-1) .btn-wrap-icon, :is(.button-style-1, .button-style-1) .btn-text-1, :is(.button-style-1, .button-style-1) .btn-text-2, .section-op-scroll .op-scroll, .section-op-scroll .op-scroll-content, .fade-in-up-2, .fade-in-right-1, [data-wf-component-id="88e02f5b-d7ab-b58b-d10b-bb7078f2a71c"]:is([data-wf-variant-state="base"]):is(.sidebar-toggle), [data-wf-component-id="88e02f5b-d7ab-b58b-d10b-bb7078f2a71c"]:is([data-wf-variant-state="base"]) :is(.sidebar-toggle), :is(.portfolio-slider-wrap-drag, .portfolio-slider-wrap-drag) .drag-wrap, .fade-in-left, .fade-in-up-1, [SplitText], .hth-section .faqs-item-1._1, .hth-section .faqs-item-1._2, .hth-section .faqs-item-1._3, .hth-section .faqs-item-1._4, .hth-section .faqs-content, :is(.lt-bottom, .lt-bottom) .drag-wrap, .flicker, .op-text) {visibility: hidden !important;}@media not all and (max-width: 479px) and (min-width: 0px){@media not all and (max-width: 767px) and (min-width: 480px){@media not all and (max-width: 991px) and (min-width: 768px){html.w-mod-js:not(.w-mod-ix3) :is(.wcu-wrap .wcu-text-first, .wcu-wrap .cart-item-1, .wcu-wrap .cart-item-2, .wcu-wrap .cart-item-3, .wcu-wrap .cart-item-4) {visibility: hidden !important;}}}}',
  'html.lenis {\n  height: auto;\n}\n\n.lenis.lenis-smooth {\n  scroll-behavior: auto;\n}\n\n.lenis.lenis-smooth [data-lenis-prevent] {\n  overscroll-behavior: contain;\n}\n\n.lenis.lenis-stopped {\n  overflow: hidden;\n}',
];

export const HEAD_STYLES_6: string[] = [
  'html.w-mod-js:not(.w-mod-ix3):is([SplitText]) {visibility: hidden !important;}html.w-mod-js:not(.w-mod-ix3):is([SplitText]) * {visibility: hidden !important;}html.w-mod-js:not(.w-mod-ix3) :is(.fade-in-down, .fade-zoom-in-1, .featured-card._01, .featured-card._02, .featured-card._03, .fade-in-down-2, .wrap-ptt-team-text, .fade-in-down-4, .fade-in-down-1, .fade-in-left-1, .fade-in-right-2, .sidebar-drawer, .ps-wrap-image-main .sps-main-image, .sidebar-toggle .sidebar-toggle-icon, .sidebar-toggle, .partner-image-list, .section-ab1 .hrab-text-bg, .section-ab1 .hrab-text, .button-footer, :is(.ot-bottom, .ot-bottom) .drag-wrap, :is(.icon-close, .icon-close) .icon-close-line._01, :is(.icon-close, .icon-close) .icon-close-line._02, .fade-zoom-in-4, :is(.icon-link, .icon-link) .ic1, .fade-in-up-4, .fade-in-up-3, :is(.ss-icb, .ss-icb) .ssicb-icon._1, :is(.ss-icb, .ss-icb) .ssicb-wrap-description, .mobile-navigation-panel, [data-wf-component-id="88e02f5b-d7ab-b58b-d10b-bb7078f2a71c"]:is([data-wf-variant-state="0a50037c-9178-0340-3752-7905852730dc"]):is(.sidebar-toggle), [data-wf-component-id="88e02f5b-d7ab-b58b-d10b-bb7078f2a71c"]:is([data-wf-variant-state="0a50037c-9178-0340-3752-7905852730dc"]) :is(.sidebar-toggle), .main-footer .button-footer, .fade-in-left-2, :is(.aa-item, .aa-item) .aa-bg-hover, .aa-item, .fade-in-right, :is(.portfolio-slider-inner, .portfolio-slider-inner) .pii-button, .fade-zoom-in-2, [data-wf-component-id="c477ffc5-8bd0-d991-ed60-a6becf3458c2"]:is([data-wf-variant-state="base"]):is(:is([data-wf-component-id="c477ffc5-8bd0-d991-ed60-a6becf3458c2"]:is(.accordion-action1), [data-wf-component-id="c477ffc5-8bd0-d991-ed60-a6becf3458c2"] :is(.accordion-action1)) + .accordion-content), [data-wf-component-id="c477ffc5-8bd0-d991-ed60-a6becf3458c2"]:is([data-wf-variant-state="base"]) :is(:is([data-wf-component-id="c477ffc5-8bd0-d991-ed60-a6becf3458c2"]:is(.accordion-action1), [data-wf-component-id="c477ffc5-8bd0-d991-ed60-a6becf3458c2"] :is(.accordion-action1)) + .accordion-content), [data-wf-component-id="c477ffc5-8bd0-d991-ed60-a6becf3458c2"]:is([data-wf-variant-state="base"]):is(.bg-acc:has(+ :is([data-wf-component-id="c477ffc5-8bd0-d991-ed60-a6becf3458c2"]:is(.accordion-action1), [data-wf-component-id="c477ffc5-8bd0-d991-ed60-a6becf3458c2"] :is(.accordion-action1)))), [data-wf-component-id="c477ffc5-8bd0-d991-ed60-a6becf3458c2"]:is([data-wf-variant-state="base"]) :is(.bg-acc:has(+ :is([data-wf-component-id="c477ffc5-8bd0-d991-ed60-a6becf3458c2"]:is(.accordion-action1), [data-wf-component-id="c477ffc5-8bd0-d991-ed60-a6becf3458c2"] :is(.accordion-action1)))), .fade-in-right-3, [data-wf-component-id="c477ffc5-8bd0-d991-ed60-a6becf3458c2"]:is([data-wf-variant-state="c45ad5af-8b9b-f26f-8e8b-2d16cce0d565"], [data-wf-variant-state="1502dfa8-2591-4f9e-7a34-1147b76028c8"], [data-wf-variant-state="a61a07b8-1b14-5a16-baf2-0910d7110a0c"], [data-wf-variant-state="80ba6a5e-dbef-f2fd-8bbc-ddd6c0d1218d"]):is(:is([data-wf-component-id="c477ffc5-8bd0-d991-ed60-a6becf3458c2"]:is(.accordion-action1), [data-wf-component-id="c477ffc5-8bd0-d991-ed60-a6becf3458c2"] :is(.accordion-action1)) + .accordion-content), [data-wf-component-id="c477ffc5-8bd0-d991-ed60-a6becf3458c2"]:is([data-wf-variant-state="c45ad5af-8b9b-f26f-8e8b-2d16cce0d565"], [data-wf-variant-state="1502dfa8-2591-4f9e-7a34-1147b76028c8"], [data-wf-variant-state="a61a07b8-1b14-5a16-baf2-0910d7110a0c"], [data-wf-variant-state="80ba6a5e-dbef-f2fd-8bbc-ddd6c0d1218d"]) :is(:is([data-wf-component-id="c477ffc5-8bd0-d991-ed60-a6becf3458c2"]:is(.accordion-action1), [data-wf-component-id="c477ffc5-8bd0-d991-ed60-a6becf3458c2"] :is(.accordion-action1)) + .accordion-content), .fade-in-up, .fade-in-down-3, .fade-zoom-in, .fade-in-left-4, .fade-zoom-in-3, .text-slip, .fade-in-right-4, .fade-in-left-3, .ieptt-image-1, .ieptt-image-2, :is(.wrap-btn-submit, .wrap-btn-submit) .btn-wrap-icon, :is(.wrap-btn-submit, .wrap-btn-submit) .btn-text-1, :is(.wrap-btn-submit, .wrap-btn-submit) .btn-text-2, .history .hidl-line.scroll, .history .hi-date-list-wrap, :is(.button-style-1, .button-style-1) .btn-wrap-icon, :is(.button-style-1, .button-style-1) .btn-text-1, :is(.button-style-1, .button-style-1) .btn-text-2, .section-op-scroll .op-scroll, .section-op-scroll .op-scroll-content, .fade-in-up-2, .fade-in-right-1, [data-wf-component-id="88e02f5b-d7ab-b58b-d10b-bb7078f2a71c"]:is([data-wf-variant-state="base"]):is(.sidebar-toggle), [data-wf-component-id="88e02f5b-d7ab-b58b-d10b-bb7078f2a71c"]:is([data-wf-variant-state="base"]) :is(.sidebar-toggle), :is(.portfolio-slider-wrap-drag, .portfolio-slider-wrap-drag) .drag-wrap, .fade-in-left, .fade-in-up-1, [SplitText], .hth-section .faqs-item-1._1, .hth-section .faqs-item-1._2, .hth-section .faqs-item-1._3, .hth-section .faqs-item-1._4, .hth-section .faqs-content, :is(.lt-bottom, .lt-bottom) .drag-wrap, .flicker, .oa-img._1, .oa-img._3, .oa-img._4, .oa-img._2) {visibility: hidden !important;}@media not all and (max-width: 479px) and (min-width: 0px){@media not all and (max-width: 767px) and (min-width: 480px){@media not all and (max-width: 991px) and (min-width: 768px){html.w-mod-js:not(.w-mod-ix3) :is(.wcu-wrap .wcu-text-first, .wcu-wrap .cart-item-1, .wcu-wrap .cart-item-2, .wcu-wrap .cart-item-3, .wcu-wrap .cart-item-4) {visibility: hidden !important;}}}}',
  'html.lenis {\n  height: auto;\n}\n\n.lenis.lenis-smooth {\n  scroll-behavior: auto;\n}\n\n.lenis.lenis-smooth [data-lenis-prevent] {\n  overscroll-behavior: contain;\n}\n\n.lenis.lenis-stopped {\n  overflow: hidden;\n}',
];

export const STEPS_1: (ScriptStep | InlineStep)[] = [
  {
    type: 'script',
    src: 'js/vendor/webfont.js',
    integrity: null,
    crossOrigin: false,
  },
  {
    type: 'inline',
    id: 'webfont',
  },
  {
    type: 'inline',
    id: 'touch',
  },
  {
    type: 'script',
    src: 'js/vendor/lenis.min.js',
    integrity: null,
    crossOrigin: false,
  },
  {
    type: 'inline',
    id: 'lenis',
  },
  {
    type: 'inline',
    id: 'password',
  },
  {
    type: 'script',
    src: 'js/vendor/jquery.min.js',
    integrity: 'sha256-9/aliU8dGd2tb6OSsuzixeV4y/faTqgFtohetphbbj0=',
    crossOrigin: true,
  },
  {
    type: 'script',
    src: 'js/runtime/core.js',
    integrity: 'sha384-S6pJZc1NUSx2u16rXSEw2Ek2gbY0HS2RQ/VBucNC8vuw+aE2hbPeFURMHqUlTIRH',
    crossOrigin: true,
  },
  {
    type: 'script',
    src: 'js/runtime/ix3-init.js',
    integrity: 'sha384-POolZa5LuS9lje7PS/jJeMyTOf2mR0JGSBZ3Ll7QZosaz3jnCl2t/8CwPP37dkZ7',
    crossOrigin: true,
  },
  {
    type: 'script',
    src: 'js/interactions/subpages.js',
    integrity: 'sha384-bdj4qbMiKV2AZwGEiix0hNGwXWN3rL8/DUb+jYwLKhAuFrGiSYX+d3x6yilixjUo',
    crossOrigin: true,
  },
  {
    type: 'script',
    src: 'js/vendor/gsap.min.js',
    integrity: null,
    crossOrigin: false,
  },
  {
    type: 'script',
    src: 'js/vendor/splittext.min.js',
    integrity: null,
    crossOrigin: false,
  },
  {
    type: 'script',
    src: 'js/vendor/scrolltrigger.min.js',
    integrity: null,
    crossOrigin: false,
  },
  {
    type: 'script',
    src: 'js/vendor/observer.min.js',
    integrity: null,
    crossOrigin: false,
  },
  {
    type: 'script',
    src: 'js/vendor/customease.min.js',
    integrity: null,
    crossOrigin: false,
  },
  {
    type: 'inline',
    id: 'gsap',
  },
];

export const STEPS_2: (ScriptStep | InlineStep)[] = [
  {
    type: 'script',
    src: 'js/vendor/webfont.js',
    integrity: null,
    crossOrigin: false,
  },
  {
    type: 'inline',
    id: 'webfont',
  },
  {
    type: 'inline',
    id: 'touch',
  },
  {
    type: 'script',
    src: 'js/vendor/lenis.min.js',
    integrity: null,
    crossOrigin: false,
  },
  {
    type: 'inline',
    id: 'lenis',
  },
  {
    type: 'script',
    src: 'js/vendor/jquery.min.js',
    integrity: 'sha256-9/aliU8dGd2tb6OSsuzixeV4y/faTqgFtohetphbbj0=',
    crossOrigin: true,
  },
  {
    type: 'script',
    src: 'js/runtime/core.js',
    integrity: 'sha384-S6pJZc1NUSx2u16rXSEw2Ek2gbY0HS2RQ/VBucNC8vuw+aE2hbPeFURMHqUlTIRH',
    crossOrigin: true,
  },
  {
    type: 'script',
    src: 'js/runtime/ix3-init.js',
    integrity: 'sha384-POolZa5LuS9lje7PS/jJeMyTOf2mR0JGSBZ3Ll7QZosaz3jnCl2t/8CwPP37dkZ7',
    crossOrigin: true,
  },
  {
    type: 'script',
    src: 'js/interactions/subpages.js',
    integrity: 'sha384-bdj4qbMiKV2AZwGEiix0hNGwXWN3rL8/DUb+jYwLKhAuFrGiSYX+d3x6yilixjUo',
    crossOrigin: true,
  },
  {
    type: 'script',
    src: 'js/vendor/gsap.min.js',
    integrity: null,
    crossOrigin: false,
  },
  {
    type: 'script',
    src: 'js/vendor/splittext.min.js',
    integrity: null,
    crossOrigin: false,
  },
  {
    type: 'script',
    src: 'js/vendor/scrolltrigger.min.js',
    integrity: null,
    crossOrigin: false,
  },
  {
    type: 'script',
    src: 'js/vendor/observer.min.js',
    integrity: null,
    crossOrigin: false,
  },
  {
    type: 'script',
    src: 'js/vendor/customease.min.js',
    integrity: null,
    crossOrigin: false,
  },
  {
    type: 'inline',
    id: 'gsap',
  },
];

export const STEPS_3: (ScriptStep | InlineStep)[] = [
  {
    type: 'script',
    src: 'js/vendor/webfont.js',
    integrity: null,
    crossOrigin: false,
  },
  {
    type: 'inline',
    id: 'webfont',
  },
  {
    type: 'inline',
    id: 'touch',
  },
  {
    type: 'script',
    src: 'js/vendor/lenis.min.js',
    integrity: null,
    crossOrigin: false,
  },
  {
    type: 'inline',
    id: 'lenis',
  },
  {
    type: 'script',
    src: 'js/vendor/jquery.min.js',
    integrity: 'sha256-9/aliU8dGd2tb6OSsuzixeV4y/faTqgFtohetphbbj0=',
    crossOrigin: true,
  },
  {
    type: 'script',
    src: 'js/runtime/core.js',
    integrity: 'sha384-S6pJZc1NUSx2u16rXSEw2Ek2gbY0HS2RQ/VBucNC8vuw+aE2hbPeFURMHqUlTIRH',
    crossOrigin: true,
  },
  {
    type: 'script',
    src: 'js/interactions/careers.js',
    integrity: 'sha384-oC6noDYlujklnlRRaMTAVC25acM8LKpuXm0B83LhwDGwpDiKdXwFewizCjPG6BGy',
    crossOrigin: true,
  },
  {
    type: 'script',
    src: 'js/vendor/gsap.min.js',
    integrity: null,
    crossOrigin: false,
  },
  {
    type: 'script',
    src: 'js/vendor/splittext.min.js',
    integrity: null,
    crossOrigin: false,
  },
  {
    type: 'script',
    src: 'js/vendor/scrolltrigger.min.js',
    integrity: null,
    crossOrigin: false,
  },
  {
    type: 'script',
    src: 'js/vendor/observer.min.js',
    integrity: null,
    crossOrigin: false,
  },
  {
    type: 'script',
    src: 'js/vendor/customease.min.js',
    integrity: null,
    crossOrigin: false,
  },
  {
    type: 'inline',
    id: 'gsap',
  },
];

export const STEPS_4: (ScriptStep | InlineStep)[] = [
  {
    type: 'script',
    src: 'js/vendor/webfont.js',
    integrity: null,
    crossOrigin: false,
  },
  {
    type: 'inline',
    id: 'webfont',
  },
  {
    type: 'inline',
    id: 'touch',
  },
  {
    type: 'script',
    src: 'js/vendor/lenis.min.js',
    integrity: null,
    crossOrigin: false,
  },
  {
    type: 'inline',
    id: 'lenis',
  },
  {
    type: 'script',
    src: 'js/vendor/jquery.min.js',
    integrity: 'sha256-9/aliU8dGd2tb6OSsuzixeV4y/faTqgFtohetphbbj0=',
    crossOrigin: true,
  },
  {
    type: 'script',
    src: 'js/runtime/core.js',
    integrity: 'sha384-S6pJZc1NUSx2u16rXSEw2Ek2gbY0HS2RQ/VBucNC8vuw+aE2hbPeFURMHqUlTIRH',
    crossOrigin: true,
  },
  {
    type: 'script',
    src: 'js/runtime/slider-keyboard.js',
    integrity: 'sha384-FoTOZ1artRQ01VebRzls7er2OghKKwHoIL613ODIUHjRJjMe2F+qjXEFsmVHiWgt',
    crossOrigin: true,
  },
  {
    type: 'script',
    src: 'js/interactions/home.js',
    integrity: 'sha384-JZjgjNbLVdXKpuakF5dOjUHQUy8fF5AP0lAheHW+NUVCRULAXcl/e8I6vGj8PqCc',
    crossOrigin: true,
  },
  {
    type: 'script',
    src: 'js/vendor/gsap.min.js',
    integrity: null,
    crossOrigin: false,
  },
  {
    type: 'script',
    src: 'js/vendor/splittext.min.js',
    integrity: null,
    crossOrigin: false,
  },
  {
    type: 'script',
    src: 'js/vendor/scrolltrigger.min.js',
    integrity: null,
    crossOrigin: false,
  },
  {
    type: 'script',
    src: 'js/vendor/observer.min.js',
    integrity: null,
    crossOrigin: false,
  },
  {
    type: 'script',
    src: 'js/vendor/customease.min.js',
    integrity: null,
    crossOrigin: false,
  },
  {
    type: 'inline',
    id: 'gsap',
  },
];

export const STEPS_5: (ScriptStep | InlineStep)[] = [
  {
    type: 'script',
    src: 'js/vendor/webfont.js',
    integrity: null,
    crossOrigin: false,
  },
  {
    type: 'inline',
    id: 'webfont',
  },
  {
    type: 'inline',
    id: 'touch',
  },
  {
    type: 'script',
    src: 'js/vendor/lenis.min.js',
    integrity: null,
    crossOrigin: false,
  },
  {
    type: 'inline',
    id: 'lenis',
  },
  {
    type: 'script',
    src: 'js/vendor/jquery.min.js',
    integrity: 'sha256-9/aliU8dGd2tb6OSsuzixeV4y/faTqgFtohetphbbj0=',
    crossOrigin: true,
  },
  {
    type: 'script',
    src: 'js/runtime/core.js',
    integrity: 'sha384-S6pJZc1NUSx2u16rXSEw2Ek2gbY0HS2RQ/VBucNC8vuw+aE2hbPeFURMHqUlTIRH',
    crossOrigin: true,
  },
  {
    type: 'script',
    src: 'js/runtime/ix3-init.js',
    integrity: 'sha384-POolZa5LuS9lje7PS/jJeMyTOf2mR0JGSBZ3Ll7QZosaz3jnCl2t/8CwPP37dkZ7',
    crossOrigin: true,
  },
  {
    type: 'script',
    src: 'js/runtime/tabs.js',
    integrity: 'sha384-xmxYNW5cjPqRkOstIN2AtIcrlQOgIF4k5PmI7WPxkrTXkUGtbSKaezRTaxUTpIEs',
    crossOrigin: true,
  },
  {
    type: 'script',
    src: 'js/interactions/news-portfolio.js',
    integrity: 'sha384-6Ql1ulfhCWrIzkVVJyz62A/lVoc+zcu7B+TeqRvZ0Sj4ROICs2tI21/8O8kMoq98',
    crossOrigin: true,
  },
  {
    type: 'script',
    src: 'js/vendor/gsap.min.js',
    integrity: null,
    crossOrigin: false,
  },
  {
    type: 'script',
    src: 'js/vendor/splittext.min.js',
    integrity: null,
    crossOrigin: false,
  },
  {
    type: 'script',
    src: 'js/vendor/scrolltrigger.min.js',
    integrity: null,
    crossOrigin: false,
  },
  {
    type: 'script',
    src: 'js/vendor/observer.min.js',
    integrity: null,
    crossOrigin: false,
  },
  {
    type: 'script',
    src: 'js/vendor/customease.min.js',
    integrity: null,
    crossOrigin: false,
  },
  {
    type: 'inline',
    id: 'gsap',
  },
];

export const STEPS_6: (ScriptStep | InlineStep)[] = [
  {
    type: 'script',
    src: 'js/vendor/webfont.js',
    integrity: null,
    crossOrigin: false,
  },
  {
    type: 'inline',
    id: 'webfont',
  },
  {
    type: 'inline',
    id: 'touch',
  },
  {
    type: 'script',
    src: 'js/vendor/lenis.min.js',
    integrity: null,
    crossOrigin: false,
  },
  {
    type: 'inline',
    id: 'lenis',
  },
  {
    type: 'script',
    src: 'js/vendor/jquery.min.js',
    integrity: 'sha256-9/aliU8dGd2tb6OSsuzixeV4y/faTqgFtohetphbbj0=',
    crossOrigin: true,
  },
  {
    type: 'script',
    src: 'js/runtime/core.js',
    integrity: 'sha384-S6pJZc1NUSx2u16rXSEw2Ek2gbY0HS2RQ/VBucNC8vuw+aE2hbPeFURMHqUlTIRH',
    crossOrigin: true,
  },
  {
    type: 'script',
    src: 'js/runtime/tabs.js',
    integrity: 'sha384-xmxYNW5cjPqRkOstIN2AtIcrlQOgIF4k5PmI7WPxkrTXkUGtbSKaezRTaxUTpIEs',
    crossOrigin: true,
  },
  {
    type: 'script',
    src: 'js/interactions/our-team.js',
    integrity: 'sha384-TRENkMNFQqn3jmexMhGztKCmE+jye6G40iuplmcHEt+3pJrwLpf5cMzqA+Z3bEqQ',
    crossOrigin: true,
  },
  {
    type: 'script',
    src: 'js/vendor/gsap.min.js',
    integrity: null,
    crossOrigin: false,
  },
  {
    type: 'script',
    src: 'js/vendor/splittext.min.js',
    integrity: null,
    crossOrigin: false,
  },
  {
    type: 'script',
    src: 'js/vendor/scrolltrigger.min.js',
    integrity: null,
    crossOrigin: false,
  },
  {
    type: 'script',
    src: 'js/vendor/observer.min.js',
    integrity: null,
    crossOrigin: false,
  },
  {
    type: 'script',
    src: 'js/vendor/customease.min.js',
    integrity: null,
    crossOrigin: false,
  },
  {
    type: 'inline',
    id: 'gsap',
  },
];

export const STEPS_7: (ScriptStep | InlineStep)[] = [
  {
    type: 'script',
    src: 'js/vendor/webfont.js',
    integrity: null,
    crossOrigin: false,
  },
  {
    type: 'inline',
    id: 'webfont',
  },
  {
    type: 'inline',
    id: 'touch',
  },
  {
    type: 'script',
    src: 'js/vendor/lenis.min.js',
    integrity: null,
    crossOrigin: false,
  },
  {
    type: 'inline',
    id: 'lenis',
  },
  {
    type: 'script',
    src: 'js/vendor/jquery.min.js',
    integrity: 'sha256-9/aliU8dGd2tb6OSsuzixeV4y/faTqgFtohetphbbj0=',
    crossOrigin: true,
  },
  {
    type: 'script',
    src: 'js/runtime/core.js',
    integrity: 'sha384-S6pJZc1NUSx2u16rXSEw2Ek2gbY0HS2RQ/VBucNC8vuw+aE2hbPeFURMHqUlTIRH',
    crossOrigin: true,
  },
  {
    type: 'script',
    src: 'js/runtime/slider-keyboard.js',
    integrity: 'sha384-FoTOZ1artRQ01VebRzls7er2OghKKwHoIL613ODIUHjRJjMe2F+qjXEFsmVHiWgt',
    crossOrigin: true,
  },
  {
    type: 'script',
    src: 'js/interactions/portfolio-details.js',
    integrity: 'sha384-B70GURFfV+dTc92BEBc1akIN+VzEdJrO9UpS4I9bQFYEg9WUDL3UlclfaLfTIyQ7',
    crossOrigin: true,
  },
  {
    type: 'script',
    src: 'js/vendor/gsap.min.js',
    integrity: null,
    crossOrigin: false,
  },
  {
    type: 'script',
    src: 'js/vendor/splittext.min.js',
    integrity: null,
    crossOrigin: false,
  },
  {
    type: 'script',
    src: 'js/vendor/scrolltrigger.min.js',
    integrity: null,
    crossOrigin: false,
  },
  {
    type: 'script',
    src: 'js/vendor/observer.min.js',
    integrity: null,
    crossOrigin: false,
  },
  {
    type: 'script',
    src: 'js/vendor/customease.min.js',
    integrity: null,
    crossOrigin: false,
  },
  {
    type: 'inline',
    id: 'gsap',
  },
];

export const STEPS_8: (ScriptStep | InlineStep)[] = [
  {
    type: 'script',
    src: 'js/vendor/webfont.js',
    integrity: null,
    crossOrigin: false,
  },
  {
    type: 'inline',
    id: 'webfont',
  },
  {
    type: 'inline',
    id: 'touch',
  },
  {
    type: 'script',
    src: 'js/vendor/lenis.min.js',
    integrity: null,
    crossOrigin: false,
  },
  {
    type: 'inline',
    id: 'lenis',
  },
  {
    type: 'script',
    src: 'js/vendor/jquery.min.js',
    integrity: 'sha256-9/aliU8dGd2tb6OSsuzixeV4y/faTqgFtohetphbbj0=',
    crossOrigin: true,
  },
  {
    type: 'script',
    src: 'js/runtime/core.js',
    integrity: 'sha384-S6pJZc1NUSx2u16rXSEw2Ek2gbY0HS2RQ/VBucNC8vuw+aE2hbPeFURMHqUlTIRH',
    crossOrigin: true,
  },
  {
    type: 'script',
    src: 'js/interactions/pricing.js',
    integrity: 'sha384-LZJ/bcPWl+3gGojsVhN5HQLYO+Qph/VWDKdGwLc3w6T3cLhXOG90m4vNqyUZyNlr',
    crossOrigin: true,
  },
  {
    type: 'script',
    src: 'js/vendor/gsap.min.js',
    integrity: null,
    crossOrigin: false,
  },
  {
    type: 'script',
    src: 'js/vendor/splittext.min.js',
    integrity: null,
    crossOrigin: false,
  },
  {
    type: 'script',
    src: 'js/vendor/scrolltrigger.min.js',
    integrity: null,
    crossOrigin: false,
  },
  {
    type: 'script',
    src: 'js/vendor/observer.min.js',
    integrity: null,
    crossOrigin: false,
  },
  {
    type: 'script',
    src: 'js/vendor/customease.min.js',
    integrity: null,
    crossOrigin: false,
  },
  {
    type: 'inline',
    id: 'gsap',
  },
];

export const STEPS_9: (ScriptStep | InlineStep)[] = [
  {
    type: 'script',
    src: 'js/vendor/webfont.js',
    integrity: null,
    crossOrigin: false,
  },
  {
    type: 'inline',
    id: 'webfont',
  },
  {
    type: 'inline',
    id: 'touch',
  },
  {
    type: 'script',
    src: 'js/vendor/lenis.min.js',
    integrity: null,
    crossOrigin: false,
  },
  {
    type: 'inline',
    id: 'lenis',
  },
  {
    type: 'script',
    src: 'js/vendor/jquery.min.js',
    integrity: 'sha256-9/aliU8dGd2tb6OSsuzixeV4y/faTqgFtohetphbbj0=',
    crossOrigin: true,
  },
  {
    type: 'script',
    src: 'js/runtime/core.js',
    integrity: 'sha384-S6pJZc1NUSx2u16rXSEw2Ek2gbY0HS2RQ/VBucNC8vuw+aE2hbPeFURMHqUlTIRH',
    crossOrigin: true,
  },
  {
    type: 'script',
    src: 'js/runtime/slider-keyboard.js',
    integrity: 'sha384-FoTOZ1artRQ01VebRzls7er2OghKKwHoIL613ODIUHjRJjMe2F+qjXEFsmVHiWgt',
    crossOrigin: true,
  },
  {
    type: 'script',
    src: 'js/interactions/services.js',
    integrity: 'sha384-IJSR/dWscj1Wi8/iOoGQYPWCPFMIfOZHg6GmlDNTLYQnYB/+Ct9qGpdSE9zu1XeN',
    crossOrigin: true,
  },
  {
    type: 'script',
    src: 'js/vendor/gsap.min.js',
    integrity: null,
    crossOrigin: false,
  },
  {
    type: 'script',
    src: 'js/vendor/splittext.min.js',
    integrity: null,
    crossOrigin: false,
  },
  {
    type: 'script',
    src: 'js/vendor/scrolltrigger.min.js',
    integrity: null,
    crossOrigin: false,
  },
  {
    type: 'script',
    src: 'js/vendor/observer.min.js',
    integrity: null,
    crossOrigin: false,
  },
  {
    type: 'script',
    src: 'js/vendor/customease.min.js',
    integrity: null,
    crossOrigin: false,
  },
  {
    type: 'inline',
    id: 'gsap',
  },
];

export const STEPS_10: (ScriptStep | InlineStep)[] = [
  {
    type: 'script',
    src: 'js/vendor/webfont.js',
    integrity: null,
    crossOrigin: false,
  },
  {
    type: 'inline',
    id: 'webfont',
  },
  {
    type: 'inline',
    id: 'touch',
  },
  {
    type: 'script',
    src: 'js/vendor/lenis.min.js',
    integrity: null,
    crossOrigin: false,
  },
  {
    type: 'inline',
    id: 'lenis',
  },
  {
    type: 'script',
    src: 'js/vendor/jquery.min.js',
    integrity: 'sha256-9/aliU8dGd2tb6OSsuzixeV4y/faTqgFtohetphbbj0=',
    crossOrigin: true,
  },
  {
    type: 'script',
    src: 'js/runtime/core.js',
    integrity: 'sha384-S6pJZc1NUSx2u16rXSEw2Ek2gbY0HS2RQ/VBucNC8vuw+aE2hbPeFURMHqUlTIRH',
    crossOrigin: true,
  },
  {
    type: 'script',
    src: 'js/runtime/slider-keyboard.js',
    integrity: 'sha384-FoTOZ1artRQ01VebRzls7er2OghKKwHoIL613ODIUHjRJjMe2F+qjXEFsmVHiWgt',
    crossOrigin: true,
  },
  {
    type: 'script',
    src: 'js/runtime/ix3-init.js',
    integrity: 'sha384-POolZa5LuS9lje7PS/jJeMyTOf2mR0JGSBZ3Ll7QZosaz3jnCl2t/8CwPP37dkZ7',
    crossOrigin: true,
  },
  {
    type: 'script',
    src: 'js/interactions/studio.js',
    integrity: 'sha384-Zjdu1ehPTz2pUUTHc6gwNSi8+SLIYUJP84n9pMCizys/dSt12yMVlGo8N3SO4cRk',
    crossOrigin: true,
  },
  {
    type: 'script',
    src: 'js/vendor/gsap.min.js',
    integrity: null,
    crossOrigin: false,
  },
  {
    type: 'script',
    src: 'js/vendor/splittext.min.js',
    integrity: null,
    crossOrigin: false,
  },
  {
    type: 'script',
    src: 'js/vendor/scrolltrigger.min.js',
    integrity: null,
    crossOrigin: false,
  },
  {
    type: 'script',
    src: 'js/vendor/observer.min.js',
    integrity: null,
    crossOrigin: false,
  },
  {
    type: 'script',
    src: 'js/vendor/customease.min.js',
    integrity: null,
    crossOrigin: false,
  },
  {
    type: 'inline',
    id: 'gsap',
  },
];
