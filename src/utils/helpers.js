export const getInitials = (name = '') =>
  name.split(' ').map(w => w[0]).join('').substring(0, 2).toUpperCase()

export const getLetterGrade = (score) => {
  if (score >= 70) return { letter: 'A', color: 'success' }
  if (score >= 60) return { letter: 'B', color: 'info' }
  if (score >= 50) return { letter: 'C', color: 'gold' }
  if (score >= 40) return { letter: 'D', color: 'muted' }
  return { letter: 'F', color: 'danger' }
}

export const formatDate = (dateStr) => {
  if (!dateStr) return 'N/A'
  return new Date(dateStr).toLocaleDateString('en-GB', {
    day: 'numeric', month: 'short', year: 'numeric'
  })
}

export const getTodayKey = () => {
  const d = new Date().getDay()
  return ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'][d]
}

export const getGpaColor = (gpa) => {
  if (gpa >= 3.5) return 'var(--success)'
  if (gpa >= 2.0) return 'var(--gold)'
  return 'var(--danger)'
}

export const claudeApiCall = async (messages, systemPrompt) => {
  const apiKey = import.meta.env.VITE_CLAUDE_API_KEY
  if (!apiKey) throw new Error('Claude API key missing in .env')
  
  const response = await fetch('/api/anthropic/messages', {
    method: 'POST',
    headers: { 
      'Content-Type': 'application/json',
      'x-api-key': apiKey,
      'anthropic-version': '2023-06-01'
    },
    body: JSON.stringify({
      model: 'claude-3-5-sonnet-20240620',
      max_tokens: 1000,
      system: systemPrompt,
      messages: messages.map(m => {
        let content = m.content;
        if (m.apiContent) {
          content = m.apiContent.map(part => {
            if (part.type === 'image') {
              return {
                type: 'image',
                source: {
                  type: 'base64',
                  media_type: part.mimeType,
                  data: part.data
                }
              }
            }
            return { type: 'text', text: part.text }
          });
        }
        return { role: m.role, content }
      }),
    }),
  })
  
  if (!response.ok) {
    const err = await response.json().catch(() => ({}))
    console.error('Claude API Error:', err)
    throw new Error('Claude API error')
  }
  
  const data = await response.json()
  return data.content?.[0]?.text || 'Sorry, I could not respond right now.'
}

export const geminiApiCall = async (messages, systemPrompt) => {
  const apiKey = import.meta.env.VITE_GEMINI_API_KEY
  if (!apiKey) throw new Error('Gemini API key missing in .env')

  // Convert messages from OpenAI/Claude format (role: user/assistant) to Gemini format (role: user/model)
  const formattedMessages = messages.map(m => {
    let parts = [{ text: m.content }];
    if (m.apiContent) {
      parts = m.apiContent.map(part => {
        if (part.type === 'image') {
          return {
            inlineData: {
              mimeType: part.mimeType,
              data: part.data
            }
          }
        }
        return { text: part.text }
      });
    }
    return {
      role: m.role === 'assistant' ? 'model' : 'user',
      parts
    }
  })

  const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      systemInstruction: { parts: [{ text: systemPrompt }] },
      contents: formattedMessages,
      generationConfig: { maxOutputTokens: 1000 }
    }),
  })
  
  if (!response.ok) {
    const err = await response.json().catch(() => ({}))
    console.error('Gemini API Error:', err)
    throw new Error('Gemini API error')
  }
  
  const data = await response.json()
  return data.candidates?.[0]?.content?.parts?.[0]?.text || 'Sorry, I could not respond right now.'
}

export const geminiImageApiCall = async (prompt) => {
  // Using Pollinations AI as a reliable, free fallback for image generation
  // since Gemini Imagen 3 requires a paid tier.
  const encodedPrompt = encodeURIComponent(prompt);
  const seed = Math.floor(Math.random() * 100000000);
  return `https://image.pollinations.ai/prompt/${encodedPrompt}?seed=${seed}&nologo=true`;
}
