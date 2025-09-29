let age_number_int = 25;

if(age_number_int >= 65){
    console.log("tarif senior: "+age_number_int);
} else {
    console.log("tarif normal");
}
if (age_number_int < 26){
    console.log("tarif-26ans");
}else {
    console.log("tarif normal");
}
let nom_str = "rhahim";

if (nom_str == "rhahim"){
    console.log("Bonjour le boss rhahim");

} else {
    console.log ("Vous n'etes pas le boss");
}
// let age_number_1 =  parseInt(prompt("Quel est votre anneé ?"));
// let age_number_2 =  parseInt(prompt("Quel est votre anneé ?"));
// 
// console.log("vous avez"+ (age_number_1+age_number_2));

// const fruits_arr = ["Pomme","Banane","Orange"];
// console.log(fruits_arr[0]); // Pomme
// console.log(fruits_arr[1]); // Banane
// console.log(fruits_arr[2]); // Orange
// console.log(fruits_arr.length); // 3

// const fruits_arr = ["Pomme","Banane","Orange"];
// console.log(fruits_arr); // Affiche tout le tableau dans la console
// console.table(fruits_arr); // Affiche le tableau sous forme de tableau dans la console

// const nombres_arr = [1,2,3,4,5];
// console.log (nombres_arr);

// const fruits_arr = ["Pomme","Banane","Orange"];
// fruits_arr.push("kiwi");
// console.log(fruits_arr);

const prenoms_arr = ["rhahim","stela","jeff","elsa"];
console.log(prenoms_arr.length);

// let prenoms_str = prompt("Quel est votre prénom ?");
// const saluer_func = function(){
    // console.log ("Bonjour" + prenoms_str);
// }
// setInterval(saluer_func);

// let nombre_1_int = parseInt(prompt("numéro 1 ?"));
// let nombe_2_int = parseInt(prompt("numéro 2 ?"));
// const addition_func = function(){
    // console.log (nombre_1_int + nombe_2_int);
// }
// setInterval(addition_func);

// setInterval(()=> console.log("ce message s'afficheeeeeeeeee toutes les 2 secondes"), 2000);

// const date = new Date() 
// console.log (date);
// 
// 
// setInterval(date), 1000 ;
// 
const personne_obj = {
    nom: "Dupont",
    age: 30,
    ville: "Paris"
};

// const prenom_arr = ["rhahim","steph","eclide"];
// prenom_arr.forEach(function(prenom_str) {
    // 
// 
    // console.log(prenom_str);
// } );


// const fruits_arr = ["Pomme","Banane","Orange"];
// for(const fruit_str of fruits_arr){
//     console.log(fruit_str); // fruit_str = fruits_arr[i_number]
// }


// const notes_arr = [8, 12, 15, 7, 18, 9];
// const notesSuperieuresA10_arr = notes_arr.filter(function(note_number) {
    // return note_number > 10;
// });
// console.log(notesSuperieuresA10_arr); // [12, 15, 18]


// const fruits_arr = ["pomme", "banane", "orange"];
// const fruitsMajuscules_arr = fruits_arr.map(fruit_str => fruit_str.toUpperCase());
// console.log(fruitsMajuscules_arr); // ["POMME", "BANANE", "ORANGE"]

// const notes_arr = [8, 12, 15, 7, 18, 9];
// const somme_number = notes_arr.reduce((previousReturn_number, note_number) => previousReturn_number + note_number, 0);
// const moyenne_number = somme_number / notes_arr.length;
// console.log(somme_number); // 11.5
// 
// const nombres_arr = [1,2,3,4,5,6,7,8,9,10];
// const  nombresPaires_arr = nombres_arr.filter(function(note_number){
    // return note_number % 2==0;
// });
// console.log(nombresPaires_arr);

// const nombres_arr = [1,2,3,4,5,6,7,8,9]
// const nombres_carré_arr = nombres_arr.map(nombres_str => nombres_str.pow) ;
// console.log(nombres_carré_arr);       

// const livre_obj = {
//     titre :'Potter',
//     auteur : 'will smith',
//     annee_de_publication: 2012,

// }


// let age_number_1 =  parseInt(prompt("Quel est votre anneé ?"));
// if (age_number_1 % 2==0){
    // console.log("Vous étes pair")
// }else {
    // console.log("Vous ete impaire")
// }

// const mot_str = prompt("Quel est ton mot");
// console.log(mot_str[2]); // n
// console.log(mot_str[1]); // o
// console.log(mot_str[0]); // B


let phrase = prompt("Entrez une phrase :");

// Initialisation du compteur de voyelles
let compteurVoyelles = 0;

// Définition des voyelles (en minuscules et majuscules)
let voyelles = "aeiouyAEIOUY";

// Parcourt chaque caractère de la phrase
for (let i = 0; i < phrase.length; i++) {
    if (voyelles.includes(phrase[i])) {
        compteurVoyelles++;
    }
}

// Affiche le résultat dans la console
console.log("Nombre de voyelles :", compteurVoyelles);





