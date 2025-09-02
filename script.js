function hitung(operator) {
    let a = Number(document.getElementById("angka1").value);
    let b = Number(document.getElementById("angka2").value);
    let hasil = 0;
    if (operator === "+") {
        hasil = a + b;
    } else if (operator === "-") {
        hasil = a - b;
    } else if (operator === "*") {
        hasil = a * b;
    } else if (operator === "/") {
        hasil = a / b;
    } else {
        hasil = "Operator tidak valid";
    }
    return document.getElementById("hasil").innerHTML = "Result: " + hasil;
}