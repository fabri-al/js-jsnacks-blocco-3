const persone = [

{nome: "gino", cognome: "violi", età: 20},
{nome: "pino", cognome: "albereschi", età: 55},
{nome: "tino", cognome: "tini", età: 15},
{nome: "lino", cognome: "fibreschi", età: 32},
{nome: "nino", cognome: "noni", età: 17},
{nome: "dino", cognome: "dinosaureschi", età: 110},

]

const arrayGuidatori = persone.map( guidatori => guidatori.età  >= 18
   
    ? `${guidatori.nome}` + " " + `${guidatori.cognome} puoi guidare perchè sei maggiorenne` 
    : `${guidatori.nome}` + " " +`${guidatori.cognome} non puoi guidare ancora`
       
)

console.log(arrayGuidatori);