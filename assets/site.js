(function () {
    'use strict';
    var script = document.currentScript;
    var root = new URL('../', script.src).href;                 // racine du site
    var REPO = 'https://github.com/IGNF-Xavier/gpf-extensions-leaflet-xp';
    var PAGES = [
        ['index.html', 'Accueil'], ['docs/tutoriel.html', 'Tutoriel'], ['docs/reference.html', 'Référence'],
        ['docs/exemples.html', 'Exemples'], ['docs/migration.html', 'Migration']
    ];
    var here = location.pathname.replace(/\/$/, '/index.html');

    function make(tag, cls, parent, text) {
        var e = document.createElement(tag);
        if (cls) { e.className = cls; }
        if (text) { e.textContent = text; }
        if (parent) { parent.appendChild(e); }
        return e;
    }

    /* En-tête et pied de page */
    var header = make('header', 'site-header');
    var inner = make('div', 'in', header);
    var brand = make('a', 'brand', inner, 'Leaflet × Géoplateforme');
    brand.href = root + 'index.html';
    make('span', 'tag', brand, 'expérimental · non officiel');
    var nav = make('nav', null, inner);
    PAGES.forEach(function (p) {
        var a = make('a', new URL(root + p[0]).pathname === here ? 'on' : '', nav, p[1]);
        a.href = root + p[0];
    });
    make('a', null, nav, 'GitHub').href = REPO;
    document.body.insertBefore(header, document.body.firstChild);
    var footer = make('footer', 'site-footer', document.body,
        'Projet expérimental et non officiel, sous licence MIT. Données et services : Géoplateforme (IGN), Panoramax.');
    footer.setAttribute('role', 'contentinfo');

    /* Page HTML complète à partir d'un extrait ; base = adresse des fichiers de l'extension */
    function page(code, base) {
        return '<!doctype html>\n<html lang="fr">\n<head>\n<meta charset="utf-8">\n' +
            '<meta name="viewport" content="width=device-width, initial-scale=1">\n' +
            '<link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css">\n' +
            '<link rel="stylesheet" href="' + base + 'dist/leaflet-geoplateforme.css">\n' +
            '<style>html, body, #map { height: 100%; margin: 0; }</style>\n</head>\n<body>\n<div id="map"></div>\n' +
            '<script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"><\/script>\n' +
            '<script src="' + base + 'dist/leaflet-geoplateforme.js"><\/script>\n' +
            '<script>\n' + code + '<\/script>\n</body>\n</html>\n';
    }
    window.GPF_SITE = { root: root, page: page };

    var examples = window.GPF_EXAMPLES || {};

    /* <div data-demo="clé"> : code + carte */
    Array.prototype.forEach.call(document.querySelectorAll('[data-demo]'), function (box) {
        var key = box.getAttribute('data-demo'), ex = examples[key];
        if (!ex) { return; }
        make('code', 'language-js', make('pre', null, box), ex.code);
        var frame = make('iframe', 'demo', box);
        frame.title = ex.title;
        frame.loading = 'lazy';
        frame.allow = 'fullscreen';
        frame.srcdoc = page(ex.code, root);
        var bar = make('div', 'demo-bar', box);
        make('a', null, bar, 'Modifier cet exemple →').href = root + 'docs/exemples.html#' + key;
    });

    /* Bouton « Copier » */
    Array.prototype.forEach.call(document.querySelectorAll('pre'), function (pre) {
        var text = pre.textContent;
        var b = make('button', 'copy', pre, 'Copier');
        b.type = 'button';
        b.addEventListener('click', function () {
            navigator.clipboard.writeText(text).then(function () {
                b.textContent = 'Copié';
                setTimeout(function () { b.textContent = 'Copier'; }, 1500);
            });
        });
    });

    /* Sommaire */
    var toc = document.querySelector('.toc');
    if (toc) {
        Array.prototype.forEach.call(document.querySelectorAll('article h2, article h3'), function (h, i) {
            if (!h.id) { h.id = 's' + i; }
            make('a', h.tagName.toLowerCase(), toc, h.textContent).href = '#' + h.id;
        });
        if (location.hash) {
            var target = document.getElementById(decodeURIComponent(location.hash.slice(1)));
            if (target) { target.scrollIntoView(); }
        }
    }
}());
