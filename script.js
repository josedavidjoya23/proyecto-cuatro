const downloadBtn = document.getElementById('download-btn');
const backBtn = document.getElementById('back-btn');

downloadBtn.addEventListener('click', () => {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();
    doc.text('Comprobante de Descarga', 20, 20);
    doc.text('Fecha: ' + new Date().toLocaleDateString(), 20, 30);
    doc.save('comprobante.pdf');
});

backBtn.addEventListener('click', () => {
    alert('Regresando a la página anterior...');
    // Simula regreso: podrías usar history.back() en un sitio real
});