const lacre = document.getElementById('lacre');
const envelope = document.getElementById('envelope');
const instrucao = document.getElementById('instrucao');

if (lacre && envelope && instrucao) {

    lacre.addEventListener('click', () => {

        envelope.classList.add('aberto');

        instrucao.textContent = 'Com amor, Kaua & Thayna ♥';

        lacre.disabled = true;

        setTimeout(() => {
            window.location.href = "convite/convite.html";
        }, 1300);

    });

}