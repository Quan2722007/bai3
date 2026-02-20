document.querySelectorAll(".dropMenu").forEach((dropMenus) => {
    dropMenus.addEventListener("click", (e) => {
        const items = e.currentTarget.parentElement.querySelector(".listMenu");
        if (items) {
            items.classList.toggle("active1");
        }
        const items2 = e.currentTarget.parentElement.querySelector(".listMenu.listMenu2");
        if (items2) {
            items2.classList.toggle("active2");
        }
    });
});
document.querySelector(".listSignIn").addEventListener("click", () => {
    document.querySelector(".itemSignIn").classList.toggle("dropSignIn");
});
document.querySelector(".navSection5").addEventListener("click", () => {
    document.querySelector(".boxMenu").classList.add("active");
});
document.querySelector(".closed").addEventListener("click", () => {
    document.querySelector(".boxMenu").classList.remove("active");
});
