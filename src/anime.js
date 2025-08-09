export async function initAnime(listId, searchId) {
    const list = document.getElementById(listId);
    const input = document.getElementById(searchId);

    const res = await fetch("https://api.jikan.moe/v4/anime");
    const json = await res.json();
    const all = json.data || [];

    const render = items => list.innerHTML = items.map(a => `
        <div>
        <p>${a.title}</p>
        <img src="${a.images?.jpg?.image_url}" width="100">
        </div>
    `).join("");
    render(all);

    input.addEventListener("input", e => {
        const q = e.target.value.toLowerCase();
        render(all.filter(a => a.title.toLowerCase().includes(q)));
    });
}

