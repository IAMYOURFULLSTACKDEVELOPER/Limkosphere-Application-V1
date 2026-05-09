require('dotenv').config();
const key = process.env.VITE_GEMINI_API_KEY;

fetch(`https://generativelanguage.googleapis.com/v1beta/models/imagen-3.0-generate-001:predict?key=${key}`, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    instances: [{ prompt: 'a futuristic city' }],
    parameters: { sampleCount: 1 }
  }),
})
.then(r => r.json())
.then(console.log)
.catch(console.error);
