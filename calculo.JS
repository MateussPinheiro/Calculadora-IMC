function calcularImc() {

    //entrada

    let peso = Number(document.getElementById("peso").value);
    let altura = Number(document.getElementById("metros").value);

    //processamento

    let imc = peso / (altura * altura);
    let valorFinal = imc

    //saída

   document.getElementById("imcPessoal").textContent = " Seu IMC é " + valorFinal.toFixed(2);

   if (imc < 18.5) {
    document.getElementById("categoriaIMC").textContent = " (abaixo do peso) ";
   } else if (imc >= 18.5 && imc < 25) {
    document.getElementById("categoriaIMC").textContent = " (Peso normal) ";
   } else {
    document.getElementById("categoriaIMC").textContent = " (Sobrepeso) ";
   }
   
}











