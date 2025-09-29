const form_elem = document.querySelector(".user_form");

form_elem.onsubmit = onSubmit;

async function onSubmit(event){
    event.preventDefault();

  const formData = new FormData(form_elem);

    const data = await fetch("http://localhost:8001",{
        method : "POST",
        body : formData
    }).then(res=>res.json());

    console.log(data);
}