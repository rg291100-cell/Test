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
        "Maybe Yes? 💖",
        "Give up already! 🤣",
        "Is your mouse broken? 🖱️",
        "Catch me if you can! 🏃‍♀️",
        "No is NOT an option! 🛑",
        "You're making this hard! 😅",
        "Almost had it! 🤏",
        "Keep trying... or NOT! 😜",
        "Yes is right there! ->",
        "Why so stubborn? ❤️",
        "I can do this all day! 💃"
    ];

    let personName = '';
    let dodgeCount = 0;
    let lastTeaseIndex = -1;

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

    // Dodging Logic for No Button
    const moveButton = (e) => {
        // Switch to fixed positioning on first interaction to allow free movement
        if (noBtn.style.position !== 'fixed') {
            const rect = noBtn.getBoundingClientRect();
            noBtn.style.position = 'fixed';
            noBtn.style.left = `${rect.left}px`;
            noBtn.style.top = `${rect.top}px`;
            noBtn.style.margin = '0';
            noBtn.style.zIndex = '9999';
            noBtn.style.transition = 'all 0.2s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
        }

        const padding = 40;
        const btnWidth = noBtn.offsetWidth;
        const btnHeight = noBtn.offsetHeight;
        const yesRect = yesBtn.getBoundingClientRect();

        let newX, newY;
        let attempts = 0;
        const maxAttempts = 50;

        do {
            newX = Math.random() * (window.innerWidth - btnWidth - padding * 2) + padding;
            newY = Math.random() * (window.innerHeight - btnHeight - padding * 2) + padding;
            attempts++;

            const buffer = 100;
            const isOverlappingYes = (
                newX < yesRect.right + buffer &&
                newX + btnWidth > yesRect.left - buffer &&
                newY < yesRect.bottom + buffer &&
                newY + btnHeight > yesRect.top - buffer
            );

            // Also avoid the current mouse position if possible
            const mouseBuffer = 100;
            const isNearMouse = e && (
                Math.abs(newX + btnWidth / 2 - e.clientX) < mouseBuffer &&
                Math.abs(newY + btnHeight / 2 - e.clientY) < mouseBuffer
            );

            if ((!isOverlappingYes && !isNearMouse) || attempts >= maxAttempts) break;
        } while (true);

        noBtn.style.left = `${newX}px`;
        noBtn.style.top = `${newY}px`;

        dodgeCount++;

        // Select a different tease every time
        let teaseIndex;
        do {
            teaseIndex = Math.floor(Math.random() * teases.length);
        } while (teaseIndex === lastTeaseIndex);

        lastTeaseIndex = teaseIndex;
        teaseText.textContent = teases[teaseIndex];

        if (dodgeCount >= 10) {
            teaseText.style.color = "#ff4d6d";
            teaseText.style.fontWeight = "800";
            teaseText.style.transform = "scale(1.1)";
        } else {
            // Reset styles if dodgeCount drops below 10 (e.g., if logic changes or for consistency)
            teaseText.style.color = ""; // Reset to default
            teaseText.style.fontWeight = ""; // Reset to default
            teaseText.style.transform = ""; // Reset to default
        }


        // Playful rotation and scale
        const rotation = (Math.random() - 0.5) * 40;
        noBtn.style.transform = `rotate(${rotation}deg) scale(1.1)`;

        setTimeout(() => {
            noBtn.style.transform = `rotate(${rotation}deg) scale(1)`;
        }, 200);
    };

    noBtn.addEventListener('mouseover', moveButton);
    noBtn.addEventListener('click', (e) => {
        e.preventDefault();
        moveButton(e);
    });
    noBtn.addEventListener('touchstart', (e) => {
        e.preventDefault();
        moveButton(e.touches[0]);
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
