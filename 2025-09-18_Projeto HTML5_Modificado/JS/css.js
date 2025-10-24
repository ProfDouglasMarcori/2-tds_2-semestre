$(document).ready(function() {
    // 1. Navegação Suave (jQuery)
    $('a[href^="#"]').on('click', function(event) {
        var target = $(this.hash);
        if (target.length) {
            event.preventDefault();
            $('html, body').animate({
                scrollTop: target.offset().top - $('header').outerHeight() // Ajusta para o header fixo
            }, 800);
        }
    });

    // 2. Menu Responsivo para Dispositivos Móveis (jQuery)
    $('.menu-toggle').on('click', function() {
        $('.nav-list').toggleClass('active');
        // Alterna o ícone do menu
        $(this).find('i').toggleClass('fa-bars fa-times');
    });

    // Fechar menu mobile ao clicar em um item (se o menu estiver ativo)
    $('.nav-list a').on('click', function() {
        if ($('.nav-list').hasClass('active')) {
            $('.nav-list').removeClass('active');
            $('.menu-toggle i').removeClass('fa-times').addClass('fa-bars');
        }
    });

    // 3. Efeitos Visuais - Fade-in para Seções ao Scroll (jQuery)
    function checkScroll() {
        $('.content-section').each(function() {
            var sectionTop = $(this).offset().top;
            var windowHeight = $(window).height();
            var scrollPosition = $(window).scrollTop();

            // Ativa a classe 'fade-in' quando a seção está 80% visível na tela
            if (sectionTop < scrollPosition + windowHeight * 0.8) {
                $(this).addClass('fade-in');
            }
        });
    }

    $(window).on('scroll', checkScroll);
    checkScroll(); // Chama na carga inicial para seções já visíveis

    // 4. Botão "Voltar ao Topo" (jQuery)
    var scrollToTopBtn = $('#scrollToTopBtn');

    $(window).scroll(function() {
        if ($(this).scrollTop() > 300) { // Mostra o botão após rolar 300px
            scrollToTopBtn.fadeIn();
        } else {
            scrollToTopBtn.fadeOut();
        }
    });

    scrollToTopBtn.on('click', function() {
        $('html, body').animate({
            scrollTop: 0
        }, 800);
        return false;
    });

    // 5. Validação de Formulário Personalizada (JavaScript puro com jQuery para manipulação DOM)
    $('#feedbackForm').on('submit', function(event) {
        event.preventDefault(); // Impede o envio padrão do formulário

        let isValid = true;
        const name = $('#name');
        const email = $('#email');
        const message = $('#message');

        // Limpa mensagens de erro anteriores
        $('.error-message').text('');
        $('#formSuccess').hide();

        // Validação do Nome
        if (name.val().trim() === '') {
            $('#nameError').text('Por favor, digite seu nome.');
            isValid = false;
        } else if (name.val().trim().length < 3) {
             $('#nameError').text('O nome deve ter pelo menos 3 caracteres.');
             isValid = false;
        }

        // Validação do Email
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (email.val().trim() === '') {
            $('#emailError').text('Por favor, digite seu email.');
            isValid = false;
        } else if (!emailRegex.test(email.val().trim())) {
            $('#emailError').text('Por favor, digite um email válido.');
            isValid = false;
        }

        // Validação da Mensagem
        if (message.val().trim() === '') {
            $('#messageError').text('Por favor, digite sua mensagem.');
            isValid = false;
        } else if (message.val().trim().length < 10) {
            $('#messageError').text('A mensagem deve ter pelo menos 10 caracteres.');
            isValid = false;
        }


        if (isValid) {
            // Simula o envio AJAX (você substituiria isso por uma chamada real ao servidor)
            console.log('Formulário válido. Enviando dados...');
            console.log('Nome:', name.val());
            console.log('Email:', email.val());
            console.log('Mensagem:', message.val());

            // Exibe mensagem de sucesso e limpa o formulário
            $('#formSuccess').fadeIn();
            $('#feedbackForm')[0].reset(); // Limpa todos os campos do formulário
            
            // Opcional: Esconde a mensagem de sucesso após alguns segundos
            setTimeout(() => {
                $('#formSuccess').fadeOut();
            }, 5000);
            
            // Exemplo de como uma requisição AJAX real seria (com jQuery)
            /*
            $.ajax({
                url: '/api/submit-feedback', // Endpoint do seu servidor
                type: 'POST',
                data: {
                    name: name.val(),
                    email: email.val(),
                    message: message.val()
                },
                success: function(response) {
                    $('#formSuccess').fadeIn();
                    $('#feedbackForm')[0].reset();
                },
                error: function(xhr, status, error) {
                    alert('Ocorreu um erro ao enviar o feedback. Tente novamente.');
                }
            });
            */
        }
    });
});