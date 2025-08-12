"use strict"

import jsonFuncionarios from "./funcionarios.json" with {type: "json"}

function carregarFuncionarios() {
    jsonFuncionarios.forEach(criarFuncionario)
}

function criarFuncionario(infoFuncionario) {
    const funcionarios = document.getElementById('funcionarios')

    const card = document.createElement('div')
    const fotoPerfil = document.createElement('img')
    const info = document.createElement('div')
    const nomeFuncionario = document.createElement('span')
    const cargoFuncionario = document.createElement('p')

    fotoPerfil.src = infoFuncionario.imagem
    nomeFuncionario.textContent = infoFuncionario.nome
    cargoFuncionario.textContent = infoFuncionario.cargo

    console.log(infoFuncionario.nome)

    card.classList.add('perfil')
    fotoPerfil.classList.add('foto')
    info.classList.add('info')
    nomeFuncionario.classList.add('nome')
    cargoFuncionario.classList.add('cargo')

    funcionarios.appendChild(card)
    card.appendChild(fotoPerfil)
    card.appendChild(info)
    info.appendChild(nomeFuncionario)
    info.appendChild(cargoFuncionario)

}

carregarFuncionarios()