document.addEventListener("DOMContentLoaded", () => {
    const sidebar = document.getElementById("sidebar");
    const menuBtn = document.getElementById("menu-btn");
    const closeBtn = document.getElementById("close-btn");
    const sidebarLinks = document.querySelectorAll(".nav-links a[href^='#']");
    const sectionOffset = 20;

    // CHANGED: Changed openSidebar to toggleSidebar using .toggle()
    const toggleSidebar = () => {
        if (!sidebar) return;
        const isOpen = sidebar.classList.toggle("active");

        // Accessibility bonus: updates screen readers on the menu state
        menuBtn?.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
    };

    const closeSidebar = () => {
        if (!sidebar) return;
        sidebar.classList.remove("active");
        menuBtn?.setAttribute("aria-label", "Open navigation menu");
    };

    // CHANGED: Linked the menuBtn to the new toggle function
    if (menuBtn) {
        menuBtn.addEventListener("click", toggleSidebar);
    }

    if (closeBtn) {
        closeBtn.addEventListener("click", closeSidebar);
    }

    sidebarLinks.forEach((link) => {
        link.addEventListener("click", (e) => {
            const targetId = link.getAttribute("href").slice(1);
            const targetSection = document.getElementById(targetId);

            if (!targetSection) return;

            e.preventDefault();
            closeSidebar();

            const top = targetSection.getBoundingClientRect().top + window.pageYOffset - sectionOffset;
            window.scrollTo({ top, behavior: "smooth" });
        });
    });

    // ... rest of your script.js code remains exactly the same

    const settingsToggle = document.getElementById("settings-toggle");
    const settingsDrawer = document.getElementById("settings-drawer");
    const settingsClose = document.getElementById("settings-close");
    const swatches = document.querySelectorAll(".swatch");
    const reduceMotionToggle = document.getElementById("reduce-motion-toggle");

    const openSettings = () => {
        if (!settingsDrawer) return;
        settingsDrawer.classList.add("open");
        settingsDrawer.setAttribute("aria-hidden", "false");
    };

    const closeSettings = () => {
        if (!settingsDrawer) return;
        settingsDrawer.classList.remove("open");
        settingsDrawer.setAttribute("aria-hidden", "true");
    };

    if (settingsToggle && settingsDrawer) {
        settingsToggle.addEventListener("click", (e) => {
            e.preventDefault();
            openSettings();
        });
    }

    if (settingsClose) {
        settingsClose.addEventListener("click", closeSettings);
    }

    swatches.forEach((swatch) => {
        swatch.addEventListener("click", () => {
            const accent = swatch.dataset.accent;
            document.documentElement.style.setProperty("--accent-color", accent);
            document.documentElement.style.setProperty("--accent-strong", accent);
        });
    });

    if (reduceMotionToggle) {
        reduceMotionToggle.addEventListener("change", () => {
            document.body.classList.toggle("reduce-motion", reduceMotionToggle.checked);
        });
    }

    const portfolioImages = document.querySelectorAll(".portfolio-item img");
    const modal = document.getElementById("portfolio-modal");
    const modalImage = document.getElementById("portfolio-modal-image");
    const modalTitle = document.getElementById("portfolio-modal-title");
    const modalDesc = document.getElementById("portfolio-modal-desc");
    const modalTech = document.getElementById("portfolio-modal-tech");

    const projectData = [
        {
            title: "Modern Landing Page",
            desc: "A clean conversion-focused landing page concept with bold typography and a strong visual hierarchy.",
            tech: "UI Design • HTML • CSS • JavaScript"
        },
        {
            title: "Creative Portfolio",
            desc: "A personal portfolio layout built to showcase work, style, and personality in one place.",
            tech: "Responsive UI • Motion • Front-end"
        },
        {
            title: "Product Showcase",
            desc: "A product-focused layout made to highlight features, visuals, and calls to action clearly.",
            tech: "Layout Design • Interaction • Performance"
        }
    ];

    const openModal = (img, data) => {
        if (!modal || !modalImage || !modalTitle || !modalDesc || !modalTech) return;

        modalImage.src = img.src;
        modalImage.alt = data.title;
        modalTitle.textContent = data.title;
        modalDesc.textContent = data.desc;
        modalTech.textContent = data.tech;

        modal.classList.add("open");
        modal.setAttribute("aria-hidden", "false");
        document.body.classList.add("modal-open");
    };

    const closeModal = () => {
        if (!modal) return;

        modal.classList.remove("open");
        modal.setAttribute("aria-hidden", "true");
        document.body.classList.remove("modal-open");
    };

    portfolioImages.forEach((img, index) => {
        img.addEventListener("click", () => {
            const data = projectData[index % projectData.length];
            openModal(img, data);
        });
    });

    if (modal) {
        modal.querySelectorAll("[data-close-modal]").forEach((button) => {
            button.addEventListener("click", closeModal);
        });
    }

    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") {
            closeSidebar();
            closeSettings();
            closeModal();
        }
    });

    const counters = document.querySelectorAll(".proof-number");
    const observerOptions = { threshold: 0.6 };

    const animateCount = (el) => {
        const target = parseInt(el.dataset.target, 10);
        const duration = 1200;
        const steps = Math.max(20, Math.floor(duration / target));
        let current = 0;

        const timer = setInterval(() => {
            current += 1;
            el.textContent = current;

            if (current >= target) {
                clearInterval(timer);
                el.textContent = target;
            }
        }, steps);
    };

    if (counters.length) {
        const observer = new IntersectionObserver((entries, obs) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    animateCount(entry.target);
                    obs.unobserve(entry.target);
                }
            });
        }, observerOptions);

        counters.forEach((counter) => observer.observe(counter));
    }
});
