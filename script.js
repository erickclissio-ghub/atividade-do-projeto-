async function buscarFilme() {
  const input = document.getElementById("searchInput").value;
  const resultado = document.getElementById("resultado");

  if (!input) {
    resultado.innerHTML = "<p>⚠️ Digite algo para buscar</p>";
    return;
  }

  const apiKey = "thewdb";
  const url = `https://www.omdbapi.com/?apikey=${apiKey}&s=${input}`;

  resultado.innerHTML = "<p>🔎 Buscando...</p>";

  try {
    const response = await fetch(url);
    const data = await response.json();

    if (data.Response === "False") {
      resultado.innerHTML = "<p>❌ Nenhum resultado encontrado</p>";
      return;
    }
    resultado.innerHTML = "<div class='grid'></div>";
    const grid = document.querySelector(".grid");

    data.Search.forEach(filme => {
      const card = document.createElement("div");
      card.classList.add("card");

      card.innerHTML = `
        <img src="${filme.Poster !== "N/A" ? filme.Poster : ""}">
        <h3>${filme.Title}</h3>
        <p>${filme.Year}</p>
      `;
      card.addEventListener("click", () => verDetalhes(filme.imdbID));

      grid.appendChild(card);
    });

  } catch (error) {
    resultado.innerHTML = "<p>❌ Erro ao buscar dados</p>";
  }
}
async function verDetalhes(id) {
  const resultado = document.getElementById("resultado");
  const apiKey = "thewdb";

  const url = `https://www.omdbapi.com/?apikey=${apiKey}&i=${id}&plot=full`;

  resultado.innerHTML = "<p>🔎 Carregando detalhes...</p>";

  try {
    const response = await fetch(url);
    const data = await response.json();

    resultado.innerHTML = `
      <div class="card">
        <img src="${data.Poster !== "N/A" ? data.Poster : ""}">
        <h2>${data.Title}</h2>
        <p><strong>Ano:</strong> ${data.Year}</p>
        <p><strong>Gênero:</strong> ${data.Genre}</p>
        <p><strong>Resumo:</strong> ${data.Plot}</p>
        <button onclick="location.reload()">⬅ Voltar</button>
      </div>
    `;

  } catch (error) {
    resultado.innerHTML = "<p>❌ Erro ao carregar detalhes</p>";
  }
}