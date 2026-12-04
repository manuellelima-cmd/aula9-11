
let moradores = JSON.parse(localStorage.getItem("moradores")) || [];
let solicitacoes = JSON.parse(localStorage.getItem("solicitacoes")) || [];
let atividades = JSON.parse(localStorage.getItem("atividades")) || [];

const formMorador = document.getElementById("formMorador");
const formSolicitacao = document.getElementById("formSolicitacao");
const formAtividade = document.getElementById("formAtividade");

// Salvar morador
formMorador.addEventListener("submit", function(event) {
    event.preventDefault();

    let id = document.getElementById("moradorId").value;

    let morador = {
        id: id || Date.now().toString(),
        nome: document.getElementById("nome").value,
        telefone: document.getElementById("telefone").value,
        email: document.getElementById("email").value,
        endereco: document.getElementById("endereco").value
    };

    if (id) {
        moradores = moradores.map(m => m.id === id ? morador : m);
    } else {
        moradores.push(morador);
    }

    salvarDados();
    formMorador.reset();
    document.getElementById("moradorId").value = "";
    mostrarDados();
});

// Salvar solicitacao
formSolicitacao.addEventListener("submit", function(event) {
    event.preventDefault();

    let id = document.getElementById("solicitacaoId").value;

    let solicitacao = {
        id: id || Date.now().toString(),
        moradorId: document.getElementById("moradorSolicitacao").value,
        descricao: document.getElementById("descricao").value,
        status: document.getElementById("status").value
    };

    if (id) {
        solicitacoes = solicitacoes.map(s => s.id === id ? solicitacao : s);
    } else {
        solicitacoes.push(solicitacao);
    }

    salvarDados();
    formSolicitacao.reset();
    document.getElementById("solicitacaoId").value = "";
    mostrarDados();
});

// Salvar atividade
formAtividade.addEventListener("submit", function(event) {
    event.preventDefault();

    let id = document.getElementById("atividadeId").value;

    let atividade = {
        id: id || Date.now().toString(),
        nome: document.getElementById("nomeAtividade").value,
        data: document.getElementById("dataAtividade").value,
        local: document.getElementById("localAtividade").value
    };

    if (id) {
        atividades = atividades.map(a => a.id === id ? atividade : a);
    } else {
        atividades.push(atividade);
    }

    salvarDados();
    formAtividade.reset();
    document.getElementById("atividadeId").value = "";
    mostrarDados();
});

// Salvar dados no navegador
function salvarDados() {
    localStorage.setItem("moradores", JSON.stringify(moradores));
    localStorage.setItem("solicitacoes", JSON.stringify(solicitacoes));
    localStorage.setItem("atividades", JSON.stringify(atividades));
}

// Mostrar todos os dados
function mostrarDados() {
    mostrarMoradores();
    mostrarSolicitacoes();
    mostrarAtividades();

    document.getElementById("totalMoradores").textContent = moradores.length;
    document.getElementById("totalSolicitacoes").textContent = solicitacoes.length;
    document.getElementById("totalAtividades").textContent = atividades.length;
}

// Mostrar moradores
function mostrarMoradores() {
    let lista = document.getElementById("listaMoradores");
    lista.innerHTML = "";

    moradores.forEach(m => {
        lista.innerHTML += `
            <tr>
                <td>${m.nome}</td>
                <td>${m.telefone}</td>
                <td>${m.email}</td>
                <td>${m.endereco}</td>
                <td>
                    <button onclick="editarMorador('${m.id}')">Editar</button>
                    <button onclick="excluirMorador('${m.id}')">Excluir</button>
                </td>
            </tr>
        `;
    });

    let select = document.getElementById("moradorSolicitacao");
    let valorAtual = select.value;

    select.innerHTML = '<option value="">Selecione um morador</option>';

    moradores.forEach(m => {
        select.innerHTML += `<option value="${m.id}">${m.nome}</option>`;
    });

    select.value = valorAtual;
}

// Editar morador
function editarMorador(id) {
    let m = moradores.find(m => m.id === id);

    document.getElementById("moradorId").value = m.id;
    document.getElementById("nome").value = m.nome;
    document.getElementById("telefone").value = m.telefone;
    document.getElementById("email").value = m.email;
    document.getElementById("endereco").value = m.endereco;

    document.getElementById("moradores").scrollIntoView();
}

// Excluir morador
function excluirMorador(id) {
    if (confirm("Deseja excluir este morador?")) {
        moradores = moradores.filter(m => m.id !== id);
        solicitacoes = solicitacoes.filter(s => s.moradorId !== id);

        salvarDados();
        mostrarDados();
    }
}

// Mostrar solicitacoes
function mostrarSolicitacoes() {
    let lista = document.getElementById("listaSolicitacoes");
    lista.innerHTML = "";

    solicitacoes.forEach(s => {
        let morador = moradores.find(m => m.id === s.moradorId);

        lista.innerHTML += `
            <tr>
                <td>${morador ? morador.nome : "Morador excluido"}</td>
                <td>${s.descricao}</td>
                <td>${s.status}</td>
                <td>
                    <button onclick="editarSolicitacao('${s.id}')">Editar</button>
                    <button onclick="excluirSolicitacao('${s.id}')">Excluir</button>
                </td>
            </tr>
        `;
    });
}

// Editar solicitacao
function editarSolicitacao(id) {
    let s = solicitacoes.find(s => s.id === id);

    document.getElementById("solicitacaoId").value = s.id;
    document.getElementById("moradorSolicitacao").value = s.moradorId;
    document.getElementById("descricao").value = s.descricao;
    document.getElementById("status").value = s.status;

    document.getElementById("solicitacoes").scrollIntoView();
}

// Excluir solicitacao
function excluirSolicitacao(id) {
    solicitacoes = solicitacoes.filter(s => s.id !== id);
    salvarDados();
    mostrarDados();
}

// Mostrar atividades
function mostrarAtividades() {
    let lista = document.getElementById("listaAtividades");
    lista.innerHTML = "";

    atividades.forEach(a => {
        lista.innerHTML += `
            <tr>
                <td>${a.nome}</td>
                <td>${a.data}</td>
                <td>${a.local}</td>
                <td>
                    <button onclick="editarAtividade('${a.id}')">Editar</button>
                    <button onclick="excluirAtividade('${a.id}')">Excluir</button>
                </td>
            </tr>
        `;
    });
}

// Editar atividade
function editarAtividade(id) {
    let a = atividades.find(a => a.id === id);

    document.getElementById("atividadeId").value = a.id;
    document.getElementById("nomeAtividade").value = a.nome;
    document.getElementById("dataAtividade").value = a.data;
    document.getElementById("localAtividade").value = a.local;

    document.getElementById("atividades").scrollIntoView();
}

// Excluir atividade
function excluirAtividade(id) {
    atividades = atividades.filter(a => a.id !== id);
    salvarDados();
    mostrarDados();
}

// Pesquisar morador
document.getElementById("pesquisa").addEventListener("input", function() {
    let busca = this.value.toLowerCase();

    document.querySelectorAll("#listaMoradores tr").forEach(linha => {
        linha.style.display = linha.textContent.toLowerCase().includes(busca) ? "" : "none";
    });
});

// Iniciar o sistema
mostrarDados();
