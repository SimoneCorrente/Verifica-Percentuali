//file importo.js

let op = require("./calcoli.js")

let args = process.args.slice(2);

let importo = args[0];
let operazione = args[1];
let perc = args[2];

let totale;

if  (operazione === "sconto"){
	totale = op.calcolaS(importo, perc);
	console.log("Lo sconto sarà di" + totale);
	
} else if (operazione === "iva"){
	totale = op.calcolaI(importo, perc);
	console.log("L'Iva sarà di" + totale);
}

