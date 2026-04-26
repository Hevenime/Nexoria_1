document.querySelectorAll(".card").forEach(el => {
    el.addEventListener("click", () => {
        el.classList.toggle("active");
    });
});