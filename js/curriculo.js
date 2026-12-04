// Array que guarda as formações acadêmicas
// Cada item do array é um objeto com título e instituição
let formacoes = [
{
    titulo: "Desenvolvimento de Software Multiplataforma",
    instituicao: "Fatec São José dos Campos (2025–2028)"
},
{
    titulo: "Ensino Médio Técnico em Desenvolvimento de Sistemas",
    instituicao: "ETEC Ilza Nascimento Pintus (Concluído em 2024)"
}
]


// Array que guarda as experiências profissionais
// Cada experiência é um objeto com cargo, empresa, período e descrição
let experiencias = [

{
    cargo: "Estagiário de Tecnologia da Informação (Suporte Técnico)",
    empresa: "Secretaria da Educação do Estado de São Paulo (SEDUC-SP)",
    periodo: "Jun/2026 – Atual",
    descricao: "Suporte técnico-operacional em ambiente escolar, auxiliando alunos e profissionais no uso de computadores e recursos digitais, na identificação de problemas técnicos, na manutenção básica de equipamentos e na organização dos laboratórios de informática."
},


{
    cargo: "Estágio em TI",
    empresa: "Recovale Assessoria Educacional",
    periodo: "fev/2026 – mai/26",
    descricao: "Prestei suporte aos alunos no laboratório de informática. Configuração e acompanhamento das transmissões das aulas on-line do curso preparatório e atuei na resolução de falhas técnicas."
},
{
    cargo: "Jovem Aprendiz em TI",
    empresa: "Jacareí Transporte Urbano (JTU)",
    periodo: "mar/2025 a jul/2025",
    descricao: "Prestei suporte técnico às demandas de TI dos setores da empresa, auxiliando na continuidade das atividades operacionais."
}
]


function criarItem(classe, titulo, dados, descricao) {
    const item = document.createElement('article');
    item.className = classe;
    const cabecalho = document.createElement('h3');
    cabecalho.textContent = titulo;
    const data = document.createElement('p');
    data.className = 'data';
    data.textContent = dados;
    item.append(cabecalho, data);
    if (descricao) {
        const texto = document.createElement('p');
        texto.textContent = descricao;
        item.append(texto);
    }
    return item;
}

const listaFormacao = document.getElementById('lista-formacao');
const listaExperiencia = document.getElementById('lista-experiencia');

if (listaFormacao) {
    listaFormacao.replaceChildren(...formacoes.map(formacao =>
        criarItem('formacao-item', formacao.titulo, formacao.instituicao)
    ));
}

if (listaExperiencia) {
    listaExperiencia.replaceChildren(...experiencias.map(experiencia =>
        criarItem('experiencia-item', experiencia.cargo, experiencia.empresa + ' — ' + experiencia.periodo, experiencia.descricao)
    ));
}
