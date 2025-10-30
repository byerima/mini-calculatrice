// Crée un fichier script.js et relie-le dans ton HTML.

// Récupère tous les boutons

// Écoute les clics pour :

// afficher le texte du bouton dans le afficheur,

// si c’est =, évaluer l’expression,

// si c’est C, vider le champ.

let boutons=document.querySelectorAll("button");
let afficheur=document.getElementById("afficheur");
let expression="";
let boutonPlus=document.getElementById("plus");
let boutonMoins=document.getElementById("moins")
let boutonMultiplie=document.getElementById("multiplie")
let boutonDivise=document.getElementById("divise")

for(let i=0;i<boutons.length;i++){
    boutons[i].addEventListener("click",()=>{
        let valeur = boutons[i].innerText;
        let dernier = expression[expression.length-1];
        if(valeur==="CE"){
            expression=""
            afficheur.value = expression;
        }
        else if(valeur==="C"){
            expression=expression.slice(0,-1)
            afficheur.value = expression;
        }
        // else if(expression.slice(0,1)==="0"){
        // expression=expression.slice()
        // }
         else if(expression.includes("/0")){
            afficheur.value="Erreur!! Division par 0"
        }
        else if(valeur==="="){
          try {
                expression = eval(expression);
            } catch {
                expression = "Erreur";
            }
            afficheur.value = expression;
        }
        else {
            if (["+","-","*","/"].includes(dernier) && ["+","-","*","/"].includes(valeur)){
                return;
            }
            if(expression === "0" && !["+","-","*","/"].includes(valeur)){
                expression="";

            }
            expression+=valeur
            afficheur.value = expression;
        }
})
}

