const frutas = ["Laranja", "Banana", "Uva", "Maçã", "Pera", "Melancia", "Caju"];
const [firstFrutas, secondFrutas] = frutas;
if (firstFrutas === "Melancia"){
    console.log("Sua fruta preferida é Laranja");
} else if (secondFrutas === "Caju"){
    console.log("Sua fruta preferida é Caju");
} else {
    console.log(`${firstFrutas} é sua fruta predileta e ${secondFrutas} é sua segunda fruta preferida`);
}