document.addEventListener('DOMContentLoaded', () => {
    const audio = document.getElementById('birthdayAudio');
    const button = document.getElementById('playButton');
    const hiddencontent = document.getElementById('hiddencontent');
    const introText = document.getElementById('introText');
    const volumeSlider = document.getElementById('volumeSlider');
    const codeInput = document.getElementById('codeInput');

    hiddencontent.style.display = 'none';

    // Typewriter effect
    const text = introText.textContent;
    introText.innerHTML = '';
    let i = 0;
    const typewriter = setInterval(() => {
        if (i < text.length) {
            introText.innerHTML += (text.charAt(i) === '\n') ? '<br>' : text.charAt(i);
            i++;
        } else {
            clearInterval(typewriter);
        }
    }, 50);

    const correctCode = "03102025";

    function revealContent() {
        audio.play();

        codeInput.style.display = 'none';
        button.style.display = 'none';
        introText.style.opacity = '0';
        introText.style.display = 'none';

        hiddencontent.style.display = 'block';
        setTimeout(() => {
            document.querySelector('#hiddencontent .drawing img').style.opacity = '1';
            document.querySelector('.greeting').style.opacity = '1';
            document.querySelector('.paragraph').style.opacity = '1';
            document.querySelector('.slider-container').style.opacity = '1';
            hiddencontent.style.opacity = '1';
            hiddencontent.style.transform = 'translateY(0)';
        }, 200);
    }

    button.addEventListener('click', () => {
        const enteredCode = codeInput.value.trim();
        if (enteredCode === correctCode) {
            revealContent();
        } else {
            codeInput.style.borderColor = "red";
            codeInput.value = "";
            codeInput.placeholder = "WRONGGG";
            setTimeout(() => {
                codeInput.style.borderColor = "#ff6f91";
                codeInput.placeholder = "Enter your code 💕";
            }, 1500);
        }
    });

    // Allow pressing Enter to trigger the same check
    codeInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            button.click();
        }
    });

    volumeSlider.addEventListener('input', (e) => {
        audio.volume = e.target.value;
    });
});