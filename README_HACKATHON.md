# 🔊 Public Announcement Translation System

**Hackathon Project - Accessibility for Deaf & Hard-of-Hearing Individuals**

## 🎯 Problem Statement

466 million people worldwide have disabling hearing loss (WHO). Public announcements in transportation hubs, malls, and public spaces are inaccessible to them, creating safety risks and information inequality.

## 💡 Solution

An IoT-enabled system that:
- **Captures** audio announcements via microphone (Web Speech API)
- **Converts** speech to text in real-time
- **Translates** to multiple languages automatically
- **Routes** announcements based on location (gates, platforms, zones)
- **Displays** on screens with accessibility features (high contrast, large text)
- **Delivers** to mobile devices as a PWA (installable app)

## ✨ Key Features

### 1. 🎤 Speech-to-Text
- Real-time transcription using Web Speech API
- Record button with live transcription preview
- Edit before broadcasting
- **No API costs** - runs in browser

### 2. 📍 Location-Based Routing
- Target specific zones (Gate A, Platform 1, Food Court, etc.)
- Clients filter announcements by their location
- Broadcast to all or specific areas

### 3. ♿ Accessibility First
- **Text Size Controls:** Normal, Large, Extra Large (up to 64px)
- **Color Schemes:** 
  - High Contrast (Black & White)
  - Dark Mode
  - Yellow on Black (maximum visibility)
- **Emergency Alerts:** Pulsing red borders, enhanced visibility
- **WCAG 2.1 AA Compliant**

### 4. 🌍 Multi-Language Support
- English, Hindi, Spanish, French, Tamil
- Automatic translation (Google Translate)
- Text-to-speech audio generation
- Display all languages simultaneously

### 5. 📱 Progressive Web App (PWA)
- Installable on mobile devices
- Offline support with service workers
- Saves user preferences (location, text size, color scheme)
- Works like a native app

## 🏗️ Architecture

```
┌─────────────┐                    ┌──────────────┐
│   Admin     │ ──── Record ────► │  Web Speech  │
│  Dashboard  │                    │     API      │
└──────┬──────┘                    └──────┬───────┘
       │                                  │
       │ Broadcast                        │ Transcription
       ▼                                  ▼
┌─────────────────────────────────────────────────┐
│           Flask Server + WebSocket              │
│  • Location Filtering                           │
│  • Multi-language Translation                   │
│  • Text-to-Speech Generation                    │
└────────────────┬────────────────────────────────┘
                 │
                 │ Real-time Broadcast
                 ▼
┌─────────────────────────────────────────────────┐
│         Client Displays (PWA)                   │
│  • Location: Gate A, Platform 1, etc.          │
│  • Accessibility: Large text, High contrast    │
│  • Offline: Cached with service worker         │
└─────────────────────────────────────────────────┘
```

## 🚀 Technology Stack

**Backend:**
- Python Flask (Web framework)
- Flask-SocketIO (Real-time WebSocket)
- Google Translate API (Multi-language)
- gTTS (Text-to-Speech)

**Frontend:**
- HTML5, CSS3, JavaScript ES6
- Web Speech API (Speech-to-Text)
- Socket.IO Client (Real-time updates)
- Service Workers (PWA/Offline)

**Deployment:**
- Render.com / Railway / Fly.io (Free tier)
- Works on any device with a browser

## 📊 Use Cases

1. **Airports:** Flight delays, gate changes, boarding calls
2. **Train Stations:** Platform changes, arrival/departure updates
3. **Shopping Malls:** Lost children, emergency evacuations, promotions
4. **Hospitals:** Patient calls, emergency alerts
5. **Universities:** Campus announcements, emergency notifications

## 🎬 Quick Start

```bash
# Install dependencies
pip install -r requirements.txt

# Run server
python app.py

# Access
# Admin: http://localhost:5000/admin (login: admin/admin123)
# Client: http://localhost:5000/client
```

## 🎯 Demo Scenarios

See [DEMO_SCENARIOS.md](DEMO_SCENARIOS.md) for detailed hackathon presentation flow.

## 📈 Impact

- **466M** people with hearing loss can access public announcements
- **Zero cost** for basic implementation (Web Speech API is free)
- **Universal** - works on any device with a browser
- **Scalable** - from small venues to international airports

## 🏆 Hackathon Highlights

✅ **Fully Functional** - Complete end-to-end system  
✅ **Accessible** - WCAG 2.1 AA compliant  
✅ **Mobile-First** - PWA with offline support  
✅ **Real-time** - WebSocket for instant delivery  
✅ **Multi-language** - 5 languages with auto-translation  
✅ **Location-Aware** - Smart routing to specific zones  
✅ **Cost-Effective** - Free tier deployment, no API costs  

## 📝 License

Open source - Educational purposes

## 👥 Team

Built for accessibility hackathon 2026

---

**Making public spaces accessible to everyone, one announcement at a time.** 🌍♿
