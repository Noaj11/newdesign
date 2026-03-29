$(document).ready(function() {
    // Initialize Lucide Icons
    lucide.createIcons();

    // 1. Countdown Timer logic
    function updateCountdown() {
        // Set target date (example: 2 days from now)
        const targetDate = new Date();
        targetDate.setDate(targetDate.getDate() + 2);
        targetDate.setHours(targetDate.getHours() + 18);

        const countdownInterval = setInterval(function() {
            const now = new Date().getTime();
            const distance = targetDate - now;

            const days = Math.floor(distance / (1000 * 60 * 60 * 24));
            const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((distance % (1000 * 60)) / 1000);

            $('#countdown-timer .days').text(days.toString().padStart(2, '0'));
            $('#countdown-timer .hours').text(hours.toString().padStart(2, '0'));
            $('#countdown-timer .mins').text(minutes.toString().padStart(2, '0'));
            $('#countdown-timer .secs').text(seconds.toString().padStart(2, '0'));

            if (distance < 0) {
                clearInterval(countdownInterval);
                $('#countdown-timer').html('<p>EXPIRED</p>');
            }
        }, 1000);
    }
    updateCountdown();

    // 2. Search Bar Interaction
    $('#global-search').on('focus', function() {
        $(this).closest('.search-bar').css('border-color', '#00B207');
    }).on('blur', function() {
        $(this).closest('.search-bar').css('border-color', '#E6E6E6');
    });

    // 3. Category Card Hover Effect (jQuery alternative to CSS)
    $('.category-card').on('mouseenter', function() {
        $(this).find('.cat-icon').css('transform', 'scale(1.1)');
    }).on('mouseleave', function() {
        $(this).find('.cat-icon').css('transform', 'scale(1)');
    });

    // 4. Cart Simulation
    $('.cart-wrapper').on('click', function() {
        let count = parseInt($('#cart-count').text());
        $('#cart-count').text(count + 1);
        
        // Simple visual feedback
        $(this).animate({ top: "-5px" }, 100).animate({ top: "0" }, 100);
    });

    // 5. Smooth Scroll for links
    $('a[href^="#"]').on('click', function(event) {
        var target = $(this.getAttribute('href'));
        if( target.length ) {
            event.preventDefault();
            $('html, body').stop().animate({
                scrollTop: target.offset().top - 80
            }, 1000);
        }
    });

    // 6. Navigation Active state
    $('.nav-links li').on('click', function() {
        $('.nav-links li').removeClass('active');
        $(this).addClass('active');
    });

    // 7. Footer newsletter subscription
    $('.news-form button').on('click', function() {
        const email = $('.news-form input').val();
        if(email && email.includes('@')) {
            alert('Thanks for subscribing, ' + email + '!');
            $('.news-form input').val('');
        } else {
            alert('Please enter a valid email address.');
        }
    });
});
