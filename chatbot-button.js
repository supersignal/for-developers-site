/**
 * 나이스정보통신 Developers 사이트용 챗봇 버튼
 * Version: 1.0.0
 * 
 * 사용법:
 * <script src="/assets/chatbot/chatbot-button.js"></script>
 */

(function() {
    'use strict';
    
    // 설정 (chatbot-config.js에서 오버라이드 가능)
    const DEFAULT_CONFIG = {
        popupUrl: 'https://chatbot.nicepay.co.kr',
        popupWidth: 400,
        popupHeight: 650,
        position: 'bottom-right',
        bottomOffset: 20,
        rightOffset: 20,
        autoOpen: false,
        autoOpenDelay: 10000,
        debug: false
    };
    
    const CONFIG = { ...DEFAULT_CONFIG, ...(window.CHATBOT_CONFIG || {}) };
    
    /**
     * 클라이언트 정보 수집
     */
    function collectClientInfo() {
        return {
            referrer: document.referrer || '',
            currentUrl: window.location.href,
            pageTitle: document.title,
            userAgent: navigator.userAgent,
            language: navigator.language || 'ko',
            platform: navigator.platform,
            screenWidth: window.screen.width,
            screenHeight: window.screen.height,
            timestamp: new Date().toISOString(),
            phpSessionId: getCookie('PHPSESSID') || '',
            utmSource: getUrlParam('utm_source'),
            utmMedium: getUrlParam('utm_medium')
        };
    }
    
    function getCookie(name) {
        const value = `; ${document.cookie}`;
        const parts = value.split(`; ${name}=`);
        return parts.length === 2 ? parts.pop().split(';').shift() : null;
    }
    
    function getUrlParam(name) {
        const urlParams = new URLSearchParams(window.location.search);
        return urlParams.get(name) || '';
    }
    
    /**
     * 챗봇 팝업 열기
     */
    function openChatbotPopup() {
        if (window.chatbotPopup && !window.chatbotPopup.closed) {
            window.chatbotPopup.focus();
            return;
        }
        
        const clientInfo = collectClientInfo();
        const params = new URLSearchParams(clientInfo);
        const popupUrl = `${CONFIG.popupUrl}?${params.toString()}`;
        
        const left = window.screen.width - CONFIG.popupWidth - CONFIG.rightOffset;
        const top = window.screen.height - CONFIG.popupHeight - 100;
        
        const features = [
            `width=${CONFIG.popupWidth}`,
            `height=${CONFIG.popupHeight}`,
            `left=${left}`,
            `top=${top}`,
            'resizable=yes',
            'scrollbars=yes',
            'status=no',
            'toolbar=no',
            'menubar=no',
            'location=no'
        ].join(',');
        
        window.chatbotPopup = window.open(popupUrl, 'NicepayDevelopersChatbot', features);
        
        if (!window.chatbotPopup || window.chatbotPopup.closed) {
            alert('팝업이 차단되었습니다. 브라우저 설정에서 팝업을 허용해주세요.');
            return null;
        }
        
        if (CONFIG.debug) {
            console.log('챗봇 팝업 열림:', popupUrl);
        }
        
        return window.chatbotPopup;
    }
    
    /**
     * 챗봇 버튼 생성
     */
    function createChatbotButton() {
        if (document.getElementById('nicepay-chatbot-button')) {
            return;
        }
        
        const button = document.createElement('button');
        button.id = 'nicepay-chatbot-button';
        button.className = 'chatbot-floating-button';
        button.setAttribute('aria-label', '챗봇 열기');
        button.innerHTML = `
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
            </svg>
            <span>챗봇</span>
        `;
        
        button.onclick = openChatbotPopup;
        document.body.appendChild(button);
    }
    
    // 초기화
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', createChatbotButton);
    } else {
        createChatbotButton();
    }
    
    // 전역 함수
    window.NicepayChatbot = {
        open: openChatbotPopup,
        config: CONFIG,
        version: '1.0.0'
    };
})();


