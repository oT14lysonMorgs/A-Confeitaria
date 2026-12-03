document.addEventListener('DOMContentLoaded', () => {

    // 1. MÁQUINA DE ESCREVER NO TÍTULO PRINCIPAL
    const titulo = document.querySelector('.hero-conteudo h1');
    if (titulo) {
        const textoOriginal = titulo.textContent;
        titulo.textContent = '';
        let i = 0;

        function digitar() {
            if (i < textoOriginal.length) {
                titulo.textContent += textoOriginal.charAt(i);
                i++;
                setTimeout(digitar, 40);
            }
        }
        digitar();
    }

    // 2. SPOTLIGHT + GIRO 360° NOS CARDS DE SERVIÇOS
    const cards = document.querySelectorAll('.card');
    cards.forEach(card => {
        let angulo = 0;

        card.addEventListener('mouseenter', () => {
            angulo += 360;
            card.style.transition = 'transform 0.7s cubic-bezier(0.34, 1.56, 0.64, 1)';
            card.style.transform = `rotateY(${angulo}deg) scale(1.05)`;
        });

        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const corBrilho = card.classList.contains('card-destaque')
                ? 'rgba(255, 166, 0, 0.35)'
                : 'rgba(255, 255, 255, 0.45)';

            card.style.backgroundImage = `radial-gradient(circle 140px at ${x}px ${y}px, ${corBrilho}, transparent 80%)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = `rotateY(${angulo}deg) scale(1)`;
            card.style.backgroundImage = 'none';
        });
    });

    // 3. EXPLOSÃO DE EMOJIS AO CLICAR NOS BOTÕES
    const botoes = document.querySelectorAll('.btn-primario, .btn-destaque');
    const emojis = ['🔥', '😂', '🚀', '🐱', '🤖', '😌', '✨'];

    botoes.forEach(botao => {
        botao.addEventListener('click', (e) => {
            for (let i = 0; i < 15; i++) {
                const span = document.createElement('span');
                span.textContent = emojis[Math.floor(Math.random() * emojis.length)];

                Object.assign(span.style, {
                    position: 'fixed',
                    left: `${e.clientX}px`,
                    top: `${e.clientY}px`,
                    fontSize: `${Math.random() * 15 + 18}px`,
                    pointerEvents: 'none',
                    zIndex: '9999',
                    transition: 'transform 1s ease-out, opacity 1s ease-out'
                });

                document.body.appendChild(span);

                const destinoX = (Math.random() - 0.5) * 250;
                const destinoY = (Math.random() - 0.5) * 250 - 50;
                const giro = (Math.random() - 0.5) * 360;

                requestAnimationFrame(() => {
                    span.style.transform = `translate(${destinoX}px, ${destinoY}px) rotate(${giro}deg)`;
                    span.style.opacity = '0';
                });

                setTimeout(() => span.remove(), 1000);
            }
        });
    });

    // 4. SCROLL SUAVE NOS LINKS DO MENU
    document.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener('click', function (e) {
            e.preventDefault();
            const destino = document.querySelector(this.getAttribute('href'));
            if (destino) {
                destino.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    // 5. EFEITO HACKER NO LOGO AO PASSAR O MOUSE
    const logo = document.querySelector('.logo');
    if (logo) {
        const textoOriginal = logo.textContent;
        const letras = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%';

        logo.addEventListener('mouseenter', () => {
            let iteracao = 0;
            const intervalo = setInterval(() => {
                logo.textContent = textoOriginal
                    .split('')
                    .map((letra, index) => {
                        if (index < iteracao) return textoOriginal[index];
                        return letras[Math.floor(Math.random() * letras.length)];
                    })
                    .join('');

                if (iteracao >= textoOriginal.length) clearInterval(intervalo);
                iteracao += 0.5;
            }, 30);
        });
    }

    // 6. RASTRO DE PARTÍCULAS NO CURSOR DO MOUSE
    window.addEventListener('mousemove', (e) => {
        if (Math.random() > 0.3) return;

        const particula = document.createElement('div');
        Object.assign(particula.style, {
            position: 'fixed',
            left: `${e.clientX}px`,
            top: `${e.clientY}px`,
            width: '8px',
            height: '8px',
            borderRadius: '50%',
            backgroundColor: Math.random() > 0.5 ? '#ffa600' : '#4a379e',
            pointerEvents: 'none',
            zIndex: '9998',
            transition: 'transform 0.6s ease-out, opacity 0.6s ease-out'
        });
        document.body.appendChild(particula);

        requestAnimationFrame(() => {
            particula.style.transform = `translate(${(Math.random() - 0.5) * 40}px, ${(Math.random() - 0.5) * 40}px) scale(0)`;
            particula.style.opacity = '0';
        });

        setTimeout(() => particula.remove(), 600);
    });

    // 7. EFEITO MAGNÉTICO NOS BOTÕES
    botoes.forEach(botao => {
        botao.style.display = 'inline-block';
        botao.style.transition = 'transform 0.2s ease-out';

        botao.addEventListener('mousemove', (e) => {
            const rect = botao.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            botao.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px)`;
        });

        botao.addEventListener('mouseleave', () => {
            botao.style.transform = 'translate(0px, 0px)';
        });
    });

    // 8. BOTÃO FLUTUANTE "MODO CAOS / SURTO"
    const btnCaos = document.createElement('button');
    btnCaos.textContent = '🚨 MODO SURTO';
    Object.assign(btnCaos.style, {
        position: 'fixed',
        bottom: '20px',
        left: '20px',
        padding: '12px 18px',
        backgroundColor: '#ff0055',
        color: 'white',
        fontWeight: 'bold',
        border: '3px solid white',
        borderRadius: '30px',
        cursor: 'pointer',
        zIndex: '10001',
        boxShadow: '0 4px 15px rgba(0,0,0,0.4)'
    });
    document.body.appendChild(btnCaos);

    let caosAtivo = false;
    let intervaloCaos;

    btnCaos.addEventListener('click', (e) => {
        e.stopPropagation();
        caosAtivo = !caosAtivo;

        if (caosAtivo) {
            btnCaos.textContent = '🛑 PARAR SURTO';
            intervaloCaos = setInterval(() => {
                document.body.style.filter = `hue-rotate(${Math.random() * 360}deg)`;
                document.body.style.transform = `rotate(${(Math.random() - 0.5) * 4}deg)`;
            }, 120);
        } else {
            btnCaos.textContent = '🚨 MODO SURTO';
            clearInterval(intervaloCaos);
            document.body.style.filter = 'none';
            document.body.style.transform = 'none';
        }
    });

    // 9. REAÇÃO AO COPIAR TEXTO (CTRL + C)
    document.addEventListener('copy', (e) => {
        const selecao = window.getSelection().toString();
        if (selecao && e.clipboardData) {
            e.clipboardData.setData('text/plain', `${selecao} — Roubado da MemeCorp™ 🚔`);
            e.preventDefault();
            mostrarAviso('🚔 Ei! Eu vi você dando Ctrl+C! Créditos adicionados.');
        }
    });

    function mostrarAviso(mensagem) {
        const toast = document.createElement('div');
        toast.textContent = mensagem;
        Object.assign(toast.style, {
            position: 'fixed',
            top: '20px',
            left: '50%',
            transform: 'translateX(-50%)',
            backgroundColor: '#4a379e',
            color: '#ffa600',
            padding: '12px 24px',
            borderRadius: '30px',
            fontWeight: 'bold',
            border: '2px solid #ffa600',
            boxShadow: '0 4px 15px rgba(0,0,0,0.4)',
            zIndex: '10020'
        });
        document.body.appendChild(toast);
        setTimeout(() => toast.remove(), 3000);
    }

    // 10. EFEITO GELATINA AO ROLAR RÁPIDO
    let ultimoScroll = window.scrollY;
    let timerGelatina;

    window.addEventListener('scroll', () => {
        const velocidade = window.scrollY - ultimoScroll;
        ultimoScroll = window.scrollY;
        const inclinacao = Math.max(-10, Math.min(10, velocidade * 0.15));

        cards.forEach(card => {
            card.style.transition = 'transform 0.1s ease-out';
            card.style.transform = `skewY(${inclinacao}deg)`;
        });

        clearTimeout(timerGelatina);
        timerGelatina = setTimeout(() => {
            cards.forEach(card => {
                card.style.transition = 'transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)';
                card.style.transform = 'skewY(0deg)';
            });
        }, 120);
    });

    // 11. CONTADOR DE TEMPO PERDIDO NA MEMECORP
    const rodape = document.querySelector('#contato');
    if (rodape) {
        const contadorTempo = document.createElement('p');
        contadorTempo.style.marginTop = '10px';
        contadorTempo.style.color = '#ffa600';
        contadorTempo.style.fontWeight = 'bold';
        rodape.appendChild(contadorTempo);

        let segundos = 0;
        setInterval(() => {
            segundos++;
            let frase = 'Explorando memes...';
            if (segundos >= 60) frase = 'Parabéns, você agora é sócio oficial da MemeCorp! 🏆';
            else if (segundos >= 30) frase = 'Ainda aqui? Vai estudar JavaScript! 💻';
            else if (segundos >= 10) frase = 'Você já podia ter bebido água. 💧';

            contadorTempo.textContent = `⏱️ Tempo na MemeCorp: ${segundos}s — ${frase}`;
        }, 1000);
    }
});