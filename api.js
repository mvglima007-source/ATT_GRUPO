const divJogos = document.getElementById('divJogos')
const key = "21477f7395394101ae6b546ad3887015";

//Tags comuns entre os jogos
const tags = [
    "Singleplayer",
    "Steam Achievements",
    "Multiplayer",
    "Full controller support",
    "Atmospheric",
    "Great Soundtrack",
    "RPG",
    "Co-op",
    "Open World",
    "cooperative",
    "Third Person",
    "Online Co-Op",
    "Fantasy",
    "Difficult",
    "Violent",
    "Action RPG",
    "PvP",
    "3D",
    "Dark Fantasy",
    "Online PvP",
    "Steam Trading Cards",
    "Epic",
    "Souls-like"
];


//Função para buscar a api
async function Buscarjogos(jogo) {

    const inputJogo = document.getElementById('jogos').value

    const dados = await fetch(`https://api.rawg.io/api/games?key=${key}&search=${inputJogo}`).then(res => res.json())
    const jogos = dados.results

    //Criando reset na div Jogos 
    divJogos.innerHTML = ""

    criandoDivs(jogos)

}


//Função para gerar os elementos, divs e etc.. após a busca
function criandoDivs(dados) {

    dados.map((elem, i) => {

        const divjogo = document.createElement('div')
        divjogo.setAttribute('class', 'divJogo')


        const img = document.createElement('img')
        img.setAttribute('src', elem.background_image)
        img.setAttribute('class', 'url')

        //Nome do jogo
        const name = document.createElement('h1')
        name.setAttribute('class', 'name')
        name.innerHTML = elem.name


        //Plataformas
        const platforms = document.createElement('div')
        platforms.setAttribute('class', 'platforms')

        elem.platforms.map((elem) => {

            const p = document.createElement('p')
            p.setAttribute('class', 'platform')
            p.textContent = elem.platform.name
            platforms.appendChild(p)

        })


        //Generos
        const genres = document.createElement('div')
        genres.setAttribute('class', 'genres')

        elem.genres.map((elem) => {
            const p = document.createElement('p')
            p.setAttribute('class', 'genres')
            p.textContent = elem.name
            genres.appendChild(p)

        })


        //Tags
        const divTags = document.createElement('div')
        divTags.setAttribute('class', 'tags')

        elem.tags.map((tag) => {

            tags.map((tagPadrao) => {
                if (tag.name == tagPadrao) {
                    const p = document.createElement('p')
                    p.setAttribute('class', 'tag')
                    p.textContent = tag.name
                    divTags.appendChild(p)

                }
            })


        })


        divjogo.appendChild(img)
        divjogo.appendChild(name)
        divjogo.appendChild(platforms)
        divjogo.appendChild(genres)
        divjogo.appendChild(divTags)

        divJogos.appendChild(divjogo)

    })
}
