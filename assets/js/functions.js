/*================================================
*
* Template name : Gray
* Version       : 1.3.1
* Author        : FlaTheme
* Author URL    : http://themeforest.net/user/flatheme
*
* Table of Contents :
* 1.  Page Preloader
* 2.  Scroll Anchors
* 3.  Toggle Menu
* 4.  Mobile Menu
* 5.  Background Image
* 6.  Sliders
* 7.  Counter
* 8.  Portfolio Filter
* 9.  Lightbox
* 10. Contact Form
* 11. Theme toggle
*
================================================*/
"use strict";

var $body = $("body");
var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/*===============================================
  1. Page Preloader
===============================================*/
$(window).on("load", function () {
  $body.addClass("loaded");
});

if ($body.attr("data-preloader") === "true") {
  $body.append($("<div class='preloader'><div><span>L</span><span>O</span><span>A</span><span>D</span><span>I</span><span>N</span><span>G</span></div></div>"));
}


/*===============================================
  2. Scroll Anchors
===============================================*/
$('a[href^="#"]').on("click", function (event) {
  var target = this.hash && $(this.hash);
  if (!target || !target.length) return;
  event.preventDefault();
  $("html,body").animate({ scrollTop: target.offset().top - 24 }, 0);
});


/*===============================================
  3. Toggle Menu
===============================================*/
var toggleMenu = $(".toggle-menu");

if (toggleMenu.length) {
  var toggleBtn = $(".menu-dots");
  var toggleClose = $(".toggle-close");
  //
  // Open //
  //
  toggleBtn.on("click", function() {
    if (toggleMenu.hasClass("show")) {
      toggleMenu.removeClass("show");
      toggleBtn.removeClass("active");
    }
    else {
      toggleMenu.addClass("show");
      toggleBtn.addClass("active");
    }
  });
  //
  // Close //
  //
  toggleClose.on("click", function() {
    toggleMenu.removeClass("show");
    toggleBtn.removeClass("active");
  });
  $(document).on("click", function(e) {
    if ( $(e.target).closest(".toggle-menu, .menu-dots").length === 0 ) {
      if (toggleMenu.hasClass("show")) {
        toggleMenu.removeClass("show");
        toggleBtn.removeClass("active");
      }
    }
  });
}

/*===============================================
  4. Mobile Menu
===============================================*/
var windowWidth = window.innerWidth;
var headerHeight = document.getElementById("header").offsetHeight;
var sectionNav = document.querySelector(".section-nav");

if (windowWidth < 992) {
  window.addEventListener("scroll", function() {
    if (window.scrollY >= headerHeight) {
      sectionNav.classList.add("fixed");
    } else {
      sectionNav.classList.remove("fixed");
    }
  });
}


/*===============================================
  5. Background Image
===============================================*/
var bgImages = document.querySelectorAll(".bg-image");

if (bgImages) {
  bgImages.forEach(function(bgImage) {
    var bgData = bgImage.getAttribute("data-bg-src");
    bgImage.style.backgroundImage = 'url("' + bgData + '")';
  });
}


/*===============================================
  6. Sliders
===============================================*/
var swiper = new Swiper(".clients-swiper", {
  slidesPerView: 2,
  spaceBetween: 30,
  grabCursor: true,
  breakpoints: {
    // when window width is >= 768px
    768: {
      slidesPerView: 3,
      spaceBetween: 30
    },
    // when window width is >= 992px
    992: {
      slidesPerView: 3,
      spaceBetween: 40
    },
    // when window width is >= 1200px
    1200: {
      slidesPerView: 5,
      spaceBetween: 40
    }
  },
  autoplay: reduceMotion ? false : {
    delay: 2500,
    disableOnInteraction: false,
  },
});

var swiper = new Swiper(".testimonial-swiper", {
  slidesPerView: 1,
  spaceBetween: 30,
  breakpoints: {
    // when window width is >= 768px
    768: {
      slidesPerView: 1,
      spaceBetween: 30
    },
    // when window width is >= 992px
    992: {
      slidesPerView: 1,
      spaceBetween: 40
    },
    // when window width is >= 1200px
    1200: {
      slidesPerView: 2,
      spaceBetween: 40
    }
  },
  navigation: {
    nextEl: ".swiper-custom-next",
    prevEl: ".swiper-custom-prev",
  },
  autoplay: reduceMotion ? false : {
    delay: 2500,
    disableOnInteraction: false,
  },
});


/*===============================================
  7. Counter
===============================================*/
$(".counter").appear(function () {
  if (reduceMotion) return;
  $(this).each(function () {
    var $el = $(this);
    var target = parseFloat($el.attr("data-count") || $el.text());
    var decimals = ((String(target).split(".")[1]) || "").length;
    $el.attr("data-count", target);
    $el.prop("Counter", 0).animate({ Counter: target }, {
      duration: 2400,
      easing: "swing",
      step: function (now) {
        $el.text(decimals ? now.toFixed(decimals) : Math.ceil(now));
      },
      complete: function () {
        $el.text(decimals ? target.toFixed(decimals) : target);
      }
    });
  });
}, { accX: 0, accY: -10 });


/*===============================================
  8. Portfolio Filter
===============================================*/
var pGrid = $(".portfolio-grid");

if (pGrid.length) {
  var mixer = mixitup('.portfolio-grid', {
    selectors: {
        target: '.portfolio-item'
    },
    animation: {
        enable: !reduceMotion,
        duration: 250
    }
  });
}


// Filter buttons are keyboard accessible
$(".filter li").on("keydown", function (e) {
  if (e.key === "Enter" || e.key === " ") { e.preventDefault(); this.click(); }
});


/*===============================================
  9. Lightbox
===============================================*/
//
// Lightbox - Image //
//
var $lightboxImage = $(".lightbox-image-box");

$lightboxImage.each(function () {
  var $this = $(this);
  $this.magnificPopup({
    type: 'image',
    fixedContentPos: false,
    removalDelay: 200,
    closeOnContentClick: true, 
    image: {
      titleSrc: 'data-image-title'
    }
  });
});

//
// Lightbox - Media //
//
var $lightboxMedia = $(".lightbox-media-box");

$lightboxMedia.each(function() {
  var $this = $(this);
  $this.magnificPopup({
    type: "iframe",
    fixedContentPos: false,
    removalDelay: 200,
    preloader: false,
    iframe: {
      patterns: {
        youtube: {
          index: 'youtube.com/',
          id: 'v=',
          src: '//www.youtube.com/embed/%id%?autoplay=1&rel=0'
        },
          vimeo: {
          index: 'vimeo.com/',
          id: '/',
          src: '//player.vimeo.com/video/%id%?autoplay=1'
        }
      },
      srcAction: "iframe_src" 
    }
  });
});


/*===============================================
  10. Contact Form (Web3Forms, submitted via AJAX)
===============================================*/
$("#contactform").on("submit", function (e) {
  e.preventDefault();
  var $form = $(this);
  var $fields = $form.find("[required]");
  var hasError = false;

  $form.find("input, textarea").removeClass("error-color");
  $(".submit-result span").removeClass("show-result");

  $fields.each(function () {
    if ($.trim($(this).val()) === "") {
      $(this).addClass("error-color");
      hasError = true;
    }
  });
  if (hasError) return;

  var $button = $form.find("button[type=submit]");
  var label = $button.text();
  $button.prop("disabled", true).text("Sending...");

  fetch($form.attr("action"), {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify(Object.fromEntries(new FormData(this)))
  })
    .then(function (res) { return res.json(); })
    .then(function (data) {
      if (data.success) {
        $("#success").addClass("show-result");
        $form[0].reset();
      } else {
        $("#error").addClass("show-result");
      }
    })
    .catch(function () { $("#error").addClass("show-result"); })
    .finally(function () { $button.prop("disabled", false).text(label); });
});


/*===============================================
  11. Theme (light / dark) toggle
===============================================*/
$(".theme-toggle").on("click", function () {
  var dark = !document.body.classList.contains("theme-dark");
  document.body.classList.toggle("theme-dark", dark);
  $(".theme-toggle").attr("aria-pressed", dark);
  try { localStorage.setItem("theme", dark ? "dark" : "light"); } catch (err) {}
});
$(".theme-toggle").attr("aria-pressed", document.body.classList.contains("theme-dark"));
