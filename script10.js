 

function getValue() {
    // Sélectionner l'élément input et récupérer sa valeur
    var input = document.getElementById("in").value;

        //l'envoyer dans l'HTML
          document.getElementById("section4").innerHTML += ` 
 
                                <p>${input} <input type="checkbox" /></p>
                  `
 
}