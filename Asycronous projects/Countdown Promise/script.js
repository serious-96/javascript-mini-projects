const h1=document.getElementById('countdown');
const btn=document.getElementById('btn');

function delay(ms) {
    return new Promise((resolve) => {
        setTimeout(()=>{
                resolve();
        },ms)
    });
}
delay(3000).then(() => {
    
});
async function countdown(s) {
    while(s>0){
        h1.textContent=s
        console.log("1 second passed");
        s--;
        await delay(1000);
    }

    h1.textContent="Happy New Year! 🎉";
}
btn.addEventListener('click',()=>countdown(5));