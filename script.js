document.addEventListener('DOMContentLoaded', () => {
    const plano = document.getElementById('plano-box');
    const tgbt = document.getElementById('tgbt-point');

    // --- CONTROL DE MODOS ---
    document.getElementById('btn-2d').onclick = () => plano.className = "blueprint-overlay";
    document.getElementById('btn-3d').onclick = () => plano.className = "blueprint-overlay modo-3d";
    document.getElementById('btn-5d').onclick = () => plano.className = "blueprint-overlay modo-5d";

    // --- CARPETAS ---
    window.toggleFolder = (id) => {
        const el = document.getElementById(id);
        el.style.display = (el.style.display === 'none') ? 'block' : 'none';
    };

    // --- SUBIR ARCHIVO ---
    document.getElementById('file-upload').addEventListener('change', function (e) {
        const reader = new FileReader();
        reader.onload = function () {
            document.getElementById('plano-img').src = reader.result;
            const chat = document.getElementById('chat-content');
            chat.innerHTML += `<div class="msg ai">IA: Plano actualizado correctamente.</div>`;
        }
        reader.readAsDataURL(e.target.files[0]);
    });

    // --- EXPORTAR PDF ---
    document.getElementById('btn-export-pdf').onclick = async function () {
        const { jsPDF } = window.jspdf;
        const visor = document.getElementById('canvas-container');
        const canvas = await html2canvas(visor, { backgroundColor: "#000", scale: 2 });
        const imgData = canvas.toDataURL('image/png');
        const pdf = new jsPDF('l', 'mm', 'a4');
        pdf.addImage(imgData, 'PNG', 10, 10, 280, 150);
        pdf.save("PowerSync5D_Reporte.pdf");
    };

    // --- ARRASTRE TGBT ---
    let isDragging = false;
    tgbt.onmousedown = () => isDragging = true;
    document.onmousemove = (e) => {
        if (!isDragging) return;
        const container = document.getElementById('canvas-container').getBoundingClientRect();
        tgbt.style.left = (e.clientX - container.left - 11) + 'px';
        tgbt.style.top = (e.clientY - container.top - 11) + 'px';
    };
    document.onmouseup = () => isDragging = false;
}); if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('./sw.js')
            .then(reg => console.log('App lista para instalarse', reg))
            .catch(err => console.log('Error al registrar Service Worker', err));
    });
}