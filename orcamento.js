
// 1

const nomeCliente = "Padaria Central";
let tipoProjeto = ["LANDING_PAGE", "INSTITUCIONAL", "E-COMMERCE"];
let horasDev = 40;
let valotHoraDev = 75
let taxaInfraServidor = 150;
let clienteParceiro = true;
let prazoUrgente = true
const codPromocional = "100";

// 2

function calcularCustoBruto(horas, valorHora, taxaServidor = 120) {
   const maoObra = (horas * valorHora) + taxaServidor;
    return maoObra;
}

let valorBruto = calcularCustoBruto(horasDev, valotHoraDev, taxaInfraServidor);
console.log(`Valor total de Custo Bruto: R$ ${valorBruto.toFixed(2)}.`);

// 3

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
console.log(`Porte do Projeto: ${porteProjeto}.`);


// 4

const cupomOficial = 100;

function calcularDesconto(valorBruto, eParceiro, codigoCupom) {
    const validarCupom = (codigoCupom === cupomOficial);        
    if (eParceiro == true && validarCupom == true) {
        const valorFinal = valorBruto - (valorBruto * 0.15)
        return valorFinal;
    } else if(eParceiro == true) {
        const valorFinal = valorBruto - (valorBruto * 0.10)
        return valorFinal;
    } else {
        const valorFinal = valorBruto
        return valorFinal;
    }    
}

let valorComDesconto = calcularDesconto(valorBruto, clienteParceiro, codPromocional)
console.log(`Valor final com descontos aplicados: R$ ${valorComDesconto.toFixed(2)}.`);

// 5 

function calcularTaxaUrgencia(valorBruto, prazoUrgente) {    
    if (prazoUrgente === true) {
        const taxa = valorBruto * 0.20;
        return taxa;
    } else {
        const taxa = 0
        return taxa;
    }
}

const adicionalUrgencia = calcularTaxaUrgencia(valorBruto, prazoUrgente);
console.log(`O valor da taxa adicional é de : R$ ${adicionalUrgencia.toFixed(2)}`)

// 6 





