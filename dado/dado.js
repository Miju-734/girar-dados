
function girardados(){

    const num_dados = document.getElementById("num_dados").value
    const resultado = document.getElementById("resultado")
    const imagens = document.getElementById("img_dados")
    const dadosimg=[]
    const values=[]

    for (let i=0; i<num_dados; i++){
        const value = Math.floor(Math.random() * 6) + 1
        values.push(value)
        dadosimg.push(`<img src="fotos/${value}.png">`)
    }

    resultado.textContent= `dados:${values.join(`, `)}`
    imagens.innerHTML = dadosimg.join('')
}