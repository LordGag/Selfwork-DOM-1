// Generazione colore casuale
function randomColor(){
let R = Math.floor(Math.random() * 256);
let G = Math.floor(Math.random() * 256);
let B = Math.floor(Math.random() * 256);
return `rgb(${R}, ${G}, ${B})`;
}

let paragrafi = document.querySelectorAll('#pID');
let buttonColor = document.querySelector('.button_color');

buttonColor.addEventListener('click', () =>{
    paragrafi.forEach((p) =>{
        p.style.color = randomColor();
})

})

let buttonGrass = document.querySelector('.button_grass');

buttonGrass.addEventListener('click', () => {
    paragrafi.forEach((p) =>{
        p.classList.toggle('grassetto');
})
});
let buttonMagic = document.querySelector('.button_toggle');
buttonMagic.addEventListener('click', () => {
    paragrafi.forEach((p) =>{
        p.classList.toggle('sparire');
})
});
