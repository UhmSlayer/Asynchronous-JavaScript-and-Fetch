let currentPokemon = null;

function getPokemonInformation(){
    let userInput = document.getElementById("pokemon").value;
    fetch("https://pokeapi.co/api/v2/pokemon/" + userInput)
    .then(response => response.json())
    .then(myJSONDocument => processJson(myJSONDocument));
}

function processJson(json){
    let id = json.id;
    let name = json.name;
    let imageGrab = json.sprites.front_default;
    let sound = json.cries.latest;
    let moves = json.moves;

    let sendImage = document.getElementById("pokemonImage");
    let cry = document.getElementById("pokemonCry");

    sendImage.src = imageGrab;
    cry.src = sound;
    currentPokemon = json;


    for (let dropdownNumber = 1; dropdownNumber <= 4; dropdownNumber++) {
        let select = document.getElementById("move" + dropdownNumber);
        select.innerHTML = "";

        for (let i = 0; i < moves.length; i++) {
            let option = document.createElement("option");
            option.value = moves[i].move.name;
            option.textContent = moves[i].move.name;
            select.appendChild(option);
        }
    }
}

function addToTeam() {

    if (!currentPokemon) return;

    let teamArea = document.getElementById("teamArea");

    let teamMember = document.createElement("div");
    teamMember.style.border = "2px solid black";
    teamMember.style.width = "300px";
    teamMember.style.margin = "auto";

    let img = document.createElement("img");
    img.src = currentPokemon.sprites.front_default;
    img.style.width = "100px";
    img.style.verticalAlign = "middle";
    img.style.marginRight = "20px";

    let move1 = document.getElementById("move1").value;
    let move2 = document.getElementById("move2").value;
    let move3 = document.getElementById("move3").value;
    let move4 = document.getElementById("move4").value;

    let moveList = document.createElement("ul");
    moveList.style.display = "inline-block";
    moveList.style.textAlign = "left";

    let moves = [move1, move2, move3, move4];

    for (let i = 0; i < moves.length; i++) {
        let li = document.createElement("li");
        li.textContent = moves[i];
        moveList.appendChild(li);
    }

    teamMember.appendChild(img);
    teamMember.appendChild(moveList);
    teamArea.appendChild(teamMember);
}