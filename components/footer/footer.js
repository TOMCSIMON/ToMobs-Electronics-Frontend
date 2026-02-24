async function loadFooter() {
    try {
        const response = await fetch('../../components/footer/footer.html');
        const data = await response.text();
        document.getElementById('footer-placeholder').innerHTML = data;
    } catch (error) {
        console.error('Error loading the footer:', error);
    }
}
loadFooter();