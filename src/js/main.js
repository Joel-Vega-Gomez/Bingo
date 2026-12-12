/*

    Plantejament 1ra Part:

        1. Generar Array de 27 posicions a partir de les primeres 27 posicions del "resultatBoles" (cartro):

        2. Ordenar el "cartro" ascendenetment:

        3. Ordenar les columnes per ascendent i descendent una si una no.

        4. Generar un array amb 12 posicions rand, entre 0 y 26, son les negres (teneint en compte les restriccións de generació):

        Extra: Falta generar la prima (numero especial).
*/

// Creacio del cartro.
let cartro = [
    c0 = [],
    c10 = [],
    c20 = [],
    c30 = [],
    c40 = [],
    c50 = [],
    c60 = [],
    c70 = [],
    c80 = []
];


// Funcio per crear randoms de una desena definida.
function gr(grupoDecena) {
    return grupoDecena + Math.floor(Math.random()*10);
}


// Generar el cartro (en columnes) i sortejarlo.
for (let i = 0; i < cartro.length; i++) {

    // Generar l'array de 3 posicions no repetides
    while (cartro[i].length < 3) {
        let esigual = false;
        let random = gr(i*10);
        // // Decomentar per generar sense 0.
        // if (random==0) random++; 
        for (let j = 0; j < cartro[i].length; j++) {
            if (random == cartro[i][j]) {
                esigual = true;
            }
        }
        if (esigual == false) {
            cartro[i].push(random);
        }
    }

    // Sortejar en funcio de la columna
    if (i % 2 == 0) {
        cartro[i].sort((a, b) => a - b);
    } else {
        cartro[i].sort((a, b) => b - a);        
    }
    // // Descomentar per sortejar ascendentment totes les columnes.
    // cartro[i].sort((a, b) => a - b);

}


// Crear un cartro en files (copia del original).
let cartroFiles = [
    f1 = [],
    f2 = [],
    f3 = []
];


// Copiar el cartro en files
for (let i = 0; i < cartroFiles.length; i++) {
    for (let j = 0; j < cartro.length; j++) {
        cartroFiles[i].push(cartro[j][i]);
        
    }
    
}


// Funcio per a crear un array de 4 posicions negres.
function array4Negres() {
    let arr4n = [];

    while (arr4n.length < 4) {
        let esigual = false;
        let random = Math.floor(Math.random()*9);
        for (let j = 0; j < arr4n.length; j++) {
            if (random == arr4n[j]) {
                esigual = true;
            }
        }
        if (esigual == false) {
            arr4n.push(random);
        }
    }
    return arr4n;
}

// Declaracio de boleans per a les comprovacions
let hay4Seguidas2veces;
let hay3iguales;

// Declaracio de la copia del cartro en files.
let cartroFiles2;

// Bucle per generar les posicions negres (complint totes les restriccions).
while (hay3iguales != false || hay4Seguidas2veces != false) {
    // Crear la copia del cartro en files.
    cartroFiles2 = structuredClone(cartroFiles);


    // Generació de negres.
    for (let i = 0; i < cartroFiles2.length; i++) {
        let posicionsNegres = array4Negres();
        for (let j = 0; j < cartroFiles2[i].length; j++) {
            for (let k = 0; k < posicionsNegres.length; k++) {
                
                if(j == posicionsNegres[k]) {
                    cartroFiles2[i][j] = "N";
                }
                
            }
        }
        
    }

    
    // Comprovacions de files.
    let arrayPrimerasPosiciones = [];
    let negrasSeguidas;
    let hay4seguidas = 0;
    hay4Seguidas2veces = false;


    for (let i = 0; i < cartroFiles2.length; i++) {
        negrasSeguidas = 0;
        for (let j = 0; j < cartroFiles2[i].length; j++) {
            
            if (cartroFiles2[i][j] == "N") {
                negrasSeguidas++;
                if (negrasSeguidas == 1) {
                    arrayPrimerasPosiciones.push(j);
                }
            }
            if (negrasSeguidas > 3) {
                hay4seguidas++;
            }
        }
    }


    if (hay4seguidas > 1) {
        for (let i = 1; i < arrayPrimerasPosiciones.length; i++) {
            if (arrayPrimerasPosiciones[0] == arrayPrimerasPosiciones[i]) {
                hay4Seguidas2veces = true;
            }
        }
    }

    
    // Comprovaciones columna.
    let blancasSeguidas;
    let columna;
    hay3iguales = false;

    for (let i = 0; i < 9; i++) {

        blancasSeguidas = 0;
        columna = [];

        for (let j = 0; j < cartroFiles2.length; j++) {
            columna.push(cartroFiles2[j][i]);
        }

        for (let k = 0; k < columna.length; k++) {
            if (columna[k] != "N") {
                blancasSeguidas++;
            }
        }

        if (blancasSeguidas > 2 || blancasSeguidas < 1) {
            hay3iguales = true;
        }
    } 
}


// Generació del cartro al HTML.
let container = document.getElementById("cartro");

for (let i = 0; i < cartroFiles.length; i++) {
    for (let j = 0; j < cartroFiles2[i].length; j++) {
        let cela = document.createElement("div");
        cela.classList.add("cela");
        if (cartroFiles2[i][j] == "N") {
            cela.style.backgroundColor = "black";
        } else {
            cela.textContent = cartroFiles2[i][j];
        }
        container.appendChild(cela);
    }
}


