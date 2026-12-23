(() => {
    window.addEventListener('load', () => {
        const loader = document.getElementById('pageLoader');
        if (loader) {
            window.setTimeout(() => loader.classList.add('loaded'), 350);
        }
    });

    const revealItems = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12 });
        revealItems.forEach((item) => observer.observe(item));
    } else {
        revealItems.forEach((item) => item.classList.add('visible'));
    }

    const year = document.getElementById('currentYear');
    if (year) year.textContent = String(new Date().getFullYear());

    const countdown = document.getElementById('countdown');
    const countdownWrap = document.getElementById('countdownWrap');
    if (countdown && countdownWrap) {
        const dateValue = countdown.dataset.eventDate;
        if (dateValue) {
            const target = new Date(dateValue).getTime();
            if (!Number.isNaN(target)) {
                countdownWrap.hidden = false;
                const update = () => {
                    const remaining = target - Date.now();
                    if (remaining <= 0) {
                        ['days', 'hours', 'minutes', 'seconds'].forEach((id) => {
                            const element = document.getElementById(id);
                            if (element) element.textContent = '00';
                        });
                        countdownWrap.querySelector('p').textContent = 'Hari perayaan telah tiba';
                        return false;
                    }
                    const totalSeconds = Math.floor(remaining / 1000);
                    const values = {
                        days: Math.floor(totalSeconds / 86400),
                        hours: Math.floor((totalSeconds % 86400) / 3600),
                        minutes: Math.floor((totalSeconds % 3600) / 60),
                        seconds: totalSeconds % 60
                    };
                    Object.entries(values).forEach(([id, value]) => {
                        const element = document.getElementById(id);
                        if (element) element.textContent = String(value).padStart(2, '0');
                    });
                    return true;
                };
                if (update()) {
                    const intervalId = window.setInterval(() => {
                        if (!update()) window.clearInterval(intervalId);
                    }, 1000);
                }
            }
        }
    }
})();
