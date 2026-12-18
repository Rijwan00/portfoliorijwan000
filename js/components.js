function createHeader() {
    const header = document.querySelector("#site-header");
    if (!header) return;

    header.innerHTML = `
        <header class="header">
            <div class="container nav-container">
                <a href="index.html" class="logo" aria-label="Sulah Samjhauta Committee home">
                    <span class="logo-mark">SS</span>
                    <span><strong>Sulah Samjhauta</strong><small>Committee</small></span>
                </a>
                <button class="menu-toggle" id="menuToggle" aria-label="Open navigation" aria-expanded="false">☰</button>
                <nav class="nav-menu" id="navMenu">
                    ${navigation.map(item => `<a href="${item.url}">${item.name}</a>`).join("")}
                    <a href="login.html" class="nav-login">Login</a>
                    <a href="file-case.html" class="nav-cta">File a Mediation Case</a>
                </nav>
            </div>
        </header>`;
}

function createFooter() {
    const footer = document.querySelector("#site-footer");
    if (!footer) return;

    footer.innerHTML = `
        <footer class="footer">
            <div class="container footer-grid">
                <div>
                    <div class="footer-logo"><span class="logo-mark">SS</span><div><strong>Sulah Samjhauta</strong><small>Committee</small></div></div>
                    <p>A voluntary and structured mediation platform supporting dialogue and mutually acceptable solutions.</p>
                </div>
                <div><h3>Quick Links</h3><a href="about.html">About Us</a><a href="mediation.html">How Mediation Works</a><a href="mediators.html">Our Mediators</a><a href="faqs.html">FAQs</a></div>
                <div><h3>Services</h3><a href="disputes.html">Disputes We Handle</a><a href="disputes-not-handle.html">Disputes We Don't Handle</a><a href="fees.html">Fees</a><a href="resources.html">Resources</a></div>
                <div><h3>Start</h3><a href="contact.html">Contact Us</a><a href="register.html">Register</a><a href="file-case.html">File a Mediation Case</a></div>
            </div>
            <div class="footer-bottom"><div class="container"><p>© 2026 Sulah Samjhauta Committee. All rights reserved.</p></div></div>
        </footer>`;
}

document.addEventListener("DOMContentLoaded", () => {
    createHeader();
    createFooter();
});
