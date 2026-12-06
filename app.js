document.getElementById("year").textContent =
            new Date().getFullYear();

        document.querySelectorAll(".navbar-nav .nav-link").forEach(link => {
            link.addEventListener("click", () => {
                const menu = document.getElementById("navbarNav");

                if (menu.classList.contains("show")) {
                    bootstrap.Collapse.getOrCreateInstance(menu).hide();
                }
            });
        });

        document.getElementById("contactForm").addEventListener("submit", event => {
            event.preventDefault();

            document.getElementById("formNotice").textContent =
                "This is a demo form. Connect an email service to send messages.";

            document.getElementById("formNotice").className =
                "mt-3 small text-primary";
        });