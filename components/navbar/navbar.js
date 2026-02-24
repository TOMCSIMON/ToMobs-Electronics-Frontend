async function loadNavbar() {
    try {
        const response = await fetch('../../components/navbar/navbar.html');
        const data = await response.text();
        document.getElementById('navbar-placeholder').innerHTML = data;

        setupMobileMenu();
        setupSearch();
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

function setupSearch() {
    const searchInput = document.getElementById('search-input');
    const clearBtn = document.getElementById('clear-search');

    if (searchInput && clearBtn) {
        
        searchInput.addEventListener('input', () => {
            if (searchInput.value.length > 0) {
                clearBtn.style.visibility = 'visible';
            } else {
                clearBtn.style.visibility = 'hidden';
            }
        });

        
        clearBtn.addEventListener('click', () => {
            searchInput.value = '';
            clearBtn.style.visibility = 'hidden';
            searchInput.focus();
        });
    }
}

loadNavbar();