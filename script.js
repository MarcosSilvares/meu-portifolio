// Espera a página HTML inteira ser carregada
document.addEventListener('DOMContentLoaded', function() {

    // Seleciona o formulário pelo ID
    const form = document.getElementById('form-contato');

    // Adiciona um "ouvinte" para o evento de "submit" (envio) do formulário
    form.addEventListener('submit', function(event) {
        
        // Impede o comportamento padrão do formulário (que é recarregar a página)
        event.preventDefault(); 

        // Pega os valores que o usuário digitou nos campos
        const nome = document.getElementById('nome').value;
        const email = document.getElementById('email').value;
        const mensagem = document.getElementById('mensagem').value;

        // VALIDAÇÃO: Verifica se algum campo está vazio
        if (nome === '' || email === '' || mensagem === '') {
            alert('Por favor, preencha todos os campos.');
            return; // Para a execução se a validação falhar
        }

        // VALIDAÇÃO: Verifica se o e-mail tem um formato válido
        const emailRegex = /(.+)@(.+){2,}\.(.+){2,}/;
        if (!emailRegex.test(email)) {
            alert('Por favor, insira um endereço de e-mail válido.');
            return; // Para a execução se a validação falhar
        }

        // SIMULAÇÃO DO ENVIO (Requisito da atividade)
        
        // 1. Exibe uma mensagem de sucesso
        alert('Mensagem enviada com sucesso!');

        // 2. Limpa os campos do formulário
        form.reset();
    });
});