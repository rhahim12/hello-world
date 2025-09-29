// console.log("Hello, je suis un script !");
// 
// const h1_elem = document.querySelector("h1");    // HTMLElement
// const photoProfil_elem = document.querySelector("#photo_profil"); // HTMLElement
// const produits_arr = document.querySelectorAll(".produit"); // Array of HTMLElement
// 
// photoProfil_elem.style.display = "none";
// produits_arr.border = "blue"
// photoProfil_elem.style.border = "solid 300px blue";
// produits_arr.style.background = "red";
// 
// produits_arr.forEach(function(produit_elem){
    // produit_elem.style.backgroundColor ="red";
// 
// });

// const oiseau_elem =  document.querySelector("div");
// const shoesName_elem = oiseau_elem.querySelector('h1'); 
// console.log(shoesName_elem);


// const para_elem =  document.querySelector("#paragraphe");
// console.log(para_elem.innerText);        // => "texte pas très long"


// para_elem.innerText = "Bonjour la famille";

// const nouvelleBalise_elem = document.createElement("p");
// nouvelleBalise_elem.innerText = "Hello  "
// document.body.appendChild(nouvelleBalise_elem);

// const conteneur_elem = document.querySelector(".container");
// conteneur_elem.appendChild(nouvelleBalise_elem);





// const imgTag_elem = document.querySelector("img");
// 
// let lienDeImage_str = imgTag_elem.getAttribute("src");     
// console.log(lienDeImage_str);       // => "pigeon.png"

// Modification d'attributs HTML
// imgTag_elem.setAttribute("src", "aigle.png");
// imgTag_elem.setAttribute("alt", "Photo d'un aigle");

// lienDeImage_str = imgTag_elem.getAttribute("src");     
// console.log(lienDeImage_str);      // => "aigle.png"

// On retire la classe font-14
// paraTag_elem = document.querySelector(".container");
// paraTag_elem = paraTag_elem.querySelector("p");
// console.log (paraTag_elem);
// paraTag_elem.classList.add("font-6");
// 
// On inverse la présence de la classe text-content
// paraTag_elem.classList.toggle("text-content");               
// console.log(paraTag_elem.getAttribute("class"));     // => "font-6"
// 
// On inverse la présence de la classe text-content
// paraTag_elem.classList.toggle("text-content");               
// console.log(paraTag_elem.getAttribute("class"));     // => "font-6 text-content"


// const h1_elem = document.querySelector("h1");
// console.log(h1_elem.style);
// h1_elem.style.fontSize = "100px";



// const btnHello_elem = document.querySelector(".btn_hello");
// btnHello_elem.addEventListener("click",sayHello_func);
// function sayHello_func(){
    // console.log("Hello everyone !");
// }


// document.addEventListener("keydown",function(event_obj){
    // console.log(event_obj.target); // La balise cible ici document
    // console.log(event_obj.key); // Affiche la touche tapée par l'utilisateur.
// })


// const formUser_elem = document.querySelector(".form_user");
// formUser_elem.addEventListener("submit",function(event_obj){
    // event_obj.preventDefault(); // Empeche le comportement par défaut du formulaire (rechargement de la page)
    // const formData_obj = new FormData(formUser_elem); // Récupère les données du formulaire équivalent de $_POST en PHP.
    
    // J'utilise la foncion FormData.get pour récupérer la valeur d'un champ
    // const username_str = formData_obj.get("username");
    // const password_str = formData_obj.get("password");
    // console.log(username_str,password_str);
// });


// const searchInput_elem = document.querySelector(".search_input");
// searchInput_elem.addEventListener("input",function(event_obj){
    // console.log(event_obj.target.value); // Affiche la valeur du champ à chaque caractère tapé.
// });

// Je récupère le template
// const template = document.querySelector("template");

// Je le clone
// const cloneItem1 = template.content.cloneNode(true);
// const cloneItem2 = template.content.cloneNode(true);

// Je prépare mes balises à ma convenance
// cloneItem1.querySelector("p").textContent = "clone1";
// cloneItem2.querySelector("p").textContent = "clone2";

// Je les affiches à l'écran
// document.body.appendChild(cloneItem1);
// document.body.appendChild(cloneItem2);

// console.log(cloneItem2)


console.log("Hello je suis un script !");

fetch("http://localhost:8080/fruits-json").then(res_obj => res_obj.json())
.then(fruits_arr => {
    // console.log(fruits_arr);
});




