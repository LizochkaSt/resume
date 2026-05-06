// ========== МОДАЛЬНЫЕ ОКНА (ГЛОБАЛЬНО) ==========
// Определяем функции ДО загрузки DOM
window.openModal = function(imgSrc) {
    var imageModal = document.getElementById('imageModal');
    var modalImg = document.getElementById('modalImage');
    if (imageModal && modalImg && imgSrc) {
        imageModal.style.display = 'flex';
        modalImg.src = imgSrc;
        document.body.style.overflow = 'hidden';
    } else {
        console.log('Modal elements not found');
    }
};

window.closeModal = function() {
    var imageModal = document.getElementById('imageModal');
    if (imageModal) {
        imageModal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
};

window.openRecommendationModal = function() {
    var recommendationModal = document.getElementById('recommendationModal');
    var recommendationImage = document.getElementById('recommendationImage');
    if (recommendationModal && recommendationImage) {
        recommendationModal.style.display = 'flex';
        recommendationImage.src = 'images/kXow8lG.png';
        document.body.style.overflow = 'hidden';
    } else {
        console.log('Recommendation modal elements not found');
    }
};

window.closeRecommendationModal = function() {
    var recommendationModal = document.getElementById('recommendationModal');
    if (recommendationModal) {
        recommendationModal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
};

// Ждём загрузки DOM для привязки дополнительных обработчиков
document.addEventListener('DOMContentLoaded', function() {
    // Закрытие по клику на фон
    var imageModal = document.getElementById('imageModal');
    var recommendationModal = document.getElementById('recommendationModal');
    
    if (imageModal) {
        imageModal.addEventListener('click', function(e) {
            if (e.target === imageModal) {
                window.closeModal();
            }
        });
    }
    
    if (recommendationModal) {
        recommendationModal.addEventListener('click', function(e) {
            if (e.target === recommendationModal) {
                window.closeRecommendationModal();
            }
        });
    }
    
    // Закрытие по Escape
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            if (imageModal && imageModal.style.display === 'flex') {
                window.closeModal();
            }
            if (recommendationModal && recommendationModal.style.display === 'flex') {
                window.closeRecommendationModal();
            }
        }
    });
});

// Обновление активного пункта меню при загрузке страницы
document.addEventListener('DOMContentLoaded', function() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const menuLinks = document.querySelectorAll('.menu-bar a');
    
    menuLinks.forEach(link => {
        const href = link.getAttribute('href');
        if (href === currentPage) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
});

const wrapper = document.getElementById('horizontalScroll');
if (wrapper) {
    const dots = document.querySelectorAll('.scroll-dot');
    
    function updateActiveDot() {
        const scrollLeft = wrapper.scrollLeft;
        const sectionWidth = wrapper.clientWidth;
        const activeIndex = Math.round(scrollLeft / sectionWidth);
        dots.forEach((dot, i) => {
            dot.classList.toggle('active', i === activeIndex);
        });
    }
    
    wrapper.addEventListener('scroll', updateActiveDot);
    
    dots.forEach(dot => {
        dot.addEventListener('click', () => {
            const index = parseInt(dot.getAttribute('data-index'));
            wrapper.scrollTo({
                left: index * wrapper.clientWidth,
                behavior: 'smooth'
            });
        });
    });
    
    window.addEventListener('resize', () => {
        const activeIndex = Array.from(dots).findIndex(dot => dot.classList.contains('active'));
        if (activeIndex !== -1) {
            wrapper.scrollTo({
                left: activeIndex * wrapper.clientWidth,
                behavior: 'auto'
            });
        }
    });
}


const pages = {
    home: document.getElementById('home'),
    simpleone: document.getElementById('simpleone'),
    russianmuseum: document.getElementById('russianmuseum'),
    liscoon: document.getElementById('liscoon')
};
const menuLinks = document.querySelectorAll('.menu-bar a');

function showPage(pageId, saveToStorage = true) {
    // Скрываем все страницы
    Object.keys(pages).forEach(id => {
        if (pages[id]) pages[id].classList.remove('active');
    });
    
    // Показываем выбранную
    if (pages[pageId]) {
        pages[pageId].classList.add('active');
    }
    
    // Обновляем активный пункт меню
    menuLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('data-page') === pageId) {
            link.classList.add('active');
        }
    });
    
    // Сохраняем в localStorage
    if (saveToStorage) {
        localStorage.setItem('activePage', pageId);
    }
    
    // Дополнительные действия при загрузке конкретных страниц
    if (pageId === 'simpleone') {
        setTimeout(initCarousel, 50);
    }
}

// Обработчики кликов по меню
menuLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const pageId = link.getAttribute('data-page');
        if (pageId && pages[pageId]) {
            showPage(pageId, true);
        }
    });
});


// Видео-обложки с play
document.querySelectorAll('.video-cover').forEach(cover => {
    cover.addEventListener('click', function() {
        const videoId = this.getAttribute('data-video');
        const videoFrame = document.getElementById(videoId);
        const iframe = videoFrame.querySelector('iframe');
        const src = iframe.getAttribute('src');
        
        if (src && !src.includes('autoplay')) {
            const separator = src.includes('?') ? '&' : '?';
            iframe.setAttribute('src', src + separator + 'autoplay=1');
        }
        
        this.classList.add('hidden');
        videoFrame.classList.add('active');
    });
});

// Переключение между LISCOON и Kembang на странице "Продажа цветов"
const flowerTabs = document.querySelectorAll('.flower-tab-btn');
const flowerTabContents = document.querySelectorAll('.flower-tab');

function switchFlowerTab(tabId) {
    flowerTabContents.forEach(tab => tab.classList.remove('active-tab'));
    const activeTab = document.getElementById(tabId);
    if (activeTab) activeTab.classList.add('active-tab');
    
    flowerTabs.forEach(btn => {
        btn.classList.remove('active');
        if (btn.getAttribute('data-flower-tab') === tabId) {
            btn.classList.add('active');
        }
    });
}

flowerTabs.forEach(btn => {
    btn.addEventListener('click', () => {
        const tabId = btn.getAttribute('data-flower-tab');
        if (tabId) switchFlowerTab(tabId);
    });
});

// === ПОДСКАЗКА ПРИ ВХОДЕ НА САЙТ (затемнение + menu-instruction) ===
(function() {
    const menuInstruction = document.getElementById('menuInstruction');
    const overlayDark = document.getElementById('overlayDark');
    
    if (!menuInstruction || !overlayDark) return;
    
    const targetMenuItem = document.querySelector('.menu-bar a[data-page="simpleone"]');
    if (!targetMenuItem) return;
    
    let isActive = false;
    
    function positionInstruction() {
        const rect = targetMenuItem.getBoundingClientRect();
        const instructionWidth = menuInstruction.offsetWidth;
        const centerX = rect.left + rect.width / 2;
        let left = centerX - instructionWidth / 2;
        left = Math.min(window.innerWidth - instructionWidth - 20, Math.max(20, left));
        menuInstruction.style.left = left + 'px';
        menuInstruction.style.top = (rect.bottom + 10) + 'px';
    }
    
    function hideAll() {
        if (!isActive) return;
        isActive = false;
        overlayDark.classList.remove('active');
        menuInstruction.classList.remove('show');
        targetMenuItem.classList.remove('highlight');
    }
    
    function showTip() {
        if (isActive) return;
        isActive = true;
        overlayDark.classList.add('active');
        
        targetMenuItem.classList.remove('highlight');
        void targetMenuItem.offsetWidth;
        targetMenuItem.classList.add('highlight');
        
        positionInstruction();
        menuInstruction.classList.add('show');
    }
    
    // При клике на пункт меню — скрываем
    targetMenuItem.addEventListener('click', hideAll);
    
    // При клике на само сообщение — скрываем
    menuInstruction.addEventListener('click', hideAll);
    
    // При клике на затемнение — скрываем
    overlayDark.addEventListener('click', hideAll);
    
    // При изменении размера окна — перепозиционируем
    window.addEventListener('resize', function() {
        if (isActive) positionInstruction();
    });
    
    // АВТОПОКАЗ ПРИ ВХОДЕ НА САЙТ (один раз)
    const wasShown = localStorage.getItem('instructionShown');
    if (!wasShown) {
        setTimeout(function() {
            showTip();
            localStorage.setItem('instructionShown', 'true');
        }, 1000);
    }
})();
