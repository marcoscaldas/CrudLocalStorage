const form = document.getElementById('formTarefa');
const input = document.getElementById('tarefa');
const lista = document.getElementById('listaTarefas');


//ARRAY DE TAREFAS
let tarefas = JSON.parse(localStorage.getItem("tarefas") ) || [];

//CONTROLE DE EDICAO
let idEdicao = null;

//SALVAR NO LOCALSTORAGE
function salvarLocalStorage(){
    localStorage.setItem(
        "tarefas",
        JSON.stringify(tarefas)
    )
}

//CRIAR CARD
function criarCardTarefa(tarefa, indice){

    //CARD 
    const card = document.createElement("div");

    card.classList.add("tarefa");

    //TEXTO
    const span = document.createElement("span");
    span.textContent = tarefa.nome;

    const divAcoes = document.createElement("div");
    divAcoes.classList.add("acoes");

    //EDITAR
    const btnEditar = document.createElement("button");
    btnEditar.textContent = "Editar";
    btnEditar.classList.add("editar");

    btnEditar.addEventListener("click", ()=>{

        editarTarefa(indice);

    });


    //EXCLUIR
    const btnExcluir = document.createElement("button");
    btnExcluir.textContent = "Excluir";
    btnExcluir.classList.add("excluir");

    btnExcluir.addEventListener("click", ()=>{

        excluirTarefa(indice);

    });

    //MONTAGEM
    divAcoes.appendChild(btnEditar);
    divAcoes.appendChild(btnExcluir);

    card.appendChild(span);
    card.appendChild(divAcoes);

    return card;
}

//RENDERIZAR
function renderizarTarefas(){

    lista.innerHTML = "";

    //CASO NAO TENHA TAREFA
    if(tarefas.length === 0){

        const mensagem = document.createElement("p");
        mensagem.textContent = "Nenhuma tarefa encontrada";

        mensagem.classList.add("vazio");
        lista.appendChild(mensagem);

        return;
    }
    
    //PERCORRER ARRAY
    tarefas.forEach( (tarefa, indice)=>{

        const card = criarCardTarefa(
            tarefa,
            indice
        );

        lista.appendChild(card)

    })
}

//CADASTRAR / EDITAR
form.addEventListener("submit", (e)=>{

    e.preventDefault();

    const nomeTarefa = input.value.trim(); 

    //VALIDAR
    if(nomeTarefa === ""){
        alert("Digite uma tarefa");
        return;
    }

    if(idEdicao !== null){

        tarefas[idEdicao].nome = nomeTarefa;
        idEdicao = null

    }else{

        // NOVA TAREFA
        tarefas.push({
            nome: nomeTarefa
        });
        
    }

    salvarLocalStorage();
    renderizarTarefas()
    form.reset();

})


//EXCLUIR
function excluirTarefa(indice){

    tarefas.splice(indice, 1);

    salvarLocalStorage();
    renderizarTarefas()
}

//EDITAR

function editarTarefa(indice){

    input.value = tarefas[indice].nome;

    idEdicao = indice;
    input.focus();
}



renderizarTarefas()