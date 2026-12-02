const inputSuprafata = document.getElementById("suprafata");
const inputPretul = document.getElementById("pretul");
const errSuprafata = document.getElementById("error-msg1");
const errPretul = document.getElementById("error-msg2");
const btnCalc = document.getElementById("btn-calc");
const rezultat = document.getElementById("rezultat");

btnCalc.addEventListener("click", function () {
    const suprafata = parseFloat(inputSuprafata.value);
    const pretul = parseFloat(inputPretul.value);

    if (isNaN(suprafata) || suprafata < 20 || suprafata > 300) {
        inputSuprafata.classList.add("error");
        errSuprafata.style.display = "block";
    } else {
        inputSuprafata.classList.remove("error");
        errSuprafata.style.display = "none";
    }

    if (isNaN(pretul) || pretul < 300 || pretul > 3000) {
        inputPretul.classList.add("error");
        errPretul.style.display = "block";
    } else {
        inputPretul.classList.remove("error");
        errPretul.style.display = "none";
    }
});