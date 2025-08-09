$(document).ready(function () {
  $(window).scroll(function () {
    //  sticky navbar on scroll script  //
    if (this.scrollY > 20) {
      $(".navbar").addClass("sticky");
    } else {
      $(".navbar").removeClass("sticky");
    }

    //  scroll-up button show/hide script  //
    if (this.scrollY > 500) {
      $(".scroll-up-btn").addClass("show");
    } else {
      $(".scroll-up-btn").removeClass("show");
    }
  });

  //  slide-up script  //

  $(".scroll-up-btn").click(function () {
    $("html").animate({ scrollTop: 0 });
    //  removing smooth scroll on slide-up button click  //
    $("html").css("scrollBehavior", "auto");
  });

  $(".navbar .menu li a").click(function () {
    //  Smooth scroll on Menu Items click  //

    $("html").css("scrollBehavior", "smooth");
  });

  //  Toggle Navbar  //

  $(".menu-btn").click(function () {
    $(".navbar .menu").toggleClass("active");
    $(".menu-btn i").toggleClass("active");
  });

  //  Typing Text Animation  //

  var typed = new Typed(".typing", {
    strings: [
      "Let ",
      "The",
      "Magic Begin..."
    ],
    typeSpeed: 100,
    backSpeed: 60,
    loop: true
  });

  var typed = new Typed(".typing-2", {
    strings: [
      "Fullstack Developer",
      "Software Developer",
      "Python Developer"
    ],
    typeSpeed: 100,
    backSpeed: 60,
    loop: true
  });

  //  Owl Carousel  //

  $(".carousel").owlCarousel({
    margin: 20,
    loop: true,
    autoplay: true,
    autoplayTimeOut: 2000,
    autoplayHoverPause: true,
    responsive: {
      0: {
        items: 1,
        nav: false
      },
      600: {
        items: 2,
        nav: false
      },
      1000: {
        items: 3,
        nav: false
      }
    }
  });

  // Contact Form Submission
  $('#contactForm').on('submit', async function(e) {
    e.preventDefault();
    
    const submitBtn = $('#submitBtn');
    const formMessage = $('#formMessage');
    const originalBtnText = submitBtn.text();
    
    // Get form data
    const formData = {
      name: $('input[name="name"]').val().trim(),
      email: $('input[name="email"]').val().trim(),
      subject: $('input[name="subject"]').val().trim(),
      message: $('textarea[name="message"]').val().trim()
    };
    
    // Basic validation
    if (!formData.name || !formData.email || !formData.subject || !formData.message) {
      showMessage('Please fill in all fields.', 'error');
      return;
    }
    
    if (formData.message.length < 10) {
      showMessage('Message must be at least 10 characters long.', 'error');
      return;
    }
    
    // Show loading state
    submitBtn.prop('disabled', true).text('Sending...');
    hideMessage();
    
    try {
      // Try localhost first (development), fallback to production URL
      const apiUrls = [
        'http://localhost:5000/api/v1/contact',
        'https://your-production-domain.com/api/v1/contact' // Replace with your production URL
      ];
      
      let response = null;
      let error = null;
      
      for (const url of apiUrls) {
        try {
          response = await fetch(url, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify(formData)
          });
          
          if (response.ok) {
            break; // Success, exit loop
          } else if (response.status !== 0) {
            // Server responded with an error
            const errorData = await response.json();
            throw new Error(errorData.message || 'Failed to send message');
          }
        } catch (fetchError) {
          error = fetchError;
          response = null;
          // Continue to next URL
        }
      }
      
      if (!response || !response.ok) {
        throw error || new Error('Unable to connect to server');
      }
      
      const result = await response.json();
      
      if (result.status === 'success') {
        showMessage(result.message, 'success');
        // Clear the form
        $('#contactForm')[0].reset();
        
        // If there's a preview URL (development), show it
        if (result.data && result.data.previewUrl) {
          console.log('Email preview available at:', result.data.previewUrl);
        }
      } else {
        throw new Error(result.message || 'Failed to send message');
      }
      
    } catch (error) {
      console.error('Contact form error:', error);
      showMessage(
        error.message || 'There was an error sending your message. Please try again or contact me directly at btanmay8114@gmail.com',
        'error'
      );
    } finally {
      // Reset button state
      submitBtn.prop('disabled', false).text(originalBtnText);
    }
  });
  
  // Helper functions for form messages
  function showMessage(message, type) {
    const formMessage = $('#formMessage');
    formMessage.removeClass('success error')
              .addClass(type)
              .text(message)
              .show();
    
    // Auto-hide success messages after 5 seconds
    if (type === 'success') {
      setTimeout(() => {
        formMessage.fadeOut();
      }, 5000);
    }
  }
  
  function hideMessage() {
    $('#formMessage').hide();
  }
});
