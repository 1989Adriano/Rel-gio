function carregar() {
    var msg = document.getElementById("msg")
    var imagem = document.getElementById("imagem")
    var data = new Date()
    var hora = data.getHours()
    var minuto = data.getMinutes()
    var segundo = data.getSeconds()
    //var hora = 15 // Simulando uma hora para teste,  para força a hora manualmente.    

    if (hora >= 0 && hora < 12) {
        //Bom dia!!
        imagem.src = "imagens/imagem_dia.png"
        document.body.style.background = "rgb(251, 188, 133)" 
        msg.innerHTML = `Bom dia <br> Agora são ${hora} horas, ${minuto} minutos e ${segundo} segundos.`

        } else if (hora >= 12 && hora <= 18) {
            //Boa tarde!
            imagem.src = "imagens/imagem_tarde.png "
            document.body.style.background = "rgb(110, 158, 0)"
            msg.innerHTML = `Boa Tarde <br> Agora são ${hora} horas, ${minuto} minutos e ${segundo} segundos.`
    } else {
        //Boa noite!
        imagem.src = "imagens/imagem_noite.png"
        document.body.style.background = "rgb(54, 66, 98)"
        msg.innerHTML = `Boa Noite <br> Agora são ${hora} horas, ${minuto} minutos e ${segundo} segundos.`
    }
}