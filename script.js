document.addEventListener('DOMContentLoaded', () => {
    // PAGE 1: Redirect to page2
    const goBtn = document.getElementById('letsGoBtn');
    if (goBtn) {
        goBtn.addEventListener('click', () => {
            document.body.style.transition = 'opacity 0.5s ease';
            document.body.style.opacity = '0';
            setTimeout(() => {
                window.location.href = 'page2.html';
            }, 400);
        });
    }

    // PAGE 2: Additional functionality
    const isPageTwo = document.querySelector('.page-two');
    if (isPageTwo) {
        // Re-trigger animation
        const flowTitle = document.querySelector('.fancy-title');
        if (flowTitle) {
            flowTitle.style.animation = 'none';
            setTimeout(() => {
                flowTitle.style.animation = 'smoothRise 0.9s forwards';
            }, 50);
        }

        // Audio error fallback
        const audioPlayer = document.getElementById('birthdaySong');
        if (audioPlayer) {
            audioPlayer.addEventListener('error', () => {
                const fallbackMsg = document.createElement('div');
                fallbackMsg.style.color = '#ffcf9a';
                fallbackMsg.style.fontSize = '0.75rem';
                fallbackMsg.style.marginTop = '8px';
                fallbackMsg.innerText = "🎵 'E ku odun, baba mi! Happy birthday, dear father!' 🎵";
                document.querySelector('.music-section')?.appendChild(fallbackMsg);
            });
        }

        // Lazy load images
        const images = document.querySelectorAll('img');
        images.forEach(img => {
            img.loading = 'lazy';
        });
    }

    // Floating particles for both pages
    function createFloatingParticles() {
        const particlesContainer = document.querySelector('.particles');
        if (!particlesContainer) return;
        
        for (let i = 0; i < 50; i++) {
            const dot = document.createElement('div');
            dot.style.position = 'absolute';
            dot.style.width = Math.random() * 6 + 2 + 'px';
            dot.style.height = dot.style.width;
            dot.style.backgroundColor = `rgba(255, 210, 90, ${Math.random() * 0.5 + 0.1})`;
            dot.style.borderRadius = '50%';
            dot.style.left = Math.random() * 100 + '%';
            dot.style.top = Math.random() * 100 + '%';
            dot.style.animation = `floatParticle ${Math.random() * 12 + 8}s infinite linear`;
            dot.style.pointerEvents = 'none';
            particlesContainer.appendChild(dot);
        }
        
        const styleSheet = document.createElement('style');
        styleSheet.textContent = `
            @keyframes floatParticle {
                0% { transform: translateY(0px) translateX(0px); opacity: 0.2; }
                50% { transform: translateY(-40px) translateX(20px); opacity: 0.7; }
                100% { transform: translateY(-90px) translateX(-15px); opacity: 0; }
            }
        `;
        document.head.appendChild(styleSheet);
    }
    
    createFloatingParticles();
});