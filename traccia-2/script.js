const nomi = ["pippo", "PLUTO", "Paperino"];

const primaLetteraUpper = nomi.map( name => name.charAt(0).toUpperCase()+ name.slice(1).toLowerCase());
console.log(primaLetteraUpper);
