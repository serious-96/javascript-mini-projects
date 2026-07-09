const counter=document.querySelector('.counter h1');

const increment=document.getElementsByClassName("button-1")[0];
const decrement=document.getElementsByClassName("button-2")[0];
const reset=document.getElementsByClassName("button-3")[0];

let count=0;
increment.addEventListener('click',()=>{  
        count++;
        counter.textContent=count;  
})
decrement.addEventListener('click',()=>{  
        count--;
        counter.textContent=count;  
})
reset.addEventListener('click',()=>{  
        count=0;
        counter.textContent=count;  
})