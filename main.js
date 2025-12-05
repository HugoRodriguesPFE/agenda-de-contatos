const form = document.getElementById("form-contato");
const contato = [];


let linhas = '';

form.addEventListener("submit", function(e){
    e.preventDefault();

    
    adicionaLinha();
    atualizaTabela();

});



function adicionaLinha(){
    const inputNomeDoContato = document.getElementById('nome-contato');
    const inputNumeroDoContato = document.getElementById('numero-contato');
    const existe = contato.some(c => c.numero === inputNumeroDoContato.value);

    if(existe){
        alert("contato ja cadastrado");
    }else{
        contato.push({
            nome: inputNomeDoContato.value,
            numero: inputNumeroDoContato.value
        })
        
        let linha = '<tr>';
        linha += `<td>${inputNomeDoContato.value}</td>`;
        linha += `<td>${inputNumeroDoContato.value}</td>`;
        linha += '</tr>';
        linhas += linha;
    }



        let linha = '<tr>';
        linha += `<td>${inputNomeDoContato.value}</td>`;
        linha += `<td>${inputNumeroDoContato.value}</td>`;
        linha += '</tr>';



    inputNomeDoContato.value = '';
    inputNumeroDoContato.value = '';
}





function atualizaTabela(){
    const corpoTabela = document.querySelector('tbody');
    corpoTabela.innerHTML = linhas;
}