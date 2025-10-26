// Initialize votes counter
let votes = {
    preface1: 0,
    preface2: 0
};

// Load votes from localStorage
function loadVotes() {
    const savedVotes = localStorage.getItem('prefaceVotes');
    if (savedVotes) {
        votes = JSON.parse(savedVotes);
    }
    updateDisplay();
}

// Save votes to localStorage
function saveVotes() {
    localStorage.setItem('prefaceVotes', JSON.stringify(votes));
}

// Update the display
function updateDisplay() {
    document.getElementById('count1').textContent = votes.preface1;
    document.getElementById('count2').textContent = votes.preface2;
}

// Vote function
function vote(coverNumber) {
    if (coverNumber === 1) {
        votes.preface1++;
    } else if (coverNumber === 2) {
        votes.preface2++;
    }
    
    saveVotes();
    updateDisplay();
    showThankYouMessage();
    
    // Add visual feedback to the voted cover
    const cover = document.getElementById(`cover${coverNumber}`);
    cover.style.animation = 'none';
    setTimeout(() => {
        cover.style.animation = 'pulse 0.6s ease';
    }, 10);
}

// Show thank you message
function showThankYouMessage() {
    const messageDiv = document.getElementById('thankYouMessage');
    messageDiv.style.display = 'flex';
}

// Close thank you message
function closeMessage() {
    const messageDiv = document.getElementById('thankYouMessage');
    messageDiv.style.display = 'none';
}

// Close message on background click
document.getElementById('thankYouMessage').addEventListener('click', function(e) {
    if (e.target === this) {
        closeMessage();
    }
});

// Add pulse animation to CSS
const style = document.createElement('style');
style.textContent = `
    @keyframes pulse {
        0% { transform: scale(1); }
        50% { transform: scale(1.02); }
        100% { transform: scale(1); }
    }
`;
document.head.appendChild(style);

// Load votes when page loads
document.addEventListener('DOMContentLoaded', loadVotes);
