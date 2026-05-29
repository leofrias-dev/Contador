let contador = 1;
while (contador <= 10) {
    console.log(contador);
    contador++;
}
contador = 10;
while (contador >= 0) {
    console.log(contador);
    contador--;
}
let numeroMaximo = prompt("Digite um número para a contagem regressiva:");

while (numeroMaximo >= 0) {
    console.log(numeroMaximo);
    numeroMaximo--;
}
numeroMaximo = prompt("Digite um número para a contagem progregressiva:");;
contador = 0;

while (contador <= numeroMaximo) {
    console.log(contador);
    contador++
}