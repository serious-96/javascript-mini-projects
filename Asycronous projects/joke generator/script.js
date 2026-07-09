const btn = document.getElementById("btn");
const joke = document.getElementById("joke");
const URL = "https://official-joke-api.appspot.com/random_joke";

const getJoke = async () => {
  try {
    const response = await fetch(URL);
    const data = await response.json();
    console.log(data);
    joke.innerText = `punchline: ${data.punchline} `;
    const setup = document.createElement("p");
    setup.textContent = `setup: ${data.setup}`;
    
    setTimeout(() => {
    joke.innerHTML += `<p><strong>Setup:</strong> ${data.setup}</p>`;
        btn.disabled=false;
}, 5000);

  } catch {
    joke.innerText = "Something went wrong";
  }
  finally{
    btn.disabled=false;
  }
};

btn.addEventListener("click", () => {
  getJoke();
  btn.disabled=true;
});
