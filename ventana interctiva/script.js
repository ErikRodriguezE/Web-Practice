const abrirBtn = document.getElementById("abrirModalBtn");
const cerrarBtn = document.getElementById("cerrarModalBtn");
const overlay = document.getElementById('modalOverlay');

function abrir(){
    abrirBtn.addEventListener('click', () => {
        overlay.classList.add('visible');
    });

    cerrarBtn.addEventListener('click', () => {
        overlay.classList.remove('visible');
    });

    //binus
    overlay.addEventListener('click', () => {
        overlay.classList.remove('visible');
    });
}

abrir();