# Demo Scenarios for Hackathon Presentation

## Scenario 1: Airport - Flight Delay (Emergency)

**Location:** Gate A  
**Priority:** Emergency  
**Text:** "Attention passengers on Flight BA123 to London. Due to technical issues, the flight has been delayed by 2 hours. Please proceed to the customer service desk at Gate B for assistance."

**Languages:** English, Hindi, Spanish, French

**Demo Steps:**
1. Admin records announcement using microphone
2. Real-time transcription appears
3. Select "Gate A" location
4. Select "Emergency" priority
5. Broadcast
6. Client at "Gate A" receives with red pulsing border
7. Show high-contrast mode for visibility

---

## Scenario 2: Train Station - Platform Change (Warning)

**Location:** Platform 1  
**Priority:** Warning  
**Text:** "Passengers waiting for the 3:15 PM train to Mumbai, please note the platform has been changed from Platform 1 to Platform 3. We apologize for the inconvenience."

**Languages:** English, Hindi, Tamil

**Demo Steps:**
1. Type announcement manually
2. Select "Platform 1" location
3. Select "Warning" priority
4. Broadcast
5. Show location filtering - only Platform 1 and "All Locations" clients receive it
6. Demonstrate text size increase for better readability

---

## Scenario 3: Shopping Mall - Lost Child (Normal)

**Location:** Food Court  
**Priority:** Normal  
**Text:** "Attention shoppers. A young boy named Rahul, age 5, wearing a blue shirt, has been separated from his parents. He is currently at the security desk near the food court. Parents please come to collect him."

**Languages:** English, Hindi

**Demo Steps:**
1. Record announcement
2. Select "Food Court" location
3. Select "Normal" priority
4. Broadcast
5. Show announcement in multiple languages simultaneously
6. Demonstrate yellow-on-black color scheme for maximum contrast

---

## Demo Flow for Judges (5 minutes)

### Setup (30 seconds)
- Open 3 browser windows:
  - Window 1: Admin dashboard
  - Window 2: Client display (Gate A)
  - Window 3: Client display (Platform 1)

### Demo Part 1: Speech-to-Text (1 minute)
1. Click microphone button
2. Speak: "This is a test announcement for the PA system"
3. Show real-time transcription
4. Click "Use Text" to populate announcement field

### Demo Part 2: Location-Based Routing (1.5 minutes)
1. Broadcast to "Gate A" only
2. Show only Window 2 receives it
3. Broadcast to "All Locations"
4. Show all windows receive it

### Demo Part 3: Accessibility Features (1.5 minutes)
1. Change text size to "Extra Large"
2. Switch color scheme to "High Contrast"
3. Broadcast emergency announcement
4. Show pulsing red border and large text

### Demo Part 4: PWA & Mobile (1 minute)
1. Open on mobile device (or show responsive view)
2. Click "Install App" prompt
3. Show offline capability
4. Show saved preferences persist

---

## Key Talking Points

1. **Problem:** 466 million people worldwide have disabling hearing loss (WHO)
2. **Solution:** Real-time speech-to-text + multi-language translation + location awareness
3. **Impact:** Makes public spaces accessible to deaf and hard-of-hearing individuals
4. **Technology:** Web Speech API (free), Flask WebSocket, PWA
5. **Scalability:** Can be deployed in airports, train stations, malls, hospitals, universities

---

## Backup Demo Data

In case live demo fails, use these pre-recorded scenarios:

```json
{
  "scenario1": {
    "text": "Emergency evacuation in progress. Please proceed to the nearest exit calmly.",
    "priority": "emergency",
    "location": "all",
    "languages": ["en", "hi", "es"]
  },
  "scenario2": {
    "text": "The next train to Chennai will arrive at Platform 2 in 5 minutes.",
    "priority": "normal",
    "location": "platform_2",
    "languages": ["en", "hi", "ta"]
  }
}
```
