
/* script.admin.js
   Revele o botão Admin somente após 5 cliques rápidos no logotipo (ou long-press de 1s).
   Este script é intencionalmente pequeno e isolado para não alterar o script.js original.
*/
(function () {
    'use strict';
    function $(id){return document.getElementById(id);}
    var headerLogo = $('headerLogo');
    var adminBtn = $('adminBtn');
    if (!headerLogo) {
        console.warn('script.admin.js: elemento #headerLogo não encontrado.');
        return;
    }
    if (!adminBtn) {
        console.warn('script.admin.js: elemento #adminBtn não encontrado.');
        return;
    }

    // Força estado inicial escondido (compatível com HTML atual que já tem hidden)
    try {
        adminBtn.setAttribute('aria-hidden','true');
        if (!adminBtn.classList.contains('hidden')) adminBtn.classList.add('hidden');
        adminBtn.style.display = 'none';
    } catch(e){ console.warn('erro ao garantir estado inicial do adminBtn', e); }

    var clicks = 0;
    var clickTimer = null;
    var CLICK_TIMEOUT = 3000; // tempo máximo para completar 5 cliques (ms)
    var LONGPRESS_DURATION = 1000; // 1s para long-press

    function resetClicks() {
        clicks = 0;
        if (clickTimer) { clearTimeout(clickTimer); clickTimer = null; }
    }

    function revealAdmin() {
        try {
            adminBtn.classList.remove('hidden');
            adminBtn.style.display = 'inline-flex';
            adminBtn.setAttribute('aria-hidden','false');
            adminBtn.focus && adminBtn.focus();
            console.log('Admin revelado (script.admin.js)');
            // notificação temporária (discreta)
            showToast('Admin ativado');
        } catch (e) { console.error('Erro ao revelar admin:', e); }
    }

    function handleClick(e) {
        clicks++;
        if (!clickTimer) {
            clickTimer = setTimeout(resetClicks, CLICK_TIMEOUT);
        }
        if (clicks >= 5) {
            revealAdmin();
            resetClicks();
        }
    }

    // Suporte para long-press (pointer events)
    var longpressTimer = null;
    function pointerDown(e) {
        longpressTimer = setTimeout(function () {
            revealAdmin();
            resetClicks();
        }, LONGPRESS_DURATION);
    }
    function pointerUp(e) {
        if (longpressTimer) {
            clearTimeout(longpressTimer);
            longpressTimer = null;
        }
    }

    // Pequena notificação visual (auto remove)
    function showToast(msg) {
        try {
            var n = document.createElement('div');
            n.textContent = msg;
            n.style.position = 'fixed';
            n.style.left = '50%';
            n.style.bottom = '18px';
            n.style.transform = 'translateX(-50%)';
            n.style.background = 'rgba(0,0,0,0.75)';
            n.style.color = '#fff';
            n.style.padding = '8px 12px';
            n.style.borderRadius = '8px';
            n.style.zIndex = 99999;
            n.style.fontSize = '13px';
            n.style.opacity = '1';
            document.body.appendChild(n);
            setTimeout(function () { n.style.transition = 'opacity 220ms'; n.style.opacity = '0'; setTimeout(function(){ n.remove(); }, 260); }, 1300);
        } catch (e) { /* ignore */ }
    }

    // Eventos: click + touchend + pointer (para compatibilidade mobile)
    headerLogo.addEventListener('click', handleClick, {passive:true});
    headerLogo.addEventListener('touchend', handleClick, {passive:true});
    headerLogo.addEventListener('pointerdown', pointerDown, {passive:true});
    headerLogo.addEventListener('pointerup', pointerUp, {passive:true});
    headerLogo.addEventListener('pointercancel', pointerUp, {passive:true});
})();
