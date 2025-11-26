function toggleDark() {
    document.body.classList.toggle("dark");
    localStorage.setItem("rit_dark", document.body.classList.contains("dark") ? "1" : "0");
}

window.addEventListener("load", () => {
    if (localStorage.getItem("rit_dark") === "1") {
        document.body.classList.add("dark");
    }
});
