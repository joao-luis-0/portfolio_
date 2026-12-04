const filtro = document.getElementById('filtro');
const lista = document.getElementById('listaProjetos');

function filtrarProjetos() {
    for (const projeto of lista.children) {
        projeto.hidden = filtro.value !== 'todos' && filtro.value !== projeto.dataset.categoria;
    }
}

function abrirProjetoSelecionado() {
    const projeto = document.getElementById(location.hash.slice(1));
    const detalhes = projeto?.querySelector('.projeto-details');
    if (detalhes) {
        filtro.value = 'todos';
        filtrarProjetos();
        detalhes.open = true;
        projeto.scrollIntoView();
    }
}

filtro.addEventListener('change', filtrarProjetos);
window.addEventListener('hashchange', abrirProjetoSelecionado);
abrirProjetoSelecionado();
