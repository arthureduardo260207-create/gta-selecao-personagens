
/*
1) Logica de programaçao = Saber basicamente a sequenbcia que o pc le o projeto. Quer que vc le as coisas.
2) Algoritimo = Receita de bolo6. Sequencia logica de passos que vc quer que o pc siga.
    .ALGORITMO .1
        1) Saber quem é quem (imagem, botao texto, etc)
        2) Saber que o botao foi clicado
        3) Trocar a foto e  nome do personagem
    
   

3) Variaveis = Guardar informaçoes. Ex: Nome, idade, sexo, cor, etc.
4) Função = Conjunto de instruçoes que vc quer que o pc siga. Ex: Somar, subtrair, multiplicar, dividir, etc.
*/ 

/*JavaScript

    Variaveis =  Um espaço na memoria do pc que vc pode guardar informaçoes. Ex: Nome, idade, sexo, cor, etc.
    
    Funçoes = Conjunto de instruçoes que vc quer que o pc siga. Ex: Somar, subtrair, multiplicar, dividir, etc.
   
    HTML = Document

    querySelector = Seleciona algo no html. Ex: Um botao, uma imagem, um texto, etc.

    () = Entre parenteses vc coloca o que vc quer selecionar. Ex: Um botao, uma imagem, um texto, etc.

    1) Criar uma variavel para cada elemento que vc quer selecionar no html. Ex: Um botao, uma imagem, um texto, etc.

    2) ir no html ( com o documnent)

    3)Selecionar quem eu quero com o querySelector

    4) Colocar entre parenteses o que vc quer selecionar. Ex: classe 
        É UM PEDACINHO DO CODIGO QUE SÓ FUNCIONA SE VC CHAMAR ELE. EX: Um botao, uma imagem, um texto, etc.

    console.log = Mostra no console do navegador o que vc quer. Ex: Um botao, uma imagem, um texto, etc.
    
    innerHTML = Mostra no html o que vc quer. Ex: Um botao, uma imagem, um texto, etc.

    */


let nome = document.querySelector("#nome-LUCIA")
let imagem = document.querySelector("#imagem-Lucia")

console.log(nome)
console.log(imagem)

//() = Entre parenteses vc coloca o que vc quer selecionar. Ex: Um botao, uma imagem, um texto, etc.
function escolherPersonagem(nomePersonagem, imagemPersonagem, corPersonagem) {

    // innerHTML = Mostra no html o que vc quer. Ex: Um botao, uma imagem, um texto, etc.
    nome.innerHTML = nomePersonagem
    
    // src = Coloca algo src dentro da  imagem 
    imagem.src = imagemPersonagem

    nome.style.color = corPersonagem

}

/*
Algoritmo 2 

[] Pegar imagem do usuario
[] Enviar para a IA imagem + o que eu quero que ela faça 
[] Receber a imagem da IA
[] Colocar a imagem da IA no site
*/


function lerFoto(foto){
     //alerta - essa parte é chata 
        //tem coisas que vc n prwecias entender agr, só faz 
        //bomba, pomba ? antes de P e B é M 
        // onchange () = mudar algo, faça algo
        // onclick = quando eu clico em algo 
        //onload = quando carrega algo
        // toda vez que eu tenho que ir no  SERVIDOR eu uso o - ASYNC / AWAIT
   let leitor = new FileReader() // Filereader leitor de arquivos
   leitor.readAsDataURL(foto.files[0]) // readDatasURL = fiz a leitura da foto e transformei em texto 
   leitor.onload = async function () {
       let desenho = await puter.ai.txt2img(
            "Transforme a pessoa desta foto em um personagem de videogame: contorno preto grosso, com cores vivas, meio corpo, mantendo o rosto parecido. Fundo totalmente transparente: sem cenário, sem chão e sem sombra.",
            {
                model: "gpt-image-2.6-flare",
                provider: "openai",
                input_image: leitor.result,
                quality: "medium"
            }
        ) 
        
       "escolherPersonagem('Voce', 'desenho', '#ffd319')"

        
        
   } 

}
