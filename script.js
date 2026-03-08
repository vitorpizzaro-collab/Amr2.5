function play(song){

const player = document.getElementById("player")

player.src = song

player.play()

}

const inicio = new Date("2025-09-13")

function atualizar(){

const agora = new Date()

const diff = agora - inicio

const dias = Math.floor(diff/(1000*60*60*24))
const horas = Math.floor(diff/(1000*60*60))%24
const minutos = Math.floor(diff/(1000*60))%60

document.getElementById("contador").innerHTML =
dias + " dias " + horas + " horas " + minutos + " minutos ❤️"

}

setInterval(atualizar,1000)
