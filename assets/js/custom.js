// ** Preloader (if the #preloader div exists)
$(window).on('load', function () {
    if ($('#preloader').length) {
        $('#preloader').delay(150).fadeOut('slow', function () {
            $(this).remove();
        });
    }
});

// ** Add class on header while scrolling.
$(document).on('scroll', function () {
    if ($(document).scrollTop() > 1) {
        $('header').addClass('shrink');
    } else {
        $('header').removeClass('shrink');
    }
});

// !! Initiate the wowjs animation library
AOS.init({
    duration: 1200,
})

// ** Scroll To Top JS
$(document).ready(function () {
    "use strict";
    var offSetTop = 800;
    var $scrollToTopButton = $('.scrollToTop');
    $(window).scroll(function () {
        if ($(this).scrollTop() > offSetTop) {
            $scrollToTopButton.fadeIn();
        } else {
            $scrollToTopButton.fadeOut();
        }
    });

    $scrollToTopButton.click(function () {
        $('html, body').animate({ scrollTop: 0 }, 900);
        return false;
    });
});

// ** Home Page - About Us Counter Section JS


$(".counting").each(function () {
    var $this = $(this),
        countTo = $this.attr("data-count");

    $({ countNum: $this.text() }).animate(
        { countNum: countTo },
        {
            duration: 8000,
            easing: "linear",
            step: function () {
                $this.text(Math.floor(this.countNum));
            },
            complete: function () {
                $this.text(this.countNum);
                // alert('finished');
            }
        }
    );
});


// ** Portfolio Page JS
$(document).ready(function () {
    $(".filters ul li").click(function () {
        $(".filters ul li").removeClass("active");
        $(this).addClass("active");

        var data = $(this).attr("data-filter");
        $grid.isotope({
            filter: data,
        });
    });

    var $grid = $(".grid").isotope({
        itemSelector: ".all",
        percentPosition: true,
        masonry: {
            columnWidth: ".all",
        },
    });
});


// && SLIDERS JS
// ** 1. India Briefs Rating Section Slider JS 
$(document).ready(function () {
    $(".ib-ratings-slider").owlCarousel({
        nav: false,
        dots: false,
        loop: true,
        slideSpeed: 300,
        paginationSpeed: 400,
        responsiveClass: true,
        autoplay: true,
        autoplayTimeout: 2000,
        autoplayHoverPause: true,
        animateOut: "fadeOut",
        responsive: {
            0: {
                items: 1,
            },
            390: {
                items: 2,
            },
            810: {
                items: 4,
            },
            991: {
                items: 5,
            },
            1280: {
                items: 6,
            },
        },
    });
});

// ** 2. What our Client Says Section Slider JS 
$(document).ready(function () {
    $(".client-slider").owlCarousel({
        nav: false,
        dots: true,
        loop: true,
        margin: 30,
        slideSpeed: 300,
        paginationSpeed: 400,
        responsiveClass: true,
        autoplay: false,
        autoplayTimeout: 2000,
        autoplayHoverPause: true,
        animateOut: "fadeOut",
        responsive: {
            0: {
                items: 1,
            },
            600: {
                items: 1,
            },
            1000: {
                items: 2,
            },
        },
    });
});


// ** 3. Blogs Section Slider JS 
$('.blog-slider').owlCarousel({
    nav: false,
    dots: false,
    loop: true,
    margin: 30,
    slideSpeed: 300,
    paginationSpeed: 400,
    responsiveClass: true,
    autoplay: false,
    autoplayTimeout: 2000,
    autoplayHoverPause: true,
    animateOut: "fadeOut",
    responsive: {
        0: {
            items: 1.2,
        },
        600: {
            items: 2.5,
            margin: 20,
        },
        1000: {
            items: 3.3,
        }
    }
});

// ** 4. Recent Project Section Slider JS 
$('.recent-project-slider').owlCarousel({
    nav: true,
    dots: false,
    loop: true,
    margin: 30,
    slideSpeed: 300,
    paginationSpeed: 400,
    responsiveClass: true,
    autoplay: false,
    autoplayTimeout: 2000,
    autoplayHoverPause: true,
    animateOut: "fadeOut",
    responsive: {
        0: {
            items: 1,
        },
    }
});