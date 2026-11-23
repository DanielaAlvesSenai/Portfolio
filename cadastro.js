const formCadastro = document.querySelector('form');

formCadastro.addEventListener('submit', async function (event) {
    event.preventDefault();

    const nome = document.querySelector('input[type="text"]').value.trim();
    const emailInput = document.querySelector('input[type="email"]');
    const email = emailInput ? emailInput.value.trim() : '';
    const senha = document.querySelector('input[type="password"]').value;
    const btnSubmit = formCadastro.querySelector('button[type="submit"], button');

    if (!nome || !senha) {
        alert('Por favor, preencha todos os campos obrigatórios.');
        return;
    }

    const textoOriginal = btnSubmit ? btnSubmit.textContent : '';
    if (btnSubmit) {
        btnSubmit.disabled = true;
        btnSubmit.textContent = 'Cadastrando...';
    }

    await new Promise((resolve) => setTimeout(resolve, 800));

    const novoUsuario = {
        id: Date.now(),
        nome: nome,
        email: email,
        senha: senha,
        criadoEm: new Date().toISOString()
    };

    const usuarios = JSON.parse(localStorage.getItem('app_users') || '[]');
    usuarios.push(novoUsuario);

    localStorage.setItem('app_users', JSON.stringify(usuarios));
    localStorage.setItem('usuario_logado', JSON.stringify(novoUsuario));

    alert('Cadastro realizado com sucesso!');
    window.location.href = 'index.html';
});
