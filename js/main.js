document.addEventListener("DOMContentLoaded", () => {
    const menuToggle = document.querySelector("#menuToggle");
    const navMenu = document.querySelector("#navMenu");

    if (menuToggle && navMenu) {
        menuToggle.addEventListener("click", () => {
            const active = navMenu.classList.toggle("active");
            menuToggle.setAttribute("aria-expanded", active ? "true" : "false");
            menuToggle.textContent = active ? "✕" : "☰";
        });

        navMenu.querySelectorAll("a").forEach(link => {
            link.addEventListener("click", () => {
                navMenu.classList.remove("active");
                menuToggle.textContent = "☰";
                menuToggle.setAttribute("aria-expanded", "false");
            });
        });
    }

    const serviceContainer = document.querySelector("#servicesContainer");
    if (serviceContainer) {
        serviceContainer.innerHTML = services.map(item => `
            <article class="info-card"><span class="card-number">${item.number}</span><h3>${item.title}</h3><p>${item.description}</p></article>
        `).join("");
    }

    const benefitsContainer = document.querySelector("#benefitsContainer");
    if (benefitsContainer) {
        benefitsContainer.innerHTML = benefits.map(item => `
            <article class="info-card"><span class="card-number">${item.number}</span><h3>${item.title}</h3><p>${item.description}</p></article>
        `).join("");
    }

    const processContainer = document.querySelector("#processContainer");
    if (processContainer) {
        processContainer.innerHTML = mediationProcess.map(item => `
            <article class="process-card"><span>${item.number}</span><h3>${item.title}</h3><p>${item.description}</p></article>
        `).join("");
    }

    const mediatorContainer = document.querySelector("#mediatorContainer");
    if (mediatorContainer) {
        mediatorContainer.innerHTML = mediators.map(item => `
            <article class="mediator-card"><img src="${item.image}" alt="${item.name}" onerror="this.src='assets/images/mediator-placeholder.svg'"><div class="mediator-content"><span>${item.background}</span><h3>${item.name}</h3><p>${item.expertise}</p><small>${item.location}</small></div></article>
        `).join("");
    }

    document.querySelectorAll(".faq-question").forEach(question => {
        question.addEventListener("click", () => {
            question.classList.toggle("open");
            question.nextElementSibling.classList.toggle("show");
        });
    });

    const contactForm = document.querySelector("#contactForm");
    if (contactForm) {
        contactForm.addEventListener("submit", event => {
            event.preventDefault();
            const status = document.querySelector("#contactStatus");
            status.textContent = "Demo message prepared. Connect this form to a secure backend before production use.";
            contactForm.reset();
        });
    }
});
localStorage.setItem(JSON.stringify())