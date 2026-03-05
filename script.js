const characters = ["Garfield", "Odie", "Nermal", "Pooky", "Jon", "Arlene", "Liz", "Binky"];

const select = document.getElementById("characterSelect");
const image = document.getElementById("characterImage");

characters.forEach(function(name){

    let option = document.createElement("option");
    option.text = name;
    option.value = name;

    select.appendChild(option);

});

select.addEventListener("change", function(){

    let selected = select.value;

    image.src = "images/" + selected.toLowerCase() + ".jpg";

});