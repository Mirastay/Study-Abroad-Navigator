/*
Student Names: Kani Mariyam; Kaimalova Yasmin; Tolbasy Miras
Student IDs: 240116006; 240116073; 240116014
Course: PED 379 — Web Programming
Section: 05-P PED 379
Assignment: Midterm 2 Project
*/

'use strict';

(() => {
  // Set this to the deployed Vercel URL for GitHub Pages and Live Server.
  const BACKEND_URL = 'https://study-abroad-navigator-blush.vercel.app/api/chat';
  const endpoint = window.location.hostname.endsWith('.vercel.app')
    ? '/api/chat' : BACKEND_URL;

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
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ question, history: aiHistory.slice(-8) })
    });
    if (!response.ok) throw await buildHttpError(response);
    const data = await response.json();
    if (!data.reply) throw new Error('Empty response');
    aiHistory.push({ role: 'user', text: question }, { role: 'model', text: data.reply });
    return data.reply;
  }

  async function submitQuestion(text) {
    const trimmed = text.trim();
    if (!trimmed || aiSend.disabled) return;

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
      if (error.status === 400) {
        pendingBubble.textContent = 'Please enter a valid question (maximum 1000 characters).';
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