// =========================================
// 🚀 活力電商：後台全域共用邏輯模組 (ui-helper.js)
// =========================================

function initAdminAuth() {
    const adminData = localStorage.getItem('admin_user');
    if (!adminData) {
        window.location.href = 'login.html'; 
    } else {
        const nameEl = document.getElementById('admin-display-name');
        if (nameEl) nameEl.innerText = JSON.parse(adminData).username;
    }
}

window.handleLogout = function() {
    localStorage.removeItem('admin_user');
    window.location.href = 'login.html';
};

// 🌟 參數化捲動模組：完美控制左右翻頁順序與顯示邏輯
window.setupScrollArrows = function(config) {
    const container = document.querySelector(config.container);
    const leftBtn = document.querySelector(config.leftBtn);
    const rightBtn = document.querySelector(config.rightBtn);

    if (!container || !leftBtn || !rightBtn) return;

    const scrollStep = config.scrollStep || 150;
    const isGlobal = config.isGlobal || false; 
    const forceShowRight = config.forceShowRight || false; 

    leftBtn.addEventListener('click', () => container.scrollBy({ left: -scrollStep, behavior: 'smooth' }));
    rightBtn.addEventListener('click', () => container.scrollBy({ left: scrollStep, behavior: 'smooth' }));

    function update() {
        let isVisible = true;
        if (isGlobal) {
            const rect = container.getBoundingClientRect();
            isVisible = (rect.top < window.innerHeight) && (rect.bottom > 0);
        }

        const scrollLeft = Math.ceil(container.scrollLeft);
        const maxScroll = container.scrollWidth - container.clientWidth;

        const showLeft = (scrollLeft > 0) && isVisible;
        leftBtn.style.opacity = showLeft ? '1' : '0';
        leftBtn.style.pointerEvents = showLeft ? 'auto' : 'none';

        let showRight = (scrollLeft < maxScroll - 2) && isVisible;
        if (forceShowRight && maxScroll <= 0 && !showLeft && isVisible) {
            showRight = true;
        }

        rightBtn.style.opacity = showRight ? '1' : '0';
        rightBtn.style.pointerEvents = showRight ? 'auto' : 'none';
    }

    container.addEventListener('scroll', update);
    window.addEventListener('resize', update);
    if (isGlobal) window.addEventListener('scroll', update);

    const observer = new MutationObserver(update);
    observer.observe(container, { childList: true, subtree: true });

    setTimeout(update, 200);
};

document.addEventListener('DOMContentLoaded', () => {
    if (document.body.classList.contains('backend')) {
        initAdminAuth();
        // 💡 這裡乾淨俐落，不再自動呼叫換頁邏輯，改由 HTML 自己呼叫
    }
});