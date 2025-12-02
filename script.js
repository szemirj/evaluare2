document.addEventListener("DOMContentLoaded", () => {

    const monitorizare = document.getElementById("monitorizare");
    const imaginiStatice = document.getElementById("imagini-statice");
    const slideshow = document.getElementById("slideshow");
    const slide = document.getElementById("slide");

    const imagini = [
        "images/poza1.png",
        "images/poza2.png",
        "images/poza3.png"
    ];

    let index = 0;
    let ruleaza = false;

    monitorizare.addEventListener("dblclick", () => {

        if (ruleaza) return;      // evită activarea dublă
        ruleaza = true;

        // Ascunde imaginile statice COMPLET
        imaginiStatice.style.display = "none";

        // Arată slide-show-ul
        slideshow.style.display = "block";

        // Pornește slideshow-ul
        setInterval(() => {
            index = (index + 1) % imagini.length;
            slide.src = imagini[index];
        }, 3000);
    });

});
