// Aquí puedes agregar la lógica que necesites en todas las páginas
document.addEventListener('DOMContentLoaded', () => {
    console.log("Sitio cargado correctamente");
});

// Objeto de recomendaciones (Mantenemos tus 27 llaves originales intactas)
const recomendaciones = {
    "Déficit-Bueno-Límite": "Al finalizar el mes, estás gastando más de lo que ingresa. Aunque tienes buen ahorro y deuda manejable, no es sostenible. Prioriza reducir gastos. Considera usar parte del ahorro para cubrir el déficit mientras ajustas tus finanzas.",
    "Déficit-Bueno-Sano": "Tienes déficit. Aunque tu ahorro es bueno y deuda sana, el déficit mensual es peligroso. Evalúa y recorta gastos inmediatamente antes de que afecte tu estabilidad.",
    "Déficit-Bueno-Sobre endeudamiento": "Tienes déficit y deuda alta. Es necesario detener las fugas. Aplica la estrategia de 'bola de nieve' para las deudas y reduce gastos drásticamente.",
    "Déficit-Ideal-Límite": "Tienes déficit pero excelente ahorro. Es importante abordar ese déficit reduciendo gastos antes de que tu capacidad de ahorro se agote.",
    "Déficit-Ideal-Sano": "Tienes déficit a pesar de una gran capacidad de ahorro. No es coherente ahorrar mientras generas déficit. Usa tu capacidad de ahorro para cubrir el déficit y reevalúa tus gastos.",
    "Déficit-Ideal-Sobre endeudamiento": "Déficit con deuda alta. Aprovecha tu capacidad de ahorro para eliminar el déficit y aplica estrategias de pago de deuda como la bola de nieve.",
    "Déficit-Moderado/Nulo-Límite": "Tienes déficit y ahorro insuficiente. Debes revisar tus gastos y controlarlos. Fortalecer el ahorro es tu prioridad una vez cierres la brecha del déficit.",
    "Déficit-Moderado/Nulo-Sano": "Déficit con ahorro insuficiente. Es fundamental realizar una revisión minuciosa de gastos y liberarlos para construir una base de ahorro.",
    "Déficit-Moderado/Nulo-Sobre endeudamiento": "Situación crítica. Déficit, ahorro nulo y deuda alta. Prioriza reducir gastos y usar estrategias de pago de deudas de inmediato.",
    "Nivelado-Bueno-Límite": "Estás nivelado. Tienes buen ahorro y deuda manejable. Revisa tus deudas y busca reducirlas ligeramente para mayor tranquilidad.",
    "Nivelado-Bueno-Sano": "Presupuesto equilibrado, buen ahorro y deuda sana. Tus finanzas están estables. Busca reducir gastos para convertir ese ahorro en inversión.",
    "Nivelado-Bueno-Sobre endeudamiento": "Presupuesto equilibrado pero deuda alta. Necesitas reducir tus deudas agresivamente utilizando estrategias de pago acelerado.",
    "Nivelado-Ideal-Límite": "Estás nivelado con ahorro ideal. Gestiona tus deudas y considera usar una porción de tu ahorro para liquidar deudas que no te beneficien.",
    "Nivelado-Ideal-Sano": "Finanzas estables y saludables. Con tu capacidad de ahorro, es un momento excelente para estudiar opciones de inversión de bajo riesgo y alta liquidez.",
    "Nivelado-Ideal-Sobre endeudamiento": "Equilibrado pero con deuda alta. Usa parte del ahorro para abordar las deudas más pequeñas primero (estrategia bola de nieve).",
    "Nivelado-Moderado/Nulo-Límite": "Equilibrado pero ahorro bajo. Debes reducir gastos para destinar más dinero al ahorro. Tus deudas son manejables, mantén el control.",
    "Nivelado-Moderado/Nulo-Sano": "Equilibrado pero ahorro insuficiente. Analiza tus gastos. Reducirlos te permitirá fortalecer tu ahorro.",
    "Nivelado-Moderado/Nulo-Sobre endeudamiento": "Equilibrado pero con deuda alta y ahorro bajo. Reduce gastos y destina ese excedente al pago de deudas.",
    "Superavit-Bueno-Límite": "¡Superávit! Tienes buen ahorro y deuda manejable. Considera destinar parte del excedente a reducir la deuda.",
    "Superavit-Bueno-Sano": "Finanzas saludables. Tienes superávit, buen ahorro y deuda sana. Es momento ideal para invertir: asesórate y busca instrumentos de riesgo bajo y alta liquidez.",
    "Superavit-Bueno-Sobre endeudamiento": "Superávit y buen ahorro, pero deuda alta. Usa el excedente para reducir deudas agresivamente sin tocar tus ahorros.",
    "Superavit-Ideal-Límite": "Tienes excedente, ahorro ideal y deuda manejable. Paga deudas poco beneficiosas usando el excedente y mantén tu ahorro intacto.",
    "Superavit-Ideal-Sano": "Escenario óptimo. Finanzas sólidas. Puedes comenzar a gestionar un portafolio de inversiones bajo los principios de asesoría profesional.",
    "Superavit-Ideal-Sobre endeudamiento": "Superávit y ahorro ideal, pero deuda alta. Es vital reducir la deuda. Aplica la estrategia de bola de nieve.",
    "Superavit-Moderado/Nulo-Límite": "Tienes superávit pero poco ahorro. Destina la totalidad de tu excedente a fortalecer tu ahorro para hacerlo más robusto.",
    "Superavit-Moderado/Nulo-Sano": "Superávit pero poco ahorro. Destina el excedente al ahorro y considera buscar nuevas fuentes de ingresos. Puedes explorar inversiones de bajo riesgo.",
    "Superavit-Moderado/Nulo-Sobre endeudamiento": "Tienes superávit pero deuda alta y poco ahorro. No es sostenible. Usa el superávit primero para reducir deudas y luego para construir ahorro."
};

// Configuración de colores del Semáforo según tu escala solicitada
const semaforoConfig = {
    "Excelente": { color: "#22c55e", texto: "Excelente" }, // Verde
    "Bueno":     { color: "#eab308", texto: "Bueno" },     // Amarillo
    "Riesgo":    { color: "#f97316", texto: "Riesgo" },    // Naranja
    "Critico":   { color: "#ef4444", texto: "Crítico" }    // Rojo
};

// Mapeo técnico de las 27 combinaciones asignadas del peor al mejor escenario financiero
const mapeoSemaforo = {
    // --- ESCENARIOS CRÍTICOS (Rojo) ---
    "Déficit-Moderado/Nulo-Sobre endeudamiento": "Critico",
    "Déficit-Bueno-Sobre endeudamiento": "Critico",
    "Déficit-Ideal-Sobre endeudamiento": "Critico",
    "Déficit-Moderado/Nulo-Límite": "Critico",
    "Déficit-Moderado/Nulo-Sano": "Critico",
    "Déficit-Bueno-Límite": "Critico",

    // --- ESCENARIOS EN RIESGO (Naranja) ---
    "Déficit-Ideal-Límite": "Riesgo",
    "Déficit-Bueno-Sano": "Riesgo",
    "Déficit-Ideal-Sano": "Riesgo",
    "Nivelado-Moderado/Nulo-Sobre endeudamiento": "Riesgo",
    "Nivelado-Bueno-Sobre endeudamiento": "Riesgo",
    "Nivelado-Ideal-Sobre endeudamiento": "Riesgo",
    "Superavit-Moderado/Nulo-Sobre endeudamiento": "Riesgo",

    // --- ESCENARIOS BUENOS (Amarillo) ---
    "Nivelado-Moderado/Nulo-Límite": "Bueno",
    "Nivelado-Moderado/Nulo-Sano": "Bueno",
    "Nivelado-Bueno-Límite": "Bueno",
    "Nivelado-Ideal-Límite": "Bueno",
    "Superavit-Moderado/Nulo-Límite": "Bueno",
    "Superavit-Bueno-Sobre endeudamiento": "Bueno",
    "Superavit-Ideal-Sobre endeudamiento": "Bueno",
    "Superavit-Moderado/Nulo-Sano": "Bueno",

    // --- ESCENARIOS EXCELENTES (Verde) ---
    "Nivelado-Bueno-Sano": "Excelente",
    "Nivelado-Ideal-Sano": "Excelente",
    "Superavit-Bueno-Límite": "Excelente",
    "Superavit-Ideal-Límite": "Excelente",
    "Superavit-Bueno-Sano": "Excelente",
    "Superavit-Ideal-Sano": "Excelente"
};

function formatearMoneda(input) {
    let val = input.value.replace(/\D/g, "");
    if (val === "") { input.value = ""; return; }
    input.value = "$ " + parseInt(val).toLocaleString('es-CO');
}

function obtenerValor(id) {
    return parseFloat(document.getElementById(id).value.replace(/\D/g, "")) || 0;
}

function calcularSalud() {
    const ing = obtenerValor('ingresos');
    const gas = obtenerValor('gastos');
    const aho = obtenerValor('ahorro');
    const deu = obtenerValor('deuda');

    if (ing <= 0 || gas <= 0) { alert("Ingresos y Gastos son obligatorios."); return; }

    const flujo = ing - (gas + aho + deu);
    const pctAhorro = (aho / ing) * 100;
    const pctDeuda = (deu / ing) * 100;

    // Clasificaciones originales
    const catFlujo = flujo < 0 ? "Déficit" : (flujo > 0 ? "Superavit" : "Nivelado");
    const catAhorro = pctAhorro >= 10 ? "Bueno" : (pctAhorro > 0 ? "Ideal" : "Moderado/Nulo");
    const catDeuda = pctDeuda < 30 ? "Sano" : (pctDeuda <= 40 ? "Límite" : "Sobre endeudamiento");

    // Generar la llave única
    const key = `${catFlujo}-${catAhorro}-${catDeuda}`;
    let mensaje = recomendaciones[key] || "Revisa tus hábitos financieros básicos.";

    if (catFlujo !== "Déficit") {
        mensaje += " Recuerda: es fundamental contar con un colchón de emergencia de 3 a 6 meses de salario.";
    }

    // Obtener el estado del semáforo para la combinación actual
    const estadoAsignado = mapeoSemaforo[key] || "Bueno"; // Fallback por seguridad
    const semaforo = semaforoConfig[estadoAsignado];

    // Renderizar el HTML dinámico con el diseño del semáforo aplicado
    const resultadoDiv = document.getElementById('resultado');
    const textoResumenDiv = document.getElementById('textoResumen');

    textoResumenDiv.innerHTML = `
        <div style="display: flex; align-items: center; justify-content: center; gap: 10px; margin-bottom: 20px; padding: 12px; background: #ffffff; border-radius: 8px; box-shadow: inset 0 0 5px rgba(0,0,0,0.05);">
            <span style="display: inline-block; width: 16px; height: 16px; border-radius: 50%; background-color: ${semaforo.color};"></span>
            <strong style="font-size: 1.15rem; color: ${semaforo.color}; text-transform: uppercase; letter-spacing: 0.5px;">Estado: ${semaforo.texto}</strong>
        </div>
        <p style="text-align: justify; font-size: 0.95rem; color: #334155; line-height: 1.6; margin: 0;">${mensaje}</p>
    `;

    resultadoDiv.style.display = 'block';
    
    // Desplazamiento automático suave hacia la sección de resultados abajo
    resultadoDiv.scrollIntoView({ behavior: 'smooth' });
}

function generarPDF() {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();
    doc.text("Reporte Salud Financiera", 20, 20);
    const text = document.getElementById('textoResumen').innerText;
    doc.text(doc.splitTextToSize(text, 170), 20, 40);
    doc.save("Mi_Salud_Financiera.pdf");
}

let chartInversion; // Variable global para controlar el gráfico

function calcularInversion() {
    const inicial = obtenerValor('inicial');
    const aporte = obtenerValor('aporte');
    const tasa = parseFloat(document.getElementById('tasa').value) / 100 / 12;
    const años = parseInt(document.getElementById('años').value);
    
    if (!inicial || !años) return alert("Por favor completa los campos.");

    let meses = años * 12;
    let balance = inicial;
    let datosGrafico = [];

    for (let i = 1; i <= meses; i++) {
        balance = (balance + aporte) * (1 + tasa);
        if (i % 12 === 0) datosGrafico.push(Math.round(balance));
    }

    document.getElementById('resultadoInversion').style.display = 'block';
    
    const ctx = document.getElementById('graficoInversion').getContext('2d');
    new Chart(ctx, {
        type: 'line',
        data: {
            labels: Array.from({length: años}, (_, i) => `Año ${i+1}`),
            datasets: [{ label: 'Capital Final', data: datosGrafico, borderColor: '#2563eb' }]
        }
    });
}