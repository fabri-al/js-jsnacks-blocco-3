const macchine = [
  { macchina: "ferrari", alimentazione: "diesel" },
  { macchina: "lambrorghini", alimentazione: "metano" },
  { macchina: "fiat", alimentazione: "diesel" },
  { macchina: "jaguar", alimentazione: "gpl" },
  { macchina: "ford", alimentazione: "benzina" },
  { macchina: "maserati", alimentazione: "elettrico" },
  { macchina: "honda", alimentazione: "gpl" },
  { macchina: "subaru", alimentazione: "elettrico" },
  { macchina: "seat", alimentazione: "gpl" },
  { macchina: "lancia", alimentazione: "benzina" },
];

const restoArray = [];

const arrayBenzina = macchine.filter(benzina => benzina.alimentazione === "benzina");
console.log(arrayBenzina);

const arrayDiesel = macchine.filter(diesel => diesel.alimentazione === "diesel");
console.log(arrayDiesel);
