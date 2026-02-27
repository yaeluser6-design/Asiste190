// Inicializar iconos de Lucide
lucide.createIcons();

function abrirEscaneo() {
    const modal = document.getElementById('scanner-modal');
    const text = document.getElementById('scan-text');
    const subtext = document.getElementById('scan-subtext');
    
    modal.style.display = 'flex';
    text.innerText = "Escaneando Rostro...";
    text.classList.remove('text-green-500');
    subtext.innerText = "Buscando en base de datos CBTis 190";

    // Simulación de éxito después de 2.5 segundos
    setTimeout(() => {
        text.innerText = "¡IDENTIDAD CONFIRMADA!";
        text.classList.add('text-green-500');
        subtext.innerText = "Alumno: Registro Exitoso - 08:00 AM";
        
        // Cerrar automáticamente tras el éxito
        setTimeout(cerrarEscaneo, 2000);
    }, 2500);
}

function cerrarEscaneo() {
    document.getElementById('scanner-modal').style.display = 'none';
}