
document.addEventListener('DOMContentLoaded', () => {

    const menuToggle = document.getElementById('menu-toggle');
    const navMenu = document.getElementById('nav-menu');

    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', () => {
           
            navMenu.classList.toggle('active');
        
            menuToggle.classList.toggle('active');
        });
    }

    const faqPerguntas = document.querySelectorAll('.faq-item h4');

    faqPerguntas.forEach(pergunta => {
        const resposta = pergunta.nextElementSibling;
        if (resposta && resposta.tagName === 'P') {
            resposta.style.display = 'none';
        }

        pergunta.addEventListener('click', () => {
            if (resposta && resposta.tagName === 'P') {
                // Alterna a exibição da resposta
                const isVisible = resposta.style.display === 'block';
                resposta.style.display = isVisible ? 'none' : 'block';
                pergunta.classList.toggle('active'); 
            }
        });
    });

    const contactForm = document.getElementById('contact-form');

    if (contactForm) {
        contactForm.addEventListener('submit', (event) => {
            
            let isValid = true;
            
            // Seleciona os campos e spans de erro
            const nome = document.getElementById('nome');
            const email = document.getElementById('email');
            const mensagem = document.getElementById('mensagem');
            
            const errorNome = document.getElementById('error-nome');
            const errorEmail = document.getElementById('error-email');
            const errorMensagem = document.getElementById('error-mensagem');


            errorNome.textContent = '';
            errorEmail.textContent = '';
            errorMensagem.textContent = '';

            if (nome.value.trim() === '') {
                isValid = false;
                errorNome.textContent = 'Por favor, preencha seu nome.'; 
            }

            if (mensagem.value.trim() === '') {
                isValid = false;
                errorMensagem.textContent = 'Por favor, escreva uma mensagem.'; 
            }
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (email.value.trim() === '') {
                isValid = false;
                errorEmail.textContent = 'Por favor, preencha seu e-mail.'; 
            } else if (!emailRegex.test(email.value)) {
                isValid = false;
                errorEmail.textContent = 'Por favor, insira um e-mail válido.'; 
            }
            if (!isValid) {
                event.preventDefault();
            } else {
                localStorage.setItem('userName', nome.value);
            }
        });
    }

    const mensagemInput = document.getElementById('mensagem');
    if (mensagemInput) {
        mensagemInput.value = sessionStorage.getItem('draftMessage') || '';
    
        mensagemInput.addEventListener('keyup', () => {
            sessionStorage.setItem('draftMessage', mensagemInput.value);
        });

        // Limpa o rascunho após o envio
        contactForm.addEventListener('submit', () => {
             if (isValid) { sessionStorage.removeItem('draftMessage');
             }
        });
    }

});