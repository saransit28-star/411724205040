
const first = 1;
const second = 2;
const str = "STR"
const movies = ["mersal","theri","pokiri"];
movies[3] = "bhairava"

const arr = [1,"bigil",true,2.5]

console.log(movies[3])h
console.log(str)
console.log(first)

for(let i=0;i<arr.length;i++){
    console.log(arr[i]);
}
const fourth = document.getElementById("ptag")
fourth.innerHTML = "verran na yaruku endha oorkae avan sonnane"

function  newFunction(){
    console.log("ravan maven daawww")
}

const input = document.getElementById("eventListener");
const output = document.getElementById("pid");

input.addEventListener("input",()=>{
    output.textContent = input.value
})  
const newvar = document.createElement("p")
newvar.textContent = "Pudhu padam";
document.body.appendChild(newvar)
newvar.remove()

