function bonjour_func(){
    console.log("Bonjour");
}

setTimeout(bonjour_func, 3000); // Dans 3000ms, le navigateur va appeler la fonction bonjour
setTimeout(function(){
    bonjour_func();
}, 3000); // Dans 3000ms, le navigateur va appeler la fonction bonjour