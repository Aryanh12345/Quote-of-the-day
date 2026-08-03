const api_url = "https://dummyjson.com/quotes/random";
let quote = document.querySelector("#quote");
let author = document.querySelector("#author");
const refresh = document.querySelector("#refresh");
const copy = document.querySelector("#copy");

async function getquote(url) {
    const responce = await fetch(url);
    var data = await responce.json();
    console.log(data);
    quote.innerHTML = `${data.quote}`;
    author.innerHTML = `${data.author}`;
}
getquote(api_url);

refresh.addEventListener("click", () => {
    getquote(api_url);
});

copy.addEventListener("click", async () => {
    try {
        await navigator.clipboard.writeText(
            `${quote.innerText}\n- ${author.innerText}`
        );
        alert("Copied!");
    } catch (err) {
        console.log(err);
    }
});

