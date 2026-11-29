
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

console.log(custoBruto)

// 2