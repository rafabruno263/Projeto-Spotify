// Open modal
document.getElementById("openModalBtn").addEventListener("click", function () {
  document.getElementById("addTrackModal").style.display = "flex";
});

// Close modal
document.getElementById("closeModalBtn").addEventListener("click", function () {
  document.getElementById("addTrackModal").style.display = "none";
});

// Close modal when clicking outside of modal content
window.addEventListener("click", function (event) {
  if (event.target === document.getElementById("addTrackModal")) {
    document.getElementById("addTrackModal").style.display = "none";
  }
});

async function carregarMusicas() {
    const url = "https://696ada263a2b2151f848e229.mockapi.io/musica"
    const resposta = await fetch(url)
    const dadosmusicas= await resposta.json()

        const tbody = document.querySelector("tbody")
    tbody.innerHTML = ""

    dadosmusicas.forEach(musica => {
        const estruturaHtmlmusica = `
        <tr>
            <td>${musica.id}</td>
            <td class="faixa">
                <img src="${musica.imagem}" alt=""/>
                <div>${musica.duracao}</div>
            </td>
            <td>${musica.streams}</td>
            <td>${musica.nome}</td>
            <td><a href="#" class="play-button">▶</a></td>
        </tr>
        `

        tbody.innerHTML += estruturaHtmlmusica
    });
}
carregarMusicas()

async function cadastrarMusica() {
    const nomeMusica = document.querySelector("#trackName").value;
    const duracaoMusica = document.querySelector("#trackDuration").value;
    const streamsMusica = document.querySelector("#trackStreams").value;
    const imagemMusica = document.querySelector("#trackImage").value;

    const musica = {
        nome: nomeMusica,
        duracao: duracaoMusica,
        streams: streamsMusica,
        imagem: imagemMusica
    };
    
    const url = "https://696ada263a2b2151f848e229.mockapi.io/musica";

    const resposta = await fetch(url,{
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(musica)
    });

}