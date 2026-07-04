// ===== CONTENT LOADER =====
// Applique les modifications enregistrées depuis la page Admin (stockées dans
// le navigateur via localStorage) sur les pages publiques du site.
(function () {
    try {
        var edits = JSON.parse(localStorage.getItem('lc_edit_overrides') || '{}');
        Object.keys(edits).forEach(function (id) {
            var el = document.querySelector('[data-edit-id="' + id + '"]');
            if (el) el.innerHTML = edits[id];
        });
    } catch (e) {
        console.warn('Impossible de charger les textes personnalisés :', e);
    }

    try {
        var lists = JSON.parse(localStorage.getItem('lc_list_overrides') || '{}');
        Object.keys(lists).forEach(function (id) {
            var el = document.querySelector('[data-list-id="' + id + '"]');
            if (el) el.innerHTML = lists[id];
        });
    } catch (e) {
        console.warn('Impossible de charger les listes personnalisées :', e);
    }
})();
