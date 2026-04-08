document.addEventListener('DOMContentLoaded', () => {
    // Элементы каталога
    const catalogBtn = document.getElementById('catalogBtn');
    const menuBoxContainer = document.querySelector('.menu-box-container');
    const topItems = document.querySelectorAll('.mb-top-item');
    const categoryGroups = document.querySelectorAll('.menu-box-c-p-group');
    const categoryImages = document.querySelectorAll('.category-img');

    // Элементы навигации
    const navButtons = [
        { button: 'h-btn-products', menu: 'productsMenu' },
        { button: 'h-btn-services', menu: 'servicesMenu' },
        { button: 'h-btn-company', menu: 'companyMenu' },
        { button: 'h-btn-news', menu: 'newsMenu' }
    ];

    // Состояния
    let isCatalogOpen = false;
    let activeNavContainer = null;

    // Функция закрытия меню каталога
    function closeCatalogMenu() {
        if (isCatalogOpen) {
            isCatalogOpen = false;
            if (catalogBtn) catalogBtn.classList.remove('active');
            if (menuBoxContainer) menuBoxContainer.classList.remove('active');
        }
    }

    // Функция открытия меню каталога
    function openCatalogMenu() {
        // Сначала закрываем любое открытое навигационное меню
        closeAllNavMenus();

        isCatalogOpen = true;
        if (catalogBtn) catalogBtn.classList.add('active');
        if (menuBoxContainer) menuBoxContainer.classList.add('active');

        // Активируем первую категорию по умолчанию
        if (topItems && topItems.length > 0) {
            activateCategory('0');
        }
    }

    // Функция закрытия всех навигационных меню
    function closeAllNavMenus() {
        if (activeNavContainer) {
            const prevButton = activeNavContainer.querySelector('.h-nav-btn');
            activeNavContainer.classList.remove('active');
            if (prevButton) prevButton.classList.remove('active');
            activeNavContainer = null;
        }

        // Дополнительная проверка: закрываем все контейнеры на всякий случай
        const navContainers = document.querySelectorAll('.nav-btn-container.active');
        if (navContainers && navContainers.length > 0) {
            navContainers.forEach(container => {
                if (container) {
                    const button = container.querySelector('.h-nav-btn');
                    container.classList.remove('active');
                    if (button) button.classList.remove('active');
                }
            });
        }
    }

    // Функция закрытия конкретного навигационного меню
    function closeNavMenu(container) {
        if (container) {
            const button = container.querySelector('.h-nav-btn');
            container.classList.remove('active');
            if (button) button.classList.remove('active');
        }
    }

    // Функция открытия навигационного меню
    function openNavMenu(container, button) {
        // Сначала закрываем меню каталога если открыто
        if (isCatalogOpen) {
            closeCatalogMenu();
        }

        // Закрываем другие навигационные меню
        if (activeNavContainer && activeNavContainer !== container) {
            closeNavMenu(activeNavContainer);
        }

        // Открываем текущее
        if (container) {
            container.classList.add('active');
        }
        if (button) {
            button.classList.add('active');
        }
        activeNavContainer = container;
    }

    // 1. Логика открытия/закрытия меню каталога
    if (catalogBtn) {
        catalogBtn.addEventListener('click', (e) => {
            e.stopPropagation();

            if (isCatalogOpen) {
                closeCatalogMenu();
            } else {
                openCatalogMenu();
            }
        });
    }

    // Закрытие меню каталога при клике вне его области
    if (catalogBtn || menuBoxContainer) {
        document.addEventListener('click', (e) => {
            if (isCatalogOpen && menuBoxContainer && catalogBtn) {
                const isClickInsideMenu = menuBoxContainer.contains(e.target);
                const isClickOnButton = catalogBtn.contains(e.target);

                if (!isClickInsideMenu && !isClickOnButton) {
                    closeCatalogMenu();
                }
            }
        });
    }

    // 2. Логика переключения категорий при наведении
    if (topItems && topItems.length > 0) {
        topItems.forEach(item => {
            if (item) {
                item.addEventListener('mouseenter', () => {
                    if (!isCatalogOpen) return;
                    const categoryId = item.getAttribute('data-category');
                    if (categoryId !== null) {
                        activateCategory(categoryId);
                    }
                });
            }
        });
    }

    // Функция активации категории по ID
    function activateCategory(categoryId) {
        // Убираем активный класс у всех пунктов слева
        if (topItems && topItems.length > 0) {
            topItems.forEach(item => {
                if (item) {
                    item.classList.remove('active');
                    if (item.getAttribute('data-category') === categoryId) {
                        item.classList.add('active');
                    }
                }
            });
        }

        // Переключаем группы ссылок в центре
        if (categoryGroups && categoryGroups.length > 0) {
            categoryGroups.forEach(group => {
                if (group) {
                    group.classList.remove('active');
                    if (group.getAttribute('data-category') === categoryId) {
                        group.classList.add('active');
                    }
                }
            });
        }

        // Переключаем картинки справа
        if (categoryImages && categoryImages.length > 0) {
            categoryImages.forEach(img => {
                if (img) {
                    img.classList.remove('active');
                    if (img.getAttribute('data-category') === categoryId) {
                        img.classList.add('active');
                    }
                }
            });
        }
    }

    // 3. Логика навигационных меню
    if (navButtons && navButtons.length > 0) {
        navButtons.forEach(item => {
            const button = document.getElementById(item.button);
            const menu = document.getElementById(item.menu);

            if (!button || !menu) return;

            const container = button.closest('.nav-btn-container');
            if (!container) return;

            // Клик по кнопке
            button.addEventListener('click', (e) => {
                e.stopPropagation();

                // Если это меню уже открыто - закрываем его
                if (container.classList.contains('active')) {
                    closeNavMenu(container);
                    if (activeNavContainer === container) {
                        activeNavContainer = null;
                    }
                } else {
                    // Открываем меню (при открытии автоматически закроется каталог и другие нав.меню)
                    openNavMenu(container, button);
                }
            });

            // Останавливаем всплытие клика внутри меню
            if (menu) {
                menu.addEventListener('click', (e) => {
                    e.stopPropagation();
                });
            }
        });
    }

    // Закрытие навигационных меню при клике вне их области
    document.addEventListener('click', (e) => {
        // Проверяем существование элементов каталога
        const isCatalogElement = catalogBtn && menuBoxContainer &&
            (catalogBtn.contains(e.target) || menuBoxContainer.contains(e.target));

        // Проверяем, не клик ли по навигационной кнопке или меню
        let isNavElement = false;
        if (activeNavContainer) {
            isNavElement = activeNavContainer.contains(e.target);
        }

        // Проверяем, не клик ли по любой навигационной кнопке
        let isAnyNavButton = false;
        const allNavBtns = document.querySelectorAll('.h-nav-btn');
        if (allNavBtns && allNavBtns.length > 0) {
            allNavBtns.forEach(btn => {
                if (btn && btn.contains(e.target)) {
                    isAnyNavButton = true;
                }
            });
        }

        // Если клик не по каталогу и не по навигации, и есть активное нав.меню
        if (!isCatalogElement && !isNavElement && !isAnyNavButton && activeNavContainer) {
            closeNavMenu(activeNavContainer);
            activeNavContainer = null;
        }
    });
});

//поиск
document.addEventListener('DOMContentLoaded', () => {
    // Десктопный поиск
    const openSearchBtn = document.getElementById('openSearch');
    const headerNav = document.getElementById('headerNav');
    const searchForm = document.getElementById('headerSearchForm');
    const searchInput = document.getElementById('searchInput');
    const clearSearchBtn = document.getElementById('clearSearch');
    const searchResults = document.getElementById('searchResults');
    const headerCenter = document.getElementById('headerCenter');
    const headerSearchBox = document.querySelector('.header-search-box');

    // Мобильный поиск
    const openSearchMobileBtn = document.getElementById('openSearchMobile');
    const mobileSearchForm = document.getElementById('mobileSearchForm');
    const mobileSearchInput = document.getElementById('mobileSearchInput');
    const mobileSearchClear = document.getElementById('mobileSearchClear');
    const mobileSearchBack = document.getElementById('mobileSearchBack');
    const mobileSearchResults = document.getElementById('mobileSearchResults');

    let isDesktopSearchActive = false;
    let isMobileSearchActive = false;

    // Проверка ширины экрана
    function isMobile() {
        return window.innerWidth <= 1100;
    }

    // ========== ДЕСКТОПНЫЙ ПОИСК ==========
    function closeDesktopSearch() {
        isDesktopSearchActive = false;
        if (headerNav) headerNav.classList.remove('hidden');
        if (searchResults) searchResults.classList.remove('active');
        if (searchForm) searchForm.classList.remove('active');
        if (openSearchBtn) openSearchBtn.style.display = '';
        if (headerCenter) headerCenter.style.width = '';
        if (headerSearchBox) headerSearchBox.classList.remove('search-active');
        if (searchInput) searchInput.value = '';
    }

    function openDesktopSearch() {
        isDesktopSearchActive = true;
        if (headerNav) headerNav.classList.add('hidden');
        if (headerCenter) headerCenter.style.width = '35%';
        if (openSearchBtn) openSearchBtn.style.display = 'none';
        if (headerSearchBox) headerSearchBox.classList.add('search-active');
        if (searchForm) searchForm.classList.add('active');

        setTimeout(() => {
            if (searchInput) searchInput.focus();
        }, 100);
    }

    // Десктопный поиск - клик по кнопке
    if (openSearchBtn) {
        openSearchBtn.addEventListener('click', (e) => {
            e.stopPropagation();

            if (isDesktopSearchActive) {
                closeDesktopSearch();
            } else {
                openDesktopSearch();
            }
        });
    }

    // Десктопный поиск - очистка
    if (clearSearchBtn) {
        clearSearchBtn.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            if (searchInput) {
                searchInput.value = '';
                if (searchResults) searchResults.classList.remove('active');
                searchInput.focus();
            }
        });
    }

    // Десктопный поиск - ввод
    if (searchInput) {
        searchInput.addEventListener('input', () => {
            const value = searchInput.value.trim();
            if (value.length > 0) {
                if (searchResults) searchResults.classList.add('active');
            } else {
                if (searchResults) searchResults.classList.remove('active');
            }
        });

        searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                e.preventDefault();
                const value = searchInput.value.trim();
                if (value) {
                    console.log('Поиск:', value);
                }
            }
        });
    }


    // ========== МОБИЛЬНЫЙ ПОИСК ==========
    function closeMobileSearch() {
        isMobileSearchActive = false;
        document.body.classList.remove('search-active-mobile');
        if (mobileSearchForm) mobileSearchForm.classList.remove('active');
        if (mobileSearchResults) mobileSearchResults.classList.remove('active');
        if (mobileSearchInput) mobileSearchInput.value = '';
    }

    function openMobileSearch() {
        isMobileSearchActive = true;
        document.body.classList.add('search-active-mobile');
        if (mobileSearchForm) mobileSearchForm.classList.add('active');

        setTimeout(() => {
            if (mobileSearchInput) mobileSearchInput.focus();
        }, 100);
    }

    // Мобильный поиск - клик по кнопке
    if (openSearchMobileBtn) {
        openSearchMobileBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            e.preventDefault();

            if (isMobileSearchActive) {
                closeMobileSearch();
            } else {
                openMobileSearch();
            }
        });
    }

    // Мобильный поиск - ввод
    if (mobileSearchInput) {
        mobileSearchInput.addEventListener('input', () => {
            const value = mobileSearchInput.value.trim();
            if (value.length > 0) {
                if (mobileSearchResults) mobileSearchResults.classList.add('active');
            } else {
                if (mobileSearchResults) mobileSearchResults.classList.remove('active');
            }
        });

        mobileSearchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                e.preventDefault();
                const value = mobileSearchInput.value.trim();
                if (value) {
                    console.log('Мобильный поиск:', value);
                }
            }
        });
    }

    // Мобильный поиск - очистка
    if (mobileSearchClear) {
        mobileSearchClear.addEventListener('click', () => {
            if (mobileSearchInput) {
                mobileSearchInput.value = '';
                mobileSearchInput.focus();
                if (mobileSearchResults) mobileSearchResults.classList.remove('active');
            }
        });
    }

    // Мобильный поиск - назад
    if (mobileSearchBack) {
        mobileSearchBack.addEventListener('click', () => {
            closeMobileSearch();
        });
    }


    // ========== ОБЩИЕ ОБРАБОТЧИКИ ==========
    // Закрытие при клике вне
    document.addEventListener('click', (e) => {
        // Десктопный поиск
        if (!isMobile() && isDesktopSearchActive && searchForm && openSearchBtn && searchResults) {
            const isClickInsideForm = searchForm.contains(e.target);
            const isClickInsideResults = searchResults.contains(e.target);
            const isClickOnButton = openSearchBtn.contains(e.target);

            if (!isClickInsideForm && !isClickInsideResults && !isClickOnButton) {
                closeDesktopSearch();
            }
        }

        // Мобильный поиск
        if (isMobile() && isMobileSearchActive && mobileSearchForm && openSearchMobileBtn) {
            const isClickInsideForm = mobileSearchForm.contains(e.target);
            const isClickInsideResults = mobileSearchResults ? mobileSearchResults.contains(e.target) : false;
            const isClickOnButton = openSearchMobileBtn.contains(e.target);

            if (!isClickInsideForm && !isClickInsideResults && !isClickOnButton) {
                closeMobileSearch();
            }
        }
    });

    // Закрытие по Escape
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            if (!isMobile() && isDesktopSearchActive) {
                closeDesktopSearch();
            } else if (isMobile() && isMobileSearchActive) {
                closeMobileSearch();
            }
        }
    });

    // Предотвращаем закрытие при клике внутри
    if (searchForm) {
        searchForm.addEventListener('click', (e) => e.stopPropagation());
    }
    if (searchResults) {
        searchResults.addEventListener('click', (e) => e.stopPropagation());
    }
    if (mobileSearchForm) {
        mobileSearchForm.addEventListener('click', (e) => e.stopPropagation());
    }
    if (mobileSearchResults) {
        mobileSearchResults.addEventListener('click', (e) => e.stopPropagation());
    }

    // При изменении размера окна
    window.addEventListener('resize', () => {
        if (!isMobile() && isMobileSearchActive) {
            closeMobileSearch();
        }
        if (isMobile() && isDesktopSearchActive) {
            closeDesktopSearch();
        }
    });
});

// Мобильное меню
function initMobileMenu() {
    const mobileMenu = document.getElementById('mobileMenu');
    const mobileMenuOverlay = document.getElementById('mobileMenuOverlay');
    const mobileMenuClose = document.getElementById('mobileMenuClose');
    const mobileMenuBack = document.getElementById('mobileMenuBack');
    const openMobileCatalog = document.getElementById('openMobileCatalog');
    const catalogBtnPhone = document.getElementById('catalogBtnPhone');

    // Элементы каталога
    const catalogContainer = document.getElementById('mobileCatalogContainer');
    const subCatalogContainer = document.getElementById('mobileSubCatalogContainer');
    const categoryItems = document.querySelectorAll('#mobileCatalogContainer .mb-top-item');
    const categoryGroups = document.querySelectorAll('#mobileSubCatalogContainer .menu-box-c-p-group');
    const subtitle = document.querySelector('.mobile-menu-subtitle');
    const navSubtitle = document.querySelector('.mobile-menu-nav-subtitle');

    let isMenuOpen = false;
    let isCatalogOpen = false;
    let isSubCatalogOpen = false;

    // Функция активации категории
    function activateCategory(categoryId) {
        // Обновляем активный класс в каталоге
        categoryItems.forEach(item => {
            item.classList.remove('active');
            if (item.getAttribute('data-category') === categoryId) {
                item.classList.add('active');
            }
        });

        // Обновляем активную группу подкатегорий
        categoryGroups.forEach(group => {
            group.classList.remove('active');
            if (group.getAttribute('data-category') === categoryId) {
                group.classList.add('active');
            }
        });
    }

    // Открыть меню
    function openMenu() {
        isMenuOpen = true;
        mobileMenu.classList.add('active');
        mobileMenuOverlay.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    // Закрыть меню
    function closeMenu() {
        isMenuOpen = false;
        isCatalogOpen = false;
        isSubCatalogOpen = false;
        mobileMenu.classList.remove('active');
        mobileMenu.classList.remove('mobile-catalog-open');
        mobileMenu.classList.remove('mobile-subcatalog-open');
        mobileMenuOverlay.classList.remove('active');
        document.body.style.overflow = '';
    }

    // Открыть каталог
    function openCatalog() {
        isCatalogOpen = true;
        isSubCatalogOpen = false;
        mobileMenu.classList.add('mobile-catalog-open');
        mobileMenu.classList.remove('mobile-subcatalog-open');
        // Активируем первую категорию
        activateCategory('0');
    }

    // Открыть подкатегории
    function openSubCatalog(categoryName) {
        isSubCatalogOpen = true;
        mobileMenu.classList.add('mobile-subcatalog-open');

        // меняем заголовки
        subtitle.textContent = categoryName;
        navSubtitle.style.display = 'block';
    }

    // Закрыть подкатегории (вернуться в каталог)
    function closeSubCatalog() {
        isSubCatalogOpen = false;
        mobileMenu.classList.remove('mobile-subcatalog-open');

        // возвращаем как было
        subtitle.textContent = 'Каталог';
        navSubtitle.style.display = 'none';
    }

    // Закрыть каталог (вернуться в главное меню)
    function closeCatalog() {
        isCatalogOpen = false;
        isSubCatalogOpen = false;
        mobileMenu.classList.remove('mobile-catalog-open');
        mobileMenu.classList.remove('mobile-subcatalog-open');
    }

    // Обработчики для категорий (клик вместо hover на мобилке)
    categoryItems.forEach(item => {
        item.addEventListener('click', (e) => {
            e.stopPropagation();

            const categoryId = item.getAttribute('data-category');
            const categoryName = item.querySelector('p').textContent;

            activateCategory(categoryId);
            openSubCatalog(categoryName);
        });
    });

    // Клик по кнопке каталога в мобильном хедере
    if (catalogBtnPhone) {
        catalogBtnPhone.addEventListener('click', (e) => {
            e.stopPropagation();
            if (isMenuOpen) {
                closeMenu();
            } else {
                openMenu();
            }
        });
    }

    // Клик по кнопке "Каталог" внутри меню
    if (openMobileCatalog) {
        openMobileCatalog.addEventListener('click', () => {
            openCatalog();
        });
    }

    // Кнопка назад (возврат из подкатегорий в каталог или из каталога в меню)
    if (mobileMenuBack) {
        mobileMenuBack.addEventListener('click', () => {
            if (isSubCatalogOpen) {
                closeSubCatalog();
            } else if (isCatalogOpen) {
                closeCatalog();
            }
        });
    }

    // Кнопка закрытия
    if (mobileMenuClose) {
        mobileMenuClose.addEventListener('click', closeMenu);
    }

    // Закрытие по оверлею
    if (mobileMenuOverlay) {
        mobileMenuOverlay.addEventListener('click', closeMenu);
    }

    // Закрытие по Escape
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && isMenuOpen) {
            if (isSubCatalogOpen) {
                closeSubCatalog();
            } else if (isCatalogOpen) {
                closeCatalog();
            } else {
                closeMenu();
            }
        }

    });

}
document.addEventListener('DOMContentLoaded', function () {
    initMobileMenu();
});
// Запускаем инициализацию слайдера  каталога
document.addEventListener('DOMContentLoaded', function () {

    // ========== ОСНОВНОЙ СЛАЙДЕР ==========
    const buttons = document.querySelectorAll('.ch-categ');
    const slides = document.querySelectorAll('.ch-swiper .swiper-slide');
    const swiperContainer = document.querySelector('.ch-swiper');

    let swiper = null;

    // Инициализация Swiper только если контейнер существует
    if (swiperContainer) {
        swiper = new Swiper('.ch-swiper', {
            slidesPerView: 1.1,
            spaceBetween: 12,

            pagination: {
                el: '.swiper-pagination',
                clickable: true,
            },

            navigation: {
                nextEl: '.ch-swiper .swiper-button-next',
                prevEl: '.ch-swiper .swiper-button-prev',
            },

            breakpoints: {
                480: { slidesPerView: 1.3 },
                640: { slidesPerView: 2 },
                768: { slidesPerView: 2.5 },
                1024: { slidesPerView: 3 },
                1280: { slidesPerView: 4 },
                1440: { slidesPerView: 5 }
            }
        });
    }

    // Фильтрация по категориям
    if (buttons && buttons.length > 0) {
        buttons.forEach(btn => {
            btn.addEventListener('click', () => {
                // Проверка существования btn
                if (!btn) return;

                // Активная кнопка
                buttons.forEach(b => {
                    if (b) b.classList.remove('active');
                });
                btn.classList.add('active');

                const category = btn.getAttribute('data-CatHomeCategory');

                // Фильтрация слайдов
                if (slides && slides.length > 0) {
                    slides.forEach(slide => {
                        if (!slide) return;

                        const item = slide.querySelector('.ch-item');
                        if (item) {
                            const itemCat = item.getAttribute('data-CatHomeCategory');
                            slide.style.display = (itemCat === category) ? 'block' : 'none';
                        }
                    });
                }

                // Обновление Swiper
                if (swiper && typeof swiper.update === 'function') {
                    swiper.update();
                    if (typeof swiper.slideTo === 'function') {
                        swiper.slideTo(0);
                    }
                }
            });
        });
    }

    // ========== СЛАЙДЕР В КАРТОЧКАХ ==========
    const itemSwiperElements = document.querySelectorAll('.ch-item-swiper');

    if (itemSwiperElements && itemSwiperElements.length > 0) {
        itemSwiperElements.forEach(swiperEl => {
            if (swiperEl) {
                const paginationEl = swiperEl.querySelector('.swiper-pagination');

                new Swiper(swiperEl, {
                    slidesPerView: 1,
                    spaceBetween: 0,

                    pagination: {
                        el: paginationEl,
                        clickable: true,
                    },
                });
            }
        });
    }

    // ========== СЛАЙДЕР КЕЙСОВ (CASE) ==========
    const caseSwiperContainer = document.querySelector('.case-swiper');
    let caseSwiper = null;

    if (caseSwiperContainer) {
        caseSwiper = new Swiper('.case-swiper', {
            slidesPerView: 1.1,
            spaceBetween: 16,

            pagination: {
                el: '.case-pagination .swiper-pagination',
                clickable: true,

            },

            navigation: {
                nextEl: '.case-pagination .swiper-button-next',
                prevEl: '.case-pagination .swiper-button-prev',
            },

            breakpoints: {
                320: {
                    slidesPerView: 1.1,
                    spaceBetween: 16,
                },

                740: {
                    slidesPerView: 1.9,
                    spaceBetween: 16,
                },

                1024: {
                    slidesPerView: 2,
                    spaceBetween: 16,
                },
                1280: {
                    slidesPerView: 2,
                    spaceBetween: 20,
                }
            },


        });
    }

    // Дополнительная проверка для слайдера при изменении размера окна
    window.addEventListener('resize', function () {
        if (swiper && typeof swiper.update === 'function') {
            setTimeout(() => {
                swiper.update();
            }, 200);
        }
    });
});


//добавление контейнера в блоке расходов
document.addEventListener('DOMContentLoaded', function () {
    const expensesDown = document.querySelector('.expenses-down');

    function checkWidthAndAddClass() {
        if (!expensesDown) return;

        const windowWidth = window.innerWidth;

        if (windowWidth < 1100) {
            expensesDown.classList.add('container');
        } else {
            expensesDown.classList.remove('container');
        }
    }

    // Проверяем при загрузке
    checkWidthAndAddClass();

    // Проверяем при изменении размера окна
    window.addEventListener('resize', function () {
        checkWidthAndAddClass();
    });
});

//раскрытие открытие расчета
document.addEventListener('DOMContentLoaded', function () {
    const raschetBtn = document.getElementById('raschetBtn');
    const calcDownR = document.getElementById('calcDownR');

    let isOpen = false;

    // Сохраняем оригинальный текст
    const openText = 'Получить подробный расчет';
    const closeText = 'Закрыть подробный расчет';

    raschetBtn.addEventListener('click', function (e) {
        e.preventDefault();
        e.stopPropagation();

        isOpen = !isOpen;

        if (raschetBtn && calcDownR) {
            // Меняем текст кнопки
            raschetBtn.textContent = isOpen ? closeText : openText;

            // Переключаем классы
            raschetBtn.classList.toggle('active', isOpen);
            calcDownR.classList.toggle('active', isOpen);
        }
    });

    // Закрытие при клике вне блока
    document.addEventListener('click', function (e) {
        if (raschetBtn && calcDownR && isOpen) {
            if (!raschetBtn.contains(e.target) && !calcDownR.contains(e.target)) {
                isOpen = false;
                raschetBtn.textContent = openText;
                raschetBtn.classList.remove('active');
                calcDownR.classList.remove('active');
            }
        }
    });
});
document.addEventListener('DOMContentLoaded', function () {
    const slider = document.querySelector('.calc-up-right');

    let startX;
    let scrollLeft;
    if (slider) {
        // touch
        slider.addEventListener('touchstart', (e) => {
            startX = e.touches[0].pageX;
            scrollLeft = slider.scrollLeft;
        });

        slider.addEventListener('touchmove', (e) => {
            const x = e.touches[0].pageX;
            const walk = (x - startX);
            slider.scrollLeft = scrollLeft - walk;
        });
    }

});

//форматирование
document.querySelectorAll('.price-input').forEach(input => {
    input.addEventListener('input', (e) => {
        const type = input.dataset.type;
        let value = input.value;

        if (type === 'number') {
            // убираем всё кроме цифр
            value = value.replace(/\D/g, '');

            // форматируем с пробелами
            value = value.replace(/\B(?=(\d{3})+(?!\d))/g, ' ');

        } else if (type === 'decimal') {
            // разрешаем цифры и запятую
            value = value.replace(/[^0-9,]/g, '');

            // только одна запятая
            const parts = value.split(',');
            if (parts.length > 2) {
                value = parts[0] + ',' + parts.slice(1).join('');
            }

            // форматируем целую часть с пробелами
            let [int, dec] = value.split(',');
            int = int.replace(/\B(?=(\d{3})+(?!\d))/g, ' ');

            value = dec !== undefined ? int + ',' + dec : int;
        }

        input.value = value;
    });
});


document.addEventListener('DOMContentLoaded', function () {
    let swiper = null;

    function initSwiper() {
        if (window.innerWidth <= 910 && !swiper) {
            swiper = new Swiper('.variants-cards', {
                slidesPerView: 'auto',
                spaceBetween: 16,
            });
        } else if (window.innerWidth > 910 && swiper) {
            swiper.destroy(true, true);
            swiper = null;
        }
    }

    initSwiper();
    window.addEventListener('resize', initSwiper);
});

//подвал
// Мобильная навигация футера - версия без клонирования
function initMobileFooterNav() {
    const isMobile = window.innerWidth <= 1120;
    const footerRightContainer = document.querySelector('.footer-right-container');
    const footerListContainer = document.querySelector('.footer-list-container');
    const mobileNavContainer = document.querySelector('.footer-mobile-nav');

    if (isMobile) {
        // Если навигации в правой колонке нет - переносим
        if (!mobileNavContainer && footerListContainer && footerRightContainer) {
            // Создаем контейнер для мобильной навигации
            const mobileNav = document.createElement('div');
            mobileNav.className = 'footer-mobile-nav';

            // Переносим содержимое (не клонируем, а перемещаем)
            while (footerListContainer.firstChild) {
                mobileNav.appendChild(footerListContainer.firstChild);
            }

            // Добавляем классы
            mobileNav.querySelector('.footer-main-nav')?.classList.add('mobile-nav');

            // Вставляем в правую колонку
            const targetElement = footerRightContainer.querySelector('.footer-btn-container');
            if (targetElement) {
                footerRightContainer.insertBefore(mobileNav, targetElement);
            } else {
                footerRightContainer.appendChild(mobileNav);
            }

            // Скрываем оригинальный контейнер
            footerListContainer.style.display = 'none';
        }
    } else {
        // На десктопе возвращаем навигацию обратно
        const mobileNav = document.querySelector('.footer-mobile-nav');
        const footerMainContent = document.querySelector('.footer-main-content');
        const originalListContainer = document.querySelector('.footer-list-container');

        if (mobileNav && originalListContainer && footerMainContent) {
            // Возвращаем элементы обратно
            const mainNav = mobileNav.querySelector('.footer-main-nav');
            if (mainNav) {
                while (mainNav.firstChild) {
                    originalListContainer.appendChild(mainNav.firstChild);
                }
            }
            mobileNav.remove();
            originalListContainer.style.display = 'grid';
        }
    }

    // Обновляем обработчики
    attachAccordionHandlers();
}

// Обработчик аккордеона
function attachAccordionHandlers() {
    const isMobile = window.innerWidth <= 1120;
    const selector = isMobile ? '.footer-mobile-nav .footer-list-title-container' : '.footer-list-container .footer-list-title-container';
    const listTitles = document.querySelectorAll(selector);

    listTitles.forEach(title => {
        // Удаляем старый обработчик
        const newTitle = title.cloneNode(true);
        if (title.parentNode) {
            title.parentNode.replaceChild(newTitle, title);
        }

        newTitle.addEventListener('click', function (e) {
            e.stopPropagation();
            const listMain = this.closest('.footer-list-main');
            if (listMain) {
                listMain.classList.toggle('active');
            }
        });
    });
}

// Запуск
document.addEventListener('DOMContentLoaded', function () {
    initMobileFooterNav();
});

let resizeTimer;
window.addEventListener('resize', function () {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(function () {
        initMobileFooterNav();
    }, 300);
});

//валдиация формы
document.addEventListener("DOMContentLoaded", () => {
    // ===== ФОРМАТ ТЕЛЕФОНА (общая функция) =====
    function formatPhone(phoneInput) {
        if (!phoneInput) return;
        let value = phoneInput.value.replace(/\D/g, "").slice(0, 10);
        let formatted = "";
        if (value.length > 0) formatted += "(" + value.substring(0, 3);
        if (value.length >= 4) formatted += ") " + value.substring(3, 6);
        if (value.length >= 7) formatted += "-" + value.substring(6, 8);
        if (value.length >= 9) formatted += "-" + value.substring(8, 10);
        phoneInput.value = formatted;
    }

    // ===== ВАЛИДАЦИЯ EMAIL =====
    function isValidEmail(email) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    }

    // ===== ПОКАЗ ОШИБКИ =====
    function showError(input, message) {
        const container = input.closest(".input-container");
        if (container) {
            const error = container.querySelector(".input-error");
            if (error) error.textContent = message;
            container.classList.add("error");
        }
        const wrapper = input.closest('.input-wrapper');
        if (wrapper) wrapper.style.backgroundColor = "rgba(239, 68, 68, 0.16)";
    }

    function clearError(input) {
        const container = input.closest(".input-container");
        if (container) {
            const error = container.querySelector(".input-error");
            if (error) error.textContent = "";
            container.classList.remove("error");
        }
        const wrapper = input.closest('.input-wrapper');
        if (wrapper) wrapper.style.backgroundColor = "rgba(107, 114, 128, 0.12)";
    }

    // ===== СЧЕТЧИК СИМВОЛОВ ДЛЯ TEXTAREA =====
    function initTextareaCounter(textarea) {
        if (!textarea) return;
        const container = textarea.closest(".input-container");
        const counterEl = container?.querySelector(".input-error-col");
        
        function updateCounter() {
            const length = textarea.value.length;
            if (counterEl) {
                counterEl.textContent = `${length}/100`;
                if (length > 100) {
                    counterEl.style.color = "#f87171";
                } else {
                    counterEl.style.color = "#a3a3a3";
                }
            }
            if (length > 100) {
                showError(textarea, "Не более 100 символов");
            } else {
                const container = textarea.closest(".input-container");
                if (container && container.querySelector(".input-error")?.textContent === "Комментарий не должен превышать 100 символов") {
                    clearError(textarea);
                }
            }
        }
        
        textarea.addEventListener("input", updateCounter);
        updateCounter();
    }

    // ===== ВАЛИДАЦИЯ КОММЕНТАРИЯ =====
    function validateComment(commentInput) {
        if (!commentInput) return true;
        const value = commentInput.value;
        if (value.length > 100) {
            showError(commentInput, "Комментарий не должен превышать 100 символов");
            return false;
        }
        clearError(commentInput);
        return true;
    }

    // ===== ВАЛИДАЦИЯ ВЫБОРА ПАКЕТА =====
    function validatePackage(selectInput) {
        if (!selectInput) return true;
        const value = selectInput.value;
        if (!value || value === "" || value === "Бронза") {
            showError(selectInput, "Выберите пакет");
            return false;
        }
        clearError(selectInput);
        return true;
    }

    // ===== ВАЛИДАЦИЯ ЧЕКБОКСА =====
    function validateCheckbox(checkbox) {
        if (!checkbox) return true;
        const container = checkbox.closest(".input-container");
        if (!checkbox.checked) {
            if (container) {
                const errorDiv = container.querySelector(".input-error");
                if (errorDiv) errorDiv.textContent = "Поставьте галочку";
                container.classList.add("error");
            }
            return false;
        } else {
            if (container) {
                const errorDiv = container.querySelector(".input-error");
                if (errorDiv) errorDiv.textContent = "";
                container.classList.remove("error");
            }
            return true;
        }
    }

    // ===== ОСНОВНАЯ ФУНКЦИЯ ВАЛИДАЦИИ ФОРМЫ =====
    function validateForm(form, options = {}) {
        const nameInput = form.querySelector("#footerfirstName");
        const phoneInput = form.querySelector("#footertel");
        const emailInput = form.querySelector("#footerEmail");
        const checkbox = form.querySelector(".checkbox");
        const commentInput = form.querySelector("#modalTextarea");
        const packageSelect = form.querySelector("#packageSelect");
        
        let isValid = true;
        
        if (nameInput) {
            if (!nameInput.value.trim()) {
                showError(nameInput, "Введите имя");
                isValid = false;
            } else {
                clearError(nameInput);
            }
        }
        
        if (phoneInput) {
            if (phoneInput.value.replace(/\D/g, "").length < 10) {
                showError(phoneInput, "Введите корректный телефон");
                isValid = false;
            } else {
                clearError(phoneInput);
            }
        }
        
        if (emailInput && emailInput.value.trim()) {
            if (!isValidEmail(emailInput.value.trim())) {
                showError(emailInput, "Введите корректный email");
                isValid = false;
            } else {
                clearError(emailInput);
            }
        } else if (emailInput) {
            clearError(emailInput);
        }
        
        if (packageSelect && options.hasPackage !== false) {
            if (!validatePackage(packageSelect)) isValid = false;
        }
        
        if (commentInput && options.hasComment !== false) {
            if (!validateComment(commentInput)) isValid = false;
        }
        
        if (checkbox) {
            if (!validateCheckbox(checkbox)) isValid = false;
        }
        
        return isValid;
    }

    // ===== ИНИЦИАЛИЗАЦИЯ ФОРМЫ =====
    function initForm(formId, options = {}) {
        const form = document.getElementById(formId);
        if (!form) return null;
        
        const modalContent = form.closest(".modal-content");
        const modalTitle = modalContent?.querySelector(".modal-title");
        const modalSubtitle = modalContent?.querySelector(".modal-subtitle");
        const successBlock = modalContent?.querySelector(".feedback-success-container") || 
                           document.getElementById("footerFeedbackSuccess");
        
        const phoneInput = form.querySelector("#footertel");
        const commentInput = form.querySelector("#modalTextarea");
        const checkbox = form.querySelector(".checkbox");
        
        if (phoneInput) {
            phoneInput.addEventListener("input", () => formatPhone(phoneInput));
        }
        
        if (commentInput) {
            initTextareaCounter(commentInput);
        }
        
        // Валидация чекбокса при изменении
        if (checkbox) {
            checkbox.addEventListener("change", () => {
                validateCheckbox(checkbox);
            });
        }
        
        form.addEventListener("submit", (e) => {
            e.preventDefault();
            e.stopPropagation();
            
            if (validateForm(form, options)) {
                // Скрываем заголовки при успехе
                if (modalTitle) modalTitle.style.display = "none";
                if (modalSubtitle) modalSubtitle.style.display = "none";
                
                form.style.display = "none";
                if (successBlock) successBlock.style.display = "flex";
                
                // Функция сброса формы (без таймера)
                function resetForm() {
                    // Показываем заголовки обратно
                    if (modalTitle) modalTitle.style.display = "block";
                    if (modalSubtitle) modalSubtitle.style.display = "block";
                    
                    form.style.display = "block";
                    if (successBlock) successBlock.style.display = "none";
                    form.reset();
                    
                    if (commentInput) {
                        const counter = commentInput.closest(".input-container")?.querySelector(".input-error-col");
                        if (counter) counter.textContent = "0/100";
                    }
                    
                    const wrappers = form.querySelectorAll('.input-wrapper');
                    wrappers.forEach(wrapper => {
                        wrapper.style.backgroundColor = "rgba(107, 114, 128, 0.12)";
                    });
                    
                    const errorContainers = form.querySelectorAll('.input-container.error');
                    errorContainers.forEach(container => {
                        container.classList.remove('error');
                        const errorDiv = container.querySelector('.input-error');
                        if (errorDiv) errorDiv.textContent = '';
                    });
                    
                    // Убираем обработчик
                    document.removeEventListener("click", onClickOutside);
                }
                
                // Закрытие по клику вне модалки
                const modalOverlay = form.closest(".modal-overlay");
                function onClickOutside(e) {
                    if (modalOverlay && !modalOverlay.contains(e.target)) {
                        resetForm();
                        document.removeEventListener("click", onClickOutside);
                    }
                }
                
                // Ждем клик вне модалки для закрытия
                setTimeout(() => {
                    document.addEventListener("click", onClickOutside);
                }, 100);
            }
        });
        
        return form;
    }
    
    // ===== ИНИЦИАЛИЗАЦИЯ ВСЕХ ФОРМ =====
    initForm("footerForm", { hasPackage: false, hasComment: false });
    initForm("footerFormBanner", { hasPackage: false, hasComment: false });
    initForm("footerFormVar", { hasPackage: true, hasComment: true });
    initForm("footerFormCalc", { hasPackage: false, hasComment: true });
});
/* модалки */
document.addEventListener('DOMContentLoaded', function() {
    // Все кнопки открытия модальных окон
    const openButtons = document.querySelectorAll('[data-modal]');
    
    // Функция открытия модального окна
    function openModal(modalName) {
        const modalOverlay = document.querySelector(`[data-modal-overlay="${modalName}"]`);
        if (!modalOverlay) return;
        modalOverlay.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
    
    // Функция закрытия модального окна
    function closeModal(modalName) {
        const modalOverlay = document.querySelector(`[data-modal-overlay="${modalName}"]`);
        if (!modalOverlay) return;
        modalOverlay.classList.remove('active');
        document.body.style.overflow = '';
    }
    
    // Обработчики для всех кнопок открытия
    openButtons.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            const modalName = this.getAttribute('data-modal');
            openModal(modalName);
        });
    });
    
    // Обработчики для всех кнопок закрытия
    const closeButtons = document.querySelectorAll('[data-modal-close]');
    closeButtons.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            const modalName = this.getAttribute('data-modal-close');
            closeModal(modalName);
        });
    });
    
    // Закрытие по клику на оверлей
    const overlays = document.querySelectorAll('[data-modal-overlay]');
    overlays.forEach(overlay => {
        overlay.addEventListener('click', function(e) {
            if (e.target === this) {
                const modalName = this.getAttribute('data-modal-overlay');
                closeModal(modalName);
            }
        });
    });
    
    // Закрытие по Escape
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            const activeModal = document.querySelector('.modal-overlay.active');
            if (activeModal) {
                const modalName = activeModal.getAttribute('data-modal-overlay');
                closeModal(modalName);
            }
        }
    });
});
// Инициализация кастомных селектов
function initCustomSelects() {
    const customSelects = document.querySelectorAll('.custom-select-container');
    
    customSelects.forEach(container => {
        const trigger = container.querySelector('.custom-select-trigger');
        const options = container.querySelectorAll('.custom-select-option');
        const valueSpan = container.querySelector('.custom-select-value');
        const label = container.querySelector('.custom-select-label');
        
        // Открытие/закрытие селекта
        trigger.addEventListener('click', (e) => {
            e.stopPropagation();
            // Закрываем все другие селекты
            document.querySelectorAll('.custom-select-trigger.active').forEach(activeTrigger => {
                if (activeTrigger !== trigger) {
                    activeTrigger.classList.remove('active');
                }
            });
            trigger.classList.toggle('active');
        });
        
        // Выбор опции
        options.forEach(option => {
            option.addEventListener('click', (e) => {
                e.stopPropagation();
                const value = option.getAttribute('data-value');
                const text = option.textContent;
                
                // Обновляем значение
                valueSpan.textContent = text;
                
                // Добавляем класс has-value для поднятого лейбла
                trigger.classList.add('has-value');
                
                // Убираем активный класс у всех опций
                options.forEach(opt => opt.classList.remove('active'));
                option.classList.add('active');
                
                // Закрываем селект
                trigger.classList.remove('active');
                
                // Убираем ошибку если была
                container.classList.remove('error');
                
                // Триггерим событие change для валидации
                const changeEvent = new Event('change', { bubbles: true });
                trigger.dispatchEvent(changeEvent);
            });
        });
        
        // Закрытие при клике вне
        document.addEventListener('click', (e) => {
            if (!container.contains(e.target)) {
                trigger.classList.remove('active');
            }
        });
        
        // Для валидации - получение выбранного значения
        trigger.getSelectedValue = function() {
            const activeOption = container.querySelector('.custom-select-option.active');
            return activeOption ? activeOption.getAttribute('data-value') : null;
        };
        
        trigger.getSelectedText = function() {
            return valueSpan.textContent;
        };
        
        // Сброс селекта
        trigger.reset = function() {
            valueSpan.textContent = 'Бронза';
            options.forEach(opt => {
                if (opt.getAttribute('data-value') === 'bronza') {
                    opt.classList.add('active');
                } else {
                    opt.classList.remove('active');
                }
            });
            trigger.classList.remove('has-value');
        };
    });
}

// Запускаем после загрузки DOM
document.addEventListener('DOMContentLoaded', () => {
    initCustomSelects();
});