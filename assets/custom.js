// industry slider
class IndustrySlider extends HTMLElement {
    constructor() {
        super();
    }

    connectedCallback() {
        this.swiper = new Swiper(this, {
            slidesPerView: 1,
            spaceBetween: 30,
            loop: true,
            pagination: {
                clickable: true,
            },
            autoplay: {
                delay: 2500,
                disableOnInteraction: false,
            },
            breakpoints: {
                640: {
                    slidesPerView: 1.5,
                    spaceBetween: 20,
                },
                768: {
                    slidesPerView: 2,
                    spaceBetween: 20,
                },
                992: {
                    slidesPerView: 3,
                    spaceBetween: 60,
                },
            },
        });
    }
}

if(!customElements.get('industry-slider')){
    customElements.define('industry-slider', IndustrySlider);
}


// featured products slider
class FeaturedProductsSlider extends HTMLElement {
    constructor() {
        super();
    }

    connectedCallback() {
        this.swiper = new Swiper(this, {
            slidesPerView: 1,
            spaceBetween: 100,
            autoplay: {
                delay: 2500,
                disableOnInteraction: false,
            },
            loop: true,
            navigation: {
                nextEl: '.swiper-button-next',
                prevEl: '.swiper-button-prev',
            },
        });
    }
}

if(!customElements.get('featured-products-slider')){
    customElements.define('featured-products-slider', FeaturedProductsSlider);
}


// fs blogs section
class FsBlogSlide extends HTMLElement {
    constructor() {
        super();
    }

    connectedCallback() {
        this.swiper = new Swiper(this, {
            slidesPerView: 1,
            spaceBetween: 45,
            autoplay: {
                delay: 2500,
                disableOnInteraction: false,
            },
            breakpoints: {
                640: {
                    slidesPerView: 1.5,
                    spaceBetween: 20,
                },
                992: {
                    slidesPerView: 3,
                    spaceBetween: 40,
                },
            },
        });
    }
}

if(!customElements.get('fs-blog-slide')){
    customElements.define('fs-blog-slide', FsBlogSlide);
}

// fs category slider

class FsCategorySlider extends HTMLElement {
    constructor() {
        super();
    }

    connectedCallback() {
        const swiperEl = this.querySelector('.swiper');
        const navPrevEl = this.querySelector('.swiper-button-prev');
        const navNextEl = this.querySelector('.swiper-button-next');

        const bSubpiller = this.closest(".pf-bsubpiller-section");

        if(bSubpiller) {
            this.swiper = new Swiper( swiperEl, {   
                slidesPerView: 1,
                spaceBetween: 10,
                loop: true,
                centeredSlides: true,
                autoplay: {
                    delay: 2500,
                    disableOnInteraction: false,
                },
                navigation: {
                    nextEl: navNextEl,
                    prevEl: navPrevEl,
                },
                breakpoints: {
                    460: {
                        slidesPerView: 1.3,
                        spaceBetween: 16,
                    },
                    540: {
                        slidesPerView: 1.5,
                        spaceBetween: 16,
                    },
                    576: {
                        slidesPerView: 1.6,
                        spaceBetween: 20,
                    },
                    992: {
                        slidesPerView: 3,
                        spaceBetween: 35,
                    },
                },
            });
        } else {
            this.swiper = new Swiper( swiperEl, {   
                slidesPerView: 1.2,
                spaceBetween: 17,
                loop: true,
                centeredSlides: true,
                autoplay: {
                    delay: 2500,
                    disableOnInteraction: false,
                },
                navigation: {
                    nextEl: navNextEl,
                    prevEl: navPrevEl,
                },
                breakpoints: {
                    640: {
                        slidesPerView: 1.5,
                        spaceBetween: 20,
                    },
                    992: {
                        slidesPerView: 3,
                        spaceBetween: 35,
                    },
                },
            });
        }

        
    }
}

if(!customElements.get('fs-category-slider')){
    customElements.define('fs-category-slider', FsCategorySlider);
} 

// fs accordion
class FsAccordion extends HTMLElement {
  constructor() {
    super();
  }

  connectedCallback() {
    const items = this.querySelectorAll(".fs_accordion_item");

    items.forEach((item) => {
      item.addEventListener("click", () => {
        const isActive = item.classList.contains("active");
        this.closeAll(items);

        if (!isActive) {
          const content = item.querySelector(".content");
          const inner = item.querySelector(".content .content_inner");
          item.classList.add("active");
          content.style.height = inner.scrollHeight + "px";
        }
      });
    });

    items[0].click();
  }

  closeAll(items) {
    items.forEach((item) => {
      item.classList.remove("active");
      item.querySelector(".content").style.height = "0";
    });
  }
}

if (!customElements.get("fs-accordion")) {
  customElements.define("fs-accordion", FsAccordion);
}


// Product media gallery
class PfProductMediaGallery extends HTMLElement {
  constructor() {
    super();
    this.abortController = new AbortController();
    this.mainSwiper = null;
    this.thumbSwiper = null;
  }

  connectedCallback() {
    this.init();
  }

  disconnectedCallback() {
    this.destroy();
  }

  init() {
    const mainEl = this.querySelector("[data-main-slider]");
    const thumbEl = this.querySelector("[data-thumb-slider]");
    const paginationEl = this.querySelector("[data-slider-pagination]");

    if (!mainEl || !thumbEl) return;

    this.thumbSwiper = new Swiper(thumbEl, {
      slidesPerView: "auto",
      spaceBetween: 15,
      watchSlidesProgress: true
    });

    this.mainSwiper = new Swiper(mainEl, {
      slidesPerView: 1,
      spaceBetween: 0,
      pagination: {
        el: paginationEl,
        clickable: true
      },
      thumbs: {
        swiper: this.thumbSwiper
      }
    });
  }

  destroy() {
    this.abortController.abort();

    if (this.mainSwiper) {
      this.mainSwiper.destroy(true, true);
      this.mainSwiper = null;
    }

    if (this.thumbSwiper) {
      this.thumbSwiper.destroy(true, true);
      this.thumbSwiper = null;
    }
  }
}

if(!customElements.get("pf-product-media-gallery")) {
    customElements.define("pf-product-media-gallery", PfProductMediaGallery);
}


// Product details tabs
class PfProductTabs extends HTMLElement {
    constructor() {
        super();

        this.abort = null;
    }

    connectedCallback() {
        this.abort = new AbortController();
        
        this.bindEvents();
        this.initActive();
    }

    disconnectedCallback() {
        if (this.abort) this.abort.abort();
    }

    get activeTab() {
        const t = this.querySelector('[data-tab-trigger][active]');
        return t ? t.dataset.tabTrigger : null;
    }

    set activeTab(key) {
        this.activate(key);
    }

    bindEvents() {
        const buttons = this.querySelectorAll('[data-tab-trigger]');
        
        buttons.forEach(btn => {
            btn.addEventListener(
                'click',
                () => this.activate(btn.dataset.tabTrigger),
                { signal: this.abort.signal }
            );
        });
    }

    initActive() {
        const curBtn = this.querySelector('[data-tab-trigger][active]');
        const curContent = this.querySelector('[data-tab-content][active]');

        if (curBtn && curContent) return;

        const first = this.querySelector('[data-tab-trigger]');
        if (first) this.activate(first.dataset.tabTrigger);
    }

    activate(key) {
        if (!key) return;

        const buttons = this.querySelectorAll('[data-tab-trigger]');
        const contents = this.querySelectorAll('[data-tab-content]');

        buttons.forEach(btn =>
            btn.toggleAttribute('data-active', btn.dataset.tabTrigger === key)
        );

        contents.forEach(c =>
            c.toggleAttribute('data-active', c.dataset.tabContent === key)
        );
    }
}

if(!customElements.get("pf-product-tabs")) {
    customElements.define('pf-product-tabs', PfProductTabs);
}


// filter hide show

class PfFilterHideShow extends HTMLElement {
    constructor(){
        super();
    }

    connectedCallback(){
        this.addEventListener("click", ()=>{
            const isActive = this.getAttribute("data-active") === "true";

            if(isActive){
                this.setAttribute("data-active", false);
            } else {
                this.setAttribute("data-active", true);
            }
        })
    }
}

if(!customElements.get("pf-cofilter-hide-show")) {
    customElements.define('pf-cofilter-hide-show', PfFilterHideShow);
}


class FsTeamSlider extends HTMLElement {
    constructor() {
        super();
    }

    connectedCallback() {
        this.swiper = new Swiper(this, {
            slidesPerView: 1.5,
            spaceBetween: 17,
            centeredSlides: true,
            loop: true,
            breakpoints: {
                992: {
                    slidesPerView: 3,
                    spaceBetween: 34,
                    centeredSlides: false,
                    loop: false,
                },
            },
        });
    }
}

if(!customElements.get('fs-team-slider')){
    customElements.define('fs-team-slider', FsTeamSlider);
}
