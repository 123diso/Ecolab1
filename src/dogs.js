export async function initDogs(listId, searchId) {
    const list = document.getElementById(listId);
    const input = document.getElementById(searchId);

    const res = await fetch("https://dog.ceo/api/breeds/list/all");
    const json = await res.json();
    const all = Object.keys(json.message);

    const render = items => list.innerHTML = items.map(b => `<p>${b}</p>`).join("");
    render(all);

    input.addEventListener("input", e => {
        const q = e.target.value.toLowerCase();
        render(all.filter(b => b.includes(q)));
    });
}

