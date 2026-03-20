function showLove() {
    let love = Math.floor(Math.random() * 50) + 50; // 50-100%
    document.getElementById("result").innerHTML =
        "I love you " + love + "% ❤️";
}