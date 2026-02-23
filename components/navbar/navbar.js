
async function loadNavbar() {
    try {
        
        const response = await fetch('../../components/navbar/navbar.html');
        const data = await response.text();
        
        document.getElementById('navbar-placeholder').innerHTML = data;
    } catch (error) {
        console.error('Error loading the navbar:', error);
    }
}
loadNavbar();