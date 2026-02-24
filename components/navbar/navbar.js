async function loadNavbar() {
    try {
        const response = await fetch('../../components/navbar/navbar.html');
        const data = await response.text();
        document.getElementById('navbar-placeholder').innerHTML = data;

        setupMobileMenu();
    } catch (error) {
        console.error('Error loading the navbar:', error);
    }
}

function setupMobileMenu() {
    const trigger = document.getElementById('profile-trigger');
    const menu = document.getElementById('profile-menu');

    if (trigger) {
        trigger.addEventListener('click', (e) => {
            if (window.innerWidth <= 768) {
                e.stopPropagation();
                menu.classList.toggle('active');
            }
        });
    }


    document.addEventListener('click', () => {
        if (menu) menu.classList.remove('active');
    });
}

loadNavbar();