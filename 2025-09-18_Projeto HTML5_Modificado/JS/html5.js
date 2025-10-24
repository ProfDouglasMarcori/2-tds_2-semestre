$(document).ready(function() {
    // 1. Smooth Scrolling para links de navegação
    // Ativa o scroll suave para qualquer link que tenha a classe 'scroll-link'
    // ou links de navegação interna (#secao)
    $('a.scroll-link, .nav-list a').on('click', function(event) {
        if (this.hash !== "") {
            event.preventDefault();
            var hash = this.hash;
            $('html, body').animate({
                scrollTop: $(hash).offset().top - $('.main-header').outerHeight() // Ajusta para o tamanho do header fixo
            }, 800, function(){
                window.location.hash = hash;
            });

            // Fechar menu mobile se estiver aberto
            if ($('.main-nav').hasClass('active')) {
                $('.main-nav').removeClass('active');
                $('.menu-toggle').removeClass('active');
            }
        }
    });

    // 2. Menu Hamburguer Responsivo
    $('.menu-toggle').on('click', function() {
        $(this).toggleClass('active');
        $('.main-nav').toggleClass('active');
    });

    // Fechar menu mobile ao clicar fora dele
    $(document).on('click', function(event) {
        if (!$(event.target).closest('.main-nav').length && !$(event.target).closest('.menu-toggle').length) {
            if ($('.main-nav').hasClass('active')) {
                $('.main-nav').removeClass('active');
                $('.menu-toggle').removeClass('active');
            }
        }
    });


    // 3. Animações de Fade-in ao Rolar a Página
    // Função para verificar se um elemento está visível na viewport
    function checkVisibility() {
        $('.fade-in-on-scroll').each(function() {
            var el = $(this);
            // Verifica se o topo do elemento está acima da linha inferior da viewport
            // e se o fundo do elemento está abaixo da linha superior da viewport
            if (el.offset().top < $(window).scrollTop() + $(window).height() * 0.9 &&
                el.offset().top + el.height() > $(window).scrollTop() + $(window).height() * 0.1) {
                el.addClass('is-visible');
            } else {
                // Opcional: remover a classe para reanimar ao rolar para cima
                // el.removeClass('is-visible');
            }
        });
    }

    // Executa a função na carga da página e no evento de scroll
    $(window).on('scroll resize', checkVisibility);
    checkVisibility(); // Garante que elementos visíveis no carregamento já apareçam animados

    // 4. Acordeão para Seções de Conteúdo
    $('.accordion-header').on('click', function() {
        var $this = $(this);
        var $content = $this.next('.accordion-content');

        // Toggle 'active' class on header
        $this.toggleClass('active');
        // Toggle 'open' class on content for CSS transitions
        $content.toggleClass('open');

        // Close other open accordions, if desired (uncomment below)
        // $('.accordion-header').not($this).removeClass('active');
        // $('.accordion-content').not($content).removeClass('open');
    });

    // 5. Botão "Voltar ao Topo"
    var backToTopButton = $('#backToTopBtn');

    $(window).on('scroll', function() {
        if ($(window).scrollTop() > 300) { // Mostra o botão após rolar 300px
            backToTopButton.fadeIn();
        } else {
            backToTopButton.fadeOut();
        }
    });

    backToTopButton.on('click', function(e) {
        e.preventDefault();
        $('html, body').animate({scrollTop: 0}, 'slow');
    });

    // 6. Ativar link de navegação da seção atual
    $(window).on('scroll', function() {
        var scrollPos = $(document).scrollTop();
        var headerHeight = $('.main-header').outerHeight();

        $('.content-section').each(function() {
            var currLink = $(this);
            var refElement = $(currLink.attr('id'));

            // Ajusta a posição para considerar o header fixo
            if (currLink.offset().top - headerHeight <= scrollPos && currLink.offset().top + currLink.height() > scrollPos) {
                $('.main-nav ul li a').removeClass('active');
                $('.main-nav ul li a[href="#' + currLink.attr('id') + '"]').addClass('active');
            } else {
                $('.main-nav ul li a[href="#' + currLink.attr('id') + '"]').removeClass('active');
            }
        });
    });

    // Ativar o link da primeira seção ao carregar a página
    if ($('.content-section').length > 0) {
        $('.main-nav ul li a[href="#' + $('.content-section:first').attr('id') + '"]').addClass('active');
    }
});