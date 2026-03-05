document.getElementById("logoutBtn").addEventListener("click", () => {

    // Open the gate
    document.querySelector(".gate").classList.add("open");

    // Drop the man
    document.getElementById("man").classList.add("fall");

});
