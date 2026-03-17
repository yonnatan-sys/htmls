document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('diagnostic-form');
    const submitBtn = document.getElementById('submitBtn');
    const statusMessage = document.getElementById('statusMessage');

    form.addEventListener('submit', (e) => {
        // Prevent default submission just long enough to run our custom logic
        e.preventDefault();

        const firstName = document.getElementById('firstName').value.trim();
        const lastName = document.getElementById('lastName').value.trim();
        const idNumber = document.getElementById('idNumber').value.trim();

        if (!firstName || !lastName || !idNumber) {
            alert('Por favor, complete los nombres, apellidos y número de cédula.');
            return;
        }

        // Change button state
        submitBtn.disabled = true;
        submitBtn.innerHTML = 'Enviando... ⏳';
        statusMessage.style.color = 'var(--text-main)';
        statusMessage.textContent = 'Guardando respaldo y enviando al correo, un momento...';

        const formData = new FormData(form);

        // --- 1. BACKUP: GENERATE LOCAL TXT FILE ---
        // Just in case internet fails
        let textContent = `--- RESULTADOS DE LA PRUEBA DIAGNÓSTICA (INTEGRAL) ---\n\n`;
        textContent += `Fecha y Hora: ${new Date().toLocaleString('es-CO')}\n`;
        textContent += `Nombres: ${firstName}\n`;
        textContent += `Apellidos: ${lastName}\n`;
        textContent += `C.C.: ${idNumber}\n\n`;

        textContent += `--- PARTE TEÓRICA 1: Saberes y Miedos Iniciales ---\n`;
        textContent += `1. Miedo/Inseguridad: ${formData.get('1_MiedoInseguridad') || 'No respondió'}\n`;
        textContent += `2. Frecuencia Uso: ${formData.get('2_FrecuenciaUso') || 'No respondió'}\n`;
        textContent += `3. Meta Aprendizaje: ${formData.get('3_MetaAprendizaje') || 'No respondió'}\n`;
        textContent += `4. Mensaje Desconocido: ${formData.get('4_MensajeDesconocido') || 'No respondió'}\n`;
        textContent += `5. Uso WhatsApp: ${formData.get('5_UsoWhatsApp') || 'No respondió'}\n`;
        textContent += `6. Experiencia Previa: ${formData.get('6_ExperienciaPrevia') || 'No respondió'}\n\n`;

        textContent += `--- PARTE TEÓRICA 2: Criterio Avanzado ---\n`;
        textContent += `7. Conexión Wi-Fi: ${formData.get('7_WiFi') || 'No respondió'}\n`;
        textContent += `8. Almacenamiento: ${formData.get('8_Almacenamiento') || 'No respondió'}\n`;
        textContent += `9. Seguridad/Estafas: ${formData.get('9_SeguridadAvanzada') || 'No respondió'}\n`;
        textContent += `10. Trámites Correo: ${formData.get('10_TramitesCorreo') || 'No respondió'}\n`;
        textContent += `11. Uso GPS/Ubicación: ${formData.get('11_GPSUbicacion') || 'No respondió'}\n`;
        textContent += `12. Inteligencia Artificial: ${formData.get('12_InteligenciaArtificial') || 'No respondió'}\n\n`;

        textContent += `--- PARTE PRÁCTICA: Evaluación Observacional ---\n`;
        textContent += `13. Gestión Dispositivo: ${formData.get('13_GestiónDispositivo') || 'No respondió'}\n`;
        textContent += `14. Contactos WhatsApp: ${formData.get('14_ContactosWhatsApp') || 'No respondió'}\n`;
        textContent += `15. Navegación Web: ${formData.get('15_Navegación') || 'No respondió'}\n`;
        textContent += `16. Correo Electrónico: ${formData.get('16_Correo') || 'No respondió'}\n`;
        textContent += `17. Multimedia/Archivos: ${formData.get('17_Multimedia') || 'No respondió'}\n`;
        textContent += `18. Búsqueda YouTube: ${formData.get('18_YouTube') || 'No respondió'}\n\n`;
        textContent += `-------------------------------------------\n`;

        // Create Blob and Download
        try {
            const blob = new Blob([textContent], { type: 'text/plain;charset=utf-8' });
            const a = document.createElement('a');
            const fileName = `Diagnostico_${firstName.replace(/\s+/g, '_')}_${lastName.replace(/\s+/g, '_')}_${idNumber}.txt`;

            a.href = URL.createObjectURL(blob);
            a.download = fileName;
            a.style.display = 'none';
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            URL.revokeObjectURL(a.href);
        } catch (error) {
            console.error("No se pudo generar el archivo local: ", error);
        }

        // --- 2. FORMSUBMIT: TRADITIONAL NAVIGATIONAL SUBMISSION ---
        // This guarantees the browser genuinely submits the form to FormSubmit's server
        // so you get the email activation notification precisely the first time, 
        // bypassing any silent cross-origin AJAX blocks.
        setTimeout(() => {
            form.submit();
        }, 1000); // Small 1-second delay to ensure the browser registers the file download first
    });
});
