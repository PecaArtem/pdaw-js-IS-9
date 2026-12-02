const suprafata = parseFloat(inputSuprafata.value);
if (isNaN(suprafata) || suprafata <20 || suprafata > 300) {
    alert("Suprafata trebuie sa fie numar intre 20 si 300.");
    return;
}
const pretul = parseFloat(inputPretul.value);
if (isNaN(pretul) || pretul < 300 || pretul > 3000) {
    alert("Pretul pe m2 trebuie sa fie numar intre 300 si 3000.");
    return;
}



const total = suprafata * pretul;