document.addEventListener("DOMContentLoaded", () => {
    // 1. ROLAGEM SUAVE PARA OS LINKS DO MENU E DO CABEÇALHO
    const links = document.querySelectorAll('nav a, .hero .btn');

    links.forEach(link => {
        link.addEventListener("click", (e) => {
            const targetId = link.getAttribute("href");

            // Aplica a animação apenas para links de âncoras internas
            if (targetId && targetId.startsWith("#")) {
                e.preventDefault();
                const targetSection = document.querySelector(targetId);

                if (targetSection) {
                    targetSection.scrollIntoView({
                        behavior: "smooth",
                        block: "start"
                    });
                }
            }
        });
    });

    // 2. EFEITO VISUAL NO MENU FIXO AO ROLAR A PÁGINA
    const nav = document.querySelector("nav");

    if (nav) {
        window.addEventListener("scroll", () => {
            if (window.scrollY > 50) {
                nav.style.backgroundColor = "rgba(10, 10, 12, 0.95)";
                nav.style.borderColor = "rgba(255, 0, 60, 0.4)";
            } else {
                nav.style.backgroundColor = "rgba(20, 20, 25, 0.8)";
                nav.style.borderColor = "rgba(255, 255, 255, 0.05)";
            }
        });
    }

    // 3. DESTAQUE DO LINK ATIVO NO MENU CONFORME A ROLAGEM
    const sections = document.querySelectorAll("section[id]");
    const navLinks = document.querySelectorAll("nav a");

    window.addEventListener("scroll", () => {
        let currentSection = "";

        sections.forEach(section => {
            const sectionTop = section.offsetTop - 150;
            if (window.scrollY >= sectionTop) {
                currentSection = section.getAttribute("id");
            }
        });

        navLinks.forEach(link => {
            link.style.color = "#a0a0a5";
            if (link.getAttribute("href") === `#${currentSection}`) {
                link.style.color = "#ff003c";
            }
        });
    });
});
