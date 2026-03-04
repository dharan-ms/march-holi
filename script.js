document.addEventListener('DOMContentLoaded', () => {
    // --- Configurable Date ---
    const holiDate = new Date('March 14, 2026 09:00:00').getTime();

    // --- Countdown Timer ---
    const updateCountdown = () => {
        const now = new Date().getTime();
        const distance = holiDate - now;

        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        document.getElementById('days').innerText = days.toString().padStart(2, '0');
        document.getElementById('hours').innerText = hours.toString().padStart(2, '0');
        document.getElementById('minutes').innerText = minutes.toString().padStart(2, '0');
        document.getElementById('seconds').innerText = seconds.toString().padStart(2, '0');

        if (distance < 0) {
            clearInterval(timerInterval);
            document.querySelector('.countdown-container').innerHTML = "<h3>The Celebration Has Begun!</h3>";
        }
    };

    const timerInterval = setInterval(updateCountdown, 1000);
    updateCountdown();

    // --- Scroll Reveal Animation ---
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, observerOptions);

    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

    // --- Splash Colors Interactivity ---
    const splashZone = document.getElementById('splash-zone');
    const colors = ['#ff1b6b', '#45caff', '#ff9a00', '#00d285', '#8e2de2', '#f4d03f'];

    splashZone.addEventListener('click', (e) => {
        const rect = splashZone.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const splash = document.createElement('div');
        splash.className = 'splash';
        
        const size = Math.random() * 100 + 50;
        const color = colors[Math.floor(Math.random() * colors.length)];

        splash.style.width = `${size}px`;
        splash.style.height = `${size}px`;
        splash.style.backgroundColor = color;
        splash.style.left = `${x - size/2}px`;
        splash.style.top = `${y - size/2}px`;

        splashZone.appendChild(splash);

        setTimeout(() => {
            splash.remove();
        }, 600);
    });

    // --- Wishes Generator ---
    const wishes = [
        "Wishing you a Holi filled with sweet moments and colorful memories to cherish forever!",
        "May the vibrant colors of Holi paint your life with joy, prosperity, and success. Happy Holi!",
        "Let the colors of Holi spread the message of peace and happiness in your heart.",
        "Spread the colors of love and joy this Holi. Wishing you a very Happy Holi 2026!",
        "May your life be as colorful and bright as the festival of Holi itself. Enjoy the colors!",
        "Wishing you a Holi full of great snacks, wonderful music, and tons of fun splashes!"
    ];

    const wishText = document.getElementById('wish-text');
    const generateBtn = document.getElementById('generate-wish');
    const copyBtn = document.getElementById('copy-wish');

    generateBtn.addEventListener('click', () => {
        const randomWish = wishes[Math.floor(Math.random() * wishes.length)];
        wishText.innerText = `"${randomWish}"`;
        
        // Add a small bounce animation
        wishText.style.transform = 'scale(1.05)';
        setTimeout(() => wishText.style.transform = 'scale(1)', 200);
    });

    copyBtn.addEventListener('click', () => {
        navigator.clipboard.writeText(wishText.innerText.replace(/"/g, ''))
            .then(() => {
                const originalText = copyBtn.innerText;
                copyBtn.innerText = "Copied!";
                copyBtn.style.backgroundColor = "var(--success)";
                setTimeout(() => {
                    copyBtn.innerText = originalText;
                    copyBtn.style.backgroundColor = "transparent";
                }, 2000);
            });
    });

    // --- Smooth Scrolling for Navbar ---
    document.querySelectorAll('nav a').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
        });
    });
});
