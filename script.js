const envelope = document.querySelector('.envelope-wrapper');
const heart = document.querySelector('.heart');
const textContainer = document.getElementById('text');
const photoBackground = document.getElementById('photo-background');
const giftButton = document.getElementById('gift-button');

const letterText = `<strong>Dear Diệu Linh,</strong>
<p style="text-indent: 15px; margin-top: 10px;">
    Valentine này mình chưa là người yêu của nhau, nhưng a trân trọng vì hiện tại mình đang là người đồng hành của nhau 🥺.Cảm ơn e đã đến bên a và cho a cơ hội được ở cạnh e. A thấy e có một chút chững chạc nhưng lại rất dịu dàng, một chút hồn nhiên nhưng đầy tình cảm. Sự quan tâm và những lời động viên của e khiến a cảm thấy mình thật sự may mắn vì có được mối quan hệ này và rất vui, hạnh phúc 🙆🏻‍♂️Cảm ơn e vì luôn ở bên a, ủng hộ a, dù là lúc vui vẻ hay những khi a tự ti nhất 🙇🏻‍♂️Vì có e, a thấy mọi thứ nhẹ nhàng hơn rất nhiều 🥰
</p>
<p style="text-indent: 15px; margin-top: 10px;">
    Bên Ylinh a học được cách yêu thương nhiều hơn, kiên nhẫn hơn và biết trân trọng những điều nhỏ bé🥺. E không chỉ là người a yêu mà còn là chỗ dựa tinh thần của a nữa. Có những lúc a chỉ gọi “Ylinh ơiii, c ơiii, e ơii…” dù không nói gì nhiều, chỉ vì a muốn được gần e thôi 🥹 .Ngoài gia đình, e là người hiểu và động viên a nhiều nhất 🩷E là động lực để a cố gắng mỗi ngày 🤓để trở thành một người tốt hơn vì e và vì chính a nữa🙆🏻‍♂️👦🏻.
</p>
<p style="text-indent: 15px; margin-top: 10px;">
    Anh rất trân trọng mối quan hệ này và đặc biệt là em, đôi lúc có những lời nói và hành động không hay làm em buồn, cho mtri xin lỗi em nhiều 🥺mt se thay đổi từng chút để làm chỗ dựa cho e.❤️
</p>
<p class="love" style="text-align: center; font-weight: bold; margin-block: 15px;">Love You BBi❤️!!</p>`;

let typingStarted = false;
let waveInterval = null;

function spawnWave() {
    const oldPhotos = document.querySelectorAll('.random-photo');
    oldPhotos.forEach(p => {
        p.classList.remove('show');
        setTimeout(() => p.remove(), 1200);
    });

    const isMobile = window.innerWidth <= 600;
    const rows = isMobile ? 4 : 3;
    const cols = isMobile ? 3 : 4;
    const totalPhotos = 12;

    let positions = [];
    for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
            positions.push({ row: r, col: c });
        }
    }
    positions.sort(() => Math.random() - 0.5);

    for (let i = 0; i < totalPhotos; i++) {
        const img = document.createElement('img');
        img.src = `./style/img/Anh (${(i % 12) + 1}).jpg`;
        img.classList.add('random-photo');

        const pos = positions[i];
        const cellWidth = 100 / cols;
        const cellHeight = 100 / rows;

        const jitterX = (Math.random() - 0.5) * (cellWidth * 0.6);
        const jitterY = (Math.random() - 0.5) * (cellHeight * 0.6);

        const left = (pos.col * cellWidth) + (cellWidth / 2) + jitterX;
        const top = (pos.row * cellHeight) + (cellHeight / 2) + jitterY;

        const rotation = (Math.random() - 0.5) * 30;

        img.style.left = `${left}%`;
        img.style.top = `${top}%`;
        img.style.setProperty('--rotation', `${rotation}deg`);
        img.style.transitionDelay = `${Math.random() * 1}s`;

        photoBackground.appendChild(img);

        setTimeout(() => {
            img.classList.add('show');
        }, 100);
    }
}

// Chỉ lắng nghe sự kiện click trên heart
heart.addEventListener('click', () => {
    envelope.classList.toggle('flap');
    envelope.classList.toggle('open');

    if (envelope.classList.contains('open')) {
        const music = document.getElementById('bg-music');
        if (music) {
            music.play().catch(e => console.log("Audio play failed:", e));
        }
        spawnWave();
        waveInterval = setInterval(spawnWave, 7000);

        if (!typingStarted) {
            typingStarted = true;
            setTimeout(() => {
                startTyping();
            }, 2000);
        }
    } else {
        clearInterval(waveInterval);
        const existingPhotos = document.querySelectorAll('.random-photo');
        existingPhotos.forEach(p => {
            p.classList.remove('show');
            setTimeout(() => p.remove(), 1200);
        });
    }
});

function startTyping() {
    let i = 0;
    textContainer.innerHTML = '';

    function type() {
        if (i < letterText.length) {
            if (letterText.charAt(i) === '<') {
                let tagEnd = letterText.indexOf('>', i);
                if (tagEnd !== -1) {
                    textContainer.innerHTML += letterText.substring(i, tagEnd + 1);
                    i = tagEnd + 1;
                }
            } else {
                textContainer.innerHTML += letterText.charAt(i);
                i++;
            }

            const letter = document.querySelector('.letter');
            letter.scrollTop = letter.scrollHeight;

            setTimeout(type, 30);
        } else {
            document.body.classList.add('typing-done');
            setTimeout(() => {
                giftButton.classList.add('show');
                const letter = document.querySelector('.letter');
                letter.scrollTop = letter.scrollHeight;
            }, 500);
        }
    }

    type();
}

giftButton.addEventListener('click', () => {
    if (typeof window.initUniverse === 'function') {
        window.initUniverse();
    }
});

