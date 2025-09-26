class Pessoa {
    constructor(nome, peso, altura) {
        this.nome = nome;
        this.peso = parseFloat(peso);     
        this.altura = parseFloat(altura);
    }

    calcularIMC() {
        if (this.altura > 0) {
            const imc = this.peso / (this.altura * this.altura);
            return imc.toFixed(2);
        }
        return "A altura deve ser maior que zero";
    }

    classificarIMC() {
        const imc = parseFloat(this.calcularIMC());

        if (isNaN(imc)) {
            return "Dados Inválidos";
        } else if (imc < 18.5) {
            return "Abaixo do Peso";
        } else if (imc >= 18.5 && imc <= 24.9) {
            return "Peso Normal";
        } else if (imc >= 25 && imc <= 29.9) {
            return "Sobrepeso";
        } else { 
            return "Obesidade";
        }
    }
}

const pessoas = [];

const inputNome = document.getElementById('nome');
const inputPeso = document.getElementById('peso');
const inputAltura = document.getElementById('altura');
const btnAdicionar = document.getElementById('btnAdicionar');
const tbodyTabela = document.querySelector('#tabelaPessoas tbody');
const mensagemErro = document.getElementById('mensagemErro');
const mensagemVazia = document.getElementById('mensagemVazia');

function atualizarTabela() {
    tbodyTabela.innerHTML = ''; 

    if (pessoas.length === 0) {
        mensagemVazia.style.display = 'block'; 
        return;
    }

    mensagemVazia.style.display = 'none'; 

    pessoas.forEach(pessoa => {
        const novaLinha = document.createElement('tr');
        novaLinha.innerHTML = `
            <td>${pessoa.nome}</td>
            <td style="text-align: center;">${pessoa.peso.toFixed(2)}</td>
            <td style="text-align: center;">${pessoa.altura.toFixed(2)}</td>
            <td style="text-align: center;">${pessoa.calcularIMC()}</td>
            <td>${pessoa.classificarIMC()}</td>
        `;
        tbodyTabela.appendChild(novaLinha);
    });
}

function validarEntradas(nome, peso, altura) {
    if (!nome || !peso || !altura) {
        mensagemErro.textContent = "Erro: Todos os campos são obrigatórios.";
        return false;
    }

    const numPeso = parseFloat(peso);
    const numAltura = parseFloat(altura);

    if (isNaN(numPeso) || numPeso <= 0) {
        mensagemErro.textContent = "Erro: Peso deve ser um número positivo.";
        return false;
    }

    if (isNaN(numAltura) || numAltura <= 0) {
        mensagemErro.textContent = "Erro: Altura deve ser um número positivo.";
        return false;
    }

    mensagemErro.textContent = "";
    return true;
}

function adicionarPessoa() {
    const nome = inputNome.value.trim();
    const peso = inputPeso.value;
    const altura = inputAltura.value;

    if (!validarEntradas(nome, peso, altura)) {
        return; 
    }

    const novaPessoa = new Pessoa(nome, peso, altura);
    pessoas.push(novaPessoa);
    atualizarTabela();
    inputNome.value = '';
    inputPeso.value = '';
    inputAltura.value = '';
    inputNome.focus();
}

btnAdicionar.addEventListener('click', adicionarPessoa);
document.addEventListener('DOMContentLoaded', atualizarTabela);