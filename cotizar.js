const quoteForm = document.getElementById("quote-form");
const statusMessage = document.getElementById("quote-status");

// Este archivo se carga únicamente en cotizar.html.
if (!quoteForm || !statusMessage) {
    throw new Error("Faltan elementos del formulario de cotización.");
}

function getQuoteData() {
    const formData = new FormData(quoteForm);
    return {
        name: formData.get("customerName").trim(),
        phone: formData.get("customerPhone").trim(),
        message: formData.get("message").trim()
    };
}

function encodeWhatsAppMessage(data) {
    const message = `Hola, me gustaría solicitar una cotización:\n\n` +
        `*Nombre:* ${data.name}\n` +
        `*Teléfono:* ${data.phone}\n` +
        `*Descripción:* ${data.message}`;
    return encodeURIComponent(message);
}

quoteForm.addEventListener("submit", (event) => {
    event.preventDefault();
    
    if (!quoteForm.reportValidity()) return;
    
    const data = getQuoteData();
    
    // Validación básica del teléfono
    const phone = data.phone.replace(/\D/g, "");
    if (phone.length < 10) {
        statusMessage.textContent = "Por favor escribe un teléfono válido.";
        return;
    }
    
    statusMessage.textContent = "Abriendo WhatsApp...";
    
    // Redirigir a WhatsApp con el mensaje
    const whatsappNumber = "573209162439";
    const encodedMessage = encodeWhatsAppMessage(data);
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;
    
    window.open(whatsappUrl, "_blank");
    
    // Limpiar el formulario después de un breve tiempo
    setTimeout(() => {
        quoteForm.reset();
        statusMessage.textContent = "";
    }, 500);
});
