const btn = document.getElementById('predictBtn');
const resultDiv = document.getElementById('result');
const loadingDiv = document.getElementById('loading');
const errorDiv = document.getElementById('error');

btn.addEventListener('click', async () => {
    // UI Reset
    resultDiv.classList.add('hidden');
    errorDiv.classList.add('hidden');
    loadingDiv.classList.remove('hidden');
    btn.disabled = true;

    try {
        // Llamada al Orquestador (Puerto 8080 expuesto en tu Mac)
        const response = await fetch('http://localhost:8080/run', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({}) // Body vacío según contrato MVP
        });

        if (!response.ok) throw new Error('Error en la comunicación');

        const data = await response.json();

        // Mostrar datos
        document.getElementById('predictionValue').textContent = data.prediction.toFixed(2);
        document.getElementById('timestamp').textContent = new Date(data.timestamp).toLocaleString();
        document.getElementById('predId').textContent = data.predictionId;

        resultDiv.classList.remove('hidden');

    } catch (err) {
        errorDiv.textContent = `Error: ${err.message}. ¿Está encendido el orquestador?`;
        errorDiv.classList.remove('hidden');
    } finally {
        loadingDiv.classList.add('hidden');
        btn.disabled = false;
    }
});