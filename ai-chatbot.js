/*
Student Names: Kani Mariyam; Kaimalova Yasmin; Tolbasy Miras
Student IDs: 240116006; 240116073; 240116014
Course: PED 379 — Web Programming
Section: 05-P PED 379
Assignment: Midterm 2 Project
*/

'use strict';

(() => {
  // The API key lives in env.js, which is NOT committed to GitHub (see .gitignore).
  // env.js is loaded only when the page is opened locally, so the public website
  // makes no request for a file that does not exist and shows no console errors.
  const IS_LOCAL = ['localhost', '127.0.0.1', ''].includes(window.location.hostname);
  let API_KEY = '';
  let PROVIDER = 'gemini';
  let GEMINI_MODEL = 'gemini-3.5-flash-lite';
  let configPromise = null;

  function loadConfig() {
    if (configPromise) return configPromise;
    configPromise = new Promise(resolve => {
      const applyConfig = () => {
        const config = window.ENV || {};
        API_KEY = (config.AI_API_KEY || '').trim();
        PROVIDER = (config.AI_PROVIDER || 'gemini').toLowerCase();
        GEMINI_MODEL = (config.AI_MODEL || 'gemini-3.5-flash-lite').trim();
        resolve();
      };
      if (!IS_LOCAL) { resolve(); return; }
      const script = document.createElement('script');
      script.src = 'env.js';
      script.addEventListener('load', applyConfig);
      script.addEventListener('error', () => resolve());
      document.head.append(script);
    });
    return configPromise;
  }

  const aiToggle = document.querySelector('#ai-chat-toggle');
  const aiWindow = document.querySelector('#ai-chat-window');
  const aiClose = document.querySelector('#ai-chat-close');
  const aiForm = document.querySelector('#ai-chat-form');
  const aiInput = document.querySelector('#ai-chat-input');
  const aiSend = document.querySelector('#ai-chat-send');
  const aiMessages = document.querySelector('#ai-chat-messages');
  const dialogAskAi = document.querySelector('#dialog-ask-ai');
  const dialog = document.querySelector('#country-dialog');
  const aiHistory = [];

  if (!aiToggle || !aiWindow || !aiForm) return;

  function setAiChatOpen(isOpen) {
    aiWindow.hidden = !isOpen;
    aiToggle.setAttribute('aria-expanded', String(isOpen));
    if (isOpen) aiInput.focus();
  }

  function appendAiMessage(text, role) {
    const bubble = document.createElement('div');
    bubble.className = `ai-msg ${role === 'user' ? 'ai-msg-user' : 'ai-msg-bot'}`;
    if (text) bubble.textContent = text;
    aiMessages.append(bubble);
    aiMessages.scrollTop = aiMessages.scrollHeight;
    return bubble;
  }

  function buildSystemPrompt() {
    const region = document.querySelector('#region')?.value;
    const language = document.querySelector('#language')?.value;
    const budget = document.querySelector('#budget')?.value;

    let prompt = [
      'You are the Study Abroad Advisor inside the "Study Abroad Navigator" web app.',
      'Your task: answer questions about countries, universities, degree programs, tuition fees, scholarships, living costs, and student visas.',
      'Rules:',
      '- Be concise, structured, and helpful.',
      '- Reply in the same language the user writes in (Russian, English, Kazakh, etc.).',
      '- Remind students to verify exact deadlines and rules on official university websites.',
      '- Politely decline questions unrelated to education, universities, countries, or studying abroad.'
    ].join('\n');

    if (region && language) {
      prompt += `\n\nCurrent form context: Region = ${region}, Country language = ${language}${budget ? `, Monthly budget = $${budget} USD` : ''}.`;
    }
    return prompt;
  }

  async function buildHttpError(response) {
    let details = '';
    try {
      const body = await response.json();
      details = body?.error?.message || '';
    } catch (_) { /* ignore */ }
    const error = new Error(`HTTP ${response.status}`);
    error.status = response.status;
    error.details = details;
    return error;
  }

  async function askAI(question) {
    await loadConfig();
    if (!API_KEY || API_KEY.includes('PASTE_YOUR_KEY_HERE')) {
      throw new Error('MISSING_KEY');
    }

    if (PROVIDER === 'gemini') {
      aiHistory.push({ role: 'user', parts: [{ text: question }] });
      const url = `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent?key=${encodeURIComponent(API_KEY)}`;

      const response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          system_instruction: { parts: [{ text: buildSystemPrompt() }] },
          contents: aiHistory,
          generationConfig: { temperature: 0.6, maxOutputTokens: 700 }
        })
      });

      if (!response.ok) throw await buildHttpError(response);
      const data = await response.json();
      const reply = data?.candidates?.[0]?.content?.parts?.[0]?.text;
      if (!reply) throw new Error('Empty response');

      aiHistory.push({ role: 'model', parts: [{ text: reply }] });
      return reply;
    }

    // Fallback provider: Groq API
    aiHistory.push({ role: 'user', content: question });
    const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${API_KEY}`
      },
      body: JSON.stringify({
        model: 'llama-3.3-70b-versatile',
        messages: [
          { role: 'system', content: buildSystemPrompt() },
          ...aiHistory
        ],
        temperature: 0.6,
        max_tokens: 700
      })
    });

    if (!response.ok) throw await buildHttpError(response);
    const data = await response.json();
    const reply = data?.choices?.[0]?.message?.content;
    if (!reply) throw new Error('Empty response');

    aiHistory.push({ role: 'assistant', content: reply });
    return reply;
  }

  async function submitQuestion(text) {
    const trimmed = text.trim();
    if (!trimmed) return;

    appendAiMessage(trimmed, 'user');
    aiInput.value = '';
    aiInput.disabled = true;
    aiSend.disabled = true;

    document.querySelector('#ai-suggestions')?.remove();
    const pendingBubble = appendAiMessage('', 'bot');
    const typing = document.createElement('span');
    typing.className = 'ai-typing';
    typing.setAttribute('aria-label', 'Thinking');
    typing.append(document.createElement('span'), document.createElement('span'), document.createElement('span'));
    pendingBubble.append(typing);

    try {
      const answer = await askAI(trimmed);
      pendingBubble.textContent = answer;
    } catch (error) {
      console.error('AI chat error:', error, error.details || '');
      aiHistory.pop();
      pendingBubble.classList.add('ai-msg-error');
      if (error.message === 'MISSING_KEY') {
        pendingBubble.textContent = IS_LOCAL
          ? 'API key not found. Create env.js from env.example.js and add your key.'
          : 'The AI advisor is disabled on the public website because the API key is kept private. Run the project locally with env.js to use it.';
      } else if (error.status === 400 || error.status === 401 || error.status === 403) {
        pendingBubble.textContent = `The API rejected the key (${error.status}). ${error.details || 'Check AI_API_KEY in env.js.'}`;
      } else if (error.status === 429) {
        pendingBubble.textContent = 'Too many requests (429). Wait a minute and try again.';
      } else if (error.status) {
        pendingBubble.textContent = `Server error (${error.status}). ${error.details || ''}`.trim();
      } else {
        pendingBubble.textContent = 'Could not reach the AI service. Check your internet connection.';
      }
    } finally {
      aiInput.disabled = false;
      aiSend.disabled = false;
      aiInput.focus();
    }
  }

  aiToggle.addEventListener('click', () => setAiChatOpen(aiWindow.hidden));
  aiClose.addEventListener('click', () => setAiChatOpen(false));
  aiForm.addEventListener('submit', event => {
    event.preventDefault();
    submitQuestion(aiInput.value);
  });

  document.querySelectorAll('.ai-chip').forEach(chip => {
    chip.addEventListener('click', () => submitQuestion(chip.textContent));
  });

  if (dialogAskAi) {
    dialogAskAi.addEventListener('click', () => {
      const countryName = document.querySelector('#dialog-title')?.textContent?.trim() || 'this country';
      if (dialog) dialog.close();
      setAiChatOpen(true);
      submitQuestion(`Tell me about top universities, tuition costs, and student visa basics for studying in ${countryName}.`);
    });
  }

  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !aiWindow.hidden) {
      setAiChatOpen(false);
      aiToggle.focus();
    }
  });
})();