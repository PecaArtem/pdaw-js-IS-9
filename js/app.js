const inputSuprafata = document.getElementById("suprafata");
const inputPretul = document.getElementById("pretul");
const errSuprafata = document.getElementById("error-msg1");
const errPretul = document.getElementById("error-msg2");
const btnCalc = document.getElementById("btn-calc");
const rezultat = document.getElementById("rezultat");
const btnReset = document.getElementById("btn-reset");


btnCalc.addEventListener("click", function () {
    const suprafata = parseFloat(inputSuprafata.value);
    const pretul = parseFloat(inputPretul.value);
    let isValid = true;


    if (isNaN(suprafata) || suprafata < 20 || suprafata > 300) {
        inputSuprafata.classList.add("error");
        errSuprafata.style.display = "block";
        isValid = false;
    } else {
        inputSuprafata.classList.remove("error");
        errSuprafata.style.display = "none";
    }

    if (isNaN(pretul) || pretul < 300 || pretul > 3000) {
        inputPretul.classList.add("error");
        errPretul.style.display = "block";
        isValid = false;
    } else {
        inputPretul.classList.remove("error");
        errPretul.style.display = "none";
    }
    let verdict = "";
    let total = 0;
    let bgColor = "";
    if (isValid) {
        total = suprafata * pretul;  
    if (total < 40000) {
        verdict = "Se poate plăti în rate";
        bgColor = "#2a9d8f";
    } else if (total >= 40000 && total < 80000) {
        verdict = "Recomandăm un credit ipotecar";
        bgColor = "#e9a03b";
    } else {
        verdict = "Apartament premium";
        bgColor = "#c0392b";
    }
    rezultat.textContent = `Apartamentul costă ${total} euro. · ${verdict}`;
    rezultat.style.backgroundColor = bgColor;
    rezultat.style.display = "block";
    } else {
        rezultat.style.display = "none";
    }
});

btnReset.addEventListener("click", function () {
    inputSuprafata.value = "";
    inputPretul.value = "";
    inputSuprafata.classList.remove("error");
    inputPretul.classList.remove("error");
    errSuprafata.style.display = "none";
    errPretul.style.display = "none";
    rezultat.style.display = "none";
});