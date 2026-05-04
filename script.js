const botoes = document.querySelectorAll('.btn-escolha');

botoes.forEach(botao => {
    botao.addEventListener('click', function () {
        const atual = document.querySelector('.passo.ativo');
        const proximoId = 'passo-' + this.getAttribute('data-proximo');
        const proximo = document.getElementById(proximoId);

        if (!proximo) return;

        atual.classList.remove('ativo');
        proximo.classList.add('ativo');

        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
});
