const card = (p) => `
  <article class="box">
    ${p.cover ? `<div class="cover"><span>${p.title}</span>
      <img src="assets/covers/${p.cover}" alt="Captura de ${p.title}" onerror="this.remove()"></div>` : ""}
    <h3>${p.title}</h3>
    ${p.status ? `<p class="status">${p.status}</p>` : ""}
    <p>${p.desc}</p>
    ${p.arch ? `<p class="muted"><strong>Arquitectura:</strong> ${p.arch}</p>` : ""}
    <ul class="tags">${p.tags.map(t => `<li>${t}</li>`).join("")}</ul>
    ${p.repo ? `<a href="${p.repo}">Ver código</a>` : ""}
  </article>`;

document.getElementById("destacados").innerHTML = FEATURED.map(card).join("");
document.getElementById("otros").innerHTML = OTHERS.map(card).join("");
document.getElementById("demos").innerHTML = DEMOS
  .map(([name, file]) => `<li><a href="demos/${file}.html">${name}</a></li>`).join("");
