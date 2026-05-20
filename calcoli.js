//calcolo sconto e iva
function calcolaS(prezzo, sconto){
	return prezzo - prezzo * sconto / 100;
}

function calcolaI(prezzo, sconto){
	return prezzo + prezzo * sconto / 100;
}

module.exports = {
	calcolaS: calcolaS,
	 calcolaI: calcolaI
};
