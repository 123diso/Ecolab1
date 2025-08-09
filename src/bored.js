export async function initBored(listId, searchId, cantidad = 30) {
    const list  = document.getElementById(listId);
    const input = document.getElementById(searchId);

    const urls = Array.from({ length: cantidad }, () => "https://bored.api.lewagon.com/api/activity/");
    const resps = await Promise.all(urls.map(u => fetch(u).then(r => r.json())));

    const seen = new Set();
    const all  = resps.filter(a => !seen.has(a.key) && seen.add(a.key));

    const render = items => list.innerHTML = items
        .map(a => `<p>${a.activity} <small>(${a.type} · ${a.participants})</small></p>`)
        .join("");

    input.addEventListener("input", e => {
        const q = e.target.value.toLowerCase();
        render(all.filter(a => a.activity.toLowerCase().includes(q) || a.type.toLowerCase().includes(q)));
    });

    render(all);
}
