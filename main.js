const pokeList = document.getElementById("list")
const searchInput = document.querySelector("#search")
const pokeSelect= document.querySelector("#select")
const pokelest = document.querySelector("#ota")
const searchBtn = document.querySelector("#button")
// console.log(searchInput, pokeSelect, pokelest);





function domgachiqarish(poke){
    pokeList.innerHTML = "";
    poke.forEach(obyektlar =>{
        const pokeCard = document.createElement("li");

        pokeCard.className = `w-[300px] bg-yellow-400 p-5 rounded-lg flex flex-col items-center gap-5`

        pokeCard.innerHTML = 
        `
        <img src="${obyektlar.img}"/>
        <h2>Nomi: ${obyektlar.name}</h2>
        <p>Height: ${obyektlar.height}</p>
        <p>Weight: ${obyektlar.weight}</p>
        <p>Candy count: ${obyektlar.candy_count}</p>
        
        
        `
        pokeList.append(pokeCard)
    });
}
domgachiqarish(pokemons)

// function kuydirganKalla(){
//     alert("Yusuf")
// }
// kuydirganKalla()
// function matematika(a,b){
//     console.log(a + b)
    
// }
// matematika(2,5)
searchBtn.addEventListener("click" , (e)=> {
    e.preventDefault();
    const inputQiymati = searchInput.value.toLowerCase();
    const filterlanganlar = pokemons.filter(item => {
        return item.name.toLowerCase().includes(inputQiymati);
    })
domgachiqarish(filterlanganlar)
})