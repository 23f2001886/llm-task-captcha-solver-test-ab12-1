document.getElementById('captchaForm').addEventListener('submit', async function(event) {
    event.preventDefault();
    const url = document.getElementById('captchaUrl').value;
    const resultDiv = document.getElementById('result');
    try {
        const response = await fetch('/solve-captcha', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ url: url })
        });
        const data = await response.json();
        resultDiv.innerText = 'Solved Captcha: ' + data.solution;
    } catch (error) {
        resultDiv.innerText = 'Error solving captcha: ' + error.message;
    }
});