(function ($) {
  "use strict";

  // Spinner
  var spinner = function () {
    setTimeout(function () {
      if ($("#spinner").length > 0) {
        $("#spinner").removeClass("show");
      }
    }, 1);
  };
  spinner();

  // Initiate the wowjs
  new WOW().init();

  // Navbar on scrolling
  $(window).scroll(function () {
    if ($(this).scrollTop() > 300) {
      $(".navbar").fadeIn("slow").css("display", "flex");
    } else {
      $(".navbar").fadeOut("slow").css("display", "none");
    }
  });

  // Smooth scrolling on the navbar links
  $(".navbar-nav a").on("click", function (event) {
    if (this.hash !== "") {
      event.preventDefault();

      $("html, body").animate(
        {
          scrollTop: $(this.hash).offset().top - 45,
        },
        1500,
        "easeInOutExpo",
      );

      if ($(this).parents(".navbar-nav").length) {
        $(".navbar-nav .active").removeClass("active");
        $(this).closest("a").addClass("active");
      }
    }
  });

  // Back to top button
  $(window).scroll(function () {
    if ($(this).scrollTop() > 300) {
      $(".back-to-top").fadeIn("slow");
    } else {
      $(".back-to-top").fadeOut("slow");
    }
  });
  $(".back-to-top").click(function () {
    $("html, body").animate({ scrollTop: 0 }, 1500, "easeInOutExpo");
    return false;
  });

  // Typed Initiate
  if ($(".typed-text-output").length == 1) {
    var typed_strings = $(".typed-text").text();
    var typed = new Typed(".typed-text-output", {
      strings: typed_strings.split(", "),
      typeSpeed: 100,
      backSpeed: 20,
      smartBackspace: false,
      loop: true,
    });
  }

  // Modal Video
  var $videoSrc;
  $(".btn-play").click(function (e) {
    var src = $(this).data("src");
    $videoSrc = src;

    // If the source is a Loom "share" link we should not attempt to embed it
    // because Loom sets X-Frame-Options: deny on share URLs. Transform to an
    // embed URL and open in a new tab instead of using the iframe modal.
    try {
      if (/loom\.com\/share/i.test(src)) {
        // Extract id after '/share/' and before any query string
        var id = src.split("/share/")[1] || "";
        id = id.split("?")[0];
        if (id) {
          var embedUrl = "https://www.loom.com/embed/" + id;
          // Add autoplay params if desired
          var params = "?autoplay=1&modestbranding=1&showinfo=0";
          window.open(embedUrl + params, "_blank");
        } else {
          // Fallback: open the original URL
          window.open(src, "_blank");
        }
        // Prevent the modal from opening since we'll use a new tab
        e.preventDefault();
        e.stopPropagation();
        return false;
      }
    } catch (err) {
      // On any error fall back to the previous behavior (attempt to embed)
      console.warn("Error handling Loom URL, falling back to embed:", err);
    }
  });

  // When modal shown, set the iframe src using encodeURI to handle spaces/special chars
  $("#videoModal").on("shown.bs.modal", function (e) {
    var safeSrc = "";
    if ($videoSrc) {
      try {
        safeSrc = encodeURI($videoSrc);
      } catch (err) {
        // fallback: use raw value if encodeURI fails
        safeSrc = $videoSrc;
      }
      $("#video").attr(
        "src",
        safeSrc + "?autoplay=1&amp;modestbranding=1&amp;showinfo=0",
      );
    }
  });

  // Clear src when modal hides to stop the video playback
  $("#videoModal").on("hide.bs.modal", function (e) {
    $("#video").attr("src", "");
  });

  // Facts counter
  $('[data-toggle="counter-up"]').counterUp({
    delay: 10,
    time: 2000,
  });

  // Skills
  $(".skill").waypoint(
    function () {
      $(".progress .progress-bar").each(function () {
        $(this).css("width", $(this).attr("aria-valuenow") + "%");
      });
    },
    { offset: "80%" },
  );

  // Portfolio isotope and filter
  var portfolioIsotope = $(".portfolio-container").isotope({
    itemSelector: ".portfolio-item",
    layoutMode: "fitRows",
  });
  $("#portfolio-flters li").on("click", function () {
    $("#portfolio-flters li").removeClass("active");
    $(this).addClass("active");

    portfolioIsotope.isotope({ filter: $(this).data("filter") });
  });

  // Testimonials carousel
  $(".testimonial-carousel").owlCarousel({
    autoplay: true,
    smartSpeed: 1000,
    items: 1,
    dots: true,
    loop: true,
  });
})(jQuery);
