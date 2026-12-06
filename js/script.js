const storageKey = "favoriteCreature";

let input = "";
let saved = "";

const creatureInput = document.getElementById("creatureInput");
const saveButton = document.getElementById("saveButton");
const loadButton = document.getElementById("loadButton");
const clearButton = document.getElementById("clearButton");
const message = document.getElementById("message");

//The save button will store what ever the user types in the browser so when a page refreshes the text is saved
function saveCreature(){
    input = creatureInput.ariaValueMax.trim();

    if(input === ""){
        message.textContent = "Please enter a creature before saving.";

    }else{
        localStorage.setItem(storageKey, input);
        message.textContent = input + " was saved.";
    }
}

//How the restore logic works is it will read what ever is saved and puts it in the input.
//and will return true if there was something saved, and flase if there was nothing
function restoreCreature(){
    saved = localStorage.getItem(storageKey);

    //getItem will return null if nothing is stored, so it is checked first.
    //This will make it so that the input won't show an incorrect value.
    if(saved === null){
        return false;
    }

    creatureInput.value = saved;
    return true;
}

//The load button will restore the text and tell the user what happened
function loadCreature(){
    if(restoreCreature()){
        message.textContent = saved + " was loaded.";

    }else{
        message.textContent = "No saved creature found.";
    }
}

//The clear button will removes the stored value and will confirm it
function clearCreature(){
    localStorage.removeItem(storageKey);
    creatureInput.value = "";
    message.textContent = "Saved creature was cleared.";
}

//localStorage will only store texts
function jsonExperiment(){
    const creature = {name: "Dragon", power: 90};

    localStorage.setItem("creatureDirect", creature);

    localStorage.setItem("creatureJSON", JSON.stringify(creature));

    const restored = JSON.parse(localStorage.getItem("creatureJSON"));

    message.textContent = "Direct: " + localStorage.getItem("creatureDirect") + " | Restored: " + restored.name + " (power " + restored.power + ")";
}

saveButton.addEventListener("click", saveCreature);
loadButton.addEventListener("click", loadCreature);
clearButton.addEventListener("click", clearCreature);

if(restoreCreature()){
    message.textContent = "Welcome back! " + saved + " was restored.";
}