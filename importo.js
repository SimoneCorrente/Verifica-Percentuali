//file importo.js

let op = require("./calcoli.js")

let importo = args[0];
let operazione = args[1];
let perc = args[2];
let totale;

if  (operazione === "sconto"){
	totale = op.calcolaS(importo, perc);
}


