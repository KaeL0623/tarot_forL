const deckScreen = document.getElementById('deck-screen');
const btnPast = document.getElementById('btn-past');
const act1 = document.getElementById('act-1');
const act2 = document.getElementById('act-2');
const act3 = document.getElementById('act-3');
const audioMelody = document.getElementById('audio-melody');
const audioCard = document.getElementById('audio-card');
const btnNextAct2 = document.getElementById('btn-next-act2');
const btnNextAct3 = document.getElementById('btn-next-act3');
const finalMessage = document.getElementById('final-message');

let cardsFlipped = 0;
let currentActCardsTotal = 3;

// INICIAR A JORNADA (ATO 1)
btnPast.addEventListener('click', () => {
    deckScreen.classList.add('hidden');
    act1.classList.remove('hidden');
    cardsFlipped = 0;
    currentActCardsTotal = 3;
    
    audioMelody.volume = 0.5;
    audioMelody.play();
});

// TRANSIÇÃO PARA O ATO 2
btnNextAct2.addEventListener('click', () => {
    act1.classList.add('hidden');
    act2.classList.remove('hidden');
    cardsFlipped = 0; 
    currentActCardsTotal = 3;
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

// TRANSIÇÃO PARA O ATO 3 (O GRANDE FINAL)
btnNextAct3.addEventListener('click', () => {
    act2.classList.add('hidden');
    act3.classList.remove('hidden');
    cardsFlipped = 0; 
    currentActCardsTotal = 6; // Agora são 6 cartas para virar!
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ENGENHARIA DO HOLOGRÁFICO E DO CLIQUE 3D
const cards = document.querySelectorAll('.card-container');

cards.forEach(card => {
    const inner = card.querySelector('.card-inner');

    const handleMove = (e) => {
        if (inner.classList.contains('is-flipped')) return;

        const rect = card.getBoundingClientRect();
        const clientX = e.type.includes('touch') ? e.touches[0].clientX : e.clientX;
        const clientY = e.type.includes('touch') ? e.touches[0].clientY : e.clientY;

        const x = (clientX - rect.left) / rect.width - 0.5;
        const y = (clientY - rect.top) / rect.height - 0.5;

        const rotateX = y * -40; 
        const rotateY = x * 40;

        const glareX = (x + 0.5) * 100;
        const glareY = (y + 0.5) * 100;

        inner.style.setProperty('--rx', `${rotateX}deg`);
        inner.style.setProperty('--ry', `${rotateY}deg`);
        inner.style.setProperty('--gx', `${glareX}%`);
        inner.style.setProperty('--gy', `${glareY}%`);
    };

    const handleLeave = () => {
        if (inner.classList.contains('is-flipped')) return;
        inner.style.setProperty('--rx', `0deg`);
        inner.style.setProperty('--ry', `0deg`);
        inner.style.setProperty('--gx', `50%`);
        inner.style.setProperty('--gy', `50%`);
    };

    const handleFlip = () => {
        if (!inner.classList.contains('is-flipped')) {
            audioCard.currentTime = 0;
            audioCard.play();

            inner.classList.add('is-flipped');
            
            inner.style.setProperty('--rx', `0deg`);
            inner.style.setProperty('--ry', `0deg`);

            cardsFlipped++;
            
            // Lógica de progressão das Fases
            if (!act1.classList.contains('hidden') && cardsFlipped === currentActCardsTotal) {
                setTimeout(() => btnNextAct2.classList.remove('hidden'), 1500);
            }
            
            if (!act2.classList.contains('hidden') && cardsFlipped === currentActCardsTotal) {
                setTimeout(() => btnNextAct3.classList.remove('hidden'), 1500);
            }

            // O FINAL ABSOLUTO - Mostra a mensagem final no Ato 3
            if (!act3.classList.contains('hidden') && cardsFlipped === currentActCardsTotal) {
                setTimeout(() => {
                    finalMessage.classList.remove('hidden');
                    window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' }); // Desce a tela pro final
                }, 1500);
            }
        }
    };

    card.addEventListener('mousemove', handleMove);
    card.addEventListener('mouseleave', handleLeave);
    card.addEventListener('touchmove', handleMove);
    card.addEventListener('touchend', handleLeave);
    card.addEventListener('click', handleFlip);
});