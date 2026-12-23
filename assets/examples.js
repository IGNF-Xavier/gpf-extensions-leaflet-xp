/* Exemples exécutables, partagés par le tutoriel et la page « Exemples ». */
window.GPF_EXAMPLES = {
    carte: { title: 'Une première carte', code: `var map = L.map('map', { center: [48.8566, 2.3522], zoom: 13 });

L.geoplateforme.wmts({ layer: 'GEOGRAPHICALGRIDSYSTEMS.PLANIGNV2' }).addTo(map);
` },
    couches: { title: 'Couches et LayerSwitcher', code: `var map = L.map('map', { center: [45.9, 6.87], zoom: 12 });

var plan = L.geoplateforme.wmts({ layer: 'GEOGRAPHICALGRIDSYSTEMS.PLANIGNV2' });
var ortho = L.geoplateforme.wmts({ layer: 'ORTHOIMAGERY.ORTHOPHOTOS' });
var limites = L.geoplateforme.wms({ layers: 'LIMITES_ADMINISTRATIVES_EXPRESS.LATEST' });

L.geoplateforme.layerSwitcher({
    collapsed: false,
    layers: [
        { layer: ortho, config: { title: 'Photographies aériennes' } },
        { layer: plan, config: { title: 'Plan IGN', opacity: 0.6 } },
        { layer: limites, config: { title: 'Limites administratives', visibility: false } }
    ]
}).addTo(map);
` },
    recherche: { title: 'Recherche et coordonnées', code: `var map = L.map('map', { center: [46.6, 2.5], zoom: 6 });
L.geoplateforme.wmts({ layer: 'GEOGRAPHICALGRIDSYSTEMS.PLANIGNV2' }).addTo(map);

var search = L.geoplateforme.searchEngine({ collapsed: false, advancedSearch: true }).addTo(map);
search.on('select', function (e) { console.log(e.result.label, e.latlng); });

L.geoplateforme.reverseGeocode().addTo(map);
L.geoplateforme.mousePosition({ systems: ['DD', 'Lambert93'] }).addTo(map);
` },
    itineraire: { title: 'Itinéraire et isochrone', code: `var map = L.map('map', { center: [48.8566, 2.3522], zoom: 13 });
L.geoplateforme.wmts({ layer: 'GEOGRAPHICALGRIDSYSTEMS.PLANIGNV2' }).addTo(map);

var route = L.geoplateforme.route({ collapsed: false }).addTo(map);
route.setPoints([48.8443, 2.3744], [48.8738, 2.2950]);   // gare de Lyon → Étoile
route.compute();

L.geoplateforme.isocurve().addTo(map);
` },
    profil: { title: 'Profil altimétrique', code: `var map = L.map('map', { center: [45.87, 6.87], zoom: 12 });
L.geoplateforme.wmts({ layer: 'GEOGRAPHICALGRIDSYSTEMS.PLANIGNV2' }).addTo(map);

var profil = L.geoplateforme.elevationPath({ collapsed: false, sampling: 80 }).addTo(map);
profil.setPath([[45.9237, 6.8694], [45.8785, 6.8873]]);   // Chamonix → aiguille du Midi
` },
    catalogue: { title: 'Catalogue et interrogation d’objets', code: `var map = L.map('map', { center: [48.8566, 2.3522], zoom: 12 });
var plan = L.geoplateforme.wmts({ layer: 'GEOGRAPHICALGRIDSYSTEMS.PLANIGNV2' });

var switcher = L.geoplateforme.layerSwitcher({ layers: [{ layer: plan }] }).addTo(map);
L.geoplateforme.layerCatalog({ layerSwitcher: switcher, collapsed: false }).addTo(map);

// cliquer sur le bouton flèche, puis sur la carte
L.geoplateforme.featureInfo().addTo(map);
` },
    wfs: { title: 'Couche WFS', code: `var map = L.map('map', { center: [48.8566, 2.3522], zoom: 12 });
L.geoplateforme.wmts({ layer: 'GEOGRAPHICALGRIDSYSTEMS.PLANIGNV2' }).addTo(map);

var communes = L.geoplateforme.wfs({
    typeName: 'ADMINEXPRESS-COG-CARTO.LATEST:commune',
    minZoom: 10
}).addTo(map);
communes.on('load', function (e) { console.log(e.count + ' objets'); });
` },
    mesures: { title: 'Mesures, comparateur, export', code: `var map = L.map('map', { center: [48.8566, 2.3522], zoom: 14 });

var actuel = L.geoplateforme.wmts({ layer: 'ORTHOIMAGERY.ORTHOPHOTOS' });
var ancien = L.geoplateforme.wmts({ layer: 'ORTHOIMAGERY.ORTHOPHOTOS.1950-1965' });

L.geoplateforme.compare({
    collapsed: false,
    layers: [{ layer: actuel, title: 'Aujourd’hui' }, { layer: ancien, title: '1950-1965' }],
    left: 1, right: 0
}).addTo(map);

L.geoplateforme.measure().addTo(map);
L.geoplateforme.exportMap().addTo(map);
` },
    panoramax: { title: 'Panoramax', code: `var map = L.map('map', { center: [48.8530, 2.3499], zoom: 17 });
L.geoplateforme.wmts({ layer: 'GEOGRAPHICALGRIDSYSTEMS.PLANIGNV2' }).addTo(map);

// cliquer sur un point de la couverture pour ouvrir la photo
L.geoplateforme.panoramax({ collapsed: false }).addTo(map).expand();
` }
};
