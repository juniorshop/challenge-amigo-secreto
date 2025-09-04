//Criando o array listaDeNomesDosAmigos antes usá-lo.
listaDeNomesDosAmigos = [];

//Aqui usei eventos de input - Click - onClick quando o elemento é clicado uma vez. Ajuda tornando a pagina mais dinamica
//Para apagar o texto `Não existe mais nomes para serem sorteados.` quando todos nomes já foram sorteados
//Para isso coloquei o onFocus="entreiNoCampoNome()"
function entreiNoCampoNome(){
  document.getElementById("resultado").innerHTML = " ";
}
//Para validar a entrada no campo nome, evitando entrada de nome igual a um espaço
//Coloca o campo nome em foco, muda a cor do campo e a borda, mas sempre restaurando as cores originais lá do CSS
function verificaEntradaNomeDoAmigo(valorInput){
  document.getElementById("amigo").style.borderColor = "#000";
	document.getElementById("amigo").style.backgroundColor = "#FFF9EB";
  if(valorInput == ""){
	alert("Por favor, insira um nome valido!");
	document.getElementById("amigo").style.borderColor = "red";
	document.getElementById("amigo").style.backgroundColor = "#FFB6C1";
	document.getElementById("amigo").focus();
    return (false);
  }
  return (true);
}

//Para limpar o campo nome apagando o nome digitado anteriormente
//Pode ser substituído com input type="reset" elimina valores entrados anteriormente no formulários
function limparCampoNomeAmigo() {
    amigo.value = "";
	return;
}

//Remover, retirar da listaDeNomesDosAmigos o nome do amigo secreto sorteado
function removerNomeAmigoSorteadoDaLista(indiceAleatorio) {
	listaDeNomesDosAmigos.splice(indiceAleatorio, 1);
	return;
}

//Para verificar se o nome já existe no array listaDeNomesDosAmigos antes de adicioná-lo.
//Lembrando amigo já sorteado não pode continuar na lista.
function consultarNomeAmigoNaLista(valorInput) {
    if (!listaDeNomesDosAmigos.includes(valorInput)) {
        //listaDeNomesDosAmigos[tamanhoDalistaDeNomesDosAmigos] = valorInput;
        console.log(`${valorInput} adicionadoconsultarNome.`);
		return (false);
    } else {
        console.log(`${valorInput} já existe na listaconsultarNome.`);
		return (true);
    }
}

//função para exibir texto na pagina html
function exibirTextoNaTela(tag, texto) {
	let resultado = document.getElementById('resultado');
	let campo = document.querySelector(tag);
    resultado.innerHTML = texto;
    //campo.innerHTML = texto;
	//campo.innerHTML = `<span style='color: green;'>${texto}</span>`;// texto no h3 da pagina html
    //responsiveVoice.speak(texto, 'Brazilian Portuguese Female', {rate:1.2});
}

//função para tocar Som nos Botoes: Adicionar e Sortear amigo chamado por function sortearAmigo() e function sortearAmigo()
function tocarSomDosBotoes(id1,id2) {
    // Obtém referências para o botão e o elemento de áudio
    //const botao = document.getElementById('adicionar');
    //const audio = document.getElementById('meuSom');
	const botao = document.getElementById(id1);
    const audio = document.getElementById(id2);
    // Adiciona um ouvinte de evento de clique ao botão
    botao.addEventListener('click', function() {
        // Para garantir que o som comece do início, mesmo se já estiver tocando
        audio.currentTime = 0;
        // Toca o som
        audio.play();
    });
	return;
}

//Para ir atualizando lista na pagina html de forma dinamica, toda vez que se adiciona ou remove o nome do amigo sorteado.
function atualizarLista() {
	const listaHtml = `
    <ul>
        ${listaDeNomesDosAmigos.map(item => `<li>${item}</li>`).join('')}
    </ul>
`;
// 3. Selecione o elemento div pelo seu ID
const container = document.getElementById("listaAmigos");
// 4. Insira a lista HTML dentro do container
container.innerHTML = listaHtml;
	return;
}

//função para sortear mais um nome da lista de amigos se ouver nome para consulta se não retorna texto informando.
//Ela chama as funções: tocarSomDosBotoes, removerNomeAmigoSorteadoDaLista, atualizarLista, exibirTextoNaTela, 
function sortearAmigo(){
	let tamanhoDalistaDeNomesDosAmigos = listaDeNomesDosAmigos.length;//
	if (tamanhoDalistaDeNomesDosAmigos > 0) {
		tocarSomDosBotoes('sortear','meuSom1');
		
		indiceAleatorio = Math.floor(Math.random() * tamanhoDalistaDeNomesDosAmigos);
		// Obtém o nome correspondente ao índice aleatório
		nomeSorteado = listaDeNomesDosAmigos[indiceAleatorio];
		//listaDeNomesDosAmigos.splice(indiceAleatorio, 1);
		removerNomeAmigoSorteadoDaLista(indiceAleatorio);//Remover, retirar da listaDeNomesDosAmigos o nome do amigo secreto sorteado
		atualizarLista();//Atualizando lista na pagina html dinamica.
		console.log(listaDeNomesDosAmigos);
		//let resultado = document.getElementById('resultado');
		//resultado.innerHTML = `<li>${nomeSorteado}</li>`;
        let mensagemAmigoSecreto = `O amigo secreto sorteado é: ${nomeSorteado}`;
        console.log(nomeSorteado); // Exibe o nome selec
		exibirTextoNaTela('h3', mensagemAmigoSecreto);
	} else {
        //let mensagemAmigoSecreto = `Não existe nomes para serem sorteados. Adicionar novos nomes para sortear`;
        let mensagemAmigoSecreto = `Não existe nomes para serem sorteados. Adicionar novos nomes`;
		exibirTextoNaTela('h3', mensagemAmigoSecreto);
    }
}
//Essa função adiciona os nomes dos amigos a lista listaDeNomesDosAmigos
//Ela chama as funções: tocarSomDosBotoes, verificaEntradaNomeDoAmigo, consultarNomeAmigoNaLista, atualizarLista, limparCampoNomeAmigo, exibirTextoNaTela
function adicionarAmigo(){
	let inputElement = document.getElementById("amigo");	
	valorInput = inputElement.value;
	tocarSomDosBotoes('adicionar','meuSom');
	resultadoNomeDoAmigo = verificaEntradaNomeDoAmigo(valorInput);
 if(resultadoNomeDoAmigo == true){
	console.log('Números de Elementos no array vazio:', listaDeNomesDosAmigos.length);//Para teste
	tamanhoDalistaDeNomesDosAmigos = listaDeNomesDosAmigos.length;//Pegando o tamanho da lista listaDeNomesDosAmigos e atribuindo a tamanhoDalistaDeNomesDosAmigos
	
	resultadoconsultarNomeAmigoNaLista = consultarNomeAmigoNaLista(valorInput);//Pode verificar se o nome já existe no array antes de adicioná-lo.
  
	if ((resultadoconsultarNomeAmigoNaLista) == false) {
		//A listaDeNomesDosAmigos[tamanhoDalistaDeNomesDosAmigos] usar como índice o próprio tamanho da listaDeNomesDosAmigos para preencher a listaDeNomesDosAmigos
		listaDeNomesDosAmigos[tamanhoDalistaDeNomesDosAmigos] = valorInput;
		atualizarLista();//Atualizando lista na pagina html dinamica.
		resultado = listaDeNomesDosAmigos.join('\n');//Criando uma lista p/ser exibida no console para teste
		console.log(resultado);//Testando resultandos
		limparCampoNomeAmigo();
		return;
	} else {
		console.log(valorInput);
		console.log(`${resultadoconsultarNomeAmigoNaLista} adicionado333.`);
		let mensagemAmigoSecreto = `Nome já foi adicionado para ser sorteados. Entre com outro nome.`;
		exibirTextoNaTela('h3', mensagemAmigoSecreto);
		limparCampoNomeAmigo();
		return;
	} 
  }
}