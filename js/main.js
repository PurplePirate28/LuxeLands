document.addEventListener("DOMContentLoaded", function () {
    const popup = document.getElementById("popup");
    const closeBtn = document.querySelector(".close-btn");

    let popupShown = localStorage.getItem("popupShown");

    window.addEventListener("scroll", function () {
        if (popupShown) return; 

        let scrollTop = window.scrollY || document.documentElement.scrollTop;
        let windowHeight = window.innerHeight;
        let docHeight = document.documentElement.scrollHeight;

        if (scrollTop === 0 || scrollTop + windowHeight >= docHeight) {
            popup.style.display = "flex";
            localStorage.setItem("popupShown", "true"); 
            popupShown = true;
        }
    });
    closeBtn.addEventListener("click", function () {
        popup.style.display = "none";
    });
});

document.getElementById("closeBtn").addEventListener("click", function() {
    document.getElementById("popup").style.display = "none";
});

