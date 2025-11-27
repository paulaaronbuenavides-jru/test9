document.addEventListener("DOMContentLoaded", () => {

    /* MOBILE MENU */
    const hamburger = document.getElementById("hamburger");
    const navMenu = document.getElementById("nav-menu");

    hamburger.addEventListener("click", () => {
        navMenu.classList.toggle("active");
    });

    /* IMAGE MODAL */
    const modal = document.getElementById("imageModal");
    const modalImg = document.getElementById("modalImg");
    const closeModal = document.getElementById("closeModal");

    document.querySelectorAll(".full-img").forEach(img => {
        img.addEventListener("click", () => {
            modal.style.display = "flex";
            modalImg.src = img.src;
        });
    });

    closeModal.addEventListener("click", () => {
        modal.style.display = "none";
    });

    modal.addEventListener("click", e => {
        if (e.target === modal) modal.style.display = "none";
    });
});

document.addEventListener("DOMContentLoaded", () => {

    const gallery = document.getElementById("artGallery");
    const btnLeft = document.querySelector(".scroll-btn.left");
    const btnRight = document.querySelector(".scroll-btn.right");

    // Amount to scroll each click
    const scrollAmount = 400;

    btnLeft.addEventListener("click", () => {
        gallery.scrollBy({
            left: -scrollAmount,
            behavior: "smooth"
        });
    });

    btnRight.addEventListener("click", () => {
        gallery.scrollBy({
            left: scrollAmount,
            behavior: "smooth"
        });
    });
