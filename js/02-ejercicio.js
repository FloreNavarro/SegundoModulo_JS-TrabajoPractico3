//Crear un script que solicite al usuario mediante un prompt el nombre de ciudades y 
// almacenarlas en un arreglo, cuando el usuario selecciona cancelar se debe mostrar el 
// arreglo generado, luego realizar las siguientes acciones:

//Mostrar la longitud del arreglo.
//Mostrar en el documento web los ítems de las posiciones primera, tercera y última.
//Añade en última posición la ciudad de París.
//Escribe por pantalla el elemento que ocupa la segunda posición.
//Sustituye el elemento que ocupa la segunda posición por la ciudad de 'Barcelona'.

const ciudades = [];

while(true){

let ciudad = prompt("ingrese el nombre de cinco ciudades: ");



if (ciudad === null ){
break;

}

if ( ciudad.trim() !== "" ){
    
ciudades.push(ciudad)
}

if (ciudades.length >= 5){
    break;
}

}


console.log("Ciudades ingresadas:", ciudades);

//Mostrar la longitud del arreglo.

document.writeln(`<p>El arreglo tiene <b>${ciudades.length}</b> elementos.</p>`);

//Mostrar en el documento web los ítems de las posiciones primera, tercera y última.


if(ciudades.length > 0){
document.writeln("<ul>");
document.writeln(`<li>Primera posición: ${ciudades[0]}</li>`);
document.writeln(`<li>Tercera posición: ${ciudades[2]}</li>`);
document.writeln(`<li>Ultima posición: ${ciudades[ciudades.length -1]}</li>`);
document.writeln("</ul>");
}

//Escribe por pantalla el elemento que ocupa la segunda posición.

document.writeln("Tercera posición: " + ciudades[1]);





//Añade en última posición la ciudad de París.

ciudades.push("Paris");


//Mostrar en el documento web los ítems de las posiciones primera, tercera y última.


if(ciudades.length > 0){
document.writeln("<ul>");
document.writeln(`<li>Primera posición: ${ciudades[0]}</li>`);
document.writeln(`<li>Tercera posición: ${ciudades[2]}</li>`);
document.writeln(`<li>Ultima posición: ${ciudades[ciudades.length -1]}</li>`);
document.writeln("</ul>");
}

//Sustituye el elemento que ocupa la segunda posición por la ciudad de 'Barcelona'.
ciudades[1] = 'Barcelona';
console.log("Ciudades ingresadas:", ciudades);

document.writeln("<ul>");
for (let i = 0; i <= ciudades.length; i++){

document.writeln(`<li>Posición ${i + 1}: ${ciudades[i]}</li>`);

}
document.writeln("</ul>");