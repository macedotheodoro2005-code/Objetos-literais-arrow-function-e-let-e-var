const nomeEvento = "Show de Talentos da Escola";
const precoIngresso = 40.0;

const criarComprador = (nome, idade, meiaEntrada) => ({
  nome,
  idade,
  meiaEntrada
});

const compradores = [
  criarComprador("Ana Clara", 16, true),
  criarComprador("Bruno Silva", 22, false),
  criarComprador("Carla Mendes", 14, true),
  criarComprador("Diego Costa", 35, false)
];

const calcularValorPago = (comprador) =>
  comprador.meiaEntrada ? precoIngresso / 2 : precoIngresso;

const filtrarMeiaEntrada = (lista) =>
  lista.filter((comprador) => comprador.meiaEntrada);

let ingressosVendidos = 0;

console.log(`=== ${nomeEvento.toUpperCase()} ===\n`);

for (const comprador of compradores) {
  const valorPago = calcularValorPago(comprador);
  ingressosVendidos++;

  console.log(`-----------------------------------------
Evento: ${nomeEvento}
Comprador: ${comprador.nome} (${comprador.idade} anos)
Tipo: ${comprador.meiaEntrada ? "Meia-entrada" : "Inteira"}
Valor pago: R$ ${valorPago.toFixed(2)}
-----------------------------------------`);
}

const compradoresMeia = filtrarMeiaEntrada(compradores);

console.log(`\nTotal de ingressos vendidos: ${ingressosVendidos}`);
console.log(
  `Compradores com meia-entrada (${compradoresMeia.length}): ${compradoresMeia
    .map((c) => c.nome)
    .join(", ")}`
);