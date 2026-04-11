
function gerarsenha(){
    const texto = document.getElementById("texto")
    const tamanho = document.getElementById("tamanhosenha").value
    const terMinusc = document.getElementById("checkminus").checked ? true: false;
    const terMaiusc = document.getElementById("checkmaiusc").checked ? true: false;
    const terNumero = document.getElementById("checknumero").checked ? true: false;
    const terSimbol = document.getElementById("checkcaract").checked ? true: false;

    const letrasminusc = "abcdefghijklmnopqrstuvwxyz"
    const letrasMaiusc = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"
    const numeros = "0123456789"
    const simbolos = "~_-=+.,@!#$"

    let caracteres = ""
    let senha = ""

    caracteres += terMinusc ? letrasminusc : ""
    caracteres += terMaiusc ? letrasMaiusc : ""
    caracteres += terNumero ? numeros : ""
    caracteres += terSimbol ? simbolos : ""

    if (tamanho<1){
        texto.textContent = `escolha q quantidade de caracteres`
    } 
    if(caracteres.length === 0) {
        texto.textContent = `escolha uma das opções`
    } else{
        for(let i = 0; i<tamanho; i++){
            const caracteresaleatorios = Math.floor(Math.random()*caracteres.length)
            senha += caracteres[caracteresaleatorios]

            texto.textContent = `senha gerada ${senha}`
    }
        
    }



}


