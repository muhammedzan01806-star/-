function showMessage() {
    alert("🎉 Қош келдіңіз! Бұл сайтты мен өзім жасап үйреніп жүрмін. Болашақта одан да керемет жобалар жасаймын! 🚀");
}

window.onload = function () {
    document.body.style.opacity = "0";

    setTimeout(() => {
        document.body.style.transition = "opacity 1.2s";
        document.body.style.opacity = "1";
    }, 100);
};const stars = document.getElementById("stars");

for(let i = 0; i < 120; i++){
    const star = document.createElement("div");
    star.classList.add("star");

    star.style.left = Math.random() * 100 + "%";
    star.style.top = Math.random() * 100 + "%";
    star.style.animationDelay = Math.random() * 3 + "s";
    star.style.animationDuration = (10 + Math.random() * 15) + "s";

    stars.appendChild(star);
}const counters = document.querySelectorAll(".counter");

counters.forEach(counter => {
    const target = +counter.dataset.target;
    let count = 0;

    const update = () => {
        const speed = Math.ceil(target / 80);

        if (count < target) {
            count += speed;
            if (count > target) count = target;
            counter.innerText = count + "+";
            requestAnimationFrame(update);
        } else {
            counter.innerText = target + "+";
        }
    };

    update();
});