
        // Esta seção permite você personalizar facilmente os links principais sem precisar caçar no HTML
        // Basta editar as constantes abaixo e os links serão atualizados automaticamente.
        // ============== CONFIGURAÇÕES RÁPIDAS ===============
        const CONFIG = {
            // Substitua pelo link completo do seu canal do YouTube (melhor colocar link do canal)
            youtubeCanal: "https://www.youtube.com/@seucanal",
            // Link do WhatsApp com número correto (código do país + ddd + número)
            // Exemplo: "https://wa.me/5511999998888?text=Olá%20quero%20aula"
            whatsappLink: "https://wa.me/+5542988296874?text=Olá%20professor!%20Gostaria%20de%20marcar%20uma%20aula%20sobre%20Matemática%2FXadrez%2FProgramação",
            // Playlist ou seção de matemática do seu canal
            matematicaLink: "https://www.youtube.com/@seucanal/playlists?view=50&sort=dd&shelf_id=1",
            // Playlist de xadrez e programação
            xadrezProgLink: "https://www.youtube.com/@seucanal/playlists?view=50&sort=dd&shelf_id=2",
            // E-mail de contato (aparece no rodapé)
            emailContato: "joaopaulomatematicapho@gmail.com",
            telefoneWhats: "(42) 988296874",
            nomeCanal: "@eaiboraestudar"
        };
        
        // Aplicar as configurações nos elementos do DOM
        document.querySelectorAll('.link-item').forEach((item, index) => {
            const hrefAttr = item.getAttribute('href');
            if (hrefAttr && hrefAttr.includes('youtube.com/@seucanal')) {
                if (hrefAttr.includes('sub_confirmation') && index === 0) {
                    item.setAttribute('href', CONFIG.youtubeCanal + "?sub_confirmation=1");
                } else if (hrefAttr.includes('playlists') && hrefAttr.includes('shelf_id=1')) {
                    item.setAttribute('href', CONFIG.matematicaLink);
                } else if (hrefAttr.includes('playlists') && hrefAttr.includes('shelf_id=2')) {
                    item.setAttribute('href', CONFIG.xadrezProgLink);
                }
            }
            if (hrefAttr && hrefAttr.includes('wa.me')) {
                item.setAttribute('href', CONFIG.whatsappLink);
            }
        });
        
        // Atualizar rodapé
        const footerSpans = document.querySelectorAll('.footer-note span');
        if (footerSpans.length >= 3) {
            footerSpans[0].innerHTML = `<i class="fab fa-youtube"></i> ${CONFIG.nomeCanal}`;
            footerSpans[1].innerHTML = `<i class="fab fa-whatsapp"></i> ${CONFIG.telefoneWhats}`;
            footerSpans[2].innerHTML = `<i class="fas fa-envelope"></i> ${CONFIG.emailContato}`;
        }
        
        // Ajustar também o link de agendamento do WhatsApp se houver outro botão (está no segundo link)
        const whatsBtn = document.querySelector('.whatsapp-highlight');
        if(whatsBtn) {
            whatsBtn.setAttribute('href', CONFIG.whatsappLink);
        }
        
        // pequeno ajuste para abrir tudo em nova aba (garantir)
        console.log("Links configurados com sucesso! Altere as constantes no script para seus dados.");
    