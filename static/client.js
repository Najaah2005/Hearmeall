// ========================================
// ENHANCED PA SYSTEM CLIENT - DEAF ACCESSIBILITY
// ========================================

// WebSocket Connection
const socket = io();


function joinLocation() {
    const type = document.getElementById("type").value;
    const branch = document.getElementById("branch").value;
    const area = document.getElementById("area").value;

    socket.emit("join_location", {
        type: type,
        branch: branch,
        area: area
    });
}
socket.on("announcement", function(data) {
    console.log("Announcement received:", data);
    alert(data.message);   // show popup
});

socket.on("announcement", function(data) {
    console.log("Received:", data);
    alert(data.message);   // or show in UI
});
function sendAnnouncement() {
    const message = document.getElementById("msg").value;

    const type = document.getElementById("type").value;
    const branch = document.getElementById("branch").value;
    const area = document.getElementById("area").value;

    socket.emit("send_announcement", {
        message: message,
        type: type,
        branch: branch,
        area: area
    });
}





// DOM Elements - Core
const statusBar = document.getElementById('statusBar');
const statusIndicator = document.getElementById('statusIndicator');
const statusText = document.getElementById('statusText');
const languageSelect = document.getElementById('languageSelect');
const locationFilter = document.getElementById('locationFilter');
const announcementDisplay = document.getElementById('announcementDisplay');
const allLanguages = document.getElementById('allLanguages');
const languagesList = document.getElementById('languagesList');
const recentAnnouncements = document.getElementById('recentAnnouncements');
const recentList = document.getElementById('recentList');
const audioPlayer = document.getElementById('audioPlayer');

// DOM Elements - Accessibility Controls
const textSizeControl = document.getElementById('textSizeControl');
const colorSchemeControl = document.getElementById('colorSchemeControl');
const soundToggle = document.getElementById('soundToggle');
const soundIcon = document.getElementById('soundIcon');
const soundText = document.getElementById('soundText');

// DOM Elements - Enhanced Accessibility (create if they don't exist)
let vibrationToggle = document.getElementById('vibrationToggle');
let flashAlertsToggle = document.getElementById('flashAlertsToggle');
let notificationToggle = document.getElementById('notificationToggle');
let animationToggle = document.getElementById('animationToggle');
let signLanguageToggle = document.getElementById('signLanguageToggle');
let signLanguageDisplay = document.getElementById('signLanguageDisplay');
let signLanguageContainer = document.getElementById('signLanguageContainer');

// State Management
let soundEnabled = true;
let vibrationEnabled = true;
let flashAlertsEnabled = true;
let notificationsEnabled = false;
let animationsEnabled = true;
let signLanguageEnabled = true;
let currentAnnouncements = [];
let recentAnnouncementsList = [];
let currentLocation = 'all';
let unreadCount = 0;

// ========================================
// VIBRATION SYSTEM
// ========================================

function vibrateDevice(priority = 'normal') {
    if (!vibrationEnabled || !navigator.vibrate) return;

    const patterns = {
        normal: [200],                                    // Single short vibration
        warning: [200, 100, 200],                         // Two medium vibrations
        emergency: [100, 50, 100, 50, 100, 50, 100, 50, 100] // Continuous pattern
    };

    const pattern = patterns[priority] || patterns.normal;
    navigator.vibrate(pattern);

    console.log(`📳 Vibration: ${priority} pattern`);
}

function toggleVibration() {
    vibrationEnabled = !vibrationEnabled;
    localStorage.setItem('vibrationEnabled', vibrationEnabled);

    if (vibrationToggle) {
        vibrationToggle.textContent = vibrationEnabled ? '📳 Vibration On' : '📳 Vibration Off';
        vibrationToggle.classList.toggle('disabled', !vibrationEnabled);
    }

    // Test vibration
    if (vibrationEnabled && navigator.vibrate) {
        navigator.vibrate(200);
    }

    console.log('Vibration', vibrationEnabled ? 'enabled' : 'disabled');
}

// ========================================
// VISUAL ALERT SYSTEM
// ========================================

function createFlashOverlay(priority = 'normal') {
    if (!flashAlertsEnabled) return;

    // Remove any existing overlays
    const existingOverlay = document.querySelector('.flash-overlay');
    if (existingOverlay) existingOverlay.remove();

    // Create flash overlay
    const overlay = document.createElement('div');
    overlay.className = `flash-overlay flash-${priority}`;
    document.body.appendChild(overlay);

    // Animate and remove
    setTimeout(() => overlay.classList.add('active'), 10);
    setTimeout(() => {
        overlay.classList.remove('active');
        setTimeout(() => overlay.remove(), 500);
    }, 500);

    console.log(`⚡ Visual flash: ${priority}`);
}

function createBorderPulse(priority = 'normal') {
    if (!animationsEnabled) return;

    const container = document.querySelector('.client-container');
    if (!container) return;

    // Remove previous pulse classes
    container.classList.remove('pulse-normal', 'pulse-warning', 'pulse-emergency');

    // Add new pulse class
    container.classList.add(`pulse-${priority}`);

    // Remove after animation completes
    setTimeout(() => {
        container.classList.remove(`pulse-${priority}`);
    }, 3000);
}

function toggleFlashAlerts() {
    flashAlertsEnabled = !flashAlertsEnabled;
    localStorage.setItem('flashAlertsEnabled', flashAlertsEnabled);

    if (flashAlertsToggle) {
        flashAlertsToggle.textContent = flashAlertsEnabled ? '⚡ Flash Alerts On' : '⚡ Flash Alerts Off';
        flashAlertsToggle.classList.toggle('disabled', !flashAlertsEnabled);
    }

    console.log('Flash alerts', flashAlertsEnabled ? 'enabled' : 'disabled');
}

function toggleAnimations() {
    animationsEnabled = !animationsEnabled;
    localStorage.setItem('animationsEnabled', animationsEnabled);
    document.body.classList.toggle('reduce-motion', !animationsEnabled);

    if (animationToggle) {
        animationToggle.textContent = animationsEnabled ? '🎬 Animations On' : '🎬 Animations Off';
        animationToggle.classList.toggle('disabled', !animationsEnabled);
    }

    console.log('Animations', animationsEnabled ? 'enabled' : 'disabled');
}

// ========================================
// SIGN LANGUAGE SYSTEM
// ========================================

function toggleSignLanguage() {
    signLanguageEnabled = !signLanguageEnabled;
    localStorage.setItem('signLanguageEnabled', signLanguageEnabled);

    if (signLanguageToggle) {
        const signLanguageText = document.getElementById('signLanguageText');
        if (signLanguageText) {
            signLanguageText.textContent = signLanguageEnabled ? 'Sign Language On' : 'Sign Language Off';
        }
        signLanguageToggle.classList.toggle('disabled', !signLanguageEnabled);
    }

    // Show/hide display
    if (signLanguageDisplay) {
        signLanguageDisplay.style.display = signLanguageEnabled ? 'block' : 'none';
    }

    console.log('Sign Language', signLanguageEnabled ? 'enabled' : 'disabled');
}

function displaySignLanguage(text) {
    if (!signLanguageEnabled || !signLanguageContainer) return;

    // Clear previous signs
    signLanguageContainer.innerHTML = '';

    // Convert text to uppercase and split into characters
    const characters = text.toUpperCase().split('');

    // Create sign elements for each character
    characters.forEach((char, index) => {
        const signInfo = getSignLanguageImageUrl(char);

        const signElement = document.createElement('div');
        signElement.className = 'sign-item';
        signElement.style.animationDelay = `${index * 0.3}s`;

        // Try to load image, fallback to emoji
        const img = document.createElement('img');
        img.src = signInfo.imageUrl;
        img.alt = `Sign for ${char}`;
        img.className = 'sign-image';
        img.title = signInfo.description;

        // Fallback to emoji if image fails to load
        img.onerror = function () {
            signElement.innerHTML = `
                <div class="sign-emoji" title="${signInfo.description}">
                    ${signInfo.emoji}
                </div>
                <div class="sign-letter">${char}</div>
            `;
        };

        img.onload = function () {
            signElement.innerHTML = '';
            signElement.appendChild(img);
            const letterLabel = document.createElement('div');
            letterLabel.className = 'sign-letter';
            letterLabel.textContent = char;
            signElement.appendChild(letterLabel);
        };

        // Default to emoji while loading
        signElement.innerHTML = `
            <div class="sign-emoji" title="${signInfo.description}">
                ${signInfo.emoji}
            </div>
            <div class="sign-letter">${char}</div>
        `;

        signLanguageContainer.appendChild(signElement);
    });

    // Show the display
    if (signLanguageDisplay) {
        signLanguageDisplay.style.display = 'block';
    }

    console.log(`🤟 Displaying ${characters.length} sign language gestures`);
}

// ========================================
// BROWSER NOTIFICATION SYSTEM
// ========================================

async function requestNotificationPermission() {
    if (!('Notification' in window)) {
        console.log('Browser does not support notifications');
        return false;
    }

    if (Notification.permission === 'granted') {
        notificationsEnabled = true;
        return true;
    }

    if (Notification.permission !== 'denied') {
        const permission = await Notification.requestPermission();
        notificationsEnabled = permission === 'granted';
        localStorage.setItem('notificationsEnabled', notificationsEnabled);
        return notificationsEnabled;
    }

    return false;
}

function showNotification(data) {
    if (!notificationsEnabled || Notification.permission !== 'granted') return;

    const announcement = data.announcements[0];
    const priorityEmojis = {
        normal: '🟢',
        warning: '🟡',
        emergency: '🔴'
    };

    const title = `${priorityEmojis[data.priority]} ${getPriorityText(data.priority)}`;

    const notification = new Notification(title, {
        body: announcement.text,
        icon: '/static/icon-192.png',
        badge: '/static/badge-72.png',
        tag: 'pa-announcement',
        requireInteraction: data.priority === 'emergency',
        vibrate: vibrationEnabled ? [200, 100, 200] : undefined,
        timestamp: Date.now()
    });

    notification.onclick = () => {
        window.focus();
        notification.close();
    };

    // Auto-close after 10 seconds for non-emergency
    if (data.priority !== 'emergency') {
        setTimeout(() => notification.close(), 10000);
    }

    console.log('🔔 Notification displayed');
}

function toggleNotifications() {
    if (!notificationsEnabled) {
        requestNotificationPermission();
    } else {
        notificationsEnabled = false;
        localStorage.setItem('notificationsEnabled', false);
    }

    if (notificationToggle) {
        notificationToggle.textContent = notificationsEnabled ? '🔔 Notifications On' : '🔔 Notifications Off';
        notificationToggle.classList.toggle('disabled', !notificationsEnabled);
    }
}

// ========================================
// CONNECTION MANAGEMENT
// ========================================

socket.on('connect', () => {
    console.log('✅ Connected to PA System');
    statusBar.classList.remove('disconnected');
    statusBar.classList.add('connected');
    statusIndicator.textContent = '🟢';
    statusText.textContent = 'Connected - Waiting for announcements';
});

socket.on('disconnect', () => {
    console.log('❌ Disconnected from PA System');
    statusBar.classList.remove('connected');
    statusBar.classList.add('disconnected');
    statusIndicator.textContent = '🔴';
    statusText.textContent = 'Disconnected - Reconnecting...';
});

socket.on('connection_status', (data) => {
    console.log('Connection status:', data);
});

// ========================================
// ANNOUNCEMENT HANDLING
// ========================================

socket.on('new_announcement', (data) => {
    console.log('📢 New announcement received:', data);

    // Location filtering
    const announcementLocation = data.location || 'all';
    const userLocation = locationFilter.value;

    // Show if: announcement is for all locations, user is viewing all locations, or locations match
    if (announcementLocation === 'all' || userLocation === 'all' || announcementLocation === userLocation) {
        currentAnnouncements = data.announcements;

        // VISUAL ALERTS (Primary for deaf users)
        createFlashOverlay(data.priority);
        createBorderPulse(data.priority);

        // VIBRATION ALERT (Mobile devices)
        vibrateDevice(data.priority);

        // BROWSER NOTIFICATION
        showNotification(data);

        // Display announcement in preferred language
        displayAnnouncement(data);

        // Display sign language (if enabled)
        if (signLanguageEnabled) {
            const preferredLang = languageSelect.value;
            const announcement = data.announcements.find(a => a.language === preferredLang)
                || data.announcements[0];
            displaySignLanguage(announcement.text);
        }

        // Show all languages
        displayAllLanguages(data.announcements);

        // Add to recent list
        addToRecentList(data);

        // Update unread count
        updateUnreadCount(1);

        // Play audio (if enabled)
        if (soundEnabled) {
            playAnnouncementAudio(data.announcements);
        }

        // Update status
        const replayText = data.is_replay ? ' (Replay)' : '';
        statusText.textContent = `Connected - Last update: ${data.timestamp}${replayText}`;

        // Scroll to announcement
        announcementDisplay.scrollIntoView({ behavior: 'smooth', block: 'center' });

    } else {
        console.log(`📍 Announcement filtered: ${announcementLocation} != ${userLocation}`);
    }
});

// ========================================
// DISPLAY FUNCTIONS
// ========================================

function displayAnnouncement(data) {
    const preferredLang = languageSelect.value;
    const announcement = data.announcements.find(a => a.language === preferredLang)
        || data.announcements[0];

    const priorityClass = data.priority;
    const priorityText = getPriorityText(data.priority);
    const priorityIcon = getPriorityIcon(data.priority);

    // Create timestamp display
    const timestamp = new Date(data.timestamp || Date.now()).toLocaleTimeString();

    announcementDisplay.innerHTML = `
        <div class="announcement-box ${priorityClass} animated-entrance">
            <div class="announcement-header">
                <div class="announcement-priority">
                    <span class="priority-icon">${priorityIcon}</span>
                    <span class="priority-text">${priorityText}</span>
                </div>
                <div class="announcement-time">${timestamp}</div>
            </div>
            
            <div class="announcement-content">
                <div class="announcement-text" role="alert" aria-live="assertive">
                    ${announcement.text}
                </div>
            </div>
            
            <div class="announcement-footer">
                <div class="announcement-lang">
                    ${announcement.flag} ${announcement.language_name}
                </div>
                ${data.location ? `
                    <div class="announcement-location">
                        📍 ${data.location_name || data.location}
                    </div>
                ` : ''}
            </div>
            
            ${data.priority === 'emergency' ? `
                <div class="emergency-actions">
                    <button class="acknowledge-btn" onclick="acknowledgeAnnouncement()">
                        ✓ Acknowledge
                    </button>
                </div>
            ` : ''}
        </div>
    `;

    // Apply current accessibility settings
    applyAccessibilitySettings();

    // Add visual timer for emergency announcements
    if (data.priority === 'emergency') {
        startEmergencyTimer();
    }
}

function displayAllLanguages(announcements) {
    languagesList.innerHTML = announcements.map(ann => `
        <div class="language-item">
            <div class="language-header">
                <strong>${ann.flag} ${ann.language_name}</strong>
            </div>
            <div class="language-text">
                ${ann.text}
            </div>
            ${ann.audio_url ? `
                <button class="play-audio-btn" onclick="playSpecificAudio('${ann.audio_url}')">
                    ▶️ Play
                </button>
            ` : ''}
        </div>
    `).join('');

    allLanguages.style.display = 'block';
}

function addToRecentList(data) {
    const announcement = data.announcements[0];

    recentAnnouncementsList.unshift({
        id: Date.now(),
        timestamp: data.timestamp,
        priority: data.priority,
        text: announcement.text,
        languages: data.announcements.length,
        location: data.location_name || data.location || 'All Locations'
    });

    // Keep only last 10
    if (recentAnnouncementsList.length > 10) {
        recentAnnouncementsList.pop();
    }

    // Update display
    recentList.innerHTML = recentAnnouncementsList.map(item => `
        <div class="recent-item ${item.priority}" onclick="expandRecent(${item.id})">
            <div class="recent-header">
                <span class="priority-badge">${getPriorityEmoji(item.priority)}</span>
                <span class="recent-time">${item.timestamp}</span>
            </div>
            <div class="recent-text">
                ${item.text.substring(0, 80)}${item.text.length > 80 ? '...' : ''}
            </div>
            <div class="recent-meta">
                <span>📍 ${item.location}</span>
                <span>🌍 ${item.languages} languages</span>
            </div>
        </div>
    `).join('');

    recentAnnouncements.style.display = 'block';
}

// ========================================
// AUDIO FUNCTIONS
// ========================================

function playAnnouncementAudio(announcements) {
    const preferredLang = languageSelect.value;
    const announcement = announcements.find(a => a.language === preferredLang)
        || announcements[0];

    if (announcement.audio_url) {
        audioPlayer.src = announcement.audio_url;
        audioPlayer.play()
            .then(() => console.log('🔊 Playing audio:', announcement.audio_url))
            .catch(err => {
                console.error('❌ Audio playback failed:', err);
                console.log('💡 User interaction may be required to enable audio');
            });
    }
}

function playSpecificAudio(audioUrl) {
    if (soundEnabled) {
        audioPlayer.src = audioUrl;
        audioPlayer.play().catch(err => console.error('Audio playback failed:', err));
    }
}

function toggleSound() {
    soundEnabled = !soundEnabled;

    if (soundEnabled) {
        soundIcon.textContent = '🔊';
        soundText.textContent = 'Sound On';
        soundToggle.classList.remove('muted');
    } else {
        soundIcon.textContent = '🔇';
        soundText.textContent = 'Sound Off';
        soundToggle.classList.add('muted');
        audioPlayer.pause();
    }

    localStorage.setItem('soundEnabled', soundEnabled);
    console.log('Sound', soundEnabled ? 'enabled' : 'disabled');
}

// ========================================
// ACCESSIBILITY CONTROLS
// ========================================

function applyAccessibilitySettings() {
    const textSize = textSizeControl.value;
    const colorScheme = colorSchemeControl.value;

    // Remove all previous classes
    document.body.classList.remove(
        'text-large', 'text-xlarge',
        'scheme-high-contrast', 'scheme-dark', 'scheme-yellow-black',
        'reduce-motion'
    );

    // Apply text size
    if (textSize === 'large') {
        document.body.classList.add('text-large');
    } else if (textSize === 'xlarge') {
        document.body.classList.add('text-xlarge');
    }

    // Apply color scheme
    if (colorScheme === 'high-contrast') {
        document.body.classList.add('scheme-high-contrast');
    } else if (colorScheme === 'dark') {
        document.body.classList.add('scheme-dark');
    } else if (colorScheme === 'yellow-black') {
        document.body.classList.add('scheme-yellow-black');
    }

    // Apply animation setting
    if (!animationsEnabled) {
        document.body.classList.add('reduce-motion');
    }

    // Save preferences
    localStorage.setItem('textSize', textSize);
    localStorage.setItem('colorScheme', colorScheme);
    localStorage.setItem('location', locationFilter.value);
}

function loadPreferences() {
    // Load text size
    const savedTextSize = localStorage.getItem('textSize');
    if (savedTextSize && textSizeControl) {
        textSizeControl.value = savedTextSize;
    }

    // Load color scheme
    const savedColorScheme = localStorage.getItem('colorScheme');
    if (savedColorScheme && colorSchemeControl) {
        colorSchemeControl.value = savedColorScheme;
    }

    // Load location
    const savedLocation = localStorage.getItem('location');
    if (savedLocation && locationFilter) {
        locationFilter.value = savedLocation;
        currentLocation = savedLocation;
    }

    // Load sound preference
    const savedSound = localStorage.getItem('soundEnabled');
    if (savedSound !== null) {
        soundEnabled = savedSound === 'true';
        if (!soundEnabled && soundToggle) {
            soundIcon.textContent = '🔇';
            soundText.textContent = 'Sound Off';
            soundToggle.classList.add('muted');
        }
    }

    // Load vibration preference
    const savedVibration = localStorage.getItem('vibrationEnabled');
    if (savedVibration !== null) {
        vibrationEnabled = savedVibration === 'true';
    }

    // Load flash alerts preference
    const savedFlash = localStorage.getItem('flashAlertsEnabled');
    if (savedFlash !== null) {
        flashAlertsEnabled = savedFlash === 'true';
    }

    // Load notifications preference
    const savedNotifications = localStorage.getItem('notificationsEnabled');
    if (savedNotifications !== null) {
        notificationsEnabled = savedNotifications === 'true';
    }

    // Load animations preference
    const savedAnimations = localStorage.getItem('animationsEnabled');
    if (savedAnimations !== null) {
        animationsEnabled = savedAnimations === 'true';
    }

    // Load sign language preference
    const savedSignLanguage = localStorage.getItem('signLanguageEnabled');
    if (savedSignLanguage !== null) {
        signLanguageEnabled = savedSignLanguage === 'true';
        if (signLanguageDisplay) {
            signLanguageDisplay.style.display = signLanguageEnabled ? 'block' : 'none';
        }
        if (signLanguageToggle) {
            const signLanguageText = document.getElementById('signLanguageText');
            if (signLanguageText) {
                signLanguageText.textContent = signLanguageEnabled ? 'Sign Language On' : 'Sign Language Off';
            }
            if (!signLanguageEnabled) {
                signLanguageToggle.classList.add('disabled');
            }
        }
    }

    applyAccessibilitySettings();
}

// ========================================
// HELPER FUNCTIONS
// ========================================

function getPriorityText(priority) {
    const priorities = {
        'normal': 'NORMAL ANNOUNCEMENT',
        'warning': 'WARNING',
        'emergency': 'EMERGENCY ALERT'
    };
    return priorities[priority] || 'ANNOUNCEMENT';
}

function getPriorityIcon(priority) {
    const icons = {
        'normal': '🟢',
        'warning': '🟡',
        'emergency': '🔴'
    };
    return icons[priority] || '📢';
}

function getPriorityEmoji(priority) {
    const emojis = {
        'normal': '🟢',
        'warning': '🟡',
        'emergency': '🔴'
    };
    return emojis[priority] || '📢';
}

function updateUnreadCount(increment = 0) {
    unreadCount += increment;
    document.title = unreadCount > 0
        ? `(${unreadCount}) PA System - Client`
        : 'PA System - Client';
}

function acknowledgeAnnouncement() {
    console.log('Announcement acknowledged');
    // Remove emergency styling
    const announcementBox = document.querySelector('.announcement-box.emergency');
    if (announcementBox) {
        announcementBox.classList.remove('emergency');
        announcementBox.classList.add('acknowledged');
    }
    updateUnreadCount(-1);
}

function startEmergencyTimer() {
    // Visual countdown for emergency announcements
    let seconds = 0;
    const timerInterval = setInterval(() => {
        seconds++;
        const timerElement = document.querySelector('.announcement-time');
        if (timerElement) {
            timerElement.textContent = `${timerElement.textContent.split('(')[0]} (${seconds}s ago)`;
        }
    }, 1000);

    // Stop after 5 minutes
    setTimeout(() => clearInterval(timerInterval), 300000);
}

function expandRecent(id) {
    const item = recentAnnouncementsList.find(i => i.id === id);
    if (item) {
        alert(`${item.text}\n\n📍 ${item.location}\n🕐 ${item.timestamp}`);
    }
}

// ========================================
// EVENT LISTENERS
// ========================================

// Accessibility controls
if (textSizeControl) {
    textSizeControl.addEventListener('change', applyAccessibilitySettings);
}
if (colorSchemeControl) {
    colorSchemeControl.addEventListener('change', applyAccessibilitySettings);
}

// Location filter
if (locationFilter) {
    locationFilter.addEventListener('change', () => {
        currentLocation = locationFilter.value;
        localStorage.setItem('location', currentLocation);
        console.log('📍 Location filter changed to:', currentLocation);
    });
}

// Language selector
if (languageSelect) {
    languageSelect.addEventListener('change', () => {
        if (currentAnnouncements.length > 0) {
            const currentBox = document.querySelector('.announcement-box');
            const priority = currentBox ?
                (currentBox.classList.contains('emergency') ? 'emergency' :
                    currentBox.classList.contains('warning') ? 'warning' : 'normal') : 'normal';

            displayAnnouncement({
                announcements: currentAnnouncements,
                priority: priority,
                timestamp: new Date().toLocaleTimeString()
            });
        }
    });
}

// Enable audio on first user interaction (browser requirement)
document.addEventListener('click', () => {
    if (audioPlayer && audioPlayer.paused && audioPlayer.src && soundEnabled) {
        audioPlayer.play().catch(() => { });
    }
}, { once: true });

// Request notification permission on load
if ('Notification' in window && Notification.permission === 'default') {
    setTimeout(() => {
        if (confirm('Enable desktop notifications for announcements?')) {
            requestNotificationPermission();
        }
    }, 3000);
}

// ========================================
// KEYBOARD SHORTCUTS
// ========================================

document.addEventListener('keydown', (e) => {
    // Ctrl/Cmd + M: Toggle sound
    if ((e.ctrlKey || e.metaKey) && e.key === 'm') {
        e.preventDefault();
        toggleSound();
    }

    // Ctrl/Cmd + V: Toggle vibration
    if ((e.ctrlKey || e.metaKey) && e.key === 'v') {
        e.preventDefault();
        toggleVibration();
    }

    // Escape: Clear current announcement
    if (e.key === 'Escape') {
        acknowledgeAnnouncement();
    }
});

// ========================================
// PAGE VISIBILITY API
// ========================================

document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
        console.log('Page hidden');
    } else {
        console.log('Page visible - resetting unread count');
        updateUnreadCount(-unreadCount); // Reset count when page becomes visible
    }
});

// ========================================
// INITIALIZATION
// ========================================

window.addEventListener('load', () => {
    loadPreferences();
    console.log('📱 Enhanced Client Display Loaded');
    console.log('♿ Deaf Accessibility Features Enabled');
    console.log('📳 Vibration:', vibrationEnabled ? 'ON' : 'OFF');
    console.log('⚡ Flash Alerts:', flashAlertsEnabled ? 'ON' : 'OFF');
    console.log('🔔 Notifications:', notificationsEnabled ? 'ON' : 'OFF');
});

// ========================================
// EXPORT FOR TESTING
// ========================================

if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        vibrateDevice,
        createFlashOverlay,
        showNotification,
        displayAnnouncement
    };
}