// Sign Language Mapping - Maps letters to sign language descriptions
// You can replace these with actual image URLs from a sign language API or local images
const SIGN_LANGUAGE_MAP = {
    'A': { emoji: '✊', description: 'Closed fist, thumb on side' },
    'B': { emoji: '🖐️', description: 'Open hand, fingers up' },
    'C': { emoji: '🤏', description: 'Curved C shape' },
    'D': { emoji: '☝️', description: 'Index finger up' },
    'E': { emoji: '✊', description: 'Fingers curled' },
    'F': { emoji: '👌', description: 'OK sign' },
    'G': { emoji: '👉', description: 'Pointing sideways' },
    'H': { emoji: '✌️', description: 'Two fingers sideways' },
    'I': { emoji: '🤙', description: 'Pinky up' },
    'J': { emoji: '🤙', description: 'Pinky with motion' },
    'K': { emoji: '✌️', description: 'V with thumb' },
    'L': { emoji: '👍', description: 'L shape' },
    'M': { emoji: '✊', description: 'Three fingers over thumb' },
    'N': { emoji: '✊', description: 'Two fingers over thumb' },
    'O': { emoji: '👌', description: 'Circle shape' },
    'P': { emoji: '👇', description: 'K pointing down' },
    'Q': { emoji: '👇', description: 'G pointing down' },
    'R': { emoji: '🤞', description: 'Crossed fingers' },
    'S': { emoji: '✊', description: 'Fist, thumb over fingers' },
    'T': { emoji: '✊', description: 'Thumb between fingers' },
    'U': { emoji: '✌️', description: 'Two fingers up' },
    'V': { emoji: '✌️', description: 'V for victory' },
    'W': { emoji: '🖖', description: 'Three fingers up' },
    'X': { emoji: '☝️', description: 'Hook finger' },
    'Y': { emoji: '🤙', description: 'Hang loose' },
    'Z': { emoji: '☝️', description: 'Z motion' },
    ' ': { emoji: '🤚', description: 'Space - open hand' },
    '!': { emoji: '❗', description: 'Exclamation' },
    '?': { emoji: '❓', description: 'Question' },
    '.': { emoji: '⏸️', description: 'Period - pause' }
};

// Function to get sign language image URL
// This can be customized to use external APIs like SignASL or local images
function getSignLanguageImageUrl(letter) {
    const upperLetter = letter.toUpperCase();

    // Option 1: Use local images (if available)
    const localImagePath = `/static/sign_language/${upperLetter.toLowerCase()}.png`;

    // Option 2: Use external API (example - you can replace with actual API)
    // const apiUrl = `https://www.signasl.org/sign/${upperLetter}`;

    // Option 3: Use emoji as fallback
    const fallbackEmoji = SIGN_LANGUAGE_MAP[upperLetter]?.emoji || '✋';

    return {
        imageUrl: localImagePath,
        emoji: fallbackEmoji,
        description: SIGN_LANGUAGE_MAP[upperLetter]?.description || 'Unknown sign'
    };
}

// Export for use in client.js
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { SIGN_LANGUAGE_MAP, getSignLanguageImageUrl };
}
