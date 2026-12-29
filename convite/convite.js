
/* =====================================
   CONTAGEM REGRESSIVA
===================================== */

// Casamento: 13 de fevereiro de 2027, às 16h
const dataCasamento = new Date(2027, 1, 13, 16, 0, 0).getTime();

function atualizarContagem() {

    const agora = new Date().getTime();
    const diferenca = dataCasamento - agora;

    if (diferenca <= 0) {
        document.getElementById("dias").textContent = "000";
        document.getElementById("horas").textContent = "00";
        document.getElementById("minutos").textContent = "00";
        document.getElementById("segundos").textContent = "00";
        return;
    }

    const dias = Math.floor(diferenca / (1000 * 60 * 60 * 24));

    const horas = Math.floor(
        (diferenca % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
    );

    const minutos = Math.floor(
        (diferenca % (1000 * 60 * 60)) / (1000 * 60)
    );

    const segundos = Math.floor(
        (diferenca % (1000 * 60)) / 1000
    );

    document.getElementById("dias").textContent =
        String(dias).padStart(3, "0");

    document.getElementById("horas").textContent =
        String(horas).padStart(2, "0");

    document.getElementById("minutos").textContent =
        String(minutos).padStart(2, "0");

    document.getElementById("segundos").textContent =
        String(segundos).padStart(2, "0");
}

// Inicialização
atualizarContagem();

// Atualização a cada segundo
setInterval(atualizarContagem, 1000);


/* =====================================
   CONTROLE DOS MODAIS
===================================== */

const botoesAbrir = document.querySelectorAll('[data-abrir]');
const botoesFechar = document.querySelectorAll('[data-fechar]');
const modais = document.querySelectorAll('.modal-local');

function abrirModal(id) {

    const modal = document.getElementById(id);

    if (!modal) return;

    modal.classList.add('ativo');
    document.body.style.overflow = 'hidden';
}

function fecharModais() {

    modais.forEach(modal => {
        modal.classList.remove('ativo');
    });

    document.body.style.overflow = '';
}

botoesAbrir.forEach(botao => {

    botao.addEventListener('click', evento => {

        evento.preventDefault();

        abrirModal(botao.dataset.abrir);

    });

});

botoesFechar.forEach(botao => {

    botao.addEventListener('click', fecharModais);

});

modais.forEach(modal => {

    modal.addEventListener('click', evento => {

        if (evento.target === modal) {
            fecharModais();
        }

    });

});

document.addEventListener('keydown', evento => {

    if (evento.key === 'Escape') {
        fecharModais();
    }

});


/* =====================================
   CONFIGURAÇÃO DO EMAILJS
===================================== */

emailjs.init({
    publicKey: "-Ofcs6luDc13tPKUi"
});


/* =====================================
   CONFIRMAÇÃO DE PRESENÇA POR E-MAIL
===================================== */

const formularioPresenca = document.getElementById('form-presenca');

if (formularioPresenca) {

    formularioPresenca.addEventListener('submit', async function(event) {

        event.preventDefault();

        // Capturar os dados do convidado
        const nome = document.getElementById('nome-convidado').value.trim();

        const cerimonia = document.getElementById('cerimonia').value;

        const recepcao = document.getElementById('recepcao').value;

        const acompanhantes = document.getElementById('acompanhantes').value;

        // Botão de envio
        const botaoEnviar = formularioPresenca.querySelector(
            'button[type="submit"]'
        );

        const textoOriginal = botaoEnviar.textContent;

        // Evitar envios repetidos enquanto processa
        botaoEnviar.disabled = true;
        botaoEnviar.textContent = 'Enviando confirmação...';

        // Dados enviados ao modelo do EmailJS
        const parametros = {

            nome_convidado: nome,

            cerimonia: cerimonia,

            recepcao: recepcao,

            acompanhantes: acompanhantes,

            data_casamento: '13/02/2027'

        };

        try {

            // Enviar e-mail pelo EmailJS
            await emailjs.send(
                'service_tnrrc8r',
                'template_lxx0m6r',
                parametros
            );

            alert(
                'Sua confirmação foi enviada com sucesso! ' +
                'Agradecemos por fazer parte desse momento especial. ♥'
            );

            // Limpar formulário e fechar popup
            formularioPresenca.reset();

            fecharModais();

        } catch (erro) {

            console.error('Erro ao enviar confirmação:', erro);

            alert(
                'Não foi possível enviar sua confirmação. ' +
                'Verifique sua conexão e tente novamente.'
            );

        } finally {

            // Restaurar botão
            botaoEnviar.disabled = false;
            botaoEnviar.textContent = textoOriginal;

        }

    });

}

/* =====================================
   COPIAR CÓDIGO PIX
===================================== */

// Cole aqui o código Pix completo (Pix Copia e Cola)
const codigoPix = '00020101021126330014br.gov.bcb.pix0111112128829465204000053039865802BR5922KAUA SANTOS DE ALMEIDA6008BRASILIA62080504SXQR6304EC0D';

const botaoCopiarPix = document.getElementById('botao-copiar-pix');

const mensagemCopiaPix = document.getElementById('mensagem-copia-pix');

if (botaoCopiarPix) {

    botaoCopiarPix.addEventListener('click', async function () {

        try {

            await navigator.clipboard.writeText(codigoPix);

            botaoCopiarPix.textContent = 'CÓDIGO COPIADO!';

            mensagemCopiaPix.textContent =
                'Código Pix copiado! Agora é só colar no seu banco. ♥';

        } catch (erro) {

            mensagemCopiaPix.textContent =
                'Não foi possível copiar. Tente novamente ou copie manualmente.';

        }

    });

}
