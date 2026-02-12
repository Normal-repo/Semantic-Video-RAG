// Configuration
const API_BASE_URL = 'http://localhost:8000';

// DOM Elements
const videoIdInput = document.getElementById('videoId');
const ingestBtn = document.getElementById('ingestBtn');
const ingestStatus = document.getElementById('ingestStatus');
const questionInput = document.getElementById('questionInput');
const chatForm = document.getElementById('chatForm');
const chatMessages = document.getElementById('chatMessages');
const loadingIndicator = document.getElementById('loadingIndicator');
const sendBtn = document.getElementById('sendBtn');

// State
let isLoading = false;
let hasIngestedVideo = false;

// Event Listeners
ingestBtn.addEventListener('click', handleIngestVideo);
chatForm.addEventListener('submit', handleAskQuestion);

// Clear initial welcome message when first interaction
questionInput.addEventListener('focus', () => {
    if (chatMessages.children.length === 1 && 
        chatMessages.firstChild.classList.contains('system-message')) {
        chatMessages.innerHTML = '';
    }
});

/**
 * Handle video ingestion
 */
async function handleIngestVideo() {
    const youtubeLink = videoIdInput.value.trim();

    if (!youtubeLink) {
        showStatus('Please enter a YouTube link', 'error');
        return;
    }

    if (isLoading) return;

    try {
        isLoading = true;
        ingestBtn.disabled = true;
        showStatus('Ingesting video...', 'info');
        showLoading(true);

        const response = await fetch(`${API_BASE_URL}/ingest_video_link`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ link: youtubeLink }),
        });

        if (!response.ok) {
            try {
                const errorData = await response.json();
                const detail = errorData.detail || errorData.message || JSON.stringify(errorData);
                throw new Error(String(detail));
            } catch (parseError) {
                throw new Error(`Server error: ${response.status} ${response.statusText}`);
            }
        }

        const data = await response.json();
        hasIngestedVideo = true;
        showStatus('✅ Video ingested successfully!', 'success');
        videoIdInput.value = '';
        questionInput.focus();

        // Add system message to chat
        addMessage(`Video added to knowledge base. You can now ask questions about it!`, 'system-message');
    } catch (error) {
        console.error('Error:', error);
        const errorMsg = error instanceof Error ? error.message : String(error);
        showStatus(`❌ Error: ${errorMsg} Maybe video doesnt not have english subtitles`, 'error' );
    } finally {
        isLoading = false;
        ingestBtn.disabled = false;
        showLoading(false);
    }
}

/**
 * Handle asking a question
 */
async function handleAskQuestion(e) {
    e.preventDefault();

    const question = questionInput.value.trim();

    if (!question) {
        return;
    }

    if (isLoading) return;

    if (!hasIngestedVideo) {
        showStatus('⚠️ Please ingest a video first!', 'info');
        addMessage('Please ingest a video first by entering a Video ID in the left panel.', 'system-message');
        return;
    }

    try {
        isLoading = true;
        sendBtn.disabled = true;
        questionInput.disabled = true;
        showLoading(true);

        // Add user message to chat
        addMessage(question, 'user');
        questionInput.value = '';

        // Send question to API
        
        const response = await fetch(`${API_BASE_URL}/ask_question`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ query: question }),
        });

        if (!response.ok) {
            try {
                const errorData = await response.json();
                const detail = errorData.detail || errorData.message || JSON.stringify(errorData);
                throw new Error(String(detail));
            } catch (parseError) {
                throw new Error(`Server error: ${response.status} ${response.statusText}`);
            }
        }

        const data = await response.json();
        const answer = data.answer;

        // Add assistant message to chat
        addMessage(answer, 'assistant');
    } catch (error) {
        console.error('Error:', error);
        const errorMsg = error instanceof Error ? error.message : String(error);
        addMessage(`❌ Error: ${errorMsg}`, 'system-message');
    } finally {
        isLoading = false;
        sendBtn.disabled = false;
        questionInput.disabled = false;
        showLoading(false);
        questionInput.focus();
    }
}

/**
 * Add message to chat
 */
function addMessage(content, role = 'assistant') {
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${role}`;

    const contentDiv = document.createElement('div');
    contentDiv.className = 'message-content';

    // Parse content as markdown (basic support)
    contentDiv.innerHTML = parseContent(content);

    messageDiv.appendChild(contentDiv);
    chatMessages.appendChild(messageDiv);

    // Scroll to bottom
    scrollToBottom();
}

/**
 * Parse content (basic markdown support)
 */
function parseContent(content) {
    let html = content
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/\n/g, '<br>');

    // Bold
    html = html.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
    // Italic
    html = html.replace(/\*(.*?)\*/g, '<em>$1</em>');
    // Code
    html = html.replace(/`(.*?)`/g, '<code style="background: rgba(99, 102, 241, 0.2); padding: 2px 6px; border-radius: 4px;">$1</code>');

    return html;
}

/**
 * Show/hide loading indicator
 */
function showLoading(show) {
    if (show) {
        loadingIndicator.classList.remove('hidden');
    } else {
        loadingIndicator.classList.add('hidden');
    }
}

/**
 * Show status message
 */
function showStatus(message, type = 'info') {
    ingestStatus.textContent = message;
    ingestStatus.className = `status-message show ${type}`;

    // Auto-hide after 5 seconds
    setTimeout(() => {
        if (type !== 'error') {
            ingestStatus.classList.remove('show');
        }
    }, 5000);
}

/**
 * Scroll chat to bottom
 */
function scrollToBottom() {
    setTimeout(() => {
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }, 100);
}

/**
 * CORS Proxy Setup (if needed)
 * If you get CORS errors, uncomment the CORS middleware in your FastAPI app
 */

// Optional: Add keyboard shortcuts
document.addEventListener('keydown', (e) => {
    // Ctrl+Enter to send message
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter' && document.activeElement === questionInput) {
        chatForm.dispatchEvent(new Event('submit'));
    }

    // Focus on input with Ctrl+K
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        questionInput.focus();
    }
});

// Check backend connectivity on load
window.addEventListener('load', async () => {
    try {
        const response = await fetch(`${API_BASE_URL}/docs`, { method: 'HEAD' });
        if (response.ok) {
            console.log('✅ Backend is connected');
        }
    } catch (error) {
        console.warn('⚠️ Backend might not be running. Make sure FastAPI is running on http://localhost:8000');
        addMessage(
            '⚠️ Could not connect to the backend. Make sure your FastAPI server is running on http://localhost:8000',
            'system-message'
        );
    }
});
