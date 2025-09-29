<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <link rel="icon" type="image/x-icon" href="http://unsplash.it/10/10">
    <title>Fetch POST Example</title>
</head>

<body>
    <h1>Fetch POST Example</h1>


<script>
    main();

    async function main() {
        const response_obj = await fetch("http://localhost:8001");
        // JE RECUPERE LES DONNEES (la variable $users)
        const users_arr = await response_obj.json();
        console.log(users_arr); // Affiche le tableau dans la console

        users_arr.forEach(user_obj => {
            
            const div_elem = document.createElement("div");
            document.body.appendChild(div_elem);
            
            
            div_elem.classList.add("user")

            const pTag_elem = document.createElement("H2");

            pTag_elem.textContent = user_obj.name

            div_elem.appendChild(pTag_elem);

            
            const p2Tag_elem = document.createElement("p");

            p2Tag_elem.textContent = user_obj.age

             div_elem.appendChild(p2Tag_elem);



            // test_elem = user_obj.name;
            console.log(user_obj.name)
        })
    }
</script>

</html>