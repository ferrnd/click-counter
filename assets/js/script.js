let contador = 0;

function incrementar() {
    contador += 1;
    document.getElementById("contador").innerText = contador
}

function diminuir() {
    contador -= 1;
    document.getElementById("contador").innerText = contador
}