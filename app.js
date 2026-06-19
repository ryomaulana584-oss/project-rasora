document.addEventListener('DOMContentLoaded', function() {
    
    // 1. Navbar Scroll Effect
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // 2. Scroll Reveal Animation
    const revealElements = document.querySelectorAll('.reveal');
    
    const revealOnScroll = function() {
        for (let i = 0; i < revealElements.length; i++) {
            let windowHeight = window.innerHeight;
            let elementTop = revealElements[i].getBoundingClientRect().top;
            let elementVisible = 150;
            
            if (elementTop < windowHeight - elementVisible) {
                revealElements[i].classList.add('active');
            }
        }
    };
    
    window.addEventListener('scroll', revealOnScroll);
    revealOnScroll(); // Trigger once on load in case elements are already visible

    // 3. Dynamic Pricing Simulator
    const timeSlider = document.getElementById('timeSlider');
    const currentPriceText = document.getElementById('currentPrice');
    const discountBadge = document.getElementById('discountBadge');
    const timeBanner = document.getElementById('timeBanner');
    const pointsText = document.getElementById('savePointsEstimate');
    const timeText = document.getElementById('timeText');

    // Base properties of the simulated product (e.g., Croissant Cokelat Premium)
    const basePrice = 30000;

    if (timeSlider) {
        timeSlider.addEventListener('input', function() {
            const val = parseInt(this.value);
            let price = basePrice;
            let discount = 0;
            let timeStr = "09:00 WIB";
            let bannerMsg = "Roti Croissant baru matang! Tersedia segar dengan harga normal.";
            let points = 10;

            if (val < 20) {
                // Morning (09.00 - 12.00)
                discount = 0;
                price = basePrice;
                timeStr = "09:00 - 12:00 WIB";
                bannerMsg = "🥐 Segar dari oven! Stok melimpah untuk memulai hari.";
                points = 30; // Standard points
            } else if (val >= 20 && val < 50) {
                // Lunch time (12.00 - 17.00)
                discount = 10;
                price = basePrice * (1 - discount / 100);
                timeStr = "12:00 - 17:00 WIB";
                bannerMsg = "☀️ Waktu makan siang. Diskon ringan 10% agar cepat terjual.";
                points = 45;
            } else if (val >= 50 && val < 75) {
                // Late Afternoon (17.00 - 19.30)
                discount = 30;
                price = basePrice * (1 - discount / 100);
                timeStr = "17:00 - 19:30 WIB";
                bannerMsg = "🌆 Sore hari. Diskon 30%! Cocok untuk cemilan pulang kerja.";
                points = 70;
            } else if (val >= 75 && val < 90) {
                // Evening (19.30 - 21.00)
                discount = 50;
                price = basePrice * (1 - discount / 100);
                timeStr = "19:30 - 21:00 WIB";
                bannerMsg = "🌙 Toko tutup dalam 2 jam. Diskon 50% untuk mengurangi food waste!";
                points = 100;
            } else {
                // Just before closing (21.00 - 21.50)
                discount = 70;
                price = basePrice * (1 - discount / 100);
                timeStr = "21:00 - 21:50 WIB";
                bannerMsg = "🚨🚨 Toko tutup 10 menit lagi! Diskon maksimal 70% untuk menyelamatkan surplus food!";
                points = 150; // Eco-rescue bonus points!
            }

            // Update DOM
            currentPriceText.textContent = `Rp ${price.toLocaleString('id-ID')}`;
            timeText.textContent = timeStr;
            timeBanner.textContent = bannerMsg;
            pointsText.textContent = `+${points} Save Points`;
            
            if (discount > 0) {
                discountBadge.style.display = 'inline-block';
                discountBadge.textContent = `Diskon ${discount}%`;
                currentPriceText.classList.add('text-danger');
            } else {
                discountBadge.style.display = 'none';
                currentPriceText.classList.remove('text-danger');
            }
        });
    }

    // 4. Counter Up Animation for Stats
    const stats = document.querySelectorAll('.stat-number');
    const speed = 200; // The lower the slower

    const animateStats = function() {
        stats.forEach(counter => {
            const updateCount = () => {
                const target = +counter.getAttribute('data-target');
                const count = +counter.innerText.replace(/[^0-9]/g, '');
                
                // Lower increment to slow down progress
                const inc = target / speed;

                if (count < target) {
                    const nextVal = Math.ceil(count + inc);
                    if (nextVal >= target) {
                        // Include + or suffix if exists in raw content
                        counter.innerText = formatStatValue(target, counter.getAttribute('data-suffix') || '');
                    } else {
                        counter.innerText = formatStatValue(nextVal, counter.getAttribute('data-suffix') || '');
                        setTimeout(updateCount, 1);
                    }
                } else {
                    counter.innerText = formatStatValue(target, counter.getAttribute('data-suffix') || '');
                }
            };
            updateCount();
        });
    };

    function formatStatValue(val, suffix) {
        if (val >= 1000) {
            return (val/1000).toFixed(1) + 'k' + suffix;
        }
        return val + suffix;
    }

    // Trigger stats counter animation when scroll reaches stats section
    const statsSection = document.querySelector('.stats-section');
    if (statsSection) {
        let animated = false;
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !animated) {
                    animateStats();
                    animated = true;
                }
            });
        }, { threshold: 0.5 });
        observer.observe(statsSection);
    }
});
