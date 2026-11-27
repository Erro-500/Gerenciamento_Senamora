
const formCadastro = document.getElementById('form-cadastro');
const modalTermos = document.getElementById('modal-termos');
const btnAbrirTermos = document.getElementById('abrir-termos');
const btnFecharTermos = document.getElementById('fechar-termos');


btnAbrirTermos.addEventListener('click', function(event) {
    event.preventDefault();
    modalTermos.showModal();
});


btnFecharTermos.addEventListener('click', function() {
    modalTermos.close();
});


formCadastro.addEventListener('submit', function(event) {
    const senha = document.getElementById('senha').value;
    const confirmarSenha = document.getElementById('confirmar-senha').value;
    const discordo = document.getElementById('discordo').checked;

    if (senha !== confirmarSenha) {
        event.preventDefault();
        alert('As senhas não coincidem. Por favor, verifique.');
        return;
    }

    if (discordo) {
        event.preventDefault();
        alert('Você precisa aceitar os termos de política e privacidade para criar uma conta.');
    }
});