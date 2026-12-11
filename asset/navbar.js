
// =====================================
// DAGUKU NAVBAR COMPONENT
// =====================================

document.addEventListener("DOMContentLoaded", async function () {

    const navbarContainer = document.getElementById("navbar-container");

    if (!navbarContainer) {
        console.error("Navbar container tidak ditemukan!");
        return;
    }

    try {

        const response = await fetch("/component/navbar.html");

        if (!response.ok) {
            throw new Error("Gagal memuat navbar");
        }

        const navbarHTML = await response.text();

        navbarContainer.innerHTML = navbarHTML;

        // =====================================
        // ACTIVE MENU OTOMATIS
        // =====================================

        const currentPath = window.location.pathname.replace(/\/$/, "") || "/";

        let activePage = "home";

        if (currentPath.includes("transaksi")) {
            activePage = "transaksi";
        } else if (currentPath.includes("info-tourney")) {
            activePage = "tourney";
        } else if (currentPath.includes("profile")) {
            activePage = "profile";
        }

        document.querySelectorAll(".bottom-nav-item").forEach(item => {

            item.classList.remove("active");

            if (item.dataset.page === activePage) {
                item.classList.add("active");
            }

        });

    } catch (error) {
        console.error("Navbar Error:", error);
    }

});


