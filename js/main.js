/**
 * Admin Wiki — общая логика страниц.
 *
 * Пока сайт статический, здесь только каркас для будущего поиска
 * по заголовкам статей. Список статей подгружать из data/articles.json.
 */
(function () {
    'use strict';

    /** Корень проекта относительно текущей страницы (вычисляется из пути). */
    function getRootPath() {
        // Страницы лежат в /pages/..., assets — в корне проекта
        var depth = window.location.pathname.split('/').filter(function (s) {
            return s && !s.endsWith('.html');
        }).length;
        return depth > 0 ? new Array(depth).fill('..').join('/') : '.';
    }

    /**
     * Фильтрация списка статей по тексту поискового запроса.
     * @param {string} query — строка запроса
     */
    function filterArticles(query) {
        var normalized = query.trim().toLowerCase();
        document.querySelectorAll('.article-list__item').forEach(function (item) {
            var title = item.textContent.toLowerCase();
            item.hidden = normalized !== '' && !title.includes(normalized);
        });
    }

    function init() {
        var searchForm = document.querySelector('.search');
        var searchInput = document.querySelector('.search__input');

        if (searchForm && searchInput) {
            // Поиск на лету по статьям текущего списка
            searchInput.addEventListener('input', function () {
                filterArticles(searchInput.value);
            });

            searchForm.addEventListener('submit', function (event) {
                event.preventDefault();
                filterArticles(searchInput.value);
            });
        }
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
