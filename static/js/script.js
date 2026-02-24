// Immersive Hacker Theme Scripts + Double Cursor

document.addEventListener('DOMContentLoaded', () => {

    // --- Custom Cursor & Trails ---
    const cursor = document.getElementById('custom-cursor');
    const body = document.body;

    if (cursor) {
        // Create Trail (Ghost) - Close Follower
        const trail = document.createElement('div');
        trail.classList.add('cursor-trail');
        body.appendChild(trail);

        // Create Phantom (Double) - Heavy Lag / Outlined
        const phantom = document.createElement('div');
        phantom.classList.add('cursor-phantom');
        body.appendChild(phantom);

        let mouseX = 0, mouseY = 0;
        let trailX = 0, trailY = 0;
        let phantomX = 0, phantomY = 0;

        document.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;

            // Move main cursor instantly
            cursor.style.transform = `translate(${mouseX}px, ${mouseY}px)`;
        });

        // Smooth physics loop
        function animateCursor() {
            // Trail logic (Medium speed)
            trailX += (mouseX - trailX) * 0.3;
            trailY += (mouseY - trailY) * 0.3;
            trail.style.transform = `translate(${trailX}px, ${trailY}px)`;

            // Phantom logic (Slower speed - The "Double" Effect)
            phantomX += (mouseX - phantomX) * 0.12;
            phantomY += (mouseY - phantomY) * 0.12;
            phantom.style.transform = `translate(${phantomX}px, ${phantomY}px)`;

            requestAnimationFrame(animateCursor);
        }
        animateCursor();

        // Hover effects
        document.querySelectorAll('a, .project-item').forEach(el => {
            el.addEventListener('mouseenter', () => {
                // Main cursor expands
                cursor.style.transform = `translate(${mouseX}px, ${mouseY}px) scale(1.5)`;
                cursor.style.backgroundColor = '#ccffcc';
                cursor.style.boxShadow = '0 0 15px #00ff00';

                // Phantom expands differently
                phantom.style.borderColor = '#ccffcc';
                phantom.style.width = '25px';
                phantom.style.height = '25px';
            });
            el.addEventListener('mouseleave', () => {
                cursor.style.transform = `translate(${mouseX}px, ${mouseY}px) scale(1)`;
                cursor.style.backgroundColor = '#00ff00';
                cursor.style.boxShadow = '0 0 10px #00ff00';

                phantom.style.borderColor = '#008f00';
                phantom.style.width = '14px';
                phantom.style.height = '14px';
            });
        });

        // Click Burst
        document.addEventListener('mousedown', (e) => {
            const burst = document.createElement('div');
            burst.classList.add('click-burst');
            burst.style.left = `${e.clientX}px`;
            burst.style.top = `${e.clientY}px`;
            body.appendChild(burst);

            setTimeout(() => { burst.remove(); }, 500);
        });
    }

    // --- Matrix Rain Effect ---
    const canvas = document.getElementById('matrix-canvas');
    if (canvas) {
        const ctx = canvas.getContext('2d');
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;

        const katakana = 'アァカサタナハマヤャラワガザダバパイィキシチニヒミリヰギジヂビピウゥクスツヌフムユュルグズブヅプエェケセテネヘメレヱゲゼデベペオォコソトノホモヨョロヲゴゾドボポヴッン';
        const latin = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
        const nums = '0123456789';
        const alphabet = katakana + latin + nums;

        const fontSize = 16;
        const columns = canvas.width / fontSize;
        const drops = [];
        for (let x = 0; x < columns; x++) { drops[x] = 1; }

        const draw = () => {
            ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
            ctx.fillRect(0, 0, canvas.width, canvas.height);
            ctx.fillStyle = '#0F0';
            ctx.font = fontSize + 'px monospace';

            for (let i = 0; i < drops.length; i++) {
                const text = alphabet.charAt(Math.floor(Math.random() * alphabet.length));
                ctx.fillText(text, i * fontSize, drops[i] * fontSize);
                if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) drops[i] = 0;
                drops[i]++;
            }
        };
        setInterval(draw, 33);
        window.addEventListener('resize', () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        });
    }

    // --- Typing Effect ---
    const nameElement = document.querySelector('.typing-text');
    if (nameElement) {
        const text = nameElement.innerText;
        nameElement.innerText = '';
        let i = 0;
        function typeWriter() {
            if (i < text.length) {
                nameElement.innerHTML += text.charAt(i);
                i++;
                setTimeout(typeWriter, 100);
            } else {
                nameElement.classList.add('typing-cursor');
            }
        }
        setTimeout(typeWriter, 500);
    }
});
