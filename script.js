const yesBtn = document.getElementById("one");
const noBtn = document.getElementById("two");
const main = document.getElementById("main");
const yes = document.getElementById("yes");
const no = document.getElementById("no");

yesBtn.addEventListener("click", () => {
    main.style.display = "none";
    yes.classList.remove("hidden");
    yes.classList.add("flex");
    document.body.style.backgroundColor = "purple";
    document.body.style.color = "white";

})

noBtn.addEventListener("click", () => {
    main.style.display = "none";
    no.classList.remove("hidden");
    no.classList.add("flex");
    document.body.style.backgroundColor = "black";
    document.body.style.color = "white";
})