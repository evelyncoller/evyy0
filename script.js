const name = document.querySelector("#name");
const password = document.querySelector("#senha");
const form = document.querySelector("form");

form.addEventListener('submit', (e) => {
   if (name.value) {
    console.log("Não está vazio");
   }else{
    console.log("Está vazio");
   }
   
    e.preventDefault()
})