const sidebar = document.getElementById("sidebar");
const toggle = document.getElementById("toggle-menu");

toggle.addEventListener("click", () => {
    sidebar.classList.toggle("expanded");
});