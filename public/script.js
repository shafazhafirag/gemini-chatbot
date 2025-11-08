const form = document.getElementById('chat-form');
const userInput = document.getElementById('user-input');
const chatBox = document.getElementById('chat-box');

form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const userMessage = userInput.value.trim();

    if (userMessage) {
        addMessageToChatBox('user', userMessage);
        userInput.value = '';
        showThinkingMessage();

        try {
            const response = await fetch('/api/chat', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    messages: [{ role: 'user', text: userMessage }],
                }),
            });

            if (!response.ok) {
                throw new Error('Failed to get response from server.');
            }

            const data = await response.json();
            removeThinkingMessage();

            if (data.result) {
                addMessageToChatBox('bot', data.result);
            } else {
                addMessageToChatBox('bot', 'Sorry, no response received.');
            }
        } catch (error) {
            console.error('Error:', error);
            removeThinkingMessage();
            addMessageToChatBox('bot', error.message);
        }
    }
});

function addMessageToChatBox(role, text) {
    const messageElement = document.createElement('div');
    messageElement.classList.add('message', `${role}-message`);
    messageElement.textContent = text;
    chatBox.appendChild(messageElement);
    chatBox.scrollTop = chatBox.scrollHeight;
}

function showThinkingMessage() {
    const thinkingMessage = document.createElement('div');
    thinkingMessage.id = 'thinking-message';
    thinkingMessage.classList.add('message', 'bot-message');
    thinkingMessage.textContent = 'Thinking...';
    chatBox.appendChild(thinkingMessage);
    chatBox.scrollTop = chatBox.scrollHeight;
}

function removeThinkingMessage() {
    const thinkingMessage = document.getElementById('thinking-message');
    if (thinkingMessage) {
        chatBox.removeChild(thinkingMessage);
    }
}