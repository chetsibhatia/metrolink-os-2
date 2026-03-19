document.addEventListener('DOMContentLoaded', () => {

    const form = document.getElementById('route-form');
    const emptyState = document.querySelector('.empty-state');
    const routeList = document.querySelector('.route-list');

    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();

            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetElem = document.querySelector(targetId);
            if (targetElem) {
                targetElem.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    // Mock Route Search Logic
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();

            // Validate inputs loosely
            const home = document.getElementById('home-input').value;
            const office = document.getElementById('office-input').value;
            const time = document.getElementById('time-input').value;

            if (!home || !office || !time) return;

            // Show loading state briefly (simulate API call)
            const btn = form.querySelector('button');
            const originalText = btn.innerText;
            btn.innerHTML = '<i data-lucide="loader" class="spin"></i> Optimizing Route...';
            lucide.createIcons();

            emptyState.style.display = 'flex';
            emptyState.innerHTML = '<i data-lucide="loader" class="spin pulse-icon"></i><p>Calculating optimal corridors...</p>';
            routeList.style.display = 'none';

            setTimeout(() => {
                // Restore Button
                btn.innerHTML = originalText;

                // Toggle view
                emptyState.style.display = 'none';
                routeList.style.display = 'flex';

                // Animate entrance
                const cards = routeList.querySelectorAll('.route-card');
                cards.forEach((card, i) => {
                    card.style.animationDelay = `${i * 0.15}s`;
                });

            }, 1200);
        });
    }

    // Dynamic sticky nav shadow
    const nav = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 20) {
            nav.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.05)';
        } else {
            nav.style.boxShadow = 'none';
        }
    });
});

// Add some CSS dynamically for JS interactions
const style = document.createElement('style');
style.textContent = `
    .spin { animation: spin 1s linear infinite; }
    @keyframes spin { 100% { transform: rotate(360deg); } }
`;
document.head.appendChild(style);
