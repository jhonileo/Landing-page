document.addEventListener('DOMContentLoaded', function() {
    // Configuração do carrossel
    const carousel = document.getElementById("carousel");
    const controls = document.getElementById("controls").children;
    const totalSlides = carousel.children.length;
    let index = 0;
    let intervalId = null;

    function showSlide(i) {
        index = i;
        // Move o carrossel horizontalmente
        carousel.style.transform = `translateX(-${index * 100}%)`;
        
        // Atualiza os controles
        for (let c = 0; c < controls.length; c++) {
            controls[c].classList.remove("active");
        }
        controls[index].classList.add("active");
    }

    // Inicia a troca automática
    function startAutoSlide() {
        intervalId = setInterval(() => {
            index = (index + 1) % totalSlides;
            showSlide(index);
        }, 4000);
    }

    // Para a troca automática
    function stopAutoSlide() {
        clearInterval(intervalId);
    }

    // Clique manual nas bolinhas
    for (let i = 0; i < controls.length; i++) {
        controls[i].addEventListener('click', () => {
            stopAutoSlide();
            showSlide(i);
            startAutoSlide();
        });
    }

    // Inicia o carrossel
    startAutoSlide();
    
    // Pausa quando o mouse está sobre o carrossel
    carousel.addEventListener('mouseenter', stopAutoSlide);
    carousel.addEventListener('mouseleave', startAutoSlide);

    // Configuração do modal de vídeo
    const videoModal = document.getElementById('videoModal');
    const videoPlayer = document.getElementById('videoPlayer');
    
    // Função para abrir o vídeo
    window.openVideo = function(videoId) {
        let videoUrl = '';
        
        // Defina os URLs dos vídeos locais
        switch(videoId) {
            case 'video1':
                videoUrl = 'videos/VID1';
                break;
            case 'video2':
                videoUrl = 'videos/VID1 (1).mp4';
                break;
            case 'video3':
                videoUrl = 'videos/VID1 (2).mp4';
                break;
        }
        
        // Insere o elemento de vídeo
        videoPlayer.innerHTML = `
            <video controls width="100%" height="100%">
                <source src="${videoUrl}" type="video/mp4">
                Seu navegador não suporta o elemento de vídeo.
            </video>
        `;
        
        // Mostra o modal
        videoModal.classList.add('active');
        
        // Desabilita scroll da página
        document.body.style.overflow = 'hidden';
        
        // Tenta reproduzir automaticamente
        setTimeout(() => {
            const videoElement = videoPlayer.querySelector('video');
            if (videoElement) {
                videoElement.play().catch(e => {
                    console.log('Reprodução automática bloqueada. Use os controles do vídeo.');
                });
            }
        }, 500);
    };
    
    // Função para fechar o vídeo
    window.closeVideo = function() {
        // Para o vídeo
        const videoElement = videoPlayer.querySelector('video');
        if (videoElement) {
            videoElement.pause();
        }
        
        // Esconde o modal
        videoModal.classList.remove('active');
        
        // Remove o vídeo
        videoPlayer.innerHTML = '';
        
        // Habilita scroll da página
        document.body.style.overflow = 'auto';
    };
    
    // Fechar modal clicando fora do conteúdo
    videoModal.addEventListener('click', function(e) {
        if (e.target === this) {
            closeVideo();
        }
    });
    
    // Fechar modal com tecla ESC
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            closeVideo();
        }
    });
});