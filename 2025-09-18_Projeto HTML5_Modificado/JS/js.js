// js.js

// Garante que o código JavaScript só será executado após o DOM estar completamente carregado.
// Isso é uma boa prática para evitar erros ao tentar manipular elementos que ainda não existem na página.
$(document).ready(function() {
    console.log("Documento carregado, JavaScript e jQuery prontos!");

    // --- Animação de Fade-in para as seções ao carregar a página (JavaScript Puro) ---
    // Seleciona todas as seções com a classe 'content-section'
    const sections = document.querySelectorAll('.content-section');
    const observerOptions = {
        root: null, // Observa a viewport
        rootMargin: '0px',
        threshold: 0.1 // 10% da seção precisa estar visível para disparar
    };

    // Callback executado quando um elemento entra ou sai da viewport
    const sectionObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Adiciona a classe 'fade-in' quando a seção entra na viewport
                entry.target.classList.add('fade-in');
                // Para de observar a seção para que a animação não se repita
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observa cada seção
    sections.forEach(section => {
        sectionObserver.observe(section);
    });

    // --- Funcionalidade do Menu Hamburger (JavaScript Puro) ---
    const navToggle = document.querySelector('.nav-toggle');
    const navList = document.querySelector('.nav-list');

    navToggle.addEventListener('click', function() {
        navList.classList.toggle('active'); // Alterna a classe 'active' para mostrar/esconder o menu
    });

    // Fecha o menu hamburger se um link for clicado (para navegação em SPA-like)
    navList.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            if (navList.classList.contains('active')) {
                navList.classList.remove('active');
            }
        });
    });


    // --- 1. Manipulação de DOM com jQuery ---
    // Altera o texto de um parágrafo ao clicar em um botão
    $('#mudar-texto-btn').on('click', function() {
        $('#paragrafo-exemplo').text('O texto foi alterado com jQuery!');
        $(this).text('Texto Alterado!'); // Muda o texto do próprio botão
    });

    // --- 1. Manipulação de DOM com JavaScript Puro ---
    // Altera a cor de fundo de um parágrafo ao clicar em outro botão
    const mudarCorBtn = document.getElementById('mudar-cor-btn');
    const paragrafoExemplo = document.getElementById('paragrafo-exemplo');

    if (mudarCorBtn && paragrafoExemplo) {
        mudarCorBtn.addEventListener('click', function() {
            // Alterna entre duas cores de fundo
            if (paragrafoExemplo.style.backgroundColor === 'lightblue') {
                paragrafoExemplo.style.backgroundColor = '#f0f0f0'; // Cor padrão
            } else {
                paragrafoExemplo.style.backgroundColor = 'lightblue'; // Nova cor
            }
            paragrafoExemplo.style.transition = 'background-color 0.5s ease'; // Adiciona transição
        });
    }

    // --- 2. Tratamento de Eventos (Mouse) com jQuery ---
    // Monitora o movimento do mouse em uma área específica
    const $areaInterativa = $('#area-interativa');
    const $mouseCoords = $('#mouse-coords');

    $areaInterativa.on('mousemove', function(event) {
        // Posição do mouse em relação ao documento
        const mouseX = event.pageX;
        const mouseY = event.pageY;

        // Posição do mouse em relação ao elemento interativo
        const offset = $(this).offset();
        const relativeX = event.pageX - offset.left;
        const relativeY = event.pageY - offset.top;

        $mouseCoords.text(`Coordenadas: (Doc: ${mouseX}, ${mouseY} | Elem: ${relativeX}, ${relativeY})`);
    });

    $areaInterativa.on('mouseleave', function() {
        $mouseCoords.text('Coordenadas: (0, 0)');
    });

    // --- 3. Animações ou Efeitos Visuais com jQuery ---
    // Mostra/Esconde uma caixa com um efeito de slide
    $('#toggle-box-btn').on('click', function() {
        $('#animated-box').slideToggle('slow', function() {
            // Callback após a animação
            if ($(this).is(':visible')) {
                console.log('Caixa visível!');
            } else {
                console.log('Caixa escondida!');
            }
        });
    });

    // --- 4. Requisição AJAX (Opcional) com jQuery ---
    // Simula o carregamento de dados de um arquivo local ou API
    $('#carregar-dados-btn').on('click', function() {
        const $ajaxResult = $('#ajax-result');
        $ajaxResult.html('Carregando dados...'); // Feedback visual

        // Simulação de requisição AJAX para um arquivo de texto local (ou um endpoint de API real)
        // Nota: Para este exemplo funcionar localmente sem um servidor, você precisaria de um arquivo 'dados.txt'
        // no mesmo diretório ou de um servidor local para servir o HTML e o TXT.
        // Se este arquivo não existir, o erro será capturado.
        $.ajax({
            url: 'data/dummy_data.json', // URL fictícia; substitua por um JSON real ou API
            method: 'GET',
            dataType: 'json', // Esperamos um JSON como resposta
            timeout: 3000, // Tempo limite de 3 segundos
            success: function(response) {
                // console.log("Dados recebidos:", response);
                $ajaxResult.empty(); // Limpa o conteúdo anterior
                if (response && response.title && response.content) {
                    $ajaxResult.append(`<h4>${response.title}</h4>`);
                    $ajaxResult.append(`<p>${response.content}</p>`);
                } else {
                    $ajaxResult.html('<p>Conteúdo de exemplo carregado via AJAX.</p><p>Simulando dados de um servidor.</p>');
                }
            },
            error: function(xhr, status, error) {
                console.error("Erro na requisição AJAX:", status, error);
                $ajaxResult.html('<p style="color: red;">Erro ao carregar os dados. Verifique o console para detalhes ou crie um arquivo "data/dummy_data.json".</p>');
                // Exemplo de como seria um `data/dummy_data.json`:
                // { "title": "Dados Carregados!", "content": "Este conteúdo veio de uma requisição AJAX simulada." }
            },
            complete: function() {
                console.log('Requisição AJAX completa.');
            }
        });
    });

    // --- Detalhes adicionais para a seção de características (jQuery) ---
    $('.toggle-features-btn').on('click', function() {
        $('.hidden-details').slideToggle();
        if ($(this).text() === 'Mostrar/Esconder Detalhes') {
            $(this).text('Esconder Detalhes');
        } else {
            $(this).text('Mostrar/Esconder Detalhes');
        }
    });


    // --- Exibir Data e Hora Atual (JavaScript Puro) ---
    // Função para formatar a data e hora
    function formatDateTime(date) {
        const options = {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
            hour12: false
        };
        return date.toLocaleDateString('pt-BR', options);
    }

    // Atualiza a data e hora a cada segundo
    function updateDateTime() {
        const now = new Date();
        document.getElementById('current-datetime').textContent = formatDateTime(now);
    }

    // Chama a função imediatamente e depois a cada segundo
    updateDateTime();
    setInterval(updateDateTime, 1000);
});