$(document).ready(function() {
    // 1. Rolagem suave para links de âncora
    $('a.btn-scroll, .main-nav a').on('click', function(event) {
        if (this.hash !== "") {
            event.preventDefault(); // Previne o comportamento padrão do link
            var hash = this.hash; // Pega o hash do link (ex: #dev-mobile)

            // Usa jQuery para animar a rolagem da página
            $('html, body').animate({
                scrollTop: $(hash).offset().top - $('.main-header').outerHeight() // Rola até a seção, descontando a altura do header fixo
            }, 800, function(){
                // Adiciona o hash na URL após a rolagem (opcional)
                window.location.hash = hash;
            });
        }
    });

    // 2. Animação de elementos ao aparecer na tela (fade-in, slide-in)
    function checkAnimateOnScroll() {
        // Itera sobre cada seção que tem a classe 'animated-section'
        $('.animated-section').each(function() {
            var section = $(this);
            // Posição do topo da seção em relação ao documento
            var sectionTop = section.offset().top;
            // Altura da janela de visualização
            var windowHeight = $(window).height();
            // Posição atual da rolagem do usuário
            var scrollPosition = $(window).scrollTop();

            // Condição para o elemento ser considerado "visível"
            // Se o topo da seção estiver abaixo do limite superior da tela
            // E acima do limite inferior (um pouco antes de sair da tela)
            if (sectionTop < (scrollPosition + windowHeight * 0.8) && sectionTop > (scrollPosition - section.outerHeight() * 0.5)) {
                section.addClass('is-visible'); // Adiciona a classe que dispara a animação CSS
            } else {
                // Opcional: remover a classe para reanimar ao rolar para cima e para baixo
                // section.removeClass('is-visible');
            }
        });
    }

    // Executa a função uma vez no carregamento da página
    checkAnimateOnScroll();

    // Executa a função sempre que o usuário rolar a página
    $(window).on('scroll', function() {
        checkAnimateOnScroll();
    });

    // 3. Efeito de zoom sutil nas imagens ao passar o mouse (já feito via CSS, mas poderia ser jQuery)
    // Se quisesse fazer com jQuery:
    // $('.image-container').hover(
    //     function() { $(this).find('img').css('transform', 'scale(1.05)'); },
    //     function() { $(this).find('img').css('transform', 'scale(1)'); }
    // );
    // Decidi manter no CSS pois é mais performático para animações simples de hover.
});