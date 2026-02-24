document.addEventListener('DOMContentLoaded', () => {
    const step1 = document.getElementById('step-1');
    const step2 = document.getElementById('step-2');
    const step3 = document.getElementById('step-3');

    const startBtn = document.getElementById('start-btn');
    const yesBtn = document.getElementById('yes-btn');
    const noBtn = document.getElementById('no-btn');
    const resetBtn = document.getElementById('reset-btn');
    const copyBtn = document.getElementById('copy-btn');

    const personNameInput = document.getElementById('person-name');
    const customQuestionInput = document.getElementById('custom-question');
    const displayQuestion = document.getElementById('display-question');
    const successTitle = document.getElementById('success-title');
    const teaseText = document.getElementById('tease-text');
    const shareSection = document.getElementById('share-section');
    const shareInput = document.getElementById('share-url');

    const teases = [
        "Not that one! 😜",
        "Nice try! 🙈",
        "Wrong button! 👉",
        "You're too slow! 💨",
        "Still No? Really? 🙄",
        "Oops, missed it! ✨",
        "Try again! Clover... 🍀",
        "Are you sure? 🤔",
        "Think again... 🥰",
        "Maybe Yes? 💖"
    ];

    let personName = '';

    // Check for URL parameters on load
    const urlParams = new URLSearchParams(window.location.search);
    const paramName = urlParams.get('name');
    const paramQuestion = urlParams.get('q');

    if (paramName && paramQuestion) {
        personName = decodeURIComponent(paramName);
        displayQuestion.textContent = `${personName}, ${decodeURIComponent(paramQuestion)}`;
        step1.classList.add('hidden');
        step2.classList.remove('hidden');
    }

    // Generate Shareable Link
    startBtn.addEventListener('click', () => {
        personName = personNameInput.value.trim() || 'Someone Special';
        const question = customQuestionInput.value.trim() || 'Will you be my girlfriend?';

        const baseUrl = window.location.origin + window.location.pathname;
        const shareUrl = `${baseUrl}?name=${encodeURIComponent(personName)}&q=${encodeURIComponent(question)}`;

        shareInput.value = shareUrl;
        shareSection.classList.remove('hidden');
    });

    copyBtn.addEventListener('click', () => {
        shareInput.select();
        document.execCommand('copy');
        copyBtn.textContent = 'Copied! ✅';
        setTimeout(() => {
            copyBtn.textContent = 'Copy';
        }, 2000);
    });

    let dodgeCount = 0;

    // Dodging Logic for No Button
    const moveButton = () => {
        // Switch to fixed positioning on first interaction to allow free movement
        if (noBtn.style.position !== 'fixed') {
            // Get current position before switching to fixed to avoid jump
            const rect = noBtn.getBoundingClientRect();
            noBtn.style.left = `${rect.left}px`;
            noBtn.style.top = `${rect.top}px`;
            noBtn.style.position = 'fixed';
            noBtn.style.margin = '0';
            noBtn.style.zIndex = '9999';
        }

        const padding = 30;
        const btnWidth = noBtn.offsetWidth;
        const btnHeight = noBtn.offsetHeight;

        // Get Yes button bounds to avoid overlap
        const yesRect = yesBtn.getBoundingClientRect();

        let newX, newY;
        let attempts = 0;
        const maxAttempts = 50; // Increased attempts for better placement

        do {
            newX = Math.random() * (window.innerWidth - btnWidth - padding * 2) + padding;
            newY = Math.random() * (window.innerHeight - btnHeight - padding * 2) + padding;
            attempts++;

            // Check for overlap with 'Yes' button area (with generous buffer)
            const buffer = 80;
            const isOverlappingYes = (
                newX < yesRect.right + buffer &&
                newX + btnWidth > yesRect.left - buffer &&
                newY < yesRect.bottom + buffer &&
                newY + btnHeight > yesRect.top - buffer
            );

            // Also avoid jumping directly under the cursor
            // (Simplified: just check a few more positions if it's too close to the center)

            if (!isOverlappingYes || attempts >= maxAttempts) break;
        } while (true);

        noBtn.style.left = `${newX}px`;
        noBtn.style.top = `${newY}px`;

        dodgeCount++;

        // Update tease text based on count
        if (dodgeCount >= 10) {
            teaseText.textContent = "Okay, you're persistent! But still No! 😂";
            teaseText.style.color = "#c9184a";
            teaseText.style.fontSize = "1.2rem";
        } else {
            teaseText.textContent = teases[Math.floor(Math.random() * teases.length)];
        }

        // Playful rotation and scale
        const rotation = (Math.random() - 0.5) * 40;
        noBtn.style.transform = `rotate(${rotation}deg) scale(1.1)`;

        setTimeout(() => {
            noBtn.style.transform = `rotate(${rotation}deg) scale(1)`;
        }, 200);
    };

    noBtn.addEventListener('mouseover', moveButton);
    noBtn.addEventListener('touchstart', (e) => {
        e.preventDefault();
        moveButton();
    });

    yesBtn.addEventListener('click', () => {
        step2.classList.add('hidden');
        step3.classList.remove('hidden');
        successTitle.textContent = `Yay, ${personName}! 💖`;
        startCelebration();
    });

    resetBtn.addEventListener('click', () => {
        window.location.href = window.location.origin + window.location.pathname;
    });

    let celebrationInterval;
    function startCelebration() {
        const container = document.getElementById('celebration');
        container.innerHTML = ''; // Clear previous
        celebrationInterval = setInterval(() => {
            const heart = document.createElement('div');
            heart.classList.add('floating-heart');
            heart.innerHTML = '❤️';
            heart.style.left = Math.random() * 100 + 'vw';
            heart.style.animationDuration = (Math.random() * 2 + 2) + 's';
            heart.style.fontSize = (Math.random() * 20 + 20) + 'px';
            container.appendChild(heart);

            setTimeout(() => heart.remove(), 4000);
        }, 300);
    }
});
