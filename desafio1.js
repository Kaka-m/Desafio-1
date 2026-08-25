const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});
function perguntarPeso() {
rl.question ("Digite seu peso (kg):", (pesoStr)=> {
        const peso = Number(pesoStr);
        if (isNaN(peso) || peso <= 0) {
            console.log("Peso inválido.");
            return rl.close();
        }
        perguntarAltura(peso);
    });
}

function perguntarAltura(peso) {
    rl.question("Digite sua altura (cm): ", (alturaStr) => {
        const alturaCm = Number(alturaStr);
        if (isNaN(alturaCm) || alturaCm <= 0) {
            console.log("Altura inválida.");
            return rl.close();
        }
        const alturaM = alturaCm / 100;
        calcularIMC(peso, alturaM);
        rl.close();
    });
}

function calcularIMC(peso, alturaM) {
    const imc = peso / (alturaM * alturaM);
    let classificacao;
    if (imc < 18.5) classificacao = "abaixo do peso";
    else if(imc < 24.9) classificacao = "peso normal"
    else if(imc < 29.9) classificacao = "sobrepeso"
    else if(imc < 34.9) classificacao = "Obesidade nivel 1"
    else if(imc < 39.9) classificacao = "Obesidade nivel 2"
    else classificacao = "Obesidade nivel 3"

    console.log(`IMC: ${imc.toFixed(2)} - ${classificacao}`);
}

perguntarPeso()

