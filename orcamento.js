
// 1

const nomeCliente = "Padaria Central";
let tipoProjeto = ["LANDING_PAGE", "INSTITUCIONAL", "E-COMMERCE"];
let horasDev = 40;
let valotHoraDev = 75
let taxaInfraServidor = 150;
let clienteParceiro = true;
let prazoUrgente = false
const codPromocional = "100";

function calcularCustoBruto(horas, valorHora, taxaServidor = 120) {
   const maoObra = (horas * valorHora) + taxaServidor;
    return maoObra;
}

let custoBruto = calcularCustoBruto(horasDev, valotHoraDev, taxaInfraServidor);
console.log(`Valor total de Custo Bruto: R$ ${custoBruto.toFixed(2)}.`);

// 2

function classificarPorteProjeto(horas) {
    if (horas <= 20) {
        return "PORTE PEQUENO"
    } else if (horas >21 && horas <= 50) {
        return "PORTE MÉDIO" 
    } else if (horas >50) {
        return "PORTE GRANDE"
    }
}

let porteProjeto = classificarPorteProjeto(horasDev);
console.log(porteProjeto);


// 3 

