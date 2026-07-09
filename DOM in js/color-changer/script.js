// const red=document.querySelector('.red button');
// const green=document.querySelector('.green button');
// const blue=document.querySelector('.blue button');

// const fn=(color)=>{
//     document.body.style.backgroundColor = `${color}`; 
// }
// red.addEventListener('click',()=>fn('red'));
// green.addEventListener('click',()=>fn('green'));
// blue.addEventListener('click',()=>fn('blue'));


const buttons = document.querySelectorAll('.colors button');

buttons.forEach(button => {
    button.addEventListener('click', () => {
        // e.g., converts "Red" text into "red"
        const color = button.textContent.toLowerCase(); 
        document.body.style.backgroundColor = color;
    });
});
