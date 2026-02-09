// WebSocket Connection
const socket = io();

// DOM Elements
const announcementText = document.getElementById('announcementText');
const charCount = document.getElementById('charCount');
const langCount = document.getElementById('langCount');
const broadcastBtn = document.getElementById('broadcastBtn');
const successMessage = document.getElementById('successMessage');
const errorMessage = document.getElementById('errorMessage');
const errorText = document.getElementById('errorText');
const statusBar = document.getElementById('statusBar');
const statusIndicator = document.getElementById('statusIndicator');
const statusText = document.getElementById('statusText');
const totalBroadcasts = document.getElementById('totalBroadcasts');
const lastBroadcast = document.getElementById('lastBroadcast');

// Stats
let broadcastCount = 0;

// Connection Status
socket.on('connect', () => {
    console.log('✅ Connected to PA System');
    statusBar.classList.add('connected');
    statusIndicator.textContent = '🟢';
    statusText.textContent = 'Connected';
});

socket.on('disconnect', () => {
    console.log('❌ Disconnected from PA System');
    statusBar.classList.remove('connected');
    statusBar.classList.add('disconnected');
    statusIndicator.textContent = '🔴';
    statusText.textContent = 'Disconnected';
});

socket.on('connection_status', (data) => {
    console.log('Connection status:', data);
});

// Character Counter
announcementText.addEventListener('input', () => {
    const count = announcementText.value.length;
    charCount.textContent = count;

    if (count > 500) {
        charCount.style.color = '#dc3545';
    } else {
        charCount.style.color = '#666';
    }
});

// Language Counter
document.querySelectorAll('input[name="language"]').forEach(checkbox => {
    checkbox.addEventListener('change', updateLanguageCount);
});

function updateLanguageCount() {
    const checked = document.querySelectorAll('input[name="language"]:checked').length;
    langCount.textContent = checked;
}

// Broadcast Announcement
broadcastBtn.addEventListener('click', () => {
    const text = announcementText.value.trim();

    if (!text) {
        showError('Please enter an announcement text');
        return;
    }

    const priority = document.querySelector('input[name="priority"]:checked').value;
    const languages = Array.from(document.querySelectorAll('input[name="language"]:checked'))
        .map(cb => cb.value);
    const location = document.getElementById('locationSelect').value;

    if (languages.length === 0) {
        showError('Please select at least one language');
        return;
    }

    // Disable button during broadcast
    broadcastBtn.disabled = true;
    broadcastBtn.innerHTML = '<span class="btn-icon">⏳</span><span>Broadcasting...</span>';

    // Hide previous messages
    successMessage.style.display = 'none';
    errorMessage.style.display = 'none';

    // Emit broadcast event
    socket.emit('broadcast_announcement', {
        text: text,
        priority: priority,
        languages: languages,
        location: location
    });

    console.log('📢 Broadcasting:', { text, priority, languages, location });
});

// Broadcast Success
socket.on('broadcast_success', (data) => {
    console.log('✅ Broadcast successful:', data);

    // Show success message
    successMessage.style.display = 'block';

    // Update stats
    broadcastCount++;
    totalBroadcasts.textContent = broadcastCount;
    lastBroadcast.textContent = new Date().toLocaleTimeString();

    // Clear form
    announcementText.value = '';
    charCount.textContent = '0';

    // Re-enable button
    broadcastBtn.disabled = false;
    broadcastBtn.innerHTML = '<span class="btn-icon">📢</span><span>Broadcast Announcement</span>';

    // Hide success message after 3 seconds
    setTimeout(() => {
        successMessage.style.display = 'none';
    }, 3000);
});

// Error Handling
socket.on('error', (data) => {
    console.error('❌ Error:', data);
    showError(data.message);

    // Re-enable button
    broadcastBtn.disabled = false;
    broadcastBtn.innerHTML = '<span class="btn-icon">📢</span><span>Broadcast Announcement</span>';
});

function showError(message) {
    errorText.textContent = message;
    errorMessage.style.display = 'block';

    setTimeout(() => {
        errorMessage.style.display = 'none';
    }, 5000);
}

// Copy URL Function
function copyUrl() {
    const url = document.getElementById('clientUrl').textContent;
    navigator.clipboard.writeText(url).then(() => {
        alert('✅ URL copied to clipboard!');
    }).catch(err => {
        console.error('Failed to copy:', err);
        alert('❌ Failed to copy URL');
    });
}

// Keyboard Shortcuts
document.addEventListener('keydown', (e) => {
    // Ctrl+Enter to broadcast
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
        e.preventDefault();
        broadcastBtn.click();
    }
});

// Auto-save draft to localStorage
announcementText.addEventListener('input', () => {
    localStorage.setItem('draft_announcement', announcementText.value);
});

// Load draft on page load
window.addEventListener('load', () => {
    const draft = localStorage.getItem('draft_announcement');
    if (draft) {
        announcementText.value = draft;
        charCount.textContent = draft.length;
    }
});

// ========================================
// SPEECH-TO-TEXT FUNCTIONALITY
// ========================================

const recordBtn = document.getElementById('recordBtn');
const recordingStatus = document.getElementById('recordingStatus');
const recordingTime = document.getElementById('recordingTime');
const transcriptionPreview = document.getElementById('transcriptionPreview');
const transcriptionText = document.getElementById('transcriptionText');
const useTranscriptionBtn = document.getElementById('useTranscription');

let recognition = null;
let isRecording = false;
let recordingStartTime = null;
let recordingTimer = null;
let finalTranscript = '';
let interimTranscript = '';

// Check if browser supports Speech Recognition
if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    recognition = new SpeechRecognition();

    // Configure recognition
    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.lang = 'en-US';
    recognition.maxAlternatives = 1;

    // Recognition event handlers
    recognition.onstart = () => {
        console.log('🎤 Speech recognition started');
        isRecording = true;
        recordBtn.classList.add('recording');
        recordBtn.innerHTML = '<span class="record-icon">⏹️</span><span class="record-text">Stop</span>';
        recordingStatus.style.display = 'flex';
        transcriptionPreview.style.display = 'block';

        // Start timer
        recordingStartTime = Date.now();
        recordingTimer = setInterval(updateRecordingTime, 1000);

        finalTranscript = '';
        interimTranscript = '';
        transcriptionText.textContent = 'Listening...';
    };

    recognition.onresult = (event) => {
        interimTranscript = '';

        for (let i = event.resultIndex; i < event.results.length; i++) {
            const transcript = event.results[i][0].transcript;

            if (event.results[i].isFinal) {
                finalTranscript += transcript + ' ';
            } else {
                interimTranscript += transcript;
            }
        }

        // Display transcription
        const displayText = finalTranscript + (interimTranscript ? `<span class="interim">${interimTranscript}</span>` : '');
        transcriptionText.innerHTML = displayText || 'Listening...';

        console.log('📝 Transcription:', finalTranscript + interimTranscript);
    };

    recognition.onerror = (event) => {
        console.error('❌ Speech recognition error:', event.error);

        let errorMsg = 'Recognition error';
        switch (event.error) {
            case 'no-speech':
                errorMsg = 'No speech detected. Please try again.';
                break;
            case 'audio-capture':
                errorMsg = 'Microphone not found. Please check permissions.';
                break;
            case 'not-allowed':
                errorMsg = 'Microphone permission denied. Please allow access.';
                break;
            case 'network':
                errorMsg = 'Network error. Please check your connection.';
                break;
        }

        showError(errorMsg);
        stopRecording();
    };

    recognition.onend = () => {
        console.log('🎤 Speech recognition ended');
        if (isRecording) {
            // Auto-restart if still in recording mode (for continuous recording)
            // recognition.start();
        }
    };

} else {
    console.warn('⚠️ Speech Recognition not supported in this browser');
    recordBtn.disabled = true;
    recordBtn.title = 'Speech recognition not supported in this browser';
    recordBtn.style.opacity = '0.5';
}

// Record button click handler
recordBtn.addEventListener('click', () => {
    if (!recognition) {
        showError('Speech recognition not supported in this browser. Please use Chrome, Edge, or Safari.');
        return;
    }

    if (isRecording) {
        stopRecording();
    } else {
        startRecording();
    }
});

function startRecording() {
    try {
        recognition.start();
    } catch (error) {
        console.error('Failed to start recording:', error);
        showError('Failed to start recording. Please try again.');
    }
}

function stopRecording() {
    if (recognition && isRecording) {
        recognition.stop();
        isRecording = false;
        recordBtn.classList.remove('recording');
        recordBtn.innerHTML = '<span class="record-icon">🎤</span><span class="record-text">Record</span>';
        recordingStatus.style.display = 'none';

        // Stop timer
        if (recordingTimer) {
            clearInterval(recordingTimer);
            recordingTimer = null;
        }

        // Show final transcription
        if (finalTranscript.trim()) {
            transcriptionText.innerHTML = finalTranscript.trim();
        } else {
            transcriptionText.textContent = 'No speech detected';
        }
    }
}

function updateRecordingTime() {
    if (recordingStartTime) {
        const elapsed = Math.floor((Date.now() - recordingStartTime) / 1000);
        const minutes = Math.floor(elapsed / 60);
        const seconds = elapsed % 60;
        recordingTime.textContent = `${minutes}:${seconds.toString().padStart(2, '0')}`;
    }
}

// Use transcription button
useTranscriptionBtn.addEventListener('click', () => {
    if (finalTranscript.trim()) {
        announcementText.value = finalTranscript.trim();
        charCount.textContent = finalTranscript.trim().length;

        // Clear draft
        localStorage.setItem('draft_announcement', finalTranscript.trim());

        // Hide transcription preview
        setTimeout(() => {
            transcriptionPreview.style.display = 'none';
            finalTranscript = '';
            interimTranscript = '';
        }, 300);

        // Show success feedback
        useTranscriptionBtn.textContent = '✓ Added';
        setTimeout(() => {
            useTranscriptionBtn.textContent = 'Use Text';
        }, 2000);
    }
});

console.log('📡 Admin Dashboard Loaded');

